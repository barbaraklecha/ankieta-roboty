# Ankieta: roboty i odpowiedzialność

Strona z eksperymentem online do pracy licencjackiej. Zawiera zgodę, test wideo, dwa filmy (dom i pokaz), wszystkie pytania z projektu badania, moduł regulacyjny, metryczkę i debriefing.
Zbudowana w **jsPsych 8**. Hosting jest na **GitHub Pages**, a dane trafiają przez **DataPipe** do **OSF**. Całość jest darmowa.

## Co jest w paczce

| Plik / folder | Do czego służy | Czy edytujesz? |
| --- | --- | --- |
| `config.js` | ID DataPipe, dane kontaktowe, słowo testowe, czasy | **Tak** |
| `teksty.js` | Wszystkie teksty, opisy przypadków i pytania | Przez edytor (krok 6) |
| `narzedzia/edytor.html` | **Edytor pytań i opisów** z podglądem | Używasz go do zmian treści |
| `filmy/` | 8 filmów + film testowy (teraz atrapy) | **Tak**, podmień na prawdziwe |
| `narzedzia/polacz-dane.html` | Łączy pliki uczestników w jedną tabelę | Nie |
| `index.html`, `experiment.js`, `video-gate.js`, `style.css`, `lib/` | Działanie strony | Nie |

---

## Krok 0. Wypróbuj na swoim komputerze (5 minut)

1. Rozpakuj ZIP.
2. Kliknij dwukrotnie `index.html`. Ankieta otworzy się w przeglądarce w **trybie testowym** (żółty pasek u góry).
3. Przejdź ją do końca. Na końcu pobierze się plik CSV, a na ekranie zobaczysz listę zapisanych zmiennych.

## Krok 1. Strona w internecie: GitHub Pages (15 minut)

1. Załóż konto na <https://github.com>.
2. Kliknij **+** (prawy górny róg) → **New repository**. Nazwa: `ankieta-roboty`, widoczność: **Public**. Kliknij **Create repository**.
3. Na stronie nowego repozytorium kliknij link **uploading an existing file**.
4. Przeciągnij **całą zawartość** rozpakowanego folderu: pliki oraz foldery `lib`, `filmy` i `narzedzia`. Poczekaj, aż wszystko się wczyta, i kliknij **Commit changes**.
5. Wejdź w **Settings → Pages**. W „Source” wybierz **Deploy from a branch**, w „Branch” wybierz **main** i **/ (root)**, a potem kliknij **Save**.
6. Po 1–2 minutach strona będzie pod adresem `https://TWOJ-LOGIN.github.io/ankieta-roboty/`. Otwórz go na komputerze i na telefonie. Na razie działa w trybie testowym.

## Krok 2. Miejsce na dane: OSF (10 minut)

1. Załóż konto na <https://osf.io>.
2. Kliknij **Create new project**, np. „Roboty – dane”. Jeśli jest wybór lokalizacji danych (*Storage location*), wybierz **Germany**, bo to zgodne z RODO. Projekt zostaw **prywatny**.
3. Kliknij swój profil (prawy górny róg), wejdź w **Settings → Personal access tokens → Create token**. Nazwij token „DataPipe”, zaznacz zakres **osf.full_write** i kliknij **Create**. **Skopiuj token** – zobaczysz go tylko raz.

## Krok 3. Połączenie: DataPipe (10 minut)

1. Wejdź na <https://pipe.jspsych.org> i załóż konto.
2. Kliknij **Account → Settings → Set OSF Token** i wklej token z OSF.
3. Kliknij **Create experiment**. Podaj nazwę, wskaż projekt OSF z kroku 2 (jego ID to 5 znaków w linku po `osf.io/`) i nazwę nowego komponentu, np. „dane”.
4. W ustawieniach eksperymentu włącz:
   - **Enable data collection**,
   - **Enable condition assignment**, a w „Number of conditions” wpisz **8**.
5. Skopiuj **Experiment ID** (12 znaków).

## Krok 4. Uruchomienie właściwego trybu (5 minut)

1. Na GitHubie otwórz plik `config.js` i kliknij ikonę ołówka (**Edit**).
2. Wklej ID: `DATAPIPE_ID: "abc123XYZ789",`. Uzupełnij też `BADACZ`, `PROMOTOR` i `EMAIL`.
3. Kliknij **Commit changes** i odczekaj minutę.
4. Otwórz stronę. Żółtego paska już nie ma, więc działa prawdziwy tryb. Wypełnij ankietę raz do końca.
5. W OSF wejdź w projekt → komponent „dane” → **Files**. Powinien tam być nowy plik CSV. Jeśli jest, wszystko działa. **Usuń ten testowy plik**, zanim zaczniesz zbierać dane.

> Po wypełnieniu ankiety przeglądarka zapamiętuje, że już jej użyto, i nie pozwala zrobić tego drugi raz. Do kolejnych testów używaj trybu testowego albo okna incognito.

### Przydatne linki testowe

- `.../ankieta-roboty/?tryb=test` – tryb testowy mimo wpisanego ID (nic nie trafia do OSF)
- `.../ankieta-roboty/?tryb=test&warunek=6` – konkretny wariant (0–7, tabela niżej)
- `.../ankieta-roboty/?tryb=test&szybko=1` – bez czekania na filmy i opisy (do sprawdzania pytań)
- `.../ankieta-roboty/?zrodlo=facebook` – przy rekrutacji zapisuje, skąd ktoś przyszedł (kolumna `zrodlo`)

**Schemat mieszany:** wygląd robota jest losowany między 2 grupami (humanoid / maszyna), a autonomię każdy uczestnik widzi w obu wersjach – w jednym filmie robot działa samodzielnie, w drugim jest sterowany zdalnie.

| Warunek | Wygląd | Film 1 (dom) | Film 2 (pokaz) | Pierwszy film |
| --- | --- | --- | --- | --- |
| 0 | humanoid | autonomiczny | zdalny | dom |
| 1 | maszyna | autonomiczny | zdalny | dom |
| 2 | humanoid | zdalny | autonomiczny | dom |
| 3 | maszyna | zdalny | autonomiczny | dom |
| 4 | humanoid | autonomiczny | zdalny | pokaz |
| 5 | maszyna | autonomiczny | zdalny | pokaz |
| 6 | humanoid | zdalny | autonomiczny | pokaz |
| 7 | maszyna | zdalny | autonomiczny | pokaz |

DataPipe przydziela warunki po kolei (0, 1, 2 … 7, 0, 1 …). Dzięki temu grupy wyglądu są równe, a to, który kontekst jest autonomiczny, i kolejność filmów rozkładają się po równo. Do analizy liczą się tylko 2 grupy (wygląd); pozostałe różnice to zrównoważenie.

## Krok 5. Prawdziwe filmy

Domyślne nazwy plików są takie (możesz je zmienić w edytorze, krok 6):

| Plik | Kontekst | Sterowanie | Wygląd |
| --- | --- | --- | --- |
| `dom_auto_humanoid.mp4` | dom | autonomiczny | humanoid |
| `dom_auto_maszyna.mp4` | dom | autonomiczny | bez głowy |
| `dom_zdalny_humanoid.mp4` | dom | zdalny | humanoid |
| `dom_zdalny_maszyna.mp4` | dom | zdalny | bez głowy |
| `pokaz_auto_humanoid.mp4` | pokaz | autonomiczny | humanoid |
| `pokaz_auto_maszyna.mp4` | pokaz | autonomiczny | bez głowy |
| `pokaz_zdalny_humanoid.mp4` | pokaz | zdalny | humanoid |
| `pokaz_zdalny_maszyna.mp4` | pokaz | zdalny | bez głowy |
| `test.mp4` | film testowy ze słowem (teraz „LAS”) | | |

- Format: **MP4 (H.264 + AAC), 720p**, najlepiej poniżej 20 MB (GitHub przez przeglądarkę przyjmuje pliki do 25 MB). Do konwersji wystarczy darmowy HandBrake z presetem „Fast 720p30”.
- Wgrywanie: na GitHubie wejdź do folderu `filmy` → **Add file → Upload files** → przeciągnij pliki o tych samych nazwach → **Commit changes**. Stare pliki zostaną zastąpione.
- Jeśli zmienisz film testowy, zmień też `SLOWO_TESTOWE` w `config.js`.

## Krok 6. Poprawianie pytań i opisów przypadków – edytor

Wszystkie treści ankiety poprawiasz w edytorze, bez dotykania kodu:

1. Otwórz `https://TWOJ-LOGIN.github.io/ankieta-roboty/narzedzia/edytor.html` (albo lokalnie `narzedzia/edytor.html` z rozpakowanego folderu).
2. Poprawiaj teksty w polach. Zmiany zapisują się na bieżąco w tej przeglądarce jako szkic.
3. Kliknij **Podgląd ankiety**, żeby zobaczyć ankietę z Twoimi zmianami. Możesz wybrać wersję (A–D) i pominąć czekanie na filmy. W podglądzie nic się nie zapisuje.
4. Gdy wszystko pasuje, kliknij **Pobierz teksty.js**. Na GitHubie kliknij **Add file → Upload files**, wgraj ten plik w miejsce starego i kliknij **Commit changes**. Po minucie ankieta ma nowe treści.

W edytorze możesz zmienić:

- **Opisy przypadków:** początek, wersję dla robota autonomicznego, wersję dla robota sterowanego zdalnie i zakończenie, osobno dla filmu 1 i 2. Przydaje się, gdy filmy z internetu pokazują inną sytuację niż obecne opisy.
- **Pliki filmów** dla każdej z 4 wersji. Jeśli autonomię pokazujesz tylko tekstem, wpisz ten sam plik w wersji „autonomiczny” i „zdalny”.
- **Strony do oceny** (dodawanie, usuwanie, nazwy), pytania o treść filmu, pytania o winę, stwierdzenia, przepisy, NARS i metryczkę.

Edytor sprawdza przed pobraniem, czy nic nie jest puste i czy kody kolumn się nie powtarzają.

**Po rozpoczęciu zbierania danych nie zmieniaj już pytań.**

Jeśli wolisz, `teksty.js` możesz też edytować bezpośrednio na GitHubie (ikona ołówka):

- Zmieniaj treść w cudzysłowach, ale **nie zmieniaj** wartości `name`, `key` i `value`, bo to nazwy kolumn w danych.
- **Godspeed:** tłumaczenie jest robocze, sprawdź je przed badaniem.
- **NARS:** dodaj 14 pozycji w edytorze, w sekcji „Po obu filmach” (po tłumaczeniu i tłumaczeniu zwrotnym). Dopóki lista jest pusta, ta strona jest pomijana.
- Pytania kontrolne uwagi: `uwaga_1` (zaznacz 1) jest przy filmie z domu, `uwaga_2` (zaznacz 7) w module regulacyjnym.

## Krok 7. Przed startem

1. **Pretest** na 10–20 osobach, na telefonach i komputerach. Sprawdź, czy filmy grają, ile trwa ankieta i czy pytania są zrozumiałe.
2. Usuń z OSF pliki z testów.
3. Prześlij promotorowi link z `?tryb=test`, żeby mógł przejrzeć ankietę bez zapisywania danych.

## Krok 8. Pobranie i połączenie danych

1. W OSF wejdź w komponent „dane” → **Files**, a przy folderze kliknij **Download as zip**. Rozpakuj go.
2. Otwórz `https://TWOJ-LOGIN.github.io/ankieta-roboty/narzedzia/polacz-dane.html` i zaznacz wszystkie pliki CSV naraz.
3. Kliknij **Pobierz CSV (jamovi, JASP, SPSS)** albo wersję dla polskiego Excela. Dostajesz jedną tabelę: **jeden wiersz = jeden uczestnik**, z gotowymi kolumnami `wyklucz_…`.

---

## Najważniejsze zmienne w danych

| Kolumna | Znaczenie |
| --- | --- |
| `id`, `warunek`, `wyglad`, `autonomia_dom`, `autonomia_pokaz`, `kolejnosc` | Uczestnik i jego wersja badania |
| `auto_…`, `zdalny_…` | Te same odpowiedzi ułożone według autonomii, np. `auto_odp_robot` (film z robotem autonomicznym) i `zdalny_odp_robot` (film ze sterowanym) – gotowe do porównania w obrębie osoby |
| `dom_odp_robot` … `dom_odp_poszkodowany` | Odpowiedzialność 0–100 (dom): robot, wlasciciel, operator, producent, oprogramowanie, sklep, poszkodowany |
| `pokaz_odp_robot` … | To samo dla pokazu: robot, organizator, operator, producent, oprogramowanie, poszkodowany |
| `dom_pkt_…`, `pokaz_pkt_…` | Podział 100 punktów |
| `…_wina_robot/operator/producent` | Wina 1–7 |
| `…_celowo`, `…_przewidywalnosc`, `…_zapobieganie` | Ocena 1–7 |
| `…_platnik` | Kto płaci odszkodowanie (`producent`, `operator`, `po_rowno` …) |
| `…_konsekwencje` | `nic`, `przeprogramowanie`, `wylaczenie`, `zniszczenie` |
| `…_przyczynienie` | Obniżenie odszkodowania 0–100% (art. 362 KC) |
| `godspeed_1–5` | Antropomorfizm 1–5 |
| `sprawczosc_1–4` | Sprawczość 1–7 |
| `dom_manip_kto`, `dom_manip_samodzielny`, `pokaz_manip_…`, `manip_ludzki` | Sprawdzenie manipulacji (autonomia po każdym filmie, wygląd na końcu) |
| `reg_…` | Moduł regulacyjny 1–7 |
| `wiek`, `plec`, `wyksztalcenie`, `techniczny`, `robot_w_domu`, `pokaz_na_zywo`, `technologia` | Metryczka |
| `…_film_obejrzany`, `…_film_ukryto_razy` | Czy film obejrzano do końca, ile razy przełączono kartę w trakcie |
| `…_wiedza_wynik` | Liczba poprawnych odpowiedzi o filmie (0–3) |
| `test_wideo_ok`, `uwaga_1_ok`, `uwaga_2_ok`, `rzetelnosc_ok` | Kontrola uwagi (1 = zaliczone) |
| `czas_calkowity_s`, `opuszczenia_karty`, `urzadzenie`, `zrodlo` | Czas, przełączenia karty, urządzenie, źródło rekrutacji |
| `…_odpowiedzialnosc_kolejnosc` | Wylosowana kolejność podmiotów |

Każdy plik CSV z OSF zawiera też pełny zapis wszystkich ekranów, gdyby trzeba było coś sprawdzić.

## Gdy coś nie działa

- **Film się nie odtwarza:** sprawdź nazwę pliku (wielkość liter!) i format (MP4 H.264).
- **Brak plików w OSF:** sprawdź, czy w DataPipe włączone jest „Enable data collection” i czy token OSF ma zakres `osf.full_write`. Jeśli zapis się nie uda, uczestnik zobaczy przycisk do pobrania pliku i Twój e-mail.
- **Strona się nie aktualizuje:** GitHub Pages potrzebuje 1–2 minut po każdej zmianie. Odśwież stronę z Ctrl+F5.

## Prywatność

Ankieta nie zbiera imion, e-maili ani adresów IP. Każdy uczestnik dostaje losowe ID. Dane trafiają tylko do Twojego prywatnego projektu OSF, nie do repozytorium na GitHubie. Repozytorium jest publiczne, więc kod i filmy da się podejrzeć – nie wrzucaj do niego danych uczestników.
