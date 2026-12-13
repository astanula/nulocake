import { test, expect } from './fixtures/base-fixture';
import { waitForHydration } from './helpers/hydration';
import { testConfig } from './test-config';
import {
  CUSTOM_MEDIA,
  TIER_MIN_WIDTH_PX,
  VIEWPORT_TIER_ORDER,
  VIEWPORT_TIERS,
  type ViewportTierId,
} from '../../src/config/responsive';
import { GALLERY_COLUMNS_BY_TIER } from '../../src/config/gallery';

const VIEWPORT_HEIGHT = 800;

const viewportBoundaryCases: ReadonlyArray<{
  width: number;
  tier: ViewportTierId;
}> = [
  { width: TIER_MIN_WIDTH_PX.mobile - 1, tier: 'small-mobile' },
  { width: TIER_MIN_WIDTH_PX.mobile, tier: 'mobile' },
  { width: TIER_MIN_WIDTH_PX.tablet - 1, tier: 'mobile' },
  { width: TIER_MIN_WIDTH_PX.tablet, tier: 'tablet' },
  { width: TIER_MIN_WIDTH_PX.laptop - 1, tier: 'tablet' },
  { width: TIER_MIN_WIDTH_PX.laptop, tier: 'laptop' },
  { width: TIER_MIN_WIDTH_PX.desktop - 1, tier: 'laptop' },
  { width: TIER_MIN_WIDTH_PX.desktop, tier: 'desktop' },
  { width: TIER_MIN_WIDTH_PX.largeDesktop - 1, tier: 'desktop' },
  { width: TIER_MIN_WIDTH_PX.largeDesktop, tier: 'large-desktop' },
];

test('uses the navigation logo width for each viewport tier', async ({ page }) => {
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const logo = page.locator('.nav-logo-img');
  for (const { width } of viewportBoundaryCases) {
    await page.setViewportSize({ width, height: VIEWPORT_HEIGHT });
    await expect(logo).toHaveCSS('width', width < TIER_MIN_WIDTH_PX.tablet ? '32px' : '40px');
  }

  await page.evaluate(() => {
    document.documentElement.style.setProperty('--sm-nav-logo-width', '41px');
    document.documentElement.style.setProperty('--md-nav-logo-width', '42px');
    document.documentElement.style.setProperty('--lg-nav-logo-width', '43px');
  });

  for (const { width } of viewportBoundaryCases) {
    await page.setViewportSize({ width, height: VIEWPORT_HEIGHT });
    const expectedWidth = width < TIER_MIN_WIDTH_PX.tablet
      ? '43px'
      : width < TIER_MIN_WIDTH_PX.desktop ? '42px' : '41px';
    await expect(logo).toHaveCSS('width', expectedWidth);
  }
});

test('hydrates Design System clamp formulas and reports every viewport tier boundary', async ({
  page,
}) => {
  test.skip(testConfig.isPreview, 'Developer tools are not published');
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  await page.locator('[data-ds-trigger]').click();
  await expect(page.locator('[data-ds-tooltip]')).toBeVisible();

  const sectionClamps = page.locator('[data-ds-section-clamp]');
  await expect(sectionClamps).toHaveCount(3);
  const tierOrder = [...VIEWPORT_TIER_ORDER].reverse();
  const tierLabel = `(?:${VIEWPORT_TIER_ORDER.join('|')})`;
  const clampSegment = `(?:All tiers|${tierLabel}(?:–${tierLabel})?): clamp\\(\\S[^,]*, \\S[^,]*, \\S[^)]*\\)`;
  const hydratedClampPattern = new RegExp(`^${clampSegment}(?: · ${clampSegment})*$`);
  for (let i = 0; i < 3; i++) {
    await expect(sectionClamps.nth(i)).toHaveText(hydratedClampPattern);
    await expect(sectionClamps.nth(i)).not.toContainText('var(');

    const coveredTiers = (await sectionClamps.nth(i).innerText())
      .split(' · ')
      .flatMap((group) => {
        const label = group.split(':')[0];
        if (label === 'All tiers') return tierOrder;
        const [start, end = start] = label.split('–') as ViewportTierId[];
        return tierOrder.slice(tierOrder.indexOf(start), tierOrder.indexOf(end) + 1);
      });
    expect(coveredTiers).toEqual(tierOrder);
  }

  const viewportPill = page.locator('[data-ds-viewport]');
  const tierRows = page.locator('[data-ds-tier]');
  const activeTierRows = page.locator('[data-ds-tier][data-active="true"]');

  await expect(tierRows).toHaveCount(VIEWPORT_TIER_ORDER.length);

  for (const { width, tier } of viewportBoundaryCases) {
    await page.setViewportSize({ width, height: VIEWPORT_HEIGHT });

    const expectedTier = VIEWPORT_TIERS[tier];
    await expect(viewportPill).toHaveText(
      `Viewport: ${width}×${VIEWPORT_HEIGHT}px · Active: ${expectedTier.label} (${expectedTier.range})`,
    );
    await expect(activeTierRows).toHaveCount(1);
    await expect(activeTierRows).toHaveAttribute('data-ds-tier', tier);
  }
});

test('groups identical section title formulas only across adjacent tiers', async ({ page }) => {
  test.skip(testConfig.isPreview, 'Developer tools are not published');
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  await page.evaluate(() => {
    const homeSizes = {
      'large-desktop': 1,
      desktop: 2,
      laptop: 2,
      tablet: 1,
      mobile: 3,
      'small-mobile': 3,
    };
    for (const [tier, size] of Object.entries(homeSizes)) {
      const style = document.documentElement.style;
      style.setProperty(`--title-home-${tier}-min`, `${size}rem`);
      style.setProperty(`--title-home-${tier}-fluid`, `${size}vw`);
      style.setProperty(`--title-home-${tier}-max`, `${size}.5rem`);
      style.setProperty(`--title-lg-${tier}-min`, '4rem');
      style.setProperty(`--title-lg-${tier}-fluid`, '4vw');
      style.setProperty(`--title-lg-${tier}-max`, '4.5rem');
    }
  });

  await page.locator('[data-ds-trigger]').click();
  const sectionClamps = page.locator('[data-ds-section-clamp]');
  await expect(sectionClamps.nth(0)).toHaveText(
    'large-desktop: clamp(1rem, 1vw, 1.5rem) · ' +
    'desktop–laptop: clamp(2rem, 2vw, 2.5rem) · ' +
    'tablet: clamp(1rem, 1vw, 1.5rem) · ' +
    'mobile–small-mobile: clamp(3rem, 3vw, 3.5rem)',
  );
  await expect(sectionClamps.nth(1)).toHaveText('All tiers: clamp(4rem, 4vw, 4.5rem)');
});

test('keeps Navigation and gallery CSS and JavaScript tier boundaries aligned', async ({
  page,
}) => {
  await page.setViewportSize({
    width: TIER_MIN_WIDTH_PX.tablet - 1,
    height: VIEWPORT_HEIGHT,
  });
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const navToggle = page.locator('#nav-toggle');

  await expect(navToggle).toBeVisible();
  expect(
    await page.evaluate(
      (query) => window.matchMedia(query).matches,
      CUSTOM_MEDIA['--from-tablet'],
    ),
  ).toBe(false);

  await page.setViewportSize({
    width: TIER_MIN_WIDTH_PX.tablet,
    height: VIEWPORT_HEIGHT,
  });

  await expect(navToggle).toBeHidden();
  expect(
    await page.evaluate(
      (query) => window.matchMedia(query).matches,
      CUSTOM_MEDIA['--from-tablet'],
    ),
  ).toBe(true);

  await page.setViewportSize({
    width: TIER_MIN_WIDTH_PX.tablet - 1,
    height: VIEWPORT_HEIGHT,
  });
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);

  const visibleGalleryColumns = page.locator(
    '.gallery-column:not(.is-hidden)',
  );
  const galleryBoundaryCases: ReadonlyArray<{
    width: number;
    tier: ViewportTierId;
  }> = [
    { width: TIER_MIN_WIDTH_PX.tablet - 1, tier: 'mobile' },
    { width: TIER_MIN_WIDTH_PX.tablet, tier: 'tablet' },
    { width: TIER_MIN_WIDTH_PX.laptop - 1, tier: 'tablet' },
    { width: TIER_MIN_WIDTH_PX.laptop, tier: 'laptop' },
  ];

  for (const { width, tier } of galleryBoundaryCases) {
    await page.setViewportSize({ width, height: VIEWPORT_HEIGHT });
    await expect(visibleGalleryColumns).toHaveCount(
      GALLERY_COLUMNS_BY_TIER[tier],
    );
  }
});

test('sizes the home split layout across desktop, tablet, and mobile', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);

  const wrapper = page.locator('.hero-sticky-wrapper');
  const textColumn = page.locator('.hero-text-col');
  const mediaColumn = page.locator('.hero-video-col');
  const hero = page.locator('#section-hero');
  const content = hero.locator('.hero-section-inner');

  const desktop = await Promise.all([
    wrapper.boundingBox(),
    textColumn.boundingBox(),
    mediaColumn.boundingBox(),
    hero.boundingBox(),
    content.boundingBox(),
    page.locator('.nav-inner').boundingBox(),
  ]);
  const [desktopWrapper, desktopText, desktopMedia, desktopHero, desktopContent, desktopNav] = desktop;
  expect(desktopWrapper).not.toBeNull();
  expect(desktopText).not.toBeNull();
  expect(desktopMedia).not.toBeNull();
  expect(desktopHero).not.toBeNull();
  expect(desktopContent).not.toBeNull();
  expect(desktopNav).not.toBeNull();
  expect(desktopWrapper!.width).toBeCloseTo(1200, 1);
  expect(desktopText!.width).toBeCloseTo(640, 1);
  expect(desktopMedia!.width).toBeCloseTo(560, 1);
  expect(desktopContent!.width).toBeCloseTo(560, 1);
  expect(desktopHero!.x + desktopHero!.width - desktopContent!.x - desktopContent!.width).toBeCloseTo(48, 1);
  expect(desktopNav!.width).toBeCloseTo(1200, 1);

  await page.setViewportSize({ width: 1000, height: 900 });
  await expect(content).toHaveCSS('max-width', '420px');
  const tabletWrapper = await wrapper.boundingBox();
  const tabletText = await textColumn.boundingBox();
  expect(tabletWrapper).not.toBeNull();
  expect(tabletText).not.toBeNull();
  expect(tabletText!.width).toBeCloseTo(tabletWrapper!.width * 8 / 15, 1);

  await page.setViewportSize({ width: 600, height: 900 });
  await expect(content).toHaveCSS('max-width', '560px');
  const mobileWrapper = await wrapper.boundingBox();
  const mobileText = await textColumn.boundingBox();
  expect(mobileWrapper).not.toBeNull();
  expect(mobileText).not.toBeNull();
  expect(mobileText!.width).toBeCloseTo(mobileWrapper!.width, 1);
});

const pageLayoutCases = [
  { route: testConfig.routes.landing, container: '.hero-sticky-wrapper' },
  { route: testConfig.routes.oferta, container: '.oferta-container' },
  { route: testConfig.routes.galeria, container: '.gallery-container' },
  { route: testConfig.routes.oMnie, container: '.about-split' },
  { route: testConfig.routes.kontakt, container: '.contact-page' },
  { route: testConfig.fontsPreview, container: '.comparison' },
];

for (const { route, container } of pageLayoutCases) {
  test(`shares the layout width on ${route}`, async ({ page }) => {
    test.skip(testConfig.isPreview && route === testConfig.fontsPreview, 'Developer tools are not published');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1600, height: 900 });
    await page.goto(route);
    await waitForHydration(page);

    const elements = [
      page.locator(container).first(),
      page.locator('.nav-inner'),
      page.locator('.footer-inner'),
    ];

    for (const element of elements) {
      await expect(element).toHaveCSS('max-width', '1200px');
    }

    await page.evaluate(() => {
      document.documentElement.style.setProperty('--layout-max-width', '1000px');
    });
    for (const element of elements) {
      await expect(element).toHaveCSS('max-width', '1000px');
    }
  });
}

const pagePaddingCases = [
  { route: testConfig.routes.landing, content: '.hero-section' },
  { route: testConfig.routes.oferta, content: '.oferta-section' },
  { route: testConfig.routes.galeria, content: '.gallery-container' },
  { route: testConfig.routes.oMnie, content: '.about-section' },
  { route: testConfig.routes.kontakt, content: '.contact-page' },
  { route: testConfig.fontsPreview, content: '.font-controls, .preview-text' },
];

for (const { route, content } of pagePaddingCases) {
  test(`shares responsive horizontal padding on ${route}`, async ({ page }) => {
    test.skip(testConfig.isPreview && route === testConfig.fontsPreview, 'Developer tools are not published');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    await waitForHydration(page);

    const elements = page.locator(`${content}, .nav-inner, .footer`);
    expect(await elements.count()).toBeGreaterThan(2);
    const cases = [
      { width: TIER_MIN_WIDTH_PX.mobile - 1, padding: '16px' },
      { width: TIER_MIN_WIDTH_PX.mobile, padding: '24px' },
      { width: TIER_MIN_WIDTH_PX.tablet - 1, padding: '24px' },
      { width: TIER_MIN_WIDTH_PX.tablet, padding: '32px' },
      { width: TIER_MIN_WIDTH_PX.laptop, padding: '32px' },
      { width: TIER_MIN_WIDTH_PX.largeDesktop, padding: '32px' },
    ];

    for (const { width, padding } of cases) {
      await page.setViewportSize({ width, height: VIEWPORT_HEIGHT });
      for (const element of await elements.all()) {
        await expect(element).toHaveCSS('padding-left', padding);
        await expect(element).toHaveCSS('padding-right', padding);
      }
    }

    await page.evaluate(() => {
      document.documentElement.style.setProperty('--layout-inline-padding', '19px');
    });
    for (const element of await elements.all()) {
      await expect(element).toHaveCSS('padding-left', '19px');
      await expect(element).toHaveCSS('padding-right', '19px');
    }
  });
}
