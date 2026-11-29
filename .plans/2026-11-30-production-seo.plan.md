# Execution Progress Checklist

- [ ] Phase 1: Adopt the production domain and canonical URLs
- [ ] Phase 2: Publish a sitemap and crawler instructions
- [ ] Phase 3: Launch the domain and set up Google Search Console
- [ ] Phase 4: Verify the build, live site, and Google crawl status

Source: [SEO low-hanging fruits](./seo-low-hanging-fruits.md). The production origin is `https://nulocake.pl`, served at `/`. The current `https://astanula.github.io/nulocake/` address is a legacy URL, not a second SEO target. Keep the existing Polish titles and descriptions; other SEO improvements are out of scope.

## Phase 1: Adopt the production domain and canonical URLs

* **DependsOn:** None
* **Objective:** The Astro build works from the domain root, and each public page declares its preferred URL on `https://nulocake.pl`.
* **Requirements Addressed:**
  * Item 1: Set the correct Astro `site` URL.
  * Item 7: Generate a self-referencing canonical for each public page.
* **Implementation Steps:**
  * [ ] Step 1: Set `site: 'https://nulocake.pl'` and remove `base: '/nulocake'` in [astro.config.mjs](../astro.config.mjs). Keep [withBase.ts](../src/utils/withBase.ts) for links and assets that already use it. Remove any remaining hardcoded deployment prefix from runtime paths and [the shared E2E route configuration](../tests/e2e/test-config.ts), without changing page slugs or test behavior.
  * [ ] Step 2: Add one canonical link in the server-rendered head in [Layout.astro](../src/layouts/Layout.astro). Compose it from `Astro.site` and the page pathname, without query strings or fragments. Use one URL convention across canonicals and the sitemap: `/` for the homepage and trailing slashes for subpages (for example, `https://nulocake.pl/oferta/`).
  * [ ] Step 3: Coordinate the root-based build with the custom-domain cutover. Do not deploy it to the old project subpath before the custom domain is ready; root-relative asset and navigation URLs would no longer resolve there.

## Phase 2: Publish a sitemap and crawler instructions

* **DependsOn:** Phase 1
* **Objective:** Search engines can discover the public pages through a build-generated sitemap, without surfacing the internal font preview.
* **Requirements Addressed:**
  * Item 2: Generate a sitemap for the production domain.
  * Item 3: Advertise the sitemap in `robots.txt`.
* **Implementation Steps:**
  * [ ] Step 1: Install the Astro-compatible `@astrojs/sitemap` integration with npm, commit the dependency manifest and lockfile changes together, and register it in [astro.config.mjs](../astro.config.mjs). The sitemap should list `/`, `/oferta/`, `/galeria/`, `/kontakt/`, and `/o-mnie/`, using the same URLs as their canonicals.
  * [ ] Step 2: Filter [fonts-preview.astro](../src/pages/fonts-preview.astro) out of the sitemap regardless of trailing slash. If the preview remains available in production, add a `noindex` meta tag via the layout's head slot and leave the page crawlable so search engines can see the directive.
  * [ ] Step 3: Add `public/robots.txt` with `User-agent: *`, `Allow: /`, and `Sitemap: https://nulocake.pl/sitemap-index.xml`. The deployed file belongs at `/robots.txt`, not under `/nulocake`.

## Phase 3: Launch the domain and set up Google Search Console

* **DependsOn:** Phase 2
* **Objective:** The root-based build is live over HTTPS, and the domain owner can submit the production sitemap and monitor indexing in Google Search Console.
* **Requirements Addressed:**
  * Item 4: Verify ownership and submit the production sitemap in Google Search Console.
  * Items 1 and 7: Serve the canonical URLs on the production host.
* **Implementation Steps:**
  * [ ] Step 1: **Hosting and DNS owner:** Point the apex domain to the chosen host and enable HTTPS. If staying on GitHub Pages, configure `nulocake.pl` as the custom domain in Pages settings and publish through the [existing GitHub Actions workflow](../.github/workflows/deploy.yml); keep the current `githubpages` branch trigger.
  * [ ] Step 2: **Hosting owner:** Where supported, configure permanent redirects from the legacy URLs to their matching pages on `https://nulocake.pl`, dropping the `/nulocake` prefix. If the legacy host cannot redirect, document the limitation and avoid maintaining a separate indexable copy.
  * [ ] Step 3: **Search Console and DNS owner:** Add the `nulocake.pl` Domain property, publish Google's TXT record at the apex, and complete verification after DNS propagates. Keep the verification record in DNS.
  * [ ] Step 4: **Search Console owner:** Once the new site is live, submit `https://nulocake.pl/sitemap-index.xml` under Sitemaps in the verified property.

## Phase 4: Verify the build, live site, and Google crawl status

* **DependsOn:** Phase 3
* **Objective:** Confirm that the deployed site is reachable at the intended URLs, its crawl signals agree, and Google can fetch the submitted sitemap.
* **Requirements Addressed:**
  * Items 1, 2, 3, 4, and 7: Verify root hosting, crawl discovery, canonical markup, and Search Console reporting.
* **Implementation Steps:**
  * [ ] Step 1: When approved to run checks, run the Astro build and type check. Inspect the built HTML for exactly one correct canonical per public route; compare those URLs against the sitemap's page entries and confirm the font preview is absent. If the preview is built, confirm that it contains `noindex`.
  * [ ] Step 2: Follow [the project testing guide](../docs/testing.md) and run a focused navigation check when approved. Cover a direct subpage load, an Astro client-side transition, and public asset loading from the root. Confirm the transition updates the canonical rather than retaining the previous page's URL.
  * [ ] Step 3: Confirm the live homepage, subpages, `robots.txt`, sitemap index, and child sitemap return `200` at their canonical HTTPS URLs. Confirm the legacy homepage and a legacy deep link redirect to their matching pages if redirects were configured.
  * [ ] Step 4: In Search Console, confirm that Google can read the sitemap. Use URL Inspection on `https://nulocake.pl/` and `https://nulocake.pl/oferta/` to check crawlability and the declared canonicals. Check Google's selected canonicals after processing; record a follow-up if indexing or canonical selection is still pending.
