# Cukiernia Kocie Oczko — badanie domen i widoczności

**Cel:** rozpoznać materiał dostępny dla wyszukiwarek i systemów odpowiedzi dla frazy **„tort urodzinowy Myślenice”**, przy zachowaniu rozdzielenia domen, lokali i źródeł.  
**Data odczytu publicznych źródeł:** 9 grudnia 2026, CEST.  
**Metoda:** zwykłe publiczne żądania HTTP GET bez logowania oraz analiza otrzymanego surowego HTML/XML/JSON; automatyczne podążanie za przekierowaniami było włączone. Nie obchodzono blokad ani nie wymuszano dostępu. Wynik zrzutu SERP jest osobnym, starszym źródłem, a nie pomiarem bieżącej pozycji.

## Status i najważniejsze rozróżnienie

1. Badana w SERP domena to **`https://cukiernia-kocieoczko.pl/`** (z myślnikiem). W tym środowisku odczyt jej wariantów HTTP/HTTPS i `www` zatrzymała pośrednia bramka sieciowa: zwracała `403`, nagłówek `X-Direct-Response: true` i własny dokument HTML. Nie jest to wiarygodny status serwera tej witryny. Z tego powodu nie ustalono jej łańcucha przekierowań, HTML, `robots.txt`, sitemap ani podstron.
2. W zewnętrznych cytowaniach równolegle występuje podobna domena **`https://cukierniakocieoczko.pl/`** (bez myślnika). Jej główny adres dał się odczytać bezpośrednio i **nie zawiera materiału cukierni**: jest to indeksowalna strona o kasynach internetowych. Jest to osobny, potwierdzony stan techniczny tego hosta — nie dowód, że host z myślnikiem przekierowuje do niego ani że oba hosty mają tego samego właściciela.
3. W konsekwencji nie wolno łączyć danych oferty, NAP ani opinii z katalogów przypisanych „Cukierni Kocie Oczko” z kasynową zawartością hosta bez myślnika. Sama współwystępująca nazwa domeny jest istotnym sygnałem kolizji encji, nie jej rozwiązaniem.

## Źródła

### Pierwszorzędne — odczyt hostów i zasobów

- [Host wskazany w zadaniu — HTTPS bez `www`](https://cukiernia-kocieoczko.pl/)
- [Host wskazany w zadaniu — HTTPS z `www`](https://www.cukiernia-kocieoczko.pl/)
- [Wariant bez myślnika — strona główna](https://cukierniakocieoczko.pl/)
- [Wariant bez myślnika — `robots.txt`](https://cukierniakocieoczko.pl/robots.txt)
- [Wariant bez myślnika — zgłoszona mapa XML](https://cukierniakocieoczko.pl/sitemap_index.xml)
- [Wariant bez myślnika — publiczne API stron WordPress](https://cukierniakocieoczko.pl/?rest_route=/wp/v2/pages&per_page=100)

### Materiał wstępny — zachowany oddzielnie

1. [Zrzut Google 1 — kontekst lokalny / moduł Places](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png)
2. [Zrzut Google 2 — fragment wyników organicznych](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518414791000-32760-1-pasted.png)

### Pomocnicze cytowania podmiotu — nie są źródłem technicznym witryny

- [Cukiernia Kocie Oczko — Geoplan](https://1001-map.pl/firmy/cukiernia-kocie-oczko/)
- [Baza gastronomiczna Gminy Myślenice — LOT Brama Beskidów](https://bramabeskidow.pl/artykul/135/gastronomia)
- [Cukiernia KOCIE OCZKO — Bakerias.com](https://www.bakerias.com/PL/Myslenice/101049385097837/Cukiernia-KOCIE-OCZKO)

Wyniki katalogowe mogą być nieaktualne, agregowane lub dotyczyć innej lokalizacji; poniżej służą wyłącznie do pokazania rozbieżności encji. Nie stanowią audytu Google Business Profile.

## Materiał z wcześniejszego zrzutu SERP

- W obu zrzutach w polu wyszukiwania widnieje fraza „tort urodzinowy Myślenice”. ([zrzut 1](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png), [zrzut 2](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518414791000-32760-1-pasted.png))
- Pierwszy zrzut pokazuje obszar „Myślenice” oraz moduł „Places”. W widocznym fragmencie występuje pozycja „Cukiernia Kocie Oczko-Kawiarnia Myślenice”, kategoria „Pastries”, adres „Szpitalna 1c” i ocena `4,8` przy `139` opiniach. To dosłowny zapis kadru, bez potwierdzenia aktualności, tożsamości z którąkolwiek domeną ani pełnej wizytówki. ([zrzut 1](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png))
- Drugi zrzut pokazuje wynik `cukiernia-kocieoczko.pl` z tytułem „Cukiernia Kocie Oczko” oraz urwanym opisem: „Zapraszamy po tradycyjne torty, ciasta i słodkości w Myślenicach i”. Jest to ostatni widoczny wynik na tym kadrze; nie wyznacza dokładnej pozycji ani pełnej listy wyników. ([zrzut 2](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518414791000-32760-1-pasted.png))

## 1. Dostęp i warianty hostów

### Dokładnie badany host: `cukiernia-kocieoczko.pl`

| Żądany adres | Wynik odczytu | Co można stwierdzić |
| --- | --- | --- |
| `http://cukiernia-kocieoczko.pl/` | `403` z `X-Direct-Response: true` | Odpowiedź pośredniej bramki; nie jest pomiarem przekierowania ani statusu originu. |
| `https://cukiernia-kocieoczko.pl/` | `403` z `X-Direct-Response: true` | Nie odczytano HTML strony ani jej tagów. |
| `https://www.cukiernia-kocieoczko.pl/` | `403` z `X-Direct-Response: true` | Nie ustalono relacji `www` do wersji bez `www`. |
| `https://cukiernia-kocieoczko.pl/robots.txt` i `.../sitemap.xml` | `403` z `X-Direct-Response: true` | Nie można określić zasad crawlowania ani zgłoszonej sitemapy dla hosta z myślnikiem. |

Nie należy interpretować tych `403` jako blokady robotów przez Cukiernię, błędu jej serwera ani jako dowodu nieindeksowalności. Są tylko luką tego pomiaru.

### Host bez myślnika: `cukierniakocieoczko.pl`

- `https://cukierniakocieoczko.pl/` zwrócił `200 OK`, końcowy adres pozostał taki sam, `Content-Type: text/html; charset=UTF-8`; surowy HTML ma `250 369` znaków. ([źródło](https://cukierniakocieoczko.pl/))
- Dla `http://cukierniakocieoczko.pl/` i `https://www.cukierniakocieoczko.pl/` odczyt ponownie przejęła bramka z `403` i `X-Direct-Response: true`; ich przekierowań nie ustalono.
- Ten host pojawia się w części zewnętrznych rekordów firmy, np. jako `www.cukierniakocieoczko.pl` w [Cylex](https://www.cylex-polska.pl/firmy/cukiernia-kocie-oczko-13870216.html). Fakt cytowania nie potwierdza, że obecna treść hosta reprezentuje cukiernię.

## 2. Co jest dostępne w surowym HTML hosta bez myślnika

Poniższe fakty pochodzą z odpowiedzi `200` strony głównej bez wykonywania JavaScript; nie są wnioskami z tytułu/snippetu Google.

| Element | Zastana wartość |
| --- | --- |
| `<title>` | `Najlepsze kasyno online – test 10 kasyn październik 2026` |
| `meta[name=description]` | `Najlepsze kasyno online w Polsce: sprawdzam licencje, wypłaty i bonusy. Zobacz mój ranking 10 platform z szybkimi wypłatami BLIK.` |
| `meta[name=robots]` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` |
| `link[rel=canonical]` | `https://legalne-kasyno-online.cukierniakocieoczko.pl/` |
| H1 | `Najlepsze kasyno online w Polsce – moje testy 10 platform i co naprawdę działa` |
| Pierwsze H2 | m.in. „Betalright – moje testy wypłat i gier na żywo”, „Legendplay – solidna gra i wysoki bonus”, „Royalistplay – kopalnia automatów i krypto” |
| JSON-LD w dokumencie | `0` elementów `<script type="application/ld+json">` |

Źródło całej tabeli: [surowa odpowiedź strony głównej](https://cukierniakocieoczko.pl/) odczytana 9 grudnia 2026. Odczyt adresu wskazanego w kanonikale zatrzymała ta sama pośrednia bramka, dlatego nie potwierdzono, czy adres kanoniczny jest dostępny.

### Intencja „tort urodzinowy Myślenice”, oferta i kontakt

- W HTML strony głównej nie występują ciągi `tort`, `urodzin` ani `myślenic` (porównanie bez rozróżniania wielkości liter). Nie ma więc na niej materiału tekstowego odpowiadającego tej intencji lokalnej.
- Nie występują w niej także treści cukierni potwierdzające lokalny NAP, odbiór, dostawę tortów, ceny, sposób zamówienia ani realizacje tortów. Nie stwierdzono linków `tel:` ani `mailto:` w tym HTML.
- Parser wykrył `32` elementy `<a>`. Widoczne są między innymi wewnętrzne ścieżki śledzące `/go/...` dla marek kasyn oraz odnośniki do `/contact/` i `/sitemap/`; nie znaleziono odnośników do rozpoznawalnej oferty cukierni, tortów urodzinowych, galerii ani lokalizacji.
- W dokumencie są `23` elementy `<img>`; `10` atrybutów `alt` zawiera słowo „kasyno”, a żaden nie zawiera „tort”, „urodzin”, „Myślenic” ani „Kocie”. Przykłady: `Spinfin Casino logo`, `Betalright legalne kasyno`, `Legendplay kasyno`.

To opis obecnej odpowiedzi hosta bez myślnika, a nie twierdzenie o treści niewymierzonego hosta z myślnikiem.

## 3. Indeksowanie, `robots.txt`, sitemap i zasięg próby na hoście bez myślnika

### Pliki dla robotów

- [`robots.txt`](https://cukierniakocieoczko.pl/robots.txt) zwrócił `200`, `Content-Type: text/plain; charset=utf-8` oraz `X-Robots-Tag: noindex, follow`. Treść bloku Yoast ma `User-agent: *`, pusty `Disallow:` oraz deklarację `Sitemap: https://cukierniakocieoczko.pl/sitemap_index.xml`.
- [`sitemap.xml`](https://cukierniakocieoczko.pl/sitemap.xml) kończy się pod adresem [`sitemap_index.xml`](https://cukierniakocieoczko.pl/sitemap_index.xml), ze statusem `200`, `Content-Type: text/xml; charset=UTF-8` i `X-Robots-Tag: noindex, follow`.
- Indeks XML wymienia cztery mapy: `post-sitemap.xml`, `page-sitemap.xml`, `category-sitemap.xml`, `author-sitemap.xml`. Najnowsze wskazane `lastmod` dla `page-sitemap.xml` to `2026-10-06T12:52:47+00:00`.
- Odczyt każdej z czterech map podrzędnych został w tej sesji przejęty przez bramkę (`403`, `X-Direct-Response: true`). Ich list URL-i nie została więc pobrana bezpośrednio z XML.

`X-Robots-Tag: noindex, follow` na pliku robots i XML nie jest sam w sobie zakazem indeksowania stron HTML; dotyczy odpowiedzi tych plików. Natomiast meta robots strony głównej wyraźnie dopuszcza `index, follow`.

### Publiczne API WordPress jako porównywalny spis stron

Nieautoryzowany endpoint [`?rest_route=/wp/v2/pages&per_page=100`](https://cukierniakocieoczko.pl/?rest_route=/wp/v2/pages&per_page=100) zwrócił `200` i sześć opublikowanych stron. Zawiera między innymi:

| ID | URL / tytuł w API | Data modyfikacji w API | Wystąpienia `tort` / `myślenic` w zwróconym `content.rendered` |
| --- | --- | --- | --- |
| `1384` | `/` — „Najlepsze kasyno online w Polsce – moje testy 10 platform i co naprawdę działa” | `2026-10-06T12:52:47` | `0 / 0` |
| `1389` | `/najlepszy-bukmacher-online/` — ranking bukmacherów | `2026-10-06T09:21:28` | `0 / 0` |
| `1392` | `/autor-jakub-lewandowski/` | `2026-10-06T09:21:25` | `0 / 0` |
| `1387` | `/monika-piotrowska-autor/` | `2026-10-06T09:21:12` | `0 / 0` |
| `1369` | `/sitemap/` — „Mapa strony” | `2026-09-30T10:36:45` | `0 / 0` |
| `2` | `/sample-page/` — „Sample Page” | `2026-09-01T15:49:51` | `0 / 0` |

Wynik API jest miarą publicznie ujawnionej kolekcji typu `page` w chwili odczytu. Nie dowodzi kompletności całej bazy, historii domeny, stanu indeksu Google/Bing ani listy URL-i hosta z myślnikiem.

### Sprawdzone ścieżki ofertowe i kontaktowe

Na hoście bez myślnika próbowano odczytać: `/oferta/`, `/torty-urodzinowe/`, `/urodziny/`, `/torty/`, `/kontakt/`, `/contact/`, `/galeria/`, `/sitemap/`. Każde żądanie zwróciło w środowisku `403` z `X-Direct-Response: true`; nie można przypisać statusu originu tym URL-om. Żadna z oczekiwanych cukierniczych ścieżek nie występuje w zwróconej kolekcji sześciu stron API.

## 4. Dane strukturalne i encja

### Dane strukturalne

- Na odczytanej stronie głównej hosta bez myślnika nie ma JSON-LD. Nie potwierdzono `Bakery`, `CafeOrCoffeeShop`, `LocalBusiness`, `Organization`, `PostalAddress`, `Offer`, `Product`, `sameAs` ani relacji `@id` dla cukierni. ([źródło](https://cukierniakocieoczko.pl/))
- Bez surowego HTML hosta z myślnikiem nie można przenieść tej obserwacji na domenę wskazaną w SERP.

### Publicznie spotykane, lecz niespójne sygnały encji

Następujące dane są widoczne w niezależnych katalogach, nie na zweryfikowanej stronie pierwszorzędnej:

- [Geoplan](https://1001-map.pl/firmy/cukiernia-kocie-oczko/) przypisuje nazwę „Cukiernia Kocie Oczko”, adres `ul. Szpitalna 1c, Myślenice`, telefon `+48 572 588 220` i ofertę: torty, paczki okolicznościowe, ciasta, słodkie stoły.
- [LOT Brama Beskidów](https://bramabeskidow.pl/artykul/135/gastronomia) wymienia „Cukiernia Kocie Oczko”, `Szpitalna 1 C, 32-400 Myślenice`, telefon `572 588 220` i profil Facebook.
- [Bakerias.com](https://www.bakerias.com/PL/Myslenice/101049385097837/Cukiernia-KOCIE-OCZKO) pokazuje tę samą nazwę, adres i telefon oraz posty, w których widoczne są zwroty o tortach, słodkich stołach i zamówieniach telefonicznych.
- Inne wyniki wyszukiwania przypisują podobną nazwę adresowi Borzęta 330 lub lokalizacji w Świątnikach Górnych i innym numerom telefonu. Nie zostały użyte do ustalania NAP dla Myślenic.

Nie ustalono pierwszorzędnego powiązania pomiędzy domeną z myślnikiem, hostem bez myślnika, nazwą rejestrową, wymienionymi lokalizacjami ani profilami społecznościowymi. To ogranicza możliwość utworzenia jednoznacznego modelu ENT i bezpiecznego `sameAs`.

## 5. GEO i AIO — stan materiału możliwy do cytowania

- **Wersja dostępna bez JS na hoście bez myślnika:** pełna, obszerna treść jest obecna w surowym HTML, ale dotyczy kasyn; nie opisuje cukierni, tortów ani Myślenic. Z perspektywy systemu generatywnego i AI Overviews jest to konflikt tematyczny oraz encyjny dla każdego źródła, które wiąże ten host z cukiernią.
- **Host z myślnikiem:** nie zweryfikowano źródłowego HTML ani renderu, więc nie można ocenić, czy informacje o ofercie są w HTML, tylko po JavaScript, czy w ogóle ich nie ma.
- `llms.txt`, jawne reguły dla botów AI, treść dostępna po renderowaniu, logi crawlerów, dane Google Search Console, obecność/wywołanie AI Overview i cytowania w AI Mode nie były publicznie mierzalne w tym badaniu.
- Nie stwierdzono związku przyczynowego między cechą techniczną a pozycją ze zrzutu. Zrzut nie jest badaniem rankingu, a wynik hosta z myślnikiem nie został pobrany jako HTML.

## 6. Luki pomiaru do zamknięcia przy następnym odczycie

1. Niezależny crawl hosta z myślnikiem z sieci, która nie zwraca odpowiedzi `X-Direct-Response`, dla HTTP/HTTPS i `www/non-www`; potrzebne są pełne łańcuchy statusów oraz docelowy canonical.
2. `robots.txt`, indeks i mapy podrzędne hosta z myślnikiem, a następnie pełna lista jego URL-i, w tym oferta, torty urodzinowe, kontakt, galeria i realizacje.
3. Dla faktycznej domeny firmowej: surowy HTML i render strony głównej oraz kluczowych podstron, z title, description, H1–H3, robots, canonical, OG, JSON-LD, linkami, obrazami i altami.
4. Pierwszorzędne potwierdzenie NAP, lokalizacji, odbioru/dostawy, kanału zamówienia, wyprzedzenia realizacji, cen lub zasad wyceny oraz kont społecznościowych.
5. Porównanie z Google Search Console i Bing Webmaster Tools: indeksowanie, kanonikale wybrane przez wyszukiwarkę, crawl, błędy, sitemapy i zapytania. Te dane nie są dostępne bez uprawnienia właściciela.
