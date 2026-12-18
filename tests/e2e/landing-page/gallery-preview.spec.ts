import type { Locator } from '@playwright/test';
import { test, expect } from '../fixtures/base-fixture';
import { useFallbackFonts } from '../helpers/fonts';
import { waitForHydration } from '../helpers/hydration';
import { testConfig } from '../test-config';

const gallerySectionUrl = `${testConfig.routes.landing}#galeria`;

test('Home preview opens the selected photo and Back preserves the section and carousel', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.setViewportSize({ width: 390, height: 520 });
  await page.goto(gallerySectionUrl);
  await waitForHydration(page);

  const section = page.locator('#section-gallery');
  const track = page.locator('#gallery-track');
  const photos = track.getByRole('button');
  const first = photos.first();
  const last = photos.last();
  await expect(section).toHaveClass(/is-active/);
  await expect(photos).toHaveCount(5);
  const firstPhotoAlt = await first.locator('img').getAttribute('alt');
  if (!firstPhotoAlt) throw new Error('Missing alt text for the first Home gallery photo');
  await last.click();

  const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
  const counter = preview.locator('.gp-counter-fraction');
  await expect(preview).toBeVisible();
  await expect(counter).toHaveText('5 / 5');

  const scrollPosition = () => track.evaluate((el) => ({ x: el.scrollLeft, y: window.scrollY }));
  const before = await scrollPosition();
  expect(before.x).toBeGreaterThan(0);
  await page.keyboard.press('Home');
  await expect(counter).toHaveText('1 / 5');
  await expect(preview.locator('.gp-hero')).toHaveAttribute('aria-label', firstPhotoAlt);
  await expect(preview.locator('.gp-caption')).toHaveText(firstPhotoAlt);
  await page.keyboard.press('PageDown');
  await page.goBack();

  await expect(preview).not.toBeVisible();
  await expect(page).toHaveURL(new RegExp(`${gallerySectionUrl}$`));
  await expect(section).toHaveClass(/is-active/);
  await expect(last).toBeFocused();
  await expect.poll(scrollPosition).toEqual(before);

  await last.press('Space');
  await expect(counter).toHaveText('5 / 5');
  await page.keyboard.press('Escape');
  await expect(preview).not.toBeVisible();
  await expect(last).toBeFocused();
});

test('only background clicks away from photos and controls dismiss the preview', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(gallerySectionUrl);
  await waitForHydration(page);

  const photo = page.locator('#gallery-track').getByRole('button').first();
  // The preview uses this grid image while the larger version decodes.
  await photo.scrollIntoViewIfNeeded();
  await photo.locator('img').evaluate((image: HTMLImageElement) => image.decode());
  await photo.click();

  const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
  const hero = preview.locator('.gp-hero');
  const counter = preview.locator('.gp-counter-fraction');
  const prev = preview.getByRole('button', { name: 'Poprzednie zdjęcie' });
  const next = preview.getByRole('button', { name: 'Następne zdjęcie' });
  const nextPeek = preview.locator('.gp-peek-next');
  const clickAt = async (target: Locator, position: 'center' | 'above') => {
    await expect(target).toBeVisible();
    const box = await target.boundingBox();
    if (!box) throw new Error('Missing preview hit target');
    await page.mouse.click(box.x + box.width / 2, box.y + (position === 'above' ? -6 : box.height / 2));
  };

  await expect(counter).toHaveText('1 / 5');
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(prev).toBeDisabled();
  await clickAt(prev, 'center');
  await clickAt(next, 'above');
  await clickAt(nextPeek, 'above');
  await clickAt(hero, 'above');
  await clickAt(preview.locator('.gp-caption'), 'center');
  await clickAt(preview.getByRole('button', { name: 'Zamknij podgląd' }), 'above');
  await expect(counter).toHaveText('1 / 5');

  await hero.click();
  await expect(preview).toBeVisible();
  await nextPeek.click();
  await expect(counter).toHaveText('2 / 5');
  await preview.locator('.gp-peek-prev').click();
  await expect(counter).toHaveText('1 / 5');
  await next.click();
  await expect(counter).toHaveText('2 / 5');

  await page.keyboard.press('End');
  await expect(counter).toHaveText('5 / 5');
  await expect(next).toBeDisabled();
  await clickAt(next, 'center');
  await expect(counter).toHaveText('5 / 5');
  await prev.click();
  await expect(counter).toHaveText('4 / 5');

  const captionSlot = (await preview.locator('.gp-caption-slot').boundingBox())!;
  await page.mouse.click(captionSlot.x + captionSlot.width / 2, captionSlot.y + 2);
  await expect(preview).not.toBeVisible();
  await expect(photo).toBeFocused();
});

test.describe('Home preview on touch devices', () => {
  test.use({ hasTouch: true });

  test('a tap opens the preview in reduced motion and closing keeps the page in place', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(gallerySectionUrl);
    await waitForHydration(page);

    const photo = page.locator('#gallery-track').getByRole('button').first();
    await photo.tap();
    const preview = page.getByRole('dialog', { name: 'Podgląd galerii' });
    await expect(preview.locator('.gp-counter-fraction')).toHaveText('1 / 5');
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(0);

    await preview.getByRole('button', { name: 'Zamknij podgląd' }).tap();
    await expect(preview).not.toBeVisible();
    await expect(photo).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollY);
  });
});
