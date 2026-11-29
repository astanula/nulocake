# Google Business Profile — Cukiernia „Słodkości Amelki”

**Status: wstępna weryfikacja online, częściowa — 2026-12-09.** Badanie
wykonano bez logowania, CAPTCHA ani obchodzenia ograniczeń. Ustalono bardzo
prawdopodobne dopasowanie publicznego wpisu Google do firmy pod adresem
Armii Krajowej 10 w Myślenicach, ale podczas tej sesji nie udało się uzyskać
bezpośredniego, kanonicznego URL konkretnego profilu Google Maps (z CID lub
ID miejsca). Dlatego dane opisane jako „publiczne dane GBP — pośrednio”
pochodzą z publicznego indeksu/replikacji danych Maps i wymagają ponownego
odczytu na bezpośredniej karcie Google przed użyciem operacyjnym.

Nie utożsamiać informacji z oficjalnej witryny, katalogów lub historycznych
zrzutów z polami ustawionymi obecnie w GBP.

## Źródła, linki i sposób dostępu

Wszystkie źródła online poniżej odczytano 2026-12-09.

| ID | Źródło | Rola i ograniczenie |
| --- | --- | --- |
| M1 | [Google Maps — URL wyszukiwania](https://www.google.com/maps/search/?api=1&query=Cukiernia%20S%C5%82odko%C5%9Bci%20Amelki%2C%20Armii%20Krajowej%2010%2C%20My%C5%9Blenice) | **Link wyszukiwania, nie URL konkretnego profilu.** Służy do odtworzenia zapytania w Maps bez logowania. |
| M2 | [Publiczna strona danych miejsca](https://exa.ai/library/place/zz5brf0v8dl) | Publiczny indeks/replikacja danych miejsca Maps: nazwa, NAP, kategoria, ocena, godziny, telefon i WWW. To nie jest domena Google ani dowód ustawień w aktualnej karcie GBP. |
| M3 | [Cukiernia „Słodkości Amelki” — Biznes-TOP](https://biznes-top.pl/myslenice/cukiernia/cukiernia-slodkosci-amelki/) | Katalog z deklarowanym odczytem danych Google, m.in. atrybutów i ograniczonej próbki opinii; wskazuje własną aktualizację „listopad 2026”. Nie jest źródłem pierwotnym GBP. |
| W1 | [Oficjalna strona firmy](https://slodkosci-amelki.pl/) | Źródło własne firmy: nazwa prawno-handlowa, opis oferty i dane kontaktowe. |
| W2 | [Kontakt — oficjalna strona](https://slodkosci-amelki.pl/kontakt-3/) | Źródło własne: telefony, e-mail i adres. |
| W3 | [Nasze wypieki — oficjalna strona](https://slodkosci-amelki.pl/nasze-wypieki/) | Źródło własne: asortyment i galeria wypieków. |
| W4 | [Ciastomat — oficjalna strona](https://slodkosci-amelki.pl/ciastomat/) | Źródło własne: odrębny punkt/automat przy ul. Słowackiego 53. Nie łączyć go automatycznie z profilem przy Armii Krajowej 10. |
| H1 | Lokalny zrzut: `C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png` | Historyczny widok bloku trzech wyników „Places”. |
| H2 | Lokalny zrzut: `C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518418677000-32760-2-pasted.png` | Historyczny widok rozwiniętej listy „Places”. |

### Status bezpośredniego profilu Google

- **URL konkretnego profilu:** nieustalony w tej sesji. Nie zapisano CID,
  place ID ani adresu typu `/maps/place/...` jednoznacznie prowadzącego do tej
  karty.
- **URL wyszukiwania Maps:** M1. Jest weryfikowalny i zawiera dokładną nazwę,
  ulicę oraz miejscowość, ale może otworzyć wynik wyszukiwania, a nie od razu
  ustaloną kartę; nie należy przedstawiać go jako trwałego linku do profilu.
- **Próby dostępu:** wykonano wyszukiwanie po nazwie, adresie i telefonie oraz
  próbę otwarcia adresu wyszukiwania Maps bez logowania. Bezpośredni odczyt
  HTTP Maps w tym środowisku zatrzymał się na lokalnym błędzie sprawdzania
  unieważnienia certyfikatu TLS (`CRYPT_E_NO_REVOCATION_CHECK`); nie
  wyłączano weryfikacji certyfikatu i nie obchodzono ograniczenia. Wyniki
  wyszukiwania ujawniły M2/M3 jako źródła pośrednie.

## Dopasowanie encji — ocena robocza

**Wysokie prawdopodobieństwo, że chodzi o ten sam punkt:** nazwa
„Cukiernia «Słodkości Amelki»”, adres Armii Krajowej 10, 32-400 Myślenice,
telefon `+48 730 191 555` i domena `slodkosci-amelki.pl` są zgodne między
oficjalną witryną (W1/W2) a publiczną replikacją danych miejsca (M2).

Oficjalna strona nazywa podmiot **„CUKIERNIA SŁODKOŚCI AMELKI – ARKADIUSZ
WOJTAN”**. Nazwa osoby/podmiotu nie była widoczna w historycznym widoku GBP
ani nie została odczytana bezpośrednio z aktualnej karty Google, więc nie
traktować jej jako potwierdzonego pola profilu.

## Publiczne dane GBP — stan do potwierdzenia na bezpośredniej karcie

| Pole | Odczyt publiczny | Źródło i pewność |
| --- | --- | --- |
| Nazwa | `Cukiernia "Słodkości Amelki"` | M2; zgodna z H2 i W1. **Pośrednio potwierdzone.** |
| Adres | Armii Krajowej 10, 32-400 Myślenice, Polska | M2; zgodny z W1/W2. **Pośrednio potwierdzone.** |
| Telefon | `+48 730 191 555` | M2; zgodny z W1/W2. **Pośrednio potwierdzone jako pole Maps.** Oficjalna WWW podaje ponadto `+48 502 121 724`; nie ustalono, czy drugi numer jest w GBP. |
| Witryna | `https://slodkosci-amelki.pl/` | M2 i W1. **Pośrednio potwierdzone jako pole Maps.** |
| Kategoria | `Pastry Shop` | M2. Historyczny H2 pokazywał `Cake shop`; nie ustalono kategorii głównej ani dodatkowych na aktualnej karcie. |
| Ocena i liczba opinii | `4,7 / 5`, `32` opinii | M2. **Stan pośredni z 2026-12-09; nie traktować jako liczby bieżącej.** |
| Godziny | pn–pt 07:30–18:00; sob. 07:30–14:30; niedz. zamknięte | M2; te same godziny publikuje M3. Nie odczytano ich bezpośrednio z aktualnej karty GBP ani nie zweryfikowano wyjątków świątecznych. |
| Dostawa | Brak dostawy (`No delivery`) | M3; historycznie także H2. **Pośrednio potwierdzone**, bez wniosku o wszystkich kanałach zamówienia i odbioru. |
| Pozostałe atrybuty | M3 wymienia: krótka wizyta, karty kredytowe/płatnicze, płatności NFC i bezpłatny parking przy ulicy. | Tylko M3; pełna lista i aktualność atrybutów GBP są **nieustalone**. |
| Współrzędne | `49.834471, 19.945733` | M2. Punkt na mapie nie został wizualnie skontrolowany na bezpośredniej karcie. |

### Nierozstrzygnięte pola GBP

Nie ustalono bezpośrednio: pełnej listy kategorii, opisu właściciela w GBP,
katalogu produktów/usług GBP, cen, linku do zamawiania, dostępnych kanałów
odbioru, usług cateringowych, pytań i odpowiedzi, postów/aktualizacji,
wiadomości, rezerwacji, listy zdjęć, autora zdjęć, dat zdjęć, wszystkich
atrybutów oraz trwałego URL profilu.

Brak odczytu pola w tej sesji **nie oznacza**, że nie jest ono ustawione.

## Opinie, odpowiedzi właściciela i świeżość

- M2 podaje `4,7` z `32` opinii.
- M3 podaje `4,7` z `33` opinii i deklaruje aktualizację w listopadzie 2026.
  Ta rozbieżność potwierdza, że katalogi nie zastępują odczytu bieżącego GBP.
- Ograniczona próbka w M3, bez zapisywania danych recenzentów: opinie z
  **25 lipca, 4 czerwca, 25 kwietnia, 5 marca i 12 stycznia 2026**; w
  wyświetlonych skrótach powtarzają się motywy smaku, obsługi, ceny, dzieci i
  rekomendacji. Nie jest to reprezentatywna analiza wszystkich opinii.
- W dostępnej próbce M3 nie pokazano odpowiedzi właściciela. Nie przesądza to
  o braku odpowiedzi w GBP; status odpowiedzi właściciela jest
  **nieustalony**.
- Najnowszy zauważony sygnał opinii w tej ograniczonej próbce to 25 lipca
  2026. Nie jest to data ostatniej opinii w GBP.

## Zdjęcia, opis, produkty, usługi i akcje

### Widoczne lub potwierdzone pośrednio w GBP

- Aktualnej galerii Google, liczby zdjęć, ostatniego dodania i autora nie
  udało się odczytać z bezpośredniego profilu: **nieustalone**.
- Nie udało się potwierdzić w GBP opisu, kart produktów/usług, postów ani
  akcji typu zamówienie/rezerwacja/wiadomość: **nieustalone**.
- Akcje na karcie Maps (np. trasa, telefon, witryna, zapis, udostępnienie)
  nie zostały zaobserwowane w bieżącej karcie. M2 rejestruje telefon i WWW,
  lecz nie dowodzi wyglądu aktualnych przycisków.

### Dane z oficjalnej WWW — osobno, nie jako dane GBP

W1/W3 opisują ofertę jako ciasta, ciastka i torty wykonywane na naturalnych
składnikach na śluby, komunie, chrzciny, imieniny, urodziny i rocznice. Firma
deklaruje torty na bazie bitej śmietany, owoców lub naturalnej czekolady,
autorskie projekty, wydruki na opłatku jadalnym i torty z postaciami z bajek.
W3 udostępnia galerię wypieków. Treść ta nie potwierdza istnienia analogicznej
sekcji w GBP.

W4 wskazuje „Ciastomat” przy sklepie Kaufland, ul. Słowackiego 53 w
Myślenicach. To odrębna lokalizacja/oferta do rozróżniania przy weryfikacji
encji i profili lokalnych.

## Obserwacje historyczne z lokalnych zrzutów — nie stan bieżący

Zapytanie na obu zrzutach: `tort urodzinowy Myślenice`.

- **H1 — blok trzech wyników „Places”:** widoczne były Cukiernia Kocie
  Oczko–Kawiarnia Myślenice, Upiekło Mi Się – Marta Rolka i Cukiernia
  Czereśniowy Sad. Słodkości Amelki nie było w tym bloku trzech na tym
  pojedynczym ujęciu.
- **H2 — rozwinięta lista „Places”, odrębna od bloku trzech:** wpis
  `Cukiernia "Słodkości Amelki"` był siódmym widocznym wynikiem, po Cukierni
  Marszałek i przed JRD Sławicy. Karta pokazywała `4,7` i `(13)`, kategorię
  `Cake shop`, `Armii Krajowej 10`, komunikat `Closed · Opens 7:30 am Thu`,
  etykietę `No delivery` oraz miniaturę tortu z ciemnoniebieskim bokiem.
- To nie jest stała pozycja lokalna. Kolejność zależy między innymi od
  lokalizacji, czasu, urządzenia, personalizacji, filtrów i zmian indeksu.
- H1 zawierał sekcję „Related websites”, ale bez Słodkości Amelki. Nie
  stanowi to dowodu braku witryny ani linku w GBP.

## Następny krok weryfikacyjny

Przy kolejnym dostępie do Maps należy ręcznie otworzyć wynik z M1, potwierdzić
pełny adres na karcie i zapisać link z funkcji „Udostępnij”/adresu karty
(konkretny CID lub place URL). Dopiero z tej karty należy odczytać na nowo
ocenę i liczbę opinii, wszystkie kategorie, godziny i wyjątki, atrybuty,
usługi/akcje, opis/produkty/posty, galerię oraz odpowiedzi właściciela.
