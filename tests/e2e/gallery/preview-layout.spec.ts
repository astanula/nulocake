import { test, expect } from '../fixtures/base-fixture';
import { waitForHydration } from '../helpers/hydration';
import { useFallbackFonts } from '../helpers/fonts';
import { testConfig } from '../test-config';
import { PREVIEW_ARROW_MARGIN_INLINE, PREVIEW_PEEK_HEIGHT_RATIO } from '../../../src/config/gallery';
import { TIER_MIN_WIDTH_PX } from '../../../src/config/responsive';

test.describe('Gallery preview layout', () => {
  test('keeps peek edges and arrow hit areas fixed through a swap, then recalculates them on resize', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    const sources = await page.locator('#gallery-manifest').evaluate((manifest) => {
      const photos = JSON.parse(manifest.textContent!) as { gridSrc: string; originalSrc: string; peekSrc: string }[];
      return photos.flatMap(({ gridSrc, originalSrc, peekSrc }) => [gridSrc, originalSrc, peekSrc]);
    });
    const urls = new Set(sources.map((src) => new URL(src, page.url()).href));
    await page.route((url) => urls.has(url.href), (route) => route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"></svg>',
    }));
    await page.locator('.gallery-set-original [data-original-index="1"]').dispatchEvent('click');

    const preview = page.locator('#gallery-preview');
    const hero = preview.locator('.gp-hero');
    const counter = preview.locator('.gp-counter-fraction');
    const prev = preview.getByRole('button', { name: 'Poprzednie zdjęcie', exact: true });
    const next = preview.getByRole('button', { name: 'Następne zdjęcie', exact: true });
    const leftPeek = preview.locator('.gp-peek-prev');
    const rightPeek = preview.locator('.gp-peek-next');
    await expect(hero).toBeVisible();
    await expect(preview.locator('.gp-content')).toHaveCSS('transform', 'none');
    await expect(rightPeek).toBeVisible();
    await expect(leftPeek).toBeVisible();

    const arrowBoxes = async () => [await prev.boundingBox(), await next.boundingBox()];
    const edges = async () => {
      const left = (await leftPeek.boundingBox())!;
      const right = (await rightPeek.boundingBox())!;
      return [left.x, right.x + right.width];
    };
    const initialArrows = await arrowBoxes();
    const initialEdges = await edges();
    const initialWidth = (await hero.boundingBox())!.width;
    await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
    const seek = (progress: number) => page.evaluate((position) => {
      window.gsap.getById('gallery-preview-swap')?.pause().progress(position);
    }, progress);

    for (const [arrow, count] of [[next, '3 / 65'], [prev, '2 / 65']] as const) {
      await arrow.click();
      await expect(preview.locator('.is-incoming')).toBeVisible();
      for (const progress of [0.25, 0.75]) {
        await seek(progress);
        expect(await arrowBoxes()).toEqual(initialArrows);
        const outsidePeekHit = await preview.evaluate((dialog, [left, right]) => {
          const { y, height } = dialog.querySelector('.gp-hero-frame')!.getBoundingClientRect();
          return [left - 1, right + 1].some((x) =>
            document.elementFromPoint(x, y + height / 2)?.matches('.gp-photo'));
        }, initialEdges);
        expect(outsidePeekHit).toBe(false);
      }
      await seek(1);
      await expect(counter).toHaveText(count);
      expect(await arrowBoxes()).toEqual(initialArrows);
      const currentEdges = await edges();
      expect(currentEdges[0]).toBeCloseTo(initialEdges[0], 1);
      expect(currentEdges[1]).toBeCloseTo(initialEdges[1], 1);
      const heroWidth = (await hero.boundingBox())!.width;
      const peekWidth = (await rightPeek.boundingBox())!.width;
      expect(peekWidth).toBeCloseTo((initialEdges[1] - initialEdges[0] - heroWidth) / 2, 1);
      if (arrow === next) expect(heroWidth).toBeLessThan(initialWidth);
    }

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 700 });
    await expect.poll(async () => (await hero.boundingBox())!.width).toBeLessThan(initialWidth - 100);
    const resizedArrows = await arrowBoxes();
    expect(resizedArrows[0]!.x).toBeGreaterThan(initialArrows[0]!.x);
    expect(resizedArrows[1]!.x).toBeLessThan(initialArrows[1]!.x);
    await hero.press('Home');
    await expect(counter).toHaveText('1 / 65');
    await expect(leftPeek).toBeHidden();
    expect(await arrowBoxes()).toEqual(resizedArrows);
    await hero.press('End');
    await expect(counter).toHaveText('65 / 65');
    await expect(rightPeek).toBeHidden();
    expect(await arrowBoxes()).toEqual(resizedArrows);

    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(async () => (await prev.boundingBox())!.x).toBeCloseTo(parseFloat(PREVIEW_ARROW_MARGIN_INLINE));
    await expect.poll(async () => {
      const peek = (await leftPeek.boundingBox())!;
      const photo = (await hero.boundingBox())!;
      return peek.width / photo.width;
    }).toBeCloseTo(0.08, 3);
  });

  test('keeps the preview within the viewport and sizes the thumbnail strip across viewports', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);

    const tile = page.locator('.gallery-set-original .gallery-image-wrapper').first();
    const index = Number(await tile.getAttribute('data-original-index'));
    const manifest = await page.locator('#gallery-manifest').evaluate((manifest) => {
      return JSON.parse(manifest.textContent || '[]') as {
        index: number;
        gridSrc: string;
        originalSrc: string;
        peekSrc: string;
      }[];
    });
    const entry = manifest.find((item) => item.index === index);
    if (!entry) throw new Error(`Missing gallery manifest entry for index ${index}`);

    // Layout should not depend on cold image optimization or image server timing.
    const imageUrls = new Set(manifest
      .flatMap(({ gridSrc, originalSrc, peekSrc }) => [gridSrc, originalSrc, peekSrc])
      .map((src) => new URL(src, page.url()).href));
    await page.route((url) => imageUrls.has(url.href), (route) => route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600"></svg>',
    }));
    await tile.click();

    const preview = page.locator('#gallery-preview');
    const hero = preview.locator('.gp-hero');
    const counter = preview.locator('.gp-counter');
    const caption = preview.locator('.gp-caption');
    const captionSlot = preview.locator('.gp-caption-slot');
    const prev = preview.getByRole('button', { name: 'Poprzednie zdjęcie', exact: true });
    const next = preview.getByRole('button', { name: 'Następne zdjęcie', exact: true });
    const close = preview.getByRole('button', { name: 'Zamknij podgląd', exact: true });
    await expect(preview).toBeVisible();
    await expect(hero).toHaveAttribute('src', entry.originalSrc);
    const description = await tile.locator('img').getAttribute('alt');
    expect(description).toBeTruthy();
    await expect(caption).toHaveText(description!);
    await expect(caption).toHaveCSS('overflow', 'hidden');
    await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1200);

    const nextPeek = preview.locator('.gp-peek-next');
    await expect(nextPeek).toBeVisible();
    await expect(hero).toHaveCSS('border-radius', '8px');
    await expect(nextPeek).toHaveCSS('border-radius', '0px 8px 8px 0px');
    const narrowHeroBox = await hero.boundingBox();
    const prevBox = await prev.boundingBox();
    const nextBox = await next.boundingBox();
    const nextPeekBox = await nextPeek.boundingBox();
    expect(narrowHeroBox!.x).toBeCloseTo(16);
    expect(390 - (narrowHeroBox!.x + narrowHeroBox!.width)).toBeCloseTo(16);
    expect(prevBox!.x).toBeCloseTo(parseFloat(PREVIEW_ARROW_MARGIN_INLINE));
    expect(390 - (nextBox!.x + nextBox!.width)).toBeCloseTo(parseFloat(PREVIEW_ARROW_MARGIN_INLINE));
    expect(nextPeekBox!.width / narrowHeroBox!.width).toBeCloseTo(0.08, 3);
    expect(nextPeekBox!.height / narrowHeroBox!.height).toBeCloseTo(PREVIEW_PEEK_HEIGHT_RATIO);
    await expect(preview).not.toHaveClass(/is-swapping/);

    const centerThumb = preview.locator('.gp-thumb-center');
    const sideThumb = preview.locator('.gp-thumb[data-slot="1"]');
    await expect(sideThumb).toBeVisible();
    await expect(sideThumb).toHaveCSS('opacity', '1');
    await expect(sideThumb.locator('img')).toHaveCSS('border-top-width', '0px');
    await expect(centerThumb.locator('img')).toHaveCSS('border-top-width', '2px');
    for (const { thumbSize, ...viewport } of [
      { width: 320, height: 568, thumbSize: 44 },
      { width: 390, height: 844, thumbSize: 44 },
      { width: 390, height: 430, thumbSize: 44 },
      { width: 500, height: 900, thumbSize: 44 },
      { width: 700, height: 900, thumbSize: 44 },
      { width: 820, height: 1180, thumbSize: 64 },
      { width: 1019, height: 632, thumbSize: 64 },
      { width: 1032, height: 1376, thumbSize: 64 },
      { width: 1365, height: 1024, thumbSize: 64 },
      { width: 1920, height: 1080, thumbSize: 64 },
    ]) {
      await page.setViewportSize(viewport);
      await expect.poll(async () => {
        const box = await hero.boundingBox();
        return box ? box.y : -Infinity;
      }).toBeGreaterThanOrEqual(12 - 1);

      const counterBox = await counter.boundingBox();
      expect(counterBox).not.toBeNull();
      expect(counterBox!.y + counterBox!.height).toBeLessThanOrEqual(viewport.height - 12 + 1);
      const captionBox = (await caption.boundingBox())!;
      const heroBox = (await hero.boundingBox())!;
      expect(captionBox.y + captionBox.height).toBeLessThan(heroBox.y);
      expect(await caption.evaluate((node) => node.scrollHeight)).toBeLessThanOrEqual(captionBox.height);
      if (viewport.width < TIER_MIN_WIDTH_PX.tablet) {
        const slotBox = (await captionSlot.boundingBox())!;
        const closeBox = (await close.boundingBox())!;
        expect(slotBox.width).toBeCloseTo(viewport.width - 32);
        expect(captionBox.y).toBeGreaterThan(closeBox.y + closeBox.height);
        expect(captionBox.height).toBeLessThanOrEqual(60);
      }
      if (viewport.width === 1019) {
        expect(viewport.height - (counterBox!.y + counterBox!.height)).toBeCloseTo(12, 1);
        expect((await captionSlot.boundingBox())!.y).toBeCloseTo(12, 1);
      }

      await expect(centerThumb).toHaveCSS('width', `${thumbSize}px`);
      await expect(centerThumb).toHaveCSS('height', `${thumbSize}px`);
      const thumbnail = await centerThumb.locator('img').boundingBox();
      const selectedSize = thumbSize * (38 / 44) * 1.15;
      expect(thumbnail!.width).toBeCloseTo(selectedSize, 1);
      expect(thumbnail!.height).toBeCloseTo(selectedSize, 1);
    }

    const widePeekBox = await nextPeek.boundingBox();
    const wideArrowBox = await next.boundingBox();
    expect(wideArrowBox!.x).toBeGreaterThan(widePeekBox!.x + widePeekBox!.width);
  });

  test('clamps truncated captions and exposes their full text as a tooltip', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    await page.locator('.gallery-set-original [data-gallery-preview-index="0"]').dispatchEvent('click');

    const preview = page.locator('#gallery-preview');
    const caption = preview.locator('.gp-caption');
    await expect(preview).toBeVisible();

    const longText = 'Bardzo długi opis zdjęcia tortu z wieloma dekoracjami, figurkami, kwiatami i napisem, który nie mieści się w dozwolonej liczbie linii podglądu galerii.';
    await caption.evaluate((node, text) => {
      node.textContent = text;
      window.dispatchEvent(new Event('resize'));
    }, longText);
    await expect(caption).toHaveAttribute('title', longText);
    expect(await caption.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);

    await caption.evaluate((node) => {
      node.textContent = 'Krótki opis';
      window.dispatchEvent(new Event('resize'));
    });
    await expect(caption).not.toHaveAttribute('title');
  });
});
