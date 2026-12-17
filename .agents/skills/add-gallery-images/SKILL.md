---
name: add-gallery-images
description: Register photos newly copied into src/assets/gallery: write their Polish alt texts and update everything that depends on the photo count.
disable-model-invocation: true
---

# Add gallery images

Run from the project root after copying new photos into `src/assets/gallery`. This skill writes one alt text per new photo, updates the references that state how many photos the gallery has, and proves the result with the gallery alt test.

## How the gallery reads the folder

- `src/pages/galeria.astro` globs `src/assets/gallery/*.{jpeg,jpg,png,webp}`.
- Each file name is a plain number without leading zeros (`66.jpeg`); any other name fails the build.
- Each number needs an entry in `GALLERY_IMAGE_DESCRIPTIONS` (`src/config/galleryDescriptions.ts`); a photo without one fails the build with `Missing gallery image description: <number>`.
- The number sets the order: the highest number shows first. Gaps are fine.
- Adding photos leaves the Home picks in `src/config/homeGallery.ts` and the social preview image alone; change them only when the user asks.

## Steps

1. **Audit the folder.** List `src/assets/gallery` and the keys of `GALLERY_IMAGE_DESCRIPTIONS`, and compare them.
   - *new photos*: files without a key. These are the work.
   - *stale keys*: keys without a file. Report them and leave them in place.
   - *name problems*: a name that is not a plain number, or two files sharing one number. The number decides the order, so ask the user which number to use and propose the next free one; rename only after they agree.
   - *oversized photos*: a new photo wider than 1920 px, the width of the rest of the gallery. Report it and offer to resize; keep the file untouched until the user agrees.
   - Done when every file is accounted for as new, described, or flagged. With no new photos, report that and stop.

2. **Look at every new photo.** Up to six: read each file. More: build labelled contact sheets with `scripts/contact-sheets.mjs` (usage in its header) into a directory outside the repo, and read the sheets. Read a photo at full size whenever its details are unclear on the sheet.
   - Done when you have seen each new cake clearly enough to describe it.

3. **Write the alt texts.** One entry per new number, inserted in numeric order in `GALLERY_IMAGE_DESCRIPTIONS`, following [Alt text](#alt-text).
   - Done when every new number has an entry, the keys stay sorted, and no two entries share the same text.

4. **Update the photo count.** The gallery alt test asserts the number of `.gallery-set-original .gallery-image` elements; set it to the new total, which is the number of files in the folder. Search `tests/` for `gallery-set-original`, and `src/` and `docs/` for text that states how many gallery photos exist, and update what is live. `.audits/`, `.seo/`, `.changelog/` and `docs/superpowers/` hold historical records and stay as they are.
   - Done when every live reference to the gallery photo count equals the new total.

5. **Verify.** Run the gallery alt test found in step 4; it checks the count, that every alt is non-empty and unique, and that the preview manifest carries the same alts. Playwright starts its own dev server on port 4350, so that port has to be free.
   ```
   npx playwright test tests/e2e/seo-contact-footer.spec.ts --config=tests/e2e/playwright.config.ts -g "gallery images have descriptive alternatives"
   ```
   - Done when the test passes.

6. **Report.** Name the numbers added, the files changed, and anything flagged in step 1. A changelog entry is the `update-changelog` skill's job; run it only when the user asks.

## Alt text

Each entry is one Polish sentence describing the cake in the photo.

- Open with the cake: `Tort …`, `Biały tort …`, `Dwupiętrowy tort …`, `Trzypiętrowy …`.
- Name the occasion when an inscription shows it, the number of tiers, and the main figures, decorations and colours.
- Write an age as `na 70 urodziny` or `na trzecie urodziny`, and other occasions as `na roczek`, `na chrzest`, `komunijny`, `baby shower`.
- Describe the cake rather than its numeral: `na 32 urodziny` in place of `z liczbą 32`, `na 4 urodziny` in place of `z numerem 4`.
- Describe what the photo shows: names from inscriptions, places, prices and other unseen facts stay out.
- Keep every text unique; two photos of the same cake differ by a visible detail.
- Match the existing entries in length: one line, roughly 8–15 words.

Current examples: `'2': 'Tort na trzydzieste urodziny z dużą różową kokardą'`, `'61': 'Tort z przyrządami geometrycznymi i pomarańczowymi ołówkami na 32 urodziny'`.
