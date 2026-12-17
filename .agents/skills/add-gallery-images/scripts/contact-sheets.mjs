// Usage, from the project root:
//   node .agents/skills/add-gallery-images/scripts/contact-sheets.mjs <outDir> <file> [<file> ...]
//
// <file> is a name inside src/assets/gallery, e.g. 66.jpeg. Each sheet holds six
// photos (3 x 2) with the file number drawn in the corner. The script prints
// every sheet path followed by the photos on it.

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [outDir, ...files] = process.argv.slice(2);
if (!outDir || files.length === 0) {
  console.error('Usage: node contact-sheets.mjs <outDir> <file> [<file> ...]');
  process.exit(1);
}

const TILE_WIDTH = 450;
const TILE_HEIGHT = 600;
const COLUMNS = 3;
const ROWS = 2;
const PER_SHEET = COLUMNS * ROWS;

const galleryDir = path.resolve('src/assets/gallery');
fs.mkdirSync(outDir, { recursive: true });

const escapeXml = (value) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

for (let start = 0, sheet = 1; start < files.length; start += PER_SHEET, sheet += 1) {
  const batch = files.slice(start, start + PER_SHEET);
  const layers = [];

  for (const [index, file] of batch.entries()) {
    const left = (index % COLUMNS) * TILE_WIDTH;
    const top = Math.floor(index / COLUMNS) * TILE_HEIGHT;
    const label = escapeXml(path.basename(file).replace(/\.[^.]+$/, ''));

    const tile = await sharp(path.join(galleryDir, file))
      .rotate()
      .resize(TILE_WIDTH, TILE_HEIGHT, { fit: 'contain', background: '#f0f0f0' })
      .jpeg()
      .toBuffer();

    const badge = Buffer.from(
      `<svg width="${TILE_WIDTH}" height="${TILE_HEIGHT}">` +
        '<rect width="110" height="50" fill="rgba(0,0,0,0.75)"/>' +
        `<text x="12" y="36" font-family="Arial" font-size="34" font-weight="bold" fill="white">${label}</text>` +
        '</svg>',
    );

    layers.push({ input: tile, left, top }, { input: badge, left, top });
  }

  const sheetPath = path.join(outDir, `sheet-${String(sheet).padStart(2, '0')}.jpg`);
  await sharp({
    create: { width: COLUMNS * TILE_WIDTH, height: ROWS * TILE_HEIGHT, channels: 3, background: '#dddddd' },
  })
    .composite(layers)
    .jpeg({ quality: 85 })
    .toFile(sheetPath);

  console.log(`${sheetPath} ${batch.join(' ')}`);
}
