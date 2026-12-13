import { test, expect } from './fixtures/base-fixture';
import { testConfig } from './test-config';
import { waitForHydration } from './helpers/hydration';
import { scrollToDeterministicPosition } from './helpers/scroll';
import { Section0Simulation } from './landing-page/section-0-simulation';
import { TIER_MIN_WIDTH_PX } from '../../src/config/responsive';
import { TOUCH_TRIGGER_PX } from '../../src/config/animation';

const pages = [
  { name: 'home', route: testConfig.routes.landing, section: '.hero-section' },
  { name: 'oferta', route: testConfig.routes.oferta, section: '.oferta-section' },
  { name: 'about', route: testConfig.routes.oMnie, section: '.about-section' },
];

const tiers = [
  { name: 'small mobile', width: 375, arrowWidth: 22 },
  { name: 'mobile', width: 600, arrowWidth: 22 },
  { name: 'mobile upper edge', width: TIER_MIN_WIDTH_PX.tablet - 1, arrowWidth: 22 },
  { name: 'tablet lower edge', width: TIER_MIN_WIDTH_PX.tablet, arrowWidth: 24 },
  { name: 'tablet', width: 900, arrowWidth: 24 },
  { name: 'laptop', width: 1100, arrowWidth: 24 },
  { name: 'desktop', width: 1280, arrowWidth: 40 },
  { name: 'large desktop', width: 1600, arrowWidth: 40 },
];

for (const { name, route, section } of pages) {
  test(`${name} centers the hint below content independently of the left dots at every tier`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 1400 });
    await page.goto(route);
    await waitForHydration(page);
    await expect(page.locator('html')).toHaveClass(/home-snap-active/);
    await page.evaluate(() => document.fonts.ready);

    const hint = page.locator('[data-scroll-hint]');
    const chevron = hint.locator('.scroll-hint-chevron').first();
    const activeSection = page.locator(section).first();
    const lastItem = activeSection.locator(':scope > [data-snap-content] > :last-child');
    await chevron.evaluate((el) => { (el as HTMLElement).style.animationPlayState = 'paused'; });

    for (const tier of tiers) {
      await page.setViewportSize({ width: tier.width, height: 1400 });
      await scrollToDeterministicPosition(page, 0);
      await expect(async () => {
        const target = await hint.boundingBox();
        const arrow = await chevron.boundingBox();
        const dots = await page.locator('.section-dots').boundingBox();
        const dotTarget = await page.locator('[data-section-dot]').first().boundingBox();
        const sectionBox = await activeSection.boundingBox();
        const item = await lastItem.boundingBox();
        const padding = await activeSection.evaluate((el) => {
          const style = getComputedStyle(el);
          return {
            start: parseFloat(style.paddingInlineStart),
            end: parseFloat(style.paddingInlineEnd),
          };
        });
        const marks = await page.locator('.section-dot-mark').evaluateAll((elements) =>
          elements.map((el) => {
            const rect = el.getBoundingClientRect();
            return rect.x + rect.width / 2;
          }),
        );
        if (!target || !arrow || !dots || !dotTarget || !sectionBox || !item) {
          throw new Error('Missing navigation or section geometry');
        }

        expect(padding.start, tier.name).toBeCloseTo(Math.max(padding.end, dotTarget.x + dotTarget.width), 1);
        const viewportCenter = await page.evaluate(() => window.innerWidth / 2);
        expect(Math.abs(target.x + target.width / 2 - viewportCenter), tier.name).toBeLessThanOrEqual(1);
        expect(sectionBox.height, tier.name).toBeCloseTo(1400, 0);
        expect(1400 - target.y - target.height, tier.name).toBeCloseTo(24, 0);
        expect(target.y - (item.y + item.height), tier.name).toBeGreaterThan(8);
        expect(target.width, tier.name).toBeGreaterThanOrEqual(44);
        expect(target.height, tier.name).toBeGreaterThanOrEqual(44);
        expect(arrow.width, tier.name).toBeCloseTo(tier.arrowWidth, 0);
        expect(dots.y + dots.height / 2, tier.name).toBeCloseTo(700, 0);
        for (const center of marks) expect(center, tier.name).toBeCloseTo(marks[0], 0);
      }).toPass({ timeout: 5000 });
    }
  });

  test(`${name} hides the hint on the last section`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(route);
    await waitForHydration(page);
    await expect(page.locator('html')).toHaveClass(/home-snap-active/);
    await page.keyboard.press('End');
    await expect(page.locator(section).last()).toHaveClass(/is-active/);
    const hint = page.locator('[data-scroll-hint]');
    await expect(hint).toHaveClass(/is-hidden/);
    await expect(hint).toHaveJSProperty('inert', true);
  });

  test(`${name} hides dots and hint with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    await waitForHydration(page);
    await expect(page.locator('.section-dots')).toBeHidden();
    await expect(page.locator('[data-scroll-hint]')).toBeHidden();
    const chevrons = page.locator('.scroll-hint-chevron');
    await expect(chevrons).toHaveCount(3);
    await expect(chevrons.nth(1)).toHaveCSS('display', 'none');
    await expect(chevrons.nth(2)).toHaveCSS('display', 'none');
    for (const tier of tiers) {
      await page.setViewportSize({ width: tier.width, height: 900 });
      const padding = await page.locator(section).first().evaluate((el) => {
        const style = getComputedStyle(el);
        return {
          start: parseFloat(style.paddingInlineStart),
          end: parseFloat(style.paddingInlineEnd),
        };
      });
      expect(padding.start, tier.name).toBeCloseTo(padding.end, 1);
    }
  });
}

test('the visible gap between hint chevrons is reduced at every viewport tier', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);

  for (const tier of tiers) {
    await page.setViewportSize({ width: tier.width, height: 900 });
    const arrows = await page.locator('.scroll-hint-chevron').evaluateAll((chevrons) =>
      chevrons.map((chevron) => {
        chevron.getAnimations().forEach((animation) => {
          animation.pause();
          animation.currentTime = 1500;
        });
        const rect = chevron.getBoundingClientRect();
        return { y: rect.y, height: rect.height };
      }).sort((a, b) => a.y - b.y),
    );
    expect(arrows, tier.name).toHaveLength(3);
    const expectedGap = tier.arrowWidth / 2;
    for (let i = 1; i < arrows.length; i++) {
      const gap = arrows[i].y + arrows[i].height / 2 - (arrows[i - 1].y + arrows[i - 1].height);
      expect(gap, tier.name).toBeCloseTo(expectedGap, 0);
    }
  }
});

test('the three hint chevrons alternate colors across animation cycles', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);

  const result = await page.locator('[data-scroll-hint]').evaluate((hint) => {
    const chevrons = Array.from(hint.querySelectorAll<HTMLElement>('.scroll-hint-chevron'));
    const animations = chevrons.map((chevron) => chevron.getAnimations());
    const probe = document.createElement('span');
    probe.style.color = 'var(--color-primary)';
    hint.append(probe);
    const white = getComputedStyle(hint).color;
    const pink = getComputedStyle(probe).color;
    probe.remove();

    const samples = [100, 1100, 2100, 3100, 4100, 5100].map((time) => {
      animations.flat().forEach((animation) => {
        animation.pause();
        animation.currentTime = time;
      });
      return chevrons
        .map((chevron) => ({
          y: chevron.getBoundingClientRect().y,
          color: getComputedStyle(chevron).color,
          opacity: Number(getComputedStyle(chevron).opacity),
        }))
        .sort((a, b) => a.y - b.y);
    });
    return { animationCounts: animations.map((items) => items.length), white, pink, samples };
  });

  expect(result.animationCounts).toEqual([2, 2, 2]);
  expect(result.pink).not.toBe(result.white);
  result.samples.forEach((sample, index) => {
    const expected = index % 2 === 0
      ? [result.white, result.pink, result.white]
      : [result.pink, result.white, result.pink];
    expect(sample.map((arrow) => arrow.color)).toEqual(expected);
    sample.forEach((arrow) => expect(arrow.opacity).toBeGreaterThan(0));
  });
});

test('the hint stays at the viewport bottom as extra space opens below the content', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 1200 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.evaluate(() => document.fonts.ready);
  const hint = page.locator('[data-scroll-hint]');
  await expect(hint).not.toHaveClass(/is-hidden/);
  const lastItem = page.locator('#section-hero .section-cta-group');
  const gap = () => hint.evaluate((el) =>
    el.getBoundingClientRect().top -
    document.querySelector('#section-hero .section-cta-group')!.getBoundingClientRect().bottom,
  );
  const originalGap = await gap();
  expect(originalGap).toBeGreaterThan(8);

  await page.setViewportSize({ width: 375, height: 1400 });
  await expect.poll(() => hint.evaluate((el) =>
    innerHeight - el.getBoundingClientRect().bottom,
  )).toBeCloseTo(24, 0);
  await expect.poll(gap).toBeGreaterThan(originalGap);
  await expect(lastItem).toBeInViewport({ ratio: 1 });
});

for (const { available, height, bottomGap } of [
  { available: 16, height: 16, bottomGap: 0 },
  { available: 40, height: 40, bottomGap: 0 },
  { available: 108, height: 96, bottomGap: 12 },
]) {
  test(`Home preserves the content gap and snaps with ${available}px available for the hint`, async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 576 });
    await page.goto(testConfig.routes.landing);
    await waitForHydration(page);
    await expect(page.locator('html')).toHaveClass(/home-snap-active/);
    await page.evaluate(() => document.fonts.ready);
    const hint = page.locator('[data-scroll-hint]');
    const cta = page.locator('#section-hero .section-cta-group');

    await cta.evaluate((block, room) => {
      if (!(block instanceof HTMLElement)) throw new Error('Missing CTA block');
      const margin = parseFloat(getComputedStyle(block).marginTop);
      block.style.marginTop = `${margin + innerHeight - block.getBoundingClientRect().bottom - 8 - room}px`;
    }, available);
    await expect(cta).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBe(0);

    await expect(hint).toHaveJSProperty('inert', false);
    await expect.poll(async () => (await hint.boundingBox())?.height ?? 0).toBeCloseTo(height, 0);
    expect(await hint.evaluate((el) => innerHeight - el.getBoundingClientRect().bottom)).toBeCloseTo(bottomGap, 0);
    expect((await hint.boundingBox())!.y - (await cta.evaluate((el) => el.getBoundingClientRect().bottom))).toBeCloseTo(8, 0);
    await hint.click();
    await expect(page.locator('#section-story')).toHaveClass(/is-active/);
  });
}

test('home shows the hint immediately on a short section and advances on click', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  const hint = page.locator('[data-scroll-hint]');
  await expect(hint).not.toHaveClass(/is-hidden/);
  await expect(hint).toHaveJSProperty('inert', false);
  await hint.click();
  await expect(page.locator('#section-story')).toHaveClass(/is-active/);
});

test('the hint stays hidden during transitions and restores focus when the next hint is visible', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  const hero = new Section0Simulation(page);
  await hero.waitForSnapReady();
  await page.setViewportSize({ width: 1280, height: 1400 });
  const transition = await hero.captureNextTransition();
  await hero.hint.focus();
  await hero.hint.evaluate((el) => (el as HTMLElement).click());
  await expect(hero.hint).toHaveClass(/is-hidden/);
  await expect(hero.hint).toHaveJSProperty('inert', true);
  await hero.finishTransition(transition);
  await expect(hero.hint).not.toHaveClass(/is-hidden/);
  await expect(hero.hint).toBeFocused();
});

test('a tall section only scrolls far enough to clear the last CTA', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 320 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.evaluate(() => document.fonts.ready);

  const hint = page.locator('[data-scroll-hint]');
  const cta = page.locator('#section-hero .section-cta-group');
  await expect(hint).toBeHidden();
  const distance = await cta.evaluate((el) => el.getBoundingClientRect().bottom - window.innerHeight);
  expect(distance).toBeGreaterThan(10);

  const bottom = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  expect(Math.abs(bottom - distance - 24)).toBeLessThanOrEqual(1);
  await scrollToDeterministicPosition(page, bottom);
  await expect(cta).toBeInViewport({ ratio: 1 });
  await expect(hint).toHaveJSProperty('inert', false);
  await expect.poll(async () => (await hint.boundingBox())?.height ?? 0).toBeCloseTo(16, 0);
});

test('hint focus moves to a tall destination section', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 1400 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content: '#section-story .section-cta-group { margin-top: 100vh !important; }',
  });
  const hint = page.locator('[data-scroll-hint]');
  await expect(hint).not.toHaveClass(/is-hidden/);
  await hint.focus();
  await expect(hint).toBeFocused();
  await hint.evaluate((el) => (el as HTMLElement).click());
  await expect(page.locator('#section-story')).toHaveClass(/is-active/);
  await expect(page.locator('#section-story')).toBeFocused();
  const destinationDistance = await page.locator('#section-story .section-cta-group').evaluate(
    (el) => el.getBoundingClientRect().bottom - window.innerHeight,
  );
  expect(destinationDistance).toBeGreaterThan(0.5);
  await expect(hint).toBeHidden();
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('the testimonials carousel is used as the last item when there is no CTA', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 1400 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.locator('[data-section-dot="3"]').click();
  const section = page.locator('#section-testimonials');
  await expect(section).toHaveClass(/is-active/);
  const carousel = section.locator('.testimonials-carousel');
  await expect(carousel).toHaveCSS('opacity', '1');
  const hint = page.locator('[data-scroll-hint]');
  await expect(hint).toHaveJSProperty('inert', false);
  expect((await hint.boundingBox())!.y - (await carousel.evaluate((el) => el.getBoundingClientRect().bottom))).toBeGreaterThan(8);
});

test('oferta responds to mobile accordion expansion without a scroll event', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 1050 });
  await page.goto(`${testConfig.routes.oferta}#smaki`);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.evaluate(() => document.fonts.ready);

  const hint = page.locator('[data-scroll-hint]');
  await page.evaluate(() => { document.documentElement.style.overflowAnchor = 'none'; });
  await expect(hint).toHaveJSProperty('inert', false);
  const scrollY = await page.evaluate(() => window.scrollY);

  await page.locator('.flavor-accordion-item summary').first().evaluate((el) => (el as HTMLElement).click());
  await expect(page.locator('.flavor-accordion-item').first()).toHaveAttribute('open', '');
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
  await expect(hint).toHaveJSProperty('inert', true);
  await page.locator('.flavor-accordion-item summary').first().evaluate((el) => (el as HTMLElement).click());
  await expect(hint).toHaveJSProperty('inert', false);
});

test('touch snaps once per drag after the live edge threshold, not after release', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 600 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).toHaveClass(/home-snap-active/);
  await page.addStyleTag({
    content: '#section-hero .section-cta-group, #section-story .section-cta-group { margin-top: 100vh !important; }',
  });

  // Synthetic touches exercise the gesture gate; deterministic scroll stands in for browser panning.
  const sendTouch = (type: 'touchstart' | 'touchmove' | 'touchend', y: number) =>
    page.evaluate(({ type, y }) => {
      const target = document.querySelector('.hero-section.is-active')!;
      const finger = new Touch({ identifier: 1, target, clientX: 100, clientY: y });
      target.dispatchEvent(new TouchEvent(type, {
        bubbles: true,
        touches: type === 'touchend' ? [] : [finger],
        changedTouches: [finger],
      }));
    }, { type, y });
  const goToBottom = async () => {
    const bottom = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    expect(bottom).toBeGreaterThan(0);
    await scrollToDeterministicPosition(page, bottom);
  };
  const dots = page.locator('[data-section-dot]');

  await sendTouch('touchstart', 450);
  await sendTouch('touchmove', 300);
  await sendTouch('touchend', 300);
  await goToBottom();
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');

  await scrollToDeterministicPosition(page, 0);
  await sendTouch('touchstart', 450);
  await sendTouch('touchmove', 300);
  await goToBottom();
  await expect(page.locator('[data-scroll-hint]')).toHaveJSProperty('inert', false);
  await sendTouch('touchmove', 300 - TOUCH_TRIGGER_PX);
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
  await sendTouch('touchmove', 300 - TOUCH_TRIGGER_PX + 1);
  await sendTouch('touchmove', 300 - TOUCH_TRIGGER_PX);
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
  await sendTouch('touchmove', 299 - 2 * TOUCH_TRIGGER_PX);
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('#section-story')).toHaveClass(/is-active/);
  await goToBottom();
  await sendTouch('touchmove', 20);
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
  await sendTouch('touchend', 20);

  await sendTouch('touchstart', 100);
  await sendTouch('touchmove', 250);
  await scrollToDeterministicPosition(page, 0);
  await sendTouch('touchmove', 250 + TOUCH_TRIGGER_PX);
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
  await sendTouch('touchmove', 251 + TOUCH_TRIGGER_PX);
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
  await sendTouch('touchend', 251 + TOUCH_TRIGGER_PX);
});
