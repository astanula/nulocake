# GW network snapshot (2026-11-30, about 17:15–17:26 UTC)

Collected by the `GW` auditor. Scripts and raw JSON stay outside the repo. Nothing from the old WordPress site was inventoried (scope decision): only status codes, headers, robots.txt, sitemap presence and the routes of the new project were checked.

## Vantage point and limits

- Requests went out from a corporate network through a **TLS-intercepting proxy (Netskope)**. curl 8.14.1 with Schannel, HTTP/1.1 only, `--ssl-no-revoke` (the proxy blocks revocation checks).
- What this hides: the real TLS certificate (the proxy re-signs it; the real one was read from Certificate Transparency instead), HTTP/2/HTTP/3 negotiation, and possibly transfer compression. Status codes and origin headers (`Server`, `Location`, `Vary`, `Alt-Svc`) pass through.
- The proxy blocks AI-vendor domains (openai.com, perplexity.ai, claude.com answered with a proxy `403`, `X-Direct-Response: true`) and direct-IP requests. So no AI engine could be queried from here (see the prompt panel).
- A spoofed user agent tests only user-agent rules, not IP-based ones (real crawlers come from their published IP ranges; Imunify360-style protection can verify search bots by reverse DNS).
- Repeat all checks from an unproxied connection before and after the switchover.

## DNS (nslookup through the corporate resolver)

| Name | Type | Value |
|---|---|---|
| `nulocake.pl` | A | `185.110.51.187` |
| `www.nulocake.pl` | A | `185.110.51.187` (A record, no CNAME) |
| `nulocake.pl`, `www` | AAAA | none |
| `nulocake.pl` | NS | `ns1/ns2/ns3.hostido.net.pl` |
| `nulocake.pl` | MX | `10 mail.nulocake.pl` |
| `nulocake.pl` | TXT | `v=spf1 a mx include:spf.hostido.pl -all` |
| SOA | serial | `2025100401`, default TTL 3600 |

Matches the snapshot in `docs/instrukcja-wdrozenia-hostido.md` §2.2 (2026-11-29).

## TLS (crt.sh Certificate Transparency, not the intercepted handshake)

Latest certificate: Let's Encrypt (YE2), issued 2026-09-26, expires **2026-12-25**, SANs `nulocake.pl`, `www.nulocake.pl`, `mail.nulocake.pl`. Earlier certificates were renewed every 2–3 months since 2025-10-04 (automatic renewal in place).

## nulocake.pl today (old WordPress on Hostido)

Redirect chains (browser user agent):

| Start URL | Chain |
|---|---|
| `http://nulocake.pl/` | 301 → `https://nulocake.pl/` → 200 |
| `https://nulocake.pl/` | 200 |
| `http://www.nulocake.pl/` | 301 → `https://www.nulocake.pl/` → 301 → `https://nulocake.pl/` → 200 (two hops) |
| `https://www.nulocake.pl/` | 301 → `https://nulocake.pl/` → 200 |
| `http://nulocake.pl/kontakt/` | 301 → `https://nulocake.pl/kontakt/` → 301 → `https://nulocake.pl/` → 200 |
| `https://www.nulocake.pl/oferta/` | 301 → `https://nulocake.pl/oferta/` → 200 |

Server and headers (home page, browser UA):

- `Server: LiteSpeed`; `Alt-Svc: h3-29=":443"; ma=2592000` (HTTP/3 advertised); `Content-Encoding: br` or `gzip` depending on `Accept-Encoding`; `Vary: Accept-Encoding,User-Agent`.
- No `Strict-Transport-Security`, no `Cache-Control` on the HTML. A static theme CSS file returned `Cache-Control: public, max-age=604800`, `Expires`, `ETag`, `Last-Modified` (unknown whether from server defaults or the WordPress `.htaccess`).
- WordPress 7.1.5 + Elementor 3.32.4 + Astra theme; `wp-login.php` answers 200.

Identity signals the old home page publishes (relevant to what engines may currently believe): `<title>Kontakt - nulo.cake</title>`, `<html lang="en-US">`, `og:site_name` and JSON-LD `WebSite`/`Organization` name **"nulo.cake"**, `og:locale en_US`, canonical `https://nulocake.pl/`, `meta robots index, follow`, meta description starting "Kontakt Adres 32-445 Krzyszkowice 756 Telefon +48 500 268 600 EMail kontakt@nulocake.pl…", `article:published_time 2025-10-15`.

robots.txt and sitemaps:

- `https://nulocake.pl/robots.txt` → 200 `text/plain`:
  ```text
  User-agent: *
  Disallow: /wp-admin/
  Allow: /wp-admin/admin-ajax.php

  Sitemap: https://nulocake.pl/sitemap_index.xml
  ```
- `/sitemap_index.xml` → 200 `application/xml`, a `sitemapindex` with 2 child sitemaps (URLs not listed). `/sitemap.xml` → 301 `/wp-sitemap.xml` → 301 `/sitemap_index.xml`. `/sitemap-index.xml` (the name Astro's integration generates) → 404. `/llms.txt` → 404. `/favicon.ico` → 404 (plain LiteSpeed 404 page).

Routes of the new project on the current host:

| Path | Today |
|---|---|
| `/oferta/` | 200 "Oferta - nulo.cake" |
| `/oferta` | 301 → `/oferta/` |
| `/galeria/` | 200 "Galeria - nulo.cake" |
| `/o-mnie/` | 404 (WordPress 404 page, HTTP 404) |
| `/kontakt/` | 301 → `/` (the WordPress home is the contact page) |
| `/fonts-preview/` | 404 |
| `/gw-nonexistent-20261130/` | 404 (HTTP 404, ~106 KB WordPress page) |

## Crawler user-agent comparison on Hostido (nulocake.pl)

Three URLs per user agent, 1 s between requests: home (`/`), `/robots.txt`, and a static theme CSS file (served by LiteSpeed without PHP). Baseline: browser UA → 200, 132,792 bytes; robots 116 bytes; CSS 45,731 bytes.

| User agent (token) | Home | robots.txt | Static CSS | Same body as browser |
|---|---|---|---|---|
| Browser (Chrome 142), curl default, empty UA, python-requests | 200 | 200 | 200 | yes |
| Googlebot smartphone / desktop | 200 | 200 | 200 | yes |
| Google-InspectionTool, GoogleOther | 200 | 200 | 200 | yes |
| bingbot | 200 | 200 | 200 | yes |
| **Applebot** | **403** | **403** | **403** | no (1,242-byte LiteSpeed "403 Forbidden", `Vary: User-Agent`) |
| OAI-SearchBot, ChatGPT-User | 200 | 200 | 200 | yes |
| **GPTBot** | **403** | **403** | **403** | no |
| Claude-SearchBot, Claude-User | 200 | 200 | 200 | yes |
| **ClaudeBot** | **403** | **403** | **403** | no |
| Perplexity-User | 200 | 200 | 200 | yes |
| **PerplexityBot** | **403** | **403** | **403** | no |
| CCBot | 200 | 200 | 200 | yes |
| Bytespider (control "bad bot") | 403 | 403 | challenge* | no |
| AhrefsBot (control) | challenge* | challenge* | challenge* | no |

`Google-Extended` and `Applebot-Extended` have no user-agent string of their own (robots.txt tokens only), so they cannot be tested this way.

Interpretation (facts, not a finding):
- A **user-agent rule** returns 403 to `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Applebot` and `Bytespider`, also for `robots.txt` and static files. So it acts before WordPress: either in the account's `public_html/.htaccess` (which the new site's `.htaccess` will replace) or server-wide at Hostido (which would persist). It cannot be told apart from outside.
- \* **Challenge layer:** after about 90 requests in about 3 minutes (≈ 30/min; the UA matrix ran ~17:19–17:21 UTC and 14 requests were answered 403), every request from this IP (including the browser UA) got `HTTP 200` from `Server: openresty/1.31.1.1` with a ~12 KB interstitial: title "Proszę czekać…" (Polish `Accept-Language`) or "One moment, please... Please wait while your request is being verified..." (no `Accept-Language`), `Cache-Control: no-store`, a strict CSP, no `meta robots`, JavaScript `setTimeout` + `location.reload`. The wording matches Imunify360 WebShield's anti-bot splash screen (identification is an inference from the page text and server). The challenge was still active at 17:23:48 UTC and gone at 17:25:49 UTC (2–4 minutes).
- The challenge is served with **status 200**, so a crawler that cannot run it receives "One moment, please…" as the page content.

## Current deployment: https://astanula.github.io/nulocake/

| Check | Result |
|---|---|
| `/nulocake/`, `/nulocake/oferta/`, `/galeria/`, `/o-mnie/`, `/kontakt/`, `/fonts-preview/` | all 200, `Server: GitHub.com`, `Cache-Control: max-age=600`, `Last-Modified: Sun, 29 Nov 2026 13:36:12 GMT`, no `X-Robots-Tag` |
| `/nulocake`, `/nulocake/oferta` (no slash) | 301 → trailing-slash URL |
| `http://astanula.github.io/nulocake/` | 301 → https |
| `https://astanula.github.io/robots.txt` | 404 "Site not found" (no user site, so no robots.txt can exist for this host) |
| `/nulocake/robots.txt`, `/nulocake/sitemap-index.xml`, `/nulocake/sitemap.xml` | 404 |
| `/nulocake/gw-nonexistent-20261130/` | 404 (GitHub Pages 404) |
| Parity with today's `dist/` | Same HTML except the footer build date (`v2026.11.29` deployed vs `v2026.11.30`) and the logo asset hash (`nulocake%20logo.Cdj9w8eA…svg` vs `…D61seHQE…svg`). Content is identical. |

The public copy has no canonical, no `noindex` and no robots.txt, and stays online until it is unpublished (spec §3.4).
