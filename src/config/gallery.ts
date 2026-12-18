/**
 * Configuration for the infinite-scrolling gallery on /galeria.
 * Shared between build-time layout and client-side GSAP animation.
 */

import { CUSTOM_MEDIA, type ViewportTierId } from './responsive';

/** Vertical speed of each gallery column in CSS pixels per second. */
export const COLUMN_SPEEDS = [5, 6, 6, 5] as const;

/** Gap between gallery images (px) by viewport tier. */
export const GALLERY_IMAGE_GAP_BY_TIER: Record<ViewportTierId, number> = {
  'small-mobile': 16,
  mobile: 16,
  tablet: 24,
  laptop: 24,
  desktop: 32,
  'large-desktop': 32,
};

/** Border radius for the gallery images. E.g. '8px', '12px', '16px' etc. */
export const IMAGE_BORDER_RADIUS = '8px';

export const GALLERY_COLUMNS_BY_TIER: Record<ViewportTierId, number> = {
  'small-mobile': 2,
  mobile: 2,
  tablet: 3,
  laptop: 4,
  desktop: 4,
  'large-desktop': 4,
};

/** Width (px) shared by the grid's fallback src and the preview's grid-quality fallback. */
export const GALLERY_GRID_WIDTH = 500;

export const GALLERY_IMAGE_SIZES =
  `${CUSTOM_MEDIA['--below-tablet']} 50vw, ${CUSTOM_MEDIA['--below-laptop']} 33vw, 25vw`;

/** Duration (seconds) for smooth timeScale transitions on hover. */
export const HOVER_TRANSITION_DURATION = 0.4;

/** Height of the fade transition at the top and bottom of the gallery. */
export const GALLERY_FADE_HEIGHT = '10px';

/** Non-linear transition curve midpoint ratio. */
export const GALLERY_FADE_MIDPOINT_RATIO = 0.3;

/** Delay (ms) before floating effect triggers on hover. */
export const FLOAT_HOVER_DELAY_MS = 250;

/** Frame scale factor when floating (1.1 = 10% bigger). */
export const FLOAT_SCALE_AMOUNT = 1.4;

/** Inner image zoom factor when floating. */
export const FLOAT_ZOOM_AMOUNT = 1.1;

/** Duration (seconds) for floating animation in/out. */
export const FLOAT_ANIMATION_DURATION = 0.4;

/** Easing function for floating animation. */
export const FLOAT_EASE = 'power2.out';

/** Safety margin (px) from viewport/scroll boundaries for floating images. */
export const FLOAT_SAFETY_BUFFER = 16;

// ── Gallery preview mode ────────────────────────────────
// Layout & chrome (CSS strings unless noted).

/** Viewport top edge → hero top edge (also min top for the close button). */
export const PREVIEW_MARGIN_TOP = '1.5rem';

/** Hero bottom edge → viewport bottom edge (counter + its gap live inside this band). */
export const PREVIEW_MARGIN_BOTTOM = '1.5rem';

/** Minimum inline inset for the preview image and side peeks. */
export const PREVIEW_MARGIN_INLINE = '1rem';

/** Minimum viewport-edge inset for the previous and next arrows. */
export const PREVIEW_ARROW_MARGIN_INLINE = '2px';

/** Gap between the hero and the counter. */
export const PREVIEW_COUNTER_GAP = '0.75rem';

/** Counter text size. */
export const PREVIEW_COUNTER_FONT_SIZE = '0.95rem';

/** Opacity for the counter text (0..1). */
export const PREVIEW_COUNTER_OPACITY = 0.7;

/** Visible thumbnail size relative to its square button. */
export const PREVIEW_THUMB_IMAGE_RATIO = 38 / 44;

/** Gap from the hero bottom edge to the overlaid thumb strip. */
export const PREVIEW_THUMB_INSET = '0.5rem';

/** Center (active) thumb scale relative to side thumbs. */
export const PREVIEW_THUMB_ACTIVE_SCALE = 1.15;

/** Radius (px) for the main photo and the outer corners of side peeks. */
export const PREVIEW_PHOTO_RADIUS = 8;

/** Side-peek opacity (0..1). */
export const PREVIEW_PEEK_OPACITY = 0.35;

/** Side-peek filter; keep the function order in sync with the neutral swap filter. */
export const PREVIEW_PEEK_FILTER = 'blur(1px) brightness(0.8) saturate(0.7)';

/** Baseline peek width as a ratio of hero width (0..1). */
export const PREVIEW_PEEK_WIDTH_RATIO = 0.08;

/** Maximum peek width when both sides have room beyond the arrows. */
export const PREVIEW_PEEK_MAX_WIDTH_RATIO = 0.16;

/** Fixed peek width beside the widest fitted photo when space allows, in CSS pixels. */
export const PREVIEW_FIXED_PEEK_ALLOWANCE_PX = 128;

/** Peek visible height as a ratio of hero height (0..1). */
export const PREVIEW_PEEK_HEIGHT_RATIO = 0.8;

/** Gap between a peek's outer edge and the arrow. */
export const PREVIEW_ARROW_GAP = '0.5rem';

/** Distance (CSS px) around visible preview elements where clicks do not dismiss. */
export const PREVIEW_DISMISS_BUFFER_PX = 12;

/** `::backdrop` blur radius. */
export const PREVIEW_BACKDROP_BLUR = '20px';

/** `::backdrop` dim overlay color. */
export const PREVIEW_BACKDROP_DIM = 'rgba(19, 19, 19, 0.72)';

// Motion.

/** Duration (seconds) of the preview open/close tween. */
export const PREVIEW_OPEN_DURATION = 0.3;

/** Starting scale on open / ending scale on close. */
export const PREVIEW_OPEN_START_SCALE = 0.9;

/** GSAP ease for the preview open/close tween. */
export const PREVIEW_OPEN_EASE = 'power2.out';

/** Duration (seconds) of an in-preview stack fade. */
export const PREVIEW_SWAP_DURATION = 0.5;//0.48;

// Build-time image generation (getImage widths, px).

/** Generated width for thumbnail-strip images (retina-friendly). */
export const PREVIEW_THUMB_RES = 160;

/** Generated width for side-peek images. */
export const PREVIEW_PEEK_RES = 600;
