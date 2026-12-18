# nulo.cake

Strona pracowni artystycznych tortow, zbudowana w Astro 6, GSAP i Tailwind CSS.
Astro generuje statyczne pliki HTML, CSS, JavaScript i obrazy do katalogu `dist/`.
Formularz kontaktowy korzysta z Formspark, a zalaczniki z Cloudinary.

## Wymagania i uruchomienie

- Node.js `>=22.22.1` oraz npm `>=10.8.2`.
- Plik `.node-version` przypina lokalnie `v26.14.0`; przy korzystaniu z fnm uruchom `fnm use`.
- Polecenia uruchamiaj w katalogu glownym repozytorium.
- Lokalnie strona dziala od `/`, bez prefiksu `/nulocake`.

```sh
npm ci
npm run dev
```

Serwer developerski: `http://127.0.0.1:4321/`.

| Polecenie | Dzialanie |
| --- | --- |
| `npm ci` | Instaluje zaleznosci zgodnie z `package-lock.json` |
| `npm run dev` | Uruchamia serwer developerski |
| `npm run dev:clean` | Uruchamia serwer z ponowna optymalizacja zaleznosci Vite |
| `npm run build` | Generuje statyczna strone w `dist/` |
| `npm run preview` | Udostepnia ostatni build lokalnie od `/`; adres jest wypisywany w terminalu |
| `npm run astro -- --help` | Wyswietla pomoc Astro CLI |

Przed `npm run preview` wykonaj build. Podglad Astro nie interpretuje
`.htaccess`; reguly HTTPS i przekierowania trzeba sprawdzic osobno na Hostido.

## Publikacja na Hostido

Wybrany Plan A zaklada produkcje pod `https://nulocake.pl/` na Hostido.
Docelowa galaz produkcyjna wedlug instrukcji to `production`.
To opis planowanego modelu, nie potwierdzenie uruchomienia wdrozenia.

- Publikujemy zawartosc `dist/`, lacznie z ukrytym `.htaccess`,
  a nie caly folder `dist` jako dodatkowy poziom.
- Pierwsze zastapienie WordPressa wykonujemy osobno, po zabezpieczeniu kopii.
- Docelowe aktualizacje przez GitHub Actions korzystaja z osobnego konta FTPS
  ograniczonego do katalogu strony, z TLS i weryfikacja certyfikatu.
- Workflow Hostido i galaz `production` przygotowujemy w osobnym etapie.
  Sam push do dowolnej galezi nie oznacza publikacji na Hostido.
- Domena, DNS, certyfikat i poczta pozostaja na Hostido.
- Plan B (GitHub Pages z domena niestandardowa) zostal odrzucony.
  Stara publikacja Pages wymaga osobnego wycofania po uruchomieniu Hostido.

Nie wysylaj na hosting `src/`, `node_modules/`, `.git/`, `.env`, backupow
ani eksportow bazy. Nie zapisuj hasel i prywatnych kluczy w repozytorium.

## Testy

Testy uruchamiamy tylko na wyrazna prosbe wlasciciela projektu.
Przed ich uruchomieniem lub zmiana przeczytaj [docs/testing.md](docs/testing.md).
Testy Playwright korzystaja z osobnego portu `4350`.

## Opinie

Reczne pobieranie i generowanie danych do przyszlej strony Opinie:
[instrukcja i konfiguracja API](docs/opinions-workflow.md).

## Dokumentacja migracji

- [Instrukcja wdrozenia Hostido - obowiazujacy Plan A](docs/instrukcja-wdrozenia-hostido.md)
- [Specyfikacja migracji](docs/spec-migracji-nulocake-pl.md)
- [Postep i zasady prowadzenia migracji](migration-progress.md)
- [Dane i ustalenia techniczne migracji](migration-data.md)
