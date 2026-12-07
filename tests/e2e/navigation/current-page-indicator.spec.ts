import { test, expect } from '../fixtures/base-fixture';
import { testConfig, navLinkSelector } from '../test-config';
import { waitForAstroPageLoad, waitForHydration } from '../helpers/hydration';
import { useFallbackFonts } from '../helpers/fonts';
import { TIER_MIN_WIDTH_PX } from '../../../src/config/responsive';

test.describe('Mobile current-page indicator', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  for (const [route, label] of [
    [testConfig.routes.oferta, 'Oferta'],
    [testConfig.routes.galeria, 'Galeria'],
    [testConfig.routes.oMnie, 'O mnie'],
    [testConfig.routes.kontakt, 'Kontakt'],
  ]) {
    test(`identifies ${label} without adding a link or tab stop`, async ({ page }) => {
      await page.goto(route);
      await waitForHydration(page);

      const indicator = page.locator('.nav-current-page');
      await expect(indicator).toBeVisible();
      await expect(indicator).toHaveText(label);
      await expect(indicator).toHaveAttribute('aria-current', 'page');
      await expect(indicator).not.toHaveAttribute('href');
      expect(await indicator.evaluate((element) => (element as HTMLElement).tabIndex))
        .toBe(-1);
      await expect(indicator.locator('a, button, [tabindex]')).toHaveCount(0);
      await expect(indicator.locator('.limelight')).toBeVisible();
      await expect(indicator.locator('.limelight')).toHaveCSS('opacity', '1');

      await page.locator('#nav-toggle').click();
      await expect(page.locator('#nav-links')).toHaveClass(/open/);
      await expect(indicator).toBeVisible();
      await expect(indicator).toHaveText(label);
      await expect(indicator.locator('.limelight')).toBeVisible();
    });
  }

  test('identifies home with the desktop house icon rather than visible text', async ({ page }) => {
    await page.goto(testConfig.routes.landing);
    await waitForHydration(page);

    const indicator = page.locator('.nav-current-page');
    await expect(indicator).toBeVisible();
    await expect(indicator).toHaveAttribute('aria-current', 'page');
    await expect(indicator.locator('svg')).toBeVisible();
    await expect(indicator.locator('.sr-only')).toHaveText('Strona główna');
    const homePaths = await page.locator('.nav-link--icon path')
      .evaluateAll((paths) => paths.map((path) => path.getAttribute('d')));
    expect(await indicator.locator('path')
      .evaluateAll((paths) => paths.map((path) => path.getAttribute('d'))))
      .toEqual(homePaths);
    await expect(indicator.locator('svg')).toHaveAttribute('width', '18');
  });

  test('extends the beam equally beyond every page label and the home icon', async ({ page }) => {
    for (const route of Object.values(testConfig.routes)) {
      await page.goto(route);
      await waitForHydration(page);
      await page.evaluate(() => document.fonts.ready);

      const indicator = page.locator('.nav-current-page');
      const contentBox = await indicator.locator('.nav-current-page-content').boundingBox();
      const beamBox = await indicator.locator('.limelight').boundingBox();
      const glowBox = await indicator.locator('.limelight-glow').boundingBox();
      expect(contentBox).not.toBeNull();
      expect(beamBox).not.toBeNull();
      expect(glowBox).not.toBeNull();
      expect(contentBox!.x - beamBox!.x).toBeCloseTo(4.9, 1);
      expect(beamBox!.x + beamBox!.width - (contentBox!.x + contentBox!.width))
        .toBeCloseTo(4.9, 1);
      expect(beamBox!.x - glowBox!.x).toBeCloseTo(8, 1);
      expect(glowBox!.width - beamBox!.width).toBeCloseTo(16, 1);
      if (route === testConfig.routes.landing) {
        expect(contentBox!.width).toBe(18);
        expect(beamBox!.width).toBeCloseTo(27.8, 1);
      } else {
        expect(beamBox!.width).toBeGreaterThan(27.8);
      }
    }
  });

  test('fits beside the logo and controls across hamburger-menu widths', async ({ page }) => {
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    await page.evaluate(() => document.fonts.ready);

    for (const width of [
      320,
      TIER_MIN_WIDTH_PX.mobile - 1,
      TIER_MIN_WIDTH_PX.mobile,
      TIER_MIN_WIDTH_PX.tablet - 1,
    ]) {
      await page.setViewportSize({ width, height: 667 });
      const indicator = page.locator('.nav-current-page');
      const beam = indicator.locator('.limelight');
      await expect(indicator).toBeVisible();
      await expect(page.locator('.nav-social-btn')).toHaveCount(2);
      await expect(page.locator('#nav-cta')).toBeVisible();
      await expect(page.locator('#nav-toggle')).toBeVisible();
      const [logoBox, indicatorBox, actionsBox, toggleBox, beamBox] = await Promise.all([
        page.locator('.nav-logo').boundingBox(),
        indicator.boundingBox(),
        page.locator('.nav-actions').boundingBox(),
        page.locator('#nav-toggle').boundingBox(),
        beam.boundingBox(),
      ]);
      expect(logoBox).not.toBeNull();
      expect(indicatorBox).not.toBeNull();
      expect(actionsBox).not.toBeNull();
      expect(toggleBox).not.toBeNull();
      expect(beamBox).not.toBeNull();
      const expectedLogoGap = width < TIER_MIN_WIDTH_PX.mobile ? 20 : 32;
      expect(indicatorBox!.x - (logoBox!.x + logoBox!.width)).toBeCloseTo(expectedLogoGap, 0);
      expect(indicatorBox!.x + indicatorBox!.width).toBeLessThanOrEqual(actionsBox!.x);
      expect(actionsBox!.x + actionsBox!.width).toBeLessThanOrEqual(toggleBox!.x);
      expect(toggleBox!.x + toggleBox!.width).toBeLessThanOrEqual(width);
      expect(indicatorBox!.height).toBeLessThanOrEqual(actionsBox!.height);
      expect(beamBox!.x).toBeGreaterThanOrEqual(logoBox!.x + logoBox!.width);
      expect(beamBox!.x + beamBox!.width).toBeLessThanOrEqual(actionsBox!.x);
      const glowHeight = await indicator.locator('.limelight-glow')
        .evaluate((element) => parseFloat(getComputedStyle(element).height));
      expect(glowHeight).toBeLessThanOrEqual(indicatorBox!.height);
      expect(await page.locator('.nav-inner')
        .evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    }
  });

  test('hides at tablet and returns when the hamburger menu returns', async ({ page }) => {
    await page.goto(testConfig.routes.oferta);
    await waitForHydration(page);

    const navHeight = await page.locator('#main-nav').evaluate((nav) => nav.clientHeight);
    await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.tablet, height: 667 });
    await expect(page.locator('.nav-current-page')).toBeHidden();
    await expect(page.locator('#nav-toggle')).toBeHidden();
    await expect(page.locator('#nav-links .nav-link--active')).toHaveText('Oferta');
    await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.tablet - 1, height: 667 });
    await expect(page.locator('.nav-current-page')).toBeVisible();
    await expect(page.locator('#nav-toggle')).toBeVisible();
    expect(await page.locator('#main-nav').evaluate((nav) => nav.clientHeight)).toBe(navHeight);
  });

  test('updates after menu navigation, reload, and browser history', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.oferta);
    await waitForHydration(page);
    const indicator = page.locator('.nav-current-page');
    await expect(indicator).toHaveText('Oferta');

    await page.locator('#nav-toggle').click();
    await Promise.all([
      waitForAstroPageLoad(page),
      page.locator(navLinkSelector('galeria')).click(),
    ]);
    await expect(page).toHaveURL(testConfig.routes.galeria);
    await expect(indicator).toHaveText('Galeria');

    await page.reload();
    await waitForHydration(page);
    await expect(page).toHaveURL(testConfig.routes.galeria);
    await expect(indicator).toHaveText('Galeria');

    // Traversal after a reload may replace the document rather than use Astro's router.
    await page.goBack();
    await expect(page).toHaveURL(testConfig.routes.oferta);
    await expect(indicator).toHaveText('Oferta');

    await page.goForward();
    await expect(page).toHaveURL(testConfig.routes.galeria);
    await expect(indicator).toHaveText('Galeria');
  });
});
