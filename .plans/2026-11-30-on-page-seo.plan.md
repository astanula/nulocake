# Execution Progress Checklist

- [x] Phase 1: Refine page titles and descriptions
- [x] Phase 2: Make the Kontakt location easier to use
- [x] Phase 3: Add business details to the shared footer
- [x] Phase 4: Verify metadata, contact, and footer behavior

Source: [SEO low-hanging fruits](./seo-low-hanging-fruits.md), items 5, 6, 11, and 12. These changes can ship at `https://astanula.github.io/nulocake/` and carry over unchanged to `https://nulocake.pl/`. Do not change the Astro `site` or `base`, add absolute site URLs, or take on sitemap, canonical, or `robots.txt` work. The [production SEO plan](./2026-11-30-production-seo.plan.md) handles the cutover separately and should preserve whichever page metadata is in place at that point.

## Phase 1: Refine page titles and descriptions

* **DependsOn:** None
* **Objective:** Give visitors clearer page labels in browser tabs and more specific snippets in search results. The live pages already have unique titles, and all five public pages already provide individual descriptions, so keep what works.
* **Requirements Addressed:**
  * Item 5: Improve titles where the current labels are too generic.
  * Item 6: Improve descriptions where the existing copy does not explain what the page offers.
* **Implementation Steps:**
  * [x] Step 1: In [oferta.astro](../src/pages/oferta.astro), change the title to `Torty na zamówienie – oferta i cennik | Nulo Cake`. In [galeria.astro](../src/pages/galeria.astro), use `Galeria tortów artystycznych | Nulo Cake`. Keep the home, about, and contact titles and leave the font preview title alone.
  * [x] Step 2: In [oferta.astro](../src/pages/oferta.astro), use a description that reflects the sections already on the page: `Sprawdź smaki, dekoracje i ceny tortów na zamówienie. Dobierz wielkość tortu i dowiedz się, jak złożyć zamówienie.` In [kontakt.astro](../src/pages/kontakt.astro), replace the generic invitation with practical details: `Skontaktuj się z Nulo Cake telefonicznie, mailowo lub przez formularz. Sprawdź adres i dojazd w Krzyszkowicach.` Keep the current home, gallery, and about descriptions, which already distinguish the pages.
  * [x] Step 3: Pass the copy through the existing `title` and `description` props in [Layout.astro](../src/layouts/Layout.astro). Keep one server-rendered `<title>` and one `<meta name="description">` per public route; no change to the shared rendering logic is needed.

## Phase 2: Make the Kontakt location easier to use

* **DependsOn:** None
* **Objective:** Keep the business address visible and copyable whether or not a visitor loads the map. Clarify pickup or delivery in plain Polish only if the business confirms the policy.
* **Requirements Addressed:**
  * Item 11: Improve the existing contact page without rebuilding contact methods that are already present.
* **Implementation Steps:**
  * [x] Step 1: Keep the existing phone, email, [form](../src/components/contact/ContactForm.astro), and [Instagram, Messenger, and WhatsApp links](../src/components/contact/ContactChannels.astro) in place. The source audit found no missing core contact flow. Do not infer a public Facebook profile URL from the Messenger recipient.
  * [x] Step 2: In [ContactMap.astro](../src/components/contact/ContactMap.astro), move the configured address out of the placeholder that is replaced by the iframe. Render it once as selectable text next to the directions link so it remains accessible before and after the map loads. Keep the consent-by-click behavior, map-button description, and keyboard focus handoff. Follow [DESIGN.md](../DESIGN.md) and reuse existing layout and typography tokens.
  * [x] Step 3: Add the owner-confirmed pickup note in [kontakt.astro](../src/pages/kontakt.astro) next to the location: `Odbiór osobisty w Krzyszkowicach — godzina do ustalenia przy rezerwacji tortu.` Do not publish a delivery promise or service area.

## Phase 3: Add business details to the shared footer

* **DependsOn:** None
* **Objective:** Add the business locality and a direct email link to the sitewide footer while keeping it compact and preserving the existing version and tooltip behavior.
* **Requirements Addressed:**
  * Item 12: Show consistent business identity, locality, and contact information in the footer.
* **Implementation Steps:**
  * [x] Step 1: Update [Footer.astro](../src/components/Footer.astro) once rather than editing pages individually. Keep the existing `Nulo Cake` copyright/version line and add `Krzyszkowice` plus a visible, keyboard-focusable email link outside the tooltip trigger. Reuse the email label and `mailto:` link from [contact.ts](../src/config/contact.ts). Add an explicit locality to that shared configuration rather than parsing the street address; keep the full formatted address unchanged for the map and directions.
  * [x] Step 2: Use the existing footer width, padding, colors, and responsive media tokens from [DESIGN.md](../DESIGN.md). Let the details wrap at narrow widths. Leave the existing footer dock and normal-flow integrations intact; the [snap layout](../docs/architecture/word-based-scroll-animation-system.md) already accounts for the dock's height and keeps the dock inert outside the final section.

## Phase 4: Verify metadata, contact, and footer behavior

* **DependsOn:** Phase 1, Phase 2, Phase 3
* **Objective:** Confirm the changes behave as intended on both hosting paths and do not disrupt page navigation, contact controls, or the footer dock.
* **Requirements Addressed:**
  * Items 5 and 6: Confirm unique titles and accurate descriptions in the rendered head.
  * Items 11 and 12: Confirm location and business details remain usable without contact or layout regressions.
* **Implementation Steps:**
  * [x] Step 1: Follow [the project testing guide](../docs/testing.md) and run focused tests only when the user asks. Inspect the built HTML for each of the five public routes: one non-empty, unique title and description per route, with the expected Polish copy. Check that the metadata updates when navigating between pages with Astro's client router.
  * [x] Step 2: On `/kontakt/`, check that the address and directions work before the map loads and remain available after clicking the map button. Confirm the iframe is not loaded before interaction and that the form and existing contact links remain available. Do not send a real enquiry as part of verification.
  * [x] Step 3: Check the footer on a normal-flow page and on the final sections of `/`, `/oferta/`, and `/o-mnie/`. Cover a narrow viewport, desktop, and reduced motion. Check that it does not overlap content, the email link is keyboard-accessible when the footer is visible, and the tooltip still works. Verify at the current `/nulocake/` base and in an isolated root-based preview without changing deployment settings or DNS.

  Verification was added as [seo-contact-footer.spec.ts](../tests/e2e/seo-contact-footer.spec.ts). The focused suite passes all 6 Chromium tests. A separate root build using `--base / --site https://nulocake.pl` was served locally; all five public routes returned `200`, rendered the expected titles, and contained no `/nulocake/` asset paths. The final `dist` build was restored to the current GitHub Pages base.
