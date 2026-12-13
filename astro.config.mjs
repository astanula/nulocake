// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';
import { responsiveMediaPlugin } from './src/build/responsiveMediaPlugin';

// @ts-ignore This Node configuration runs without project Node types.
const isE2eDevServer = process.env.NULO_E2E_VITE === '1';
// @ts-ignore This Node configuration runs without project Node types.
const e2eViteCacheDir = process.env.NULO_E2E_VITE_CACHE_DIR || './node_modules/.vite-e2e';

// https://astro.build/config
export default defineConfig({
  site: 'https://nulocake.pl',
  base: '/',
  integrations: [
    sitemap(),
    {
      name: 'nulo-dev-tools',
      hooks: {
        'astro:config:setup': ({ command, injectRoute, updateConfig }) => {
          if (command === 'dev') {
            injectRoute({ pattern: '/fonts-preview', entrypoint: './src/dev/fonts-preview.astro' });
            // Astro bundles scripts in statically imported components even when their markup is not rendered.
            updateConfig({
              vite: {
                resolve: {
                  alias: {
                    './FooterIdentity.astro': fileURLToPath(new URL('./src/dev/FooterIdentity.astro', import.meta.url)),
                  },
                },
              },
            });
          }
        },
      },
    },
  ],
  server: {
    port: 4321,
    host: '127.0.0.1',
  },
  ...(isE2eDevServer ? { devToolbar: { enabled: false } } : {}),
  vite: {
    ...(isE2eDevServer ? { cacheDir: e2eViteCacheDir } : {}),
    plugins: [responsiveMediaPlugin(), tailwindcss()],
    optimizeDeps: {
      ...(isE2eDevServer ? { force: true } : {}),
      // Astro's client scripts and transition virtual modules are missed by Vite's initial scan.
      include: [
        'gsap',
        'gsap/ScrollTrigger',
        'astro/virtual-modules/transitions-router.js',
        'astro/virtual-modules/transitions-types.js',
        'astro/virtual-modules/transitions-events.js',
        'astro/virtual-modules/transitions-swap-functions.js',
      ],
    },
  }
});