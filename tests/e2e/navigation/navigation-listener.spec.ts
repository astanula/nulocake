import { test, expect } from '../fixtures/base-fixture';
import { testConfig, navLinkSelector } from '../test-config';
import { waitForHydration } from '../helpers/hydration';
import type { gsap as GSAP } from 'gsap';

/**
 * Tests for navigation behavior.
 *
 * Verifies that:
 * 1. Oferta page styling is preserved after multiple navigations
 * 2. Navigation triggers exactly once per click
 */
test.describe('Navigation', () => {
  /**
   * Helper: Navigate and wait for hydration
   */
  async function navigateAndHydrate(page: any, route: string) {
    await page.goto(route);
    await waitForHydration(page);
  }

  test('Oferta page styling is preserved after multiple navigations', async ({ page }) => {
    // Navigate: Home -> Oferta -> Home -> Oferta
    await navigateAndHydrate(page, testConfig.routes.landing);

    await page.click(navLinkSelector('oferta'));
    await page.waitForURL('**/oferta');
    await waitForHydration(page);

    // Check Oferta page styling on first visit
    await page.evaluate(() => document.fonts.ready);
    const contentSection1 = page.locator('.oferta-section').first();
    await expect(contentSection1).toBeVisible();
    const box1 = await contentSection1.boundingBox();
    expect(box1).not.toBeNull();
    expect(box1!.height).toBeGreaterThan(50);

    // Navigate away and back
    await page.click(navLinkSelector('landing'));
    await page.waitForURL(`**${testConfig.routes.landing}`);
    await waitForHydration(page);

    await page.click(navLinkSelector('oferta'));
    await page.waitForURL('**/oferta');
    await waitForHydration(page);

    // Check Oferta page styling on second visit - should still be correct
    await page.evaluate(() => document.fonts.ready);
    const contentSection2 = page.locator('.oferta-section').first();
    await expect(contentSection2).toBeVisible();
    const box2 = await contentSection2.boundingBox();
    expect(box2).not.toBeNull();
    expect(box2!.height).toBeGreaterThan(50);

    // Verify styling is consistent between visits
    expect(box2!.height).toBeCloseTo(box1!.height, 0);
  });

  test('navigation completes without errors', async ({ page }) => {
    await navigateAndHydrate(page, testConfig.routes.landing);

    // Listen for console errors
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    // Click Oferta link
    await page.click(navLinkSelector('oferta'));
    await page.waitForURL('**/oferta');
    await waitForHydration(page);

    // Verify no errors occurred during navigation
    expect(errors).toHaveLength(0);
    await expect(page).toHaveURL(/\/oferta/);

    // Click Home link
    await page.click(navLinkSelector('landing'));
    await page.waitForURL(`**${testConfig.routes.landing}`);
    await waitForHydration(page);

    // Verify no errors on second navigation
    expect(errors).toHaveLength(0);
    await expect(page).toHaveURL(testConfig.routes.landing);
  });

  test('rapid clicks do not cause multiple navigations', async ({ page }) => {
    await navigateAndHydrate(page, testConfig.routes.landing);

    // Listen for console errors
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    // Click the same link multiple times rapidly
    await page.click(navLinkSelector('oferta'));
    await page.click(navLinkSelector('oferta'));
    await page.click(navLinkSelector('oferta'));

    // Wait for navigation to complete (should only navigate once)
    await page.waitForURL('**/oferta');
    await waitForHydration(page);

    // Verify no errors (multiple navigate() calls would cause errors)
    expect(errors).toHaveLength(0);
    await expect(page).toHaveURL(/\/oferta/);
  });

  test('logo click navigates correctly', async ({ page }) => {
    await navigateAndHydrate(page, testConfig.routes.oferta);

    // Click logo to go home
    await page.click('a.nav-logo');
    await page.waitForURL(`**${testConfig.routes.landing}`);
    await waitForHydration(page);

    // Verify we're on the home page
    await expect(page).toHaveURL(testConfig.routes.landing);

    // Verify the home link has active class
    const homeLink = page.locator(navLinkSelector('landing'));
    await expect(homeLink).toHaveClass(/nav-link--active/);
  });

  test('mobile menu opens and closes correctly', async ({ page }) => {
    // Set mobile viewport
    const viewport = { width: 375, height: 667 };
    await page.setViewportSize(viewport);
    await navigateAndHydrate(page, testConfig.routes.landing);

    // Open mobile menu
    const toggle = page.locator('#nav-toggle');
    const navLinks = page.locator('#nav-links');
    const backdrop = page.locator('#nav-backdrop');
    await toggle.click();
    await expect(navLinks).toHaveClass(/open/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('html')).toHaveClass(/nav-menu-open/);
    await expect.poll(() => navLinks.evaluate((element) => getComputedStyle(element).transform))
      .toBe('matrix(1, 0, 0, 1, 0, 0)');

    const nav = page.locator('#main-nav');
    await expect(nav).toHaveCSS('background-color', 'rgb(19, 19, 19)');
    await expect(navLinks).toHaveCSS('background-color', 'rgb(19, 19, 19)');
    await expect(backdrop).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.75)');

    const navBox = await nav.boundingBox();
    const menuBox = await navLinks.boundingBox();
    expect(navBox).not.toBeNull();
    expect(menuBox).not.toBeNull();
    expect(menuBox!.x).toBeCloseTo(0, 0);
    expect(menuBox!.width).toBeCloseTo(viewport.width, 0);
    expect(menuBox!.y).toBeCloseTo(navBox!.y + navBox!.height, 0);
    expect(menuBox!.height).toBeLessThan(viewport.height - navBox!.height);

    const rows = await navLinks.locator('a').evaluateAll((anchors) =>
      anchors.map((anchor) => {
        const { x, width, height } = anchor.getBoundingClientRect();
        const style = getComputedStyle(anchor);
        return {
          x,
          width,
          height,
          paddingLeft: style.paddingLeft,
          alignment: style.justifyContent,
        };
      }),
    );
    expect(rows).toHaveLength(5);
    for (const row of rows) {
      expect(row.x).toBeCloseTo(0, 0);
      expect(row.width).toBeCloseTo(viewport.width, 0);
      expect(row.height).toBeGreaterThanOrEqual(44);
      expect(row.paddingLeft).toBe('32px');
      // Chromium 159+ serializes flex-start as flow-start.
      expect(['flex-start', 'flow-start']).toContain(row.alignment);
    }

    const menuItems = navLinks.locator('li');
    const dividers = await menuItems.evaluateAll((items) => items.map((item) => {
      const style = getComputedStyle(item, '::before');
      return {
        width: parseFloat(style.borderTopWidth),
        borderStyle: style.borderTopStyle,
        left: style.left,
        right: style.right,
      };
    }));
    expect(dividers[0].width).toBe(0);
    for (const divider of dividers.slice(1)) {
      expect(divider.width).toBeGreaterThan(0);
      expect(divider.borderStyle).toBe('solid');
      expect(divider.left).toBe('32px');
      expect(divider.right).toBe('32px');
    }

    await nav.evaluate((element) => element.classList.add('scrolled'));
    await expect(nav).toHaveCSS('background-color', 'rgb(19, 19, 19)');

    await backdrop.click({ position: { x: 10, y: viewport.height - 10 } });
    await expect(navLinks).not.toHaveClass(/open/);
    await expect(backdrop).not.toHaveClass(/open/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(navLinks).toHaveAttribute('inert', '');
    await expect(page.locator('html')).not.toHaveClass(/nav-menu-open/);
  });

  test('mobile menu uses a single close toggle with keyboard access', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await navigateAndHydrate(page, testConfig.routes.oferta);

    const toggle = page.locator('#nav-toggle');
    const navLinks = page.locator('#nav-links');
    await toggle.click();

    await expect(page.getByRole('button', { name: 'Zamknij menu' })).toHaveCount(1);
    await expect(navLinks.locator('button')).toHaveCount(0);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toBeFocused();

    await page.keyboard.press('Shift+Tab');
    await expect(page.locator(navLinkSelector('kontakt'))).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator(navLinkSelector('landing'))).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(navLinks).not.toHaveClass(/open/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-label', 'Otwórz menu');
    await expect(toggle).toBeFocused();

    await toggle.click();
    await expect(navLinks).toHaveClass(/open/);
    await toggle.click();
    await expect(navLinks).not.toHaveClass(/open/);
  });

  test('mobile menu navigates from the edge of a full-width row', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await navigateAndHydrate(page, testConfig.routes.oferta);

    await page.locator('#nav-toggle').click();
    const navLinks = page.locator('#nav-links');
    await expect(navLinks).toHaveCSS('transition-duration', '0s');
    await page.locator(navLinkSelector('galeria')).click({ position: { x: 5, y: 22 } });

    await page.waitForURL(`**${testConfig.routes.galeria}`);
    await waitForHydration(page);
    await expect(page.locator('html')).not.toHaveClass(/nav-menu-open/);
    await expect(page.locator('#nav-links')).toHaveAttribute('inert', '');
  });

  test('mobile menu keeps the page locked while an overflowing menu can scroll', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 230 });
    await navigateAndHydrate(page, testConfig.routes.oferta);
    await expect(page.locator('html')).toHaveClass(/home-snap-active/);

    await page.locator('#nav-toggle').click();
    const navLinks = page.locator('#nav-links');
    await expect.poll(() => navLinks.evaluate((element) => getComputedStyle(element).transform))
      .toBe('matrix(1, 0, 0, 1, 0, 0)');
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');

    const scrollState = await navLinks.evaluate((element) => {
      const menu = element as HTMLElement;
      let reachedWindow = false;
      const observeWheel = () => { reachedWindow = true; };
      window.addEventListener('wheel', observeWheel);
      const wheel = new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: 100 });
      menu.dispatchEvent(wheel);
      window.removeEventListener('wheel', observeWheel);
      menu.scrollTop = menu.scrollHeight;
      return {
        clientHeight: menu.clientHeight,
        scrollHeight: menu.scrollHeight,
        scrollTop: menu.scrollTop,
        wheelPrevented: wheel.defaultPrevented,
        reachedWindow,
      };
    });
    expect(scrollState.scrollHeight).toBeGreaterThan(scrollState.clientHeight);
    expect(scrollState.scrollTop).toBeGreaterThan(0);
    expect(scrollState.wheelPrevented).toBe(false);
    expect(scrollState.reachedWindow).toBe(false);

    const menuBox = await navLinks.boundingBox();
    expect(menuBox!.y + menuBox!.height).toBeLessThanOrEqual(230);
    await page.locator('#nav-toggle').click();
    await expect(page.locator('html')).not.toHaveClass(/nav-menu-open/);
  });

  test('mobile menu unlocks subpage scrolling and resets when resized to tablet', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await navigateAndHydrate(page, testConfig.routes.galeria);

    const toggle = page.locator('#nav-toggle');
    const navLinks = page.locator('#nav-links');
    const scrollContainer = page.locator('.scroll-container');
    await toggle.click();
    await expect(scrollContainer).toHaveCSS('overflow-y', 'hidden');

    await page.setViewportSize({ width: 768, height: 667 });
    await expect(page.locator('html')).not.toHaveClass(/nav-menu-open/);
    await expect(navLinks).not.toHaveClass(/open/);
    await expect(navLinks).not.toHaveAttribute('inert', '');
    const desktopDividerWidth = await navLinks.locator('li').nth(1)
      .evaluate((item) => getComputedStyle(item, '::before').borderTopWidth);
    expect(desktopDividerWidth).toBe('0px');
    await expect(scrollContainer).toHaveCSS('overflow-y', 'auto');
  });

  test('resizing from desktop preserves immediate mobile link navigation', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await navigateAndHydrate(page, testConfig.routes.oferta);
    await page.setViewportSize({ width: 375, height: 667 });
    await page.locator('#nav-toggle').click();

    const preventedByNav = await page.locator(navLinkSelector('galeria')).evaluate((link) => {
      let prevented = false;
      link.addEventListener('click', (event) => {
        prevented = event.defaultPrevented;
        event.preventDefault();
      }, { once: true });
      (link as HTMLAnchorElement).click();
      return prevented;
    });
    expect(preventedByNav).toBe(false);
  });

  test('order CTA is absent on Kontakt and returns after client navigation', async ({ page }) => {
    await navigateAndHydrate(page, testConfig.routes.kontakt);
    await expect(page.locator('#nav-cta')).toHaveCount(0);

    await page.click(navLinkSelector('oferta'));
    await page.waitForURL(`**${testConfig.routes.oferta}`);
    await waitForHydration(page);
    await expect(page.locator('#nav-cta')).toBeVisible();

    await page.click('#nav-cta');
    await page.waitForURL(`**${testConfig.routes.kontakt}`);
    await waitForHydration(page);
    await expect(page.locator('#nav-cta')).toHaveCount(0);
  });

  /**
   * Test: Verify limelight animation is triggered with correct GSAP parameters.
   * 
   * This test intercepts the GSAP animation call to ensure:
   * 1. The limelight element is the target of the gsap.to() call
   * 2. Animation duration is 0.4 seconds as specified
   * 3. Easing function is 'power2.inOut' as specified
   * 4. An onComplete callback is present (which triggers navigation after animation)
   * 5. Navigation to the target page occurs (proving onComplete fired)
   * 6. Intermediate position check: verifies the limelight actually moves during animation
   */
  test('limelight animation triggers with correct parameters', async ({ page }) => {
    await navigateAndHydrate(page, testConfig.routes.landing);

    // Get initial limelight position before animation
    const limelight = page.locator('#nav-limelight');
    const initialBox = await limelight.boundingBox();
    expect(initialBox).not.toBeNull();

    // Pause the real tween before the fixture's 100x time scale can complete it.
    const animation = await page.evaluateHandle(() => {
      const gsap = (window as Window & { gsap: typeof GSAP }).gsap;
      const limelight = document.getElementById('nav-limelight');
      const originalTo = gsap.to;
      const state = { tween: null as ReturnType<typeof originalTo> | null };

      gsap.to = function(target, vars) {
        const tween = originalTo.call(this, target, vars);
        if (target === limelight) {
          state.tween = tween.pause();
          gsap.to = originalTo;
        }
        return tween;
      };

      return state;
    });

    // Click Oferta link to trigger the animation
    await page.click(navLinkSelector('oferta'));
    
    const params = await animation.evaluate(({ tween }) => {
      if (!tween) throw new Error('Expected a limelight tween after clicking Oferta');
      return {
        duration: tween.vars.duration,
        ease: tween.vars.ease,
        hasOnComplete: typeof tween.vars.onComplete === 'function',
        targetIsLimelight: tween.targets().includes(document.getElementById('nav-limelight')),
      };
    });
    
    // Verify animation targets the correct element
    expect(params.targetIsLimelight).toBe(true);
    // Verify animation parameters
    expect(params.duration).toBe(0.4);
    expect(params.ease).toBe('power2.inOut');
    expect(params.hasOnComplete).toBe(true);

    // Inspect a deterministic midpoint before navigation replaces the DOM.
    await animation.evaluate(({ tween }) => {
      tween!.progress(0.5);
    });
    const intermediateBox = await limelight.boundingBox();
    expect(intermediateBox).not.toBeNull();
    expect(intermediateBox!.x).not.toEqual(initialBox!.x);
    await expect(page).toHaveURL(testConfig.routes.landing);

    // Verify navigation occurred (proves onComplete callback fired)
    await animation.evaluate(({ tween }) => {
      tween!.progress(1);
    });
    await page.waitForURL('**/oferta');
    await expect(page).toHaveURL(/\/oferta/);
    await animation.dispose();
  });
});
