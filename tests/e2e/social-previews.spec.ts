import { test, expect } from './fixtures/base-fixture';
import { useFallbackFonts } from './helpers/fonts';
import { testConfig } from './test-config';

// Sharing crawlers need the initial HTML, not a hydrated page.
test.use({ javaScriptEnabled: false });

test('public pages publish matching share text and Gallery has its own cover', { tag: '@preview-only' }, async ({ page, context }) => {
  test.skip(!testConfig.isPreview, 'Requires the production build');
  await useFallbackFonts(context);

  let sharedImage = '';
  let galleryImage = '';
  for (const route of Object.values(testConfig.routes)) {
    await test.step(route, async () => {
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.ok()).toBe(true);

      const head = page.locator('head');
      const title = await page.title();
      const description = await head.locator('meta[name="description"]').getAttribute('content') ?? '';
      const canonical = `https://nulocake.pl${route.replace(/\/?$/, '/')}`;
      expect(title).toBeTruthy();
      expect(description).toBeTruthy();
      await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);

      const ogImage = head.locator('meta[property="og:image"]');
      await expect(ogImage).toHaveAttribute('content', /^https:\/\/nulocake\.pl\//);
      const image = await ogImage.getAttribute('content') ?? '';
      const isGallery = route === testConfig.routes.galeria;
      if (isGallery) {
        galleryImage = image;
        expect(title).toBe('Galeria tortów artystycznych | nulo.cake');
        expect(description).toBe('Galeria tortów na zamówienie z pracowni nulo.cake koło Myślenic. Zobacz torty na urodziny, chrzest i komunię. W ofercie są także torty weselne.');
        await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
        await expect(page.locator('h1#hero-scroll-container')).toHaveText('Torty w obiektywie');
      } else {
        sharedImage ||= image;
        expect(image).toBe(sharedImage);
      }

      const alt = isGallery
        ? 'Zbliżenie różowego tortu z kolorowymi suszonymi kwiatami'
        : 'Tort urodzinowy z kotkiem i kwiatami';
      const og = {
        type: 'website',
        locale: 'pl_PL',
        title,
        description,
        url: canonical,
        'image:width': '1200',
        'image:height': '630',
        'image:alt': alt,
      };
      const twitter = {
        card: 'summary_large_image',
        title,
        description,
        image,
        'image:alt': alt,
      };
      for (const [attribute, prefix, tags] of [['property', 'og', og], ['name', 'twitter', twitter]] as const) {
        for (const [name, value] of Object.entries(tags)) {
          await expect(head.locator(`meta[${attribute}="${prefix}:${name}"]`)).toHaveAttribute('content', value);
        }
      }
    });
  }

  expect(galleryImage).not.toBe(sharedImage);

  // Fetch both production assets from local preview, not the deployed site.
  for (const image of [sharedImage, galleryImage]) {
    const response = await page.goto(new URL(image).pathname);
    expect(response?.ok()).toBe(true);
    expect(response?.headers()['content-type']).toMatch(/^image\/jpeg\b/);
    await expect(page.locator('img')).toHaveJSProperty('naturalWidth', 1200);
    await expect(page.locator('img')).toHaveJSProperty('naturalHeight', 630);
  }
});
