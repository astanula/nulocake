import { test, expect } from './fixtures/base-fixture';
import { waitForHydration } from './helpers/hydration';
import { testConfig } from './test-config';
import { TIER_MIN_WIDTH_PX } from '../../src/config/responsive';

test('shares button geometry without coupling it to the panel radius', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const buttons = page.locator(
    '.nav-social-btn, .channel-btn, [data-image-trigger], .email-submit, [data-map-load]',
  );
  expect(await buttons.count()).toBeGreaterThan(4);
  for (const button of await buttons.all()) {
    await expect(button).toHaveClass(/\bbtn\b/);
    await expect(button).toHaveCSS('border-radius', '3px');
  }

  await page.locator('[data-image-trigger]').focus();
  await expect(page.locator('[data-image-trigger]')).toHaveCSS('border-radius', '3px');

  await page.evaluate(() => {
    document.documentElement.style.setProperty('--btn-radius', '7px');
    document.documentElement.style.setProperty('--btn-border-width', '2px');
  });
  for (const button of await buttons.all()) {
    await expect(button).toHaveCSS('border-radius', '7px');
  }
  await expect(page.locator('[data-map-surface]')).toHaveCSS('border-radius', '3px');
  await expect(page.locator('[data-image-trigger]')).toHaveCSS('border-width', '2px');
  await expect(page.locator('.channel-btn').first()).toHaveCSS('border-width', '2px');
  await expect(page.locator('[data-map-load]')).toHaveCSS('border-width', '2px');
  await expect(page.locator('.nav-social-btn').first()).toHaveCSS('border-width', '2px');
});

test('normal buttons share their foreground and border colors on hover', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  for (const selector of [
    '.nav-social-btn',
    '.channel-btn',
    '[data-image-trigger]',
    '[data-map-load]',
  ]) {
    const button = page.locator(selector).first();
    await expect(button).toHaveClass(/\bbtn-normal\b/);
    await expect(button).toHaveCSS('color', 'rgb(229, 226, 225)');
    await expect(button).toHaveCSS('border-color', 'rgb(68, 66, 65)');
    await button.hover();
    await expect(button).toHaveCSS('color', 'rgb(255, 170, 248)');
    await expect(button).toHaveCSS('border-color', 'rgb(255, 170, 248)');
  }
});

test('retains responsive button sizing and makes scaling respect reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.mobile - 1, height: 900 });
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const channel = page.locator('.channel-btn').first();
  const upload = page.locator('[data-image-trigger]');
  const map = page.locator('[data-map-load]');
  await expect(channel).toHaveCSS('font-size', '12px');
  await expect(upload).toHaveCSS('font-size', '14px');
  await expect(map).toHaveCSS('font-size', '13px');

  await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.tablet, height: 900 });
  await expect(channel).toHaveCSS('font-size', '13px');
  await channel.hover();
  await expect(channel).toHaveCSS('transform', 'none');
  await upload.hover();
  await expect(upload).toHaveCSS('transform', 'none');

  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  const primary = page.locator('.oferta-section .btn-primary').first();
  await expect(page.locator('#nav-cta')).toHaveCSS('border-radius', '3px');
  await primary.hover();
  await expect(primary).toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await primary.hover();
  await expect(primary).toHaveCSS('transform', 'matrix(1.02, 0, 0, 1.02, 0, 0)');
});

test('the design-system tooltip includes the shared normal button', async ({ page }) => {
  test.skip(testConfig.isPreview, 'Developer tools are not published');
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);
  await page.locator('[data-ds-trigger]').click();

  const tooltip = page.locator('[data-ds-tooltip]');
  await expect(tooltip.locator('.btn-normal.ds-specimen-btn')).toBeVisible();
  await expect(tooltip.locator('.channel-btn.btn-normal')).toBeVisible();
  await expect(tooltip.locator('[data-ds-btn-geometry]')).toContainText('radius 3px');
});
