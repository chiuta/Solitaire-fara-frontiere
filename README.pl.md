# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Nowość w 2.2.0:** w trybie „Tylko rozwiązywalne rozdania” aplikacja pokazuje teraz **zmierzony** odsetek znalezienia planu dla bieżącej gry (30 rozdań, limity aplikacji, jeden komputer: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); w grach z 0 % wyszukiwanie kończy się po 8 próbach zamiast po 60. Nie jest to rzeczywisty odsetek rozwiązywalności tych gier.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas pasjansów kartowych (patience) — 13 gier dla jednego gracza, w które można zagrać, w jednym pliku HTML, offline, bez konta i bez telemetrii.

**Aplikacja online:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

**Nowość w 2.1.0:** lokalne statystyki pokazują teraz bieżącą i najdłuższą serię zwycięstw dla każdej gry i zestawu opcji (aplikacja oferowała już zweryfikowane rozwiązywalne rozdania i codzienne wyzwanie). Zobacz `CHANGELOG.md`.

## Czym jest

Atlas (karty z pochodzeniem, zasadami, punktacją, tagami i przyciskiem „▶ Graj”) plus wspólny silnik stosów / fundamentów / talii / kolumn (tableau) z parametryzowanymi zasadami. Nie ma przeciwnika ani sztucznej inteligencji gry: zamiast tego **„Podpowiedź”** korzysta z solwera (solver) z limitem węzłów/czasu, a **„Automatyczne rozwiązywanie”** (opcjonalne) wykonuje plan znaleziony przez solwer. Karty są rysowane własnym SVG (♠♥♦♣, opcjonalny tryb 4 kolorów).

## Funkcje (zweryfikowane w kodzie i w testach)

- 13 grywalnych gier, z opcjami (zob. tabelę).
- Powtarzalny numer rozdania (1 … 2 147 483 647), „nowe rozdanie” (crypto.getRandomValues z próbkowaniem odrzucającym) i „to samo rozdanie”.
- Nieograniczone Cofnij / Ponów; Cofnij dokładnie przywraca również wynik.
- Przenoszenie przeciąganiem (pointer events, `touch-action`), kliknięciem-kliknięciem, podwójnym stuknięciem (ruch automatyczny) i z klawiatury (strzałki / Enter / Space).
- Automatyczne dokończenie na końcu; bezpieczne automatyczne ruchy na fundamenty (opcjonalne, można wyłączyć).
- Zegar, ruchy, wynik (zob. „Punktacja”).
- Podpowiedź przez solwer, z alternatywami przy kolejnych naciśnięciach (uszeregowanymi heurystycznie, niezweryfikowanymi); „Czy da się rozwiązać?” tylko dla FreeCell, z wynikiem trójstanowym: *rozwiązywalne* / *nierozwiązane w granicach limitu* / *nieznane* — nigdy pewność.
- Opcjonalne statystyki lokalne (localStorage, w try/catch; aplikacja działa także bez nich).
- 8 języków interfejsu: RO / EN / FR / IT / ES / PT / DE / HU, z automatycznym wykrywaniem, dynamicznym `lang` i skryptem zgodności kluczy (155 kluczy × 7 języków).
- Mobile-first: 390 px bez przewijania poziomego, adaptacyjne nakładanie kart, aria-live dla komunikatów, widoczny fokus, `prefers-reduced-motion`, `<noscript>`.

### Gry

| Gra | Grywalna? | ⚠ Przybliżenia / wybory zasad |
|---|---|---|
| Klondike (dobieranie 1/3; 0, 1 lub 3 przejścia; standardowa / Vegas / bez punktacji) | tak | Kara −20 przy dobieraniu 3 (od 4. przejścia): potwierdzona przez dwa źródła wtórne (rarepike.com, solitairecat.com); Wikipedia podaje tylko −100 przy dobieraniu 1 |
| FreeCell (3/4/5 komórek; supermove można włączyć) | tak | numeracja rozdań jest algorytmiczna, zgodna z LCG firmy Microsoft (zweryfikowano na nr 1) |
| Spider (1/2/4 kolory) | tak | punktacja 500 / −1 za ruch / +100 za sekwencję; Cofnij przywraca wynik (różnica względem klasycznych implementacji) |
| Yukon | tak | — |
| Pyramid | tak | ⚠ wierzchnia karta talii jest dostępna; domyślnie 2 ponowne rozdania; domyślnie „łagodne” zwycięstwo; własna punktacja |
| TriPeaks | tak | ⚠ własna punktacja (serie); opcja przechodzenia A–K |
| Golf | tak | ⚠ własna punktacja (usunięte karty); król „zablokowany” (tradycyjnie), opcje przechodzenia / K–Q |
| Scorpion | tak | — |
| Canfield | tak | ⚠ wypełnianie luk tylko z odrzuconych; przenoszenie całej kolumny domyślnie ścisłe |
| Forty Thieves | tak | — |
| Clock | tak | czysty przypadek (≈1/13); brak decyzji |
| Baker's Dozen | tak | — |
| Eight Off | tak | miejsce: król / dowolna karta (opcja) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **tylko atlas** | karty z zasadami, bez gry |

Klondike Aces nie jest zaimplementowany.

### Punktacja

- **Standardowy Klondike:** odrzucone→kolumna +5, odrzucone→fundament +10, kolumna→fundament +10, odwrócona karta +5, fundament→kolumna −15, recykling przy dobieraniu 1: −100, przy dobieraniu 3: −20 od 4. przejścia; minimum 0; brak premii za czas.
- **Vegas Klondike:** −52 na początku, +5 za każdą kartę przeniesioną na fundament.
- Spider, TriPeaks, Golf, Pyramid, Clock: zob. karty w atlasie; TriPeaks i Golf używają własnych konwencji, a nie oficjalnego standardu.

## Instrukcja użytkownika

1. Otwórz `index.html` (lub stronę online). Karta **Atlas** wyświetla listę gier; filtruj lub wyszukuj.
2. Naciśnij **▶ Graj** na karcie; wybierz opcje (dobieranie, kolory, komórki…) i, jeśli chcesz, wpisz numer rozdania.
3. Przenoszenie: przeciągnij kartę, **albo** naciśnij kartę, a potem miejsce docelowe, **albo** użyj strzałek + Enter. Podwójne stuknięcie karty przenosi ją automatycznie, gdzie to możliwe.
4. **Podpowiedź** pokazuje następny ruch; **Cofnij / Ponów** są nieograniczone; **Nowe rozdanie** / **To samo rozdanie** zaczynają od nowa.
5. Tylko FreeCell: **Czy da się rozwiązać?** uruchamia solwer z limitem; **Automatyczne rozwiązywanie** wykonuje znaleziony plan.
6. Panel sterowania można zwinąć na wąskich ekranach.

## Prywatność i sieć

Zero żądań sieciowych (bez fetch/XHR, bez zewnętrznych czcionek ani CDN), zero telemetrii. Ścisła CSP w `<meta>`: `default-src 'none'`, `img-src data:`, bez `connect-src`; skrypt jest dozwolony przez skrót SHA-256 (bez `unsafe-inline` dla skryptów); `style-src 'unsafe-inline'` pozostaje, ponieważ karty są pozycjonowane za pomocą atrybutów `style`. localStorage (`sol.stats.v1`, `sol.prefs.v1`) tylko w try/catch. Jedyne zewnętrzne odnośniki (Buy Me a Coffee) mają `rel="noopener"`.

## Ograniczenia i ostrzeżenia

- **Solwer nie jest DFS**, lecz przeszukiwaniem najlepszy-pierwszy (best-first; heurystyka, portfel 3 wag) z limitem węzłów i czasu. **Widzi ukryte karty** (pełna informacja): jest pomocą, a nie wierną symulacją gracza. To, że nie znajduje rozwiązania, **nie** oznacza, że rozdanie jest nierozwiązywalne.
- Zmierzony odsetek rozwiązań Klondike (60 000 węzłów, 300 rozdań, pełna informacja) jest tylko **dolnym ograniczeniem**: dobieranie 1 ≥ 67,3 %, dobieranie 3 ≥ 59,0 % (4,7 % w pełni wyczerpanych).
- „Wyczerpane” we FreeCellu (np. nr 11982, 61 643 stany) to silna wskazówka, a nie formalny dowód.
- Spider: solwer jest tu słaby (co potwierdził audyt) — na 10 rozdaniach (1 kolor, potem 2 kolory) nie znalazł pełnego planu w granicach 150 000 węzłów / 5 s; podpowiedź jest tylko ruchem heurystycznym, a nie planem do zwycięstwa. Automatyczne rozwiązywanie Spidera nie jest niezawodne.
- Cele dotykowe: w grach z ≥8 kolumnami (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell z 5 komórkami) karty mają co najmniej 44 px szerokości; na wąskich ekranach stół przewija się poziomo w swoim kontenerze (przyciski ◀ ▶, przewijanie palcem po tle, automatyczne przewijanie podczas przeciągania). Opcja „Dopasuj cały stół” przywraca małe karty. Przy 320 px gry z 7 kolumnami mają karty o szerokości 40 px, a widoczna wysokość nakładających się kart w kolumnach wynosi < 44 px (cecha nieodłączna pasjansa).
- Skróty klawiszowe (U/Y/H/A/N) są aktywne tylko przy fokusie na stole; N wymaga dwóch naciśnięć, jeśli gra została rozpoczęta.
- Solwer ma limit pamięci (30 000 otwartych stanów) i działa w krótkich porcjach; heurystyczna „Podpowiedź” jest oznaczona jako „niezweryfikowana, może prowadzić do zablokowanej pozycji”.
- Komunikatu „brak użytecznych ruchów” może brakować w zablokowanych pozycjach, w których nadal istnieją ruchy bez efektu (np. cała kolumna na pustą kolumnę) lub nieograniczony recykling talii.
- „Nowe rozdanie” wybiera spośród 1 000 000 numerów (jak w FreeCellu firmy Microsoft), a nie spośród wszystkich możliwych permutacji.
- Długie teksty w atlasie są kompletne tylko w RO i EN; w FR/IT/ES/PT/DE/HU wyświetlany jest angielski z adnotacją „tekst po angielsku”. Przyciski i komunikaty są przetłumaczone na wszystkie 8 języków.
- Testy są poza pakietem (nie są częścią repozytorium).

## Historia / Dziennik zmian

### 1.2.5 — 2026-10-23

- Cele dotykowe co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); komputer stacjonarny bez zmian.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem
- 1.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Na ekranach o wysokości poniżej 900 px (np. 1280×800) panel „Gra i opcje” startuje zamknięty, aby stół do gry był widoczny bez przewijania (podsumowanie pokazuje grę i numer rozdania; strzałka ▾ i kliknięcie go otwierają); na wysokich ekranach pozostaje otwarty. Przenoszenie, Cofnij i przełączanie gier zweryfikowano po zmianie.
- Karty Atlas / Graj / O aplikacji i widżet wsparcia znajdują się teraz w semantycznych punktach orientacyjnych (`main`, `complementary`); axe-core: 0 naruszeń przy 1280 i 360 px.
- Skrót CSP skryptu został przeliczony po aktualizacji numeru wersji (v1.0 → v1.0.1).
- „Podpowiedź”: kolejne naciśnięcia w tej samej pozycji dają teraz alternatywne ruchy (uszeregowane heurystycznie, oznaczone „niezweryfikowane”), aż nie zostanie żaden użyteczny ruch („Nie mam więcej ruchów do zaproponowania”); 2 nowe klucze interfejsu we wszystkich 7 językach (155 kluczy × 7 języków).

## Źródła

Konsultowane zasady: Wikipedia (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); generator rozdań Microsoft FreeCell (LCG `s = s·214013 + 2531011 mod 2^31`, wynik `s >> 16`), zweryfikowany na znanym rozdaniu nr 1. Rozdanie nr 11982 (znane jako nierozwiązywalne) jest zgłaszane przez solwer jako „przestrzeń wyczerpana”; fakt ten opiera się na literaturze o FreeCellu, a nie na źródle konsultowanym tutaj.

## Uruchamianie lokalne

Otwórz `index.html` w przeglądarce — nie potrzeba serwera, kompilacji ani instalacji.

## Status

Stabilna, wersja 2.2.0 (2026-10-27). 13 grywalnych gier; podpowiedź i „Czy da się rozwiązać?” przez solwer z limitem węzłów/czasu; „Tylko rozwiązywalne rozdania (zweryfikowane)” (solwer znajduje i odtwarza zwycięski plan, zanim rozdanie zostanie zaproponowane; jeśli w granicach limitu żadnego nie znajdzie, aplikacja o tym informuje); codzienne wyzwanie; statystyki lokalne z seriami. Ujednolicony lokalny tryb wieloosobowy dla gier karcianych jest planowany, nie został zaimplementowany. Zmiany: `CHANGELOG.md`.

## Offline

Jeden plik, `index.html`: bez CDN, bez zewnętrznych czcionek ani skryptów, bez śledzenia, bez kont. Ścisła CSP blokuje połączenia sieciowe; service worker buforuje aplikację na potrzeby uruchamiania offline. Statystyki i preferencje pozostają wyłącznie w localStorage tej przeglądarki.

## Licencja

MIT — zob. plik LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Podsumowanie

Atlas offline w jednym pliku z 13 grywalnymi pasjansami dla jednego gracza (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) plus 7 pozycjami tylko w atlasie. Powtarzalne numery rozdań, nieograniczone cofanie/ponawianie, gra przeciąganiem / kliknięciem / z klawiatury oraz solwer best-first z limitem węzłów do podpowiedzi i opcjonalnego automatycznego rozwiązywania (widzi ukryte karty; porażka nigdy nie dowodzi nierozwiązywalności). Własne karty SVG, 8 języków interfejsu, ścisła CSP, brak sieci, brak telemetrii. Oznaczone ⚠ tam, gdzie zasady są przybliżone; odsetki rozwiązań Klondike podano wyłącznie jako dolne ograniczenia.
