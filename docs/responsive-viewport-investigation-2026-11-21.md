# Responsive Viewport To-Do List

Work through Common first, then the relevant screen-size group. Within each group, work from higher to lower priority. Items marked Optional are design choices rather than required fixes.

## Common - All Screen Sizes

### Medium Priority

- [x] **Home, Oferta, O mnie - reduced-motion layout:** Check every section with reduced motion enabled. Ensure headings, text, panels, links, and the footer remain reachable in the static scrolling layout.

  **Why:** Reduced motion uses a different, static page flow, so normal-motion fit does not establish its reachability. Checking it protects visitors who avoid motion from hidden content or navigation that depends on an animation.

## 360 x 611 - Small Mobile

### High Priority

- [x] **Slide-out navigation - page links:** Give each link inside the right-hand menu drawer a full-row clickable area at least **44px high**, rather than a text-sized target.

  **Why:** Text-sized links require aiming directly at the letters and waste the surrounding row space. Full-row targets are easier to hit and reduce accidental selection of a neighboring page.

### Medium Priority

- [ ] **Optional - Home opening headline:** Increase the handwritten "Wymarzony tort..." heading from **28px to 30px** (+7%). Preserve its three-line composition and the space above the two links below the introduction.

  **Why:** The small handwritten title could have slightly stronger presence and be easier to distinguish from the body copy. A 2px increase uses available space conservatively without requiring a new line; this is visual hierarchy polish, not a legibility defect.

- [ ] **Optional - Kontakt opening headline:** Increase "Porozmawiajmy..." above the contact channels from **34px to 36px** (+6%).

  **Why:** A modest increase gives the invitation to make contact more prominence above the denser channel and form content. The page can accommodate the small height increase through normal scrolling.

### Low Priority

- [ ] **Oferta - bottom scroll hint beside action buttons:** At the bottom of the flavors, decorations, pricing, and ordering sections, check whether the centered down-chevron target interferes with the nearby action link. If necessary, move or hide the hint to separate their hit areas; verify actual tap targets rather than relying on rectangle overlap alone.

  **Why:** The hint and action-link rectangles overlap near the end of these sections, creating a potential ambiguity between continuing and making an inquiry. Actual hit testing distinguishes a genuine interaction problem from harmless box overlap before any layout change is made.

## 412 x 742 - Mobile

### High Priority

- [x] **Slide-out navigation - page links:** Give each page link in the right-hand drawer a full-row target at least **44px high**.

  **Why:** A full row offers a more forgiving destination than the link text alone. It makes one-handed navigation easier and reduces accidental taps between adjacent links.

### Medium Priority

- [ ] **Optional - all five Home section headings:** Increase the handwritten headings above the hero, story, mini-gallery, customer reviews, and final contact section from **28px to 30-31px** (+7-11%).

  **Why:** The 28px titles could make better use of the available height and establish a clearer heading/body hierarchy. A small, consistent increase gives all five sections more presence without requiring extra section scrolling at this viewport.

- [ ] **Optional - Home paragraph text:** Increase editorial paragraphs beneath those headings from **16px to approximately 17px** (+6%). Apply this to the section copy, not navigation labels, buttons, or testimonial metadata.

  **Why:** Slightly larger prose can be more comfortable to read, particularly in the longer Story section. There is enough vertical room for the targeted increase alongside larger headings; restricting it to prose avoids crowding compact controls.

- [ ] **Optional - O mnie opening headline:** Increase "Jestem Magda." and its greeting from **34px to 36-37px** (+6-9%).

  **Why:** The personal introduction is the main visual entry point of this page. A modest increase strengthens that emphasis against the portrait background while leaving room for the biography beneath it.

- [ ] **Optional - O mnie introduction paragraphs:** Increase the regular biography paragraphs below the greeting from **16px to 17px** (+6%). Retain the introductory lead at 18px.

  **Why:** The biography is sustained reading rather than compact interface text, so the extra size can improve reading comfort. Keeping the lead larger preserves its emphasis, and the proposed increase still leaves separation from the bottom scroll hint.

### Low Priority

- [ ] **Optional - Oferta cake-size guide:** In the portions/pricing section, widen the stacked portion-table and tier-diagram panel group from approximately **279px to 300-320px** (+7-15%). Keep the group within the 358px content column.

  **Why:** The guide occupies less width than the surrounding content, so a wider group could feel better balanced and give its table and diagram more horizontal space. This is a composition choice: it does not make the section shorter or solve inaccessible content.

- [ ] **Optional - Oferta scroll-hint clearance:** At the bottom of the flavors, decorations, pricing, and ordering sections, separate the centered down-chevron target from the nearby action link by changing hint placement or visibility. Treat this as clearance polish rather than a proven tap-blocking defect.

  **Why:** Separating these neighboring actions would make their intended tap regions clearer and reduce sensitivity to future text reflow. The benefit is preventative clarity, not recovery of an action currently known to be blocked.

## 768 x 1024 - Tablet Minimum

### Medium Priority

- [ ] **Optional - Home hero and story headings:** Increase "Wymarzony tort..." in the opening section and "Sztuka, ..." in the next section from **40px to 44px** (+10%). Preserve their respective three-line and two-line compositions.

  **Why:** These display headings could have more presence within the tablet layout's available space. The increase strengthens the editorial hierarchy while retaining the current line counts, rather than spending room on an extra line.

- [ ] **Optional - Home hero paragraph:** Increase the paragraph beginning "Artystyczne torty..." beneath the opening headline from **16px to 17px** (+6%).

  **Why:** The introduction remains at a compact body size despite the larger tablet canvas. A small increase improves its reading scale and balances the larger headline without requiring a denser section.

- [ ] **Optional - Oferta section headings:** Increase the large handwritten headings above flavors, decorations, portions/pricing, ordering instructions, and the additional offer from **34px to 38px** (+12%). Apply this to section headings, not flavor names, table labels, or step titles.

  **Why:** The main section headings are still the same size as smaller-screen titles and could be more distinct from the information-heavy panels below. Increasing only the section level makes the page easier to scan without inflating dense tables or controls.

- [ ] **Optional - O mnie opening headline:** Increase the greeting and "Jestem Magda." from **34px to 38px** (+12%).

  **Why:** The tablet layout gives the personal introduction more space than its 34px heading uses. The larger greeting adds emphasis relative to the biography and portrait without requiring a taller section.

- [ ] **Optional - Kontakt opening headline:** Increase "Porozmawiajmy..." above the contact channels from **34px to 38px** (+12%).

  **Why:** This makes the page's invitation more prominent before the visitor encounters channel choices and form details. The small added height is handled by the normal page scroll rather than competing with fixed-height content.

### Low Priority

- [ ] **Optional - Kontakt location panel:** Increase the map surface containing the Google-map load button from **214px to 260px high** (+21%). Keep the form and footer reachable through the page's existing scroll container.

  **Why:** At 214px the location surface is relatively shallow; more height would give the location area greater visual presence and room for the map once loaded. The trade-off is 46px more scrolling, not a correction to missing information.

## 1024 x 768 - Laptop

### Medium Priority

- [ ] **Optional - Home opening headline:** Increase "Wymarzony tort..." from **51.2px to 56px** (+9%). Preserve its three-line composition in the left text column.

  **Why:** The left column has room for a stronger headline without another line. The increase gives the opening message more weight against the adjacent imagery while keeping the short laptop viewport usable.

- [ ] **Optional - Home opening paragraph:** Increase "Artystyczne torty..." beneath the hero headline from **16px to 18px** (+12.5%). Recheck the longer Story paragraph before extending this size to other Home sections.

  **Why:** Larger introductory prose can be more comfortable to read at laptop viewing distance, and the short hero copy has room for it. Longer sections may add substantially more lines, which is why this is not a blanket body-text recommendation.

- [ ] **Optional - Oferta section headings:** Increase the large handwritten headings above the five offer sections from approximately **44px to 48px** (+9%). Preserve native scrolling in the taller flavor and pricing sections.

  **Why:** A stronger section-title scale would separate the main topics more clearly from the detailed offer content. The height cost is small relative to the already scrollable sections, so information need not be compressed to accommodate it.

- [ ] **Optional - O mnie opening headline:** Increase the greeting and "Jestem Magda." from approximately **44px to 48px** (+9%).

  **Why:** The greeting can carry more of the page's visual hierarchy at this width. A modest increase emphasizes the person behind the business while retaining space for the biography rather than enlarging the portrait.

- [ ] **Optional - Kontakt opening headline:** Increase "Porozmawiajmy..." above the contact channels from approximately **44px to 48px** (+9%).

  **Why:** A larger invitation creates a clearer entry point above the many smaller contact options. It adds only a small amount of normal page scrolling, making this a low-cost hierarchy adjustment.

### Low Priority

- [ ] **Optional, estimate - Oferta selected-flavor card:** In the flavors section, trial widening the cake-layer illustration and description card to the right of the flavor list from **544px to 576px** (+6%). Verify all eight selections, including the longest flavor names, before adopting it.

  **Why:** Available horizontal room suggests the selected flavor could have slightly more visual presence and space for its illustration and labels. This is an aesthetic estimate, not a demonstrated wrapping or readability improvement; the trial should establish whether it actually looks better.

## 1280 x 720 - Desktop

### Medium Priority

- [ ] **Optional - Home opening headline:** Increase "Wymarzony tort..." from **64px to 68px** (+6%). Preserve its three-line composition in the left text column.

  **Why:** A small increase gives the main message stronger presence on the wider desktop canvas. Keeping the same line count is important at this relatively short height, where a much larger jump would spend useful vertical space.

- [ ] **Optional - Home opening paragraph:** Increase "Artystyczne torty..." beneath the hero headline from **16px to 17px** (+6%). Keep the two action links clear of the bottom-centered scroll hint.

  **Why:** The extra pixel can improve reading comfort without the height cost of a larger body-size jump. It also balances the enlarged title while preserving separation between the action links and scroll cue.

- [ ] **Optional - Oferta section headings:** Increase the large handwritten headings above the five offer sections from approximately **55px to 60px** (+9%). Keep taller sections naturally scrollable.

  **Why:** The larger titles would give each offer topic more emphasis relative to the dense lists and panels below. The change adds little height compared with shrinking or restructuring the content, making it an optional hierarchy improvement.

- [ ] **Optional - O mnie opening headline:** Increase the greeting and "Jestem Magda." from approximately **55px to 60px** (+9%), preserving the two-line composition.

  **Why:** This strengthens the personal introduction against the large portrait background. Retaining two lines adds emphasis without consuming enough extra height to require a different section layout.

## 1536 x 864 - Large Desktop

### Medium Priority

- [ ] **Optional - all five Home section headings:** Increase the handwritten headings above the opening hero, story, mini-gallery, customer reviews, and final contact section from **64px to 72px** (+12.5%). Preserve their existing line breaks.

  **Why:** The current 64px cap stops the titles growing even as the canvas becomes substantially larger. A 72px scale makes better use of that space and restores display-heading prominence without adding lines.

- [ ] **Optional - Oferta section headings:** Increase the large handwritten headings above flavors, decorations, portions/pricing, ordering instructions, and the additional offer from **56px to 64px** (+14%). Do not apply this size to flavor names, panel labels, or step titles.

  **Why:** The main offer topics can look comparatively restrained beside wide panels on a large desktop. Enlarging the top heading level improves hierarchy and topic recognition without making the detailed information bulkier.

- [ ] **Optional - O mnie section headings:** Increase both the opening greeting/"Jestem Magda." heading and the later "Tort dopasowany do Ciebie." heading from **56px to 64px** (+14%).

  **Why:** Both sections have room for a stronger title scale, which would balance the portrait-led composition and keep the later contact invitation equally prominent. Matching their scale also avoids emphasizing only the opening section.

- [ ] **Optional - Kontakt opening headline:** Increase "Porozmawiajmy..." above the contact channels from **56px to 64px** (+14%).

  **Why:** On the large canvas, a stronger headline gives the contact invitation appropriate weight before the visitor scans smaller channel and form labels. The benefit is clearer visual hierarchy, not recovery of clipped text.

- [ ] **Optional - editorial paragraph text:** Increase Home Story copy, the Oferta flavors introduction, O mnie biography paragraphs, and the Kontakt introduction from **16px to 17px** (+6%). For selected Home copy, consider **18px instead** if a stronger reading scale is preferred; keep navigation, buttons, and compact labels separate.

  **Why:** Body copy remains at the same 16px size used on much smaller screens. A selective increase can improve comfortable desktop reading and balance larger headings; keeping utility text separate avoids unnecessary control growth.

### Low Priority

- [ ] **Optional - Oferta selected-flavor card:** Widen the cake-layer illustration and description card to the right of the flavor list from **544px to 608px** (+12%). Preserve the layer-map proportions and readable labels across all eight selections.

  **Why:** A wider card would give the main flavor illustration more presence and reduce unused surrounding width. This is composition polish: it does not promise shorter text, less scrolling, or a fix to inaccessible information.

- [ ] **Optional - Oferta cake-size guide:** Widen the combined portion-table and tier-diagram panel group in the pricing section from approximately **607px to 680px** (+12%).

  **Why:** The guide could occupy a more balanced share of the large content area instead of remaining comparatively narrow. The benefit is visual scale and spacing, not a demonstrated reduction in panel height or wrapping.

- [ ] **Optional, estimate - Home text-column content width:** Trial increasing the inner content cap for the left-hand Home headings and paragraphs from **560px to 576px** (+3%). Preserve readable paragraph line lengths and recheck title wrapping after combining this with larger type.

  **Why:** The current cap leaves a little usable width inside the text column. The extra width may help balance larger type or reduce an awkward line break, but that benefit is unproven and longer lines can hurt readability, so this remains a trial rather than an automatic improvement.
