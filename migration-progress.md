# Postep migracji nulocake.pl na Hostido

## Jak prowadzimy proces i jak go wznowic

Migracje wykonujemy krok po kroku wedlug
`docs/instrukcja-wdrozenia-hostido.md` (Plan A: statyczne Astro na Hostido).
Ten plik sluzy tylko sledzeniu postepu: statusow, historii wykonania i kolejnych
dzialan. Dane konfiguracji i ustalenia techniczne zapisujemy w `migration-data.md`.
W nowej sesji najpierw przeczytaj `AGENTS.md`, oba pliki migracji i odpowiednia
sekcje instrukcji. Zacznij od sekcji "Biezacy stan"; nie powtarzaj wykonanych
operacji bez sprawdzenia aktualnego stanu.

1. Asystent wskazuje jeden nastepny krok, opisuje zadanie i jego wykonawce.
2. Tryb A (uzytkownik): uzytkownik wykonuje zadanie, moze zadawac pytania,
   a nastepnie opisuje wynik. Dopiero wtedy asystent zapisuje rezultat
   i oznacza krok jako wykonany.
3. Tryb B (asystent): najpierw wspolnie ustalamy dokladny plan; uzytkownik
   zatwierdza plan; asystent wykonuje zmiane; uzytkownik robi review
   i zatwierdza wynik. Dopiero po tym asystent zapisuje rezultat
   i oznacza krok jako wykonany. Samo zatwierdzenie planu nie zatwierdza wyniku.
4. Po zamknieciu kroku asystent aktualizuje biezacy stan i przedstawia nastepny.
   Nie wykonuje kolejnych zmian z wyprzedzeniem.

Statusy: `DO ZROBIENIA`, `W TOKU`, `CZEKA NA PLAN`, `CZEKA NA ZGODE NA PLAN`,
`CZEKA NA REVIEW`, `BLOKADA`, `WYKONANE`, `POMINIETE` (z uzasadnieniem).
Kazdy wpis w dzienniku powinien podawac ID kroku, wykonawce, wynik,
potwierdzenie uzytkownika oraz nastepne dzialanie. Przy przerwanym kroku
zapisujemy, co juz wykonano i na jaka decyzje lub czynnosc czekamy.

## Zasady bezpieczenstwa

- Nie zapisujemy hasel, tokenow, kluczy prywatnych, zawartosci `wp-config.php`
  ani eksportow bazy w tym pliku, repozytorium lub rozmowie.
- Nie zmieniamy DNS i poczty bez osobnego uzgodnienia. Nie realizujemy
  archiwalnego Planu B (GitHub Pages).
- Backup plikow, bazy i konfiguracji musi poprzedzac przelaczenie strony.
  Kopie trzymamy poza katalogami WWW; nie kasujemy WordPressa ani jego bazy.
- Dzialania destrukcyjne, publikacja, polaczenia sieciowe wykonywane przez
  asystenta i rzeczywiste wyslanie formularza wymagaja wyraznej zgody
  na konkretna operacje. Zgoda na jeden krok nie obejmuje nastepnych.
- Nie uruchamiamy testow bez osobnej prosby uzytkownika.
- FTPS wymaga TLS i weryfikacji certyfikatu. Domyslnie nie ma kasowania.
  Opcjonalne sprzatanie wymaga jawnego wyboru `delete_obsolete=true`
  przy recznym uruchomieniu, z ochrona znacznika i calego `.well-known`.
  W razie problemu zatrzymujemy sie i korzystamy z sekcji 7-8 instrukcji.

## Biezacy stan

- Rozpoczecie dziennika: 2026-12-01.
- Utworzono ten plik na wyrazna prosbe uzytkownika; przeczytano instrukcje.
- Zmiany M04 i M05 oraz cala lokalna czesc M06 zatwierdzone po review.
  Nie zmieniano hostingu, DNS, poczty ani ustawien GitHub.
  W M07 asystent wykonal instalacje zaleznosci, build i uruchomil lokalny
  preview. Nie uruchamiano testow ani deploymentu.
- Ostatni zakonczony krok: **M15 - lokalny workflow Hostido, zatwierdzony po review**.
- Aktywny krok: **M16 - publikacja workflow i pierwszy deployment po pushu**.
- Wykonawca: **A/B - uzytkownik i asystent**.
- Status: **W TOKU** M16 - uzytkownik zatwierdzil tez automatyczny start
  po pushu na `production`. Trigger dodany lokalnie; push zawsze bez kasowania.
  Instrukcja M16-M19 poprawiona, czekamy na relacje wykonania.
  Nie uruchamiano testow ani deploymentu.
- Preferencja uzytkownika: grupowac powiazane czynnosci w jednej wiadomosci
  i podawac od razu weryfikacje, bez zatwierdzania kazdej drobnej czynnosci.
  Zachowac osobna zgode na operacje destrukcyjne i rzeczywiste wdrozenie.
- Sesje wznowiono 2026-12-05 po przerwie od 2026-12-02.
  Potwierdzono istnienie ZIP i zgodnosc jego SHA-256 z zapisanym.
  Kontynuacja od M08, bez powtarzania M07 ani przygotowania ZIP.
- Sesje wznowiono 2026-12-02. Uzytkownik zatwierdzil plan odpowiedzia
  "Zatwierdzam plan M07", w tym dostep do npm, odtworzenie `node_modules`
  i `dist/` oraz lokalny podglad. Nastepnie osobno zatwierdzil wynik M07
  slowem "Zatwierdzam"; nie opisal szczegolowo wykonanych kontroli recznych.
- Uzytkownik zatwierdzil wynik calej lokalnej czesci M06 slowem "Zatwierdzam",
  w tym rozszerzenia dotyczace Node i aktualizacji zaleznosci.
- Uzytkownik przekazal zrzut katalogu domeny i ponownie potwierdzil miejsce
  na koncie; pojemnosc wystarcza na build obok WordPressa.
- Uzytkownik potwierdzil utworzenie katalogu
  `domains/nulocake.pl/astro-next-20261202` obok `public_html`.
- Uzytkownik zatwierdzil przygotowanie ZIP; asystent utworzyl archiwum
  poza repozytorium i sprawdzil zgodnosc wszystkich 167 plikow z `dist/`.
- Uzytkownik zatwierdzil lokalny ZIP po review slowem "Potwierdzam".
- Uzytkownik potwierdzil zakonczenie uploadu ZIP bez bledow 2026-12-05.
- Uzytkownik potwierdzil rozpakowanie i zgodnosc wskazanej struktury
  w katalogu przygotowawczym, lacznie z `.htaccess` i bez poziomu `dist/`.
- Uzytkownik potwierdzil gotowosc backupu odpowiedzia "tak wszystko jest
  w porzadku"; nie opisal osobno zmian WordPressa. Przyjeto gotowosc
  istniejacej kopii na podstawie tej deklaracji, bez ponownej kontroli M03.
- Uzytkownik potwierdzil przeniesienie ZIP do `domains/nulocake.pl`,
  poza przyszly katalog WWW; rozpakowana strona pozostaje na miejscu.
- Uzytkownik potwierdzil, ze wtyczka LiteSpeed Cache jest nieaktywna;
  nie potwierdza to stanu niezaleznego cache serwerowego.
- Uzytkownik potwierdzil brak `.well-known` w obecnym `public_html`;
  nie wskazano plikow tego katalogu do zachowania przy przelaczeniu.
- Uzytkownik nie znalazl opcji zarzadzania cache w panelu Hostido.
  Kontrole dostepnych opcji zakonczono bez potwierdzenia stanu cache serwera;
  ewentualna stara tresc po przelaczeniu wymaga kontroli w M10.
- Uzytkownik ponownie potwierdzil zwykly folder `public_html`, dowiazanie
  `private_html` do tego folderu, obecnosc `astro-next-20261202`
  i wolna nazwe `wordpress-backup-20261205`.
- Uzytkownik osobno zatwierdzil plan przelaczenia odpowiedzia "tak".
- Uzytkownik potwierdzil wynik zamiany i dzialanie nowej strony odpowiedzia
  "wszystko dziala" po prosbie o sprawdzenie obu zmian i HTTPS w oknie prywatnym.
- W panelu domeny uzytkownik widzi 0 subdomen, ale brak informacji
  o katalogach glownych; nie uznajemy tego za pelne potwierdzenie izolacji.
- Po otwarciu `private_html` uzytkownik potwierdzil nowa strukture Astro.
- Uzytkownik zatwierdzil kontrole HTTP odpowiedzia "Tak". Asystent wykonal
  ograniczone odczyty GET: strony i SEO zwracaja 200, wskazane bledne adresy
  404, przekierowania prowadza do HTTPS bez www. Osiem odpowiedzi jest
  bajtowo zgodnych z zatwierdzonym ZIP. Szczegoly w `migration-data.md`.
- Uzytkownik zatwierdzil wynik kontroli HTTP odpowiedzia "zatwierdzamn".
- Uzytkownik potwierdzil przeniesienie starego WordPressa do
  `migration-backups-20261205/wordpress-backup-20261205` w katalogu glownym
  konta, poza `domains` i WWW. Lokalizacje i rollback zapisano w `migration-data.md`.
- Uzytkownik potwierdzil reczny przeglad produkcji na komputerze i telefonie
  slowami "Wszystko dziala".
- Uzytkownik potwierdzil waznosc certyfikatu, ale przekazal ostrzezenie
  o wylaczonym systemie ACME. Wczesniejszy zapis o automatycznym odnawianiu
  nie jest aktualnym potwierdzeniem dzialania tej funkcji.
- Zrzuty pokazuja obecny certyfikat z trybem "Automatyczny" i jednoczesnie
  odznaczone "Wlacz ACME". Opcja preferowania wildcard jest zaznaczona;
  nie zmieniamy jej ani zakresu nazw certyfikatu obejmujacego rowniez mail.
- Uzytkownik potwierdzil pusta historie odnawiania. Na podstawie panelu
  nie rozstrzygnieto, czy obecny certyfikat bedzie odnawiany.
- Uzytkownik polecil odlozyc ACME na pozniej, wskazujac waznosc certyfikatu
  jeszcze przez okolo 3 miesiace. Odnawianie pozostaje niepotwierdzone;
  wrocic do niego z zapasem przed wygasnieciem, bez blokowania innych kontroli.
- Uzytkownik potwierdzil dzialanie wysylania i odbierania poczty odpowiedzia
  "Dziala". Asystent nie wysylal maili ani nie uzyskiwal dostepu do skrzynki.
- Uzytkownik samodzielnie wyslal formularz i sprawdzil zalacznik;
  potwierdzil, ze oba dzialaja. Asystent nie wykonywal wysylek ani uploadow.
- Uzytkownik wybral "Odlozmy kontrole limitow". Zamknieto M10 w wykonanym
  zakresie, bez uznawania odlozonych limitow Cloudinary i ACME za sprawdzone.
- Uzytkownik zatwierdzil lokalny plan M11 slowami "Ok, kontynuuj" po
  wyjasnieniu celu przekierowan. Asystent wykonal uzgodnione odczyty i zmienil
  tylko `R=302` na `R=301` w `public/.htaccess`; diff i biale znaki poprawne.
- Uzytkownik osobno zatwierdzil lokalny wynik slowem "zatwierdzam".
- Uzytkownik zatwierdzil plan recznej publikacji odpowiedzia "tak".
- Uzytkownik potwierdzil wykonanie publikacji i poprawna odpowiedz 301.
  M11 zamknieto na podstawie jego relacji; asystent nie powtarzal odczytow HTTP.
- Zrzut formularza FTP potwierdza zaznaczony zakres Niestandardowy i wybor
  `/domains/nulocake.pl/public_html/` z lista katalogow nowego Astro.
- Uzytkownik podal utworzone konto `nulocake-deploy@nulocake.pl` i docelowa
  sciezke `/home/host520023/domains/nulocake.pl/public_html`.
- Uzytkownik potwierdzil dzialanie polaczenia oraz brak mozliwosci wyjscia
  poza katalog strony. Przyjeto jego kontrole, bez niezaleznego logowania asystenta.
- Uzytkownik potwierdzil utworzenie `.hostido-deploy-target`; M12 zamkniety
  na podstawie jego relacji, bez niezaleznego odczytu serwera.
- Uzytkownik potwierdzil wykonanie calego bloku: `production` z wersji z 301,
  environment `hostido-production` dopuszczajacy tylko `production`,
  dwie zmienne i dwa sekrety. M14 zamkniety na podstawie jego relacji.
- Uzytkownik potwierdzil wylaczenie workflow Pages i wycofanie publikacji;
  M13 zamkniety na podstawie jego relacji.
- Uzytkownik zatwierdzil lokalny plan M15 odpowiedzia "Kontynuuj".
  Dodano `.github/workflows/deploy-hostido.yml` i zmieniono 41 adresow
  `resolved` w lockfile, bez zmiany wersji i integrity. Statyczna kontrola poprawna.
- Uzytkownik osobno zatwierdzil wynik M15 i stan Pages odpowiedzia
  "Potwierdzam oba". M15 zamknieto po review, bez publikacji.
- Uzytkownik nastepnie polecil zaplanowac i zaimplementowac opcjonalny tryb
  usuwania. Rozszerzenie M15 gotowe lokalnie: boolean `delete_obsolete=false`,
  skrypt `.github/scripts/deploy-hostido.sh`, ochrona znacznika i `.well-known`.
- Uzytkownik zatwierdzil tez plan M16 i poprosil o pelna instrukcje do konca M19.
  Zapisano ja w `M16-M19.md`, z weryfikacjami i oznaczeniem zmian w projekcie.
  Nastepnie polecil dodac automatyczny start po pushu od razu, bez dodatkowego
  recznego uruchamiania po publikacji commita.
- Nastepny zbiorczy punkt: uzytkownik wykonuje M16-M19 wedlug pliku i przekazuje
  raport. M18 wybrany: push na `production`; faktyczne kasowanie nadal
  wymaga swiadomego recznego wyboru i nie jest wykonywane po pushu.
  Workflow i skrypt sa juz w lokalnym commicie `379f306`; publikacja
  na GitHub i pierwszy run nie zostaly jeszcze potwierdzone.
  Dane buildu i ograniczenia kontroli zapisano w `migration-data.md`.
- Niepotwierdzone ograniczenia Cloudinary i odnawianie SSL pozostaja jawnymi
  punktami odlozonymi decyzjami uzytkownika; szczegoly w `migration-data.md`.
- Blokada npm usunieta po naprawie rejestru przez uzytkownika.
  Szczegoly zaleznosci i weryfikacji sa w `migration-data.md`.

## Punkt wznowienia po przerwie

1. Przeczytaj `AGENTS.md`, ten plik, `migration-data.md`, `M16-M19.md`
   i sekcje 5.4-5.5 oraz 7.1
   `docs/instrukcja-wdrozenia-hostido.md`.
2. Odczytaj aktualny `git status --short` i odpowiednie pliki; nie cofaj
   zmian uzytkownika. Na poczatku sesji 2026-12-02 drzewo robocze bylo czyste.
   Asystent aktualizowal tylko oba pliki migracji, bez stagingu, commita i pusha.
   Przy wznowieniu 2026-12-05 drzewo robocze rowniez bylo czyste;
   historyczne statusy stagingu z 2026-12-02 nie opisuja juz biezacego stanu.
3. M01-M14 i bazowe M15 sa zamkniete w opisanym zakresie, M10 z odroczeniami.
   Nowe rozszerzenie M15 o opcjonalne usuwanie zatwierdzono po review.
   Nie powtarzaj ich automatycznie.
   Backup zaakceptowano bez pelnej weryfikacji. Szczegoly ograniczen Cloudinary
   sa niepotwierdzone i zostaly jawnie odlozone decyzja uzytkownika.
   Firmowe adresy lockfile skorygowano lokalnie w M15; pobrania z publicznego
   npm i rzeczywistego uruchomienia CI jeszcze nie sprawdzono.
4. Plan M07 zostal zatwierdzony i wykonany przez asystenta 2026-12-02.
   Nie powtarzaj instalacji ani buildu bez sprawdzenia potrzeby. Preview
   uruchomiono na `127.0.0.1:4322`; po przerwie sprawdz, czy nadal dziala.
5. Wynik M07 zostal osobno zatwierdzony slowem "Zatwierdzam".
   W M08 potwierdzono miejsce i odczytano zrzut katalogu domeny.
   Uzytkownik potwierdzil utworzenie `astro-next-20261202` obok `public_html`.
   Po zatwierdzeniu planu asystent utworzyl lokalny ZIP i sprawdzil zgodnosc
   zawartosci z `dist/`. Uzytkownik zatwierdzil ZIP slowem "Potwierdzam".
   Uzytkownik potwierdzil upload ZIP bez bledow 2026-12-05.
   Uzytkownik potwierdzil rozpakowanie i zgodnosc struktury; M08 zamkniety.
   W M09 uzytkownik potwierdzil gotowosc backupu; szczegoly w dzienniku.
   ZIP przeniesiono poza przyszly katalog WWW na podstawie relacji uzytkownika.
   Wtyczka LiteSpeed Cache jest wedlug uzytkownika nieaktywna; stan
   cache serwerowego nadal niepotwierdzony. Uzytkownik zglosil brak
   `.well-known` w obecnym `public_html`. W panelu nie znalazl zarzadzania
   cache; stan serwerowy pozostaje niepotwierdzony i wymaga uwagi w M10.
   Uzytkownik ponownie potwierdzil katalogi HTTP/HTTPS i wolna nazwe
   `wordpress-backup-20261205`. Plan przelaczenia i rollbacku przedstawiono;
   uzytkownik osobno zatwierdzil go odpowiedzia "tak", a nastepnie potwierdzil
   wykonanie i dzialanie nowej strony slowami "wszystko dziala".
   Nie powtarzaj zamiany. Uzytkownik po otwarciu `private_html` widzi strukture
   Astro. Uzytkownik zatwierdzil odczyt HTTP/HTTPS odpowiedzia "Tak";
   kontrole wykonano 2026-12-05 i uzytkownik zatwierdzil wynik odpowiedzia
   "zatwierdzamn". Wyniki w `migration-data.md`.
   Uzytkownik potwierdzil przeniesienie starego katalogu do
   `migration-backups-20261205/wordpress-backup-20261205` poza `domains` i WWW.
   M09 zamknieto na podstawie tej relacji. W M10 uzytkownik potwierdzil reczny
   przeglad produkcji na komputerze i telefonie. Certyfikat jest wedlug
   uzytkownika wazny, ale panel zglasza wylaczony system ACME.
   Zrzuty potwierdzily tryb "Automatyczny" istniejacego certyfikatu oraz
   odznaczone "Wlacz ACME"; historia odnawiania jest wedlug uzytkownika pusta.
   Uzytkownik zdecydowal odlozyc temat ACME na pozniej; odnawianie pozostaje
   niepotwierdzone, ale nie blokuje kolejnych kontroli migracji.
   Nie wracaj do pytan o ACME jako nastepnego kroku bez potrzeby lub prosby
   uzytkownika. Wrocic do wyjasnienia z Hostido z zapasem przed wygasnieciem.
   Wysylanie i odbieranie poczty uzytkownik potwierdzil odpowiedzia "Dziala".
   Uzytkownik potwierdzil samodzielna rzeczywista probe formularza i zalacznika.
   Nie powtarzaj wysylki/uploadu. Uzytkownik osobno odlozyl ograniczenia
   presetu Cloudinary odpowiedzia "Odlozmy kontrole limitow"; M10 zamkniety
   w wykonanym zakresie. Plan M11 zostal zatwierdzony slowami "Ok, kontynuuj".
   Odczyty z query string sa poprawne, lokalny `public/.htaccess` ma juz 301.
   Uzytkownik zatwierdzil lokalny wynik slowem "zatwierdzam".
   Uzytkownik zatwierdzil tez plan recznej publikacji odpowiedzia "tak".
   Uzytkownik potwierdzil wykonanie i odpowiedz 301; M11 zamkniety na podstawie
   jego kontroli. Asystent nie wykonywal nowego odczytu po publikacji.
   `dist/` i stary ZIP nadal maja 302; nie uzywac ich do ponownej publikacji.
   W M12 zrzut potwierdzil wybor Niestandardowy i katalog nowego Astro
   `/domains/nulocake.pl/public_html/` w selektorze. Nie dopisywac domyslnego
   `/home/...`. Panel po utworzeniu pokazal pelna sciezke
   `/home/host520023/domains/nulocake.pl/public_html` i login
   `nulocake-deploy@nulocake.pl`. Uzytkownik potwierdzil logowanie FTPS
   i brak wyjscia poza katalog strony. Uzytkownik potwierdzil tez utworzenie
   `.hostido-deploy-target` z linia `nulocake.pl`; M12 zakonczony.
   Uzytkownik potwierdzil zbiorczy blok M13/M14: galaz i environment GitHub,
   jego ograniczenie oraz zmienne/sekrety gotowe. M14 zakonczony w tym zakresie.
   Uzytkownik zgodzil sie tez na wycofanie Pages i wylaczenie starego workflow.
   Uzytkownik osobno potwierdzil wykonanie obu czynnosci odpowiedzia
   "Potwierdzam oba", jednoczesnie zatwierdzajac wynik M15.
   Plan M15 zatwierdzony odpowiedzia "Kontynuuj" i wykonany lokalnie:
   workflow Hostido oraz korekta 41 adresow lockfile zatwierdzone po review.
   Pozniej uzytkownik zamowil opcjonalne usuwanie: rozszerzenie gotowe,
   zatwierdzone odpowiedzia "Zatwierdzam". Nie uruchomiono testow ani kasowania.
   Lokalnie `production`, HEAD `379f306` zawiera rowniez rozszerzenie
   zacommitowane przez uzytkownika. Nie cofac tych commitow ani lockfile.
   Workflow wymaga teraz skryptu `.github/scripts/deploy-hostido.sh`
   na `production`. Nie zakladac, ze nowe rozszerzenie juz opublikowano.
   Plan M16 zatwierdzony; instrukcje do M19 sa w `M16-M19.md`.
   Czekamy na relacje wykonania, nie na ponowna zgode na ten sam zakres.
   Nie przekazywac hasla, nie dodawac znacznika do repozytorium ani kopii WP.
   Nie wlaczaj ACME ani nie wystawiaj certyfikatu bez osobnego uzgodnienia.
   Nie powtarzaj odczytow HTTP bez potrzeby.
   Nie uruchamiaj testow bez osobnej prosby.
6. Lokalny ZIP i jego SHA-256 zapisano w `migration-data.md`; zgodnosc
   potwierdzono przed uploadem 2026-12-05. Nie powtarzaj transferu automatycznie.
   Archiwum lokalne jest w Temp i moze zostac usuniete przez system.
   Jesli potrzebne jest odtworzenie, uzgodnij je; nie przebudowuj strony
   ani nie podmieniaj artefaktu automatycznie.
   Nie zmieniaj datowanej nazwy katalogu `astro-next-20261202` tylko dlatego,
   ze upload odbywa sie kolejnego dnia.

Build M07 zakonczyl sie sukcesem, a lokalny preview odpowiedzial HTTP 200.
Uzytkownik zatwierdzil wynik M07; nie jest to kontrola produkcji.
Uzytkownik przelaczyl strone na Astro na Hostido i potwierdzil jej dzialanie.
Nie zmieniano DNS, poczty ani certyfikatow; pelna kontrola produkcji przed nami.

## Lista krokow

To mapa procesu. Szczegolowy plan kazdego kroku B uzgadniamy przed wykonaniem.
Tryb A/B ponizej jest proponowany; mozna go zmienic po uzgodnieniu.

| ID | Sekcja instrukcji | Zadanie | Tryb | Status |
| --- | --- | --- | --- | --- |
| M01 | 2.1 | Odczyt konfiguracji hostingu, katalogow HTTP/HTTPS, FTPS i SSL | A | WYKONANE |
| M02 | 2.2 | Sprawdzenie DNS i porownanie z aktualnymi danymi serwera, bez zmian | A | WYKONANE |
| M03 | 2.3 | Backup zaakceptowany przez uzytkownika; dalsza kontrola pominieta na jego zyczenie | A | WYKONANE |
| M04 | 3.1 | Plan i zmiana site/base Astro oraz prefiksu tras E2E, bez uruchamiania testow | B | WYKONANE |
| M05 | 3.2 | Plan i dodanie public/.htaccess z poczatkowymi przekierowaniami 302 | B | WYKONANE |
| M06 | 3.3 | SEO, README i odczyt ustawien uslug; niepewne limity Cloudinary do kontroli w M10 | A/B | WYKONANE |
| M07 | 3.3 | Uzgodniony build, przeglad lokalny i kontrola zawartosci dist | A/B | WYKONANE |
| M08 | 4.1 | Utworzenie katalogu przygotowawczego i wgranie zawartosci dist | A | WYKONANE |
| M09 | 4.2 | Potwierdzenie gotowosci backupu, planu powrotu i przelaczenie katalogow | A/B | WYKONANE |
| M10 | 4.3 | Kontrola produkcji wykonana; ACME i ograniczenia Cloudinary odlozone decyzja uzytkownika | A/B | WYKONANE |
| M11 | 3.2, 4.3 | Lokalna zmiana i publikacja 301; wynik potwierdzony kontrola uzytkownika | A/B | WYKONANE |
| M12 | 5.1 | Ograniczone konto FTPS, kontrola zakresu i znacznik .hostido-deploy-target | A | WYKONANE |
| M13 | 5.2 | Galaz produkcyjna oraz wylaczenie workflow Pages i wycofanie publikacji Pages | A/B | WYKONANE |
| M14 | 5.3 | GitHub environment, ograniczenie galezi, zmienne i sekrety potwierdzone przez uzytkownika | A | WYKONANE |
| M15 | 5.4 | Workflow z opcjonalnym usuwaniem zatwierdzony po review | B | WYKONANE |
| M16 | 5.5 | Publikacja workflow i pierwszy deployment po pushu; instrukcje zaktualizowane | A/B | W TOKU |
| M17 | 5.5 | Kontrola wersji i dzialania strony; zachowanie dzialajacego artefaktu | A | DO ZROBIENIA |
| M18 | 5.6 | Deploy po pushu zamowiony i dodany lokalnie; czeka na publikacje i weryfikacje | A/B | W TOKU |
| M19 | 6-7 | Zapisanie zasad aktualizacji, retencji kopii i gotowosci do rollbacku | A/B | DO ZROBIENIA |

### M16 - plan pierwszego wdrozenia

- [x] Uzytkownik zatwierdzil publikacje i automatyczny deploy po pushu bez kasowania.
- [ ] Zmiany M15 i dokumentacja sa w commicie opublikowanym na `production`.
- [ ] Sam workflow dostepny rowniez na domyslnej galezi bez merge calej migracji.
- [ ] Push uruchomil `Deploy to Hostido` dla `production`.
- [ ] Joby build i deploy zakonczyly sie sukcesem, nie statusem skipped.
- [ ] Potwierdzono SHA z `deploy-version.txt` i zachowano artefakt.

### M18 - automatyczny start po pushu

- [x] Uzytkownik polecil od razu dodac automatyczny start po pushu.
- [x] Dodano `push` ograniczony do `production`; zachowano `workflow_dispatch`.
- [x] Kasowanie wymaga eventu recznego i inputu; push zawsze ma wartosc false.
- [ ] Opublikowano workflow i sprawdzono udany run z eventem push.

### M15 - rozszerzenie o opcjonalne usuwanie

- [x] Uzytkownik polecil przygotowac plan i zaimplementowac opcjonalne usuwanie.
- [x] Dodano boolean `delete_obsolete`, domyslnie `false`.
- [x] Wydzielono skrypt; usuwanie dopiero po uploadzie, wersja zapisywana na koncu.
- [x] Chronione znacznik i cale `.well-known`; odrzucane te sciezki w artefakcie.
- [x] Dodano 6 testow regresyjnych na lokalnych fixture'ach z prawdziwym lftp.
- [x] Sprawdzono skladnie YAML/Bash/Python, bez uruchamiania testow.
- [x] Uzytkownik zatwierdzil nowe rozszerzenie po review.
- [ ] Po osobnej prosbie uruchomiono testy regresyjne przed pierwszym kasowaniem.

### M15 - zatwierdzony zakres bazowy

- [x] Uzytkownik zatwierdzil plan lokalnego workflow i korekty lockfile.
- [x] Skorygowano 41 firmowych adresow; wszystkie 447 resolved sa publiczne.
- [x] Potwierdzono brak innych zmian danych lockfile, w tym wersji i integrity.
- [x] Dodano reczny workflow ograniczony do `production` i environment Hostido.
- [x] Sprawdzono YAML, skladnie 6 skryptow Bash i diff bez wykonywania polecen workflow.
- [x] Uzytkownik zatwierdzil wynik po review.

### M13/M14 - zbiorczy blok przygotowania GitHub

- [x] Uzytkownik potwierdzil `production` z wersji migracyjnej zawierajacej docelowe 301.
- [x] Uzytkownik potwierdzil environment `hostido-production` z dopuszczona tylko `production`.
- [x] Uzytkownik potwierdzil 2 zmienne environment i 2 sekrety bez ujawniania hasla.
- [x] Uzytkownik osobno zatwierdzil wylaczenie workflow Pages i wycofanie publikacji.
- [x] Uzytkownik potwierdzil wylaczenie starego workflow i wycofanie publikacji Pages.

### M12 - wykonany zakres

- [x] Sprawdzono wybor katalogu Niestandardowego na zrzucie formularza przed zapisaniem.
- [x] Utworzono osobne konto; hasla nie przekazywano asystentowi.
- [x] Uzytkownik potwierdzil dzialanie polaczenia wedlug instrukcji FTPS i brak wyjscia poza katalog.
- [x] Uzytkownik potwierdzil utworzenie `.hostido-deploy-target` zgodnie z instrukcja.

### M11 - wykonany zakres

- [x] Uzytkownik zatwierdzil ograniczony dostep sieciowy i lokalna zmiane.
- [x] Potwierdzono zachowanie query string w przekierowaniach przed zmiana.
- [x] Zmieniono lokalnie `public/.htaccess` z `R=302` na `R=301`.
- [x] Uzytkownik zatwierdzil lokalny wynik po review.
- [x] Osobno uzgodniono publikacje; uzytkownik potwierdzil wykonanie.
- [x] Uzytkownik potwierdzil odpowiedz 301 po publikacji; asystent nie powtarzal odczytow.

### M10 - kontrola produkcji, zakonczona z odroczeniami

- [x] Sprawdzono HTTP/HTTPS, www i statusy 200 publicznych stron; wynik zatwierdzony.
- [x] Potwierdzono rzeczywiste 404 dla wskazanych adresow, w tym `/wp-login.php`.
- [x] Odczytano canonical, robots i sitemap; wynik zatwierdzony.
- [x] Piec HTML i trzy pliki SEO zgodne bajtowo z zatwierdzonym ZIP; nie sa starym WordPressem.
- [x] Uzytkownik potwierdzil strony, odswiezanie, menu, obrazy, fonty i galerie na komputerze i telefonie.
- [x] Uzytkownik potwierdzil w panelu waznosc obecnego certyfikatu.
- [ ] Wyjasniono ACME i odnawianie SSL - odlozone decyzja uzytkownika, nie uznawac za potwierdzone.
- [x] Uzytkownik potwierdzil rzeczywista probe formularza i zalacznika; asystent nie wysylal ani nie uploadowal.
- [x] Uzytkownik potwierdzil dzialanie odbierania i wysylania poczty.

Nie stwierdzono starej tresci w odczytanych HTML; nie dowodzi to wylaczenia
cache serwerowego. W razie starej tresci w przegladarce wrocic do tej kontroli.

### M09 - wykonany zakres

- [x] Przyjeto gotowosc backupu na podstawie deklaracji uzytkownika.
- [x] Przeniesiono ZIP poza przyszly katalog WWW, bez kasowania archiwum.
- [x] Odczytano stan wtyczki LiteSpeed Cache: zainstalowana, nieaktywna.
- [x] Sprawdzono dostepnosc zarzadzania cache w panelu: brak opcji wedlug uzytkownika.
- [x] Sprawdzono obecnosc `.well-known` w obecnym `public_html`: brak wedlug uzytkownika.
- [x] Ponownie potwierdzono typy katalogow HTTP/HTTPS, cel dowiazania i wolna nazwe backupu.
- [x] Uzytkownik zatwierdzil plan przelaczenia i powrotu.
- [x] Po otwarciu `private_html` uzytkownik potwierdzil nowa strukture Astro.
- [x] Po osobnej zgodzie wykonano ograniczona kontrole HTTP/HTTPS i zgodnosci z ZIP.
- [x] Uzytkownik zatwierdzil wynik kontroli HTTP po review.
- [x] Uzytkownik potwierdzil przeniesienie starej instalacji poza `domains` i katalogi WWW.
- [x] Uzytkownik osobno zatwierdzil przelaczenie i potwierdzil wynik zamiany katalogow.

### M08 - wykonany zakres

- [x] Uzytkownik potwierdzil aktualne wolne miejsce i zawartosc katalogu domeny.
- [x] Ustalono i utworzono osobny katalog przygotowawczy obok `public_html`.
- [x] Uzytkownik zatwierdzil przygotowanie ZIP; asystent utworzyl i sprawdzil archiwum.
- [x] Uzytkownik zrobil review i zatwierdzil lokalne archiwum do transferu.
- [x] Uzytkownik potwierdzil upload ZIP do katalogu przygotowawczego bez bledow.
- [x] Wgrano kompletna zawartosc `dist/`, lacznie z `.htaccess`.
- [x] Uzytkownik potwierdzil transfer i strukture bez dodatkowego poziomu `dist/`.

### M07 - wykonany zakres

- [x] Uzytkownik zatwierdzil plan M07 i wymagany dostep do npm.
- [x] Aktywowano Node przez fnm i odtworzono zaleznosci wedlug lockfile.
- [x] Build zakonczyl sie sukcesem; odczytano strony, zasoby i pliki SEO.
- [x] Uruchomiono lokalny preview i przekazano podglad uzytkownikowi.
- [x] Uzytkownik zaakceptowal wynik po prosbie o reczne review podgladu.
- [x] Uzytkownik osobno zatwierdzil wynik M07 slowem "Zatwierdzam".

Szczegolowego przebiegu recznego sprawdzania uzytkownik nie opisal.

### M06 - wykonany zakres

- [x] Uzytkownik zatwierdzil plan czesci lokalnej i dostep do npm.
- [x] Przygotowano canonical, noindex, robots.txt i README.
- [x] Odblokowano instalacje zaleznosci i dodano integracje sitemap z filtrem strony technicznej.
- [x] Asystent przygotowal zmiany SEO i README.
- [x] Dodano lokalny plik przypiecia Node na polecenie uzytkownika.
- [x] Przygotowano zatwierdzone rozszerzenie aktualizacji sitemap, minimum Node i README.
- [x] Uzytkownik zrobil review i zatwierdzil wynik czesci lokalnej wraz z rozszerzeniami.
- [x] Uzytkownik sprawdzil ustawienia Formspark; brak blokady domenowej dla produkcji.
- [x] Uzytkownik odczytal widoczne ustawienia Cloudinary; pozostale niepewnosci zapisano do M10.

### Odlozona kontrola integracji z M10

- [x] Uzytkownik potwierdzil dzialanie formularza i zalacznika w rzeczywistej probie.
- [ ] Potwierdzono dozwolone formaty i dokladny limit rozmiaru presetu Cloudinary;
  udana proba nie potwierdza ograniczen serwerowych. Odlozone decyzja uzytkownika.

### Dodatkowa kontrola przed CI (M15)

- [x] Uzgodniono i wykonano lokalna korekte adresow lockfile po pozniejszych aktualizacjach
  uzytkownika, bez cofania jego zmian wersji; szczegoly w `migration-data.md`.

### M03 - zakres wykonania i zamkniecie

- [x] Wybrano metode pobrania kopii po sprawdzeniu miejsca na hostingu.
- [x] Pobrano archiwum JetBackup bez bledow wedlug potwierdzenia uzytkownika.
- [x] Uzytkownik potwierdzil obecnosc wskazanych plikow i katalogow WordPressa.
- [x] Uzytkownik polecil przyjac backup jako dobry bez dalszej kontroli zawartosci.

Dalsza kontrola SQL, konfiguracji, integralnosci i odtwarzania: POMINIETE
na zyczenie uzytkownika. Nie oznacza to potwierdzenia wykonania tych kontroli.
Nie potwierdzono osobno lokalizacji kopii. Zakres potwierdzen i przyjete
zalozenie zapisano w `migration-data.md`. Przed M09 nadal oceniamy aktualnosc
kopii wzgledem pozniejszych zmian WordPressa.

## Dziennik wykonania i decyzji

### 2026-12-01 - inicjalizacja

- Uzytkownik polecil utworzenie `migration-progress.md` i okreslil tryby A/B.
- Asystent przeczytal instrukcje i utworzyl dziennik w katalogu glownym repo.
- Poczatkowy `git status --short` nie wykazal lokalnych zmian.
- Zadnego kroku migracji M01-M19 nie uznano jeszcze za wykonany.
- Nastepny krok: M01, odczyt danych uslugi przez uzytkownika.

### 2026-12-01 - M01, czesciowe potwierdzenie konfiguracji

- Wykonawca: A - uzytkownik; zrodlo: opis danych odczytanych w panelu Hostido.
- Otrzymano czesciowe potwierdzenie konfiguracji katalogow, FTPS, certyfikatu
  i parametrow hostingu. Dane i zakres ich potwierdzenia sa w `migration-data.md`.
- Nie wykonano jeszcze odczytu rekordow strefy DNS (M02).
- Przed M08-M09 trzeba sprawdzic wolne miejsce na serwerze.
- Nie oznaczono M01 jako WYKONANE: pozostaly zakres konta FTP i potwierdzenie
  zwyklego, niewspoldzielonego katalogu public_html.
- Nastepne dzialanie: odczyt pozostalych ustawien, bez zapisywania zmian
  i bez tworzenia konta FTP.

### 2026-12-01 - rozdzielenie danych i postepu

- Na polecenie uzytkownika asystent przeniosl dane konfiguracji i ustalenia
  techniczne do nowego `migration-data.md`.
- `migration-progress.md` pozostaje dziennikiem postepu i zasad prowadzenia
  procesu; zaktualizowano instrukcje wznowienia sesji.
- Status migracji bez zmian: M01 W TOKU, oczekiwanie na dwa pozostale
  potwierdzenia od uzytkownika.

### 2026-12-01 - M01, potwierdzenie zakresu FTP i typu katalogu

- Wykonawca: A - uzytkownik; potwierdzil opcje niestandardowego zakresu
  w formularzu FTP oraz zwykly typ folderu strony.
- Zglosil dodatkowy katalog domenowy widoczny tylko w Menedzerze Plikow.
  Dane i zakres niepewnosci zapisano w `migration-data.md`.
- M01 pozostaje W TOKU: nie ustalono jeszcze ewentualnego wspoldzielenia
  katalogu strony z dodatkowa nazwa.
- Nastepne dzialanie: odczyt sciezki i ewentualnych dowiazan tego katalogu.
  Nie tworzymy konta FTP i niczego na serwerze nie zmieniamy.

### 2026-12-01 - M01 zakonczony, rozpoczecie M02

- Wykonawca: A - uzytkownik; potwierdzil polozenie dodatkowego katalogu,
  obecnosc jego wlasnych katalogow WWW i cel lokalnego dowiazania HTTPS.
- Dane zapisano w `migration-data.md`. Na podstawie opisu nie ma wskazania,
  ze dodatkowy katalog jest dowiazaniem do katalogu migrowanej strony.
- M01 oznaczono jako WYKONANE na podstawie informacji od uzytkownika.
  Nie zmieniano hostingu ani nie tworzono konta FTP; rzeczywiste logowanie
  i zakres konta pozostaja do sprawdzenia w M12.
- Nastepny krok: M02, uzytkownik odczytuje aktualne rekordy strefy DNS.

### 2026-12-01 - M02 zakonczony, rozpoczecie M03

- Wykonawca: A - uzytkownik; przekazal tabele rekordow DNS i wspomnial
  o dodatkowym rekordzie pocztowym bez podania jego wartosci.
- Asystent porownal przekazane rekordy WWW i poczty z danymi serwera:
  sa zgodne. Szczegoly i ograniczenia odczytu zapisano w `migration-data.md`.
- M02 oznaczono jako WYKONANE na podstawie odczytu z panelu przez uzytkownika;
  nie wykonywano zapytan sieciowych i nie zmieniano rekordow.
- Nastepny krok: M03, najpierw sprawdzenie miejsca i dostepnych opcji kopii.
  Nie potwierdzono jeszcze utworzenia ani pobrania zadnego backupu.

### 2026-12-01 - M03, sprawdzenie miejsca i narzedzia kopii

- Wykonawca: A - uzytkownik; podal zajetosc dysku i liczbe plikow
  oraz potwierdzil dostepnosc JetBackup z punktami kopii i opcja Pelne konto.
- Parametry i ograniczenia zapisano w `migration-data.md`.
- Zaproponowano pobranie najnowszego zakonczonego punktu na komputer,
  bez przywracania i bez zapisu archiwum w katalogach WWW lub repozytorium.
- M03 pozostaje W TOKU. Pobranie, kompletnosc, aktualnosc i czytelnosc kopii
  nie sa jeszcze potwierdzone; lista kontrolna pozostaje nieodhaczona.
- Nastepne dzialanie: uzytkownik pobiera kopie i przekazuje jej metadane,
  bez archiwum, hasel i zawartosci plikow z sekretami.

### 2026-12-01 - M03, pobranie archiwum potwierdzone

- Wykonawca: A - uzytkownik; podal czas punktu kopii, nazwe i rozmiar pliku
  oraz potwierdzil pobranie bez bledow. Metadane zapisano w `migration-data.md`.
- Oznaczono pobranie archiwum jako wykonane; nie oznaczono jeszcze kompletu
  plikow ani eksportu bazy jako zabezpieczonych, bo zawartosc nie jest sprawdzona.
- M03 pozostaje W TOKU. Nastepne dzialanie: lokalne rozpakowanie i sprawdzenie
  struktury kopii, bez przywracania jej na hosting.

### 2026-12-01 - M03 zamkniety decyzja uzytkownika, plan M04

- Wykonawca: A - uzytkownik; potwierdzil obecnosc wskazanych plikow
  WordPressa i polecil przyjac backup jako dobry bez dalszej kontroli,
  jesli jego zawartosc nie jest potrzebna do migracji.
- Zawartosc kopii nie jest potrzebna do budowy nowej strony; M03 zamknieto
  na podstawie decyzji uzytkownika, z jawnym pominieciem dalszej weryfikacji.
- Asystent odczytal aktualna konfiguracje projektu i zasady testowania,
  przygotowal plan M04; szczegoly techniczne sa w `migration-data.md`.
- M04 CZEKA NA ZGODE NA PLAN. Konfiguracji projektu jeszcze nie zmieniano,
  nie uruchamiano buildu ani testow.

### 2026-12-01 - M04, zgoda na plan i oczekiwanie na review

- Uzytkownik zatwierdzil przedstawiony plan odpowiedzia "Tak".
- Asystent przygotowal zmiany zgodne z planem i sprawdzil diff;
  `git diff --check` dla dwoch plikow konfiguracji nie zglosil problemow.
- M04 CZEKA NA REVIEW, nie jest oznaczony jako WYKONANE.
- Nie uruchamiano buildu, testow ani publikacji; nie wykonywano commita/pusha.
- Nastepne dzialanie: review i osobne zatwierdzenie wyniku przez uzytkownika.

### 2026-12-01 - M04 zatwierdzony po review, plan M05

- Uzytkownik zatwierdzil wynik M04 slowami "Looks good".
- M04 oznaczono jako WYKONANE; stan konfiguracji po zmianie zapisano
  w `migration-data.md`. Zmieniono tylko ustawienia objete zatwierdzonym planem.
- Nie uruchamiano buildu ani testow i nie publikowano zmian.
- Asystent przygotowal plan M05 wedlug sekcji 3.2 instrukcji.
  M05 CZEKA NA ZGODE NA PLAN; pliku konfiguracji serwera jeszcze nie dodano.

### 2026-12-01 - M05, zgoda na plan i oczekiwanie na review

- Uzytkownik zatwierdzil plan M05 odpowiedzia "Tak".
- Asystent dodal lokalny plik zgodny z sekcja 3.2 instrukcji i sprawdzil
  tresc oraz biale znaki; nie stwierdzono problemow w tej kontroli.
- Nie sprawdzano dzialania regul na serwerze; nie uruchamiano buildu,
  testow ani publikacji i nie zmieniano aktywnego WordPressa.
- M05 CZEKA NA REVIEW; nie oznaczono kroku jako WYKONANE.
- Nastepne dzialanie: osobne zatwierdzenie wyniku przez uzytkownika.

### 2026-12-01 - M05 zatwierdzony po review, plan M06

- Uzytkownik zatwierdzil wynik M05 slowami "Looks good".
- M05 oznaczono jako WYKONANE; dane pliku i zakres weryfikacji zapisano
  w `migration-data.md`. Reguly nie byly jeszcze uruchamiane na Hostido.
- Asystent odczytal zalecenia SEO w specyfikacji, README i odpowiednie
  pliki projektu, przygotowujac plan lokalnej czesci M06.
- M06 CZEKA NA ZGODE NA PLAN. Nie zmieniano kodu SEO ani README,
  nie instalowano zaleznosci i nie wykonywano polaczen sieciowych.
- Nastepne dzialanie: zgoda uzytkownika na plan; potem wykonanie i review,
  a nastepnie osobna kontrola paneli uslug przez uzytkownika.

### 2026-12-01 - M06, plan zatwierdzony, czesciowa realizacja i blokada

- Uzytkownik zatwierdzil lokalny plan M06 oraz dostep do npm odpowiedzia "Tak".
- Asystent przygotowal czesc zmian SEO i README; sprawdzil diff i biale znaki.
- Instalacja zaleznosci nie powiodla sie w dwoch rejestrach. Szczegoly
  i zakres przygotowanych zmian zapisano w `migration-data.md`.
- M06 oznaczono jako BLOKADA; nie oznaczono calej czesci lokalnej jako gotowej
  ani zatwierdzonej po review. Panele uslug pozostaja do sprawdzenia pozniej.
- Nie uruchamiano buildu, testow ani publikacji; nie zmieniano galezi,
  globalnej konfiguracji npm ani zabezpieczen TLS.
- Nastepne dzialanie: przywrocenie dostepu do dozwolonego rejestru,
  dokonczenie instalacji i konfiguracji mapy strony, potem review uzytkownika.

### 2026-12-01 - M06, usunieta blokada i oczekiwanie na review

- Uzytkownik poinformowal o naprawie rejestru npm; ponowiona instalacja
  zakonczyla sie sukcesem. Blokada zostala usunieta.
- Asystent dokonczyl lokalna czesc M06: integracje sitemap i filtr strony
  technicznej, dobor zaleznosci zgodnych z minimum Node oraz przenosny lockfile.
- Sprawdzono skladnie konfiguracji, drzewo zaleznosci oraz diff i biale znaki.
  Szczegoly techniczne i historia instalacji sa w `migration-data.md`.
- Nie uruchamiano buildu ani testow, nie publikowano zmian i nie zmieniano
  indeksu Gita. Pozostale przygotowane wczesniej zmiany M06 zachowano.
- M06 CZEKA NA REVIEW czesci lokalnej; caly krok nie jest jeszcze WYKONANE.
- Nastepne dzialanie: osobne zatwierdzenie wyniku przez uzytkownika,
  a potem kontrola paneli uslug w trybie A.

### 2026-12-01 - M06, rozszerzenie o przypiecie Node

- Uzytkownik poinformowal o instalacji Node przez fnm i polecil dodanie
  zaproponowanego pliku przypiecia slowami "Please do this".
- Asystent dodal lokalny plik; szczegoly wersji i zakres zmiany zapisano
  w `migration-data.md`. Nie zmieniano profilu PowerShell, wymagan engines,
  zaleznosci ani konfiguracji CI.
- M06 nadal CZEKA NA REVIEW. Polecenie dodania pliku nie jest zatwierdzeniem
  wyniku calej lokalnej czesci M06.
- Nie uruchamiano buildu ani testow, niczego nie publikowano.

### 2026-12-01 - M06, aktualizacja sitemap i wymagan Node

- Uzytkownik zatwierdzil przedstawiony plan rozszerzenia slowami "Please do this".
- Asystent zaktualizowal zaleznosc, minimum Node, README i lockfile zgodnie
  z planem; szczegoly wersji i wymagan zapisano w `migration-data.md`.
- Zachowano plik przypiecia fnm uzytkownika, konfiguracje integracji oraz
  publiczne adresy lockfile z sumami integralnosci. Nie zmieniano stagingu.
- Sprawdzono skladnie konfiguracji, drzewo zaleznosci oraz diff i biale znaki.
- Nie uruchamiano buildu ani testow i nie publikowano zmian.
- M06 nadal CZEKA NA REVIEW calosci czesci lokalnej; aprobata planu nie jest
  zatwierdzeniem wyniku. Potem pozostaja panele Formspark i Cloudinary.

### 2026-12-01 - M06, zatwierdzenie czesci lokalnej i przejscie do paneli uslug

- Uzytkownik zatwierdzil wynik calej czesci lokalnej M06 slowem "Zatwierdzam".
- Zamknieto czesc B: SEO, README, przypiecie Node oraz aktualizacje zaleznosci
  i wymagan. Stan techniczny i identyfikatory uslug zapisano w `migration-data.md`.
- Nie zamknieto calego M06: kontrole paneli Formspark i Cloudinary pozostaja
  do wykonania przez uzytkownika w trybie A.
- Nastepne dzialanie: odczyt Allowed domains w Formspark, bez zmiany ustawien
  i bez wysylania formularza. Dopiero po relacji uzytkownika zapisujemy wynik.
- Nie uruchamiano buildu, testow ani deploymentu.

### 2026-12-01 - M06, kontrola Formspark zakonczona

- Wykonawca: A - uzytkownik; przekazal aktualny tryb przyjmowania formularzy
  i stan listy domen. Szczegoly zapisano w `migration-data.md`.
- Ustawienie nie blokuje domeny produkcyjnej, wiec nie wymaga zmiany
  w ramach migracji. Oznaczono kontrole Formspark jako wykonana.
- Nastepne dzialanie: odczyt trybu i ograniczen presetu Cloudinary.
  Nie wysylano formularza ani nie wykonywano uploadu.
- Zauwazono pozniejsze aktualizacje zaleznosci uzytkownika i powrot firmowych
  adresow w lockfile. Zachowano jego zmiany; zapisano kontrole do uzgodnienia
  przed konfiguracja CI. Nie uruchamiano buildu ani testow.

### 2026-12-01 - M06 zakonczony w zakresie odczytu konfiguracji, plan M07

- Wykonawca: A - uzytkownik; podal tryb presetu Cloudinary i zakres
  informacji widocznych w panelu. Szczegoly zapisano w `migration-data.md`.
- Nie uznano przyblizonego limitu ani niewidocznych ustawien za potwierdzone
  wartosci. Dalsza kontrola integracji pozostaje do wykonania w M10.
- M06 oznaczono jako WYKONANE w zakresie zatwierdzonych zmian lokalnych
  i kontroli widocznych ustawien paneli; nie wykonywano rzeczywistych wysylek.
- Asystent przygotowal plan M07; CZEKA NA ZGODE NA PLAN obejmujacy instalacje
  zaleznosci, build i lokalny preview. Niczego z tego planu jeszcze nie uruchomiono.

### 2026-12-01 - przerwa do kolejnej sesji

- Uzytkownik poprosil o zakonczenie pracy na dzis i wznowienie migracji jutro
  w nowej sesji.
- Zapisano punkt wznowienia i zasady kontynuacji bez powtarzania wykonanych
  krokow. Dane techniczne i plan M07 pozostaja w `migration-data.md`.
- M07 nadal CZEKA NA ZGODE NA PLAN; nie uruchamiano instalacji, buildu,
  preview, testow ani publikacji w ramach M07.
- Nastepne dzialanie w nowej sesji: odczyt dokumentow, przypomnienie planu
  M07 i uzyskanie zgody uzytkownika przed jego wykonaniem.

### 2026-12-02 - M07, wykonanie zatwierdzonego planu i oczekiwanie na review

- Wykonawca: B - asystent. Uzytkownik zatwierdzil przedstawiony plan
  odpowiedzia "Zatwierdzam plan M07", wraz z dostepem do npm, odtworzeniem
  `node_modules` i `dist/` oraz uruchomieniem lokalnego preview.
- Instalacja i build zakonczyly sie sukcesem. Odczytano wynikowe strony,
  zasoby, canonical, robots, sitemap i `.htaccess`; szczegoly oraz
  ostrzezenie npm zapisano w `migration-data.md`.
- Uruchomiono podglad i potwierdzono odpowiedz HTTP 200 strony glownej.
  Reczne sprawdzenie wygladu, dzialania nawigacji i zasobow w przegladarce
  pozostaje po stronie uzytkownika.
- M07 CZEKA NA REVIEW; zgoda na plan nie jest zatwierdzeniem wyniku.
- Nie zmieniano kodu aplikacji ani lockfile, nie uruchamiano testow,
  wysylek formularza, uploadow, commita/pusha ani publikacji.
- Nastepne dzialanie: review i osobne zatwierdzenie wyniku przez uzytkownika;
  M08 nie zostal rozpoczety.

### 2026-12-02 - M07 zatwierdzony, przygotowanie M08

- Wykonawca M07: B - asystent; uzytkownik osobno zatwierdzil wynik slowem
  "Zatwierdzam" po przekazaniu podgladu i prosbie o reczne review.
  Nie przekazal szczegolowej relacji z poszczegolnych kontroli.
- M07 oznaczono jako WYKONANE na podstawie zatwierdzenia uzytkownika.
- Przedstawiono pierwszy etap M08 w trybie A: odczyt aktualnego wolnego
  miejsca i zawartosci `domains/nulocake.pl`, bez zmian na hostingu.
- Nie potwierdzono utworzenia katalogu przygotowawczego ani transferu.
  Nie zmieniano WordPressa, DNS, poczty ani certyfikatow.
- Nastepne dzialanie: uzytkownik przekazuje wynik odczytu; dopiero potem
  ustalamy utworzenie katalogu przygotowawczego i wgranie zawartosci `dist/`.

### 2026-12-02 - M08, potwierdzenie miejsca i katalogu domeny

- Wykonawca: A - uzytkownik; przekazal zrzut Menedzera Plikow dla
  `domains/nulocake.pl` i ponownie podal wykorzystanie dysku oraz liczbe
  plikow, zgodne z zapisanymi danymi poprzedniej sesji.
- Miejsca wystarcza na build obok istniejacego WordPressa; dane techniczne
  i proponowana sciezke katalogu zapisano w `migration-data.md`.
- M08 pozostaje W TOKU. Utworzenie katalogu i transfer nie sa potwierdzone.
- Nastepne dzialanie: uzytkownik tworzy pusty `astro-next-20261202`
  obok `public_html` i potwierdza wynik, bez wgrywania plikow, zmiany nazw
  istniejacych katalogow ani przelaczania strony.

### 2026-12-02 - M08, katalog przygotowawczy utworzony

- Wykonawca: A - uzytkownik; potwierdzil utworzenie wskazanego katalogu
  slowami "Utworzylem katalog". Sciezke zapisano w `migration-data.md`.
- M08 pozostaje W TOKU; nie potwierdzono transferu ani przelaczenia strony.
- Nastepne dzialanie: zgoda uzytkownika na pomocnicza czynnosc w trybie B - utworzenie
  lokalnego ZIP poza repozytorium z zawartoscia `dist/` bez dodatkowego
  poziomu katalogu, wraz z `.htaccess`, i odczyt listy plikow archiwum.
- Asystent nie utworzyl jeszcze ZIP; wyslanie i rozpakowanie na hostingu
  pozostaja po stronie uzytkownika po sprawdzeniu lokalnego archiwum.

### 2026-12-02 - M08, lokalne archiwum przygotowane do review

- Uzytkownik zatwierdzil plan slowami "Zatwierdzam przygotowanie ZIP".
  Wykonawca pomocniczej czynnosci: B - asystent.
- Potwierdzono produkcyjna komende `astro build` i brak znalezionych
  znacznikow serwera developerskiego w wynikowym HTML/JS.
- Utworzono nowe archiwum poza repozytorium, bez nadpisywania istniejacych
  plikow i bez ponownego buildu. Sprawdzono 167 wpisow ZIP, rozmiary
  i zgodnosc SHA-256 kazdego pliku z `dist/`, obecnosc `.htaccess`
  i `index.html` na glownym poziomie oraz brak dodatkowego katalogu `dist/`.
- Dane archiwum zapisano w `migration-data.md`. Przygotowanie ZIP
  CZEKA NA REVIEW; uzytkownik nie zatwierdzil jeszcze wyniku tej czynnosci.
- M08 pozostaje W TOKU. Niczego nie wysylano ani nie rozpakowywano na hostingu;
  nie uruchamiano testow, nie zmieniano WordPressa ani ustawien uslug.
- Nastepne dzialanie: uzytkownik otwiera ZIP, sprawdza strukture i zatwierdza
  wynik. Dopiero potem przechodzimy do recznego transferu.

### 2026-12-02 - M08, lokalne archiwum zatwierdzone

- Uzytkownik zatwierdzil wynik przygotowania ZIP slowem "Potwierdzam"
  po prosbie o otwarcie i sprawdzenie struktury archiwum.
- Pomocnicza czynnosc w trybie B zakonczona i zatwierdzona.
  M08 nadal W TOKU; transfer i rozpakowanie nie sa potwierdzone.
- Nastepne dzialanie, wykonawca A - uzytkownik: upload wskazanego ZIP
  przez Menedzer Plikow do `domains/nulocake.pl/astro-next-20261202`
  i potwierdzenie transferu. Jeszcze bez rozpakowywania i przelaczania strony.

### 2026-12-02 - przerwa przed uploadem M08

- Uzytkownik polecil zapisac postep sesji i zapowiedzial wykonanie uploadu jutro.
- M07 zakonczony i zatwierdzony. W M08 potwierdzono miejsce i utworzenie
  katalogu przygotowawczego; lokalny produkcyjny ZIP przygotowano,
  sprawdzono i zatwierdzono po review.
- M08 pozostaje W TOKU. Upload i rozpakowanie nie zostaly wykonane wedlug
  dotychczasowej relacji; nie przelaczono strony, WordPress pozostaje aktywny.
- Zapisano punkt wznowienia: sprawdzic istnienie i SHA-256 archiwum w Temp,
  potem uzytkownik przesyla je do istniejacego `astro-next-20261202`
  i potwierdza zakonczenie transferu, na razie bez rozpakowywania.
- Przy zapisie sesji lokalny preview nadal nasluchiwal na `127.0.0.1:4322`.
  Nie jest potrzebny do uploadu; nie gwarantujemy jego dzialania po przerwie.
- Nie wykonywano kolejnego buildu, testow, uploadu, commita ani pusha.
  Zmiany obu plikow migracji pozostaja lokalne. Podczas zapisu sesji
  zaobserwowano staging wykonany poza asystentem: `migration-data.md`
  ma status `M `, a `migration-progress.md` status `MM`.
  Asystent nie zmienial indeksu; ostatnie dopiski postepu sa poza stagingiem.

### 2026-12-05 - wznowienie przed uploadem M08

- Uzytkownik poprosil o kontynuacje migracji.
- Wykonawca kontroli lokalnej: B - asystent; odczytano punkt wznowienia,
  dane archiwum i instrukcje transferu. Poczatkowy `git status --short` byl pusty.
- ZIP nadal istnieje, ma 38 589 702 bajty; SHA-256 jest zgodny z zapisanym
  w `migration-data.md`. Nie wykonywano ponownego buildu ani tworzenia ZIP.
- M08 pozostaje W TOKU. Brak nowego potwierdzenia transferu lub rozpakowania;
  nie wykonywano polaczen z hostingiem ani zmian aktywnej strony.
- Nastepne dzialanie, wykonawca A - uzytkownik: wgranie zatwierdzonego ZIP
  przez Menedzer Plikow do istniejacego `domains/nulocake.pl/astro-next-20261202`
  i potwierdzenie zakonczenia transferu. Jeszcze bez rozpakowywania.

### 2026-12-05 - M08, upload ZIP zakonczony

- Wykonawca: A - uzytkownik; potwierdzil zakonczenie transferu ZIP do
  wskazanego katalogu przygotowawczego slowami "zakonczony bez bledow".
- Zapisano potwierdzenie uploadu. Rozmiaru ani SHA-256 pliku na serwerze
  nie zweryfikowano niezaleznie; rozpakowanie i struktura nie sa potwierdzone.
- M08 pozostaje W TOKU. Nie przelaczono aktywnej strony.
- Nastepne dzialanie: uzytkownik rozpakowuje ZIP bezposrednio do
  `domains/nulocake.pl/astro-next-20261202`, bez dodatkowego podkatalogu,
  i sprawdza obecnosc `index.html`, `.htaccess`, `_astro/` i katalogow podstron.
  `public_html` i `private_html` pozostaja bez zmian.

### 2026-12-05 - M08 zakonczony, przygotowanie M09

- Wykonawca: A - uzytkownik; potwierdzil rozpakowanie i zgodnosc wskazanej
  struktury slowami "potwierdzam ze wszystko sie zgadza".
- M08 oznaczono jako WYKONANE na podstawie relacji uzytkownika.
  Nie wykonywano niezaleznej kontroli plikow serwera ani HTTP.
- M09 rozpoczety tylko w zakresie przygotowan. Nastepne dzialanie:
  potwierdzenie dostepnosci lokalnego backupu poza WWW i repozytorium oraz
  ocena zmian WordPressa od 2026-12-01 05:32. Nie wracamy do pelnej kontroli
  kopii pominietej na zyczenie uzytkownika w M03.
- Przed przelaczeniem trzeba tez przeniesc ZIP poza przyszly katalog WWW,
  sprawdzic cache, `.well-known`, katalogi HTTP/HTTPS i plan powrotu.
  Nie potwierdzono usuniecia ani przeniesienia archiwum z katalogu przygotowawczego.
- Nie uzyskano jeszcze zgody na zamiane katalogow; aktywna strona pozostaje
  bez zmian. Nie zmieniano DNS, poczty ani certyfikatow.

### 2026-12-05 - M09, gotowosc backupu potwierdzona

- Wykonawca: A - uzytkownik; na pytania o dostepnosc kopii poza repozytorium
  i zmiany WordPressa od punktu kopii odpowiedzial "tak wszystko jest w porzadku".
- Przyjeto gotowosc istniejacego backupu na podstawie deklaracji uzytkownika,
  bez osobnej relacji o zmianach WordPressa i bez technicznej weryfikacji.
  Nie wracano do pelnej kontroli kopii pominietej w M03.
- M09 pozostaje W TOKU; nie udzielono zgody na przelaczenie strony.
- Nastepne dzialanie: uzytkownik przenosi jedynie ZIP z
  `domains/nulocake.pl/astro-next-20261202` do `domains/nulocake.pl`,
  bez nadpisywania istniejacych plikow. Rozpakowane pliki strony,
  `public_html` i `private_html` pozostaja bez zmian.

### 2026-12-05 - M09, ZIP przeniesiony poza przyszly katalog WWW

- Wykonawca: A - uzytkownik; potwierdzil przeniesienie ZIP slowem "done".
- Archiwum znajduje sie wedlug relacji w `domains/nulocake.pl`, poza
  `astro-next-20261202`; nie polecano usuwania ani nadpisywania plikow.
- M09 pozostaje W TOKU; brak zgody na zamiane katalogow.
- Nastepne dzialanie: uzytkownik odczytuje aktywne wtyczki cache w WordPressie
  i podaje ich nazwy lub informuje o ich braku. Na razie bez czyszczenia cache,
  wylaczania wtyczek ani zmian w aktywnej stronie.

### 2026-12-05 - M09, wtyczka LiteSpeed Cache nieaktywna

- Wykonawca: A - uzytkownik; przekazal, ze LiteSpeed jest zainstalowany,
  ale nieaktywowany. Nie polecano aktywowania ani zmiany ustawien wtyczki.
- Zapisano stan wtyczki; nie utozsamiamy go z potwierdzeniem braku
  niezaleznego cache serwerowego ani innych mechanizmow cache.
- M09 pozostaje W TOKU, bez zgody na zamiane katalogow.
- Nastepne dzialanie: uzytkownik odczytuje, czy w obecnym `public_html`
  istnieje `.well-known`, i ewentualnie podaje nazwy jego bezposrednich
  podkatalogow. Bez zawartosci plikow, kopiowania ani usuwania.

### 2026-12-05 - M09, brak `.well-known` w obecnym katalogu strony

- Wykonawca: A - uzytkownik; na prosbe o sprawdzenie obecnego `public_html`
  przy widocznych plikach ukrytych odpowiedzial, ze taki katalog nie istnieje.
- Nie wskazano plikow `.well-known` do przeniesienia. Brak katalogu nie jest
  sam w sobie bledem i nie potwierdza sposobu obslugi ACME przez hosting.
- M09 pozostaje W TOKU; bez zgody na zamiane katalogow i bez zmian certyfikatu.
- Nastepne dzialanie: odczyt dostepnych opcji/statusu LiteSpeed/LSCache
  dla `nulocake.pl` w panelu Hostido, bez przelaczania ustawien i purge.

### 2026-12-05 - M09, brak opcji zarzadzania cache w panelu

- Wykonawca: A - uzytkownik; poinformowal, ze w panelu nie ma wskazanych
  opcji LiteSpeed/LSCache/Cache. Nie zmieniano ustawien ani nie wykonywano purge.
- Zakonczono odczyt dostepnych opcji; brak pozycji w panelu nie potwierdza
  wylaczenia cache serwerowego. Wtyczka WordPressa pozostaje nieaktywna.
  Ewentualna stara tresc po przelaczeniu wymaga sprawdzenia w M10,
  a w razie potrzeby wyjasnienia z Hostido.
- M09 pozostaje W TOKU. Nastepne dzialanie: ponowne potwierdzenie zwyklego
  folderu `public_html`, dowiazania `private_html` do tego samego `public_html`,
  obok polozonego `astro-next-20261202` oraz braku zajetej nazwy
  `wordpress-backup-20261205`. Na razie bez zmiany nazw i przelaczania strony.

### 2026-12-05 - M09, katalogi potwierdzone, plan przelaczenia

- Wykonawca kontroli: A - uzytkownik; potwierdzil wszystkie cztery punkty:
  zwykly folder `public_html`, dowiazanie `private_html` do niego,
  sasiedni `astro-next-20261202` oraz wolna nazwe `wordpress-backup-20261205`.
- Przedstawiono plan dwoch zmian nazw i rollbacku zgodny z sekcja 4.2;
  sciezki i postepowanie awaryjne zapisano w `migration-data.md`.
- M09 CZEKA NA ZGODE NA PLAN. Potwierdzenie kontroli katalogow nie stanowi
  zgody na publikacje. Nie potwierdzono wykonania zadnej zmiany nazwy.
- Nastepne dzialanie: uzytkownik osobno zatwierdza przelaczenie; dopiero
  potem wykonuje obie zmiany nazw w jednym krotkim oknie.

### 2026-12-05 - M09, zgoda na przelaczenie

- Uzytkownik odpowiedzial "tak" na osobne pytanie o zatwierdzenie planu
  przelaczenia i powrotu awaryjnego.
- M09 W TOKU; zgoda nie potwierdza wykonania zadnej zmiany nazwy.
- Nastepne dzialanie, wykonawca A - uzytkownik: w `domains/nulocake.pl`
  zmienia `public_html` na `wordpress-backup-20261205`, po czym od razu
  `astro-next-20261202` na `public_html`. Jesli druga zmiana zawiedzie,
  natychmiast przywraca `wordpress-backup-20261205` do `public_html`.
- Nie polecono zmian `private_html`, DNS, poczty, certyfikatow ani bazy.
  Oczekujemy na potwierdzenie wyniku obu operacji.

### 2026-12-05 - M09, przelaczenie potwierdzone

- Wykonawca: A - uzytkownik; po instrukcji wykonania obu zmian nazw i otwarcia
  `https://nulocake.pl` w oknie prywatnym odpowiedzial "wszystko dziala".
- Przyjeto potwierdzenie wykonania zamiany i dzialania nowej strony na podstawie
  tej relacji. Nie wykonano niezaleznych zapytan HTTP ani pelnej kontroli M10.
- M09 pozostaje W TOKU tylko w zakresie kontroli izolacji starej instalacji.
- Nastepne dzialanie: uzytkownik sprawdza, czy `private_html` prowadzi do nowego
  `public_html`, a `wordpress-backup-20261205` nie jest katalogiem zadnej
  domeny/subdomeny ani celem publicznego dowiazania. Bez zmian konfiguracji.

### 2026-12-05 - M09, odczyt panelu domen po przelaczeniu

- Wykonawca: A - uzytkownik; panel domeny pokazuje 0 subdomen, bez informacji
  o katalogach glownych. Nie zmieniano konfiguracji.
- Brak subdomen nie potwierdza celu dowiazania HTTPS ani wszystkich mozliwych
  mapowan domen/aliasow. Kontrola izolacji nadal nie jest zamknieta.
- Nastepne dzialanie: w Menedzerze Plikow otworzyc `private_html`, sprawdzic
  cel/sciezke i widoczna strukture Astro zamiast WordPressa.

### 2026-12-05 - M09, nowa struktura przez private_html

- Wykonawca: A - uzytkownik; po otwarciu `private_html` potwierdzil nowa
  strukture. Zapisano potwierdzenie, ze dowiazanie nie pokazuje WordPressa.
- Nie uznano tego za pelna kontrole wszystkich domen/aliasow do backupu.
- Nastepne dzialanie: zgoda na pomocnicza kontrole HTTP/HTTPS tylko do odczytu
  przez asystenta, opisana w `migration-data.md`. Jeszcze jej nie wykonano.
- M09 CZEKA NA ZGODE NA PLAN kontroli sieciowej; zgoda na przelaczenie
  nie obejmuje tej operacji. Formularz, uploady i konfiguracja pozostaja nietkniete.

### 2026-12-05 - M09, kontrola HTTP wykonana po zgodzie

- Uzytkownik osobno zatwierdzil opisany plan i dostep do obu hostow odpowiedzia
  "Tak". Wykonawca: B - asystent, wylacznie GET, bez zmian na serwerze.
- W godzinach 13:31-13:32 +01:00 sprawdzono wskazane strony, lancuchy
  przekierowan, pliki SEO i trzy adresy 404. Wyniki zgodne z oczekiwaniem;
  szczegoly, roznice kodow przekierowan i ograniczenia w `migration-data.md`.
- Piec publicznych HTML oraz robots i obie mapy XML sa bajtowo zgodne
  z zatwierdzonym ZIP wedlug SHA-256. Nie stwierdzono starego HTML WordPressa
  w tych odpowiedziach; nie oznacza to braku cache serwerowego.
- Nie wykonywano formularzy, uploadow, operacji pocztowych, Playwright/E2E,
  zmian regul, commita ani pusha. HTTPS odczytano bez wylaczania weryfikacji TLS.
- M09 CZEKA NA REVIEW wyniku pomocniczej kontroli HTTP. Pelna izolacja backupu
  przez wszystkie mapowania/aliasy nadal nie jest potwierdzona.
- Nastepne dzialanie: uzytkownik zapoznaje sie z wynikiem i osobno go zatwierdza.
  Pelna kontrola produkcji M10 pozostaje niezamknieta; nie wykonywac M11.

### 2026-12-05 - M09, wynik HTTP zatwierdzony, izolacja backupu

- Uzytkownik zatwierdzil wynik ograniczonej kontroli HTTP odpowiedzia
  "zatwierdzamn". Pomocnicza czynnosc w trybie B zakonczona po review.
- M09 pozostaje W TOKU. Nie uznano zatwierdzenia wyniku HTTP za niezalezny
  dowod izolacji wszystkich mozliwych mapowan starej instalacji.
- Nastepne dzialanie, wykonawca A - uzytkownik: utworzenie nowego
  `migration-backups-20261205` w katalogu glownym konta, obok `domains`,
  poza WWW, i przeniesienie tam jedynie `wordpress-backup-20261205`.
  Przy konflikcie nazw lub odmowie panelu zatrzymac sie, bez nadpisywania.
- Przeniesienia nie potwierdzono. Nowy `public_html`, `private_html`
  i baza WordPressa pozostaja bez zmian. Plan powrotu uwzglednia przeniesienie
  kopii z nowej lokalizacji dopiero po potwierdzeniu tej operacji.

### 2026-12-05 - M09 zakonczony, rozpoczecie M10

- Wykonawca: A - uzytkownik; potwierdzil przeniesienie starego katalogu
  WordPressa poza `domains` i katalogi WWW slowem "zakonczone".
- Biezaca lokalizacja kopii na koncie:
  `migration-backups-20261205/wordpress-backup-20261205`.
  Zaktualizowano plan powrotu w `migration-data.md`; niczego nie kasowano.
- M09 oznaczono jako WYKONANE na podstawie relacji uzytkownika i zatwierdzonej
  kontroli HTTP. Nie wykonywano niezaleznego audytu wszystkich mapowan hostingu.
- M10 W TOKU. Wykorzystujemy wykonana kontrole HTTP/SEO/404, bez powtarzania.
- Nastepne dzialanie, wykonawca A - uzytkownik: reczny przeglad produkcji
  na komputerze i telefonie, bez wysylania formularza i uploadow.
  Integracje, panel certyfikatu i poczta pozostaja do osobnych kontroli.

### 2026-12-05 - M10, reczny przeglad produkcji potwierdzony

- Wykonawca: A - uzytkownik; po prosbie o przeglad publicznych stron,
  odswiezania, menu, obrazow, fontow i galerii na komputerze i telefonie
  odpowiedzial "Wszystko dziala". Nie zglosil problemow.
- Zapisano potwierdzenie przegladu; nie oznacza ono wykonania proby formularza,
  uploadu ani poczty. M10 pozostaje W TOKU.
- Nastepne dzialanie: odczyt aktualnej waznosci i automatycznego odnawiania
  certyfikatu w panelu Hostido, bez zmian ustawien i wystawiania nowego SSL.
  HTTPS obu nazw juz przeszedl kontrole TLS podczas odczytow HTTP.

### 2026-12-05 - M10, certyfikat wazny, ostrzezenie ACME

- Wykonawca: A - uzytkownik; potwierdzil waznosc certyfikatu i przekazal
  komunikat o wylaczonym systemie ACME oraz mozliwosci wlaczenia
  automatycznego zarzadzania certyfikatami TLS.
- Nie uznano automatycznego odnawiania za potwierdzone. Wczesniejszy odczyt
  z 2026-12-01 wymaga aktualizacji; nie wiadomo jeszcze, czy ostrzezenie
  dotyczy konta, konkretnej domeny czy innego zakresu zarzadzania.
- M10 pozostaje W TOKU. Nie wlaczano ACME, nie zmieniano DNS/certyfikatu,
  nie wykonywano nowych polaczen sieciowych ani testow.
- Nastepne dzialanie: uzytkownik przekazuje wycinek panelu z komunikatem,
  naglowkiem i przyciskami, bez kluczy/sekretow, oraz date wygasniecia
  i wystawce certyfikatu. Dopiero na tej podstawie ustalamy dalszy plan.

### 2026-12-05 - M10, zrzuty zarzadzania certyfikatami i ACME

- Wykonawca: A - uzytkownik; przekazal dwa zrzuty dla wybranej domeny nulocake.pl.
- Lista pokazuje wazny certyfikat obejmujacy mail, domene i www, wygasajacy
  wedlug panelu za 3 miesiace, z trybem odnawiania "Automatyczny".
  Jednoczesnie widoczne jest ostrzezenie o wylaczonym systemie ACME.
- W ustawieniach "Wlacz ACME" jest odznaczone, a preferowanie wildcard
  zaznaczone. Nie zmieniano ustawien ani nie klikano wystawiania certyfikatu.
- Nie potwierdzono, ktory mechanizm odnawia istniejacy certyfikat ani
  czy biezaca konfiguracja zapewni kolejne odnowienie. M10 nadal W TOKU.
- Nastepne dzialanie: odczyt daty i wyniku ostatniego wpisu "Historia odnawiania"
  lub potwierdzenie pustej historii. Nie przesylac sekretow ani pelnych kluczy.

### 2026-12-05 - M10, historia odnawiania pusta

- Wykonawca: A - uzytkownik; potwierdzil pusta historie odnawiania.
- Brak wpisow nie potwierdza ani awarii odnawiania, ani jego dzialania.
  Na podstawie dostepnych ekranow nie mozna wskazac mechanizmu, ktory
  odnowi obecny certyfikat. Nie ma dostepu asystenta do konfiguracji hostingu.
- M10 pozostaje W TOKU; automatyczne odnawianie nie jest oznaczone jako
  potwierdzone. Nie wykonywano zadnych zmian SSL, DNS ani nowych polaczen.
- Nastepne dzialanie: uzytkownik pyta wsparcie Hostido o automatyczne
  odnawianie obecnego certyfikatu, rozbieznosc trybu "Automatyczny" z
  wylaczonym ACME i sposob ewentualnego wlaczenia bez zmiany zakresu nazw.
  Asystent nie wysylal wiadomosci do wsparcia.

### 2026-12-05 - M10, ACME odlozone decyzja uzytkownika

- Uzytkownik polecil odlozyc ten problem, wskazujac, ze obecny certyfikat
  jest wazny jeszcze 3 miesiace. Dokladnej daty wygasniecia nie odczytano.
- Przyjeto odroczenie, nie oznaczono automatycznego odnawiania jako sprawnego.
  Kwestia pozostaje jawnie otwarta do wyjasnienia z zapasem przed wygasnieciem.
  Nie ustawiano automatycznego przypomnienia.
- M10 pozostaje W TOKU; odroczenie nie blokuje kontroli poczty i integracji.
  Nie zmieniano SSL, ACME, wildcard ani DNS; nie wysylano wiadomosci do Hostido.
- Nastepne dzialanie: uzytkownik przekazuje, czy po przelaczeniu sprawdzono
  wysylanie i odbieranie poczty w domenie. Jesli nie korzystano z poczty,
  dopiero potem uzgodnimy ewentualna probe; asystent nie wysyla maili.

### 2026-12-05 - M10, poczta potwierdzona

- Wykonawca: A - uzytkownik; na pytanie o wysylanie i odbieranie poczty
  w domenie po przelaczeniu odpowiedzial "Dziala".
- Zapisano potwierdzenie na podstawie relacji; asystent nie wysylal maili,
  nie prosil o hasla ani nie odczytywal skrzynki.
- M10 pozostaje W TOKU. ACME odlozone zgodnie z decyzja uzytkownika;
  kontrola Formspark i Cloudinary nadal przed nami.
- Nastepne dzialanie: zgoda na pojedyncza reczna probe formularza przez
  uzytkownika na `/kontakt/`, bez zalacznikow, z neutralna trescia.
  Proba wysle rzeczywista wiadomosc i zuzyje limit Formspark.
  Upload nie jest objety ta propozycja. Zadnej wysylki jeszcze nie potwierdzono.

### 2026-12-05 - M10, rzeczywista proba formularza i zalacznika

- Wykonawca: A - uzytkownik; poinformowal "Wyslalem i dziala, zalacznik tez".
  Przyjeto potwierdzenie dzialania obu integracji na podstawie tej relacji;
  nie przekazano szczegolow pliku, komunikatow ani logow.
- Uzytkownik wykonal probe samodzielnie, rowniez z zalacznikiem. Asystent
  nie wysylal formularza i nie wykonywal uploadu; nie powtarzamy tej proby.
- Kontrole funkcjonalna Formspark/Cloudinary oznaczono jako potwierdzona.
  Udany upload nie weryfikuje dozwolonych formatow i dokladnego limitu
  rozmiaru po stronie presetu; te dane z M06 nadal nie sa potwierdzone.
- M10 pozostaje W TOKU. ACME odlozone wczesniejsza decyzja; ograniczen
  presetu nie odkladamy automatycznie na podstawie decyzji dotyczacej SSL.
- Nastepne dzialanie: uzytkownik wybiera, czy wyjasnic ograniczenia Cloudinary
  teraz, czy jawnie odlozyc je na pozniej i zamknac M10 w wykonanym zakresie.

### 2026-12-05 - M10 zakonczony z odroczeniami, plan M11

- Uzytkownik wybral "Odlozmy kontrole limitow", ze wskazaniem zamkniecia M10
  w wykonanym zakresie i przejscia do planu stalych przekierowan.
- M10 WYKONANE w zakresie HTTP/SEO/404, recznego przegladu, formularza,
  zalacznika i poczty. ACME oraz ograniczenia serwerowe Cloudinary pozostaja
  jawnie odlozone, nie sprawdzone ani rozwiazane.
- Asystent odczytal sekcje 3.2 i lokalny `.htaccess`, ktory nadal ma 302.
  Dotychczas nie sprawdzano zachowania query string; plan M11 obejmuje
  najpierw ten brakujacy odczyt po osobnej zgodzie na siec.
- M11 CZEKA NA ZGODE NA PLAN odczytu i lokalnej zmiany; szczegoly
  w `migration-data.md`. Nie zmieniano kodu serwera ani pliku `.htaccess`.
- Nastepne dzialanie: zgoda uzytkownika na przedstawiony plan. Potem wykonanie
  lokalnej czesci i review, bez automatycznej publikacji.

### 2026-12-05 - M11, lokalna czesc gotowa do review

- Uzytkownik po wyjasnieniu celu przekierowan zatwierdzil przedstawiony
  plan odpowiedzia "Ok, kontynuuj". Wykonawca: B - asystent.
- Wykonano tylko uzgodnione odczyty GET z `migration_check=1` dla trzech
  wariantow `/oferta/`. Sciezka i query pozostaly niezmienione w kazdym
  przeskoku; wszystkie lancuchy zakonczyly sie 200 na HTTPS bez www.
- W `public/.htaccess` zmieniono jedynie `R=302` na `R=301`.
  Sprawdzono diff i biale znaki; nie stwierdzono problemow.
- Nie wykonywano buildu, testow, wysylek, uploadow ani publikacji.
  Nie zmieniano `dist/`, ZIP, konfiguracji hostingu, DNS, SSL ani indeksu Gita.
- M11 CZEKA NA REVIEW lokalnej zmiany; nie oznaczono calego kroku jako WYKONANE.
- Nastepne dzialanie: uzytkownik osobno zatwierdza lokalny wynik. Dopiero
  potem uzgadniamy publikacje pliku i ponowna kontrole odpowiedzi serwera.

### 2026-12-05 - M11, lokalny wynik zatwierdzony, plan publikacji

- Uzytkownik zatwierdzil lokalna zmiane slowem "zatwierdzam".
- Lokalna czesc w trybie B zakonczona po review. M11 jako calosc nie jest
  jeszcze WYKONANE: publikacja i ponowna kontrola nadal przed nami.
- Przedstawiono plan recznej publikacji w trybie A: kopia obecnego pliku
  serwera poza WWW, a potem podmiana jedynie `.htaccess` w nowym `public_html`.
  Sciezki i sposob powrotu zapisano w `migration-data.md`.
- M11 CZEKA NA ZGODE NA PLAN publikacji. Asystent niczego nie wysylal,
  nie wykonywal kolejnych odczytow sieciowych ani nie zmienial indeksu Gita.
- Zauwazono staging `public/.htaccess` wykonany poza asystentem; zachowano go.
- Nastepne dzialanie: zgoda na plan publikacji. Dopiero potem uzytkownik
  wykonuje kopie i podmiane, a kolejny odczyt sieciowy uzgadniamy osobno.

### 2026-12-05 - M11, plan recznej publikacji zatwierdzony

- Uzytkownik osobno zatwierdzil plan publikacji odpowiedzia "tak".
- M11 W TOKU. Wykonawca: A - uzytkownik; najpierw kopia obecnego pliku
  serwera poza WWW, potem podmiana wylacznie `.htaccess` w `public_html`.
- Nie potwierdzono jeszcze kopii ani podmiany. Asystent niczego nie wysylal
  i nie wykonywal nowych polaczen sieciowych.
- Nastepne dzialanie: uzytkownik wykonuje zatwierdzony plan i przekazuje
  wynik. Ponowny odczyt HTTP po publikacji nadal wymaga osobnego uzgodnienia.

### 2026-12-05 - M11 zakonczony, przygotowanie M12

- Wykonawca: A - uzytkownik; poinformowal, ze skopiowal plik i strona
  poprawnie zwraca 301, oraz polecil kontynuacje.
- M11 oznaczono jako WYKONANE na podstawie potwierdzenia publikacji i kontroli
  uzytkownika. Nie podano szczegolow jego narzedzia ani lancucha odpowiedzi.
  Asystent nie wykonywal nowych polaczen HTTP ani uploadow.
- M12 W TOKU. Nastepne dzialanie: przygotowanie formularza konta FTP
  z zakresem Niestandardowym do nowego katalogu Astro. Przed zapisaniem
  uzytkownik przekazuje widoczna sciezke, bez hasla.
- Konto, logowanie i izolacja FTPS oraz znacznik katalogu nie sa jeszcze
  potwierdzone. Nie zmieniano GitHub, DNS, poczty ani SSL.

### 2026-12-05 - M12, wybor katalogu konta FTP sprawdzony

- Uzytkownik podal `/domains/nulocake.pl/public_html/`, a nastepnie przekazal
  zrzut formularza z zaznaczonym zakresem Niestandardowym i selektorem
  pokazujacym podkatalogi nowego Astro. Wybor odpowiada katalogowi nowej strony.
- Nie uznano tego za dowod faktycznego ograniczenia sesji FTPS; logowanie
  i brak dostepu poza katalog strony pozostaja do pozniejszej kontroli.
- Nastepne dzialanie: uzytkownik tworzy konto z pokazanym wyborem i podaje
  pelny login z panelu, bez hasla. Utworzenia konta jeszcze nie potwierdzono.

### 2026-12-05 - M12, konto FTP utworzone

- Uzytkownik przekazal login `nulocake-deploy@nulocake.pl` i sciezke
  `/home/host520023/domains/nulocake.pl/public_html` pokazana przez panel.
- Zapisano utworzenie konta i jego skonfigurowany zakres. Hasla nie podano.
  Nie uznano samej sciezki za potwierdzenie faktycznej izolacji sesji FTPS.
- Nastepne dzialanie: uzytkownik laczy sie lokalnym klientem FTP z wymaganym
  explicit TLS, port 21, tryb pasywny. Wylacznie lista katalogow i kontrola
  braku wyjscia poza katalog nowej strony; bez wysylek i usuwania plikow.
- Asystent nie wykonywal polaczen sieciowych. Logowania FTPS, weryfikacji
  certyfikatu i izolacji oraz znacznika wdrozeniowego jeszcze nie potwierdzono.

### 2026-12-05 - M12, polaczenie i izolacja potwierdzone

- Uzytkownik po instrukcji logowania z wymaganym explicit TLS i kontroli
  katalogu odpowiedzial, ze wszystko dziala i nie da sie wyjsc poza ten katalog.
- Przyjeto kontrole polaczenia i izolacji na podstawie relacji uzytkownika.
  Asystent nie logowal sie ani nie odczytywal hasla; nie przekazano logow TLS.
- M12 pozostaje W TOKU. Nastepne dzialanie: utworzenie przez uzytkownika
  pliku `.hostido-deploy-target` z jedna linia `nulocake.pl` w glownym
  katalogu nowego Astro (przez FTPS: `/`, przez panel: public_html domeny).
- Jesli plik juz istnieje, nie nadpisywac go bez sprawdzenia. Znacznik nie jest
  sekretem ani samodzielnym zabezpieczeniem; nie dodawac go do kopii WordPressa.

### 2026-12-05 - M12 zakonczony, przyspieszenie kolejnych krokow

- Uzytkownik potwierdzil utworzenie znacznika slowem "Stworzylem".
  M12 WYKONANE na podstawie jego relacji; asystent nie laczyl sie z serwerem.
- Uzytkownik poprosil o wiecej akcji w jednej wiadomosci i od razu kroki
  weryfikacji. Zapisano te preferencje, bez znoszenia zasad bezpieczenstwa.
- Odczyt lokalny: biezaca galaz `domain-migration`, ostatni commit
  `db1ee8b` ("Migration: M11"). Nie sprawdzano swiezego stanu zdalnego.
- Nastepny zbiorczy blok A: galaz `production` z migracyjnej wersji z 301
  i environment `hostido-production`, ograniczenie galezi oraz 2 zmienne
  i 2 sekrety. W razie braku regul ochrony zglosic ograniczenie, nie
  obchodzic go kopiowaniem sekretow na poziom repozytorium.
- Nie wykonywano operacji GitHub, pushow ani wdrozen. Wycofanie Pages
  i wylaczenie starego workflow wymagaja osobnej zgody na ten zakres.

### 2026-12-05 - M14 zakonczony, zgoda na wycofanie Pages

- Uzytkownik potwierdzil caly blok przygotowania GitHub i zgodzil sie na
  wylaczenie workflow Pages i wycofanie publikacji. Nie przekazywal sekretow.
- M14 WYKONANE na podstawie jego relacji; ograniczenie environment do
  `production` potwierdzone. Nie weryfikowano niezaleznie ustawien GitHub
  ani dodatkowej ochrony galezi/reviewerow poza opisanym blokiem.
- M13 W TOKU: nalezy wylaczyc stary workflow i wycofac stara publikacje,
  bez zmiany dzialajacej strony Hostido, galezi i domyslnej galezi repozytorium.
- M15 CZEKA NA ZGODE NA PLAN lokalnej korekty adresow lockfile i dodania
  recznego workflow zgodnie z `migration-data.md`. Bez buildu, testow i publikacji.
- Asystent wykonywal jedynie lokalne odczyty i aktualizacje dokumentacji;
  nie zmienial GitHub ani nie wykonywal polaczen sieciowych.

### 2026-12-05 - M15, lokalny wynik gotowy do review

- Uzytkownik odpowiedzial "Kontynuuj" na propozycje lokalnego bloku M15.
  Przyjeto zgode na opisany zakres, ale nie uznano jej za potwierdzenie
  wykonania oddzielnych operacji Pages. M13 nadal W TOKU.
- Na poczatku worktree byl czysty, galaz `domain-migration`, HEAD `4dde153`.
  Nie cofano pozniejszych commitow uzytkownika.
- Poprawiono tylko 41 adresow `resolved` w `package-lock.json`.
  Porownanie danych JSON z HEAD wykazalo identycznosc wszystkich pozostalych
  pol; 447 adresow wskazuje teraz `https://registry.npmjs.org`.
- Dodano `.github/workflows/deploy-hostido.yml`: reczny trigger i ograniczenie
  do `production`, Node z `.node-version`, build bez sekretow FTPS, chroniony
  job wdrozenia, TLS, kontrola znacznika, brak kasowania i identyfikator wersji.
- Parsowanie YAML i sprawdzenie skladni 6 skryptow przez `bash -n` poprawne.
  Sprawdzono statycznie istotne warunki i diff. Nie wykonywano skryptow workflow.
- Nie uruchamiano npm/installacji, buildu, testow ani polaczen sieciowych;
  nie wykonywano commita, pusha, publikacji ani logowania FTPS.
- M15 CZEKA NA REVIEW. Nastepny zbiorczy punkt: uzytkownik zatwierdza wynik
  i potwierdza stan Pages. Potem osobny plan M16 publikacji i pierwszego
  deploymentu; rzeczywiste pobieranie pakietow i transfer FTPS nadal niesprawdzone.

### 2026-12-05 - M13 i M15 zamkniete, plan M16

- Uzytkownik odpowiedzia "Potwierdzam oba" zatwierdzil wynik M15 i potwierdzil
  wylaczenie workflow Pages oraz wycofanie publikacji. M13 i M15 WYKONANE.
- Lokalny odczyt: uzytkownik przelaczyl galaz na `production`, workflow
  i lockfile sa w stagingu; HEAD nadal `4dde153`. Asystent zachowal indeks.
- Lokalny `origin/HEAD` wskazuje `origin/main`, bez nowego odczytu zdalnego.
  Przed publikacja workflow potwierdzic aktualna galaz domyslna w GitHub.
- Przedstawiono jeden zbiorczy plan M16, wykonawca A - uzytkownik:
  commit/push `production`, sam workflow na galaz domyslna, reczne
  uruchomienie `production`, sprawdzenie obu jobow, SHA i zachowanie artefaktu.
- M16 CZEKA NA ZGODE NA PLAN, poniewaz rzeczywisty deploy podmieni pliki
  dzialajacego Astro. Nie wykonywano commita, pusha, workflow ani polaczen.

### 2026-12-05 - M15, rozszerzenie o opcjonalne usuwanie

- Uzytkownik polecil zrobic plan i zaimplementowac deploy z opcjonalnym
  usuwaniem, domyslnie wylaczonym. To zgoda na lokalna implementacje,
  nie uruchomienie rzeczywistego kasowania na serwerze.
- Bazowe M15 jest juz w commicie uzytkownika `294eaaa` na `production`.
  Zachowano ten commit i poprawiony lockfile.
- Dodano input `delete_obsolete=false` i skrypt `.github/scripts/deploy-hostido.sh`.
  Upload poprzedza sprzatanie, `.hostido-deploy-target` oraz `.well-known`
  sa chronione, a identyfikator wersji jest zapisywany po ewentualnym kasowaniu.
- Tryb true usuwa wszystkie pozostalosci spoza buildu, rowniez reczne pliki
  i stare zasoby `_astro`, poza jawnymi wyjatkami. Logowany dry-run poprzedza
  rzeczywiste sprzatanie, bez pauzy na review.
- Kontrole HTTP wynikaja z artefaktu, zamiast stalej listy podstron.
  Zaktualizowano instrukcje, zasady bezpieczenstwa i plan M16.
- Dodano `tests/test_hostido_deploy.py`: lokalne fixture'y, prawdziwy silnik
  mirror lftp przez wrapper blokujacy polaczenia do serwera.
- Sprawdzono YAML, skladnie 7 skryptow Bash i AST Pythona oraz diff.
  Testow nie uruchamiano; lftp nie jest dostepny w obecnym terminalu.
- M15 CZEKA NA REVIEW rozszerzenia. Przed uruchomieniem trybu true potrzebne
  testy i aktualny backup poza WWW. Nie wykonywano polaczen sieciowych,
  instalacji, buildu, deploymentu ani operacji na GitHub.

### 2026-12-05 - M15, rozszerzenie zatwierdzone

- Uzytkownik zatwierdzil rozszerzenie odpowiedzia "Zatwierdzam".
- M15 WYKONANE po review; testy regresyjne nadal nieuruchomione.
  To nie jest zgoda na ich uruchomienie ani rzeczywiste kasowanie.
- Nastepny blok: zgoda na publikacje zmian i jedno reczne wdrozenie M16
  z `delete_obsolete=false`. Przed trybem true potrzebne testy i backup.

### 2026-12-05 - M16 zatwierdzony, instrukcja M16-M19

- Uzytkownik zatwierdzil publikacje zmian i jedno reczne wdrozenie bez
  kasowania oraz poprosil o cala instrukcje M16-M19 zapisana do pliku.
- Utworzono `M16-M19.md`: backup, publikacja `production`, YAML na galezi
  domyslnej, reczny run, kontrola HTTP/SHA, artefakty, warianty M18
  i zasady utrzymania/rollbacku M19, z weryfikacja i raportem koncowym.
- Lokalny odczyt: `production`, HEAD `379f306` zawiera rozszerzenie M15
  zacommitowane przez uzytkownika. Nie sprawdzano zdalnego stanu GitHub.
- M16 W TOKU, wykonawca A - uzytkownik. Nie oznaczono publikacji ani runa
  jako wykonanych. Testy, kasowanie i automatyczny push-trigger nie sa
  automatycznie zatwierdzone przez zgode na pierwszy deploy.
- W tym bloku asystent zmienil tylko dokumentacje, bez wykonywania
  commita, pusha, polaczen sieciowych, testow ani deploymentu.

### 2026-12-05 - M18 dodany od razu na prosbe uzytkownika

- Uzytkownik polecil dodac automatyczny start po pushu na `production`,
  zamiast wymagania dodatkowego recznego uruchamiania.
- Dodano trigger `push` na `production` i pozostawiono reczny start.
  `DELETE_OBSOLETE` moze byc true tylko dla `workflow_dispatch`
  z zaznaczonym inputem; push nigdy nie uruchamia kasowania.
- Zaktualizowano `M16-M19.md` i instrukcje techniczna: juz push publikujacy
  ten YAML uruchomi deployment. Nie wykonywac drugiego recznego runa.
- M18 W TOKU: konfiguracja przygotowana lokalnie, wynik publikacji i runa
  nadal niepotwierdzony. Asystent nie wykonuje commita, pusha ani workflow.
- Nie zmieniano skryptu FTPS, filtrow ochronnych, sekretow ani stagingu.
  Niepowiazany nowy plik zadania GSC pozostawiono bez zmian.
- Statycznie sprawdzono YAML, zgodnosc 3 przykladow YAML z kodem,
  skladnie 10 blokow/skryptow Bash i 7 przykladow PowerShell oraz diff.
  Nie wykonywano testow ani zadnych polecen deploymentu.
