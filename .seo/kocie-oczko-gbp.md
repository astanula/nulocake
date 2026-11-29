# Google Business Profile — Kocie Oczko — `tort urodzinowy Myślenice`

> **Status: wstępna weryfikacja publiczna, stan odczytu 2026-12-09.** Dokument rozdziela dwie osobno prezentowane kandydatki na wizytówki Google: kawiarnię przy Szpitalnej 1c i pracownię przy Borzęcie 330. Nie wolno sumować ich opinii, ocen ani pól. Odczyt wykonano bez logowania i bez omijania mechanizmów Google; dane niedostępne w publicznym odczycie oznaczono jako **nieustalone**, a nie puste.

## Zakres, metoda i granice pewności

- **Zapytanie obserwacyjne:** `tort urodzinowy Myślenice`.
- **Cel:** rozpoznać i opisać publicznie widoczne profile lokalne, nie mierzyć trwałej pozycji.
- **Metoda:** standardowe wyszukiwanie publiczne oraz otwarcie publicznych adresów Maps bez logowania. Oficjalna domena była traktowana wyłącznie jako pomoc identyfikacyjna, nie jako źródło danych GBP.
- **Wynik dostępu do bezpośrednich widoków Maps:** oba adresy zwróciły publicznie stronę Maps (`HTTP 200`), lecz jej surowy odczyt bez JavaScriptu pokazał ogólną aplikację Maps, a nie kartę firmy z jej szczegółami. Nie uzyskano dokładnego permalinku profilu (brak odczytanego `place_id`, CID albo linku „Udostępnij”). Z tego powodu dwa adresy poniżej są **adresami zapytań Maps, a nie dokładnymi URL-ami profili**.
- **Wynik dostępu do strony firmowej:** `https://cukiernia-kocieoczko.pl/` zwróciła w tym odczycie `HTTP 403 Forbidden`. Nie podejmowano prób obejścia ograniczenia; nie wykorzystano treści strony jako potwierdzenia pól GBP.

### Źródła online i ich status

| ID | Źródło | Status i zastosowanie | Data odczytu |
| --- | --- | --- | --- |
| G1 | [Maps — zapytanie dla Szpitalnej 1c](https://www.google.com/maps/search/?api=1&query=Cukiernia%20Kocie%20Oczko-Kawiarnia%20My%C5%9Blenice%2C%20Szpitalna%201c%2C%2032-400%20My%C5%9Blenice) | **URL zapytania, nie profilu.** Publicznie dostępny, lecz szczegóły karty nie zostały wyrenderowane w odczycie bez JS. | 2026-12-09 |
| G2 | [Maps — zapytanie dla Borzęty 330](https://www.google.com/maps/search/?api=1&query=Kocie%20Oczko-%20pracownia%20Cukiernicza%2C%20Borz%C4%99ta%20330%2C%2032-400%20Borz%C4%99ta) | **URL zapytania, nie profilu.** Publicznie dostępny, lecz szczegóły karty nie zostały wyrenderowane w odczycie bez JS. | 2026-12-09 |
| P1 | [Publicznie indeksowany rekord miejsca — Szpitalna 1c](https://exa.ai/library/place/p8qdsffqly5) | Źródło pośrednie odczytane przez wyszukiwanie publiczne; pomaga rozpoznać kartę i wskazuje pola przypisywane temu miejscu. **Nie jest bezpośrednią kartą Google Maps.** | 2026-12-09 |
| P2 | [Publicznie indeksowany rekord miejsca — Borzęta 330](https://exa.ai/library/place/g12crjg7tkd) | Źródło pośrednie odczytane przez wyszukiwanie publiczne; pomaga rozpoznać kartę i wskazuje pola przypisywane temu miejscu. **Nie jest bezpośrednią kartą Google Maps.** | 2026-12-09 |
| W1 | `https://cukiernia-kocieoczko.pl/` | Oficjalna domena kandydująca do pola „witryna”; w tej sesji bezpośredni odczyt zakończył się `403`, więc nie jest dowodem treści ani konfiguracji GBP. | 2026-12-09 |

**Zasada interpretacji:** wartości z P1/P2 są opisane jako „zgłoszone przez publiczny indeks” i wymagają potwierdzenia bezpośrednio w karcie Maps/GBP. Nie są automatycznie aktualnymi danymi Google.

---

## A. Kawiarnia — Szpitalna 1c

### Identyfikacja rozpatrywanej wizytówki

| Element | Stan odczytu | Źródło i uwaga |
| --- | --- | --- |
| Nazwa | **Cukiernia Kocie Oczko-Kawiarnia Myślenice** | Zbieżna nazwa w G1, P1 i w historycznym zrzucie. |
| Adres | **Szpitalna 1c, 32-400 Myślenice, Polska** | P1 podaje Szpitalną 1c i kod `32-400`, a obszar Myślenice; pełny zapis wymaga jeszcze odczytu bezpośrednio z GBP. |
| Rozróżnienie | To jest wpis **kawiarni**, nie wpis pracowni w Borzęcie. | Nie łączyć z sekcją B. |
| Dokładny URL profilu Google | **Nieustalony.** | G1 jest wyłącznie weryfikowalnym URL-em zapytania Maps. |

### Pola widoczne publicznie lub zgłoszone przez publiczny indeks

| Pole GBP | Stan / wartość | Poziom potwierdzenia |
| --- | --- | --- |
| Kategoria | `Pastry Shop` | Zgłoszona przez P1. Nie ustalono, czy jest to kategoria główna ani jej polskie brzmienie w aktualnym GBP. |
| Ocena i liczba opinii | `4,8/5` i `129` opinii | Zgłoszone przez P1. Nie traktować jako stan bieżący bez odczytu bezpośredniej karty. |
| Telefon | **Nieustalony w bezpośrednim GBP.** P1 podaje kandydata `+48 731 768 088`. | Nie potwierdzono go w G1. Nie zastępować nim bez walidacji innych danych kontaktowych. |
| Witryna | **Nieustalona w bezpośrednim GBP.** P1 wskazuje `https://cukiernia-kocieoczko.pl/`. | Domena jest kandydatem do pola WWW; W1 zwróciło `403`, więc nie zweryfikowano jej zawartości ani powiązania w GBP. |
| Godziny | P1 zgłasza: pn–czw `07:30–18:00`, pt `07:30–20:00`, sob `08:00–20:00`, nd `10:00–18:00`. | Niepotwierdzone bezpośrednio w GBP; brak weryfikacji godzin specjalnych. |
| Atrybuty realizacji | **Nieustalone jako aktualne.** | P1 nie dał wiarygodnej, pierwotnej listy atrybutów GBP. Historyczny zrzut zawiera osobną obserwację „In-store shopping”; patrz niżej. |
| Opis firmy | **Nieustalony.** | Nie odczytano opisu w bezpośredniej karcie. |
| Produkty, usługi, menu | **Nieustalone.** | Nie odczytano karty „Produkty/usługi/menu” w bezpośredniej karcie. |
| Posty / aktualizacje | **Nieustalone.** | Brak publicznego odczytu tej sekcji w G1. |
| Fotografie | **Nieustalone co do liczby, autorów i aktualności.** | Nie odczytano galerii Google; zrzut historyczny pokazuje tylko miniaturę wypieku. |
| Klikalne akcje | **Nieustalone.** | W szczegółach karty nie potwierdzono akcji: telefon, WWW, wyznacz trasę, zamówienie, rezerwacja ani wiadomości. |

### Opinie, odpowiedzi właściciela i świeżość

- Publiczny indeks P1 zgłasza `129` opinii, ale bez daty odczytu każdej opinii, bez danych o najnowszej recenzji i bez pewności co do synchronizacji z Google.
- **Ograniczona próbka treści opinii: niepobrana.** Nie odczytano bezpośredniej listy opinii Maps, zatem nie dokumentuje się danych recenzentów, tematów opinii, dat ani odpowiedzi właściciela.
- **Odpowiedzi właściciela i freshness: nieustalone.** Nie należy wnioskować, że odpowiedzi albo nowe opinie nie istnieją.

### Wniosek identyfikacyjny

Kandydat profilu jest rozpoznawalny z wysoką pewnością po łącznym dopasowaniu nazwy i adresu, lecz jego dokładny URL profilu, bieżące pola i akcje wymagają ręcznego otwarcia publicznej karty Maps w przeglądarce z JavaScript oraz zapisania linku „Udostępnij”.

---

## B. Pracownia — Borzęta 330

### Identyfikacja rozpatrywanej wizytówki

| Element | Stan odczytu | Źródło i uwaga |
| --- | --- | --- |
| Nazwa | **Kocie Oczko- pracownia Cukiernicza** | Zbieżna nazwa w G2, P2 i w historycznym zrzucie. Zachowano spację po myślniku zgodną z P2. |
| Adres | **Borzęta 330, 32-400 Borzęta, Polska** | P2 podaje Borzętę 330, miejscowość Borzęta i kod `32-400`. |
| Rozróżnienie | To jest wpis **pracowni**, nie wpis kawiarni przy Szpitalnej 1c. | Nie łączyć z sekcją A. |
| Dokładny URL profilu Google | **Nieustalony.** | G2 jest wyłącznie weryfikowalnym URL-em zapytania Maps. |

### Pola widoczne publicznie lub zgłoszone przez publiczny indeks

| Pole GBP | Stan / wartość | Poziom potwierdzenia |
| --- | --- | --- |
| Kategoria | `Pastry Shop` | Zgłoszona przez P2. Nie ustalono kategorii głównej ani dodatkowych kategorii w aktualnym GBP. |
| Ocena i liczba opinii | `4,6/5` i `16` opinii | Zgłoszone przez P2. Nie traktować jako stanu bieżącego bez odczytu bezpośredniej karty. |
| Telefon | **Nieustalony w bezpośrednim GBP.** P2 podaje kandydata `+48 572 588 220`. | Nie potwierdzono go w G2. |
| Witryna | **Nieustalona w bezpośrednim GBP.** P2 wskazuje `https://cukiernia-kocieoczko.pl/`. | Domena jest kandydatem do pola WWW; W1 zwróciło `403`, więc nie zweryfikowano jej zawartości ani powiązania w GBP. |
| Godziny | P2 zgłasza: pn–czw `07:30–18:00`, pt `07:30–20:00`, sob `07:30–20:00`, nd `10:00–18:00`. | Niepotwierdzone bezpośrednio w GBP; brak weryfikacji godzin specjalnych. |
| Atrybuty realizacji | **Nieustalone jako aktualne.** | Historyczny zrzut zawiera osobną obserwację „No delivery”; patrz niżej. |
| Opis firmy | **Nieustalony.** | Nie odczytano opisu w bezpośredniej karcie. |
| Produkty, usługi, menu | **Nieustalone.** | Nie odczytano karty „Produkty/usługi/menu” w bezpośredniej karcie. |
| Posty / aktualizacje | **Nieustalone.** | Brak publicznego odczytu tej sekcji w G2. |
| Fotografie | **Nieustalone co do liczby, autorów i aktualności.** | Nie odczytano galerii Google; zrzut historyczny pokazuje tylko miniaturę wypieku. |
| Klikalne akcje | **Nieustalone.** | W szczegółach karty nie potwierdzono akcji: telefon, WWW, wyznacz trasę, zamówienie, rezerwacja ani wiadomości. |

### Opinie, odpowiedzi właściciela i świeżość

- Publiczny indeks P2 zgłasza `16` opinii, ale nie daje kontrolowanej, pierwotnej próbki ich dat ani treści.
- **Ograniczona próbka treści opinii: niepobrana.** Z tego powodu nie zapisuje się danych recenzentów ani nie przypisuje opinii osobom.
- **Odpowiedzi właściciela i freshness: nieustalone.** Brak obserwacji nie jest dowodem braku aktywności.

### Wniosek identyfikacyjny

Kandydat profilu jest rozpoznawalny z wysoką pewnością po nazwie i odrębnym adresie Borzęta 330. Jednocześnie nie ma potwierdzonego dokładnego URL-u profilu, a pola bieżące nadal wymagają ręcznego odczytu karty Maps.

---

## Historyczne obserwacje z lokalnych zrzutów — zachowane osobno

> Poniższe dane są **historyczną obserwacją ekranów**, nie aktualizacją danych GBP. Nie wolno ich mieszać z wartościami z P1/P2 ani wybierać jednej z rozbieżnych wartości bez weryfikacji w karcie Google.

### Źródła lokalne

1. [Zrzut Google — blok „Places” i mapa](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png)
2. [Zrzut Google — rozwinięta lista „Places”](file:///C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518418677000-32760-2-pasted.png)

| Wizytówka | Widoczne historycznie pola |
| --- | --- |
| **Cukiernia Kocie Oczko-Kawiarnia Myślenice** — Szpitalna 1c | `Patisserie`; `4,8/5`; `139` opinii; status chwilowy `Closed · Opens 7:30 am Thu`; w rozwiniętej liście `In-store shopping`; miniatura tortu/wypieku. |
| **Kocie Oczko-pracownia Cukiernicza** — Borzęta 330 | `Patisseries`; `4,6/5`; `17` opinii; status chwilowy `Closed · Opens 7:30 am Thu`; w rozwiniętej liście `No delivery`; miniatura tortu/wypieku. |

### Historyczna kolejność w wynikach

- Kawiarnia była pierwsza w widocznym, **trzywynikowym bloku „Places”** i pierwsza w widocznej części rozwiniętej listy.
- Pracownia nie była pokazana w tym trzywynikowym bloku; w rozwiniętej liście występowała na **9. widocznej pozycji**.
- To tylko zapis konkretnego widoku, lokalizacji i chwili. Nie oznacza stałej pozycji, „top 3” ani gwarancji rankingu.

## Rozbieżności i następne odczyty

1. **Opinie:** P1 podaje `129` dla kawiarni wobec historycznych `139`; P2 podaje `16` dla pracowni wobec historycznych `17`. Nie wyciągać z tego wniosku o spadku opinii — źródło pośrednie może być opóźnione albo błędnie zsynchronizowane.
2. **Telefon:** publiczny indeks P1 podaje dla kawiarni `+48 731 768 088`, zaś P2 dla pracowni `+48 572 588 220`. To nie jest podstawa do przenoszenia kontaktu między profilami; wymaga kontroli każdego pola bezpośrednio w GBP.
3. **Kategorie i atrybuty:** `Pastry Shop` z P1/P2 oraz historyczne `Patisserie/Patisseries` mogą być efektem różnego źródła lub języka interfejsu. Trzeba zapisać kategorię główną i dodatkowe z otwartej karty, bez normalizowania ich „na pamięć”.
4. **Kolejny krok po uzyskaniu widoku JS:** dla każdego profilu osobno zapisać link „Udostępnij”, pełny NAP, kategorie, godziny zwykłe/specjalne, telefon, WWW, wszystkie atrybuty realizacji, akcje, ofertę/produkty, liczbę zdjęć i ich źródła, ograniczoną próbkę dat opinii bez danych recenzentów oraz obecność i aktualność odpowiedzi właściciela/postów.

## Ostrożność interpretacyjna

Publiczne wyniki identyfikują dwie różne lokalizacje, ale nie potwierdzają samodzielnie struktury właścicielskiej, relacji oddział–pracownia ani poprawności konfiguracji GBP. Dopiero bezpośrednie porównanie publicznych kart Maps z danymi właściciela może potwierdzić, które pola są aktualne i czy obie wizytówki powinny używać tych samych kanałów kontaktu lub tej samej domeny.
