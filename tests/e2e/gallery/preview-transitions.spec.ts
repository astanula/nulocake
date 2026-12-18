import type { Locator } from '@playwright/test';
import { PREVIEW_OPEN_DURATION } from '../../../src/config/gallery';
import { test, expect } from '../fixtures/base-fixture';
import { previewPhotoResponse } from '../fixtures/gallery-preview-photo';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForHydration } from '../helpers/hydration';
import { testConfig } from '../test-config';

const frameBuffer = 32;
const duration = PREVIEW_OPEN_DURATION * 1000;
const opener = '.gallery-set-original [data-original-index="1"]';
const parts = ['.gp-hero', '.gp-peek-prev', '.gp-peek-next', '.gp-caption', '.gp-close'];

function foregroundPose(preview: Locator) {
  return preview.evaluate((dialog, selectors) => selectors.map((selector) => {
    const part = dialog.querySelector(selector)!;
    // CSS opacity is not inherited, but ancestors affect the pixels the user sees.
    let opacity = 1;
    for (let element: Element | null = part; element; element = element.parentElement) {
      opacity *= Number(getComputedStyle(element).opacity);
      if (element === dialog) break;
    }
    return { width: part.getBoundingClientRect().width, opacity };
  }), parts);
}

function backdropPose(preview: Locator) {
  return preview.evaluate((dialog) => {
    const { backgroundColor, backdropFilter, opacity } = getComputedStyle(dialog, '::backdrop');
    return { backgroundColor, backdropFilter, opacity };
  });
}

test.use({ viewport: { width: 1440, height: 900 } });

test.beforeEach(async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.clock.install();
});

test('the preview foreground animates together while the backdrop stays in place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const sources = await page.locator('#gallery-manifest').evaluate((manifest) => {
    const photos = JSON.parse(manifest.textContent!) as { gridSrc: string; peekSrc: string; originalSrc: string }[];
    return photos.slice(0, 3).flatMap(({ gridSrc, peekSrc, originalSrc }) => [gridSrc, peekSrc, originalSrc]);
  });
  const urls = new Set(sources.map((src) => new URL(src, page.url()).href));
  await page.route((url) => urls.has(url.href), (route) => route.fulfill(previewPhotoResponse));
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(1); });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));

  const preview = page.locator('#gallery-preview');
  await page.locator(opener).dispatchEvent('click');
  await expect(preview).toHaveAttribute('open', '');
  const backdrop = await backdropPose(preview);
  expect(backdrop.backdropFilter).not.toBe('none');
  expect(backdrop.opacity).toBe('1');
  expect((await foregroundPose(preview)).at(-1)?.opacity).toBe(0);

  const step = Math.round(duration / 3);
  await page.clock.runFor(step);
  for (const part of parts) await expect(preview.locator(part)).toBeVisible();
  const entering = await foregroundPose(preview);
  expect(await backdropPose(preview)).toEqual(backdrop);

  await page.clock.runFor(duration - step + frameBuffer);
  const resting = await foregroundPose(preview);
  expect(resting[0].opacity).toBe(1);

  await page.goBack();
  await page.clock.runFor(step);
  await expect(preview).toHaveAttribute('open', '');
  const leaving = await foregroundPose(preview);
  expect(await backdropPose(preview)).toEqual(backdrop);

  for (const pose of [entering, leaving]) {
    const opacityRatio = pose[0].opacity / resting[0].opacity;
    const widthRatio = pose[0].width / resting[0].width;
    expect(opacityRatio).toBeGreaterThan(0);
    expect(opacityRatio).toBeLessThan(1);
    expect(widthRatio).toBeLessThan(1);
    for (const [index, part] of pose.entries()) {
      expect(part.opacity / resting[index].opacity, parts[index]).toBeCloseTo(opacityRatio, 2);
      expect(part.width / resting[index].width, parts[index]).toBeCloseTo(widthRatio, 2);
    }
  }

  await page.clock.runFor(duration - step + frameBuffer);
  await expect(preview).not.toHaveAttribute('open');
});

test('reduced motion opens and closes the preview without advancing the clock', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));

  const preview = page.locator('#gallery-preview');
  await page.locator(opener).dispatchEvent('click');
  await expect(preview).toHaveAttribute('open', '');
  expect((await foregroundPose(preview)).at(-1)?.opacity).toBe(1);

  await preview.getByRole('button', { name: 'Zamknij podgląd' }).press('Enter');
  await expect(preview).not.toHaveAttribute('open');
});
