# Google Business Profile — nulo.cake

**Status: wstępny, po kontroli publicznej online 2026-12-09.** Po wcześniejszym odczycie lokalnego repozytorium wykonano publiczne wyszukiwania nazwy, domeny, telefonu i lokalizacji oraz standardowe zapytania w Mapach Google bez logowania. Nie obchodzono CAPTCHA, ograniczeń ani wymogów logowania; nie używano danych z konta właściciela.

## Wniosek identyfikacyjny

Po kontroli lokalnego materiału i publicznych wyników nadal **nie zidentyfikowano potwierdzonego Profilu Firmy w Google (GBP) dla nulo.cake**: brak publicznego adresu wizytówki, identyfikatora miejsca Google (`place_id`), CID (`ludocid` / `cid`), potwierdzonej pinezki albo dostępu administratora. Nie oznacza to, że profil nie istnieje — oznacza wyłącznie, że nie został potwierdzony tym zakresem i tą próbką wyszukiwania.

Lokalne opracowania repozytorium zapisywały wcześniejszy stan: „no configured profile/place ID” i „no confirmed profile URL/place ID/admin access”, z wyraźnym zastrzeżeniem, że brak potwierdzenia nie jest dowodem braku GBP [`.audits/2026-11-30-aiso/progress.md:1332–1337`](../.audits/2026-11-30-aiso/progress.md), [`.audits/2026-11-30-aiso/progress.md:1446`](../.audits/2026-11-30-aiso/progress.md). Bieżąca kontrola publiczna poniżej nie znalazła dowodu przeciwnego.

## Kontrola publiczna online — 2026-12-09

### Wynik

**Nie znaleziono kandydata na profil Google Maps, który można bezpiecznie przypisać nulo.cake.** W związku z tym nie zapisano URL-a wizytówki ani żadnego atrybutu jako danych GBP. Nie przypisano do nulo.cake niezwiązanych wyników dla samych słów „cake”, „Nulo”, Krzyszkowic ani Myślenic.

### Publiczne próby Maps

Poniższe adresy są odtwarzalnymi adresami **wyszukiwań**, a nie URL-ami wizytówki:

| Wariant | Publiczny adres zapytania Maps | Obserwacja bez logowania |
|---|---|---|
| Marka z miejscowością | [nulo.cake Krzyszkowice](https://www.google.com/maps/search/?api=1&query=nulo.cake%20Krzyszkowice) | Odpowiedź strony Map 200 z ogólnym tytułem „Mapy Google”; nie uzyskano karty miejsca ani odrębnego URL-a profilu. |
| Wariant nazwy bez kropki | [nulo cake Myślenice](https://www.google.com/maps/search/?api=1&query=nulo%20cake%20My%C5%9Blenice) | Jak wyżej: brak możliwej do przypisania karty miejsca, nazwy profilu lub stabilnego URL-a GBP. |
| Adres z projektu | [Krzyszkowice 756](https://www.google.com/maps/search/?api=1&query=Krzyszkowice%20756) | Zapytanie adresowe nie ujawniło wizytówki nazwanej nulo.cake. Nie jest dowodem, że pod tym adresem nie ma profilu z inną nazwą lub adresem ukrytym. |

W odpowiedziach na dwa zapytania nazwowe nie wystąpił komunikat CAPTCHA ani „unusual traffic”. Dostępna bez logowania strona jest aplikacją wymagającą JavaScript i zwróciła jedynie ogólny widok Map, bez jednoznacznej strony miejsca. Dodatkowa próba uruchomienia Edge przez Playwright zatrzymała się przed nawigacją: lokalna polityka administracyjna zabrania trybu headless i zdalnego debugowania. Nie obchodzono tych ograniczeń.

### Uzupełniające wyszukiwania publicznego indeksu

Sprawdzono warianty: `nulo.cake Krzyszkowice Google Maps`, `"nulo cake" Krzyszkowice`, `"nulo.cake" Myślenice`, `"nulo.cake" "Krzyszkowice 756"`, `"nulo.cake" torty`, `"nulo.cake" "500 268 600"`, `nulocake.pl Google Maps`, `"kontakt@nulocake.pl"`, `site:google.com/maps "nulo.cake"` oraz `site:google.com "nulocake.pl"`. W widocznej próbce nie pojawił się wynik Google Maps/GBP wiążący równocześnie markę z danymi rozpoznawczymi projektu (domena, telefon lub adres). Wyniki ogólne mogą być niepełne, zmienne geograficznie i nie są dowodem braku profilu.

## Dane GBP potwierdzone publicznie

Brak. Ponieważ nie znaleziono jednoznacznego profilu, poniższe pola pozostają **niepotwierdzone publicznie dla GBP nulo.cake** i nie wolno ich uzupełniać danymi z witryny:

| Pole GBP | Stan po kontroli |
|---|---|
| URL profilu, CID, `place_id` | Brak potwierdzonej wartości. |
| Nazwa wyświetlana i kategoria/kategorie | Brak potwierdzonej wartości. |
| Adres, obszar usług, pinezka i współrzędne | Brak potwierdzonej wartości. |
| Telefon i URL witryny ustawione w GBP | Brak potwierdzonej wartości. |
| Ocena, liczba opinii i treść odpowiedzi właściciela | Brak potwierdzonej wartości; nie zbierano danych recenzentów. |
| Godziny, atrybuty, opis, usługi/produkty, posty | Brak potwierdzonej wartości. |
| Typy zdjęć i ich aktualność | Brak potwierdzonej wartości. |
| Akcje w profilu (np. trasa, telefon, witryna, wiadomość, zamówienie) | Brak potwierdzonej wartości. |

## Dane firmy z projektu — materiał do rozpoznania wizytówki

Poniższe wartości pochodzą z witryny i konfiguracji projektu. Są kandydatami do porównania z prawdziwym GBP, **nie są potwierdzonymi polami profilu Google**.

| Pole rozpoznawcze | Wartość w projekcie | Źródło |
|---|---|---|
| Nazwa marki | `nulo.cake` | [`src/pages/kontakt.astro:8–16`](../src/pages/kontakt.astro) |
| Domena / strona główna | `https://nulocake.pl/` | [`astro.config.mjs:14–20`](../astro.config.mjs); [`src/pages/kontakt.astro:11–13`](../src/pages/kontakt.astro) |
| Charakter działalności opisywany na stronie | Domowa pracownia tortów na zamówienie | [`src/pages/kontakt.astro:13–16`](../src/pages/kontakt.astro) |
| Telefon | `+48 500 268 600` | [`src/config/contact.ts:3–8`](../src/config/contact.ts) |
| E-mail | `kontakt@nulocake.pl` | [`src/config/contact.ts:3–8`](../src/config/contact.ts) |
| Adres odbioru publikowany w projekcie | `Krzyszkowice 756, 32-445 Krzyszkowice, Polska` | [`src/config/contact.ts:3–8`](../src/config/contact.ts); [`src/pages/kontakt.astro:17–24`](../src/pages/kontakt.astro) |
| Model odbioru | Odbiór osobisty w Krzyszkowicach; termin i godzina ustalane przy zamówieniu | [`src/pages/kontakt.astro:78–86`](../src/pages/kontakt.astro) |
| Deklarowany obszar klientów | Kraków, Myślenice i pobliskie miejscowości Małopolski | [`src/config/contact.ts:15–23`](../src/config/contact.ts) |
| Powiązane profile społecznościowe | Instagram `https://www.instagram.com/nulo.cake/`; Facebook `https://www.facebook.com/profile.php?id=61583364552840` | [`src/config/contact.ts:10–13`](../src/config/contact.ts) |

Kod JSON-LD strony kontaktowej deklaruje typ Schema.org `Bakery`, nazwę, adres, telefon, e-mail, `areaServed` i te profile społecznościowe [`src/pages/kontakt.astro:8–27`](../src/pages/kontakt.astro). To dane strukturalne witryny, a nie dowód kategorii, istnienia ani zawartości GBP.

## Link do mapy a identyfikator GBP

W projekcie istnieją dwa adresy Google Maps:

- osadzenie: `https://maps.google.com/maps?q={zakodowany adres}&z=15&output=embed`;
- trasa: `https://www.google.com/maps/dir/?api=1&destination={zakodowany adres}`.

Są one konstruowane wyłącznie z tekstu adresu `32-445 Krzyszkowice 756, Polska` [`src/config/contact.ts:25–32`](../src/config/contact.ts) i używane przez komponent mapy oraz link „Wyznacz trasę” [`src/components/contact/ContactMap.astro:5–29`](../src/components/contact/ContactMap.astro). To **link do lokalizacji/kierunku oparty na zapytaniu adresowym**, nie oficjalny identyfikator wizytówki: w kodzie nie ma `place_id`, `cid` ani `ludocid`.

Liczba `61583364552840` w adresie Facebooka jest identyfikatorem profilu Facebook, nie identyfikatorem Google/GBP [`src/config/contact.ts:10–13`](../src/config/contact.ts).

Wewnętrzna dokumentacja projektu również rozróżnia mapę adresu od wizytówki i wskazuje, aby nie zgadywać CID, współrzędnych ani `place_id` [`.audits/2026-11-30-aiso/seo2-content-local.md:321–327`](../.audits/2026-11-30-aiso/seo2-content-local.md). `Bakery` w schema.org nie przesądza kategorii Google [`.audits/2026-11-30-aiso/progress.md:1332–1335`](../.audits/2026-11-30-aiso/progress.md).

## Przekazane zrzuty

Oba lokalne zrzuty przedstawiają wyniki dla zapytania „tort urodzinowy Myślenice”. W widocznym fragmencie nie widać nulo.cake. Nie stanowi to potwierdzenia braku profilu ani wyniku pozycjonowania.

- `C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518408740000-32760-0-pasted.png`
- `C:/Users/x588356/AppData/Local/Temp/devin-pasted-images/1796844518418677000-32760-2-pasted.png`

## Pola nadal wymagające weryfikacji

1. Publiczny URL prawdziwej wizytówki oraz stabilny identyfikator miejsca (CID i/lub `place_id`).
2. Czy profil istnieje, kto ma dostęp właściciela/menedżera i czy nie powstanie duplikat.
3. Dokładna nazwa, kategoria, telefon, witryna i opis widoczne w GBP.
4. Pinezka/współrzędne oraz decyzja o widoczności adresu domowej pracowni.
5. Godziny: wyłącznie po umówieniu czy stałe; ewentualne godziny specjalne.
6. Faktyczny obszar obsługi oraz to, czy występuje dowóz.
7. Zgodność aktualnych zdjęć, usług i linku do kontaktu z profilem.
