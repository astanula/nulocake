import { test, expect } from './fixtures/base-fixture';
import { testConfig } from './test-config';

test('llms.txt describes the cake studio and links to its public pages', { tag: '@preview-only' }, async ({ request }) => {
  test.skip(!testConfig.isPreview, 'Requires the production build');

  const response = await request.get(`${testConfig.basePath}/llms.txt`, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^text\/plain\b/);

  const text = await response.text();
  expect(text).toMatch(/^# nulo\.cake\r?\n/);
  expect(text).toContain('tortów na zamówienie');
  expect(text).toMatch(/odbiór osobisty w Krzyszkowicach w ustalonym terminie/i);
  const customerArea = text.match(/klientów z ([^\r\n.]+)/i)?.[1] ?? '';
  expect(customerArea).toContain('Myślenic');
  expect(customerArea).toContain('Krakowa');
  expect(customerArea).toMatch(/okolic|pobliskich miejscowości/i);

  const links = Array.from(
    text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)(?:: (.+))?$/gm),
    ([, title, url, description]) => ({ title, url, description }),
  );
  const { oferta, galeria, oMnie, kontakt } = testConfig.routes;
  expect(links.map(({ title, url }) => [title, url])).toEqual([
    ['Oferta', `https://nulocake.pl${oferta}/`],
    ['Galeria', `https://nulocake.pl${galeria}`],
    ['O mnie', `https://nulocake.pl${oMnie}/`],
    ['Kontakt', `https://nulocake.pl${kontakt}/`],
  ]);
  expect(links.find(({ title }) => title === 'Galeria')?.description)
    .toBe('Zdjęcia tortów wykonanych na urodziny, chrzciny, komunie i baby shower.');

  for (const { url, description } of links) {
    expect(description, url).toMatch(/\S\.$/);
    const destination = await request.get(new URL(url).pathname, { maxRedirects: 0 });
    expect(destination.status(), url).toBe(200);
  }
});
