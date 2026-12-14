# TODO: jedno przekierowanie do `https://nulocake.pl`

**Status:** czekamy na odpowiedź Hostido. Zgłoszenie już wysłane; nie trzeba wysyłać kolejnego. Zadanie nie blokuje wdrożeń witryny.

## Co już sprawdzono

14 grudnia 2026 r. produkcja zwracała `301 → 301 → 200` dla obu adresów:

- `http://www.nulocake.pl/` → `https://www.nulocake.pl/` → `https://nulocake.pl/`
- `http://www.nulocake.pl/oferta/?utm_source=test` → `https://www.nulocake.pl/oferta/?utm_source=test` → `https://nulocake.pl/oferta/?utm_source=test`

Pierwszy `301` tylko wymusza HTTPS; drugi usuwa `www`. Ścieżka i parametr zapytania są zachowane. Nagłówek `Server: LiteSpeed` nie wskazuje, która konfiguracja generuje pierwszy `301`.

- W DirectAdmin lista **Wymuś przekierowanie** była ustawiona na **Bez przekierowania**.
- Test z odznaczoną opcją **Wymuś SSL z przekierowaniem https** dał ten sam wynik dla obu adresów. To wynik próby, nie potwierdzenie aktualnego stanu opcji w panelu.
- `public_html/.htaccess` zawiera regułę kierującą HTTP lub host inny niż `nulocake.pl` bezpośrednio na `https://nulocake.pl`, z zachowaniem ścieżki i parametrów. Przed nią jest wyjątek dla `/.well-known/acme-challenge/`. Wersja w repozytorium: [`public/.htaccess`](../public/.htaccess).

## Po odpowiedzi Hostido

- [ ] Zapisać, co generuje pierwszy `301` i czy działa przed `public_html/.htaccess`.
- [ ] Zmienić tylko potwierdzone źródło nadmiarowego przekierowania. Przed zmianą zapisać poprzednią wartość ustawienia. Nie dodawać równoległej reguły i nie zmieniać certyfikatu, automatycznego odnowienia ani wyjątku ACME. Jeśli odpowiedź nie wskazuje źródła, poprosić o doprecyzowanie przed edycją.
- [ ] Powtórzyć oba testy produkcyjne z PowerShella:

```powershell
curl.exe --ssl-revoke-best-effort -sS -L --max-redirs 5 -D - -o NUL "http://www.nulocake.pl/"
curl.exe --ssl-revoke-best-effort -sS -L --max-redirs 5 -D - -o NUL "http://www.nulocake.pl/oferta/?utm_source=test"
```

Opcja `--ssl-revoke-best-effort` jest potrzebna w tym środowisku, ponieważ Windows curl (Schannel) przerywał sprawdzanie z `CRYPT_E_NO_REVOCATION_CHECK`. Nie używać `-k`.

- [ ] Potwierdzić **dokładnie jeden `301`, potem `200`** dla obu adresów. Pierwszy `Location` ma wynosić odpowiednio `https://nulocake.pl/` i `https://nulocake.pl/oferta/?utm_source=test`. Nie może być pętli ani drugiego przekierowania.
- [ ] Zapisać datę, zmienione ustawienie i oba wyniki. Jeśli po zmianie HTTP przestaje przekierowywać lub strona na HTTPS przestaje działać, przywrócić poprzednie ustawienie i przekazać wyniki Hostido. Zamknąć zadanie dopiero po spełnieniu kryteriów odbioru.
