# Design System: Noir Patisserie
> Brand: nulo.cake (Artystyczne Torty Na Zamówienie)

## Brand Identity
nulo.cake is an artistic cakes business. The design system, "Noir Patisserie" is focused on a high-end, editorial, and premium aesthetic. The experience should feel like flipping through a luxury magazine, with a strong focus on visual storytelling and culinary art.

## Color Palette
A dark-mode-first aesthetic with vibrant, high-contrast pink accents.
- **Background:** `#131313` (Void black)
- **Surfaces:** `#1a1a1a`, `#1c1c1c`, etc. (Subtle grays for depth)
- **Primary / Accent:** `#ffaaf8` (Vibrant pink)
- **Primary Container:** `#eb65eb` (Solid fill for primary buttons)
- **Text (Primary):** `#e5e2e1` (Soft white)
- **Text (Secondary):** `#c4c0bf` (Muted gray)
- **Outline:** `#8e8b8a` 
- **Dividers:** `#373635` with a `0.5px` width, independently configurable from panel borders.

## Typography
A handwritten display face paired with a readable, modern sans-serif.
- **Display Typeface:** `Kaushan Script` (`--font-family-display`, weight: 400) — Reserved for main page and section headings.
- **Body Typeface:** `Source Sans 3` (`--font-family-body`, weights: 400, 600) — Used for smaller headings, paragraph text, UI elements, labels, buttons, and prices. Smaller headings retain their own font sizes, separate from body text.

## Layout & Composition
- **Editorial Split-Screen:** Favor asymmetrical and split-screen layouts (e.g., text sections scrolling on one side, imagery/video pinned on the other).
- **Whitespace:** Generous use of padding and whitespace to let content breathe and feel premium.
- **Dark Canvas:** Elements should blend seamlessly into the dark background, with glowing accents used sparingly for emphasis (e.g., radial gradients behind media).
- **Panels:** Use the shared `.panel` class for content panels. It provides a dark outline, subtle `3px` corners, and a soft raised shadow; component-specific layout and surface colors can remain local.
- **Buttons:** Use `.btn` as the shared foundation. `--btn-radius` and `--panel-radius` are independently configurable and both default to `3px`. Compose `.btn-cta` with `.btn-primary`, `.btn-secondary`, or `.btn-normal` for standard CTA sizing. Use `.btn-normal` for light text or icons and an outlined border that both turn pink on hover; context-specific classes control dimensions, icons, and backgrounds. Add `.btn-scale` only where hover and active scaling are wanted.
- **CTA Groups:** Wrap section CTAs in the shared `.section-cta-group`. Groups with two or more buttons stay on one row: `src/utils/ctaGroupFit.ts` scales their font size and padding uniformly (keeping the original proportions) down to `--btn-cta-min-scale`. Only when even that minimum does not fit does the second button wrap to a new line, keeping the minimum size.
- **Carousel Controls:** Carousels use the shared `<CarouselControls />` (`src/components/carousel/CarouselControls.astro`): one centered row a small gap above the items, with the arrows on both sides of the dots. Dots reuse the section dot tokens (`--section-dot-*`) and narrow to fit many items on small screens. Testimonial dots mark opinions; gallery dots mark arrow steps, so their count follows the strip width.
- **Viewport Tiers:** Use the six canonical, non-overlapping tiers: `small-mobile` `<412px`, `mobile` `412–767px`, `tablet` `768–1023px`, `laptop` `1024–1279px`, `desktop` `1280–1535px`, and `large-desktop` `≥1536px`.

## Interactions & Animation
- **Scroll-Driven Storytelling:** Leverage GSAP & ScrollTrigger to reveal content smoothly as the user scrolls.
- **Micro-interactions:** Opt-in `.btn-scale` buttons use subtle scaling; primary CTAs also brighten on hover. Other buttons retain their context-specific transitions.
- **Performance-First:** Rely on CSS `transform` and `opacity` for animations. Always respect `prefers-reduced-motion`.

## Implementation Rules
- Core design tokens are maintained in `src/styles/global.css`.
- The shared maximum width for page layouts, navigation, and the footer is `--layout-max-width` in `src/styles/global.css`.
- Page content and navigation share the responsive `--layout-inline-padding` in `src/styles/global.css`.
- The home split layout uses the shared maximum width and column proportions from `LAYOUT_METRICS` in `src/config/responsive.ts`.
- `src/config/responsive.ts` is the responsive single source of truth: use `TIER_MIN_WIDTH_PX`, `CUSTOM_MEDIA`, `VIEWPORT_TIERS`, `getViewportTier()`, and `LAYOUT_METRICS`. Its six-tier CSS custom properties are maintained alongside the global design tokens in `src/styles/global.css`.
- Write responsive CSS with `@media (--...)` tokens only. `src/build/responsiveMediaPlugin.ts` expands these custom-media tokens and enforces the rule at build time.
- GSAP is the standard for complex scroll animations and staggering elements.
