# GBP: Kocie Oczko vs nulo.cake — `tort urodzinowy Myślenice`

> **Stan rozpoznania: 2026-12-09 · zakres: publiczny odczyt bez logowania.**  
> Ten dokument porównuje dowody, a nie deklaruje aktualnej konfiguracji profili. Kawiarnia Kocie Oczko przy **Szpitalnej 1c** i pracownia Kocie Oczko przy **Borzęcie 330** są dwiema oddzielnie obserwowanymi kandydatkami na wizytówkę. Ich ocen, liczby opinii, kategorii, godzin ani innych pól **nie wolno sumować ani przenosić** między kolumnami.

## 1. Decyzja operacyjna i granice pewności

1. **Nie tworzyć teraz profilu nulo.cake ani nie zgłaszać duplikatu.** Publicznego profilu marki nie udało się potwierdzić, ale to nie jest dowód, że go nie ma. Najpierw trzeba ustalić właściciela/menedżera istniejących wpisów oraz wyszukać warianty nazwy, telefonu, domeny i adresu w Mapach z działającym widokiem JavaScript.
2. **Brak odczytu pola nie oznacza braku pola.** „Nieustalone” oznacza, że pole nie zostało zaobserwowane w materiale; nie dowodzi, że jest puste lub nie istnieje.
3. **Raporty witryn i kod projektu służą wyłącznie do identyfikacji nulo.cake.** Nie są źródłem kategorii, opisu, usług, godzin, zdjęć ani innych ustawień GBP. To samo dotyczy oficjalnej witryny Kociego Oczka: w odczycie zwróciła `403`, więc nie potwierdza konfiguracji GBP.
4. Badanie nie używało logowania, edycji, zgłaszania zmian, prób weryfikacji ani obchodzenia ograniczeń. Próba uruchomienia Edge przez Playwright zatrzymała się przed nawigacją, ponieważ polityka administracyjna blokuje tryb headless i zdalne debugowanie. **Nie podejmowano i nie należy podejmować próby ominięcia tej polityki.**

### Legenda źródeł

| Symbol | Co oznacza | Jak interpretować |
|---|---|---|
| **[Z] zrzut** | historyczny widok wyników Google przekazany lokalnie | Dowód tego, co było widoczne w określonej chwili i widoku; nie bieżący odczyt profilu ani stała pozycja. |
| **[I] indeks publiczny** | rekord miejsca publicznie indeksowany poza bezpośrednią kartą Maps | Wskazuje kandydata i zgłoszone wartości; wymaga potwierdzenia na karcie Google. |
| **[D] weryfikacja bezpośrednia** | wynik bezpośrednio zaobserwowany w tej kontroli | W tym zakresie potwierdzono głównie charakter URL-i zapytań Maps i ograniczenie renderowania, nie szczegóły kart firm. |
| **[P] projekt** | dane w repozytorium/witrynie nulo.cake | Materiał do identyfikacji i kontroli spójności po odnalezieniu profilu; **nie** konfiguracja GBP. |

**Raporty źródłowe:** [Kocie Oczko — GBP](kocie-oczko-gbp.md) · [nulo.cake — GBP](nulocake-gbp.md).  
Pełne adresy zapytań Maps, publicznych rekordów oraz lokalnych zrzutów znajdują się w tych raportach. Nie są to substytuty permalinków GBP.

---

## 2. Macierz rozpoznania: trzy odrębne obiekty

| Pole | Kocie Oczko — **kawiarnia, Szpitalna 1c** | Kocie Oczko — **pracownia, Borzęta 330** | **nulo.cake, Krzyszkowice** |
|---|---|---|---|
| Rozpoznawana nazwa | `Cukiernia Kocie Oczko-Kawiarnia Myślenice` — [I], zbieżna z [Z]. | `Kocie Oczko- pracownia Cukiernicza` — [I], zbieżna z [Z]. Zachowano zaobserwowaną pisownię; nie normalizować jej bez karty. | `nulo.cake` — [P]. Nie potwierdzono, że jest nazwą wyświetlaną w GBP. |
| Lokalizacja / rozróżnienie | Szpitalna 1c, 32-400 Myślenice — [I]. To kawiarnia, **nie** Borzęta 330. | Borzęta 330, 32-400 Borzęta — [I]. To pracownia, **nie** Szpitalna 1c. | Krzyszkowice 756, 32-445 Krzyszkowice — [P], adres odbioru opublikowany w projekcie; niepotwierdzony jako adres GBP. |
| Dokładny URL profilu, CID, `place_id` | **Nieustalone.** Bezpośredni link był URL-em zapytania Maps, nie permalinkiem karty — [D]. | **Nieustalone.** Jak obok — [D]. | **Nieustalone.** Nie znaleziono bezpiecznie przypisywalnej karty, CID ani `place_id` — [D]. |
| Czy profil jest potwierdzony w tym badaniu | Rozpoznawalny kandydat po nazwie + adresie; bieżąca karta nie została odczytana — [I]/[Z]. | Rozpoznawalny kandydat po nazwie + adresie; bieżąca karta nie została odczytana — [I]/[Z]. | **Niepotwierdzony publicznie.** To wynik ograniczonego badania, a nie dowód braku profilu — [D]. |
| Kategoria | `Pastry Shop` zgłasza indeks — [I]. [Z] pokazywał `Patisserie`. Nie ustalono kategorii głównej ani dodatkowych. | `Pastry Shop` zgłasza indeks — [I]. [Z] pokazywał `Patisseries`. Nie ustalono kategorii głównej ani dodatkowych. | Brak potwierdzonej kategorii GBP — [D]. Typ `Bakery` w Schema.org jest wyłącznie [P], nie kategorią Google. |
| Ocena i liczba opinii — **bez sumowania** | [I] `4,8/5`, `129` opinii. [Z] historycznie `4,8/5`, `139` opinii. Rozbieżność nie dowodzi spadku. | [I] `4,6/5`, `16` opinii. [Z] historycznie `4,6/5`, `17` opinii. Rozbieżność nie dowodzi spadku. | Brak potwierdzonej oceny i liczby opinii — [D]. |
| Telefon | Kandydat z indeksu: `+48 731 768 088` — [I], niepotwierdzony w GBP. | Kandydat z indeksu: `+48 572 588 220` — [I], niepotwierdzony w GBP. | `+48 500 268 600` — [P], niepotwierdzony jako telefon wpisany do GBP. |
| Witryna | Indeks wskazuje `https://cukiernia-kocieoczko.pl/` — [I]. Nie potwierdzono jej pola w GBP; bezpośrednie pobranie witryny dało `403` — [D]. | Ten sam kandydat URL z indeksu — [I], niepotwierdzony w GBP. | `https://nulocake.pl/` — [P], niepotwierdzony jako URL GBP. |
| Godziny | [I]: pn–czw `07:30–18:00`, pt `07:30–20:00`, sob `08:00–20:00`, nd `10:00–18:00`. [Z] pokazywał tylko chwilowy status „Closed · Opens 7:30 am Thu”. Brak potwierdzenia bieżących i specjalnych godzin. | [I]: pn–czw `07:30–18:00`, pt `07:30–20:00`, sob `07:30–20:00`, nd `10:00–18:00`. [Z] pokazywał chwilowy status jak obok. Brak potwierdzenia bieżących i specjalnych godzin. | Brak potwierdzonych godzin GBP — [D]. [P] mówi o odbiorze po uzgodnieniu terminu i godziny, nie o ustawionych godzinach profilu. |
| Usługi, produkty, menu, opis | **Nieustalone** — nie odczytano bezpośredniej sekcji — [D]. | **Nieustalone** — nie odczytano bezpośredniej sekcji — [D]. | Brak potwierdzonych pól GBP — [D]. Projekt opisuje domową pracownię tortów na zamówienie — [P], co nie dowodzi usług/opisu w profilu. |
| Atrybuty realizacji | [Z] historycznie: `In-store shopping`. Aktualność i pełna lista nieustalone. | [Z] historycznie: `No delivery`. Aktualność i pełna lista nieustalone. | Nieustalone — [D]. Projekt deklaruje odbiór osobisty i obszar klientów, ale nie jest to atrybut Google — [P]. |
| Zdjęcia | [Z] widoczna miniatura wypieku/tortu. Liczba, autorzy, aktualność i typy zdjęć nieustalone. | [Z] widoczna miniatura wypieku/tortu. Liczba, autorzy, aktualność i typy zdjęć nieustalone. | Brak potwierdzonej galerii — [D]. |
| CTA / akcje | Nie potwierdzono: telefon, WWW, trasa, zamówienie, rezerwacja, wiadomość — [D]. | Nie potwierdzono: telefon, WWW, trasa, zamówienie, rezerwacja, wiadomość — [D]. | Nie potwierdzono żadnej akcji — [D]. Link „Wyznacz trasę” na stronie jest linkiem adresowym [P], nie akcją profilu. |
| Opinie, odpowiedzi właściciela, świeżość | Treści, daty i odpowiedzi nie zostały pobrane; brak obserwacji nie dowodzi braku aktywności. | Treści, daty i odpowiedzi nie zostały pobrane; brak obserwacji nie dowodzi braku aktywności. | Nie potwierdzono profilu ani opinii. |

### Co faktycznie pokazują zrzuty dla zapytania

Widok [Z] dla `tort urodzinowy Myślenice` pokazał kawiarnię Szpitalna 1c jako pierwszą w widocznym bloku trzech miejsc i pierwszą w widocznej części rozwiniętej listy; pracownia Borzęta 330 była widoczna na dziewiątej pozycji rozwiniętej listy. nulo.cake nie było w widocznym fragmencie.

To **nie** ustanawia trwałej pozycji, „top 3”, zasięgu ani przyczyny wyniku. Jeden SERP jest zależny między innymi od chwili, urządzenia, języka, lokalizacji szukającego i składu wyników. W szczególności nie można z niego wyprowadzić, że:

- liczba opinii sama spowodowała pozycję kawiarni;
- Borzęta 330 ma „gorszy” profil;
- nulo.cake nie istnieje w GBP, nie jest kwalifikowane lub nigdy się nie wyświetla;
- różnica wynika wyłącznie z odległości, kategorii albo rozpoznawalności.

---

## 3. Oficjalne zasady Google: zastosowanie do porównania

1. Google wskazuje, że lokalne wyniki opierają się przede wszystkim na **trafności, odległości i rozpoznawalności** ([„Poprawianie pozycji w lokalnych wynikach wyszukiwania”](https://support.google.com/business/answer/7091?hl=pl)). Trafność poprawia kompletna, dokładna informacja o realnej ofercie; odległość zależy od miejsca użytkownika lub danych o jego lokalizacji; rozpoznawalność obejmuje realną obecność/znajomość firmy w sieci. Nie ma podstawy, aby obiecywać pozycję ani „kupić” lepszy ranking.
2. Ta sama pomoc Google zaleca pełny adres **gdy klienci mogą odwiedzać lokalizację**, rzeczywiste godziny, rodzaj działalności, atrybuty, zdjęcia/filmy oraz reagowanie na opinie. Są to działania zwiększające kompletność i użyteczność profilu, nie gwarancja wyniku.
3. [Wytyczne dotyczące prezentowania firmy](https://support.google.com/business/answer/3038177?hl=pl) wymagają, by firma była przedstawiona tak, jak konsekwentnie występuje w rzeczywistości; podaje się dokładny adres lub obszar działania, wybiera **najmniejszą liczbę kategorii** opisujących główną działalność i utrzymuje co do zasady **jeden profil na firmę**. Pod tym samym adresem nie tworzy się dodatkowych stron dla tej samej firmy.
4. Google stwierdza też, że firma pokazująca adres powinna mieć pod nim **widoczny, stały szyld** z nazwą firmy. Nie oznacza to automatycznie, że działalność domowa musi ukryć adres; decydują faktyczne odwiedziny klientów, model obsługi oraz spełnienie warunków profilu.
5. [Pomoc o obszarze działania](https://support.google.com/business/answer/9157481?hl=pl) mówi wprost: jeśli firma **nie obsługuje klientów pod swoim adresem**, ma usunąć go z profilu i użyć obszaru działania. Firma hybrydowa może podać adres oraz obszar, gdy rzeczywiście obsługuje u siebie i dojeżdża/dostarcza do klientów.
6. Zgodnie z [wytycznymi kwalifikacji](https://support.google.com/business/answer/13763036?hl=pl), firma musi mieć fizyczną lokalizację, w której w podanych godzinach są pracownicy; działalność wyłącznie online nie kwalifikuje się. [Pomoc o adresie](https://support.google.com/business/answer/2853879?hl=pl) wyjaśnia też, że adres podaje się do weryfikacji, a publicznie można go nie wyświetlać dla firmy działającej na określonym obszarze.

---

## 4. Bezpieczna kolejność dla nulo.cake — przed utworzeniem profilu lub duplikatu

| Priorytet | Działanie i warunek zakończenia | Dlaczego najpierw | Dowód / wynik do zapisania |
|---|---|---|---|
| **P0** | **Ustalić własność i istnienie.** Właściciel sprawdza w używanym koncie Google/Business Profile, czy profil jest już zarządzany; następnie w zwykłej przeglądarce z JS wyszukuje markę, wariant bez kropki, numer telefonu, domenę i adres. | Utworzenie nowej wizytówki bez tej kontroli może utworzyć duplikat albo oddać prawidłowy wpis w ręce nieuprawnionego procesu. | URL „Udostępnij”, CID/`place_id`, nazwa i adres kandydata albo udokumentowany brak jednoznacznego dopasowania. Nie zgadywać identyfikatorów. |
| **P0** | **Rozstrzygnąć kwalifikację i model obsługi** według drzewa w §5, zanim wpisze się adres, godziny lub obszar. | To determinuje, czy profil ma sens oraz czy adres jest widoczny. Sam fakt pracy w domu nie rozstrzyga żadnej z tych kwestii. | Zapis realnych: odwiedzin klientów, dojazdu/dostaw, obecności pracowników, godzin, szyldu oraz obszaru. |
| **P1** | **Ustalić kanoniczny NAP i markę** na podstawie danych właściciela, dokumentów/oznakowania i kanałów publicznych; porównać z witryną, Instagramem i Facebookiem. | Google wymaga realnej, konsekwentnej reprezentacji. NAP nie powinien zostać skopiowany z niepotwierdzonej karty lub przypadkowego katalogu. | Jedna zatwierdzona pisownia nazwy, telefon, adres albo obszar oraz URL; lista rozbieżności do naprawy. |
| **P1** | **Dopiero po P0 utworzyć albo zgłosić dostęp do pojedynczego profilu** i przejść udostępniony przez Google sposób weryfikacji. | Weryfikacja pomaga Google potwierdzić uprawnienie do reprezentowania firmy; nie jest skrótem do pozycji. | Własność/role, data, metoda oferowana przez Google; bez obchodzenia wymogów. |
| **P2** | **Wypełnić wyłącznie faktyczne pola:** jedna główna kategoria i tylko konieczne dodatkowe, opis oparty na ofercie, realne usługi/produkty, właściwe godziny i specjalne godziny, faktyczne atrybuty realizacji. | Nie wprowadza to opisów SEO-owych, usług niedostępnych ani deklaracji dostawy/odbioru niezgodnych z praktyką. | Zrzut właściciela/eksport pól oraz publiczny permalink do kontroli. |
| **P2** | **Zbudować materiał wizualny i CTA zgodne z obsługą:** aktualne fotografie tortów, pracowni/odbioru tylko gdy prawdziwie przedstawiają miejsce, logo/okładka; CTA tylko do działającego telefonu, strony lub rzeczywistego procesu zamówienia. | Zmniejsza rozjazd między intencją „tort urodzinowy” a doświadczeniem klienta. Nie należy inscenizować lokalu ani obiecywać przycisków, których profil nie obsługuje. | Lista plików, prawa do zdjęć, data i cel; test kliknięcia telefonu/WWW/trasy z urządzenia mobilnego. |
| **P3** | **Zarządzać opiniami i mierzyć wpływ** zgodnie z §7–8. | Opinie są sygnałem zaufania i mogą pomagać wyróżnić firmę, lecz nie zastępują trafności, odległości i rozpoznawalności. | Etyczny proces prośby, dziennik odpowiedzi, panel testów i logi wejść/konwersji. |

---

## 5. Kwalifikacja domowej pracowni z odbiorem po umówieniu — drzewo decyzji

Poniższe gałęzie są warunkowe. Przy obecnym materiale wiadomo jedynie, że projekt deklaruje odbiór osobisty po uzgodnieniu terminu i godziny; nie potwierdzono w nim, czy klienci faktycznie przychodzą, czy firma dojeżdża/dostarcza, jakie ma godziny obecności lub szyld.

### A. Klient rzeczywiście przychodzi do pracowni

Jeśli klienci są osobiście obsługiwani pod tym adresem, w realnie podanych godzinach są tam pracownicy, a firma spełnia wymóg stałego widocznego szyldu przy publicznie pokazywanym adresie, należy rozważyć profil stacjonarny. Jeżeli dodatkowo firma sama dojeżdża lub dostarcza, może to być model hybrydowy z adresem i obszarem działania.

- Odbiory „po umówieniu” trzeba opisać i ustawić wyłącznie tak, jak działa obsługa w rzeczywistości; nie deklarować otwartych godzin, gdy nikogo wtedy nie ma.
- Adres domowy **nie jest sam w sobie powodem**, aby go ukryć. O widoczności decydują fakty i warunki Google, w tym realna obsługa klientów oraz oznakowanie.
- Przed publikacją: potwierdzić kwalifikację w aktualnej pomocy Google i w interfejsie profilu, bo polityka/obsługiwane pola mogą się zmieniać.

### B. Firma dojeżdża do klientów lub samodzielnie dostarcza, ale nie obsługuje ich pod adresem

To model firmy działającej na określonym obszarze. Zgodnie z pomocą Google należy **nie wyświetlać adresu** i ustawić faktycznie obsługiwane miejscowości/obszary, a nie promień, listę słów kluczowych ani obszar, którego firma nie obsługuje. Jest to decyzja wynikająca z braku obsługi klientów pod adresem — nie z faktu, że miejsce jest domem.

- Ustalić, czy „dostawa” jest rzeczywistą własną dostawą/dojazdem, a nie tylko odbiorem osobistym lub przesyłką.
- Godziny muszą odpowiadać realnej dostępności obsługi; lista obszarów ma odzwierciedlać faktyczną logistykę.

### C. Ani klienci nie są obsługiwani pod adresem, ani firma nie dojeżdża/dostarcza

Jeżeli jest to wyłącznie działalność online albo sama produkcja bez kwalifikującego kontaktu stacjonarnego/obszaru działania, **nie należy tworzyć GBP**. Najpierw należy potwierdzić, czy model biznesowy spełnia aktualne zasady kwalifikacji; profil nie powinien służyć jako zastępstwo strony internetowej lub social mediów.

### D. Faktów nie da się potwierdzić

Pozostawić decyzję o utworzeniu/edycji wstrzymaną. Zebrać deklarację właściciela o modelu odbioru, dostaw, obecności i oznakowaniu; następnie zastosować właściwą gałąź. Nie „naprawiać” niepewności przez ukrycie adresu, wpisanie cudzych godzin lub stworzenie drugiego wpisu.

---

## 6. Faktyczne pola do ustalenia: kategoria, opis, usługi, godziny, NAP

### Nie przenosić danych konkurenta

Kategorie Kociego Oczka (`Pastry Shop` w indeksie i `Patisserie`/`Patisseries` na zrzucie) nie są instrukcją dla nulo.cake. Nie potwierdzono nawet, która z tych wartości jest aktualną kategorią główną którego profilu. Tak samo `In-store shopping`, `No delivery`, telefony, domena, godziny i opinie Kociego Oczka nie są danymi nulo.cake.

### Karta ustaleń właściciela nulo.cake

| Pole | Co ustalić przed publikacją | Czego nie wolno wnioskować z obecnego materiału |
|---|---|---|
| Nazwa | Nazwa używana konsekwentnie na oznakowaniu, w kontaktach i profilach społecznościowych. | Nie dodawać lokalizacji, fraz typu „torty Myślenice” ani innych słów kluczowych do nazwy, jeśli nie są częścią rzeczywistej nazwy. |
| Kategoria | Rzeczywisty rdzeń działalności; wybrać najmniejszą potrzebną liczbę kategorii w aktualnym selektorze Google. | `Bakery` z JSON-LD ani kategoria konkurenta nie są wyborem kategorii GBP. |
| Opis | Krótki, sprawdzalny opis: co jest wykonywane, na czyje zamówienie, jak odbywa się odbiór/dostawa oraz gdzie faktycznie obsługuje firma. | Nie podawać niezweryfikowanych zasięgów, dostawy, godzin, nagród, „najlepszości” ani obietnic natychmiastowej realizacji. |
| Usługi / produkty | Lista realnie dostępnych tortów/wyrobów i wariantów, jeśli konkretne pola są dostępne dla wybranej kategorii; każdą pozycję powiązać z aktualną stroną zamówienia lub kontaktem. | Nie publikować pozycji wyłącznie pod zapytanie ani produktów chwilowo niedostępnych. |
| Godziny i specjalne godziny | Rzeczywiste godziny obecności/obsługi zgodne z wybraną gałęzią modelu; święta i wyjątki aktualizować z wyprzedzeniem. | „Po umówieniu” w projekcie nie przesądza konkretnej wartości godzin w GBP. |
| NAP / lokalizacja | Zatwierdzona nazwa, telefon, adres **lub** obszar, domena i pinezka; kontrola z oznakowaniem, stroną i profilami społecznościowymi. | Link do mapy skonstruowany z tekstu adresu nie jest `place_id`, CID ani dowodem wizytówki. |
| CTA | Wyłącznie kontakt i ścieżka, które klient faktycznie może wykonać oraz które są dostępne w profilu. | Nie zakładać, że każde CTA (zamówienie, wiadomość, rezerwacja) jest dostępne lub aktywne. |

---

## 7. Opinie, zdjęcia i CTA — działania zgodne z zasadami

### Opinie

- Prosić o autentyczną opinię wszystkich odpowiednich klientów neutralnie, po zrealizowanym zamówieniu; nie selekcjonować wyłącznie zadowolonych osób.
- Nie płacić, nie rabatować i nie oferować prezentów za opinię; nie pisać opinii za klienta, nie prosić rodziny/pracowników bez rzeczywistego doświadczenia i nie używać wielu kont.
- Nie wymagać pozytywnej oceny ani określonych słów kluczowych. Ewentualny link/QR może prowadzić do strony opinii, ale prośba nie może wywierać presji.
- Odpowiadać rzeczowo i bez ujawniania danych zamawiającego; przed odpowiedzią na trudną opinię zweryfikować zamówienie poza publiczną dyskusją. Treści i pozyskiwanie treści nie mogą zawierać prywatnych ani poufnych danych — zob. [wytyczne Google](https://support.google.com/business/answer/3038177?hl=pl).
- Nie porównywać celu liczbowego z 129/139 opiniami kawiarni ani 16/17 opiniami pracowni. To nie są sumowalne, pewne stany bieżące ani normy dla nulo.cake.

### Zdjęcia i materiały

1. Przygotować aktualne, własne fotografie tortów z opisem/konkretnym zamówieniem tylko za zgodą tam, gdzie jest potrzebna; nie używać obrazów konkurencji lub zdjęć mylących co do skali firmy.
2. Dodać logo i zdjęcie reprezentacyjne marki oraz zdjęcia procesu/odbioru wyłącznie wtedy, gdy przedstawiają realne warunki. Nie sugerować kawiarni, sali sprzedaży lub dostawy, których nie ma.
3. Kontrolować kwartalnie, czy fotografie, opis oraz oferta nadal odpowiadają sezonowej dostępności i modelowi odbioru.

### CTA i test doświadczenia

Po opublikowaniu pola CTA testuje właściciel na telefonie, poza kontem administracyjnym: telefon wybiera właściwy numer; WWW ładuje właściwą stronę i prostą ścieżkę kontaktu; trasa prowadzi do właściwej lokalizacji tylko wtedy, gdy adres jest publiczny; ewentualne „zamówienie”/wiadomość działają dla realnej oferty. Wynik testu zapisuje się wraz z datą i urządzeniem.

---

## 8. Mierzalny plan kontroli: widoczność bez fałszywej atrybucji

| Częstotliwość | Test | Co zapisać | Kryterium interpretacji |
|---|---|---|---|
| Przed utworzeniem/zgłoszeniem | Kontrola duplikatów: marka, wariant nazwy, telefon, domena, adres; kontrola konta właściciela. | Zapytanie, data, przybliżona lokalizacja, urządzenie, URL/CID jeśli znaleziony, decyzja „ten sam / inny / niejednoznaczny”. | Brak wyniku nadal nie dowodzi braku GBP; niejednoznaczność wymaga dalszej kontroli, nie nowego profilu. |
| Po weryfikacji i co miesiąc | Audyt publicznej karty: NAP, kategorie, opis, usługi, godziny/specjalne godziny, adres/obszar, zdjęcia, CTA, opinie i odpowiedzi. | Permalink, zrzuty własne, rozbieżności, osoba odpowiedzialna, data korekty. | Mierzy kompletność i zgodność, nie „pozycję absolutną”. |
| Co 4–6 tygodni | Panel zapytań: `tort urodzinowy Myślenice`, warianty oparte na realnej ofercie i odbiorze; osobne obserwacje z Myślenic, Krzyszkowic i uzgodnionych miejsc obsługi. | Dokładne zapytanie, data/godzina, lokalizacja, urządzenie, język, zalogowanie, ekran wyników oraz widoczność profilu. | Porównuje trend w podobnych warunkach. Nie przypisuje zmiany jednemu czynnikowi z jednego SERP. |
| Co miesiąc | Pomiary w Google Business Profile Performance oraz analityce strony: wyświetlenia profilu, interakcje, połączenia, kliknięcia WWW/trasy; UTM dla linku WWW, jeśli właściciel go stosuje. | Zakres dat, definicje metryk, źródło, liczba zapytań/kontaktów i jakość leadów. | Łączy widoczność z działaniem użytkownika, ale korelacja nie dowodzi przyczyny. |
| Kwartalnie | Kontrola NAP i encji: strona, schema, Instagram, Facebook, katalogi i ewentualny GBP. | Adres URL, widoczna nazwa, telefon, domena, adres/obszar oraz korekta rozbieżności. | Spójność wspiera zrozumienie podmiotu; nie uzasadnia tworzenia duplikatu. |
| Zawsze po zmianie oferty/logistyki | Ponowna kwalifikacja modelu A–D oraz aktualizacja godzin, obszaru, usług, zdjęć i CTA. | Co się zmieniło, data, dowód operacyjny, test użytkownika. | Zmiana dostaw/odbiorów może wymagać innej konfiguracji adresu, nie automatycznie nowego profilu. |

## 9. Porządek priorytetów

1. **P0 — tożsamość i duplikaty:** odnaleźć lub wykluczyć jedynie jednoznaczny kandydat nulo.cake; ustalić dostęp właściciela. Niczego nie tworzyć na podstawie samego braku w jednym SERP.
2. **P0 — kwalifikacja i adres:** udokumentować faktyczny odbiór osobisty, dojazd/dostawę, obecność, godziny i oznakowanie; zastosować gałąź A, B, C albo D.
3. **P1 — prawdziwe dane podstawowe:** kanoniczna marka, NAP, kategorie, opis, usługi, godziny i obszar tylko po potwierdzeniu przez właściciela.
4. **P2 — konwersja i zaufanie:** aktualne fotografie, działające CTA, zgodna strona docelowa oraz uczciwy proces opinii i odpowiedzi.
5. **P3 — pomiar i iteracja:** stały panel obserwacji, Performance/analityka, okresowe korekty. Interpretować wyniki przez trafność–odległość–rozpoznawalność, nigdy przez pojedynczą obserwację SERP.

**Wniosek porównawczy:** Kocie Oczko ma dwie osobno rozpoznawalne lokalizacje z historyczną widocznością i wartościami zgłaszanymi przez indeks, ale bez bezpośredniego odczytu bieżących kart. Dla nulo.cake nie potwierdzono publicznego GBP; właściwą przewagą operacyjną nie jest kopiowanie danych konkurenta, lecz bezpieczne ustalenie pojedynczego profilu, kwalifikacji pracowni i kompletnej, zgodnej z rzeczywistością reprezentacji firmy.
