# Gallery Preview: Paint-heavy Animation

**Decision:** Keep the non-static effects during the gallery preview swap. The Medium Standards finding from the review of `0e65b42` documents a potential rendering cost, not a defect to fix in the gallery standards follow-up.

## What Changes During the Swap

- In [`previewSwap.ts`](../../src/components/gallery/previewSwap.ts), the incoming and outgoing photos move and scale via transforms. Their visible crops also change: GSAP interpolates inset and corner variables used by `clip-path` in [`GalleryPreview.astro`](../../src/components/gallery/GalleryPreview.astro). This lets a narrow side peek unfold into a full photo, or a main photo settle into a peek, without stretching the image.
- The outgoing photo fades and interpolates from a neutral filter to the configured peek filter (blur, brightness, and saturation). When present, the following peek uses a separate animated `clip-path` reveal to stay behind the incoming photo as space opens. This applies to the shared preview on Home and `/galeria`; it is not about the stationary dialog backdrop.

## Rendering Trade-off

The [design system](../../DESIGN.md#interactions--animation) prefers `transform` and `opacity` for performance. Animated filters and clipping can cost more than those properties alone: depending on the browser, device, and rendered image area, a frame may require additional rasterization or compositing work. That is a risk identified by code inspection, not evidence of measured jank or a claim that every frame repaints.

For this swap, the evolving crop and softening are intentional. Do not freeze the crop or filter, replace them with static treatments, or remove them to bring the swap under the general performance guideline. Continue to honor `prefers-reduced-motion`. If a real performance issue is reported, profile the swap with real photos on the affected device and preserve the evolving visual effect in any proposed optimization.
