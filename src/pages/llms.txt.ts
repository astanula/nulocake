import type { APIRoute } from 'astro';
import { CAKE_STUDIO, CONTACT_SERVICE_AREA } from '../config/contact';
import { withBase } from '../utils/withBase';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const pages = [
    { title: 'Oferta', path: 'oferta/', description: 'Sprawdź porcje, ceny, smaki i dekoracje tortów na zamówienie.' },
    { title: 'Galeria', path: 'galeria/', description: 'Zdjęcia tortów wykonanych na urodziny, chrzciny, komunie i baby shower.' },
    { title: 'O mnie', path: 'o-mnie/', description: 'Poznaj Magdę i jej podejście do tworzenia tortów.' },
    { title: 'Kontakt', path: 'kontakt/', description: 'Sprawdź, jak złożyć zamówienie i gdzie odebrać tort.' },
  ];
  const links = pages.map(({ title, path, description }) =>
    `- [${title}](${new URL(withBase(path), site).href}): ${description}`,
  );

  const document = [
    `# ${CAKE_STUDIO.name}`,
    '',
    `> ${CAKE_STUDIO.summary} ${CAKE_STUDIO.pickup} w ustalonym terminie. ${CONTACT_SERVICE_AREA.description}`,
    '',
    '## Najważniejsze strony',
    '',
    ...links,
    '',
  ].join('\n');

  return new Response(document, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
