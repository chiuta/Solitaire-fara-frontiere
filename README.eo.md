# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Nova en 2.2.0:** ĉe "Nur solveblaj disdonoj" la aplikaĵo nun montras la **mezuratan** procenton de trovo de plano por la nuna ludo (30 disdonoj, la limoj de la aplikaĵo, unu maŝino: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); por tiuj ludoj kun 0 % la serĉo haltas post 8 provoj anstataŭ 60. Ĝi ne estas la vera solvebleco-procento de la ludoj.

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso de kartaj pasjansoj (patience) — 13 unupersonaj ludoj, kiujn oni povas ludi, en unu sola HTML-dosiero, senrete, sen konto kaj sen telemetrio.

**Viva aplikaĵo:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Ekrankopio](screenshot.en.png)

**Nova en 2.1.0:** la lokaj statistikoj nun montras la nunan kaj la plej longan venkoserion por ĉiu ludo kaj opcio-aro (la aplikaĵo jam proponis kontrolite solveblajn disdonojn kaj la ĉiutagan defion). Vidu `CHANGELOG.md`.

## Kio ĝi estas

Atlaso (folioj kun deveno, reguloj, poentado, etikedoj kaj la butono "▶ Ludi") plus komuna motoro de stakoj / fundamentoj / stoko / tabelo kun parametrigitaj reguloj. Ne ekzistas kontraŭulo nek ludo-AI: anstataŭe, **"Helpo"** uzas solvilon kun nodo-/tempolimo, kaj **"Aŭtomata solvo"** (laŭvola) plenumas la planon trovitan de la solvilo. La kartoj estas desegnitaj per propra SVG (♠♥♦♣, laŭvola 4-kolora reĝimo).

## Funkcioj (kontrolitaj en la kodo kaj en la testoj)

- 13 luderaj ludoj, kun opcioj (vidu la tabelon).
- Reprodukebla disdono-numero (1 … 2 147 483 647), "nova disdono" (crypto.getRandomValues kun malakceptsamplado) kaj "sama disdono".
- Senlima Undo / Redo; Undo ankaŭ precize restarigas la poentaron.
- Movado per treno (pointer events, `touch-action`), per klak-klako, per duobla tuŝo (aŭtomata movo) kaj de la klavaro (sagoj / Enter / Space).
- Aŭtomata kompletigo ĉe la fino; sekuraj aŭtomataj movoj al la fundamentoj (laŭvole, malŝalteblaj).
- Tempokalkulilo, movoj, poentaro (vidu "Poentado").
- Helpo per la solvilo, kun alternativoj ĉe ripetaj premoj (rangigitaj heŭristike, nekontrolitaj); "Ĉu ĝi solveblas?" nur por FreeCell, kun trifaza rezulto: *solvebla* / *nesolvita ene de la limo* / *nekonata* — neniam certeco.
- Laŭvolaj lokaj statistikoj (localStorage, en try/catch; la aplikaĵo funkcias ankaŭ sen ĝi).
- 8 interfacaj lingvoj: RO / EN / FR / IT / ES / PT / DE / HU, kun aŭtomata detekto, dinamika `lang` kaj skripto por ŝlosil-pareco (155 ŝlosiloj × 7 lingvoj).
- Mobile-first: 390 px sen horizontala ŝovo, adapta kartopreterkovro, aria-live por mesaĝoj, videbla fokuso, `prefers-reduced-motion`, `<noscript>`.

### Ludoj

| Ludo | Luderebla? | ⚠ Proksimumoj / reguloelektoj |
|---|---|---|
| Klondike (tiro 1/3; 0, 1 aŭ 3 trairoj; norma / Vegas / sen poentado) | jes | La puno −20 ĉe tiro 3 (ekde la 4a trairo): konfirmita de du sekundaraj fontoj (rarepike.com, solitairecat.com); Vikipedio donas nur −100 ĉe tiro 1 |
| FreeCell (3/4/5 ĉeloj; supermove ŝalteblas) | jes | la numerado de disdonoj estas algoritma, kongrua kun la LCG de Microsoft (kontrolita ĉe #1) |
| Spider (1/2/4 koloroj) | jes | poentado 500 / −1 po movo / +100 po vico; Undo restarigas la poentaron (diferenco de klasikaj realigoj) |
| Yukon | jes | — |
| Pyramid | jes | ⚠ la supro de la stoko estas disponebla; 2 redisdonoj implicite; "malstrikta" venko implicite; propra poentado |
| TriPeaks | jes | ⚠ propra poentado (serioj); opcio ĉirkaŭiri A–K |
| Golf | jes | ⚠ propra poentado (forigitaj kartoj); Reĝo "blokita" (tradicie), opcioj ĉirkaŭiri / K–Q |
| Scorpion | jes | — |
| Canfield | jes | ⚠ plenigo de truoj nur el la rubujo; movo de tuta kolumno strikta implicite |
| Forty Thieves | jes | — |
| Clock | jes | pura hazardo (≈1/13); sen decidoj |
| Baker's Dozen | jes | — |
| Eight Off | jes | spaco: reĝo / ajna (opcio) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **nur atlaso** | regulfolioj, sen ludo |

Klondike Aces ne estas realigita.

### Poentado

- **Norma Klondike:** rubujo→tabelo +5, rubujo→fundamento +10, tabelo→fundamento +10, renversita karto +5, fundamento→tabelo −15, reciklado ĉe tiro 1: −100, ĉe tiro 3: −20 ekde la 4a trairo; minimumo 0; sen tempa bonuso.
- **Vegas Klondike:** −52 komence, +5 por ĉiu karto movita al la fundamento.
- Spider, TriPeaks, Golf, Pyramid, Clock: vidu la foliojn en la atlaso; TriPeaks kaj Golf uzas proprajn konvenciojn, ne oficialan normon.

## Uzgvidilo

1. Malfermu `index.html` (aŭ la Vivan paĝon). La langeto **Atlaso** listigas la ludojn; filtru aŭ serĉu.
2. Premu **▶ Ludi** sur folio; elektu la opciojn (tiro, koloroj, ĉeloj…) kaj, se vi volas, tajpu disdono-numeron.
3. Movu: trenu karton, **aŭ** premu la karton kaj poste la celon, **aŭ** uzu la sagojn + Enter. Duobla tuŝo sur karto movas ĝin aŭtomate kie eblas.
4. **Helpo** montras la sekvan movon; **Undo / Redo** estas senlimaj; **Nova disdono** / **Sama disdono** rekomencas.
5. Nur por FreeCell: **Ĉu ĝi solveblas?** lanĉas la solvilon kun limo; **Aŭtomata solvo** plenumas la trovitan planon.
6. La kontrolpanelo povas esti faldita sur mallarĝaj ekranoj.

## Privateco kaj reto

Nul retaj petoj (sen fetch/XHR, sen eksteraj tiparoj aŭ CDN), nula telemetrio. Strikta CSP en `<meta>`: `default-src 'none'`, `img-src data:`, sen `connect-src`; la skripto estas permesata per SHA-256-haketo (sen `unsafe-inline` por skriptoj); `style-src 'unsafe-inline'` restas ĉar la kartoj poziciiĝas per `style`-atributoj. localStorage (`sol.stats.v1`, `sol.prefs.v1`) nur en try/catch. La solaj eksteraj ligiloj (Buy Me a Coffee) havas `rel="noopener"`.

## Limoj kaj avertoj

- **La solvilo ne estas DFS**, sed plej-bona-unue-serĉo (heŭristika, portfolio de 3 pezigoj) kun nodo- kaj tempolimo. **Ĝi vidas la kaŝitajn kartojn** (perfekta informo): ĝi estas helpilo, ne fidela simulo de ludanto. La fakto, ke ĝi ne trovas solvon, **ne** signifas, ke la disdono estas nesolvebla.
- La mezurita solvoprocento de Klondike (60 000 nodoj, 300 disdonoj, perfekta informo) estas nur **suba limo**: tiro 1 ≥ 67,3 %, tiro 3 ≥ 59,0 % (4,7 % tute elĉerpitaj).
- "Elĉerpita" en FreeCell (ekz. #11982, 61 643 statoj) estas forta indiko, ne formala pruvo.
- Spider: la solvilo estas malforta ĉi tie (kaj la revizio tion konfirmis) — ĉe 10 disdonoj (1 koloro, poste 2 koloroj) ĝi trovis neniun kompletan planon ene de 150 000 nodoj / 5 s; la helpo estas nur heŭristika movo, ne plano al venko. La aŭtomata solvo de Spider ne estas fidinda.
- Tuŝceloj: en ludoj kun ≥8 kolumnoj (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell kun 5 ĉeloj) la kartoj estas almenaŭ 44 px larĝaj; sur mallarĝaj ekranoj la tablo ŝoviĝas horizontale ene de sia ujo (butonoj ◀ ▶, fingro-ŝovo sur la fono, aŭtomata ŝovo dum trenado). La opcio "Adapti la tutan tablon" revenas al malgrandaj kartoj. Ĉe 320 px ludoj kun 7 kolumnoj havas kartojn de 40 px, kaj la videbla alto de interkovritaj kartoj en kolumnoj estas < 44 px (esenca al pasjanso).
- Klavkombinoj (U/Y/H/A/N) estas aktivaj nur kiam la tablo havas fokuson; N petas du premojn se la ludo jam komenciĝis.
- La solvilo havas memorlimon (30 000 malfermitaj statoj) kaj funkcias en mallongaj pecoj; la heŭristika "Helpo" estas etikedita "nekontrolita, povas konduki al blokita pozicio".
- La mesaĝo "ne restas utilaj movoj" povas manki en blokitaj pozicioj, kie ankoraŭ ekzistas senefikaj movoj (ekz. tuta kolumno sur malplenan kolumnon) aŭ senlima reciklado de la stoko.
- "Nova disdono" elektas inter 1 000 000 numeroj (kiel en Microsoft FreeCell), ne inter ĉiuj eblaj permutaĵoj.
- La longaj tekstoj en la atlaso estas kompletaj nur en RO kaj EN; en FR/IT/ES/PT/DE/HU la angla montriĝas kun la noto "text in English". Butonoj kaj mesaĝoj estas tradukitaj en ĉiujn 8 lingvojn.
- La testoj estas ekster la pako (ili ne estas parto de la deponejo).

## Historio / Changelog

### 1.2.5 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px sur tuŝaparatoj (`pointer:coarse`); labortablo senŝanĝa.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking
- 1.1.0 — 2026-10-14: Sekurkopio kaj etikedado de datumoj (fff-kit).

- 1.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo montriĝas en la aplikaĵo
- Sur ekranoj kun alto sub 900 px (ekz. 1280×800) la panelo "Ludo kaj opcioj" komencas fermita, por ke la luda tablo videblu sen ŝovo (la resumo montras la ludon kaj la disdono-numeron; ĉevrono ▾ kaj klako malfermas ĝin); sur altaj ekranoj ĝi restas malfermita. Movado, Undo kaj ŝanĝo de ludoj estis kontrolitaj post la ŝanĝo.
- La langetoj Atlaso / Ludi / Pri kaj la subtena fenestraĵo nun troviĝas en semantikaj orientpunktoj (`main`, `complementary`); axe-core: 0 malobservoj ĉe 1280 kaj 360 px.
- La CSP-haketo de la skripto estis rekalkulita post ĝisdatigo de la versionumero (v1.0 → v1.0.1).
- "Helpo": ripetaj premoj sur la sama pozicio nun donas alternativajn movojn (rangigitajn heŭristike, markitajn "nekontrolita"), ĝis restas neniu utila movo ("Mi ne plu havas movojn por proponi"); 2 novaj interfacaj ŝlosiloj en ĉiuj 7 lingvoj (155 ŝlosiloj × 7 lingvoj).

## Fontoj

Konsultitaj reguloj: Vikipedio (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); la FreeCell-disdongeneratoro de Microsoft (LCG `s = s·214013 + 2531011 mod 2^31`, rezulto `s >> 16`), kontrolita ĉe la konata disdono #1. La disdono #11982 (konata kiel nesolvebla) estas raportata de la solvilo kiel "spaco elĉerpita"; la fakto baziĝas sur la FreeCell-literaturo, ne sur fonto konsultita ĉi tie.

## Loka lanĉo

Malfermu `index.html` en retumilo — ĝi bezonas nek servilon, nek konstruadon, nek instaladon.

## Stato

Stabila, versio 2.2.0 (2026-10-27). 13 luderaj ludoj; helpo kaj "Ĉu ĝi solveblas?" per solvilo kun nodo-/tempolimo; "Nur solveblaj disdonoj (kontrolitaj)" (la solvilo trovas kaj reludas gajnan planon antaŭ ol la disdono estas proponata; se neniu troviĝas ene de la limo, la aplikaĵo tion diras); ĉiutaga defio; lokaj statistikoj kun serioj. Unuigita loka plurludanta reĝimo tra la kartludoj estas planita, ne realigita. Ŝanĝoj: `CHANGELOG.md`.

## Senrete

Unu sola dosiero, `index.html`: sen CDN, sen eksteraj tiparoj aŭ skriptoj, sen spurado, sen kontoj. Strikta CSP blokas retajn konektojn; servo-laboristo kaŝmemoras la aplikaĵon por senreta startigo. Statistikoj kaj preferoj restas nur en la localStorage de ĉi tiu retumilo.

## Licenco

MIT — vidu la dosieron LICENSE.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Resumo

Senreta, unudosiera atlaso de 13 luderaj unupersonaj pasjansoj (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) plus 7 nur-atlasaj eroj. Reprodukeblaj disdono-numeroj, senlima undo/redo, ludado per treno / klako / klavaro, kaj nodo-limigita plej-bona-unue-solvilo por helpoj kaj laŭvola aŭtomata solvo (ĝi vidas kaŝitajn kartojn; malsukceso neniam pruvas nesolveblecon). Propraj SVG-kartoj, 8 UI-lingvoj, strikta CSP, sen reto, sen telemetrio. Markita ⚠ kie reguloj estas proksimumaj; solvoprocentoj de Klondike estas raportataj nur kiel subaj limoj.
