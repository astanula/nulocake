# Porównanie GBP: Słodkości Amelki i nulo.cake — „tort urodzinowy Myślenice”

## Cel, zakres i granice wniosku

Niniejszy dokument porównuje **publicznie potwierdzalne informacje o
Profilu Firmy w Google (GBP)** dla zapytania `tort urodzinowy Myślenice`.
Nie jest audytem witryn, deklaracją bieżącej pozycji ani instrukcją edycji
profilu bez praw właściciela.

Podstawowe materiały wejściowe to:

* [`slodkosci-amelki-gbp.md`](./slodkosci-amelki-gbp.md) — częściowy,
  publiczny odczyt z 2026-12-09;
* [`nulocake-gbp.md`](./nulocake-gbp.md) — częściowy, publiczny odczyt z
  2026-12-09;
* lokalne raporty witryn, użyte **wyłącznie jako materiał pomocniczy do
  rozpoznania marki i rzeczywistych danych operacyjnych**, a nie jako dowód
  pól GBP.

W raporcie rozróżniono trzy poziomy dowodu:

1. **bezpośredni odczyt karty Google** — otwarta, jednoznaczna karta miejsca
   z trwałym linkiem/identyfikatorem i widocznym polem;
2. **źródło pośrednie** — publiczny katalog, indeks lub replikacja danych
   Map; może być pomocny, ale nie potwierdza aktualnego ustawienia w GBP;
3. **zrzut historyczny** — pojedynczy kadr SERP/Map bez znanego czasu,
   urządzenia, pełnej listy oraz kontroli lokalizacji i personalizacji.

Wykonano wyłącznie dozwolony publiczny odczyt bez logowania; nie wykonano
zmian ani nie korzystano z danych konta właściciela.
Wcześniejsza próba uruchomienia Edge przez Playwright dla nulo.cake została
zatrzymana przez politykę administracyjną blokującą tryb headless i zdalne
debugowanie. Polityki tej nie obchodzono i nie należy jej obchodzić.

## Oficjalne ramy Google

Poniższe kroki opierają się na materiałach Google, a nie na przypuszczeniu,
że samo wypełnienie profilu zapewni widoczność.

| ID | Oficjalne źródło | Istotna zasada |
| --- | --- | --- |
| G1 | [Google: Poprawianie pozycji w lokalnych wynikach wyszukiwania](https://support.google.com/business/answer/7091?hl=pl) | Google wskazuje trzy główne czynniki lokalne: **trafność, odległość i rozpoznawalność**. Kompletne i aktualne dane pomagają dopasować profil; lepszej pozycji nie można zażądać ani kupić. |
| G2 | [Google: Wskazówki na temat umieszczania informacji o firmie](https://support.google.com/business/answer/3038177?hl=pl) | Firma powinna być przedstawiona tak, jak w świecie rzeczywistym, podać dokładny adres **lub** obszar, użyć najmniejszej potrzebnej liczby trafnych kategorii i mieć jeden profil na firmę. Dokument określa też zasady firm stacjonarnych, hybrydowych i działających na obszarze. |
| G3 | [Google: Zarządzanie kategorią działalności](https://support.google.com/business/answer/7249669?hl=pl) | Kategoria podstawowa ma opisywać firmę, być możliwie szczegółowa i pochodzić z listy Google; nie wolno tworzyć kategorii ani używać ich jak listy słów kluczowych/usług. |
| G4 | [Google: Wskazówki dotyczące uzyskiwania większej liczby opinii](https://support.google.com/business/answer/3474122?hl=pl) | Można prosić klientów o opinię linkiem/QR i odpowiadać na nią. Opinie muszą odzwierciedlać realne doświadczenia; zachęty za opinię, jej zmianę lub usunięcie negatywnej są zakazane. |
| G5 | [Google: Wskazówki dotyczące zdjęć firmy](https://support.google.com/business/answer/6123536?hl=pl) | Zdjęcia powinny odzwierciedlać rzeczywistość, odpowiadać kategorii i spełniać wymagania treści/jakości; widoczność materiałów właściciela wymaga zweryfikowanego profilu. |

## Macierz dowodowa

### 1. Identyfikacja profilu i podstawowe pola

| Temat | Słodkości Amelki | nulo.cake | Rodzaj i siła dowodu | Wniosek operacyjny |
| --- | --- | --- | --- | --- |
| Jednoznaczny URL GBP / CID / `place_id` | Nie ustalono. Istnieje odtwarzalny [URL wyszukiwania Maps](https://www.google.com/maps/search/?api=1&query=Cukiernia%20S%C5%82odko%C5%9Bci%20Amelki%2C%20Armii%20Krajowej%2010%2C%20My%C5%9Blenice), ale nie jest on URL-em konkretnej wizytówki. | Nie potwierdzono URL-a, CID ani `place_id`. Odtwarzalne są wyłącznie wyszukiwania Maps dla nazwy/adresu. | Brak bezpośredniej karty dla obu porównywanych wpisów w dostępnej dokumentacji. | Najpierw ustalić tożsamość i stabilny link; nie tworzyć profilu nulo.cake „na próbę”. |
| Marka / podmiot rozpoznawczy | `Cukiernia „Słodkości Amelki”`, Armii Krajowej 10, 32-400 Myślenice, tel. `+48 730 191 555`, domena `slodkosci-amelki.pl` są spójne pomiędzy stroną firmy i M2. Nazwa prawno-handlowa z WWW: „CUKIERNIA SŁODKOŚCI AMELKI – ARKADIUSZ WOJTAN”. | Materiał projektu podaje markę `nulo.cake`, `nulocake.pl`, tel. `+48 500 268 600`, `kontakt@nulocake.pl`, Krzyszkowice 756 oraz profile Instagram/Facebook. | Amelki: źródło pośrednie + źródło własne. Nulo: wyłącznie strona/konfiguracja projektu, **nie GBP**. | Te dane są kluczami do ręcznego dopasowania ewentualnej wizytówki nulo, nie dowodem jej zawartości. |
| Nazwa widoczna w GBP | M2 podaje `Cukiernia "Słodkości Amelki"`; zgodne z jednym historycznym widokiem listy. | Nieustalona. | Amelki: pośredni. Nulo: brak. | Nie wnioskować, że nazwa nulo w GBP brzmi tak samo jak na witrynie. |
| Adres / pin | M2 podaje Armii Krajowej 10; punkt nie został sprawdzony na aktualnej karcie. | Nieustalone w GBP; adres Krzyszkowice 756 jest tylko informacją projektu. | Amelki: pośredni. Nulo: brak GBP. | Adres, pin i widoczność adresu nulo wymagają oddzielnej decyzji kwalifikacyjnej. |
| Telefon i witryna w GBP | M2 podaje `+48 730 191 555` i `https://slodkosci-amelki.pl/`; strona podaje też drugi telefon, którego nie potwierdzono jako pola GBP. | Nieustalone. | Amelki: pośredni. Nulo: brak GBP. | Nie kopiować telefonu, witryny lub adresu z WWW do profilu bez dostępu właściciela i weryfikacji. |
| Kategorie | M2: `Pastry Shop`; historyczny zrzut H2: `Cake shop`. Nie ustalono kategorii głównej, dodatkowych ani bieżącego stanu. | Nieustalone. Typ `Bakery` w JSON-LD nulo.cake nie jest kategorią Google. | Amelki: źródło pośrednie / historyczny zrzut. Nulo: brak GBP. | Nie ma podstaw, by porównywać kategorie jako obecne ustawienia. |
| Godziny, dostawa, atrybuty | M2/M3 publikują godziny; M3 podaje „No delivery” i dalsze atrybuty. Żadne z nich nie zostały odczytane z aktualnej karty. | Nieustalone. Projekt mówi o odbiorze osobistym po uzgodnieniu terminu i godziny; nie potwierdza to godzin ani dowozu w GBP. | Wyłącznie pośrednie dla Amelki; brak GBP dla nulo. | Nie zakładać dowozu, stałych godzin, atrybutów ani kanałów odbioru dla nulo. |
| Opis, produkty/usługi, posty, CTA | Nieustalone na aktualnej karcie. Witryna Amelki opisuje torty i inne wypieki, ale nie dowodzi sekcji GBP. | Nieustalone na aktualnej karcie. Ceny, formularz, oferta i kontakty z witryny nie są polami GBP. | Dane witryn są odrębnym źródłem. | Wypełnić wyłącznie rzeczywiste pola dostępne po identyfikacji i weryfikacji profilu. |
| Zdjęcia | Aktualnej galerii, liczby, dat i autorów nie potwierdzono. Historyczny kadr zawiera jedną miniaturę, lecz nie dowodzi obecnej galerii. | Nieustalone; brak odczytanego publicznego profilu nie dowodzi braku zdjęć. | Historyczny zrzut / brak odczytu. | Ocenić zdjęcia dopiero na potwierdzonej karcie. |

### 2. Oceny, opinie i zrzuty

| Obserwacja | Źródło i status | Czego **nie** można z niej wywnioskować |
| --- | --- | --- |
| `4,7 / 5` i `32` opinie dla Amelki | M2, publiczna replikacja danych Maps odczytana 2026-12-09; **źródło pośrednie**. | Nie jest to odczyt bieżącej karty Google ani ustalona liczba aktualna. |
| `4,7 / 5` i `33` opinie dla Amelki | M3, katalog deklarujący własną aktualizację „listopad 2026”; **źródło pośrednie**. | Nie jest to potwierdzenie, że Google w danym momencie pokazywał 33, ani dowód zmiany z 32 na 33. |
| `4,7` i `(13)` na karcie Amelki | Historyczny lokalny zrzut H2 z rozwiniętej listy Places; bez znanego czasu wykonania; **zrzut historyczny**. | Nie jest bieżącą liczbą opinii i nie wyjaśnia rozbieżności 32/33. |
| Brak nulo.cake w widocznych fragmentach zrzutów | H1/H2 to pojedyncze, historyczne kadry dla widocznego zapytania i lokalizacji Myślenice. | Nie dowodzi braku GBP, braku kategorii/zdjęć/opinii ani stałej pozycji poza kadrem. |

**Rozbieżność 33 vs 32.** Są to dwie różne wartości podane przez dwa
źródła pośrednie o różnych deklarowanych momentach aktualizacji. Nie należy
forsować żadnej z nich jako wartości aktualnej, sumować ich ani wyprowadzać
z nich trendu. Jedyny właściwy krok to jednorazowy, datowany odczyt liczby i
oceny z **bezpośrednio otwartej karty Google** po ustaleniu CID/`place_id`;
w raporcie należy zapisać dokładny URL, datę, strefę czasową i metodę
odczytu.

### 3. Widoczność dla zapytania — tylko dowód z kadru

* H1 pokazywał trzy wyniki modułu „Places”; Amelki nie było w tych trzech.
* H2, odrębny historyczny widok rozwiniętej listy, pokazywał Amelki jako
  siódmy widoczny wynik, po Cukierni Marszałek i przed JRD Sławicy.
* Raport nulo.cake notuje, że nulo nie było widoczne w przekazanych
  fragmentach.

Każdy z tych kadrów jest tylko pojedynczą obserwacją. Bez daty, pełnej listy,
pozycji wyszukującego, urządzenia, języka, personalizacji, filtrów i
powtarzalnej próby **nie jest rankingiem** i nie umożliwia porównania
widoczności marek.

## Interpretacja według trzech czynników lokalnych Google

Poniższe rozdzielenie odpowiada G1. Czynniki współdziałają; żadna obserwacja
nie udowadnia ich wagi dla jednego wyniku.

| Czynnik | Co można powiedzieć o Amelce | Co można powiedzieć o nulo.cake | Czego nie wolno twierdzić |
| --- | --- | --- | --- |
| **Trafność** | Pośrednio widoczna jest kategoria cukiernicza, a własna witryna opisuje torty na okazje, w tym urodziny. Bieżące kategorie, usługi i opis GBP są nieustalone. | Witryna opisuje domową pracownię tortów na zamówienie i odbiór w Krzyszkowicach, ale nie potwierdza żadnego pola GBP. | Że nulo ma określoną kategorię lub że sama fraza w treści zapewni dopasowanie/pozycję. |
| **Odległość** | Pośredni adres wskazuje Myślenice. | Projektowy adres odbioru wskazuje Krzyszkowice, nie Myślenice. | Że adres w granicach Myślenic „wygrywa”: Google uwzględnia położenie osoby szukającej, a przy jego braku dostępne informacje o lokalizacji. |
| **Rozpoznawalność** | Katalogi pośrednio pokazują ocenę i opinie; witryna oraz wzmianki mogą być sygnałami do dalszego badania. | Nie potwierdzono GBP, liczby opinii ani publicznej karty. Istnieją profile społecznościowe wskazane przez projekt, ale nie są odczytem GBP. | Że 32 albo 33 opinie przesądzają o przewadze, że brak odczytu oznacza zero opinii, lub że pojedynczy zrzut mierzy rozpoznawalność. |

## Priorytety i kroki możliwe do sprawdzenia

### P0 — ustalić encję i uniknąć duplikatu przed jakąkolwiek publikacją

1. **Utworzyć zatwierdzoną kartę faktów nulo.cake.** Właścicielka powinna
   potwierdzić dokładną markę używaną publicznie, telefon, domenę, e-mail,
   realny sposób kontaktu, sposób odbioru, faktyczne usługi oraz decyzję o
   widoczności lokalizacji. Źródłem wyjściowym mogą być dane projektu, lecz
   nie zastępują one potwierdzenia biznesowego.
   * **Walidacja:** jedna data zatwierdzenia i jedna osoba odpowiedzialna;
     porównanie z oznakowaniem, rachunkami/materiałami firmowymi, stroną,
     Instagramem i Facebookiem.

2. **Przeszukać i zgłosić istniejący profil zamiast tworzyć nowy.** Bez
   logowania, zgodnie z prawem, ręcznie przeszukać Mapy i Google co najmniej
   po: `nulo.cake`, `nulo cake`, pełnym adresie, telefonie, domenie, e-mailu
   oraz po połączeniach tych danych z Krzyszkowicami/Myślenicami. Sprawdzić
   również konto właścicielki pod kątem już zgłoszonych profili.
   * **Walidacja:** dla każdego kandydata zapisać URL z „Udostępnij”, nazwę,
     adres/obszar, telefon, domenę i — jeżeli dostępne — CID/`place_id`;
     odrzucić kandydata bez co najmniej dwóch zgodnych identyfikatorów.

3. **Jedna encja, jeden profil.** Jeżeli znajduje się profil zgodny z
   marką/danymi, przejąć lub zweryfikować prawa do niego, a nie dublować go.
   Jeżeli nie znajduje się żaden, utworzenie/zgłoszenie rozważać dopiero po
   kwalifikacji z P1. Jest to bezpośrednie zastosowanie zasady G2 o jednym
   profilu na firmę.
   * **Walidacja:** po zalogowaniu właścicielka widzi jeden profil oraz
     komplet danych dostępu; brak drugiej wizytówki dla tej samej działalności
     i lokalizacji.

### P1 — kwalifikacja i model adresu domowej pracowni

Obecnie znany opis projektu mówi jedynie: **odbiór osobisty w
Krzyszkowicach, termin i godzina ustalane przy zamówieniu**. Nie dowodzi
stałych godzin, dowozu, obsługi u klienta ani trwałego oznakowanego punktu.
Nie wolno dopisywać tych elementów, aby dopasować profil do modelu Google.

1. **Ustalić fakty przed wyborem modelu.** Udokumentować odpowiedzi na:
   czy klienci faktycznie przychodzą do rzeczywistej lokalizacji; czy pod
   wskazanym adresem jest stałe oznakowanie marki; czy w deklarowanych
   godzinach znajduje się tam osoba mogąca obsłużyć klienta; czy firma
   rzeczywiście świadczy usługę w lokalizacji klienta; oraz czy ma
   faktyczny, powtarzalny dowóz. W tym raporcie nie potwierdzono dowozu ani
   obsługi u klienta.

2. **Zastosować warunkowo odpowiedni wariant z G2.**
   * Jeśli nulo.cake przyjmuje klientów w rzeczywistej lokalizacji,
     utrzymuje tam trwałe oznakowanie i może ich obsłużyć w opublikowanych
     godzinach, należy stosować dokładny rzeczywisty adres i wyłącznie
     prawdziwe godziny. Jeżeli równocześnie faktycznie obsługuje obszar u
     klientów, G2 dopuszcza model hybrydowy — adres i obszar — pod warunkiem
     obecności personelu w godzinach obsługi.
   * Jeśli firma rzeczywiście dojeżdża do klientów, może być firmą działającą
     na obszarze: jeden profil dla siedziby/lokalizacji, obszar oparty na
     realnym zasięgu i ukryty adres, zgodnie z G2.
   * Sam odbiór po umówieniu nie jest w tym raporcie wystarczającym dowodem
     ani dla modelu hybrydowego, ani dla firmy obszarowej. Jeśli ustalone
     fakty nie mieszczą się jasno w zasadach, przed utworzeniem profilu
     należy uzyskać pisemną interpretację pomocy GBP, zamiast zgadywać.

3. **Nie stosować substytutów lokalizacji.** Nie używać wirtualnego biura,
   skrytki, adresu w Myślenicach dla lepszego dopasowania frazy, cudzej
   lokalizacji ani ręcznie przesuniętej pinezki. G2 wymaga dokładnego adresu
   lub obszaru i reprezentacji zgodnej z rzeczywistością.
   * **Walidacja P1:** właścicielka akceptuje wybrany wariant; adres/pin lub
     obszar, widoczność adresu, godziny i komunikat o odbiorze są identyczne
     w GBP oraz na stronie. Test zamówienia nie może sugerować dowozu ani
     stałego otwarcia, jeśli firma ich nie oferuje.

### P2 — kompletność profilu tylko po P0–P1

1. **Kategoria i oferta.** Wybrać z bieżącej listy Google jedną najtrafniejszą
   kategorię podstawową, która opisuje podstawową działalność jako firmę, a
   nie jako zbiór słów `tort`, `urodziny`, `Myślenice`. Dodatkowe kategorie
   ograniczyć do kilku tylko wtedy, gdy opisują realną działalność (G2/G3).
   Nie kopiować kategorii Amelki ani nie zakładać, że `Cake shop` /
   `Pastry Shop` są jej obecnymi ustawieniami.
   * **Walidacja:** kategoria odpowiada zdaniu „ta firma jest…”, jest
     dostępna na liście Google i jest zgodna z zatwierdzoną kartą faktów.

2. **Informacje operacyjne.** Uzupełnić nazwę zgodną z marką w świecie
   rzeczywistym, zatwierdzony telefon, domenę, właściwy wariant adresu/
   obszaru, atrybuty oraz godziny. Godziny specjalne dodać tylko dla
   faktycznych wyjątków. W opisie/usługach wymienić wyłącznie potwierdzone
   elementy: torty na zamówienie, realny proces kontaktu oraz warunki
   odbioru — bez domniemania dostawy, rezerwacji, cen, alergenów lub
   dostępności.
   * **CTA:** użyć tylko działania, które profil faktycznie udostępnia i
     które prowadzi do prawdziwego kanału, np. witryny lub telefonu. Nie
     obiecywać przycisku „Zamów”, wiadomości czy rezerwacji, dopóki nie są
     widoczne i obsługiwane.
   * **Walidacja:** odczyt publicznej karty oraz test kliknięcia w telefon/
     URL; porównanie z witryną i kartą faktów.

3. **Spójność encji.** Utrzymać jedną pisownię marki, ten sam telefon,
   domenę i model lokalizacji na witrynie, w JSON-LD, profilach społecznościowych
   i GBP. JSON-LD `Bakery`, mapa zbudowana z adresu oraz link „Wyznacz trasę”
   są elementami witryny; nie są `place_id` i nie mogą udawać potwierdzenia
   GBP.
   * **Walidacja:** arkusz NAP/encji zawiera źródło i datę każdego pola;
     ręczny przegląd canonical URL-i witryny, profili społecznościowych i
     bezpośredniej karty Maps nie wykazuje konfliktu.

4. **Zdjęcia.** Po weryfikacji profilu dodać rzeczywiste, aktualne zdjęcia
   tortów, procesu lub miejsca tylko w zakresie zgodnym z wybranym modelem
   adresu i prywatnością domowej pracowni. Nie publikować fasady/adresu
   wyłącznie dla „kompletności”, gdy adres ma być ukryty. Stosować wymogi G5,
   w tym obraz zgodny ze stanem faktycznym, bez nadmiernych przeróbek/AI.
   * **Walidacja:** każda fotografia ma właściciela praw, przedstawia realną
     ofertę i nie zdradza niezatwierdzonych danych prywatnych; po publikacji
     odczytać, co faktycznie wyświetla Google.

5. **Opinie i odpowiedzi.** Dopiero na zweryfikowanym, właściwym profilu
   udostępniać wszystkim rzeczywistym klientom oficjalny link/QR do opinii,
   np. po zakończonym odbiorze. Prośba ma być neutralna: nie żądać pięciu
   gwiazdek, określonego tekstu ani opinii tylko od zadowolonych klientów.
   Nie oferować rabatu, gratisu, losowania lub innej korzyści za opinię
   (G4). Odpowiadać rzeczowo i bez ujawniania danych zamówienia; zgłaszać
   wyłącznie treści naruszające zasady.
   * **Walidacja:** tekst prośby, automatyzacje i materiały przy odbiorze nie
     zawierają zachęty ani selekcji klientów; miesięczny rejestr odpowiedzi
     ma datę i nie zawiera danych osobowych.

### P3 — bezpośrednia walidacja w Maps/GBP i pomiar

1. **Odczyt przed/po.** Z publicznej, bezpośredniej karty każdego
   jednoznacznego profilu zapisać URL „Udostępnij”, CID/`place_id` (jeśli
   dostępne), datę/strefę, nazwę, kategorię, adres lub obszar, pin, telefon,
   WWW, godziny i wyjątki, atrybuty, CTA, ocenę/liczbę opinii, usługi/
   produkty oraz stan zdjęć. Zrzut ekranu opisać jako dowód stanu z danego
   momentu, nie jako trwałą prawdę.

2. **Kontrola Amelki.** Otworzyć wynik z M1, a po dopasowaniu nazwy, ulicy i
   telefonu skopiować konkretny URL karty. Dopiero wtedy odczytać ocenę i
   liczbę opinii, aby rozstrzygnąć stan *na moment odczytu*, nie historię
   32/33. Równocześnie oddzielić ewentualny `Ciastomat` przy Słowackiego 53
   od punktu Armii Krajowej 10.

3. **Kontrola nulo.** Wykonać P0–P2, a następnie publicznie potwierdzić, czy
   profil istnieje i czy jego publiczne pola odpowiadają zatwierdzonej karcie
   faktów. Jeśli nadal nie ma bezpośredniego odczytu, status brzmi wyłącznie:
   „profil niepotwierdzony w tej próbie” — nie „profil nie istnieje”.

4. **Panel obserwacji zapytania.** Co miesiąc wykonywać powtarzalną próbę
   `tort urodzinowy Myślenice` z zapisanym krajem/językiem, przybliżoną
   lokalizacją, urządzeniem, stanem zalogowania, datą i godziną. Notować
   typy modułów (Local Pack, Maps, wyniki organiczne, ewentualne funkcje AI),
   widoczne źródła i URL-e, ale nie przypisywać przyczynowości pojedynczej
   edycji. Uzupełnić to danymi Search Console, statystykami GBP dostępnych
   właścicielce i konwersjami kontaktowymi.
   * **Walidacja:** porównywać serię obserwacji z tym samym protokołem;
     pojedynczy wynik lub zrzut pozostaje tylko pojedynczą obserwacją.

## Stan końcowy porównania

* **Słodkości Amelki:** istnieje mocne dopasowanie encji między własną stroną
  a pośrednimi danymi miejsca dla Armii Krajowej 10, ale brak zapisanego,
  bezpośredniego URL-a konkretnego GBP. Kategorie, godziny, dostawa,
  atrybuty, zdjęcia, CTA i liczba opinii nie są w dokumentacji
  bezpośrednio potwierdzonymi polami bieżącej karty.
* **nulo.cake:** publicznego profilu nie udało się bezpiecznie przypisać do
  marki. To **nie jest dowód jego braku** ani braku kategorii, zdjęć,
  recenzji, godzin, adresu, CTA lub innych pól. Dane z witryny są materiałem
  do rozpoznania i weryfikacji, nie danymi GBP.
* **Dla frazy:** żaden pojedynczy kadr nie uzasadnia wniosku o stałej
  pozycji, przewadze lub trendzie. Działania trzeba prowadzić w kolejności:
  prawidłowa encja → brak duplikatu → kwalifikacja adresu → prawdziwe dane
  profilu → bezpośredni odczyt i powtarzalny pomiar.
