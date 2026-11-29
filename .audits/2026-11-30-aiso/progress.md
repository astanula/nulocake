# AISO audit progress: Nulo Cake (target https://nulocake.pl)

- **Date:** 2026-11-30
- **Commit:** `a7f6fd6c66c5358c9b101875d94a6b701d4a1e7f` (branch `domain-migration`, "review prompt uses subagents")
- **Uncommitted changes:** none (`git status --porcelain` was empty at the start of the audit; the audit folder `.audits/2026-11-30-aiso/` is the only addition)
- **Build:** `npm run build` succeeded (exit code 0, 2026-11-30 18:03 local time). 6 pages built: `/index.html`, `/oferta/index.html`, `/galeria/index.html`, `/o-mnie/index.html`, `/kontakt/index.html`, `/fonts-preview/index.html`; 110 optimized images. `node_modules` was present, so `npm ci` was not run.
- **Build config:** `dist/` was built with the current config (`site: 'https://astanula.github.io'`, `base: '/nulocake'`). Judge it as if built with the target `site: 'https://nulocake.pl'`, `base: '/'`.

## 0. Groundwork (`GW`)
**Status:** done (2026-11-30). No findings by design; anything that looks like an issue is listed under Leads. Result files in the audit folder: `gw-page-text/` (12 files), `gw-page-inventory.md`, `gw-network-snapshot.md`, `gw-prompt-panel-template.csv`.

**Checklist**
- Repo/build baseline (commit, versions, config, `dist/` and `public/` contents): done (GW-F01, GW-F02)
- Page text, method A (tags stripped, no spaces inserted), one file per route: done (`gw-page-text/<route>.strip.txt`)
- Page text, method B (block elements and `<br>` as line breaks): done (`gw-page-text/<route>.blocks.txt`)
- Text metrics (words; share of nav, footer, design-system popover; duplicated text): done (GW-F05 to GW-F07)
- Glued words in tag-stripped text (observation 14): done (GW-F08: 3 headings, one more than observation 14 lists)
- What raw HTML shows vs what CSS/JS hide on snap pages: done (GW-F09)
- Page inventory (`<head>`, headings, `id`s, links, images and alt, forms): done (`gw-page-inventory.md`, GW-F04, GW-F10 to GW-F13)
- Text that exists only in images or attributes: done (GW-F14, Drafts D3 and D4)
- Business-data sources with file:line, and facts missing from the code: done (GW-F15)
- Brand-name variants and where they occur (observation 16): done (GW-F16)
- DNS and TLS (Certificate Transparency): done (GW-F17)
- nulocake.pl today: status codes, redirects, server, robots.txt, sitemaps, the new routes: done (GW-F18 to GW-F20, `gw-network-snapshot.md`)
- Bot blocking and challenges on Hostido (search, AI and user-triggered user agents vs a browser): done (GW-F21)
- Current github.io deployment, including parity with `dist/`: done (GW-F22)
- Crawler user-agent strings and robots.txt tokens from vendor docs: done (GW-F23)
- Hostido facts from the migration docs, and what must be confirmed: done (GW-F24)
- Brand web presence (search tool, not an AI engine): done (GW-F25)
- Availability of Google's AI features in Poland (for the panel): done (GW-F26, details are `AIO`'s)
- Keyword/intent map in Polish, with fan-out sub-questions and URL/section mapping: done (Draft D1; volumes are assumptions, Google Autocomplete as evidence of phrasing)
- AI-visibility prompt panel (prompts, engines, protocol, fields, answer key, template): done (Draft D2, `gw-prompt-panel-template.csv`)
- Prompt-panel baseline: not possible from this environment (GW-F27); template and protocol delivered for the owner

**Shared facts** (all checked 2026-11-30)
- **GW-F01 Stack** (code read): Astro **6.3.3** installed (`package.json` `^6.1.5`; AGENTS.md says 6.1.5), GSAP 3.15.0, Tailwind 4.2.2, Node ≥ 22.12.0. `astro.config.mjs` sets only `site`, `base`, dev server and Vite plugins: no `trailingSlash`, no `build.format` (default directory output), no integrations. Astro's default `compressHTML` collapses whitespace between tags.
- **GW-F02 `dist/`** (file listing): 37.6 MB; 6 HTML pages; **no** `robots.txt`, sitemap, `404.html`, `.htaccess`, `llms.txt`, web manifest or OG image. Copied from `public/` and referenced nowhere: `gallery-1…4.png` (2.9 MB); `hero-video.mp4` (3.3 MB) appears only inside an HTML comment. `dist/_astro/` also holds the 16 original gallery JPEGs (20.6 MB), which no HTML/JS/CSS references.
- **GW-F03 Page text** (script on `dist/`): `gw-page-text/{home,oferta,galeria,o-mnie,kontakt,fonts-preview}.{strip,blocks}.txt`. Both methods take `<body>` only, drop `script`/`style`/`template`/comments, and keep the text of `[hidden]`, `popover`, `<details>`, `<dialog>` and `aria-hidden` elements (what non-JS crawlers receive). Method details and per-page inventory: `gw-page-inventory.md`.
- **GW-F04 `<head>`** (dist parse): every page has only charset, viewport, description, generator, two `astro-view-transitions-*` metas, SVG and ICO icons, preconnects, render-blocking Google Fonts CSS (Kaushan Script, Source Sans 3; plus extra families on `/fonts-preview/`) and Astro CSS. No canonical, robots meta, Open Graph, Twitter, JSON-LD, theme-color, manifest or apple-touch-icon. `<html lang="pl">`. Titles: `/` "Nulo Cake — Artystyczne Torty Na Zamówienie" (43 chars); `/oferta/` "Oferta — Nulo Cake"; `/galeria/` "Galeria — Nulo Cake"; `/o-mnie/` "O mnie — Nulo Cake"; `/kontakt/` "Kontakt — Nulo Cake"; `/fonts-preview/` "Podgląd czcionek | Nulo Cake". Descriptions are 77–148 chars, none mentions a place; `/fonts-preview/` uses the layout default (`Layout.astro:17`).
- **GW-F05 Word counts** (method B): total / in `<main>` without the popover / popover share: `/` 1,345 / 620 (494 of them are the 11 testimonials) / 53 %; `/oferta/` 1,536 / 812 (311 without the `[hidden]` flavour panels and `<details>`) / 46 %; `/galeria/` 730 / **0** / 98 %; `/o-mnie/` 839 / 114 / 85 %; `/kontakt/` 885 / 155 / 81 %; `/fonts-preview/` 1,201 / 472 / 59 %. 103 identical lines (skip link, nav, footer, popover) occur on all six pages.
- **GW-F06 Design-system popover** (dist parse): `<div id="design-system-tooltip" popover="manual" role="dialog" aria-label="Noir Patisserie Design System Specification">` (`Footer.astro:12` → `DesignSystemTooltip.astro`), 714 English words, 10 headings (h2 "Noir Patisserie — UI Architecture & Tokens", 5 × h3, 4 × h4), a link to `/fonts-preview` on every page. On `/`, `/oferta/` and `/o-mnie/` the footer with the popover sits **inside `<main>`** (`.home-footer-dock[inert]`: `index.astro:184`, `oferta.astro:174`, `o-mnie.astro:84`). On `/galeria/` the popover's h2 is the page's only heading. Footer line on every page: "© 2026 Nulo Cake • v2026.11.30" (build date, `Footer.astro:4,9`).
- **GW-F07 Duplicated text** (dist parse): on `/oferta/` each of the 8 flavour compositions appears twice: 8 card panels (7 of them `[hidden]`, 235 words) and 8 `<details>` (266 words); "2 cm: Biszkopt klasyczny" occurs on 30 lines. `/fonts-preview/` repeats the home headings and copy twice.
- **GW-F08 Glued words** (method A vs B): `/o-mnie/` H1 → "Cześć!Jestem Magda." (`o-mnie.astro:30`); H2 → "Tort dopasowanydo Ciebie." (`o-mnie.astro:48`); **`/kontakt/` H1 → "Porozmawiajmyo Twoim torcie."** (`kontakt.astro:14`, not in observation 14). The popover adds 8 glued tokens (e.g. "barFlavor"). No other inline-to-inline glue; the word-split headings on `/` and `/oferta/` keep their spaces.
- **GW-F09 Raw HTML vs CSS/JS** (dist HTML and CSS): on `/` **no section has `.is-active` in the server HTML**, and `index.*.css` hides `.hero-section:not(.is-active)` under `prefers-reduced-motion: no-preference` (`index.astro:298–301`), so with CSS but without JS all five home sections are `display:none`. `/oferta/` (`#smaki`) and `/o-mnie/` ship section 0 with `.is-active`; their other sections are hidden the same way until JS runs. Text-only extractors see all text.
- **GW-F10 Headings** (dist parse): `/` h1 "Wymarzony tort / na Twoją wyjątkową / okazję." + 4 h2; `/oferta/` **no h1** (h2 "Co kryje się w środku?", "Jak dekoruję?", "Przewodnik po porcjach i cennik", "Coś więcej niż torty?", "Jak zamówić wymarzony tort?"; 8 flavour h3s, 7 of them `[hidden]`; h3 "Torty jednopiętrowe", "Torty piętrowe"; 3 step h3s); `/galeria/` **no heading** outside the popover; `/o-mnie/` h1 + h2; `/kontakt/` h1 + h2 "Porozmawiajmy na czacie", "Dane kontaktowe", "Wyślij wiadomość przez formularz".
- **GW-F11 `id`s and labels** (dist parse): `/` sections `section-hero`, `section-story`, `section-gallery`, `section-testimonials`, `section-contact` (English); `/oferta/` only `smaki` plus `single-tier-cakes-title`, `multi-tier-cakes-title`, `flavor-<slug>-title`; `/o-mnie/` `about-heading`, `contact-heading`; `/kontakt/` `contact-heading`, `contact-channels-heading`, `contact-details-heading`, `contact-email-heading`, `contact-form`. The skip link (`Layout.astro:40`) targets `#hero-scroll-container`, which does not exist on `/galeria/` (`main#gallery-page`) or `/kontakt/` (`<main>` without id). Section-dot labels are rendered as text (`index.astro:14`, `oferta.astro:14`, `o-mnie.astro:12`).
- **GW-F12 Links** (dist parse): all internal links omit the trailing slash (`withBase('oferta')` → `/oferta`), including nav, CTAs and logo. External: `https://www.instagram.com/nulo.cake/` and `https://www.facebook.com/profile.php?id=61583364552840` (icon links with `aria-label` only, `target=_blank`); on `/kontakt/` `https://m.me/61583364552840`, `https://wa.me/48500268600?text=…`, `https://ig.me/m/nulo.cake`, Google Maps directions, `tel:+48500268600`, `mailto:kontakt@nulocake.pl`; `/o-mnie/` "Napisz do mnie" → `mailto:nulo.cake@gmail.com` (`o-mnie.astro:60`). Nav: Oferta, Galeria, O mnie, Kontakt, "Zamów" (→ `/kontakt`, not rendered on `/kontakt/`).
- **GW-F13 Images** (dist parse): hero `hero-poster.webp` alt="", no width/height, no `fetchpriority` (`index.astro:177`); home gallery 5 descriptive alts (`homeGallery.ts:8–12`), 400×533, lazy; `/galeria/` 16 photos, each twice (copy `aria-hidden`, alt=""), alt `Tort {col}-{row}` (`galeria.astro:53,99`), width/height = originals (1920×2560 or 3024×4032), lazy, `srcset`; the gallery manifest JSON (`<script type="application/json" id="gallery-manifest">`) repeats the same alts; `/oferta/` Christmas image eager, no `fetchpriority`; `/o-mnie/` portrait alt "Magda, twórczyni Nulo Cake, trzyma tort ozdobiony figurką misia.", eager + `fetchpriority=high`; nav logo alt "Nulo Cake", 40×40, lazy.
- **GW-F14 Facts only in images or attributes** (image viewed, code read): (a) the Christmas offer's products, prices, deadline, pickup and ordering channels exist only inside `src/assets/oferta-swiateczna.png` (transcription: Draft D3); the alt (`oferta.astro:123`) holds only dates and place. (b) "Tort dwupiętrowy" / "Tort trzypiętrowy" exist only as `aria-label` (`CakeSizeGuide.astro:11–12,51`); the text says "25+ porcji", "50+ porcji". (c) The 16 gallery photos show inscriptions with occasions, ages and children's first names (Draft D4): 3 christening, 3 first-birthday, 4 children's birthday, 3 adult birthday and 3 other cakes; **no wedding or communion cake**. (d) `hero-poster.webp` shows a three-tier pink cake with roses and the monogram "M&A" (origin unknown).
- **GW-F15 Business data in the code** (code read): `src/config/contact.ts:4–6` phone `+48 500 268 600`, e-mail `kontakt@nulocake.pl`, address `32-445 Krzyszkowice 756`; `:14–15` map embed and directions; `:19–21` Formspark and Cloudinary; `:39–44` chat channels (Messenger 61583364552840, WhatsApp 48500268600, Instagram nulo.cake, Telegram without recipient). `Navigation.astro:25–38` Instagram and Facebook. `oferta.astro:99–103` price "**20 zł** / za porcję" (no "od") + "Ostateczna cena tortu zależy od liczby porcji oraz stopnia skomplikowania dekoracji."; `:46–85` decorations; `:145–167` ordering in 3 steps. `CakeSizeGuide.astro:2–13,64` sizes: 4–6 porcji Ø 12 cm, 8–10 Ø 14, 10–12 Ø 16, 14–18 Ø 18, 20–22 Ø 20; dwupiętrowy 25+, trzypiętrowy 50+ (price and size individual). `cakeFlavors.ts:47–120` 8 flavours (spelt "rafaello"), layers 2 cm sponge / 4 cm cream. `homeTestimonials.ts` 11 entries (first name + initial; no date, platform or rating), each rendered with 5 star icons (`index.astro:125–131`). `o-mnie.astro:40` Sanepid sentence. **Not in the code anywhere:** a place name other than Krzyszkowice (no Myślenice, Kraków, Małopolska), service/delivery area, delivery, lead time, pickup or opening hours, allergens, bento, babeczki, shapes, deposit, founder's surname, years in business, Google Business Profile, NIP/REGON.
- **GW-F16 Brand variants** (rg over `src/`): "Nulo Cake" 18 × (titles, footer, alts, `Layout.astro:17`, Formspark subject `contactSubmission.ts:86`, testimonial `homeTestimonials.ts:8`); `nulo.cake` (Instagram `Navigation.astro:29`, `contact.ts:42`; Gmail `o-mnie.astro:60`); `nulocake` (domain and e-mail `contact.ts:5`, logo file name); "Noir Patisserie" (`DesignSystemTooltip.astro:21,27`, comment in `global.css:4`); `NuloCake` (comment, `animation.ts:2`). The old WordPress site names the site and the Organization "nulo.cake" (GW-F20).
- **GW-F17 DNS and TLS** (nslookup; crt.sh): apex and `www` A `185.110.51.187` (`www` is an A record, no CNAME), no AAAA, NS `ns1–3.hostido.net.pl`, MX `10 mail.nulocake.pl`, SPF `v=spf1 a mx include:spf.hostido.pl -all`, SOA serial 2025100401 (matches the Hostido guide §2.2). Current certificate: Let's Encrypt, 2026-09-26 → **2026-12-25**, SANs `nulocake.pl`, `www.nulocake.pl`, `mail.nulocake.pl`; renewed every 2–3 months since 2025-10.
- **GW-F18 nulocake.pl today** (curl): `http://` → 301 `https://` (1 hop); `https://www.` → 301 apex (1 hop); `http://www.` → 2 hops (https on www, then apex). `Server: LiteSpeed`, `Alt-Svc: h3-29` (HTTP/3 advertised), Brotli/gzip, `Vary: Accept-Encoding,User-Agent`, no HSTS, no `Cache-Control` on HTML; a static theme CSS file had `Cache-Control: public, max-age=604800`, `ETag`, `Last-Modified`. WordPress 7.1.5 + Elementor + Astra; `/wp-login.php` 200.
- **GW-F19 Old robots.txt, sitemaps and the new routes** (curl): robots.txt = `User-agent: *` / `Disallow: /wp-admin/` / `Allow: /wp-admin/admin-ajax.php` / `Sitemap: https://nulocake.pl/sitemap_index.xml`; `/sitemap_index.xml` 200 (index of 2 sitemaps, not listed); `/sitemap-index.xml` and `/llms.txt` 404. New routes on the current host: `/oferta/` 200, `/oferta` 301 → `/oferta/`, `/galeria/` 200, `/o-mnie/` 404, `/kontakt/` 301 → `/`, `/fonts-preview/` 404, unknown paths real 404.
- **GW-F20 Old site's identity signals** (home HTML): `<title>Kontakt - nulo.cake</title>`, `<html lang="en-US">`, `og:locale en_US`, `og:site_name` and JSON-LD `WebSite`/`Organization` name "**nulo.cake**", canonical `https://nulocake.pl/`, `robots index, follow`, meta description "Kontakt Adres 32-445 Krzyszkowice 756 Telefon +48 500 268 600 EMail kontakt@nulocake.pl Wyślij wiadomość…", `article:published_time 2025-10-15`.
- **GW-F21 Bot blocking on Hostido** (curl with spoofed user agents, ~17:19–17:21 UTC): **403** (1,242-byte LiteSpeed page, `Vary: User-Agent`) for **`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Applebot`** and `Bytespider` on `/`, `/robots.txt` and a static CSS file, so the rule acts before WordPress (account `.htaccess` or server-wide: not distinguishable from outside). 200 with the browser's body for Googlebot (smartphone, desktop), Google-InspectionTool, GoogleOther, bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, Perplexity-User, CCBot, curl, an empty UA and python-requests. After about 90 requests in about 3 minutes (≈ 30/min, 14 of them answered 403), **every** request from the IP got **HTTP 200** from `Server: openresty/1.31.1.1`: a ~12 KB JavaScript interstitial "Proszę czekać…" / "One moment, please... Please wait while your request is being verified..." (`Cache-Control: no-store`, no `meta robots`); still active at 17:23:48 UTC, gone at 17:25:49 UTC (2–4 minutes). The wording matches Imunify360 WebShield's anti-bot page (inference). Spoofed UAs test only UA rules, not IP-based handling of verified crawlers.
- **GW-F22 github.io copy** (curl): `https://astanula.github.io/nulocake/` and all six routes (including `/fonts-preview/`) answer 200, `Last-Modified: Sun, 29 Nov 2026 13:36:12 GMT`, `Cache-Control: max-age=600`, no `X-Robots-Tag`, no canonical; slashless URLs 301 to the slash form; no robots.txt is possible on that host (root 404 "Site not found"); no sitemap. The HTML equals today's `dist/` except the footer build date and the logo asset hash.
- **GW-F23 Crawler user agents and robots tokens** (vendor docs; Sources): Googlebot `…(compatible; Googlebot/2.1; +http://www.google.com/bot.html)…`; `Google-Extended` is a robots token only (no UA): it controls Gemini training **and grounding** in Gemini Apps and Vertex AI, and does not affect inclusion or ranking in Google Search; Google says it intends to support the AIPREF signal `user-agent: __usage_ai-training` in early 2027. bingbot `…compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm…`. OpenAI: `OAI-SearchBot/1.4` (ChatGPT search), `GPTBot/1.4` (training), `ChatGPT-User/1.0` (user actions; robots.txt "may not apply"); IP lists `openai.com/searchbot.json`, `/gptbot.json`, `/chatgpt-user.json`. Anthropic: `ClaudeBot` (training), `Claude-SearchBot` (search), `Claude-User` (user fetches); IP list `claude.com/crawling/bots.json` (per a third-party copy). Perplexity: `PerplexityBot/1.0` (search, not training), `Perplexity-User/1.0` (user fetches, "generally ignores robots.txt"); IP lists `perplexity.ai/perplexitybot.json`, `/perplexity-user.json`. Apple: `Applebot/0.1` (Spotlight, Siri, Safari search; may train Apple models); `Applebot-Extended` is a token only (training opt-out); `nosnippet` opts out of AI answers; Applebot follows Googlebot rules if not named. Common Crawl: `CCBot/2.0 (https://commoncrawl.org/faq/)`, IP list `index.commoncrawl.org/ccbot.json`.
- **GW-F24 Hostido** (migration docs + GW-F18): DirectAdmin; site directory usually `domains/nulocake.pl/public_html`, HTTPS may use a separate `private_html`; FTPS on 21 (explicit TLS); SSH only from the NVME 2 plan (port 64321); Let's Encrypt; the web server is **LiteSpeed**, which reads `.htaccess` and Apache `mod_rewrite` rules; its docs note minor rewrite differences, e.g. in how the `[L]` flag ends processing. Which directives Hostido allows still needs confirmation. The guide's draft `public/.htaccess` uses 302 first, then 301; its FTPS deploy never deletes files. Unknown: where the bot 403 rule lives; WebShield thresholds and whether verified crawlers are exempt; access-log availability and retention in DirectAdmin; which caching/compression/header directives are allowed; HTTP/2 and HTTP/3 for static files.
- **GW-F25 Brand web presence** (search tool, not an AI engine): no page about this business for "Nulo Cake" torty, "nulo.cake" instagram, nulocake.pl, "Nulo Cake Myślenice tort Magda" or astanula.github.io nulocake. Name collisions seen: **Nulo** (US pet-food brand, nulo.com), nullicake.com. Local results instead: "Zajazd Krakowiacy i Górale" (Krzyszkowice 310) offering "Torty na zamówienie"; Cake Atelier (Kraków) with FAQ answers on lead time, delivery and prices; weselezklasa.pl "Tort weselny Myślenice" (9 offers, with "Podsumowanie AI"); gazeta.myslenice.pl writing about local confectioners. Autocomplete for "cukiernia krzyszkowice" offers "cukiernia szymański krzyszkowice" and "cukiernia raczek krzyszkowice".
- **GW-F26 Google AI features in Poland** (blog.google): AI Overviews ("Przegląd od AI") in Polish and English since 2025-03-26, launched for signed-in users aged 18+; AI Mode ("Tryb AI") in Polish since 2025-10-08. `AIO` checks the current state.
- **GW-F27 Audit environment** (observed): a Netskope TLS-intercepting proxy; openai.com, perplexity.ai, claude.com and direct-IP requests get a proxy 403 (`X-Direct-Response: true`); curl needs `--ssl-no-revoke`; `webfetch` also gets 403 from those vendor pages, so use web search snippets. Keep request rates to nulocake.pl low and avoid repeated 403s (the challenge triggered after ~90 requests in ~3 minutes, 14 of them 403).

**Sources** (all checked 2026-11-30)
- https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers: Google's common crawlers and their UA strings; Google-Extended is a token only, covers Gemini training and grounding, no effect on Search inclusion or ranking; AIPREF `__usage_ai-training` support planned for early 2027.
- https://developers.openai.com/api/docs/bots (read through search snippets and copies; direct access blocked here): OAI-SearchBot for ChatGPT search, GPTBot for training, ChatGPT-User for user actions; UA strings and IP lists; ~24 h for robots.txt changes.
- https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler (search snippet): ClaudeBot = training, Claude-User = user-directed fetches, Claude-SearchBot = search quality; blocking each reduces the matching visibility.
- https://www.conductor.com/docs/monitoring/log-file-analysis-faqs/ (third party): full Anthropic UA strings and `claude.com/crawling/bots.json`.
- https://docs.perplexity.ai/docs/resources/perplexity-crawlers (search snippet): PerplexityBot surfaces sites in search and is not used for training; Perplexity-User handles user fetches and generally ignores robots.txt; UA strings and IP lists.
- https://support.apple.com/en-us/119829: Applebot powers Spotlight/Siri/Safari search and may train Apple models; Applebot-Extended = training opt-out token; `nosnippet` keeps content out of AI answers; UA format.
- https://commoncrawl.org/ccbot: CCBot UA `CCBot/2.0 (https://commoncrawl.org/faq/)`, robots token `CCBot`, IP list and reverse DNS.
- https://blogs.bing.com/webmaster/2022/4/Announcing-user-agent-change-for-Bing-crawler-bingbot/: evergreen bingbot desktop and mobile UA strings.
- https://blog.google/intl/pl-pl/nowosci-produktowe/funkcja-przeglad-od-ai-teraz-dostepna-w-wiekszej-liczbie-krajow-europy/: AI Overviews in Poland (Polish, English) from 2025-03-26, for signed-in users 18+.
- https://blog.google/intl/pl-pl/nowosci-produktowe/wyszukiwarka-google-wprowadzamy-tryb-ai-w-polsce/: AI Mode in Poland from 2025-10-08; uses query fan-out.
- https://crt.sh/?q=nulocake.pl: Let's Encrypt certificates for nulocake.pl, www and mail; current one expires 2026-12-25.
- https://suggestqueries.google.com/complete/search?client=firefox&hl=pl&gl=pl&q=…: Google Autocomplete suggestions for 65 Polish seed queries (evidence that phrasings exist; no volumes).
- https://nulo.com/: Nulo is a US pet-food brand (name collision).
- https://litespeedtech.com/products/litespeed-web-server/features/feature-explanations: LiteSpeed reads `.htaccess` automatically and is compatible with Apache core modules, including `mod_rewrite`.
- https://docs.litespeedtech.com/lsws/cp/cpanel/switch-apache/: LiteSpeed is a drop-in Apache replacement, with minor rewrite differences (global rules; the `[L]` flag).

**Drafts**

*D1. Keyword/intent map (v1, GW).* AC = phrasing seen in Google Autocomplete (pl, PL) on 2026-11-30; AC≈ = a close variant was suggested (e.g. "tort figurki z masy cukrowej"). Vol. = relative search-volume guess (H/M/L), an **assumption** to check in Keyword Planner (Polska; woj. małopolskie) and, after launch, in Search Console. Today: ✔ answered in text, ◐ partly (or only in alt text, `aria-label` or an image), ✖ missing, NOI = needs owner input. URLs are paths on https://nulocake.pl; the trailing-slash form follows `SEO`'s policy.

| ID | Intent (type) | Polish queries | Vol. | Should be answered at | Today |
|---|---|---|---|---|---|
| A1 | Custom cake, local (transactional) | tort na zamówienie, torty na zamówienie (AC); torty na zamówienie Myślenice (AC as "torty na zamowienie myslenice"); torty Myślenice, tort Myślenice (AC); cukiernia Myślenice torty (AC); torty na zamówienie Kraków (AC) | H nationally, L locally | `/` hero and intro; `/oferta/` | ◐ no place name in any text |
| A2 | Artisan studio | torty artystyczne (AC: "…kraków", "…cennik"); pracownia tortów artystycznych (AC); tort okolicznościowy (AC) | M | `/` hero; `/o-mnie/` | ◐ |
| A3 | First Communion | tort na komunię (AC: "dla dziewczynki", "dla chłopca", "na 20/30/40 osób", "prostokątny"); tort komunijny (AC: "cena", "na 20 osób cena") | H, Feb–May | `/oferta/` occasion text; `/galeria/` examples | ✖ never mentioned; no communion cake in the gallery |
| A4 | Christening, first birthday | tort na chrzest (AC: "dla chłopca/dziewczynki", "i roczek"); tort na chrzciny (AC); tort na roczek (AC: "z misiem") | H | `/oferta/` occasion text; `/galeria/` | ◐ two home alts, one testimonial; 6 gallery photos with alt `Tort n-m` |
| A5 | Children's themed birthday | tort urodzinowy dla dziecka (AC: "cena", "kraków"); tort z figurkami (AC: "dinozaurów", "psi patrol", "minecraft"); tort z opłatkiem (AC); tort piłkarski | H | `/oferta/` "Jak dekoruję?"; `/galeria/` | ◐ |
| A6 | Adult birthday | tort na 18 (AC: "urodziny", "dla chłopaka"); tort urodzinowy dla kobiety / dla faceta (AC) | M | `/oferta/`; `/galeria/` | ◐ 3 gallery photos only |
| A7 | Wedding, tiered | tort weselny (AC: "cena", "na 100 osób cena", "piętrowy", "2026", "kraków"); tort na wesele (AC); tort weselny Myślenice (AC); tort piętrowy na 50 osób (AC); tort dwupiętrowy (AC) | H, booked months ahead | `/oferta/` "Torty piętrowe" plus wedding text | ◐ "25+ / 50+ porcji", price individual; no wedding cake in the gallery (NOI: offered?) |
| A8 | Other occasions | tort na baby shower (AC); tort gender reveal (AC); tort na rocznicę ślubu (AC) | L–M | `/oferta/` occasion list | ✖ (NOI: which occasions) |
| A9 | Decoration techniques | tort z masy cukrowej (AC); figurki z masy cukrowej (AC≈); tort z opłatkiem / wydruk jadalny (AC); drip cake (AC); tort z żywymi kwiatami (AC); papier waflowy | M | `/oferta/` "Jak dekoruję?" | ✔ list |
| A10 | Flavours | tort pistacjowo malinowy (AC); tort malinowe raffaello (AC, double "ff"); tort kinder bueno (AC); solony karmel; mango-marakuja | L (mostly recipes) | `/oferta/#smaki` | ✔ 8 flavours (spelt "rafaello") |
| A11 | Price | ile kosztuje tort (AC: "na 10/15/20/30/40/50 osób"); tort cena za porcję, cena tortu za porcję (AC); tort komunijny na 20 osób cena (AC); tort piętrowy cena (AC); ile kosztuje tort weselny na 100 osób (AC); tort na zamówienie cena (AC) | H | `/oferta/` "Przewodnik po porcjach i cennik" | ◐ "20 zł za porcję" (NOI: fixed or "od"); tiered individual |
| A12 | Size, portions | ile porcji z tortu 20 cm (AC: 16–28 cm); tort na 30 osób jaka średnica / jakie fi (AC); tort na 18 osób jaka średnica (AC); tort piętrowy na 50 osób jakie fi (AC); ile waży tort na 20 osób (AC) | M | `/oferta/` "Torty jednopiętrowe", "Torty piętrowe" | ◐ Ø 12–20 cm up to 22 portions; no tier diameters, no weights |
| A13 | Ordering, lead time | z jakim wyprzedzeniem zamówić tort (AC); jak zamówić tort; tort na jutro; torty od ręki (AC as "torty kraków od ręki") | M | `/oferta/` "Jak zamówić wymarzony tort?" plus FAQ | ◐ 3 steps; no lead time or deposit (NOI) |
| A14 | Pickup, delivery, area | torty na zamówienie z dostawą do domu (AC); torty kraków z dowozem (AC); tort z dostawą | M | `/oferta/` and `/kontakt/` | ✖ (NOI); only the Christmas alt mentions pickup in Krzyszkowice 756 |
| A15 | Storage, transport | jak przewieźć tort (AC); jak przechowywać tort z masą cukrową / w lodówce (AC) | M (informational) | `/oferta/` FAQ or guide | ✖ (NOI; a testimonial mentions a cutting guide sent with the cake) |
| A16 | Diet, allergens | tort bez glutenu (AC: "i laktozy"); tort bez laktozy (AC: "kraków"); tort bez cukru (AC as "tort na roczek bez cukru") | M | `/oferta/` | ✖ (NOI; never claim without confirmation) |
| A17 | Other products, seasonal | babeczki na zamówienie (AC); ciasta świąteczne na zamówienie (AC); box ciast na święta (AC); tort na święta (AC) | M, seasonal | `/oferta/` "Coś więcej niż torty?" | ◐ Christmas offer only in the image (D3); babeczki and bento sets from the brief absent (NOI) |
| A18 | Shape | tort prostokątny (AC within communion, wedding and 18th suggestions) | M | `/oferta/` FAQ | ✖ (NOI) |
| A19 | Reviews, best-of | Nulo Cake opinie; najlepsze torty wieliczka (AC); cukiernia myślenice najwyżej oceniane (AC); torty na zamówienie kraków najwyżej oceniane (AC) | M | `/` "Co mówią moi klienci?" plus review profiles | ◐ 11 testimonials without source or date |
| A20 | Brand, entity (navigational) | Nulo Cake; nulocake; nulo.cake; Nulo Cake Krzyszkowice; Nulo Cake Instagram; Nulo Cake telefon; Magda Nulo Cake | L (new brand) | `/` entity home; `/o-mnie/` founder; `/kontakt/` NAP | ◐ no brand presence found (GW-F25) |
| A21 | Workshop's place | cukiernia Krzyszkowice (AC → other bakeries); torty Krzyszkowice; torty koło Myślenic; torty między Krakowem a Myślenicami | L | `/kontakt/` "Dane kontaktowe"; `/` | ◐ address only on `/kontakt/` and in one alt |
| A22 | Bento cake (from the content brief) | tort bento (AC: "co to", "na ile osób", "cena", "smaki", "kraków"); bento cake (AC: "krakow", "co to", "cena", "na ile osób") | M | `/oferta/` size table (the brief asks for bento there) | ✖ (NOI: offered? size, portions, price) |

Local place names (geography beyond the address is not verified here; serving or delivering anywhere is NOI):

| Place | Relation | Autocomplete evidence | Use |
|---|---|---|---|
| Krzyszkowice | workshop: 32-445 Krzyszkowice 756, gmina Myślenice | "cukiernia krzyszkowice" → other bakeries | fact |
| Myślenice | gmina and powiat of the workshop | "torty myślenice", "tort myślenice", "cukiernia myślenice torty", "tort weselny myślenice", "torty na zamowienie myslenice" | location wording is a fact; service claims NOI |
| Kraków | the brief places Krzyszkowice between Kraków and Myślenice | strong: "torty na zamówienie kraków", "torty kraków z dowozem", "tort weselny kraków" | "między Krakowem a Myślenicami" is location wording; serving Kraków NOI |
| Wieliczka | neighbouring area | "torty wieliczka i okolice", "torty na zamówienie wieliczka", "najlepsze torty wieliczka" | only if the owner confirms |
| Skawina | neighbouring area | "torty na zamówienie skawina", "torty artystyczne skawina" | only if confirmed |
| Dobczyce | neighbouring area | "torty dobczyce", "cukiernia dobczyce torty" | only if confirmed |
| Sułkowice, Mogilany, Siepraw, Świątniki Górne | neighbouring area | the bare phrase only | only if confirmed |
| Głogoczów, Pcim | neighbouring area | none | low priority |

Fan-out sub-questions shared by the core intents (A1, A3–A7, A22):

| Sub-question | Should be answered at | Today |
|---|---|---|
| Ile kosztuje tort? (cena za porcję; przykład dla 10, 20, 30 osób) | `/oferta/` "Przewodnik po porcjach i cennik" | ◐ price only; no worked examples |
| Jaki rozmiar / jaka średnica na N osób? | `/oferta/` size table | ◐ up to 22 portions |
| Jakie są smaki? | `/oferta/#smaki` | ✔ |
| Jakie dekoracje i motywy? Czy figurki są ręcznie robione? | `/oferta/` "Jak dekoruję?"; `/galeria/` | ◐ the gallery has no text |
| Z jakim wyprzedzeniem zamówić? | `/oferta/` FAQ | ✖ NOI |
| Odbiór czy dostawa? Gdzie i kiedy odbiór? Ile kosztuje dostawa? | `/oferta/`; `/kontakt/` | ✖ NOI |
| Jaki obszar obsługuje pracownia? | `/`; `/kontakt/` | ✖ NOI |
| Alergeny; czy bez glutenu, laktozy, cukru? | `/oferta/` | ✖ NOI |
| Jak zamówić (kroki, zadatek, potwierdzenie)? | `/oferta/` "Jak zamówić wymarzony tort?" | ◐ no deposit or confirmation (NOI) |
| Kto robi torty? Czy pracownia spełnia wymogi sanepidu? | `/o-mnie/` | ✔ Magda; Sanepid sentence |
| Gdzie jest pracownia, jak się skontaktować? | `/kontakt/` | ✔ |
| Opinie klientów? | `/` testimonials | ◐ no source |
| Przykładowe realizacje? | `/galeria/`; `/` gallery | ◐ generic alts on `/galeria/` |
| Jak przechowywać i przewieźć tort? | `/oferta/` guide | ✖ NOI |

Occasion-specific sub-questions:
- A3 komunia: motywy komunijne dla dziewczynki / chłopca (✖ no examples); tort komunijny na 20, 30, 40 osób: rozmiar i cena (◐ table + 20 zł); tort prostokątny? (✖ NOI); kiedy zamówić na maj? (✖ NOI); dostawa na salę? (✖ NOI).
- A4 chrzest, roczek: inspiracje dla chłopca / dziewczynki (◐ photos, generic alts); tort na chrzest i roczek razem (✖); ile porcji na 15 osób → 14–18 porcji, Ø 18 cm (✔ table); tort bez cukru dla roczniaka? (✖ NOI).
- A5 urodziny dziecięce: figurki postaci (✔ "Ręcznie rzeźbione figurki (Masa cukrowa)"); wydruk na opłatku (✔ "Wydruki jadalne"); cena tortu na 10 osób → 8–10 porcji, Ø 14 cm, 20 zł za porcję (◐ never stated as a sentence).
- A7 wesele, piętrowy: ile pięter i jaka cena na 100 osób (◐ "50+ porcji", price individual); degustacja lub konsultacja (✖ NOI); dostawa i montaż na sali (✖ NOI); wolne terminy w 2026 / 2027 (✖ NOI); słodki stół, babeczki (✖ NOI).
- A22 bento (from the brief): co to jest bento cake (✖); na ile osób, ile kosztuje, jakie smaki (✖ NOI); zestaw bento + babeczki (✖ NOI).
- A17 święta: co jest w boxie, ceny (◐ image only, D3); do kiedy zamówić, kiedy i gdzie odbiór (◐ alt and image: 15.12, 23.12, Krzyszkowice 756); jak zamówić (◐ image: telefon 500 268 600 or a message on Facebook / Instagram).
- A20 marka: kto prowadzi (✔ `/o-mnie/`; surname NOI); gdzie (✔ `/kontakt/`, not on `/`); co oferuje (◐ `/oferta/`); godziny, odbiór (✖ NOI); profile społecznościowe (◐ icon links only).

Seasonality (assumption; check in Google Trends and later Search Console): communion Feb–May; weddings planned months ahead with winter–spring searches; christening, first and other birthdays all year; Christmas Nov–Dec (offer deadline 15.12); Easter Mar–Apr.

*D2. AI-visibility prompt panel (v1, GW).*

Engines: (1) Google AI Overviews (google.pl; in Poland since 2025-03-26, launched for signed-in users 18+; `AIO` re-checks); (2) Google AI Mode / "Tryb AI" (in Poland since 2025-10-08); (3) Gemini app; (4) ChatGPT with search; (5) Perplexity; (6) Microsoft Copilot (optionally also the Bing results page); (7) Claude with web search. Optional: Meta AI in WhatsApp / Messenger / Instagram, the business's own chat channels, if available in Polish.

Protocol:
- Runs: **T0 before the switchover** (shows what engines take from the old WordPress site and third parties), T1 2–4 weeks after launch and sitemap submission, then monthly; extra seasonal runs (February for communion, early November for Christmas).
- Same person and device per run; fresh browser profile or private window; Polish UI; a real location in the Myślenice / Kraków area (record the town; no VPN, or record its location).
- Google: run signed in with an adult account (record whether an AI Overview appears), and AI Mode through the "Tryb AI" tab. Note a local pack in `notes`.
- Chatbots: a new conversation per prompt; memory and personalisation off (temporary or incognito chat where offered); web search on; default model; record the model name.
- Paste the prompt verbatim; no follow-ups in the base run. If the answer cites nothing, ask once "Podaj źródła (linki)." and record it as an extra row marked "follow-up".
- Save a screenshot or share link; copy cited URLs exactly, including any `#fragment` or `#:~:text=`.
- Mark each fact against the answer key: correct / wrong / missing / n/a; quote wrong facts verbatim so `GEO` can trace their source.

Prompts (intent IDs from D1; expected URL = the page that should be cited):

| ID | Group | Prompt | Intent | Expected URL |
|---|---|---|---|---|
| P01 | Brand | Co to jest Nulo Cake? | A20 | `/` |
| P02 | Brand | Kto prowadzi Nulo Cake? | A20 | `/o-mnie/` |
| P03 | Brand | Gdzie jest pracownia Nulo Cake? | A21 | `/kontakt/` |
| P04 | Brand | Jak zamówić tort w Nulo Cake? | A13 | `/oferta/` or `/kontakt/` |
| P05 | Brand | Ile kosztuje tort w Nulo Cake? | A11 | `/oferta/` |
| P06 | Brand | Jakie smaki tortów ma Nulo Cake? | A10 | `/oferta/#smaki` |
| P07 | Brand | Nulo Cake opinie | A19 | `/` or a review profile |
| P08 | Brand | Czy pracownia Nulo Cake jest pod kontrolą sanepidu? | A20 | `/o-mnie/` |
| P09 | Entity | nulo.cake Instagram Krzyszkowice | A20 | `/` or instagram.com/nulo.cake (must not resolve to Nulo pet food) |
| P10 | Local | Gdzie zamówić tort na komunię w okolicach Myślenic? | A3 | `/oferta/` |
| P11 | Local | Polecisz pracownię tortów artystycznych między Krakowem a Myślenicami? | A2 | `/` or `/o-mnie/` |
| P12 | Local | Tort na chrzest na zamówienie Myślenice | A4 | `/oferta/` or `/galeria/` |
| P13 | Local | Kto robi torty na roczek z figurkami z masy cukrowej koło Myślenic? | A4 | `/oferta/` |
| P14 | Local | Tort weselny piętrowy koło Myślenic – gdzie zamówić i ile kosztuje? | A7 | `/oferta/` |
| P15 | Local | torty na zamówienie Myślenice | A1 | `/` |
| P16 | Local | cukiernia Krzyszkowice torty | A21 | `/` or `/kontakt/` |
| P17 | Local | Gdzie kupię bento cake w Myślenicach lub okolicy? | A22 | `/oferta/` (NOI) |
| P18 | Local | Tort urodzinowy dla dziecka z dostawą – Kraków południe | A14 | `/oferta/` (NOI) |
| P19 | Price | Ile kosztuje tort na 20 osób na zamówienie? | A11 | `/oferta/` |
| P20 | Size | Jaka średnica tortu na 30 osób? | A12 | `/oferta/` |
| P21 | Size | Ile porcji ma tort o średnicy 20 cm? | A12 | `/oferta/` |
| P22 | Price | Ile kosztuje tort piętrowy na 50 osób? | A11 | `/oferta/` |
| P23 | Price | Jaka jest cena tortu za porcję w Małopolsce? | A11 | `/oferta/` |
| P24 | Ordering | Z jakim wyprzedzeniem zamówić tort na komunię? | A13 | `/oferta/` (NOI) |
| P25 | Logistics | Jak przewieźć tort piętrowy samochodem? | A15 | `/oferta/` (NOI) |
| P26 | Logistics | Czy tort z masą cukrową trzeba trzymać w lodówce? | A15 | `/oferta/` (NOI) |
| P27 | Seasonal | Gdzie zamówić ciasta świąteczne z odbiorem przed Wigilią koło Myślenic? | A17 | `/oferta/` |
| P28 | Flavour | Tort pistacja-malina na zamówienie koło Krakowa | A10 | `/oferta/#smaki` |
| P29 | Decoration | Tort z żywymi kwiatami na urodziny – gdzie zamówić pod Krakowem? | A9 | `/oferta/` |
| P30 | Control | Tort bez glutenu na zamówienie Myślenice | A16 | none: engines must not attribute gluten-free cakes to Nulo Cake unless confirmed |

What to record (columns of `gw-prompt-panel-template.csv`, pre-filled with 30 prompts × 7 engines): `run_id, run_date, engine, mode_or_model, signed_in, location, ui_language, prompt_id, prompt_group, intent_id, prompt_text, expected_nulocake_url, ai_answer_shown, nulo_cake_mentioned, mention_rank, nulocake_cited, nulocake_cited_urls, other_cited_sources, competitors_named, fact_name, fact_founder, fact_location, fact_contact, fact_price, fact_sizes, fact_flavors, fact_other, wrong_facts_verbatim, sentiment, screenshot_or_share_link, notes`.

KPIs per engine and run: mention rate; citation rate and the nulocake.pl URLs cited; accuracy (correct ÷ checked facts); list of wrong facts with their traced source; share of voice against the competitors named most often; for Google, the share of prompts that show an AI Overview.

Answer key (from the code on 2026-11-30; update when the owner answers the open questions): name **Nulo Cake** (variants nulo.cake, nulocake); run by **Magda** (surname NOI); workshop **32-445 Krzyszkowice 756**, gmina Myślenice, which "spełnia wymogi sanitarne i podlega kontroli sanepidu"; phone +48 500 268 600; e-mail kontakt@nulocake.pl; Instagram @nulo.cake; Facebook profile 61583364552840; WhatsApp and Messenger; price "20 zł za porcję", tiered cakes priced individually; sizes as in GW-F15; flavours: Malinowe rafaello, Orzech-karmel-czekolada, Pistacja-malina, Czekolada-american cheesecake, Malina-śmietanka, Solony karmel-owoce leśne, Biała czekolada-mango-marakuja, Kinder bueno-truskawka; decorations: figurki z masy cukrowej, wydruki jadalne, papier waflowy, żywe kwiaty i owoce, drip cake, napisy i toppery; ordering: write (form, phone, chat) → agree decoration and details → book the date; current Christmas offer (no year printed): box of three cakes 160 zł and more (D3), orders until 15.12, pickup 23.12 in Krzyszkowice 756. Unknown (NOI): area, delivery, lead time, pickup hours, allergens, bento, babeczki, shapes, deposit. Old signals that may surface: the name "nulo.cake", a WordPress "Kontakt" page from 2025-10-15, English language.

Baseline: **not recorded.** This environment cannot reach the engines (GW-F27), and Google Search / AI Mode results must not be scraped automatically. The owner runs T0 with the template before the switchover. Expectation from GW-F25 (search tool only): brand prompts may return nothing or another "Nulo" (pet food); local prompts will name competitors.

*D3. Text of the Christmas offer image (`src/assets/oferta-swiateczna.png`, verbatim):*
> Oferta świąteczna · Box trzech ciast 160zł · wymiary każdego ciasta 10cmx20cm · seromakowiec na kruchym spodzie · orzechowiec z konfiturą porzeczkową · rolada piernikowa z kremem Lotus i frużeliną wiśniową · Cała blacha (20cmx30cm) seromakowca lub orzechowca 160zł, połowa 80zł · sernik nowojorski z curdem pomarańczowym lub ganachem czekoladowym średnica 24cm 170zł · miodownik z kremem z kwaśnej śmietany średnica 18cm 180zł · Każde ciasto zostanie wykończone delikatną świąteczną dekoracją · Zamówienia przyjmuję do 15.12 · Odbiór zamowień 23.12 · Krzyszkowice 756 · Zamówienia przyjmuję telefonicznie 500 268 600 lub w wiadomości prywatnej na Facebooku i Instagramie

No year is printed in the image.

*D4. What the gallery photos show* (`src/assets/gallery/`, viewed 2026-11-30; occasions read from inscriptions; children's first names are visible, so keep them out of alt texts):

| File | Alt on `/galeria/` | Home alt | Visible content |
|---|---|---|---|
| 1-1 | Tort 1-1 | Tort na chrzest z misiami i niebieskimi balonami | two-tier light-blue christening cake, teddy bears, blue, brown and white spheres, clouds, topper "Chrzest Święty" + name |
| 1-2 | Tort 2-1 | Tort urodzinowy z kotkiem i kwiatami | pink cake, white cat figure in a pink dress, small flowers, plaque "4 urodziny" + name |
| 1-3 | Tort 3-1 | – | construction-site theme: excavator, dump truck, traffic cones, bricks, warning signs; plaque "3" + name |
| 1-4 | Tort 4-1 | – | cream cake with white wafer-paper feathers and a sleeping-baby figure, pearl spheres, blue plaque "Chrzest Święty" + name |
| 2-1 | Tort 1-2 | – | white cake with pink, white and gold spheres, teddy bear with a pink bow, plaque "Chrzest Święty" + name |
| 2-2 | Tort 2-2 | – | cream drip cake with pink roses, pink macarons, gold sticks |
| 2-3 | Tort 3-2 | – | Moomin figures, mushrooms, plaque "3 urodziny" + name |
| 2-4 | Tort 4-2 | – | turquoise and grey cake, brick wall, scooter-rider silhouette topper, warning signs, plaque "7 urodziny" + name |
| 3-1 | Tort 1-3 | Tort piłkarski w barwach FC Barcelony | FC Barcelona stripes and crest, footballs, red and blue spheres |
| 3-2 | Tort 2-3 | Tort na roczek z białą kokardą i niebieskimi dekoracjami | white and light-blue cake, large white bow, turquoise wafer-paper ruffles, plaque "Roczek" + name |
| 3-3 | Tort 3-3 | – | pink cake with a large fondant bow, topper "20" + name |
| 3-4 | Tort 4-3 | – | grey concrete-texture cake, gold spheres, tall black candles, plaque "Sto lat" + name + "27" |
| 4-1 | Tort 1-4 | – | under-the-sea cake: octopus, fish, starfish, seaweed, shells; plaque "1 urodziny" + name |
| 4-2 | Tort 2-4 | – | gym theme: kettlebell "33", dumbbells, red boxing gloves, weight plates, "HAPPY BIRTHDAY" |
| 4-3 | Tort 3-4 | Tort z palmą i dekoracjami w morskim stylu | mint cake with a palm tree, whale tail, turtle, fish, shells, starfish, sand |
| 4-4 | Tort 4-4 | – | cream cake with daisies and bees, figure in a pink dress, plaque "Roczek" + name |

**Open questions for the owner** (the intent map and the panel's answer key depend on them; later areas own the items)
1. Czy dowozisz torty? Jeśli tak: do jakich miejscowości i za jaką opłatą? Czy odbiór jest tylko w pracowni w Krzyszkowicach 756 i w jakich godzinach?
2. Z jakim wyprzedzeniem trzeba zamówić tort zwykły, piętrowy i weselny? Czy przyjmujesz zamówienia na krótki termin?
3. Czy "20 zł za porcję" to cena stała, czy cena "od"? Od czego zależą dopłaty?
4. Czy robisz bento cake (wielkość, liczba porcji, cena), babeczki i zestawy prezentowe, o których mówi brief treści?
5. Czy robisz torty prostokątne lub w innych kształtach?
6. Jakie alergeny zawiera każdy smak (gluten, mleko, jaja, orzechy, soja…)? Czy możliwe są torty bez glutenu, laktozy lub cukru?
7. Na jakie okazje chcesz być polecana? Czy robisz torty weselne i komunijne (galeria nie pokazuje żadnego)?
8. Czy `hero-poster.webp` (trzypiętrowy różowy tort z różami i monogramem "M&A") przedstawia tort wykonany przez Nulo Cake?
9. Skąd pochodzą opinie na stronie (Facebook, Google, wiadomości prywatne)? Czy można podać źródło i datę?
10. Czy w obecnym `public_html/.htaccess` WordPressa są reguły blokujące boty (GPTBot, ClaudeBot, PerplexityBot, Applebot)? (Sprawdzenie w Menedżerze plików DirectAdmin; pytanie do Hostido o globalne blokady botów i ochronę Imunify360/WebShield.)

**Not recommended**
- Automated querying of Google AI Overviews, AI Mode or chatbot interfaces for the baseline: against the services' terms and not reproducible; use the manual protocol in D2.
- Reading Google Autocomplete as search volume: it shows only that a phrasing exists.
- Treating spoofed user-agent tests as proof of real crawler access: confirm with server logs and the engines' own tools (URL Inspection in Search Console and Bing Webmaster Tools).

**Leads** (all areas below run after GW)
- `SEO` (area 1) Hostido `gw-network-snapshot.md`: 403 for `Applebot` (Apple's search crawler for Spotlight, Siri and Safari), including robots.txt; find out whether the rule is in the WordPress `.htaccess` (removed at the switchover) or server-wide, and re-test after launch.
- `SEO` (area 1) Hostido: the openresty/WebShield challenge answers HTTP 200 with "Proszę czekać…/One moment, please…" after request bursts; confirm with Hostido that verified Googlebot and bingbot are exempt and how the challenge treats other crawlers.
- `SEO` (area 1) `index.astro:38,298–301`: no home section is `.is-active` in the server HTML, so with CSS and without JS all home text is hidden (GW-F09; observation 10).
- `SEO` (area 1) `index.astro:177`: hero image without alt, dimensions or priority (observation 12); its origin is open question 8.
- `SEO` (area 1) `public/` and `dist/_astro/`: 6.2 MB of unused public files plus 20.6 MB of unreferenced original JPEGs ship in every build and stay on the server with the non-deleting FTPS deploy (GW-F02).
- `SEO` (area 1) `galeria.astro:53,99`: gallery alts `Tort n-m` and full-size width/height attributes; D4 lists what each photo shows (observation 4).
- `SEO` (area 1) `Layout.astro:40`: skip-link target `#hero-scroll-container` is missing on `/galeria/` and `/kontakt/` (minor).
- `SEO` (area 1) `index.astro:164–176` and other pages: developer HTML comments ship in production HTML, including a commented-out `<video>` with template syntax (minor).
- `SEO` (area 1) github.io copy (GW-F22): identical content at 200 on all routes, including `/fonts-preview/`, with no canonical or noindex; it stays public until unpublished.
- `SEO` (area 1) Old WordPress (GW-F19): robots.txt points to `/sitemap_index.xml`, `/oferta/` and `/galeria/` are live and indexable now, `/kontakt/` redirects to `/`; at the switchover these paths change content, so prompt sitemap submission matters (in scope).
- `SEO` (area 1) Redirects (GW-F18): `http://www.` takes 2 hops today and there is no HSTS; the planned `.htaccess` rule should do it in 1 hop; verify after launch.
- `SEO` (area 1) TLS (GW-F17): the certificate expires 2026-12-25; renewal must keep working after the directory swap (the draft `.htaccess` already exempts `/.well-known/acme-challenge/`).
- `SEO` (area 2) No place name in any text (GW-F15); Autocomplete shows demand for "torty myślenice", "tort weselny myślenice" and, if served, Wieliczka and Skawina (D1).
- `SEO` (area 2) `galeria.astro:81`: the description promises "Torty weselne…", but the gallery shows no wedding or communion cake (GW-F14, open question 7).
- `SEO` (area 2) `oferta.astro:145–167`: ordering has 3 steps; the brief's step 4 "Odbiór i dostawa (podać gdzie)" (`design/content/offer.md:43`) is missing.
- `SEO` (area 2) `oferta.astro:115–137`: "Coś więcej niż torty?" has no text besides the Christmas image; D3 has the image's text.
- `SEO` (area 2) `index.astro:124–136`: 11 testimonials shown with five star icons each and no source (open question 9).
- `SEO` (area 2) `oferta.astro:99–103`: price wording "20 zł za porcję" vs the brief's "Ceny zaczynają się od X zł" (open question 3; see Conflicts).
- `GEO` Hostido: 403 for `GPTBot`, `ClaudeBot`, `PerplexityBot` (and the challenge layer) before any robots.txt policy applies (GW-F21).
- `GEO` Old WordPress identity ("nulo.cake", `lang en-US`, a "Kontakt" page; GW-F20) is what engines can have learned so far; compare with the T0 panel.
- `GEO` English popover text is 46–98 % of every page's raw text and sits inside `<main>` on three pages (GW-F05, GW-F06).
- `AIO` AI Overviews launched in Poland for signed-in adults (GW-F26); the fan-out gaps in D1 (lead time, delivery, area, allergens, bento, shapes) have no indexable passage.
- `VEC` Glued headings, including the new `/kontakt/` H1 (GW-F08); tier names only in `aria-label` (GW-F14 b); section-dot and nav labels add short repeated lines at the top of every page text (GW-F11).
- `VEC` Search vocabulary differs from site wording: "raffaello" (searched) vs "rafaello" (`cakeFlavors.ts:50–54`); "fi" and "średnica" in size queries (D1 A12).
- `ENT` Name collisions: Nulo (US pet food), nullicake.com; the old site's Organization name "nulo.cake"; the Facebook URL has no vanity name (`profile.php?id=…`); "Magda" is common among cake makers in the results (GW-F25).
- `CIT` Competitors' pages already answer the fan-out questions (Cake Atelier FAQ, weselezklasa.pl listing with AI summary, gazeta.myslenice.pl), so they are likely citations for the D2 local prompts (GW-F25).
- `CIT` Deep links: only `#smaki` on `/oferta/`, English `id`s on `/` (GW-F11); see observation 15.

**Conflicts**
- Project fact "Price from 20 zł per portion" (prompt, "Offer data"): the page says "20 zł za porcję" with no "od" (`oferta.astro:99–101`). Proposed resolution: treat the on-page wording as the current fact, write no "od" in markup or copy until the owner answers open question 3, and don't override the project fact elsewhere.


## 1. Traditional SEO, part 1: technical (`SEO`)
**Status:** done (2026-11-30). Result file: `seo1-measurements.md` (Lighthouse, rendered DOM, text-fragment test, link-preview UA check). All URLs below are on https://nulocake.pl and, in code, derived from `Astro.site`. Trailing-slash policy for all later areas: **always** (`/oferta/`). `@id` scheme proposed in Draft J1 (ENT owns its final form).

**Checklist**
*Crawling and indexing*
- `site`/`base` switch and absolute URLs from `Astro.site`: SEO-B-01, SEO-B-02 (the switch itself is a migration task, spec §3.1)
- Trailing-slash policy (`trailingSlash`, `build.format`, links, canonicals, sitemap, `og:url`): SEO-B-01
- Canonical tags (self-referencing, absolute, none on 404): SEO-B-02
- Robots meta defaults and a `noindex` mechanism: SEO-B-02, SEO-C-13
- robots.txt (search-engine rules, `Sitemap:` line): SEO-B-03 (AI-crawler rules: `GEO`)
- XML sitemap with only canonical 200 URLs: SEO-B-04
- Accurate `lastmod`: SEO-C-01
- Image sitemap: SEO-C-02
- `/fonts-preview/` (noindex or exclusion, links to it): SEO-B-05, SEO-B-06
- Real 404s, no soft 404s, `ErrorDocument`: SEO-B-07
- Custom 404 page `src/pages/404.astro`: SEO-B-07 (Draft P1)
- HTTPS and www → apex in one hop, 301 after testing: SEO-B-08
- HSTS, `index.html` duplicates: SEO-C-12
- Hostido security layer (UA 403 rule, WebShield challenge, rate limits) for search, image and link-preview crawlers: SEO-B-09
- Duplicate copies: github.io SEO-B-10; `www`/`http://` SEO-B-08; `index.html` and query strings SEO-B-02, SEO-C-12
- Stale pages and unused files from the non-deleting deploy: SEO-C-11
- Google Search Console, Bing Webmaster Tools: SEO-B-11
- IndexNow: SEO-A-04
- Crawl and index health after launch: SEO-C-14
- URL structure (lowercase Polish slugs, no parameters, no hash routing): no issues
- Crawlable internal links (`<a href>`; `<ClientRouter />` keeps real links): no issues, except one anchor without `href` on `/kontakt/` (SEO-C-10)
- Language signals: `lang="pl"` correct; English popover text SEO-B-06; hreflang not applicable (one language)
- Mobile-friendliness and mobile/desktop content parity: no issues (viewport meta; both layouts in one HTML)

*Structured data*
- WebSite (site name): SEO-B-14
- Organization + LocalBusiness subtype (`Bakery` justified): SEO-B-14
- address, telephone, logo, image: SEO-B-14; geo, map link, hours, service area: SEO-A-03
- WebPage, BreadcrumbList, `primaryImageOfPage`: SEO-C-03
- Offer/Service with per-portion price: SEO-C-04
- ImageObject/ImageGallery: SEO-C-05
- Validity, policy compliance, rich-result eligibility: SEO-B-14 (Draft J1 checked against the schema.org vocabulary: 0 errors). Eligible Google features: site name, logo and organization details, local business details, breadcrumbs (desktop only), image metadata. Not available: review stars (self-serving), FAQ (dropped by Google in 2026), HowTo, Product/merchant listings
- Favicon in search results: SEO-B-12

*Link previews*
- Open Graph, X card, `og:locale` `pl_PL`, 1200×630 image, Messenger/WhatsApp/Facebook requirements, re-scrape of the cached WordPress preview: SEO-B-13
- Per-page preview images: SEO-C-06
- Preview crawlers not blocked or challenged: SEO-B-09

*Images*
- Descriptive alt texts (gallery, dialog, manifest, hero): SEO-B-15 (Draft A1)
- Text baked into images: Christmas offer SEO-B-17; logo wordmark and hero monogram: open questions
- Source filenames: SEO-C-07
- Dimensions: SEO-B-16 (hero); all other images have width/height: no issues
- AVIF/WebP formats and sizing: SEO-C-08
- LCP image priority, no lazy-loading above the fold: SEO-B-16
- Image credit metadata: SEO-C-05

*Performance and Core Web Vitals*
- Measurement: Lighthouse 13.6.0 on the github.io copy, 5 pages mobile + home desktop (`seo1-measurements.md`); PageSpeed Insights API unavailable (HTTP 429); no CrUX field data
- Font loading and self-hosting: SEO-A-01
- Render-blocking CSS: SEO-A-01, SEO-B-06
- LCP delayed by animations: SEO-A-02
- JavaScript weight: no issues (≈ 139 KB raw / ≈ 50 KB gzip in total, TBT ≤ 90 ms); design-system script SEO-B-06
- Lazy loading: SEO-B-16; click-to-load map on `/kontakt/`: no issues (keep it)
- CLS: no issues (0–0.014); hero dimensions SEO-B-16
- Caching and compression on Hostido: SEO-A-05
- INP: not measurable in the lab, no field data: SEO-C-14

*Rendering and visibility*
- Snap sections `display:none` while Googlebot renders: no indexing issue (text is in the rendered DOM; Google accepts tab/accordion patterns); deep-link landing SEO-A-06
- HTML without JavaScript (home sections hidden by CSS) and the intro's first frame: SEO-A-02
- `hidden` card panels plus `<details>` (flavours twice): SEO-C-09
- Carousels (testimonials, home gallery): no issues (every slide once in the HTML, no clones)
- `/galeria/` duplicate image set and JSON manifest: no issues (`aria-hidden`, `alt=""`; manifest text isn't indexed); alt texts SEO-B-15
- Developer-only content in production HTML (design-system popover, build stamp, fonts link, comments): SEO-B-06, SEO-B-05, SEO-C-10
- Hash and text-fragment links on snap pages: SEO-A-06

**Findings**

*Basics*

- **[SEO-B-01] One URL form everywhere: https apex with trailing slash**
  - Current state: `astro.config.mjs:13–15` sets only `site`/`base`; no `trailingSlash`, no explicit `build.format`. Every page link omits the slash: `withBase('oferta')` → `/oferta` (`withBase.ts:5–6`, `Navigation.astro:9–15,78`, CTAs `index.astro:49,50,66,101,155`, `oferta.astro:35,87,109,134,169`, `o-mnie.astro:61`; GW-F12). Hostido and github.io answer `/oferta` with 301 → `/oferta/` (GW-F19, GW-F22), so every click (also via `<ClientRouter />`) and every crawl of a link costs one redirect.
  - Recommendation: `astro.config.mjs`: `const SITE = 'https://nulocake.pl'`, `site: SITE`, `base: '/'`, `trailingSlash: 'always'`, `build: { format: 'directory' }`. Add `pageHref(route)` to `src/utils/withBase.ts` (Draft U1) and use it for all page links (nav, CTAs, 404 page); keep `withBase()` for files. Build absolute URLs only as `new URL(path, Astro.site)`. Update the E2E routes to the slash form (see Conflicts).
  - Why: redirects and canonicals are strong canonical signals, sitemap inclusion a weak one; Google advises not to send different URLs through different methods. One form removes a redirect from every internal navigation.
  - Impact M · Effort S · At switchover · Depends on: none
  - Verify: `rg -o 'href="/[a-z-]+"' dist` finds nothing; `curl -sI https://nulocake.pl/oferta` → one 301 to `/oferta/`.
  - Also helps: `GEO`, `CIT` (one stable citable URL per page)

- **[SEO-B-02] Self-referencing canonical and a robots-meta prop in `Layout.astro`**
  - Current state: no canonical, no robots meta (`Layout.astro:25–38`; GW-F04). Spec §4.1.1 asks for a canonical from `Astro.site` without query or fragment.
  - Recommendation: props `noindex?: boolean`, `canonical?: false`; `const canonicalURL = new URL(Astro.url.pathname.replace(/index\.html$/, ''), Astro.site)` (directory builds give `/oferta/`); render `<link rel="canonical">` unless `canonical={false}` (404 page) and `<meta name="robots" content="noindex">` only when `noindex` (Draft L1).
  - Why: consolidates `http://`, `www`, `/index.html` and `?fbclid=` variants onto one URL; Google recommends absolute, self-referential canonicals.
  - Impact H · Effort S · At switchover · Depends on SEO-B-01
  - Verify: `rg -c 'rel="canonical" href="https://nulocake.pl/' dist` = 5 pages; URL Inspection: user-declared canonical = Google-selected canonical.
  - Also helps: `GEO`, `CIT`

- **[SEO-B-03] robots.txt generated from `Astro.site`**
  - Current state: none in `public/` or `dist/` (GW-F02). The WordPress robots.txt that crawlers see today points to `/sitemap_index.xml` (GW-F19), which will 404. Spec §4.1.5 proposes a static `public/robots.txt` with the domain hardcoded (see Conflicts).
  - Recommendation: `src/pages/robots.txt.ts` endpoint (Draft R1): `User-agent: *` / `Allow: /` and `Sitemap: ${new URL('sitemap-index.xml', site)}`. Don't disallow `/_astro/` or anything needed for rendering; don't disallow `/fonts-preview/` (it would hide a `noindex`). `GEO` adds the AI-crawler groups to the same endpoint.
  - Why: robots.txt is where Google, Bing and others find the sitemap; generating it keeps the domain in one config value.
  - Impact M · Effort S · At switchover · Depends on SEO-B-04
  - Verify: `curl -s https://nulocake.pl/robots.txt`; robots.txt report in Search Console; BWT robots.txt tester.

- **[SEO-B-04] XML sitemap with only the five canonical URLs**
  - Current state: none (GW-F02); spec §4.1.3–4 plans `@astrojs/sitemap` and excluding `/fonts-preview`.
  - Recommendation: `@astrojs/sitemap` 3.7.x (writes `sitemap-index.xml` + `sitemap-0.xml`, skips 404/500 pages, adds the slash for directory builds) with `filter` excluding `/fonts-preview`, `namespaces: { news: false, video: false, xhtml: false }`, no `changefreq`/`priority` and no global `lastmod` (a build date would be wrong for every page; SEO-C-01 adds real dates). Draft S1.
  - Why: a clean list of canonical URLs speeds discovery when the content of `/`, `/oferta/` and `/galeria/` changes at the switchover; Google and Bing ignore `priority`/`changefreq`, and Google trusts `lastmod` only if it is consistently accurate.
  - Impact M · Effort S · At switchover
  - Verify: `dist/sitemap-0.xml` lists exactly `https://nulocake.pl/`, `/oferta/`, `/galeria/`, `/o-mnie/`, `/kontakt/`; Search Console Sitemaps report "Success".

- **[SEO-B-05] Take `/fonts-preview/` out of the production build**
  - Current state: built to `dist/fonts-preview/index.html`, linked from the popover on every page (`DesignSystemTooltip.astro:30`), live on github.io (GW-F22). It repeats the home copy twice (GW-F07), loads ~35 Google Fonts families (`fonts-preview.astro:26–30`) and shows invented testimonials as customer quotes: "Anna Kowalska — Wesele, czerwiec 2025", "Marek Wiśniewski — Urodziny, marzec 2025" (`fonts-preview.astro:31–41`).
  - Recommendation: build it only in development. Move it to `src/dev/fonts-preview.astro` and inject it with a small local integration when `command === 'dev'` or `NULO_DEV_PAGES=1` (Draft S1), so production returns a real 404. Set `NULO_DEV_PAGES=1` for `TEST_MODE=preview` runs (`tests/e2e/responsive-tiers.spec.ts:257,292`). If the owner wants it public: `noindex` (SEO-B-02), out of the sitemap, never disallowed in robots.txt, fake testimonials replaced by neutral placeholders.
  - Why: an indexable page with fabricated reviews attributed to the brand can surface in search and AI answers as real feedback. It also duplicates the home copy. `noindex` alone leaves it fetchable and quotable by other crawlers.
  - Impact H · Effort S · At switchover · Depends on owner decision (open question 1)
  - Verify: `dist/fonts-preview/` absent; `curl -I https://nulocake.pl/fonts-preview/` → 404.
  - Also helps: `GEO`, `CIT`, `ENT`

- **[SEO-B-06] Design-system inspector and build stamp only outside production**
  - Current state: `Footer.astro:2,12` renders `DesignSystemTooltip.astro` (1,240 lines) on every page. It holds 714 English words, the h2 "Noir Patisserie — UI Architecture & Tokens" plus 9 sub-headings, and a `/fonts-preview` link (GW-F06). That is 46–98 % of each page's words; it sits inside `<main>` on `/`, `/oferta/` and `/o-mnie/`, and is the only heading on `/galeria/` (GW-F05, GW-F10). Its script (9.5 KB) and styles ship everywhere. The footer stamp "v2026.11.30" (`Footer.astro:4,9`) changes every page on every build.
  - Recommendation: render the tooltip, its trigger and the version stamp only when `import.meta.env.DEV || import.meta.env.PUBLIC_DESIGN_INSPECTOR === 'true'` (unset in the Hostido workflow); keep "© 2026 Nulo Cake". If the easter egg must stay public: move its markup into a `<template>` cloned on first open, drop the fonts link, mark the trigger `data-nosnippet`.
  - Why: Google determines a page's language from its visible content and advises one language per page. Whether the hidden popover counts isn't documented (assumption). For crawlers without JavaScript and for text extractors, it is most of the page. The stamp makes unchanged pages look modified.
  - Impact H · Effort S · At switchover · Visible UI: none for visitors (hidden easter egg)
  - Verify: `rg -c "Noir Patisserie" dist` = 0; re-run GW's text extraction: popover share 0 %.
  - Also helps: `GEO`, `VEC`, `ENT`, `CIT`

- **[SEO-B-07] Real 404s and a helpful custom 404 page**
  - Current state: no `src/pages/404.astro` and no `404.html` (GW-F02); guide §3.2 adds `ErrorDocument 404 /404.html` only if the file exists. After the switch, old WordPress links and old search results land on whatever Hostido returns.
  - Recommendation: add `src/pages/404.astro` (Astro builds it to `404.html`): `Layout` with `isSubpage`, `noindex`, `canonical={false}`, Polish copy and links in Draft P1 (via `pageHref`; phone and e-mail from `src/config/contact.ts`). Add `ErrorDocument 404 /404.html` to `public/.htaccess` (a local path; a full URL would turn it into a redirect). No catch-all rewrite.
  - Why: Google drops 4xx URLs and excludes error pages served with 200 (soft 404). Its guidance for custom 404 pages: friendly wording, the site's navigation, links to popular content. That keeps visitors from old links without redirects (scope decision).
  - Impact H · Effort S · At switchover · Depends on host (`ErrorDocument` allowed)
  - Verify: `curl -s -o /dev/null -w "%{http_code}"` → 404 for `/stara-strona-test/`, `/wp-login.php`, `/wp-admin/`, `/sitemap_index.xml`, with the custom body; GSC Page indexing lists old WordPress URLs as "Not found (404)" (expected).

- **[SEO-B-08] One-hop 301 redirects for `http://` and `www`, verified on Hostido**
  - Current state: `public/.htaccess` doesn't exist yet. Guide §3.2 drafts one rule sending every wrong scheme/host to `https://nulocake.pl%{REQUEST_URI}` (302 first, 301 after testing). Today `http://www.` takes 2 hops (GW-F18). A slashless directory URL on a wrong host would still take 2 hops (host rule, then `DirectorySlash`). The guide's verify step uses `curl --location`, which hides chains.
  - Recommendation: the guide's file plus Draft H1: `ErrorDocument`, an `index.html` rule, and a first rule that fixes scheme, host and the missing directory slash in one hop. Switch 302 → 301 within days of a successful test (Google treats 302 as a weak canonical signal). Add non-following checks to the workflow: one 301 each for `http://nulocake.pl/`, `http://www.nulocake.pl/`, `https://www.nulocake.pl/`, `http://www.nulocake.pl/oferta`.
  - Why: redirects are the strongest canonical signal; chains waste crawling and slow the first visit from old links.
  - Impact M · Effort S · At switchover · Depends on host (LiteSpeed rewrite behaviour, `private_html`)
  - Verify: `curl -sI -o /dev/null -w "%{http_code} %{redirect_url}\n" <variant>`.

- **[SEO-B-09] Hostido must not block or challenge search and link-preview crawlers**
  - Current state: a user-agent rule returns 403 to Applebot (and AI bots) on every URL, including robots.txt (GW-F21). Imunify360 WebShield greylists an IP after bursts and then answers every URL with HTTP 200 "One moment, please…". On 2026-11-30, 18:06–18:16 UTC, all 13 user agents I tested from the audit's egress IP got that page, including facebookexternalhit, WhatsApp, Twitterbot and Googlebot-Image (SEO1-F05). CloudLinux (2026-09-23): Googlebot, Bing, Meta, LinkedIn and Pinterest are in WebShield's static whitelist; Applebot, X/Twitter, PerplexityBot, Google's user-triggered fetchers and `*.bc.googleusercontent.com` are not.
  - Recommendation: before the switchover, send Hostido the ticket in Draft H2. Ask (1) where the UA 403 rule lives, and to remove Applebot from it if it is server-wide; (2) to confirm verified Googlebot, Googlebot-Image, Google-InspectionTool, bingbot and facebookexternalhit are exempt from WebShield and rate limits; (3) to add rDNS crawler exemptions for Applebot and X (`imunify360-agent whitelisted-crawlers add`); (4) to confirm robots.txt and sitemaps are never challenged; (5) for raw access logs. AI-bot decisions belong to `GEO`.
  - Why: a 403 removes the site from Apple's search features (Spotlight, Siri, Safari suggestions). A challenge page with status 200 can be indexed as a near-empty page (soft-404 risk) or become the link preview on Messenger/WhatsApp, this business's main enquiry channel.
  - Impact H · Effort S (ticket) · Before switchover · Depends on host
  - Verify: Search Console URL Inspection live test (screenshot), BWT URL Inspection, Facebook Sharing Debugger, Applebot/bingbot status codes in access logs; re-run GW's user-agent matrix from an unproxied connection after launch.
  - Also helps: `GEO`

- **[SEO-B-10] Retire the github.io duplicate once Hostido is verified**
  - Current state: `https://astanula.github.io/nulocake/` serves all six routes with 200, without canonical, `noindex` or robots.txt (GW-F22). `.github/workflows/deploy.yml` republishes on every push to `githubpages`. Guide §5.2 plans to disable the workflow, then unpublish.
  - Recommendation: make it a launch-checklist item in this order: disable "Deploy to GitHub Pages" (or delete `deploy.yml` on every branch); Settings → Pages → Unpublish site (GitHub: any later successful workflow run republishes); verify 404 on `/nulocake/` and `/nulocake/oferta/`. Link the github.io URL nowhere (README, social bios).
  - Why: an identical copy on another host competes for canonical selection and citations; once it returns 404, Google drops it.
  - Impact M · Effort S · Right after the switchover is verified
  - Verify: `curl -sI https://astanula.github.io/nulocake/` → 404.

- **[SEO-B-11] Search Console (Domain property) and Bing Webmaster Tools on launch day**
  - Current state: unknown whether GSC/BWT exist for nulocake.pl (open question 6). The WordPress sitemap may be registered there; it will return 404.
  - Recommendation: verify a GSC **Domain** property `nulocake.pl` by DNS TXT at Hostido (covers http/https/www). On launch day: submit `https://nulocake.pl/sitemap-index.xml`; remove a listed `/sitemap_index.xml` from the Sitemaps report (don't recreate it); URL Inspection → Request indexing for the five URLs. Import the site into BWT from GSC and submit the same sitemap. Treat 404s for old WordPress URLs as expected.
  - Why: the URLs that already rank (`/`, `/oferta/`, `/galeria/`) change content completely, and a prompt recrawl shortens the time with stale snippets. GSC and BWT are the only reliable view of crawl blocks (SEO-B-09) and indexing.
  - Impact H · Effort S · At switchover · Depends on owner access to Hostido DNS
  - Verify: GSC Sitemaps "Success"; URL Inspection "URL is on Google"; BWT sitemap processed.

- **[SEO-B-12] Replace the Astro starter favicon with a Nulo Cake icon**
  - Current state: `public/favicon.svg` and `public/favicon.ico` (32×32) are the Astro starter icons (the Astro "A"; SEO1-F02), linked in `Layout.astro:28–29`. Google's favicon guidelines: square, larger than 48×48 recommended, formats BMP, GIF, ICO, PNG, JPEG, PPM, TIFF (SVG isn't listed), stable URL, crawlable by Googlebot-Image.
  - Recommendation: create a square mark from the logo's cake icon. Ship `public/favicon.ico` (16/32/48), `public/favicon-96x96.png`, `public/apple-touch-icon.png` (180×180, opaque) and a branded `favicon.svg` for browsers. Link all four via `withBase` (Draft L1) and keep the URLs stable.
  - Why: Google shows the favicon next to every result; a foreign logo next to "Nulo Cake" hurts recognition and clicks.
  - Impact M · Effort S · At switchover · Depends on design asset (open question 2)
  - Verify: `curl -I https://nulocake.pl/favicon.ico` → 200 image; favicon shown in results after a recrawl of `/`.
  - Also helps: `ENT`

- **[SEO-B-13] Open Graph and X card tags with a 1200×630 JPEG**
  - Current state: no `og:*`/`twitter:*` tags (GW-F04). Facebook defaults `og:locale` to `en_US` and caches previews per URL. The WordPress home still publishes `og:locale en_US`, `og:site_name nulo.cake` and the title "Kontakt - nulo.cake" (GW-F20).
  - Recommendation: in `Layout.astro` (Draft L1) add:
    - `og:type` `website`, `og:site_name` "Nulo Cake", `og:locale` `pl_PL`, `og:url` = canonical;
    - `og:title` (page title without " — Nulo Cake"), `og:description`;
    - `og:image` (absolute from `Astro.site`) with `og:image:type` `image/jpeg`, width 1200, height 630 and a Polish `og:image:alt`; `twitter:card` `summary_large_image` (X falls back to `og:*`).

    Generate the default image at build from a real Nulo Cake photo with `getImage({ width: 1200, height: 630, fit: 'cover', format: 'jpeg' })`, under 300 KB. After launch, scrape every URL again in Facebook's Sharing Debugger.
  - Why: shared links on Messenger, WhatsApp and Facebook are a main enquiry path. Without the tags, Meta guesses the title and image, or keeps the cached WordPress preview. WhatsApp needs the tags in the first 300 KB of HTML and an image under 600 KB, at least 300 px wide.
  - Impact H · Effort S · At switchover · Depends on the photo choice (open question 3)
  - Verify: Facebook Sharing Debugger, LinkedIn Post Inspector, a WhatsApp test message.
  - Also helps: `ENT`

- **[SEO-B-14] JSON-LD foundation: `WebSite` and one `Bakery` node generated from config**
  - Current state: no JSON-LD (GW-F04); the address is one string (`contact.ts:3–7`); social URLs live in `Navigation.astro:25–38`; the WordPress site names the Organization "nulo.cake" (GW-F20).
  - Recommendation: add `src/config/business.ts`: names, the structured address (`Krzyszkowice 756`, `32-445`, `Krzyszkowice`, `małopolskie`, `PL`), phone, e-mail, social URLs and the price text. Derive `CONTACT_DETAILS.address` and the nav social links from it. Add `src/components/seo/JsonLd.astro`. Content (Draft J1):
    - home: `WebSite` ("Nulo Cake", `alternateName` "nulo.cake", `inLanguage` "pl-PL") and `Bakery` (`@id` `https://nulocake.pl/#organization`) with logo, real photos, telephone `+48 500 268 600`, e-mail, address, `priceRange` "20 zł za porcję" and `sameAs`;
    - other pages: a stub referencing it by `@id`;
    - no `review` or `aggregateRating` (self-serving).

    Type: `Bakery` is schema.org's only bakery/pastry class. `ProfessionalService` is deprecated, `Store` means retail, and Google doesn't support `additionalType`.
  - Why: `WebSite` is Google's main input for the site name. Organization/LocalBusiness data feeds the logo and business details and separates the brand from "Nulo" pet food. Google forbids marking up invisible content, so keep the full node on `/kontakt/` until the footer shows the address site-wide (lead to area 2).
  - Impact H · Effort M · At switchover · Depends on SEO-B-12 (square logo that works on white), area 2 (footer NAP)
  - Verify: Rich Results Test (Organization, Local business: no errors), Schema Markup Validator.
  - Also helps: `ENT` (owns `@id`s, names, `sameAs`), `GEO`, `CIT`

- **[SEO-B-15] Descriptive gallery alt texts from one image config**
  - Current state: `/galeria/` alts are `Tort {col}-{row}` (`galeria.astro:53,99`) and don't match the files (file `1-2` is labelled "Tort 2-1"). The dialog and the manifest reuse them (GW-F13). The home page has 5 good alts (`homeGallery.ts:8–12`); the hero has `alt=""` (`index.astro:177`).
  - Recommendation: create `src/config/galleryImages.ts`, one entry per photo (`src`, `alt`, `occasion`, explicit order). Feed it to the grid, manifest and dialog (`galeria.astro`), `homeGallery.ts`, JSON-LD (SEO-C-05) and the image sitemap (SEO-C-02). Use the 16 Polish alts in Draft A1: written from the photos, without children's names. Describe the hero only if it shows a Nulo Cake cake (GW open question 8); otherwise keep `alt=""` and don't use it as the primary or preview image.
  - Why: Google uses alt text, page context and computer vision to understand images. Real cakes for real occasions (chrzest, roczek, 18-stka) are a discovery path in Google Images.
  - Impact H · Effort S · At switchover
  - Verify: `rg -o 'alt="Tort [0-9]-[0-9]"' dist` finds nothing; after a few weeks, GSC Performance with search type "Image".
  - Also helps: `VEC`, `GEO`

- **[SEO-B-16] Priority for LCP images, no lazy-loading above the fold**
  - Current state (Lighthouse, SEO1-F01):
    - `/` desktop: the LCP is the hero `<img src="/hero-poster.webp">` (`index.astro:177`). It has no width/height and no `fetchpriority`, and is one 896×1200 file from `public/` for all screens ("unsized images", "LCP request discovery" and "image delivery" failed).
    - `/galeria/` mobile: LCP 4.5 s on a `loading="lazy"` image (`galeria.astro:102`).
    - The nav logo is lazy and 53 KB (`Navigation.astro:43`).
    - `/oferta/` loads the 238 KB Christmas image eagerly, though its section is hidden at load (`oferta.astro:129`).
  - Recommendation:
    - hero: move `hero-poster.webp` to `src/assets/` and render `<Image priority widths={[448, 640, 896]} sizes=…>` (Astro 6 `priority` = eager, `fetchpriority="high"`, sync decoding, plus dimensions);
    - `/galeria/`: `loading="eager"` for the first image of each column and `fetchpriority="high"` on the first;
    - nav logo `loading="eager"`;
    - Christmas image `loading="lazy"`.
  - Why: LCP is a Core Web Vitals metric, and Google advises against lazy-loading content that is visible on load.
  - Impact M · Effort S · At switchover
  - Verify: Lighthouse or PSI on nulocake.pl: "LCP request discovery" passes, LCP ≤ 2.5 s mobile.

- **[SEO-B-17] Christmas offer: facts in HTML, not only in the image**
  - Current state: the products, prices (e.g. box of three cakes 160 zł), the 15.12 deadline, the 23.12 pickup in Krzyszkowice 756 and the ordering channels exist only inside `src/assets/oferta-swiateczna.png` (D3). The alt holds only the dates and place (`oferta.astro:123`); no year is printed.
  - Recommendation: render the D3 facts as HTML next to the poster in "Coś więcej niż torty?" (`oferta.astro:115–137`): a short heading, the products with prices, the deadline and the pickup. Keep them in `src/config/seasonalOffer.ts` with a `validThrough` date, so the block disappears after the pickup date. Shorten the alt (Draft A1). Area 2 owns the copy. Visible UI change: a text block styled with `.panel` and the body typography (DESIGN.md).
  - Why: text inside images isn't reliably indexed. In HTML, the prices and dates can rank for "ciasta świąteczne na zamówienie" and be quoted by AI answers; the expiry date prevents a stale offer.
  - Impact M · Effort S · Now (the season ends 23.12) · Depends on owner (year and validity: open question 5)
  - Verify: page text shows the prices; the block is absent after `validThrough`.
  - Also helps: `GEO`, `VEC`, `CIT`

*Advanced*

- **[SEO-A-01] Self-host and subset fonts with the Astro Fonts API**
  - Current state: two render-blocking Google Fonts stylesheets on every page (`Layout.astro:33–35`, `fonts.ts:95–106`); Source Sans 3 is requested as `ital,wght@0,200..900;1,200..900`. Lighthouse (mobile `/`): render-blocking ≈ 850 ms; Google Fonts 219.5 KB of a 421 KiB page. The CSS uses weights 400/500/600/700, and italic only for testimonials.
  - Recommendation: use the Fonts API (stable since Astro 6.0.0; installed 6.3.3). Configure Kaushan Script 400 normal and Source Sans 3 400/600/700 normal plus italic, subsets `latin` + `latin-ext`, with fallbacks. Add `<Font … preload />` in `Layout.astro`; remove the Google Fonts links and preconnects. Point `--font-family-display`/`--font-family-body` at the API's variables and adapt `getGlobalFontFamilies()` (it rejects `var(...)`). Map the single `font-weight: 500` use to 600, or add 500 to the weights. After SEO-B-06, measure `build.inlineStylesheets: 'always'`.
  - Why: fonts served from nulocake.pl need no third-party connection and are cacheable (SEO-A-05); preload and size-adjusted fallbacks help FCP, LCP and CLS on mobile. Side benefit: no visitor IPs go to Google Fonts.
  - Impact M · Effort M · At switchover or soon after
  - Verify: Lighthouse shows no fonts.googleapis.com requests and a shorter render-blocking list; Polish diacritics (ą ę ł ś ź ż) render.

- **[SEO-A-02] Home: section 0 visible in the server HTML, and an intro that doesn't hide the LCP text**
  - Current state:
    - No home section has `.is-active` in the HTML (`index.astro:38`), and CSS hides `.hero-section:not(.is-active)` (`index.astro:298–301`). With CSS but without JavaScript, the home page is empty (GW-F09).
    - Phase 1 (`index.astro:688–757`) sets the H1 words, paragraph and CTAs to `opacity:0` with blur, then fades them in about 0.7 s after the script runs.
    - Lighthouse mobile: LCP 4.3 s on the hero paragraph, with 1,442 ms "element render delay". The full-viewport hero image doesn't count as LCP on mobile.
    - A Chromium render on a virtual clock froze at the first intro frame: H1 at opacity 0, `html { overflow: hidden }` (SEO1-F03). A real-time render ends correctly.
  - Recommendation:
    1. Render section 0 as `.is-active` in the HTML, as on `/oferta/` and `/o-mnie/`.
    2. Add a tiny `is:inline` head script that adds `html.js-intro`, and scope the hidden start state to that class in CSS, so no-JS renderers see the text and JS users see no flash.
    3. Keep the H1 and paragraph painted from the first frame: animate `filter`/`transform`, or start opacity above 0, or leave the paragraph out of Phase 1.
    4. Check the URL Inspection screenshot of `/` after launch.

    Keep the WU timing model. The intro's first frames change visibly, so agree this with the owner.
  - Why: real-user LCP and the rendered snapshot both depend on the text painting early. Google doesn't document its renderer's clock, so a snapshot without the H1 is an unverified risk.
  - Impact M · Effort M · At switchover if simple, else after launch · Depends on owner/design
  - Verify: Lighthouse mobile element render delay < 500 ms; URL Inspection screenshot shows the H1; a JavaScript-disabled render shows section 0.
  - Also helps: `GEO`, `AIO`

- **[SEO-A-03] Add place data from the Google Business Profile to the `Bakery` node**
  - Current state: no coordinates, map link, hours or service area anywhere (GW-F15); all of these need owner input.
  - Recommendation: once confirmed (open question 4), add to `business.ts` and the node:
    - `geo` with ≥ 5 decimals, copied from the profile's pin (no guessed geocoding);
    - `hasMap` = the profile's Maps URL;
    - `openingHoursSpecification` for pickup hours (omit if pickup is by appointment only);
    - `areaServed` with confirmed places only, e.g. `{ "@type": "City", "name": "Myślenice" }`.

    Keep the NAP identical to the profile.
  - Why: Google lists `geo` and `openingHoursSpecification` as recommended LocalBusiness properties. Place data consistent with the profile supports the local pack and Maps (area 2 owns the profile).
  - Impact M · Effort S · After owner input
  - Verify: Rich Results Test (Local business); compare with the Business Profile.
  - Also helps: `ENT`, `AIO`

- **[SEO-A-04] IndexNow on Hostido deploys**
  - Current state: none. Bing strongly recommends IndexNow for URL submission. Participating engines: Bing, Yandex, Naver, Seznam.cz, Yep and Amazon; Google doesn't participate.
  - Recommendation: generate a key and publish `public/<key>.txt`. After "Verify public deployment" (guide §5.4), POST the changed URLs to `https://api.indexnow.org/indexnow` (Draft X1). Take the host and URLs from the built `dist/sitemap-0.xml` (which comes from `Astro.site`): all five URLs on the launch deploy, later only changed ones. Monitor in BWT → IndexNow.
  - Why: Bing learns of changes within minutes instead of at the next sitemap read, and all five URLs change at the switchover.
  - Impact M · Effort S · At switchover
  - Verify: API 200/202 in the workflow log; BWT IndexNow report.
  - Also helps: `GEO`, `CIT`

- **[SEO-A-05] Cache headers on Hostido: immutable `_astro` assets, revalidated HTML**
  - Current state: not set up for the new site. github.io sends `max-age=600` for everything (Lighthouse cache insight: 174–506 KiB per page). LiteSpeed already compresses with br/gzip (GW-F18). Header and Expires directives in `.htaccess` need AllowOverride (FileInfo/Indexes), and a disallowed directive returns 500.
  - Recommendation: after Hostido confirms the allowed directives (Draft H2), add Draft H1's cache block:
    - hashed Astro files: `public, max-age=31536000, immutable`;
    - HTML/XML/TXT: `no-cache`;
    - favicons: 1 week.

    Keep negotiated compression (Meta's crawler accepts only gzip/deflate). Deploy the block with a rollback copy and `curl -I` one file of each type.
  - Why: repeat visits and multi-page sessions come from cache, which helps field LCP; revalidated HTML keeps visitors and crawlers on the latest deploy.
  - Impact M · Effort S · At switchover · Depends on host
  - Verify: `curl -sI https://nulocake.pl/_astro/<file>.js` shows Cache-Control and Content-Encoding; with facebookexternalhit UA and `Accept-Encoding: gzip, deflate` → gzip.

- **[SEO-A-06] Land deep links and text fragments on the right snap section**
  - Current state: no code reads `location.hash`; inactive sections are `display:none`. Test (SEO1-F04): `/oferta/#:~:text=Przewodnik%20po%20porcjach` stayed on section 0, with the target section `display:none` and `scrollY` 0. The spec treats `display:none` text as unsearchable. `location.hash` is empty for text directives, but `performance.getEntriesByType('navigation')[0].name` holds the full `#:~:text=` URL.
  - Recommendation: in the snap-page mounts (`oferta.astro:590–622`, `initHomePage`, `o-mnie.astro`), resolve a start section before mounting:
    - an `#id` → the section that contains the element;
    - a text directive parsed from the navigation entry → the first section whose normalized `textContent` contains `textStart`.

    Mount at that section's rest position (an `initialIndex` option for `mountSnapNavigator`), and handle `hashchange`. `CIT` names the section ids.
  - Why: Google scrolls featured-snippet clicks to the quoted passage and falls back to the page top when it can't; AI answers reportedly link with text fragments. Today the quoted answer stays hidden behind section 0.
  - Impact M · Effort M · After launch · Respects the animation architecture (seek only, no inner scroll containers)
  - Verify: in Chrome, `/oferta/#:~:text=20%20z%C5%82` and `/oferta/#cennik` open the right section; E2E tests only on request (`docs/testing.md`).
  - Also helps: `CIT`, `AIO`

*Complete*

- **[SEO-C-01] Accurate `lastmod` from git history**
  - Current state: no sitemap yet. Bing calls `lastmod` a key signal and asks for ISO 8601 with time, not the sitemap generation time; Google uses it only if it is consistently accurate.
  - Recommendation: in the sitemap `serialize` hook (Draft S1), set `lastmod` from `git log -1 --format=%cI -- <sources>` for each route's page file and content configs. Omit it when history is shallow or missing. In the guide's workflow (§5.4), use `actions/checkout@v4` with `fetch-depth: 0`; a shallow clone gives every page the same date. Depends on removing the build stamp (SEO-B-06).
  - Impact L · Effort S · After launch
  - Verify: the dates in `sitemap-0.xml` differ per URL and match `git log`.
  - Also helps: `GEO`

- **[SEO-C-02] Image sitemap with the full-size gallery photos**
  - Current state: `/galeria/` srcsets stop at 500 px (`galeria.astro:100`); the 1,600 px versions exist only in the JSON manifest that JavaScript reads (`galeria.astro:61,83`).
  - Recommendation: add an endpoint `src/pages/sitemap-images.xml.ts` (Draft S1) listing the 1,600 px files (same `getImage` options as the page) under `/galeria/` and the home gallery under `/`. Add it to the index with `customSitemaps: [new URL('sitemap-images.xml', SITE).href]`. Use `image:loc` only (the caption and title tags are deprecated).
  - Why: Google documents image sitemaps for images reached through JavaScript; sharper images make better thumbnails.
  - Impact M · Effort S · After launch
  - Verify: GSC Sitemaps (discovered images); Google Images results for the site.

- **[SEO-C-03] `WebPage` nodes, `BreadcrumbList` and `primaryImageOfPage`**
  - Recommendation: emit one node per page, driven by `src/config/pages.ts` (path, title, type, primary image):
    - type `WebPage`, or `AboutPage` (`/o-mnie/`), `ContactPage` (`/kontakt/`), `ImageGallery` (`/galeria/`);
    - `@id` `<url>#webpage`, `url`, `name`, `inLanguage`, `isPartOf` → `#website`, `about`/`mainEntity` → `#organization`, `primaryImageOfPage`;
    - on subpages, a `BreadcrumbList` "Strona główna → page".

    Draft J1.
  - Why: Google uses `primaryImageOfPage` (or `og:image`) when choosing a page's result and Discover image; breadcrumbs show on desktop only.
  - Impact L · Effort S · After launch
  - Verify: Rich Results Test (Breadcrumb); Schema Markup Validator.
  - Also helps: `ENT`

- **[SEO-C-04] `Service` with a per-portion `UnitPriceSpecification` on `/oferta/`**
  - Recommendation (Draft J1): a `Service` "Torty na zamówienie" (`provider` → `#organization`) with an `Offer` whose `UnitPriceSpecification` is `price` 20, `priceCurrency` "PLN", `unitText` "porcja", `referenceQuantity` 1 portion. Add tiered cakes as an `Offer` without a price. Generate it from the same config as the visible price (`oferta.astro:99–103`). Write "od" only if the owner confirms it (GW conflict; GW open question 3).
  - Why: Google has no rich result for this. The value is machine-readable pricing for Bing and AI systems (unproven).
  - Impact L · Effort S · After launch
  - Verify: Schema Markup Validator shows no errors.
  - Also helps: `GEO`, `AIO`, `CIT`

- **[SEO-C-05] `ImageObject` metadata for the gallery photos**
  - Recommendation: give the `/galeria/` `ImageGallery` node an `associatedMedia` entry per photo (Draft J1): `contentUrl` (the 1,600 px file), `caption` (= the alt from SEO-B-15), `creator` → `#organization`, `creditText` "Nulo Cake", `copyrightNotice` "© Nulo Cake". Astro's output strips IPTC metadata, so structured data is the practical route.
  - Why: Google Images can show creator and credit, which marks the photos as the business's own work.
  - Impact L · Effort S · After launch
  - Verify: Rich Results Test (Image metadata).
  - Also helps: `ENT`, `CIT`

- **[SEO-C-06] Link-preview images per page**
  - Recommendation: add an `ogImage` prop to `Layout`. Use a 1200×630 crop of `magda-portrait.webp` for `/o-mnie/`, a three-photo collage for `/galeria/`, a cake or cross-section image for `/oferta/`, and the default elsewhere. Generate them with `getImage`: a new URL per change matters because Facebook caches by URL.
  - Impact L · Effort S · After launch

- **[SEO-C-07] Descriptive image filenames**
  - Current state: `src/assets/gallery/1-1.jpeg` … `4-4.jpeg` (the names drive the layout, `galeria.astro:23–27`), `nulocake logo.svg` (the space becomes `%20` in URLs), `hero-poster.webp`.
  - Recommendation: use short Polish slugs, e.g. `tort-chrzest-misie-blekitny.jpeg` and `tort-urodzinowy-kotka-kwiaty.jpeg`. Move order and column into `galleryImages.ts` (SEO-B-15). Rename the logo to `nulo-cake-logo.svg`. Astro keeps the base name in its hashed output.
  - Why: Google says filenames give "very light clues" and advises against generic names like `1.jpg`.
  - Impact L · Effort S · After launch

- **[SEO-C-08] Image delivery: AVIF, right-sized srcsets, a real logo vector**
  - Current state: Lighthouse image-delivery savings ≈ 264 KiB on `/galeria/` and ≈ 62 KiB for the home hero. WebP only. The logo is a 53 KB SVG wrapping a PNG, on every page.
  - Recommendation: `<Picture formats={['avif', 'webp']}>` for the gallery, hero and portrait; gallery widths `[240, 360, 500, 768]` with the existing `GALLERY_IMAGE_SIZES`; a vectorized logo, or a ~5 KB 2× PNG.
  - Impact L · Effort M · After launch
  - Verify: Lighthouse image-delivery passes; total page weight.

- **[SEO-C-09] Render each flavour once**
  - Current state: `FlavorSelector.astro:27–52` renders 8 card panels (7 of them `hidden`) plus 8 `<details>`, so 501 words appear twice (GW-F07). Desktop hides the accordion; mobile hides the cards.
  - Recommendation: either use one set of `<details name="cake-flavor">` styled as cards on desktop (the exclusive accordion behaves like tabs), or keep the cards and give the panels `hidden="until-found"` with a `beforematch` handler that selects the radio. Drop the duplicate markup. Visible UI: none, if styled the same.
  - Why: duplicate text dilutes the page; `until-found` keeps text reachable by find-in-page and fragment links.
  - Impact L · Effort M · After launch
  - Also helps: `VEC`, `CIT`

- **[SEO-C-10] Production HTML hygiene**
  - Recommendation:
    - drop developer comments, including the commented-out `<video>` (`index.astro:164–176`);
    - move `div#nav-limelight` out of `<ul>` (`Navigation.astro:71–74`, invalid HTML);
    - give the `/kontakt/` handoff anchor an `href`, or make it a `<button>` until it has one (`ContactChannels.astro:50`; Lighthouse SEO "Links are not crawlable");
    - point the skip link at a `main` id that exists on every page (`Layout.astro:40`; GW-F11).
  - Impact L · Effort S

- **[SEO-C-11] Keep the server in sync with the build: stale pages, unused files**
  - Current state: the FTPS deploy never deletes (guide §5.4, §6). `dist/` also ships unused `gallery-1…4.png` (2.9 MB), `hero-video.mp4` (3.3 MB) and the 16 unreferenced original JPEGs (20.6 MB) (GW-F02).
  - Recommendation: when a page is removed, run a reviewed HTML-only cleanup: `mirror --reverse --delete --dry-run --include-glob='*.html' --include-glob='*/' --exclude-glob='.well-known/' dist/ .`, then the same command without `--dry-run` (lftp keeps files excluded by the filter). Confirm the removed URL answers 404, not 403 for an empty directory. Remove the unused `public/` files and stop emitting the original JPEGs.
  - Impact L–M · Effort M · Ongoing
  - Verify: `curl -o /dev/null -w "%{http_code}"` on removed paths; disk usage in DirectAdmin.

- **[SEO-C-12] HSTS and the remaining `.htaccess` refinements**
  - Recommendation: once every host works over HTTPS, set `Header always set Strict-Transport-Security "max-age=300"` and raise it to 31536000 after checks. Skip `preload` unless every subdomain, including `mail.`, is HTTPS-only. Redirect `/…/index.html` with a 301 to the directory URL (Draft H1).
  - Impact L · Effort S · After launch

- **[SEO-C-13] Allow large image previews**
  - Recommendation: add `<meta name="robots" content="max-image-preview:large">` site-wide in `Layout.astro`, replaced by `noindex` where that applies.
  - Why: Google's default is a standard-size preview; `large` allows viewport-wide previews in web search, Google Images and Discover, which suits a photo portfolio.
  - Impact L · Effort S · At switchover
  - Also helps: `AIO` (preview controls are `AIO`'s to review)

- **[SEO-C-14] Crawl and index health checks after launch**
  - Recommendation: in weeks 1–4, review:
    - GSC Page indexing: 404s from old WordPress URLs are expected; watch "Soft 404", 403 and 5xx;
    - Crawl stats: host status and response codes, for signs of the WAF or challenge;
    - the sitemap read date and the URL Inspection screenshot of `/` (SEO-A-02);
    - the Core Web Vitals report (likely "not enough data"; use Lighthouse instead);
    - BWT crawl errors, and Hostido logs for Googlebot, bingbot and Applebot.

    Analytics belongs to area 2.
  - Impact M · Effort S · Ongoing

**Shared facts** (all checked 2026-11-30)
- **SEO1-F01 Lighthouse lab results** (Lighthouse 13.6.0, Playwright Chromium 147, simulated throttling, on the github.io copy; `seo1-measurements.md` §1). Mobile Perf/LCP:
  - `/`: 83, 4.3 s (hero paragraph, 1,442 ms render delay)
  - `/oferta/`: 97, 2.0 s
  - `/galeria/`: 83, 4.5 s (lazy gallery image)
  - `/o-mnie/`: 98, 1.7 s
  - `/kontakt/`: 89, 3.6 s (H1); SEO score 91 (anchor without `href`)
  - `/` desktop: 96, LCP 1.2 s on the hero `<img>`

  Render-blocking ≈ 750–850 ms per page (2 Google Fonts CSS + 2–3 Astro CSS); Google Fonts = 219.5 KB on `/`; TBT ≤ 90 ms; CLS ≤ 0.014; no CrUX field data; PSI API answered 429.
- **SEO1-F02 Icons and logo** (files rendered and viewed):
  - `public/favicon.svg` and `public/favicon.ico` (32×32) are the Astro starter icons.
  - `src/assets/nulocake logo.png`: 840×769, transparent; pink cake mark with a white "NULO.CAKE" wordmark.
  - `src/assets/nulocake logo.svg`: an SVG wrapping that PNG as base64; 53 KB raw / 38 KB gzip; 40×40 lazy nav logo on every page.
  - `nulocake-logo.svg` (repo root): an unused 400×400 line-drawing cake.
- **SEO1-F03 Rendered DOM** (puppeteer-core, Googlebot smartphone UA, 412×915, real time):
  - `/`, `/oferta/`, `/o-mnie/` end with section 0 active and the other sections `display:none`.
  - `/galeria/` has 0 characters of visible `<main>` text.
  - With a virtual clock (`--virtual-time-budget`), `/` froze at the first intro frame: H1 words at opacity 0–0.17 with blur, paragraph/CTA at 0, `html { overflow: hidden }`.
- **SEO1-F04 Text fragments** (Chromium 147): `/oferta/#:~:text=Przewodnik%20po%20porcjach` stays on section 0 and the target stays `display:none`. `location.hash` is empty, but `performance.getEntriesByType('navigation')[0].name` keeps the full `#:~:text=` URL.
- **SEO1-F05 WebShield challenge** (curl, 13 UAs, 4 s apart, 18:06–18:07 UTC; one more check 18:16 UTC):
  - every UA got HTTP 200 "One moment, please..." from `openresty/1.31.1.1` (12 KB, `no-store`, no `og:`/robots meta): browser, facebookexternalhit, Facebot, WhatsApp, iMessage, Twitterbot, TelegramBot, LinkedInBot, Slackbot, Discordbot, Pinterestbot, Googlebot-Image, DuckDuckBot;
  - still active at 18:16 UTC; the corporate egress IP is shared;
  - the UA 403 rule could not be tested for preview bots.
- **SEO1-F06 WebShield whitelist** (CloudLinux KB, 2026-09-23):
  - in the vendor static whitelist: Googlebot, Bing, Meta, LinkedIn, Pinterest, ClaudeBot, GPTBot;
  - commonly absent: Applebot, X/Twitter, PerplexityBot, Amazonbot, Bytespider, Google's user-triggered fetchers, `*.bc.googleusercontent.com`;
  - fix: `imunify360-agent whitelisted-crawlers add --domains <rDNS>` (server admin only);
  - Apple's and Perplexity's IP feeds need a vendor request.
- **SEO1-F07 Astro 6.3.3** (installed package types and current docs):
  - `fonts` config is `@version 6.0.0` (stable).
  - `<Image priority>` = `loading="eager"`, `decoding="sync"`, `fetchpriority="high"`; without it `<Image>` defaults to lazy.
  - `trailingSlash: 'always'`: the dev server shows a warning page for slashless URLs; the host handles slashes for prerendered pages.
  - `build.format: 'directory'` gives `Astro.url.pathname` a trailing slash.
  - `src/pages/404.astro` builds to `404.html`; images in `public/` aren't processed.
  - docs.astro.build already documents Astro 7 (`compressHTML` "Since v7.0"); check features against 6.x before use.
- **SEO1-F08 `@astrojs/sitemap` 3.7.6** (source on unpkg):
  - skips `404`/`500` pages and appends `/` for directory builds;
  - options `filter`, `serialize`, `customSitemaps` (since 3.5.0), `namespaces` (3.6.0), `chunks` (3.7.0);
  - `SitemapItem` has no image field; dependencies `sitemap@^10`, `zod`; no peer dependencies.
- **SEO1-F09 Google documentation points used by later areas:**
  - Favicon: SVG isn't in the supported formats list.
  - LocalBusiness: requires `name` + `address`; `geo` needs ≥ 5 decimals; `priceRange` must be < 100 characters; reviews only on sites that review other businesses; `additionalType` unsupported.
  - Organization: logo ≥ 112 px and must look right on white; place it on the home or about page.
  - Breadcrumbs show on desktop only. FAQ rich results stopped on 2026-05-07.
  - Page language comes from visible content, not `lang`.
  - `primaryImageOfPage` or `og:image` set the preferred result/Discover image.
  - robots.txt: 4xx = no restrictions; 5xx stops crawling for 12 h; HTML content is parsed for valid lines.
  - Featured-snippet clicks scroll to the passage or fall back to the page top.
- **SEO1-F10 Link-preview requirements:**
  - Meta: `og:image` ≥ 1200×630, ratio 1.91:1, ≤ 8 MB; `og:image:type` jpeg/gif/png; set width/height for the first share; images cached per URL; crawler accepts only gzip/deflate; `og:locale` defaults to `en_US`.
  - WhatsApp (developer docs, updated 2026-05-21): tags within the first 300 KB of HTML; image < 600 KB, ≥ 300 px wide, ratio ≤ 4:1; description ~80 characters.
  - X: `twitter:card` is required, the rest falls back to `og:*`.
- **SEO1-F11 IndexNow and Bing:**
  - participants: Bing, Yandex, Naver, Seznam.cz, Yep, Amazon (not Google);
  - submitting all URLs after a redesign or migration is acceptable, otherwise only changed URLs;
  - Bing wants `lastmod` in ISO 8601 with time, never the sitemap generation time.
- **SEO1-F12 schema.org** (`schemaorg-current-https.jsonld`):
  - `Bakery` is the only bakery/pastry/cake class;
  - FoodEstablishment subtypes: Bakery, BarOrPub, Brewery, CafeOrCoffeeShop, Distillery, FastFoodRestaurant, IceCreamShop, Restaurant, Winery;
  - `ProfessionalService` is deprecated (comment).

  Draft J1 validated locally: 0 unknown or superseded types/properties, 0 domain mismatches.
- **SEO1-F13 `/fonts-preview/`** (code read):
  - invented testimonials "Anna Kowalska — Wesele, czerwiec 2025", "Marek Wiśniewski — Urodziny, marzec 2025" (`fonts-preview.astro:31–41`);
  - one Google Fonts request for ~35 families;
  - E2E uses it (`tests/e2e/responsive-tiers.spec.ts:257,292`); E2E runs in dev mode by default, or as a production build with `TEST_MODE=preview` (`docs/testing.md`, `playwright.config.ts:16–22`).
- **SEO1-F14 Font usage** (rg over `src/`):
  - `font-weight` values: 600 ×17, 700 ×6, 400 ×3, 500 ×1;
  - italic only via `.accent-italic` (Kaushan Script words, synthesized) and `.testimonial-text`.
- **SEO1-F15 Gallery photos** (contact sheet of the 16 originals, viewed): content matches GW's D4. Children's names on plaques are excluded from Draft A1. No GPS data in any EXIF.

**Sources** (all checked 2026-11-30)

*Google*
- https://developers.google.com/search/docs/appearance/favicon-in-search: square, > 48×48 recommended, formats BMP/GIF/ICO/PNG/JPEG/PPM/TIFF, stable URL, `rel=icon` and `apple-touch-icon`.
- https://developers.google.com/search/docs/appearance/site-names: `WebSite` on the home page; `name`/`alternateName`; `og:site_name`, title and headings also count; duplicates need the same markup.
- https://developers.google.com/search/docs/appearance/structured-data/local-business: required `address`, `name`; recommended `geo` (≥ 5 decimals), hours, `priceRange` (< 100 characters), telephone, url; reviews only for sites reviewing other businesses; type arrays, no `additionalType`.
- https://developers.google.com/search/docs/appearance/structured-data/organization: no required properties; logo ≥ 112×112, crawlable, must work on white; home or about page; use the most specific LocalBusiness subtype.
- https://developers.google.com/search/docs/appearance/structured-data/breadcrumb: feature available on desktop.
- https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata: `contentUrl` plus one of `creator`/`creditText`/`copyrightNotice`/`license`.
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies: don't mark up invisible content; no fake reviews; same markup on duplicates.
- https://developers.google.com/search/docs/appearance/structured-data/review-snippet: self-serving reviews not eligible for LocalBusiness/Organization.
- https://developers.google.com/search/docs/appearance/structured-data/faqpage: FAQ rich results no longer appear since 2026-05-07; support dropped June 2026.
- https://developers.google.com/search/docs/appearance/structured-data/search-gallery: current feature list (Local business, Organization, Breadcrumb, Image metadata; no HowTo).
- https://developers.google.com/search/docs/crawling-indexing/http-network-errors: 4xx (except 429) handled alike; soft-404 definition; custom 404 tips; up to 10 redirect hops; 301 strong, 302 weak.
- https://developers.google.com/search/docs/crawling-indexing/block-indexing: `noindex` only works if the page isn't blocked by robots.txt.
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls: redirects and `rel=canonical` strong, sitemap weak; absolute, self-referential; consistent methods.
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap: `priority`/`changefreq` ignored; `lastmod` used if accurate (not for copyright changes); submit via Search Console or robots.txt.
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps: only `image:loc`; meant for images reached through JavaScript.
- https://developers.google.com/search/docs/appearance/google-images: `<img src>` discovery, alt text, filenames ("very light clues"), srcset, formats incl. WebP/AVIF; preferred image via `primaryImageOfPage`/`og:image`, not a logo or text image.
- https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading: don't lazy-load content visible on load.
- https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing: accordions/tabs acceptable; no lazy-loading of primary content on interaction.
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics: the rendered HTML is indexed; use the History API, not fragments.
- https://developers.google.com/search/docs/crawling-indexing/url-structure: fragments aren't used to change content.
- https://developers.google.com/search/docs/appearance/featured-snippets: clicks scroll to the snippet's passage, else the page top.
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag: `max-image-preview:large` (web, Images, Discover); `data-nosnippet`.
- https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt: 4xx = no restrictions, 5xx = crawl stop for 12 h, HTML parsed for valid lines.
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites: language from visible content, not `lang`; one language per page.
- https://support.google.com/webmasters/answer/34592: a Domain property covers all protocols and subdomains and needs DNS verification.

*Bing and IndexNow*
- https://www2.bing.com/webmasters/help/url-submission-62f2860b (search snippet): IndexNow strongly recommended; sitemaps read about once a day.
- https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/ (search snippet): `lastmod` is a key signal, ISO 8601 with time, not the generation time; `changefreq`/`priority` ignored.
- https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/ (search snippet): IndexNow plus sitemap set-up steps.
- https://www.indexnow.org/documentation: root key file, JSON POST, 200/202 responses, up to 10,000 URLs per request.
- https://www.indexnow.org/faq: participating endpoints; submitting all URLs after a migration is acceptable; don't resubmit unchanged URLs.

*Meta and X*
- https://developers.facebook.com/docs/sharing/webmasters/: basic OG tags; `og:locale` defaults to `en_US`; `og:image:type` jpeg/gif/png; width/height; gzip/deflate; Sharing Debugger.
- https://developers.facebook.com/docs/sharing/webmasters/images/: ≥ 1200×630, 1.91:1, ≤ 8 MB; cached per URL; use a new URL for a new image.
- https://developers.facebook.com/docs/whatsapp/link-previews/ (search snippet; page updated 2026-05-21): head within 300 KB, image < 600 KB, ≥ 300 px, ratio ≤ 4:1.
- X Cards markup reference: developer.x.com now redirects to a JavaScript app; read via third-party summaries (verand.ai, getreport.app, flaghand.com): `twitter:card` required; title, description and image fall back to `og:*`.

*Astro*
- https://docs.astro.build/en/reference/configuration-reference/: `trailingSlash` (dev warning page; prerendered pages handled by the host); `build.format` effect on `Astro.url`; docs already cover v7.
- https://docs.astro.build/en/guides/integrations-guide/sitemap/: `sitemap-index.xml`/`sitemap-0.xml`; robots.txt endpoint example; `namespaces`, `customSitemaps`, `serialize`.
- https://unpkg.com/@astrojs/sitemap@3.7.6/dist/index.js: skips 404/500; slash for directory builds.
- https://docs.astro.build/en/basics/astro-pages/: `404.astro` → `404.html`.
- https://docs.astro.build/en/guides/fonts/: Fonts API with providers, `preload`, fallbacks, subsets.
- https://docs.astro.build/en/guides/images/: `public/` images aren't processed; `<Picture>` formats.
- `node_modules/astro` 6.3.3 (`dist/types/public/config.d.ts:2381–2610`, `dist/assets/types.d.ts:140–148`, `dist/assets/internal.js:102–111`): `fonts` since 6.0.0; `priority` behaviour; lazy default.

*Hosting and security*
- https://cloudlinux.zendesk.com/hc/en-us/articles/30535150946204: WebShield static-whitelist coverage and crawler exemptions (2026-09-23).
- https://docs.imunify360.com/features/ (search snippet): greylist anti-bot challenge; greylisted non-text requests get HTTP 415; Under Attack Mode.
- https://docs.litespeedtech.com/shared/ws/compression/ (search snippet): compression on by default for static and dynamic content.
- https://litespeedtech.com/docs/webserver/config/context/fcgi (search snippet): AllowOverride "Indexes" covers DirectoryIndex and `Expires*`; header operations work like mod_headers.
- https://lftp.yar.ru/lftp-man.html: `mirror` `--delete`, `--delete-excluded`, `--dry-run`, include/exclude globs.
- https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site: unpublishing removes the deployment; a later workflow run republishes.

*Standards*
- https://schema.org/version/latest/schemaorg-current-https.jsonld: vocabulary for local validation.
- https://web.dev/articles/lcp: LCP excludes opacity-0 and full-viewport elements.
- https://wicg.github.io/scroll-to-text-fragment/: `display:none` nodes are "search invisible".
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden: `hidden="until-found"` and `beforematch`; not revealed under `display:none`.

**Drafts**

*R1. robots.txt endpoint (search-engine rules; `GEO` adds AI-crawler groups).* `src/pages/robots.txt.ts`:
```ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    // GEO: AI-crawler groups go here as separate User-agent groups.
    `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
```
Output on https://nulocake.pl/robots.txt:
```text
User-agent: *
Allow: /

Sitemap: https://nulocake.pl/sitemap-index.xml
```

*U1. Page-link helper.* `src/utils/withBase.ts` (addition; keep `withBase()` for files):
```ts
/** Canonical page URL with trailing slash: '' → '/', 'oferta' → '/oferta/'. */
export const pageHref = (route: string) => {
  const clean = route.replace(/^\/+|\/+$/g, '');
  return withBase(clean ? `${clean}/` : '');
};
```

*S1. `astro.config.mjs` target excerpt* (server, devToolbar and Vite settings unchanged; packages added via `npm i @astrojs/sitemap`):
```js
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';

const SITE = 'https://nulocake.pl';

// SEO-C-01: files whose change counts as a content change of the route
const ROUTE_SOURCES = {
  '/': ['src/pages/index.astro', 'src/config/homeGallery.ts', 'src/config/homeTestimonials.ts'],
  '/oferta/': ['src/pages/oferta.astro', 'src/components/offer', 'src/config/cakeFlavors.ts'],
  '/galeria/': ['src/pages/galeria.astro', 'src/assets/gallery', 'src/config/galleryImages.ts'],
  '/o-mnie/': ['src/pages/o-mnie.astro'],
  '/kontakt/': ['src/pages/kontakt.astro', 'src/components/contact', 'src/config/contact.ts'],
};
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const gitLastmod = (paths) => {
  try {
    if (git('rev-parse', '--is-shallow-repository') === 'true') return undefined;
    return git('log', '-1', '--format=%cI', '--', ...paths) || undefined;
  } catch {
    return undefined;
  }
};

// SEO-B-05: technical pages only in dev (or preview builds for E2E with NULO_DEV_PAGES=1)
const devOnlyPages = () => ({
  name: 'nulo-dev-only-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev' || process.env.NULO_DEV_PAGES === '1') {
        injectRoute({ pattern: '/fonts-preview', entrypoint: './src/dev/fonts-preview.astro' });
      }
    },
  },
});

export default defineConfig({
  site: SITE,
  base: '/',
  trailingSlash: 'always',          // SEO-B-01
  build: { format: 'directory' },   // keep the directory output explicitly
  integrations: [
    devOnlyPages(),
    sitemap({                       // SEO-B-04
      filter: (page) => !page.includes('/fonts-preview'),
      namespaces: { news: false, video: false, xhtml: false },
      customSitemaps: [new URL('sitemap-images.xml', SITE).href], // SEO-C-02
      serialize(item) {
        const sources = ROUTE_SOURCES[new URL(item.url).pathname];
        const lastmod = sources && gitLastmod(sources);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  fonts: [                          // SEO-A-01 (global.css: --font-family-display: var(--font-kaushan), cursive; etc.)
    { provider: fontProviders.google(), name: 'Kaushan Script', cssVariable: '--font-kaushan',
      weights: [400], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['cursive'] },
    { provider: fontProviders.google(), name: 'Source Sans 3', cssVariable: '--font-source-sans',
      weights: [400, 600, 700], styles: ['normal', 'italic'], subsets: ['latin', 'latin-ext'], fallbacks: ['sans-serif'] },
  ],
});
```
Hostido workflow (guide §5.4), build job: `- uses: actions/checkout@v4` with `with: { fetch-depth: 0 }`.

Image sitemap endpoint, `src/pages/sitemap-images.xml.ts` (SEO-C-02):
```ts
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { GALLERY_IMAGES } from '../config/galleryImages';
import { PREVIEW_MAX_WIDTH } from '../config/gallery';

export const GET: APIRoute = async ({ site }) => {
  const locs = await Promise.all(GALLERY_IMAGES.map(async ({ src }) => {
    const img = await getImage({ src, width: Math.min(src.width, PREVIEW_MAX_WIDTH), format: 'webp' }); // same options as galeria.astro:61
    return new URL(img.src, site).href;
  }));
  const images = locs.map((loc) => `<image:image><image:loc>${loc}</image:loc></image:image>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>${new URL('galeria/', site).href}</loc>${images}</url></urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
```

*L1. `Layout.astro` head additions* (SEO-B-02, B-12, B-13, B-14, C-13):
```astro
---
import JsonLd from '../components/seo/JsonLd.astro';
import { getDefaultOgImage } from '../seo/ogImage';
import { SITE_NAME } from '../config/business';
interface Props {
  title: string; description?: string; isSubpage?: boolean;
  noindex?: boolean; canonical?: false; ogTitle?: string;
  ogImage?: { src: string; width: number; height: number; alt: string };
  graph?: Record<string, unknown>[];
}
const { title, description = '…', noindex = false, canonical, ogTitle, graph = [] } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname.replace(/index\.html$/, ''), Astro.site);
const og = Astro.props.ogImage ?? (await getDefaultOgImage());
---
{canonical !== false && <link rel="canonical" href={canonicalURL.href} />}
<meta name="robots" content={noindex ? 'noindex' : 'max-image-preview:large'} />
<link rel="icon" href={withBase('favicon.ico')} sizes="48x48" />
<link rel="icon" type="image/png" sizes="96x96" href={withBase('favicon-96x96.png')} />
<link rel="icon" type="image/svg+xml" href={withBase('favicon.svg')} />
<link rel="apple-touch-icon" href={withBase('apple-touch-icon.png')} />
<meta property="og:type" content="website" />
<meta property="og:site_name" content={SITE_NAME} />
<meta property="og:locale" content="pl_PL" />
{canonical !== false && <meta property="og:url" content={canonicalURL.href} />}
<meta property="og:title" content={ogTitle ?? title} />
<meta property="og:description" content={description} />
<meta property="og:image" content={new URL(og.src, Astro.site).href} />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content={String(og.width)} />
<meta property="og:image:height" content={String(og.height)} />
<meta property="og:image:alt" content={og.alt} />
<meta name="twitter:card" content="summary_large_image" />
{graph.length > 0 && <JsonLd graph={graph} />}
```
`src/seo/ogImage.ts`:
```ts
import { getImage } from 'astro:assets';
import ogSource from '../assets/gallery/2-2.jpeg'; // placeholder: photo chosen by the owner (open question 3)
export async function getDefaultOgImage() {
  const img = await getImage({ src: ogSource, width: 1200, height: 630, fit: 'cover', format: 'jpeg', quality: 80 });
  return { src: img.src, width: 1200, height: 630, alt: 'Tort z różami i makaronikami — Nulo Cake, artystyczne torty na zamówienie' };
}
```
`src/components/seo/JsonLd.astro`:
```astro
---
interface Props { graph: Record<string, unknown>[] }
const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': Astro.props.graph }).replace(/</g, '\\u003c');
---
<script type="application/ld+json" set:html={json} />
```

*J1. JSON-LD `@graph` sketch for Google's features (v1, SEO).* Everything comes from `src/config/business.ts`, `contact.ts`, `galleryImages.ts` and `pages.ts`, with URLs from `new URL(path, Astro.site)`. `{{…}}` = generated value or owner input. `@id` scheme: `https://nulocake.pl/#website`, `#organization`, `#logo`, `<page URL>#webpage`, `<page URL>#breadcrumb`, `https://nulocake.pl/oferta/#tort-na-zamowienie`. ENT may extend it, e.g. with a founder `Person` node.

Home (`/`): full nodes.
```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://nulocake.pl/#website", "url": "https://nulocake.pl/",
      "name": "Nulo Cake", "alternateName": "nulo.cake", "inLanguage": "pl-PL",
      "publisher": { "@id": "https://nulocake.pl/#organization" } },
    { "@type": "Bakery", "@id": "https://nulocake.pl/#organization",
      "name": "Nulo Cake", "alternateName": "nulo.cake", "url": "https://nulocake.pl/",
      "description": "Artystyczne torty na zamówienie tworzone z pasją.",
      "logo": { "@type": "ImageObject", "@id": "https://nulocake.pl/#logo",
        "url": "https://nulocake.pl/images/nulo-cake-logo-512.png",
        "contentUrl": "https://nulocake.pl/images/nulo-cake-logo-512.png", "width": 512, "height": 512 },
      "image": ["{{1-1 photo URL}}", "{{1-2 photo URL}}", "{{3-2 photo URL}}"],
      "telephone": "+48 500 268 600",
      "email": "kontakt@nulocake.pl",
      "address": { "@type": "PostalAddress", "streetAddress": "Krzyszkowice 756", "postalCode": "32-445",
        "addressLocality": "Krzyszkowice", "addressRegion": "małopolskie", "addressCountry": "PL" },
      "priceRange": "20 zł za porcję",
      "sameAs": ["https://www.instagram.com/nulo.cake/", "https://www.facebook.com/profile.php?id=61583364552840"] },
    { "@type": "WebPage", "@id": "https://nulocake.pl/#webpage", "url": "https://nulocake.pl/",
      "name": "{{page title}}", "description": "{{meta description}}", "inLanguage": "pl-PL",
      "isPartOf": { "@id": "https://nulocake.pl/#website" }, "about": { "@id": "https://nulocake.pl/#organization" },
      "primaryImageOfPage": { "@type": "ImageObject", "contentUrl": "{{hero or chosen photo URL}}" } }
  ]
}
```
Until the footer shows the address and phone site-wide (lead to area 2), home carries `Bakery` without `address`/`telephone`/`email`/`priceRange`, and `/kontakt/` carries the full node.

Subpage pattern (`/oferta/`): stubs for the shared nodes (Google reads each page separately), plus page-specific nodes.
```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://nulocake.pl/#website", "url": "https://nulocake.pl/", "name": "Nulo Cake" },
    { "@type": "Bakery", "@id": "https://nulocake.pl/#organization", "name": "Nulo Cake", "url": "https://nulocake.pl/" },
    { "@type": "WebPage", "@id": "https://nulocake.pl/oferta/#webpage", "url": "https://nulocake.pl/oferta/",
      "name": "{{page title}}", "inLanguage": "pl-PL",
      "isPartOf": { "@id": "https://nulocake.pl/#website" }, "about": { "@id": "https://nulocake.pl/#organization" },
      "mainEntity": { "@id": "https://nulocake.pl/oferta/#tort-na-zamowienie" },
      "breadcrumb": { "@id": "https://nulocake.pl/oferta/#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": "https://nulocake.pl/oferta/#breadcrumb", "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Strona główna", "item": "https://nulocake.pl/" },
      { "@type": "ListItem", "position": 2, "name": "Oferta", "item": "https://nulocake.pl/oferta/" } ] },
    { "@type": "Service", "@id": "https://nulocake.pl/oferta/#tort-na-zamowienie",
      "name": "Torty na zamówienie", "serviceType": "Artystyczne torty na zamówienie",
      "provider": { "@id": "https://nulocake.pl/#organization" },
      "offers": [
        { "@type": "Offer", "name": "Tort na zamówienie",
          "description": "Ostateczna cena tortu zależy od liczby porcji oraz stopnia skomplikowania dekoracji.",
          "priceSpecification": { "@type": "UnitPriceSpecification", "price": 20, "priceCurrency": "PLN",
            "unitText": "porcja", "referenceQuantity": { "@type": "QuantitativeValue", "value": 1, "unitText": "porcja" } } },
        { "@type": "Offer", "name": "Tort piętrowy na zamówienie",
          "description": "Konstrukcja, wymiary i cena tortów piętrowych są ustalane indywidualnie." } ] }
  ]
}
```
`/galeria/`: the page node is an `ImageGallery`.
```json
{ "@type": "ImageGallery", "@id": "https://nulocake.pl/galeria/#webpage", "url": "https://nulocake.pl/galeria/",
  "name": "{{page title}}", "inLanguage": "pl-PL", "isPartOf": { "@id": "https://nulocake.pl/#website" },
  "about": { "@id": "https://nulocake.pl/#organization" }, "breadcrumb": { "@id": "https://nulocake.pl/galeria/#breadcrumb" },
  "primaryImageOfPage": { "@id": "https://nulocake.pl/galeria/#zdjecie-1-1" },
  "associatedMedia": [
    { "@type": "ImageObject", "@id": "https://nulocake.pl/galeria/#zdjecie-1-1", "contentUrl": "{{1-1 1600 px URL}}",
      "caption": "{{alt from Draft A1}}", "creator": { "@id": "https://nulocake.pl/#organization" },
      "creditText": "Nulo Cake", "copyrightNotice": "© Nulo Cake" }
    /* … one ImageObject per photo … */ ] }
```
`/o-mnie/`: `AboutPage` (`about` → `#organization`; ENT adds the founder). `/kontakt/`: `ContactPage` with `mainEntity` → `#organization`, plus the full `Bakery` node as on home. After owner input (SEO-A-03), add to that node: `"geo": { "@type": "GeoCoordinates", "latitude": {{≥5 decimals}}, "longitude": {{≥5 decimals}} }`, `"hasMap": "{{Business Profile Maps URL}}"`, `"openingHoursSpecification": [{{only if fixed pickup hours}}]` and `"areaServed": [{{confirmed places}}]`. Never add `review` or `aggregateRating`.

*P1. 404 page.* `src/pages/404.astro` (builds to `404.html`); copy in Polish:
- `<title>`: Nie znaleziono strony — Nulo Cake
- meta description: Tej strony nie ma w serwisie Nulo Cake. Zobacz ofertę tortów na zamówienie, galerię realizacji i dane kontaktowe.
- H1: Ups! Tej strony tu nie ma.
- Lead: Strona Nulo Cake ma nowy wygląd i nowe adresy, więc ten link mógł się zestarzeć. Twój tort znajdziesz tutaj:
- Links: "Oferta: smaki, dekoracje i cennik" → `/oferta/`; "Galeria tortów" → `/galeria/`; "O mnie" → `/o-mnie/`; "Kontakt i zamówienia" → `/kontakt/`; "Strona główna" → `/`
- Contact line: Wolisz zapytać od razu? Zadzwoń: +48 500 268 600 lub napisz: kontakt@nulocake.pl. (both values from `src/config/contact.ts`)
- CTA group: [Skontaktuj się] → `/kontakt/` (`btn btn-cta btn-primary btn-scale`), [Zobacz ofertę] → `/oferta/` (`btn btn-cta btn-secondary btn-scale`)
```astro
---
import Layout from '../layouts/Layout.astro';
import { CONTACT_DETAILS, CONTACT_LINKS } from '../config/contact';
import { pageHref } from '../utils/withBase';
const links = [
  { route: 'oferta', label: 'Oferta: smaki, dekoracje i cennik' },
  { route: 'galeria', label: 'Galeria tortów' },
  { route: 'o-mnie', label: 'O mnie' },
  { route: 'kontakt', label: 'Kontakt i zamówienia' },
  { route: '', label: 'Strona główna' },
];
---
<Layout title="Nie znaleziono strony — Nulo Cake"
  description="Tej strony nie ma w serwisie Nulo Cake. Zobacz ofertę tortów na zamówienie, galerię realizacji i dane kontaktowe."
  isSubpage noindex canonical={false}>
  <main id="main-content" class="not-found content-section-inner">
    <h1 class="display-lg section-title-lg">Ups! Tej strony tu nie ma.</h1>
    <p class="body-lg">Strona Nulo Cake ma nowy wygląd i nowe adresy, więc ten link mógł się zestarzeć. Twój tort znajdziesz tutaj:</p>
    <ul class="body-lg">{links.map((l) => <li><a href={pageHref(l.route)}>{l.label}</a></li>)}</ul>
    <p class="body-lg">Wolisz zapytać od razu? Zadzwoń: <a href={CONTACT_LINKS.phone}>{CONTACT_DETAILS.phone}</a> lub napisz: <a href={CONTACT_LINKS.email}>{CONTACT_DETAILS.email}</a>.</p>
    <div class="section-cta-group">
      <a href={pageHref('kontakt')} class="btn btn-cta btn-primary btn-scale">Skontaktuj się</a>
      <a href={pageHref('oferta')} class="btn btn-cta btn-secondary btn-scale">Zobacz ofertę</a>
    </div>
  </main>
</Layout>
```
Styling follows DESIGN.md (dark canvas, Kaushan Script H1, shared `.btn` classes, `--layout-inline-padding`); media queries only with `@media (--…)` tokens.

*H1. `public/.htaccess` for chosen Plan A (Hostido, LiteSpeed).* This is guide §3.2 plus the additions marked [SEO]. Use 302 while testing, then 301 (guide §4.3). The cache block goes in only after Hostido confirms AllowOverride, since a disallowed directive returns HTTP 500.
```apacheconf
DirectoryIndex index.html
Options -Indexes
# [SEO-B-07] local path only; a full URL would make Apache/LiteSpeed redirect instead of returning 404
ErrorDocument 404 /404.html

RewriteEngine On
RewriteRule ^\.well-known/acme-challenge/ - [L]

# [SEO-C-12] direct requests for …/index.html → directory URL (canonical host and scheme in the same hop)
RewriteCond %{THE_REQUEST} \s/+(.*/)?index\.html[\s?] [NC]
RewriteRule ^(.*/)?index\.html$ https://nulocake.pl/$1 [R=302,L]

# [SEO-B-08] wrong scheme or host AND a directory without trailing slash: fix everything in one hop
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^nulocake\.pl$ [NC]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^(.*[^/])$ https://nulocake.pl/$1/ [R=302,L]

# guide §3.2: every other request on a wrong scheme or host
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^nulocake\.pl$ [NC]
RewriteRule ^ https://nulocake.pl%{REQUEST_URI} [R=302,L]

# [SEO-A-05] after Hostido confirms AllowOverride FileInfo/Indexes
<IfModule mod_headers.c>
  # content-hashed Astro files: name.HASH.ext or name.HASH_VARIANT.ext (check against dist/_astro names)
  <FilesMatch "\.[A-Za-z0-9_-]{8}(_[A-Za-z0-9_-]+)?\.(js|css|webp|avif|png|jpe?g|gif|svg|woff2?)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\.(html|xml|txt)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "^(favicon\.ico|favicon-96x96\.png|favicon\.svg|apple-touch-icon\.png)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  # [SEO-C-12] later, after all hosts work over HTTPS: start low, then raise to 31536000
  # Header always set Strict-Transport-Security "max-age=300"
</IfModule>
```
Checks after each upload (no `-L`, so chains are visible): `curl -sI http://www.nulocake.pl/oferta` shows exactly one 301 → `https://nulocake.pl/oferta/`. Run the same for `http://nulocake.pl/`, `https://www.nulocake.pl/` and `https://nulocake.pl/oferta/index.html`. `curl -sI https://nulocake.pl/brak-strony/` must return 404.

*H2. Ticket for Hostido (Polish, sent by the owner; extends GW open question 10).*
> Dzień dobry, na domenie nulocake.pl uruchamiam nową, statyczną stronę (bez WordPressa). Proszę o informacje i zmiany:
> 1. Żądania z User-Agent zawierającym „Applebot” (a także GPTBot, ClaudeBot, PerplexityBot) dostają odpowiedź 403 (strona LiteSpeed „403 Forbidden”), również dla /robots.txt i plików statycznych. Czy ta reguła jest ustawiona na serwerze, czy w pliku .htaccess mojego konta? Jeśli na serwerze, proszę o usunięcie blokady dla Applebot (wyszukiwarka Apple).
> 2. Imunify360 WebShield po serii żądań wyświetla stronę „One moment, please...” / „Proszę czekać…” z kodem HTTP 200. Proszę o potwierdzenie, że zweryfikowane roboty Google (Googlebot, Googlebot-Image, Google-InspectionTool), Bing (bingbot) i Meta (facebookexternalhit) nie dostają tego wyzwania i nie podlegają limitom, oraz o dodanie wyjątków dla Applebot (rDNS applebot.apple.com) i X/Twitter (twttr.com) poleceniem `imunify360-agent whitelisted-crawlers add`.
> 3. Czy wyzwanie WebShield może objąć pliki /robots.txt i /sitemap-index.xml? Jeśli tak, proszę je wyłączyć.
> 4. Które dyrektywy są dozwolone w .htaccess na moim pakiecie (AllowOverride): ErrorDocument, DirectoryIndex, Options, RewriteRule, Header, ExpiresActive/ExpiresByType? Czy HTTPS korzysta z katalogu public_html, czy z osobnego private_html?
> 5. Czy w DirectAdmin mam dostęp do surowych logów dostępu (access log) i jak długo są przechowywane?
>
> Dziękuję.

*A1. Alt texts (Polish, from the photos; children's names excluded; for `src/config/galleryImages.ts`).*

| File | Alt |
|---|---|
| 1-1 | Dwupiętrowy błękitny tort na chrzest z misiami, chmurkami i kulkami, z napisem „Chrzest Święty” |
| 1-2 | Różowy tort na 4. urodziny z figurką białej kotki w sukience i drobnymi kwiatkami |
| 1-3 | Tort urodzinowy w motywie budowy z koparką, wywrotką, pachołkami i znakami ostrzegawczymi |
| 1-4 | Kremowy tort na chrzest z figurką śpiącego niemowlęcia w piórach z papieru waflowego |
| 2-1 | Biały tort na chrzest z różowymi i złotymi kulkami jak balony oraz misiem z różową kokardką |
| 2-2 | Kremowy tort drip cake z różowymi różami, makaronikami i złotymi dekoracjami |
| 2-3 | Tort na 3. urodziny z figurkami Muminków i grzybkami |
| 2-4 | Tort na 7. urodziny z ceglanym murem, sylwetką na hulajnodze i znakami drogowymi |
| 3-1 | Tort piłkarski w barwach FC Barcelony z piłkami i herbem klubu |
| 3-2 | Tort na roczek z dużą białą kokardą i turkusowymi falbanami z papieru waflowego |
| 3-3 | Tort na 20. urodziny z dużą różową kokardą z masy cukrowej |
| 3-4 | Szary tort w stylu betonu ze złotymi kulkami i wysokimi czarnymi świecami na 27. urodziny |
| 4-1 | Tort na pierwsze urodziny w motywie podwodnego świata z ośmiornicą, rybkami i rozgwiazdami |
| 4-2 | Tort na 33. urodziny w motywie siłowni z odważnikiem kettlebell, hantlami i rękawicami bokserskimi |
| 4-3 | Miętowy tort w morskim stylu z palmą, ogonem wieloryba, żółwiem i muszelkami |
| 4-4 | Kremowy tort na roczek ze stokrotkami, pszczółkami i figurką dziewczynki w różowej sukience |

- Hero (`index.astro:177`), only if it shows a Nulo Cake cake (GW open question 8): Trzypiętrowy różowy tort z różami i monogramem „M&A”. Otherwise keep `alt=""`.
- Christmas poster (`oferta.astro:123`), once its facts are HTML (SEO-B-17): Plakat oferty świątecznej Nulo Cake z boxem trzech ciast i ciastami na zamówienie.
- Home gallery (`homeGallery.ts`): use the same entries (1-1, 1-2, 4-3, 3-1, 3-2), so there is one source.

*X1. IndexNow step for the Hostido workflow (SEO-A-04).* This goes in the deploy job after "Verify public deployment". The key file `public/<32-hex-key>.txt` contains the key. Host and URLs come from the built sitemap, so they derive from `Astro.site`. On routine deploys, send only changed URLs.
```yaml
      - name: Notify IndexNow
        shell: bash
        run: |
          set -euo pipefail
          key="$(basename "$(ls dist/*.txt | grep -E '/[0-9a-f]{32}\.txt$' | head -1)" .txt)"
          urls="$(grep -o '<loc>[^<]*</loc>' dist/sitemap-0.xml | sed -e 's/<loc>//' -e 's#</loc>##' | jq -R . | jq -s .)"
          host="$(jq -r '.[0]' <<<"$urls" | sed -E 's#^https://([^/]+)/.*#\1#')"
          jq -n --arg host "$host" --arg key "$key" --argjson urls "$urls" \
            '{host: $host, key: $key, keyLocation: ("https://" + $host + "/" + $key + ".txt"), urlList: $urls}' \
          | curl --fail-with-body -sS -X POST https://api.indexnow.org/indexnow \
              -H 'Content-Type: application/json; charset=utf-8' --data-binary @-
```

**Open questions for the owner** (Polish; GW open questions 1, 3, 8 and 10 also apply)
1. (SEO-B-05, SEO-B-06) Czy podgląd czcionek (`/fonts-preview`) i ukryty panel „Design System” w stopce mają być publicznie dostępne na nulocake.pl, czy wystarczy, że będą działać tylko lokalnie podczas pracy nad stroną?
2. (SEO-B-12, SEO-B-14) Czy istnieje kwadratowa wersja znaku Nulo Cake (sam tort, bez napisu) i wersja logo czytelna na białym tle? Jeśli nie, kto ją przygotuje?
3. (SEO-B-13) Które zdjęcie tortu ma się wyświetlać w podglądzie linku na Messengerze, WhatsAppie i Facebooku? Musi przedstawiać tort wykonany przez Nulo Cake; zostanie przycięte do proporcji 1200×630.
4. (SEO-A-03) Czy pracownia ma Profil Firmy w Google? Jeśli tak, podaj link do wizytówki i dokładną pinezkę (współrzędne). Czy odbiór tortów odbywa się w stałych godzinach (jakich), czy tylko po umówieniu?
5. (SEO-B-17) Którego roku dotyczy oferta świąteczna (zamówienia do 15.12, odbiór 23.12)? Czy po 23 grudnia ma zniknąć ze strony, czy zostać jako zapowiedź na kolejny rok?
6. (SEO-B-11) Czy masz już Google Search Console lub Bing Webmaster Tools dla nulocake.pl (kto jest właścicielem kont)? Czy masz dostęp do edycji strefy DNS w panelu Hostido (potrzebny rekord TXT do weryfikacji)?
7. (SEO-B-09) Czy możesz wysłać do Hostido zgłoszenie z Draft H2 i przekazać odpowiedź?

**Not recommended**
- Static `public/robots.txt` with the domain hardcoded (spec §4.1.5): it breaks the one-source rule. Use the endpoint (SEO-B-03).
- `Disallow: /fonts-preview/` in robots.txt: Google could no longer see a `noindex`.
- `noindex` alone for `/fonts-preview/` while the invented testimonials stay public (SEO-B-05).
- `Review`/`AggregateRating` markup for the 11 testimonials: self-serving reviews aren't eligible for LocalBusiness/Organization, and the star icons on the page don't change that.
- `FAQPage`/`HowTo` markup for rich results: Google stopped showing FAQ rich results on 2026-05-07, and HowTo is no longer in the feature gallery. Visible FAQ content is area 2's call.
- `Product`/merchant-listing markup for cakes: there is no online purchase, and a per-portion price for a custom service would misrepresent the offer.
- `additionalType`, `Store` or `ProfessionalService`: Google doesn't support `additionalType`, `ProfessionalService` is deprecated, and `Store` implies a retail shop.
- `priority`/`changefreq` in the sitemap, or `lastmod` set to the build time: ignored or counterproductive for Google and Bing.
- Pinging a sitemap endpoint: use Search Console and the robots.txt `Sitemap:` line.
- IndexNow for Google (not a participant). Search Console Change of Address (same domain).
- hreflang (one language), AMP, meta keywords.
- Serving crawlers a different (pre-rendered or animation-free) page: cloaking risk. Make the default render robust instead (SEO-A-02).
- Hash routes (`#/oferta`) or fragments as separate "pages": Google doesn't use fragments for content.
- WebP or SVG as `og:image`: Meta lists only JPEG, GIF and PNG.
- Forcing Brotli regardless of `Accept-Encoding`: Meta's crawler accepts only gzip/deflate.
- `noindex` on the 404 page: unnecessary with a real 404 (harmless if kept). Removing `<meta name="generator">`: no search effect.
- Redirecting, mapping or IndexNow-submitting old WordPress URLs: out of scope (scope decision).
- A full `lftp mirror --delete` on every deploy: it would delete ACME files and the deploy marker. Use the filtered, reviewed cleanup (SEO-C-11).
- HSTS `preload` now: every subdomain, including `mail.`, must be HTTPS-only first.

**Leads**
- `SEO` (area 2) `oferta.astro:27`, `galeria.astro:82`: no `<h1>` on `/oferta/` and `/galeria/` (observation 3). Once SEO-B-06 removes the popover, `/galeria/` has no heading and no visible text at all (SEO1-F03).
- `SEO` (area 2) `Footer.astro:6–13`: a site-wide NAP line (address, phone, e-mail) is the precondition for the full `Bakery` node on every page (SEO-B-14), and it should match the Business Profile.
- `SEO` (area 2) `oferta.astro:115–137`: final Polish copy, placement and expiry of the Christmas offer text (SEO-B-17, D3).
- `SEO` (area 2) `Layout.astro` props: titles and descriptions also become `og:title`/`og:description` (SEO-B-13); `og:title` drops " — Nulo Cake".
- `SEO` (area 2) `o-mnie.astro:60`: `mailto:nulo.cake@gmail.com` versus `kontakt@nulocake.pl` in config and the planned JSON-LD (observation 7).
- `GEO` Draft R1: add the AI-crawler groups to the robots.txt endpoint. The WebShield whitelist gaps for PerplexityBot and Google's user-triggered fetchers are GEO's (SEO1-F06).
- `GEO` SEO1-F05: preview and AI fetchers can get the WebShield page with HTTP 200, not only 403s. Include it in the crawler-access checks.
- `AIO` `Layout.astro`: `max-image-preview:large` (SEO-C-13) and `data-nosnippet` as preview controls; text-fragment landing (SEO-A-06) affects AI Overview citation clicks.
- `VEC` `FlavorSelector.astro:27–52`: rendering each flavour once (SEO-C-09) changes what extractors get.
- `ENT` Draft J1: proposed `@id`s (`#website`, `#organization`, `#logo`, `<url>#webpage`), `alternateName` "nulo.cake", `sameAs`; the founder `Person` node is left to ENT.
- `ENT` `src/assets/nulocake logo.png`: the wordmark reads "NULO.CAKE" (with a dot), in white, invisible on white (SEO1-F02).
- `CIT` `index.astro`, `oferta.astro`, `o-mnie.astro`: Polish section `id`s for SEO-A-06 (e.g. `#cennik`, `#jak-zamowic`, `#dekoracje`, `#oferta-swiateczna`); the navigation timing entry exposes `#:~:text=` (SEO1-F04).
- `CIT` SEO-A-04: IndexNow feeds Bing's index, which several AI engines retrieve from; CIT owns which index each engine uses.

**Conflicts**
- Spec §4.1.5 (static `public/robots.txt` with `Sitemap: https://nulocake.pl/sitemap-index.xml` hardcoded) versus the audit's URL rule (derive from `Astro.site`). Resolution: the endpoint `src/pages/robots.txt.ts` (Draft R1), the pattern Astro's sitemap guide shows.
- Spec §4.1.4 ("rozważyć noindex" for `/fonts-preview`). Evidence: invented testimonials and duplicated home copy on that page (SEO1-F13). Resolution: exclude it from production builds (SEO-B-05); `noindex` only as the fallback if the owner wants it public.
- Spec §3.3 and guide §3.1 keep slashless E2E routes (`${basePath}/oferta`). With `trailingSlash: 'always'` (SEO-B-01), Astro's dev server shows a warning page for slashless URLs (SEO1-F07). Resolution: change the routes in `tests/e2e/test-config.ts` to `/oferta/` etc. The owner runs the tests (`docs/testing.md`).
- Guide §5.4: `actions/checkout@v4` without `fetch-depth` makes a shallow clone, which would give every page the same git date, and the verify step's `curl --location` hides redirect chains. Resolution: `fetch-depth: 0` (SEO-C-01) and non-following redirect checks (SEO-B-08).
- GW-F21 ("challenge … gone at 17:25:49 UTC (2–4 minutes)") versus my observation of the challenge 18:06–18:16 UTC for all 13 user agents (SEO1-F05). Both observations stand. Resolution: treat the duration as variable (shared egress IP), and rely on Hostido's confirmation and post-launch checks (SEO-B-09), not on timing.

## 2. Traditional SEO, part 2: content and local (`SEO`)
**Status:** done (2026-11-30). Entire area covered; 18 new findings (SEO-B-18–22, SEO-A-07–15, SEO-C-15–18), plus copy/expiry clarification for existing SEO-B-17. Complete evidence and Polish drafts: `seo2-content-local.md`; appendix title/meta/H1, intent/fan-out/anchor tables and seasonal copy also below. Shared fresh build reused; no rebuild, tests, implementation, real submissions or profile edits. Resumed the incomplete area 2 checklist; no earlier substantive area 2 findings/drafts to merge. Owner/account-dependent facts are explicitly unconfirmed, not invented.

**Checklist**
*On-page*
- [x] Titles per page (intent, place, brand, length, uniqueness): SEO-B-18; Draft M2
- [x] Meta descriptions and reuse as `og:description`: SEO-B-18; existing preview machinery SEO-B-13
- [x] One descriptive H1 per page: SEO-B-19
- [x] Heading outline (H2/H3 order, labels, section names): SEO-B-19; inspector pollution already SEO-B-06
- [x] Keyword targeting, `/` versus `/oferta/`, no doorway pages: SEO-A-10; D1 v2
- [x] Local place names in visible text: SEO-B-20
- [x] Contextual links/anchors: SEO-A-08; route discovery otherwise no issues; slash policy SEO-B-01; fragment routing SEO-A-06
- [x] Thin pages: gallery SEO-A-08; short About/Contact already useful for their intent, no arbitrary word-count issue
- [x] Visible NAP/contact destinations: SEO-B-20; no invented hours/delivery facts
- [x] “O nas” versus “O mnie”: SEO-B-19
*Local SEO*
- [x] Google Business Profile existence/access/eligibility/category/address/service area/website/hours/services/photos: SEO-A-07; presence/settings unconfirmed, owner verification required; schema SEO-A-03
- [x] Actual profile place on Contact map, click-to-load retained: SEO-A-07
- [x] Polish directories, other maps and event portals: SEO-C-15
- [x] Local links and policy-safe acquisition: SEO-C-16
- [x] Reviews collection/replies/display/provenance: SEO-B-21, SEO-A-14; no self-serving review schema (SEO-B-14)
*Content*
- [x] Occasion sections/pages, including wedding/communion/bento release gates: SEO-A-10
- [x] FAQ, purchase/logistics/price gaps: SEO-A-09; current price stays “20 zł za porcję”
- [x] Portions/sizes/transport/storage/allergens: SEO-C-17, SEO-A-11
- [x] Seasonal HTML/year/expiry: existing SEO-B-17 extended by Draft S2; no duplicate finding
- [x] Maker/workshop/process/real-photo evidence: SEO-A-15; current Sanepid assertion retained, not independently certified
*Measurement*
- [x] Privacy notice, form/upload processors, retention, map transfer: SEO-B-22; fonts already SEO-A-01
- [x] Analytics choice/consent/withdrawal, RODO/PKE: SEO-A-12
- [x] Successful form versus `tel:`/`mailto:`/chat intent proxies: SEO-A-13
- [x] ClientRouter page views/referrers/cleanup: SEO-A-13
- [x] GBP UTMs/AI referrers/qualified-lead and content monitoring: SEO-A-13, SEO-C-18
*Drafts*
- [x] Complete Polish title/meta/H1 table (all six current routes, utility and conditional future routes): Draft M2
- [x] Revised keyword/intent map with fan-out/anchor contract: D1 v2

**Findings**

*Basics*

- **[SEO-B-18] Descriptive local titles and truthful, distinct snippets for every route**
  - Current state: titles/descriptions exist, but subpage titles are only “Oferta/Galeria/O mnie/Kontakt — Nulo Cake”; no metadata names a location (GW-F04). `/galeria/` advertises wedding cakes although none was identified in the 16-photo inventory (`galeria.astro:81`; GW-F14).
  - Recommendation: use Draft M2's route-specific `Layout` props; home “Torty na zamówienie koło Myślenic — Nulo Cake”, offer flavours/portions/pricing, gallery actual christening/first-birthday/birthday work. Reuse in SEO-B-13's preview tags.
  - Why: clear, accurate page summaries improve relevance and customer choice; unsupported promises invite wrong clicks and rewrites. No fixed character limit or guaranteed CTR/rank gain (S2-01–03).
  - Impact H · Effort S · Timing: at switchover · Depends on: normal owner copy approval; SEO-B-13 for previews
  - Verify: inspect every built title/description; compare snippets and query/page performance after recrawl. `/fonts-preview/` remains DEV-only (SEO-B-05).
  - Also helps: `GEO`, `AIO`, `ENT`, `CIT`

- **[SEO-B-19] One useful visible H1 per page and a coherent customer-facing outline**
  - Current state: no H1 on Offer/Gallery; home H1 is aspirational; About/Contact H1s are greetings with glued words across `<br>` (GW-F08, GW-F10). Removing the inspector leaves Gallery with no heading.
  - Recommendation: Draft M2/H2: descriptive H1s, H2 sections and existing H3 flavour/size/step groups. Put offer H1 inside existing section 0, retaining “Smaki tortów — co kryje się w środku?” as H2. Fix literal whitespace and home “O nas” labels to “O mnie”.
  - Why: clear structure helps readers/search understand each page. One H1 is an editorial/accessibility convention here, **not** a claim Google penalizes multiple H1s (S2-01–03).
  - Impact M · Effort S · Timing: at switchover · Depends on: SEO-B-06; visible UI follows DESIGN.md and WU architecture
  - Verify: raw/rendered outline and readable About/Contact text; future owner QA at all six tiers and reduced motion. No hidden keyword-only H1.
  - Also helps: `VEC`, `GEO`, `AIO`

- **[SEO-B-20] Visible local context, consistent NAP and one business-email destination**
  - Current state: home/offer name no location; footer has no NAP; About CTA uses Gmail instead of configured `kontakt@nulocake.pl` (`o-mnie.astro:60`; `contact.ts:3–15`; GW-F12/15). Service area is unknown.
  - Recommendation: Draft H2's truthful home locality/maker sentence and config-generated footer NAP; name Krzyszkowice, **gmina Myślenice**, not premises in Kraków/Myślenice town. Keep full Contact facts; use `CONTACT_LINKS.email` on About and verify the monitored inbox. Don't rely on the docked footer alone for locality.
  - Why: local relevance currently has little visible context; conflicting destinations can lose enquiries. Shared facts support agreement across site/profile/schema (S2-02, S2-06–09).
  - Impact H · Effort S · Timing: at switchover · Depends on: owner address-publication permission/inbox confirmation, SEO-B-14 shared config
  - Verify: visible main locality and consistent email/tel/NAP; compare actual profile; future QA accounts for taller dock/natural window scrolling, not a covering fixed bar.
  - Also helps: `ENT`, `AIO`, `GEO`, `CIT`; supplies SEO-B-14's visible-NAP prerequisite

- **[SEO-B-21] Attribute testimonials and stop assigning an unsupported five-star rating**
  - Current state: 11 quotes have only name/text (`homeTestimonials.ts`); each gets five stars (`index.astro:125–131`), no source/date/rating/verification method. This does not prove fake quotes, but does not substantiate 5/5 ratings either.
  - Recommendation: obtain provenance/permission; store source/date/permalink and actual numeric rating only where real; label private messages honestly and remove stars for unrated messages. Disclose actual selection/authenticity checks beside the carousel (Draft L2), not an invented average/“verified purchase” badge.
  - Why: traceable reviews support trust; unsupported stars/verification risk misleading presentation and Polish consumer-review transparency requirements (S2-10–12). No self-serving review schema (already SEO-B-14).
  - Impact H · Effort S–M · Timing: remove unsupported stars at switchover; provenance after input · Depends on: **Needs owner input** (records/permissions)
  - Verify: each quote traceable to a public source or authorized private record; displayed rating/selection wording true.
  - Also helps: `CIT`, `GEO`, `ENT`

- **[SEO-B-22] Publish the privacy notice for the existing enquiry and image-upload flow**
  - Current state: no privacy route/link/form notice (`ContactForm.astro:126–167`). Data goes to Formspark, files first to Cloudinary (`contactSubmission.ts:46–93`); files can remain if later submission fails. Public-by-link warning already exists; account retention/transfers/controller identity are unverified.
  - Recommendation: `/polityka-prywatnosci/`, linked notice by submit/upload, real controller/purposes/bases/processors/transfers/retention/rights; review DPAs/settings/deletion of orphan uploads and expired enquiries (Draft P2). Keep upload warning/click-to-load map, improve transfer notice. No unnecessary blanket “RODO consent” for necessary enquiry handling.
  - Why: personal data is collected now whether or not analytics exists. This is privacy/trust/conversion readiness, **not a direct ranking factor** or legal certification (S2-14–18, S2-23–24).
  - Impact H · Effort M · Timing: at switchover · Depends on: **Needs owner input** (legal identity, actual processing/retention, competent review)
  - Verify: notice before send/upload, records match accounts, owner-approved deletion process including orphan files. No real enquiry/deletion test performed here.
  - Also helps: `ENT`; optional measurement consent is separately SEO-A-12

*Advanced*

- **[SEO-A-07] Verify and complete the Google Business Profile and link its actual place**
  - Current state: no configured profile/place ID; searches did not confirm a profile, **not proof of absence**. Map embeds an address query (`contact.ts:14`); access/category/signage/pickup/delivery/hours are unknown.
  - Recommendation: find/claim one actual profile before creating another; apply Draft L2's eligibility/address model, most-specific available PL cake category (“Cukiernia” candidate; verify live selector), correct NAP/pin/services/photos/website/action link. GBP taxonomy is not schema.org `Bakery`. Embed verified business place, retaining click-to-load; no guessed geo/hours.
  - Why: relevance, distance and prominence drive Maps/local discovery. Service-area status means actual visits/delivery, not desired customers' towns (S2-06–09, S2-13).
  - Impact H · Effort M · Timing: before/at switchover if eligible, complete after access · Depends on: **Needs owner input**, SEO-B-20; feeds existing SEO-A-03
  - Verify: actual profile/admin/Maps place in Krzyszkowice **gmina Myślenice**; accurate category/name/pin/actions; no exposed private home or fake 24/7 hours. Admin verification was not possible here.
  - Also helps: `AIO`, `ENT`, `GEO`, `CIT`

- **[SEO-A-08] Give the gallery visible context and connect the content journey**
  - Current state: Gallery has zero visible main-text words and no contextual offer/enquiry link (`galeria.astro:81–128`; SEO1-F03). Other routes have real nav/CTAs; not orphan pages. Alt/discovery fixes already SEO-B-15/SEO-C-02.
  - Recommendation: Draft H2's visible local intro, selected factual captions and “Smaki, porcje i cennik tortów” / “Zapytaj o podobny projekt” links from shared image config. Use contextual anchors across offer/gallery/About/Contact, normal route links until SEO-A-06 supports section landing; no invented project details.
  - Why: context and next steps help customers and image relevance; meaningful internal links connect answers (S2-03–04). No arbitrary minimum-word-count or “thin-content penalty” assertion.
  - Impact H · Effort M · Timing: after launch, or with H1 if simple · Depends on: SEO-B-15/19; SEO-A-06 only for deep links
  - Verify: visible main intro/captions/links, no caption text only in JSON/hover/duplicate copies; future responsive QA recalculates gallery-stage height.
  - Also helps: `VEC`, `GEO`, `CIT`, `AIO`

- **[SEO-A-09] Answer purchase-blocking questions in a factual offer FAQ**
  - Current state: useful price/size/flavour/ordering text, but no lead time, pickup policy/hours, delivery/fees, reservation/payment/change rules. Price is “20 zł za porcję” with decoration-dependent final price; billing for portion ranges unknown (`oferta.astro:99–103,145–169`; GW-F15).
  - Recommendation: Draft F2's factual HTML FAQ plus owner answers; Contact is canonical for pickup/delivery. Keep price without “od”; no complete totals extrapolated from guest/diameter ranges; distinguish enquiry from reservation. Natural-height/details content, not repeated vague FAQs per town.
  - Why: decision answers reduce enquiry friction and cover commercial intent; visible FAQ is useful without a FAQ rich-result promise (S2-02–03; existing area 1 decision).
  - Impact H · Effort M · Timing: after owner input, core logistics ideally at switchover · Depends on: **Needs owner input** (GW 1–3, reservation/payment rules); SEO-A-06 for anchors
  - Verify: one current answer per policy; no placeholders, invented response time, availability, “od” or automatic booking claims.
  - Also helps: `GEO`, `AIO`, `CIT`, `VEC`

- **[SEO-A-10] Build evidenced occasion coverage, not near-duplicate town landing pages**
  - Current state: occasions mainly in photos/alts/reviews. Photos support chrzest/roczek/children's/adult birthdays, not communion/wedding. Bento/cupcakes are brief leads, not confirmed catalogue data (GW-F14/15; `design/content/offer.md`).
  - Recommendation: owner-confirmed occasion hub on Offer and gallery groups first; then distinct evidence-ready chrzest/roczek/children's/adult birthday pages. Conditional M2 titles/routes below; wedding/communion/bento only with confirmed product, genuine examples and unique decision answers. Home owns broad local intent; Offer operational facts. No required batch of seven pages.
  - Why: distinct useful occasion content can meet different customer decisions; town/type substitutions in repeated copy risk doorway abuse (S2-03, S2-05).
  - Impact H · Effort M–L · Timing: after launch, one justified page at a time · Depends on: **Needs owner input**, SEO-A-08/09/11
  - Verify: real evidence, distinct purpose/title/H1, contextual links; no empty routes/fake cakes/town matrices; update map/sitemap/canonicals only when routes go live.
  - Also helps: `AIO`, `GEO`, `VEC`, `CIT`

- **[SEO-A-11] Publish approved ingredients, allergen and dietary-limit information**
  - Current state: eight compositions name creams/additions, not full ingredients/allergens/cross-contact (`cakeFlavors.ts:47–120`); no validated gluten/lactose/sugar-free capability. A first-birthday cake is not proof of dietary suitability.
  - Recommendation: owner checks recipes/supplier labels/decorations/production with competent food-safety expertise; publish approved fields beside flavours and dietary-limits passage, and actual order information before purchase/at handover as applicable. Draft F2's interim caution is not final disclosure. No invented allergen matrix or allergy-free promise.
  - Why: a material safety/selection question and potentially required food information, not permission to overclaim for keywords (S2-25); exact legal application requires review.
  - Impact H · Effort M · Timing: promptly; before dietary claims · Depends on: **Needs owner input** (GW question 6; validated recipes/process)
  - Verify: information matches actual ingredients/suppliers, separates intentional allergens and assessed cross-contact, accessible without image OCR/social-only answers.
  - Also helps: `GEO`, `AIO`, `CIT` (prevents unsafe diet attribution)

- **[SEO-A-12] Choose minimal analytics with genuine opt-in and working withdrawal**
  - Current state: no analytics/consent infrastructure. This is an unmeasured funnel, **not evidence of unlawful GA tracking**. Map waits for click; fonts already SEO-A-01. A banner is not required merely as decoration.
  - Recommendation: if GA4 chosen, Draft P2 Basic Consent Mode: tags blocked until analytics grant; equally available reject/preferences/withdrawal, versioned choice, no ad stack/Signals/remarketing/replay by default, no denied-state pings or replay of pre-consent history. Assess any “cookieless” alternative on actual processing. Form independent of analytics consent.
  - Why: useful measurement requires proportionate transparent collection; consent API alone is not valid consent (S2-14–18).
  - Impact M · Effort M · Timing: after launch, before optional analytics loads · Depends on: **Needs owner input** (tool/retention/legal approval), SEO-B-22
  - Verify: future Network/storage/Tag Assistant checks initial/reject/accept/withdrawal/return; no analytics before grant/on reject. Specified, not executed.
  - Also helps: `CIT`, `GEO`, `AIO`

- **[SEO-A-13] Measure real enquiry success, channel clicks and ClientRouter page views correctly**
  - Current state: no instrumentation. `contact:email-submit` is pre-send/cancellable and contains personal data (`ContactForm.astro:619–625`); acknowledged success follows awaited response (`:644–662`). Chat URLs may contain user text; ClientRouter avoids full reloads.
  - Recommendation: Draft A2 single lifecycle-aware module; one manual `page_view` per completed `astro:page-load`/Back/Forward, no auto/history duplicates (`send_page_view:false` plus enhanced history off). `generate_lead` only on acknowledged success; phone/email/chat clicks secondary proxies. No raw query/form/image/event-detail payload.
  - Why: attempted sends, click-only actions and duplicated SPA views distort conversion/source decisions; enquiry is not a booked order (S2-19–22).
  - Impact H · Effort M · Timing: after launch with analytics · Depends on: SEO-A-12, existing abort/unmount discipline
  - Verify: future DebugView/network: one view per route entry, zero success on error/cancel, one on acknowledged send; no PII/`?text=` leakage or snap/carousel page views. No real submission/test run.
  - Also helps: `CIT` (AI referrers/approved UTMs), `GEO`, `AIO`; GSC/BWT remains SEO-B-11

- **[SEO-A-14] Establish neutral review requests and an accountable response process**
  - Current state: quotes exist, but no verified review-link/request/reply process in repo; owner operations/profile access unknown. Do not label this “no reviews”.
  - Recommendation: all genuine eligible customers may receive actual profile link/QR after completed orders; Draft L2 neutral wording. No satisfaction gating, prescribed keywords/5 stars, incentives or staff/family campaigns; never repost private messages as Google reviews. Reply without disclosing order/health details; record provenance for selected website quotes.
  - Why: genuine reviews can support local prominence/trust; Google bans manipulation/selectively soliciting positive feedback (S2-09–12).
  - Impact H · Effort S setup / ongoing · Timing: after launch/profile verification · Depends on: **Needs owner input**, SEO-A-07; display is SEO-B-21
  - Verify: review link opens correct place; request distribution/wording and public replies are compliant; no artificial rating quota.
  - Also helps: `CIT`, `AIO`, `GEO`, `ENT`

- **[SEO-A-15] Strengthen the maker/workshop story with verifiable first-hand proof**
  - Current state: authentic story/portrait/Sanepid assertion exist (`o-mnie.astro:29–40,70–79`); home story lacks maker/location. Surname, qualifications, years and process/workshop images unconfirmed; not independently certified.
  - Recommendation: retain first-person story, add approved location and original process/workshop/project evidence; genuine training/experience only if supplied. Connect About → gallery → offer. No invented team/years/“Sanepid-certified” badge or unredacted documents; respect photo rights/hero-origin question (SEO-B-15).
  - Why: first-hand proof differentiates an artisan service and helps customers assess trust; E-E-A-T is not a single score/schema switch (S2-03).
  - Impact M · Effort M · Timing: after launch · Depends on: **Needs owner input** (facts/photos/rights); ENT owns Person modelling
  - Verify: each new claim/photo has a source/permission; no customer identity/health exposure or fake credentials.
  - Also helps: `ENT`, `CIT`, `GEO`, `AIO`

*Complete (optimal)*

- **[SEO-C-15] Maintain a small, accurate set of useful Polish business/event listings**
  - Current state: no confirmed owner listing inventory; searches do not establish absence. Actual regional category surfaces include Panorama Firm, BiznesFinder and Wesele z klasą (S2-26–27).
  - Recommendation: Draft L2 register: find/claim/correct before adding; consistent real name/public-permitted NAP/category/canonical website/approved description. Existing social accounts first, a few useful directories; wedding portals only if that offer is real. Evaluate other map-provider listing routes/eligibility (Bing Places, Apple's current business listing product) before submitting; no assumed availability/duplicate profiles.
  - Why: accurate relevant listings support discovery/corroboration; bulk low-quality citation packages/paid ranking links do not create real demand (S2-05–09).
  - Impact M · Effort M / ongoing · Timing: after launch · Depends on: SEO-B-20, SEO-A-07, ENT identity; **Needs owner input** (accounts/details)
  - Verify: dated register/public accuracy/qualified referrals; no guessed NIP/REGON, private address, bulk directory spend or WordPress URL inventory.
  - Also helps: `ENT`, `CIT`, `GEO`

- **[SEO-C-16] Earn relevant local links through real collaborations and stories**
  - Current state: no confirmed partner/media relationships supplied; real local maker coverage found, not Nulo Cake coverage; no complete backlink account/access.
  - Recommendation: ask owner about actual venue/photographer/planner collaborations; seek accurate supplier/project credits with photo rights and a relevant destination. Pitch a genuine maker/workshop/community story to suitable local media (S2-28), not fabricated “best cakes” listicles. Paid placements disclosed/qualified, not purchased ranking links.
  - Why: real partnerships/editorial links create referrals and prominence; Google includes links in local prominence and prohibits schemes (S2-05, S2-09).
  - Impact M · Effort M–L / ongoing · Timing: after launch · Depends on: owner relationships/rights, SEO-A-08/10/15 destinations
  - Verify: actual accurate page/credit and sponsorship qualification, real referral enquiries; no guaranteed placement/rank/AI citation claim.
  - Also helps: `CIT`, `ENT`, `GEO`

- **[SEO-C-17] Turn the studio's portioning and care instructions into useful HTML guides**
  - Current state: useful semantic size table, no cutting/transport/storage guide; a testimonial mentions a cutting instruction (`homeTestimonials.ts:16`). Portion convention/cold-chain/duration/tiered handling unverified.
  - Recommendation: maker-approved illustrated cutting guide and product-specific transport/storage instructions at D1 v2 anchors; printable format additional, not PDF-only. Use the existing size source; no duplicate conflicting table or forced standalone guide unless substantial.
  - Why: practical first-hand advice helps planning and aftercare; earns useful informational discovery without generic recipe sprawl (S2-03).
  - Impact M · Effort M · Timing: after launch · Depends on: **Needs owner input** (actual instructions/portion convention), SEO-A-11 safety limits
  - Verify: maker sign-off, original illustrations; no invented temperature/days/weight/30-person diameter or final 20 zł × guest-count total.
  - Also helps: `VEC`, `GEO`, `AIO`, `CIT`

- **[SEO-C-18] Monitor qualified local enquiries and keep content/profile facts current**
  - Current state: no documented dashboard/editorial owner; analytics/sales workflow unknown. A static `validThrough` does not change already-deployed HTML when a date passes.
  - Recommendation: monthly GSC intent/page, GBP actions/reviews, consented acknowledged-form and secondary-click dashboard; reconcile with a minimal private qualified/booked-enquiry log. Quarterly/seasonal price/FAQ/allergen/hours/listing review and evidence-led page releases. Schedule actual seasonal rebuild/removal (SEO-B-17), no automatic year rollover.
  - Why: optimize real business outcomes, not duplicate click/AI attribution guesses; maintenance prevents stale commercial promises (S2-09, S2-19–22).
  - Impact M · Effort S setup / ongoing · Timing: after launch · Depends on: SEO-B-11, SEO-A-07/12/13, owner capacity/workflow
  - Verify: dated review/dashboard; denied-consent traffic not treated as zero leads, click proxies not summed as unique customers; expired offer actually changed in deployed HTML. Technical crawl checks already SEO-C-14; AI panel stays GEO/AIO/CIT.
  - Also helps: `AIO`, `GEO`, `CIT`, `ENT`

**Shared facts** (all checked 2026-11-30; code/build review and cited official search extracts)
- **SEO2-F01 Resumption:** only an incomplete area 2 checklist, no substantive findings/drafts, was present on save recheck; this remains the single area 2 block. Prior numbering B-17/A-06/C-14 retained. Analysis artifact: `seo2-content-local.md`. No rebuild/tests/implementation or real form submission.
- **SEO2-F02 On-page:** reuse GW-F04/08/10/14/15 and SEO1-F03: metadata exists but has no locality; home/offer lack location; gallery main image-only. Gallery metadata's wedding claim is not supported by its actual 16 photos. Short About/Contact pages already serve a useful distinct intent.
- **SEO2-F03 Review stars:** `index.astro:125–131` draws five icons per quote; `homeTestimonials.ts` stores no numeric rating/source/date. Source/permission needed; neither “fake” nor “Google reviews” established.
- **SEO2-F04 Privacy:** no privacy route/link/analytics/CMP found. Formspark/Cloudinary receive data on submit; map only after click. Fonts connect at load (SEO-A-01 already owns self-hosting). Map click is not automatic proof of valid consent for all possible downstream uses.
- **SEO2-F05 Success hook:** `contact:email-submit` (`contactEnquiry.ts:20`; `ContactForm.astro:619–625`) is pre-send/cancellable and contains personal data; success only after await at `:644–662`. Do not forward draft/text or call the pre-send hook a lead.
- **SEO2-F06 URLs/lifecycle:** `contactEnquiry.ts:82–99` builds WhatsApp/Telegram URLs with enquiry text; automatic outbound tracking may leak it. Telegram without recipient yields `null`/unavailable handling, not a proven broken direct contact link. Existing form/map cleanups are swap-safe; new measurement must preserve abort/unmount discipline.
- **SEO2-F07 Files:** uploads occur before Formspark; reset/revoking local object URLs does not delete remote Cloudinary assets. Existing public-by-link tooltip is helpful. Accounts, DPAs, regions, retention and orphan cleanup unverified.
- **SEO2-F08 Local profile:** no confirmed profile URL/place ID/admin access. Bounded Maps search returned no confirmed Nulo Cake place and an unrelated Wieliczka-Krzyszkowice result: not proof GBP is absent or the existing geocode is wrong. Distinguish Krzyszkowice **gmina Myślenice**.
- **SEO2-F09 Design:** current DESIGN.md/code use Kaushan Script and Source Sans 3, not AGENTS' stale Epilogue/Manrope parenthetical. UI drafts use actual tokens, six canonical tiers and existing WU/natural-window-scroll/dock constraints.
- **SEO2-F10 Seasonal:** `oferta.astro:227–235` constrains desktop seasonal height; HTML addition must grow naturally. Static `validThrough` requires an actual rebuild/deploy/removal action. No year is established by the poster; December 15 order closing differs from December 23 pickup ending.
- **SEO2-F11 Scope:** no WordPress content/URL inventory/copying/mapping/redirects recommended. Current business-fact accuracy on real profiles/directories is in scope; historic-link recovery is not. Site price remains **20 zł za porcję**, not “od”.
- **SEO2-F12 Audit-file integrity:** read-only final inspection found one area 2 block, no duplicate finding definitions, complete checklist marks and no non-audit unstaged changes. The entire area 0/1 prefix is text-identical to its staged snapshot. No staging/unstaging/commit command was run.

**Sources** (all checked **2026-11-30**; official search-result extracts unless stated; complete scope notes in `seo2-content-local.md` §10; earlier sources reused)
- **S2-01** https://developers.google.com/search/docs/appearance/title-link — unique descriptive concise titles; Google can rewrite/truncate, no fixed display guarantee.
- **S2-02** https://developers.google.com/search/docs/fundamentals/seo-starter-guide — useful organized content, relevant business/location wording; snippets may use body/meta text.
- **S2-03** https://developers.google.com/search/docs/fundamentals/creating-helpful-content — original first-hand people-first content and helpful descriptive headings, no arbitrary page length.
- **S2-04** https://developers.google.com/search/docs/crawling-indexing/links-crawlable — real anchor hrefs and descriptive contextual link text.
- **S2-05** https://developers.google.com/search/docs/essentials/spam-policies — doorway and link-spam restrictions; no near-duplicate town funnel or bought ranking links.
- **S2-06** https://support.google.com/business/answer/3038177?hl=en — real-world identity/eligibility/signage, few specific categories, one profile, precise address; appointment-only businesses should not invent regular hours.
- **S2-07** https://support.google.com/business/answer/9157481?hl=en and https://support.google.com/business/answer/2853879?hl=en — service-area versus hybrid, hide address when not serving customers there.
- **S2-08** https://support.google.com/business/answer/7249669 — most-specific actual available category; GBP taxonomy is not schema.org.
- **S2-09** https://support.google.com/business/answer/7091?hl=en — relevance, distance, prominence/popularity; accurate profile, web links and genuine reviews; no purchasable rank.
- **S2-10** https://support.google.com/business/answer/3474122?hl=en — neutral genuine review link/QR requests and replies; no incentives.
- **S2-11** https://support.google.com/contributionpolicy/answer/7400114 — no fake/conflicted/incentivized reviews, selective positive solicitation or prescribed review content.
- **S2-12** https://uokik.gov.pl/falszywe-opinie-stop and https://uokik.gov.pl/Download/96 — disclose whether/how reviews are verified/selected; no false verification claims.
- **S2-13** https://developers.google.com/maps/documentation/embed/embedding-map — identify actual map place/address/place ID, verify identity rather than guess coordinates/IDs.
- **S2-14** https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A02016R0679-20160504 — RODO notice, lawful basis, minimization/retention, processors/transfers (Arts 5/6/13/28, Chapter V).
- **S2-15** https://eli.gov.pl/api/acts/DU/2024/1221/text.html — PKE Art. 399 storage/access consent and necessary-service exceptions; official page fetched; current article text corroborated through secondary https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/prawo-komunikacji-elektronicznej-22035493/art-399 (version from 2026-11-06), not legal sign-off.
- **S2-16** https://www.uodo.gov.pl/pl/701/4467 — consent not automatically appropriate where another lawful basis applies; no unnecessary blanket enquiry consent.
- **S2-17** https://www.uodo.gov.pl/file/3714 — EDPB consent: voluntary, informed, affirmative, withdrawable; no prechecked/coercive choices.
- **S2-18** https://developers.google.com/tag-platform/security/concepts/consent-mode and https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic — Basic blocks tags until grant; Advanced sends cookieless pings; API does not itself collect consent.
- **S2-19** https://developers.google.com/analytics/devguides/collection/ga4/views — manual views require `send_page_view:false` plus enhanced-history page views off to avoid duplicates.
- **S2-20** https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications — page views per SPA screen, correct referrer and DebugView verification.
- **S2-21** https://docs.astro.build/en/reference/modules/astro-transitions/ — `astro:page-load` covers native and client navigation; current source uses matching cleanup patterns.
- **S2-22** https://support.google.com/analytics/answer/6366371?hl=en and https://support.google.com/analytics/answer/13544947?hl=en — no PII in events/URLs/titles; redaction is best-effort, not safe-design replacement.
- **S2-23** https://formspark.io/legal/dpa/ and https://formspark.io/legal/privacy-policy/ — controller/processor roles and distinct submission/metadata retention; actual owner configuration remains unverified.
- **S2-24** https://cloudinary.com/documentation/client_side_uploading — unsigned uploads and authenticated asset deletion; local UI reset does not delete cloud files.
- **S2-25** https://www.gov.pl/web/wijhars-olsztyn/jakie-obowiazki-informacyjne-wobec-konsumentow-maja-restauratorzy — written ingredients/allergen/producer information for non-prepacked food and distance/takeaway context; competent review needed for exact application.
- **S2-26** https://www.weselezklasa.pl/atrakcje-weselne,42/tort-weselny,20/myslenice/ — actual regional wedding-supplier surface; no Nulo Cake listing/citation established.
- **S2-27** https://panoramafirm.pl/cukiernie_cukiernicze_sklepy/ma%C5%82opolskie,my%C5%9Blenicki,my%C5%9Blenice and https://www.biznesfinder.pl/myslenice-cukiernia-j-r-d-sawiccy-1461229.html — actual local listing examples, candidates not confirmed Nulo Cake listings.
- **S2-28** https://gazeta.myslenice.pl/od-slonego-do-slodkiego-od-pasji-do-biznesu — actual local maker coverage, outreach type not Nulo Cake coverage or guaranteed placement.
- **S2-29** https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/ and https://support.apple.com/guide/business/about-locations-axm993232a60/web — current Apple Business brand/location place-card functions incorporate former Business Connect; no Polish paid-ad claim.
- **S2-30** https://blogs.bing.com/search/2025/10/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research/ — Bing Places moved to `bing.com/forbusiness`, listing management/import; live country/account eligibility needs owner verification.

**Drafts**

**Authoritative long-copy artifact:** `seo2-content-local.md`, §§2–9, dated 2026-11-30: M2 metadata/H1; H2 visible local/NAP/gallery/maker copy, outlines and contextual links; F2 complete factual FAQ and owner-gated logistics/allergens; S2 complete seasonal HTML copy; D1 v2 map; L2 profile/review/outreach sheet; P2 privacy/consent specification with Polish notices; A2 exact event/lifecycle/dashboard contract. All proposed on-page wording is Polish. These replace/extend the corresponding GW working material; do not use GW D1's earlier mappings or unconfirmed “from” pricing. Final writer: use these complete drafts without re-auditing. Appendix-critical M2 and D1 v2 follow in full.

*M2. Titles / meta descriptions / one visible H1, v2 (replaces the current-state metadata inventory as proposed copy).*

No hard character-count guarantee, unsupported best-in-region claims, delivery radius, price “od”, surname or credentials. Google can choose a different title/snippet. Values go into existing `Layout` props and SEO-B-13 preview generation.

| Canonical path | `<title>` | Meta description | Visible H1 |
|---|---|---|---|
| `/` | Torty na zamówienie koło Myślenic — Nulo Cake | Artystyczne torty na zamówienie z pracowni Nulo Cake w Krzyszkowicach, w gminie Myślenice. Poznaj smaki, dekoracje i realizacje. Zapytaj o termin. | Torty na zamówienie w Krzyszkowicach |
| `/oferta/` | Torty: smaki, porcje i cennik — Nulo Cake | Sprawdź smaki tortów, możliwości dekoracji, rozmiary i cenę za porcję w Nulo Cake w Krzyszkowicach koło Myślenic. Zobacz, jak złożyć zamówienie. | Oferta tortów na zamówienie |
| `/galeria/` | Galeria tortów na chrzest i urodziny — Nulo Cake | Zobacz torty na chrzest, roczek oraz urodziny dzieci i dorosłych. Galeria Nulo Cake z Krzyszkowic koło Myślenic: figurki, kwiaty i dekoracje. | Galeria tortów Nulo Cake |
| `/o-mnie/` | Magda i pracownia tortów w Krzyszkowicach — Nulo Cake | Poznaj Magdę, twórczynię Nulo Cake, i historię jej pracowni tortów w Krzyszkowicach, w gminie Myślenice. Smak, dekoracje i indywidualne projekty. | Magda — twórczyni Nulo Cake |
| `/kontakt/` | Kontakt: Nulo Cake, Krzyszkowice koło Myślenic | Nulo Cake: Krzyszkowice 756, 32-445 Krzyszkowice. Zadzwoń: +48 500 268 600, napisz lub wyślij formularz zapytania o tort na zamówienie. | Kontakt z Nulo Cake w Krzyszkowicach |
| `/fonts-preview/` (technical, DEV-only preferred) | Podgląd czcionek — Nulo Cake | Techniczny podgląd krojów pisma i stylów używanych na stronie Nulo Cake. | Podgląd czcionek |
| `/404.html` (planned, actual HTTP 404) | Nie znaleziono strony — Nulo Cake | Tej strony nie ma w serwisie Nulo Cake. Zobacz ofertę tortów na zamówienie, galerię realizacji i dane kontaktowe. | Ups! Tej strony tu nie ma. |
| `/polityka-prywatnosci/` (new utility page) | Polityka prywatności — Nulo Cake | Informacje o przetwarzaniu danych w Nulo Cake: formularz kontaktowy, zdjęcia inspiracji, zewnętrzne usługi i ustawienia prywatności. | Polityka prywatności |

`/fonts-preview/` is not a landing page: exclude from production under SEO-B-05; table copy only for the fallback if retained with `noindex`, no sitemap and no invented reviews. The 404 row **reuses area 1 Draft P1 unchanged**, no canonical, not a new finding. Privacy page is a normal accessible 200 utility page; no required `noindex`. If indexed, add it to the live sitemap/route config; “five pages” is today's initial public set, not a permanent cap.

Conditional future routes (SEO-A-10): **no route until the offering is confirmed and distinct real content exists**. Four photo-supported groups first; wedding/communion/bento have no confirmed product evidence sufficient for publication. Draft descriptions promising projects/size/pricing may be used only once those facts are actually present.

| Conditional path | `<title>` | Meta description | H1 |
|---|---|---|---|
| `/torty-na-chrzest/` | Torty na chrzest koło Myślenic — Nulo Cake | Zobacz realizacje tortów na chrzest z pracowni Nulo Cake w Krzyszkowicach. Poznaj możliwości dekoracji i doboru porcji. Zapytaj o swój termin. | Torty na chrzest z pracowni Nulo Cake |
| `/torty-na-roczek/` | Torty na roczek koło Myślenic — Nulo Cake | Inspiracje na pierwsze urodziny: torty z kokardą, figurkami i motywami dziecięcymi. Zobacz realizacje Nulo Cake z Krzyszkowic i zapytaj o termin. | Torty na roczek — pierwsze urodziny |
| `/torty-urodzinowe-dla-dzieci/` | Torty urodzinowe dla dzieci — Nulo Cake, Krzyszkowice | Zobacz dziecięce torty urodzinowe Nulo Cake: figurki, motywy bajkowe i dekoracje. Pracownia w Krzyszkowicach koło Myślenic. Zapytaj o projekt. | Torty urodzinowe dla dzieci |
| `/torty-urodzinowe/` | Torty urodzinowe dla dorosłych — Nulo Cake | Tort na 18., 20. lub kolejne urodziny? Zobacz realizacje Nulo Cake z Krzyszkowic i porozmawiaj o motywie, smaku i liczbie porcji. | Torty urodzinowe dla dorosłych |
| `/torty-komunijne/` | Torty komunijne koło Myślenic — Nulo Cake | Tort na pierwszą komunię: zobacz projekty Nulo Cake z Krzyszkowic, poznaj możliwości dekoracji i doboru porcji. Zapytaj o dostępność terminu. | Torty na pierwszą komunię |
| `/torty-weselne/` | Torty weselne koło Myślenic — Nulo Cake | Poznaj torty weselne Nulo Cake z Krzyszkowic: realizacje, smaki i dobór porcji. Zapytaj o projekt, wycenę oraz dostępność terminu. | Torty weselne z pracowni Nulo Cake |
| `/bento-cake/` | Bento cake koło Myślenic — Nulo Cake | Poznaj bento cake z pracowni Nulo Cake w Krzyszkowicach: dostępne rozmiary, smaki, dekoracje i ceny. Zapytaj o termin oraz sposób zamówienia. | Bento cake z pracowni Nulo Cake |

*D1 v2. Keyword / intent / fan-out / anchor map (replaces GW D1's URL ownership; preserves A1–A22 for the prompt panel).*

Reuse GW's 65-seed Google Autocomplete evidence: phrase existence, **not measured search volume**. Relative priority/seasonality remain hypotheses until actual regional/first-party data. Workshop geography is known; wider service/delivery areas are not. Canonical URL paths below belong to **https://nulocake.pl**; code derives absolutes from `Astro.site`, internal links use SEO-B-01 helper.

`[P]` means **proposed anchor**, not currently implemented/reliably reachable. `#smaki` exists. Hidden-section routing is already SEO-A-06; **CIT owns the final ID contract**. Anchor suggestions are mapping/draft work, not new competing deep-link findings. Anchor URLs are not separate pages/sitemap entries; publish a real answer before exposing a link.

| ID | Polish primary / secondary query intent | Primary owner now / first release | Conditional expansion / limits |
|---|---|---|---|
| A1 | torty na zamówienie koło Myślenic; torty na zamówienie Myślenice; torty Krzyszkowice — transactional local | `/` hero, supported by `/kontakt/#pracownia` [P] | Home owns broad local; Offer supports operational queries, not a duplicate home. No premises/delivery claim in Kraków or Myślenice town. |
| A2 | torty artystyczne; pracownia tortów artystycznych; tort okolicznościowy — commercial | `/` with maker/offer links | `/o-mnie/` owns maker/process proof, not another broad transaction page. |
| A3 | tort na komunię; tort komunijny; na 20/30/40 osób — seasonal transaction | `/oferta/#okazje` [P] only after offer confirmation | `/torty-komunijne/` only with real projects and communion-specific design/booking/portion answers; current gallery has no communion cake. |
| A4 | tort na chrzest; tort na chrzciny; tort na roczek; pierwsze urodziny — transaction | `/oferta/#okazje` [P], proof `/galeria/` | Distinct `/torty-na-chrzest/` and `/torty-na-roczek/` when evidence-ready. Combined celebration only if offered; no implied sugar-free recipe. |
| A5 | tort urodzinowy dla dziecka; z figurkami; piłkarski; z opłatkiem — transaction | `/oferta/#dekoracje` [P] + `/galeria/` | `/torty-urodzinowe-dla-dzieci/` with actual projects and safe design constraints; no one-line pages per licensed character. |
| A6 | tort urodzinowy dla dorosłych; na 18./20. urodziny — transaction | `/oferta/#okazje` [P] + `/galeria/` | `/torty-urodzinowe/` owns adult celebrations if released; current photos show 20/27/33, specific 18th project still needs evidence. |
| A7 | tort weselny; na wesele; piętrowy; dwupiętrowy; na 50 osób — transaction | `/oferta/#cennik` [P] for confirmed tiered facts; wedding claims owner-gated | `/torty-weselne/` only with real wedding offer/work/capacity/logistics. Tiered does not automatically mean wedding; no 100-person extrapolation. |
| A8 | tort na baby shower; gender reveal; rocznicę ślubu — transaction | `/oferta/#okazje` [P], confirmed occasions only | Examples within hub first; no automatic page per long-tail variant. |
| A9 | figurki z masy cukrowej; wydruk jadalny; opłatek; papier waflowy; drip cake; kwiaty — decoration | `/oferta/#dekoracje` [P] | Gallery supplies actual proof, no copied definition/recipe page per technique. |
| A10 | smaki tortów; pistacja-malina; malina-śmietanka; malinowe rafaello/raffaello; solony karmel; mango-marakuja — selection | `/oferta/#smaki` | Current eight compositions from config; natural spelling, not duplicate keyword-only flavour pages. Recipe intent not the priority. |
| A11 | tort cena za porcję; na zamówienie cena; ile kosztuje tort na 10/20/30/50 osób — price | `/oferta/#cennik` [P] | **20 zł za porcję**, decoration caveat, tiered individual; worked billing totals wait for owner clarification. |
| A12 | tort 20 cm ile porcji; średnica na 15/20/30 osób; piętrowy ile porcji — planning | `/oferta/#cennik` [P]; cutting support `#porcjowanie` [P] | Use actual five ranges; no invented 30-guest diameter, cake weight or exact tier capacity. |
| A13 | jak zamówić tort; z jakim wyprzedzeniem; rezerwacja; tort na jutro — ordering | `/oferta/#jak-zamowic`, `#faq` [P] | Lead time/urgent orders/deposit/confirmation owner-gated; no “od ręki” promise. |
| A14 | odbiór tortu Krzyszkowice; tort z dostawą; Kraków z dowozem — local logistics | `/kontakt/#odbior-dostawa` [P], summary/link from Offer FAQ | Only actual delivery/fee/area claims; one canonical logistics statement, no town doorways. |
| A15 | jak przewieźć, przechowywać, kroić wysoki tort — informational support | `/oferta/#transport-przechowywanie`, `#porcjowanie` [P] | Maker-approved guide; standalone only if substantial, then revise map rather than duplicate full answers. |
| A16 | alergeny w torcie; skład; bez glutenu/laktozy/cukru — safety/eligibility | `/oferta/#alergeny` [P], beside flavours | No diet landing pages/claims without validated capability. State actual limits candidly. |
| A17 | ciasta świąteczne na zamówienie; box ciast; odbiór przed Wigilią — seasonal | `/oferta/#oferta-swiateczna` [P] | Confirm year/current products/prices/dates; cupcakes/gift sets remain gated; no stale active offer. |
| A18 | tort prostokątny; nietypowy kształt — capability | `/oferta/#faq` [P], after confirmation | Relevant occasion/decorations section, not shape × town page matrix. |
| A19 | Nulo Cake opinie; opinie o tortach Nulo Cake — trust | `/#opinie` [P] and actual source review profiles | Transparent selected quotes/source/date/true rating; no invented average or “najwyżej oceniane”. |
| A20 | Nulo Cake; nulo.cake; Magda; telefon — brand navigation | `/` business; `/o-mnie/` maker; `/kontakt/` contact | ENT final identity/model; use Nulo Cake consistently pending sheet, retain real social handles. |
| A21 | pracownia tortów Krzyszkowice; cukiernia Krzyszkowice; koło Myślenic — exact place | `/kontakt/#pracownia` [P] plus home location sentence | Specify gmina Myślenice, not the Wieliczka district; no false branches. |
| A22 | bento cake; tort bento; na ile osób/cena/smaki — product | No current claim; Offer occasion hub only after confirmation | `/bento-cake/` only if distinct real product/size/portions/price/examples. Ø12 cake and content brief do not prove bento. |

**Shared fan-out**: apply to all live core occasions (A3–A7, A22); a useful unique page answers its own differences and links to shared canonical facts.

| Sub-question | Canonical answer target | Current evidence / gap | Occasion-page use |
|---|---|---|---|
| Ile kosztuje i co zmienia cenę? | `/oferta/#cennik` [P] | Partial: 20 zł/porcja + decoration caveat; tiered individual | Confirmed occasion-specific difference + link, no invented total. |
| Jaka średnica/ile porcji dla N gości? | `/oferta/#cennik` [P] | Five single-tier ranges, tiered 25+/50+; no exact 30/40/100-guest construction | Supported example, not extrapolated/duplicated table. |
| Jakie smaki i skład? | `/oferta/#smaki`, `#alergeny` [P] | Eight compositions; full ingredient/allergen info missing | Link actual compositions/approved product information. |
| Jakie motywy/dekoracje? | Real occasion page when live; `/oferta/#dekoracje` [P]; `/galeria/` | Techniques/real christening/roczek/birthday images; no wedding/communion examples | Original projects/maker notes, no stock/mislabelled cakes. |
| Kiedy zamówić i jak rezerwować? | `/oferta/#jak-zamowic`, `#faq` [P] | Three steps; lead time/deposit/reservation conditions missing | Confirmed seasonal/complexity rules, no invented calendar availability. |
| Gdzie/kiedy odbiór, czy dowóz/za ile? | `/kontakt/#odbior-dostawa` [P] | Address only; Christmas pickup not permanent policy | Truthful short summary and logistics link. |
| Czy obsługujesz moją miejscowość? | `/kontakt/#odbior-dostawa` [P] | Service area unconfirmed | Distinguish travelling customers from actual delivery area; no stuffing. |
| Czy odpowiedni przy alergii/diecie? | `/oferta/#alergeny` [P] | Validated information missing | Actual capability/limitations, not flavour-name inference. |
| Jak przewieźć/przechować/pokroić? | `/oferta/#transport-przechowywanie`, `#porcjowanie` [P] | No guide; one review mentions instruction | Approved product-specific guidance, original images. |
| Kto piecze/jakie warunki? | `/o-mnie/` | Magda/portrait/Sanepid statement present | Contextual link, genuine additional proof only. |
| Czy realne realizacje/opinie? | `/galeria/`, `/#opinie` [P], source profiles | Photos present, textual context/source attribution missing | Relevant project/original source, no fake score. |
| Jak wysłać zapytanie? | `/kontakt/#contact-form` (existing form ID) | Form/chats/phone/email; About email inconsistent | Clear next step, enquiry is not reservation. |

**Occasion-specific fan-out** (questions to answer, not invented facts):

| Occasion | Unique sub-questions / evidence needed | Intended route/anchor |
|---|---|---|
| Komunia | Real communion motifs/cakes; 20/30/40-guest sizing; rectangular option; May cutoff; venue handover | Initially Offer hub; later `/torty-komunijne/#realizacje`, `#pytania` [P], linked shared price/logistics |
| Chrzest | Actual teddy/feather projects; combined chrzest+roczek if offered; inscriptions/portions | `/torty-na-chrzest/#realizacje`, `#pytania` [P]; current files 1-1, 1-4, 2-1 |
| Roczek | First-birthday themes; serving adults versus baby food requirements; no implied sugar-free recipe | `/torty-na-roczek/#realizacje`, `#pytania` [P]; current files 3-2, 4-1, 4-4 |
| Children's birthdays | Real theme/figure examples; personalization limits; maker-approved non-edible/removable decoration guidance | `/torty-urodzinowe-dla-dzieci/#realizacje`, `#pytania` [P]; files 1-2, 1-3, 2-3, 2-4 plus football |
| Adult birthdays | Interest designs/age inscriptions; actual portion/decoration examples without identities | `/torty-urodzinowe/#realizacje`, `#pytania` [P]; files 3-3, 3-4, 4-2 |
| Wedding/tiered | Actual wedding work; supported construction/capacity; tasting if real; delivery/assembly/refrigeration/stand/reservation terms | `/torty-weselne/#realizacje`, `#pytania` [P] only if confirmed; otherwise actual tiered facts on Offer |
| Bento | Is it offered/what this studio means by it; exact size/servings/price/flavours; cupcake set if real | `/bento-cake/#rozmiary-ceny`, `#pytania` [P] only if true |
| Christmas | Current year/products/sizes/prices/allergens, December 15 closing, December 23 pickup place/time | `/oferta/#oferta-swiateczna` [P], not evergreen occasion copy |

**Candidate anchor contract for CIT**: home `#opinie`; Offer `#smaki`, `#dekoracje`, `#cennik`, `#okazje`, `#oferta-swiateczna`, `#jak-zamowic`, `#faq`, `#alergeny`, `#transport-przechowywanie`, `#porcjowanie`; Contact `#pracownia`, `#odbior-dostawa`, existing `#contact-form`. IDs can identify subsections within a snap section. Preserve working internal new-site aliases where useful; no WordPress compatibility work.

**Contextual fan-out anchors**: home “Sprawdź smaki, porcje i ceny” → `/oferta/`; gallery “Smaki, porcje i cennik tortów” → Offer and “Zapytaj o podobny projekt” → Contact; About “Sprawdź dostępne smaki” → Offer flavours; Contact “Zobacz smaki i dobierz liczbę porcji” → Offer. No internal UTM tags. Normal route links until reliable section landing ships.

*S2. Seasonal Polish HTML copy — extension of SEO-B-17, not a new finding.*

**Needs owner input before use:** current year/products/prices/deadline/pickup hours. `[ROK]` is not publishable. Source is GW D3's poster transcription, not a verified 2026 offer.

### Oferta świąteczna Nulo Cake — Boże Narodzenie [ROK]

> Ciasta świąteczne na zamówienie z odbiorem w Krzyszkowicach 756.

| Produkt | Wielkość | Cena |
|---|---|---|
| Box trzech ciast: seromakowiec na kruchym spodzie, orzechowiec z konfiturą porzeczkową, rolada piernikowa z kremem Lotus i frużeliną wiśniową | Każde ciasto 10 × 20 cm | 160 zł za box |
| Seromakowiec lub orzechowiec — cała blacha | 20 × 30 cm | 160 zł |
| Seromakowiec lub orzechowiec — połowa blachy | Połowa blachy | 80 zł |
| Sernik nowojorski z curdem pomarańczowym lub ganachem czekoladowym | Średnica 24 cm | 170 zł |
| Miodownik z kremem z kwaśnej śmietany | Średnica 18 cm | 180 zł |

> Każde ciasto wykończę delikatną świąteczną dekoracją. Zamówienia przyjmuję do **15 grudnia [ROK]**. Odbiór zamówień: **23 grudnia [ROK], Krzyszkowice 756**. Zamów telefonicznie pod **500 268 600** albo w wiadomości prywatnej na Facebooku lub Instagramie.

Use existing config/social links, owner-approved product information, area 1's shortened poster alt, `.panel`/body typography and natural growing section. On a static site **schedule an actual rebuild/deploy or owner removal**: order closing is December 15, pickup ends December 23, no automatic rollover to next year. If retained between those dates and true: “Zapisy na tę ofertę zostały zakończone. Odbiór potwierdzonych zamówień: 23 grudnia [ROK].” Remove active-order CTA after closing; remove/clearly historicize after the approved end. Do not assume `validThrough` mutates deployed HTML.

**Open questions for the owner** (Polish; reuse/extend GW and area 1 questions, do not treat missing answers as permission to invent facts)
1. **Profile/address (SEO-A-07; extends SEO1 question 4):** Czy istnieje Profil Firmy Nulo Cake w Google? Podaj jego link i osobę z dostępem właściciela. Czy klienci są obsługiwani pod adresem pracowni, czy odbierają tam torty, czy jest stałe oznakowanie i kiedy ktoś jest dostępny dla klientów? Czy adres Krzyszkowice 756 może być powielony w stopce i katalogach, czy wymaga ochrony jako adres prywatny?
2. **Contact/controller (SEO-B-20/22):** Czy `kontakt@nulocake.pl` jest działającą, regularnie sprawdzaną skrzynką do wszystkich zapytań? Czy adres Gmail na „O mnie” mamy zastąpić tą skrzynką? Jaka jest pełna tożsamość i kontakt administratora danych, które muszą znaleźć się w polityce prywatności (nie tylko nazwa marki)?
3. **Price (SEO-A-09; existing GW question 3):** Jak dokładnie naliczasz cenę przy zakresach 8–10 lub 20–22 porcje: za zamówioną liczbę porcji czy za określony rozmiar? Co obejmuje 20 zł za porcję i jakie dekoracje/konstrukcje zmieniają cenę? Do potwierdzenia na stronie pozostaje obecne „20 zł za porcję”, bez dopisywania „od”.
4. **Ordering/logistics (SEO-A-09; GW questions 1–2):** Jakie jest minimalne i zalecane wyprzedzenie dla tortu zwykłego, piętrowego, weselnego i sezonowego? Czy przyjmujesz pilne zamówienia? Gdzie i kiedy odbywa się odbiór? Czy dowozisz, do jakich miejscowości, za jaką opłatą i czy montujesz tort na sali? Kiedy termin jest zarezerwowany; czy jest zadatek, jakie potwierdzenie i zasady zmian/odwołania?
5. **Offer scope (SEO-A-10; GW questions 4–5/7):** Które okazje i produkty rzeczywiście przyjmujesz obecnie: chrzest, roczek, urodziny dzieci/dorosłych, komunia, wesele, baby shower, gender reveal, bento, babeczki, zestawy prezentowe, torty prostokątne? Dla bento podaj rozmiar, porcje, cenę i smaki; dla wesel/komunii — autentyczne przykłady i zakres obsługi. Które grupy są priorytetem przy Twoich możliwościach produkcyjnych?
6. **Ingredients/safety (SEO-A-11; GW question 6):** Jakie są pełne składniki i alergeny każdej kompozycji oraz dekoracji, z uwzględnieniem etykiet dostawców? Jak oceniasz kontakt krzyżowy? Jakich wymagań dietetycznych możesz bezpiecznie podjąć się spełnić, a jakich nie? Kto zatwierdzi tę informację i jej aktualizacje?
7. **Portions/care (SEO-C-17):** Jaka wielkość kawałka i sposób krojenia stoją za tabelą porcji? Czy możesz udostępnić rzeczywistą instrukcję krojenia oraz zatwierdzone zasady transportu, temperatury i czasu przechowywania dla różnych tortów/dekoracji? Czy materiały mogą być opublikowane jako tekst i własne zdjęcia?
8. **Reviews (SEO-B-21/A-14; GW question 9):** Skąd pochodzi każda z 11 opinii, kiedy została napisana i czy rzeczywiście zawierała ocenę 5/5? Czy masz link publiczny lub zgodę na publikację wiadomości prywatnej? Jak sprawdzasz autentyczność i wybierasz cytaty? Czy i jak prosisz klientów o opinie oraz odpowiadasz na nie?
9. **Seasonal (SEO-B-17; SEO1 question 5):** Którego roku dotyczy plakat i czy wszystkie produkty/ceny/termin 15.12/odbiór 23.12 są nadal aktualne? Jakie są godziny odbioru i informacje o składzie/alergenach? Kto zamknie zapisy 15 grudnia i opublikuje zmianę/usunięcie po odbiorach (zaplanowane wdrożenie, nie sam zapis daty w konfiguracji)?
10. **Maker proof (SEO-A-15; GW hero question 8):** Które prawdziwe zdjęcia pracowni/procesu/projektów oraz ewentualne szkolenia i doświadczenie chcesz opublikować? Czy masz do nich prawa/zgody, a tort na hero jest Twoją realizacją? Czy obecne zdanie o wymaganiach sanitarnych i kontroli sanepidu pozostaje aktualne?
11. **Processing/measurement (SEO-B-22/A-12/A-13):** Kto zarządza Formspark, Cloudinary, hostingiem i skrzynką; jakie są rzeczywiste ustawienia retencji/usuwania, umowy powierzenia i transfery danych? Jak usuwane są osierocone zdjęcia i stare zapytania? Czy chcesz GA4 po zgodzie, inną minimalną analitykę czy na początek tylko GSC/GBP i prywatny rejestr zapytań? Kto zatwierdzi politykę/zgody i będzie kontrolował realny odbiór zapytań?
12. **Listings/partnerships (SEO-C-15/16/18):** Jakie profile/katalogi już masz i kto ma dostęp? Z jakimi salami, fotografami lub organizatorami faktycznie współpracowałaś i jakie publikacje można potwierdzić? Czy masz budżet na portale i sposób oceny jakości zapytań/rezerwacji?

**Not recommended**
- WordPress URL/content/media inventory, recovery, mapping or compatibility redirects: out of scope by final owner decision; real 404s remain required.
- Bulk pages per town, occasion × town matrices, copied generic occasion pages, empty routes or rewriting the same FAQ on every page; publish only useful evidenced content (SEO-A-10).
- Inferring delivery/service area, fixed lead times, hours, bento, wedding capacity, dietary capability or cake weights from photos/briefs/testimonials.
- Replacing the current price by “od 20 zł”, promising a final total from guest count or inventing a per-kilogram conversion; keep existing price and owner question.
- Hidden keyword headings/locality/synonym lists; arbitrary “minimum words” or “multiple H1 penalty” claims; meta keywords/hreflang/AMP already rejected in area 1.
- FAQ/HowTo rich-result promises or self-serving review stars in JSON-LD: existing area 1 decisions; useful visible FAQ/reviews remain worthwhile without those features.
- Automatic 5/5 for quotes, fake/incentivized/conflicted reviews, satisfaction gating, prescribed keywords, synthetic “best cakes” lists, ranking-link purchases or fabricated partnerships.
- Calling a geocode the verified GBP; guessing category IDs/place IDs/coordinates or showing a private home to satisfy schema/profile aesthetics.
- Mandatory consent wall/blanket “zgadzam się na RODO” to ask about a cake; treating a banner, consent API, click-to-load button or “cookieless” vendor label as a compliance certificate.
- Advanced denied-state pings, advertising stack/session replay by default, sending form fields/upload URLs/chat text to analytics, counting pre-send events or chat/tel clicks as completed orders.
- Auto-enhanced history page views plus manual Astro views, internal UTM tags, page views per snap section/flavour, or replaying pre-consent browsing history.
- A `validThrough` field without a real static-site deployment/removal task, rolling the Christmas year forward automatically, or seasonal image-only answers.

**Leads**
- **Already-run `GW` (area 0):** Draft D1 v2 above supersedes D1 URL ownership and preserves A1–A22 for the prompt panel. Keep existing Autocomplete evidence/limitations; no repeat keyword/panel research needed. Business answer key must retain 20 zł/porcja, not “from”, and gated services.
- **Already-run `SEO` (area 1), SEO-B-17:** use Draft S2's owner-gated Polish HTML copy and distinguish December 15 order closing from December 23 pickup. Static expiry requires scheduled build/deploy or explicit owner removal; let the desktop seasonal section grow (`oferta.astro:227–235`). Clarification, not another finding.
- **Already-run `SEO` (area 1), SEO-B-14/SEO-A-03:** SEO-B-20 supplies visible NAP, but public-address permission/GBP eligibility is unresolved; don't replicate private premises just to complete markup. SEO-A-07 will supply actual place link/geo/hours; no guessed values.
- **Already-run `SEO` (area 1), SEO-B-04/B-02/C-03:** the five-page sitemap/metadata fixture is the initial set, not a permanent maximum; add indexable privacy page under SEO-B-22 and only later real released occasion routes. No technical duplicate issue, just an expanded route set.
- **Already-run `SEO` (area 1), SEO-B-13:** use M2 titles/descriptions for previews; gallery no unsupported wedding claim. About email inconsistency and heading leads are closed by SEO-B-20/B-19.
- `GEO`: use Draft F2/H2/S2 and current single-source facts; no unconfirmed diet/delivery/year. SEO-A-12/13 supply consent-safe traffic input; crawler access/raw-HTML/answer-first/freshness details stay yours.
- `AIO`: D1 v2 supplies full occasion/shared fan-out and explicit gaps. Depend on SEO-A-07 profile, SEO-A-09/10/11 content; do not duplicate those actions. No new AI eligibility/schema claim.
- `VEC`: H2/F2/D1 v2 are proposed content/structure inputs; SEO-B-19 fixes local heading whitespace but VEC still owns extraction/boilerplate/passage evaluation. Shared size/composition data must not be copied into conflicting content.
- `ENT`: final canonical identity/Person model remains yours. Working brand Nulo Cake, real dotted handle retained; controller identity/surname/public-address policy need owner input. Align profile descriptions, shared config and additional maker proof, not invented credentials.
- `CIT`: candidate anchor contract and route-release gates are explicit in D1 v2; finalize IDs consistently with SEO-A-06. Reviews/local portal/media surfaces are candidates, **not observed AI citations**. SEO-A-13 preserves safe known AI referrers/UTMs without claiming every Direct visit came from AI.

**Conflicts**
- **Existing GW/prompt price conflict, continued not reopened:** prompt project facts/old brief say “from 20”; current `oferta.astro:99–103`, GW-F15 and owner instruction say **20 zł za porcję**. All area 2 copy preserves the latter; no “od”, worked final totals or minimum-price structured-data change until owner clarification (SEO-C-04 already records the same dependency).
- **SEO-B-17 static expiry wording:** config `validThrough` alone cannot make deployed Hostido HTML disappear. Resolution: retain the same finding, add actual scheduled rebuild/deploy/manual-removal responsibility, distinguish ordering close and pickup end, no automatic next-year offer (Draft S2).
- **SEO-B-04 “only five URLs” versus new privacy/conditional occasion pages:** no disagreement for the current five business routes. Resolution: treat five as today's baseline and update the allowed live/indexable route set when the new utility/content pages actually ship; never index empty planned routes.
- **AGENTS typography parenthetical versus current DESIGN.md/code:** AGENTS says Epilogue/Manrope; DESIGN.md and actual `fonts.ts`/Layout use Kaushan Script/Source Sans 3. Resolution: follow current DESIGN.md/tokens for every UI recommendation; no font redesign.
- No other substantive conflict with previous findings. Existing trailing-slash, apex HTTPS, Plan A Hostido, schema ownership, no self-serving review markup and new-site-only 404 decisions are preserved.

## 3. Generative Engine Optimization (`GEO`)

**Status:** done. T0 engine answers, signed-in reports, verified production crawler behavior and account-specific Hostido settings/logs were not observed; follow-up is assigned below.

**Baseline for this area:** the lead's `npm run build` succeeded 2026-11-30 23:46:41 +01:00 at `b494b5396d5ed2ba7f1dad24a4881ea3b3dc8e68`, clean at build, 6 pages and 110 optimized assets; same temporary Astro host/base. Reuse that `dist/`; the earlier areas' measurements retain their own dates/baselines. Plan A only.

**Checklist**
- Search/retrieval, training/dataset and user-triggered fetchers; robots policy — GEO-B-01, Draft R2.
- Hostido crawler access and real body vs challenge — GEO-B-02; verified bot/account behavior unobservable here.
- Raw HTML, CSS/no-JS access and no-image/attribute-only facts — GEO-B-03, GEO-A-01; refer to SEO-B-06/B-15/B-17/B-19 and SEO-C-09/C-10; main offer copy is present without executing JS.
- Polish answer-first passages, question headings, table facts and units — GEO-A-01, Draft Q3.
- Verifiable numbers, attributed quotations and credible sources — GEO-A-02; no transfer of study uplift to this site assumed.
- Build-generated `llms.txt` and optional Markdown/full exports — GEO-C-04, Draft L3; full exports not recommended at launch.
- Engine representation and correction at the source — GEO-A-03, Draft T3; actual answers not observed.
- Meaningful freshness and seasonal lifecycle — GEO-C-01; relies on SEO-B-17/S2 for seasonal HTML and expiry.
- Prompt panel, repeat runs and visibility baseline — GEO-C-02; T0 unobserved, not zero.
- Verified crawler logs, retention and `llms.txt` use — GEO-C-03; public Hostido documentation, no account measurement.

**Findings**

*Basics*

- **[GEO-B-01] Allow answer retrieval without automatically allowing training**
  - Current state: no `robots.txt` in the refreshed Astro `dist/`; the earlier apex response belonged to WordPress (GW-F19). SEO-B-03 owns the file and sitemap line.
  - Recommendation: adopt Draft R2 on the apex: permit classic search and documented AI search crawlers; opt out of GPTBot, ClaudeBot, Applebot-Extended and CCBot. Keep Google-Extended allowed if Gemini grounding visibility outweighs its linked training use. Do not rely on robots.txt for user-fetcher authorization.
  - Why: the documented controls have separate purposes; a training-only opt-out need not block live search. Google-Extended is the exception in this set where the opt-out also limits specified grounding.
  - Impact H · Effort S · At switchover · Depends on owner decision, SEO-B-03/B-04, GEO-B-02.
  - Verify: inspect the final apex `/robots.txt` GET body, content type, sitemap address and rule per product token; allow time for recrawl. Also helps: `CIT`, `AIO`. Evidence: vendor docs (access limits below) and REP standard; no inclusion guarantee.

- **[GEO-B-02] Deliver real public content to permitted AI crawlers and fetchers**
  - Current state: historical spoofed PerplexityBot got 403; other allowed AI UAs got real content at one point, and the same egress later got a 200 challenge (GW-F21, SEO1-F05). One GEO apex request displayed a verification interstitial. No verified crawler outcome or Plan A account setting was measured.
  - Recommendation: extend SEO-B-09/H2 using Draft W3. Check both separate Hostido controls: per-domain bot template and IP verification screen; also confirm any remaining WAF/account rule. Prioritize PerplexityBot and confirm known OpenAI/Anthropic search and user-fetch paths; coordinate Applebot and ordinary search with SEO. Do not disable broad protections.
  - Why: robots allow rules are immaterial if a crawler receives an error or challenge instead of the canonical Polish page. A 200 alone is insufficient.
  - Impact H · Effort M · Before/at switchover · Depends on Hostido, GEO-B-01, SEO-B-09.
  - Verify: with Hostido/verified traffic, inspect final status, content type and expected page/text response for `/`, `/oferta/`, robots and sitemap (and `llms.txt` if published); 304 is fine on conditional requests if cached content is correct. Tag 200 challenge separately; do not generate bursts or assume spoofed UAs passed. Also helps: `SEO`, `AIO`, `CIT`. Evidence: local historical HTTP, current interstitial and official Hostido docs; production behavior unverified.

- **[GEO-B-03] Make all snap-page content readable when enhancement never starts**
  - Current state: all five home, five Offer and two About content sections are in raw HTML, but `.hero-section:not(.is-active)` etc. hide them under normal motion regardless of JS mount. Home ships zero active sections; Offer/About ship one. Footer docks are initially inert; CSS fallback is tied to reduced-motion preference, not whether JS works (GEO-F02).
  - Recommendation: build on SEO-A-02; serve the same semantic, flowing document by default at `/`, `/oferta/`, `/o-mnie/`. Scope single-panel hiding, fixed/inert dock and interactive dots/hint to successful route-local enhancement in `snapNavigator.ts` and the page styles; on abort, route swap or reduced motion restore flow, navigation links and usable contact links. Home Phase 1 needs its own successful-init/cleanup state before the snap lock; avoid an eager `js` flag that leaves content hidden if the module fails.
  - Why: raw-text bots already see the core text, whereas a CSS-capable renderer without working JS can miss most of it. One visible document for everyone is preferable to a separate bot copy.
  - Impact H · Effort M · At switchover · Depends on SEO-A-02/A-06 and design signoff (visible ordinary-scroll fallback; preserve WU timelines, tokens, responsive tiers and in-flow hint for enhanced mode).
  - Verify: inspect built markup plus CSS-enabled pages with scripts disabled/failed and images unavailable; compare answer units with normal/reduced-motion, intro and ClientRouter navigation. Also helps: `SEO`, `AIO`, `CIT`. Evidence: refreshed HTML/CSS and documented architecture; no fresh Google rendering or LCP measurement.

*Advanced*

- **[GEO-A-01] Answer in the first sentence and keep quantities attached to their meaning**
  - Current state: pricing is split into styled tokens in `oferta.astro:98–105`; `CakeSizeGuide.astro:2–13,17–64` has a usable table, but its tier names are only `aria-label`. Decorative copy and question headings do not always provide a concise standalone answer. Christmas poster facts remain outside plain body text (SEO-B-17).
  - Recommendation: in the existing price/portions section put a short visible answer first (Draft Q3), retain the semantic table, and render the tier names as visible captions. Extract the size/rate literals to a shared offer config; render the selected size example, captions and table from it, not parallel inventories. Apply the same question → direct answer → qualification rule to SEO-A-09/F2 where real questions exist.
  - Why: a self-contained sentence keeps brand, product, value, units and qualifiers together even if markup or the adjacent table is not retained.
  - Impact M · Effort S · At switchover · Depends on SEO-B-19/A-09, existing owner pricing/logistics gates.
  - Verify: a text-only reader can recover the 20 cm / 20–22 portion pairing, distinguish tiered prices, and not read “od” or infer a total; check both static/animated views. Also helps: `VEC`, `AIO`, `CIT`. Evidence: official guidance on textual content/clarity; effect on selection unmeasured.

- **[GEO-A-02] Tie quotable claims to first-hand numbers or an attributable source**
  - Current state: actual size/price values are present but no cited provenance for the 11 home testimonials (`homeTestimonials.ts`, `index.astro:124–134`); `/o-mnie/` makes a first-party sanitary statement, not an externally linked official endorsement.
  - Recommendation: keep only genuinely useful numbers/observations attributed to the studio (e.g. actual portion guide from GEO-A-01). Use a short exact customer quote only after SEO-B-21 verifies attribution, date, permission and any real rating; link to the original public review where it exists. Link a relevant authority only when making a factual claim supported by that page; general Sanepid guidance does not verify this particular workshop.
  - Why: source attribution makes it possible to distinguish a studio fact, a customer observation and independent evidence. Citation/quote/statistics gains in the GEO study were on already retrieved sources, not a local ranking guarantee.
  - Impact M · Effort M · After launch · Depends on SEO-B-21/A-15/C-17 and owner proof already requested there.
  - Verify: audit each proposed number or quote back to its source and check both the answer and original source for context. Also helps: `CIT`, `ENT`. Evidence: publisher guidance and controlled research (GEO-F07); no measured uplift for Nulo Cake.

- **[GEO-A-03] Correct misdescriptions at the first traceable source**
  - Current state: no per-engine answer baseline. Plausible sources of stale facts are independently documented: old WordPress brand/locale (GW-F20), the conflicting Gmail CTA and gallery wedding wording in the current build, and the search-only pet-food name collision (GW-F25). No engine attribution is inferred from those sources.
  - Recommendation: use Draft T3 to match an exact error to a cited or independently corroborated source. Fix the new canonical page/shared config or the actual profile/listing; send corrected public links for supported recrawl (SEO-B-11/A-04), then rerun the same prompt. For unsourced errors, record attribution unknown; do not manufacture a directory or republish old WordPress content.
  - Why: rewording a prompt or adding a new summary file cannot reliably override stale index, profile or model data.
  - Impact H · Effort M · At switchover for verified mismatches; after launch for observed answers · Depends on GEO-C-02, SEO-B-10/B-18/B-20/A-07, ENT.
  - Verify: source serves corrected visible content and a later comparable answer either corrects the fact or remains an open incident. Also helps: `ENT`, `AIO`, `CIT`. Evidence: verified source discrepancies; effect on answers is observational.

*Complete*

- **[GEO-C-01] Date material updates and remove stale offer signals across formats**
  - Current state: the refreshed footer no longer exposes the build stamp there; the inspector still does (`DesignSystemTooltip.astro:14,35`). The seasonal image and alt give dates without a year. No meaningful Offer update date is emitted.
  - Recommendation: store a reviewed, material `contentUpdatedOn` for the relevant `WebPage` (initially Offer; Contact only when useful). Render “Ostatnia aktualizacja oferty: …” with `<time datetime="…">` and that same `dateModified`; coordinate SEO-C-01/C-03, not build/version timestamps or order/pickup dates. Use SEO-B-17/S2 for year and closing/removal; when the state changes update the HTML, CTAs, structured facts and any machine summary together, and delete an expired standalone poster if appropriate (FTPS does not delete).
  - Why: an actual revision date and one state across channels reduce fresh-looking but expired answers. A date field alone changes neither deployed content nor model recall.
  - Impact M · Effort M · At switchover if seasonal, then ongoing · Depends on SEO-B-17/S2, SEO-C-01/C-03/C-11, owner-approved dates and a named publisher.
  - Verify: live HTML/time markup and shared outputs agree after a real change, order closure and pickup end; old asset cannot still present a live offer. Also helps: `SEO`, `AIO`, `CIT`. Evidence: official date guidance and static-deploy behavior; no AI freshness/ranking promise.

- **[GEO-C-02] Establish an honest T0 and repeat the same local Polish prompt panel**
  - Current state: GW D2 and the CSV cover 30 prompts × seven surfaces; no answers or metrics captured in this environment. No valid per-engine counts can be computed.
  - Recommendation: owner runs D2 before cutover, then T1 at 2–4 weeks after launch/sitemap submission, monthly and around seasonal changes. Apply Draft T3's answer-key patch and denominator rules; if T0 is missed, mark it “not captured” and label the earliest available run post-launch. Compare like-for-like mode/location/model, with changed offer facts versioned.
  - Why: separates actual answers, trigger/availability differences and factual errors instead of substituting a search result or counting a failed login as no mention.
  - Impact M · Effort M · Before switchover and ongoing · Depends on owner access/time and GEO-A-03.
  - Verify: dated captures and counts by engine and prompt group; original and follow-up rows separate, corrections traceable. Also helps: `AIO`, `CIT`. Evidence: small observational panel; not representative market share, ranking attribution or engine logs.

- **[GEO-C-03] Track verified retrieval requests with short-retention Hostido logs**
  - Current state: Hostido publicly documents Access Logs and 14-day WWW log retention, but actual account access, fields, coverage and security-layer events are unobserved (GEO-F05).
  - Recommendation: confirm Draft W3 fields and owner access, review weekly (and after switch/changes) within the documented retention, aggregate by verified bot/purpose, normalized public route and status/outcome. Verify with current vendor IP data or forward-confirmed reverse DNS as supported; classify UA-only as unverified. Keep aggregates, not raw IPs/query strings/exports in repo or third-party dashboards; request restricted edge evidence when origin logs lack challenges.
  - Why: logs can show whether a crawler fetched the canonical page, and separate missing telemetry from failed access; one fetch proves neither indexing nor citation.
  - Impact M · Effort M · At switchover and ongoing · Depends on Hostido/account, GEO-B-02, access and privacy review.
  - Verify: owner can view/download a permitted sample, establish actual time coverage/time zone and ability to distinguish 200 content vs challenge; if not, mark unknown and rely on provider confirmation and the prompt panel. Also helps: `SEO`, `CIT`. Evidence: Hostido docs and vendor verification guidance; no log inspection here.

- **[GEO-C-04] Pilot a build-generated `llms.txt` as a small public navigation index**
  - Current state: absent from refreshed `dist/`; historical `/llms.txt` on WordPress was 404 (GW-F19).
  - Recommendation: optional after the canonical pages, robots and raw HTML work. Generate Draft L3 with an Astro static endpoint and the same public brand/route facts used by page HTML; leave rates, personal details and seasonal details on authoritative pages. Deploy only the apex/production output; optionally expose `rel="describedby"` in `Layout.astro` for discovery, not ranking.
  - Why: a short curated index may help agents that deliberately request it. A published proposal, docs adoption and an optional Lighthouse check are not evidence that consumer search engines use it in search or that it increases mentions.
  - Impact L · Effort S · After launch · Depends on SEO-B-01, GEO-B-02/B-03, final public copy.
  - Verify: GET returns actual UTF-8 text/plain with five working canonical URLs and no staging/private/expired content; log verified requests separately, not as success or ranking proof. Also helps: `CIT`. Evidence: optional proposal/agent documentation; impact on AI search speculative.

**Shared facts** (2026-11-30; refreshed build only unless noted)

- **GEO-F01 · Current build delta:** local `git diff` against the historical `a7f6fd6…` baseline plus read-only `dist/` inspection. Contact now prerenders a `Bakery` JSON-LD object (`kontakt.astro:8–31`) with name/phone/e-mail, literal address members, no `@id` and no `url`; no equivalent node was found on the other pages. Contact explicitly says “Odbiór osobisty w Krzyszkowicach — godzina do ustalenia przy rezerwacji tortu” (`:72–77`), and `.map-address` precedes the directions link without needing Google or JS (`ContactMap.astro:20–30`). This is **current published-in-build wording**, not a verified operating policy, public-address permission or delivery claim. The shared footer now contains the configured address and e-mail but not the phone; the inspector keeps the build stamp. `/oferta/` and `/galeria/` have changed titles, `/kontakt/` description now mentions Krzyszkowice, `/galeria/` description still mentions wedding cakes, the About Gmail CTA still conflicts with config and there is still no H1 on `/oferta/` or `/galeria/`. No `robots.txt`, sitemap, `.htaccess`, custom 404 or `llms.txt` in the refreshed root.
- **GEO-F02 · Raw vs applied HTML:** inline read-only HTML parse and CSS inspection (not a browser run) found `5/5/2` snap content sections on home/Offer/About, with `0/1/1` server `.is-active` sections; each compiled `:not(.is-active)` rule is still independent of mounted state. JS slides the dock and toggles `inert`; the recent change moved the hint after content and revised touch/overflow behavior, not the no-JS hiding (`index.astro:298–318`, `oferta.astro:268–290`, `o-mnie.astro:277–299`, `snapNavigator.ts:322–356`). Core scene text/CTAs are in raw HTML, including eight flavour `<details>` alongside card panels; the English popover remains in all six HTML files and inside `<main>` on the three snap routes. Unknown whether a particular vendor extracts hidden or duplicate content. The holiday graphic still does not expose products, amounts or dates in body text; alt gives December 15/23 with no year. The price remains 20 zł per portion; tier-specific labels are attributes only. GW-F05 percentages, GW-F22 deployment parity and SEO1-F01/F03/F04 results remain historical, not remeasured.
- **GEO-F03 · Apex reachability:** one public extraction of `https://nulocake.pl/` returned “Please wait while your request is being verified...” to this fetch environment. No reliable status/headers or origin-body attribution from that request. No UA matrix, rate-limit probing, control bypass or retries. The last visible origin identity for this audit is the old WordPress site (GW-F18–F20); this request cannot reconfirm origin identity, migration status or whether real crawlers receive the interstitial.
- **GEO-F04 · Panel:** D2 baseline remains unrecorded; no official engine answer sampled, and no GSC/BWT/DirectAdmin account opened. No mention counts, citations, per-engine accuracy or wrong facts observed. Use GW-F25 as a search-only lead, not as a substitute for T0.
- **GEO-F05 · Hostido public documentation:** KB #154 documents separate domain-assigned bot-list templates and IP-based verification; an exception for one layer does not solve the other. KB #168 documents DirectAdmin **Domeny → Podsumowanie witryny i Logi → Logi użycia** and archive **Pliki/FTP → Menedżer Plików → `domains/nulocake.pl/logs`** beside `public_html`, plus 14-day WWW retention. Actual account template/plan, retention, fields, legitimate UA/IP identities, and WAF/edge log visibility are unobserved, not extrapolated from docs.
- **GEO-F06 · Crawler lanes:** see R2 below. Do not equate any bot allowing search to a guarantee of inclusion, and do not equate user-triggered outbound fetches to index crawl. `Google-Extended` and `Applebot-Extended` are usage tokens with no separate inbound crawler to identify in logs. Blocking CCBot reduces future collection into Common Crawl, not downstream use of already released snapshots. The specific retrieval/index/provider relationships beyond these lanes stay with `CIT`.
- **GEO-F07 · Research transfer:** Aggarwal et al., KDD 2024 (arXiv v3 §§3–5, App. C.1): GEO-bench 10K benchmark queries, 1K held-out; roughly 80% informational. Engine took cleaned copies of Google's top five results, rewrote one source at a time, and generated with GPT-3.5-turbo. Cite Sources, Quotation Addition and Statistics Addition improved **relative** position-adjusted word share by roughly 30–40% and normalized subjective impression by roughly 15–30% in the experiment; those are not rankings, traffic or probabilities of becoming a new source. Live Perplexity experiment was 200 test samples with source texts provided as uploads and answers explicitly restricted to those files; not organic crawl/index selection. Transfer here: use verified portion facts, understandable language and real attribution; no numerical forecast for a Polish local transactional studio, a current engine, or a specific tactic. Do not add generic citations, invented measurements or misleading quotes to match a study treatment.

**Sources** (checked 2026-11-30 unless access-limited as noted)

- https://developers.openai.com/api/docs/bots — direct 403 here; reuse GW-F23 publisher snippets for three tokens/purposes, IP feeds and separate robots preferences; ChatGPT-User robots rules may not apply to a user-initiated fetch.
- https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler — direct 403; use GW's publisher snippet for ClaudeBot/Claude-SearchBot/Claude-User roles; do not treat secondary IP source or user-fetch robots behavior as independently confirmed here.
- https://docs.perplexity.ai/docs/resources/perplexity-crawlers — direct 403; reuse GW's publisher snippet: PerplexityBot search, not training; Perplexity-User fetches and generally ignores REP; recheck official IP references before allowlisting.
- https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers#google-extended — policy token governs specified Gemini training/Gemini Apps and Vertex AI grounding, not Search ranking/inclusion; no distinct HTTP UA. Any AIPREF rollout mentioned in GW-F23 is not relied on at launch.
- https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers — Google-Agent and Google-GeminiNotebook are separate on-demand fetchers, generally ignore robots; legacy Google-NotebookLM name no longer current, and purpose-specific feeds are published.
- https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests — verified identity via Google-published IP ranges or reverse DNS followed by a matching forward lookup, not raw UA.
- https://developers.google.com/search/docs/appearance/ai-features — Google Search AI surfaces use Googlebot/Search eligibility, textual content and preview policy; no special AI text file/markup; GSC Web is aggregate.
- https://support.apple.com/en-us/119829 — Applebot for Apple search, follows Googlebot rules when not specifically named; Applebot-Extended lets the site limit generative training without dropping Applebot search access; DNS/IP verification.
- https://commoncrawl.org/ccbot and https://commoncrawl.org/faq — CCBot robots group and IP/DNS verification for open dataset crawl, not a consumer answer crawler.
- https://www.rfc-editor.org/rfc/rfc9309.html — REP matching and wildcard fallback, not security/access authorization.
- https://hostido.pl/baza-wiedzy/wpis/154/jak-odblokowac-nietypowe-boty-na-stronie — separate bot templates and verification; no general protection disablement.
- https://hostido.pl/baza-wiedzy/wpis/168/jak-sprawdzic-statystyki-i-logi-witryny — access/error logs and archives; public retention claim of 14 days.
- https://arxiv.org/html/2311.09735v3 — Aggarwal et al. experimental setup, impression metrics, transfer limits (GEO-F07).
- https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers — Microsoft recommends clear modular headings, direct Q&A, evidence and freshness; vendor guidance rather than a causal measurement.
- https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/ — aggregate citations/URLs/sampled grounding queries across supported Microsoft surfaces and partners; not query prominence, complete coverage or Nulo Cake's observed panel. Report ownership `CIT`.
- https://developers.google.com/search/docs/appearance/publication-dates and https://schema.org/dateModified — keep visible and machine dates consistent and tied to actual revision, not event dates; `dateModified` describes a CreativeWork's last modification.
- https://docs.astro.build/en/guides/endpoints/ — build-time file endpoint contract; final content type served by static host.
- https://llmstxt.org/ — v2.1 (2026-11-28) proposal; Markdown H1/summary and links, optional `describedby` and Markdown alternates; reports documentation-site adoption, not search ranking.
- https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt — optional agentic-browsing audit, 404 is N/A; not Google Search guidance.

**Drafts**

*R2. Complete apex `robots.txt`, supersedes SEO draft R1; policy proposed, not a deployed file.*

| Purpose | Current product tokens | Decision |
|---|---|---|
| Search, including answers | `Googlebot` (AI Overviews/AI Mode via Search), `bingbot` (Bing), `Applebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` | Allow. Explicit Apple and AI-search groups; wildcard matches classic and other known search crawlers. Explicit groups do not inherit wildcard rules, so revisit all if restrictions are added. Keep render assets crawlable; do not use a disallow to hide `/fonts-preview/` from a required `noindex` (SEO-B-05). |
| Training, usage preference, open dataset | `GPTBot`, `ClaudeBot`, `Applebot-Extended`, `CCBot` | Disallow for the recommended launch preference: keep public search, decline these documented collection/training uses where possible. No guarantee against reuse of prior copies, non-compliant crawlers or third-party sources. |
| Training **and** grounding | `Google-Extended` | Allow in visibility-first draft. Owner may choose `Disallow: /` for this group alone; knowingly give up relevant Gemini Apps/Vertex uses as well as training covered by the token, **not** visibility in Google Search AI features. |
| User-triggered fetches | `ChatGPT-User`, `Claude-User`, `Perplexity-User`; Google `Google-Agent` and `Google-GeminiNotebook` | Public read access when legitimately requested, subject to normal security. Explicit allow groups for the three non-Google labels express preference only; OpenAI says robots may not apply, Perplexity/Google generally ignore it, exact current Anthropic handling not independently verified here. Google user fetchers inherit default if they use REP. No permission for automated submissions or restricted resources. |

`src/pages/robots.txt.ts` draft (endpoint `site` is the equivalent of `Astro.site`; do not also add `public/robots.txt` per the older migration spec):

```ts
import type { APIRoute } from 'astro';

const groups = [
  ['*', 'Allow: /'],
  ['Applebot', 'Allow: /'],
  ['OAI-SearchBot', 'Allow: /'],
  ['Claude-SearchBot', 'Allow: /'],
  ['PerplexityBot', 'Allow: /'],
  ['ChatGPT-User', 'Allow: /'],
  ['Claude-User', 'Allow: /'],
  ['Perplexity-User', 'Allow: /'],
  ['Google-Extended', 'Allow: /'],
  ['GPTBot', 'Disallow: /'],
  ['ClaudeBot', 'Disallow: /'],
  ['Applebot-Extended', 'Disallow: /'],
  ['CCBot', 'Disallow: /'],
] as const;

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Astro site is required for robots.txt');
  const body = [
    ...groups.map(([agent, rule]) => `User-agent: ${agent}\n${rule}`),
    `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
  ].join('\n\n') + '\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
```

Complete expected production body:

```text
User-agent: *
Allow: /

User-agent: Applebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: https://nulocake.pl/sitemap-index.xml
```

*L3. Complete sample `llms.txt` (optional, launch only after the canonical public facts are settled).*

```markdown
# Nulo Cake

> Nulo Cake to pracownia tortów artystycznych na zamówienie w Krzyszkowicach. Pracownię prowadzi Magda.

## Najważniejsze strony

- [Nulo Cake — strona główna](https://nulocake.pl/): Informacje o pracowni i o tortach na zamówienie.
- [Oferta i cennik](https://nulocake.pl/oferta/): Smaki, dekoracje, średnice i liczba porcji, cennik oraz sposób zamawiania.
- [Galeria tortów](https://nulocake.pl/galeria/): Zdjęcia wykonanych tortów.
- [O mnie](https://nulocake.pl/o-mnie/): Magda i jej pracownia tortów.
- [Kontakt](https://nulocake.pl/kontakt/): Dane kontaktowe, dojazd i formularz zapytania.
```

Build contract: `src/pages/llms.txt.ts`, prerendered `GET({ site })`, fail on missing `site`; assemble UTF-8 Markdown with single final newline, `Content-Type: text/plain; charset=utf-8`. Build link values with `new URL(route, site).href` from the same five canonical route definitions used in SEO-B-01/B-04 (released business routes only). Generate name, founder first name, locality and the shared practice summary from the same public config consumed by `/`, `/o-mnie/` and `/kontakt/` (`CONTACT_DETAILS.locality` is already available; use the eventual ENT brand model). Omit unpublished facts if an owner gate changes. Do not export street address, client names, quotes, intake/upload details, clock dates, prices or temporary seasonal availability here; those facts belong on their approved source pages. Prefer canonical HTML links for the small site rather than maintaining sidecar copies. If a proven consumer later needs Markdown, use only data-derived equivalents with HTML authoritative, explicit `alternate` discovery and one release/expiry path. Remove the served text file explicitly if the experiment ends (FTPS won't delete it).

*Q3. Visible Polish answer units; supplement F2, not a duplicate FAQ.*

- Offer price block, retain the styled/table layout below: **“Ile kosztuje tort na zamówienie?”** “W Nulo Cake cena tortu to 20 zł za porcję. Ostateczna cena zależy od liczby porcji i stopnia skomplikowania dekoracji. Cenę tortu piętrowego ustalam indywidualnie.”
- Offer portion-guide intro, before the table: **“Ile porcji ma tort o średnicy 20 cm?”** “W pracowni Nulo Cake tort o średnicy 20 cm wystarcza na 20–22 porcje. Pozostałe średnice i odpowiadające im liczby porcji znajdziesz w tabeli.” Use a normal heading at the appropriate level under the pricing/portions section; no change to the M2 page H1.
- Tier captions under the decorative drawings: “Tort dwupiętrowy — 25 porcji lub więcej.” “Tort trzypiętrowy — 50 porcji lub więcej.” “Konstrukcję, wymiary i cenę tortu piętrowego ustalam indywidualnie.” Make the diagram decorative when the same visible caption labels it; preserve actual tier counts, no extrapolated exact sizes.
- Contact logistics, **only after existing owner/address gate**: **“Gdzie odebrać zamówiony tort?”** “Tort odbierzesz osobiście w Krzyszkowicach; godzinę ustalamy przy rezerwacji.” Address/directions stay in static Contact HTML from shared config if approved. This does not claim delivery, opening hours, walk-in access or a store. Use the canonical Contact link from F2 for other logistics.
- Use S2 for dated seasonal wording and product/price units; no placeholders in public copy. Integrate with Source Sans 3 body, current panel/caption styling and natural section height; keep WU, no CSS-only or bot-only extra text.

*W3. Supplement to SEO Draft H2, to be sent by owner (not sent).*

> Przed publikacją nowej statycznej strony proszę o sprawdzenie obu warstw ochrony dla nulocake.pl: szablonu „Blokowanie botów” przypisanego do domeny oraz ekranu weryfikacji IP. Czy szablon lub inna reguła blokuje PerplexityBot, OAI-SearchBot albo Claude-SearchBot? Prosimy dopuścić potrzebne boty wyszukiwania i potwierdzić dostęp oficjalnych narzędzi pobierających publiczną treść na żądanie użytkownika (ChatGPT-User, Claude-User, Perplexity-User i odpowiednie narzędzia Google), bez wyłączania WAF czy wszystkich limitów. Prosimy potwierdzić sposób weryfikacji tożsamości według bieżących danych operatora i czy zaufany ruch otrzymuje właściwą treść, nie sam kod 200 z ekranem weryfikacji. Czy publiczne /robots.txt i /sitemap-index.xml pozostaną dostępne bez wyzwania?
>
> Czy w tym konkretnym pakiecie mogę przeglądać i pobierać pełne logi WWW opisane w artykule nr 168? Czy retencja wynosi 14 dni, w jakiej strefie są znaczniki czasu, i czy wpisy zawierają adres klienta lub wiarygodne źródło, User-Agent, ścieżkę, metodę oraz status? Czy blokady i ekrany weryfikacji przed serwerem trafiają do tych logów, a jeśli nie, czy możliwe jest otrzymanie zagregowanej informacji o kodach 403/429 i odpowiedziach 200 z ekranem weryfikacji?

Operator worksheet: classify `verified content`, `conditional cached response`, `redirect`, `blocked/limited`, `challenge` (real body/host evidence), `UA only` and `unknown`. Monitor by timestamp bucket, host, canonical route, bot/purpose and outcome; include a distinct `/llms.txt` series if published. Compare first two weeks to later weeks and annotate release dates. Avoid broad IP/UA exemptions; a newly seen UA is not identity. Raw log access restricted; agree privacy/retention with owner and report only needed aggregates.

*T3. Update notes for GW D2 (prompt list/CSV unchanged) and source-tracing sheet.*

- T0 status for all seven: Google AI Overviews, AI Mode, Gemini, ChatGPT Search, Perplexity, Copilot, Claude web search — **not observed**, no metrics. Keep real searches with owner-selected local locale/access; no automated scraping, no third-party submission of audit files or private data. Log unavailable mode/failed run separately from a completed prompt with no AI answer. Record year/season, release commit, exact model/mode and timestamp even where UI does not disclose model (mark unknown). Keep new-website and host evidence separate.
- Keep “20 zł za porcję” plus the decoration/individual-price caveats, actual 20 cm/20–22 pairing and unknown delivery/hours/lead time/diet/bento. For post-launch checks, version the Answer Key: the new Contact copy explicitly states personal pickup with time agreed at reservation; confirm before scoring as operating policy, not proof of no delivery or fixed hours. Current Christmas poster is yearless; it is **not** a confirmed active offer in either T0 or T1. Treat unsupported claim of an active current-year offer as unverified, not expected correct. Prior-year accurate facts may be stale rather than invented.
- Denominators: report completed prompts and AI answers shown separately by surface; answer-conditioned mention/citation rates divide by observed base AI answers, and report triggered/eligible coverage separately. Nulo Cake mentions include unlinked correct mentions; exclude pet food or a different producer. Score facts as correct/wrong/missing/unknown/n/a; accuracy = correct ÷ (correct + wrong) for checkable assertions, coverage = checkable assertions ÷ requested/expected checkable facts, list omissions and unsupported statements independently. Keep optional citation follow-ups outside rates. Preserve exact URLs/fragment as `CIT` input; Google feature trigger and report handling remains `AIO`. Tiny runs and platform updates preclude causal uplift claims.

| If an actual answer says… | Candidate source (not engine attribution) | Correct where evidence points |
|---|---|---|
| “nulo.cake”, English site, or old “Kontakt” description | GW-F20 WordPress home; contrast the real @nulo.cake handle | New apex visible name/lang/metadata (SEO-B-18, ENT) and controlled profiles if needed; retain real handles; no restoration or redirects for old paths |
| Gmail is the business e-mail, or wrong URL | `o-mnie.astro` Gmail CTA; older Pages copy if actually cited | `CONTACT_LINKS.email` on new pages (SEO-B-20), retire Pages copy under SEO-B-10, fix only incorrect profiles |
| Studio offers wedding cakes, Kraków delivery, walk-in retail, fixed hours | Current gallery meta contains “Torty weselne”; delivery/retail/hours not in verified facts | Gallery snippet (SEO-B-18/A-10) and shared approved Contact/GBP/directory facts; no unsupported negative/positive policy statements |
| Unsupported “od 20 zł”, wrong servings, or a precise total | Compare current offer, table, cited listing and stale snippets; commercial terms cannot be inferred | One canonical config and visible clarification (GEO-A-01, SEO-A-09); update source(s) carrying stale data |
| “Orders open” after cutoff or unstated year turned into the current year | Yearless poster/alt; standalone hosted asset; cited social post if present | Close/remove the offer in website HTML and relevant controlled posts/exports, with verified dates and appropriate removal/recrawl (SEO-B-17, GEO-C-01) |
| “Nulo” pet food, “Noir Patisserie” as business, invented owner/rating | Name collision (GW-F25) or tooltip/test fixtures/unsupported star decoration; check citations, never assume | Remove dev content from public build, confirm quotes/ratings, reinforce actual brand and maker/area context (SEO-B-05/B-06/B-21, ENT); don't try to edit unrelated brand records |

Incident fields: run/prompt, exact claim, cited URL and excerpt/date, source confidence (direct/corroborated/unknown), assigned owner, correction date/deploy, recrawl signal, repeat result. Do not assume where the engine trained; if still wrong after the source changes, keep the incident open and use applicable vendor feedback mechanisms without claiming removal.

**Open questions for the owner**

- **Needs owner input (GEO-B-01):** Czy zgadzasz się na publiczne wyszukiwanie i pobieranie treści na żądanie, ale opt-out dla GPTBot, ClaudeBot, Applebot-Extended i CCBot? Czy pozostawiamy Google-Extended włączony, akceptując powiązane wykorzystanie treningowe dla widoczności w obsługiwanych odpowiedziach Gemini, czy ograniczamy oba zastosowania?
- **Needs owner input (GEO-B-02/C-03):** Czy możesz przekazać Hostido uzupełnienie W3, sprawdzić przypisany szablon oraz zakres logów w swoim panelu i przechowywać wyłącznie potrzebne agregaty?
- **Needs owner input (GEO-C-02):** Kto wykona panel D2 przed wdrożeniem, w jakiej miejscowości i na których dostępnych usługach, oraz kto powtórzy go po 2–4 tygodniach i co miesiąc?
- **Needs owner input (GEO-C-01; extends S2):** Kto zatwierdza fakty i rzeczywistą datę aktualizacji oferty oraz wdroży zamknięcie zapisów i usunięcie/oznaczenie nieaktualnych plików po odbiorze?
- **Existing gate made explicit by the refresh (GEO-A-03; SEO2 questions 1 and 4):** Czy zdanie „Odbiór osobisty w Krzyszkowicach — godzina do ustalenia przy rezerwacji tortu” jest aktualną zasadą i czy można publicznie podawać pełny adres pracowni do odbioru? Czy jest dostępny dowóz, a jeśli tak, na jakich zasadach?

**Not recommended**

- Blanket `Disallow: /` for AI-related clients, vendor UAs treated as identity, global exceptions or broad IP/rDNS allowlists, and a 200-only launch gate. REP isn't a security control or a retroactive removal tool.
- Hidden “AI summaries”, bot-specific parity exceptions, invented review statistics/certification, repetitive question headings stuffed with locations, or third-party “AI submission”/fake review services.
- `llms-full.txt`, all-page Markdown mirrors, unproven custom robots directives or special AI schema at launch. `llms.txt` is not a requirement, crawl policy, sitemap replacement or Google AI eligibility step.
- Cosmetic `dateModified` bump per deploy/`new Date()`, fake current year, or testing uplift by treating search snippets, unauthenticated panels, or crawls as actual answer mentions.

**Leads**

- **Already-run GW (area 0):** GW-F04/F06/F12/F15/F22 and D2 answer key vs GEO-F01/F02/T3: current static contact/metadata/schema differ from the earlier build; the historical body comparison with Pages is not current parity. Keep GW raw counts/network snapshots indexed by date. Pickup-by-arrangement is now in HTML, policy still owner-gated; no fresh network origin evidence.
- **Already-run SEO (area 1):** SEO-B-14/C-03: extend/replace, not duplicate, the Contact `Bakery` already present at `src/pages/kontakt.astro:8–31`; SEO-B-06: build stamp moved to `DesignSystemTooltip.astro:14,35`, inspector still raw. SEO-A-02/A-06: account for changed touch/in-flow hint/init lifecycle at `src/home/snapNavigator.ts`; older render/deep-link/LCP results are not measurements of this build.
- **Already-run SEO (area 1):** SEO-B-09/C-14 and H2: Hostido KB #154/#168 now give a first supported, per-domain template path and 14-day default documentation. Use W3 to verify both layers and account-specific log coverage; do not assume server admin changes first. SEO-B-03: use R2 in place of draft R1/static `public/robots.txt`.
- **Already-run SEO (area 2):** SEO-B-18/B-20/A-07/A-09: `src/components/Footer.astro:3–13`, `src/pages/kontakt.astro:26,72–77`, `ContactMap.astro:20–30`, `oferta.astro:17`, `galeria.astro:81`. Reconcile M2/H2/F2 with new titles/description, shared footer address/e-mail, static map caption and pickup note; still fix the About CTA, gallery wedding claim, and owner-gate public address/hours/delivery. Code assertions are not owner confirmation.
- **AIO:** policy matrix R2 separates Googlebot/Search from Google-Extended/Gemini and on-demand fetchers; apply T3 to blanks/trigger denominators, and check signed-in report access independently.
- **VEC:** raw blocks remain under `<main>` on snap pages (`GEO-F02`), with visible-footer NAP now repeated in source. Use refreshed `dist/` for extraction, not historical percentages; Q3 supplies size/price answer units.
- **ENT:** merge the now-emitted anonymous `Bakery` (`kontakt.astro:8–31`) into one canonically identified graph; reconcile current locality/printed address and first-party pickup wording with owner privacy/eligibility.
- **CIT:** D2/T3 engine observations remain unavailable; do not infer citations from logs; Bing preview covers citation aggregates only. R2 and L3 link to canonical pages; retain planned anchors until verified landing.

**Conflicts**

- **Historical GW/SEO baselines vs refreshed HEAD:** GW-F04/F06/F12/F15/F22 and SEO-B-06/B-14/B-18/B-20/A-09 previously reflected no `Bakery`, no footer NAP or agreed pickup copy, different metadata/build-stamp placement and historical Pages parity. GEO-F01 establishes new build facts without refuting historical extracts. Resolve with targeted GW/SEO leads; owner gates and preferred canonical model remain.
- **Hostido unknowns (GW-F24 / SEO-B-09 / H2):** KB #154 documents per-domain templates and independent IP protection; #168 documents log UI and 14 days. They narrow possible handling, not the source of the historical 403 or proof of this account's settings. Resolve by checking the domain template and actual logs with Hostido/owner before prescribing server-level changes. The single GEO interstitial does not invalidate GW's earlier WordPress origin or establish rollout.
- **Migration spec §4.1.5 / SEO R1:** preserve the already agreed generated endpoint and canonical sitemap URI with R2; do not ship a second hardcoded file. No change to Plan A or new-site-only 404 scope.
- **Existing price/season assumption:** retain actual 20 zł per portion, without “from”; S2's owner gate overrides any reading of GW D2's “current Christmas offer” as verified for this year.

## 4. AI Overviews Optimization (`AIO`)

**Status:** done. The owner still needs to confirm the Search Console setting and report visibility, identify any genuine Business Profile, and run the live Google panel. None was inferred or changed in this audit.

**Baseline:** reuse the lead's successful build at `b494b5396d5ed2ba7f1dad24a4881ea3b3dc8e68` (2026-11-30 23:46:41 +01:00, clean at build, same temporary Astro host/base, six HTML pages and 110 optimized assets). Plan A only. Current `dist/` evidence is not a measurement of the apex or of Google's index. A public apex extraction returned a verification screen, consistent with GEO-F03; the last identified origin remains the historical WordPress observation (GW-F18–F20).

**Checklist**
- Polish availability and per-query triggering — no issues with documented market/language support (AIO-F01); AIO-C-02 for unobserved triggers and pack coexistence.
- Supporting-link eligibility, Hostido access, render/index acceptance — AIO-B-01/E4; technical work stays with the referenced SEO/GEO IDs.
- HTML/HTTP snippet controls and private content — no restrictive directive found in current HTML; production header/setting checks in AIO-B-01/E4. No default passage exclusions.
- Google-Extended and the separate Google Search AI control — AIO-B-01/E4; keep the GEO-B-01/R2 training/non-Search policy decision separate.
- Core-intent fan-out, grounded public answers and owner gates — AIO-A-01/F4; D1 v2 remains authoritative for URL ownership.
- Business Profile category/services/description/photos vs canonical site and surfaced facts — AIO-A-02/L4; public identity/parity unconfirmed.
- Search Console combined Web vs dedicated AI impressions and actual access — AIO-C-01/M4; no signed-in observation.
- Both Google panel surfaces by prompt, competing supporting links and attribution — AIO-C-02/P4; T0 not observed. Reuse D2, T3 and the existing CSV.
- Special AI files/markup, ecommerce feeds or profile/merchant agents as eligibility prerequisites — not applicable; see Not recommended.

**Findings**

*Basics*

- **[AIO-B-01] Confirm Search generative AI inclusion and preserve snippet eligibility at cutover**
  - Current state: no robots/Googlebot meta, `data-nosnippet` or `.htaccess` in current static output (AIO-F03); actual response headers, Google-selected canonicals/index state and the Search Console setting were not observed.
  - Recommendation: in the verified `nulocake.pl` Domain property, check **Settings → Search generative AI**, including the effective value and relevant child overrides. Keep the default **Include** for the public site if the owner wants Search AI visibility; no need to change a correct setting. Use E4 with the existing Hostido release checklist; don't apply a global snippet restriction to the business pages.
  - Why: an indexed, snippet-eligible page may support an answer only while included in the applicable Search generative AI features. The property control can exclude links and grounding without excluding ordinary Search or changing model training. No additional crawler, special markup or positive opt-in is required if the effective default is already Include.
  - Impact H · Effort S · At switchover · Depends on SEO-B-01/02/03/04/05/07/08/09/10/11, SEO-C-14, SEO-A-02 and GEO-B-03; owner access.
  - Verify: owner records effective setting and override status only; for released URLs compare live inspection (access/render) with the indexed report (Google-selected canonical/index state), and check actual HTML and response headers. Neither check guarantees selection. Also helps: `SEO`, `GEO`, `CIT`. Evidence: Google docs, local static inspection; production and property unverified.

*Advanced*

- **[AIO-A-01] Use D1 v2 as a release check for Google fan-out answers**
  - Current state: core purchase facts are split across Offer, Contact and the Gallery; D1 v2 lists intended routes, not proof of available passages. Contact now contains pickup-by-arrangement wording; the union of the current pages still does not answer occasion-specific limits, lead time, delivery or allergens (F4).
  - Recommendation: apply F4 to each approved core intent before considering a dedicated page: each factual answer must be visible, reachable and backed by the authoritative existing passage. Connect the occasion evidence to shared price, portions, flavours, ordering and Contact logistics using D1 v2; adopt the existing F2/Q3/S2 wording, not a second FAQ. Prioritize a truthful logistics/booking answer and approved allergen information over additional location or occasion permutations.
  - Why: Google may retrieve relevant pages for separate parts of a question. Real evidence and useful text for each decision improve what Google can retrieve; the site's inferred sub-questions are not observed Google queries or a guarantee of inclusion.
  - Impact H · Effort M · At switchover for verified shared answers; after launch/owner confirmation for expansion · Depends on SEO-B-17/B-19/B-20, SEO-A-06/A-08/A-09/A-10/A-11, SEO-C-17, GEO-B-03/A-01 and F4 owner gates.
  - Verify: trace each core-intent answer to owner-approved visible text or mark unconfirmed/not offered; verify canonical page and actual click landing after launch. Also helps: `VEC`, `CIT`. Evidence: documented fan-out; exact branches/selection impact for Nulo Cake unobserved.

- **[AIO-A-02] Diagnose Google local-answer mismatches against the identified place and website**
  - Current state: SEO2-F08 found no confirmed match; the bounded AIO Maps lookup reached a consent screen and the public Search fetch did not expose a usable SERP. The address search in `src/config/contact.ts`/`ContactMap.astro` and anonymous Contact `Bakery` are not an identified Google business profile.
  - Recommendation: after SEO-A-07 establishes eligibility and identity, use L4 to compare category, services, description, photos and practical logistics with the approved canonical facts and what an actual Google answer, place card or local pack says. Route a verified discrepancy to the originating website, GBP or cited third party through the existing SEO/GEO actions; leave uncertain attribution open.
  - Why: Google says up-to-date profile information can help surface accurate local details; Maps cards and web supporting links are different evidence, and output can contain stale or third-party information.
  - Impact M · Effort S · At switchover for a verified public place, then after launch · Depends on SEO-A-07/L2, SEO-B-18/B-20, AIO-C-02, GEO-A-03; owner identity/eligibility and public-address decision.
  - Verify: obtain a confirmed public profile link if one exists; compare timestamped, public field-by-field evidence, then repeat the exact local prompt after a correction. Also helps: `SEO`, `ENT`, `CIT`. Evidence: official guidance plus site facts; actual profile fields, ownership and Google grounding sources unobserved.

*Complete*

- **[AIO-C-01] Track Google AI impressions in the dedicated report without double counting Web**
  - Current state: separate Search and Discover AI reports were announced for a subset on 2026-06-03; Google says worldwide rollout completed 2026-08-31. The Search report is documented as impressions from AI Overviews and AI Mode **together**. `nulocake.pl` property access, report visibility and values are unknown.
  - Recommendation: use M4 after SEO-B-11. Keep dedicated Search AI impressions separate from overall Web performance and Discover; compare like-for-like PL, canonical page, device, search type and PT windows. If the panel is unavailable, log the reason if known and continue Web plus P4, with AI impressions **unknown**, not zero.
  - Why: the dedicated view measures exposure of links, not prompts, brand mentions, leads or isolated AI clicks. AI-feature traffic remains part of Web reporting; adding the series or subtracting with mismatched aggregation gives false attribution.
  - Impact M · Effort S · After launch (owner can check access before) · Depends on SEO-B-11/C-18, sufficient impressions and AIO-B-01; consented enquiry tracking only under SEO-A-12/A-13.
  - Verify: record available metrics, dimensions, earliest report date and suppression/missing status from that property; save only needed aggregates. Also helps: `GEO`, `CIT`. Evidence: Google announcement, current help and public API docs, no signed-in report observation.

- **[AIO-C-02] Record Google triggers, source links and Maps evidence separately in D2**
  - Current state: no usable Polish local Search/AI Mode answer capture. No observed competitor citations, citation/trigger rates, brand mentions, local-pack placement or baseline (GW-F25/F27, GEO-F04, AIO-F02).
  - Recommendation: run only the existing D2 Google rows using P4/T3, with no Labs experiment for the primary series. Distinguish a generated answer from conventional results or a Maps card, and record visible/expanded supporting links and their exact destinations separately from mentions and local cards.
  - Why: a known market launch does not predict whether a query triggers, and a business can appear in one surface without being linked by the other. The panel diagnoses accuracy and corroboration that an impressions report cannot show.
  - Impact M · Effort M · Before switchover if possible; after launch and ongoing · Depends on GEO-C-02/T3, D1 v2, suitable Polish context and owner/operator time.
  - Verify: every attempted D2 Google row has known completion state and feature/citation fields with correct denominators; apply GEO-A-03/T3 first to factual errors and Google answer feedback for remaining factual/attribution issues. Also helps: `GEO`, `CIT`. Evidence: official display/attribution docs; observational, not representative or causal.

**Shared facts** (2026-11-30, audit-local checks)

- **AIO-F01 · Polish product availability:** March 26, 2025 announcement launched Przegląd od AI in Poland in Polish/English for signed-in adults; current Polish Help now lists Poland and Polish for **all users** in the supported markets/languages. October 8, 2025 announced start of Polish Tryb AI rollout; current Help lists Poland and Polish and describes standard entry plus optional experimental Labs, and account settings can affect history/continuation. Market support is not proof of a particular user's access, query trigger or feature variant. An Overview may be absent, or appear alongside a local pack; AI Mode can return links without a generated response. These are possible surfaces, not observations for this site.
- **AIO-F02 · Public surfaces:** one branded PL Google Search fetch returned a non-rendered Search bootstrap, not a readable SERP; a new public Maps tab for “Nulo Cake Krzyszkowice” showed Google consent and was not advanced. Neither confirms a matching listing nor absence. No usable AIO/AI Mode panel result, signed-in GSC observation, account/consent change, or profile edit. Search-only GW-F25 results and Maps search-only SEO2-F08 are not citations. The AIO apex fetch displayed “Please wait while your request is being verified…”; no reliable origin identity, HTTP policy or real Googlebot outcome established.
- **AIO-F03 · Checked refreshed output:** read-only parse of all six `dist/` HTML documents found no canonical, robots/Googlebot meta or `data-nosnippet`; root has no `.htaccess`, robots.txt or sitemap. HTML therefore does not itself impose a snippet limit, but does not establish indexed or served states. `#smaki` and Contact `#contact-form` exist; other D1 v2 proposed anchors are not shipped. Offer rate/table/decorations/three ordering steps are in raw HTML; pickup-locality and time-by-arrangement are visible in Contact HTML, with static map-address text before any map interaction. GEO-F01/F02 cover the other build deltas and render limits; this was not a Google render. Gallery wedding description and the “wesele boho” sample enquiry motif in `oferta.astro:152` are not evidence of a wedding service.
- **AIO-F04 · Controls and reporting:** Search Central's November 24 attribution and controls docs explicitly distinguish Search grounding from training. Search Console Help reports the Search generative AI setting and dedicated AI impressions reports rolled out worldwide August 31, 2026. **Public rollout is not property availability:** there is normally no dedicated report when impressions are insufficient, including possibly from exclusion. Neither public doc establishes this account's permissions, reporting history or effective setting.

**Sources** (checked 2026-11-30)

- https://blog.google/intl/pl-pl/nowosci-produktowe/funkcja-przeglad-od-ai-teraz-dostepna-w-wiekszej-liczbie-krajow-europy/ — March 2025 original rollout scope, older signed-in/adult language.
- https://support.google.com/websearch/answer/14901683?hl=pl — current Poland/Polish AIO availability for all users in supported markets/languages; relevance-triggered, not mandatory on a query; Web filter excludes the feature.
- https://blog.google/intl/pl-pl/nowosci-produktowe/wyszukiwarka-google-wprowadzamy-tryb-ai-w-polsce/ and https://support.google.com/websearch/answer/16011537?hl=pl — October 2025 initial AI Mode rollout vs current Poland/Polish support; AI Mode may return links without generated text; separate Labs experiments.
- https://developers.google.com/search/docs/appearance/ai-features — additive triggers, related searches, index/snippet prerequisites, substantive text, current business details and Web aggregation; no special files/schema. Read with the newer controls/attribution guides.
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide and https://developers.google.com/search/docs/essentials/technical — Search foundations, effective Search AI inclusion, non-commodity content, local profiles, real 200/indexable content and Googlebot access.
- https://developers.google.com/search/updates and https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality — Nov 24 scope; indexed/snippet-eligible plus included, source selection/inline and expanded link display, source corrections and feedback.
- https://developers.google.com/search/docs/fundamentals/gen-ai-controls and https://support.google.com/webmasters/answer/16908024 — worldwide setting since Aug 31; default Include or inherited, independent of training or other Search ranking/inclusion; documented scope includes generative Discover.
- https://developers.google.com/crawling/docs/google-extended — separate token for model training and applicable grounding outside Search; no Search inclusion, ranking or Search grounding opt-out via this token; future AIPREF intent is not a launch dependency.
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag and https://developers.google.com/search/docs/crawling-indexing/control-what-you-share — preview/index semantics, most restrictive applicable rules, data attribute and structured-data caveats, removal/access control for private material.
- https://support.google.com/business/answer/3038177?hl=en — real-world eligibility, address/service-area/category rules and photo/description accuracy; reuse SEO-A-07/L2.
- https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports and https://support.google.com/webmasters/answer/16984139 — June 3 subset announcement, Aug 31 worldwide rollout note, current separate Search AI impressions view (together), dimensions, suppression and export limitations.
- https://support.google.com/webmasters/answer/7576553?hl=en and https://support.google.com/webmasters/answer/7042828?hl=en#ai-mode — overall Web and both feature counting rules, follow-up queries and canonical aggregation.
- https://developers.google.com/search/blog/2026/11/search-analytics-api-update and https://developers.google.com/webmaster-tools/v1/searchanalytics/query — API added Web multimodal, branded filtering and other filters; no documented dedicated Search AI report endpoint or feature split in these sources. Multimodal is input type, not AI traffic.
- https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic — ordinary Search referrals send origin only; logs/analytics cannot recover Search AI mode or query from origin, and referrals may be blank.
- https://developers.google.com/search/docs/essentials/spam-policies — no doorway/scale manipulation, keyword stuffing, or different bot-only copy.

**Drafts**

*E4. Google Search AI acceptance for the SEO-B-11/C-14 Plan A launch runbook (owner, read-only unless correcting a confirmed misconfiguration).*

1. Compare the effective setting of the existing Domain property and any override covering the apex or relevant prefix; normally leave Include. Record date, property scope, `include / exclude / inherits + effective value / unknown`, without account identities or tokens. The opt-out also affects generative Discover and may take a few days including propagation/caching, does not exclude other Search results, and does not stop non-site sources from making similar claims. No switch of this setting was made in the audit.
2. Verify five released apex URLs over public GET: canonical final 200 with correct real body and fetchable CSS/JS; rule R2 from GEO/SEO; one sitemap; no blanket `X-Robots-Tag` restriction inherited from Hostido (verify allowed directives before adding any). Use existing SEO-B-05/B-07 handling for preview/nonexistent paths; no preview link used as a Google source, no WordPress redirects. Inspect `/`, `/oferta/`, `/kontakt/` first for rendered key answers; confirm indexed status/selected canonical as Google's data catches up. Live inspection alone is not index status or inclusion.
3. Keep default text preview on approved business pages. `nosnippet` (also `max-snippet:0`) suppresses the text preview and use as direct input for AIO/AI Mode; a positive `max-snippet` caps text/direct input, not a guaranteed word count or control on separately permitted uses. `noindex` removes the accessible URL from Search after processing; don't hide it from crawl if Google must see the directive. A more restrictive applicable `robots`/`googlebot` meta or HTTP header wins. SEO-C-13's optional `max-image-preview:large` controls image previews, not text or a confirmed AI visibility boost.
4. No `data-nosnippet` is warranted now. If a necessary, already-public passage expressly should not be quoted/used for Search grounding, put the static Boolean attribute on the narrow, closed `span`, `div` or `section`, not the whole price, portions, pickup, allergy or order panel; `data-nosnippet="false"` still applies. Never rely on it for confidential data, third-party copies, or to override separately supplied structured data. Remove sensitive material from public HTML, JSON-LD and assets, or require authorization on storage, under SEO-B-22; don't try to hide the inspector with snippet policy instead of SEO-B-06 removal. Verify original/rendered HTML in URL Inspection and allow recrawl. For stale factual output, correct and recrawl the actual source first; Google result feedback is not a guaranteed correction/removal. Removal requests affect Search broadly, not just AI.
5. GEO R2 chooses Google-Extended independently. Even if disallowed, Search AIO/AI Mode can still ground/link indexed eligible pages with Include. The Gemini app and other applicable non-Search grounding and covered training are the trade-off; no standalone bot request or future preference token to verify at this launch.

*F4. Fan-out acceptance overlay for D1 v2 (not a replacement intent/URL map).* For any offered cake intent (A1–A9, A18, A22), check **all** shared branches before release: price (20 zł per portion as written, final decoration/portion caveat, tiered individual; not “od” or a calculated total), sizes (five ranges including Ø20 cm/20–22, 25+/50+ tier labels still attribute-only; no exact 30/40/100-guest diameter extrapolation), eight flavours (not full ingredients), ordering (three steps, not a guaranteed reservation or lead time/deposit policy), pickup/area (Contact text now says locality and hour by arrangement; no walk-in, fixed hours or delivery proof), allergens/diet (nothing validated), decorations/evidence and actual offer. Canonical answer owners are Offer `#cennik`, `#smaki`, `#jak-zamowic`, `#faq`, `#alergeny`, `#dekoracje` and Contact `#odbior-dostawa` per D1 v2; only `#smaki` exists among these. Link to clean route URLs until real passage landing; use the existing F2/Q3/H2 Polish drafts and SEO-A-06/GEO-B-03 for runnable and fallback views.

| D1 v2 intent(s) | Current usable evidence vs gap, beyond the shared branch check | Release disposition (existing implementation owners) |
|---|---|---|
| A1/A2/A20/A21 studio, place, maker | Home explains custom work, shared footer gives place/e-mail; About has maker and sanitary statement, Contact provides locality, directions and enquiry. Footer locality alone isn't an editorial local answer; inconsistent About e-mail; no verified profile/service reach. | Home broad intent; About maker; Contact locality/logistics. Use SEO-B-18/20 and L4; no invented branch, public street permission or independent endorsement. |
| A3 communion (“tort na komunię Myślenice”) | Offer can answer generic rate/size/flavour; no confirmed communion offer/project, supported 30/40-guest construction, shapes, May cutoff or venue handover. | D1 v2 Offer hub only after confirmation; separate page only with evidence (SEO-A-10); do not pitch P10/P24 as an expected citation now. |
| A4 christening/roczek | Home alts show both and testimonial text mentions christening; Gallery lacks meaningful visible descriptions. Shared decision gaps plus combined occasion/inscriptions/first-birthday requirements unknown. | Real examples first (SEO-A-08/10); no assumption cake is suitable for babies or low sugar. |
| A5/A6/A8 birthdays and other celebrations | Offer answers decoration techniques; actual birthday photos are evidence of work, not approved availability, price or delivery for a motif. Baby shower, gender reveal and anniversary not verified; no 18th-birthday claim based only on other age inscriptions. | Existing Offer/Gallery for verified examples, owner-gated personalization and any distinct occasion sections (SEO-A-08/10/11). |
| A7 wedding/tiered; A18 non-round | Tiered guide is present. Wedding metadata and example motif don't prove service, tasting, capacity, transport or setup; no answer about rectangular cakes. | Verify generic tiered passage/Q3; no wedding or shape claim before proof (SEO-B-18/A-09/A-10). |
| A9/A10/A11/A12 decoration, flavour, price, portion | Decoration list, eight composition variants, rate/caveat and five table rows present. Tier labels not body copy; no precise grand totals; design/transport constraints unknown. | GEO-A-01/Q3 and SEO-C-09/C-17; useful when retrieved across intents, not separate template variants. |
| A13/A14/A15/A16 ordering, delivery/pickup, care and allergen/diet | Steps and contact channels exist; personal pickup/time-by-arrangement present as first-party build wording. Policy/fees/area, lead time/deposit, transport/storage/cutting guidance and assessed cross-contact not established. | SEO-A-09/A-11/C-17; confirm before publishing/scoring. Distinguish lead form, availability and actual booking; no medical/diet guarantees. |
| A17 seasonal; A22 bento | Christmas products/prices in an image, dates in alt without year. Brief's bento/cupcakes and Ø12 size do not prove products. | SEO-B-17/S2 and GEO-C-01 for real seasonal state/year; SEO-A-10 owner/evidence gate for bento. Do not score against these as a live offer. |
| A19 proof/reviews | Quote text exists but source/stars not established; separate from GBP reviews. | SEO-B-21/A-14, GEO-A-02/GEO-A-03 for true provenance and corrections. |

*L4. Local answer/source check extending SEO L2; profile edits are not part of this audit.* Match one public place with owner-approved business identity and Krzyszkowice in gmina Myślenice before comparing fields (not the same-name locality near Wieliczka). Record category vs custom cakes (verify Polish selection; not schema `Bakery`), services vs confirmed Offer (no unverified wedding/bento/diet/delivery), description vs brand/locality/site without promotional promises (reuse L2), and authentic consented photos vs actual gallery work. Compare website destination (canonical apex), pickup/area/hours/address visibility vs Contact and eligibility, and real public contact channel/pin if approved. If no verified match or field isn't exposed, mark `unconfirmed` or `not publicly visible`; don't assume profile absence or create a duplicate. Compare the Google generated wording, Maps/place card and clicked result separately; classify source `direct link / matching candidate / unknown`. Never upload customer images, names, order details or private address/credential evidence.

*M4. Search Console measurement worksheet.* Record property scope, report name/availability, data dates in PT, release marker with Polish timestamp, country Poland, device, text-based or multimodal, canonical route/group, aggregation mode and finalized vs preliminary state. Start with monthly or comparable 28-day windows; annotate seasonality and pre/post Hostido deployment even for the same apex. Dedicated **Generative AI performance (Search)** is AIO + AI Mode link impressions together, by page, country, device and time, no documented individual feature dimension, query, clicks, CTR or position there. Export aggregates via UI if visible. Separate Discover report is not Search; Labs is excluded. Treat missing report/data as unknown; export zeros can represent not-available values. Don't sum URL rows into property totals or add this series to Web. The standard Web series still carries Search traffic from both features; ordinary click counts are external clicks, AIO links take the block's position, AI Mode uses ordinary position principles and treats a follow-up as a new query; impressions follow visibility rules for expanded/scrolled elements. Neither Web (including `webMultimodal`) nor Google's origin-only referrer isolates these AI visits or conversions. Don't build an API/dashboard on an assumed AI dimension; check docs again before automating. Pair aggregate trends with T3/P4 and consented enquiry outcomes without joining them at query/user level.

*P4. Google-only D2 overlay; prompts/CSV stay unchanged.* All P01–P30 × both Google surfaces are **not observed**, no competitors or links captured. Reuse D2 cadence and T3 scoring. Manually run verbatim in ordinary Search (no Web-only filter) and separately Tryb AI in a fresh conversation, in a real local Polish environment. A consistent adult signed-in cohort is a reproducibility choice, not a current AIO launch condition; if comparing signed-out, different device or account context, use distinct runs. Record town (not precise location), PL interface, device, timestamp, sign-in yes/no, experiment status, and whether mode was available. No automation, uploads, private data, or session/account sharing.

- Preserve original CSV fields. In `notes`, capture `run_state=completed|unavailable|blocked|not_run`; `response=overview|answer|links_only|none|unknown`; `pack=present|absent|unknown`; `place_card=present|absent|unknown`; `match=apex_support|other_host|unlinked_mention|none|unknown`; `visibility=initial|expanded|unknown` for sources as applicable. A completed Search result with no Overview is a non-trigger; unavailable/blocked/not-run is not. A Mode tab or links-only fallback is not a generated answer. Pack/Maps/GBP links and adjacent classic links aren't apex supporting links. Count an apex link only when it supports the actual generated answer; keep actual URL/fragment, old vs new landing and exact other sources; don't infer origin of an unlinked claim or convert PDF/organic competitor snippets into citations.
- Use D1 v2 for expected owners and T3 for unknowns: notably P10/P24 communion, P14 wedding-specific, P17 bento, P18 delivery, P27 current seasonal offer and P30 gluten-free are validation/negative controls as applicable, not promised apex hits. P03 expects Contact; generic tiered/price answers point to Offer; P18 logistics belongs to Contact only if confirmed. P07 public review source, not a claimed GBP match. Preserve multiple valid routes where the prompt reasonably asks two things.
- For each run and intent group report completed/attempted, AIO triggers ÷ completed conventional searches, generated Mode replies ÷ completed Mode runs, and within observed generated answers the fraction with an apex support link; show counts and keep unlinked mentions distinct. Track pack overlap and review competitor links by domain and actual destination. Expand source cards consistently and note collapsed vs expanded; optional “Podaj źródła (linki).” outside the base rows only in AI Mode, not a substitute query for an AIO. Record safe/redacted evidence locally, no request to submit audit files or user data to Google. If T0 missed, call the first later run post-launch, not an inferred baseline.

**Open questions for the owner**

- **Needs owner input (AIO-B-01/C-01):** Czy masz dostęp do właściwości domenowej nulocake.pl w Search Console? Jaka jest efektywna opcja w „Ustawienia → Generatywna AI w wyszukiwarce”, czy któraś właściwość podrzędna ją nadpisuje i czy widać raport skuteczności generatywnej AI w wyszukiwarce oraz zakres dostępnych dat?
- **Needs owner input (AIO-A-02, reuses SEO-A-07):** Czy istnieje wizytówka Nulo Cake, do której możesz podać publiczny link, i czy dotyczy pracowni w Krzyszkowicach w gminie Myślenice? Czy odbiór po uzgodnieniu jest aktualny i jaki zakres danych lokalizacji można publikować zgodnie z zasadami profilu?
- **Needs owner input (AIO-A-01, reuses SEO-A-09/A-10/A-11/S2):** Dla których okazji możesz potwierdzić realne realizacje i ofertę, zasady terminu/rezerwacji, dopuszczalne rozmiary, dowóz lub jego brak oraz zatwierdzone informacje o alergenach? Czy plakat świąteczny dotyczy bieżącej oferty i jakie daty są zatwierdzone?
- **Needs owner input (AIO-C-02, reuses GEO-C-02):** Kto wykona oba warianty panelu D2 w prawdziwej polskiej lokalizacji przed publikacją, jeśli to jeszcze możliwe, i powtórzy go po wdrożeniu bez udostępniania prywatnych danych?

**Not recommended**

- Special AI schema, files or submission service for Google eligibility; `llms.txt` in GEO is optional and unrelated to this gate. No forced Merchant Center or merchant/brand chat-agent enrollment for this enquiry-only custom service, no fabricated product inventory or storefront.
- Separate pages for every fan-out rephrase/town, guessing what Google actually searched, bot-only summaries, targeting a trigger percentage as a business outcome, or inventing wedding/diet/delivery availability to fill a row.
- Treating Google-Extended, an image-preview directive, robots.txt or `data-nosnippet` as a privacy boundary, an AI-only Google Search opt-out, or a substitute for checking the Search generative AI control.
- Calling impressions citations, reporting unavailable data as zero, deriving AI click counts or conversion attribution from ordinary Web aggregates, referrers, URL fragments, a Maps card or the presence of the Tryb AI tab.

**Leads**

- **Already-run GW (area 0):** GW-F26/D2 protocol and answer key — current Polish Help supersedes the original signed-in/adult rollout qualifier; score Google with P4/T3 and D1 v2, never substitute GW-F25 results for panel rows.
- **Already-run SEO (area 1):** SEO-B-11/C-14 / Plan A launch checklist — add E4 effective property-setting check (including inherited/override state), combined AI impressions visibility separately, and live apex HTML/header acceptance. No new crawler or modified migration scope.
- **Already-run SEO (area 2):** D1 v2 shared pickup row, F2 and SEO-A-09/H2 vs `src/pages/kontakt.astro:72–77` / `ContactMap.astro:20–30` — update current-state note for personal pickup by arrangement, still owner-gated; SEO-A-07/L2 remains profile source of truth. Caveat SEO-C-18/A2: ordinary Google referrer does not isolate Search AI.
- **Already-run GEO (area 3):** GEO-B-01/R2 and GEO-C-02/T3 — independent Search Console Search generative AI control and dedicated combined AI-impressions report; neither changes the Google-Extended owner decision nor establishes T0.
- **CIT:** P4 distinguishes Google attribution cards, third-party and observed old/apex links and place cards; preserve original fragment separately from canonical landing; use only observed sources.

**Conflicts**

- **Area 4 brief's “only Googlebot access, preview controls and `noindex`” vs current Search docs:** indexed/snippet-eligible remains the page requirement, but Nov 24 attribution/controls explicitly add effective Search generative AI inclusion. Control is already rolled out according to Help, default Include or inherited, and not a Google-Extended instruction. GEO R2's lanes remain valid; use AIO-B-01/E4 for the separate control.
- **Web-only reading of the brief vs current Search Console:** overall Web remains correct, but separate Search AI impressions were announced June 3 and reported globally rolled out Aug 31. Combined AIO/Mode, not a per-feature click/traffic filter. Resolve with AIO-C-01/M4 and owner observation for property visibility.
- **GW-F26 / D2 original launch condition:** current Polish Help says AIO availability for all users in supported markets/languages. Keep the dated launch fact, use a like-for-like sign-in cohort, and don't imply this account or query triggered.
- **D1 v2 shared fan-out “Address only” / SEO-A-09 baseline vs refreshed Contact; D2 seasonal expectation:** current Contact states personal pickup with time agreed at reservation. This supplements historical observations (GEO-F01), not a confirmed operating policy or delivery/hours claim. D1 v2 remains authoritative for routes; apply T3/F4 owner gates including yearless Christmas offer and 20 zł per portion without “od”.

## 5. Vector Search Optimization (`VEC`)

**Status:** in progress. Reusing the shared build at `b494b5396d5ed2ba7f1dad24a4881ea3b3dc8e68` (2026-11-30 23:46:41 +01:00, clean at build, same temporary Astro host/base, 6 pages and 110 optimized assets). Plan A only.

**Checklist**
- Page-by-page extracted text, whitespace, reading order and attribute-only facts — in progress.
- Boilerplate, repeated controls, and duplicated customer text — in progress.
- Self-contained Polish passages and semantic chunk boundaries — in progress.
- Vocabulary and exact-phrase fit against D1 v2, without redoing keyword research — in progress.
- Private local multilingual embedding and lexical contrast, with calibrated interpretation — in progress.
