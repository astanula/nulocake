import type { Page } from '@playwright/test';
import { test, expect } from './fixtures/base-fixture';
import { testConfig, navLinkSelector } from './test-config';
import { useFallbackFonts } from './helpers/fonts';
import { waitForAstroPageLoad, waitForHydration } from './helpers/hydration';
import { scrollToDeterministicPosition } from './helpers/scroll';

const snapPages = [
  { name: 'home', route: testConfig.routes.landing, section: '.hero-section' },
  { name: 'oferta', route: testConfig.routes.oferta, section: '.oferta-section' },
  { name: 'about', route: testConfig.routes.oMnie, section: '.about-section' },
];

async function expectSection(page: Page, section: string, index: number) {
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await expect(page.locator(`${section}.is-active`)).toHaveCount(1);
  await expect(page.locator(section).nth(index)).toHaveClass(/is-active/);
  await expect(page.locator('[data-section-dot]').nth(index)).toHaveAttribute('aria-current', 'true');
  const anchor = await page.locator(section).nth(index)
    .evaluate((element: HTMLElement) => element.dataset.sectionAnchor ?? element.id);
  await expect.poll(() => page.evaluate(() => location.hash)).toBe(index === 0 ? '' : `#${anchor}`);
  await expect.poll(() => page.locator(section).nth(index).locator('.word, .blur-in')
    .evaluateAll((elements) => elements.every((element) => {
      const style = getComputedStyle(element);
      return Number(style.opacity) > 0.99 && (style.filter === 'none' || style.filter.includes('blur(0px)'));
    }))).toBe(true);
  const last = index === await page.locator(section).count() - 1;
  if (last) await expect(page.locator('[data-scroll-hint]')).toHaveJSProperty('inert', true);
  await expect(page.locator('.home-footer-dock')).toHaveJSProperty('inert', !last);
}

async function chooseSection(page: Page, section: string, index: number) {
  await page.locator('[data-section-dot]').nth(index).click();
  await expectSection(page, section, index);
}

async function followNav(page: Page, route: keyof typeof testConfig.routes) {
  const loaded = waitForAstroPageLoad(page);
  await page.locator(navLinkSelector(route)).click();
  await loaded;
  await expect(page).toHaveURL(new RegExp(`${testConfig.routes[route]}/?$`));
  await waitForHydration(page);
}

for (const { name, route, section } of snapPages) {
  test(`${name} restores every section with Back and Forward without adding section history entries`, async ({ page }) => {
    await page.goto(route);
    await waitForHydration(page);
    await expectSection(page, section, 0);
    const count = await page.locator(section).count();
    const length = await page.evaluate(() => history.length);
    const entry = await page.evaluate(() => history.state.index);

    for (let index = 0; index < count; index++) {
      await chooseSection(page, section, index);
      expect(await page.evaluate(() => history.length)).toBe(index === 0 ? length : length + 1);
      expect(await page.evaluate(() => history.state.index)).toBe(entry);
      await followNav(page, 'kontakt');
      await Promise.all([waitForAstroPageLoad(page), page.goBack()]);
      await expectSection(page, section, index);
      // The URL changes on popstate, before Astro has swapped and initialized the destination.
      await Promise.all([waitForAstroPageLoad(page), page.goForward()]);
      await expect(page).toHaveURL(new RegExp(`${testConfig.routes.kontakt}/?$`));
      await Promise.all([waitForAstroPageLoad(page), page.goBack()]);
      await expectSection(page, section, index);
    }
  });

  test(`${name} reload restores the section and footer but discards scrolling inside the section`, async ({ page }) => {
    await page.goto(route);
    await waitForHydration(page);
    await expectSection(page, section, 0);
    const last = await page.locator(section).count() - 1;
    await chooseSection(page, section, last);
    await page.locator(section).nth(last).evaluate((element) => {
      (element as HTMLElement).style.minHeight = '200vh';
    });
    await scrollToDeterministicPosition(page, 120);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);

    // Inspect page-load itself, not only the eventual state after a possible replayed intro.
    await page.addInitScript(() => {
      document.addEventListener('astro:page-load', () => {
        queueMicrotask(() => {
          const active = document.querySelector('.hero-section.is-active, .oferta-section.is-active, .about-section.is-active');
          document.documentElement.dataset.restoredImmediately = String(
            !!active && Array.from(active.querySelectorAll('.word, .blur-in'))
              .every((element) => Number(getComputedStyle(element).opacity) > 0.99),
          );
        });
      });
    });
    await page.reload();
    await waitForHydration(page);
    await expectSection(page, section, last);
    await expect(page.locator('html')).toHaveAttribute('data-restored-immediately', 'true');
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(page.locator('#snap-section-bootstrap')).toHaveCount(0);

    // Seeking to the saved rest position must leave subsequent navigation functional.
    await chooseSection(page, section, last - 1);
    await chooseSection(page, section, last);
  });
}

test('the story CTA returns immediately to the story rather than the home hero', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 0);
  await chooseSection(page, '.hero-section', 1);
  await expect.poll(() => page.evaluate(() => history.state?.nulocakeSection?.section)).toBe(1);
  await Promise.all([waitForAstroPageLoad(page), page.locator('#cta-historia').click()]);
  await expect(page).toHaveURL(new RegExp(`${testConfig.routes.oMnie}/?$`));
  await waitForHydration(page);

  await page.evaluate(() => {
    // Reproduce a late page-load from About after Back changes the URL but before it swaps the DOM.
    window.addEventListener('popstate', () => {
      document.dispatchEvent(new Event('astro:page-load'));
    }, { once: true });
    document.addEventListener('astro:after-swap', () => {
      const story = document.querySelector('#section-story');
      document.documentElement.dataset.storyAtSwap = String(
        story?.classList.contains('is-active'),
      );
      document.documentElement.dataset.storyReadyAtSwap = String(
        !!story && Array.from(story.querySelectorAll('.word, .blur-in'))
          .every((element) => Number(getComputedStyle(element).opacity) > 0.99),
      );
    }, { once: true });
  });
  await page.goBack();
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveAttribute('data-story-at-swap', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-story-ready-at-swap', 'true');
  await expectSection(page, '.hero-section', 1);
});

test('separate visits to the same page retain their own section while normal links start at the beginning', async ({ page }) => {
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 0);
  await chooseSection(page, '.hero-section', 1);
  await followNav(page, 'oMnie');
  await expectSection(page, '.about-section', 0);
  await chooseSection(page, '.about-section', 1);
  await page.locator('.nav-logo').click();
  await expect(page).toHaveURL(new RegExp(`${testConfig.routes.landing}$`));
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 0);
  await chooseSection(page, '.hero-section', 3);

  await page.goBack();
  await waitForHydration(page);
  await expectSection(page, '.about-section', 1);
  await page.goBack();
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 1);
  await page.goForward();
  await waitForHydration(page);
  await expectSection(page, '.about-section', 1);
  await page.goForward();
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 3);
});

test('an explicit link to the current page resets its section', async ({ page }) => {
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  await expectSection(page, '.oferta-section', 0);
  await chooseSection(page, '.oferta-section', 2);
  await followNav(page, 'oferta');
  await expectSection(page, '.oferta-section', 0);
  await chooseSection(page, '.oferta-section', 3);

  // The two visits now differ only by fragment; Astro may traverse them without a DOM swap.
  await page.goBack();
  await waitForHydration(page);
  await expectSection(page, '.oferta-section', 2);
  await page.goForward();
  await waitForHydration(page);
  await expectSection(page, '.oferta-section', 3);
  await chooseSection(page, '.oferta-section', 1);
  await page.reload();
  await waitForHydration(page);
  await expectSection(page, '.oferta-section', 1);
});

test('direct section links select the target and the address follows later section changes through reload', async ({ page }) => {
  await page.goto(`${testConfig.routes.landing}#section-story`);
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 1);
  await expect(page).toHaveURL(/#sztuka$/);
  await chooseSection(page, '.hero-section', 2);
  await page.reload();
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 2);

  await followNav(page, 'oMnie');
  await page.locator('.nav-logo').evaluate((element) => {
    (element as HTMLAnchorElement).hash = 'sztuka';
  });
  await page.locator('.nav-logo').click();
  await expect(page).toHaveURL(/#sztuka$/);
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 1);
});

for (const { oldIndex, oldHash, expectedHash, name } of [
  { oldIndex: 0, oldHash: '', expectedHash: '', name: 'Smaki' },
  { oldIndex: 1, oldHash: 'dekoracje', expectedHash: '#dekoracje', name: 'Dekoracje' },
  { oldIndex: 2, oldHash: 'porcje-i-cennik', expectedHash: '#porcje-i-cennik', name: 'Porcje i cennik' },
]) {
  test(`keeps ${name} selected when reloading index-only offer history`, async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.oferta);
    await waitForHydration(page);
    await page.evaluate(({ oldIndex, oldHash }) => {
      const page = location.pathname + location.search;
      history.replaceState(
        { ...history.state, nulocakeSection: { page, section: oldIndex } },
        '',
        oldHash ? `${page}#${oldHash}` : page,
      );
    }, { oldIndex, oldHash });

    await page.reload();
    await waitForHydration(page);
    await expect(page.getByRole('region', { name })).toBeVisible();
    await expect(page.getByRole('button', { name })).toHaveAttribute('aria-current', 'true');
    await expect.poll(() => page.evaluate(() => location.hash)).toBe(expectedHash);
  });
}

test('reduced motion restores only the section in normal document flow', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  const section = page.locator('#dekoracje');
  const y = await section.evaluate((element) => element.getBoundingClientRect().top + scrollY + 100);
  await scrollToDeterministicPosition(page, y);
  await expect(page).toHaveURL(/#dekoracje$/);
  await followNav(page, 'kontakt');
  await page.goBack();
  await waitForHydration(page);
  await expect(page.locator('html')).not.toHaveClass(/home-snap-active/);
  expect(await section.evaluate((element) => Math.abs(element.getBoundingClientRect().top))).toBeLessThanOrEqual(1);
  await page.reload();
  await waitForHydration(page);
  expect(await section.evaluate((element) => Math.abs(element.getBoundingClientRect().top))).toBeLessThanOrEqual(1);
});

test('a same-page section link selects its target without adding a history entry', async ({ page }) => {
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expectSection(page, '.hero-section', 0);
  const length = await page.evaluate(() => history.length);
  await page.locator('#cta-oferta').evaluate((element) => {
    (element as HTMLAnchorElement).href = '#galeria';
  });
  await page.locator('#cta-oferta').click();
  await expectSection(page, '.hero-section', 2);
  expect(await page.evaluate(() => history.length)).toBe(length);
});
