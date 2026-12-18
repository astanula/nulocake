import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/base-fixture';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForAstroPageLoad, waitForHydration } from '../helpers/hydration';
import { navLinkSelector, testConfig } from '../test-config';

async function swapTo(page: Page, route: keyof typeof testConfig.routes) {
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  await Promise.all([
    waitForAstroPageLoad(page),
    // Dispatch through Astro's link handler even if the modal makes the nav inert.
    page.locator(navLinkSelector(route)).evaluate((link: HTMLAnchorElement) => link.click()),
  ]);
  await expect(page).toHaveURL((url) => url.pathname === testConfig.routes[route]);
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
}

test.beforeEach(async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('the closed Home preview remounts on repeated Astro visits', async ({ page }) => {
  await page.goto(`${testConfig.routes.landing}#galeria`);
  await waitForHydration(page);
  const preview = page.locator('#gallery-preview');
  const tile = page.locator('#gallery-track').getByRole('button').first();

  for (let visit = 0; visit < 3; visit++) {
    const dialog = await preview.elementHandle();
    await expect(preview).not.toHaveAttribute('open');
    await tile.press('Enter');
    await expect(preview.locator('.gp-counter-fraction')).toHaveText('1 / 5');
    await expect(preview).toHaveAttribute('open', '');
    // One Back must close, not navigate away or leave a second preview entry.
    await page.goBack();
    await expect(preview).not.toHaveAttribute('open');
    await expect(tile).toBeFocused();
    if (visit === 2) break;

    await swapTo(page, 'kontakt');
    await expect(preview).toHaveCount(0);
    expect(await dialog.evaluate((node) => node.isConnected)).toBe(false);
    await dialog.dispose();
    await swapTo(page, 'landing');
  }
});

test('an interrupted Gallery photo load cannot land after an Astro swap', async ({ page }) => {
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);
  const preview = page.locator('#gallery-preview');
  const counter = preview.locator('.gp-counter-fraction');
  const tile = page.locator('.gallery-set-original [data-gallery-preview-index="0"]');
  const { urls, total } = await page.locator('#gallery-manifest').evaluate((manifest) => {
    const photos: { gridSrc: string; originalSrc: string }[] = JSON.parse(manifest.textContent!);
    const target = photos.at(-1)!;
    return { urls: [target.gridSrc, target.originalSrc].map((src) => new URL(src, location.href).href), total: photos.length };
  });
  let releaseTarget!: () => void;
  const held = new Promise<void>((resolve) => { releaseTarget = resolve; });
  await page.route((url) => urls.includes(url.href), async (route) => {
    await held;
    await route.continue();
  });

  try {
    await tile.press('Enter');
    await expect(counter).toHaveText(`1 / ${total}`);
    await Promise.all([
      ...urls.map((url) => page.waitForRequest(url)),
      page.keyboard.press('End'),
    ]);
    await expect(preview).toHaveClass(/is-navigating/);
    await expect(counter).toHaveText(`1 / ${total}`);
    const oldTile = await tile.elementHandle();
    await oldTile.evaluate((node) => {
      node.addEventListener('focus', () => { node.dataset.restoredOnSwap = 'true'; });
    });

    await swapTo(page, 'kontakt');
    await expect(preview).toHaveCount(0);
    expect(await oldTile.getAttribute('data-restored-on-swap')).toBeNull();
    await oldTile.dispose();

    await swapTo(page, 'galeria');
    await tile.press('Enter');
    await expect(preview).not.toHaveClass(/is-navigating/);
    await expect(counter).toHaveText(`1 / ${total}`);
    const responses = urls.map((url) => page.waitForResponse(url));
    releaseTarget();
    for (const response of await Promise.all(responses)) await response.finished();
    await page.evaluate(async (sources) => {
      await Promise.all(sources.map((src) => {
        const image = new Image();
        image.src = src;
        return image.decode();
      }));
    }, urls);
    await expect(counter).toHaveText(`1 / ${total}`);
    expect(await page.evaluate(() => history.state?.galleryPreview?.photo)).toBe(0);

    await preview.getByRole('button', { name: 'Następne zdjęcie' }).click();
    await expect(counter).toHaveText(`2 / ${total}`);
    await page.keyboard.press('Escape');
    await expect(preview).not.toHaveAttribute('open');
    await expect(tile).toBeFocused();
  } finally {
    releaseTarget();
  }
});
