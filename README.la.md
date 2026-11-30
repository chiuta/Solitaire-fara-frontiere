# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Novissime renovatum:** 2026-11-22

**Novum in 2.2.0:** sub "Solae distributiones solubiles" applicatio nunc **mensuram** proportionem inveniendi consilii pro ludo praesenti ostendit (30 distributiones, fines applicationis, una machina: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); in ludis cum 0 % investigatio post 8 conatus, non 60, desinit. Haec non est vera ludorum solubilitatis proportio.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas solitariorum chartaceorum (patience) — 13 ludi unius lusoris, quibus ludere potes, in uno tabulario HTML, sine retis nexu, sine ratione, sine telemetria.

**Applicatio viva:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Imago tabulae](screenshot.en.png)

**Novum in 2.1.0:** statisticae locales nunc seriem victoriarum praesentem et longissimam pro quoque ludo et optionum copia ostendunt (applicatio iam distributiones solubiles probatas et certamen cotidianum praebebat). Vide `CHANGELOG.md`.

## Quid sit

Atlas (paginae cum origine, regulis, puncti computatione, notis et bullula "▶ Ludere") et machina communis acervorum / fundamentorum / cumuli reliqui / tabulae cum regulis parametris definitis. Adversarius nullus est neque AI ludi: eius loco **"Monitum"** solutore utitur cum termino nodorum/temporis, et **"Solutio automatica"** (optionalis) consilium a solutore inventum exsequitur. Chartae SVG proprio pinguntur (♠♥♦♣, modus quattuor colorum optionalis).

## Facultates (in codice et in probationibus verificatae)

- 13 ludi ludibiles, cum optionibus (vide tabulam).
- Numerus distributionis iterabilis (1 … 2 147 483 647), "nova distributio" (crypto.getRandomValues cum exemplatione reiectionis) et "eadem distributio".
- Undo / Redo infinitum; Undo etiam puncta accurate restituit.
- Motus trahendo (pointer events, `touch-action`), click-click, duplici tactu (motus automaticus) et e claviatura (sagittae / Enter / Space).
- Completio automatica in fine; motus automatici securi ad fundamenta (optionales, exstingui possunt).
- Horologium, motus, puncta (vide "Puncta").
- Monitum per solutorem, cum alternativis in pressionibus iteratis (heuristice ordinatis, non verificatis); "Num solvi potest?" solum pro FreeCell, cum eventu trino: *solubile* / *intra terminum non solutum* / *ignotum* — numquam certitudo.
- Statisticae locales optionales (localStorage, in try/catch; applicatio etiam sine eo operatur).
- 8 linguae interfaciei: RO / EN / FR / IT / ES / PT / DE / HU, cum detectione automatica, `lang` dynamico et scripto parilitatis clavium (155 claves × 7 linguae).
- Mobile-first: 390 px sine volutatione horizontali, impositio chartarum accommodata, aria-live pro nuntiis, focus conspicuus, `prefers-reduced-motion`, `<noscript>`.

### Ludi

| Ludus | Ludibilis? | ⚠ Approximationes / electiones regularum |
|---|---|---|
| Klondike (tractio 1/3; 0, 1 vel 3 transitus; vulgaris / Vegas / sine punctis) | ita | Poena −20 in tractione 3 (a transitu quarto): a duobus fontibus secundariis confirmata (rarepike.com, solitairecat.com); Vicipaedia solum −100 in tractione 1 praebet |
| FreeCell (3/4/5 cellae; supermove activari potest) | ita | numeratio distributionum algorithmica est, cum LCG Microsoft congruens (in #1 verificata) |
| Spider (1/2/4 semina) | ita | puncta 500 / −1 per motum / +100 per seriem; Undo puncta restituit (differentia a ludis classicis) |
| Yukon | ita | — |
| Pyramid | ita | ⚠ summa carta cumuli reliqui praesto est; 2 redistributiones ex instituto; victoria "laxata" ex instituto; puncta propria |
| TriPeaks | ita | ⚠ puncta propria (series); optio circumvolvendi A–K |
| Golf | ita | ⚠ puncta propria (chartae remotae); Rex "impeditus" (traditum), optiones circumvolvendi / K–Q |
| Scorpion | ita | — |
| Canfield | ita | ⚠ lacunae ex solo cumulo reiectorum complentur; motus totius columnae ex instituto stricte |
| Forty Thieves | ita | — |
| Clock | ita | merus casus (≈1/13); sine decretis |
| Baker's Dozen | ita | — |
| Eight Off | ita | spatium: rex / quaelibet (optio) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **solum atlas** | paginae regularum, sine ludo |

Klondike Aces non effectus est.

### Puncta

- **Klondike vulgaris:** reiecta→tabula +5, reiecta→fundamentum +10, tabula→fundamentum +10, charta conversa +5, fundamentum→tabula −15, reciclatio in tractione 1: −100, in tractione 3: −20 a transitu quarto; minimum 0; sine praemio temporis.
- **Vegas Klondike:** −52 in initio, +5 pro qualibet charta ad fundamentum translata.
- Spider, TriPeaks, Golf, Pyramid, Clock: vide paginas in atlante; TriPeaks et Golf suis conventionibus utuntur, non norma officiali.

## Manuale usoris

1. Aperi `index.html` (vel paginam Vivam). Tabella **Atlas** ludos enumerat; filtra vel quaere.
2. Preme **▶ Ludere** in pagina; elige optiones (tractionem, semina, cellas…) et, si vis, numerum distributionis inscribe.
3. Move: trahe chartam, **vel** preme chartam deinde destinationem, **vel** utere sagittis + Enter. Duplex tactus in chartam eam automatice movet quocumque fieri potest.
4. **Monitum** proximum motum ostendit; **Undo / Redo** infinita sunt; **Nova distributio** / **Eadem distributio** denuo incipiunt.
5. Solum pro FreeCell: **Num solvi potest?** solutorem cum termino excitat; **Solutio automatica** inventum consilium exsequitur.
6. Tabula moderationis in angustis tegumentis complicari potest.

## Secretum et rete

Nullae petitiones retis (sine fetch/XHR, sine litteris externis vel CDN), nulla telemetria. CSP stricta in `<meta>`: `default-src 'none'`, `img-src data:`, sine `connect-src`; scriptum per SHA-256 hash permittitur (sine `unsafe-inline` pro scriptis); `style-src 'unsafe-inline'` retinetur quia chartae per attributa `style` collocantur. localStorage (`sol.stats.v1`, `sol.prefs.v1`) solum in try/catch. Soli nexus externi (Buy Me a Coffee) `rel="noopener"` habent.

## Termini et admonitiones

- **Solutor non est DFS**, sed investigatio optimum-primum (heuristica, collectio trium ponderationum) cum termino nodorum et temporis. **Chartas occultas videt** (notitia perfecta): auxilium est, non fidelis lusoris simulatio. Quod solutionem non invenit, **non** significat distributionem insolubilem esse.
- Proportio solutionis Klondike mensurata (60 000 nodi, 300 distributiones, notitia perfecta) solum **terminus inferior** est: tractio 1 ≥ 67,3 %, tractio 3 ≥ 59,0 % (4,7 % penitus exhaustae).
- "Exhaustum" in FreeCell (e.g. #11982, 61 643 status) fortis indicatio est, non demonstratio formalis.
- Spider: solutor hic infirmus est (et inspectio confirmavit) — in 10 distributionibus (1 semen, deinde 2 semina) nullum consilium integrum intra 150 000 nodos / 5 s invenit; monitum est solum motus heuristicus, non consilium ad victoriam. Solutio automatica Spider fida non est.
- Areae tactus: in ludis cum ≥8 columnis (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell cum 5 cellis) chartae saltem 44 px latae sunt; in angustis tegumentis mensa horizontaliter intra suum receptaculum volvitur (bullulae ◀ ▶, volutatio digito in fundo, volutatio automatica inter trahendum). Optio "Totam mensam aptare" ad parvas chartas redit. In 320 px ludi cum 7 columnis chartas 40 px habent, et altitudo conspicua chartarum superpositarum in columnis < 44 px est (solitario inhaerens).
- Compendia clavium (U/Y/H/A/N) solum activa sunt cum mensa in foco est; N bis premi iubet si ludus coeptus est.
- Solutor limitem memoriae habet (30 000 status aperti) et in brevibus partibus operatur; "Monitum" heuristicum "non verificatum, ad positionem impeditam ducere potest" notatur.
- Nuntius "nulli motus utiles supersunt" deesse potest in positionibus impeditis ubi adhuc motus sine effectu exstant (e.g. tota columna in columnam vacuam) vel reciclatio cumuli reliqui infinita.
- "Nova distributio" inter 1 000 000 numeros eligit (ut in Microsoft FreeCell), non inter omnes permutationes possibiles.
- Longi textus in atlante soli in RO et EN completi sunt; in FR/IT/ES/PT/DE/HU Anglice cum nota "text in English" ostenditur. Bullulae et nuntii in omnes 8 linguas translati sunt.
- Probationes extra fasciculum sunt (pars repositorii non sunt).

## Historia / Changelog

### 1.2.5 — 2026-10-23

- Areae tactus saltem 44 px in machinis tactilibus (`pointer:coarse`); desktop immutatum.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking
- 1.1.0 — 2026-10-14: Copia subsidiaria et notatio datorum (fff-kit).

- 1.0.4 — 2026-10-12: versio et dies novissimae renovationis in applicatione ostenduntur
- In tegumentis altitudinis infra 900 px (e.g. 1280×800) tabula "Ludus et optiones" clausa incipit, ut mensa ludi sine volutatione conspiciatur (summarium ludum et numerum distributionis ostendit; chevron ▾ et click eam aperiunt); in tegumentis altis aperta manet. Motus, Undo et ludorum mutatio post mutationem verificata sunt.
- Tabellae Atlas / Ludere / De et instrumentum auxilii nunc in locis semanticis (`main`, `complementary`) sunt; axe-core: 0 violationes in 1280 et 360 px.
- Hash CSP scripti post renovationem numeri versionis recomputatus est (v1.0 → v1.0.1).
- "Monitum": pressiones iteratae in eadem positione nunc motus alternativos dant (heuristice ordinatos, "non verificatos" notatos), donec nullus motus utilis supersit ("Nullos amplius motus suggerendos habeo"); 2 novae claves interfaciei in omnibus 7 linguis (155 claves × 7 linguae).

## Fontes

Regulae consultae: Vicipaedia (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); generator distributionum FreeCell a Microsoft (LCG `s = s·214013 + 2531011 mod 2^31`, eventus `s >> 16`), in distributione nota #1 verificatus. Distributio #11982 (insolubilis nota) a solutore ut "spatium exhaustum" refertur; res in litteratura FreeCell nititur, non in fonte hic consulto.

## Localiter currere

Aperi `index.html` in perlustratore — neque servitore, neque aedificatione, neque installatione eget.

## Status

Stabilis, versio 2.2.0 (2026-10-27). 13 ludi ludibiles; monitum et "Num solvi potest?" per solutorem cum termino nodorum/temporis; "Solae distributiones solubiles (verificatae)" (solutor victoriae consilium invenit et repetit antequam distributio offertur; si intra terminum nullum inventum est, applicatio id dicit); certamen cotidianum; statisticae locales cum seriebus. Modus localis multorum lusorum unificatus per ludos chartaceos propositus est, non effectus. Mutationes: `CHANGELOG.md`.

## Sine retis nexu

Unum tabularium, `index.html`: sine CDN, sine litteris vel scriptis externis, sine vestigiis, sine rationibus. CSP stricta nexus retis prohibet; service worker applicationem pro initio sine retis nexu in cella reponit. Statisticae et praeferentiae solum in localStorage huius perlustratoris manent.

## Licentia

MIT — vide tabularium LICENSE.

## Auctor

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Summarium

Atlas sine retis nexu, in uno tabulario, 13 solitariorum unius lusoris ludibilium (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) et 7 lemmatum solum atlantis. Numeri distributionum iterabiles, undo/redo infinitum, ludus trahendo / click / claviatura, et solutor optimum-primum nodis limitatus pro monitis et solutione automatica optionali (chartas occultas videt; defectus numquam insolubilitatem probat). Chartae SVG propriae, 8 linguae UI, CSP stricta, sine rete, sine telemetria. Notatum ⚠ ubi regulae approximatae sunt; proportiones solutionis Klondike solum ut termini inferiores referuntur.
