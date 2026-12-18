import type { Locator } from '@playwright/test';
import type gsap from 'gsap';
import { FLOAT_ANIMATION_DURATION, HOVER_TRANSITION_DURATION } from '../../../src/config/gallery';
import { TIER_MIN_WIDTH_PX } from '../../../src/config/responsive';
import { test, expect } from '../fixtures/base-fixture';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForAstroPageLoad, waitForHydration } from '../helpers/hydration';
import { navLinkSelector, testConfig } from '../test-config';

type GsapWindow = Window & { gsap: typeof gsap };

async function expectVisibleKeyboardFocus(tile: Locator): Promise<void> {
  await expect(tile).toBeFocused();
  await expect(tile).toHaveCSS('outline-style', 'solid');
  await expect(tile).toHaveCSS('outline-width', '3px');
  const caption = tile.locator('.gallery-hover-caption');
  await expect(caption).toBeVisible();
  await expect(tile.locator('.gallery-hover-caption-slot')).toHaveCSS('opacity', '1');
  // Playwright's visibility alone does not detect clipping by the animated gallery.
  await expect.poll(() => caption.evaluate((node) => {
    const tile = node.closest('button')!.getBoundingClientRect();
    const gallery = node.closest('#gallery-container')!.getBoundingClientRect();
    const scroller = node.closest('.scroll-container')!.getBoundingClientRect();
    const caption = node.getBoundingClientRect();
    const top = Math.max(gallery.top, scroller.top);
    const bottom = Math.min(gallery.bottom, scroller.bottom);
    // An oversized tile can still show its lower focus edge and its entire caption.
    return (tile.height > bottom - top || tile.top >= top - 1) && tile.bottom <= bottom + 1 &&
      caption.top >= top && caption.bottom <= bottom &&
      document.elementFromPoint(caption.left + caption.width / 2, caption.top + caption.height / 2) === node;
  })).toBe(true);
}

async function advanceAndCheckFocus(tile: Locator): Promise<void> {
  const phase = await tile.evaluate((node, rampDuration) => {
    const { gsap } = window as GsapWindow;
    const root = gsap.globalTimeline.pause();
    const loop = gsap.getTweensOf(node.closest('.gallery-column-inner')!)[0];
    const before = loop.progress();
    // Let any erroneous resume ramp finish, then advance far enough to clip the original.
    root.totalTime(root.totalTime() + rampDuration, false);
    root.totalTime(root.totalTime() + loop.duration() / 3, false);
    return { before, after: loop.progress() };
  }, HOVER_TRANSITION_DURATION);
  expect(phase.after).toBeCloseTo(phase.before, 5);
  await expectVisibleKeyboardFocus(tile);
}

test.describe('Gallery preview keyboard access', () => {
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    test(`Tab, Enter, Space and return to the opener (${reducedMotion})`, async ({ page, context }) => {
      await useFallbackFonts(context);
      await page.emulateMedia({ reducedMotion });
      if (reducedMotion === 'reduce') await page.setViewportSize({ width: 1280, height: 420 });
      await page.goto(testConfig.routes.galeria);
      await waitForHydration(page);

      const gallery = page.locator('#gallery-container');
      const scroller = page.locator('.scroll-container');
      const scrollPosition = () => scroller.evaluate((node) => ({ top: node.scrollTop, left: node.scrollLeft }));
      const originals = gallery.locator('.gallery-set-original .gallery-image-wrapper');
      const first = originals.first();
      if (reducedMotion === 'no-preference') {
        await expect(gallery).toHaveClass(/is-looping/);
        await first.evaluate((node) => {
          const { gsap } = window as GsapWindow;
          gsap.globalTimeline.timeScale(1);
          const inner = node.closest('.gallery-column-inner')!;
          gsap.getTweensOf(inner)[0].progress(0.85);
        });
        // This original is initially wholly clipped, even though it has a layout box.
        expect(await first.evaluate((node) =>
          node.getBoundingClientRect().bottom < node.closest('#gallery-container')!.getBoundingClientRect().top,
        )).toBe(true);
      } else {
        await expect(gallery).not.toHaveClass(/is-looping/);
      }

      const activations: number[] = [];
      await gallery.evaluate((node) => {
        const clicks: string[] = [];
        node.addEventListener('click', (event) => {
          if (!(event instanceof MouseEvent) || event.detail !== 0 || !(event.target instanceof Element)) return;
          const tile = event.target.closest<HTMLButtonElement>('button[data-gallery-preview-index]');
          if (!tile) return;
          clicks.push(tile.dataset.galleryPreviewIndex!);
          node.setAttribute('data-test-keyboard-clicks', clicks.join(','));
        });
      });
      await page.locator('#hero-scroll-container').focus();

      const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
      const counter = preview.locator('.gp-counter-fraction');
      const total = await originals.count();
      for (const [i, key] of ['Enter', 'Space'].entries()) {
        const tile = originals.nth(i);
        await page.keyboard.press('Tab');
        await expectVisibleKeyboardFocus(tile);
        const caption = await tile.locator('.gallery-hover-caption').innerText();
        await expect(tile).toHaveAccessibleName(`Otwórz zdjęcie: ${caption}`);
        await expect(tile).toHaveAccessibleDescription('');
        expect((await tile.ariaSnapshot()).trim().split('\n')).toHaveLength(1);

        const index = Number(await tile.getAttribute('data-gallery-preview-index'));
        const before = await scrollPosition();
        if (i === 1) expect(before.top).toBeGreaterThan(0);
        await page.keyboard.press(key);
        await expect(preview).toBeVisible();
        await expect(counter).toHaveText(`${index + 1} / ${total}`);
        activations.push(index);
        await expect(gallery).toHaveAttribute('data-test-keyboard-clicks', activations.join(','));

        // Close from a different photo, so focus must go to the opener, not that photo.
        if (i === 0) {
          await page.keyboard.press('ArrowRight');
          await expect(counter).toHaveText(`${index + 2} / ${total}`);
        }
        await page.keyboard.press('Escape');
        await expect(preview).not.toBeVisible();
        await expectVisibleKeyboardFocus(tile);
        expect(await scrollPosition()).toEqual(before);
      }
    });
  }

  for (const resizeWithPreview of [false, true]) {
    test(`same-tier resize keeps the opener visible ${resizeWithPreview ? 'after Escape' : 'while focused'}`, async ({ page, context }) => {
      await useFallbackFonts(context);
      await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.laptop, height: 600 });
      await page.goto(testConfig.routes.galeria);
      await waitForHydration(page);

      const gallery = page.locator('#gallery-container');
      const originals = gallery.locator('.gallery-set-original button');
      const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
      // Use a tile several rows down so resizing moves it beyond the old scroll position.
      await originals.nth(9).focus();
      await page.keyboard.press('Tab');
      const opener = originals.nth(10);
      await expectVisibleKeyboardFocus(opener);
      if (resizeWithPreview) {
        await page.keyboard.press('Enter');
        await expect(preview).toBeVisible();
      }

      const loopHeight = () => gallery.evaluate((node) => node.style.getPropertyValue('--gallery-loop-height'));
      const before = await loopHeight();
      await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.desktop - 1, height: 600 });
      await expect.poll(loopHeight).not.toBe(before);
      if (resizeWithPreview) {
        await page.keyboard.press('Escape');
        await expect(preview).not.toBeVisible();
      }
      await expectVisibleKeyboardFocus(opener);
    });
  }

  test('Back after Forward pauses the loop on the restored opener, not the intervening Tab target', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    const originals = page.locator('#gallery-container .gallery-set-original button');
    const opener = originals.first();
    const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
    await page.locator('#hero-scroll-container').focus();
    await page.keyboard.press('Tab');
    await expectVisibleKeyboardFocus(opener);
    await page.keyboard.press('Enter');
    await expect(preview).toBeVisible();
    await page.goBack();
    await expectVisibleKeyboardFocus(opener);

    await page.keyboard.press('Tab');
    await expectVisibleKeyboardFocus(originals.nth(1));
    await page.goForward();
    await expect(preview).toBeVisible();
    await page.goBack();
    await expect(preview).not.toBeVisible();
    await advanceAndCheckFocus(opener);
  });

  test('the loop adopts a tile focused before the gallery module loads', async ({ page, context }) => {
    await useFallbackFonts(context);
    const galleryModule = /\/(?:src\/pages\/galeria\.astro\?[^/]*type=script[^/]*|_astro\/galeria\.astro_astro_type_script_[^/]+\.js)$/;
    let releaseModule!: () => void;
    const held = new Promise<void>((resolve) => { releaseModule = resolve; });
    await page.route(galleryModule, async (route) => {
      await held;
      await route.continue();
    });
    try {
      const requested = page.waitForRequest(galleryModule);
      await page.goto(testConfig.routes.galeria, { waitUntil: 'commit' });
      await requested;
      const gallery = page.locator('#gallery-container');
      const opener = gallery.locator('.gallery-set-original button').first();
      await expect(gallery).not.toHaveClass(/is-looping/);
      await page.locator('#hero-scroll-container').focus();
      await page.keyboard.press('Tab');
      await expectVisibleKeyboardFocus(opener);

      releaseModule();
      await expect(gallery).toHaveClass(/is-looping/);
      await waitForHydration(page);
      await advanceAndCheckFocus(opener);
    } finally {
      releaseModule();
    }
  });

  test('real pointer movement floats a neighbor without covering keyboard focus', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.setViewportSize({ width: TIER_MIN_WIDTH_PX.laptop, height: 1000 });
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    const gallery = page.locator('#gallery-container');
    const originals = gallery.locator('.gallery-set-original button');
    const opener = originals.first();
    const neighbor = originals.nth(1);
    await gallery.evaluate((node) => {
      const { gsap } = window as GsapWindow;
      gsap.globalTimeline.pause();
      gsap.getTweensOf(node.querySelector('.gallery-column-inner')!)[0].progress(0);
    });
    await page.locator('#hero-scroll-container').focus();
    await page.keyboard.press('Tab');
    await expectVisibleKeyboardFocus(opener);

    await neighbor.hover();
    await expect(neighbor).toHaveClass(/is-floating/);
    await page.evaluate((duration) => {
      const root = (window as GsapWindow).gsap.globalTimeline;
      root.totalTime(root.totalTime() + duration, false);
    }, FLOAT_ANIMATION_DURATION);
    await expect(neighbor.locator('.gallery-hover-caption-slot')).toHaveCSS('opacity', '1');
    await expectVisibleKeyboardFocus(opener);

    // Opening from the keyboard interrupts the float while the pointer is still on its tile.
    await page.evaluate(() => {
      (window as GsapWindow).gsap.globalTimeline.resume().timeScale(1);
    });
    await page.keyboard.press('Enter');
    await expect(page.locator('#gallery-preview')).toHaveAttribute('open', '');
    await expect(gallery.locator('.is-floating, .is-elevated')).toHaveCount(0);
    await expect(neighbor).toHaveCSS('transform', 'none');
    await expect(neighbor.locator('img')).toHaveCSS('transform', 'none');
    await expect(neighbor.locator('.gallery-hover-caption-slot')).toHaveCSS('opacity', '0');
  });

  test('loop copies never receive focus but open on pointer click after an Astro swap', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.galeria);
    await waitForHydration(page);
    for (const route of ['kontakt', 'galeria'] as const) {
      const loaded = waitForAstroPageLoad(page);
      await page.locator(navLinkSelector(route)).click();
      await loaded;
    }

    const gallery = page.locator('#gallery-container');
    const originals = gallery.locator('.gallery-set-original .gallery-image-wrapper');
    const duplicates = gallery.locator('.gallery-set-duplicate');
    await expect(gallery).toHaveClass(/is-looping/);
    await expect(duplicates.locator('.gallery-image-wrapper')).toHaveCount(await originals.count());
    await expect(gallery.getByRole('button')).toHaveCount(await originals.count());
    await expect(duplicates.locator('button, a[href], [tabindex], [contenteditable]')).toHaveCount(0);
    expect(await duplicates.first().ariaSnapshot()).toBe('');

    const columns = gallery.locator('.gallery-column:not(.is-hidden)');
    await columns.first().locator('.gallery-set-original button').last().focus();
    await page.keyboard.press('Tab');
    const next = columns.nth(1).locator('.gallery-set-original button').first();
    await expectVisibleKeyboardFocus(next);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(duplicates.locator('.gallery-image-wrapper')).toHaveCount(0);
    await expectVisibleKeyboardFocus(next);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(gallery).toHaveClass(/is-looping/);
    await expectVisibleKeyboardFocus(next);
    await page.locator('#hero-scroll-container').focus();

    const hit = await gallery.evaluate(async (node) => {
      const { gsap } = window as GsapWindow;
      const inner = node.querySelector('.gallery-column-inner')!;
      gsap.getTweensOf(inner)[0].pause().progress(0.995);
      node.scrollIntoView({ block: 'start', behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      const { left, width } = inner.getBoundingClientRect();
      const scroller = node.closest('.scroll-container')!.getBoundingClientRect();
      const x = left + width / 2;
      for (let y = scroller.top + 70; y < scroller.bottom; y += 10) {
        const tile = document.elementFromPoint(x, y)?.closest<HTMLElement>('.gallery-set-duplicate .gallery-image-wrapper');
        if (tile) return { x, y, index: Number(tile.dataset.galleryPreviewIndex) };
      }
      throw new Error('No visible loop copy to click');
    });
    await page.mouse.click(hit.x, hit.y);
    const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
    await expect(preview).toBeVisible();
    await expect(preview.locator('.gp-counter-fraction')).toHaveText(`${hit.index + 1} / ${await originals.count()}`);
  });
});
