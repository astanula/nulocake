# Area 2 working evidence and complete drafts

Date checked: **2026-11-30**. Analysis only; no implementation, rebuild, tests, real form submissions, review requests or profile edits. Target: `https://nulocake.pl`, base `/`, HTTPS apex, directory URLs with a trailing slash. In future code, derive absolute site URLs from `Astro.site` and internal paths from the shared URL helper (SEO-B-01).

This file supplements the area 2 block in `progress.md`. It reuses GW's raw-build extraction, keyword research, image descriptions and seasonal transcription, plus area 1's technical decisions. It does not treat the old WordPress content as content to migrate. No Maps/admin account, Search Console, analytics, actual order records or owner confirmation was available. A search not returning a profile is **not** proof that the profile does not exist.

## 1. Verified evidence beyond the shared inventory

| Evidence | Observation and implication |
|---|---|
| `src/pages/index.astro:14,24,38–68` | Broad home title and aspirational H1; no place, maker name or address in the hero/story. The story is labelled “O nas” although the copy is first-person and the linked page is “O mnie”. |
| `src/pages/oferta.astro:17,25–35,40–109,145–169` | Generic title/description; no H1; first section starts at H2. Good substantive ingredient, decoration, price, size and ordering content already exists. Do not replace it with generic SEO prose. Ordering includes “wesele boho” as an example, but does not establish wedding capacity, delivery or consultation arrangements. |
| `src/pages/galeria.astro:81–128` | Meta description advertises “Torty weselne”; GW's photo inventory identifies no wedding cake among the 16 gallery photos. No visible text or contextual enquiry/offer link in main. The images themselves are useful original material, not evidence of a “thin-content penalty”. Alt fixes are already SEO-B-15. |
| `src/pages/o-mnie.astro:15–17,29–40,47–61` | Real first-person origin story, portrait, maker first name and Sanepid statement are present. H1 is personal greeting without business context; words touch across `<br>`. CTA goes to Gmail, unlike the configured business mailbox. |
| `src/pages/kontakt.astro:9–14,25–70`; `src/config/contact.ts:3–15` | Contact page holds the correct phone, configured mailbox and address. Map resolves an address query, not an identified Business Profile. H1 is conversational and has glued words in plain text (GW-F08). No pickup hours or service area can be inferred. |
| `src/config/homeTestimonials.ts:1–46`; `index.astro:123–137` | Eleven quotations have author labels only, no source/date/rating field. Five star icons are generated for **every** quote irrespective of source. That is not evidence the customer awarded 5/5 or that Google hosts these reviews. |
| `src/components/Footer.astro:6–13` | Copyright/developer inspector only, no NAP or privacy link. On snap pages the footer is intentionally docked and inert except in the last section. Adding NAP there alone does not make local context immediately visible in the hero. |
| `src/components/contact/ContactForm.astro:126–167,604–678` | No privacy notice/link by submit. Useful upload tooltip already says uploads occur on submit and anyone with a link can view them. All uploads precede the Formspark submission; if the latter fails, uploaded images can remain. UI reset/revoking local object URLs does not delete Cloudinary assets. |
| `src/utils/contactSubmission.ts:46–93`; `src/config/contact.ts:18–29` | Actual files go to Cloudinary; email, message, optional date/guest count/flavour and image URLs go to Formspark. Browser validation: five JPEG/PNG/WebP files, 10 MB each. No verification of account-level retention, data region, DPA or preset restrictions was possible. |
| `ContactForm.astro:619–625,644–662`; `src/utils/contactEnquiry.ts:20,82–99` | `contact:email-submit` is cancellable and happens **before** sending; its detail contains personal data. It is an attempt/interception hook, never proof of a lead. Provider acknowledgement and the success UI happen only after awaited submission. WhatsApp/Telegram URLs may contain the enquiry text in `?text=`; do not send whole link URLs to analytics. |
| `ContactMap.astro:9–23,33–67`; `Layout.astro:33–35` | Keep the existing click-to-load map and normal directions link. The map has no iframe until a click and explains Google connects after clicking. Google Fonts still load unconditionally; self-hosting is SEO-A-01, not a new privacy-performance finding here. Social/chat links are links, not embedded tracking widgets. |
| `src/` search and built page inventory | No analytics, consent manager, privacy-policy route, analytics event layer or consent storage found. Absence of a banner is not itself a violation: do not add a banner merely to make the site look compliant. Nonessential measurement would change the requirements. |
| `ContactForm.astro:228–229,680–734`; `ContactMap.astro:33–67`; `Layout.astro:68–78` | Existing per-page cleanup uses AbortController/unmount on `astro:before-swap`; initialize on `astro:page-load`. New measurement must preserve that discipline and not register duplicate global handlers. |

Supporting code trace: read-only helper investigation, verified at the main auditor's key lines above. No helper wrote files.

## 2. Draft M2 — title / meta description / H1 table (replaces GW's current-state metadata inventory as the proposed copy)

Google can rewrite title links and snippets; no fixed character-count limit guarantees display. These are distinct, concise editorial preferences, not exact-match keyword lists. No “najlepsze”, invented service area, delivery, availability, prices “od”, surname or credentials.

### Existing production pages

| Canonical path | Proposed `<title>` | Proposed meta description | One visible H1 |
|---|---|---|---|
| `/` | Torty na zamówienie koło Myślenic — Nulo Cake | Artystyczne torty na zamówienie z pracowni Nulo Cake w Krzyszkowicach, w gminie Myślenice. Poznaj smaki, dekoracje i realizacje. Zapytaj o termin. | Torty na zamówienie w Krzyszkowicach |
| `/oferta/` | Torty: smaki, porcje i cennik — Nulo Cake | Sprawdź smaki tortów, możliwości dekoracji, rozmiary i cenę za porcję w Nulo Cake w Krzyszkowicach koło Myślenic. Zobacz, jak złożyć zamówienie. | Oferta tortów na zamówienie |
| `/galeria/` | Galeria tortów na chrzest i urodziny — Nulo Cake | Zobacz torty na chrzest, roczek oraz urodziny dzieci i dorosłych. Galeria Nulo Cake z Krzyszkowic koło Myślenic: figurki, kwiaty i dekoracje. | Galeria tortów Nulo Cake |
| `/o-mnie/` | Magda i pracownia tortów w Krzyszkowicach — Nulo Cake | Poznaj Magdę, twórczynię Nulo Cake, i historię jej pracowni tortów w Krzyszkowicach, w gminie Myślenice. Smak, dekoracje i indywidualne projekty. | Magda — twórczyni Nulo Cake |
| `/kontakt/` | Kontakt: Nulo Cake, Krzyszkowice koło Myślenic | Nulo Cake: Krzyszkowice 756, 32-445 Krzyszkowice. Zadzwoń: +48 500 268 600, napisz lub wyślij formularz zapytania o tort na zamówienie. | Kontakt z Nulo Cake w Krzyszkowicach |

`Layout.astro` already accepts `title` and `description`. Use these same content values for SEO-B-13's Open Graph tags; drop the brand suffix for `og:title` where that shared helper applies. Do not put an unconfirmed seasonal price/year into evergreen metadata.

### Technical/new utility routes

| Route / condition | Title | Meta description | H1 / indexing decision |
|---|---|---|---|
| `/fonts-preview/` (currently built) | Podgląd czcionek — Nulo Cake | Techniczny podgląd krojów pisma i stylów używanych na stronie Nulo Cake. | Podgląd czcionek. **DEV-only preferred (SEO-B-05)**; use this copy only if retained, with `noindex`, no sitemap, no invented testimonials. Not an SEO landing page. |
| `/404.html` (planned under SEO-B-07) | Nie znaleziono strony — Nulo Cake | Tej strony nie ma w serwisie Nulo Cake. Zobacz ofertę tortów na zamówienie, galerię realizacji i dane kontaktowe. | Ups! Tej strony tu nie ma. Reuses area 1 Draft P1 unchanged; actual HTTP 404, no canonical. |
| `/polityka-prywatnosci/` (new under SEO-B-22) | Polityka prywatności — Nulo Cake | Informacje o przetwarzaniu danych w Nulo Cake: formularz kontaktowy, zdjęcia inspiracji, zewnętrzne usługi i ustawienia prywatności. | Polityka prywatności. Normal accessible 200 utility page; no special ranking target or requirement to `noindex`. Update sitemap/route config if indexable. This is a new-site addition, not a recovered WordPress URL. |

### Conditional future occasion pages (SEO-A-10)

Do **not** publish these routes merely to satisfy a keyword list. Until an offering and sufficient distinct evidence are confirmed, their intent stays in the `/oferta/` occasion section and `/galeria/`, not in empty or near-duplicate landing pages. First priority is the four photo-supported groups; weddings, communion and bento remain explicitly unconfirmed.

| Proposed path if release gate is met | Title | Meta description | H1 |
|---|---|---|---|
| `/torty-na-chrzest/` | Torty na chrzest koło Myślenic — Nulo Cake | Zobacz realizacje tortów na chrzest z pracowni Nulo Cake w Krzyszkowicach. Poznaj możliwości dekoracji i doboru porcji. Zapytaj o swój termin. | Torty na chrzest z pracowni Nulo Cake |
| `/torty-na-roczek/` | Torty na roczek koło Myślenic — Nulo Cake | Inspiracje na pierwsze urodziny: torty z kokardą, figurkami i motywami dziecięcymi. Zobacz realizacje Nulo Cake z Krzyszkowic i zapytaj o termin. | Torty na roczek — pierwsze urodziny |
| `/torty-urodzinowe-dla-dzieci/` | Torty urodzinowe dla dzieci — Nulo Cake, Krzyszkowice | Zobacz dziecięce torty urodzinowe Nulo Cake: figurki, motywy bajkowe i dekoracje. Pracownia w Krzyszkowicach koło Myślenic. Zapytaj o projekt. | Torty urodzinowe dla dzieci |
| `/torty-urodzinowe/` | Torty urodzinowe dla dorosłych — Nulo Cake | Tort na 18., 20. lub kolejne urodziny? Zobacz realizacje Nulo Cake z Krzyszkowic i porozmawiaj o motywie, smaku i liczbie porcji. | Torty urodzinowe dla dorosłych |
| `/torty-komunijne/` | Torty komunijne koło Myślenic — Nulo Cake | Tort na pierwszą komunię: zobacz projekty Nulo Cake z Krzyszkowic, poznaj możliwości dekoracji i doboru porcji. Zapytaj o dostępność terminu. | Torty na pierwszą komunię |
| `/torty-weselne/` | Torty weselne koło Myślenic — Nulo Cake | Poznaj torty weselne Nulo Cake z Krzyszkowic: realizacje, smaki i dobór porcji. Zapytaj o projekt, wycenę oraz dostępność terminu. | Torty weselne z pracowni Nulo Cake |
| `/bento-cake/` | Bento cake koło Myślenic — Nulo Cake | Poznaj bento cake z pracowni Nulo Cake w Krzyszkowicach: dostępne rozmiary, smaki, dekoracje i ceny. Zapytaj o termin oraz sposób zamówienia. | Bento cake z pracowni Nulo Cake |

The last three descriptions are **publication-gated draft promises**: they may be used only when the page actually contains confirmed projects/offer data. They are not evidence those products are currently offered. No separate location pages for Kraków, Wieliczka, Skawina, Dobczyce or other towns.

## 3. Draft H2 — visible copy, heading outline and contextual links

### Home and NAP

H1: **Torty na zamówienie w Krzyszkowicach**

Hero paragraph:

> Nulo Cake to moja pracownia tortów artystycznych w Krzyszkowicach, w gminie Myślenice, między Krakowem a Myślenicami. Jestem Magda — tworzę torty na zamówienie, dopasowując smak i dekoracje do Twojej okazji.

The geographic statement describes the **workshop**, not a delivery radius or a shop in Kraków/Myślenice. Keep the aspirational sentence “Wymarzony tort na Twoją wyjątkową okazję” as supporting copy if desired, not a second H1.

Suggested H2 outline: “O mnie — Magda z Nulo Cake”; “Galeria moich tortów”; “Opinie klientów Nulo Cake”; “Zapytaj o tort na swoją okazję”. Update `sectionLabels` and “O nas” aria label to “O mnie”. Keep brief editorial headings rather than append a location to every heading.

Visible NAP, generated from the shared business/contact config:

> **Nulo Cake — pracownia tortów na zamówienie**  
> Krzyszkowice 756, 32-445 Krzyszkowice · gmina Myślenice  
> Telefon: +48 500 268 600 · E-mail: kontakt@nulocake.pl  
> Kontakt i dojazd

Use real `tel:` / `mailto:` links and a normal link to `/kontakt/`. Add this compact block to the shared footer, but also retain hero locality and the full `/kontakt/` facts. Do not add hours, pickup promises or delivery wording until confirmed. If a home address must not be public, get the owner decision **before** replicating it site-wide and reconcile the visible address/schema with SEO-B-14; a hidden-address Business Profile must not be used as a reason to expose a private location.

Design: current `DESIGN.md` (Kaushan Script headings; Source Sans 3 body, dark canvas, pink accents, `.panel` / `.btn`, shared width/padding); not AGENTS' stale Epilogue/Manrope parenthetical. A compact multi-line footer must be accounted for in the existing dock height, natural tall-section window scrolling and reduced-motion flow. Do not add a permanently fixed bar over the form or dots.

### Oferta

Keep section 0 active on first render. Add the overall H1 **inside the first existing section**, before H2 “Smaki tortów — co kryje się w środku?”. Do not create a separate full-screen introductory section just for a keyword heading. Keep `FlavorSelector` in its `.blur-in` wrapper.

H2s and proposed section targets:

1. `#smaki`: “Smaki tortów — co kryje się w środku?”; retain actual eight compositions.
2. `#dekoracje`: “Dekoracje tortów na zamówienie”; retain actual techniques.
3. `#cennik`: “Porcje, rozmiary i cennik tortów”; H3 “Torty jednopiętrowe”, “Torty piętrowe”; `CakeSizeGuide` remains wrapped.
4. `#okazje`: “Na jaką okazję zamawiasz tort?”; add a concise evidenced occasion group, not a long keyword list.
5. `#oferta-swiateczna`: seasonal block only when current; H2 from Draft S2 below.
6. `#jak-zamowic`: “Jak zamówić tort w Nulo Cake?”; retain the three steps and clarify logistics after owner answers.
7. `#faq`: “Pytania przed zamówieniem tortu”; question headings in `<summary>`/H3 as appropriate.

`#okazje`/FAQ can initially be subsections of existing natural-height content rather than mandatory new snap steps. If adding/removing a snap section, derive labels and sections together and follow the WU architecture; no nested `overflow-y:auto`, forced one-screen crop or hardcoded breakpoint thresholds. The seasonal section currently has a constrained desktop height (`oferta.astro:227–235` in source layout); let it grow naturally when HTML is added. Preserve immediate section-0 rendering, footer dock and reduced motion.

Price copy (keep exactly consistent with current business wording pending the open question):

> **20 zł za porcję.** Ostateczna cena tortu zależy od liczby porcji oraz stopnia skomplikowania dekoracji. Konstrukcja, wymiary i cena tortów piętrowych są ustalane indywidualnie.

No “od 20 zł”, no price-per-kilogram conversion, no guaranteed 400 zł total for a cake with 20 portions, no 100-guest extrapolation. The table's range is not a billing rule.

Initial occasion text, after owner confirms current acceptance of these orders:

> W galerii Nulo Cake zobaczysz torty na chrzest, roczek oraz urodziny dzieci i dorosłych. Znajdziesz tam między innymi misie, motywy bajkowe, kokardy i dekoracje związane z zainteresowaniami solenizantów. Zobacz realizacje i napisz, jaki tort planujesz.

This does not promise every licensed character or an allergy-safe first-birthday product. Wedding, communion, bento, baby shower, gender reveal, rectangular cakes and cupcakes need owner confirmation.

### Galeria

Normal-flow visible intro before the moving photo stage:

> **Galeria tortów Nulo Cake**  
> Torty na chrzest, roczek oraz urodziny dzieci i dorosłych — zobacz realizacje z mojej pracowni w Krzyszkowicach, w gminie Myślenice. Przyjrzyj się figurkom, kolorom i detalom. Smaki, rozmiary i zasady wyceny znajdziesz w ofercie.

Links: “Smaki, porcje i cennik tortów” → `/oferta/`; “Zapytaj o podobny projekt” → `/kontakt/`. Until SEO-A-06 works, link to the route rather than promise a hidden-section anchor landing.

Add selected short visible captions, generated from SEO-B-15's image config, to original images and/or a static editorial selection next to the gallery, **not** to the seamless duplicate set. A useful first set (photos identified by original file, not current mislabeled column/row):

- `1-1.jpeg`: “Tort na chrzest z misiami, chmurkami i błękitnymi dekoracjami.”
- `1-3.jpeg`: “Dziecięcy tort urodzinowy w motywie budowy.”
- `3-2.jpeg`: “Tort na roczek z białą kokardą i turkusowymi falbanami.”
- `3-3.jpeg`: “Tort na 20. urodziny z dużą różową kokardą.”

Longer project text requires maker-confirmed ingredients, portions and occasion details; do not derive them from a photo. Do not repeat all 16 long alts verbatim as SEO paragraphs, put the only captions in JSON/hover-only UI, or add a wall of keywords below the viewport. Recalculate the available gallery-stage height around a real header/intro/footer so H1 and CTA remain usable on all six tiers.

### O mnie and Kontakt

Retain the authentic story, portrait and the existing workshop statement:

> Torty przygotowuję w swojej pracowni, która spełnia wymogi sanitarne i podlega kontroli sanepidu.

This is a **business assertion in current copy**, not independently verified regulatory certification. Do not turn it into “certyfikowana przez Sanepid”, invent a decision number or publish an unredacted document. Add location naturally: “Moja pracownia Nulo Cake znajduje się w Krzyszkowicach, w gminie Myślenice.” Optional process photos/training details must be genuine, current, permitted and approved by Magda.

`/o-mnie/` H1 “Magda — twórczyni Nulo Cake”; H2 “Tort dopasowany do Ciebie”. Fix semantic whitespace at all `<br>`/word-span boundaries here and on `/kontakt/` (for example, an explicit `{' '}` between phrases). This is readable copy hygiene; VEC owns the extractor-wide assessment.

Use `CONTACT_LINKS.email` for the “Napisz do mnie” CTA; do not maintain a hardcoded Gmail destination beside a different public mailbox. Ask the owner to verify the configured inbox actually receives enquiries; this audit did not send mail.

`/kontakt/` H1 “Kontakt z Nulo Cake w Krzyszkowicach”; keep H2 “Porozmawiajmy na czacie”, “Dane kontaktowe”, “Wyślij wiadomość przez formularz”. Add H2 “Gdzie jest pracownia Nulo Cake?” around the address/map block. Add **confirmed** pickup and delivery facts beside that block, not solely in a footer or image. An enquiry is not a reserved order; do not promise a response time or booking status without owner approval.

### Contextual internal-link plan

| Source passage | Natural Polish anchor | Target on the target domain |
|---|---|---|
| Home hero | Sprawdź smaki, porcje i ceny | `/oferta/` |
| Home gallery/story | Zobacz realizacje tortów / Poznaj Magdę i pracownię | `/galeria/` / `/o-mnie/` |
| Home contact/locality | Kontakt i dojazd do pracowni | `/kontakt/` |
| Offer decoration/occasion section | Zobacz torty na chrzest i urodziny | `/galeria/` initially; relevant occasion route only when live |
| Offer price question | Porcje, rozmiary i cennik | `/oferta/#cennik` once SEO-A-06 is implemented |
| Offer FAQ | Skontaktuj się z Nulo Cake | `/kontakt/` |
| Gallery intro/project | Smaki, porcje i cennik tortów / Zapytaj o podobny projekt | `/oferta/` / `/kontakt/` |
| About process | Zobacz moje torty / Sprawdź dostępne smaki | `/galeria/` / `/oferta/#smaki` after reliable anchor landing |
| Contact preparation | Zobacz smaki i dobierz liczbę porcji | `/oferta/` |
| Every form/footer | Polityka prywatności / Ustawienia prywatności (if needed) | `/polityka-prywatnosci/` / consent preference control |
| Released occasion page | Przykładowe realizacje / Dostępne smaki / Jak zamówić tort | appropriate gallery group, `/oferta/#smaki`, `/oferta/#jak-zamowic` |

Existing nav links make all five routes discoverable: do not report “orphan pages”. The gap is contextual relevance and a next step within the photo-only gallery. No internal UTM tags. Fragment names here and in D1 v2 below are a **proposed shared contract**, not an implementation or a new deep-link issue: SEO-A-06 owns routing; CIT owns the final ID scheme.

## 4. Draft F2 — FAQ, portions and owner-gated logistics

Put answers in HTML beside the relevant offer section and link to their canonical home; do not duplicate a large FAQ on every occasion page. `<details>` is acceptable where genuinely user-operable. No FAQ rich-result promise or duplicate FAQPage finding (area 1 already owns that decision).

### Ready from current code, subject to normal owner copy approval

**Ile kosztuje tort w Nulo Cake?**

> Cena to 20 zł za porcję. Ostateczna cena tortu zależy od liczby porcji oraz stopnia skomplikowania dekoracji. Konstrukcja, wymiary i cena tortów piętrowych są ustalane indywidualnie. Napisz, na kiedy planujesz tort i dla ilu osób.

**Ile porcji ma tort o średnicy 20 cm?**

> W przewodniku Nulo Cake tort jednopiętrowy o średnicy 20 cm ma 20–22 porcje. Pozostałe rozmiary to: 12 cm — 4–6 porcji, 14 cm — 8–10 porcji, 16 cm — 10–12 porcji, 18 cm — 14–18 porcji.

**Jaki tort wybrać dla 15 osób?**

> W przewodniku Nulo Cake tort jednopiętrowy o średnicy 18 cm ma 14–18 porcji. Podaj liczbę gości w zapytaniu — dobierzemy odpowiednią wielkość tortu.

**Czy można zamówić tort piętrowy?**

> W przewodniku Nulo Cake tort dwupiętrowy jest opisany jako 25+ porcji, a trzypiętrowy jako 50+ porcji. Konstrukcję, wymiary i cenę ustalam indywidualnie.

**Jakie smaki tortów są dostępne?**

> W Nulo Cake wybierzesz spośród ośmiu kompozycji: Malinowe rafaello, Orzech-karmel-czekolada, Pistacja-malina, Czekolada-american cheesecake, Malina-śmietanka, Solony karmel-owoce leśne, Biała czekolada-mango-marakuja oraz Kinder bueno-truskawka. Skład warstw sprawdzisz w sekcji „Smaki tortów”.

Use the current config labels rather than introduce inconsistent product names for search spelling. Polish editorial normalization of capitalization or “rafaello” needs a single config update, not a second keyword-only label.

**Jakie dekoracje mogę wybrać?**

> W projektach Nulo Cake wykorzystuję ręcznie rzeźbione figurki z masy cukrowej, wydruki jadalne, papier waflowy, kwiaty i owoce, słodycze, drip cake, napisy oraz toppery. Ostateczny projekt i cenę ustalimy po omówieniu Twojego pomysłu.

**Jak zamówić tort?**

> Podaj datę uroczystości, liczbę gości, wybrany smak oraz okazję i motyw przewodni. Sprawdzę dostępność terminu, a następnie ustalimy dekoracje i szczegóły. Możesz napisać przez formularz, skorzystać z czatu lub zadzwonić pod +48 500 268 600.

Do not claim the form itself reserves a date or constitutes an accepted paid order.

**Gdzie znajduje się pracownia Nulo Cake?**

> Pracownia Nulo Cake znajduje się pod adresem: Krzyszkowice 756, 32-445 Krzyszkowice, w gminie Myślenice. Na stronie „Kontakt” znajdziesz mapę, wskazówki dojazdu, telefon i formularz zapytania.

### Owner-gated questions and publishable interim wording

The following interim answers avoid inventing operating rules but **are not a substitute for obtaining and publishing the actual answer**. Do not repeat the same vague “zapytaj” answer across multiple landing pages.

| Question (Polish on-page copy) | Safe interim answer (Polish) | Exact input needed for a complete answer |
|---|---|---|
| Z jakim wyprzedzeniem zamówić tort? | Podaj datę uroczystości w zapytaniu — sprawdzę dostępność terminu. | Minimum/recommended lead times by standard/tiered/wedding/seasonal order; urgent-order policy; when a date is actually reserved. |
| Czy odbiór tortu odbywa się w pracowni? | Napisz lub zadzwoń, aby ustalić miejsce i termin przekazania tortu. | Pickup location, appointment rules, opening/pickup hours, access/parking facts; permission to publish the address. Christmas pickup does not establish year-round rules. |
| Czy Nulo Cake dowozi torty? | Sposób przekazania tortu ustalimy w kontakcie. | Whether delivery exists; actual places, fee calculation/minimums, event-room delivery/assembly, responsibility and scheduling. Do not target “z dowozem” before confirmation. |
| Jak potwierdzić zamówienie i zarezerwować termin? | Najpierw prześlij zapytanie z datą i szczegółami tortu. | Deposit/payment, confirmation, change/cancellation rules; distinction between enquiry and binding order. Obtain legal review if contracting at a distance. |
| Czy mogę zamówić tort bez glutenu, laktozy lub cukru? | Przed zamówieniem napisz o wymaganiach dotyczących składu. Nie zakładaj, że wybrany tort jest odpowiedni przy alergii lub nietolerancji. | Actual recipe-by-recipe ingredients/allergens, cross-contact controls, what can/cannot safely be offered and truthful claims. Do not put allergy diagnoses into analytics. |
| Jak przewieźć i przechowywać tort? | Przed odbiorem zapytaj o zalecenia dotyczące przewozu i przechowywania wybranego tortu. | Maker-approved instructions by construction/cream/decoration, cold-chain limits, packaging, temperature and maximum storage time. No universal invented “2–3 dni” or “2–6°C”. |
| Czy wykonujesz bento cake, babeczki lub torty prostokątne? | Napisz, jakiego wypieku i jakiej liczby porcji potrzebujesz. | Offered products, dimensions/portions, pricing, flavours and available shapes. A small Ø12 cake is not automatically a bento product. |

For allergens, the optimal state is **actual written product information**, not only “zapytaj o alergeny”. Create owner-approved ingredient/allergen fields beside flavour compositions and ensure the exact custom order's information is supplied before purchase and at handover as legally applicable. Separate intentional allergens from risk-assessed cross-contact; no blanket list invented from a flavour name. Public health advice and exact legal applicability require competent review, not SEO inference.

Portion guide expansion (SEO-C-17): use the existing five actual rows and a maker's cutting diagram/photographs; label counts as the studio's guide rather than a universal industry standard. Confirm portion size, height/serving convention and number of portions **charged** before worked price examples. Do not infer kilograms from diameter, auto-extend beyond 22 portions, or treat `25+`/`50+` as exact guest limits.

## 5. Draft S2 — seasonal HTML copy (extends SEO-B-17, no new finding)

**Needs owner input:** year, whether products/prices/deadline are current, pickup time and withdrawal date. This is faithful Polish copy from GW Draft D3, **not proof of a 2026 offer**. Replace `[ROK]` only after confirmation; do not publish placeholders.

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

Use actual social profile/message links from config, not new invented accounts. Add confirmed allergen/ingredient information and pickup hours when supplied. Short poster alt remains area 1 Draft A1.

Static-site lifecycle clarification for SEO-B-17: a config `validThrough` alone does **not** remove deployed HTML on the date. Give the owner a scheduled rebuild/deploy or explicit calendar removal task. Distinguish order closing on December 15 from pickup ending December 23. After orders close, remove the ordering CTA/claim that orders are open; if kept until pickup, say, only when true: “Zapisy na tę ofertę zostały zakończone. Odbiór potwierdzonych zamówień: 23 grudnia [ROK].” After the configured end, deploy the evergreen replacement or a clearly historical, non-orderable record. Do not roll the year forward automatically. No separate yearly thin pages are needed.

## 6. Draft D1 v2 — updated keyword / intent / fan-out / anchor map

**Replaces GW D1 for URL ownership**, preserving intent IDs A1–A22 for the prompt panel. Reuses GW's 65-seed Google Autocomplete evidence, not a new volume study. Relative demand and seasonality are hypotheses, not measured search volumes. “Myślenice” targets the actual **gmina/nearby** relationship; no claim of premises in the town or delivery there. Wider town/service terms remain owner-gated.

`[P]` = proposed anchor, not currently implemented/reliably reachable. Existing `#smaki` exists; other anchor deployment and hidden-section landing depend on SEO-A-06 and CIT's final contract. Anchors do not become separate indexable URLs or sitemap entries. The final page content must exist before links are exposed.

### Intent ownership and release stages

| Intent | Polish primary / secondary terms and intent | Primary owner now / first content release | Conditional expansion and limits |
|---|---|---|---|
| A1 | torty na zamówienie koło Myślenic; torty na zamówienie Myślenice; torty Krzyszkowice — transactional local | `/` hero, supported by `/kontakt/#pracownia` [P] | Home owns broad local demand; `/oferta/` supports price/flavour questions, not another generic home competitor. Kraków town-premises or delivery claim prohibited without facts. |
| A2 | torty artystyczne; pracownia tortów artystycznych; tort okolicznościowy — commercial | `/` and its maker/offer links | `/o-mnie/` owns maker/process proof, not the broad transactional head term. |
| A3 | tort na komunię; tort komunijny; tort komunijny na 20/30/40 osób — transactional seasonal | `/oferta/#okazje` [P] **only after offer confirmation** | `/torty-komunijne/` only with real examples and communion-specific booking/portion/design answers. No communion cakes in current gallery. |
| A4 | tort na chrzest; tort na chrzciny; tort na roczek; tort na pierwsze urodziny — transactional | `/oferta/#okazje` [P]; evidence `/galeria/` (chrzest and roczek groups) | Split into `/torty-na-chrzest/` and `/torty-na-roczek/` when distinct evidenced content is ready. Combined chrzest+roczek query answered in relevant group only if offered. No sugar-free assumption. |
| A5 | tort urodzinowy dla dziecka; tort z figurkami; tort piłkarski; tort z opłatkiem — transactional | `/oferta/#dekoracje` [P] + `/galeria/` | `/torty-urodzinowe-dla-dzieci/` with actual projects and safe theme/design constraints. Avoid separate one-line character pages. |
| A6 | tort urodzinowy dla dorosłych; tort na 18. urodziny; tort na 20. urodziny — transactional | `/oferta/#okazje` [P] + `/galeria/` | `/torty-urodzinowe/` owns adult celebrations if released, not a duplicate children's page. Current photos support 20/27/33; a specific 18th project still requires evidence. |
| A7 | tort weselny; tort na wesele; tort piętrowy; tort dwupiętrowy; tort piętrowy na 50 osób — transactional | `/oferta/#cennik` [P] owns confirmed tiered offer; wedding-specific claims owner-gated | `/torty-weselne/` only if offered and actual wedding projects/capacity/logistics support it. Do not equate tiered with wedding or invent 100-person capacity. |
| A8 | tort na baby shower; gender reveal; rocznica ślubu — transactional | `/oferta/#okazje` [P] only for confirmed occasions | Add relevant examples within the hub; no default page for each long-tail variant. |
| A9 | figurki z masy cukrowej; wydruk jadalny; opłatek; papier waflowy; drip cake; kwiaty — commercial | `/oferta/#dekoracje` [P] | Gallery supplies proof, not independent recipe pages or copied definitions for every technique. |
| A10 | smaki tortów; pistacja-malina; malina-śmietanka; malinowe rafaello/raffaello; solony karmel; mango-marakuja — commercial selection | `/oferta/#smaki` | Generate labels/compositions from `cakeFlavors.ts`; use natural spelling, not extra keyword-only duplicate flavour pages. Informational recipe intent is not the priority. |
| A11 | tort cena za porcję; tort na zamówienie cena; ile kosztuje tort na 10/20/30/50 osób — price | `/oferta/#cennik` [P] | Existing **20 zł za porcję** plus decoration caveat; tiered individual. Worked totals wait for billing clarification. |
| A12 | tort 20 cm ile porcji; jaka średnica tortu na 15/20/30 osób; tort piętrowy ile porcji — planning | `/oferta/#cennik` [P] | Use actual ranges. Cutting support at `/oferta/#porcjowanie` [P]; no invented 30-guest diameter or cake weight. |
| A13 | jak zamówić tort; z jakim wyprzedzeniem zamówić; rezerwacja terminu; tort na jutro — ordering | `/oferta/#jak-zamowic`, `#faq` [P] | Lead time, urgent orders, deposit/confirmation require owner input; do not promise “od ręki”. |
| A14 | odbiór tortu Krzyszkowice; tort z dostawą; torty Kraków z dowozem — logistics local | `/kontakt/#odbior-dostawa` [P], summarized and linked from `/oferta/#faq` [P] | Delivery/location/fee queries targeted only where actually offered. Keep one canonical logistics statement, no town-doorway pages. |
| A15 | jak przewieźć tort; jak przechowywać tort; jak kroić wysoki tort — informational customer support | `/oferta/#transport-przechowywanie` and `#porcjowanie` [P] | Maker-approved illustrated guide can become a standalone guide only if substantive enough; then revise links/map, do not maintain duplicate full guides. |
| A16 | alergeny w torcie; skład tortu; tort bez glutenu/laktozy/cukru — safety/eligibility | `/oferta/#alergeny` [P], beside each flavour where appropriate | No gluten-free/diet landing pages or targeting claims without validated production capabilities. Explain exclusions candidly if not offered. |
| A17 | ciasta świąteczne na zamówienie; box ciast na święta; odbiór ciast przed Wigilią — seasonal transaction | `/oferta/#oferta-swiateczna` [P] | Owner confirms year/availability; HTML products/prices/dates. Babeczki/gift sets remain gated. No stale active offers. |
| A18 | tort prostokątny; nietypowy kształt tortu — commercial capability | `/oferta/#faq` [P] only after confirmation | Shape belongs in relevant occasion/decorations content, not a generic town/shape page matrix. |
| A19 | Nulo Cake opinie; opinie o tortach Nulo Cake — trust | `/#opinie` [P] and actual original review profiles | Transparent selected quotes, original sources/dates/true ratings; Google profile collection not fabricated on-site stars. No “najwyżej oceniane” claim. |
| A20 | Nulo Cake; nulo.cake; Nulo Cake Magda; Nulo Cake telefon — brand navigation | `/` business home; `/o-mnie/` maker; `/kontakt/` contact | ENT owns canonical entity naming/relationships; use Nulo Cake consistently pending ENT final sheet, preserve true social handles. |
| A21 | pracownia tortów Krzyszkowice; cukiernia Krzyszkowice; torty koło Myślenic — exact-place discovery | `/kontakt/#pracownia` [P] and home location sentence | Specify gmina Myślenice to distinguish Krzyszkowice from the Wieliczka district. Do not map the shop to Wieliczka. |
| A22 | bento cake; tort bento; bento na ile osób/cena/smaki — product | No current claim; `/oferta/#okazje` [P] only after confirmation and factual product details | `/bento-cake/` only if genuine distinct product with dimensions/portions/prices/examples. The content brief is a lead, not a product catalogue. |

### Shared fan-out coverage (apply to every live core occasion, A3–A7 and A22)

| Customer sub-question | Canonical answer target | Current evidence / gap | How an occasion page should use it |
|---|---|---|---|
| Ile kosztuje tort i co zmienia cenę? | `/oferta/#cennik` [P] | Partial: 20 zł/porcja, decoration caveat, tiered individual | Summarize any **confirmed occasion-specific** difference and link to price rules; no invented total. |
| Jaka średnica i ile porcji dla N gości? | `/oferta/#cennik` [P] | Five single-tier rows; tiered 25+/50+, no exact 30/40/100-guest design | Give a supported example; do not duplicate or extrapolate the table. |
| Jakie są smaki i skład? | `/oferta/#smaki`; `#alergeny` [P] | Eight compositions present; full ingredients/allergens absent | Link to actual compositions and approved ingredient data. |
| Jakie motywy/dekoracje są możliwe? | Relevant occasion page when live; `/oferta/#dekoracje` [P]; `/galeria/` | Techniques present, real christening/roczek/birthday photos; wedding/communion examples absent | Original examples and maker comments, not stock/mislabelled cakes. |
| Kiedy zamówić, czy jest termin, jak zarezerwować? | `/oferta/#jak-zamowic`, `#faq` [P] | Three steps present; lead time, deposit, reservation conditions missing | State confirmed seasonal/complexity-specific rules; availability by enquiry, not invented live calendar. |
| Gdzie i kiedy odbiór, czy jest dowóz i za ile? | `/kontakt/#odbior-dostawa` [P] | Address only; annual Christmas image is not a permanent pickup policy | Short truthful summary and logistics link. |
| Czy pracownia obsługuje moją miejscowość? | `/kontakt/#odbior-dostawa` [P] | Service area unconfirmed | Distinguish customers travelling to pickup from delivery/service area; no location stuffing. |
| Czy tort jest odpowiedni przy alergii/diecie? | `/oferta/#alergeny` [P] | Missing validated information | State actual ability/limitations; no allergy-safe promise from a flavour name. |
| Jak przewieźć, przechować i pokroić tort? | `/oferta/#transport-przechowywanie`, `#porcjowanie` [P] | No guide; one testimonial mentions receiving a cutting instruction | Maker-approved advice matched to product; captioned real images. |
| Kto piecze i jakie są warunki przygotowania? | `/o-mnie/` | Magda, portrait and Sanepid statement present | Contextual link; genuine additional evidence only. |
| Czy są prawdziwe realizacje i opinie? | `/galeria/`; `/#opinie` [P] and source profiles | Photos exist; text/source attribution missing | Link to the relevant example and source, no invented aggregate score. |
| Jak wysłać zapytanie? | `/kontakt/#contact-form` (existing form ID) | Form/chats/phone/email present; business email inconsistent on About | Distinct next step, explain enquiry is not reservation. |

### Occasion-specific fan-out (release checklist, not invented answers)

| Occasion | Unique questions / evidence needed | Intended owner and targets |
|---|---|---|
| Komunia | Actual communion motifs and cakes; serving 20/30/40 guests; rectangular option; May booking cutoff; venue handover | Initially `/oferta/#okazje`; later `/torty-komunijne/#realizacje`, `#pytania` [P]; price/logistics links as above |
| Chrzest | Real teddy/feather examples; combined chrzest+roczek if offered; inscription/design options; portions for family gathering | `/torty-na-chrzest/#realizacje`, `#pytania` [P] after release; current proof files 1-1, 1-4, 2-1 |
| Roczek | First-birthday motifs, serving adults versus baby-specific food requirements; no implied sugar-free recipe | `/torty-na-roczek/#realizacje`, `#pytania` [P]; current files 3-2, 4-1, 4-4 |
| Children's birthdays | Actual figures/theme examples; permissible personalization; safely removable/non-edible decoration guidance from maker | `/torty-urodzinowe-dla-dzieci/#realizacje`, `#pytania` [P]; current files 1-2, 1-3, 2-3, 2-4 plus football example |
| Adult birthdays | Personal interest designs, age inscriptions, actual portion/decoration examples without exposing customer identities | `/torty-urodzinowe/#realizacje`, `#pytania` [P]; current files 3-3, 3-4, 4-2 |
| Wedding/tiered | Real wedding work, maximum supported construction/servings, tasting if offered, delivery/assembly/refrigeration/stand terms, reservation | `/torty-weselne/#realizacje`, `#pytania` [P] only after confirmation; otherwise only actual tiered facts at `/oferta/#cennik` |
| Bento | Is it offered, what “bento” means in this studio, exact size/servings/price/flavours, any cupcake set | `/bento-cake/#rozmiary-ceny`, `#pytania` [P] only if true |
| Christmas | Current year, product/size/price, allergens, December 15 closing, December 23 pickup and place/time | `/oferta/#oferta-swiateczna` [P]; do not use evergreen occasion pages for year-specific facts |

Anchor reservations for downstream CIT: home `#opinie`; offer `#smaki`, `#dekoracje`, `#cennik`, `#okazje`, `#oferta-swiateczna`, `#jak-zamowic`, `#faq`, `#alergeny`, `#transport-przechowywanie`, `#porcjowanie`; contact `#pracownia`, `#odbior-dostawa`, existing `#contact-form`. IDs may sit on subsections within a snap section. Retain functioning old internal IDs as aliases where useful within the **new** site; this is not WordPress compatibility work.

## 7. Draft L2 — local profile / reviews / outreach operating sheet

### Business Profile decision and setup

1. Ask for the actual Business Profile URL and owner/manager access; find/claim the existing listing before creating one. Current audit search evidence establishes only **no confirmed profile**, not “no GBP”.
2. Determine eligibility and address model from real operations. If customers actually visit/pick up at a signed, staffed eligible premises, verify storefront/hybrid requirements; if the business only visits/delivers to customers, service-area mode hides the address. If neither customer visits nor delivery occurs, do not misclassify an online-only business as a service-area business. Appointment-only operation does not justify fake all-day hours.
3. Use the real-world business name, not “Nulo Cake torty Myślenice Kraków tanio”. Owner must reconcile the visible dotted logo/handle with ENT's final canonical name. Initial working text: “Nulo Cake”.
4. Primary category: choose the most specific currently available PL category matching custom cakes (check cake-shop/cake-maker equivalent in the live selector; **“Cukiernia” is a candidate**, not a claimed verified category ID). Add “Piekarnia” or wedding-related category only if truly appropriate; schema.org `Bakery` is a different taxonomy, not a command to select GBP Bakery. No café/restaurant category merely because cakes are food.
5. Precise building/pin in **Krzyszkowice, gmina Myślenice**, not Wieliczka's Krzyszkowice. Actual direct phone, owner-confirmed hours/special hours or correct appointment model, real services, photos of work/entrance if public, actual availability, website home and legitimate enquiry link. No invented delivery radius/hours.
6. Website URL: `https://nulocake.pl/` (optionally a controlled attribution URL `/?utm_source=google&utm_medium=organic&utm_campaign=profil_firmy`). Contact/action link: `/kontakt/` only where GBP supports the appropriate action. Do not label an enquiry form as instant checkout or guaranteed booking.
7. `/kontakt/` map should load the **actual place** (Google Maps “Share → Embed a map”, or a verified place ID), not just a text geocode. Keep click-to-load and plain directions; verify the shown name/pin/reviews belong to Nulo Cake. Do not invent a `cid`, coordinates or place ID or force a new API/key dependency. If the address must be hidden, don't undermine that with an exposed home-location embed.
8. Pass confirmed `hasMap`, geo and hours to SEO-A-03; no second schema item here.

Working profile description (no unconfirmed services):

> Nulo Cake to pracownia tortów artystycznych prowadzona przez Magdę w Krzyszkowicach, w gminie Myślenice, między Krakowem a Myślenicami. Tworzę torty na zamówienie, dobierając smak i dekoracje do okazji. Dostępne kompozycje smakowe, przewodnik po porcjach i przykładowe realizacje znajdziesz na stronie pracowni. Napisz lub zadzwoń, aby zapytać o termin i omówić swój pomysł.

ENT may refine the canonical short description; this operational description must then match its facts.

### Review collection and display

- Obtain source, date, original permalink (if public), true numeric rating **if one exists**, publication permission and how authenticity was checked for each of the 11 quotes.
- Keep quotations as quotations; do not silently improve them into marketing claims. Label curated selection honestly; private messages are not Google reviews. Remove automatic stars unless the original really was a rating on that scale.
- UI labels: “Źródło: Google · [data] · Zobacz oryginalną opinię”, “Źródło: Facebook · [data] · Zobacz oryginalną opinię”, or, only if true and permitted, “Wiadomość od klientki, opublikowana za zgodą autorki”. Do not publish placeholders, private message links or fuller identities without permission.
- Disclose actual review-selection/verification policy at the same interface. Draft, **only after the process is true**: “Publikuję wybrane opinie klientów Nulo Cake. Opinie z publicznych serwisów mają link do źródła; wiadomości prywatne udostępniam za zgodą autorów. Nie jest to zestawienie wszystkich opinii ani średnia ocen.” Add the actual authenticity-check method, not an invented “zweryfikowany zakup” badge.
- Ask all genuine eligible customers neutrally, not only satisfied ones. No screening questionnaire that sends only happy customers to Google, free cupcakes, discounts, gift draws, paid reviews or staff/family campaigns. Do not prescribe keywords, stars or artificial quotas.
- Suggested request: “Dziękuję za zamówienie w Nulo Cake. Jeśli chcesz, opisz swoje doświadczenie w opinii na moim Profilu Firmy w Google: [rzeczywisty link]. Twoja szczera opinia pomoże kolejnym osobom poznać pracownię.” Delivery of follow-up communications requires an appropriate legal/communication basis; do not launch unsolicited marketing messages.
- Reply courteously without revealing order details, children's names, allergy/health details or private disputes. Use the existing carousel/panel design, ordinary links instead of heavy review widgets, and no self-serving review schema (area 1 already owns that prohibition).

### Selective listings and local links

Candidate register, **not a claim of current Nulo Cake listings or engine citations**:

| Surface | Action and release gate | Suitable destination / evaluation |
|---|---|---|
| Google Business Profile | First priority; eligibility/access/accuracy above | Canonical home + supported enquiry action; watch actual qualified leads |
| Actual Facebook / Instagram profiles | Owner updates bio/contact/website/offer facts in existing known accounts | Canonical home or relevant current seasonal route; keep real handles |
| Apple Business (formerly Business Connect) | Evaluate eligibility for the real brand/location, claim an existing place before creating one; public-address decision remains essential | Apple documents brand/location place-card management; no claim an Nulo Cake card exists or that any paid Maps product is available in Poland |
| Bing Places for Business (`bing.com/forbusiness`) | Check current Poland/location eligibility, claim/correct or use supported profile import only after validating all imported data | Different from BWT website verification; no invented country eligibility or assumption imported hours/services are correct |
| Panorama Firm / BiznesFinder | Search brand + phone, claim/correct genuine listing, or choose a useful legitimate free listing | Canonical home, public-permitted NAP, relevant category; no bulk directory package |
| Wesele z klasą (Myślenice category observed) | Only if wedding offer is confirmed and genuine evidence exists | Live wedding page once substantive, otherwise truthful offer page; no invented wedding service merely to list |
| Other wedding/event portals, e.g. PlanujemyWesele | Evaluate actual local audience, owner capacity, current terms and leads before paying | A candidate to evaluate, **not** a verified listing or recommendation to buy ranking links |
| Real local venues, photographers, decorators/event planners | Earn a supplier/project credit for actual collaboration, with photo rights and fact checking | Relevant actual case/occasion page; no fabricated affiliation or mass reciprocal links |
| Local media, e.g. Gazeta Myślenicka's entrepreneur coverage | Pitch a truthful maker/workshop story, community work or real event with original photographs | Home/About or actual case; editorial discretion, no guaranteed coverage |

Record profile URL, actual name/category/NAP, edit access, public-address decision, website URL, status, last checked date, referral enquiries and renewal cost. Correct **current new-site business facts**, not historic WordPress URL inventories/mappings. Sponsored placements are advertising and must be disclosed/qualified (`rel="sponsored"` or `nofollow` as appropriate), not purchased “dofollow authority”. Do not quantify a guaranteed ranking gain from citation counts.

## 8. Draft P2 — privacy and consent specification (not legal sign-off)

### Before form submission / upload

Publish `/polityka-prywatnosci/`, linked near the form submit, image upload and in the footer. Owner/legal reviewer must fill in the **real controller identity/contact** (not just the brand), purposes and lawful bases, recipients/processors, retention/deletion criteria, rights/complaint authority, international-transfer mechanism where applicable, whether fields are required and consequences, and actual cookies/storage/analytics/embeds. Do not invent registration/NIP, a DPO, “data stored only in Poland/EU” or a specific legal basis for every situation.

Form notice draft, pending completed linked policy:

> Dane z formularza wykorzystam do odpowiedzi na Twoje zapytanie i ustalenia szczegółów tortu. Formularz obsługuje Formspark, a dodane zdjęcia są przesyłane do Cloudinary. Informacje o administratorze danych, zasadach przetwarzania i Twoich prawach znajdziesz w Polityce prywatności.

Upload notice supplement:

> Nie dodawaj zdjęć dokumentów ani innych poufnych danych. Zdjęcia inspiracji prześlemy po kliknięciu „Wyślij wiadomość”; każda osoba posiadająca link może je wyświetlić.

Keep and strengthen the current warning; do not imply gallery permission follows from uploading an inspiration. Separate optional consent for publishing a customer cake/name/review from necessary enquiry handling. Do not force an unnecessary blanket “zgadzam się na RODO” checkbox or analytics consent to send a cake enquiry.

Review actual Formspark/Cloudinary/Hostido/mail-provider contracts, storage regions, subprocessors, transfers and deletion controls. Formspark's public DPA describes customer-controlled submission deletion plus a recovery period and separate metadata retention; that is **not** an owner-selected retention schedule or proof of configured compliance. Cloudinary deletion/admin operations require appropriate authenticated control; never put its API secret in static JS. Provide an owner-controlled process for orphan uploads after failed/abandoned submissions, expired enquiries, published reviews and data-rights requests.

### Map

Preserve click-to-load. Before the button, make the transfer choice clearer:

> Mapa Google wczyta się dopiero po kliknięciu. Jej włączenie spowoduje połączenie z Google i przekazanie danych technicznych, takich jak adres IP. Możesz też skorzystać z adresu i linku do wskazówek dojazdu.

Button: “Wczytaj mapę Google”. Link: “Informacje o prywatności”. Clicking is an intentional request to load Google, not automatic proof that every downstream cookie/purpose has valid consent; legal reviewer must determine whether separate external-media consent is needed for the actual embed. Basic contact and directions must remain usable without embedded media or analytics.

### Optional analytics

Recommended proportionate option if the owner wants visitor/conversion measurement: **GA4 only after affirmative analytics consent (Basic Consent Mode)**, no Google Ads/Signals/remarketing, cross-site pixels, session replay or advertising stack for this small site by default. Alternatively use an appropriately assessed minimal first-party aggregate solution; “cookieless” does not automatically mean outside RODO/PKE.

Proposed controls (Source Sans 3, `.panel`, accessible focus, no snap/scroll trap, natural document overlay only while choosing):

- Heading: “Ustawienia prywatności”.
- Body: “Za Twoją zgodą korzystam z analityki, aby sprawdzać, które treści pomagają w kontakcie z Nulo Cake. Odmowa nie ogranicza korzystania ze strony ani wysyłania zapytań.”
- Equal-availability choices: “Akceptuję analitykę” / “Odrzucam analitykę” / “Zarządzaj ustawieniami”.
- Persistent link: “Ustawienia prywatności”; withdrawal as easy as grant, versioned preference with documented retention.

Do not load GA/tag-manager/analytics pixels before opt-in or on reject; no advanced-mode cookieless pings by default. A consent API is not a consent collector or legal guarantee. On withdrawal stop new sends, apply provider disable/deletion controls and remove optional storage as applicable; if needed reload into the blocked state. Do not replay a visitor's pre-consent page/click history after grant. Keep consent choice distinct from form processing and the map's external-media choice.

## 9. Draft A2 — measurement / conversion contract

This is a future implementation specification, not events already present or a QA run. Prefer one small site-wide module over repeated component snippets. Nothing here is a direct Google ranking factor.

### Page views and lifecycle

For the explicit `astro:page-load` option:

1. Load the analytics provider once, only after grant. Register one guarded lifecycle listener; `astro:page-load` covers first load and completed ClientRouter navigations. If consent is granted after the event, send **one current-page view**, not the prior history.
2. For GA4, `send_page_view: false` **and** disable Enhanced Measurement's history-based page views. Also disable automatic form interactions and automatic outbound click collection if using the controlled events below, to avoid duplication/PII. Do not combine manual page views with a second History Change trigger.
3. Each completed route entry (including Back/Forward) gets one page view with updated title and normalized path. Deduplicate the same lifecycle entry if both initialization/grant callbacks see it, not all visits to the same path forever. A fresh return via Back must count. Snap movement, flavour selection, carousel and hash changes are not new pages.
4. Use sanitized page location/referrer. Drop arbitrary queries/fragments and user text. If needed retain only controlled attribution parameters with bounded safe values; preserve legitimate known AI sources such as `utm_source=chatgpt.com`. External referrer domain is usually sufficient; do not forward a full private query URL. Internal referrer is the previous completed safe route, not permanently the original browser `document.referrer`.
5. Delegate clicks once globally or bind DOM handlers with AbortController per swap. Keep consent gate at send time, not only initial load. Prevent re-binding on every visit; tear down page-local observers on `astro:before-swap`.

### Events

| Event | Exact trigger / meaning | Allowed safe parameters | Primary conversion? |
|---|---|---|---|
| `page_view` | Completed initial/ClientRouter page entry, consent granted | safe route/title/referrer, controlled source/medium/campaign | No |
| `generate_lead` | Only after `await submitContactEnquiry(...)` resolves and signal is not aborted (`ContactForm.astro:644–662`) | `method=form`, safe route, fixed form ID | Yes, accepted **enquiry**, not booked/paid order or guaranteed email delivery |
| `contact_click` | Actual `tel:` or `mailto:` activation (including site-wide NAP/About) | `method=phone` or `email`, fixed placement label, safe route | Secondary/micro-conversion; cannot prove call connected/mail sent |
| `chat_click` | Actual channel handoff/open, not selecting a share option or showing a preview | channel enum messenger/whatsapp/instagram/telegram, fixed placement, safe route | Secondary; cannot prove message sent |
| `map_load` | Explicit iframe load action | safe route, `provider=google` | No |
| `directions_click` | Explicit directions-link activation | safe route, fixed placement | Secondary |
| `contact_error` | Confirmed local upload/submission failure after attempted send, not a successful lead | fixed `stage=upload` or `submission`, no raw exception/message | No; diagnostic |

Do **not** listen to `contact:email-submit` and call it a conversion: it fires before provider acceptance, can be cancelled, and carries `{draft,text}` with PII. A new metadata-only success hook could be emitted from the existing success branch. Avoid double counting the same actual send on UI updates or retries; existing `isSubmitting` prevents double-submit, but analytics still needs one event per acknowledged send.

Never collect email/message text, exact enquiry date, guest's name, allergy information, uploaded images/URLs, clipboard contents, form field values or the raw `wa.me`/`t.me` query string. Avoid automatic `link_url` collection for those links; classify by known element/channel enum instead. Do not send event details wholesale to a tag manager, GA debug logs or session-replay tool.

### Verification protocol for the implementer/owner (not run in this audit)

- Browser Network/storage: initial/reject has no analytics calls/storage; accept enables intended calls only; withdrawal blocks future collection; returning user preference respected.
- GA DebugView/Realtime and Network: exactly one page view per `/ → /oferta/ → /kontakt/ → Back → Forward`; correct title/referrer; no page views on snap sections/hash/flavour controls.
- Form error/cancelled attempt/upload failure: **zero** `generate_lead`; simulated/approved successful submission: one, with no personal payload. Do not send test customer data to production without owner approval.
- Phone/email/chat: one correctly classified click, not a “sale”; returning to contact does not multiply listeners. Confirm the owner receives real submissions and can delete uploads separately.
- UTM/referral reports: GBP/social/known AI sources group correctly; inspect for `chatgpt.com`, Perplexity and other legitimate AI referrers without assuming all Direct traffic came from AI. Never rewrite real source attribution into a synthetic “AI” source.
- Consent-denied traffic is unmeasured in GA; “0 measured leads” is not proof of no leads. Maintain a minimal private manual order/enquiry register as the business outcome source, not PII in analytics.

### Operating dashboard

Monthly: GSC query/page performance by intent and actual geography (SEO-B-11 supplies access), brand/nonbrand split, title/snippet accuracy, image-discovery traffic, GBP Performance calls/directions/website clicks/search terms, new genuine reviews/replies, consented accepted-form enquiries and channel clicks by landing route/source, and **qualified/booked enquiries in the owner's private workflow**. Do not add form successes and click proxies as if they were unique customers.

Quarterly/seasonally: compare conversion quality with owner capacity, refresh prices/FAQ/allergens/profile hours, audit listing accuracy and broken **new-site** links, review paid portal spend and real collaboration referrals, and reconsider occasion-page expansion based on genuine demand. GSC average position is not a precise Maps rank; a fixed local query/location/device sample is directional, not a promise of a top-three pack. AI panel/AI citation measurement belongs to GEO/AIO/CIT; this dashboard is their consent-safe traffic/conversion input.

## 10. Source register (new checks, all 2026-11-30)

Read via official search-result extracts unless noted. No claim that a result excerpt replaces legal review or an admin-account inspection. Shared official sources in earlier blocks (schema, previews, fonts, rendering, FAQ rich-result status, Search Console) are reused, not re-researched.

- **S2-01** https://developers.google.com/search/docs/appearance/title-link — descriptive, concise, unique titles, no keyword stuffing; display length depends on device and Google can choose other page headings.
- **S2-02** https://developers.google.com/search/docs/fundamentals/seo-starter-guide — snippets may use body text/meta descriptions; useful organized writing and actual location/business details in titles can help users.
- **S2-03** https://developers.google.com/search/docs/fundamentals/creating-helpful-content — original first-hand useful content; descriptive headings; people-first purpose, not arbitrary word-count expansion.
- **S2-04** https://developers.google.com/search/docs/crawling-indexing/links-crawlable — real anchor `href`, useful descriptive anchor text, contextual linking.
- **S2-05** https://developers.google.com/search/docs/essentials/spam-policies — doorway and link-spam rules; pages per town funnelling to the same service are not a legitimate local strategy.
- **S2-06** https://support.google.com/business/answer/3038177?hl=en — real-world name/location, one profile per business, precise address/service area, few specific categories; eligibility/signage requirements.
- **S2-07** https://support.google.com/business/answer/9157481?hl=en and https://support.google.com/business/answer/2853879?hl=en — service-area means visiting/delivering to customers, hybrid includes serving at premises; hide address if not serving there; no fake premises.
- **S2-08** https://support.google.com/business/answer/7249669 — select the most specific real category available in the live list; categories affect local relevance, not a category for every product.
- **S2-09** https://support.google.com/business/answer/7091?hl=en — complete accurate profile, relevant categories/hours/photos/reviews; local results primarily relevance, distance and prominence/popularity, not a purchasable position guarantee.
- **S2-10** https://support.google.com/business/answer/3474122?hl=en — neutral review link/QR, genuine customers, reply to feedback; incentives prohibited.
- **S2-11** https://support.google.com/contributionpolicy/answer/7400114 — no incentivized/fake/conflicted reviews, negative-review suppression, selectively soliciting positive reviews or prescribing review content.
- **S2-12** https://uokik.gov.pl/falszywe-opinie-stop and https://uokik.gov.pl/Download/96 — disclose whether/how consumer reviews are checked and selected; do not suggest verification without real measures.
- **S2-13** https://developers.google.com/maps/documentation/embed/embedding-map — a place map can identify a place/address/place ID; map identity must be checked, not invented. Share-embed is a practical alternative to requiring a new keyed integration.
- **S2-14** https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A02016R0679-20160504 — GDPR/RODO, especially Art. 5/6/13/28 and Chapter V: lawful basis, notice, minimization/retention, processors and transfers.
- **S2-15** https://eli.gov.pl/api/acts/DU/2024/1221/text.html — Polish Electronic Communications Law, Art. 399 terminal storage/access consent and necessary-service exceptions; official page fetched, search extract corroborated by https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/prawo-komunikacji-elektronicznej-22035493/art-399 (secondary current text, version from 2026-11-06); not a legal sign-off.
- **S2-16** https://www.uodo.gov.pl/pl/701/4467 — consent is not automatically the appropriate basis where another lawful basis applies; no unnecessary blanket consent for enquiry handling.
- **S2-17** https://www.uodo.gov.pl/file/3714 — EDPB consent guidelines: voluntary, informed, affirmative, withdrawable; prechecked boxes and coercive cookie walls are not valid consent.
- **S2-18** https://developers.google.com/tag-platform/security/concepts/consent-mode and https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic — basic mode blocks tags until consent; reject means no tag transmission; advanced mode sends denied-state cookieless pings; consent mode itself does not obtain consent.
- **S2-19** https://developers.google.com/analytics/devguides/collection/ga4/views — manual `page_view` requires `send_page_view:false` and disabling enhanced history events to avoid duplicates.
- **S2-20** https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications — SPA page views per screen and correct referrer; DebugView verification.
- **S2-21** https://docs.astro.build/en/reference/modules/astro-transitions/ — `astro:page-load` after native and ClientRouter page load; reuse lifecycle, not DOMContentLoaded-only tracking.
- **S2-22** https://support.google.com/analytics/answer/6366371?hl=en and https://support.google.com/analytics/answer/13544947?hl=en — no PII in events/URLs/titles; redaction is best-effort, not a replacement for safe collection design.
- **S2-23** https://formspark.io/legal/dpa/ and https://formspark.io/legal/privacy-policy/ — controller/processor roles and stated retention; DPA effective 2026-10-14 includes submission retention until customer deletion, 30-day recovery and separate metadata periods. Verify actual account and configured services.
- **S2-24** https://cloudinary.com/documentation/client_side_uploading — unsigned-upload considerations and authenticated asset management/deletion; temporary deletion-token option is not an automatic lifetime deletion policy.
- **S2-25** https://www.gov.pl/web/wijhars-olsztyn/jakie-obowiazki-informacyjne-wobec-konsumentow-maja-restauratorzy — written ingredients/allergen/producer information for non-prepacked food, including takeaway/distance context; exact custom-order application needs competent review.
- **S2-26** https://www.weselezklasa.pl/atrakcje-weselne,42/tort-weselny,20/myslenice/ — actual regional wedding supplier surface (also GW-F25); not evidence Nulo Cake is listed, eligible or cited by an AI engine.
- **S2-27** https://panoramafirm.pl/cukiernie_cukiernicze_sklepy/ma%C5%82opolskie,my%C5%9Blenicki,my%C5%9Blenice and https://www.biznesfinder.pl/myslenice-cukiernia-j-r-d-sawiccy-1461229.html — actual local-category/NAP listing examples; candidate channels only.
- **S2-28** https://gazeta.myslenice.pl/od-slonego-do-slodkiego-od-pasji-do-biznesu — real local entrepreneur/maker coverage, a plausible editorial outreach type, not an existing Nulo Cake mention or guaranteed placement.
- **S2-29** https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/ and https://support.apple.com/guide/business/about-locations-axm993232a60/web — Apple Business combines former Business Connect brand/location functions; place cards/photos/locations, not evidence of a current Nulo Cake listing or Polish paid-ad eligibility.
- **S2-30** https://blogs.bing.com/search/2025/10/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research/ — Bing Places moved to `bing.com/forbusiness`, supports business listing management and improved Google imports; actual country/account eligibility still needs live owner verification.

Bounded Maps search `site:google.com/maps "Krzyszkowice" "Nulo"` did not confirm a Nulo Cake profile and returned an unrelated Wieliczka-Krzyszkowice place. Combined with GW-F25, this supports **owner verification and geographic precision**, not a categorical “GBP absent” or a claim that the current address map has the wrong pin.
