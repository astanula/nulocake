export const MESSAGE_FALLBACK = 'Chcę zapytać o tort.';

const locality = 'Krzyszkowice';
const localityLocative = 'Krzyszkowicach';
const studioLocation = `w ${localityLocative} koło Myślenic`;
const postalCode = '32-445';
const streetAddress = `${locality} 756`;
const region = 'małopolskie';

export const CONTACT_DETAILS = {
  phone: '+48 500 268 600',
  email: 'kontakt@nulocake.pl',
  locality,
  postalCode,
  streetAddress,
  region,
  country: 'PL',
  address: `${postalCode} ${streetAddress}`,
} as const;

export const CAKE_STUDIO = {
  name: 'nulo.cake',
  location: studioLocation,
  summary: `Domowa pracownia tortów na zamówienie ${studioLocation}.`,
  pickup: `Odbiór osobisty w ${localityLocative}`,
} as const;

export const CONTACT_SOCIAL_PROFILES = {
  instagram: 'https://www.instagram.com/nulo.cake/',
  facebook: 'https://www.facebook.com/profile.php?id=61583364552840',
} as const;

export const CONTACT_SERVICE_AREA = {
  description: 'Zapraszam klientów z Krakowa, Myślenic i pobliskich miejscowości Małopolski.',
  places: [
    { '@type': 'Place', name: CONTACT_DETAILS.locality },
    { '@type': 'City', name: 'Myślenice' },
    { '@type': 'City', name: 'Kraków' },
    { '@type': 'AdministrativeArea', name: `województwo ${CONTACT_DETAILS.region}` },
  ],
} as const;

const mapDestination = encodeURIComponent(`${CONTACT_DETAILS.address}, Polska`);

export const CONTACT_LINKS = {
  phone: `tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`,
  email: `mailto:${CONTACT_DETAILS.email}`,
  mapEmbed: `https://maps.google.com/maps?q=${mapDestination}&z=15&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapDestination}`,
} as const;

export const CONTACT_SUBMISSION = {
  formsparkUrl: 'https://submit-form.com/Lu7wXKqqg',
  turnstileSiteKey: '0x4AAAAAAGvYDVqNJyM56bG1',
  cloudinaryCloudName: 'gaywqckp',
  cloudinaryUploadPreset: 'nulocake-contact-form',
  requestTimeoutMs: 60_000,
} as const;

export const CONTACT_IMAGES = {
  maxCount: 5,
  maxFileBytes: 10 * 1024 * 1024,
  mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
} as const;

export type ContactChannelId = 'messenger' | 'whatsapp' | 'instagram' | 'telegram';

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  recipient?: string;
}

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  { id: 'messenger', label: 'Messenger', recipient: '61583364552840' },
  { id: 'whatsapp', label: 'WhatsApp', recipient: '48500268600' },
  { id: 'instagram', label: 'Instagram', recipient: 'nulo.cake' },
  { id: 'telegram', label: 'Telegram' },
];
