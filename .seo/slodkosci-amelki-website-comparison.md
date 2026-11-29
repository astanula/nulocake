# `tort urodzinowy Myślenice`: nulo.cake vs Słodkości Amelki

**Data odczytu:** 2026-12-09, 21:00 CET  
**Zakres:** SEO, GEO, AIO i ENT dla pojedynczej intencji lokalnej. GBP/Mapy są poza zakresem. Nie wysyłano formularzy, nie wykonywano zakupu, nie skanowano agresywnie i nie wykonano buildu ani pełnego test suite.

## Jak czytać raport

Są trzy różne rodzaje stwierdzeń:

* **[Fakt]** — odczytany kod repozytorium albo publiczny dokument HTTP `200` w tej próbie.
* **[Przewaga]** — bezpośrednio porównywalna cecha dokumentów, a nie wniosek o pozycji.
* **[Hipoteza]** — rzecz do zmierzenia; nie jest podana jako przyczyna rankingu.

Nie utożsamiam **Krzyszkowic** z **Myślenicami**. nulo.cake podaje odbiór w Krzyszkowicach i zaprasza klientów z Myślenic; Słodkości Amelki podają adres w samych Myślenicach. To są odmienne, prawdziwe komunikaty lokalne i nie należy ich „ujednolicać” przez deklarowanie odbioru w Myślenicach, jeśli go nie ma.

`repo` i `live` także rozdzielono. Cytat `path:line` mówi o aktualnym pliku roboczym; adres URL mówi o publicznej odpowiedzi w dniu odczytu. Publiczne wdrożenie jest częściowo zgodne z repozytorium (np. meta i JSON-LD kontaktu), lecz jego stan nie jest dowodem, że każda lokalna zmiana została już wdrożona.

## Krótki werdykt

nulo.cake ma bardzo dobry, bardziej konkretny niż konkurent **materiał transakcyjny**: cenę od porcji, rozmiary, smaki, opis odbioru i bogaty formularz. Ma też dobrze opisane własne realizacje. Słodkości Amelki mają natomiast prostszy, silniejszy sygnał **fizycznej obecności w Myślenicach**, dłużej opowiedzianą historię firmy i więcej rozdzielonych URL-i oferty/galerii.

Najrozsądniejsza droga do frazy nie jest kopiowaniem ich tekstu ani budowaniem strony-doorway. Najpierw należy uczynić istniejące `/oferta/`, `/galeria/`, `/kontakt/` i stronę główną jednoznacznie indeksowalnymi i połączonymi semantycznie wokół rzeczywistej oferty: **artystyczne torty urodzinowe na zamówienie, odbiór w Krzyszkowicach koło Myślenic**. Następnie dodać kompletne dane encji i pomiar. Osobna strona okazji ma sens dopiero, gdy powstanie unikalna, utrzymywana treść (realizacje, proces, FAQ i fakty o tej okazji), a nie wariant tego samego tekstu dla miejscowości.

## Źródła i ograniczenia

### Publiczne źródła

* **[P1]** [nulocake.pl](https://nulocake.pl/), [oferta](https://nulocake.pl/oferta/), [galeria](https://nulocake.pl/galeria/), [kontakt](https://nulocake.pl/kontakt/), [o mnie](https://nulocake.pl/o-mnie/), [robots.txt](https://nulocake.pl/robots.txt), [sitemap-index.xml](https://nulocake.pl/sitemap-index.xml), [llms.txt](https://nulocake.pl/llms.txt) — zwykły GET z nagłówkiem przeglądarkowym; pięć stron, `robots.txt` i sitemap zwróciły `200`, `llms.txt` zwrócił `404`.
* **[P2]** [Słodkości Amelki — strona główna](https://slodkosci-amelki.pl/), [torty](https://slodkosci-amelki.pl/torty2/), [kontakt](https://slodkosci-amelki.pl/kontakt-3/), [robots.txt](https://slodkosci-amelki.pl/robots.txt), [sitemap](https://slodkosci-amelki.pl/wp-sitemap.xml), [llms.txt](https://slodkosci-amelki.pl/llms.txt) — analogiczny zwykły GET; badane dokumenty treści oraz robots/sitemap zwróciły `200`, `llms.txt` `404`.
* **[P3]** Wynik wyszukiwarki dla zapytania `tort urodzinowy Myślenice` oraz pomocnicze `site:` z dnia odczytu. To tylko obserwacja tego dostawcy i chwili, nie pomiar Google ani dowód indeksacji/rankingu. Historyczny zrzut SERP i jego ograniczenia opisuje materiał wejściowy: `.seo/slodkosci-amelki-website.md`.
* **[P4]** [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) — dla AIO nie istnieje osobny „znacznik AIO”; fundamentem jest indeksowalność i kwalifikacja do zwykłego snippetu.

### Czego badanie **nie** ustala

Nie ustala bieżącej pozycji organicznej, Local Pack/Map, opinii, linków przychodzących, Core Web Vitals, danych Search Console/Bing Webmaster Tools, logów botów ani ukończenia zamówienia. Historyczny widok wyniku Amelki oraz pojedynczy wynik wyszukiwania [P3] nie mogą służyć do przypisania przyczyny pozycji. Nie badano GBP.

## Stan porównawczy

| Obszar | nulo.cake — potwierdzone | Słodkości Amelki — potwierdzone | Ocena dla intencji |
|---|---|---|---|
| **Adres i lokalny język** | `[Fakt]` Adres: `32-445 Krzyszkowice 756`; komunikat mówi o klientach z Krakowa, Myślenic i pobliskich miejscowości, a odbiór osobisty wskazuje Krzyszkowice (`src/config/contact.ts:3-22`, `src/pages/kontakt.astro:78-84`; live [P1]). | `[Fakt]` RAW HTML kontaktu i powtarzany blok kontaktowy podają `32-400 Myślenice, ul. Armii Krajowej 10` ([P2]; szczegółowy zapis odczytu w `.seo/slodkosci-amelki-website.md`). | **[Przewaga Amelki]** dosłowny adres w mieście z zapytania. **[Fakt na korzyść nulo]** lokalizacja odbioru i obsługiwany obszar są podane uczciwie. Nie wolno zmienić komunikatu nulo na „odbiór w Myślenicach”. |
| **Tytuł, opis, intencja** | `[Fakt]` live `/` ma tytuł z „Krzyszkowice, Myślenice, Kraków”, a `/oferta/` „Torty: oferta i cennik …”; oba mają unikalny description ([P1]). Źródło przekazuje te dane przez Layout (`src/pages/index.astro:25`, `src/pages/oferta.astro:14-17`, `src/layouts/Layout.astro:21-44`). | `[Fakt]` `/torty2/` ma tytuł `TORTY – CUKIERNIA SŁODKOŚCI AMELKI`; strona główna tytuł marki i właściciela. W badanej próbie brak `meta description` ([P2]). | **[Przewaga nulo]** meta-title/description są bliższe lokalnej intencji i ofercie. **[Potwierdzony brak nulo]** brak dokładnego, naturalnego wyrażenia „tort urodzinowy” w głównym H1 i title; to nie jest samo w sobie wada rankingowa, ale jest luka pokrycia intencji. |
| **Nagłówki i HTML dostępny bez JS** | `[Fakt]` Astro renderuje treść po stronie serwera: w pobranych HTML są H1 strony głównej, kontaktu i „O mnie” oraz kompletna treść oferty. `oferta` i `galeria` nie mają H1: oferta zaczyna sekcje H2 (`src/pages/oferta.astro:24-29`), galeria rozpoczyna się od kontenera (`src/pages/galeria.astro:45-92`). | `[Fakt]` treść i kontakt występują w RAW HTML; `/torty2/` ma H1 „TORTY”, główna w badaniu nie miała H1/H2. ([P2], szczegółowy audyt lokalny). | **[Potwierdzony brak nulo]** brak opisowego H1 na dwóch ważnych URL-ach. **[Przewaga nulo]** jego istotne dane ofertowe są w HTML, nie wyłącznie w aplikacji klienta. Należy po wdrożeniu ponownie sprawdzić surowy HTML i wyrenderowany DOM, ponieważ mechanizm snap po JS ukrywa nieaktywne sekcje. |
| **Architektura, realizacje i filtry** | `[Fakt]` sitemap zawiera pięć URL-i: `/`, `/oferta/`, `/galeria/`, `/kontakt/`, `/o-mnie/` (`astro.config.mjs:14-21`, live [P1]). Galeria buduje jedną kolekcję wszystkich plików, sortuje ją i rozdziela na kolumny; nie ma widocznego filtrowania po okazji ani indeksowalnych URL-i filtrów (`src/pages/galeria.astro:9-42`). Opisy 16 realizacji zawierają m.in. kilka tortów urodzinowych (`src/config/galleryDescriptions.ts:3-17`). | `[Fakt]` sitemap ujawnia osobne URL-e m.in. `/torty2/`, `/ciasta/`, `/ciastka/`, `/nasze-wypieki/`, `/o-nas-2/`, kategorie i tagi; RAW `/torty2/` zawiera galerie/etykiety okazji ([P2]). | **[Przewaga Amelki]** większa powierzchnia URL-i i osobny URL tortów. **[Przewaga nulo]** uporządkowana galeria z opisowymi altami, a nie tylko obrazami. **Wniosek architektoniczny:** istniejące filtry i treści zostały sprawdzone; nie ma czego „odblokować” dla urodzin. Najpierw wzbogacić aktualne URL-e; nie tworzyć `/tort-urodzinowy-myslenice/` jako kopii. |
| **Linkowanie wewnętrzne** | `[Fakt]` główna prowadzi do oferty, galerii, historii i kontaktu (`src/pages/index.astro:49-50`, `src/pages/index.astro:65-72`, `src/pages/index.astro:100-102`, `src/pages/index.astro:145-156`); na ofercie CTA kierują do kontaktu (`src/pages/oferta.astro:34`, `86`, `108`, `174`). Nawigacja ma stałe URL-e i CTA „Zamów” (`src/components/Navigation.astro:13`, `43-119`). | `[Fakt]` globalna nawigacja łączy ofertę, torty, ciasta, ciastka, o nas i kontakt. Historyczny audyt odnotował także stary link stopki `/?p=4517` zwracający `404` w tamtej próbie. | **[Przewaga nulo]** krótka, logiczna ścieżka oferta → kontakt. **[Przewaga Amelki]** więcej stron tematycznych. **[Hipoteza]** opisowe linki z istniejącej galerii/strony głównej do konkretnej sekcji „torty urodzinowe” oferty mogą ułatwić kojarzenie encji bez mnożenia URL-i. |
| **Treść, zaufanie, autorstwo** | `[Fakt]` nulo ma historię Magdy i zdjęcie z opisowym altem (`src/pages/o-mnie.astro:16-18`, `27-71`), indywidualny projekt (`src/pages/index.astro:56-64`) oraz 11 opinii w kodzie (`src/config/homeTestimonials.ts:2-46`, widok `src/pages/index.astro:106-140`). Źródło opinii, data i miejsce publikacji nie są w tym materiale podane. | `[Fakt]` strona „O nas” opisuje firmę od 18 maja 2013 r., autorskie torty i właściciela w tytule strony głównej; ma Instagram. Nie stwierdzono JSON-LD ocen/recenzji ani tekstu ocen w badanej próbce ([P2]). | **[Przewaga Amelki]** datowana historia działalności i połączenie marki z osobą są jasne w treści. **[Przewaga nulo]** bogatsze, konkretne testimoniale i portfolio. **[Potwierdzony brak nulo]** nazwisko/źródło/datowanie referencji nie są jeszcze częścią jednoznacznego, weryfikowalnego opisu encji. |
| **Cena i złożenie zamówienia** | `[Fakt]` `/oferta/` deklaruje 20 zł za porcję, zastrzega zależność końcowej ceny od porcji/dekoracji, publikuje tabelę porcji i średnic (`src/pages/oferta.astro:91-108`, `src/components/offer/CakeSizeGuide.astro:2-42`) oraz kroki od smaku/motywu do odbioru w Krzyszkowicach (`src/pages/oferta.astro:138-174`). Formularz zbiera m.in. smak, termin i pliki (`src/components/contact/ContactForm.astro:56-142`), kanały czatu działają obok formularza (`src/components/contact/ContactChannels.astro:6-50`). | `[Fakt]` kontakt ma telefony, e-mail i formularz; w zbadanym RAW HTML brak ceny/cennika, zasad odbioru/dostawy i pełnego procesu ([P2]). | **[Wyraźna przewaga nulo]** użytkownik i crawler dostają cenę startową, rozmiary oraz rzeczywisty następny krok. Jest to wartościowe dla SEO/GEO/AIO, niezależnie od pozycji. |
| **Indeksacja, canonical i metadata** | `[Fakt]` `robots.txt` dopuszcza `User-agent: *`, wskazuje sitemap; live sitemap wymienia pięć URL-i ([P1], `public/robots.txt:1-4`). Każdy pobrany live URL ma self-canonical i description; `lang="pl"` jest w layoucie (`src/layouts/Layout.astro:26-45`). | `[Fakt]` robots dopuszcza strony poza `/wp-admin/`, jest WordPress sitemap i canonicale. W badanej próbce brak description, OG i Twitter Cards ([P2]). | **[Przewaga nulo]** czyste canonicale, sitemap i description. **[Potwierdzony brak nulo]** brak Open Graph i Twitter/X Card w pobranym live HTML; nie stwierdzono image sitemap. To dotyczy podglądów i dystrybucji, nie jest deklaracją bezpośredniego wpływu na ranking. |
| **Obrazy** | `[Fakt]` galeria używa `astro:assets`, WebP wariantów, `loading="lazy"` i opisowych altów (`src/pages/galeria.astro:59-81`, `src/components/gallery/GalleryPreview.astro:33-39`). Opisy przedstawiają realne motywy urodzinowe, a nie ogólne słowa kluczowe. | `[Fakt]` w badanym `/torty2/` 71 z 71 nie-logo obrazów miało pusty/brakujący alt; strona miała wiele zdjęć ([P2], szczegółowa liczba w materiale wejściowym). | **[Wyraźna przewaga nulo]** semantyczne opisy obrazów i zoptymalizowane warianty. Zachować tę przewagę: alt ma opisywać faktycznie sfotografowany tort, nie dopisywać lokalizacji do każdego altu. |
| **Schema i encja (ENT)** | `[Fakt]` tylko `/kontakt/` publikuje JSON-LD `Bakery` z `@id`, NAP, `areaServed` i profilami społecznościowymi (`src/pages/kontakt.astro:6-34`; live [P1]). Nie znaleziono tego grafu na pobranych `/`, `/oferta/`, `/galeria/`, `/o-mnie/`. | `[Fakt]` w badanych dokumentach nie było JSON-LD; były mikroformaty WebPage/BreadcrumbList. Adres i telefony są obecne w tekście ([P2]). | **[Przewaga nulo]** zaczątek uporządkowanej encji. **[Potwierdzony brak nulo]** graf nie jest współdzielony przez wszystkie strony i nie modeluje twórczyni jako `Person`/`founder`, relacji strony/oferty/zdjęć ani stabilnego zestawu `@id`. Samo wdrożenie schema nie gwarantuje rich resultu ani pozycji. |
| **GEO, AIO i świeżość** | `[Fakt]` kluczowe fakty (cena, porcje, smak, odbiór, kontakt) są w HTML oferty/kontaktu [P1]. `llms.txt` to `404`; brak widocznych dat aktualizacji sezonowej oferty. | `[Fakt]` oferta i NAP są w RAW HTML, `llms.txt` to `404`; brak stwierdzenia o crawlerach AI poza ogólnym `User-agent: *` ([P2]). | **[Przewaga nulo]** szerszy, możliwy do cytowania zestaw faktów zamówienia. **[Wspólny brak]** brak `llms.txt` i brak pomiaru odpowiedzi silników/logów. **[AIO]** nie ma dowodu, że AIO/AI Mode pojawia się dla tej frazy albo cytuje którąkolwiek markę; zgodnie z [P4] nie należy wdrażać „schema AIO”. |

## Uwaga o frazie i intencji

`tort urodzinowy Myślenice` składa trzy potrzeby: typ tortu, okazję oraz bliskość/odbiór. Aktualne nulo.cake już pokrywa je **rozdzielnie**:

* „torty na zamówienie” + Myślenice w meta na `/` i `/oferta/`;
* motyw urodzin w instrukcji zamówienia (`src/pages/oferta.astro:147-169`);
* kilka realnych realizacji z „tort urodzinowy” w alcie (`src/config/galleryDescriptions.ts:3-17`);
* rzeczywisty adres odbioru w Krzyszkowicach koło Myślenic (`src/pages/kontakt.astro:78-84`).

To jest wartościowy fundament. Brakuje jednak pojedynczego, łatwego do wydzielenia przez wyszukiwarkę i model językowy fragmentu, który łączy te fakty bez obietnicy fałszywej lokalizacji. Nie jest to polecenie mechanicznego powtarzania frazy: wystarczy w istniejącym kontekście oferty/galerii jasno opisać kategorię i odbiór.

## Priorytety wdrożenia — bez doorway i bez kopiowania

### P0 — ujednolicić fakty encji i lokalizacji przed rozszerzeniem treści

1. **Jedna kanoniczna deklaracja lokalna.** Na stronie głównej, ofercie, galerii, kontakcie i w JSON-LD użyć tej samej, zatwierdzonej przez właścicielkę informacji: nazwa `nulo.cake`, twórczyni, adres odbioru `Krzyszkowice 756`, kontakt oraz prawdziwy obszar obsługi. Formuła powinna mówić „odbiór w Krzyszkowicach koło Myślenic”, nie „adres w Myślenicach”.  
   *Walidacja:* porównać tekst i JSON-LD na pięciu canonical URL-ach z zatwierdzoną kartą danych; ręcznie sprawdzić telefon, e-mail i linki profili.
2. **Wspólny graf encji na wszystkich URL-ach.** Rozszerzyć obecny model (`src/pages/kontakt.astro:6-34`) do jednego `@graph` ze stałymi `@id`: `Bakery`/organizacja, `WebSite`, `WebPage`, adres, logo/obraz i osoba twórczyni, gdy właścicielka zatwierdzi jej pełne dane. Powiązać `founder`, `publisher`, `mainEntity`/`about`, `areaServed`, `sameAs`. Nie wymyślać godzin, dowozu, ocen, geo ani nazwiska.  
   *Walidacja:* Schema Markup Validator i Rich Results Test po publikacji; test ma potwierdzić poprawny JSON i relacje, nie obiecać wyniku rozszerzonego.

### P1 — poprawić istniejące URL-e i ich odpowiedź na intencję

3. **Nadać opisowy H1 `/oferta/` i `/galeria/`; zachować obecny design.** H1 powinien naturalnie nazywać zawartość (oferta tortów na zamówienie / galeria tortów artystycznych), a H2 mogą pozostać sekcyjne. Nie potrzeba osobnej strony miejscowości.  
   *Walidacja:* GET i test renderowania: po jednym H1 na tych URL-ach; brak zmiany canonicali, treść widoczna bez JS.
4. **Dodać na istniejącej ofercie samodzielny blok odpowiedzi dla urodzin.** Na `/oferta/#...` opisać własnymi słowami, dla kogo są torty urodzinowe, jakie decyzje podaje klient (porcje, smak, motyw, termin) i że odbiór odbywa się w Krzyszkowicach koło Myślenic. Linkować do galerii realnych tortów urodzinowych i do obecnej instrukcji zamówienia. Wykorzystać obecne dane, a nie tekst konkurenta.  
   *Walidacja:* audyt HTML sprawdza jeden zwarty fragment z nagłówkiem, naturalne pokrycie okazji i lokalizacji, link do galerii oraz brak twierdzenia o odbiorze w Myślenicach.
5. **Uczytelnić portfolio bez tworzenia indeksowalnych parametrów.** Dodać widoczne, dostępne oznaczenia/kotwice „urodzinowe” do aktualnej galerii tylko dla rzeczywistych zdjęć z `GALLERY_IMAGE_DESCRIPTIONS`; z sekcji oferty prowadzić do niej linkiem. Nie generować indeksowalnych adresów typu `?miasto=myslenice`, stron dla każdego osiedla ani automatycznych duplikatów.  
   *Walidacja:* lista prac oznaczonych „urodzinowe” zgadza się z fotografiami i altami; brak nowej serii cienkich URL-i w sitemap.
6. **Zachować i doprecyzować przewagę zakupową.** Cena „20 zł za porcję” już ma kwalifikację końcowej wyceny (`src/pages/oferta.astro:99-102`). Utrzymać ją przy treści urodzinowej, a po zatwierdzeniu przez firmę dodać czas potrzebny na rezerwację, alergeny/wyłączenia oraz tylko faktyczne warunki transportu/dostawy.  
   *Walidacja:* każda liczba ma jednostkę, zakres i datę/warunek aktualności; informacja jest identyczna w ofercie, formularzu i danych strukturalnych, jeśli zostaną dodane.

### P2 — usprawnić dystrybucję, GEO i mierzalność

7. **OG/Twitter i obraz podglądu.** Wspólny Layout ma canonical i description (`src/layouts/Layout.astro:36-44`), ale live nie ujawnił OG/Twitter. Dodać `og:title`, `og:description`, `og:url`, `og:locale=pl_PL`, `og:image` oraz odpowiednik Twitter/X z realnym zdjęciem tortu.  
   *Walidacja:* Facebook Sharing Debugger/LinkedIn Post Inspector i zwykły GET potwierdzają pojedynczy, absolutny obraz i właściwy canonical.
8. **`llms.txt` jako mapa, nie sztuczka rankingowa.** Opcjonalnie opublikować prosty `llms.txt` generowany z tych samych zatwierdzonych danych: opis marki, adres odbioru, oferta, kontakt i canonical URL-e. Nie traktować go jako wymogu AIO ani źródła niezatwierdzonych faktów.  
   *Walidacja:* `200 text/plain`, linki `200`, zgodność faktów z HTML. Mierzyć później logi i cytowania, nie zakładać efektu.
9. **Świeżość i dowody zaufania.** Sezonowa grafika jest teraz jednocześnie nośnikiem terminu (`src/pages/oferta.astro:114-133`), dlatego datowane oferty i ważne warunki powinny mieć HTML-owy tekst oraz datę aktualizacji. Opinie można zachować, ale dopiero po zgodzie dodać źródło/okres i nie deklarować `AggregateRating`, jeśli brak zgodnych z politykami, dostępnych danych.  
   *Walidacja:* po sezonie usunąć/odświeżyć także tekst, alt, grafikę i datę; próba cytowania przez AI ma wskazać aktualny fakt, nie zeszłoroczny.
10. **Panel pomiaru, nie wniosek z jednego SERP.** Co miesiąc, z zapisaną lokalizacją/językiem/urządzeniem, rejestrować: zapytanie, obecność AIO/AI Mode, URL źródłowy/cytowanie, konkurentów i datę. Równolegle mierzyć Search Console (kliknięcia, wyświetlenia, zapytania, URL-e), Bing Webmaster Tools oraz zdarzenia kontaktowe (`tel:`, e-mail, formularz, kanały czatu).  
    *Walidacja:* porównanie serii czasowej przed/po zmianie z adnotacją o wdrożeniu; nie przypisywać zmiany pozycji pojedynczej edycji ani pojedynczej obserwacji.

## Kiedy rozważyć osobną stronę „torty urodzinowe”

**Nie teraz jako strona lokalizacyjna.** Po P0–P1 można rozważyć jeden kanoniczny URL tematyczny (bez „Myślenice” w adresie), tylko jeśli spełni wszystkie warunki:

1. ma własne realizacje wybrane z aktualnej galerii, własne odpowiedzi o porcjach/smakach/dekoracji i procesie;
2. ma unikalną wartość, której nie dubluje `/oferta/` — np. motywy dla dzieci i dorosłych, checklistę zamówienia i FAQ;
3. ma jeden prawdziwy komunikat odbioru w Krzyszkowicach koło Myślenic oraz linki z oferty, galerii i strony głównej;
4. pozostaje utrzymywana sezonowo i nie prowadzi do niej zestaw klonów „Kraków”, „Myślenice”, „Dobczyce” itd.;
5. przed publikacją da się odpowiedzieć: jakie zapytanie i jaki brak użytkownika ta strona obsługuje lepiej niż rozwinięta sekcja obecnej oferty?

Jeśli choć jeden warunek nie jest spełniony, lepszym rozwiązaniem pozostaje sekcja `#torty-urodzinowe` na `/oferta/` i kuratorowana część istniejącej galerii.

## Backlog weryfikacyjny po wdrożeniu

| Kontrola | Kryterium sukcesu | Nie jest dowodem |
|---|---|---|
| HTTP/HTML pięciu URL-i, robots i sitemap | `200`, samowskazujący canonical, właściwy `lang`, jeden description, pełny tekst ofertowy bez zależności od JS | indeksacji ani pozycji |
| GSC URL Inspection + sitemap | canonical wybrany przez Google jest oczekiwany; URL można indeksować | wzrostu dla jednej frazy |
| Schema Markup Validator / Rich Results Test | poprawny parsowalny graf bez wymyślonych pól | gwarancji rich resultu/AIO |
| Mobile render i ręczne przejście snap | H1/sekcje/linki są osiągalne, a treść nie znika przez interakcję | CWV bez pomiaru laboratoryjnego i terenowego |
| Link-preview debuggery | właściwy tytuł, opis i obraz | organicznego rankingu |
| Prompt panel i SERP dziennik | powtarzalna dokumentacja źródeł odpowiedzi i widocznych konkurentów | związku przyczynowego między pojedynczą zmianą a odpowiedzią AI |

## Rozdzielenie faktów od hipotez rankingowych

### Potwierdzone braki nulo.cake

* `/oferta/` i `/galeria/` nie mają H1 w aktualnym źródle.
* Na odczytanych live stronach nulo brak OG/Twitter i `llms.txt`.
* JSON-LD `Bakery` jest obecny na `/kontakt/`, nie na pozostałych czterech pobranych URL-ach; brak modelu twórczyni/pełnego grafu.
* Galeria nie ma obecnie filtra/URL-u kategorii „urodzinowe”; to sprawdzono w generatorze kolekcji, nie założono.
* Brakuje pomiarów GSC, logów botów, AI oraz GBP/Map.

### Potwierdzone przewagi konkurenta

* Fizyczny adres prezentowany w Myślenicach.
* Więcej rozdzielonych URL-i ofertowych i datowana historia działalności.
* H1 na badanej stronie tortów.

### Potwierdzone przewagi nulo.cake do zachowania

* Konkretne meta, canonicale, robots i krótka sitemap.
* Jasna cena startowa, porcje, rozmiary, smaki, proces zamówienia i prawdziwe miejsce odbioru.
* Opisane, zoptymalizowane realizacje z realnymi tortami urodzinowymi.
* Pierwszy, już użyteczny model `Bakery`, formularz z danymi potrzebnymi do wyceny oraz bezpośrednie ścieżki do kontaktu.

### Hipotezy do sprawdzenia, nie „powody pozycji”

* Adres Amelki w granicach miasta może być silniejszym sygnałem dopasowania lokalnego niż obszar obsługi nulo — wymaga danych SERP/Map i nie przesądza wyniku.
* Jasny blok „torty urodzinowe + odbiór w Krzyszkowicach koło Myślenic” na istniejącej ofercie może poprawić dopasowanie dokumentu i cytowalność — wymaga serii pomiarów.
* Większa liczba URL-i Amelki może poszerzać pokrycie tematów, ale może też tworzyć duplikację; sama liczba stron nie jest przewagą rankingową.
* Schema, `llms.txt`, OG i dodatkowa strona okazji nie gwarantują rankingu ani udziału w AIO; ich sens polega na jednoznaczności, dostępności i możliwości weryfikacji.
