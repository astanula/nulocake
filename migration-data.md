# Dane i ustalenia migracji nulocake.pl na Hostido

Ten plik przechowuje potrzebne dane konfiguracji i ustalenia techniczne.
Statusy krokow, historie wykonania i nastepne dzialanie sledzimy wylacznie
w `migration-progress.md`. Instrukcja: `docs/instrukcja-wdrozenia-hostido.md`.
Przy wznowieniu sesji nalezy przeczytac oba pliki.

Nie zapisujemy tu hasel, tokenow, kluczy prywatnych, zawartosci
`wp-config.php` ani eksportow baz. Sekrety pozostaja poza repozytorium
i rozmowa. Wartosci z przykladow instrukcji nie sa potwierdzonymi danymi konta.

## Hosting i katalogi

Zrodlo: informacje odczytane w panelu Hostido i przekazane przez uzytkownika
2026-12-01; wykorzystanie dysku i liczbe plikow ponownie potwierdzono
2026-12-02 w M08. Asystent nie laczyl sie z hostingiem.

| Informacja | Wartosc / zakres potwierdzenia |
| --- | --- |
| Hosting | Hostido, serwer host520023, DirectAdmin |
| IP podane w panelu | 185.110.51.187; nie jest to jeszcze odczyt rekordow strefy DNS |
| Katalog HTTP nulocake.pl | domains/nulocake.pl/public_html |
| Typ i wykorzystanie public_html | Uzytkownik potwierdzil zwykly folder, bez symbolu linku; dodatkowy katalog domenowy ma wlasne public_html i lokalne dowiazanie private_html, nie zgloszono powiazania z nulocake.pl |
| Katalog HTTPS | private_html ma ikone linku, a klikniecie wskazuje public_html; po przelaczeniu 2026-12-05 uzytkownik potwierdzil, ze otwarcie private_html pokazuje nowa strukture Astro |
| Panel domeny po przelaczeniu | 2026-12-05 uzytkownik widzi 0 subdomen i brak informacji o katalogach glownych. Nie jest to pelne potwierdzenie braku mapowan/aliasow do kopii WordPressa |
| `.well-known` w obecnym public_html | W M09 (2026-12-05) uzytkownik zglosil brak katalogu; nie wskazano plikow do zachowania. Sposob obslugi ACME przez hosting nie zostal niezaleznie potwierdzony |
| Dodatkowy katalog/nazwa host520023.xce.pl | Uzytkownik potwierdzil domains/host520023.xce.pl z wlasnymi public_html i private_html; private_html jest linkiem do public_html w tym samym katalogu domenowym; nazwa widoczna tylko w Menedzerze Plikow, nie na glownej liscie domen |
| Pojemnosc i zajetosc konta | Panel: 0,4 / 2 GB (19%); okolo 1,6 GB wolnego wedlug zaokraglonych wartosci |
| Liczba plikow | Panel: 16 015 / 500 000 (3%) |
| SSH | Niedostepne w obecnym pakiecie; wybrany wariant wdrozenia nie wymaga SSH |
| Cache | LiteSpeed + LSCache dostepne; 2026-12-05 uzytkownik potwierdzil, ze wtyczka LiteSpeed Cache w WordPressie jest zainstalowana, ale nieaktywna; nie znalazl w panelu Hostido opcji LiteSpeed/LSCache/Cache. Stan niezaleznego cache serwerowego pozostaje niepotwierdzony; brak opcji nie oznacza wylaczenia cache |
| Kopie hostingu | Wedlug panelu pliki i bazy kopiowane co 24 h, kopie dostepne do 7 dni; nie zastepuja wlasnego backupu |

Potwierdzone w M08 okolo 1,6 GB wolnego i limit liczby plikow wystarczaja
na rownoczesne przechowanie WordPressa i buildu Astro (37.59 MiB, 167 plikow).
Backupy lokalne przechowujemy poza repozytorium, a kopie na serwerze poza
wszystkimi katalogami WWW.

Katalog `domains/host520023.xce.pl` pozostawiamy bez zmian. Opis uzytkownika
wskazuje na osobny zestaw katalogow; nie jest to niezalezna weryfikacja
konfiguracji aliasow serwera. Przed zamiana katalogow ponownie sprawdzamy
docelowa sciezke i ustawienia HTTP/HTTPS zgodnie z instrukcja.

## Backup

| Informacja | Wartosc / zakres potwierdzenia |
| --- | --- |
| Narzedzie dostepne w panelu | JetBackup |
| Dostepne punkty kopii | Uzytkownik widzi kilka kopii z listopada i jedna z grudnia; wedlug opisu wszystkie przyrostowe |
| Dostepne opcje pobierania | Pelne konto, katalog domowy, Zadania Cron, Domains, Certyfikaty, Konta e-mail i inne |
| Wybrana metoda | Pobranie kopii przez JetBackup zgodnie z krokiem Pelne konto; uzytkownik potwierdzil zakonczenie pobierania bez bledow |
| Punkt kopii | 2026-12-01 05:32, wedlug panelu i potwierdzenia uzytkownika; strefy czasowej nie podano |
| Plik lokalny | download_host520023_1796147921_73979.tar.gz |
| Rozmiar pobranego pliku | 105.3 MB, wedlug uzytkownika |
| Miejsce przechowywania | Dokladnej lokalizacji nie podano; w M09 uzytkownik ogolnie potwierdzil gotowosc kopii na komputerze poza repozytorium; kopia powinna pozostac poza WWW |
| Potwierdzone pliki WordPressa | Uzytkownik potwierdzil obecnosc wp-config.php, .htaccess, wp-admin, wp-includes i wp-content/uploads |
| Zakres i czytelnosc archiwum | Pobranie bez bledow i obecnosc wymienionych plikow potwierdzone przez uzytkownika; pelna baza SQL, konfiguracja, integralnosc calego archiwum i odtwarzanie nie byly osobno weryfikowane |
| Decyzja o backupie | Uzytkownik polecil przyjac backup jako dobry i zrezygnowac z dalszej kontroli zawartosci, jesli nie jest potrzebna do migracji; przyjeto te decyzje, nie oznacza ona technicznej weryfikacji kopii |

Pobranie punktu kopii nie tworzy aktualnej migawki strony. Przed przelaczeniem
trzeba ocenic, czy po dacie kopii zmienily sie pliki lub dane WordPressa
i czy potrzebna jest swiezsza kopia. Nie przywracamy backupu na dzialajace konto
w celu jego sprawdzenia.

W M09 (2026-12-05) na pytania o dostepnosc kopii i zmiany WordPressa od jej
daty uzytkownik odpowiedzial "tak wszystko jest w porzadku". Przyjeto gotowosc
istniejacej kopii na podstawie deklaracji; szczegolow zmian nie podano.
Nie oznacza to niezaleznego potwierdzenia braku zmian ani integralnosci kopii.

Nie korzystamy z zawartosci WordPressa przy budowie nowej strony. Kopia sluzy
wylacznie zabezpieczeniu i ewentualnemu powrotowi awaryjnemu; nie potrzebujemy
przepisywac z niej danych ani przesylac jej asystentowi.

## Konfiguracja projektu - M04

Zmiany lokalne wykonane wedlug zatwierdzonego planu; uzytkownik zatwierdzil
wynik slowami "Looks good". Nie zostaly opublikowane na hostingu.

| Plik / ustawienie | Stan przed zmiana | Stan po zmianie |
| --- | --- | --- |
| astro.config.mjs: site | https://astanula.github.io | https://nulocake.pl |
| astro.config.mjs: base | /nulocake | / |
| tests/e2e/test-config.ts: const basePath | /nulocake | Pusty ciag '' |
| tests/e2e/test-config.ts: testConfig.basePath | Literal '/nulocake' | Odwolanie do stalej basePath |

Pozostaja bez zmian: szablony tras E2E, porty, pluginy i konfiguracja Vite,
Tailwind, responsywnosc i statyczny sposob generowania stron.
Zakres M04 nie obejmuje buildu, uruchamiania testow, commita/pusha ani publikacji.

## Konfiguracja serwera - M05

Dodano lokalny `public/.htaccess` zgodnie z sekcja 3.2 instrukcji.
Uzytkownik zatwierdzil wynik slowami "Looks good". Plik zawiera:

- `DirectoryIndex index.html` i `Options -Indexes`.
- Wlaczenie przepisywania adresow z wyjatkiem dla `.well-known/acme-challenge/`.
- Tymczasowe przekierowanie 302 z HTTP i z hostow innych niz `nulocake.pl`
  na `https://nulocake.pl`, z zachowaniem sciezki i query string.
- Bez regul WordPressa, fallbacku SPA i przekierowan starych adresow.
- Zmiana 302 na 301 dopiero po sprawdzeniu regul na hostingu (M11).

Plik przeznaczony jest dla nowej strony. Nie zmieniano aktywnego `.htaccess`
WordPressa i nie publikowano nowego pliku. Potwierdzono zgodnosc tresci
z instrukcja i brak problemow z bialymi znakami; dzialanie regul na Hostido
pozostaje do sprawdzenia po wdrozeniu. Nie uruchamiano testow ani buildu.

## SEO i dokumentacja - zatwierdzona czesc lokalna M06

Stan przed rozpoczeciem M06: brak canonical w glownym layoucie, brak konfiguracji
`@astrojs/sitemap` i brak `robots.txt`. README nadal opisuje starter Astro.
Istnieje techniczna strona `/fonts-preview`, ktora korzysta ze slotu `head`.

Zakres wykonanej i zatwierdzonej czesci lokalnej:

- Canonical dla kazdej podstrony, wyliczany z `Astro.site` i sciezki,
  bez query string i fragmentu; podstrony z koncowym `/`, zgodnie
  z katalogowym formatem buildu na Hostido.
- Kompatybilna z Astro 6 integracja `@astrojs/sitemap`, z aktualizacja
  `package.json`, lockfile i konfiguracji Astro, bez naruszania pluginow.
  Instalacja zaleznosci wymaga zatwierdzenia dostepu do rejestru npm.
- Sitemap obejmujacy publiczne strony nowego projektu, bez `/fonts-preview`.
- `public/robots.txt` dopuszczajacy indeksowanie i wskazujacy
  `https://nulocake.pl/sitemap-index.xml`.
- `noindex` dla `/fonts-preview` przez istniejacy slot `head`, bez zmian wygladu.
- README opisujacy projekt, Node >=22.22.1 (po zatwierdzonym rozszerzeniu),
  komendy lokalne od `/`, docelowy
  hosting Hostido i planowana galaz production oraz linki do instrukcji.
  Dokumentacja ma rozrozniac stan przygotowan od uruchomionego wdrozenia.

Plan nie obejmuje testow, buildu, publikacji, tworzenia galezi ani zmian
w panelach zewnetrznych. Po review czesci lokalnej pozostaje sprawdzenie
Formspark i Cloudinary przez uzytkownika, bez rzeczywistej wysylki formularza.

### Stan lokalny M06 - zatwierdzony po review

Plan wraz z dostepem do npm zatwierdzony przez uzytkownika odpowiedzia "Tak".
Po naprawie rejestru przez uzytkownika instalacja sie powiodla. Uzytkownik
zatwierdzil wynik calej czesci lokalnej, razem z rozszerzeniami dotyczacymi
Node i zaleznosci, slowem "Zatwierdzam". Stan po zatwierdzeniu:

| Element | Stan |
| --- | --- |
| src/layouts/Layout.astro | Canonical z Astro.site i pathname, bez query/hash, z koncowym / |
| src/pages/fonts-preview.astro | Dodane meta robots noindex w istniejacym slocie head |
| public/robots.txt | Dodany Allow: / i odnosnik do sitemap-index.xml generowanego przy buildzie |
| README.md | Opis projektu, komend, Node, planowanego modelu Hostido i dokumentacji migracji |
| Integracja sitemap | @astrojs/sitemap 3.7.7, wersja przypieta dokladnie w package.json |
| astro.config.mjs | Dodana integracja sitemap; filtr wyklucza /fonts-preview z koncowym / i bez niego; pozostale pluginy i porty zachowane |
| package-lock.json | Przy zatwierdzeniu M06 nowe resolved byly publiczne; pozniejsze aktualizacje przywrocily 41 firmowych adresow. Skorygowano je lokalnie w M15, wynik czeka na review |

Terminal asystenta podczas instalacji: Node v22.23.4, npm 11.11.1.
Zainstalowane zaleznosci integracji obejmuja sitemap 10.0.0 i zod 4.6.7.
Npm zaktualizowal wspolny zod z 4.3.6 do 4.6.7, wymaganego przez integracje.
Projekt deklaruje teraz Node >=22.22.1; README podaje tez wymagane przez
sitemap 10.0.0 npm >=10.8.2. Lokalny pin fnm pozostaje v26.14.0.

Poczatkowo wybrano integracje 3.7.0, aby zachowac poprzednie minimum
Node >=22.12.0. Po instalacji nowszego Node przez uzytkownika asystent
zaproponowal aktualizacje integracji do 3.7.7, podniesienie minimum do
Node >=22.22.1 oraz aktualizacje README i lockfile. Uzytkownik zatwierdzil
to rozszerzenie slowami "Please do this", a pozniej zatwierdzil jego wynik
w ramach review calej czesci lokalnej.

Koncowa instalacja przez skonfigurowany rejestr, bez skryptow pakietow i audytu:

```sh
npm install "@astrojs/sitemap@3.7.7" --save-exact --ignore-scripts --no-audit --no-fund
```

Sprawdzono skladnie przez `node --check astro.config.mjs`, drzewo zaleznosci
przez `npm ls @astrojs/sitemap sitemap zod --depth=2` oraz diff i biale znaki.
Odczytano API integracji i dostepnosc jej hookow w zainstalowanym Astro.
Nie uruchamiano testow ani buildu. Faktyczne wygenerowanie sitemap-index.xml,
zawartosc mapy i wynikowe canonical pozostaja do sprawdzenia w M07.

### Historia blokady npm - usunieta

Przed naprawa rejestru proba instalacji z domyslnym rejestrem konczyla sie
ENOTFOUND, a z `--registry=https://registry.npmjs.org` - E403 / 403 Forbidden.
Uzytkownik poinformowal o naprawie rejestru; ponowiona instalacja zakonczyla sie
sukcesem. Asystent nie zmienial globalnej konfiguracji npm, proxy ani
weryfikacji TLS. Nie sprawdzano ponownie bezposredniego pobierania z publicznego
rejestru; pobranie z publicznych adresow lockfile pozostaje do potwierdzenia
w docelowym srodowisku CI.

### Przypiecie Node przez fnm - rozszerzenie M06

Uzytkownik poinformowal o zainstalowaniu Node v26.14.0 przez fnm i polecil
dodac przypiecie tej wersji w projekcie. Obecna wartosc `.node-version`
to `v26.14.0` (uzytkownik dodal prefiks v); przy aktualizacji zaleznosci
asystent zachowal plik bez zmian. Aktywnej wersji w terminalu uzytkownika
nie sprawdzano.

`fnm use` uruchomione w katalogu projektu odczytuje ten plik. Automatyczne
przelaczanie przy wejsciu do katalogu wymaga istniejacej konfiguracji fnm
z `--use-on-cd`; asystent nie zmienial profilu PowerShell.

Samo dodanie przypiecia nie zmienialo `engines` ani zaleznosci. Dopiero
osobno zatwierdzone rozszerzenie podnioslo minimum do Node >=22.22.1
i zaktualizowalo integracje sitemap. Przypiecie wybiera dokladna wersje lokalna,
a `engines` okresla wspierane minimum.
Nie zmieniano workflow CI. Ewentualne uzycie pliku wersji w GitHub Actions
wymaga osobnej konfiguracji w etapie M15. Nie wykonywano buildu ani testow
na Node 26. Specyfikacja i instrukcja migracji zawieraja pierwotne minimum
Node >=22.12.0; aktualny wymog projektu po tym rozszerzeniu jest w `package.json`.

### Pozniejsze aktualizacje zaleznosci przez uzytkownika

Po zatwierdzeniu lokalnej czesci M06 uzytkownik zmienil deklaracje:
`@tailwindcss/vite` i `tailwindcss` na `^4.3.5` oraz `@playwright/test`
na `^1.65.2`. Asystent nie cofal ani nie modyfikowal tych aktualizacji.

Ponowny odczyt lockfile wykazal adresy pakietow w wewnetrznym firmowym
rejestrze npm. Dotychczasowe potwierdzenie publicznych adresow dotyczy
stanu sprzed tych zmian. Korekte adresow osobno uzgodniono i wykonano
lokalnie w M15, zachowujac wersje i integrity; szczegoly wykonania ponizej.
Nie sprawdzano tych aktualizacji przez build ani testy.

## Integracje kontaktowe - dane do kontroli M06

Zrodlo: odczyt `src/config/contact.ts`. Ponizsze identyfikatory sa publiczna
konfiguracja frontendu, nie sekretami. Nie zmieniamy ich z powodu migracji domeny.

| Usluga / ustawienie | Wartosc |
| --- | --- |
| Endpoint Formspark | https://submit-form.com/Lu7wXKqqg |
| Identyfikator formularza Formspark | Lu7wXKqqg |
| Cloudinary cloud name | gaywqckp |
| Cloudinary unsigned upload preset | nulocake-contact-form |
| Ograniczenia zalacznikow we frontendzie | Do 5 plikow, do 10 MB na plik, JPEG/PNG/WebP; nie potwierdza to ograniczen presetu w panelu |
| Formspark Allowed domains | Uzytkownik odczytal "Accept submissions from any site"; lista domen jest pusta. Brak aktywnego ograniczenia domen nie blokuje nulocake.pl; nie zmieniano ustawienia |
| Cloudinary Signing mode | Uzytkownik potwierdzil Unsigned |
| Cloudinary Allowed formats w panelu | Uzytkownik nie znalazl takiej informacji; rzeczywistych ograniczen nie potwierdzono |
| Cloudinary Max file size w panelu | Uzytkownik szacuje okolo 10 MB; dokladnego limitu nie potwierdzono. Nie utozsamiamy tego z limitem frontendu |
| Cloudinary ograniczenia domen/origin | Uzytkownik nie widzi takiego ustawienia; nie jest to potwierdzenie braku ograniczen w calej usludze |

Kontrola paneli nie obejmuje rzeczywistego wyslania formularza, wysylki maila,
uploadu obrazu ani ujawniania prywatnych kluczy.

Przy obecnym trybie Formspark nie trzeba dodawac domeny produkcyjnej do listy.
Ograniczenie przyjmowania do wskazanych domen moze byc osobnym uzgodnionym
utwardzeniem konfiguracji; nie jest niezbedne do tej migracji.
Odczyt ustawienia nie jest potwierdzeniem dzialania calego formularza.

Tryb Unsigned Cloudinary jest zgodny z konfiguracja aplikacji. Kontrole
widocznych ustawien panelu zakonczono na podstawie relacji uzytkownika,
bez zmieniania presetu. Dozwolone formaty i dokladny limit rozmiaru pozostaja
do potwierdzenia przy kontroli integracji przed uznaniem produkcji za gotowa
(M10). Rzeczywisty upload wymaga osobnej swiadomej decyzji uzytkownika.

### Rzeczywista proba integracji w M10

2026-12-05 uzytkownik samodzielnie wykonal probe na produkcji i potwierdzil:
"Wyslalem i dziala, zalacznik tez". Potwierdza to funkcjonalne dzialanie
formularza i zalacznika w tej probie. Nie podano formatu/rozmiaru pliku
ani szczegolow odpowiedzi uslug; nie sprawdzano ich niezaleznie.
Asystent nie wykonywal wysylki ani uploadu.

Nie jest to potwierdzenie serwerowych ograniczen formatu i rozmiaru
presetu Cloudinary. Te pola pozostaja niepotwierdzone zgodnie z tabela M06;
uzytkownik 2026-12-05 wybral "Odlozmy kontrole limitow". Kontrole
ograniczen odlozono jawnie; nie oznacza to potwierdzenia ich skutecznosci.

## Docelowe przekierowania 301 - plan i lokalne wykonanie M11

M10 zamknieto w wykonanym zakresie, z odroczeniami ACME i ograniczen Cloudinary.
Plan lokalnej czesci M11 zatwierdzony slowami "Ok, kontynuuj" po wyjasnieniu
celu przekierowan. Uzytkownik osobno zatwierdzil lokalny wynik
slowem "zatwierdzam":

1. Wylacznie odczytem GET/HEAD sprawdzic przekierowania dla
   `http://nulocake.pl/oferta/?migration_check=1`,
   `http://www.nulocake.pl/oferta/?migration_check=1` i
   `https://www.nulocake.pl/oferta/?migration_check=1`, z zakonczeniem na
   HTTPS bez www. Potwierdzic zachowanie `/oferta/` i `migration_check=1`.
   Tylko te same dwa hosty, standardowe porty i normalna weryfikacja TLS.
2. Jesli odczyt nie wykaze problemu, zmienic tylko `R=302` na `R=301`
   w `public/.htaccess`; zachowac pozostala tresc, wyjatek ACME i warunki.
3. Sprawdzic diff i biale znaki, przedstawic wynik do review.

Bez buildu, testow, wysylek, uploadow, commita, pusha i publikacji.
Po review lokalnej zmiany osobno uzgadniamy publikacje samego `.htaccess`
w nowym `domains/nulocake.pl/public_html` i pozniejszy odczyt regul.
Nie wgrywac starego ZIP jako sposobu publikacji 301: jego `.htaccess` nadal ma 302.
`dist/` nie bedzie zmieniany recznie; kolejny build pobierze nowy plik z `public/`.

### Dane wykonania lokalnej czesci M11

2026-12-05 okolo 14:47 +01:00, GET przez .NET HttpClient, bez wylaczania TLS
i bez sledzenia przekierowan poza zatwierdzone hosty.
We wszystkich ponizszych przeskokach zachowano `/oferta/?migration_check=1`:

| Adres poczatkowy | Lancuch odpowiedzi |
| --- | --- |
| `http://nulocake.pl/oferta/?migration_check=1` | 301 do HTTPS bez www, potem 200 |
| `http://www.nulocake.pl/oferta/?migration_check=1` | 301 do HTTPS z www, 302 do HTTPS bez www, potem 200 |
| `https://www.nulocake.pl/oferta/?migration_check=1` | 302 do HTTPS bez www, potem 200 |

Wynik kazdego lancucha: `https://nulocake.pl/oferta/?migration_check=1`.
Nie pobierano zasobow innych uslug, nie wykonywano formularzy ani uploadow.

Po poprawnych odczytach lokalny `public/.htaccess` zmieniono wylacznie
z `[R=302,L]` na `[R=301,L]`. Warunki, cel, wyjatek ACME i pozostala tresc
pozostaly bez zmian. Diff pokazuje jedna zmieniona linie;
`git diff --check -- public/.htaccess` nie zglosil bledow bialych znakow.

Nie publikowano zmiany. Serwer nadal byl odczytany z 302 dla www,
a `dist/` i zatwierdzony ZIP nie byly przebudowywane ani modyfikowane.
Lokalny wynik zatwierdzony po review slowem "zatwierdzam"; publikacja
i odczyt po publikacji wymagaja osobnego uzgodnienia.
Nie wykonywano testow, buildu, commita ani pusha.

### Plan recznej publikacji M11 - zatwierdzony

Wykonawca: A - uzytkownik, przez Menedzer Plikow Hostido.

1. Skopiowac obecny `domains/nulocake.pl/public_html/.htaccess` poza WWW
   do `migration-backups-20261205/astro-htaccess-before-301`
   (sciezka wzgledem katalogu glownego konta). Nie przenosic aktywnego pliku.
   Przy konflikcie nazwy nie nadpisywac kopii, tylko zatrzymac sie.
2. Wgrac zatwierdzony lokalny `public/.htaccess` do
   `domains/nulocake.pl/public_html/.htaccess`, zastepujac tylko ten plik.
   Nie wgrywac `dist/`, ZIP ani katalogu `public` jako dodatkowego poziomu.
3. Potwierdzic wykonanie podmiany. Ponowny odczyt przekierowan przez asystenta
   wymaga osobnego uzgodnienia zakresu polaczen.

W razie problemu po podmianie przywrocic zabezpieczona kopie pliku 302
na `domains/nulocake.pl/public_html/.htaccess`, bez cofania calej strony Astro.
Przywrocenie pliku nie usuwa przekierowan 301 juz zapamietanych w przegladarce.
Nie zmieniac DNS, SSL, poczty, bazy ani `private_html`.
Uzytkownik zatwierdzil plan publikacji odpowiedzia "tak" 2026-12-05.
Uzytkownik nastepnie potwierdzil wykonanie i poprawna odpowiedz 301.
Jest to jego kontrola po publikacji; asystent nie wykonywal ponownych
odczytow HTTP. Narzedzia i szczegolow lancucha uzytkownik nie podal.

## GitHub M13/M14 i plan lokalny M15

2026-12-05 uzytkownik potwierdzil zbiorczy blok:
`production` z wersji migracyjnej z 301, environment `hostido-production`
z dopuszczona tylko `production`, zmienne `HOSTIDO_FTPS_HOST`,
`HOSTIDO_FTPS_PORT` oraz sekrety `HOSTIDO_FTPS_USERNAME`,
`HOSTIDO_FTPS_PASSWORD`. Wartosci sekretow nie przekazywano asystentowi.
M14 zakonczony na podstawie relacji, bez niezaleznego odczytu GitHub.

Uzytkownik osobno zgodzil sie na wylaczenie workflow "Deploy to GitHub Pages"
i wycofanie starej publikacji w Settings -> Pages. Nastepnie potwierdzil
wykonanie odpowiedzia "Potwierdzam oba". Nie zmieniac DNS, domeny Hostido
ani domyslnej galezi.

### Plan M15 - wykonany i zatwierdzony po review

Uzytkownik zatwierdzil opisany lokalny blok odpowiedzia "Kontynuuj".

Wykonawca B - asystent, tylko lokalnie:

1. Skorygowac w `package-lock.json` firmowe adresy `resolved` publicznych
   pakietow na odpowiadajace adresy npmjs, zachowujac wersje, integrity
   i wszystkie aktualizacje zaleznosci uzytkownika. Nie regenerowac lockfile
   przez instalacje i nie zmieniac globalnej konfiguracji npm.
2. Dodac `.github/workflows/deploy-hostido.yml` na podstawie sekcji 5.4,
   dostosowujac Node do `.node-version`, zamiast kopiowania starego przykladu
   z Node 22. Tylko `workflow_dispatch` i `production`, minimalne uprawnienia,
   oddzielny build bez sekretow FTPS, artefakt z `.htaccess`.
3. W jobie publikacji: environment `hostido-production`, explicit FTPS
   z wymaganym TLS i weryfikacja certyfikatu, sprawdzenie znacznika przed
   wysylka, brak kasowania plikow serwera, `.htaccess` i wersja na koncu.
   Uwzglednic kontrole wersji i odpowiedzi HTTP po przyszlym wdrozeniu.
4. Sprawdzic statycznie konfiguracje i diff, przekazac do review.

Bez uruchamiania workflow, testow, instalacji, buildu, dostepu do npm,
logowania FTPS, zmian paneli, commita i pusha. Plan nie daje zgody na
publikacje ani pierwszy deployment; to kolejne uzgodnienie po review.
Jesli korekta `resolved` wymagalaby zmiany wersji lub integrity, zatrzymac
sie i opisac problem zamiast obchodzic weryfikacje.

### Wykonanie lokalne M15 - 2026-12-05

Stan poczatkowy: czysty worktree na `domain-migration`, HEAD `4dde153`.
Wykonano bez instalacji i bez dostepu sieciowego:

- `package-lock.json`: 41 firmowych adresow `resolved` zastapiono
  odpowiadajacymi adresami npmjs, dekodujac `%40` w nazwach scope do `@`.
  Wszystkie 447 adresow sa teraz publiczne.
- Porownanie obiektow JSON z HEAD potwierdzilo dokladnie 41 zmian `resolved`
  i identycznosc wszystkich pozostalych pol. Bez zmian wersji, integrity,
  deklaracji `package.json`, zaleznosci uzytkownika i `.node-version`.
- Dodano `.github/workflows/deploy-hostido.yml`, tylko `workflow_dispatch`,
  oba joby ograniczone do `production`, `contents: read`,
  `cancel-in-progress: false`, Node z `.node-version` (`v26.14.0`).
- Build bez environment i sekretow FTPS; `npm ci` z publicznym rejestrem,
  build Astro, sprawdzenie plikow SEO, reguly 301, braku prefiksu Pages,
  plikow PHP/env/SQL, symlinkow i znacznika serwerowego w artefakcie.
- Artefakt `hostido-dist` zawiera pliki ukryte, retencja 14 dni.
  Deployment w `hostido-production`, FTPS na `/` ograniczonego konta,
  wymagany explicit TLS, szyfrowanie danych i weryfikacja certyfikatu.
- Pobranie i sprawdzenie `.hostido-deploy-target` przed jakakolwiek wysylka.
  Kolejnosc: zasoby, HTML, `.htaccess`, `deploy-version.txt`.
  Brak `--delete`, `rm` i automatycznego kasowania plikow serwera.
- Po przyszlym wdrozeniu porownanie publicznego identyfikatora z `GITHUB_SHA`
  i wymaganie dokladnie 200 dla pieciu publicznych stron.

Kontrola statyczna: parser YAML bez bledow/ostrzezen i z kontrola duplikatow,
`bash -n` dla 6 skryptow, odczyt istotnych warunkow workflow, porownanie
lockfile i `git diff --check`. Wykorzystano istniejace lokalne `yaml`
i Git Bash; niczego nie doinstalowywano. Nie uruchamiano actionlint.

Nie wykonywano `npm ci`, buildu, testow, workflow, logowania FTPS,
zapytan HTTP, operacji GitHub, commita ani pusha. Pobieranie nowych publicznych
adresow i zachowanie klienta lftp na docelowym runnerze pozostaja do
rzeczywistej weryfikacji po osobnej zgodzie. FTPS nadal nie jest atomowy;
czesciowe wdrozenie nie ma automatycznego rollbacku.

Uzytkownik nastepnie odpowiedzial "Potwierdzam oba": zatwierdzil wynik M15
i potwierdzil wylaczenie workflow Pages oraz wycofanie publikacji. M13 i M15
zamkniete w opisanym zakresie, bez niezaleznego odczytu GitHub przez asystenta.

### Plan M16 - zatwierdzony, instrukcja M16-M19

Rozszerzenie M15 o opcjonalne usuwanie zatwierdzono po review.
Uzytkownik zatwierdzil publikacje i jedno reczne wdrozenie bez kasowania.
Nastepnie polecil od razu dodac automatyczny start po pushu na `production`.
Pierwszy deployment nastapi wiec po pushu publikujacym nowy YAML, bez
dodatkowego obowiazkowego recznego startu.
Samodzielna instrukcja od M16 do M19 jest w `M16-M19.md`.

Wykonawca A - uzytkownik. Jeden blok publikacji i pierwszego wdrozenia:

1. Zacommitowac zatwierdzone zmiany M15, skrypt `.github/scripts/deploy-hostido.sh`
   i dokumentacje na `production`
   i wypchnac te galaz zwyklym pushem, bez force. Sprawdzic commit w GitHub.
2. Upewnic sie, ze ten sam plik `deploy-hostido.yml` jest na galezi domyslnej.
   Lokalny `origin/HEAD` wskazuje `main`, ale stan trzeba potwierdzic w panelu.
   Na galaz domyslna dodac tylko workflow, bez merge calej migracji i bez
   zmiany galezi domyslnej. Jesli plik juz istnieje, najpierw porownac wersje.
3. Sprawdzic `Deploy to Hostido` uruchomiony pushem na `production`,
   event i commit. Push zawsze ma `delete_obsolete=false`.
   Nie uruchamiac drugiego deploymentu recznie dla tego samego commita.
   To rzeczywista instalacja npm i build na runnerze, pobranie pakietow,
   transfer przez FTPS i podmiana plikow aktywnego Astro. Bez czyszczenia
   serwera, zmiany DNS, SSL, poczty ani uruchamiania testow E2E.
4. Zaczekac na sukces obu jobow (nie skipped), sprawdzic publiczny
   `deploy-version.txt` zgodny z wdrazanym SHA i strony obecne w artefakcie. Zachowac
   artefakt `hostido-dist` poza repozytorium przed wygasnieciem po 14 dniach.

Brak atomowej publikacji i automatycznego rollbacku. Przy bledzie transferu
nie ponawiac na slepo i nie wylaczac weryfikacji TLS; ustalic stan serwera.
Zgoda na ten blok oraz automatyczny start po pushu zostala udzielona.
Nie obejmuje testow ani trybu kasowania. Publikacja i pierwszy run
nadal wymagaja wykonania przez uzytkownika i potwierdzenia wyniku.
Asystent nie wykonuje obecnie commita, pusha ani zadnych polaczen sieciowych.

### Rozszerzenie M15: opcjonalne usuwanie - plan i wykonanie

2026-12-05 uzytkownik polecil zaplanowac i zaimplementowac parametr
umozliwiajacy deploy z usuwaniem pozostalosci, domyslnie wylaczony.
Przyjeto zakres lokalny, bez uruchamiania workflow ani kasowania.

Plan:

1. Boolean `delete_obsolete`, domyslnie false; wartosc przekazywana przez
   environment jako literalne `true`/`false`, bez wstrzykiwania inputu w kod.
2. W obu trybach TLS, ograniczone konto, wymagany znacznik i kontrola artefaktu.
3. Najpierw upload nowej wersji. W trybie true potem pelne reverse mirror
   z `--delete`, poza znacznikiem i calym `.well-known`, bez `--delete-excluded`
   i bez `--delete-first`. Pozostalosci obejmuja tez pliki reczne i stare zasoby.
4. Dry-run w logu z tymi samymi filtrami, potem kasowanie bez dodatkowej pauzy.
   Wersja publiczna zapisywana dopiero po udanym sprzataniu. Brak auto-rollbacku.
5. Dokumentacja i testy regresyjne z lokalnymi fixture'ami, bez proby na Hostido.

Wykonanie:

- Rozszerzono `.github/workflows/deploy-hostido.yml` o input i wywolanie
  `.github/scripts/deploy-hostido.sh`. Job deploy pobiera skrypt z tego samego
  `github.sha`, nie z artefaktu buildu. Build nadal bez sekretow FTPS.
- Skrypt domyslnie nie kasuje; odrzuca nieznane wartosci trybu i obecne
  w artefakcie chronione sciezki oraz symlinki. Blad uploadu przerywa przed cleanup.
- Przy true wykonuje dry-run i synchronizacje z kasowaniem. Znacznik i cale
  `.well-known` sa wykluczone. `deploy-version.txt` wykluczony tylko z fazy
  sprzatania, a nastepnie jawnie publikowany jako ostatni plik.
- Usuwanie starych zasobow moze zepsuc otwarte karty; nie ma retencji w tym trybie.
  Biezacy backup poza WWW jest wymagany przed swiadomym wyborem true.
- HTTP sprawdzane dla `index.html` obecnych w nowym artefakcie. Usuniecie
  podstrony nie powoduje falszywego bledu przez stala liste starych adresow.
- Dodano 6 testow `tests/test_hostido_deploy.py` na POSIX Bash i lftp.
  Wrapper odrzuca inne hosty i kieruje prawdziwe operacje mirror na lokalne
  katalogi tymczasowe, nie na hosting. Testy nie sa wywolywane przez workflow.
- YAML i skladnia 6 blokow run oraz skryptu Bash poprawne; AST Pythona poprawny.
  Testy nieuruchomione zgodnie z zasada uzytkownika. Nie instalowano lftp ani
  zaleznosci, nie wykonywano zapytan sieciowych ani kasowania.

Uzytkownik zatwierdzil nowa wersje M15 odpowiedzia "Zatwierdzam".
M15 WYKONANE po review. Nie uruchamiano testow; zatwierdzenie kodu nie oznacza
zgody na testy, publikacje ani pierwszy deployment. Nastepnie uzytkownik
osobno zatwierdzil M16: publikacje i jeden reczny deploy z `delete_obsolete=false`.
Wynik rzeczywistego wykonania nie zostal jeszcze przekazany.

### Instrukcja wykonawcza M16-M19 - 2026-12-05

Na prosbe uzytkownika zapisano `M16-M19.md` z kompletem czynnosci,
punktow weryfikacji, procedura backupu/rollbacku i wzorem raportu.
Odczyt lokalny: `production`, HEAD `379f306`; kod M15 jest juz w commicie.

M16 wymaga publikacji istniejacego kodu i YAML na galezi domyslnej.
M17 to kontrola oraz zachowanie artefaktu. M18 zostal nastepnie wybrany
przez uzytkownika: automatyczny start po pushu dodano lokalnie, bo juz
push aktywujacy ma uruchomic deployment. M19 wymaga zapisania
zasad utrzymania, bez obowiazkowego kasowania ani probnego rollbacku.

Nie wykonywano nowych zmian workflow, instalacji, testow, logowan, zapytan
sieciowych, commitow ani pushow. Instrukcja nie potwierdza wykonania M16-M19.

### Automatyczny start po pushu M18 - 2026-12-05

Na wyrazna prosbe uzytkownika rozszerzono `on` w workflow o `push`
z `branches: [production]`, pozostawiajac `workflow_dispatch`.
Ta zmiana jest lokalna, bez pusha i uruchamiania przez asystenta.

`DELETE_OBSOLETE` wymaga eventu `workflow_dispatch` oraz zaznaczonego
inputu. Push zawsze przekazuje literalne `false`. Nie zmieniano skryptu
FTPS, filtrow ani uprawnien. Environment nadal ograniczony do `production`.

Instrukcje poprawiono, aby nie wymagaly recznego startu po pushu.
YAML na galezi domyslnej jest potrzebny dodatkowo do recznego dispatchu,
ale trigger push z `production` nie czeka na ten krok.
M18 czeka na potwierdzenie publikacji i udanego runa, nie na ponowna decyzje.

## Build i podglad lokalny - plan i dane wykonania M07

Plan zatwierdzony przez uzytkownika 2026-12-02 odpowiedzia
"Zatwierdzam plan M07". Po przekazaniu podgladu uzytkownik osobno
zatwierdzil wynik slowem "Zatwierdzam":

1. Uzyc fnm i istniejacej instalacji Node wskazanej w `.node-version`;
   sprawdzic wersje Node i npm bez zmiany globalnej konfiguracji.
2. Uruchomic `npm ci --no-audit --no-fund`, pobierajac zaleznosci z rejestru
   zgodnie z obecnym lockfile i odtwarzajac lokalny `node_modules`.
   Nie aktualizowac wersji ani nie cofac zmian uzytkownika.
3. Uruchomic `npm run build`, odtwarzajac generowany katalog `dist/`.
4. Odczytac wynikowe pliki: strony publiczne, zasoby, `.htaccess`, canonical,
   `robots.txt`, mape strony i wykluczenie podgladu fontow.
   Sprawdzic brak starego prefiksu `/nulocake/` w linkach i zasobach.
5. Uruchomic lokalny preview na `127.0.0.1:4322` i przekazac podglad
   uzytkownikowi do recznego review stron i nawigacji.

Bez uruchamiania testow automatycznych, wysylania formularza, uploadow,
commita/pusha, publikacji ani zmian na Hostido. Preview nie sprawdzi regul
`.htaccess`; to czesc kontroli na hostingu. Korekta firmowych adresow lockfile
przed CI pozostaje osobnym, niezatwierdzonym jeszcze zadaniem M15.

### Dane wykonania 2026-12-02

- Srodowisko: Windows, PowerShell; `fnm env --shell powershell` i `fnm use`
  aktywowaly istniejaca instalacje Node v26.14.0 z `.node-version`.
  npm: 11.21.3. Nie zmieniano globalnej konfiguracji.
- `npm ci --no-audit --no-fund`: kod wyjscia 0, 353 pakiety w 17 s;
  bez zmian `package.json` i lockfile. Zachowano firmowe adresy rejestru.
- npm ostrzegl, ze skrypty instalacyjne `esbuild@0.27.7` i `sharp@0.34.5`
  nie sa objete zgoda `allowScripts`. Nie zatwierdzano dodatkowych skryptow
  ani nie zmieniano polityki npm. Ostrzezenie nie zablokowalo buildu.
- `npm run build`: kod wyjscia 0, statyczny build Astro 6.3.3,
  6 stron, 110 operacji optymalizacji obrazow, czas raportowany 9.46 s.
  W procesie ustawiono `ASTRO_TELEMETRY_DISABLED=1`.
- `dist/` zawiera `index.html`, `_astro/` (149 plikow), katalogi
  `oferta`, `galeria`, `o-mnie`, `kontakt` i techniczny `fonts-preview`,
  favicony, zasoby publiczne, `.htaccess`, `robots.txt` i obie mapy XML.
- Odczyt canonical wszystkich 6 stron potwierdzil domene
  `https://nulocake.pl` i koncowy `/`. Strona techniczna ma meta `noindex`.
- `sitemap-index.xml` wskazuje `https://nulocake.pl/sitemap-0.xml`.
  Mapa zawiera dokladnie `/`, `/galeria/`, `/kontakt/`, `/o-mnie/`,
  `/oferta/`, bez `/fonts-preview/`. `robots.txt` dopuszcza indeksowanie
  i wskazuje produkcyjny adres indeksu map.
- Suma SHA-256 `dist/.htaccess` jest zgodna z `public/.htaccess`.
  Przekierowania nadal maja kod 302; ich dzialania nie sprawdzano lokalnie.
- Wyszukiwanie w `dist/`, lacznie z plikami ukrytymi, nie znalazlo
  `/nulocake/` ani `astanula.github.io`.
- Odczyt HTML: 175 lokalnych odwolan `href`/`src`/`poster` i 72 odwolan
  wariantow obrazow `srcset` wskazuje na istniejace pliki lub katalogi
  w `dist/`. Nie jest to kontrola renderowania ani dzialania JavaScript.
- Fonty pozostaja zewnetrznymi arkuszami Google Fonts; potwierdzono ich
  odnosniki w HTML, nie pobierano ich osobno ani nie oceniano renderowania.
- Preview: `npm run preview -- --host 127.0.0.1 --port 4322`,
  adres `http://127.0.0.1:4322/`. Gotowosc potwierdzona komunikatem Astro
  i pojedynczym odczytem strony glownej: HTTP 200. Serwer pozostawiono
  uruchomiony do recznego review; po zakonczeniu sesji moze wymagac wznowienia.
- Nie uruchamiano testow automatycznych ani narzedzi przegladarkowej
  automatyzacji. Nie wysylano formularza i nie wykonywano uploadow.
  Po prosbie o reczne review stron, odswiezania, obrazow, fontow i nawigacji
  uzytkownik zatwierdzil wynik; nie opisal szczegolowego zakresu kontroli.

### Parametry artefaktu do transferu M08

Lokalny odczyt `dist/` 2026-12-02, z uwzglednieniem plikow ukrytych:
167 plikow, 39 413 741 bajtow (37.59 MiB). Rozmiar logiczny nie uwzglednia
narzutu systemu plikow ani ewentualnego dodatkowego archiwum do transferu.
Uzytkownik ponownie potwierdzil w M08 wykorzystanie 0,4 / 2 GB (19%)
i 16 015 / 500 000 plikow (3%); miejsca na ten artefakt jest wystarczajaco.
Zrzut Menedzera Plikow pokazuje `domains/nulocake.pl` z `public_html`
i dowiazaniem `private_html`. Katalog przygotowawczy:
`domains/nulocake.pl/astro-next-20261202`, obok `public_html`.
Uzytkownik potwierdzil jego utworzenie 2026-12-02, a 2026-12-05 upload
zatwierdzonego ZIP bez bledow oraz rozpakowanie i zgodnosc wskazanej struktury,
lacznie z `.htaccess` i bez dodatkowego poziomu `dist/`.
Uzytkownik potwierdzil 2026-12-05 przeniesienie ZIP do `domains/nulocake.pl`,
poza katalog przygotowawczy i przyszly katalog WWW. Docelowa sciezka archiwum:
`domains/nulocake.pl/nulocake-hostido-20261202-14ebd150.zip`.

### Lokalne archiwum do transferu M08

Utworzone po zgodzie "Zatwierdzam przygotowanie ZIP", bez ponownego buildu.
Zrodlem jest produkcyjny wynik `npm run build` (`astro build`) z M07.
Odczyt HTML/JS w `dist/` nie znalazl `/@vite/client`, `/@fs/`,
`astro:dev-toolbar` ani `data-astro-source-file`.

| Parametr | Wartosc |
| --- | --- |
| Lokalizacja poza repozytorium | `C:\Users\x588356\AppData\Local\Temp\nulocake-hostido-20261202-14ebd150.zip` |
| Rozmiar ZIP | 38 589 702 bajty (okolo 36.8 MiB) |
| SHA-256 ZIP | `E78F2F34509D5E2551ABB8A639D5EAFB23A5CC04A64C320CDBF96B1FF7D01E98` |
| Liczba plikow | 167, razem po rozpakowaniu 39 413 741 bajtow |
| Struktura | Zawartosc `dist/` bezposrednio w ZIP, bez nadrzednego `dist/`; sciezki z `/` |
| Pliki glownego poziomu | M.in. `.htaccess`, `index.html`, `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml` i `_astro/` |
| Kontrola zawartosci | Rozmiar i SHA-256 kazdego ze 167 wpisow zgodne z odpowiednim plikiem `dist/`; brak bezwzglednych sciezek i przejsc `../` |

Archiwum utworzono przez .NET `ZipArchive` z kompresja `Optimal`, enumerujac
pliki z `-Force`, zeby uwzglednic pliki ukryte. Uzyto `CreateNew`, bez
nadpisywania istniejacych plikow. Nie zmieniano `dist/` ani kodu projektu.
Katalog Temp moze byc czyszczony przez system; przed pozniejszym transferem
trzeba upewnic sie, ze plik nadal istnieje. Asystent nie wysylal ZIP na hosting;
uzytkownik potwierdzil reczny upload bez bledow 2026-12-05.
Nie potwierdzono niezaleznie rozmiaru ani SHA-256 archiwum na serwerze.

### Przelaczenie i powrot awaryjny M09

Kontrola uzytkownika 2026-12-05 ponownie potwierdzila zwykly folder
`public_html`, dowiazanie `private_html` do tego samego `public_html`,
sasiedni `astro-next-20261202` i brak katalogu `wordpress-backup-20261205`.
Ponizszy plan uzytkownik osobno zatwierdzil odpowiedzia "tak" 2026-12-05.
Po instrukcji wykonania obu zmian i kontroli nowej strony po HTTPS
uzytkownik potwierdzil wynik slowami "wszystko dziala".
Pozniejsza ograniczona kontrola HTTP jest opisana ponizej; pelnej izolacji
przez wszystkie mozliwe mapowania nie potwierdzono.

Zatwierdzone operacje w `domains/nulocake.pl`, bez kasowania i nadpisywania:

1. Zmienic nazwe `public_html` na `wordpress-backup-20261205`.
2. Natychmiast zmienic nazwe `astro-next-20261202` na `public_html`.
3. Nie zmieniac `private_html`, DNS, poczty, certyfikatow ani bazy WordPressa.

Sa to dwie reczne operacje, nie atomowa zamiana; pomiedzy nimi mozliwa jest
krotka niedostepnosc. Jesli pierwsza operacja zawiedzie, zatrzymac sie.
Jesli pierwsza sie uda, a druga zawiedzie, natychmiast przywrocic
`wordpress-backup-20261205` do `public_html`, bez wymuszania operacji usuwaniem.
Po skutecznym przelaczeniu sprawdzic HTTP/HTTPS i brak publicznego dostepu
do starej instalacji, takze przez inne mapowania domen lub dowiazania.

Dodatkowe odizolowanie kopii: uzytkownik potwierdzil 2026-12-05 utworzenie
`migration-backups-20261205` w katalogu glownym konta, obok `domains`,
poza `domains` i wszystkimi katalogami WWW, i przeniesienie tam starego
WordPressa. Biezaca lokalizacja wzgledem katalogu glownego konta:
`migration-backups-20261205/wordpress-backup-20261205`.
Nie tworzyc domeny, aliasu ani dowiazania do tej kopii.

Biezacy rollback po przeniesieniu kopii:

1. Zmienic nazwe Astro z `domains/nulocake.pl/public_html` na
   `domains/nulocake.pl/astro-next-20261202`, jesli nazwa nadal wolna.
2. Przeniesc stara kopie z `migration-backups-20261205/wordpress-backup-20261205`
   do `domains/nulocake.pl/public_html`.
3. Sprawdzic HTTP/HTTPS. Nie przywracac plikow na dzialajace Astro.

To plan awaryjny, nie polecenie wykonania teraz. Przy konflikcie nazw lub
blokadzie panelu nie usuwac ani nie nadpisywac katalogow. Jesli po odstawieniu
Astro przeniesienie kopii zawiedzie, przywrocic Astro z `astro-next-20261202`
do `public_html`, by nie pozostawic strony niedostepnej, i wyjasnic problem.

### Plan kontroli HTTP po przelaczeniu

Uzytkownik osobno zatwierdzil plan i dostep sieciowy odpowiedzia "Tak"
2026-12-05. Wykonawca: B - asystent. Uzytkownik osobno zatwierdzil wynik
odpowiedzia "zatwierdzamn".

- Wylacznie GET/HEAD do `nulocake.pl` i `www.nulocake.pl` przez HTTP/HTTPS;
  przekierowan do innych hostow nie sledzimy. Bez wylaczania weryfikacji TLS.
- Odczyt lancuchow przekierowan, kodow odpowiedzi oraz HTML stron
  `/`, `/oferta/`, `/galeria/`, `/o-mnie/`, `/kontakt/`.
- Odczyt canonical, `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml`
  i sprawdzenie braku starego prefiksu `/nulocake/`.
- Kontrola odpowiedzi 404 dla `/wp-login.php`, `/nulocake-migration-missing/`
  oraz `/wordpress-backup-20261205/`; nie pobieramy plikow konfiguracji WordPressa.
- Bez formularzy, uploadow, pobierania zasobow z zewnetrznych uslug, zmian
  serwera, testow Playwright/E2E, commita i pusha. Wynik wymaga review uzytkownika.

Kontrola znanych adresow publicznych nie dowodzi braku wszystkich mozliwych
mapowan domen i dowiazan do backupu. Ograniczenie trzeba zachowac w wyniku;
nie oznaczac automatycznie pelnej izolacji starej instalacji jako sprawdzonej.

### Wynik odczytow HTTP 2026-12-05

Czas: okolo 13:31-13:32 +01:00. Uzyto .NET HttpClient, wylacznie GET
z User-Agent `Nulocake-Migration-ReadOnly/1.0`. Przekierowania odczytywano
recznie w kodzie tylko w granicach zatwierdzonych hostow i standardowych portow.
Nie wylaczano weryfikacji TLS; odczyty HTTPS obu nazw zakonczyly sie sukcesem.

| Adres | Zaobserwowana odpowiedz |
| --- | --- |
| `http://nulocake.pl/` | 301 do `https://nulocake.pl/`, nastepnie 200 |
| `http://www.nulocake.pl/` | 301 do HTTPS z www, potem 302 do HTTPS bez www, nastepnie 200 |
| `https://www.nulocake.pl/` | 302 do `https://nulocake.pl/`, nastepnie 200 |
| `http://nulocake.pl/oferta/` | 301 do HTTPS bez www, nastepnie 200; sciezka zachowana |
| `http://www.nulocake.pl/oferta/` | 301 do HTTPS z www, potem 302 do HTTPS bez www, nastepnie 200; sciezka zachowana |
| HTTPS bez www: `/`, `/oferta/`, `/galeria/`, `/o-mnie/`, `/kontakt/` | Wszystkie 200; canonical zgodny z danym adresem i koncowym `/` |
| `/robots.txt` | 200; `User-agent: *`, `Allow: /`, produkcyjny adres sitemap-index.xml |
| `/sitemap-index.xml` | 200; wskazuje `https://nulocake.pl/sitemap-0.xml` |
| `/sitemap-0.xml` | 200; dokladnie 5 publicznych stron, bez `/fonts-preview/` |
| `/wp-login.php` | Rzeczywisty status 404, nie strona logowania ani soft-404 z kodem 200 |
| `/nulocake-migration-missing/` | Rzeczywisty status 404 |
| `/wordpress-backup-20261205/` | Rzeczywisty status 404 na glownej domenie |

HTTP -> HTTPS juz zwraca 301, choc lokalny `.htaccess` zawiera poczatkowe 302.
Nie ustalano, ktora warstwa konfiguracji wymusza 301; asystent niczego nie
zmienial. HTTPS www -> bez www nadal ma 302 zgodnie z poczatkowym etapem.
To nie jest wykonanie M11; zmiana regul na 301 pozostaje osobnym krokiem.

W odczytanych HTML brak `/nulocake/`, `astanula.github.io` i znacznikow
`wp-content/`, `wp-includes/`, `wp-login.php`. Canonical nie zawiera query/hash.
Brak meta `noindex` w pieciu publicznych HTML. Nie pobierano strony technicznej;
jej `noindex` potwierdzono lokalnie w M07, a teraz tylko wykluczenie z sitemap.

Dodatkowy odczyt tych samych osmiu adresow HTTPS (5 HTML, robots, 2 XML)
porownano bajtowo przez SHA-256 z wpisami zatwierdzonego ZIP:
wszystkie osiem identyczne, prawidlowe UTF-8 bez znaku zastepczego U+FFFD.
HTML nie jest stara strona WordPressa. Nie zaobserwowano naglowka
`X-LiteSpeed-Cache`; ani ten brak, ani zgodnosc odpowiedzi nie dowodza,
ze cache serwerowy jest wylaczony.

Nie sprawdzano renderowania, JavaScript, obrazow/fontow przez przegladarke,
formularza, uploadow, poczty, daty wygasniecia/odnawiania certyfikatu,
zachowania query string ani wszystkich mozliwych domen/aliasow/dowiazan
do kopii WordPressa. Status 404 sciezki backupu na glownej domenie nie
stanowi pelnego potwierdzenia izolacji kopii. Te ograniczenia pozostaja jawne.

## FTPS

| Informacja | Wartosc / zakres potwierdzenia |
| --- | --- |
| Host z panelu | host520023.hostido.net.pl |
| Port z panelu | 21 |
| Wymagany sposob polaczenia | Explicit FTP over TLS, wymagane szyfrowanie, tryb pasywny, weryfikacja certyfikatu; po tej instrukcji uzytkownik potwierdzil dzialanie polaczenia, bez przekazania logow TLS |
| Konta FTP | Uzytkownik utworzyl osobne konto wdrozeniowe w M12 i potwierdzil dzialanie logowania |
| Opcje zakresu konta FTP | Uzytkownik potwierdzil: Domena (domyslna), Publiczne FTP, Niestandardowy z lista katalogow |
| Ograniczenie konta do katalogu strony | Niestandardowy, `/home/host520023/domains/nulocake.pl/public_html`; uzytkownik po zalogowaniu potwierdzil brak mozliwosci wyjscia poza ten katalog |
| Login konta wdrozeniowego | nulocake-deploy@nulocake.pl - przekazany przez uzytkownika po utworzeniu konta w M12 |

Hasla nie przekazywano asystentowi ani nie zapisywano w dokumentacji.
Uzytkownik potwierdzil dzialanie polaczenia i brak mozliwosci wyjscia poza
katalog strony. Asystent nie wykonywal niezaleznego logowania.
W sesji ograniczonego konta katalog strony ma byc widoczny jako `/`;
nie oznacza to dostepu do glownego katalogu serwera.

Uzytkownik potwierdzil utworzenie na serwerze `.hostido-deploy-target`
wedlug instrukcji: jedna linia `nulocake.pl` w katalogu nowego Astro,
czyli `/` ograniczonej sesji FTPS. Asystent nie odczytywal pliku niezaleznie.
Nie dodawac go do kopii WordPressa ani `public/`/`dist/` w repozytorium.
Znacznik nie jest sekretem ani kontrola dostepu.

Panel pokazuje rowniez ogolne dane SSH: ten sam host i port 64321,
ale parametry pakietu jednoznacznie wskazuja brak dostepu do SSH.
Nie traktujemy widocznosci zakladki SSH jako potwierdzenia dostepnosci uslugi.

## Poczta po przelaczeniu - M10

2026-12-05 uzytkownik potwierdzil dzialanie wysylania i odbierania poczty
w domenie po przelaczeniu strony odpowiedzia "Dziala". Jest to relacja
uzytkownika, nie niezalezna proba asystenta. Nie zmieniano DNS ani konfiguracji
poczty, nie przekazywano hasel ani tresci wiadomosci. Nie potwierdza to jeszcze
wysylki wiadomosci przez formularz Formspark.

## Certyfikat WWW

| Informacja | Wartosc / zakres potwierdzenia |
| --- | --- |
| Nazwa certyfikatu w panelu | nulocake.pl |
| Nazwy DNS | mail.nulocake.pl, nulocake.pl, www.nulocake.pl |
| Waznosc | Wazny wedlug panelu; uzytkownik ponownie potwierdzil 2026-12-05 w M10 |
| Wygasniecie | Panel 2026-12-01 i zrzut przekazany 2026-12-05 pokazuja "za 3 miesiace"; dokladnej daty nie podano |
| Odnawianie | Na zrzucie z M10 obecny certyfikat ma tryb "Automatyczny", ale panel jednoczesnie zglasza wylaczony system ACME, a "Wlacz ACME" jest odznaczone. Biezacy mechanizm skutecznego odnawiania niepotwierdzony |
| Ustawienia ACME widoczne w M10 | Wybrana domena nulocake.pl; "Wlacz ACME" odznaczone, "Preferuj certyfikat wildcard" zaznaczone. Nie zapisywano zmian |
| Historia odnawiania | Uzytkownik potwierdzil 2026-12-05, ze historia jest pusta; nie dowodzi to ani sprawnego odnawiania, ani jego awarii |

Zrzuty M10 potwierdzaja rozbieznosc miedzy trybem istniejacego certyfikatu
a stanem mechanizmu ACME. Nie dowodza, ze inny mechanizm odnowi certyfikat,
ani ze zadne odnawianie nie zadziala. Obecny certyfikat obejmuje tez mail;
nie nalezy zmieniac jego zakresu nazw przy okazji migracji strony.
W sekcji automatycznego wystawiania panel proponuje tez certyfikat wildcard;
nie klikano "Wystaw teraz", nie zmieniano preferencji wildcard ani dostawcy.
Historia jest wedlug uzytkownika pusta. Potrzebne wyjasnienie przez wsparcie
Hostido, jaki mechanizm odnowi obecny certyfikat i czy nalezy wlaczyc ACME
bez zmiany certyfikatu i jego zakresu nazw. Nie wlaczano ACME ani nie wystawiano
nowego certyfikatu. Nie zakladamy, ze ostrzezenie spowodowala migracja plikow.

Decyzja uzytkownika 2026-12-05: odlozyc problem ACME na pozniej, poniewaz
obecny certyfikat jest wedlug panelu wazny jeszcze okolo 3 miesiace.
Nie jest to potwierdzenie odnawiania ani zgoda na zmiane ustawien SSL.
Do wyjasnienia z zapasem przed wygasnieciem; dokladny termin nieodczytany,
nie ustawiono automatycznego przypomnienia. Pozostale kontrole migracji
mozna kontynuowac z jawnym odnotowaniem tego otwartego punktu.

## DNS

Zrodlo: tabela rekordow przekazana przez uzytkownika 2026-12-01 z panelu
domeny. Wartosci A dla domeny, www i mail sa zgodne z IP serwera podanym
w panelu hostingu. Nie wykonywano niezaleznych zapytan DNS.

| Informacja | Wartosc / zakres potwierdzenia |
| --- | --- |
| Serwery DNS pokazane w panelu | ns1.hostido.net.pl, ns2.hostido.net.pl, ns3.hostido.net.pl |
| AAAA, CNAME i wildcard | Nie wystepuja w przekazanym zestawieniu; nie wykonano osobnego potwierdzenia ich braku |
| Dodatkowy rekord | Uzytkownik wspomnial x._domainkey; nie podal typu, TTL ani wartosci. Nazwa wskazuje na DKIM; pelny rekord trzeba zachowac w kopii strefy |
| Zmiany DNS i poczty | Na podstawie przekazanych danych nie sa potrzebne; pozostawiamy rekordy bez zmian |

| Nazwa | TTL | Typ | Wartosc |
| --- | --- | --- | --- |
| mail | 3600 | A | 185.110.51.187 |
| nulocake.pl. | 3600 | A | 185.110.51.187 |
| www | 3600 | A | 185.110.51.187 |
| nulocake.pl. | 3600 | NS | ns1.hostido.net.pl. |
| nulocake.pl. | 3600 | NS | ns2.hostido.net.pl. |
| nulocake.pl. | 3600 | NS | ns3.hostido.net.pl. |
| nulocake.pl. | 3600 | MX | 10 mail.nulocake.pl. |
| _dmarc | 3600 | TXT | "v=DMARC1; p=quarantine; adkim=s; aspf=s;" |
| nulocake.pl. | 3600 | TXT | "v=spf1 a mx include:spf.hostido.pl -all" |

IP serwera i lista NS z informacji o hostingu nie potwierdzaja wartosci
wszystkich aktualnych rekordow ani delegacji domeny. Powyzsze dane pochodza
z odczytu uzytkownika, nie z migawki w instrukcji. Ta niepelna transkrypcja
nie zastepuje kompletnej kopii strefy DNS.

## Ustalenia do uzupelnienia w dalszych krokach

| Informacja | Powiazany krok |
| --- | --- |
| Lokalizacja i zakres backupow, bez sekretow; sposob odzyskania | M03 |
| Zakres SEO | M06 |
| Katalog przygotowawczy i katalog backupu na serwerze | M08-M09 |
| Commit/artefakt pierwszego wdrozenia i szczegoly powrotu awaryjnego | M09-M10, M17, M19 |
| Login i potwierdzony zakres ograniczonego konta FTPS, bez hasla | M12 |
| Galaz produkcyjna i domyslna repozytorium | M13; instrukcja proponuje production, wybor niepotwierdzony |
| Konfiguracja GitHub environment i nazwy sekretow, bez ich wartosci | M14 |
| Decyzja o automatycznym deploymencie po pushu | M18: zatwierdzona, trigger dodany lokalnie, czeka na publikacje/weryfikacje |
