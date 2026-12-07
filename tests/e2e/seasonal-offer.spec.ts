import type { Page } from '@playwright/test';
import { test, expect } from './fixtures/base-fixture';
import { waitForHydration } from './helpers/hydration';
import { useFallbackFonts } from './helpers/fonts';
import { scrollToDeterministicPosition } from './helpers/scroll';
import { testConfig } from './test-config';
import { TIER_MIN_WIDTH_PX } from '../../src/config/responsive';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

async function expectOfferToFit(page: Page, fixedFooter = true) {
  const section = page.locator('.oferta-section--seasonal');
  const image = section.getByRole('img', { name: /Oferta świąteczna nulo.cake/ });
  const cta = section.getByRole('link', { name: 'Zapytaj o dodatkową ofertę' });

  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty('complete', true);
  await expect.poll(() => image.evaluate((element) =>
    (element as HTMLImageElement).naturalWidth,
  )).toBeGreaterThan(0);
  await expect(image).toHaveCSS('object-fit', 'contain');
  await expect(cta).toHaveAttribute('href', testConfig.routes.kontakt);

  await expect.poll(async () => {
    const content = section.locator('.seasonal-offer');
    const contentBox = await content.boundingBox();
    const sectionBox = await section.boundingBox();
    const gap = await content.evaluate((element) => parseFloat(getComputedStyle(element).rowGap));
    const headingBox = await section.getByRole('heading').boundingBox();
    const mediaBox = await section.locator('.seasonal-offer-media').boundingBox();
    const imageBox = await image.boundingBox();
    const ctaBox = await cta.boundingBox();
    const navBox = await page.locator('.nav').boundingBox();
    const footerBox = await page.locator('.home-footer-dock').boundingBox();
    const viewport = page.viewportSize()!;

    if (!contentBox || !sectionBox || !headingBox || !mediaBox || !imageBox || !ctaBox || !navBox || !footerBox) return false;
    const mobile = viewport.width < TIER_MIN_WIDTH_PX.tablet;
    const bottomEdge = mobile
      ? sectionBox.y + sectionBox.height - (fixedFooter ? footerBox.height : 0)
      : fixedFooter ? Math.min(footerBox.y, viewport.height) : viewport.height;
    const availableHeight = contentBox.height - headingBox.height - ctaBox.height - 2 * gap;
    const expectedImageHeight = mobile
      ? contentBox.width * 1.25
      : Math.min(availableHeight * 0.8, contentBox.width);

    return headingBox.y >= navBox.y + navBox.height - 1
      && imageBox.width > 0 && imageBox.height > 0
      && Math.abs(mediaBox.width - contentBox.width * (mobile ? 1 : 0.8)) <= 1
      && Math.abs(imageBox.width - mediaBox.width) <= 1
      && Math.abs(imageBox.height - expectedImageHeight) <= 1
      && Math.abs(imageBox.x - contentBox.x) <= 1
      && imageBox.x >= 0 && imageBox.x + imageBox.width <= viewport.width + 1
      && Math.abs(imageBox.y - headingBox.y - headingBox.height - gap) <= 1
      && Math.abs(ctaBox.y - imageBox.y - imageBox.height - gap) <= 1
      && ctaBox.x >= 0 && ctaBox.x + ctaBox.width <= viewport.width + 1
      && ctaBox.y + ctaBox.height <= bottomEdge + 1;
  }).toBe(true);

  expect(await page.evaluate(() =>
    document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  )).toBe(true);
}

const viewports = [
  { width: 375, height: 667 },
  { width: 412, height: 732 },
  { width: 767, height: 812 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 720 },
  { width: 1536, height: 864 },
  { width: 320, height: 568 },
  { width: 667, height: 375 },
];

for (const viewport of viewports) {
  test(`lays out the uncropped seasonal offer and CTA at ${viewport.width}x${viewport.height}`, async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.setViewportSize(viewport);
    await page.goto(testConfig.routes.oferta);
    await waitForHydration(page);
    await page.evaluate(() => document.fonts.ready);
    await page.getByRole('button', { name: 'Dodatkowa oferta', exact: true }).click();
    await expect(page.locator('.oferta-section--seasonal .section-cta-group')).toHaveCSS('opacity', '1');
    await expectOfferToFit(page);

    const hint = page.locator('[data-scroll-hint]');
    const cta = page.locator('.oferta-section--seasonal .section-cta-group');
    const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    await scrollToDeterministicPosition(page, maxScroll);
    await expect(hint).toBeInViewport({ ratio: 1 });
    const hintBox = (await hint.boundingBox())!;
    const ctaBox = (await cta.boundingBox())!;
    expect(hintBox.y - ctaBox.y - ctaBox.height).toBeGreaterThanOrEqual(23);

    if (viewport.width < TIER_MIN_WIDTH_PX.tablet) {
      await expect(cta).toBeInViewport({ ratio: 1 });
      const footerBox = (await page.locator('.home-footer-dock').boundingBox())!;
      expect(ctaBox.y + ctaBox.height).toBeLessThanOrEqual(footerBox.y + 1);
    }
  });
}

test('keeps the seasonal offer and CTA visible when the active section resizes', async ({ page }) => {
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('button', { name: 'Dodatkowa oferta', exact: true }).click();
  await expect(page.locator('.oferta-section--seasonal .section-cta-group')).toHaveCSS('opacity', '1');

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await expectOfferToFit(page);
  }
});

test('shows the uncropped seasonal offer in the reduced-motion document flow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  await page.evaluate(() => document.fonts.ready);
  const sectionTop = await page.locator('.oferta-section--seasonal').evaluate((section) =>
    section.getBoundingClientRect().top + window.scrollY,
  );
  await scrollToDeterministicPosition(page, sectionTop);
  await expectOfferToFit(page, false);
  await expect(page.locator('.home-footer-dock')).not.toHaveAttribute('inert');
});

test('ends Oferta with ordering instructions and shows the footer only on that section', async ({ page }) => {
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);

  const sections = page.locator('.oferta-section');
  const dots = page.locator('[data-section-dot]');
  await expect(sections).toHaveCount(5);
  await expect(sections.nth(3)).toHaveAttribute('aria-label', 'Dodatkowa oferta');
  await expect(sections.last()).toHaveAttribute('aria-label', 'Jak zamówić');
  await expect(dots.nth(3)).toHaveAttribute('aria-label', 'Dodatkowa oferta');
  await expect(dots.last()).toHaveAttribute('aria-label', 'Jak zamówić');

  const seasonalDot = page.getByRole('button', { name: 'Dodatkowa oferta', exact: true });
  const seasonalSection = page.locator('.oferta-section--seasonal');
  const dock = page.locator('.home-footer-dock');
  await seasonalDot.click();
  await expect(seasonalSection.locator('.section-cta-group')).toHaveCSS('opacity', '1');
  await expect(dock).toHaveAttribute('inert');

  await page.keyboard.press('End');
  await expect(sections.last()).toHaveClass(/is-active/);
  await expect(sections.last().locator('.section-cta-group')).toHaveCSS('opacity', '1');
  await expect(dock).not.toHaveAttribute('inert');
  await expect.poll(() => dock.evaluate((element) =>
    Math.abs(element.getBoundingClientRect().bottom - window.innerHeight),
  )).toBeLessThanOrEqual(1);
  await expect(page.locator('[data-scroll-hint]')).toHaveClass(/is-hidden/);

  await seasonalDot.click();
  await expect(seasonalSection.locator('.section-cta-group')).toHaveCSS('opacity', '1');
  await expect(dock).toHaveAttribute('inert');
  await expect.poll(() => dock.evaluate((element) =>
    element.getBoundingClientRect().top - window.innerHeight,
  )).toBeGreaterThanOrEqual(-1);
});
