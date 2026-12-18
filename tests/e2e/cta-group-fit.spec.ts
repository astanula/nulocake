import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures/base-fixture';
import { waitForHydration } from './helpers/hydration';
import { testConfig } from './test-config';

const BASE_FONT_PX = 14;

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let i = 0; i < 3; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
  });
}

function readGroup(group: Locator) {
  return group.evaluate((el) => {
    const groupBox = el.getBoundingClientRect();
    const buttons = Array.from(el.querySelectorAll<HTMLElement>(':scope > .btn-cta'), (button) => {
      const box = button.getBoundingClientRect();
      const style = getComputedStyle(button);
      return {
        top: box.top,
        right: box.right,
        font: parseFloat(style.fontSize),
        paddingX: parseFloat(style.paddingLeft),
        paddingY: parseFloat(style.paddingTop),
      };
    });
    return {
      mode: el.getAttribute('data-cta-fit'),
      minScale: parseFloat(getComputedStyle(el).getPropertyValue('--btn-cta-min-scale')),
      right: groupBox.right,
      rows: new Set(buttons.map((button) => Math.round(button.top))).size,
      buttons,
    };
  });
}

type GroupState = Awaited<ReturnType<typeof readGroup>>;

function expectOriginalProportions(state: GroupState) {
  for (const button of state.buttons) {
    expect(button.paddingX / button.font).toBeCloseTo(2, 2);
    expect(button.paddingY / button.font).toBeCloseTo(1, 2);
  }
}

function expectShrunkOnOneRow(state: GroupState) {
  expect(state.mode).toBe('row');
  expect(state.rows).toBe(1);
  for (const button of state.buttons) {
    expect(button.font).toBeLessThan(BASE_FONT_PX);
    expect(button.font).toBeGreaterThanOrEqual(BASE_FONT_PX * state.minScale - 0.01);
    expect(button.right).toBeLessThanOrEqual(state.right + 0.5);
  }
  expect(new Set(state.buttons.map((button) => button.font)).size).toBe(1);
  expectOriginalProportions(state);
}

test('home hero CTAs shrink proportionally on one row and wrap only at the minimum size', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await settle(page);

  const group = page.locator('#section-hero .section-cta-group');
  await expect(group.locator('.btn-cta')).toHaveCount(2);

  let state = await readGroup(group);
  expect(state.mode).toBe('row');
  expect(state.rows).toBe(1);
  state.buttons.forEach((button) => expect(button.font).toBe(BASE_FONT_PX));

  await page.setViewportSize({ width: 320, height: 900 });
  await settle(page);
  state = await readGroup(group);
  expectShrunkOnOneRow(state);
  expect(state.buttons[0].top).toBeCloseTo(state.buttons[1].top, 0);

  await page.setViewportSize({ width: 240, height: 900 });
  await settle(page);
  state = await readGroup(group);
  expect(state.mode).toBe('wrap');
  expect(state.rows).toBe(2);
  state.buttons.forEach((button) => expect(button.font).toBeCloseTo(BASE_FONT_PX * state.minScale, 2));
  expectOriginalProportions(state);

  await page.setViewportSize({ width: 1280, height: 900 });
  await settle(page);
  state = await readGroup(group);
  expect(state.mode).toBe('row');
  state.buttons.forEach((button) => expect(button.font).toBe(BASE_FONT_PX));
});

test('single CTA groups are left at their natural size', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 240, height: 900 });
  await page.goto(testConfig.routes.oferta);
  await waitForHydration(page);
  await settle(page);

  const groups = page.locator('.section-cta-group').filter({
    hasNot: page.locator(`a[href="${testConfig.routes.galeria}"]`),
  });
  expect(await groups.count()).toBeGreaterThan(0);
  for (const group of await groups.all()) {
    await expect(group).not.toHaveAttribute('data-cta-fit');
    await expect(group.locator('.btn-cta')).toHaveCSS('font-size', `${BASE_FONT_PX}px`);
  }
});

test('about contact CTAs fit after snapping to their section and follow viewport resizes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(testConfig.routes.oMnie);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);

  await page.keyboard.press('End');
  const group = page.locator('.about-contact .section-cta-group');
  await expect(group).toHaveCSS('opacity', '1');
  await settle(page);
  expectShrunkOnOneRow(await readGroup(group));

  await page.setViewportSize({ width: 240, height: 700 });
  await settle(page);
  const wrapped = await readGroup(group);
  expect(wrapped.mode).toBe('wrap');
  expect(wrapped.rows).toBe(2);

  await page.setViewportSize({ width: 768, height: 900 });
  await settle(page);
  const natural = await readGroup(group);
  expect(natural.mode).toBe('row');
  natural.buttons.forEach((button) => expect(button.font).toBe(BASE_FONT_PX));
});
