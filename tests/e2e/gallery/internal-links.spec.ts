import { test, expect } from '../fixtures/base-fixture';
import { useFallbackFonts } from '../helpers/fonts';
import { navLinkSelector, testConfig } from '../test-config';

test.use({ javaScriptEnabled: false });

test('gallery contextual links are present in the initial HTML and follow the grid in tab order', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.goto(testConfig.routes.galeria);

  const main = page.getByRole('main');
  const offer = main.getByRole('link', { name: 'Sprawdź smaki, porcje i ceny' });
  const contact = main.getByRole('link', { name: 'Zapytaj o podobny tort' });
  await expect(offer).toHaveAttribute('href', `${testConfig.routes.oferta}/`);
  await expect(contact).toHaveAttribute('href', `${testConfig.routes.kontakt}/`);
  await expect(page.locator(navLinkSelector('galeria'))).toHaveAttribute('aria-current', 'page');

  await main.locator('#gallery-container button').last().focus();
  await page.keyboard.press('Tab');
  await expect(offer).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(contact).toBeFocused();
});

test('home and about gallery CTAs point directly to the canonical path', async ({ page, context }) => {
  await useFallbackFonts(context);
  await page.goto(testConfig.routes.landing);
  for (const selector of ['#cta-galeria', '#cta-full-galeria']) {
    await expect(page.locator(selector)).toHaveAttribute('href', testConfig.routes.galeria);
  }

  await page.goto(testConfig.routes.oMnie);
  await expect(page.getByRole('main').getByText('Zobacz moje torty', { exact: true }))
    .toHaveAttribute('href', testConfig.routes.galeria);
});
