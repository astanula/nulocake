# Propozycje: CDN, cache i optymalizacja dostarczania (Hostido + Cloudflare)

Data analizy: 2026-12-16
Dotyczy: produkcji na Hostido (`https://nulocake.pl`)

> **Weryfikacja aktualności (HEAD `434c399`, live deploy `484616d`):** wszystkie propozycje 1–4 pozostają aktualne.
> Wcześniejsza zmiana „kafle galerii jako WebP" jest **nieaktualna/zbędna** — patrz sekcja na końcu.
> Zaktualizowano punkt 2: `hero-video.mp4` jest obecnie zakomentowany na stronie głównej, więc jego brak cache'u nie ma teraz wpływu na ładowanie strony (zysk obniżony z 8/10 na 5/10).

## Stan wyjściowy (zmierzony na live)

- Origin: Hostido / LiteSpeed, HTTP/3 (`alt-svc: h3`) i Brotli już działają.
- DNS: `ns1.hostido.net.pl` / `ns2` / `ns3` — brak Cloudflare w ścieżce ruchu (brak nagłówków `cf-ray`, `via`, `x-cache`).
- `/_astro/*` (hashowane CSS/JS/WebP): `Cache-Control: public, max-age=604800` (7 dni) — za krótko dla plików z hashem.
- `/hero-poster.webp`: 7 dni (domyślny LiteSpeed). `/hero-video.mp4` (3,2 MB): **brak `Cache-Control`**, ale `<video>` jest zakomentowany w `src/pages/index.astro` (fallback to poster), więc plik nie jest pobierany.
- HTML i `/deploy-version.txt`: brak `Cache-Control`.
- Galeria: kafle `<Image>` już generują się jako WebP (`DEFAULT_OUTPUT_FORMAT = "webp"` w Astro 6.3.3); podgląd `GalleryPreview.astro` używa jawnego `format: 'webp'`.
- Formularz kontaktowy: Formspark (zewnętrzny endpoint) + Cloudinary (załączniki) + Cloudflare Turnstile (klucz witryny już skonfigurowany) — brak backendu na Hostido.
- W `public/` leżą nieużywane `gallery-1..4.png` (~2,8 MB) — deploy je wysyła, ale nic ich nie referencuje.

## Podsumowanie

| # | Propozycja | Wymaga pkt 1 (Cloudflare)? | Zysk (1–10) | Koszt / ryzyko |
|---|------------|----------------------------|-------------|----------------|
| 1 | Integracja Cloudflare z Hostido (proxy + DNS) | — (to jest pkt 1) | 5 | Niskie (uwaga na rekordy pocztowe) |
| 2 | Poprawne nagłówki cache w `.htaccess` (origin) | **Nie** | 5 | Niskie |
| 3 | Cloudflare Cache Rules (edge) | **Tak** | 6 | Niskie |
| 4 | Cache HTML na edge + purge po deployu (opcjonalne) | **Tak** | 3 | Średnie (świeżość po deployu) |

**Bez integracji z Cloudflare można wdrożyć samodzielnie tylko propozycję nr 2.** Propozycje 3 i 4 są sensowne dopiero po wdrożeniu pkt 1.

---

## 1. Integracja Cloudflare z Hostido (proxy + DNS)

**Wymaga pkt 1:** nie dotyczy (to jest punkt wyjściowy dla 3 i 4).
**Zysk:** **5/10**
**Aktualność:** aktualna — DNS nadal na Hostido, brak CDN. Konto Cloudflare już istnieje (Turnstile), więc rejestracja domeny w CF jest uproszczona.

### Co konkretnie

1. Cloudflare → Add domain → `nulocake.pl`, plan **Free**.
2. Po auto-imporcie DNS porównaj strefę z Hostido i uzupełnij:
   - `A`/`AAAA` dla `@` oraz `www` (lub `CNAME`) → **Proxied** (pomarańczowa chmurka).
   - `MX` → dokładnie jak w Hostido (priorytety też).
   - `A`/`AAAA` dla `mail.nulocake.pl` (i innych nazw pocztowych) → **DNS only**.
   - `TXT`: SPF, DKIM, DMARC — pełne wartości, 1:1.
3. SSL/TLS → Overview → **Full (strict)**. Nigdy Flexible (będzie pętla redirectów z regułą HTTPS w `.htaccess`).
4. Domena jest w Hostido (DNS: `ns1–ns3.hostido.net.pl`): Panel Klienta → domena → **Opcje → Zarządzaj** → DNS 1/DNS 2 z Cloudflare, usuń stare z pól 3–5. Jeśli jest aktywny DNSSEC — usuń stary DS u rejestratora przed zmianą NS, potem włącz DNSSEC w Cloudflare i wklej nowy DS.
5. Po propagacji sprawdź: HTTPS + www (przekierowanie), poczta w obie strony, formularz kontaktowy (Formspark + Turnstile), deploy z `production` (FTPS bez zmian) i `deploy-version.txt`.
6. Nie włączaj Email Routing — poczta zostaje na Hostido.

### Zysk

Edge PoP w Warszawie dla ruchu HTTP, WAF/DDoS w standardzie, jedno miejsce na cache rules z pkt 3–4, możliwość cache'owania HTML (pkt 4). Dla użytkowników z Polski sam TTFB poprawi się umiarkowanie (Hostido też jest w PL), więc realny zysk to głównie cache współdzielony między użytkownikami + bezpieczeństwo. Największa wartość to odblokowanie pkt 3 i 4.

**Koszt/ryzyko:** zero kosztu, ~30 min pracy; główne ryzyko to pominięty rekord pocztowy przy migracji DNS. Formularz (zewnętrzny Formspark/Cloudinary/Turnstile) nie zależy od originu, więc proxy go nie psuje.

---

## 2. Poprawne nagłówki cache w `.htaccess` (origin)

**Wymaga pkt 1:** **Nie** — działa niezależnie od Cloudflare.
**Zysk:** **5/10** (obniżone z 8/10: główny wcześniejszy argument — ponowne pobieranie 3,27 MB wideo — obecnie nie występuje, bo `<video>` jest zakomentowany; zysk latentny wraca po włączeniu wideo)
**Aktualność:** aktualna — `public/.htaccess` istnieje w repo i nie ma żadnych nagłówków cache. CI nadal sprawdza `grep -Fq '[R=301,L]' dist/.htaccess`.

### Co konkretnie

Zmiana w `public/.htaccess` (jest już wersjonowany w repo). Zachowaj istniejący blok rewrite — CI sprawdza `grep -Fq '[R=301,L]' dist/.htaccess`.

- `/_astro/*` (hashowane, niezmienne): `Cache-Control: public, max-age=31536000, immutable` — np. przez `SetEnvIf Request_URI "^/_astro/" is_hashed` + `Header set ... env=is_hashed`.
- `/hero-video.mp4` (nazwa niehashowana): `public, max-age=2592000` (30 dni) — przygotowanie pod ponowne włączenie wideo; dziś plik nie jest pobierany.
- Stałe pliki z `public/` (favicon, `hero-poster.webp`): 7–30 dni.
- HTML: `public, max-age=0, must-revalidate` (żeby przeglądarka zawsze sprawdzała świeżość po deployu; ewentualny cache na edge ogarnia pkt 4).

### Zysk

- Hashowane CSS/JS/WebP przestają być rewalidowane po 7 dniach; na `/galeria/` jest ~41 `<img>` i 96 wariantów WebP w srcset/manifeście — bez `immutable` powracający użytkownik po tygodniu robi dziesiątki warunkowych requestów (304), z `immutable` — zero.
- Ochrona przed przyszłym regresem: gdy wideo zostanie ponownie włączone, będzie miało sensowny cache zamiast braku nagłówka.
- Działa niezależnie od Cloudflare (dobre też jako fallback).

**Koszt/ryzyko:** niskie; trzeba uważać, by `immutable` objęło tylko ścieżki hashowane (`/_astro/`), a nie `hero-poster.webp`/`hero-video.mp4`.

**Opcjonalnie przy okazji:** usunąć nieużywane `public/gallery-1..4.png` (~2,8 MB) — mniejszy deploy, zero wpływu na ładowanie strony.

---

## 3. Cloudflare Cache Rules (edge)

**Wymaga pkt 1:** **Tak** — wymaga proxy Cloudflare przed Hostido.
**Zysk:** **6/10**
**Aktualność:** aktualna.

### Co konkretnie

- Reguła „hashed assets": `http.request.uri.path starts_with "/_astro/"` → Edge TTL: respect origin (po pkt 2 = 1 rok), Browser TTL: override 1 rok.
- Reguła „media": ścieżki `/hero-video.mp4`, `/hero-poster.webp`, `/favicon*`, `/apple-touch-icon.png` → Edge TTL 30 dni (albo respect origin po pkt 2), Browser TTL 30 dni.
- Wyłącz cache dla `/deploy-version.txt` — korekta: weryfikacja deployu używa unikalnego query `?run=...`, więc przy domyślnym kluczu cache (z query) i tak trafi w origin; jawny bypass jest jednak dobrym zabezpieczeniem, gdyby ktoś kiedyś ustawił „ignore query string".

### Zysk

Użytkownicy z różnych lokalizacji dostają obrazy/CSS/JS z najbliższego PoP zamiast z Hostido; origin obsługuje tylko missy. Galeria (setki kB WebP) przy powrocie z innej sieci/urządzenia ładuje się z cache'u edge. Umiarkowany, ale odczuwalny szczególnie na mobile i przy słabym łączu.

**Koszt/ryzyko:** niskie, zero kodu; reguły w panelu CF.

---

## 4. Cache HTML na edge + purge po deployu (opcjonalne)

**Wymaga pkt 1:** **Tak** — wymaga proxy Cloudflare.
**Zysk:** **3/10**
**Aktualność:** aktualna — workflow `deploy-hostido.yml` nadal nie ma kroku purge.

### Co konkretnie

- Cache Rule dla `text/html` / ścieżek stron: Edge TTL np. 5–15 min (albo 1 h), Browser TTL 0.
- W `deploy-hostido.yml` po udanym wgraniu plików: krok wywołujący Cloudflare API `purge_cache` (token w GitHub Secrets, Zone ID w vars) — najlepiej purge zmienionych plików/URL-i albo całego cache.
- Bez tego kroku po deployu użytkownicy mogą przez TTL widzieć starą wersję strony.

### Zysk

HTML przychodzi z PoP (kilkadziesiąt ms) zamiast z Hostido; dotyczy głównie powracających użytkowników i ruchu z zagranicy. Strona jest mała i statyczna, więc przy ruchu tylko z Polski zysk jest mały — dlatego opcjonalne.

**Koszt/ryzyko:** dodatkowy sekret/API w CI i ryzyko nieświeżości przy błędzie purge'u. Rekomendacja: wdrożyć tylko jeśli po pkt 1–3 pomiary TTFB HTML nadal będą słabe.

---

## Czego nie proponuję

- **Polish / Mirage / Image Resizing** (płatne): Astro już generuje WebP + srcset w buildzie, więc to płacenie za coś, co robisz wcześniej.
- **Argo / Tiered Cache** (płatne): marginalne przy odbiorcach głównie w Polsce i jednym originie w PL.

## Kolejność wdrożenia

1. **Punkt 2** (niezależny od Cloudflare).
2. **Punkt 1** (jeśli decydujesz się na Cloudflare).
3. **Punkt 3** (po 1 i 2).
4. **Punkt 4** — tylko opcjonalnie, po pomiarach TTFB.

---

## Zmiana „kafle galerii jako WebP" — NIEAKTUALNA / ZBĘDNA

Wcześniejsza propozycja dodania `format="webp"` do `<Image>` w `src/pages/galeria.astro` nie ma już zastosowania:

- Astro w zainstalowanej wersji **6.3.3** ma `DEFAULT_OUTPUT_FORMAT = "webp"` (`node_modules/astro/dist/assets/consts.js`), więc `<Image>` bez `format` i tak emituje WebP.
- Live HTML `/galeria/` potwierdza: kafle w srcset to `/_astro/1-1.[hash].webp 300w, ... 500w`; jedyne 2 odwołania `.jpg` to `og:image`/`twitter:image` (`social-preview.jpg`).
- Komponent `GalleryPreview.astro` nadal jawnie używa `format: 'webp'` dla podglądu/thumb/peek — to poprawne i spójne.
- Obecny kod `galeria.astro` nie ma już lokalnego manifestu ani `getImage` w stronie (przeniesione do `GalleryPreview.astro`), więc stary diff i tak by się nie nałożył.

**Wniosek:** nie wprowadzać żadnej zmiany formatu obrazów; nie ma też czego dopisywać do CHANGELOG.
