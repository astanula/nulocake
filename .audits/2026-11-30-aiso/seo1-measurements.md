# SEO area 1 measurements (2026-11-30)

Collected by the `SEO` (part 1, technical) auditor. Tools, scripts and raw JSON stay outside the repo (`%LOCALAPPDATA%\Temp\nulocake-aiso-2026-11-30\`). No server was started; all lab runs used the live github.io copy, whose HTML equals today's `dist/` except the footer date and logo hash (GW-F22). Read `/nulocake/...` as `/...` on https://nulocake.pl.

## 1. Lighthouse (lab)

Lighthouse 13.6.0, Playwright Chromium 147 (headless), default simulated throttling (mobile: Moto G Power / slow 4G; desktop preset), categories performance + SEO + best practices. PageSpeed Insights API was not usable (HTTP 429 without an API key). Requests went through the corporate TLS proxy, so TTFB (370–600 ms) is not representative of Hostido. No field data (CrUX) exists for this site.

| Page | Form factor | Perf | SEO | FCP | LCP | TBT | CLS | SI | Weight | Requests | Render-blocking (est. LCP saving) | LCP element |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | mobile | 83 | 100 | 1.9 s | **4.3 s** | 90 ms | 0 | 3.5 s | 421 KiB | 25 | 850 ms | hero paragraph `p.section-body.blur-in` (element render delay 1,442 ms) |
| `/oferta/` | mobile | 97 | 100 | 2.0 s | 2.0 s | 0 ms | 0 | 2.9 s | 482 KiB | 23 | 800 ms | section-0 paragraph `p.section-body.blur-in` (render delay 801 ms) |
| `/galeria/` | mobile | 83 | 100 | 1.8 s | **4.5 s** | 0 ms | 0 | 2.5 s | 657 KiB | 35 | n/a | gallery `<img … alt="Tort 1-2" loading="lazy">` (load delay 436 ms) |
| `/o-mnie/` | mobile | 98 | 100 | 1.7 s | 1.7 s | 0 ms | 0 | 3.1 s | 267 KiB | 23 | 800 ms | intro paragraph `p.blur-in` (render delay 962 ms) |
| `/kontakt/` | mobile | 89 | **91** | 1.8 s | 3.6 s | 10 ms | 0 | 2.8 s | 232 KiB | 20 | 750 ms | `h1#contact-heading` (render delay 1,119 ms) |
| `/` | desktop | 96 | – | 0.7 s | 1.2 s | 0 ms | 0.014 | 1.1 s | 421 KiB | 25 | 320 ms | hero `<img src="/hero-poster.webp" alt="">` |

Recurring audit results:
- **Render-blocking requests** on every page: 2 Google Fonts stylesheets (Kaushan Script; Source Sans 3 `ital,wght@0,200..900;1,200..900`) plus 2–3 Astro CSS files. fonts.gstatic.com preconnect est. 343 ms LCP saving on `/`.
- **Google Fonts transfer**: 219.5 KB on `/` (4 Source Sans 3 files: latin and latin-ext, normal and italic, plus Kaushan Script), 130 KB on `/oferta/` and `/o-mnie/`, 92–117 KB elsewhere.
- **LCP request discovery** failed on `/` desktop (hero without `fetchpriority`, not discoverable early) and on `/galeria/` (lazy-loaded LCP image).
- **Unsized images** on `/` desktop: the hero has no width/height.
- **Image delivery**: est. savings 264 KiB on `/galeria/` (500 px variants for smaller slots), 62 KiB on `/` (hero 896×1200 for every screen).
- **Cache lifetimes**: github.io serves `max-age=600` for everything (174–506 KiB flagged per page). Not representative of Hostido, which still needs its own headers (SEO-A-05).
- **Crawlable anchors** (SEO category) failed on `/kontakt/`: `<a class="btn …" target="_blank" data-handoff-open>` without `href` (`ContactChannels.astro:50`).
- Largest repeated asset: nav logo `nulocake logo.svg`, 53 KB raw / 38 KB gzip (an SVG wrapping a base64 PNG), on every page.
- TBT ≤ 90 ms everywhere; "forced reflow" insight on `/` and `/kontakt/`. INP can't be measured in the lab.

## 2. Rendered DOM (what a JavaScript-rendering crawler sees)

Puppeteer-core with Playwright Chromium 147, 412×915 mobile viewport, Googlebot smartphone user agent, `networkidle0` + 2 s, real time:

| Page | `.is-active` section | Sections `display:none` | Visible `<main>` text (innerText chars) | Notes |
|---|---|---:|---:|---|
| `/` | `section-hero` | 4 of 5 | 270 | intro finished; `html.home-snap-active` |
| `/oferta/` | `smaki` | 4 of 5 | 615 | |
| `/o-mnie/` | intro | 1 of 2 | 498 | |
| `/galeria/` | – | 0 | **0** | 33 images loaded, no visible text |
| `/kontakt/` | – | 0 | 691 | |

Chromium `--headless --dump-dom --virtual-time-budget=15000` (virtual clock) on `/`: the snapshot froze at the first intro frame: `<html style="overflow: hidden">`, the six H1 words at `opacity: 0`–`0.172` with `blur(15–17px)`, the hero paragraph and CTA at `opacity: 0`, snap navigation not mounted. `/oferta/` and `/o-mnie/` rendered normally. Google doesn't document its renderer's clock, so whether Googlebot can capture this state is unknown; verify with the URL Inspection screenshot after launch (SEO-A-02).

## 3. Text fragments on snap pages

`https://astanula.github.io/nulocake/oferta/#:~:text=Przewodnik%20po%20porcjach` (Chromium 147, mobile viewport): active section stayed "Smaki" (section 0), the target section ("Porcje i cennik") stayed `display:none`, `scrollY` = 0. `location.hash` was empty (the browser strips the text directive), while `performance.getEntriesByType('navigation')[0].name` contained the full URL with `#:~:text=…` and `document.fragmentDirective` existed. Basis for SEO-A-06.

## 4. Link-preview and image crawler user agents on nulocake.pl

13 requests to `https://nulocake.pl/`, 4 s apart, 18:06:13–18:07:05 UTC, from the audit's corporate egress IP: browser control, facebookexternalhit, Facebot, WhatsApp, iMessage preview UA, Twitterbot, TelegramBot, LinkedInBot, Slackbot, Discordbot, Pinterestbot, Googlebot-Image, DuckDuckBot. **All** got HTTP 200, ~12 KB, `Server: openresty/1.31.1.1`: the Imunify360 WebShield challenge "One moment, please..." (`Cache-Control: no-store`, no `meta robots`, no `og:` tags). It was still active at 18:16:27 UTC (one browser request), much longer than the 2–4 minutes GW saw (GW-F21). The egress IP is shared by other corporate users, so the greylisting may not be caused by the audit alone. The user-agent 403 rule could not be tested for preview bots; re-run from an unproxied connection.

## 5. Other checks

- `public/favicon.svg` and `public/favicon.ico` (32×32) are the Astro starter icons (rendered and viewed).
- `src/assets/nulocake logo.png`: 840×769, transparent, pink cake mark with a white "NULO.CAKE" wordmark (invisible on white).
- Gallery originals: no EXIF GPS data (sharp metadata check).
- JSON-LD draft (progress.md, Draft J1) validated locally against the schema.org vocabulary (`schemaorg-current-https.jsonld`, downloaded 2026-11-30): 0 unknown or superseded types/properties, 0 domain mismatches. A negative control (unknown property, `price` on `Bakery`, `priceRange` on `WebPage`) was flagged correctly.
