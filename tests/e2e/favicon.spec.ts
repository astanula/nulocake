import { test, expect } from './fixtures/base-fixture';
import { useFallbackFonts } from './helpers/fonts';
import { testConfig } from './test-config';

const icons = [
  { file: 'favicon.ico', rel: 'icon', type: 'image/x-icon', sizes: '16x16 32x32 48x48' },
  { file: 'favicon.png', rel: 'icon', type: 'image/png', sizes: '96x96' },
  { file: 'favicon.svg', rel: 'icon', type: 'image/svg+xml', sizes: 'any' },
  { file: 'apple-touch-icon.png', rel: 'apple-touch-icon', type: 'image/png', sizes: '180x180' },
] as const;

test.describe('favicon declarations without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('all public pages declare the shared favicon assets in their initial HTML', async ({ page, context }) => {
    await useFallbackFonts(context);

    for (const route of Object.values(testConfig.routes)) {
      await test.step(`Check favicon declarations on ${route}`, async () => {
        await page.goto(route, { waitUntil: 'domcontentloaded' });

        for (const { file, rel, type, sizes } of icons) {
          const icon = page.locator(`head link[rel="${rel}"][href="${testConfig.basePath}/${file}"]`);
          await expect(icon).toHaveCount(1);
          await expect(icon).toHaveAttribute('type', type);
          await expect(icon).toHaveAttribute('sizes', sizes);
        }
      });
    }
  });
});

test('branded favicon assets are served as SVG, square PNGs and a real multi-size ICO', async ({ request }) => {
  const svg = await request.get(`${testConfig.basePath}/favicon.svg`);
  expect(svg.status()).toBe(200);
  expect(svg.headers()['content-type']).toContain('image/svg+xml');
  const svgText = await svg.text();
  expect(svgText).toContain('<title>nulo.cake</title>');
  expect(svgText).toContain('viewBox="0 0 512 512"');
  expect(svgText).toContain('href="data:image/png;base64,');

  for (const [file, size] of [['favicon.png', 96], ['apple-touch-icon.png', 180]] as const) {
    const response = await request.get(`${testConfig.basePath}/${file}`);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
    const image = await response.body();
    expect(image.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(image.readUInt32BE(16)).toBe(size);
    expect(image.readUInt32BE(20)).toBe(size);
  }

  const ico = await request.get(`${testConfig.basePath}/favicon.ico`);
  expect(ico.status()).toBe(200);
  const image = await ico.body();
  expect(image.subarray(0, 6).toString('hex')).toBe('000001000300');

  for (const [index, size] of [16, 32, 48].entries()) {
    const entry = 6 + index * 16;
    expect(image[entry]).toBe(size);
    expect(image[entry + 1]).toBe(size);
    const bytes = image.readUInt32LE(entry + 8);
    const offset = image.readUInt32LE(entry + 12);
    expect(offset).toBeGreaterThanOrEqual(54);
    expect(offset + bytes).toBeLessThanOrEqual(image.length);
    const png = image.subarray(offset, offset + bytes);
    expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(png.readUInt32BE(16)).toBe(size);
    expect(png.readUInt32BE(20)).toBe(size);
  }
});
