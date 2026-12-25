# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Novinka v 2.2.0:** pri voľbe „Iba riešiteľné rozdania“ aplikácia teraz zobrazuje **nameranú** mieru nájdenia plánu pre aktuálnu hru (30 rozdaní, limity aplikácie, jeden stroj: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); pri hrách s 0 % sa hľadanie zastaví po 8 pokusoch namiesto 60. Nie je to skutočná miera riešiteľnosti hier.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas kartových solitérov (patience) — 13 hier pre jedného hráča, ktoré si môžete zahrať, v jedinom súbore HTML, offline, bez účtu a bez telemetrie.

**Živá aplikácia:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

**Novinka v 2.1.0:** lokálne štatistiky teraz zobrazujú aktuálnu a najdlhšiu sériu výhier pre každú hru a sadu volieb (aplikácia už ponúkala overené riešiteľné rozdania a denné výzvy). Pozri `CHANGELOG.md`.

## Čo to je

Atlas (karty s pôvodom, pravidlami, bodovaním, štítkami a tlačidlom „▶ Hrať“) a spoločný engine balíčkov / základní / zásobníka / tableau s parametrizovanými pravidlami. Neexistuje protihráč ani herná umelá inteligencia: namiesto nich **„Nápoveda“** používa riešič s limitom uzlov/času a **„Automatické riešenie“** (voliteľné) vykoná plán nájdený riešičom. Karty sú vykreslené vlastným SVG (♠♥♦♣, voliteľný štvorfarebný režim).

## Funkcie (overené v kóde a v testoch)

- 13 hrateľných hier s voľbami (pozri tabuľku).
- Reprodukovateľné číslo rozdania (1 … 2 147 483 647), „nové rozdanie“ (crypto.getRandomValues s odmietavým vzorkovaním) a „rovnaké rozdanie“.
- Neobmedzené Späť / Znova; Späť presne obnoví aj skóre.
- Presun ťahaním (pointer events, `touch-action`), kliknutím a kliknutím, dvojitým ťuknutím (automatický ťah) a z klávesnice (šípky / Enter / Medzerník).
- Automatické dokončenie na konci; bezpečné automatické ťahy na základne (voliteľné, dá sa vypnúť).
- Časovač, ťahy, skóre (pozri „Bodovanie“).
- Nápoveda cez riešič, s alternatívami pri opakovanom stlačení (zoradené heuristicky, neoverené); „Dá sa vyriešiť?“ iba pre FreeCell, s trojstavovým výsledkom: *riešiteľné* / *nevyriešené v rámci limitu* / *neznáme* — nikdy nie istota.
- Voliteľné lokálne štatistiky (localStorage, v try/catch; aplikácia funguje aj bez nich).
- 8 jazykov rozhrania: RO / EN / FR / IT / ES / PT / DE / HU, s automatickým rozpoznaním, dynamickým `lang` a skriptom na kontrolu parity kľúčov (155 kľúčov × 7 jazykov).
- Mobile-first: 390 px bez vodorovného posúvania, prispôsobivé prekrývanie kariet, aria-live pre správy, viditeľné zvýraznenie, `prefers-reduced-motion`, `<noscript>`.

### Hry

| Hra | Hrateľná? | ⚠ Aproximácie / voľby pravidiel |
|---|---|---|
| Klondike (ťahanie 1/3; 0, 1 alebo 3 prechody; štandardné / Vegas / bez bodovania) | áno | Penalizácia −20 pri ťahaní 3 (od 4. prechodu): potvrdená dvoma sekundárnymi zdrojmi (rarepike.com, solitairecat.com); Wikipédia uvádza iba −100 pri ťahaní 1 |
| FreeCell (3/4/5 buniek; možno zapnúť supermove) | áno | číslovanie rozdaní je algoritmické, kompatibilné s LCG od Microsoftu (overené na č. 1) |
| Spider (1/2/4 farby) | áno | bodovanie 500 / −1 za ťah / +100 za postupnosť; Späť obnoví skóre (rozdiel oproti klasickým implementáciám) |
| Yukon | áno | — |
| Pyramid | áno | ⚠ vrch zásobníka je dostupný; 2 prerozdania predvolene; „uvoľnená“ výhra predvolene; vlastné bodovanie |
| TriPeaks | áno | ⚠ vlastné bodovanie (série); voľba zacyklenia A–K |
| Golf | áno | ⚠ vlastné bodovanie (odstránené karty); kráľ „zablokovaný“ (tradične), voľby zacyklenia / K–Q |
| Scorpion | áno | — |
| Canfield | áno | ⚠ dopĺňanie medzier iba z odpadu; presun celého stĺpca predvolene prísny |
| Forty Thieves | áno | — |
| Clock | áno | čistá náhoda (≈1/13); žiadne rozhodnutia |
| Baker's Dozen | áno | — |
| Eight Off | áno | miesto: kráľ / ľubovoľná (voľba) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **iba atlas** | karty pravidiel, bez hry |

Klondike Aces nie je implementovaný.

### Bodovanie

- **Štandardný Klondike:** odpad→tableau +5, odpad→základňa +10, tableau→základňa +10, otočená karta +5, základňa→tableau −15, recyklácia pri ťahaní 1: −100, pri ťahaní 3: −20 od 4. prechodu; minimum 0; bez bonusu za čas.
- **Vegas Klondike:** −52 na začiatku, +5 za každú kartu presunutú na základňu.
- Spider, TriPeaks, Golf, Pyramid, Clock: pozri karty v atlase; TriPeaks a Golf používajú vlastné konvencie, nie oficiálny štandard.

## Používateľská príručka

1. Otvorte `index.html` (alebo stránku Live). Karta **Atlas** uvádza hry; filtrujte alebo vyhľadávajte.
2. Stlačte **▶ Hrať** na karte; vyberte voľby (ťahanie, farby, bunky…) a ak chcete, zadajte číslo rozdania.
3. Presun: potiahnite kartu, **alebo** stlačte kartu a potom cieľ, **alebo** použite šípky + Enter. Dvojité ťuknutie na kartu ju automaticky presunie, kam sa dá.
4. **Nápoveda** ukáže ďalší ťah; **Späť / Znova** sú neobmedzené; **Nové rozdanie** / **Rovnaké rozdanie** spustia hru odznova.
5. Iba FreeCell: **Dá sa vyriešiť?** spustí riešič s limitom; **Automatické riešenie** vykoná nájdený plán.
6. Ovládací panel sa dá na úzkych obrazovkách zbaliť.

## Súkromie a sieť

Nula sieťových požiadaviek (žiadne fetch/XHR, žiadne externé písma ani CDN), nula telemetrie. Prísna CSP v `<meta>`: `default-src 'none'`, `img-src data:`, bez `connect-src`; skript je povolený cez hash SHA-256 (bez `unsafe-inline` pre skripty); `style-src 'unsafe-inline'` sa ponecháva, pretože karty sú umiestnené cez atribúty `style`. localStorage (`sol.stats.v1`, `sol.prefs.v1`) iba v try/catch. Jediné externé odkazy (Buy Me a Coffee) majú `rel="noopener"`.

## Obmedzenia a upozornenia

- **Riešič nie je DFS**, ale vyhľadávanie „najlepší prvý“ (heuristické, portfólio 3 váhovaní) s limitom uzlov a času. **Vidí skryté karty** (dokonalá informácia): je to pomôcka, nie verná simulácia hráča. To, že nenájde riešenie, **neznamená**, že rozdanie je neriešiteľné.
- Namerná miera riešenia Klondike (60 000 uzlov, 300 rozdaní, dokonalá informácia) je len **dolná hranica**: ťahanie 1 ≥ 67,3 %, ťahanie 3 ≥ 59,0 % (4,7 % úplne vyčerpaných).
- „Vyčerpané“ vo FreeCell (napr. č. 11982, 61 643 stavov) je silný náznak, nie formálny dôkaz.
- Spider: riešič je tu slabý (a potvrdil to audit) — na 10 rozdaniach (1 farba, potom 2 farby) nenašiel úplný plán v rámci 150 000 uzlov / 5 s; nápoveda je iba heuristický ťah, nie plán k výhre. Automatické riešenie Spideru nie je spoľahlivé.
- Dotykové ciele: v hrách s ≥8 stĺpcami (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell s 5 bunkami) majú karty šírku aspoň 44 px; na úzkych obrazovkách sa stôl posúva vodorovne vo vnútri svojho kontajnera (tlačidlá ◀ ▶, posúvanie prstom po pozadí, automatické posúvanie pri ťahaní). Voľba „Prispôsobiť celý stôl“ vráti malé karty. Pri 320 px majú hry so 7 stĺpcami karty 40 px a viditeľná výška prekrývajúcich sa kariet v stĺpcoch je < 44 px (vlastné solitéru).
- Klávesové skratky (U/Y/H/A/N) sú aktívne iba pri zameraní na stôl; N vyžaduje dve stlačenia, ak hra už začala.
- Riešič má strop pamäte (30 000 otvorených stavov) a beží v krátkych dávkach; heuristická „Nápoveda“ je označená „neoverené, môže viesť k zablokovanej pozícii“.
- Správa „žiadne užitočné ťahy“ môže chýbať v zablokovaných pozíciách, kde ešte existujú ťahy bez efektu (napr. celý stĺpec na prázdny stĺpec) alebo neobmedzená recyklácia zásobníka.
- „Nové rozdanie“ vyberá z 1 000 000 čísel (ako v Microsoft FreeCell), nie zo všetkých možných permutácií.
- Dlhé texty v atlase sú úplné iba v RO a EN; vo FR/IT/ES/PT/DE/HU sa zobrazuje angličtina s poznámkou „text in English“. Tlačidlá a správy sú preložené do všetkých 8 jazykov.
- Testy sú mimo balíka (nie sú súčasťou repozitára).

## História / Zoznam zmien

### 1.2.5 — 2026-10-23

- Dotykové ciele aspoň 44 px na dotykových zariadeniach (`pointer:coarse`); stolný počítač bez zmeny.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.1.0 — 2026-10-14: Záloha a označovanie údajov (fff-kit).

- 1.0.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Na obrazovkách s výškou pod 900 px (napr. 1280×800) sa panel „Hra a voľby“ spúšťa zatvorený, aby bol herný stôl viditeľný bez posúvania (súhrn zobrazuje hru a číslo rozdania; šípka ▾ a kliknutie ho otvoria); na vysokých obrazovkách zostáva otvorený. Presun, Späť a prepínanie hier boli po zmene overené.
- Karty Atlas / Hrať / O aplikácii a widget podpory sú teraz v sémantických orientačných bodoch (`main`, `complementary`); axe-core: 0 porušení pri 1280 a 360 px.
- Hash CSP skriptu bol prepočítaný po aktualizácii čísla verzie (v1.0 → v1.0.1).
- „Nápoveda“: opakované stlačenia na tej istej pozícii teraz dávajú alternatívne ťahy (zoradené heuristicky, označené „neoverené“), až kým nezostanú žiadne užitočné ťahy („Nemám ďalšie ťahy na navrhnutie“); 2 nové kľúče rozhrania vo všetkých 7 jazykoch (155 kľúčov × 7 jazykov).

## Zdroje

Konzultované pravidlá: Wikipédia (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); generátor rozdaní Microsoft FreeCell (LCG `s = s·214013 + 2531011 mod 2^31`, výsledok `s >> 16`), overený na známom rozdaní č. 1. Rozdanie č. 11982 (známe ako neriešiteľné) riešič hlási ako „priestor vyčerpaný“; tento fakt vychádza z literatúry o FreeCell, nie zo zdroja tu konzultovaného.

## Lokálne spustenie

Otvorte `index.html` v prehliadači — nepotrebuje server, zostavenie ani inštaláciu.

## Stav

Stabilná, verzia 2.2.0 (2026-10-27). 13 hrateľných hier; nápoveda a „Dá sa vyriešiť?“ cez riešič s limitom uzlov/času; „Iba riešiteľné rozdania (overené)“ (riešič nájde a prehrá víťazný plán skôr, než sa rozdanie ponúkne; ak sa v rámci limitu nič nenájde, aplikácia to oznámi); denná výzva; lokálne štatistiky so sériami. Jednotný lokálny režim pre viac hráčov naprieč kartovými hrami je plánovaný, nie implementovaný. Zmeny: `CHANGELOG.md`.

## Offline

Jediný súbor, `index.html`: bez CDN, bez externých písiem či skriptov, bez sledovania, bez účtov. Prísna CSP blokuje sieťové pripojenia; service worker ukladá aplikáciu do vyrovnávacej pamäte na štart offline. Štatistiky a predvoľby zostávajú iba v localStorage tohto prehliadača.

## Licencia

MIT — pozri súbor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Zhrnutie

Offline atlas v jedinom súbore s 13 hrateľnými kartovými solitérmi pre jedného hráča (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) plus 7 položkami iba v atlase. Reprodukovateľné čísla rozdaní, neobmedzené späť/znova, hra ťahaním / kliknutím / z klávesnice a riešič „najlepší prvý“ s limitom uzlov pre nápovedy a voliteľné automatické riešenie (vidí skryté karty; zlyhanie nikdy nedokazuje neriešiteľnosť). Vlastné SVG karty, 8 jazykov rozhrania, prísna CSP, bez siete, bez telemetrie. Označené ⚠ tam, kde sú pravidlá aproximované; miery riešenia Klondike sú uvedené iba ako dolné hranice.
