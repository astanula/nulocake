import type { Locator } from '@playwright/test';
import type gsap from 'gsap';
import { COLUMN_SPEEDS, GALLERY_COLUMNS_BY_TIER, GALLERY_IMAGE_GAP_BY_TIER } from '../../../src/config/gallery';
import { TIER_MIN_WIDTH_PX, type ViewportTierId } from '../../../src/config/responsive';
import { test, expect } from '../fixtures/base-fixture';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForHydration } from '../helpers/hydration';
import { testConfig } from '../test-config';

type GsapWindow = Window & { gsap: typeof gsap };

test('adding gallery rows lengthens the loop without speeding it up', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const gallery = page.locator('#gallery-container');
  await expect(gallery).toHaveClass(/is-looping/);

  const loopMetrics = () => gallery.evaluate((node) => {
    const g = (window as GsapWindow).gsap;
    return [...node.querySelectorAll('.gallery-column:not(.is-hidden) .gallery-column-inner')].map((inner) => {
      const duration = g.getTweensOf(inner)[0].duration();
      const distance = inner.getBoundingClientRect().height / 2;
      return { duration, speed: Number((distance / duration).toFixed(3)) };
    });
  });
  const before = await loopMetrics();
  expect(before.map(({ speed }) => speed)).toEqual([...COLUMN_SPEEDS]);

  await gallery.evaluate((node) => {
    node.querySelectorAll('.gallery-set-original, .gallery-set-duplicate').forEach((set) => {
      if (set.lastElementChild) set.append(set.lastElementChild.cloneNode(true));
    });
  });

  await expect.poll(async () => (await loopMetrics()).map(({ speed }) => speed))
    .toEqual(before.map(({ speed }) => speed));
  const after = await loopMetrics();
  after.forEach(({ duration }, i) => expect(duration).toBeGreaterThan(before[i].duration));
});

test('preview Back and Forward preserve the gallery and the last viewed photo', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const gallery = page.locator('#gallery-container');
  await expect(gallery).toHaveClass(/is-looping/);
  await gallery.evaluate((node) => node.setAttribute('data-test-instance', 'original'));
  const finalPhoto = await page.locator('#gallery-manifest').evaluate((node) => {
    const photos = JSON.parse(node.textContent ?? '[]') as { gridSrc: string; originalSrc: string }[];
    return photos[photos.length - 1];
  });
  const finalSources = new Set([finalPhoto.gridSrc, finalPhoto.originalSrc].map((src) => new URL(src, page.url()).href));
  await page.route((url) => finalSources.has(url.href), (route) => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="667"></svg>',
  }));
  const scroller = page.locator('.scroll-container');
  await scroller.evaluate(async (node) => {
    const g = (window as GsapWindow).gsap;
    g.globalTimeline.timeScale(1);
    node.querySelectorAll('.gallery-column-inner').forEach((inner) => {
      g.getTweensOf(inner)[0]?.progress(0.24);
    });
    node.scrollTo({ top: 650, behavior: 'instant' });
    await new Promise(requestAnimationFrame);
  });
  const scrollTop = () => scroller.evaluate((node) => node.scrollTop);
  const before = await scrollTop();
  expect(before).toBeGreaterThan(0);

  const point = await gallery.evaluate((node) => {
    const column = node.querySelector('.gallery-column:not(.is-hidden)')!.getBoundingClientRect();
    const bounds = node.closest('.scroll-container')!.getBoundingClientRect();
    for (let y = bounds.top + 90; y < bounds.bottom; y += 12) {
      const x = column.left + column.width / 2;
      if (document.elementFromPoint(x, y)?.closest('.gallery-image-wrapper')) return { x, y };
    }
    throw new Error('No visible photo in the first column');
  });
  await page.mouse.click(point.x, point.y);

  const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
  const counter = preview.locator('.gp-counter-fraction');
  await expect(preview).toBeVisible();
  await page.keyboard.press('End');
  await expect(counter).toHaveText('65 / 65');

  const loops = () => gallery.evaluate((node) => {
    const g = (window as GsapWindow).gsap;
    return [...node.querySelectorAll('.gallery-column:not(.is-hidden) .gallery-column-inner')].map((inner) => ({
      phase: Number(Number(g.getProperty(inner, 'yPercent')).toFixed(3)),
      speed: g.getTweensOf(inner)[0].timeScale(),
    }));
  });
  const frozen = await loops();
  expect(frozen.every(({ speed }) => speed === 0)).toBe(true);
  // Change the column geometry without changing the number of columns.
  const height = () => gallery.evaluate((node) => node.style.getPropertyValue('--gallery-loop-height'));
  const oldHeight = await height();
  await page.setViewportSize({ width: 1260, height: 730 });
  await expect.poll(height).not.toBe(oldHeight);
  await expect.poll(loops).toEqual(frozen);

  await page.goBack();
  await expect(preview).not.toBeVisible();
  await expect(gallery).toHaveAttribute('data-test-instance', 'original');
  expect(await scrollTop()).toBe(before);
  await expect.poll(async () => (await loops()).every(({ speed }) => speed === 1)).toBe(true);

  await page.goForward();
  await expect(preview).toBeVisible();
  await expect(counter).toHaveText('65 / 65');
  await preview.getByRole('button', { name: 'Zamknij podgląd' }).click();
  await expect(preview).not.toBeVisible();
  await expect(gallery).toHaveAttribute('data-test-instance', 'original');
  expect(await scrollTop()).toBe(before);
});

test('preview keeps the old photo until the requested grid image is ready and ignores failed HQ', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const entry = await page.locator('#gallery-manifest').evaluate((node) => {
    const photos = JSON.parse(node.textContent ?? '[]') as { gridSrc: string; originalSrc: string }[];
    return photos[photos.length - 1];
  });
  const gridURL = new URL(entry.gridSrc, page.url()).href;
  const originalURL = new URL(entry.originalSrc, page.url()).href;
  let releaseGrid!: () => void;
  let releaseHQ!: () => void;
  const gridReady = new Promise<void>((resolve) => { releaseGrid = resolve; });
  const hqFailed = new Promise<void>((resolve) => { releaseHQ = resolve; });
  await page.route((url) => url.href === gridURL, async (route) => {
    await gridReady;
    await route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="667"></svg>',
    });
  });
  await page.route((url) => url.href === originalURL, async (route) => {
    await hqFailed;
    await route.abort();
  });

  try {
    await page.locator('.gallery-set-original [data-original-index="0"]').click();
    const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
    const counter = preview.locator('.gp-counter-fraction');
    const hero = preview.locator('.gp-hero');
    await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const originalAlt = await hero.getAttribute('aria-label');
    if (!originalAlt) throw new Error('Missing the first photo label');
    const gridRequest = page.waitForRequest(gridURL);
    await page.keyboard.press('End');
    await gridRequest;
    await expect(counter).toHaveText('1 / 65');
    await expect(hero).toHaveAttribute('aria-label', originalAlt);

    releaseGrid();
    await expect(counter).toHaveText('65 / 65');
    await expect(hero).toHaveAttribute('src', entry.gridSrc);
    const failed = page.waitForEvent('requestfailed', (request) => request.url() === originalURL);
    releaseHQ();
    await failed;
    await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(500);
    await expect(hero).toHaveAttribute('src', entry.gridSrc);
  } finally {
    releaseGrid();
    releaseHQ();
  }
});

test('responsive columns are independent of the live motion preference', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.setViewportSize({ width: 390, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const gallery = page.locator('#gallery-container');
  const columns = gallery.locator('.gallery-column:visible');
  const clones = gallery.locator('.gallery-set-duplicate img');
  await expect(columns).toHaveCount(2);
  await expect(clones).toHaveCount(0);
  await page.setViewportSize({ width: 820, height: 720 });
  await expect(columns).toHaveCount(3);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(gallery).toHaveClass(/is-looping/);
  await expect(clones).toHaveCount(65);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(gallery).not.toHaveClass(/is-looping/);
  await expect(clones).toHaveCount(0);
  await expect(columns).toHaveCount(3);
  await expect(gallery.locator('.gallery-set-original img:visible')).toHaveCount(65);
});

const galleryTierCases = [
  { width: TIER_MIN_WIDTH_PX.mobile - 1, tier: 'small-mobile' },
  { width: TIER_MIN_WIDTH_PX.mobile, tier: 'mobile' },
  { width: TIER_MIN_WIDTH_PX.tablet, tier: 'tablet' },
  { width: TIER_MIN_WIDTH_PX.laptop, tier: 'laptop' },
  { width: TIER_MIN_WIDTH_PX.desktop, tier: 'desktop' },
  { width: TIER_MIN_WIDTH_PX.largeDesktop, tier: 'large-desktop' },
] as const;

async function expectArrangedGallery(gallery: Locator, tier: ViewportTierId) {
  const columns = gallery.locator('.gallery-column:visible');
  const gap = `${GALLERY_IMAGE_GAP_BY_TIER[tier]}px`;
  await expect(gallery).toHaveCSS('display', 'flex');
  await expect(columns).toHaveCount(GALLERY_COLUMNS_BY_TIER[tier]);
  await expect(gallery).toHaveCSS('column-gap', gap);
  await expect(columns.first().locator('.gallery-set-original')).toHaveCSS('row-gap', gap);
}

test.describe('with JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('gallery tier layout uses the configured fallback grid columns and gap', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.galeria);
    const gallery = page.locator('#gallery-container');
    await expect(gallery).toHaveCSS('display', 'grid');
    await expect(gallery.locator('.gallery-image:visible')).toHaveCount(65);
    for (const { width, tier } of galleryTierCases) {
      await test.step(tier, async () => {
        await page.setViewportSize({ width, height: 720 });
        const tracks = GALLERY_COLUMNS_BY_TIER[tier];
        await expect(gallery).toHaveCSS('grid-template-columns', new RegExp(`^\\S+( \\S+){${tracks - 1}}$`));
        await expect(gallery).toHaveCSS('gap', `${GALLERY_IMAGE_GAP_BY_TIER[tier]}px`);
      });
    }
  });
});

test('gallery tier layout uses the configured columns and gap in the inline arrangement', async ({ page, context }) => {
  await useFallbackFonts(context);
  // Let the inline script run, but prevent the external client modules from initializing.
  await page.route('**/*', (route) =>
    route.request().resourceType() === 'script' ? route.abort() : route.fallback());
  const gallery = page.locator('#gallery-container');
  for (const { width, tier } of galleryTierCases) {
    await test.step(tier, async () => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(testConfig.routes.galeria);
      await expectArrangedGallery(gallery, tier);
      await expect(gallery).not.toHaveClass(/is-looping/);
    });
  }
});

test('gallery tier layout uses the configured columns and gap after initialization and resize', async ({ page, context }) => {
  await useFallbackFonts(context);
  const [initial] = galleryTierCases;
  await page.setViewportSize({ width: initial.width, height: 720 });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const gallery = page.locator('#gallery-container');
  await expect(gallery).toHaveClass(/is-looping/);
  await expectArrangedGallery(gallery, initial.tier);
  for (const { width, tier } of [...galleryTierCases.slice(1), initial]) {
    await test.step(tier, async () => {
      await page.setViewportSize({ width, height: 720 });
      await expectArrangedGallery(gallery, tier);
    });
  }
});
