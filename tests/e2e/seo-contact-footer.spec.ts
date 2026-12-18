import type { Page } from '@playwright/test';
import { test, expect } from './fixtures/base-fixture';
import { useFallbackFonts } from './helpers/fonts';
import { waitForHydration } from './helpers/hydration';
import { navLinkSelector, testConfig } from './test-config';

const offerDescription = 'Torty na zamówienie dla klientów z Myślenic, Krakowa i okolic. Odbiór osobisty w Krzyszkowicach w ustalonym terminie. Porcje, ceny, smaki i dekoracje. Okazje: urodziny, roczek, 18. urodziny, chrzest, komunia, baby shower, ślub, wesele, rocznica, wydarzenia firmowe.';

const publicPages = [
  {
    route: testConfig.routes.landing,
    title: 'Torty na zamówienie — Krzyszkowice, Myślenice, Kraków | nulo.cake',
    description: 'Artystyczne torty na zamówienie z domowej pracowni w Krzyszkowicach koło Myślenic. Dla klientów z Krakowa i całej Małopolski. Odbiór osobisty.',
  },
  {
    route: testConfig.routes.oferta,
    title: 'Torty: oferta i cennik — Krzyszkowice, Myślenice, Kraków | nulo.cake',
    description: offerDescription,
  },
  {
    route: testConfig.routes.galeria,
    title: 'Galeria tortów artystycznych | nulo.cake',
    description: 'Galeria tortów na zamówienie z pracowni nulo.cake koło Myślenic. Zobacz torty na urodziny, chrzest i komunię. W ofercie są także torty weselne.',
  },
  {
    route: testConfig.routes.oMnie,
    title: 'O mnie — nulo.cake',
    description: 'Cześć, jestem Magda! Poznaj historię nulo.cake — miejsca, w którym tworzę torty z dbałością o smak i każdy detal.',
  },
  {
    route: testConfig.routes.kontakt,
    title: 'Kontakt i odbiór — Krzyszkowice koło Myślenic | nulo.cake',
    description: 'Zamów tort w nulo.cake. Odbiór w Krzyszkowicach koło Myślenic. Zapraszam klientów z Krakowa i Małopolski. Sprawdź kontakt i dojazd.',
  },
] as const;

test('public pages have unique titles and descriptions that update during navigation', async ({ page, context }) => {
  await useFallbackFonts(context);
  for (const expected of publicPages) {
    await page.goto(expected.route);
    await waitForHydration(page);
    await expect(page).toHaveTitle(expected.title);
    await expect(page.locator('head title')).toHaveCount(1);
    await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute('content', expected.description);
  }

  expect(new Set(publicPages.map(({ title }) => title)).size).toBe(publicPages.length);
  expect(new Set(publicPages.map(({ description }) => description)).size).toBe(publicPages.length);

  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);
  await page.locator(navLinkSelector('oferta')).click();
  await expect(page).toHaveURL(new RegExp(`${testConfig.routes.oferta}/?$`));
  await expect(page).toHaveTitle('Torty: oferta i cennik — Krzyszkowice, Myślenice, Kraków | nulo.cake');
  await expect(page.locator('head meta[name="description"]')).toHaveAttribute('content', offerDescription);
});

test('home hero keeps its original copy without the local search details', async ({ page }) => {
  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);

  await expect(page.locator('#section-hero h1')).toHaveText(/Wymarzony tort\s+na Twoją wyjątkową\s+okazję\./);
  await expect(page.locator('#section-hero .section-body')).toHaveText(
    'Artystyczne torty na zamówienie tworzone z pasją. Jesteś w odpowiednim miejscu, aby to słodkie marzenie spełnić!',
  );
});

test('contact location and existing contact methods remain available around map loading', async ({ page }) => {
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const address = page.locator('contact-location-map').getByText('32-445 Krzyszkowice 756', { exact: true });
  await expect(address).toBeVisible();
  await expect(page.locator('.contact-map-section .contact-pickup-note').first()).toHaveText(
    'Torty przygotowuję w domowej pracowni w Krzyszkowicach koło Myślenic. Zapraszam klientów z Krakowa, Myślenic i pobliskich miejscowości Małopolski.',
  );
  await expect(page.getByText('Odbiór osobisty w Krzyszkowicach — termin i godzinę ustalimy przy zamówieniu.')).toBeVisible();
  await expect(page.locator('contact-location-map iframe')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Wyznacz trasę' })).toHaveAttribute('href', /google\.com\/maps\/dir/);
  await expect(page.getByRole('link', { name: '+48 500 268 600' })).toHaveAttribute('href', 'tel:+48500268600');
  await expect(page.getByRole('link', { name: 'kontakt@nulocake.pl' }).first()).toHaveAttribute(
    'href',
    'mailto:kontakt@nulocake.pl',
  );
  await expect(page.locator('[data-contact-page] form')).toHaveCount(1);
  await expect(page.locator('.channel-list a')).toHaveCount(3);

  await page.getByRole('button', { name: 'Wczytaj mapę Google' }).click();
  await expect(page.locator('contact-location-map iframe')).toHaveCount(1);
  await expect(address).toBeVisible();
});

test.describe('studio structured data without JavaScript', () => {
  // Inspect the initial HTML rather than waiting for client-side hydration.
  test.use({ javaScriptEnabled: false });

  async function readStructuredData(page: Page) {
    const scripts = await page.locator('head script[type="application/ld+json"]').allTextContents();
    expect(scripts).toHaveLength(1);
    return JSON.parse(scripts[0]);
  }

  const studio = {
    '@type': 'FoodEstablishment',
    '@id': 'https://nulocake.pl/#bakery',
    url: 'https://nulocake.pl/',
    name: 'nulo.cake',
    description: 'Domowa pracownia tortów na zamówienie w Krzyszkowicach koło Myślenic. Zapraszam klientów z Krakowa, Myślenic i pobliskich miejscowości Małopolski. Odbiór osobisty w Krzyszkowicach.',
    telephone: '+48 500 268 600',
    email: 'kontakt@nulocake.pl',
    address: {
      streetAddress: 'Krzyszkowice 756',
      postalCode: '32-445',
      addressLocality: 'Krzyszkowice',
      addressRegion: 'małopolskie',
      addressCountry: 'PL',
    },
    areaServed: [
      { '@type': 'Place', name: 'Krzyszkowice' },
      { '@type': 'City', name: 'Myślenice' },
      { '@type': 'City', name: 'Kraków' },
      { '@type': 'AdministrativeArea', name: 'województwo małopolskie' },
    ],
    sameAs: [
      'https://www.instagram.com/nulo.cake/',
      'https://www.facebook.com/profile.php?id=61583364552840',
    ],
  };

  test('home and contact publish the same studio, linked to the website on home', async ({ page }) => {
    await page.goto(testConfig.routes.landing);
    const homeData = await readStructuredData(page);
    expect(homeData['@context']).toBe('https://schema.org');
    expect(homeData['@graph']).toHaveLength(2);
    expect(homeData['@graph']).toContainEqual(expect.objectContaining({
      '@type': 'WebSite',
      '@id': 'https://nulocake.pl/#website',
      url: 'https://nulocake.pl/',
      publisher: { '@id': studio['@id'] },
    }));
    const homeStudio = homeData['@graph'].find((node: { '@id': string }) => node['@id'] === studio['@id']);
    expect(homeStudio).toMatchObject(studio);

    await page.goto(testConfig.routes.kontakt);
    const { '@context': context, ...contactStudio } = await readStructuredData(page);
    expect(context).toBe('https://schema.org');
    expect(contactStudio).toEqual(homeStudio);

    for (const profileUrl of studio.sameAs) {
      await expect(page.locator(`.nav-actions a[href="${profileUrl}"]`)).toHaveCount(1);
    }
  });

  for (const [route, canonical] of [
    [testConfig.routes.oferta, 'https://nulocake.pl/oferta/'],
    [testConfig.routes.galeria, 'https://nulocake.pl/galeria/'],
    [testConfig.routes.oMnie, 'https://nulocake.pl/o-mnie/'],
  ] as const) {
    test(`${route} references the studio without republishing its details`, async ({ page }) => {
      await page.goto(route);
      const data = await readStructuredData(page);
      expect(data).toMatchObject({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: canonical,
      });
      expect(data.about).toEqual({ '@id': studio['@id'] });
    });
  }
});

for (const width of [375, 1280]) {
  test(`offer explains personal pickup in its final ordering step at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(testConfig.routes.oferta);
    await waitForHydration(page);
    await page.keyboard.press('End');

    const orderingSection = page.locator('.oferta-section').last();
    await expect(orderingSection).toHaveClass(/is-active/);
    const steps = orderingSection.locator('.steps-list > li');
    await expect(steps).toHaveCount(4);
    await expect(steps.last().getByRole('heading', { name: 'Odbierz swój tort' })).toBeVisible();
    await expect(steps.last().locator('p').first()).toHaveText(
      'Odbiór osobisty w Krzyszkowicach koło Myślenic, w ustalonym wcześniej terminie.',
    );
    await expect(steps.nth(2).getByRole('heading')).toHaveText('Zamów i zarezerwuj termin');
  });
}

test('gallery images have descriptive alternatives shared with the preview manifest', async ({ page }) => {
  await page.goto(testConfig.routes.galeria);
  await waitForHydration(page);

  const images = page.locator('.gallery-set-original .gallery-image');
  await expect(images).toHaveCount(65);
  const entries = await page.locator('#gallery-manifest').evaluate((node) =>
    JSON.parse(node.textContent ?? '[]') as { index: number; alt: string }[],
  );
  const tiles = await page.locator('.gallery-set-original .gallery-image-wrapper').evaluateAll((nodes) =>
    nodes.map((node) => ({
      index: Number(node.getAttribute('data-original-index')),
      alt: node.querySelector('img')?.alt,
    })),
  );

  expect(new Set(tiles.map(({ alt }) => alt)).size).toBe(tiles.length);
  for (const tile of tiles) {
    expect(tile.alt).toBeTruthy();
    expect(tile.alt).not.toMatch(/^Tort \d+$/);
    expect(entries.find(({ index }) => index === tile.index)?.alt).toBe(tile.alt);
  }
});

test('about page uses the same contact email as the business details', async ({ page }) => {
  await page.goto(testConfig.routes.oMnie);
  await waitForHydration(page);
  await page.keyboard.press('End');

  await expect(page.locator('.contact-actions').getByRole('link', { name: 'Napisz do mnie' })).toHaveAttribute(
    'href',
    'mailto:kontakt@nulocake.pl',
  );
});

test.describe('local information without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('renders the service area and ordering details in the initial HTML', async ({ page }) => {
    await page.goto(testConfig.routes.kontakt);
    await expect(page.locator('.contact-map-section')).toContainText('pobliskich miejscowości Małopolski');
    await expect(page.locator('.contact-map-section')).toContainText('domowej pracowni');

    await page.goto(testConfig.routes.oferta);
    await expect(page.locator('.steps-list')).toContainText('Odbiór osobisty w Krzyszkowicach');
    await expect(page.locator('.steps-list')).toContainText('sprawdzę dostępność terminu');
  });
});

for (const [name, route] of [
  ['home', testConfig.routes.landing],
  ['offer', testConfig.routes.oferta],
  ['about', testConfig.routes.oMnie],
] as const) {
  test(`footer is interactive only on the final ${name} section`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(route);
    await waitForHydration(page);

    const dock = page.locator('.home-footer-dock');
    await expect(dock).toHaveJSProperty('inert', true);
    await page.keyboard.press('End');
    await expect(dock).toHaveJSProperty('inert', false);
    await expect(dock.locator('a[href="mailto:kontakt@nulocake.pl"]')).toBeVisible();
    if (!testConfig.isPreview) {
      await dock.locator('[data-ds-trigger]').click();
      await expect(page.locator('[data-ds-tooltip]')).toHaveJSProperty('popover', 'manual');
      await expect.poll(() => page.locator('[data-ds-tooltip]').evaluate((node) => node.matches(':popover-open'))).toBe(true);
      await page.keyboard.press('Escape');
    }
  });
}

test('footer contact details wrap accessibly on a narrow viewport and in reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const footer = page.locator('.footer');
  const email = footer.locator('a[href="mailto:kontakt@nulocake.pl"]');
  await footer.scrollIntoViewIfNeeded();
  await expect(email).toBeVisible();
  await email.focus();
  await expect(email).toBeFocused();
  await expect(footer).not.toHaveCSS('display', 'none');
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(horizontalOverflow).toBe(false);

  await page.goto(testConfig.routes.landing);
  await waitForHydration(page);
  await expect(page.locator('html')).not.toHaveClass(/home-snap-active/);
  await expect(page.locator('.home-footer-dock')).toHaveJSProperty('inert', false);
  await page.locator('.home-footer-dock').scrollIntoViewIfNeeded();
  await expect(page.locator('.home-footer-dock a[href="mailto:kontakt@nulocake.pl"]')).toBeVisible();
});
