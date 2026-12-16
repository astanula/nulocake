/**
 * Alt text for every gallery photo, keyed by its file number (`3.jpeg` → `'3'`).
 * Keys are checked at compile time, so a mistyped number fails the type check
 * instead of rendering an empty alt.
 */
export const GALLERY_IMAGE_DESCRIPTIONS = {
  '1': 'Tort na chrzest z misiami i niebieskimi balonami',
  '2': 'Tort na trzydzieste urodziny z dużą różową kokardą',
  '3': 'Tort urodzinowy z kotkiem i kwiatami',
  '4': 'Tort na trzydzieste siódme urodziny ze złotymi kulami i czarnymi świeczkami',
  '6': 'Tort na roczek z ośmiornicą, rybkami i dekoracjami podwodnego świata',
  '7': 'Tort na trzydzieste trzecie urodziny z odważnikiem i hantlami',
  '8': 'Tort z palmą i dekoracjami w morskim stylu',
  '9': 'Tort urodzinowy z pojazdami budowlanymi i pomarańczowymi pachołkami',
  '11': 'Biały tort z figurką śpiącego dziecka, złotą wstęgą i białymi dekoracjami',
  '12': 'Tort na roczek z misiem oraz różowymi, złotymi i białymi kulami',
  '13': 'Tort na roczek z figurką dziewczynki, pszczółkami i stokrotkami',
  '18': 'Tort urodzinowy z różowymi różami, makaronikami i złotymi dekoracjami',
  '19': 'Tort na trzecie urodziny z figurkami Muminków i wieżyczkami',
  '20': 'Tort urodzinowy z motywem hulajnogi, znakami drogowymi i dekoracją ceglanego muru',
  '21': 'Tort piłkarski w barwach FC Barcelony',
  '22': 'Tort na roczek z białą kokardą i niebieskimi dekoracjami',
} as const satisfies Readonly<Record<`${number}`, string>>;

/**
 * Description for a photo number read from a file name, or `undefined` when
 * that photo has none. Known keys index the record directly; this covers the
 * file-driven lookups, which can miss.
 */
export function getGalleryImageDescription(number: string): string | undefined {
  return (GALLERY_IMAGE_DESCRIPTIONS as Readonly<Record<string, string | undefined>>)[number];
}
