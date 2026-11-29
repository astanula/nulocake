# Plan B (odrzucony): przepiecie nulocake.pl na GitHub Pages

Data przygotowania i odczytu publicznego DNS: 2026-11-29.

**Status: Plan B - odrzucony. Nie realizowac ponizszej procedury.**
Wybrany Plan A to statyczny hosting na Hostido:
[obowiazujaca instrukcja wdrozenia](./instrukcja-wdrozenia-hostido.md).
Ten dokument zachowano jako material archiwalny, nie plan rownoleglego wdrozenia.
Ewentualny powrot do Planu B wymaga nowej decyzji wlasciciela i ponownej
weryfikacji instrukcji, konfiguracji oraz aktualnych warunkow GitHub.

Zakres: czynnosci wykonywane przez wlasciciela domeny i repozytorium.
[Specyfikacja projektu](./spec-migracji-nulocake-pl.md) opisuje obecnie Plan A.
Zadne ustawienia kont ani rekordy DNS nie zostaly zmienione podczas
przygotowywania tych dokumentow.

Publikujemy wylacznie strony i zasoby nowego projektu, bez zgodnosci
z adresami, tresciami i mediami WordPressa. Sciezki nieobecne w nowym projekcie
maja zwracac 404, nie przekierowywac na nowe podstrony ani strone glowna.
Kopie zapasowe i powrot awaryjny sluza tylko bezpieczenstwu operacji;
nie sa wymaganiem utrzymywania starej strony w docelowym serwisie.

## 1. Historyczny warunek Planu B: zgodnosc z regulaminem

GitHub Pages nie jest dozwolonym darmowym hostingiem do prowadzenia biznesu
online, e-commerce i stron nastawionych przede wszystkim na ulatwianie
transakcji handlowych. Strona pracowni z oferta i zapytaniami o zamowienia
moze podlegac temu ograniczeniu, mimo braku koszyka czy platnosci online.

Przy ewentualnym ponownym rozpatrywaniu Planu B wymagane byloby potwierdzenie
[GitHub Support](https://support.github.com/) dla tego konkretnego zastosowania.
Samo potwierdzenie nie zmienia decyzji o wyborze Planu A.
Wybrane rozwiazanie to statyczna publikacja `dist/` na Hostido, bez WordPressa,
zgodnie z [instrukcja Planu A](./instrukcja-wdrozenia-hostido.md).
Szczegoly i zrodla ograniczenia Pages sa w specyfikacji.

Dalsze kroki opisuja odrzucony wariant i nie sa aktualna lista zadan.

## 2. Co zmieniasz, a czego nie

Zmienia sie serwer obslugujacy strone WWW. Nie przenosisz domeny do GitHub.

- Domena moze pozostac u dotychczasowego rejestratora.
- Pozostawiasz obecne serwery nazw DNS Hostido; nie zmieniasz delegacji NS.
- Edytujesz rekordy strony WWW: domeny glownej i `www`.
- Poczta pozostaje na obecnym serwerze. GitHub Pages nie obsluguje skrzynek.
- Nie usuwasz WordPressa, plikow, bazy danych ani uslugi hostingowej.
- Nie ustawiasz przekierowania ramkowego ani przekierowania URL na `github.io`.
- Nie trzeba zmieniac nazwy repozytorium `nulocake` na `astanula.github.io`.

### 2.1. Stan odczytany przed przygotowaniem instrukcji

| Nazwa | Typ | Odczytana wartosc |
| --- | --- | --- |
| `nulocake.pl` | NS | `ns1.hostido.net.pl`, `ns2.hostido.net.pl`, `ns3.hostido.net.pl` |
| `nulocake.pl` | A | `185.110.51.187` |
| `www.nulocake.pl` | A | `185.110.51.187` |
| `nulocake.pl` | MX | priorytet `10`, serwer `mail.nulocake.pl` |
| `mail.nulocake.pl` | A | `185.110.51.187` |
| `nulocake.pl` | TXT / SPF | `v=spf1 a mx include:spf.hostido.pl -all` |
| `nulocake.pl`, `www.nulocake.pl` | AAAA | Brak odpowiedzi z rekordem AAAA w odczycie |
| `nulocake.pl` | CAA | Brak odpowiedzi z rekordem CAA w odczycie |

Odczyt z `ns1.hostido.net.pl` pokazal TTL `3600` dla wymienionych rekordow
A, MX i TXT. To migawka publicznych danych, a nie pelna kopia strefy DNS.
Nie obejmuje wszystkich subdomen, selektorow DKIM ani ustawien konta.
Przed migracja ponownie odczytaj wartosci i zachowaj aktualny eksport strefy.

**Nie zmieniaj wszystkich rekordow A na adresy GitHub.** W szczegolnosci
`mail.nulocake.pl` musi nadal prowadzic do serwera poczty, nie do Pages.
Obecny MX korzysta z osobnego rekordu `mail`, wiec sama zmiana A domeny
glownej nie powinna zmienic miejsca odbierania poczty.

SPF zawiera jednak mechanizm `a`, ktorego znaczenie zmieni sie razem z adresem
domeny glownej. Popros Hostido o potwierdzenie docelowego SPF dla uzywanego
sposobu wysylki. Nie wklejaj wymyslonej nowej polityki i nie tworz drugiego
rekordu zaczynajacego sie od `v=spf1`.

## 3. Przygotowanie przed oknem migracyjnym

### 3.1. Zrob kopie i zachowaj mozliwosc powrotu

1. W Hostido wykonaj i pobierz backup plikow WordPressa, `wp-content/uploads`,
   konfiguracji oraz bazy danych. Sam eksport tresci z panelu WordPressa
   nie jest pelna kopia strony.
2. Zapisz cala strefe DNS lub wykonaj czytelne zrzuty wszystkich rekordow:
   nazwa, typ, wartosc, priorytet i TTL.
3. Zapisz obecne ustawienia Pages i identyfikator dzialajacego wdrozenia.
4. Potwierdz dostep do panelu Hostido i kopii bez koniecznosci wejscia
   przez `nulocake.pl/wp-admin`. Po migracji ten adres trafi juz do GitHub.
5. Zachowaj stary hosting i dane przez uzgodniony okres, np. 7-14 dni po
   poprawnym uruchomieniu. Uslugi DNS i poczty moga wymagac go jeszcze dluzej.

Nie tworz automatycznie publicznej kopii WordPressa pod nowa subdomena.
Samo dodanie rekordu DNS nie zmieni adresow zapisanych w WordPressie.
Taka kopia wymaga osobnego przygotowania i ochrony przed indeksowaniem.

### 3.2. Sprawdz poczte i inne uslugi

- Zachowaj MX oraz A/AAAA i aliasy uzywane przez `mail`, SMTP, IMAP i webmail.
- Zachowaj TXT SPF, DKIM, DMARC, wpisy weryfikacyjne i rekordy SRV.
- Sprawdz aliasy CNAME uslug, np. `smtp`, `imap`, `ftp` i `autodiscover`.
  Jesli prowadza do domeny glownej, samo zachowanie aliasu nie wystarczy:
  z Hostido ustal niezalezne wskazanie na wlasciwy serwer uslugi.
- Jesli program pocztowy uzywa `nulocake.pl` jako serwera SMTP/IMAP,
  przed migracja ustaw nazwe serwera zalecana przez Hostido. Po przepieciu
  domena glowna nie bedzie juz adresem serwera pocztowego.
- Potwierdz z Hostido, ze certyfikat dla uzywanej nazwy serwera poczty
  nadal bedzie prawidlowo odnawiany po przeniesieniu strony WWW.
- Zachowaj sposob logowania do webmail niezalezny od sciezki na nowej stronie.

### 3.3. Obniz TTL i ustal okno

Jesli panel pozwala, zmniejsz TTL rekordow WWW domeny glownej i `www`
do `300` sekund. Po zmianie odczekaj co najmniej poprzedni TTL; przy
odczytanym `3600` jest to godzina. Najlepiej zrob to dzien przed migracja.
Obnizenie TTL nie usuwa odpowiedzi juz zapisanych w cudzych cache.

Zaplanuj okres malego ruchu. Migracja DNS i wydanie nowego certyfikatu
nie sa atomowe i ta procedura nie gwarantuje zerowej przerwy w HTTPS.

### 3.4. Przygotuj nowa wersje bez przedwczesnej publikacji

1. Wdroz zmiany opisane w specyfikacji na galezi roboczej: glownie
   `site`, `base`, konfiguracja adresow E2E i dokumentacja.
2. Potwierdz zakres tras i zasobow nowego projektu. Nie przygotowuj mapowania
   starych adresow, przekierowan ani importu tresci i mediow WordPressa.
3. Zbuduj i obejrzyj wersje lokalna, korzystajac z Node `>=22.12.0`:

```powershell
npm run build
npm run preview
```

4. Otworz adres podany przez `preview`, od glownego `/`, bez `/nulocake`.
   Sprawdz wejscie bezposrednio w podstrony, obrazy i nawigacje.
5. Nie publikuj jeszcze buildu z `base: '/'` pod starym adresem
   `astanula.github.io/nulocake/`; sciezki zasobow przestana do niego pasowac.

Jeszcze przed oknem migracyjnym dopusc `nulocake.pl` w Formspark, jesli
korzystasz z `Allowed domains`, i sprawdz ograniczenia Cloudinary.
Nie usuwaj potrzebnych dotychczasowych srodowisk podczas przygotowania.
Szczegoly i kontrole po uruchomieniu opisuje sekcja 6.2.

Testy E2E uruchamiaj tylko na wyrazna prosbe, zgodnie z `docs/testing.md`.
Lokalny podglad nie wymaga rzeczywistego wysylania formularza ani obrazow.

## 4. Zweryfikuj wlasnosc domeny, nie zmieniajac ruchu WWW

Ten etap mozna zrobic z wyprzedzeniem. Dodanie osobnego TXT nie przepina strony.

### 4.1. GitHub: ustawienia konta astanula

1. Zaloguj sie jako wlasciciel repozytorium `astanula/nulocake`.
2. Otworz ustawienia konta, nie repozytorium:
   [github.com/settings/pages](https://github.com/settings/pages).
3. W sekcji weryfikacji domen wybierz `Add a domain`.
4. Wpisz `nulocake.pl` i przejdz do instrukcji dodania TXT.
5. Skopiuj dokladna nazwe i wartosc wygenerowana przez GitHub.
   Dla konta `astanula` nazwa powinna miec postac:

```text
_github-pages-challenge-astanula.nulocake.pl
```

Wartosc jest indywidualnym kodem z panelu. Nie uzywaj przykladowego kodu
z innej instrukcji i nie dopisuj go do istniejacego SPF.

### 4.2. Hostido: dodaj osobny rekord TXT

1. Z panelu klienta Hostido wejdz do DirectAdmin obslugujacego domene.
2. Wybierz `nulocake.pl`.
3. Otworz `Domeny -> Zarzadzanie DNS` i wybierz dodanie rekordu.
4. Typ: `TXT`.
5. Nazwa: `_github-pages-challenge-astanula`, jesli panel sam dopisuje
   `.nulocake.pl`. Jezeli formularz wymaga pelnej nazwy DNS, podaj
   `_github-pages-challenge-astanula.nulocake.pl.`.
6. Wartosc: dokladny kod z GitHub; tryb czystego tekstu, jesli panel o to pyta.
7. Zapisz i sprawdz, czy wynikowa nazwa nie zawiera dwukrotnie `nulocake.pl`.

Strefa jest obecnie na serwerach Hostido. Jezeli przed migracja delegacja NS
ulegnie zmianie, edytuj rekordy u faktycznego operatora autorytatywnego DNS,
niekoniecznie w panelu rejestratora. Nie myl zarzadzania rekordami z funkcja
zmiany serwerow nazw DNS.

Sprawdz w PowerShell:

```powershell
Resolve-DnsName _github-pages-challenge-astanula.nulocake.pl -Type TXT
```

Wroc do ustawien konta GitHub i kliknij `Verify`, gdy odpowiedz zawiera kod.
Poczekaj na status zweryfikowanej domeny. Zachowaj ten TXT po migracji:
chroni przed przejeciem domeny w Pages i nie przeszkadza stronie ani poczcie.

### 4.3. GitHub: sprawdz istniejace Pages

1. Otworz [repozytorium](https://github.com/astanula/nulocake).
2. Przejdz do `Settings -> Pages`.
3. W `Build and deployment -> Source` wybierz lub pozostaw `GitHub Actions`.
4. Zachowaj istniejacy `.github/workflows/deploy.yml`; nie dodawaj drugiego
   workflow z szablonu i nie przelaczaj na `Deploy from a branch`.
5. Sprawdz uprawnienia i ewentualne zatwierdzanie srodowiska `github-pages`.
   Jezeli ma ograniczenia galezi, musi dopuszczac `githubpages`.
   Nie wylaczaj przy okazji wszystkich zabezpieczen srodowiska.

Automatyczny trigger to push do `githubpages`. Podczas analizy lokalna galaz
nazywala sie `content`; commit tylko na niej nie opublikuje automatycznie strony.

## 5. Okno migracyjne: wykonaj w tej kolejnosci

### 5.1. Najpierw ustaw domene w GitHub

W `astanula/nulocake -> Settings -> Pages -> Custom domain` wpisz:

```text
nulocake.pl
```

Kliknij `Save`. Bez `https://`, `www`, koncowego `/` i bez `/nulocake`.
To jedna domena kanoniczna; nie wpisujesz w tym polu drugiej domeny dla www.

Na tym etapie kontrola DNS moze jeszcze pokazywac blad, bo publiczny adres
wskazuje WordPressa. Nie oznacza to, ze masz zmienic MX albo delegacje NS.
GitHub zaleca przypisac domene do Pages przed skierowaniem jej DNS na Pages.

W obecnym modelu GitHub Actions nie musisz dodawac `public/CNAME`.
GitHub nie tworzy wtedy commita z tym plikiem; plik nie steruje
przypisaniem domeny. Wazne jest zapisane ustawienie w panelu.

Od tej chwili stary adres `astanula.github.io/nulocake/` moze przekierowywac
na domene wlasna. Nie traktuj go jako niezaleznego srodowiska podgladowego.
WordPress na `nulocake.pl` nadal obsluguje ruch do czasu zmiany DNS.

### 5.2. Opublikuj przygotowany build dla glownego katalogu

1. Wprowadz przygotowane i sprawdzone zmiany na `githubpages` zgodnie
   z dotychczasowym sposobem pracy, np. przez przeglad i merge.
   Nie nadpisuj galezi na slepo i nie wysylaj samego katalogu `dist/`.
2. Otworz `Actions -> Deploy to GitHub Pages`.
3. Sprawdz, czy uruchomienie dotyczy wlasciwego commita i galezi.
4. Zaczekaj na sukces **obu** zadan: `build` oraz `deploy`.
5. Jesli uruchamiasz recznie `Run workflow`, wybierz galaz `githubpages`
   zawierajaca nowa konfiguracje, a nie domyslna galaz bez zmian.
6. Jezeli wdrozenie czeka na zatwierdzenie srodowiska, zatwierdz je
   zgodnie z istniejacymi zasadami.

Zapisanie `Custom domain` nie przebudowuje automatycznie sciezek aplikacji.
Sukces starego wdrozenia z `base: '/nulocake'` nie wystarcza.
Nie przechodz do zmiany DNS, dopoki nowy build i deploy sie nie powioda.

### 5.3. Hostido: zmien tylko rekordy WWW

Wejdz do tej samej strefy:
`DirectAdmin -> nulocake.pl -> Domeny -> Zarzadzanie DNS`.

Docelowy minimalny zestaw rekordow WWW, z TTL `300` podczas migracji:

| Nazwa DNS | Typ | Wartosc |
| --- | --- | --- |
| `nulocake.pl.` | A | `185.199.108.153` |
| `nulocake.pl.` | A | `185.199.109.153` |
| `nulocake.pl.` | A | `185.199.110.153` |
| `nulocake.pl.` | A | `185.199.111.153` |
| `www.nulocake.pl.` | CNAME | `astanula.github.io.` |

Sa to cztery oddzielne rekordy A, nie jedna wartosc z przecinkami.
Przed rzeczywista migracja porownaj adresy z aktualna dokumentacja GitHub.

Jak wypelnic nazwy w formularzu Hostido:

- Jesli formularz sam dopisuje domene, dla `www` wpisz tylko `www`.
- Dla domeny glownej aktualny formularz moze pozwalac na puste pole nazwy.
  Jezeli wymaga pelnej nazwy, podaj `nulocake.pl.`.
- W widoku operujacym pelnymi nazwami uzywaj nazw z tabeli z koncowa kropka.
- Symbol `@` spotykany w innych instrukcjach oznacza domene glowna,
  ale nie wklejaj go automatycznie do DirectAdmin.
- Po zapisie sprawdz wynikowe nazwy. Nie moze powstac
  `www.nulocake.pl.nulocake.pl`.

Wprowadz zmiany:

1. Zastap dotychczasowe A `nulocake.pl -> 185.110.51.187` pierwszym adresem
   GitHub i dodaj pozostale trzy rekordy A z tabeli.
2. Nie pozostawiaj starego IP WordPressa wsrod rekordow A domeny glownej.
   Nie zostawiaj tez starych, kolidujacych ALIAS/ANAME dla tej nazwy.
3. Zastap stare A `www -> 185.110.51.187` rekordem CNAME z tabeli.
   Jesli panel nie pozwala zamienic typu w jednej operacji, usun stary wpis
   dla www i od razu dodaj CNAME. Preferuj zapis calej zmiany strefy naraz,
   jezeli panel go udostepnia.
4. Pod `www` nie moga pozostac rownoczesnie A, AAAA lub inne zwykle dane DNS.
   Jesli sa tam potrzebne wpisy weryfikacyjne TXT, najpierw uzgodnij ich
   przeniesienie z dostawca uslugi; nie kasuj ich bez sprawdzenia.
5. Wariant minimalny nie wymaga dodawania AAAA domeny glownej.
   Jezeli od czasu inwentaryzacji pojawily sie stare AAAA dla apex lub www,
   nie pozostawiaj wskazania IPv6 na inny hosting. Dla apex mozesz uzyc
   opcjonalnego zestawu z sekcji 8; dla www pozostaje sam CNAME.
6. Zachowaj `mail -> 185.110.51.187`, MX, SPF, DKIM, DMARC, weryfikacyjny TXT
   GitHub i wszystkie niezalezne rekordy uslug.

Wartosc CNAME to `astanula.github.io`, nie:

```text
https://astanula.github.io/nulocake/
astanula.github.io/nulocake
185.110.51.187
```

Nie tworz CNAME dla domeny glownej: kolidowalby m.in. z MX i TXT.
Nie dodawaj wildcard `*` wskazujacego na GitHub Pages.
Nie zmieniaj NS, DNSSEC ani rekordow DS w ramach tego przepiecia.

### 5.4. Sprawdz DNS i poczekaj na certyfikat

Sprawdzenie serwera autorytatywnego:

```powershell
Resolve-DnsName nulocake.pl -Type A -Server ns1.hostido.net.pl
Resolve-DnsName www.nulocake.pl -Type CNAME -Server ns1.hostido.net.pl
Resolve-DnsName nulocake.pl -Type MX -Server ns1.hostido.net.pl
Resolve-DnsName mail.nulocake.pl -Type A -Server ns1.hostido.net.pl
```

Oczekujesz czterech IPv4 GitHub, aliasu www na `astanula.github.io`
oraz niezmienionego MX i serwera mail. Porownaj odpowiedzi takze
z `ns2.hostido.net.pl` i `ns3.hostido.net.pl`.

Nastepnie sprawdz resolver uzywany lokalnie i niezalezny resolver:

```powershell
Resolve-DnsName nulocake.pl -Type A
Resolve-DnsName nulocake.pl -Type A -Server 1.1.1.1
Resolve-DnsName www.nulocake.pl -Type CNAME -Server 1.1.1.1
```

Poprawnosc strefy na Hostido nie oznacza, ze wszystkie cache juz sie odswiezyly.
GitHub podaje do 24 godzin na propagacje DNS. Przez pewien czas czesc osob
moze widziec WordPressa, a czesc nowa strone.

Wroc do `Settings -> Pages` i poczekaj na poprawny wynik kontroli DNS
oraz wygenerowanie certyfikatu. GitHub wystawia i odnawia certyfikat
Let's Encrypt; nie kopiujesz certyfikatu ani klucza prywatnego z Hostido.
Uruchomienie HTTPS po konfiguracji moze potrwac do okolo godziny;
nie jest to gwarantowany termin od chwili pierwszego zapisu formularza.

Jesli nadal jest problem, sprawdz najpierw pozostawione stare A/AAAA,
poprawnosc www i CAA. Przy braku CAA nie trzeba go dodawac.
Jesli istnieje ograniczajaca polityka CAA, musi dopuszczac `letsencrypt.org`,
np. przez wpis `0 issue "letsencrypt.org"` uzgodniony z operatorem DNS,
bez usuwania innych potrzebnych uprawnien.

Po uzyskaniu prawidlowego certyfikatu wlacz `Enforce HTTPS` w Pages.
Sprawdz certyfikat zarowno dla `nulocake.pl`, jak i `www.nulocake.pl`:
przekierowanie z www rowniez wymaga poprawnego HTTPS na nazwie zrodlowej.
Nie obchodz ostrzezen certyfikatu i nie wylaczaj weryfikacji TLS.

## 6. Kontrola po przepieciu

### 6.1. Strona i przekierowania domenowe

Sprawdz recznie na komputerze i telefonie, najlepiej takze z innej sieci:

- `https://nulocake.pl/`;
- `https://nulocake.pl/oferta/`;
- `https://nulocake.pl/galeria/`;
- `https://nulocake.pl/o-mnie/`;
- `https://nulocake.pl/kontakt/`.

Otworz kazdy adres bezposrednio i odswiez strone, a nastepnie przejdz miedzy
podstronami przez menu. Sprawdz fonty, favicon, obrazy, galerie i zachowanie
animacji. W narzedziach przegladarki nie powinno byc bledow zasobow 404 ani
zadan do `nulocake.pl/nulocake/...`.

Pomocnicze kontrole naglowkow w PowerShell:

```powershell
curl.exe -I https://nulocake.pl/
curl.exe -I https://nulocake.pl/kontakt/
curl.exe -I http://nulocake.pl/
curl.exe -I https://www.nulocake.pl/kontakt/
curl.exe -I https://astanula.github.io/nulocake/
curl.exe -I https://astanula.github.io/nulocake/kontakt/
curl.exe -I https://nulocake.pl/nieistniejaca-strona-migracja/
```

Publiczne strony powinny konczyc sie odpowiedzia 200. HTTP ma przechodzic
na HTTPS, a www na domene bez www, z zachowaniem podstrony. Sprawdz `Location`;
opcje `-L` mozna dodac, aby przesledzic caly lancuch. Stary adres Pages
powinien prowadzic do domeny niestandardowej, nie stanowic drugiej produkcji.
Nieistniejaca strona ma zwracac 404.

Nie wymagaj dzialania adresow spoza nowego projektu. Jesli dana sciezka
wystepuje w nowej witrynie, ma pokazywac jej nowa tresc, niezaleznie od tego,
czy istniala w WordPressie. Brak przekierowan dla pozostalych adresow jest celowy.

Jesli wdrozono zalecenia SEO ze speca, sprawdz rowniez canonical kazdej
podstrony, `robots.txt` i `sitemap-index.xml`. Maja wskazywac domene produkcyjna
i publiczne strony nowego projektu, nie adres `github.io`.

### 6.2. Formularz, upload i poczta

1. W panelu Formspark sprawdz `Allowed domains`, jesli ograniczenie jest
   wlaczone. Dopuszczona ma byc `nulocake.pl`; obejmuje tez jej subdomeny.
   Nie zmieniaj z tego powodu identyfikatora formularza w kodzie.
2. Sprawdz ustawienia unsigned preset w Cloudinary oraz ewentualne
   ograniczenia powiazane z domena. Do strony nie trafia zaden sekret API.
3. Rzeczywista probe formularza wykonaj dopiero po swiadomej decyzji:
   wysyla wiadomosc i zuzywa limity uslug. Przy probie zalacznika obraz
   zostanie naprawde wyslany do Cloudinary i bedzie dostepny przez publiczny URL.
4. Jezeli wykonujesz taka probe, sprawdz zarowno status formularza,
   przyjecie w Formspark, jak i dotarcie powiadomienia do skrzynki.
   Sukces zadania HTTP nie gwarantuje dostarczenia emaila.
5. Sprawdz odbieranie wiadomosci na `kontakt@nulocake.pl` z konta
   zewnetrznego oraz wysylanie odpowiedzi. Zweryfikuj SPF/DKIM/DMARC
   w naglowkach i dostep przez dotychczasowe programy pocztowe.

Te kontrole produkcyjne nie sa automatycznymi testami E2E.
Podczas przygotowania instrukcji nie wysylano formularzy, emaili ani obrazow.

## 7. Po ustabilizowaniu ruchu

Po obserwacji, np. przez 48-72 godziny, i wygasnieciu poprzednich cache:

- Przywroc docelowy TTL rekordow WWW, np. dotychczasowe `3600`.
- Obserwuj bledy nowych tras i zasobow, formularz, poczte i limity dostawcow.
- Zglos nowa sitemap w usludze Google Search Console dla docelowej domeny.
  Domena sie nie zmienia, wiec nie uzywaj narzedzia zmiany adresu domeny.
- Zachowaj TXT potwierdzajacy domene GitHub.
- Nie wypowiadaj Hostido, dopoki nie potwierdzisz osobnej obslugi domeny,
  autorytatywnego DNS, skrzynek i odnawiania certyfikatow poczty.
- Utrzymuj WordPressa bezpiecznie podczas okresu awaryjnego. O usunieciu
  plikow i bazy zdecyduj osobno, po weryfikacji dzialajacej kopii zapasowej.

## 8. Opcjonalne IPv6 domeny glownej

Minimalna migracja moze korzystac z samych czterech A dla `nulocake.pl`.
Jesli chcesz dodac IPv6 dla apex, dodaj komplet ponizszych AAAA obok A:

| Nazwa DNS | Typ | Wartosc |
| --- | --- | --- |
| `nulocake.pl.` | AAAA | `2606:50c0:8000::153` |
| `nulocake.pl.` | AAAA | `2606:50c0:8001::153` |
| `nulocake.pl.` | AAAA | `2606:50c0:8002::153` |
| `nulocake.pl.` | AAAA | `2606:50c0:8003::153` |

Nie mieszaj adresow IPv6 GitHub ze starymi adresami hostingu.
Nie dodawaj osobnego AAAA dla `www`, gdy jest juz CNAME.
Nie modyfikuj przy tym IPv6 poczty ani innych subdomen.

## 9. Powrot do WordPressa w razie problemow

Jesli nowa strona lub HTTPS nie dzialaja poprawnie, mozesz przywrocic
stare rekordy WWW, poniewaz WordPress i baza nie zostaly usuniete.
Uzyj aktualnego backupu strefy z momentu migracji, nie bezwarunkowo tej migawki.

Stan znany w dniu przygotowania instrukcji:

| Nazwa | Dzialanie przy powrocie |
| --- | --- |
| `nulocake.pl` | Zastap cztery A GitHub pojedynczym A `185.110.51.187` |
| `www.nulocake.pl` | Zastap CNAME do GitHub rekordem A `185.110.51.187` |
| AAAA apex/www | Przywroc stan z backupu; w migawce nie bylo tych rekordow |
| MX, `mail`, TXT poczty | Pozostaw konfiguracje poczty |

Jesli dodano opcjonalne AAAA GitHub, nie zostawiaj ich po przywroceniu
starego IPv4. Inaczej czesc osob nadal trafi na Pages.

Mozesz sprawdzic stary serwer bez zmiany publicznego DNS:

```powershell
curl.exe -I --resolve nulocake.pl:443:185.110.51.187 https://nulocake.pl/
```

Polecenie uzywa starego IP, ale nadal weryfikuje certyfikat dla `nulocake.pl`.
Uzyj aktualnego IP z backupu, jesli sie zmienilo. Nie dodawaj opcji `-k`.
Samo odwrocenie DNS takze wymaga wygasniecia cache; nie przelacza wszystkich
odwiedzajacych natychmiast.

Podczas propagacji pozostaw dzialajacy build i przypisanie `Custom domain`
w GitHub, aby obslugiwac osoby z zapamietanymi adresami Pages. Nie usuwaj
repozytorium, przypisania domeny ani weryfikacyjnego TXT, gdy DNS wciaz moze
kierowac do GitHub.

Przywrocenie WordPressa nie wymaga cofania kodu Astro. Jesli pozniej chcesz
odzyskac sam podglad pod `astanula.github.io/nulocake/`, po bezpiecznym
wycofaniu domeny z Pages osobno przywroc konfiguracje `site`, `base` i adresy
E2E dla prefiksu `/nulocake`, a nastepnie ponownie opublikuj projekt.

## 10. Typowe problemy

| Objaw | Co sprawdzic |
| --- | --- |
| Strona bez CSS lub obrazow | Czy wdrozono nowy build z `base: '/'`, bez `/nulocake` |
| Czesc osob widzi WordPressa | Cache DNS, stare A/AAAA, zgodnosc odpowiedzi trzech NS |
| www nie dziala | Czy CNAME wskazuje `astanula.github.io`, bez sciezki i kolidujacych rekordow |
| Blad certyfikatu | DNS apex i www, stare AAAA, CAA, czas wydania certyfikatu, status Pages |
| Workflow nie ruszyl | Czy zmiany trafily do `githubpages`, a nie tylko `content` |
| Build zielony, strona stara | Czy zakonczyl sie takze `deploy` i czy wdrozono wlasciwy commit |
| Formularz odpowiada 403 | Allowed domains, ochrona antyspamowa i widok Spam w Formspark |
| Przestala dzialac poczta | MX, rekord `mail`, nazwy SMTP/IMAP w klientach, SPF i certyfikat poczty |
| Adres spoza nowego projektu zwraca 404 | To oczekiwane; nie odtwarzaj starej strony ani nie dodawaj przekierowania |

Przy utrzymujacym sie problemie z certyfikatem po potwierdzeniu poprawnego DNS
skorzystaj z instrukcji GitHub dotyczacej HTTPS. Ponowne zapisanie domeny moze
wznowic wydawanie certyfikatu, ale nie zastapi naprawy blednej strefy DNS.

## 11. Oficjalne instrukcje

Sprawdzone podczas przygotowania dokumentu; interfejsy paneli moga sie zmieniac.

- [GitHub Pages: ograniczenia zastosowan](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub: weryfikacja domeny](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [GitHub: domena, rekordy A/AAAA i www](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub: publikacja przez Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub: HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [GitHub: diagnostyka domeny i CAA](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages)
- [Hostido: dodawanie i edycja rekordu DNS](https://hostido.pl/baza-wiedzy/wpis/177/jak-dodac-nowy-rekord-do-strefy-dns)
- [Hostido: rekord TXT](https://hostido.pl/baza-wiedzy/wpis/85/jak-dodac-rekord-txt-w-panelu-directadmin)
- [Hostido: rekordy MX](https://hostido.pl/baza-wiedzy/wpis/86/jak-dodac-rekord-mx-w-directadmin)
- [Formspark: dozwolone domeny](https://documentation.formspark.io/setup/spam-protection.html#allowed-domains)
