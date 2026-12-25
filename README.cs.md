# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 2026-11-22

**Novinka ve verzi 2.2.0:** v režimu „Pouze řešitelná rozdání“ aplikace nyní zobrazuje **naměřenou** úspěšnost nalezení plánu pro aktuální hru (30 rozdání, limity aplikace, jeden počítač: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); u her s 0 % se hledání zastaví po 8 pokusech místo 60. Nejde o skutečný podíl řešitelnosti her.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas karetního solitéru (patience) — 13 her pro jednoho hráče, které lze hrát, v jediném souboru HTML, offline, bez účtu a bez telemetrie.

**Živá aplikace:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

**Novinka ve verzi 2.1.0:** místní statistiky nyní ukazují aktuální a nejdelší sérii výher pro každou hru a sadu voleb (aplikace již nabízela ověřeně řešitelná rozdání a denní výzvu). Viz `CHANGELOG.md`.

## Co to je

Atlas (listy s původem, pravidly, bodováním, štítky a tlačítkem „▶ Hrát“) plus společný engine hromádek / základen / zásobníku / sloupců (tableau) s parametrizovanými pravidly. Neexistuje žádný protihráč ani herní AI: místo toho **„Nápověda“** používá řešič (solver) s limitem uzlů/času a **„Automatické řešení“** (volitelné) provede plán nalezený řešičem. Karty jsou vykresleny vlastním SVG (♠♥♦♣, volitelný 4barevný režim).

## Funkce (ověřeno v kódu a v testech)

- 13 hratelných her s volbami (viz tabulka).
- Reprodukovatelné číslo rozdání (1 … 2 147 483 647), „nové rozdání“ (crypto.getRandomValues s odmítavým vzorkováním) a „stejné rozdání“.
- Neomezené Zpět / Znovu; Zpět přesně obnoví i skóre.
- Přesouvání tažením (pointer events, `touch-action`), klepnutím-klepnutím, dvojitým klepnutím (automatický tah) a z klávesnice (šipky / Enter / Space).
- Automatické dokončení na konci; bezpečné automatické tahy na základny (volitelné, lze vypnout).
- Časovač, tahy, skóre (viz „Bodování“).
- Nápověda pomocí řešiče s alternativami při opakovaném stisku (seřazenými heuristicky, neověřenými); „Dá se vyřešit?“ pouze pro FreeCell, s trojstavovým výsledkem: *řešitelné* / *nevyřešeno v rámci limitu* / *neznámé* — nikdy jistota.
- Volitelné místní statistiky (localStorage, v try/catch; aplikace funguje i bez nich).
- 8 jazyků rozhraní: RO / EN / FR / IT / ES / PT / DE / HU, s automatickou detekcí, dynamickým `lang` a skriptem pro shodu klíčů (155 klíčů × 7 jazyků).
- Mobile-first: 390 px bez vodorovného posunu, přizpůsobivé překrývání karet, aria-live pro zprávy, viditelné zaostření, `prefers-reduced-motion`, `<noscript>`.

### Hry

| Hra | Hratelná? | ⚠ Aproximace / volby pravidel |
|---|---|---|
| Klondike (líznutí 1/3; 0, 1 nebo 3 průchody; standardní / Vegas / bez bodování) | ano | Penalizace −20 při líznutí 3 (od 4. průchodu): potvrzena dvěma sekundárními zdroji (rarepike.com, solitairecat.com); Wikipedie uvádí pouze −100 při líznutí 1 |
| FreeCell (3/4/5 buněk; supermove lze zapnout) | ano | číslování rozdání je algoritmické, kompatibilní s LCG společnosti Microsoft (ověřeno na č. 1) |
| Spider (1/2/4 barvy) | ano | bodování 500 / −1 za tah / +100 za řadu; Zpět obnoví skóre (rozdíl oproti klasickým implementacím) |
| Yukon | ano | — |
| Pyramid | ano | ⚠ horní karta zásobníku je dostupná; ve výchozím stavu 2 přerozdání; ve výchozím stavu „uvolněná“ výhra; vlastní bodování |
| TriPeaks | ano | ⚠ vlastní bodování (série); volba přechodu A–K |
| Golf | ano | ⚠ vlastní bodování (odstraněné karty); král „zablokovaný“ (tradičně), volby přechodu / K–Q |
| Scorpion | ano | — |
| Canfield | ano | ⚠ zaplňování mezer pouze z odpadu; přesun celého sloupce ve výchozím stavu přísný |
| Forty Thieves | ano | — |
| Clock | ano | čistá náhoda (≈1/13); žádná rozhodnutí |
| Baker's Dozen | ano | — |
| Eight Off | ano | místo: král / libovolná karta (volba) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **pouze atlas** | listy s pravidly, bez hry |

Klondike Aces není implementován.

### Bodování

- **Standardní Klondike:** odpad→sloupec +5, odpad→základna +10, sloupec→základna +10, otočená karta +5, základna→sloupec −15, recyklace při líznutí 1: −100, při líznutí 3: −20 od 4. průchodu; minimum 0; žádný bonus za čas.
- **Vegas Klondike:** −52 na začátku, +5 za každou kartu přesunutou na základnu.
- Spider, TriPeaks, Golf, Pyramid, Clock: viz listy v atlasu; TriPeaks a Golf používají vlastní konvence, nikoli oficiální standard.

## Uživatelská příručka

1. Otevřete `index.html` (nebo živou stránku). Karta **Atlas** vypisuje hry; filtrujte nebo vyhledávejte.
2. Stiskněte **▶ Hrát** na listu; zvolte možnosti (líznutí, barvy, buňky…) a případně zadejte číslo rozdání.
3. Přesun: přetáhněte kartu, **nebo** stiskněte kartu a poté cíl, **nebo** použijte šipky + Enter. Dvojité klepnutí na kartu ji automaticky přesune, kam je to možné.
4. **Nápověda** ukáže další tah; **Zpět / Znovu** jsou neomezené; **Nové rozdání** / **Stejné rozdání** začnou znovu.
5. Pouze FreeCell: **Dá se vyřešit?** spustí řešič s limitem; **Automatické řešení** provede nalezený plán.
6. Ovládací panel lze na úzkých obrazovkách sbalit.

## Soukromí a síť

Nula síťových požadavků (žádné fetch/XHR, žádná externí písma ani CDN), nula telemetrie. Přísná CSP v `<meta>`: `default-src 'none'`, `img-src data:`, bez `connect-src`; skript je povolen pomocí otisku SHA-256 (bez `unsafe-inline` pro skripty); `style-src 'unsafe-inline'` zůstává zachováno, protože karty jsou umísťovány pomocí atributů `style`. localStorage (`sol.stats.v1`, `sol.prefs.v1`) pouze v try/catch. Jediné externí odkazy (Buy Me a Coffee) mají `rel="noopener"`.

## Omezení a upozornění

- **Řešič není DFS**, ale prohledávání nejlepší-první (best-first; heuristika, portfolio 3 vážení) s limitem uzlů a času. **Vidí skryté karty** (dokonalá informace): je to pomůcka, nikoli věrná simulace hráče. To, že nenalezne řešení, **neznamená**, že je rozdání neřešitelné.
- Naměřená úspěšnost řešení Klondike (60 000 uzlů, 300 rozdání, dokonalá informace) je pouze **dolní mez**: líznutí 1 ≥ 67,3 %, líznutí 3 ≥ 59,0 % (4,7 % zcela vyčerpáno).
- „Vyčerpáno“ ve FreeCellu (např. č. 11982, 61 643 stavů) je silná indicie, nikoli formální důkaz.
- Spider: řešič je zde slabý (a potvrdil to audit) — u 10 rozdání (1 barva, poté 2 barvy) nenašel úplný plán v rámci 150 000 uzlů / 5 s; nápověda je pouze heuristický tah, nikoli plán k vítězství. Automatické řešení Spideru není spolehlivé.
- Dotykové cíle: ve hrách s ≥8 sloupci (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell s 5 buňkami) jsou karty široké alespoň 44 px; na úzkých obrazovkách se stůl posouvá vodorovně uvnitř svého kontejneru (tlačítka ◀ ▶, posun prstem po pozadí, automatický posun při tažení). Volba „Přizpůsobit celý stůl“ vrátí malé karty. Při 320 px mají hry se 7 sloupci karty široké 40 px a viditelná výška překrývajících se karet ve sloupcích je < 44 px (vlastní solitéru).
- Klávesové zkratky (U/Y/H/A/N) jsou aktivní pouze se stolem v zaostření; N vyžaduje dvě stisknutí, pokud hra již začala.
- Řešič má strop paměti (30 000 otevřených stavů) a běží v krátkých dávkách; heuristická „Nápověda“ je označena jako „neověřeno, může vést k zablokované pozici“.
- Zpráva „nezbývají žádné užitečné tahy“ může chybět v zablokovaných pozicích, kde stále existují tahy bez účinku (např. celý sloupec na prázdný sloupec) nebo neomezená recyklace zásobníku.
- „Nové rozdání“ vybírá z 1 000 000 čísel (jako v Microsoft FreeCell), nikoli ze všech možných permutací.
- Dlouhé texty v atlasu jsou úplné pouze v RO a EN; ve FR/IT/ES/PT/DE/HU se zobrazuje angličtina s poznámkou „text v angličtině“. Tlačítka a zprávy jsou přeloženy do všech 8 jazyků.
- Testy jsou mimo balíček (nejsou součástí repozitáře).

## Historie / Seznam změn

### 1.2.5 — 2026-10-23

- Dotykové cíle alespoň 44 px na dotykových zařízeních (`pointer:coarse`); desktop beze změny.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu
- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Na obrazovkách s výškou pod 900 px (např. 1280×800) začíná panel „Hra a volby“ zavřený, aby byl herní stůl vidět bez posouvání (souhrn ukazuje hru a číslo rozdání; šipka ▾ a klepnutí jej otevřou); na vysokých obrazovkách zůstává otevřený. Přesouvání, Zpět a přepínání her byly po změně ověřeny.
- Karty Atlas / Hrát / O aplikaci a widget podpory jsou nyní v sémantických orientačních bodech (`main`, `complementary`); axe-core: 0 porušení při 1280 a 360 px.
- Otisk CSP skriptu byl přepočítán po aktualizaci čísla verze (v1.0 → v1.0.1).
- „Nápověda“: opakované stisky na téže pozici nyní dávají alternativní tahy (seřazené heuristicky, označené „neověřeno“), dokud nezůstane žádný užitečný tah („Nemám už žádné tahy k navržení“); 2 nové klíče rozhraní ve všech 7 jazycích (155 klíčů × 7 jazyků).

## Zdroje

Konzultovaná pravidla: Wikipedie (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); generátor rozdání Microsoft FreeCell (LCG `s = s·214013 + 2531011 mod 2^31`, výsledek `s >> 16`), ověřený na známém rozdání č. 1. Rozdání č. 11982 (známé jako neřešitelné) řešič hlásí jako „prostor vyčerpán“; tato skutečnost vychází z literatury o FreeCellu, nikoli ze zdroje, který jsme zde konzultovali.

## Spuštění lokálně

Otevřete `index.html` v prohlížeči — nepotřebuje server, sestavení ani instalaci.

## Stav

Stabilní, verze 2.2.0 (2026-10-27). 13 hratelných her; nápověda a „Dá se vyřešit?“ pomocí řešiče s limitem uzlů/času; „Pouze řešitelná rozdání (ověřená)“ (řešič před nabídnutím rozdání najde a přehraje vítězný plán; pokud v rámci limitu žádný nenajde, aplikace to oznámí); denní výzva; místní statistiky se sériemi. Sjednocený místní režim pro více hráčů napříč karetními hrami je plánován, není implementován. Změny: `CHANGELOG.md`.

## Offline

Jediný soubor, `index.html`: žádné CDN, žádná externí písma ani skripty, žádné sledování, žádné účty. Přísná CSP blokuje síťová připojení; service worker ukládá aplikaci do mezipaměti pro start offline. Statistiky a předvolby zůstávají pouze v localStorage tohoto prohlížeče.

## Licence

MIT — viz soubor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Shrnutí

Offline atlas v jediném souboru s 13 hratelnými solitéry pro jednoho hráče (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) plus 7 položkami pouze v atlasu. Reprodukovatelná čísla rozdání, neomezené zpět/znovu, hra tažením / klepnutím / z klávesnice a řešič best-first s limitem uzlů pro nápovědy a volitelné automatické řešení (vidí skryté karty; neúspěch nikdy nedokazuje neřešitelnost). Vlastní karty SVG, 8 jazyků rozhraní, přísná CSP, žádná síť, žádná telemetrie. Označeno ⚠ tam, kde jsou pravidla aproximována; úspěšnosti řešení Klondike jsou uváděny pouze jako dolní meze.
