import { test, expect } from '../fixtures/base-fixture';
import { testConfig, navLinkSelector } from '../test-config';
import { waitForHydration } from '../helpers/hydration';
import { expectControlsRowAbove } from '../helpers/carousel-controls';
import { useFallbackFonts } from '../helpers/fonts';
import { TIER_MIN_WIDTH_PX } from '../../../src/config/responsive';

test.describe('Home gallery controls', () => {
  test('navigate the gallery and work after returning to Home', async ({ page }) => {
    // This test exercises carousel navigation, not the first-visit intro.
    await page.addInitScript(() => {
      (window as Window & { hasSeenIntro?: boolean }).hasSeenIntro = true;
    });
    await page.goto(testConfig.routes.landing);
    await waitForHydration(page);
    await expect(page.locator('html')).toHaveClass(/home-snap-active/);

    const openGallery = async () => {
      await page.locator('[data-section-dot="2"]').click();
      await expect(page.locator('#section-gallery')).toHaveClass(/is-active/);
    };
    const track = page.locator('#gallery-track');
    const prev = page.getByRole('button', { name: 'Poprzednie zdjęcia' });
    const next = page.getByRole('button', { name: 'Następne zdjęcia' });
    const navigateAndWait = async (route: 'oferta' | 'landing') => {
      // Astro updates the URL before page-load runs the destination's initialization.
      await page.evaluate(() => {
        (window as Window & { galleryTestPageLoad?: Promise<void> }).galleryTestPageLoad =
          new Promise<void>((resolve) => {
            document.addEventListener('astro:page-load', () => resolve(), { once: true });
          });
      });
      await page.locator(navLinkSelector(route)).click();
      await page.waitForURL(`**${testConfig.routes[route]}`);
      await page.evaluate(() => (window as Window & { galleryTestPageLoad?: Promise<void> }).galleryTestPageLoad);
    };

    await openGallery();
    await expect(prev).toHaveAttribute('aria-disabled', 'true');
    await expect(next).toHaveAttribute('aria-disabled', 'false');
    await next.click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await expect(prev).toHaveAttribute('aria-disabled', 'false');

    await track.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: 'instant' }));
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expect(
      page.locator('.gallery-carousel [data-carousel-dot]').filter({ visible: true }).last(),
    ).toHaveAttribute('aria-current', 'true');
    await prev.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(next).toHaveAttribute('aria-disabled', 'false');

    await navigateAndWait('oferta');
    await navigateAndWait('landing');
    await expect(page.locator('html')).toHaveClass(/home-snap-active/);
    await openGallery();
    await expect(next).toHaveAttribute('aria-disabled', 'false');
    await next.click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  });

  test('controls work on mobile with reduced motion', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(testConfig.routes.landing);
    await waitForHydration(page);

    const track = page.locator('#gallery-track');
    const prev = page.getByRole('button', { name: 'Poprzednie zdjęcia' });
    const next = page.getByRole('button', { name: 'Następne zdjęcia' });
    await expect(next).toHaveAttribute('aria-disabled', 'false');
    await next.click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await prev.click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(prev).toHaveAttribute('aria-disabled', 'true');
  });

  for (const width of [360, TIER_MIN_WIDTH_PX.tablet, TIER_MIN_WIDTH_PX.desktop]) {
    test(`shows one dot per arrow step in a centered row above the photos at ${width}px`, async ({ page, context }) => {
      await useFallbackFonts(context);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 800 });
      await page.goto(testConfig.routes.landing);
      await waitForHydration(page);

      const carousel = page.locator('.gallery-carousel');
      const prev = page.getByRole('button', { name: 'Poprzednie zdjęcia' });
      const next = page.getByRole('button', { name: 'Następne zdjęcia' });
      const dots = carousel.locator('[data-carousel-dot]').filter({ visible: true });
      await expect(next).toHaveAttribute('aria-disabled', 'false');
      await expectControlsRowAbove(carousel, page.locator('#gallery-track'));

      const count = await dots.count();
      await expect(dots.first()).toHaveAttribute('aria-current', 'true');
      for (let step = 1; step < count; step++) {
        await next.click();
        await expect(dots.nth(step)).toHaveAttribute('aria-current', 'true');
      }
      await expect(next).toHaveAttribute('aria-disabled', 'true');

      await dots.first().click();
      await expect(dots.first()).toHaveAttribute('aria-current', 'true');
      await expect(prev).toHaveAttribute('aria-disabled', 'true');
      if (width === 360) {
        await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.desktop, height: 800 });
        await expect.poll(() => dots.count()).toBeLessThan(count);
      }
    });
  }
});
