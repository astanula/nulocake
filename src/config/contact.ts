export const MESSAGE_FALLBACK = 'Chcę zapytać o tort.';

export const CONTACT_DETAILS = {
  phone: '+48 500 268 600',
  email: 'kontakt@nulocake.pl',
  locality: 'Krzyszkowice',
  address: '32-445 Krzyszkowice 756',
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
    { '@type': 'AdministrativeArea', name: 'województwo małopolskie' },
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
