## Execution Progress Checklist

- [ ] Phase 1: Load all five strip targets and their outside neighbors at original quality
- [ ] Phase 2: Animate the displayed photos without swapping image elements
- [ ] Phase 3: Verify loading, interaction, and visual continuity

## Phase 1: Load all five strip targets and their outside neighbors at original quality
* **DependsOn:** None
* **Objective:** When the preview opens or lands on a new photo, prepare the original files for every populated thumbnail in the five-position strip and start preloading the next photo beyond each end. The visible preview remains usable on a slow connection without offering a thumbnail jump to an original that is not ready.
* **Requirements Addressed:**
  * "Original" means the highest-quality source file already in the repository, not the generated WebP capped at 1600 px.
  * At current index `i`, start loading `i`, `i - 1`, `i + 1`, `i - 2`, and `i + 2` immediately, skipping nonexistent entries. Prioritize the current photo and then the two visible peeks, but do not wait for them to finish before starting the outer two.
  * Also prefetch the original just before and just after the strip (`i - 3` and `i + 3`, where they exist) at lower priority, so a one-photo move can reveal a new outer thumbnail whose target is already loading or ready.
  * Every populated strip position is selectable once its original has decoded. Selecting the already-current position is a no-op. Strip thumbnails themselves stay small; it is their navigation targets that are loaded at original quality.
  * The main photo can use the existing tile/grid fallback. Side peeks may show the 600 px derivative until their originals are ready. Do not change the image source of a photo while it is moving or at the animation handoff.
* **Implementation Steps:**
  * [ ] Step 1: In the shared `GalleryPreview.astro`, expose the source original URL alongside the strip thumbnail, peek, and grid fallbacks. Make sure Astro serves the originals in both development and the production build; do not fetch the old 1600 px derivative when the original is available.
  * [ ] Step 2: Derive the original-quality preload window from the five strip positions plus one neighbor beyond each end. Recompute it on open and at each committed selection, deduplicate overlapping requests by URL, keep decoded originals ready for that window, and release retained image references outside it. Start no original loads outside the window unless navigation explicitly targets such a photo (for example, Home or End).
  * [ ] Step 3: Show the best ready version of the main photo and peeks. Promote a fallback only after its original has decoded and the photo is stationary, without blanking the existing image. If an original fails, keep the fallback and allow a later retry.
  * [ ] Step 4: Derive each strip button's availability from its own original's decode state plus the navigation lock. Keep pending or failed targets visible but not activatable; don't queue presses on them. Make ready targets operable by pointer and keyboard, expose their labels and the current item to assistive technology, and keep out-of-range slots empty. A slow original must not disable Close or unrelated ready targets.

## Phase 2: Animate the displayed photos without swapping image elements
* **DependsOn:** Phase 1
* **Objective:** The photo the user sees stays the same rendered image throughout a slide and into its final role. The shared animation behaves identically on the home page and `/galeria`.
* **Requirements Addressed:**
  * No hiding the current photo in favor of a duplicate animation layer, and no handing the same photo back to a different image element at landing.
  * The incoming photo is opaque from the start and reaches full height only at its final position. The outgoing photo starts shrinking at the same time, moves more slowly at first, and matches the incoming photo's horizontal speed at 30% horizontal overlap. Previous mirrors Next.
  * Distant jumps use the same motion: put the selected photo in the peek on the entering side before the slide, then show the destination's real neighbors. An adjacent outgoing photo becomes the opposite peek; after a distant jump it slides away instead.
  * Preserve the configured swap duration and peek sizing, existing close and history behavior, navigation lock, focus, and reduced-motion behavior.
* **Implementation Steps:**
  * [ ] Step 1: Separate the preview's layout frame and controls from the photo elements that occupy it. Keep the visible photos mounted in the same stage and keyed by photo identity, independent of whether a photo is the main image or a peek. Follow the existing responsive sizing and `DESIGN.md`.
  * [ ] Step 2: Adapt `previewSwap.ts` to animate the displayed elements in place. For a distant jump, prepare the actual target element at the entering peek with a decoded source before the slide; for an adjacent move, use the peek that is already there. Keep each participant's image source fixed while it moves. Commit roles, focus semantics, current index, counter, strip, and history on landing without replacing the moving elements or resetting their position for a frame.
  * [ ] Step 3: Coordinate opening, loading, motion, and dismissal. Don't interrupt the opening animation with a swap that snaps the main image to a different scale or opacity. Lock additional photo navigation while an accepted move is loading or moving, but keep Close, Escape, and Back available. On interruption, resize, or reduced-motion changes, leave a coherent preview without stale animation callbacks or late source updates.

## Phase 3: Verify loading, interaction, and visual continuity
* **DependsOn:** Phase 2
* **Objective:** Verify that every enabled strip target is ready at original quality and the reported flashes do not recur at the animation boundaries.
* **Requirements Addressed:**
  * Original quality for the main photo and peeks, readiness for all five strip positions, and bounded prefetching.
  * No blank frame, stale neighbor, quality jump during motion, or change of image element at the start or end of a slide.
  * Both gallery entry points, both directions, thumbnail jumps, accessibility, and safe interruption.
* **Implementation Steps:**
  * [ ] Step 1: Update the focused gallery preview Playwright tests. Hold original requests open independently to prove that all five start on open, the outer two do not wait for the visible originals to finish, and the next photo beyond each end is prefetched. Verify that only decoded strip targets are selectable, fallback peeks upgrade safely, and moving the window reuses overlap. Check list ends, a failed original, and production asset URLs.
  * [ ] Step 2: Check photo element identity, source, bounds, and opacity just before and after both transition boundaries. Cover both adjacent directions, `-2` and `+2` thumbnail jumps, slow original loads, and navigation attempted during the opening animation. Verify the 30% overlap and that the incoming photo reaches full height at landing rather than mid-slide.
  * [ ] Step 3: Check keyboard activation, reduced motion, history, closing during a load or slide, and viewport resizing. Use desktop and mobile browser checks with real photos to look for a flash, in addition to deterministic assertions. Run the focused preview suites and type check per `docs/testing.md`; do not run the full suite unless requested.
