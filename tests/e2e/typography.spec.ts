import { test, expect } from './fixtures/base-fixture';
import { waitForHydration } from './helpers/hydration';
import { useFallbackFonts } from './helpers/fonts';
import { testConfig } from './test-config';
import { TIER_MIN_WIDTH_PX } from '../../src/config/responsive';

for (const route of ['landing', 'oferta', 'oMnie', 'kontakt'] as const) {
  test(`reserves the display font for main section headings on ${route}`, async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(testConfig.routes[route]);
    await waitForHydration(page);

    await page.evaluate(() => {
      document.documentElement.style.setProperty('--font-family-display', 'serif');
      document.documentElement.style.setProperty('--font-family-body', 'monospace');
    });

    const mainHeadings = page.locator('main .section-title-home, main .section-title-lg');
    expect(await mainHeadings.count()).toBeGreaterThan(0);
    for (const heading of await mainHeadings.all()) {
      await expect(heading).toHaveCSS('font-family', 'serif');
    }

    const secondaryText = page.locator(
      'main .body-lg, main h3, main .label-md, main .cake-size-guide__price strong',
    );
    expect(await secondaryText.count()).toBeGreaterThan(0);
    for (const element of await secondaryText.all()) {
      await expect(element).toHaveCSS('font-family', 'monospace');
    }
  });
}

test('keeps Oferta smaller headings larger than body text at their existing sizes', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.largeDesktop, height: 900 });
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);

  await expect(page.locator('.body-lg').first()).toHaveCSS('font-size', '16px');
  await expect(page.locator('.section-title-lg').first()).toHaveCSS('font-size', '56px');
  for (const heading of await page.locator('.cake-size-guide__title, .step-panel h3').all()) {
    await expect(heading).toHaveCSS('font-size', '18px');
  }
  await expect(page.locator('.flavor-card-title').first()).toHaveCSS('font-size', '30px');

  await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.mobile - 1, height: 900 });
  await expect(page.locator('.body-lg').first()).toHaveCSS('font-size', '16px');
  for (const heading of await page.locator('.cake-size-guide__title, .step-panel h3').all()) {
    await expect(heading).toHaveCSS('font-size', '18px');
  }
});
