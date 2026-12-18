import type { Locator } from '@playwright/test';
import { PREVIEW_PEEK_FILTER, PREVIEW_PEEK_OPACITY, PREVIEW_SWAP_DURATION } from '../../../src/config/gallery';
import { test, expect } from '../fixtures/base-fixture';
import { previewPhotoResponse } from '../fixtures/gallery-preview-photo';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForHydration } from '../helpers/hydration';
import { testConfig } from '../test-config';

const swapId = 'gallery-preview-swap';

type Photo = { index: number; alt: string; gridSrc: string; originalSrc: string; peekSrc: string };

async function visiblePhoto(locator: Locator) {
  return locator.evaluate((image) => {
    const box = image.getBoundingClientRect();
    const { clipPath, opacity } = getComputedStyle(image);
    const inset = clipPath.match(/^inset\(([^)]+)\)/)?.[1].split(' round ')[0] ?? '0%';
    const [top, right = top, , left = right] = inset.split(' ').map(parseFloat);
    return {
      left: box.left + left / 100 * box.width,
      right: box.right - right / 100 * box.width,
      height: box.height,
      opacity: Number(opacity),
    };
  });
}

test('normal playback lands in both directions and ignores extra navigation until landing', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install();
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const urls = new Set(photos.slice(0, 5).flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc])
    .map((src) => new URL(src, page.url()).href));
  await page.route((url) => urls.has(url.href), (route) => route.fulfill(previewPhotoResponse));
  await page.locator('.gallery-set-original [data-original-index="1"]').dispatchEvent('click');

  const preview = page.locator('#gallery-preview');
  const hero = preview.locator('.gp-hero');
  const counter = preview.locator('.gp-counter-fraction');
  const caption = preview.locator('.gp-caption');
  const selected = preview.locator('.gp-thumb[aria-current="true"]');
  const next = preview.getByRole('button', { name: 'Następne zdjęcie' });
  await expect(hero).toHaveAttribute('src', photos[1].originalSrc);
  await expect(preview.locator('.gp-content')).toHaveCSS('opacity', '1');
  await expect(preview.locator('.gp-peek-next')).toHaveAttribute('src', photos[2].originalSrc);

  // Advance the browser clock rather than seeking or completing the GSAP timeline directly.
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(1); });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  const duration = PREVIEW_SWAP_DURATION * 1000;
  const centerX = (box: { x: number; width: number }) => box.x + box.width / 2;
  for (const [start, target] of [[1, 2], [2, 1]]) {
    const direction = Math.sign(target - start);
    const startBox = (await hero.boundingBox())!;
    if (direction > 0) await next.dispatchEvent('click');
    else await page.keyboard.press('ArrowLeft');

    const outgoing = preview.locator('.is-outgoing');
    await expect(outgoing).toBeVisible();
    await page.clock.runFor(Math.round(duration / 4));
    const early = (await outgoing.boundingBox())!;
    expect(early.height).toBeLessThan(startBox.height);
    expect((centerX(early) - centerX(startBox)) * direction).toBeLessThan(0);

    await expect(next).toBeDisabled();
    await page.keyboard.press('ArrowRight');
    await page.clock.runFor(Math.round(duration / 2));
    const late = (await outgoing.boundingBox())!;
    expect(late.height).toBeLessThan(early.height);
    expect((centerX(late) - centerX(early)) * direction).toBeLessThan(0);
    await expect(counter).toHaveText(`${start + 1} / ${photos.length}`);
    await expect(caption).toHaveText(photos[start].alt);
    await expect(selected).toHaveAttribute('data-index', String(start));

    await page.clock.runFor(Math.round(duration / 4) + 32);
    await expect(outgoing).toBeHidden();
    await expect(hero).toHaveAttribute('src', photos[target].originalSrc);
    await expect(caption).toHaveText(photos[target].alt);
    await expect(counter).toHaveText(`${target + 1} / ${photos.length}`);
    await expect(selected).toHaveAttribute('data-index', String(target));
    await expect(next).toBeEnabled();

    await page.clock.runFor(duration + 32);
    await expect(counter).toHaveText(`${target + 1} / ${photos.length}`);
    await expect(next).toBeEnabled();
  }
});

test('both photos steadily accelerate to halfway, then steadily brake in both directions', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const urls = new Set(photos.slice(0, 3).flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc])
    .map((src) => new URL(src, page.url()).href));
  await page.route((url) => urls.has(url.href), (route) => route.fulfill(previewPhotoResponse));

  // The gallery tiles keep moving until the preview opens.
  await page.locator('.gallery-set-original [data-original-index="0"]').dispatchEvent('click');
  const preview = page.locator('#gallery-preview');
  const hero = preview.locator('.gp-hero');
  const counter = preview.locator('.gp-counter-fraction');
  const caption = preview.locator('.gp-caption');
  const incoming = preview.locator('.is-incoming');
  const outgoing = preview.locator('.is-outgoing');
  await expect(hero).toHaveAttribute('src', photos[0].originalSrc);
  await expect(preview.locator('.gp-content')).toHaveCSS('opacity', '1');
  // Freeze playback without pausing the GSAP setup writes.
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
  const seek = (progress: number) => page.evaluate(({ swapId, progress }) => {
    window.gsap.getById(swapId)?.pause().progress(progress);
  }, { swapId, progress });

  for (const direction of [1, -1] as const) {
    const start = direction === 1 ? 0 : 1;
    const target = start + direction;
    const peekSide = direction === 1 ? 'next' : 'prev';
    const exitSide = direction === 1 ? 'prev' : 'next';
    const enteringPeek = preview.locator(`.gp-peek-${peekSide}`);
    await expect(enteringPeek).toBeVisible();
    await expect(enteringPeek).toHaveAttribute('src', photos[target].originalSrc);
    await expect(enteringPeek).toHaveCSS('filter', PREVIEW_PEEK_FILTER);
    await enteringPeek.evaluate((image) => image.setAttribute('data-entering-test', 'true'));
    await hero.evaluate((image) => image.setAttribute('data-outgoing-test', 'true'));
    const peek = (await enteringPeek.boundingBox())!;
    const frame = (await preview.locator('.gp-hero-frame').boundingBox())!;
    await preview.locator(`.gp-arrow-${peekSide}`).click();
    await expect(incoming).toBeVisible();
    await expect(outgoing).toHaveAttribute('src', photos[start].originalSrc);
    await expect(outgoing).toHaveAttribute('data-outgoing-test', 'true');
    await expect(incoming).toHaveAttribute('data-entering-test', 'true');

    const enterStart = await visiblePhoto(incoming);
    expect(enterStart.left).toBeCloseTo(peek.x, 0);
    expect(enterStart.height).toBeCloseTo(peek.height, 0);
    expect(enterStart.opacity).toBe(1);
    await expect(incoming).toHaveCSS('filter', 'none');
    await seek(0.1);
    const earlyIncoming = await visiblePhoto(incoming);
    const earlyOutgoing = await visiblePhoto(outgoing);
    expect(earlyIncoming.height).toBeGreaterThan(enterStart.height);
    expect(earlyIncoming.opacity).toBe(1);
    expect(earlyOutgoing.height).toBeLessThan(frame.height);
    expect(earlyOutgoing.opacity).toBeCloseTo(0.935, 4);
    await expect(outgoing).toHaveCSS('filter', 'blur(0.1px) brightness(0.98) saturate(0.97)');
    await seek(0.5);
    const entering = await visiblePhoto(incoming);
    const leaving = await visiblePhoto(outgoing);
    expect(leaving.opacity).toBeCloseTo(0.675, 4);
    await expect(outgoing).toHaveCSS('filter', 'blur(0.5px) brightness(0.9) saturate(0.85)');
    const overlapLeft = Math.max(leaving.left, entering.left);
    const overlapRight = Math.min(leaving.right, entering.right);
    expect((overlapRight - overlapLeft) / (leaving.right - leaving.left)).toBeCloseTo(0.3);
    expect(await incoming.evaluate((image, { x, y }) => document.elementFromPoint(x, y) === image, {
      x: (overlapLeft + overlapRight) / 2, y: frame.y + frame.height / 2,
    })).toBe(true);

    const samples = await page.evaluate((swapId) => {
      const timeline = window.gsap.getById(swapId) as gsap.core.Timeline;
      const images = ['.is-incoming', '.is-outgoing'].map((selector) => document.querySelector(selector)!);
      return [0, 0.125, 0.25, 0.375, 0.495, 0.5, 0.505, 0.625, 0.75, 0.875].map((progress) => {
        timeline.progress(progress);
        const centers = images.map((image) => {
          const box = image.getBoundingClientRect();
          return box.left + box.width / 2;
        });
        return { progress, centers };
      });
    }, swapId);

    await seek(0.99);
    const nearlyLanded = await visiblePhoto(incoming);
    const retiring = await visiblePhoto(outgoing);
    expect(nearlyLanded.height).toBeGreaterThan(entering.height);
    expect(retiring.height).toBeLessThan(leaving.height);
    expect(retiring.opacity).toBeLessThan(1);
    await expect(counter).toHaveText(`${start + 1} / ${photos.length}`);
    await expect(caption).toHaveText(photos[start].alt);

    await seek(1);
    const landed = (await hero.boundingBox())!;
    expect(nearlyLanded.height).toBeLessThan(landed.height);
    expect(landed.height - nearlyLanded.height).toBeLessThan(3);
    await expect(counter).toHaveText(`${target + 1} / ${photos.length}`);
    await expect(caption).toHaveText(photos[target].alt);
    const exitPeek = preview.locator(`.gp-peek-${exitSide}`);
    await expect(exitPeek).toHaveAttribute('src', photos[start].originalSrc);
    await expect(exitPeek).toHaveAttribute('data-outgoing-test', 'true');
    await expect(exitPeek).toHaveCSS('opacity', String(PREVIEW_PEEK_OPACITY));
    await expect(exitPeek).toHaveCSS('filter', PREVIEW_PEEK_FILTER);
    const landedPeek = (await exitPeek.boundingBox())!;
    const endCenters = [landed, landedPeek].map((box) => box.x + box.width / 2);
    const startCenters = samples[0].centers;
    const distances = endCenters.map((end, i) => end - startCenters[i]);
    expect(Math.abs(distances[0] - distances[1])).toBeGreaterThan(1);
    for (const { progress, centers } of samples) {
      const travelFraction = progress <= 0.5 ? 2 * progress ** 2 : 1 - 2 * (1 - progress) ** 2;
      for (let i = 0; i < 2; i++) {
        expect(centers[i]).toBeCloseTo(startCenters[i] + distances[i] * travelFraction, 0);
      }
    }
    await expect(incoming).toBeHidden();
    await expect(hero).toHaveCSS('opacity', '1');
    await expect(hero).toHaveCSS('filter', 'none');
    await expect(hero).toHaveAttribute('src', photos[target].originalSrc);
    await expect(hero).toHaveAttribute('data-entering-test', 'true');
    await exitPeek.evaluate((image) => image.removeAttribute('data-outgoing-test'));
    await hero.evaluate((image) => image.removeAttribute('data-entering-test'));
  }
});

test('the following peek fills the space behind the incoming photo and lands with it', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const urls = new Set(photos.slice(0, 4).flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc])
    .map((src) => new URL(src, page.url()).href));
  await page.route((url) => urls.has(url.href), (route) => route.fulfill(previewPhotoResponse));

  await page.locator('.gallery-set-original [data-original-index="1"]').dispatchEvent('click');
  const preview = page.locator('#gallery-preview');
  await expect(preview.locator('.gp-content')).toHaveCSS('opacity', '1');
  const seek = (progress: number) => page.evaluate(({ swapId, progress }) => {
    window.gsap.getById(swapId)?.pause().progress(progress);
  }, { swapId, progress });
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });

  for (const direction of [1, -1] as const) {
    const nextIndex = direction === 1 ? 2 : 1;
    const side = direction === 1 ? 'next' : 'prev';
    await expect(preview.locator(`.gp-thumb[data-slot="${2 * direction}"]`)).toBeEnabled();
    await preview.locator(`.gp-arrow-${side}`).click();
    const following = preview.locator('.is-following');
    await expect(following).toHaveAttribute('src', photos[nextIndex + direction].originalSrc);
    await following.evaluate((element) => element.setAttribute('data-following-test', 'true'));
    const startBox = (await following.boundingBox())!;
    const startClip = await visiblePhoto(following);
    expect(startClip.right - startClip.left).toBeLessThan(0.5);

    await seek(0.85);
    const movingBox = (await following.boundingBox())!;
    const movingClip = await visiblePhoto(following);
    const incoming = await visiblePhoto(preview.locator('.is-incoming'));
    expect(direction * (startBox.x - movingBox.x)).toBeGreaterThan(1);
    expect(movingClip.right - movingClip.left).toBeGreaterThan(1);
    expect(movingClip.right - movingClip.left).toBeLessThan(startBox.width);
    const gap = direction === 1 ? movingClip.left - incoming.right : incoming.left - movingClip.right;
    expect(gap).toBeGreaterThanOrEqual(-0.5);

    await seek(0.999);
    const almostThere = await visiblePhoto(following);
    await seek(1);
    const landed = preview.locator(`.gp-peek-${side}`);
    await expect(landed).toHaveAttribute('data-following-test', 'true');
    const landedBox = (await landed.boundingBox())!;
    expect(almostThere.left).toBeCloseTo(landedBox.x, 0);
    expect(almostThere.right).toBeCloseTo(landedBox.x + landedBox.width, 0);
    await expect(preview.locator('.gp-peek.is-following')).toHaveCount(0);
    await landed.evaluate((element) => element.removeAttribute('data-following-test'));
  }
});

test('the peek handoff never reveals an unloaded or stale photo', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const assetUrl = (src: string) => new URL(src, page.url()).href;
  const peekUrls = new Set([photos[0].peekSrc, photos[2].peekSrc, photos[2].originalSrc].map(assetUrl));
  const mockedUrls = new Set(photos.slice(0, 3).flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc]).map(assetUrl));
  let releasePeeks!: () => void;
  const peekGate = new Promise<void>((resolve) => { releasePeeks = resolve; });
  await page.route((url) => mockedUrls.has(url.href), async (route) => {
    if (peekUrls.has(route.request().url())) await peekGate;
    await route.fulfill(previewPhotoResponse);
  });

  try {
    await page.locator('.gallery-set-original [data-original-index="0"]').dispatchEvent('click');
    const preview = page.locator('#gallery-preview');
    const outgoingPeek = preview.locator('.gp-peek-prev');
    const newPeek = preview.locator('.gp-peek-next');
    await expect(preview.locator('.gp-hero')).toHaveAttribute('src', photos[0].originalSrc);
    await expect(preview.locator('.gp-content')).toHaveCSS('opacity', '1');
    await expect(newPeek).toBeVisible();
    await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
    await page.keyboard.press('ArrowRight');
    await expect(preview).toHaveClass(/is-swapping/);
    await page.evaluate((id) => { window.gsap.getById(id)?.progress(1); }, swapId);
    await expect(preview.locator('.gp-counter-fraction')).toHaveText(`2 / ${photos.length}`);

    // The departing image is already on screen, so it should not wait on a new URL.
    expect.soft(await outgoingPeek.isVisible()).toBe(true);
    expect.soft(await outgoingPeek.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    expect.soft(await newPeek.isVisible()).toBe(false);
    releasePeeks();
    await expect(newPeek).toBeVisible();
    await expect(newPeek).toHaveAttribute('src', photos[2].originalSrc);
  } finally {
    releasePeeks();
  }
});

test('all five strip targets load originals immediately and each becomes selectable when ready', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const assetUrl = (src: string) => new URL(src, page.url()).href;
  const urls = new Map(photos.map((photo) => [assetUrl(photo.originalSrc), photo.index]));
  const fallbacks = new Set(photos.flatMap((photo) => [photo.gridSrc, photo.peekSrc]).map(assetUrl));
  const requests: number[] = [];
  const gates = new Map<number, { wait: Promise<void>; release: () => void }>();
  for (const index of [2, 3, 4, 5, 6, 7, 8, 9]) {
    let release!: () => void;
    const wait = new Promise<void>((resolve) => { release = resolve; });
    gates.set(index, { wait, release });
  }
  await page.route((url) => urls.has(url.href) || fallbacks.has(url.href), async (route) => {
    const index = urls.get(route.request().url());
    if (index != null) {
      requests.push(index);
      await gates.get(index)?.wait;
      if (index === 8) return route.abort();
    }
    await route.fulfill(previewPhotoResponse);
  });

  try {
    await page.locator('.gallery-set-original [data-original-index="5"]').dispatchEvent('click');
    const preview = page.locator('#gallery-preview');
    const counter = preview.locator('.gp-counter-fraction');
    const thumb = (slot: number) => preview.locator(`.gp-thumb[data-slot="${slot}"]`);
    await expect.poll(() => [...requests].sort((a, b) => a - b)).toEqual([2, 3, 4, 5, 6, 7, 8]);
    await expect(preview.locator('.gp-peek-next')).toHaveAttribute('src', photos[6].peekSrc);
    await expect(thumb(2)).toBeDisabled();
    await thumb(2).press('Enter');
    await expect(counter).toHaveText(`6 / ${photos.length}`);

    gates.get(5)!.release();
    gates.get(6)!.release();
    gates.get(7)!.release();
    await expect(preview.locator('.gp-peek-next')).toHaveAttribute('src', photos[6].originalSrc);
    await expect(thumb(2)).toBeEnabled();
    await expect(thumb(-2)).toBeDisabled();
    await expect(preview.locator('.gp-content')).toHaveCSS('opacity', '1');
    await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
    await thumb(2).press('Enter');
    await expect(preview.locator('.is-incoming')).toHaveAttribute('src', photos[7].originalSrc);
    await page.evaluate((id) => { window.gsap.getById(id)?.progress(1); }, swapId);
    await expect(counter).toHaveText(`8 / ${photos.length}`);
    await expect(thumb(0)).toBeFocused();
    await expect(thumb(0)).toHaveAttribute('aria-current', 'true');
    await expect(thumb(-2)).toBeEnabled();
    await expect.poll(() => requests.includes(9)).toBe(true);
    expect(requests.filter((index) => index === 5)).toHaveLength(1);

    const failed = page.waitForEvent('requestfailed', (request) => urls.get(request.url()) === 8);
    gates.get(8)!.release();
    await failed;
    await expect(thumb(1)).toBeDisabled();
    await expect(preview.locator('.gp-peek-next')).toHaveAttribute('src', photos[8].peekSrc);
    await thumb(-2).press('Enter');
    await expect(preview.locator('.is-incoming')).toHaveAttribute('src', photos[5].originalSrc);
    await page.evaluate((id) => { window.gsap.getById(id)?.progress(1); }, swapId);
    await expect(counter).toHaveText(`6 / ${photos.length}`);
  } finally {
    for (const gate of gates.values()) gate.release();
  }
});

test('preview opens as a group and navigation waits for the entrance', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const urls = new Set(photos.slice(0, 3).flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc])
    .map((src) => new URL(src, page.url()).href));
  await page.route((url) => urls.has(url.href), (route) => route.fulfill(previewPhotoResponse));
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
  await page.locator('.gallery-set-original [data-original-index="0"]').dispatchEvent('click');

  const preview = page.locator('#gallery-preview');
  const content = preview.locator('.gp-content');
  const selectors = ['.gp-hero', '.gp-peek-next', '.gp-close'];
  const parts = selectors.map((selector) => preview.locator(selector));
  for (const part of parts) await expect(part).toBeVisible();
  await content.evaluate((group) => { window.gsap.getTweensOf(group)[0].pause().progress(0.25); });
  const openingOpacity = await content.evaluate((group) => Number(getComputedStyle(group).opacity));
  expect(openingOpacity).toBeGreaterThan(0);
  expect(openingOpacity).toBeLessThan(1);

  await page.setViewportSize({ width: 1280, height: 840 });
  const frame = preview.locator('.gp-hero-frame');
  await expect.poll(async () => {
    const [heroBox, frameBox] = await Promise.all([parts[0].boundingBox(), frame.boundingBox()]);
    return Math.abs(heroBox!.width - frameBox!.width);
  }).toBeLessThan(0.1);
  const [heroWidth, peekWidth, closeWidth] = await Promise.all(parts.map(async (part) => (await part.boundingBox())!.width));

  await page.keyboard.press('ArrowRight');
  await expect(preview.locator('.gp-arrow-next')).toBeDisabled();
  await expect(preview).not.toHaveClass(/is-swapping/);
  expect(await content.evaluate((group) => Number(getComputedStyle(group).opacity))).toBe(openingOpacity);

  const landedWidths = await content.evaluate((group, selectors) => {
    window.gsap.getTweensOf(group)[0].progress(1);
    return selectors.map((selector) => group.querySelector(selector)!.getBoundingClientRect().width);
  }, selectors);
  const ratio = closeWidth / landedWidths[2];
  expect(ratio).toBeLessThan(1);
  expect(heroWidth / landedWidths[0]).toBeCloseTo(ratio);
  expect(peekWidth / landedWidths[1]).toBeCloseTo(ratio);
  await expect(preview).toHaveClass(/is-swapping/);
  await expect(preview.locator('.is-outgoing')).toHaveCSS('opacity', '1');
});

test('closing retraces the foreground entrance from its current pose', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });

  const preview = page.locator('#gallery-preview');
  const content = preview.locator('.gp-content');
  const tile = page.locator('.gallery-set-original [data-original-index="1"]');
  const seekPose = (progress: number) => content.evaluate((group, progress) => {
    window.gsap.getTweensOf(group)[0].pause().progress(progress);
    const { opacity, transform } = getComputedStyle(group);
    return { opacity: Number(opacity), transform };
  }, progress);

  for (const start of [1, 0.6]) {
    await tile.dispatchEvent('click');
    await expect(preview).toBeVisible();
    const openingPose = await seekPose(0.25);
    expect(openingPose.opacity).toBeGreaterThan(0);
    expect(openingPose.opacity).toBeLessThan(1);
    const startPose = await seekPose(start);

    await page.keyboard.press('Escape');
    await expect.poll(() => content.evaluate((group) =>
      window.gsap.getTweensOf(group)[0]?.reversed(),
    )).toBe(true);
    const closingOpacity = await content.evaluate((group) => Number(getComputedStyle(group).opacity));
    expect(closingOpacity).toBeCloseTo(startPose.opacity);
    expect(await seekPose(0.25)).toEqual(openingPose);
    await expect(preview).toBeVisible();

    await seekPose(0);
    await expect(preview).toBeHidden();
  }
});

test('a distant jump waits for the target, ignores extra navigation, and restores neighboring peeks', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest').evaluate((manifest): Photo[] => JSON.parse(manifest.textContent!));
  const target = photos.at(-1)!;
  let releaseTarget!: () => void;
  const targetGate = new Promise<void>((resolve) => { releaseTarget = resolve; });
  const assetUrl = (src: string) => new URL(src, page.url()).href;
  const loadingUrls = new Set([target.gridSrc, target.originalSrc].map(assetUrl));
  const mockedUrls = new Set(photos.flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc]).map(assetUrl));
  await page.route((url) => mockedUrls.has(url.href), async (route) => {
    if (loadingUrls.has(route.request().url())) await targetGate;
    await route.fulfill(previewPhotoResponse);
  });

  await page.locator('.gallery-set-original [data-original-index="0"]').dispatchEvent('click');
  const preview = page.locator('#gallery-preview');
  const hero = preview.locator('.gp-hero');
  const counter = preview.locator('.gp-counter-fraction');
  const incoming = preview.locator('.is-incoming');
  const outgoing = preview.locator('.is-outgoing');
  const replacement = preview.locator('.is-replacement');
  const next = preview.locator('.gp-arrow-next');
  try {
    await expect(hero).toHaveAttribute('src', photos[0].originalSrc);
    await expect(hero).toHaveCSS('opacity', '1');
    await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
    await page.keyboard.press('End');
    await expect(next).toBeDisabled();
    await expect(incoming).toBeHidden();
    await page.keyboard.press('ArrowRight');
    await expect(counter).toHaveText(`1 / ${photos.length}`);
    releaseTarget();
    await expect(incoming).toBeVisible();
    expect([target.gridSrc, target.originalSrc]).toContain(await incoming.getAttribute('src'));
    await expect(replacement).toHaveAttribute('src', photos.at(-2)!.peekSrc);
    await expect(replacement).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Home');

    await page.evaluate((id) => { window.gsap.getById(id)?.pause().progress(0.95); }, swapId);
    expect((await visiblePhoto(outgoing)).opacity).toBeCloseTo(0.05, 4);
    expect((await visiblePhoto(replacement)).opacity).toBeGreaterThan(0);
    await expect(replacement).toHaveCSS('filter', PREVIEW_PEEK_FILTER);
    await page.evaluate((id) => { window.gsap.getById(id)?.progress(1); }, swapId);
    await expect(counter).toHaveText(`${photos.length} / ${photos.length}`);
    await expect(preview.locator('.gp-peek-prev')).toHaveAttribute('src', photos.at(-2)!.originalSrc);
    await expect(preview.locator('.gp-peek-next')).toBeHidden();
    await expect(preview.locator('.gp-arrow-prev')).toBeEnabled();
    await expect(next).toBeDisabled();

    // Close is still available, and an interrupted swap must not leave layers or a lock behind.
    await page.keyboard.press('Home');
    await expect(incoming).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(incoming).toBeHidden();
    await page.evaluate((timeScale) => { window.gsap.globalTimeline.timeScale(timeScale); }, testConfig.animationTimeScale);
    await expect(preview).toBeHidden();
    await page.goForward();
    await expect(preview).toBeVisible();
    await expect(counter).toHaveText(`${photos.length} / ${photos.length}`);
    await expect(preview.locator('.gp-arrow-prev')).toBeEnabled();

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(() => { window.gsap.globalTimeline.timeScale(0.000001); });
    await page.keyboard.press('Home');
    await expect(counter).toHaveText(`1 / ${photos.length}`);
    await expect(incoming).toBeHidden();
    await expect(hero).toHaveCSS('filter', 'none');
    await expect(preview.locator('.gp-peek-next')).toHaveCSS('filter', PREVIEW_PEEK_FILTER);
  } finally {
    releaseTarget();
  }
});
