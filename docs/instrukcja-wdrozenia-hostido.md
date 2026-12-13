# Plan A (wybrany): wdrozenie nulocake.pl na Hostido

Data: 2026-11-29

Status: Plan A - wybrany do realizacji. To obowiazujaca instrukcja wdrozenia
przez wlasciciela hostingu i repozytorium, nie potwierdzenie jego wykonania.
Nie zmienia konfiguracji aplikacji ani serwera. Przykladowy workflow znajduje
sie w osobnej sekcji 5; nie zostal dodany jako aktywny plik GitHub Actions.

Zakres funkcjonalny obejmuje tylko strony i zasoby nowego projektu.
Nie przenosimy tresci, mediow ani adresow WordPressa i nie tworzymy dla nich
przekierowan. Sciezki nieobecne w nowej stronie maja zwracac 404.
Backup WordPressa sluzy wylacznie bezpieczenstwu zastapienia plikow,
nie zapewnianiu zgodnosci ze stara witryna.

## 1. Docelowy sposob dzialania

```text
Kod w GitHub -> npm ci -> npm run build -> zawartosc dist/ -> Hostido
                                                               |
                                                     https://nulocake.pl/
```

Astro generuje statyczne HTML, CSS, JavaScript i obrazy. Na Hostido nie musisz
instalowac Node, uruchamiac procesu Astro, PHP ani bazy dla nowej strony.
Node `>=22.12.0` jest potrzebny lokalnie i podczas buildu w GitHub Actions.
Formularz nadal korzysta z Formspark, a zalaczniki z Cloudinary.

- Hostingiem produkcyjnym jest Hostido, nie GitHub Pages.
- Domena, DNS, certyfikat i poczta pozostaja na Hostido.
- Jesli domena nadal prowadzi do obecnego WordPressa, nie zmieniasz DNS.
- Pierwsze zastapienie WordPressa wykonujesz osobno, z kopia zapasowa.
- Kolejne aktualizacje moze wykonywac GitHub Actions przez szyfrowane FTPS.
- Ograniczenie zastosowan komercyjnych GitHub Pages nie dotyczy tego modelu:
  GitHub buduje kod, ale strone udostepnia Hostido, zgodnie z warunkami pakietu.

Plan B - GitHub Pages z domena niestandardowa - zostal odrzucony.
[Instrukcja Planu B](./instrukcja-przepiecia-nulocake-pl.md) pozostaje wylacznie
materialem archiwalnym. Nie wykonuj z niej ustawiania `Custom domain`
ani rekordow DNS GitHub. [Specyfikacja projektu](./spec-migracji-nulocake-pl.md)
opisuje wybrany Plan A, a ten dokument szczegolowo okresla jego publikacje
i konfiguracje serwera.

## 2. Zbierz dane i zabezpiecz obecna strone

### 2.1. Potwierdz konfiguracje uslugi

W panelu klienta Hostido otworz DirectAdmin wlasciwego hostingu.
Zapisz ponizsze dane z panelu, nie z przykladow z internetu:

| Dane | Co ustalic |
| --- | --- |
| Katalog HTTP domeny | Zwykle `domains/nulocake.pl/public_html` |
| Katalog HTTPS domeny | Czy wskazuje te same pliki, czy osobny `private_html` |
| Nazwa serwera FTPS | Np. `hostXXXXXX.hostido.net.pl`, dokladnie z danych uslugi |
| Port FTPS | Hostido dokumentuje `21`, explicit FTP over TLS |
| Certyfikat WWW | Wazny dla `nulocake.pl` i `www.nulocake.pl`, z automatycznym odnawianiem |
| Zakres konta FTP | Mozliwosc utworzenia osobnego konta ograniczonego do katalogu nowej strony |

Katalog mozesz sprawdzic przez `Domeny -> Zmiana katalogu dla domeny`.
Pliki sa w `Pliki/FTP -> Menedzer Plikow`. Dane serwera znajdziesz
w informacjach o usludze w DirectAdmin.

**Nie zakladaj, ze HTTP i HTTPS korzystaja z jednego katalogu.** Jezeli
`private_html` jest dowiazaniem na `public_html`, sprawdz jego cel.
Jesli to osobny katalog, przed wdrozeniem uzgodnij w panelu lub z Hostido
obsluge HTTP i HTTPS przez jeden katalog nowej strony. Nie usuwaj
`private_html` w ciemno. Workflow z sekcji 5 aktualizuje jeden katalog.

Ponizszy przyklad pierwszej migracji zaklada, ze wlasciwym katalogiem jest
zwykly `domains/nulocake.pl/public_html`, uzywany tylko przez te strone.
Przy dowiazaniu, niestandardowym lub wspoldzielonym katalogu dostosuj procedure
z Hostido. Nie wylaczaj izolacji domeny tylko po to, aby wskazac inna sciezke.

### 2.2. Sprawdz DNS bez jego zmieniania

Odczyt z autorytatywnego DNS Hostido w dniu 2026-11-29:

| Nazwa | Typ | Wartosc |
| --- | --- | --- |
| `nulocake.pl` | A | `185.110.51.187` |
| `www.nulocake.pl` | A | `185.110.51.187` |
| `nulocake.pl` | MX | `10 mail.nulocake.pl` |
| `mail.nulocake.pl` | A | `185.110.51.187` |

To migawka, nie stale dane dostepowe. Porownaj IP strony z aktualna informacja
o Twoim serwerze. Pozostaw NS, MX, SPF, DKIM, DMARC i rekordy uslug bez zmian.
Nie kieruj `www` na `astanula.github.io`.

Jesli zdazyles juz przepiac DNS na Pages, najpierw przygotuj nowa strone
i certyfikat na Hostido, a potem przywroc rekordy WWW z aktualnego backupu
strefy. Dopiero po propagacji wycofaj przypisanie domeny w Pages.
Nie pozostawiaj starego wskazania AAAA na GitHub przy IPv4 kierujacym do Hostido.

### 2.3. Wykonaj backup

1. Pobierz komplet plikow WordPressa, w tym pliki ukryte, `.htaccess`,
   `wp-config.php` i `wp-content/uploads`.
2. Wyeksportuj baze danych. Sam eksport wpisow z WordPressa nie wystarczy.
3. Zachowaj strefe DNS, ustawienia katalogow HTTP/HTTPS i certyfikatu.
4. Upewnij sie, ze potrafisz odzyskac pliki i wejsc do DirectAdmin
   niezaleznie od `nulocake.pl/wp-admin`.
5. Kopie przechowuj lokalnie i/lub poza wszystkimi katalogami WWW.
   Nie umieszczaj archiwum z haslami czy eksportu SQL w `public_html`.

Nie kasuj bazy, starego hostingu, skrzynek ani danych WordPressa.
Backup pozostaje poza WWW. Nie wykonuj inwentaryzacji ani mapowania starych
adresow i nie publikuj plikow WordPressa w nowym katalogu strony.

## 3. Przygotuj projekt do domeny produkcyjnej

### 3.1. Zmien adresy Astro i konfiguracje tras E2E

W `astro.config.mjs` zmien tylko:

```diff
-  site: 'https://astanula.github.io',
-  base: '/nulocake',
+  site: 'https://nulocake.pl',
+  base: '/',
```

Zachowaj pluginy Vite, Tailwind, ustawienia responsywnosci i E2E.
Nie dodawaj adaptera SSR. Zachowaj domyslny statyczny build i katalogowy
format stron, np. `dist/kontakt/index.html`.
`src/utils/withBase.ts` juz obsluguje `/`; nie trzeba przepisywac linkow.

W `tests/e2e/test-config.ts` ustaw:

```diff
-const basePath = '/nulocake';
+const basePath = '';

 export const testConfig = {
-  basePath: '/nulocake',
+  basePath,
```

Zachowaj istniejace trasy `${basePath}/oferta` itd. Pusty prefiks jest celowy;
`'/'` powodowalby tutaj `//oferta`. Nie zmieniaj portu Playwrighta.
Nie uruchamiaj testow bez osobnej prosby; obowiazuje `docs/testing.md`.

### 3.2. Dodaj konfiguracje serwera statycznego

Utworz `public/.htaccess`, aby konfiguracja byla wersjonowana i trafiala do buildu:

```apacheconf
DirectoryIndex index.html
Options -Indexes

RewriteEngine On
RewriteRule ^\.well-known/acme-challenge/ - [L]

RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^nulocake\.pl$ [NC]
RewriteRule ^ https://nulocake.pl%{REQUEST_URI} [R=302,L]
```

To konfiguracja dla czystego katalogu Astro, nie dodatek do aktywnego pliku
WordPressa. Nie przenos starych regul kierujacych zadania do `index.php`.
Zachowaj kopie starego pliku do powrotu awaryjnego.

Poczatkowo uzyj 302, sprawdz HTTPS, www, sciezki i query string.
Po potwierdzeniu prawidlowego dzialania zmien `R=302` na `R=301` i opublikuj
ponownie. Nie lacz sprzecznych ustawien www/bez www w panelu i `.htaccess`.
Jesli istnieje proxy lub niestandardowa obsluga TLS, potwierdz reguly z Hostido.

Nie dodawaj regul zgodnosci ze starymi adresami WordPressa.
Powyzsze przekierowanie domenowe HTTP/HTTPS i www/bez www pozostaje potrzebne
niezaleznie od braku obslugi poprzedniej strony.
Nie dodawaj fallbacku wszystkich sciezek do `index.html`: to wielostronicowy
build Astro, a nie SPA. Nieznane adresy maja zwracac 404.
Wlasne `ErrorDocument 404 /404.html` dodaj tylko, jesli build tworzy taki plik.

### 3.3. Zbuduj i sprawdz wynik lokalnie

Po przygotowaniu zmian, w katalogu projektu:

```powershell
npm ci
npm run build
npm run preview
```

Sprawdz wszystkie publiczne podstrony od `/`, odswiezanie, obrazy, fonty
i nawigacje. W `dist/` maja byc `index.html`, `_astro/`, katalogi podstron
oraz `.htaccess`. Upewnij sie, ze widzisz pliki ukryte.

`astro preview` nie interpretuje `.htaccess`: przekierowania serwera sprawdzisz
osobno na Hostido. Nie wysylaj `src/`, `node_modules/`, `.git/`, `.env`
ani calego repozytorium. Publikujesz **zawartosc** `dist/`, nie folder `dist`
jako dodatkowy poziom adresu.

Przed uruchomieniem produkcji dodaj canonical, sitemap i `robots.txt`,
jesli realizujesz zalecenia SEO ze specyfikacji. Sprawdz `Allowed domains`
w Formspark dla `nulocake.pl` oraz ustawienia Cloudinary. Nie zmieniaj
identyfikatorow uslug i nie dodawaj ich prywatnych sekretow do frontendu.
Uaktualnij README o hosting Hostido i wybrana galaz produkcyjna.

## 4. Pierwsze wdrozenie: zastapienie WordPressa

### 4.1. Wgraj nowa strone do katalogu przygotowawczego

1. W Menedzerze Plikow przejdz do `domains/nulocake.pl`.
2. Utworz osobny katalog, np. `astro-next-20261129`, obok `public_html`,
   a nie wewnatrz dzialajacego WordPressa.
3. Wgraj do niego kompletna zawartosc lokalnego `dist/`.
   Mozesz uzyc Menedzera Plikow albo klienta FTPS, np. WinSCP/FileZilla.
4. Dla FTPS wybierz port `21`, jawny TLS/explicit FTP over TLS, wymagane
   szyfrowanie i tryb pasywny. Uzyj hosta z panelu i sprawdz certyfikat.
   Nie myl FTPS z SFTP: SSH/SFTP w Hostido ma port `64321`.
5. Sprawdz transfer, rozmiary plikow i obecnosc plikow ukrytych.
   Przy przesylaniu ZIP upewnij sie, ze po rozpakowaniu nie powstal
   dodatkowy katalog `dist/` i ze archiwum zawieralo `.htaccess`.

Docelowo w katalogu przygotowawczym maja byc m.in.:

```text
astro-next-20261129/
  .htaccess
  index.html
  _astro/
  oferta/index.html
  galeria/index.html
  o-mnie/index.html
  kontakt/index.html
```

Ten katalog nie jest jeszcze obslugiwany przez domene. Podglad lokalny
nie gwarantuje poprawnosci regul serwera; kontrole HTTPS wykonasz po zamianie.
Typowe uprawnienia to 755 dla katalogow i 644 dla plikow. Nie ustawiaj 777.

### 4.2. Przelacz pliki w krotkim oknie serwisowym

1. Upewnij sie, ze backup jest pobrany i kompletny.
2. Jesli WordPress lub hosting uzywa cache pelnych stron, oproznij go
   i wylacz cache WordPressa przed utrata dostepu do `wp-admin`.
   W razie potrzeby uzgodnij oproznienie cache serwera z Hostido.
3. Sprawdz jeszcze raz, czy `public_html` jest wlasciwym, niewspoldzielonym
   katalogiem tej strony, a nie dowiazaniem do innej lokalizacji.
4. W Menedzerze Plikow zmien nazwe starego `public_html` na np.
   `wordpress-backup-20261129`. Niczego w nim nie usuwaj.
5. Od razu zmien nazwe gotowego `astro-next-20261129` na `public_html`.
6. Jesli druga operacja sie nie powiedzie, natychmiast przywroc staremu
   katalogowi nazwe `public_html` i wyjasnij problem przed kolejna proba.
7. Sprawdz, czy HTTP i HTTPS wskazuja nowy katalog. Zachowaj wymagane
   przez hosting mechanizmy `.well-known` i odnawiania certyfikatu.
8. Sprawdz, ze katalog z backupem WordPressa nie jest katalogiem glownym
   zadnej domeny/subdomeny ani celem publicznego dowiazania.

To dwie reczne zmiany nazw, nie gwarantowana operacja atomowa. W przerwie
moze wystapic krotka niedostepnosc. Jesli panel blokuje zamiane katalogow,
nie wymuszaj jej przez usuwanie plikow: popros Hostido o pomoc lub uzgodnij
zmiane katalogu domeny z uwzglednieniem izolacji i obu wariantow HTTP/HTTPS.

Nie wystarczy dograc `index.html` na WordPressa ani ustawic mu pierwszenstwa:
pozostawione `wp-login.php`, `wp-admin`, wtyczki i `wp-config.php` nadal
stanowilyby dzialajaca lub dostepna instalacje. Nowy katalog ma zawierac
tylko statyczna strone i swiadomie zachowane pliki wymagane przez hosting.

### 4.3. Sprawdz dzialanie przed wlaczeniem automatyzacji

- Otworz `/`, `/oferta/`, `/galeria/`, `/o-mnie/`, `/kontakt/` bezposrednio,
  odswiez je i sprawdz przechodzenie przez menu na komputerze i telefonie.
- Sprawdz obrazy, fonty, galerie i brak zadan z prefiksem `/nulocake/`.
- Potwierdz przekierowania HTTP -> HTTPS i www -> bez www.
  Certyfikat musi obejmowac obie nazwy, nawet jesli www tylko przekierowuje.
- Sprawdz rzeczywiste 404 dla sciezek spoza nowego projektu oraz
  `/wp-login.php`. WordPress nie moze pozostac aktywny w katalogu nowej strony.
  Sciezki wystepujace w nowym projekcie maja pokazywac jego nowa tresc.
- Sprawdz Formspark/Cloudinary oraz odbieranie i wysylanie poczty.
  Rzeczywista proba formularza wysyla email, zuzywa limity i moze opublikowac
  obraz w Cloudinary; wykonuj ja tylko po swiadomej decyzji.
- Sprawdz canonical, robots i sitemap, jesli je wdrozyles.

W `Domeny -> Certyfikaty SSL/TLS` sprawdz waznosc i automatyczne odnawianie
Let's Encrypt. Jesli HTTPS juz dziala, nie musisz wystawiac nowego certyfikatu
tylko z powodu zmiany plikow. Zachowaj konfiguracje DNS i poczty.
Po potwierdzeniu regul 302 zmien je w `public/.htaccess` na docelowe 301.

## 5. Osobna konfiguracja GitHub Actions -> Hostido

### 5.1. Przygotuj ograniczone konto FTPS i znacznik katalogu

Ten wariant nie wymaga SSH ani `rsync` na Hostido. SSH wedlug dokumentacji
jest dostepne od NVME 2 i uzywa portu `64321`; nie zakladamy, ze je masz.

Po recznym uruchomieniu nowej strony:

1. W DirectAdmin wybierz domene i otworz
   `Pliki/FTP -> Zarzadzanie FTP -> Utworz konto FTP`.
2. Utworz osobnego uzytkownika, np. `github-deploy`, z unikalnym haslem.
   Zapisz pelny login pokazywany przez panel, np.
   `github-deploy@nulocake.pl`. To przyklad, nie gwarantowany login konta.
3. Wybierz zakres `Niestandardowy` i wskaz dokladny katalog nowej strony,
   zwykle `domains/nulocake.pl/public_html`, w formacie wymaganym przez panel.
4. Nie wybieraj calego konta, opcji `Domena`, `public_ftp` ani pustej sciezki.
   Opcja `Uzytkownik` zwykle tworzy podkatalog, a nie dostep do strony glownej.
5. Sprawdz logowanie FTPS lokalnie. Konto ma widziec katalog strony jako `/`,
   a nie miec dostep do backupu WordPressa, poczty czy innych domen.
   `/` widziane po zalogowaniu do ograniczonego konta nie oznacza, ze
   w formularzu DirectAdmin masz przyznac dostep do calego hostingu.
6. W glownym katalogu nowej strony utworz recznie
   `.hostido-deploy-target` z jedna linia:

```text
nulocake.pl
```

Znacznik nie jest sekretem ani zabezpieczeniem przed wlamaniem. Pozwala
workflow wykryc pomylony katalog i odmowic wysylki, np. gdy po powrocie
do WordPressa nie ma go w katalogu strony. Nie dodawaj go do backupu WordPressa.
Workflow nie tworzy znacznika sam i nie publikuje go z `dist/`.

### 5.2. Przygotuj galaz i wycofaj produkcyjna publikacje Pages

Przyklad przyjmuje nowa, dedykowana galaz **`production`**.
Utworz ja z wersji, ktora zawiera gotowa strone i konfiguracje Hostido,
nie ze starego commita lub tylko z dokumentacja. W trakcie przygotowania
instrukcji biezaca galaz lokalna to `domain-migration`, nie `production`.

Wszystkie ponizsze ustawienia musza wskazywac te sama galaz. Jesli wolisz
`main`, zmien odpowiednio warunek YAML, reguly environment i
trigger `push`.

Dotychczasowe `.github/workflows/deploy.yml` publikuje na Pages po pushu
do `githubpages`. Nowy workflow go nie zastepuje automatycznie:

- Po potwierdzeniu dzialania Planu A, w `Actions -> Deploy to GitHub Pages -> ...`
  wylacz stary workflow. Samo wylaczenie workflow nie wycofuje opublikowanej strony.
- Nastepnie wycofaj dotychczasowa publiczna publikacje w `Settings -> Pages`.
  Nie ustawiaj domeny `nulocake.pl` na Pages; nie realizujemy Planu B.
- Publiczny podglad na Pages nie jest czescia wybranego planu. Jego pozostawienie
  wymagaloby osobnej decyzji, obslugi indeksowania i osobnego buildu z wlasciwym
  `site` i `base: '/nulocake'`. Build Hostido nie pasuje do podkatalogu Pages.
- Nie dodawaj `pages: write`, OIDC ani `actions/deploy-pages` do nowego workflow.

### 5.3. Dodaj environment, zmienne i sekrety

W `astanula/nulocake -> Settings -> Environments` utworz
`hostido-production`. W regulach wdrazania dopusc tylko galaz `production`.
Jesli plan i sposob pracy pozwalaja, dodaj zatwierdzanie przez reviewera.
Chron galaz przed przypadkowymi zmianami i przegladaj zmiany workflow.

W tym environment ustaw:

| Rodzaj | Nazwa | Wartosc |
| --- | --- | --- |
| Variable | `HOSTIDO_FTPS_HOST` | Nazwa serwera FTPS z panelu, bez protokolu i sciezki |
| Variable | `HOSTIDO_FTPS_PORT` | `21`, chyba ze Hostido wskazalo inaczej |
| Secret | `HOSTIDO_FTPS_USERNAME` | Pelny login ograniczonego konta FTP |
| Secret | `HOSTIDO_FTPS_PASSWORD` | Haslo tego konta, nie haslo do DirectAdmin |

Uzyj `Environment variables -> Add variable` i
`Environment secrets -> Add secret`. Sekrety wpisuj bezposrednio w panelu;
nie zapisuj ich w YAML, repozytorium ani rozmowie.
Nie ma zmiennej sciezki docelowej: workflow celowo uzywa `/` ograniczonego
konta i sprawdza znacznik przed jakakolwiek wysylka.

Dostepnosc environment i regul ochrony zalezy od planu oraz widocznosci
repozytorium. Jesli Twoj plan ich nie udostepnia, uzgodnij zmiane planu
albo odpowiednio zabezpiecz model z repository secrets; nie kopiuj go
bezrefleksyjnie bez ochrony galezi i kontroli uprawnien do workflow.

### 5.4. Dodaj workflow

Wersjonowane pliki to `.github/workflows/deploy-hostido.yml` oraz
`.github/scripts/deploy-hostido.sh`. Na `production` musza byc oba,
w tej samej wersji commita. Ponizszy przyklad workflow korzysta z tego skryptu.
Uruchamia sie po pushu na `production` oraz recznie przez `workflow_dispatch`.
Push zawsze wdraza bez kasowania. Juz push dodajacy ten workflow moze
uruchomic rzeczywista publikacje; przygotuj backup i environment wczesniej.
Nie ma w nim automatycznego uruchamiania testow E2E.

Parametr `delete_obsolete` jest typu boolean i domyslnie ma wartosc `false`.
Nie zmienia ustawien dla kolejnych uruchomien: kazdy run ma wlasny wybor.

- `false`: dodawanie i nadpisywanie plikow, bez kasowania pozostalosci.
- `true`: najpierw wgranie zasobow, HTML i `.htaccess`, potem synchronizacja
  calego katalogu strony z buildem, z usuwaniem plikow i katalogow spoza buildu.
  Dotyczy to takze recznie dodanych plikow, starych podstron i zasobow `_astro`.
- Zawsze chronione: `.hostido-deploy-target` i cale `.well-known`, lacznie
  z plikami ACME. Nie wolno umieszczac ich w artefakcie ani stosowac
  `--delete-excluded`. Zakres to `/` sprawdzonego, ograniczonego konta FTPS.
- Przed wysylka sprawdzany jest znacznik. Blad uploadu zatrzymuje calosc przed
  sprzataniem. Przed kasowaniem logowany jest `mirror --dry-run` z tymi samymi
  filtrami; zaraz po nim wykonywane jest kasowanie. To nie jest pauza na review.
- `deploy-version.txt` jest publikowany dopiero po zakonczonym transferze
  i ewentualnym sprzataniu. Nie ma automatycznego rollbacku.

Przed uzyciem `true` zachowaj aktualna kopie katalogu poza WWW. Artefakt nowego
wdrozenia nie odtworzy recznie dodanych plikow usunietych z serwera.
Stare karty przegladarki moga utracic zasoby usuniete w trybie `true`;
ten tryb celowo nie zapewnia okresu retencji dla starszych plikow.

```yaml
name: Deploy to Hostido

on:
  push:
    branches: [production]
  workflow_dispatch:
    inputs:
      delete_obsolete:
        description: 'Delete files absent from the new build, except the deployment marker and .well-known'
        type: boolean
        required: false
        default: false

permissions:
  contents: read

concurrency:
  group: hostido-production
  cancel-in-progress: false

jobs:
  build:
    if: github.ref == 'refs/heads/production'
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .node-version
          cache: npm
      - run: npm ci
      - run: npm run build
      - name: Check and identify artifact
        shell: bash
        run: |
          set -euo pipefail
          test -f dist/index.html
          test -f dist/.htaccess
          test -d dist/_astro
          test -z "$(find dist -type f \( -iname '*.php' -o -iname '.env*' -o -iname '*.sql' \) -print -quit)"
          if grep -Rq --include='*.html' '"/nulocake/' dist; then
            echo "Build still uses the GitHub Pages base path" >&2
            exit 1
          fi
          printf '%s\n' "$GITHUB_SHA" > dist/deploy-version.txt
      - uses: actions/upload-artifact@v4
        with:
          name: hostido-dist
          path: dist/
          include-hidden-files: true
          if-no-files-found: error
          retention-days: 14

  deploy:
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 20
    environment:
      name: hostido-production
      url: https://nulocake.pl
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
          sparse-checkout: .github/scripts
          ref: ${{ github.sha }}
      - uses: actions/download-artifact@v4
        with:
          name: hostido-dist
          path: dist/
      - name: Install FTPS client
        run: |
          sudo apt-get update
          sudo apt-get install --no-install-recommends -y lftp ca-certificates
      - name: Publish through explicit FTPS
        shell: bash
        env:
          HOSTIDO_FTPS_HOST: ${{ vars.HOSTIDO_FTPS_HOST }}
          HOSTIDO_FTPS_PORT: ${{ vars.HOSTIDO_FTPS_PORT || '21' }}
          HOSTIDO_FTPS_USERNAME: ${{ secrets.HOSTIDO_FTPS_USERNAME }}
          LFTP_PASSWORD: ${{ secrets.HOSTIDO_FTPS_PASSWORD }}
          DELETE_OBSOLETE: ${{ github.event_name == 'workflow_dispatch' && inputs.delete_obsolete && 'true' || 'false' }}
        run: bash .github/scripts/deploy-hostido.sh
      - name: Verify public deployment
        shell: bash
        run: |
          set -euo pipefail
          actual="$(curl --fail --silent --show-error --max-time 30 \
            -H 'Cache-Control: no-cache' \
            "https://nulocake.pl/deploy-version.txt?run=${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}")"
          [[ "$actual" == "$GITHUB_SHA" ]]
          while IFS= read -r -d '' page; do
            path="/${page#dist/}"
            path="${path%index.html}"
            status="$(curl --fail --silent --show-error --max-time 30 \
              --output /dev/null --write-out '%{http_code}' "https://nulocake.pl${path}")"
            [[ "$status" == '200' ]]
          done < <(find dist -type f -name index.html -print0)
```

Wazne wlasciwosci przykladu:

- Build odbywa sie w osobnym jobie bez dostepu do sekretow FTPS. Job wdrazania
  pobiera gotowy artefakt i sprawdzony skrypt z tego samego SHA,
  nie wykonuje `npm install` z haslem hostingu ani skryptow z artefaktu.
- `include-hidden-files: true` jest konieczne, aby artefakt zachowal `.htaccess`.
  Nie zmieniaj `path: dist/` na katalog calego repozytorium.
- `ftp://` jest tu celowe: klient wymusza explicit TLS na porcie 21.
  `ssl-force` zabrania wyslania hasla bez TLS, a certyfikat jest weryfikowany.
  Nie zmieniaj tego na nieszyfrowany FTP ani `ssl:verify-certificate no`.
- Haslo jest pobierane z `LFTP_PASSWORD`, nie wpisywane do URL, komendy
  ani generowanego skryptu. Nie wlaczaj `set -x` ani debugowania lftp.
- Najpierw sprawdzany jest zdalny znacznik. Potem wysylane sa zasoby,
  nastepnie HTML i `.htaccess`. Tylko dla `delete_obsolete=true` wykonywane
  jest sprzatanie. Publiczny identyfikator commita jest zapisywany na koncu.
- Domyslnie nie ma kasowania. Opcjonalny `--delete` ma wylaczenia dla
  znacznika i calego `.well-known`, bez `--delete-excluded`.
- Kontrole HTTP wynikaja z plikow `index.html` obecnych w artefakcie,
  zamiast wymagac istnienia podstrony celowo usunietej w nowej wersji.
- `cancel-in-progress: false` zapobiega przerywaniu biezacego wdrozenia przez
  kolejne uruchomienie tego workflow. Nie anuluj recznie aktywnego transferu.

Polecenia `sudo apt-get` wykonuja sie na jednorazowym runnerze GitHub,
nie na Hostido ani Twoim komputerze. Nie wymagaja uprawnien administratora
Twojego hostingu. Mozesz pozniej przypiac oficjalne akcje do zweryfikowanych
pelnych SHA i aktualizowac je kontrolowanie.

### 5.5. Uruchom pierwszy deployment z Actions

1. Przed pushem sprawdz backup i environment. Opublikuj workflow oraz
   `.github/scripts/deploy-hostido.sh` na `production`; push uruchomi deploy.
2. Dopilnuj, aby plik workflow byl rowniez na domyslnej galezi repozytorium:
   GitHub wymaga tego, aby udostepnic wyzwalanie `workflow_dispatch`.
   Sama galaz domyslna nie zostanie wdrozona, jesli nie jest `production`.
3. Otworz `Actions -> Deploy to Hostido` i znajdz run z eventem `push`.
   Nie klikaj dodatkowo recznego startu dla tego samego commita.
4. Sprawdz galaz `production` i commit. Push zawsze dziala bez kasowania.
   Dodatkowy reczny start jest mozliwy przez `Run workflow -> production`;
   zaznaczenie `delete_obsolete` oznacza zgode na usuniecie plikow spoza
   nowego buildu, poza chronionymi wyjatkami. Wymaga testow i swiezego backupu.
5. Jesli environment wymaga zatwierdzenia, zatwierdz wlasciwy deployment.
6. Zaczekaj na sukces `build` i `deploy`, a nie tylko pierwszego joba.
7. Potwierdz `https://nulocake.pl/deploy-version.txt` oraz kontrole
   z sekcji 4.3. Ostatni krok workflow sprawdza identyfikator wersji i HTTP,
   ale nie zastapi przegladu wygladu, formularza ani poczty.
8. Pobierz i zachowaj dzialajacy artefakt `hostido-dist` do odtworzenia.
   Po 14 dniach wygasnie wedlug powyzszej konfiguracji.

Przy pierwszej probie nie zakladaj, ze zielony przycisk oznacza wdrozenie:
uruchomienie dla innej galezi bedzie mialo pominiete joby przez warunek `if`.
Nie lacz sie do serwera z pominieciem weryfikacji certyfikatu w razie bledu.

### 5.6. Automatyczny deployment po pushu

Na prosbe uzytkownika automatyczny start dodano od razu.
Aktualna sekcja `on` obsluguje oba sposoby uruchamiania:

```yaml
on:
  workflow_dispatch:
    inputs:
      delete_obsolete:
        description: 'Delete files absent from the new build, except the deployment marker and .well-known'
        type: boolean
        required: false
        default: false
  push:
    branches: [production]
```

Nie trzeba wlaczac triggera drugi raz. Warunek `DELETE_OBSOLETE` wymaga
recznego eventu i zaznaczonego inputu, wiec push zawsze jest bez kasowania.
Push lub merge do `production` bedzie
uruchamial build i deployment, z zachowaniem regul environment.
Nie dodawaj produkcyjnych sekretow do workflow `pull_request` ani
`pull_request_target` wykonujacego nieprzejrzany kod.

## 6. Kolejne aktualizacje i ograniczenia FTPS

Zwykla aktualizacja to przeglad zmian, merge/push do `production`,
automatyczne uruchomienie workflow i kontrola wdrozenia. DNS, certyfikat i skrzynki nie wymagaja
przekonfigurowania przy kazdym deploymencie.

Istotne ograniczenia przykladu:

- Pierwsze wdrozenie musi korzystac z czystego katalogu opisanego w sekcji 4.
  Workflow nie sluzy do dogrywania nowej strony na pozostawionego WordPressa.
- **FTPS nie jest atomowy.** W trakcie aktualizacji moga wspolistniec pliki
  dwoch wersji. Blad lub przerwanie transferu moze pozostawic czesciowy deploy,
  mimo czerwonego statusu Actions. Wgrywanie HTML na koncu ogranicza ryzyko,
  ale go nie eliminuje. Nie ma automatycznego powrotu po bledzie.
- **Domyslnie usuniecie w repo nie usuwa pliku z serwera.** Do synchronizacji
  z kasowaniem wybierz recznie `delete_obsolete=true` po wykonaniu kopii.
  To usuwa takze pliki dodane recznie, jesli nie wystepuja w nowym buildzie
  i nie sa znacznikiem ani czescia chronionego `.well-known`.
- Po takim wdrozeniu sprawdz stary adres usunietej podstrony: powinien
  zwracac 404, o ile nowa wersja nie wprowadza dla niego przekierowania.
  Sprawdz tez znacznik przez FTPS i zachowanie plikow w `.well-known`,
  jesli byly obecne. Nigdy nie sprawdzaj ACME przez usuwanie plikow.
- Po wdrozeniu wersji bez podgladu fontow sprawdz, czy
  `/fonts-preview/` i `/fonts-preview/index.html` zwracaja 404.
  Regula w `.htaccess` blokuje takze plik pozostawiony przez zwykle wdrozenie.
  Jesli nadal jest dostepny, sprawdz wdrozona `.htaccess` i cache hosta.
  Nie wlaczaj globalnego czyszczenia tylko po to, by usunac ten podglad.
- Sam zielony deploy bez zaznaczenia parametru nie potwierdza usuniecia
  starej tresci. Awaria sprzatania moze pozostawic juz czesciowo usuniete
  pliki; nie ma automatycznego cofniecia kasowania.
- Przechowuj co najmniej ostatni dzialajacy artefakt i backup poza WWW.
  Regularnie kontroluj zajetosc konta; starsze pliki `_astro` beda przyrastac.

Jesli potrzebujesz atomowej zamiany wersji i automatycznego rollbacku,
zaprojektuj osobny model z katalogami wydan i przelaczaniem aktywnej wersji.
Na Hostido wymaga to potwierdzonego SSH, dostepnych narzedzi i zgodnosci
z konfiguracja katalogow/izolacji. Nie zakladaj obecnosci `rsync` ani dowolnych
dowiazan tylko dlatego, ze pakiet udostepnia SSH.
Przy takim wariancie port to `64321`, a klucz hosta trzeba zweryfikowac
z danymi Hostido, nie przez `StrictHostKeyChecking=no`.

## 7. Powrot awaryjny

### 7.1. Poprzednia wersja Astro

1. Wstrzymaj nowe wdrozenia i sprawdz stan aktywnego transferu.
2. Pobierz zachowany, dzialajacy artefakt, upewniajac sie, ze zawiera `.htaccess`.
3. Odtworz jego zawartosc przez FTPS do tego samego, ograniczonego katalogu:
   zasoby przed HTML, konfiguracja i `deploy-version.txt` na koncu.
4. Nie usuwaj znacznika ani plikow ACME; nie czysc calego katalogu.
5. Potwierdz wersje, HTTPS, podstrony i formularz.

Alternatywnie po przegladzie wprowadz commit cofajacy zmiany w `production`
i wdroz go standardowym workflow. Nie wymaga to force push ani przepisywania
historii. Ponowny build starego kodu nie musi byc bitowo identyczny
z zachowanym artefaktem, dlatego artefakt jest lepsza kopia wydania.

### 7.2. Powrot do WordPressa

1. Wylacz nowe uruchomienia workflow Hostido. Nie zamieniaj katalogow
   w trakcie aktywnego transferu.
2. Zmien nazwe nowego `public_html` na np. `astro-failed-20261129`,
   zachowujac pliki do analizy.
3. Przywroc katalogowi `wordpress-backup-20261129` nazwe `public_html`.
4. Przywroc zapisane ustawienia katalogow HTTP/HTTPS, jesli byly zmieniane.
5. Uzyj zachowanej bazy WordPressa. Nie importuj backupu bazy na slepo,
   jesli od czasu kopii pojawily sie dane, ktore trzeba zachowac.
6. Sprawdz strone, panel WordPressa i cache; nie zmieniaj poczty ani DNS,
   jesli caly czas kierowaly do tego samego serwera Hostido.

Nie kopiuj `.hostido-deploy-target` do przywroconego WordPressa.
Jego brak powinien zablokowac omylkowe wznowienie wysylki statycznej strony.
Pamietaj, ze opublikowane wczesniej 301 moga pozostac w cache przegladarek;
dlatego pierwsze sprawdzenie przekierowan wykonuje sie z 302.

## 8. Diagnostyka

| Objaw | Co sprawdzic |
| --- | --- |
| Nadal widac WordPressa | Wlasciwy katalog domeny, osobny `private_html`, cache strony i serwera |
| Brak CSS/JS lub obrazow | `base: '/'`, zawartosc `dist` bez dodatkowego poziomu, ukonczony transfer |
| Podstrony 403/404 | Obecnosc `kontakt/index.html` itd., `DirectoryIndex`, uprawnienia katalogow |
| HTTP 500 | Skladnia i dozwolone dyrektywy `.htaccess`; logi w DirectAdmin |
| Brak `Run workflow` | Plik workflow musi byc na domyslnej galezi repozytorium |
| Joby pominiete | Uruchomienie nie dotyczy `production` |
| 530 / blad logowania FTPS | Pelny login konta FTP, haslo, host, port 21 i explicit TLS |
| Blad certyfikatu FTPS | Wlasciwa nazwa serwera z panelu; nie wylaczaj weryfikacji TLS |
| 425 / timeout transferu | Tryb pasywny, limity i blokady IP; uzgodnij dostep runnerow z Hostido |
| Brak lub inny znacznik | Konto FTP widzi inny katalog albo trwa powrot do WordPressa |
| `.htaccess` nie trafia na serwer | Pliki ukryte lokalnie i `include-hidden-files: true` w artefakcie |
| Niezgodny `deploy-version.txt` | Katalog FTP a katalog WWW, cache, DNS i niedokonczona publikacja |
| Usunieta strona nadal dziala | Sprawdz wybor delete_obsolete; domyslnie nie ma kasowania. Po backupie wybierz reczny tryb true albo zaplanuj osobne usuniecie |

Przy blokadzie polaczen z GitHub nie wylaczaj zabezpieczen calego hostingu.
Uzgodnij z Hostido dopuszczona metode, ewentualnie runner o stalym IP.
Nie powtarzaj wielokrotnie logowania z blednym haslem.

## 9. Zrodla i zakres weryfikacji

Publiczna dokumentacja i wskazane rekordy DNS zostaly sprawdzone 2026-11-29.
Nie bylo dostepu do Twojego panelu, konta FTPS ani konfiguracji katalogow.
Przyklad wymaga potwierdzenia tych parametrow i pierwszego kontrolowanego
uruchomienia przez wlasciciela. Podczas przygotowania dokumentu nie
uruchamiano buildu, testow ani deploymentu, nie wysylano formularzy
i nie zmieniano konfiguracji aplikacji lub hostingu.

- [Hostido: dane serwera i odcisk SSH](https://hostido.pl/baza-wiedzy/wpis/124/jak-sprawdzic-podstawowe-informacje-o-serwerze)
- [Hostido: porty FTPS i SSH/SFTP](https://hostido.pl/baza-wiedzy/wpis/55/jakie-sa-porty-do-poczty-ftp-ssh-mysql)
- [Hostido: osobne konto FTP i zakres katalogu](https://hostido.pl/baza-wiedzy/wpis/54/jak-dodac-konto-ftp)
- [Hostido: Menedzer Plikow](https://hostido.pl/baza-wiedzy/wpis/58/menadzer-plikow-directadmin---polaczenie-z-ftp)
- [Hostido: katalog domeny i subdomeny](https://hostido.pl/baza-wiedzy/wpis/79/jak-zmienic-katalog-domeny-i-subdomeny-na-wlasny)
- [Hostido: Let's Encrypt](https://hostido.pl/baza-wiedzy/wpis/41/jak-zainstalowac-certyfikat-lets-encrypt-na-hostingu-hostido)
- [Hostido: przekierowania .htaccess](https://hostido.pl/baza-wiedzy/wpis/190/jak-przekierowac-adres-strony-w-pliku-htaccess)
- [Hostido: SSH i wymagania pakietu](https://hostido.pl/baza-wiedzy/wpis/22/jak-polaczyc-sie-poprzez-ssh-za-pomoca-putty)
- [GitHub: sekrety i environment](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)
- [GitHub: reguly wdrazania i concurrency](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments)
- [GitHub: workflow_dispatch](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onworkflow_dispatch)
- [GitHub: pliki ukryte w upload-artifact](https://github.com/actions/upload-artifact/tree/v4#uploading-hidden-files)
- [lftp: TLS, haslo ze srodowiska i mirror](https://lftp.yar.ru/lftp-man.html)
- [Astro: konfiguracja site i base](https://docs.astro.build/en/reference/configuration-reference/)
