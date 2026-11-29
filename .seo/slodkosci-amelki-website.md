# Cukiernia Słodkości Amelki – Arkadiusz Wojtan  
## Wstępny materiał do analizy: `tort urodzinowy Myślenice`

## Status

**Etap 1 — archiwalny, wyłącznie lokalny.** Poniższa część powstała przed udzieleniem zgody na publiczny odczyt internetu, na podstawie dwóch przekazanych zrzutów wyników Google. Nie wykonywano wówczas połączeń z internetem ani odczytu domeny `slodkosci-amelki.pl`. Czas wykonania zrzutów nie jest znany.

Materiał nie stanowi oceny indeksacji, jakości witryny, kompletności profilu firmy ani pozycji lokalnej. W szczególności nie wyznacza rankingu wyników Map/Local Pack na podstawie niepełnego widoku SERP.

## Źródła lokalne

1. **Zrzut Google 1** — zapytanie widoczne jako `tort urodzinowy Myślenice`; lokalizacja widoczna jako „Myślenice”; sekcja „Places” oraz „Related websites”.  
   `C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png`
2. **Zrzut Google 2** — dalsza część wyników organicznych dla tego samego widocznego zapytania; widoczny wynik Amelki.  
   `C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518414791000-32760-1-pasted.png`

## Potwierdzone obserwacje

- W obu materiałach widoczne jest zapytanie **„tort urodzinowy Myślenice”** oraz kontekst lokalizacji **Myślenice**. [Źródła 1–2]
- Na pierwszym zrzucie widoczny jest moduł **„Places”** z mapą i trzema pokazanymi pozycjami. Nie ma wśród nich widocznej pozycji o nazwie „Cukiernia Słodkości Amelki”. Zrzut nie pokazuje pełnej listy ani nie pozwala ustalić pozycji firmy w Mapach/Local Pack. [Źródło 1]
- Na drugim zrzucie widoczny jest organiczny wynik z domeny **`slodkosci-amelki.pl`**. [Źródło 2]
- Tytuł tego wyniku widoczny na zrzucie brzmi: **„CUKIERNIA SŁODKOŚCI AMELKI – ARKADIUSZ WOJTAN”**. [Źródło 2]
- Nad tytułem widoczna jest etykieta/identyfikacja wyniku **„CUKIERNIA SŁODKOŚCI AMELKI”** oraz adres domeny `https://slodkosci-amelki.pl`. [Źródło 2]
- Fragment wyniku deklaruje ofertę wypieku ciast, ciasteczek i tortów; dalsza treść fragmentu jest częściowo niewyraźna/ucięta, dlatego nie jest tu transkrybowana ani interpretowana. [Źródło 2]
- Drugi zrzut zawiera także moduł obrazów („Images”) z wynikami innych widocznych źródeł. Sam zrzut nie potwierdza obecności ani braku grafik Amelki w tym module poza pokazanym kadrem. [Źródło 2]

## Zakres do późniejszej weryfikacji online i porównania

Poniższe punkty są zakresem badania, a nie stwierdzeniami o witrynie lub firmie.

### Treść, architektura i lokalna intencja

- Sprawdzić strony dostępne w domenie i ich architekturę: strona główna, oferta, podstrony okazjonalne, kontakt, galeria oraz ewentualne strony miejscowości/obszaru obsługi.
- Porównać widoczną treść i nagłówki z intencją „tort urodzinowy Myślenice”, w tym jasność oferty, obszaru obsługi i sposobu realizacji zamówienia.
- Ustalić, czy zapytania dotyczące tortów urodzinowych oraz wariantów okazji mają własne, merytoryczne strony, czy tylko fragmenty strony.
- Zweryfikować aktualność informacji o ofercie, dostępności, terminach i sezonowości.

### Metadane, HTML i widoczność renderowana

- Odczytać surowy HTML oraz wyrenderowany DOM kluczowych stron; porównać treść dostępną dla crawlerów bez JavaScriptu z treścią widoczną po renderowaniu.
- Sprawdzić `title`, `meta description`, kanonikalizację, nagłówki, język dokumentu, robots meta oraz kontrolę podglądów w wyszukiwarce.
- Ustalić, czy tytuł i fragment widoczne na zrzucie są pobierane z aktualnej strony, metadanych czy z innego źródła indeksowego.
- Zweryfikować dostępność dla crawlerów, plik `robots.txt`, mapę witryny, statusy HTTP, przekierowania, duplikację wersji adresów i sygnały indeksacji.
- Sprawdzić dane istotne dla GEO/AIO: dostępność istotnej treści w HTML, jednoznaczne sformułowania odpowiedzi, świeżość oraz ewentualny `llms.txt`.

### Struktura, linkowanie i grafiki

- Zmapować nawigację, linki wewnętrzne, anchory, strony osierocone oraz relacje między ofertą tortów, galerią, kontaktem i zamówieniami.
- Sprawdzić semantykę HTML, hierarchię nagłówków, dostępność, dane obrazów (`alt`, wymiary, format, lazy loading) i możliwość indeksacji galerii.
- Zweryfikować obrazy oraz dane Open Graph/Twitter Cards używane w podglądach linków.

### Tożsamość firmy, NAP i JSON-LD

- Ustalić dane NAP prezentowane na stronie: nazwa, adres, telefon, e-mail, godziny oraz obszar obsługi — bez zakładania ich obecnej treści.
- Porównać nazwę firmy i warianty nazewnictwa z widocznym wynikiem: „Cukiernia Słodkości Amelki” oraz „Arkadiusz Wojtan”.
- Sprawdzić JSON-LD pod względem poprawności, typów, stabilnych `@id`, relacji organizacji/osoby/miejsca/oferty, `sameAs`, `alternateName` i danych kontaktowych.
- Później skonfrontować dane strony z Google Business Profile, Mapami, katalogami i profilami społecznościowymi, w tym ich spójność oraz ewentualne recenzje. Badanie Map prowadzone jest niezależnie; nie należy go zastępować tymi zrzutami.

### Zamówienie i ceny

- Prześledzić faktyczny mechanizm zamówienia: kanały kontaktu, formularz, wymagane dane, terminy, potwierdzenie i ewentualne śledzenie konwersji.
- Zweryfikować, czy i gdzie są przedstawione ceny, widełki, zasady wyceny, minimalne zamówienie, dostawa/odbiór oraz warunki realizacji.
- Ustalić, czy informacje te są dostępne bez interakcji i czy są zrozumiałe dla użytkownika oraz crawlera.

---

# Etap 2 — odczyt publiczny domeny

## Status, data i granice próby

Odczyt wykonano **9 grudnia 2026 r., 20:54:21 (UTC+01:00)** zwykłymi żądaniami HTTP GET do publicznie dostępnej witryny, bez logowania, wysyłania formularzy ani obchodzenia zabezpieczeń. Przy pierwszej próbie klient bez nagłówka przeglądarkowego otrzymywał dla części ścieżek `403`; ponowiony zwykły GET z typowym nagłówkiem `User-Agent` przeglądarki udostępnił niżej wymienione dokumenty. Ta zmienność jest odnotowaną obserwacją dostępu, nie dowodem reguły dla Googlebota, Binga ani crawlerów AI.

Badanie RAW HTML objęło stronę główną, „Nasze Wypieki”, „TORTY”, „Kontakt”, „O Nas”, „CIASTA”, „CIASTKA”, „Składy Surowcowe” i „CIASTOMAT”, plik `robots.txt`, indeks sitemap oraz cztery dostępne składowe sitemap. Nie wykonano renderowania w przeglądarce, testu formularza, zakupu, audytu Google Business Profile/Map, pomiaru CWV ani odczytu Search Console/logów serwera. Wnioski o braku elementu dotyczą wyłącznie tej próby i warstwy RAW HTML.

## Źródła publiczne i sposób cytowania

Wszystkie pozycje `[W…]` niżej są źródłami pierwszorzędnymi z domeny badanej, odczytanymi w podanej dacie.

- **[W1] Przekierowania hostów:** `http://slodkosci-amelki.pl/`, `https://slodkosci-amelki.pl/`, `http://www.slodkosci-amelki.pl/`, `https://www.slodkosci-amelki.pl/`.
- **[W2] Reguły crawlerów:** `https://slodkosci-amelki.pl/robots.txt`; zgłoszony tam indeks `https://slodkosci-amelki.pl/wp-sitemap.xml`; sprawdzone również `https://slodkosci-amelki.pl/llms.txt`.
- **[W3] Mapy witryny:** `https://slodkosci-amelki.pl/wp-sitemap-posts-post-1.xml`, `https://slodkosci-amelki.pl/wp-sitemap-posts-page-1.xml`, `https://slodkosci-amelki.pl/wp-sitemap-taxonomies-category-1.xml`, `https://slodkosci-amelki.pl/wp-sitemap-taxonomies-post_tag-1.xml`.
- **[W4] Strona główna:** `https://slodkosci-amelki.pl/`.
- **[W5] Oferta ogólna:** `https://slodkosci-amelki.pl/nasze-wypieki/`.
- **[W6] Oferta tortów:** `https://slodkosci-amelki.pl/torty2/`.
- **[W7] Kontakt:** `https://slodkosci-amelki.pl/kontakt-3/`.
- **[W8] Tożsamość/oferta uzupełniająca:** `https://slodkosci-amelki.pl/o-nas-2/`, `https://slodkosci-amelki.pl/ciasta/`, `https://slodkosci-amelki.pl/ciastka/`, `https://slodkosci-amelki.pl/sklady-surowcowe/`, `https://slodkosci-amelki.pl/ciastomat/`.
- **[W9] Kontrola linku wewnętrznego:** `https://slodkosci-amelki.pl/?p=4517`.

Zrzuty [Źródła 1–2] z części pierwszej pozostają odrębnym, historycznym dowodem SERP. Nie są źródłem metadanych ani HTML opisanych w tym etapie.

## Dostęp techniczny, host i indeksowalność

| Żądany adres | Status i wynik |
|---|---|
| `http://slodkosci-amelki.pl/` | `301` → `https://slodkosci-amelki.pl/` |
| `http://www.slodkosci-amelki.pl/` | `301` → `https://slodkosci-amelki.pl/` |
| `https://www.slodkosci-amelki.pl/` | `301` → `https://slodkosci-amelki.pl/` |
| `https://slodkosci-amelki.pl/` | `200` |

Wersja HTTPS bez `www` jest więc celem zbadanych przekierowań. RAW HTML strony głównej wskazuje ten sam adres jako `rel="canonical"`; każda z badanych podstron [W5–W8] ma własny, samowskazujący canonical z końcowym ukośnikiem. [W1, W4–W8]

W `robots.txt` występuje:

```text
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Sitemap: https://slodkosci-amelki.pl/wp-sitemap.xml
```

Nie jest to dyrektywa blokująca zbadane strony publiczne. Nie przesądza jednak, czy konkretny crawler zostanie wpuszczony w praktyce ani czy adres zostanie zaindeksowany. [W2]

`wp-sitemap.xml` zwraca `200` i wskazuje pięć składowych: wpisy, strony, kategorie, tagi oraz formaty wpisów. Odczytano cztery pierwsze. Składowa stron wymienia pięć URL-i, w tym stronę główną, kontakt, „Nasze Wypieki” i „O Nas”; składowa wpisów wymienia `torty2/`, `ciasta/`, `ciastka/`, `sklady-surowcowe/` i `ciastomat/`. Składowe kategorii i tagów zawierają odpowiednio 4 i 9 URL-i, wśród tagów `https://slodkosci-amelki.pl/tag/urodzinowe/`. W momencie próby składowa formatów wpisów zwróciła `403`; nie podano liczby jej URL-i. Daty `lastmod` w sitemap są deklaracjami nadawcy, nie potwierdzeniem zmian treści. Dla przykładu mapa deklaruje `2026-06-10T17:12:28+02:00` przy `torty2/`, a `2021-11-23T23:16:33+01:00` przy stronie głównej. [W3]

W badanej próbie wszystkie wymienione URL-e treści [W4–W8] zwracały `200`. Z kolei `/?p=4517` zwracał `404`. Ten adres jest mimo to obecny jako link o etykiecie „TORTY” w stopce RAW HTML co najmniej strony głównej, kontaktu i „O Nas”, podczas gdy podstawowa nawigacja prowadzi do działającego `/torty2/`. To jest stwierdzenie o konkretnym odczycie linku i odpowiedzi HTTP, nie pomiar wpływu na indeksację. [W4, W6–W9]

## Metadane i struktura RAW HTML

Wszystkie niżej opisane dokumenty mają `lang="pl-PL"`. W badanej próbce nie znaleziono `meta name="description"`, metadanych Open Graph ani Twitter Cards. Meta robots na każdej z badanych stron ma wyłącznie wartość `max-image-preview:large`; nie znaleziono w tej próbce `noindex`. [W4–W8]

| URL | HTTP | `<title>` | Canonical | H1 / H2 w RAW HTML |
|---|---:|---|---|---|
| `/` | 200 | `CUKIERNIA SŁODKOŚCI AMELKI – ARKADIUSZ WOJTAN` | `/` | brak H1, brak H2 |
| `/nasze-wypieki/` | 200 | `Nasze Wypieki – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1: „Nasze Wypieki”; brak H2 |
| `/torty2/` | 200 | `TORTY – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1 i H2: „TORTY” |
| `/kontakt-3/` | 200 | `Kontakt – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1: „Kontakt”; brak H2 |
| `/o-nas-2/` | 200 | `O Nas – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1: „O Nas”; brak H2 |
| `/ciasta/` | 200 | `CIASTA – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1 i H2: „CIASTA” |
| `/ciastka/` | 200 | `CIASTKA – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1 i H2: „CIASTKA” |
| `/sklady-surowcowe/` | 200 | `Składy Surowcowe – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1: „Składy Surowcowe”; H2: „CIASTA” |
| `/ciastomat/` | 200 | `CIASTOMAT – CUKIERNIA SŁODKOŚCI AMELKI` | self | H1 i H2: „CIASTOMAT” |

Na stronie głównej komunikat oferty i zakotwiczone sekcje są zapisane jako H3, m.in. „NASZA OFERTA”, „ZAMÓWIENIA”, „TORTY”, „OFERTA TORTÓW”, „CIASTA” i „CIASTKA”; nie ma tam H1. Ten opis dotyczy semantyki zwróconego dokumentu, nie jego oceny wizualnej. [W4]

Tytuł ze starego zrzutu SERP („CUKIERNIA SŁODKOŚCI AMELKI – ARKADIUSZ WOJTAN”) jest identyczny z aktualnie odczytanym elementem `<title>` strony głównej. Ponieważ data zrzutu oraz sposób wyboru tytułu przez Google nie są znane, zgodność tekstu **nie dowodzi**, że Google pobrał tytuł z tej wersji dokumentu. [Źródło 2, W4]

## Treść a intencja „tort urodzinowy Myślenice”

Treść ofertowa jest obecna w serwerowo zwróconym HTML, a nie wyłącznie w późniejszej odpowiedzi JavaScript:

- Strona główna deklaruje wypiek ciast, ciasteczek i tortów na naturalnych składnikach na śluby, komunie, chrzciny, imieniny, **urodziny** i rocznice; opisuje również torty w śmietanie i masie cukrowej oraz nadruk na opłatku waflowym. [W4]
- „Nasze Wypieki” ma H1 i nagłówek „SŁODKOŚCI NA KAŻDĄ OKAZJE”; w głównej treści wymienia urodziny wśród okazji i linkuje do działu tortów. [W5]
- `/torty2/` ma H1 „TORTY”, bezpośrednio mówi „Tworzymy torty na każdą okazję: urodziny wesela komunie chrzciny”, podaje listę smaków oraz dekoracje według życzeń, różne kształty, śmietanę/masę cukrową i nadruk waflowy. W RAW HTML widoczne są także etykiety galerii: „TORTY URODZINOWE”, „TORTY WESELNE”, „TORTY NA KOMUNIĘ ŚWIĘTĄ”, „TORTY NA CHRZCINY” i „TORTY OKAZJONALNE”. [W6]
- Na stronie „O Nas” firma podaje datę powstania 18 maja 2013 r. oraz deklaruje autorskie torty według własnego pomysłu i projektu klienta, wydruki na opłatku jadalnym i torty z postaciami z bajek. [W8]

W ośmiu zbadanych dokumentach treści [W4–W8] nie wystąpiła dokładna ciągła fraza `tort urodzinowy` ani `torty urodzinowe` w RAW HTML. „Urodziny” występują na stronie głównej, „Nasze Wypieki” i w treści `/torty2/`; „Myślenice” jest dostępne w powtarzanym bloku kontaktowym. Nie stwierdzono na tych stronach RAW HTML ciągłego sformułowania `tort urodzinowy Myślenice`. Nie jest to dowód, że wyszukiwarka nie potrafi połączyć tych sygnałów ani że nie istnieje inny URL poza próbą. [W4–W8]

## Architektura, linkowanie i obrazy

W globalnej nawigacji RAW HTML występują linki do: strony głównej, „Nasze Wypieki”, „CIASTA”, „TORTY” (`/torty2/`), „CIASTKA”, „Składy Surowcowe”, „O Nas” i „Kontakt”. Te grupy linków są powtórzone w dokumencie (nagłówek/stopka). Mapa witryny dodatkowo ujawnia indeksowalne taksonomie, w tym tag `urodzinowe`; jego dokument przy próbie GET zwrócił `403`, więc nie opisano jego HTML ani statusu indeksowego poza obecnością w sitemap. [W3–W8]

Liczności elementów `<img>` w RAW HTML są następujące: 12 na stronie głównej, 73 na `/torty2/`, 37 na `/ciasta/` i 28 na `/ciastka/`. Po odjęciu dwóch obrazów logo z poprawnym `alt="CUKIERNIA SŁODKOŚCI AMELKI"`:

- na `/torty2/` 71 z 71 pozostałych elementów obrazu ma pusty albo brakujący `alt`;
- na `/ciasta/` 35 z 35, a na `/ciastka/` 26 z 26 ma pusty albo brakujący `alt`;
- na stronie głównej pięć bezpośrednio wskazanych zdjęć (`sklep_zew.jpg`, `sklep.jpg`, `tort_IMG_20210619_111747.jpg`, `Rolada-makowa-1024x577-2.jpg`, `Babeczki.jpg`) ma pusty `alt`; obecne są też elementy lazy-load z `data-src`.

To są liczby atrybutów DOM, nie test tego, które obrazy są finalnie widoczne w konkretnym viewportcie, nie ocena jakości zdjęć i nie pomiar Google Images. [W4, W6, W8]

## Lokalna tożsamość, kontakt, zamówienie, cena i sygnały zaufania

W globalnym bloku kontaktowym, widocznym również w RAW HTML kontaktu, znajdują się:

- nazwa używana w treści/stopce: „Cukiernia Słodkości Amelki”;
- adres: **32-400 Myślenice, ul. Armii Krajowej 10**;
- linki telefoniczne: **+48 730-191-555** (`tel:0048730191555`) i **+48 502-121-724** (`tel:0048502121724`);
- link e-mail: **cukiernia@slodkosci-amelki.pl**;
- link do Instagrama: `https://www.instagram.com/slodkosci.amelki/`. [W4–W8]

Nazwa właściciela „Arkadiusz Wojtan” występuje w `<title>` strony głównej i w widocznym wcześniej zrzucie SERP. W zbadanym HTML nie ma deklaracji JSON-LD łączącej tę osobę z organizacją lub adresem. [Źródło 2, W4]

Strona `/ciastomat/` zawiera oddzielną informację: „Zapraszamy do naszego ciastomatu na ul. Słowackiego 53 w Myślenicach przy sklepie Kaufland obok pralni”. Jest to treść lokalizacyjna tej podstrony; nie przesądza statusu punktu, godzin ani danych profilu biznesowego. [W8]

Mechanizm kontaktu jest potwierdzony, lecz nie został wykonany: `/kontakt-3/` zwraca formularz `POST` Contact Form 7 z polami „Twoje Imię”, „Twój adres e-mail”, „Temat / zamówienie” i „Twoja wiadomość”, obok telefonów i e-maila. Próbka nie wykazała koszyka, płatności, dostępności terminów ani przejścia zamówienia; nie wysyłano testowego formularza. [W7]

W RAW HTML badanych dokumentów nie znaleziono tekstów `cena`, `cennik`, `zł`, `odbiór` ani `dostawa`. To opis zakresu widocznej treści HTML, a nie twierdzenie, że firma nie wycenia lub nie realizuje odbioru/dostawy przez telefon, formularz, Instagram lub kanał poza próbą. [W4–W8]

Próbka nie zawiera JSON-LD `Review`/`AggregateRating` (nie zawiera w ogóle bloków JSON-LD) ani tekstu ocen/recenzji w przeanalizowanej treści głównej. Link do Instagrama jest potwierdzonym odnośnikiem zewnętrznym, ale jego zawartość, liczba obserwujących i opinie nie były badane. Nie audytowano GBP. [W4–W8]

## Schema i reprezentacja encji

W RAW HTML nie znaleziono ani jednego `<script type="application/ld+json">` na stronie głównej ani w badanych podstronach. Strona główna ma mikroformat `itemscope itemtype="http://schema.org/WebPage"`, a podstrony [W5–W8] dodatkowo mikroformaty `BreadcrumbList` i `ListItem`. W tej próbce nie ma wykrywalnego JSON-LD typu `LocalBusiness`, `Organization`, `Person`, `FoodEstablishment`, `Product`, `Offer`, `PostalAddress` ani relacji `@id`/`sameAs`. [W4–W8]

To ustala stan konkretnej warstwy HTML i nie stanowi rozstrzygnięcia o encji w grafie Google, danych GBP, katalogach ani danych, które mogłyby być dodane przez inne systemy poza tymi dokumentami.

## GEO i AIO — fakty oraz brakujące pomiary

- Treść oferty, kontakt i lokalizacja są obecne w odpowiedziach HTML `200` bez potrzeby wykonania JavaScript, przynajmniej dla adresów [W4–W8]. Nie przeprowadzono porównania z wyrenderowanym DOM, dlatego różnice wizualne, interakcje galerii oraz działanie formularza po JS pozostają nieustalone. [W4–W8]
- `robots.txt` nie wyklucza ogólnie `User-agent: *` poza `/wp-admin/`; `llms.txt` zwraca `404`. Nie testowano osobno identyfikatorów crawlerów AI, ich logów ani pobrania przez konkretny silnik. [W2]
- W meta robots badanej próbki istnieje `max-image-preview:large`; nie zmierzono wystąpienia AI Overviews/AI Mode, cytowań generatywnych, dostępności tych funkcji dla tego zapytania ani żadnego związku między tą dyrektywą a widocznością. [W4–W8]
- Brak meta description, OG/Twitter Cards i JSON-LD w badanym RAW HTML nie pozwala sam w sobie przewidzieć fragmentu Google, podglądu społecznościowego, rich resultu, AIO ani rankingu. Do tego potrzebne byłyby odrębne pomiary indeksu, wyników i renderowania.

## Luki pomiaru i ostrożność interpretacyjna

- Nie ustalono bieżącego rankingu organicznego, widoczności Local Pack/Map, danych GBP, liczby opinii, cytowań zewnętrznych ani linków przychodzących. Stary zrzut nie wystarcza do ustalenia żadnej z tych wartości.
- Nie pobrano ani nie zweryfikowano wszystkich adresów ze wszystkich pięciu składowych sitemap; w szczególności składowa formatów wpisów i strony taksonomii zwracały `403` w momencie próby.
- Nie wykonano testów mobilnych, wydajności, dostępności, zasobów blokujących renderowanie, odpowiedzi na różnych lokalizacjach ani testu danych strukturalnych w walidatorach.
- Nie ma danych o logach crawlerów, Google Search Console, Bing Webmaster Tools, ruchu, konwersjach ani realnym ukończeniu zamówienia.

Powyższe ograniczenia oznaczają, że raport dokumentuje dostępne fakty techniczne i treściowe, ale nie przypisuje im przyczynowego wpływu na widoczny na historycznym zrzucie wynik ani na przyszłe rankingi.
