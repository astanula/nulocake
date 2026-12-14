import type { Page } from '@playwright/test';
import { test, expect } from './fixtures/base-fixture';
import { testConfig } from './test-config';
import { waitForHydration } from './helpers/hydration';
import { useFallbackFonts } from './helpers/fonts';
import { scrollToDeterministicPosition } from './helpers/scroll';

const pages = [
  {
    name: 'home',
    route: testConfig.routes.landing,
    section: '.hero-section',
    anchors: ['strona-glowna', 'sztuka', 'galeria', 'opinie', 'zamow'],
  },
  {
    name: 'oferta',
    route: testConfig.routes.oferta,
    section: '.oferta-section',
    anchors: ['smaki', 'dekoracje', 'porcje-i-cennik', 'dodatkowa-oferta', 'jak-zamowic'],
  },
  {
    name: 'about',
    route: testConfig.routes.oMnie,
    section: '.about-section',
    anchors: ['poznaj-mnie', 'dopasowany-tort'],
  },
];

async function expectSectionReady(page: Page, section: string, index: number) {
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await expect(page.locator(`${section}.is-active`)).toHaveCount(1);
  await expect(page.locator(section).nth(index)).toHaveClass(/is-active/);
  await expect(page.locator('[data-section-dot]').nth(index)).toHaveAttribute('aria-current', 'true');
  await expect.poll(() => page.locator(section).nth(index).locator('.word, .blur-in')
    .evaluateAll((elements) => elements.every((element) => {
      const style = getComputedStyle(element);
      return Number(style.opacity) > 0.99 && (style.filter === 'none' || style.filter.includes('blur(0px)'));
    }))).toBe(true);
}

for (const { name, route, section, anchors } of pages) {
test(`${name} exposes shareable section URLs without extra history entries or losing query parameters`, async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(`${route}?source=share`);
    await waitForHydration(page);
    await expectSectionReady(page, section, 0);
    expect(await page.locator(section).evaluateAll((elements: HTMLElement[]) =>
      elements.map((element) => element.dataset.sectionAnchor ?? element.id)))
      .toEqual(anchors);

    const historyBefore = await page.evaluate(() => {
      history.replaceState({ ...history.state, shareLinkMarker: 'preserved' }, '');
      return { length: history.length, index: history.state.index };
    });
    for (let index = 1; index < anchors.length; index++) {
      await page.locator('[data-section-dot]').nth(index).click();
      await expectSectionReady(page, section, index);
      await expect.poll(() => page.evaluate(() => location.hash)).toBe(`#${anchors[index]}`);
      const sharedUrl = page.url();
      expect(new URL(sharedUrl).search).toBe('?source=share');
      expect(await page.evaluate(() => ({
        length: history.length,
        index: history.state.index,
        marker: history.state.shareLinkMarker,
      }))).toEqual({ ...historyBefore, marker: 'preserved' });

      // A fresh tab has no saved section from the sender's history entry.
      const recipient = await context.newPage();
      try {
        await recipient.goto(sharedUrl);
        await waitForHydration(recipient);
        await expectSectionReady(recipient, section, index);
        expect(new URL(recipient.url()).hash).toBe(`#${anchors[index]}`);
        expect(await recipient.evaluate(() => history.state?.shareLinkMarker)).toBeUndefined();
      } finally {
        await recipient.close();
      }
    }

    await page.keyboard.press('Home');
    await expectSectionReady(page, section, 0);
    await expect.poll(() => page.evaluate(() => location.hash)).toBe('');
    expect(new URL(page.url()).search).toBe('?source=share');
    expect(await page.evaluate(() => history.length)).toBe(historyBefore.length);
  });
}

for (const { route, previous, current, section, index } of [
  { route: testConfig.routes.landing, previous: 'o-nas', current: 'sztuka', section: '.hero-section', index: 1 },
  { route: testConfig.routes.landing, previous: 'historia', current: 'sztuka', section: '.hero-section', index: 1 },
  { route: testConfig.routes.landing, previous: 'opinie-klientow', current: 'opinie', section: '.hero-section', index: 3 },
  { route: testConfig.routes.landing, previous: 'kontakt', current: 'zamow', section: '.hero-section', index: 4 },
  { route: testConfig.routes.oMnie, previous: 'tort-dla-ciebie', current: 'dopasowany-tort', section: '.about-section', index: 1 },
]) {
  test(`keeps #${previous} links working and shows #${current} in the address`, async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(`${route}#${previous}`);
    await waitForHydration(page);
    await expectSectionReady(page, section, index);
    await expect.poll(() => page.evaluate(() => location.hash)).toBe(`#${current}`);
  });
}

test('keeps #okazje links working by opening the pricing guide', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.goto(`${testConfig.routes.oferta}#okazje`);
  await waitForHydration(page);
  await expectSectionReady(page, '.oferta-section', 2);
  await expect(page.locator('#porcje-i-cennik')).toHaveClass(/is-active/);
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#porcje-i-cennik');
});

test('reduced motion updates shareable section addresses during native scrolling', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  const length = await page.evaluate(() => history.length);
  const section = page.locator('#dekoracje');
  const y = await section.evaluate((element) => element.getBoundingClientRect().top + scrollY);
  await scrollToDeterministicPosition(page, y);
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#dekoracje');
  expect(await page.evaluate(() => history.length)).toBe(length);

  const recipient = await context.newPage();
  try {
    await recipient.emulateMedia({ reducedMotion: 'reduce' });
    await recipient.goto(page.url());
    await waitForHydration(recipient);
    expect(await recipient.locator('#dekoracje')
      .evaluate((element) => Math.abs(element.getBoundingClientRect().top))).toBeLessThanOrEqual(1);
  } finally {
    await recipient.close();
  }
});
