# Responsive Viewport Investigation

Date: 2026-11-21

## Executive Result

Six independent smart-subagent investigations covered the six exact viewports below. After the mobile minimum changed to 412px, a smart subagent repeated the complete 412 x 742 investigation using the current mobile styles. Browser verification used the actual loaded Kaushan Script and Source Sans 3 fonts.

**No main content needs to be made smaller to resolve verified clipping or unreachable content at the six investigated viewports, including the repeated 412 x 742 mobile audit.** The actionable findings concern opaque dot-label masking, small interactive targets, and selective opportunities to increase typography or panel size.

**Breakpoint update and repeat investigation:** The mobile minimum changed from 420px to **412px**. The current tiers are `small-mobile` below 412px and `mobile` from 412px through 767px. The 412 x 742 measurements, recommendations, and coverage results below now use the actual mobile styles and supersede that viewport's earlier small-mobile results. The other five viewport investigations remain unchanged.

Suggested changes and follow-up validations appear as checkbox tasks. Only checked items represent completed work.

## Method and Scope

- Inspected the source, design system, responsive configuration, and snap-navigation architecture.
- Used isolated Playwright Chromium browser contexts at the requested CSS-pixel dimensions, primarily in settled normal-motion states.
- Verified loaded font faces after font readiness; initial fallback-font measurements are superseded by the font-loaded results in this report.
- Allowed local application requests and the approved Google Fonts hosts only. External maps, form submissions, and other external side effects were not exercised.
- Distinguished real clipping and overlaps from reachable below-fold content, transparent wrapper bounds, intentional carousel cropping, and transient animation states.
- Used in-memory sizing trials for recommendations identified as measured; these were not application changes.
- No automated test suite ran and no application source changed during the investigation.
- The repeated 412px audit used a fresh production preview. An initial attempt against the existing development server was discarded because it served new 412px JavaScript configuration alongside stale 420px transformed CSS.
- The accepted repeat confirmed both the served 412px media rules and computed mobile styling, waited for loaded FontFace entries after navigation, and checked normal-motion settled states.
- Loaded-face evidence included Kaushan Script 400 normal and Source Sans 3 variable 200-900 normal, with italic faces where requested.

| Requested Viewport | Requested Label | Tier During Initial Investigation | Current Audited Tier |
| --- | --- | --- | --- |
| 360 x 611 | Small mobile | `small-mobile` | `small-mobile` |
| 412 x 742 | Mobile | `small-mobile` | `mobile` |
| 768 x 1024 | Tablet minimum | `tablet` | `tablet` |
| 1024 x 768 | Laptop | `laptop` | `laptop` |
| 1280 x 720 | Desktop | `desktop` | `desktop` |
| 1536 x 864 | Large desktop | `large-desktop` | `large-desktop` |

The dimensions now span all six current tiers. The initial 412px investigation used `small-mobile`; its accepted repeat uses `mobile`. The focused 411px inspection is only a boundary check, not a seventh complete viewport investigation.

### Galaxy S25 Ultra Width Verification

Published portrait CSS viewport references agree on a **412px width**, although their reported heights differ. This is a reasonable responsive reference width, not a guarantee for every browser, display-scaling setting, or user configuration. The 412 x 742 investigation remains an intentionally shorter viewport, not a verified full device preset.

- [ScreenSize.io: Galaxy S25 Ultra CSS viewport](https://www.screensize.io/blog/galaxy-s25-ultra.html) lists 412 x 917 CSS pixels.
- [ViewOnPhone: Galaxy S25 Ultra viewport](https://www.viewonphone.com/devices/galaxy-s25-ultra) lists 412 x 915 CSS pixels.
- [Samsung Galaxy S25 Ultra specifications](https://www.samsung.com/br/smartphones/galaxy-s/galaxy-s25-ultra-titanium-jetblack-512gb-sm-s938bakkzto/) list a 3120 x 1440 physical display resolution; physical pixels are not the CSS viewport.

- [x] **Breakpoint change:** Set the canonical mobile minimum to 412px so 411px remains `small-mobile` and 412px becomes `mobile`.
- [x] **Post-change investigation:** Repeat the complete 412 x 742 audit using current mobile styles and loaded fonts. Confirmed 24px inline padding and a 358px snap-page text column after the stable scrollbar gutter.
- [x] **Inspection environment:** Reject the stale-development-server results and verify production CSS/JavaScript breakpoint alignment before accepting replacement measurements.
- [ ] **Local development environment:** Restart any existing development server still serving old 420px transformed CSS before using it for manual breakpoint validation; the accepted repeat used an independent fresh preview instead.

## Priority 1: Overlay and Interaction Fixes

### Scroll-Hint and CTA Clearance

Geometric overlap observed at: **360 x 611 and 412 x 742**.

At the native scroll endpoint of several tall Oferta sections, the fixed scroll-hint button rectangle intersects the bottom corner of actual CTA links. The hint background is transparent and its visible chevrons mostly appear beside or below the CTA.

**Correction from the repeated 412px investigation:** Rectangle overlap alone does not prove intercepted taps. At sampled overlap points in Smaki, Dekoracje, pricing, and ordering, `elementFromPoint()` reached the CTA child/link rather than the hint. No intercepted CTA tap was confirmed at current 412 x 742. The original 360px finding established geometric overlap, not equivalent hit-test evidence.

Example at 360 x 611:

| Element | Horizontal Bounds | Vertical Bounds |
| --- | --- | --- |
| Hint button | x=155-199 | y=543-587 |
| "Mam pytanie o smaki" CTA | x=16-199, approximately | y=505-555, approximately |

The overlap is approximately 44 x 12px. Similar rectangle intersections were found in pricing and ordering states; the 360px investigation also found one in decorations.

At current 412px, the hint is x=181-225, y=674-718. For example, the Smaki CTA at its endpoint is approximately x=24-207, y=635-686; the CTA was topmost at the sampled intersection point. On the final section the hint is hidden and inert.

The current hint predicate checks whether the last item ends within the viewport, but does not check the hint's own occupied rectangle. No corresponding CTA conflict was verified at the four wider viewports.

- [ ] **Optional clearance improvement:** Separate the hint and CTA rectangles through visibility or placement changes rather than shrinking either target. This is precautionary at current 412px, not a confirmed CTA tap-blocking fix.
- [x] **412px verification:** Check every tall Oferta section and all eight expanded flavor states at their native endpoints after transitions settle; sample actual CTA/hint overlap hit targets.
- [ ] **Other-size verification:** Before treating this as a cross-viewport functional bug, inspect hit targets and painted content at 360 x 611 and additional relevant heights.

Source: `src/home/snapNavigator.ts`, especially `isLastItemFullyVisible()` and `updateHint()`; `src/components/stack-fade/ScrollHintArrow.astro`.

### Section-Dot Hover and Focus Labels

Affected viewports: **360 x 611, 412 x 742, and a smaller instance at 768 x 1024**.

Opaque labels extend over paragraphs, testimonial content, or CTA areas when hovered or keyboard-focused. At tablet minimum, focused labels can mask part of the Home hero CTA.

The painted dot marks themselves stay clear of the text. Their larger transparent button bounds must not be mistaken for painted text obstruction. Labels use `pointer-events: none`, so their problem is visual masking rather than click interception.

The repeated 412px audit confirmed actual text-range intersections, not just transparent wrapper overlap: the "Strona glowna" label masks Story prose, and other labels mask Home CTAs/testimonials and Oferta list, panel, and ordering text.

- [ ] **Fix:** Relocate or suppress visual dot labels where they obscure content on narrow screens, while preserving accessible button names.
- [ ] **Fix:** Avoid focused dot labels masking the Home hero CTA at 768 x 1024.
- [x] **412px verification:** Inspect hover and keyboard-focus states after opacity transitions finish; confirm masking against rendered glyph ranges and screenshots.

Source: `src/components/section-nav/SectionDots.astro`, especially `.section-dot-label` and its hover/focus rules.

### Interactive Target Sizes

The project specifies a 44px minimum touch-target guideline. Several controls are smaller, particularly on the narrow viewports. This is a project-guideline/usability finding, not a blanket claim that every control violates an accessibility standard.

- [ ] **Improve:** Increase section-dot hit areas from 20 x 20px toward the 44px guideline through a non-overlapping rail layout; do not simply expand invisible targets over selectable text.
- [ ] **Improve:** Increase the mobile hamburger target from approximately 40 x 32px to at least 44 x 44px.
- [ ] **Improve:** Increase mobile header social targets from 32 x 32px to at least 44 x 44px.
- [ ] **Improve:** Increase the mobile header CTA target from 32px high to at least 44px high.
- [ ] **Improve:** Give mobile drawer links full-row targets with at least 44px height instead of text-sized hit areas.
- [ ] **Improve:** Increase Home carousel arrow targets from 40 x 40px to at least 44 x 44px.
- [ ] **Optional internal-tool improvement:** Increase fonts-preview tabs and stepper/arrow targets from 36px/32px toward 44px using reflow rather than wider overflowing rows.

Source: `src/config/responsive.ts` (`LAYOUT_METRICS.minTouchTargetPx`), `src/components/Navigation.astro`, `src/components/section-nav/SectionDots.astro`, `src/pages/index.astro`, and `src/pages/fonts-preview.astro`.

## Priority 2: Viewport-Specific Enlargement Opportunities

These are useful candidates, not maximum possible sizes or mandatory changes.

**Measured** means a browser sizing trial used the real fonts. **Estimate** means available geometry supports the idea but the proposed size is not fully validated. Most trials isolate one change; combined changes need another pass.

### 360 x 611: Small Mobile

- [ ] **Optional, measured:** Increase the Home hero title from **28px to 30px** (+7%). It retains three lines; CTA-group bottom moves from approximately 374px to 380px and section height stays 611px.
- [ ] **Optional, measured:** Increase the Kontakt title from **34px to 36px** (+6%). Its heading grows approximately 4px and contact scroll content grows approximately 5px without horizontal overflow.
- [ ] **Optional panel refinement:** Increase cake-size-guide panel padding from **16px to 20px**. A stronger 24px trial remained contained, but the guide already requires scrolling, so extra padding is an aesthetic trade-off.

Body copy is already 16px. No general body enlargement is recommended at this short viewport.

### 412 x 742: Mobile (Repeat Complete)

These are replacement measurements from the fresh production preview with actual loaded fonts and current mobile styles. The column is **358px wide at x=24-382**, after 24px side padding and the snap layout's 6px stable scrollbar gutter.

| Current Section / State | Natural Section Height | Native Window Endpoint |
| --- | --- | --- |
| Home: all five sections, each checked | 742px each | 0px |
| Oferta: Smaki, default state | 872px | 130px |
| Oferta: Smaki, each of all eight expanded flavors | 1,166px | 424px |
| Oferta: Dekoracje | 796px | 54px |
| Oferta: Porcje i cennik | 1,107px | 365px |
| Oferta: Jak zamowic | 804px | 62px |
| Oferta: Dodatkowa oferta | 742px | 0px |
| O mnie: intro and contact, each checked | 742px each | 0px |

All tall sections reached their actual native scroll endpoints without horizontal overflow or inaccessible content. The narrower mobile column makes Dekoracje scrollable where the previous small-mobile result fit the viewport.

| Normal Subpage | Inner Content / Scrollport Height | Actual Inner Scroll Endpoint |
| --- | --- | --- |
| Kontakt | 1,536px / 670px | 866px |
| Galeria | 2,076px / 670px | 1,406px |
| Fonts preview | 2,565px / 670px | 1,895px |

The repeat covered Kontakt's intro, channels, details, unloaded map surface, and form, including its open flavor dropdown and longest selected flavor. It also covered the gallery preview controls, mobile drawer/footer, and all five font-preview samples and controls in both comparison sets. Font controls remained reachable; no full-page horizontal overflow was found.

- [ ] **Optional, measured:** Increase Home editorial titles from **28px to 30-31px** (+7-11%). A combined 30.8px-title/17.6px-body trial was checked across all five Home sections; every section stayed 742px high with no horizontal overflow.
- [ ] **Optional, measured:** Increase Home editorial body text from **16px to approximately 17px** (+6%). In the combined trial the Hero CTA group ended around y=406; the longest Story paragraph ended around y=409. Keep this limited to Home editorial copy, not utility text.
- [ ] **Optional, measured:** Increase the O mnie intro title from **34px to 36-37px** (+6-9%). A combined 36.7px-title/17px-body trial stayed within the 742px section.
- [ ] **Optional, measured:** Increase O mnie intro body copy from **16px to 17px** (+6%), retaining the already-18px lead. The combined trial moved the final paragraph bottom from approximately y=513 to y=589 without overflow.
- [ ] **Optional, measured panel refinement:** Increase the cake-size-guide group width from approximately **279px to 300-320px** (+7-15%). Both trials preserved its approximately 634px height and the pricing section's scroll range. The 320px trial spans x=24-344 inside the 358px content column; this is a composition choice, not a clipping fix.

The current mobile cake guide uses 20px portion numbers, 16px portion labels, and 18px diameter values; the old small-mobile numeric reductions no longer apply at 412px. No broader enlargement is justified for dense Oferta copy, Kontakt, the gallery, or the font workbench merely because whitespace exists.

**Tier separation:** 360px and 412px now use different responsive tiers. These mobile candidates are revalidated, but their budgets still do not override the independent 360 x 611 small-mobile constraints.

- [x] **Candidate verification:** Recheck Home, O mnie intro, and cake-guide enlargement candidates using the actual mobile column, restoring every in-memory trial afterward. No proposed size change has been implemented.
- [ ] **Implementation safeguard:** Preserve the independent 360 x 611 constraints and recheck affected viewports if mobile candidates are implemented through shared styles.

#### Focused 411/412px Boundary Check

Both widths used a 742px height. This was a focused Home/Oferta/Kontakt check, not a full 411px investigation.

| Observed Behavior | 411px | 412px |
| --- | --- | --- |
| Current tier | `small-mobile` | `mobile` |
| `width < 412px` media match | true | false |
| `width >= 412px` media match | false | true |
| Layout inline padding | 16px | 24px |
| Home text-column width | 373px | 358px |
| Home title size | 28px | 28px |
| Header CTA inline padding | 12px | 16px |
| Header CTA size, approximately | 70 x 32px | 78 x 32px |

- [x] **Boundary verification:** Confirm the new 411/412px tier transition, served CSS rules, media matches, computed padding, and key Home/Oferta/Kontakt layout reachability without introducing horizontal overflow.

### 768 x 1024: Tablet Minimum

- [ ] **Optional, measured:** Increase Home hero/story titles from **40px to 44px** (+10%). The hero retains three lines, Story retains two, and neither section gains scrolling.
- [ ] **Optional, measured:** Increase Home hero body text from **16px to 17px** (+6%).
- [ ] **Optional, measured:** Increase Oferta section titles from **34px to 38px** (+12%); flavor and ordering states were trialled without section growth.
- [ ] **Optional, measured:** Increase the O mnie intro title from **34px to 38px** (+12%).
- [ ] **Optional, measured:** Increase the Kontakt title from **34px to 38px** (+12%). The normal page scroll content grows approximately 9px and remains reachable.
- [ ] **Optional, measured panel improvement:** Increase the Kontakt map surface from **214px to 260px high** (+21%). Scroll content grows by 46px, with no reachability loss.

The gallery grid, flavor controls, and cake-guide panels already use their available width effectively. No general enlargement is recommended for those elements at tablet minimum.

### 1024 x 768: Laptop

- [ ] **Optional, measured:** Increase the Home hero title from **51.2px to 56px** (+9%). With the real font, it retains three lines; CTA bottom moves approximately 462px to 477px and the section stays 768px high.
- [ ] **Optional, measured:** Increase Home hero body text from **16px to 18px** (+12.5%). The isolated trial remains contained.
- [ ] **Optional, measured:** Increase Oferta section titles from approximately **44px to 48px** (+9%). The Smaki trial adds approximately 4px to its already scrollable section.
- [ ] **Optional, measured:** Increase the O mnie intro title from approximately **44px to 48px** (+9%).
- [ ] **Optional, measured:** Increase the Kontakt title from approximately **44px to 48px** (+9%). The normal page scroll range grows approximately 8px.
- [ ] **Optional, estimate:** Explore increasing the flavor card from **544px to 576px wide** (+6%). Geometry allows it, but this remains a lower-priority aesthetic candidate rather than a demonstrated readability fix.

The longer Story copy was not signed off for a global 18px body change merely because the Hero trial fits.

### 1280 x 720: Desktop

- [ ] **Optional, measured:** Increase the Home hero title from **64px to 68px** (+6%).
- [ ] **Optional, measured:** Increase Home hero body text from **16px to 17px** (+6%). The combined 68px-title/17px-body trial retains three title lines, keeps the section at 720px, and leaves approximately 128px before the hint.
- [ ] **Optional, measured:** Increase Oferta section titles from approximately **55px to 60px** (+9%); the directly trialled Smaki section grows approximately 5px.
- [ ] **Optional, measured:** Increase the O mnie intro title from approximately **55px to 60px** (+9%), retaining two lines and the existing section height.

Wider flavor and pricing panels were tried, but did not improve wrapping or section height. Their enlargement is not a priority at this short desktop viewport.

### 1536 x 864: Large Desktop

- [ ] **Optional, measured across all five sections:** Increase all Home titles from **64px to 72px** (+12.5%). Every heading retains its line count and every section stays 864px high.
- [ ] **Optional, measured:** Increase Oferta, O mnie, and Kontakt large titles from **56px to 64px** (+14%). The long Smaki section remains intentionally scrollable; other snap sections stay contained.
- [ ] **Optional, measured:** Increase selected editorial body text from **16px to 17px** (+6%). Trials covered Home Story, Oferta flavor intro, O mnie intro, and Kontakt.
- [ ] **Optional alternative, measured:** Consider **18px** for selected Home editorial copy if stronger readability is desired; this is an alternative to the 17px treatment, not a blanket utility-text increase.
- [ ] **Optional, measured panel refinement:** Increase the Oferta flavor card from **544px to 608px wide** (+12%). The trial preserves card height, layer layout, and section height.
- [ ] **Optional, measured panel refinement:** Increase the cake-size-guide group from approximately **607px to 680px wide** (+12%). The trial preserves its approximately 347px height.
- [ ] **Optional, geometry estimate:** Explore increasing the Home text-content cap from **560px to 576px** (+3%) to use the remaining inner-column width; preserve readable prose measures and recheck wrapping.

The portrait and gallery-preview image are vertically constrained, so they are not enlargement candidates. The hero video is currently disabled; no recommendation depends on re-enabling it.

## Section Coverage and Reachability

The 412 x 742 column now records the repeated mobile-tier investigation. The other five columns retain their original, unaffected results.

**Fit** means a viewport-height snap section or viewport-contained dialog. **Scroll** means a taller section/page with verified scroll reachability, not inaccessible clipping. A scroll range can include bottom padding rather than hidden text.

| Section / Area | 360 x 611 | 412 x 742 | 768 x 1024 | 1024 x 768 | 1280 x 720 | 1536 x 864 |
| --- | --- | --- | --- | --- | --- | --- |
| Home: hero | Fit | Fit | Fit | Fit | Fit | Fit |
| Home: story | Fit | Fit | Fit | Fit | Fit | Fit |
| Home: gallery | Fit | Fit | Fit | Fit | Fit | Fit |
| Home: testimonials | Fit | Fit | Fit | Fit | Fit | Fit |
| Home: contact | Fit | Fit | Fit | Fit | Fit | Fit |
| Oferta: Smaki, including expanded/selected flavor states | Scroll | Scroll | Fit | Scroll | Scroll | Scroll |
| Oferta: Dekoracje | Scroll | Scroll | Fit | Scroll | Scroll | Fit |
| Oferta: Porcje i cennik | Scroll | Scroll | Fit | Scroll | Scroll | Fit |
| Oferta: Jak zamowic | Scroll | Scroll | Fit | Fit | Scroll | Fit |
| Oferta: Dodatkowa oferta | Fit | Fit | Fit | Fit | Fit | Fit |
| O mnie: intro | Scroll | Fit | Fit | Fit | Fit | Fit |
| O mnie: contact | Fit | Fit | Fit | Fit | Fit | Fit |
| Kontakt: intro, channels, details, map, form | Scroll | Scroll | Scroll | Scroll | Scroll | Scroll |
| Galeria: main gallery | Scroll | Scroll | Scroll | Scroll | Scroll | Scroll |
| Galeria: preview dialog and controls | Fit | Fit | Fit | Fit | Fit | Fit |
| Fonts preview: all five samples, both comparison sets | Scroll | Scroll | Scroll | Scroll | Scroll | Scroll |

Navigation, mobile drawers where applicable, footer docks, flavor dropdowns, section dots, and scroll hints were also inspected. Overlay exceptions are recorded separately rather than treated as section-size failures.

### Important Interpretations

- Oferta pricing is approximately **1,105px tall at 360px and 1,107px at current 412px**. Its native scrolling is preferable to shrinking already compact information to force a single-screen layout.
- Tall snap sections expose native **window** scrolling. Regular subpages expose the intended `.scroll-container` scrolling.
- Partial carousel cards, adjacent offscreen slides, gallery masks, and intentional image crops are not defects.
- At 360 x 611, the O mnie intro hint enters the last paragraph's rectangular box, but a follow-up character-box check found no text glyph boxes intersecting it. At current 412px the paragraph and hint are clear of each other. Neither observation establishes painted-text obstruction.
- Current 412px Oferta hint/CTA rectangles overlap, but sampled hit targets reach the CTA/link. Geometric overlap is a clearance consideration, not proof of intercepted taps. Opaque dot-label masking remains the confirmed interaction-state visual issue.
- At 768px and 1024px, some fonts-preview toolbar controls start outside their group's visible area, but are reachable through that group's own horizontal scrolling. They are not permanently clipped.
- No additional size increase is recommended for elements not identified above solely because surrounding whitespace exists.

## Priority 3: Additional Validation and Internal-Tool Improvements

- [x] **Coverage classification:** Document 412 x 742 as current `mobile` and replace its superseded small-mobile results with the accepted fresh-preview measurements.
- [x] **Mobile boundary validation:** Complete the focused 411/412px browser inspection. Existing automated boundary cases were not run; this check used one-off browser measurements rather than the test runner.
- [ ] **Additional mobile coverage:** Inspect an ordinary mobile width such as 480px; this was not part of the repeated 412px audit or focused 411px check.
- [ ] **Breakpoint transitions:** Inspect 767/768/769px and 1023/1024px to catch abrupt navigation, column, and typography changes.
- [ ] **Accessibility:** Check 200% zoom and increased text size, especially navigation, long flavor names, pricing tables, and fixed overlays.
- [ ] **Motion preference:** Audit the separate reduced-motion static-flow layout; normal-motion results are not proof for that layout.
- [ ] **Mobile browser behavior:** Check Safari/iOS, dynamic browser bars, safe-area insets, and the on-screen keyboard on Kontakt.
- [ ] **Combined changes:** Recheck combined heading/body/panel increases, longest copy, all relevant flavor states, and short viewport heights before changing shared tokens.
- [ ] **Shared Home styles:** Recheck all five Home sections when generalizing a Hero-only or Hero/Story typography trial.
- [ ] **Internal-tool ergonomics:** Consider stacking fonts-preview controls at tablet/laptop widths or improving the affordance for their existing horizontal scrolling.
- [ ] **Internal-tool extremes:** After any fonts-preview reflow, check alternate font families and the available 200% title/body scale states.

## Implementation Constraints and Reference Files

- Rendered-size recommendations may require changes to clamp minimums or fluid values, not only maximums.
- Pixel breakpoint thresholds remain centralized in `TIER_MIN_WIDTH_PX`; responsive CSS uses the project's custom-media tokens.
- Snap sections retain natural height and edge-gated window scrolling. No recommendation calls for a fixed height that clips excess content.
- Current typography and visual direction follow `DESIGN.md`, which specifies Kaushan Script and Source Sans 3.

| Area | Reference |
| --- | --- |
| Design system | `DESIGN.md` |
| Responsive tiers and layout metrics | `src/config/responsive.ts` |
| Typography tokens and clamps | `src/styles/global.css` |
| Snap scrolling architecture | `docs/architecture/word-based-scroll-animation-system.md` |
| Hint visibility and snap navigation | `src/home/snapNavigator.ts` |
| Hint geometry | `src/components/stack-fade/ScrollHintArrow.astro` |
| Dot targets and labels | `src/components/section-nav/SectionDots.astro` |
| Navigation and drawer | `src/components/Navigation.astro` |
| Flavor panel | `src/components/offer/FlavorSelector.astro` |
| Cake guide panels | `src/components/offer/CakeSizeGuide.astro` |
| Contact map surface | `src/components/contact/ContactMap.astro` |
| Internal font workbench | `src/pages/fonts-preview.astro` |

## Suggested Work Order

1. Resolve opaque dot-label masking; treat hint/CTA separation as a precaution pending any additional confirmed functional conflict.
2. Improve interactive target sizing without introducing new overlap.
3. Apply selected tablet and large-desktop typography increases.
4. Evaluate optional panel refinements and smaller-screen typography separately.
5. Complete the remaining validation checklist, especially additional mobile widths, accessibility modes, and combined-change checks.
