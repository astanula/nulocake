# Set Up Google Search Console for nulocake.pl

Prepared: 2026-12-05.

This is an owner-operated setup guide, not confirmation that Google Search
Console (GSC) is configured. Repository settings were inspected; the Google
account, current DNS, and live website were not checked while writing it.
Google and Hostido menu labels may vary by language and interface version.

## 1. Scope and Prerequisites

Use these values, not the brand name `nulo.cake` or the former GitHub Pages URL:

| Item | Value |
| --- | --- |
| Production website | `https://nulocake.pl/` |
| Recommended GSC property | Domain: `nulocake.pl` |
| Optional focused property | URL prefix: `https://nulocake.pl/` |
| Hosting and documented DNS provider | Hostido / DirectAdmin |
| Sitemap to submit | `https://nulocake.pl/sitemap-index.xml` |
| Robots file | `https://nulocake.pl/robots.txt` |
| Production document root | `domains/nulocake.pl/public_html` |

Have access to:

- A Google account controlled by the business owner, with recovery options and
  two-step verification enabled.
- Existing GSC properties, if the WordPress version used Search Console.
- Hostido DirectAdmin and permission to add a DNS TXT record.
- The repository and normal deployment process only if a site fix or fallback
  HTML verification is needed.

GSC is free. It requires neither Google Analytics, Google Tag Manager, a
WordPress plugin, nor a tracking script or GSC API key in the Astro site.

### What the repository already provides

- `astro.config.mjs`: production `site: 'https://nulocake.pl'`, `base: '/'`,
  and `@astrojs/sitemap`. The sitemap excludes `/fonts-preview`.
- `src/layouts/Layout.astro`: canonical URLs using the production origin,
  with trailing slashes and without query strings.
- `public/robots.txt`: allows crawling and advertises the sitemap index.
- `public/.htaccess`: permanent `301` redirects to HTTPS without `www`.
- `src/pages/fonts-preview.astro`: an intentional `noindex` directive.
- No Google verification HTML file or `google-site-verification` meta tag was
  found in the inspected source. DNS-based verification cannot be determined
  from repository files.

Do not reinstall sitemap support or change the production domain for GSC.
Deployment details are in [the Hostido guide](../docs/instrukcja-wdrozenia-hostido.md).
Follow its current migration status; this document does not authorize a deploy.

## 2. Preserve Existing Access First

1. Sign in at <https://search.google.com/search-console/> with the owner's
   Google account. Open the property selector and look for `nulocake.pl` and
   any `http`, `https`, `www`, or non-`www` URL-prefix properties.
2. If the desired property exists, reuse it. In **Settings -> Ownership
   verification** and **Users and permissions**, check the verification method
   and who has access. If another account owns it, ask that owner to grant
   access, or verify ownership yourself using DNS.
3. Keep existing properties and useful historical data. A new Domain property
   does not merge or transfer historical reports from URL-prefix properties.
   Export important existing reports as a baseline before comparing changes.
4. If verification depended on a WordPress plugin, meta tag, or uploaded file,
   establish DNS verification before removing that method where possible.
   Keep verification records/files until the replacement is confirmed.

Replacing WordPress with Astro on the same domain does **not** require GSC's
**Change of Address** tool. Do not submit a move to or from GitHub Pages as part
of this setup. A genuine future domain move requires a separate migration plan.

## 3. Verify the Domain Property with DNS

### 3.1. Obtain Google's record

1. In the property selector, choose **Add property**.
2. Select **Domain** and enter exactly `nulocake.pl`, with no protocol,
   `www`, path, or trailing slash.
3. Continue and select TXT verification if offered multiple DNS record types.
4. Copy the complete value supplied for your account:

   ```text
   google-site-verification=PASTE_THE_VALUE_FROM_GOOGLE
   ```

The value above is a placeholder. Use Google's real value, not this example.
A Domain property covers HTTP, HTTPS, and subdomains, including `www`.
You do not need four separate properties to cover the website variants.

### 3.2. Add one TXT record in Hostido

1. Save a copy of the current DNS zone before making changes.
2. Confirm the authoritative DNS provider. The migration documents identify
   Hostido, but if nameservers have changed, add the record at the provider
   currently authoritative for `nulocake.pl`, not merely at the registrar.
3. In Hostido, open **DirectAdmin -> nulocake.pl -> DNS Management**
   (`Zarzadzanie DNS`), then add a TXT record:

   | Field | Value |
   | --- | --- |
   | Type | `TXT` |
   | Name / Host | Zone apex: `@`, blank, or `nulocake.pl.` as the form requires |
   | Value | Complete `google-site-verification=...` value from GSC |
   | TTL | Keep the provider default; `3600` seconds is suitable if required |

4. Check the saved owner name is `nulocake.pl`, not `www.nulocake.pl`,
   `_google.nulocake.pl`, or `nulocake.pl.nulocake.pl`.
5. Save it as an **additional** TXT record. Do not replace existing TXT records,
   especially SPF, DKIM, DMARC, or other verification records. Let the panel
   handle quotation marks; avoid adding an extra literal pair.

**Do not change nameservers, A, AAAA, CNAME, MX, or mail settings.** Domain
verification only needs this TXT addition; it must not interrupt the website
or `kontakt@nulocake.pl`.

### 3.3. Check propagation and verify

Optional read-only checks to run in Windows PowerShell:

```powershell
Resolve-DnsName -Name nulocake.pl -Type NS
Resolve-DnsName -Name nulocake.pl -Type TXT
Resolve-DnsName -Name nulocake.pl -Type TXT -Server 8.8.8.8
```

Look for the exact Google verification value among the TXT answers. If
necessary, query a nameserver returned by the NS lookup with `-Server` to
distinguish an incorrect zone entry from recursive-resolver caching.

Return to GSC and click **Verify**. If it fails, confirm the name, value, and
authoritative provider first. Propagation can take up to a couple of days;
retry later rather than changing unrelated records.

After success, open the property and check **Settings -> Ownership
verification**. **Leave the TXT record in place permanently**: Google can
recheck it, and removing it can eventually remove verified-owner access.

## 4. Optional URL-Prefix Property and Fallback Verification

The Domain property is sufficient. Optionally add the URL-prefix property
`https://nulocake.pl/` for a view limited to the canonical HTTPS host. Google
may auto-verify it using your verified Domain property.

If DNS access is unavailable, a URL-prefix property can instead be verified
with an HTML file or meta tag. Neither method verifies a Domain property.

- **HTML file:** Download Google's exact file and add it to `public/` under
  its original name, for example `public/googleEXAMPLE.html`. Publish through
  the approved deployment process. Its matching root URL must return `200`
  with Google's unchanged content, publicly and without authentication.
- **HTML tag:** Copy Google's exact `<meta name="google-site-verification"
  content="...">` into the shared `<head>` in `src/layouts/Layout.astro`.
  Publish normally and confirm it appears in the homepage's HTML source,
  not only in a dynamically modified browser DOM.

Then click **Verify** for `https://nulocake.pl/` and retain the file/tag.
Do not use example tokens or overwrite `index.html` with a verification file.
These fallbacks require an explicit code/deployment change; none is made by
this guide.

**Deployment trap:** `.github/scripts/deploy-hostido.sh` can delete remote files
absent from `dist/` when `delete_obsolete=true`. An HTML verification file
uploaded only through DirectAdmin is not protected. Keep it in `public/` so
every build contains it, or use DNS verification instead.

## 5. Confirm the Live Site Is Indexable

Do this before requesting indexing. Repository configuration alone does not
prove the expected version is live. No automated test suite is required here.

| URL | Expected result |
| --- | --- |
| `https://nulocake.pl/` | `200`, indexable, canonical points to itself |
| `https://nulocake.pl/oferta/` | Same |
| `https://nulocake.pl/galeria/` | Same |
| `https://nulocake.pl/o-mnie/` | Same |
| `https://nulocake.pl/kontakt/` | Same |
| `https://nulocake.pl/robots.txt` | `200`, crawl allowed, correct sitemap URL |
| `https://nulocake.pl/sitemap-index.xml` | `200`, XML pointing to child sitemap(s) |
| `https://nulocake.pl/sitemap-0.xml` | `200`, current public canonical page URLs |
| `https://nulocake.pl/fonts-preview/` | Intentionally `noindex`, absent from sitemap |
| A made-up path, e.g. `/__gsc-missing-page-check__/` | Genuine `404`, not `200` or a homepage redirect |

For each of the five public pages, inspect the HTML source and response
headers: no `noindex` in robots/googlebot meta tags or `X-Robots-Tag`, exactly
one correct canonical, and meaningful title, description, and page content.
Important internal links must lead to the production URLs.

Open the sitemap index, then its linked sitemap rather than assuming a file
name forever. At the current scope, expect the five public pages listed above.
Do not include `/fonts-preview/`, old WordPress URLs, localhost, GitHub Pages,
`/nulocake/` prefixes, or query-string duplicates.

Read-only HTTP examples for Windows PowerShell:

```powershell
curl.exe --fail --silent --show-error https://nulocake.pl/robots.txt
curl.exe --fail --silent --show-error https://nulocake.pl/sitemap-index.xml
curl.exe --fail --silent --show-error https://nulocake.pl/sitemap-0.xml
curl.exe --silent --show-error --dump-header - --output NUL "http://www.nulocake.pl/oferta/?gsc_check=1"
curl.exe --silent --show-error --dump-header - --output NUL "https://nulocake.pl/__gsc-missing-page-check__/"
```

Check HTTP and HTTPS variants with and without `www`: noncanonical variants
should permanently redirect to HTTPS without `www`, preserve the path and
query string, and finish on the intended page without loops. A redirect chain
can include hosting-level rules; verify the destination, not just the first hop.
HTTPS on `www` also needs a valid certificate before it can redirect.

Do not add `Disallow: /fonts-preview/`: Google must be allowed to crawl the page
to see its `noindex`. Do not block CSS, JavaScript, or required image assets.
Fix publishing, certificate, access-control, or indexing issues before proceeding.

## 6. Submit the Sitemap and Inspect Key URLs

### 6.1. Submit the sitemap index

1. Select the `nulocake.pl` Domain property in GSC.
2. Open **Indexing -> Sitemaps** (`Mapy witryn`).
3. Submit `https://nulocake.pl/sitemap-index.xml`. If a URL-prefix property's
   form already displays the origin, enter only `sitemap-index.xml`.
4. Revisit the submission until the status is **Success** and check the last
   read date and discovered URLs. Processing is not necessarily immediate.

Submit the index once; you need not separately submit `sitemap-0.xml` or
resubmit after every deployment. Google can refetch the same index as it changes.
If an old WordPress sitemap is listed, submit the new index first, then remove
the obsolete submission if it is no longer valid. Removing a sitemap submission
does not delete its pages from Google's index.

### 6.2. Inspect the five canonical pages

For each public URL in section 5:

1. Paste the full URL into GSC's top **URL inspection** bar.
2. Review the indexed result, if any: indexing status, last crawl, crawl
   permission, indexing permission, and declared/Google-selected canonical.
   The Google-selected canonical should eventually match the intended URL.
3. Run **Test live URL**. Check that Google can fetch the page and inspect
   **View tested page**, including the screenshot, HTML, and resource errors
   where available. The live test is not proof that a URL is already indexed
   and does not predict Google's final canonical choice.
4. For the homepage, offer, and about pages, check the animation-heavy content
   carefully. Important text should exist in the returned HTML; do not assume
   Google will scroll, click section dots, or operate selectors to discover it.
   Use rendered HTML as well as the screenshot; an initial animation frame
   alone is not proof of missing content.
5. If the page is eligible but absent or significantly updated, click
   **Request indexing** once. Start with the homepage and offer, then the other
   public pages. Respect quotas; repeated requests do not speed processing.

Do not request indexing for `/fonts-preview/`, redirecting variants, or missing
pages. A successful live test or request is not an indexing or ranking guarantee.
Discovery and indexing can take days or weeks.

## 7. Configure Access, Notifications, and Monitoring

1. In **Settings -> Users and permissions**, keep the business owner as a
   verified owner. Add collaborators through their own Google accounts:
   **Full** for active SEO work or **Restricted** for read-only reporting.
   Do not share passwords or grant ownership unnecessarily.
2. Check GSC's user-level **Email preferences** and keep relevant notifications
   enabled. Ensure someone actually reads verification, indexing, security,
   and manual-action messages. A trusted second owner is optional; give them
   independent verification and secure their account if adding one.
3. Review **Security & Manual Actions -> Security issues** and **Manual
   actions**. An existing domain can carry issues from its previous site.
4. Review **Indexing -> Pages**, the **HTTPS** report, and **Experience -> Core
   Web Vitals** where available. In **Settings -> Crawl stats**, investigate
   persistent host availability or server errors.
5. Establish a **Performance -> Search results** baseline: Web search, clicks,
   impressions, CTR, and average position. Review pages, queries, countries,
   and devices; use a Poland filter when useful, not as a site-targeting setting.
   Compare equivalent date ranges and brand versus non-brand queries.
6. Review the **Links** report once data is available. Check enhancement reports
   only when Google exposes them for detected, supported structured data.
   A missing report is not automatically a setup failure.

Expect sparse or unavailable data initially, especially for a small local
business. Core Web Vitals requires enough real-user field data; "not enough
data" does not mean broken verification. Search reports are delayed and do not
measure contact-form submissions or all website visits.

Optional, not required for completion:

- If GA4 already exists, link the appropriate GA4 web stream and matching GSC
  property through GA4's Search Console links, using accounts with the required
  permissions. This does not itself install analytics or configure consent.
- Maintain a separate Google Business Profile for Maps/local visibility. GSC
  verification is not Business Profile verification and does not create a listing.
- Check existing contact-page structured data with Google's Rich Results Test.
  Valid markup does not guarantee a rich result or require adding fabricated data.

There is no GSC setting to force rankings, choose a preferred `www` host, or
set a `.pl` site's country targeting. Use redirects and canonicals for host
consistency. Do not look for the retired Mobile Usability report.

## 8. Troubleshooting

| Symptom | What to check or do |
| --- | --- |
| DNS verification fails | Confirm the authoritative provider, apex TXT owner, exact token, and propagation. Do not overwrite SPF or add the token under `www`. |
| Verification later disappears | Check the TXT record still exists, or that the deployed HTML verification file/tag survived migration and cleanup. Reverify with the owner's account. |
| Sitemap says "Couldn't fetch" | Open the exact submitted URL and linked XML, check `200`, certificate, authentication/WAF restrictions, server availability, and absence of HTML error pages. Retry after fixing the cause. |
| Sitemap succeeds but pages are not indexed | Submission is discovery, not acceptance. Inspect an affected URL, its canonical, robots directives, content, and internal links. |
| "Discovered - currently not indexed" | Google knows the URL but has not crawled it yet. Confirm accessibility and internal links; allow time rather than repeatedly submitting it. |
| "Crawled - currently not indexed" | Review useful unique content, rendering, duplication, and canonical signals. Correct a real issue if found; do not treat request indexing as a guaranteed fix. |
| Google selects another canonical | Compare the indexed and live versions, redirects, canonical tag, sitemap, and internal links. Allow recrawling after corrections. |
| "Excluded by 'noindex' tag" | Expected for `/fonts-preview/`, not for the five public pages. Check both HTML and HTTP headers. |
| Redirected URLs or old WordPress URLs are excluded | Often expected: only canonical current pages belong in the sitemap. The approved migration intentionally leaves removed WordPress paths as `404`; do not add blanket homepage redirects. |
| Soft `404` | Check the actual response and meaningful page content. Missing paths must return real `404`, not a success response containing an error or homepage. |
| No performance or Core Web Vitals data | Confirm property/filter scope and allow collection time. Low traffic can prevent field reports from appearing. |

Use **Validate fix** only where GSC offers it and after the underlying issue
has actually been corrected. Old examples and counts can remain until recrawled.
Do not use **Removals** for routine migration cleanup: it is a temporary hiding
tool, not a substitute for correct HTTP status, `noindex`, or access control.
The general Indexing API is not intended for this cake website; do not set it
up to bulk-submit ordinary pages.

## 9. Completion and Maintenance Checklist

Setup is complete when ownership, sitemap submission, live inspection, and
responsibility for monitoring are established. Waiting for all pages to be
indexed is a follow-up, not a reason to claim verification failed.

- [ ] Existing properties/access reviewed; useful historical data retained.
- [ ] Owner-controlled Google account secured and Domain property verified.
- [ ] Correct apex TXT record retained; website and email DNS left intact.
- [ ] Optional URL-prefix/fallback method documented, if used.
- [ ] Five public pages and sitemap checked against the live deployment.
- [ ] Sitemap index submitted successfully; obsolete submissions reviewed.
- [ ] Public URLs inspected; indexing requested where appropriate.
- [ ] `/fonts-preview/` remains `noindex` and excluded from the sitemap.
- [ ] Users, notifications, security issues, and manual actions reviewed.
- [ ] Owner and review schedule recorded without passwords or tokens.

Record the property name, setup date, responsible person, sitemap status/date,
and any unresolved issues in the team's normal notes. Do not mark migration
steps complete solely because this guide has been written.

During the first month, review indexing and sitemap reports weekly. Thereafter,
review monthly and after significant deployments. After changes to URLs,
redirects, robots directives, canonical generation, DNS, or verification
methods, repeat the relevant checks and retain the verification record.

## References

Official references for checking current instructions and UI details; these
links were not fetched as part of preparing this repository-based guide:

- [GSC: Add a website property](https://support.google.com/webmasters/answer/34592)
- [GSC: Verify site ownership](https://support.google.com/webmasters/answer/9008080)
- [GSC: Sitemaps report](https://support.google.com/webmasters/answer/7451001)
- [GSC: URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
- [Google: Ask for recrawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Hostido: Add a TXT record in DirectAdmin](https://hostido.pl/baza-wiedzy/wpis/85/jak-dodac-rekord-txt-w-panelu-directadmin)
