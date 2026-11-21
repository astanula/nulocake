# Responsive Viewport To-Do List

Work through Common first, then the relevant screen-size group. Within each group, work from higher to lower priority. Items marked Optional are design choices rather than required fixes.

## Common - All Screen Sizes

### High Priority

- [ ] **Header - social buttons and order link:** Give the Instagram/Facebook icon buttons and the visible "Zamow" link at the top of the page at least a **44 x 44px clickable area**. Adjust the shared normal/compact navigation sizing tokens without making the header overflow.

  **Why:** The current 32px compact and 36px standard controls require more precise aiming than the project's 44px target guideline. Larger hit areas make these important links easier to tap, especially one-handed or with limited dexterity, without requiring larger icons.

- [ ] **Home, Oferta, O mnie - left-edge section dots:** Increase each dot button's clickable area to at least **44 x 44px**, while keeping the visible dot small. Rework the rail spacing or position so enlarged targets do not cover selectable text or nearby links.

  **Why:** Small dot targets are easy to miss or confuse with an adjacent section. More generous, separated targets make direct section navigation more reliable; keeping the painted dots small preserves the discreet visual treatment.

- [ ] **Home - gallery and customer-review carousel arrows:** Increase the previous/next arrow buttons beside the small cake gallery and testimonial cards from **40 x 40px to at least 44 x 44px**.

  **Why:** The current arrows fall slightly below the project's target-size guideline. The modest increase adds aiming tolerance when repeatedly browsing cakes or reviews, with little additional visual or layout cost.

### Medium Priority

- [ ] **All pages - zoom and enlarged text:** Check navigation, long flavor names, pricing tables, form fields, and fixed overlays at **200% zoom** and with increased browser/system text size. Correct any clipping, unreadable wrapping, or covered controls.

  **Why:** Enlarged text can wrap or overflow differently even when the default layout fits. This check protects access for readers who need larger text; it is preventative validation, not a claim that these states are currently broken.

- [ ] **Home, Oferta, O mnie - reduced-motion layout:** Check every section with reduced motion enabled. Ensure headings, text, panels, links, and the footer remain reachable in the static scrolling layout.

  **Why:** Reduced motion uses a different, static page flow, so normal-motion fit does not establish its reachability. Checking it protects visitors who avoid motion from hidden content or navigation that depends on an animation.

- [ ] **After shared typography or panel changes:** Recheck all six target sizes with the final heading/body/panel changes combined. Include all five Home sections, the longest Story paragraph, all flavor selections, and final-section footers. Preserve native scrolling for sections taller than the viewport; use the central responsive tokens rather than new ad-hoc breakpoints.

  **Why:** Changes that fit individually can add lines or height when combined, and shared tokens affect more than the section being edited. This catches regressions in longer content and keeps breakpoint behavior consistent across pages.

### Low Priority

- [ ] **Optional - font-preview workbench controls:** On `/fonts-preview`, enlarge the previous/next font arrows and size/weight minus/plus buttons from **32 x 32px to at least 44 x 44px**. Reflow their rows rather than forcing wider overflow.

  **Why:** Closely packed 32px controls demand precise repeated clicks or taps while comparing typography. Larger targets reduce accidental adjustments; this improves an internal tool rather than fixing public-page content.

- [ ] **Font-preview workbench after control changes:** Check both comparison sets with alternate font families and **200% heading/body scales**. Keep every picker, adjustment button, and preview sample reachable.

  **Why:** Different font metrics and large scale settings can reveal overflow that the default family and size do not. The workbench remains useful only if its controls and examples stay accessible at the extremes it is meant to preview.

## 360 x 611 - Small Mobile

### High Priority

- [ ] **Home, Oferta, O mnie - labels beside the left-edge dots:** Move or suppress the opaque labels that appear when a dot is hovered or keyboard-focused. They cover paragraphs, testimonial text, or action links. Preserve the buttons' accessible names.

  **Why:** These labels hide the very content a visitor is reading or trying to select. Moving their painted surface out of the text column restores readability during hover and keyboard navigation without removing screen-reader identification.

- [ ] **Header - hamburger menu:** Increase the three-line menu button's clickable area from approximately **40 x 32px to at least 44 x 44px**, without enlarging the icon unnecessarily.

  **Why:** The short 32px target makes the main navigation entry point less forgiving to tap on a small phone. Extra hit-area padding improves access while retaining the current icon and compact header appearance.

- [ ] **Slide-out navigation - page links:** Give each link inside the right-hand menu drawer a full-row clickable area at least **44px high**, rather than a text-sized target.

  **Why:** Text-sized links require aiming directly at the letters and waste the surrounding row space. Full-row targets are easier to hit and reduce accidental selection of a neighboring page.

### Medium Priority

- [ ] **Optional - Home opening headline:** Increase the handwritten "Wymarzony tort..." heading from **28px to 30px** (+7%). Preserve its three-line composition and the space above the two links below the introduction.

  **Why:** The small handwritten title could have slightly stronger presence and be easier to distinguish from the body copy. A 2px increase uses available space conservatively without requiring a new line; this is visual hierarchy polish, not a legibility defect.

- [ ] **Optional - Kontakt opening headline:** Increase "Porozmawiajmy..." above the contact channels from **34px to 36px** (+6%).

  **Why:** A modest increase gives the invitation to make contact more prominence above the denser channel and form content. The page can accommodate the small height increase through normal scrolling.

- [ ] **Phone browser behavior:** Check Safari/iOS, expanded/collapsed browser bars, and bottom safe-area insets. On Kontakt, focus the message fields and ensure the on-screen keyboard does not prevent reaching the rest of the form.

  **Why:** Browser chrome and the keyboard can substantially reduce this already short viewport. Desktop emulation alone cannot establish whether fixed controls and the final form fields remain usable in those conditions.

### Low Priority

- [ ] **Oferta - bottom scroll hint beside action buttons:** At the bottom of the flavors, decorations, pricing, and ordering sections, check whether the centered down-chevron target interferes with the nearby action link. If necessary, move or hide the hint to separate their hit areas; verify actual tap targets rather than relying on rectangle overlap alone.

  **Why:** The hint and action-link rectangles overlap near the end of these sections, creating a potential ambiguity between continuing and making an inquiry. Actual hit testing distinguishes a genuine interaction problem from harmless box overlap before any layout change is made.

- [ ] **Optional - Oferta cake-size panels:** In the portions/pricing section, increase the stacked table/diagram panels' internal padding from **16px to 20px** for more breathing room. Preserve readable table columns and native page scrolling.

  **Why:** More inset space would separate dense portion information from panel borders and make each group easier to scan. The trade-off is a longer section and less inner width, so it is worthwhile only if the table still reads comfortably.

- [ ] **Optional - font-preview set tabs:** On `/fonts-preview`, increase the "Zestaw 1" and "Zestaw 2" tab targets from **36px to at least 44px high**, reflowing the toolbar as needed.

  **Why:** These tabs are the main way to switch comparison sets on a narrow screen. Taller targets make switching more forgiving to touch without enlarging the tab text.

## 412 x 742 - Mobile

### High Priority

- [ ] **Home and Oferta - labels beside the left-edge dots:** Move or suppress opaque hover/focus labels so they cannot cover Story paragraphs, testimonial quotes, action-link text, decoration lists, cake-size headings, or ordering steps. Preserve the dot buttons' accessible names.

  **Why:** The opaque labels visibly mask words and link text during hover or keyboard focus. Keeping them outside the content area lets visitors read the current section while choosing another, rather than forcing a choice between navigation and readability.

- [ ] **Header - hamburger menu:** Increase the three-line menu button's clickable area from approximately **40 x 32px to at least 44 x 44px**.

  **Why:** The current menu target is only 32px tall, so a near miss can fail to open the site's main navigation. A larger hit area improves touch accuracy without needing to enlarge the three-line graphic.

- [ ] **Slide-out navigation - page links:** Give each page link in the right-hand drawer a full-row target at least **44px high**.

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

- [ ] **Phone browser behavior:** Check Safari/iOS, dynamic browser bars, bottom safe-area insets, and the Kontakt form with the on-screen keyboard open.

  **Why:** A fixed CSS viewport does not capture changes caused by browser bars, device insets, or the keyboard. This check protects the bottom hint, drawer, and form controls from becoming covered during real phone use.

- [ ] **After mobile-only size changes:** Recheck the independent 360 x 611 layout if any shared styles or tokens are affected.

  **Why:** The shorter 360px layout has less room and uses a different responsive tier. A shared rule could unintentionally apply the more generous 412px sizing there and create wrapping or overlay problems.

### Low Priority

- [ ] **Optional - Oferta cake-size guide:** In the portions/pricing section, widen the stacked portion-table and tier-diagram panel group from approximately **279px to 300-320px** (+7-15%). Keep the group within the 358px content column.

  **Why:** The guide occupies less width than the surrounding content, so a wider group could feel better balanced and give its table and diagram more horizontal space. This is a composition choice: it does not make the section shorter or solve inaccessible content.

- [ ] **Optional - Oferta scroll-hint clearance:** At the bottom of the flavors, decorations, pricing, and ordering sections, separate the centered down-chevron target from the nearby action link by changing hint placement or visibility. Treat this as clearance polish rather than a proven tap-blocking defect.

  **Why:** Separating these neighboring actions would make their intended tap regions clearer and reduce sensitivity to future text reflow. The benefit is preventative clarity, not recovery of an action currently known to be blocked.

- [ ] **Optional - font-preview set tabs:** Increase the "Zestaw 1" and "Zestaw 2" targets from **36px to at least 44px high**, reflowing the toolbar as needed.

  **Why:** The compact tabs require more precise touch input than the project's target-size guideline recommends. Extra height makes repeated comparison-set switching easier without changing the preview typography.

- [ ] **Additional mobile width:** Inspect the same header, section text, flavor panels, pricing guide, and contact form at approximately **480px wide** before treating these changes as suitable for the full mobile tier.

  **Why:** A layout that works at the bottom of the mobile tier can still change line breaks or alignment at a wider phone width. This additional sample reduces the risk of optimizing only for 412px.

## 768 x 1024 - Tablet Minimum

### High Priority

- [ ] **Home opening section - dot labels over the first action link:** Reposition the hover/keyboard-focus labels from the left-edge dot rail so they cannot cover the "Sprawdz oferte" link below the hero paragraph.

  **Why:** The expanded label can hide part of the main offer link exactly when someone is navigating by keyboard or pointer. Repositioning it keeps the action's wording readable without removing section navigation.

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

- [ ] **Optional - font-preview toolbar:** On `/fonts-preview`, stack the font picker and size/weight controls within each comparison column, or make horizontal scrolling more obvious, so the last controls are easier to discover.

  **Why:** Some controls begin outside the visible row, and the need to scroll that row may not be obvious. Reflow or a clearer scroll affordance makes available adjustments discoverable without shrinking their targets.

- [ ] **Tablet-boundary check after changes:** Inspect **767px, 768px, and 769px** widths. Check the header's menu switch, Home split columns, Oferta flavor selector, and cake-size guide for abrupt wrapping or overflow.

  **Why:** Several layout rules switch at 768px, so a small width change can produce a large structural change. Checking both sides catches discontinuities that an exact-768px screenshot alone can miss.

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

- [ ] **Optional - font-preview toolbar:** Stack or reflow the font picker and size/weight controls within each comparison column so the final plus button is visible without an extra horizontal gesture.

  **Why:** A trailing control can start outside its row's visible area even though it is scroll-reachable. Making it immediately visible reduces hidden functionality and extra gestures during frequent font comparisons.

- [ ] **Laptop-boundary check after changes:** Inspect **1023px and 1024px** widths. Check header spacing, Home text/media columns, Oferta panels, and the Kontakt columns for abrupt wrapping or overflow.

  **Why:** The laptop tier starts at 1024px, where column and type rules can change together. Checking both sides protects nearby devices from a layout jump that the single laptop sample cannot reveal.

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
