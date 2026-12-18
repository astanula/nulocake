import type gsap from 'gsap';
import { test, expect } from '../fixtures/base-fixture';
import { testConfig } from '../test-config';
import { FLOAT_ANIMATION_DURATION, FLOAT_SCALE_AMOUNT } from '../../../src/config/gallery';
import { waitForHydration } from '../helpers/hydration';
import { hoverElement, leaveGallery, pauseGalleryLoop } from '../helpers/hover';
import { useFallbackFonts } from '../helpers/fonts';

test.describe('Gallery Float Effect', () => {
  test.beforeEach(async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    await pauseGalleryLoop(page);
  });

  test('image wrapper has pointer cursor', async ({ page }) => {
    const wrapper = page.locator('.gallery-image-wrapper').first();
    await expect(wrapper).toHaveCSS('cursor', 'pointer');
  });

  test('hovering for less than delay does NOT trigger float', async ({ page }) => {
    const wrapper = page.locator('.gallery-set-original .gallery-image-wrapper').first();
    await hoverElement(page, wrapper);
    // Wait less than the delay (accounting for GSAP timeScale speed-up)
    await page.waitForTimeout(50);
    await expect(wrapper).not.toHaveClass(/is-floating/);
  });

  test('hovering for full delay triggers float', async ({ page }) => {
    const wrapper = page.locator('.gallery-set-original .gallery-image-wrapper').first();
    await hoverElement(page, wrapper);

    // With testConfig.animationTimeScale = 100, the 1000ms delay still uses
    // real setTimeout (not GSAP-controlled), so we need to wait for the full delay.
    // But GSAP animations complete nearly instantly.
    await page.waitForTimeout(1100);

    await expect(wrapper).toHaveClass(/is-floating/);

    // The parent column should be elevated
    const col = wrapper.locator(
      'xpath=ancestor::div[contains(@class,"gallery-column") and not(contains(@class,"gallery-column-inner"))]',
    );
    await expect(col).toHaveClass(/is-elevated/);
  });

  for (const [side, index] of [['left', 0], ['middle', 1], ['right', 3]] as const) {
    test(`floating stays within the gallery in the ${side} column`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 800 });
      const gallery = page.locator('#gallery-container');
      // Give the photos the full scroll viewport to exercise the maximum zoom.
      await gallery.evaluate(async (node) => {
        const scroller = node.closest('.scroll-container')!;
        const top = node.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
        scroller.scrollBy({ top, behavior: 'instant' });
        await new Promise(requestAnimationFrame);
      });
      const column = gallery.locator('.gallery-column:not(.is-hidden)').nth(index);
      const point = await column.evaluate((node) => {
        const col = node.getBoundingClientRect();
        const scroller = node.closest('.scroll-container')!.getBoundingClientRect();
        const x = col.left + col.width / 2;
        for (let y = scroller.top + scroller.height / 3; y < scroller.bottom; y += 12) {
          const tile = document.elementFromPoint(x, y)?.closest('.gallery-image-wrapper');
          if (tile?.closest('.gallery-column') === node) return { x, y };
        }
        throw new Error('No visible gallery tile to hover');
      });
      await page.mouse.move(point.x, point.y);

      const floating = column.locator('.is-floating');
      await expect.poll(() => floating.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).a))
        .toBeCloseTo(FLOAT_SCALE_AMOUNT, 3);
      const galleryBox = (await gallery.boundingBox())!;
      const tileBox = (await floating.boundingBox())!;
      const captionSlot = floating.locator('.gallery-hover-caption-slot');
      const caption = captionSlot.locator('.gallery-hover-caption');
      await expect(captionSlot).toHaveCSS('opacity', '1');
      await expect(caption).toHaveCSS('background-color', 'rgb(26, 26, 26)');
      await expect(caption).toHaveCSS('box-shadow', 'rgba(0, 0, 0, 0.45) 0px 8px 20px 0px');
      const panelRadius = await caption.evaluate((node) => getComputedStyle(node).getPropertyValue('--panel-radius').trim());
      await expect(caption).toHaveCSS('border-radius', panelRadius);
      const photoIndex = await floating.getAttribute('data-original-index');
      const description = await page.locator(`.gallery-set-original [data-original-index="${photoIndex}"] img`).getAttribute('alt');
      expect(description).toBeTruthy();
      await expect(caption).toHaveText(description!);
      const captionBox = (await caption.boundingBox())!;
      expect(tileBox.x).toBeGreaterThanOrEqual(galleryBox.x - 0.1);
      expect(tileBox.x + tileBox.width).toBeLessThanOrEqual(galleryBox.x + galleryBox.width + 0.1);
      if (side === 'middle') expect(tileBox.x + tileBox.width / 2).toBeCloseTo(point.x, 1);
      expect(captionBox.y - (tileBox.y + tileBox.height)).toBeCloseTo(2 * FLOAT_SCALE_AMOUNT, 1);
      const photoRadius = await floating.locator('.gallery-image-frame').evaluate(
        (node) => parseFloat(getComputedStyle(node).borderBottomLeftRadius),
      );
      const scaledRadius = photoRadius * FLOAT_SCALE_AMOUNT;
      expect(captionBox.x - tileBox.x).toBeCloseTo(scaledRadius, 1);
      expect(tileBox.x + tileBox.width - captionBox.x - captionBox.width).toBeCloseTo(scaledRadius, 1);
      expect(captionBox.y + captionBox.height).toBeLessThan(galleryBox.y + galleryBox.height);

      const x = captionBox.x + captionBox.width / 2;
      const y = captionBox.y + captionBox.height / 2;
      const gapY = (tileBox.y + tileBox.height + captionBox.y) / 2;
      await page.mouse.move(x, gapY);
      expect(await captionSlot.evaluate((node, { x, gapY }) => document.elementFromPoint(x, gapY) === node, { x, gapY })).toBe(true);
      await page.mouse.move(x, y);
      expect(await caption.evaluate((node, { x, y }) => document.elementFromPoint(x, y) === node, { x, y })).toBe(true);
      await expect(floating).toHaveCount(1);

      await page.mouse.move(0, 0);
      await expect(floating).toHaveCount(0);
    });
  }

  test('moving mouse away reverses the float animation', async ({ page }) => {
    const wrapper = page.locator('.gallery-set-original .gallery-image-wrapper').first();
    await hoverElement(page, wrapper);
    await page.waitForTimeout(1100);

    // Float should be active
    await expect(wrapper).toHaveClass(/is-floating/);

    // Move pointer off the gallery container
    await leaveGallery(page);

    // Wait for the reverse animation to complete (near-instant due to timeScale)
    await page.waitForTimeout(200);

    // Float classes should be removed after reverse
    await expect(wrapper).not.toHaveClass(/is-floating/);
    const col = wrapper.locator(
      'xpath=ancestor::div[contains(@class,"gallery-column") and not(contains(@class,"gallery-column-inner"))]',
    );
    await expect(col).not.toHaveClass(/is-elevated/);
  });

  test('returning to a tile before its float retracts keeps it floating', async ({ page }) => {
    const wrapper = page.locator('.gallery-set-original .gallery-image-wrapper').first();
    const captionSlot = wrapper.locator('.gallery-hover-caption-slot');
    const scale = () => wrapper.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).a);
    const advanceAnimations = (seconds: number) => page.evaluate((delta) => {
      const root = (window as Window & { gsap: typeof gsap }).gsap.globalTimeline;
      root.totalTime(root.totalTime() + delta, false);
    }, seconds);
    const reverseStep = FLOAT_ANIMATION_DURATION / 4;

    // The hover timer still runs normally; only the test advances the GSAP playhead.
    await page.evaluate(() => {
      (window as Window & { gsap: typeof gsap }).gsap.globalTimeline.pause();
    });
    await hoverElement(page, wrapper);
    await expect(wrapper).toHaveClass(/is-floating/);
    await advanceAnimations(FLOAT_ANIMATION_DURATION);
    await expect(captionSlot).toHaveCSS('opacity', '1');
    const floatedScale = await scale();
    expect(floatedScale).toBeGreaterThan(1);

    await wrapper.evaluate((node) => {
      node.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
    });
    await advanceAnimations(reverseStep);
    const retractingScale = await scale();
    expect(retractingScale).toBeGreaterThan(1);
    expect(retractingScale).toBeLessThan(floatedScale);

    await wrapper.evaluate((node) => {
      node.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
    });
    // One full duration takes us past when the original reversal would have completed.
    await advanceAnimations(FLOAT_ANIMATION_DURATION);
    expect(await wrapper.getAttribute('class')).toMatch(/\bis-floating\b/);
    expect(await scale()).toBeCloseTo(floatedScale, 3);

    await leaveGallery(page);
    await advanceAnimations(FLOAT_ANIMATION_DURATION);
    await expect(wrapper).not.toHaveClass(/is-floating/);
    expect(await scale()).toBeCloseTo(1, 3);
    await expect(captionSlot).toBeHidden();
  });

  test('only one image can float at a time', async ({ page }) => {
    const wrappers = page.locator('.gallery-set-original .gallery-image-wrapper');
    const first = wrappers.nth(0);
    const second = wrappers.nth(1);

    // Float the first image
    await hoverElement(page, first);
    await page.waitForTimeout(1100);
    await expect(first).toHaveClass(/is-floating/);

    // Move to second image - the first should start reversing
    await hoverElement(page, second);
    await page.waitForTimeout(1100);

    // Only the second should be floating
    await expect(second).toHaveClass(/is-floating/);
    await expect(first).not.toHaveClass(/is-floating/);
  });

  test('cleanup on navigation removes float state', async ({ page }) => {
    const wrapper = page.locator('.gallery-set-original .gallery-image-wrapper').first();
    await hoverElement(page, wrapper);
    await page.waitForTimeout(1100);
    await expect(wrapper).toHaveClass(/is-floating/);

    // Navigate away
    await page.goto(testConfig.routes.landing);
    await waitForHydration(page);

    // Navigate back
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);

    // No images should be floating
    const floatingCount = await page.locator('.is-floating').count();
    expect(floatingCount).toBe(0);

    const elevatedCount = await page.locator('.is-elevated').count();
    expect(elevatedCount).toBe(0);
  });
});
