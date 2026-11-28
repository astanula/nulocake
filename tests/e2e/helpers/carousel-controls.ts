import type { Locator } from '@playwright/test';
import { expect } from '../fixtures/base-fixture';

export async function expectControlsRowAbove(carousel: Locator, items: Locator): Promise<void> {
  const controls = carousel.locator('.carousel-controls');
  await expect(async () => {
    const [frame, prev, dots, next, content] = await Promise.all([
      carousel.boundingBox(),
      controls.locator('[data-carousel-prev]').boundingBox(),
      controls.locator('.carousel-dots').boundingBox(),
      controls.locator('[data-carousel-next]').boundingBox(),
      items.boundingBox(),
    ]);
    if (!frame || !prev || !dots || !next || !content) throw new Error('Missing carousel controls geometry');
    const middle = (box: { y: number; height: number }) => box.y + box.height / 2;

    expect(middle(prev)).toBeCloseTo(middle(dots), 0);
    expect(middle(next)).toBeCloseTo(middle(dots), 0);
    expect(prev.x + prev.width).toBeLessThanOrEqual(dots.x);
    expect(next.x).toBeGreaterThanOrEqual(dots.x + dots.width);
    expect((prev.x + next.x + next.width) / 2).toBeCloseTo(frame.x + frame.width / 2, 0);
    const gap = content.y - (prev.y + prev.height);
    expect(gap).toBeGreaterThan(0);
    expect(gap).toBeLessThanOrEqual(16);
  }).toPass();
}
