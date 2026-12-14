import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures/base-fixture';
import { useFallbackFonts } from './helpers/fonts';
import { waitForHydration } from './helpers/hydration';
import { testConfig } from './test-config';

test('opens the working font preview from the dev token inspector', async ({ page, context }) => {
  test.skip(testConfig.isPreview, 'Developer tools are not published');
  await useFallbackFonts(context);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);

  await page.getByRole('contentinfo').getByText('© 2026 nulo.cake').click();
  const inspector = page.getByRole('dialog', { name: 'Noir Patisserie Design System Specification' });
  await expect(inspector).toBeVisible();
  await expect(inspector).toHaveCSS('text-align', 'start');
  await inspector.getByRole('link', { name: 'Fonts preview' }).click();
  await expect(page).toHaveURL(/\/fonts-preview\/?$/);
  await waitForHydration(page);
  const fontSets = page.getByRole('group', { name: 'Wybierz zestaw czcionek' });
  await fontSets.getByRole('button').nth(1).click();
  await expect(fontSets.getByRole('button').nth(1)).toHaveAttribute('aria-pressed', 'true');
});

test.describe('production developer tools exclusion', { tag: '@preview-only' }, () => {
  test.skip(!testConfig.isPreview, 'Requires the production build');

  test('does not publish the font preview or token inspector', async ({ request }) => {
    const dist = new URL('../../dist/', import.meta.url);
    expect(existsSync(new URL('fonts-preview/', dist))).toBe(false);
    const publicTextFiles = readdirSync(dist, { recursive: true, withFileTypes: true })
      .filter((file) => file.isFile() && /\.(html|js|css|xml)$/.test(file.name));
    expect(publicTextFiles.some((file) => file.name === 'index.html')).toBe(true);
    for (const file of publicTextFiles) {
      const path = join(file.parentPath, file.name);
      expect(readFileSync(path, 'utf8'), path).not.toMatch(/fonts-preview|data-ds-tooltip|UI Architecture &amp; Tokens/);
    }

    const response = await request.get(testConfig.fontsPreview);
    expect(response.status()).toBe(404);
  });

  test('shows only the current release version on copyright hover or keyboard focus', async ({ page, context }) => {
    await useFallbackFonts(context);
    await page.goto(testConfig.routes.kontakt);
    await waitForHydration(page);

    const expected = readFileSync(new URL('../../CHANGELOG.md', import.meta.url), 'utf8')
      .match(/^- \[([^\]]+)\]/m)?.[1];
    expect(expected).toBeTruthy();

    const footer = page.getByRole('contentinfo');
    const copyright = footer.getByText('© 2026 nulo.cake', { exact: true });
    const tooltip = footer.getByRole('tooltip');
    await expect(tooltip).toBeHidden();
    await copyright.hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText(`v${expected}`);
    await expect(copyright).toHaveAccessibleDescription(`v${expected}`);
    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();

    const email = footer.getByRole('link', { name: 'kontakt@nulocake.pl' });
    await email.hover();
    await expect(tooltip).toBeHidden();
    await email.focus();
    await page.keyboard.press('Shift+Tab');
    await expect(copyright).toBeFocused();
    await expect(tooltip).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();
    await expect(copyright).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(tooltip).toBeHidden();
  });
});
