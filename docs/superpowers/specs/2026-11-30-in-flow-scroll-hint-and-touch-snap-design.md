# Snap Pages: In-Flow Scroll Hint and Continuous Touch Navigation

**Date:** 2026-11-30  
**Status:** Ready for review  
**Scope:** Home (`/`), Oferta (`/oferta`), and O mnie (`/o-mnie`)  
**Supersedes:** The fixed-overlay placement and visibility rules in the [bottom overlay spec](./2026-11-15-scroll-hint-bottom-overlay-design.md) and the text-column anchoring in the [tall sections spec](./2026-11-14-scroll-hint-tall-sections-design.md).

## 1. Goal

Make the scroll hint the final part of each section that has a successor. It should never move under the left-hand section dots or overlap content. On touchscreens, a user who keeps scrolling with a finger on the screen should be able to move to the adjacent section without lifting their finger; momentum alone must never trigger the transition.

## 2. Layout and visibility

- **Horizontal position:** Center the hint on the full viewport at every width, including split layouts on Home and O mnie. Do not center it on the text column, use the section dots as an alignment fallback, or change the dots' placement.
- **Section height:** Include the hint's entire hit area, the minimum gap above it, and the bottom inset in the section's layout height. Keep the existing `100dvh` minimum and native `window` scrolling; do not introduce an inner scroller or a fixed hint overlay.
- **When it fits:** If the full section fits in `100dvh`, place the hint at the bottom of the viewport, above the bottom inset. Extra space can open above the hint.
- **When it does not fit:** Put the hint after the last content block, whether that is a CTA group, carousel, or other content. It scrolls naturally into view. If the content alone fits but the hint and spacing do not, the section grows. Content changes such as opening an accordion or wrapping CTAs move the hint with the layout; they must not cause overlap or a switch to left alignment.
- **Bottom inset:** Keep the existing `1.5rem` base plus `env(safe-area-inset-bottom)`. Use the same inset for sections that fit and sections that must be scrolled to their end.
- **Last section:** No hint and no space reserved for one. Keep the footer dock, including its existing clearance and activation timing, unchanged.

The minimum gap is measured between the end of the last rendered content block and the top of the hint's **hit area**, not the visible chevrons. Keep three independently configurable CSS values in [global.css](../../../src/styles/global.css), using the existing canonical tier boundaries from [responsive.ts](../../../src/config/responsive.ts):

| Gap setting | Canonical tiers | Initial value |
|---|---|---|
| `small` | `small-mobile`, `mobile` (below 768 px) | `1.5rem` |
| `medium` | `tablet`, `laptop` (768 to below 1280 px) | `1.5rem` |
| `large` | `desktop`, `large-desktop` (1280 px and up) | `1.5rem` |

Use the existing custom media tokens, not new breakpoint literals in CSS. Preserve the hint's chevron styling and animation, accessible name, and at least 44 px hit area. Keep it hidden and inert during Home's first-visit intro and during section transitions, without collapsing its reserved space. Once navigation is idle, normal viewport clipping determines how much of the hint is visible; no last-item visibility check or scroll-time fade is needed. Under reduced motion, retain the static page and footer, with no hint, hint spacing, dots, or snap navigation.

## 3. Navigation

**Section edges.** Forward snap is eligible at the end of the active section, with the entire hint hit area and its bottom inset in view. For sections with no overflow, the edge is already reached. Backward snap is eligible at the top; it does not depend on the hint being visible. Neither direction snaps without a destination. Preserve the existing subpixel edge tolerance and the reset to the destination section's top when the active section switches.

**Single-finger touch.**

1. Let the browser scroll natively until the window reaches the relevant edge. A gesture that starts away from the edge remains eligible to snap later in the *same* continuous touch.
2. Count only live vertical finger travel toward the relevant edge **after** it is reached. Travel used to get there does not count. A continued drag at the edge must not require a pause, a fresh touch, or expiry of the native-scroll cooldown.
3. Trigger the existing GSAP transition once the accumulated travel is **strictly greater than** the touch-only threshold. Define the threshold independently from the wheel threshold in [animation.ts](../../../src/config/animation.ts), with a default of `20` CSS px. Do not add a speed or duration gate.
4. Reset the accumulated distance on reversal. End or cancel tracking on release, cancellation, or another finger joining. Horizontal-dominant movement, multitouch, and scroll events caused by momentum do not contribute. A release before the threshold can still produce native momentum that reaches the edge, but it cannot request a transition.
5. Once that touch requests a transition, it cannot request a second one, even if the animation ends before the finger lifts. Keep existing input isolation for the mobile menu and other controls that handle their own scrolling.

**Other input.** Leave mouse wheel, trackpad, and keyboard rules unchanged: after native scrolling to the edge of a tall section, the existing settling rules and a fresh wheel gesture or key press still apply. Keep Home/End and section-dot jumps unchanged. Clicking or keyboard-activating the hint goes directly to the next section. After keyboard activation, preserve visible focus without scrolling past the top of the incoming section: focus the next hint if fully in view, otherwise focus the incoming section.

## 4. Implementation boundaries

- Use the shared [ScrollHintArrow component](../../../src/components/stack-fade/ScrollHintArrow.astro) and [snap navigator](../../../src/home/snapNavigator.ts) across all three pages. Section height must come from layout rather than a scroll listener calculating how to reposition the hint.
- Keep the existing [time-driven section timeline](../../architecture/word-based-scroll-animation-system.md), including transition lock, mount/teardown, and reduced-motion handling. Touch changes only how a transition is requested, not its playback. No changes to legacy routes, page content, or section-dot and footer design.
- When implementing, update the architecture guide and [AGENTS.md](../../../AGENTS.md) descriptions of hint placement and edge gating. Follow [DESIGN.md](../../../DESIGN.md) for responsive layout and motion.

## 5. Acceptance criteria

| Scenario | Expected result |
|---|---|
| Short section on each route, including both split layouts | The hint's hit-area midpoint aligns with the viewport midpoint. Its bottom sits above the shared inset. No native scrolling is required to expose it. |
| Near-fit or tall section, including resized windows, wrapped CTAs, and an expanded Oferta accordion | The hit area stays below the content by at least the configured gap. The hint moves with the section and is fully visible at its bottom edge, never at the left rail. |
| Quick swipe releases before the touch threshold; momentum reaches the edge | Native scrolling can reach the edge; no section transition occurs. |
| A continuous touch reaches the edge and keeps moving | No transition at exactly 20 px of live post-edge travel with default settings. More than 20 px triggers one transition, both down from the bottom and up from the top. Keeping the finger down through playback cannot trigger a second transition. |
| Direction reversal before the threshold | Previously counted travel is discarded; it cannot contribute to a later snap. |
| Wheel, trackpad, keyboard, dots, and hint activation | Existing controls behave as specified above. The only geometry change for wheel and keyboard is the new section edge. Keyboard focus does not jump to a hint below the fold. |
| Last section, Home intro, transitions, and reduced motion | The last section and reduced-motion layout have no hint footprint. Intro and transitions hide and disable hints without changing section height. The footer behaves as before. |

For implementation review, cover responsive geometry in the existing [section navigation E2E suite](../../../tests/e2e/section-navigation-rail.spec.ts). Verify continuous drag and release momentum on real touch browsers, including iOS Safari and Android Chrome; desktop emulation alone does not demonstrate native inertial scrolling.
