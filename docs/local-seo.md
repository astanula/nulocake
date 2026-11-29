# Lokalne SEO nulo.cake

Stan przygotowania: 2026-12-05. Zmiany w repozytorium nie oznaczają wdrożenia
witryny ani konfiguracji usług Google. Nie sprawdzano aktualnych pozycji,
kont Google ani bieżących zasad Google w internecie.

## Ustalone informacje

- Domowa pracownia: Krzyszkowice 756, 32-445 Krzyszkowice.
- Klienci: Krzyszkowice, Myślenice, Kraków i pobliskie miejscowości
  Małopolski, zgodnie z deklaracją właściciela.
- Odbiór osobisty, z terminem i godziną ustalanymi przy zamówieniu.
- Brak potwierdzenia dowozu, stałych godzin otwarcia, minimalnego wyprzedzenia
  zamówienia i współrzędnych pracowni. Nie dopisywać tych danych bez potwierdzenia.

Krzyszkowice, Myślenice i Kraków to główne punkty odniesienia. Pozostałe
miejscowości opisujemy zbiorczo jako okolice i Małopolskę, bez wybiórczego
wymieniania pojedynczych nazw.

## Przygotowane w witrynie

- Lokalne tytuły i opisy strony głównej, Oferty i Kontaktu. Hero bez zmian.
- Widoczny opis obszaru klientów na Kontakcie i odbioru w Ofercie.
- Dane `Bakery`: prawdziwy adres, województwo, `areaServed` oraz `sameAs`.
- Wspólne źródło profili społecznościowych i obszaru klientów:
  `src/config/contact.ts`.
- Informacje o cenie, porcjach, smakach, dekoracjach oraz zamawianiu
  i odbiorze w Ofercie, bez obiecywania niepotwierdzonych terminów.
- Opisy alternatywne wszystkich 16 zdjęć galerii na podstawie ich zawartości,
  wspólne dla galerii, podglądu i zdjęć używanych na stronie głównej.
- Spójny kontakt mailowy, również na stronie O mnie.

Nie dodawano `meta keywords`, ukrytych list miejscowości, fikcyjnych oddziałów,
fikcyjnych ocen ani kopii podstron dla każdej miejscowości.
`areaServed` opisuje klientów, a nie obietnicę dowozu i nie gwarantuje pozycji.

## Do wykonania poza repozytorium

Poniższe działania pozostają niewykonane lub niepotwierdzone. Wymagają konta
właściciela i osobnych działań; sama ta lista niczego nie konfiguruje.

### 1. Search Console

Szczegóły: [instrukcja konfiguracji](../.tasks/setup-gsc.md).

- [ ] Sprawdzić istniejący dostęp i zweryfikować domenę `nulocake.pl`, najlepiej
  rekordem TXT otrzymanym od Google. Rekordu nie wpisuje się do kodu strony.
- [ ] Po wdrożeniu zgłosić `https://nulocake.pl/sitemap-index.xml`.
- [ ] Sprawdzić indeksowanie i renderowanie pięciu publicznych stron.
- [ ] Zapisać początkowe wyniki: wyświetlenia, kliknięcia, CTR i średnią pozycję.
- [ ] W pierwszym miesiącu kontrolować indeksowanie co tydzień, później regularnie
  porównywać równoważne okresy. Mały ruch i opóźnienia raportów ograniczają wnioski.

Analizować zapytania zawierające m.in. `Krzyszkowice`, `Myślenice`, `Kraków`
oraz rodzaje tortów. Przykładowy filtr zapytań regex:

```text
(?i)(krzyszkowic|myślenic|myslenic|krak)
```

To filtr słów w zapytaniach, nie raport miejsca zamieszkania szukających.
Search Console nie udostępnia standardowego raportu wyników według miejscowości.
Indeksowanie i widoczność w wynikach nie są gwarantowane przez wysłanie mapy.

#### Favicon: pliki i weryfikacja po wdrozeniu

Wspolny layout deklaruje kwadratowe ikony z symbolem tortu z
`src/assets/nulocake logo.png`, bez nieczytelnego w malym rozmiarze napisu.
Znak zachowuje oryginalny kolor logo na tle `#131313` z `DESIGN.md`.
Usunieto czarne tlo obrazu zrodlowego, zachowujac wyglad krawedzi symbolu.
Obszar symbolu w oryginalnym PNG: `left=168`, `top=15`, `width=499`,
`height=499`; na kwadratowym plotnie 512x512 ma margines 64 px.

- `public/favicon.svg`: samowystarczalny SVG z osadzonym symbolem PNG,
  bez zewnetrznych obrazow i czcionek.
- `public/favicon.png`: PNG 96x96.
- `public/favicon.ico`: kontener ICO z obrazami PNG 16x16, 32x32 i 48x48,
  a nie plik PNG ze zmienionym rozszerzeniem.
- `public/apple-touch-icon.png`: PNG 180x180 dla urzadzen Apple.

Adresy ikon pozostaja stale, bez parametrow wersji. Nie nalezy blokowac ich
w `robots.txt`. Pliki w repozytorium nie potwierdzaja wdrozenia ani pobrania
nowej ikony przez Google.

- [ ] Po wdrozeniu sprawdzic odpowiedzi HTTP 200 i obraz pod adresami
  `/favicon.svg`, `/favicon.png`, `/favicon.ico` oraz `/apple-touch-icon.png`.
- [ ] Sprawdzic, czy produkcyjna strona glowna deklaruje ikony w `<head>`
  i czy hosting nie blokuje Googlebot ani Googlebot-Image.
- [ ] W Inspekcji adresu URL w Search Console poprosic o ponowne zindeksowanie
  `https://nulocake.pl/`. Aktualizacja favicon w wynikach moze potrwac;
  zgloszenie strony nie gwarantuje wyswietlenia ikony.

### 2. Profil Firmy w Google

Szczegóły: [instrukcja konfiguracji](../.tasks/setup-gbp.md).

- [ ] Najpierw znaleźć i odzyskać istniejący profil, zamiast tworzyć duplikat.
- [ ] Sprawdzić aktualne zasady kwalifikacji domowej działalności z odbiorem
  osobistym, w tym oznakowanie, obsługę klientów i widoczność adresu.
  Nie deklarować działalności z dojazdem, jeśli nie jest rzeczywiście prowadzona.
- [ ] Wybrać zgodną z działalnością kategorię dostępną w panelu Google.
- [ ] Uzupełnić prawdziwy kontakt, witrynę, ofertę i własne zdjęcia realizacji.
- [ ] Ustawić prawidłowy punkt na mapie; adresu nie zastępować środkiem Krakowa.
- [ ] Po weryfikacji zapisać publiczny adres profilu i dane miejsca.
  Dopiero sprawdzone współrzędne mogą trafić do `geo` w JSON-LD witryny.

Mapa adresu osadzona na stronie nie zastępuje zweryfikowanego profilu.
Lista miejscowości na stronie nie rozstrzyga, czy firma kwalifikuje się jako
service-area business w Google. Odległość wpływa na wyniki lokalne.

### 3. Opinie i lokalne polecenia

- [ ] Prosić rzeczywistych klientów o uczciwe opinie, bez nagród i bez
  narzucania ocen, nazw miejscowości lub słów kluczowych.
- [ ] Link do wystawienia opinii pobrać z prawdziwego profilu Google;
  nie generować go na podstawie zgadywanego identyfikatora.
- [ ] Uzgadniać autentyczne współprace z salami weselnymi, organizatorami
  przyjęć i lokalnymi usługodawcami. Nie publikować fikcyjnych partnerstw.
- [ ] Prosić o rzeczowe polecenie i link, gdy wynika to ze współpracy.
  Nie kupować masowych linków ani wpisów w przypadkowych katalogach.

### 4. Kolejne treści na podstawie danych

- [ ] Potwierdzić z właścicielem szczegóły ofert, o które pytają klienci,
  np. torty komunijne, zasady rezerwacji i minimalne wyprzedzenie.
- [ ] Przy nowych zdjęciach dodać rzeczowy opis w
  `src/config/galleryDescriptions.ts`. Nie zgadywać miejsca realizacji.
- [ ] Osobne podstrony okazji lub lokalizacji rozważać dopiero przy realnym
  zapotrzebowaniu i własnych, użytecznych materiałach.
- [ ] Nie tworzyć serii identycznych stron ze zmienioną nazwą miejscowości.

Założenie: budować widoczność całej oferty regionalnej, a nie obiecywać
pierwszego miejsca w każdej miejscowości.
