import { PREVIEW_SWAP_DURATION } from '../../../src/config/gallery';
import { test, expect } from '../fixtures/base-fixture';
import { previewPhotoResponse } from '../fixtures/gallery-preview-photo';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForHydration } from '../helpers/hydration';
import { testConfig } from '../test-config';

type PhotoSources = { gridSrc: string; originalSrc: string; peekSrc: string };

test('mouse drag controls the swap without outrunning normal playback', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install();
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const photos = await page.locator('#gallery-manifest')
    .evaluate((manifest) => JSON.parse(manifest.textContent!) as PhotoSources[]);
  const urls = new Set(photos.slice(0, 4).flatMap((photo) => [photo.gridSrc, photo.originalSrc, photo.peekSrc])
    .map((src) => new URL(src, page.url()).href));
  await page.route((url) => urls.has(url.href), (route) => route.fulfill(previewPhotoResponse));
  await page.locator('.gallery-set-original [data-original-index="0"]').dispatchEvent('click');

  const preview = page.locator('#gallery-preview');
  const hero = preview.locator('.gp-hero');
  const counter = preview.locator('.gp-counter-fraction');
  const arrowBoxes = () => Promise.all([
    preview.locator('.gp-arrow-prev').boundingBox(),
    preview.locator('.gp-arrow-next').boundingBox(),
  ]);
  await expect(hero).toBeVisible();
  await expect(preview.locator('.gp-content')).toHaveCSS('transform', 'none');
  await expect(preview.locator('.gp-peek-next')).toBeVisible();
  await page.evaluate(() => { window.gsap.globalTimeline.timeScale(1); });
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  const duration = PREVIEW_SWAP_DURATION * 1000;
  const centerX = (box: { x: number; width: number }) => box.x + box.width / 2;

  const { x, y, width, height } = (await hero.boundingBox())!;
  const initialArrows = await arrowBoxes();
  const start = { x: x + width / 2, y: y + height / 2 };
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x - 24, start.y);
  await page.clock.runFor(duration);
  const held = (await hero.boundingBox())!;
  expect(held.height).toBeLessThan(height);
  expect(centerX(held)).toBeCloseTo(start.x - 24, 0);
  await expect(preview.locator('.is-incoming')).toHaveCSS('opacity', '1');
  await page.clock.runFor(duration);
  expect(await hero.boundingBox()).toEqual(held);
  await page.mouse.up();
  await page.clock.runFor(duration + 32);
  expect((await hero.boundingBox())!.x).toBeCloseTo(x);
  await expect(counter).toHaveText(/^1 \/ /);

  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x - 96, start.y);
  await page.clock.runFor(32);
  const fast = (await hero.boundingBox())!;
  expect(centerX(fast)).toBeLessThan(start.x);
  expect(centerX(fast)).toBeGreaterThan(start.x - 48);
  await page.mouse.up();
  await expect(counter).toHaveText(/^1 \/ /);
  await page.clock.runFor(duration + 32);
  await expect(counter).toHaveText(/^2 \/ /);
  expect(await arrowBoxes()).toEqual(initialArrows);
  const second = (await hero.boundingBox())!;
  const secondY = second.y + second.height / 2;
  const incoming = preview.locator('.is-incoming');
  await page.mouse.move(centerX(second), secondY);
  await page.mouse.down();
  await page.mouse.move(1275, secondY);
  await page.clock.runFor(duration + 32);
  await expect(incoming).toHaveAttribute('data-photo-index', '0');
  await expect(counter).toHaveText(/^2 \/ /);

  await page.mouse.move(centerX(second) - 160, secondY);
  await page.clock.runFor(32);
  await expect(incoming).toHaveAttribute('data-photo-index', '0');
  expect(await arrowBoxes()).toEqual(initialArrows);
  await page.clock.runFor(duration * 2);
  await expect(incoming).toHaveAttribute('data-photo-index', '2');
  await expect(counter).toHaveText(/^2 \/ /);
  expect(await arrowBoxes()).toEqual(initialArrows);

  // Release over the backdrop rather than over the photo.
  await page.mouse.move(1275, secondY);
  await page.mouse.up();
  await page.clock.runFor(duration * 2 + 32);
  await expect(counter).toHaveText(/^1 \/ /);
  await expect(preview).toBeVisible();
});

test.describe('touch gestures', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test('a held touch waits for a decoded peek, keeps its source, and rewinds on cancellation', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.clock.install();
    await page.goto(`${testConfig.routes.landing}#galeria`);
    await waitForHydration(page);
    const { originalSrc, peekSrc } = await page.locator('#gallery-manifest')
      .evaluate((manifest) => JSON.parse(manifest.textContent!)[1] as PhotoSources);
    const peekGate = Promise.withResolvers<void>();
    const originalGate = Promise.withResolvers<void>();
    const peekUrl = new URL(peekSrc, page.url()).href;
    const originalUrl = new URL(originalSrc, page.url()).href;
    await page.route(peekUrl, async (route) => { await peekGate.promise; await route.fulfill(previewPhotoResponse); });
    await page.route(originalUrl, async (route) => { await originalGate.promise; await route.fulfill(previewPhotoResponse); });

    try {
      await page.locator('#gallery-track').getByRole('button').first().tap();
      const preview = page.locator('#gallery-preview');
      const hero = preview.locator('.gp-hero');
      const incoming = preview.locator('.is-incoming');
      await expect(hero).toBeVisible();
      await expect(hero).toHaveCSS('transform', 'none');
      await page.evaluate(() => { window.gsap.globalTimeline.timeScale(1); });
      await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
      const duration = PREVIEW_SWAP_DURATION * 1000;
      const box = (await hero.boundingBox())!;
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      const input = await context.newCDPSession(page);
      await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await input.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - 110, y }] });
      await page.clock.runFor(duration);
      await expect(incoming).toBeHidden();
      expect(await hero.boundingBox()).toEqual(box);

      peekGate.resolve();
      await expect.poll(async () => {
        await page.clock.runFor(32);
        return incoming.getAttribute('src', { timeout: 200 }).catch(() => null);
      }).toBe(peekSrc);
      const loaded = page.waitForResponse(originalUrl);
      originalGate.resolve();
      await loaded;
      await page.clock.runFor(duration);
      await expect(incoming).toBeVisible();
      await expect(incoming).toHaveAttribute('src', peekSrc);
      expect((await hero.boundingBox())!.height).toBeLessThan(box.height);

      await input.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
      await expect.poll(async () => {
        await page.clock.runFor(16);
        return incoming.isVisible();
      }, { intervals: [10] }).toBe(false);
      expect(await hero.boundingBox()).toEqual(box);
      await expect(preview.locator('.gp-counter-fraction')).toHaveText('1 / 5');

      // Start again before the deferred resting-peek upgrade can run.
      await expect(preview.locator('.gp-peek-next')).toHaveAttribute('src', peekSrc);
      await expect(preview.locator('.gp-thumb[data-index="1"]')).toBeEnabled();
      await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await input.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - 110, y }] });
      await page.clock.runFor(duration);
      await expect(incoming).toHaveAttribute('src', originalSrc);
      await input.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.clock.runFor(duration + 32);
      await expect(preview.locator('.gp-counter-fraction')).toHaveText('2 / 5');
      await input.detach();
    } finally {
      peekGate.resolve();
      originalGate.resolve();
    }
  });

  test('swipes both ways with reduced motion and ignores vertical or unavailable moves', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${testConfig.routes.landing}#galeria`);
    await waitForHydration(page);
    await page.locator('#gallery-track').getByRole('button').first().tap();

    const preview = page.locator('#gallery-preview');
    const hero = preview.locator('.gp-hero');
    const counter = preview.locator('.gp-counter-fraction');
    await expect(hero).toBeVisible();

    const input = await context.newCDPSession(page);
    const swipe = async (dx: number, dy: number) => {
      const box = (await hero.boundingBox())!;
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      for (const step of [0.25, 0.5, 0.75, 1]) {
        await input.send('Input.dispatchTouchEvent', {
          type: 'touchMove', touchPoints: [{ x: x + dx * step, y: y + dy * step }],
        });
      }
      await input.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };

    await swipe(0, 100);
    await expect(counter).toHaveText('1 / 5');
    await swipe(110, 0);
    await expect(counter).toHaveText('1 / 5');
    await swipe(-110, 0);
    await expect(counter).toHaveText('2 / 5');
    await expect(preview).not.toHaveClass(/is-swapping/);
    await swipe(110, 0);
    await expect(counter).toHaveText('1 / 5');
    await input.detach();
  });
});
