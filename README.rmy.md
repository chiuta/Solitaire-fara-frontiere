# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palo agorutno nevipe:** 2026-11-22

**Neve ande 2.2.0:** ande «Numa ròzdipa save šaj te rezolvin», e aplikacia akana sikavel e **mesurime** procentaji e planurenge so arakhle pala o kheliben kaj si akana (30 ròzdipa, e limite e aplikaciake, jekh mašina: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); pe kala kheliba e 0 % o rodipen ačhola palo 8 probe, na palo 60. Na si o čačipnasko procentaj kaj šaj te rezolvin o kheliba.

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlas e kartengere solitairenge (patience) — 13 kheliba ajse jekhe khelnastar, save šaj te khelen, ande jekh HTML file, offline, bi konto thaj bi telemetria.

**Aplikacia live:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Screenshot](screenshot.en.png)

**Neve ande 2.1.0:** e lokale statistiki akana sikaven e seria e fitimengiri kaj si akana thaj e maj lunji pe sako kheliben thaj pe sako set e opcienengo (e aplikacia dija dojekh ròzdipa verifikime save šaj te rezolvin thaj e dilesko provokaripen). Dikh `CHANGELOG.md`.

## So si

Jekh atlas (fişe e originesa, regulenca, punktajiosa, tagurenca thaj e butoniosa «▶ Khel») thaj jekh motor ekhetanesko e grămedengo / fundațiengo / stocosko / tableaujesko e parametrizime regulenca. Naj protivnikos thaj naj AI e khelibaske: pe lesko than, **«Indikacia»** lel jekh solver e limitasa e nodurengi/e vremeski, thaj **«Auto-solve»** (opcional) kerel o plan so arakhlja o solver. E karte si ćidine e SVG-esa (♠♥♦♣, opcional režimo e 4 rangurenca).

## Funkcii (verifikime ande kod thaj ande teste)

- 13 kheliba save šaj te khelen, e opcienenca (dikh e tabela).
- Numero e ròzdipaske save šaj te repetin (1 … 2 147 483 647), «neve ròzdipa» (crypto.getRandomValues e rejection sampling) thaj «o ilo ròzdipa».
- Undo / Redo bi limita; Undo vazdel sigurno vi o punktaji.
- Mutaripen e ćhandesa (pointer events, `touch-action`), klik-klik, dupli atingeripen (automatikano mutaripen) thaj anda klaviatura (strelke / Enter / Space).
- Auto-agorarkeripen ando agor; sigure automatikane mutaripena ka fundații (opcional, šaj te mudaren).
- Timer, mutaripena, punktaji (dikh «Punktaji»).
- Indikacia prin solver, e alternative kana ladžaren maj but drom (rangime heuristik, bi verifikaciaki); «Šaj te rezolvil?» numa vaš FreeCell, e rezultatosa e trin stărurenge: *šaj te rezolvil* / *na rezolvime ando limit* / *nianglo* — ni jekh drom certitudo.
- Opcional lokale statistiki (localStorage, ando try/catch; e aplikacia kerel buti vi bi lende).
- 8 čhiba e interfaceske: RO / EN / FR / IT / ES / PT / DE / HU, e auto-detektinipnasa, dinamikano `lang` thaj jekh script e paritetosko e cheiengo (155 cheia × 7 čhiba).
- Mobile-first: 390 px bi horizontalo scroll, adaptivno suprapunipen e kartengo, aria-live vaš e mesaje, vizibilo fokus, `prefers-reduced-motion`, `<noscript>`.

### Kheliba

| Khelibe | Šaj te khelel? | ⚠ Aproksimacie / alegeri e regulenge |
|---|---|---|
| Klondike (kheč 1/3; 0, 1 vaj 3 trecerea; standard / Vegas / bi punktaji) | va | E penalizacia −20 kana khecen 3 (anda 4-to trecere): konfirmime katar duj secundare izvora (rarepike.com, solitairecat.com); Wikipedia del numa −100 kana khecen 1 |
| FreeCell (3/4/5 celule; supermove šaj te aktivil) | va | o numerotaripen e ròzdipengo si algoritmikano, kompatibilno e LCG-esa e Microsoftoski (verifikime pe #1) |
| Spider (1/2/4 kulori) | va | punktaji 500 / −1 pe mutaripen / +100 pe sekvenca; Undo vazdel o punktaji (diferenca katar e klasike implementacie) |
| Yukon | va | — |
| Pyramid | va | ⚠ o kraj le stocosko si disponibilo; 2 neve ròzdipa implicit; fitimo «relaxat» implicit; punktaji o peskoro |
| TriPeaks | va | ⚠ punktaji o peskoro (serie); opcia wrap A–K |
| Golf | va | ⚠ punktaji o peskoro (karte lime); o Rai «blokime» (traditsionalo), opcii wrap / K–Q |
| Scorpion | va | — |
| Canfield | va | ⚠ pherdipen e čuče thanengo numa anda waste; mutaripen le sasti kolonake strikt implicit |
| Forty Thieves | va | — |
| Clock | va | tiro baxt (≈1/13); bi decizie |
| Baker's Dozen | va | — |
| Eight Off | va | than: rai / sako (opcia) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **numa atlas** | fişe e regulenge, bi kheliben |

Klondike Aces na si implementime.

### Punktaji

- **Klondike standard:** waste→tableau +5, waste→foundation +10, tableau→foundation +10, karta pherdi +5, foundation→tableau −15, reciklaripen kana khecen 1: −100, kana khecen 3: −20 anda 4-to trecere; minimum 0; bi bonus vaš o vreme.
- **Klondike Vegas:** −52 ando started, +5 pe karta mutardi ka foundation.
- Spider, TriPeaks, Golf, Pyramid, Clock: dikh e fişe ando atlas; TriPeaks thaj Golf lena pesko konvencie, na oficialo standard.

## Ghid e xasnaripnaske

1. Putar `index.html` (vaj e Live pagina). O tab **Atlas** sikavel e kheliba; filtrin vaj rod.
2. Ladžar **▶ Khel** pe jekh fişa; ahtar e opcie (kheč, kulori, celule…) thaj, te rodes, likh jekh numero e ròzdipaske.
3. Mutaripen: ćhan jekh karta, **vaj** ladžar e karta thaj pale o than kaj džas, **vaj** xasnisar e strelke + Enter. O dupli atingeripen pe jekh karta mutarel la automatikano kaj šaj.
4. **Indikacia** sikavel o aver mutaripen; **Undo / Redo** si bi limita; **Neve ròzdipa** / **O ilo ròzdipa** startuin pale.
5. Numa FreeCell: **Šaj te rezolvil?** startuil e solver e limitasa; **Auto-solve** kerel o plan so arakhlja.
6. O panou e kontroloske šaj te phandel pe e tarne ekrane.

## Privatnost thaj rețea

Zero rodipena ande rețea (bi fetch/XHR, bi externe fonturi vaj CDN), zero telemetria. Striktno CSP ando `<meta>`: `default-src 'none'`, `img-src data:`, bi `connect-src`; o script si alaudo pe hash SHA-256 (bi `unsafe-inline` vaš scripturi); `style-src 'unsafe-inline'` ačhol ke e karte si pozicionime prin atribute `style`. localStorage (`sol.stats.v1`, `sol.prefs.v1`) numa ando try/catch. E jekhe externe linkura (Buy Me a Coffee) si le `rel="noopener"`.

## Limite thaj avertismente

- **O solver na si DFS**, ali jekh rodipen best-first (heuristik, jekh portofoliu e 3 ponderilenge) e limitasa e nodurengi thaj e vremeski. **Dikhel e garavde karte** (informacia perfekto): si jekh ajutor, na jekh vernikani simulacia e khelnastar. So na arakhel solucia **na** vakerel kaj e ròzdipa na šaj te rezolvil.
- E mesurime rata e rezolvimaski ando Klondike (60 000 noduri, 300 ròzdipa, informacia perfekto) si numa jekh **limita tele**: kheč 1 ≥ 67,3 %, kheč 3 ≥ 59,0 % (4,7 % epuizime sasto).
- «Epuizime» ando FreeCell (p.sh. #11982, 61 643 stări) si jekh zuralo semno, na formalo dokazo.
- Spider: o solver si doš slabo (thaj konfirmime katar e audit) — pe 10 ròzdipa (1 kulori, pale 2 kulori) na arakhlja kompletno plan ande 150 000 noduri / 5 s; e indikacia si numa jekh heuristik mutaripen, na plan ka fitimo. Auto-solve ando Spider na si pharipe-pa-pharipe sigurno.
- Ținte vaš atingeripen: ande kheliba e ≥8 kolonenca (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell e 5 celulenca) e karte si minimum 44 px latě; pe tarne ekrane e masa kerel scroll horizontalo andre ande pesko kontejner (butoni ◀ ▶, scroll e angušteça pe fundal, automatikano scroll kana ćhan). Opcia «Potrivește sasto o masa» boldel pale ka e cikne karte. Pe 320 px, e kheliba e 7 kolonenca si le karte e 40 px, thaj e vizibilo ucipen e suprapusime kartengo ande kolone si < 44 px (inerentno ando solitaire).
- E shortcuts e klaviaturake (U/Y/H/A/N) si aktive numa kana e masa si ando fokus; N manglel duj ladžaripena te e kheliben startuisardo.
- O solver si le jekh tavan e memoriako (30 000 phande stări) thaj kerel buti ande cikne bukăți; e heuristik «Indikacia» si markime «bi verifikaciaki, šaj te anel ka blokime pozicia».
- O mesaji «naj maj mutaripena utile» šaj te našti te avel ande blokime pozicie kaj si ke mutaripena bi efekto (p.sh. jekh sasti kolona pe jekh čuči kolona) vaj reciklaripen bi limita e stocosko.
- «Neve ròzdipa» alel maškar 1 000 000 numere (sar ando Microsoft FreeCell), na maškar sa e posibile permutacie.
- E lungi teksturi ando atlas si kompletne numa ando RO thaj EN; ando FR/IT/ES/PT/DE/HU sikavel pe e engleziko e nota «text in English». E butonia thaj e mesaje si traduse ande sa e 8 čhiba.
- E teste si avri katar o pachet (na si kotor katar o repo).

## Istoria / Changelog

### 1.2.5 — 2026-10-23

- Ținte vaš atingeripen minimum 44 px pe e aparatura touch (`pointer:coarse`); desktopo na ćhivdilo.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ținte vaš atingeripen thaj minimum e dimensia e tekstoski.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracie, protekcia anti-clickjacking
- 1.1.0 — 2026-10-14: Backup thaj markaripen e datengo (fff-kit).

- 1.0.4 — 2026-10-12: e versia thaj e data e agorutne nevipeske sikaven pe ando aplikacia
- Pe ekrane e ucipnasa tele 900 px (p.sh. 1280×800) o panou «Kheliben thaj opcie» startuil phanglo, te dikhel pe o khelibasko masa bi scroll (o rezumat sikavel o kheliben thaj o numero e ròzdipaske; jekh chevron ▾ thaj jekh klik putaren les); pe ucile ekrane ačhol putardo. O mutaripen, Undo thaj o schimbaripen e khelibengo si verifikime palo schimbo.
- E taburi Atlas / Khel / Despre thaj o widget e sprijinoske si akana ande landmarks semantike (`main`, `complementary`); axe-core: 0 violacie pe 1280 thaj 360 px.
- O hash CSP le scriptosko si calculime pale palo nevipe le numeroske e versiake (v1.0 → v1.0.1).
- «Indikacia»: e ladžaripena pale pe e ista pozicia del akana mutaripena alternative (rangime heuristik, markime «bi verifikaciaki»), dži kaj naj maj mutaripena utile («Naj maj but mutaripena te sugerisaras»); 2 neve cheie e interfaceske ande sa e 7 čhiba (155 cheie × 7 čhiba).

## Izvora

Regule konsultime: Wikipedia (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); o generatori e ròzdipengo Microsoft FreeCell (LCG `s = s·214013 + 2531011 mod 2^31`, rezultat `s >> 16`), verifikime pe e džanli ròzdipa #1. E ròzdipa #11982 (džanli sar na šaj te rezolvil) si raportime katar o solver sar «spațiu epuizime»; o fakto si bazime pe literatura e FreeCellosko, na pe jekh izvor konsultime kate.

## Startuipen lokal

Putar `index.html` ando jekh browser — na trebul server, build vaj instalaripen.

## Status

Stabilo, versia 2.2.0 (2026-10-27). 13 kheliba save šaj te khelen; indikacia thaj «Šaj te rezolvil?» prin jekh solver e limitasa e nodurengi/e vremeski; «Numa ròzdipa save šaj te rezolvin (verifikime)» (o solver arakhel thaj khelel palal jekh plan fitimaskoro angil te del e ròzdipa; te na arakhel ande limit, e aplikacia phenel kadja); provokaripen e dilesko; lokale statistiki e seriencar. Jekh unificime lokalo režimo e but khelnasturenge pe sa e kartengere kheliba si planuime, na implementime. Schimbi: `CHANGELOG.md`.

## Offline

Jekh file, `index.html`: bi CDN, bi externe fonturi vaj scripturi, bi tracking, bi konturi. Jekh striktno CSP phandel e konekcie ande rețea; jekh service worker ćhivel e aplikacia ande cache vaš startuipen offline. E statistiki thaj e preferințe ačhon numa ando localStorage la kale browserosko.

## Licenca

MIT — dikh o file LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Rezumat

Jekh atlas offline, ande jekh file, e 13 kheliba e kartengere solitairenge ajse jekhe khelnastar save šaj te khelen (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) thaj 7 intrări numa ando atlas. Numere e ròzdipengo save šaj te repetin, undo/redo bi limita, khelibe e ćhandesa / klikosa / klaviaturasa, thaj jekh solver best-first e limitasa e nodurengi vaš indikacie thaj jekh opcional auto-solve (dikhel e garavde karte; jekh dolipen ni jekh drom na sikavel kaj na šaj te rezolvil). Karte e peskere SVG, 8 čhiba e interfaceske, striktno CSP, bi rețea, bi telemetria. Markime ⚠ kaj e regule si aproksimime; e rate e rezolvimaske ando Klondike si raportime numa sar limite tele.
