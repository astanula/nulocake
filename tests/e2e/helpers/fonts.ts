import type { BrowserContext } from '@playwright/test';

/** Keep behavior tests independent of the font CDN, including newly opened tabs. */
export async function useFallbackFonts(context: BrowserContext) {
  await context.route('https://fonts.googleapis.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/css', body: '' }),
  );
}
