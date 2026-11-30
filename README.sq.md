# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**E re në 2.2.0:** te "Vetëm shpërndarje të zgjidhshme" aplikacioni tani shfaq shkallën **e matur** të gjetjes së planit për lojën aktuale (30 shpërndarje, kufijtë e aplikacionit, një makinë: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); për lojërat me 0 % kërkimi ndalet pas 8 përpjekjesh në vend të 60. Nuk është shkalla e vërtetë e zgjidhshmërisë së lojërave.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas i solitarit me letra (patience) — 13 lojëra për një lojtar që mund t'i luash, në një skedar të vetëm HTML, jashtë linje, pa llogari e pa telemetri.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

**E re në 2.1.0:** statistikat lokale tani shfaqin serinë aktuale dhe më të gjatë të fitoreve për çdo lojë dhe grup opsionesh (aplikacioni ofronte tashmë shpërndarje të verifikuara si të zgjidhshme dhe sfidën ditore). Shih `CHANGELOG.md`.

## Çfarë është

Një atlas (fletë me origjinën, rregullat, pikëzimin, etiketat dhe butonin "▶ Luaj") plus një motor i përbashkët me pirgje / themele / stok / tablo me rregulla të parametrizuara. Nuk ka kundërshtar dhe nuk ka AI loje: në vend të tij, **"Ndihmë"** përdor një zgjidhës me kufi nyjesh/kohe, kurse **"Zgjidhje automatike"** (opsionale) ekzekuton planin e gjetur nga zgjidhësi. Letrat vizatohen me SVG të veçantë (♠♥♦♣, mënyrë opsionale me 4 ngjyra).

## Veçoritë (të verifikuara në kod dhe në teste)

- 13 lojëra të luajtshme, me opsione (shih tabelën).
- Numër shpërndarjeje i riprodhueshëm (1 … 2 147 483 647), "shpërndarje e re" (crypto.getRandomValues me kampionim me refuzim) dhe "e njëjta shpërndarje".
- Undo / Redo pa kufi; Undo e rikthen saktësisht edhe rezultatin.
- Lëvizje me zvarritje (pointer events, `touch-action`), me klik-klik, me prekje të dyfishtë (lëvizje automatike) dhe nga tastiera (shigjeta / Enter / Space).
- Plotësim automatik në fund; lëvizje automatike të sigurta drejt themeleve (opsionale, mund të çaktivizohen).
- Kronometër, lëvizje, rezultat (shih "Pikëzimi").
- Ndihmë përmes zgjidhësit, me alternativa në shtypje të përsëritura (të renditura heuristikisht, të paverifikuara); "A zgjidhet?" vetëm për FreeCell, me rezultat treshe: *e zgjidhshme* / *e pazgjidhur brenda kufirit* / *e panjohur* — kurrë siguri.
- Statistika lokale opsionale (localStorage, në try/catch; aplikacioni punon edhe pa të).
- 8 gjuhë ndërfaqeje: RO / EN / FR / IT / ES / PT / DE / HU, me zbulim automatik, `lang` dinamik dhe një skript për barazinë e çelësave (155 çelësa × 7 gjuhë).
- Mobile-first: 390 px pa rrëshqitje horizontale, mbivendosje e përshtatshme e letrave, aria-live për mesazhet, fokus i dukshëm, `prefers-reduced-motion`, `<noscript>`.

### Lojërat

| Loja | E luajtshme? | ⚠ Përafrime / zgjedhje rregullash |
|---|---|---|
| Klondike (tërheqje 1/3; 0, 1 ose 3 kalime; standard / Vegas / pa pikëzim) | po | Penalltia −20 te tërheqja 3 (nga kalimi i 4-t): e konfirmuar nga dy burime dytësore (rarepike.com, solitairecat.com); Wikipedia jep vetëm −100 te tërheqja 1 |
| FreeCell (3/4/5 qeliza; supermove mund të aktivizohet) | po | numërimi i shpërndarjeve është algoritmik, i pajtueshëm me LCG-në e Microsoft-it (verifikuar te #1) |
| Spider (1/2/4 shenja) | po | pikëzimi 500 / −1 për lëvizje / +100 për varg; Undo e rikthen rezultatin (dallim nga zbatimet klasike) |
| Yukon | po | — |
| Pyramid | po | ⚠ maja e stokut është e disponueshme; 2 rishpërndarje si parazgjedhje; fitore "e relaksuar" si parazgjedhje; pikëzim i veçantë |
| TriPeaks | po | ⚠ pikëzim i veçantë (seri); opsion rrethor A–K |
| Golf | po | ⚠ pikëzim i veçantë (letra të hequra); Mbreti "i bllokuar" (tradicionale), opsione rrethore / K–Q |
| Scorpion | po | — |
| Canfield | po | ⚠ mbushja e boshllëqeve vetëm nga mbetjet; zhvendosja e një kolone të tërë e rreptë si parazgjedhje |
| Forty Thieves | po | — |
| Clock | po | rastësi e pastër (≈1/13); pa vendime |
| Baker's Dozen | po | — |
| Eight Off | po | hapësira: mbret / çdo letër (opsion) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **vetëm atlas** | fletë rregullash, pa lojë |

Klondike Aces nuk është zbatuar.

### Pikëzimi

- **Klondike standard:** mbetje→tablo +5, mbetje→themel +10, tablo→themel +10, letër e kthyer +5, themel→tablo −15, riciklim te tërheqja 1: −100, te tërheqja 3: −20 nga kalimi i 4-t; minimumi 0; pa bonus kohe.
- **Klondike Vegas:** −52 në fillim, +5 për çdo letër të ngjitur te themeli.
- Spider, TriPeaks, Golf, Pyramid, Clock: shih fletët në atlas; TriPeaks dhe Golf përdorin konventa të veta, jo standard zyrtar.

## Udhëzues përdorimi

1. Hap `index.html` (ose faqen e drejtpërdrejtë). Skeda **Atlas** liston lojërat; filtro ose kërko.
2. Shtyp **▶ Luaj** te një fletë; zgjidh opsionet (tërheqja, shenjat, qelizat…) dhe, nëse dëshiron, shkruaj një numër shpërndarjeje.
3. Lëviz: zvarrit një letër, **ose** shtyp letrën e pastaj destinacionin, **ose** përdor shigjetat + Enter. Prekja e dyfishtë e një letre e lëviz automatikisht kudo që është e mundur.
4. **Ndihmë** shfaq lëvizjen tjetër; **Undo / Redo** janë pa kufi; **Shpërndarje e re** / **E njëjta shpërndarje** rifillojnë.
5. Vetëm për FreeCell: **A zgjidhet?** nis zgjidhësin me kufi; **Zgjidhje automatike** ekzekuton planin e gjetur.
6. Paneli i kontrollit mund të palosret në ekrane të ngushta.

## Privatësia dhe rrjeti

Zero kërkesa rrjeti (pa fetch/XHR, pa shkronja të jashtme ose CDN), zero telemetri. CSP e rreptë në `<meta>`: `default-src 'none'`, `img-src data:`, pa `connect-src`; skripti lejohet me hash SHA-256 (pa `unsafe-inline` për skriptet); `style-src 'unsafe-inline'` mbahet sepse letrat pozicionohen përmes atributeve `style`. localStorage (`sol.stats.v1`, `sol.prefs.v1`) vetëm në try/catch. Lidhjet e vetme të jashtme (Buy Me a Coffee) kanë `rel="noopener"`.

## Kufizime dhe paralajmërime

- **Zgjidhësi nuk është DFS**, por një kërkim best-first (heuristik, një portofol me 3 peshime) me kufi nyjesh dhe kohe. **Ai i sheh letrat e fshehura** (informacion i përsosur): është një ndihmë, jo një simulim besnik i lojtarit. Fakti që nuk gjen zgjidhje **nuk** do të thotë se shpërndarja është e pazgjidhshme.
- Shkalla e matur e zgjidhjes së Klondike (60 000 nyje, 300 shpërndarje, informacion i përsosur) është vetëm një **kufi i poshtëm**: tërheqje 1 ≥ 67,3 %, tërheqje 3 ≥ 59,0 % (4,7 % të shteruara plotësisht).
- "E shteruar" në FreeCell (p.sh. #11982, 61 643 gjendje) është një tregues i fortë, jo provë formale.
- Spider: zgjidhësi është i dobët këtu (dhe auditi e konfirmoi) — në 10 shpërndarje (1 shenjë, pastaj 2 shenja) nuk gjeti plan të plotë brenda 150 000 nyjesh / 5 s; ndihma është vetëm një lëvizje heuristike, jo plan drejt fitores. Zgjidhja automatike e Spider nuk është e besueshme.
- Objektivat e prekjes: në lojërat me ≥8 kolona (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell me 5 qeliza) letrat janë të paktën 44 px të gjera; në ekrane të ngushta tavolina rrëshqet horizontalisht brenda kontejnerit të vet (butonat ◀ ▶, rrëshqitje me gisht mbi sfond, rrëshqitje automatike gjatë zvarritjes). Opsioni "Përshtat tërë tavolinën" kthehet te letra të vogla. Në 320 px lojërat me 7 kolona kanë letra 40 px, dhe lartësia e dukshme e letrave të mbivendosura në kolona është < 44 px (e natyrshme për solitarin).
- Shkurtoret e tasteve (U/Y/H/A/N) janë aktive vetëm kur tavolina ka fokusin; N kërkon dy shtypje nëse loja ka filluar.
- Zgjidhësi ka një tavan memorieje (30 000 gjendje të hapura) dhe punon në pjesë të shkurtra; "Ndihma" heuristike është shënuar "e paverifikuar, mund të çojë në pozicion të bllokuar".
- Mesazhi "nuk ka më lëvizje të dobishme" mund të mungojë në pozicione të bllokuara ku ekzistojnë ende lëvizje pa efekt (p.sh. një kolonë e tërë mbi një kolonë të zbrazët) ose riciklim i pakufizuar i stokut.
- "Shpërndarje e re" zgjedh mes 1 000 000 numrash (si në Microsoft FreeCell), jo mes të gjitha permutacioneve të mundshme.
- Tekstet e gjata në atlas janë të plota vetëm në RO dhe EN; në FR/IT/ES/PT/DE/HU shfaqet anglishtja me shënimin "text in English". Butonat dhe mesazhet janë përkthyer në të 8 gjuhët.
- Testet janë jashtë paketës (nuk janë pjesë e repos).

## Historiku / Changelog

### 1.2.5 — 2026-10-23

- Objektiva prekjeje prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi nuk ndryshon.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking
- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Në ekrane me lartësi nën 900 px (p.sh. 1280×800) paneli "Loja dhe opsionet" fillon i mbyllur, që tavolina e lojës të jetë e dukshme pa rrëshqitje (përmbledhja tregon lojën dhe numrin e shpërndarjes; një shigjetë ▾ dhe një klik e hapin); në ekrane të larta mbetet i hapur. Lëvizja, Undo dhe ndërrimi i lojërave u verifikuan pas ndryshimit.
- Skedat Atlas / Luaj / Rreth dhe widget-i i mbështetjes janë tani në pika orientuese semantike (`main`, `complementary`); axe-core: 0 shkelje në 1280 dhe 360 px.
- Hash-i CSP i skriptit u rillogarit pas përditësimit të numrit të versionit (v1.0 → v1.0.1).
- "Ndihmë": shtypjet e përsëritura në të njëjtën pozicion tani japin lëvizje alternative (të renditura heuristikisht, shënuar "e paverifikuar"), derisa nuk mbetet asnjë lëvizje e dobishme ("Nuk kam më lëvizje për të sugjeruar"); 2 çelësa të rinj ndërfaqeje në të 7 gjuhët (155 çelësa × 7 gjuhë).

## Burimet

Rregullat e konsultuara: Wikipedia (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); gjeneratori i shpërndarjeve FreeCell i Microsoft-it (LCG `s = s·214013 + 2531011 mod 2^31`, rezultati `s >> 16`), verifikuar te shpërndarja e njohur #1. Shpërndarja #11982 (e njohur si e pazgjidhshme) raportohet nga zgjidhësi si "hapësirë e shteruar"; fakti bazohet në literaturën e FreeCell, jo në një burim të konsultuar këtu.

## Ekzekutimi lokal

Hap `index.html` në një shfletues — nuk kërkon server, build ose instalim.

## Statusi

Stabil, versioni 2.2.0 (2026-10-27). 13 lojëra të luajtshme; ndihmë dhe "A zgjidhet?" përmes një zgjidhësi me kufi nyjesh/kohe; "Vetëm shpërndarje të zgjidhshme (të verifikuara)" (zgjidhësi gjen dhe riluan një plan fitues para se shpërndarja të ofrohet; nëse nuk gjendet asnjë brenda kufirit, aplikacioni e thotë); sfida ditore; statistika lokale me seri. Një mënyrë e unifikuar me shumë lojtarë lokalë për lojërat me letra është e planifikuar, e pazbatuar. Ndryshimet: `CHANGELOG.md`.

## Jashtë linje

Një skedar i vetëm, `index.html`: pa CDN, pa shkronja ose skripte të jashtme, pa gjurmim, pa llogari. Një CSP e rreptë bllokon lidhjet e rrjetit; një service worker e ruan aplikacionin në cache për nisje jashtë linje. Statistikat dhe preferencat mbeten vetëm në localStorage të këtij shfletuesi.

## Licenca

MIT — shih skedarin LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Përmbledhje

Një atlas jashtë linje, në një skedar të vetëm, me 13 lojëra solitari për një lojtar të luajtshme (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) plus 7 zëra vetëm atlas. Numra shpërndarjesh të riprodhueshëm, undo/redo pa kufi, lojë me zvarritje / klik / tastierë dhe një zgjidhës best-first me kufi nyjesh për ndihma dhe një zgjidhje automatike opsionale (sheh letrat e fshehura; një dështim nuk provon kurrë pazgjidhshmëri). Letra SVG të veta, 8 gjuhë UI, CSP e rreptë, pa rrjet, pa telemetri. Shënuar ⚠ ku rregullat janë përafruar; shkallët e zgjidhjes së Klondike raportohen vetëm si kufij të poshtëm.
