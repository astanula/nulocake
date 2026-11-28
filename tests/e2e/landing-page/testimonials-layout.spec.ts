import { test, expect } from '../fixtures/base-fixture';
import { testConfig } from '../test-config';
import { waitForHydration } from '../helpers/hydration';
import { expectControlsRowAbove } from '../helpers/carousel-controls';
import { TIER_MIN_WIDTH_PX } from '../../../src/config/responsive';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.hasSeenIntro = true;
  });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.locator('[data-section-dot="3"]').click();
  await expect(page.locator('#section-testimonials')).toHaveClass(/is-active/);
  await expect(page.locator('.testimonials-carousel')).toHaveCSS('opacity', '1');
  await page.evaluate(() => document.fonts.ready);
});

test('shows one full-width opinion below laptop and keeps navigation aligned after resizing', async ({ page }) => {
  const carousel = page.locator('.testimonials-carousel');
  const cards = carousel.locator('.testimonial-card');

  await page.getByRole('button', { name: 'Następna opinia' }).click();
  for (const width of [
    TIER_MIN_WIDTH_PX.mobile - 1,
    TIER_MIN_WIDTH_PX.mobile,
    TIER_MIN_WIDTH_PX.tablet - 1,
    TIER_MIN_WIDTH_PX.tablet,
    TIER_MIN_WIDTH_PX.laptop - 1,
  ]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(async () => {
      const frame = await carousel.boundingBox();
      const previous = await cards.nth(0).boundingBox();
      const current = await cards.nth(1).boundingBox();
      const next = await cards.nth(2).boundingBox();
      if (!frame || !previous || !current || !next) throw new Error('Missing carousel geometry');

      expect(current.width).toBeCloseTo(frame.width, 0);
      expect(current.x).toBeCloseTo(frame.x, 0);
      expect(previous.x + previous.width).toBeLessThanOrEqual(frame.x);
      expect(next.x).toBeGreaterThanOrEqual(frame.x + frame.width);
    }).toPass();
  }

  await page.getByRole('button', { name: 'Poprzednia opinia' }).click();
  await expect(async () => {
    const frame = await carousel.boundingBox();
    const first = await cards.first().boundingBox();
    if (!frame || !first) throw new Error('Missing carousel geometry');
    expect(first.x).toBeCloseTo(frame.x, 0);
  }).toPass();
});

test('makes opinions 15 percent wider from laptop upward', async ({ page }) => {
  const carousel = page.locator('.testimonials-carousel');
  for (const width of [
    TIER_MIN_WIDTH_PX.laptop,
    TIER_MIN_WIDTH_PX.desktop,
    TIER_MIN_WIDTH_PX.largeDesktop,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const trackWidth = await carousel.locator('.carousel-track').evaluate((el) => el.getBoundingClientRect().width);
    const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
    const previousCardWidth = trackWidth * 0.8 - rem;
    const card = await carousel.locator('.testimonial-card').first().boundingBox();
    if (!card) throw new Error('Missing opinion card');
    expect(card.width).toBeCloseTo(previousCardWidth * 1.15, 0);
  }
});

test('keeps opinion controls in one fixed centered row above opinions of any height', async ({ page }) => {
  const carousel = page.locator('.testimonials-carousel');
  const prev = page.getByRole('button', { name: 'Poprzednia opinia' });
  const next = page.getByRole('button', { name: 'Następna opinia' });

  for (const width of [
    360,
    TIER_MIN_WIDTH_PX.mobile,
    TIER_MIN_WIDTH_PX.tablet,
    TIER_MIN_WIDTH_PX.laptop,
    TIER_MIN_WIDTH_PX.desktop,
  ]) {
    await page.setViewportSize({ width, height: 800 });
    await expectControlsRowAbove(carousel, carousel.locator('.testimonials-viewport'));
    const arrows = await Promise.all([prev.boundingBox(), next.boundingBox()]);
    await next.click();
    await expect(async () => {
      expect(await Promise.all([prev.boundingBox(), next.boundingBox()])).toEqual(arrows);
    }).toPass();
  }
});

test('shows one dot per opinion that marks and selects the current one', async ({ page }) => {
  const carousel = page.locator('.testimonials-carousel');
  const viewport = carousel.locator('.testimonials-viewport');
  const cards = carousel.locator('.testimonial-card');
  const dots = carousel.locator('[data-carousel-dot]');
  const count = await cards.count();
  await expect(dots).toHaveCount(count);
  await expect(dots.first()).toHaveAttribute('aria-current', 'true');

  await page.getByRole('button', { name: 'Poprzednia opinia' }).click();
  await expect(dots.nth(count - 1)).toHaveAttribute('aria-current', 'true');
  await expect(dots.first()).not.toHaveAttribute('aria-current', 'true');

  await dots.nth(4).click();
  await expect(dots.nth(4)).toHaveAttribute('aria-current', 'true');
  await expect(dots.nth(count - 1)).not.toHaveAttribute('aria-current', 'true');
  await expect(async () => {
    const frame = await viewport.boundingBox();
    const card = await cards.nth(4).boundingBox();
    if (!frame || !card) throw new Error('Missing opinion geometry');
    expect(card.x).toBeCloseTo(frame.x, 0);
  }).toPass();

  await page.getByRole('button', { name: 'Następna opinia' }).click();
  await expect(dots.nth(5)).toHaveAttribute('aria-current', 'true');
});
