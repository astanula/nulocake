import { test, expect } from './fixtures/base-fixture';
import { waitForHydration } from './helpers/hydration';
import { navLinkSelector, testConfig } from './test-config';

const publicPages = [
  {
    route: testConfig.routes.landing,
    title: 'Nulo Cake — Artystyczne Torty Na Zamówienie',
    description: 'Wymarzony tort na Twoją wyjątkową okazję. Artystyczne torty na zamówienie tworzone z pasją. Jadalne dzieła sztuki, które dopełnią Twoją uroczystość.',
  },
  {
    route: testConfig.routes.oferta,
    title: 'Torty na zamówienie – oferta i cennik | Nulo Cake',
    description: 'Sprawdź smaki, dekoracje i ceny tortów na zamówienie. Dobierz wielkość tortu i dowiedz się, jak złożyć zamówienie.',
  },
  {
    route: testConfig.routes.galeria,
    title: 'Galeria tortów artystycznych | Nulo Cake',
    description: 'Galeria artystycznych tortów na zamówienie. Torty weselne, urodzinowe i okolicznościowe.',
  },
  {
    route: testConfig.routes.oMnie,
    title: 'O mnie — Nulo Cake',
    description: 'Cześć, jestem Magda! Poznaj historię Nulo Cake — miejsca, w którym tworzę torty z dbałością o smak i każdy detal.',
  },
  {
    route: testConfig.routes.kontakt,
    title: 'Kontakt — Nulo Cake',
    description: 'Skontaktuj się z Nulo Cake telefonicznie, mailowo lub przez formularz. Sprawdź adres i dojazd w Krzyszkowicach.',
  },
] as const;

test('public pages have unique titles and descriptions that update during navigation', async ({ page }) => {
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
  await expect(page).toHaveTitle('Torty na zamówienie – oferta i cennik | Nulo Cake');
  await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
    'content',
    'Sprawdź smaki, dekoracje i ceny tortów na zamówienie. Dobierz wielkość tortu i dowiedz się, jak złożyć zamówienie.',
  );
});

test('contact location and existing contact methods remain available around map loading', async ({ page }) => {
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  const address = page.locator('contact-location-map').getByText('32-445 Krzyszkowice 756', { exact: true });
  await expect(address).toBeVisible();
  await expect(page.getByText('Odbiór osobisty w Krzyszkowicach — godzina do ustalenia przy rezerwacji tortu.')).toBeVisible();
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

  const structuredData = await page
    .locator('script[type="application/ld+json"]')
    .evaluate((node) => JSON.parse(node.textContent ?? '{}'));
  expect(structuredData).toMatchObject({
    '@type': 'Bakery',
    telephone: '+48 500 268 600',
    email: 'kontakt@nulocake.pl',
    address: {
      streetAddress: 'Krzyszkowice 756',
      postalCode: '32-445',
      addressCountry: 'PL',
    },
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
    await dock.locator('[data-ds-trigger]').click();
    await expect(page.locator('[data-ds-tooltip]')).toHaveJSProperty('popover', 'manual');
    await expect.poll(() => page.locator('[data-ds-tooltip]').evaluate((node) => node.matches(':popover-open'))).toBe(true);
    await page.keyboard.press('Escape');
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
