# Specyfikacja: nulocake.pl - Plan A: Hostido (wybrany)

Data: 2026-11-29

Status: Plan A (Hostido) wybrany; Plan B (GitHub Pages) odrzucony.
Decyzja nie oznacza wykonanego wdrozenia; dokument nie zmienia konfiguracji produkcji.

Obowiazujace kroki operacyjne opisuje
[instrukcja Planu A: Hostido](./instrukcja-wdrozenia-hostido.md).
[Instrukcja Planu B: GitHub Pages](./instrukcja-przepiecia-nulocake-pl.md)
pozostaje wylacznie materialem archiwalnym.

Zakres funkcjonalny: wylacznie strony i zasoby nowego projektu. Nie zachowujemy
zgodnosci ze starymi adresami WordPressa ani nie przenosimy jego tresci i mediow.
Kopie zapasowe opisane w instrukcjach sluza bezpieczenstwu operacji,
nie utrzymaniu starej strony jako czesci nowego serwisu.

## 1. Cel i decyzja o hostingu

### Plan A: Hostido - wybrany

Docelowa konfiguracja:

| Element | Docelowa konfiguracja |
| --- | --- |
| Glowny adres strony | `https://nulocake.pl/` |
| Wariant z www | `https://www.nulocake.pl/` przekierowuje na adres bez www |
| Hosting plikow strony | Statyczna zawartosc `dist/` na obecnym Hostido, bez WordPressa |
| Repozytorium kodu | GitHub: `astanula/nulocake` |
| Publikacja | Nowy workflow GitHub Actions -> FTPS -> Hostido, opisany w instrukcji Planu A |
| Galaz produkcyjna | `production`, do przygotowania wraz z workflow |
| Sciezka bazowa aplikacji | `/`, bez prefiksu `/nulocake` |
| Rejestracja domeny i DNS | Pozostaja na obecnej konfiguracji Hostido; bez przepiecia WWW na GitHub |
| Poczta | Pozostaje w obecnej usludze; nie jest przenoszona |

GitHub nadal przechowuje kod i wykonuje build w Actions. Nie jest docelowym
hostingiem plikow WWW. Szczegoly konta FTPS, katalogow HTTP/HTTPS i uprawnien
trzeba potwierdzic w konkretnym pakiecie Hostido zgodnie z instrukcja Planu A.

### Plan B: GitHub Pages z domena niestandardowa - odrzucony

Nie ustawiac `Custom domain` w Pages ani rekordow WWW kierujacych do GitHub.
Istniejaca publikacja projektu na `github.io` jest stanem przejsciowym,
nie realizacja wybranego hostingu produkcyjnego.

Powodem odrzucenia jest m.in. niepewnosc regulaminowa dla strony komercyjnej:
GitHub naklada ograniczenia na uzywanie Pages do prowadzenia biznesu online i ulatwiania
transakcji handlowych. Ten projekt zawiera oferte, cene i formularz zapytania.
Ewentualne ponowne rozwazenie Planu B wymagaloby osobnej decyzji wlasciciela
oraz potwierdzenia GitHub Support; platny plan sam nie rozwiazuje ograniczenia.
To nie jest warunek rozpoczecia wybranego Planu A.

## 2. Stan obecny potwierdzony w repozytorium

| Miejsce | Obecne zachowanie |
| --- | --- |
| `astro.config.mjs` | `site: 'https://astanula.github.io'`, `base: '/nulocake'` |
| `.github/workflows/deploy.yml` | Publikacja po pushu do `githubpages` lub przez `workflow_dispatch` |
| Workflow | `withastro/action@v3`, Node 22, `actions/deploy-pages@v4` |
| `src/utils/withBase.ts` | Linki i zasoby z prefiksem pobieranym z `import.meta.env.BASE_URL` |
| `tests/e2e/test-config.ts` | `/nulocake` wystepuje jako lokalna stala i ponownie w `testConfig.basePath` |
| `tests/e2e/playwright.config.ts` | `baseURL` korzysta z `testConfig.basePath` |
| `src/layouts/Layout.astro` | Jest tytul i description; nie ma wspolnego canonical ani `og:url` |
| `public/` | Brak `robots.txt`, sitemap i `CNAME` |
| `package.json` | Brak integracji `@astrojs/sitemap`; build to `astro build` |
| `src/config/contact.ts` | Kontakt przez Formspark, obrazy przez Cloudinary, email `kontakt@nulocake.pl` |

Projekt jest statyczna strona Astro. Nie wymaga uruchamiania Node, PHP,
WordPressa ani bazy danych na serwerze produkcyjnym. Node jest potrzebny
podczas budowania strony. Formularz korzysta z zewnetrznych uslug.

Publiczne trasy to `/`, `/oferta`, `/galeria`, `/o-mnie` i `/kontakt`.
Istnieje tez techniczna strona `/fonts-preview`.

Powyzszy stan opisuje dotychczasowa publikacje Pages, nie wdrozony Plan A.
Obecny workflow uruchamia sie z `githubpages`; docelowy workflow Hostido
i galaz `production` wymagaja przygotowania. Przed wdrozeniem trzeba upewnic
sie, ze galaz produkcyjna zawiera komplet zmian, nie tylko zmiane domeny.

## 3. Wymagane zmiany w projekcie

### 3.1. Zmienic adres i sciezke bazowa Astro

W `astro.config.mjs`:

```diff
 export default defineConfig({
-  site: 'https://astanula.github.io',
-  base: '/nulocake',
+  site: 'https://nulocake.pl',
+  base: '/',
```

Pozostawic pozostala konfiguracje bez zmian, w szczegolnosci pluginy Vite,
porty, ustawienia E2E i mechanizm responsywnosci.

Znaczenie tych ustawien:

- `site` identyfikuje docelowy adres produkcyjny; samo nie tworzy tagu canonical.
- `base` ustawia katalog strony i zasobow. Domena niestandardowa nie ma prefiksu repozytorium.
- Mozna pominac `base`, bo domyslnie jest `/`; jawne `/` czytelniej dokumentuje decyzje.
- Sama zmiana DNS lub samo `site` nie naprawi plikow zbudowanych z `/nulocake`.
- Nie dodawac adaptera SSR ani nie wlaczac `output: 'server'`; Plan A publikuje pliki statyczne.

Po zmianie lokalne adresy rowniez zaczynaja sie od `/`, np.
`http://127.0.0.1:4321/kontakt`, zamiast `/nulocake/kontakt`.

### 3.2. Zachowac helper `withBase`

Nie usuwac helpera ani nie przepisywac masowo linkow w komponentach.
Obecna implementacja obsluguje juz glowny katalog domeny:

| Wywolanie | Wynik po zmianie konfiguracji |
| --- | --- |
| `withBase('')` | `/` |
| `withBase('kontakt')` | `/kontakt` |
| `withBase('favicon.svg')` | `/favicon.svg` |
| `withBase('hero-poster.webp')` | `/hero-poster.webp` |

Linki nawigacji, CTA i favicon korzystaja juz z tego mechanizmu.
Sprawdzic wynikowy build pod katem pozostalosci `/nulocake/` oraz podwojnego
`//` na poczatku wewnetrznych sciezek. Nie zmieniac adresow uslug zewnetrznych,
linkow `mailto:`, `tel:` ani lokalnych kotwic `#...`.

### 3.3. Zsynchronizowac konfiguracje adresow E2E

W `tests/e2e/test-config.ts` zmienic oba miejsca:

```diff
-const basePath = '/nulocake';
+const basePath = '';

 export const testConfig = {
-  basePath: '/nulocake',
+  basePath,
```

Zachowac istniejace skladanie tras:

```ts
routes: {
  landing: `${basePath}/`,
  oferta: `${basePath}/oferta`,
  galeria: `${basePath}/galeria`,
  oMnie: `${basePath}/o-mnie`,
  kontakt: `${basePath}/kontakt`,
},
```

Pusta stala oznacza brak prefiksu. Nie wpisywac tu `/`, bo powstalyby trasy
`//oferta`, `//galeria` itd. To celowa roznica wzgledem `base: '/'` w Astro.
`tests/e2e/playwright.config.ts` pobierze nowa wartosc automatycznie;
nie wymaga zmiany portu ani recznego dopisywania domeny produkcyjnej.

Nie uruchamiac testow bez osobnej prosby wlasciciela projektu.
Przy ewentualnych zmianach lub uruchamianiu testow obowiazuje `docs/testing.md`.

### 3.4. Przygotowac publikacje Planu A: Actions -> Hostido

Dodac `.github/workflows/deploy-hostido.yml` zgodnie z sekcja 5
[instrukcji Planu A](./instrukcja-wdrozenia-hostido.md):

- budowac projekt przez `npm ci` i `npm run build` na Node 22;
- przekazywac tylko zawartosc `dist/`, z plikami ukrytymi, w tym `.htaccess`;
- oddzielic build od joba wdrazania z dostepem do sekretow FTPS;
- uzyc galezi `production` i environment `hostido-production`;
- wysylac przez explicit FTPS na porcie 21, z weryfikacja TLS i znacznika
  katalogu docelowego, przez osobne konto ograniczone do nowej strony;
- najpierw uruchamiac recznie, a trigger `push` dodac dopiero po udanej probie.

Przyklad FTPS nie jest atomowy i nie kasuje plikow. Pierwsze wdrozenie wymaga
czystego katalogu, a pozniejsze usuniecia stron wymagaja kontrolowanego
porzadkowania pozostalosci. Szczegoly i rollback opisuje instrukcja Planu A.

Dotychczasowy `.github/workflows/deploy.yml` publikuje tylko na Pages.
Po potwierdzeniu dzialania Hostido wylaczyc ten workflow i wycofac publiczna
publikacje Pages zgodnie z instrukcja Planu A. Samo wylaczenie workflow
nie usuwa opublikowanej strony. Osobny podglad wymagalby odrebnej decyzji.

Nie dodawac do Planu A uprawnien Pages/OIDC, `actions/deploy-pages`,
`public/CNAME` ani konfiguracji `Custom domain` GitHub. Nie zmieniac DNS
na rekordy GitHub opisane w odrzuconym Planie B.

### 3.5. Uaktualnic dokumentacje uruchamiania

W `README.md` zastapic opis startera informacjami o projekcie:

- produkcja: `https://nulocake.pl/`;
- wymaganie Node `>=22.12.0`, zgodne z `package.json`;
- `npm run dev` i `npm run preview` dzialaja od glownego `/`;
- Plan A: publikacja na Hostido z `production`, nie automatycznie z dowolnej galezi;
- Plan B: GitHub Pages z domena niestandardowa odrzucony;
- odnosnik do niniejszego speca i obowiazujacej instrukcji Hostido;
- testy uruchamiane tylko na wyrazna prosbe.

### 3.6. Wersjonowac konfiguracje serwera Hostido

Dodac `public/.htaccess` wedlug instrukcji Planu A: `DirectoryIndex index.html`,
wylaczenie listowania katalogow, przekierowania HTTP/HTTPS i www/bez www,
bez regul WordPressa i bez fallbacku SPA. Nieznane sciezki maja zwracac 404.
Wlasne `ErrorDocument 404 /404.html` dodac tylko, jesli build tworzy taki plik.
Potwierdzic dozwolone dyrektywy w Hostido i zachowanie `.htaccess` w artefakcie.

## 4. Zalecenia przed publicznym startem

Ponizsze wymagania okreslaja zakres nowej strony i poprawne sygnaly dla
wyszukiwarek. Nie obejmuja zachowania historii ani adresow poprzedniej witryny.

### 4.1. Canonical, sitemap i robots.txt

1. W `src/layouts/Layout.astro` dodac canonical dla aktualnej podstrony,
   z domena pochodzaca z `Astro.site`, bez query string i fragmentu.
   Uwzglednic wariant koncowego `/` rzeczywiscie obslugiwany przez Hostido.
   Nie ustawiac jednego canonical strony glownej dla wszystkich podstron.
2. Jesli dodawane sa metadane Open Graph, `og:url` powinno odpowiadac canonical.
   Pelna przebudowa metadanych nie jest wymagana do przepiecia domeny.
3. Dodac kompatybilna z Astro 6 integracje `@astrojs/sitemap` do
   `package.json`, `package-lock.json` i `astro.config.mjs`, zachowujac
   istniejace pluginy. Mapa ma zawierac wylacznie docelowe publiczne adresy.
4. Wykluczyc `/fonts-preview` z sitemap.
   Dla strony technicznej rozwazyc `noindex` przez istniejacy slot `head`.
   `noindex` nie stanowi zabezpieczenia dostepu.
5. Dodac `public/robots.txt`, np.:

```text
User-agent: *
Allow: /

Sitemap: https://nulocake.pl/sitemap-index.xml
```

Integracja Astro generuje standardowo `sitemap-index.xml`. Sprawdzic faktyczna
nazwe mapy w `dist/` i zglosic ja w Google Search Console po wdrozeniu.
Mapa ma opisywac wylacznie publiczne strony nowego projektu.

### 4.2. Publikowac wylacznie nowa strone

Nowa strona jest traktowana jako samodzielny serwis, bez zgodnosci wstecznej
z WordPressem:

- Publikowac tylko trasy i zasoby wynikajace z nowego projektu.
- Nie wykonywac inwentaryzacji ani mapowania starych adresow na nowe.
- Nie przenosic stron, mediow, sitemap ani innych plikow WordPressa.
- Nie dodawac regul 301/302 ani stron HTML z meta refresh dla starych sciezek.
- Adresy nieobecne w nowym projekcie maja zwracac rzeczywiste HTTP 404,
  bez przekierowania na strone glowna i bez pozornego 200.
- Jesli sciezka wystepuje rowniez w nowym projekcie, obslugiwac ja jako
  podstrone nowej witryny; nie trzeba odtwarzac jej poprzedniej zawartosci.

Obsluga serwerowych przekierowan dla starych sciezek nie jest warunkiem
Planu A. Nie trzeba w tym celu projektowac proxy ani warstwy zgodnosci.

Nadal obowiazuja niezalezne wymagania dotyczace domeny kanonicznej:
HTTP -> HTTPS i www -> bez www. Nie sa one obsluga starych podstron.
Ograniczenia Pages z sekcji 1 dotycza odrzuconego Planu B, nie wdrozenia Hostido.

Stare wyniki wyszukiwania i linki zewnetrzne moga prowadzic do 404.
To swiadomy skutek przyjetego zakresu, nie blad blokujacy wdrozenie.
SEO przygotowujemy dla nowej witryny, bez wymogu zachowania historii starej.

### 4.3. Sprawdzic integracje bez zmiany ich identyfikatorow

`src/config/contact.ts` i `src/utils/contactSubmission.ts` nie wymagaja
zmiany adresow API z powodu zmiany domeny strony.

W panelu Formspark nalezy sprawdzic liste `Allowed domains`. Jezeli jest
wlaczona, musi dopuszczac `nulocake.pl`; wedlug dokumentacji obejmuje to rowniez
jej subdomeny. Przy potrzebie dalszych lokalnych prob zachowac odpowiednie
dozwolone srodowiska. Odpowiedz 403 moze wynikac z ochrony antyspamowej.

Cloudinary korzysta z unsigned upload preset. Zachowac obecne publiczne
identyfikatory, sprawdzic ograniczenia presetu i ewentualne ustawienia zalezne
od domeny. Nie dodawac kluczy prywatnych ani sekretu API do statycznej strony.

Poczta `kontakt@nulocake.pl` pozostaje niezalezna od hostingu strony. Wymagania
dotyczace zachowania MX, adresu `mail` i SPF opisuje instrukcja operacyjna.

## 5. Kryteria odbioru

- [ ] Potwierdzono katalogi HTTP/HTTPS, FTPS i ustawienia uslugi Hostido dla Planu A.
- [ ] `site` wskazuje `https://nulocake.pl`, a `base` to `/`.
- [ ] E2E korzysta z pustego prefiksu oraz jednej stalej `basePath`.
- [ ] Nowy build nie zawiera wewnetrznych linkow ani zasobow z `/nulocake/`.
- [ ] Bezposrednie otwarcie i odswiezenie kazdej publicznej podstrony dziala.
- [ ] Nawigacja Astro, aktywne linki, fonty, obrazy i favicon dzialaja w glownym katalogu.
- [ ] Canonical i ewentualne sitemap wskazuja wlasciwe podstrony domeny produkcyjnej.
- [ ] Publikowane sa tylko trasy i zasoby nowego projektu; inne sciezki zwracaja 404.
- [ ] Zmiany znajduja sie na `production`, a joby `build` i `deploy` workflow Hostido koncza sie sukcesem.
- [ ] `.htaccess` trafia do buildu i serwera; katalog WWW nie uruchamia WordPressa.
- [ ] Wycofano stara publiczna publikacje Pages; ewentualny podglad wymaga osobnej decyzji.
- [ ] Wykonano operacyjna weryfikacje DNS, HTTPS, poczty i integracji z osobnej instrukcji.

Po implementacji mozna zbudowac projekt przez `npm run build`, a wynik
obejrzec przez `npm run preview`. Nie zastepuje to kontroli DNS i certyfikatu
na produkcji. Testy E2E uruchamiac tylko po osobnej prosbie, zgodnie
z `docs/testing.md`; uslugi wysylkowe i uploady maja byc w nich mockowane.

Ten spec nie obejmuje zmian wygladu, animacji, progow responsywnosci,
przenoszenia poczty ani nieodwracalnego usuwania backupow WordPressa.
Bezpieczne zastapienie jego plikow opisuje instrukcja Planu A. Podczas aktualizacji dokumentow
nie zmieniano kodu aplikacji, DNS ani ustawien kont i nie uruchamiano testow.

## 6. Kolejnosc wdrozenia

1. Potwierdzic konfiguracje Hostido, katalogi HTTP/HTTPS i wykonac kopie zapasowe.
2. Przygotowac zmiany Astro i `.htaccess`, sprawdzic build lokalnie.
3. Recznie opublikowac nowa strone w czystym katalogu, bez plikow WordPressa.
4. Potwierdzic HTTPS, podstrony, rzeczywiste 404, poczte i integracje.
5. Przygotowac ograniczone konto FTPS, environment, galaz `production`
   i nowy workflow. Wykonac pierwszy kontrolowany deployment z Actions.
6. Po potwierdzeniu Planu A wycofac stary workflow i publiczna publikacje Pages.
   Automatyczny deployment po pushu wlaczyc opcjonalnie po udanej probie.

Nie przepinac rekordow WWW na GitHub ani nie wykonywac weryfikacji TXT
wymaganej tylko przez odrzucony Plan B. Jezeli DNS zostal juz zmieniony na Pages,
odtworzyc poprawne wskazanie Hostido wedlug instrukcji Planu A.

Dokladne formularze, konfiguracja Actions, kontrole i powrot awaryjny:
[instrukcja Planu A: Hostido](./instrukcja-wdrozenia-hostido.md).

## 7. Zrodla

Dokumentacja sprawdzona 2026-11-29. Przed wdrozeniem potwierdzic aktualne
parametry i uprawnienia uslugi Hostido. Zrodla GitHub Pages ponizej sa
materialem referencyjnym dla odrzuconego Planu B, nie lista krokow Planu A.

- [Plan A: instrukcja Hostido i szczegolowe zrodla](./instrukcja-wdrozenia-hostido.md)
- [Ograniczenia GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Warunki GitHub Pages](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages)
- [Domena niestandardowa; roznica Actions i CNAME](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Astro: publikacja na GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [Implementacja uzywanej akcji v3](https://github.com/withastro/action/blob/v3/action.yml)
- [Astro: site, base i pozostala konfiguracja](https://docs.astro.build/en/reference/configuration-reference/)
- [Astro: integracja sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Formspark: ochrona antyspamowa i Allowed domains](https://documentation.formspark.io/setup/spam-protection.html#allowed-domains)
