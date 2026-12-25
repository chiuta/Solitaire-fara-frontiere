# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Soñki yañartuv:** 2026-11-22

**2.2.0 sürümindeki yañılıq:** "Faqat çezilecek tarqatuvlar" saylavı altında yaptırım endi cari oyun içün **ölçülgen** plan tapuv nisbetini köstere (30 tarqatuv, yaptırımnıñ ögünlikleri, bir makine: FreeCell/Eight Off %97, Klondike %47, **Spider/Golf/Forty Thieves %0**); %0 olğan oyunlarda qıdıruv 60 yerine 8 denemeden soñ toqtay. Bu oyunlarnıñ asıl çezilüv nisbeti degil.

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kart solitaire (patience) atlası — oynamaq mümkün olğan 13 bir kişilik oyun; bir HTML dosyasında, oflayn, hesapsız ve telemetriyasız.

**Canlı yaptırım:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

**2.1.0 sürümindeki yañılıq:** yerli statistika endi her oyun ve saylav cıyını içün cari ve eñ uzun utuş serisini köstere (yaptırım evelden tasdiqlengen çezilebilgen tarqatuvlarnı ve künlük sınavnı teklif etken edi). `CHANGELOG.md` baqıñız.

## Bu nedir

Atlas (kelip çıqışı, qaideler, esap, etiketler ve "▶ Oyna" töğmesi olğan kartalar) ve parametrli qaideli ortaq destelerniñ / temellerniñ / stoknıñ / tablonıñ motorı. Raqip ve oyun yapay zekâsı yoq: onıñ yerine **"Ima"** düğüm/vaqıt ögünlikli çezgiçni qullana, **"Avtomatik çezüv"** (ihtiyariy) ise çezgiç tapqan planını icra ete. Kartalar ösi SVG ile çizilgen (♠♥♦♣, ihtiyariy 4 renkli rejim).

## İmkânlar (kodda ve testlerde tasdiqlengen)

- Saylavlarnen 13 oynalğan oyun (cedvelge baqıñız).
- Tekrarlanğan tarqatuv numerası (1 … 2 147 483 647), "yañı tarqatuv" (red etüvli ölçemeli crypto.getRandomValues) ve "oşağan tarqatuv".
- Sınırsız Keri al / Tekrarla; Keri al esapnı da tam tikley.
- Sürüp (pointer events, `touch-action`), bas-bas, çift tokunış (avtomatik adım) ve klaviaturadan (oqlar / Enter / Boşluq) taşımaq.
- Soñunda avtomatik tamamlav; temellerge emin avtomatik adımlar (ihtiyariy, öçürilebile).
- Zamanölçer, adımlar, esap ("Esaplav" bölümine baqıñız).
- Çezgiç vastasınen ima, ğayrı basışlarda alternativler (evristik tertipli, tasdiqlenmegen); "Çezilemi?" faqat FreeCell içün, üç alet netice ile: *çezilebile* / *ögünlik içinde çezilmedi* / *belgisiz* — asla qatiylik degil.
- İhtiyariy yerli statistika (localStorage, try/catch içinde; yaptırım onsuz da çalışa).
- 8 interfeys tili: RO / EN / FR / IT / ES / PT / DE / HU, avtomatik añlav, dinamik `lang` ve açar beraberlik skripti (155 açar × 7 til) ile.
- Evvelâ mobil: 390 px de gorizontal kaydırmasız, uyğunlaşqan kart üst-üste qoyuv, mesajlar içün aria-live, körünüvçi fokus, `prefers-reduced-motion`, `<noscript>`.

### Oyunlar

| Oyun | Oynalamı? | ⚠ Yaqınlaştırmalar / qaide saylavları |
|---|---|---|
| Klondike (1/3 çekmek; 0, 1 yaki 3 keçiş; standart / Vegas / esapsız) | ebet | 3 lı çekmede −20 ceza (4-nci keçişten): eki ikinci derece menba ile tasdiqlengen (rarepike.com, solitairecat.com); Vikipediya faqat 1 lı çekmede −100 bere |
| FreeCell (3/4/5 yuva; supermove açılabile) | ebet | tarqatuv numeralaşı algoritmik, Microsoft LCG ile uyumlı (#1 de tasdiqlengen) |
| Spider (1/2/4 mast) | ebet | esap 500 / adım başına −1 / sıra başına +100; Keri al esapnı tikley (klassik tatbiqlerden fark) |
| Yukon | ebet | — |
| Pyramid | ebet | ⚠ stoknıñ üstü mevcut; ög belgilengen 2 qayta tarqatuv; ög belgilengen "yumuşaq" utuş; ösi esap |
| TriPeaks | ebet | ⚠ ösi esap (seriyalar); A–K aylanuv saylavı |
| Golf | ebet | ⚠ ösi esap (alınğan kartalar); Patişa "bloklanğan" (an'anevi), aylanuv / K–Q saylavları |
| Scorpion | ebet | — |
| Canfield | ebet | ⚠ boşluqlarnı faqat atıqtan toldurmaq; tam sütunnı taşımaq ög belgilengen qatı |
| Forty Thieves | ebet | — |
| Clock | ebet | sade tesadüf (≈1/13); qararsız |
| Baker's Dozen | ebet | — |
| Eight Off | ebet | yer: patişa / herhangi (saylav) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **faqat atlas** | qaide kartaları, oyunsız |

Klondike Aces tatbiq etilmegen.

### Esaplav

- **Standart Klondike:** atıq→tablo +5, atıq→temel +10, tablo→temel +10, açılğan karta +5, temel→tablo −15, 1 lı çekmede qayta çevirüv: −100, 3 lı çekmede: 4-nci keçişten −20; eñ az 0; vaqıt bonusı yoq.
- **Vegas Klondike:** başında −52, temelge çıqarılğan her karta içün +5.
- Spider, TriPeaks, Golf, Pyramid, Clock: atlastaki kartalarğa baqıñız; TriPeaks ve Golf resmiy standart degil, ösi qaidelerini qullana.

## Qullanıcı qılavuzı

1. `index.html` dosyasını (yaki Canlı saifeni) açıñız. **Atlas** sekmesi oyunlarnı sıralay; süziñiz yaki qıdırıñız.
2. Karta üzerinde **▶ Oyna** basıñız; saylavlarnı (çekmek, mastlar, yuvalar…) saylañız ve isteseñiz tarqatuv numerasını yazıñız.
3. Taşımaq: kartanı sürüñiz, **yaki** kartağa ve soñra maqsadqa basıñız, **yaki** oqlar + Enter qullanıñız. Kartağa çift tokunuv onı mümkün olğan yerge avtomatik taşıy.
4. **Ima** soñraki adımnı köstere; **Keri al / Tekrarla** sınırsız; **Yañı tarqatuv** / **Oşağan tarqatuv** yañıdan başlata.
5. Faqat FreeCell: **Çezilemi?** çezgiçni ögünlik ile çalıştıra; **Avtomatik çezüv** tapılğan planını icra ete.
6. Dar ekranlarda idare paneli büklenebile.

## Hususiylik ve tarmaq

Sıfır tarmaq soravı (fetch/XHR yoq, haricî şriftler yaki CDN yoq), sıfır telemetriya. `<meta>` içinde qatı CSP: `default-src 'none'`, `img-src data:`, `connect-src` yoq; skriptke SHA-256 heşi ile izin berilgen (skriptler içün `unsafe-inline` yoq); kartalar `style` atributları ile yerleştirilgeni içün `style-src 'unsafe-inline'` saqlanğan. localStorage (`sol.stats.v1`, `sol.prefs.v1`) faqat try/catch içinde. Birden-bir haricî bağlantılar (Buy Me a Coffee) `rel="noopener"` taşıy.

## Ögünlikler ve ihtarlar

- **Çezgiç DFS degil**, düğüm ve vaqıt ögünlikli eñ-yahşı-evvel qıdıruvdır (evristik, 3 ağırlıqlı portfel). **Gizli kartalarnı köre** (tam malümat): bu yardım, oyuncınıñ sadıq simülyatsiyası degil. Çezüv tapmağanı tarqatuvnıñ çezilemez olğanını añlatmay.
- Ölçülgen Klondike çezüv nisbeti (60 000 düğüm, 300 tarqatuv, tam malümat) faqat **aşağı sıñır**: 1 lı çekmek ≥ %67,3, 3 lı çekmek ≥ %59,0 (%4,7 tamamen tüketilgen).
- FreeCell de "tükengen" (meselâ #11982, 61 643 hal) küçlü işaret, resmiy isbat degil.
- Spider: çezgiç bu yerde zayıf (ve denetleme ile tasdiqlengen) — 10 tarqatuvda (evel 1 mast, soñra 2 mast) 150 000 düğüm / 5 san içinde tam plan tapmadı; ima faqat evristik adım, ğalebege plan degil. Spider avtomatik çezüvi ışanç ögünlikli degil.
- Tokunuv maqsatları: ≥8 sütunlı oyunlarda (Spider, Forty Thieves, Baker's Dozen, TriPeaks, 5 yuvalı FreeCell) kartalar eñ az 44 px enindedir; dar ekranlarda stol öz qabı içinde gorizontal kaydıra (◀ ▶ töğmeleri, arqa fonda barmaq ile kaydırmaq, sürgende avtomatik kaydırmaq). "Bütün stolnı sığdır" saylavı kiçik kartalarğa qaytara. 320 px de 7 sütunlı oyunlarda kartalar 40 px, sütunlarda üst-üste kartalarnıñ körünüvçi yüksekligi < 44 px (solitaire içün tabiiy).
- Tuş qısqartmaları (U/Y/H/A/N) faqat stol fokusta olğanda faal; oyun başlağan olsa, N eki basış soray.
- Çezgiçniñ ilâ ög bir hâfıza tavanı (30 000 açıq hal) bar ve qısqa parçalarnen çalışa; evristik "Ima" "tasdiqlenmegen, bloklanğan vaziyetke alıp kelebile" dep belgilengen.
- "Faydalı adım qalmadı" mesajı, tesirsiz adımlar mümkün olğan (meselâ tam sütunnı boş sütunğa) yaki stok sınırsız qayta çevirilgen bloklanğan vaziyetlerde körünmeyebile.
- "Yañı tarqatuv" mümkün olğan bütün permutatsiyalar arasından degil, 1 000 000 numera arasından saylay (Microsoft FreeCell kibi).
- Atlastaki uzun metinler faqat RO ve EN de tam; FR/IT/ES/PT/DE/HU de İngilizce "text in English" notası ile kösterile. Töğmeler ve mesajlar 8 tilniñ barısına tercime etilgen.
- Testler paketten tışarıda (depoğa kirmey).

## Tarih / Deñişiklik jurnalı

### 1.2.5 — 2026-10-23

- Sensorlı cihazlarda eñ az 44 px tokunuv maqsatları (`pointer:coarse`); masaüstü deñişmegen.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tokunuv maqsatları ve eñ az metin ölçüsi.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking qarşı qorçalav
- 1.1.0 — 2026-10-14: Yedek ve malümat etiketlev (fff-kit).

- 1.0.4 — 2026-10-12: sürüm ve soñki yañartuv tarihi yaptırımda kösterile
- Yüksekligi 900 px den az ekranlarda (meselâ 1280×800) "Oyun ve saylavlar" paneli yapıq başlay, oyun stolı kaydırmasız körünsin dep (hulâsa oyunnı ve tarqatuv numerasını köstere; ▾ işareti ve bir basış onı aça); yüksek ekranlarda açıq qala. Deñişiklikten soñ taşımaq, Keri al ve oyun deñiştirüv tasdiqlengen.
- Atlas / Oyna / Aqqında sekmeleri ve destek vidjeti endi manalı nişan noqtalarında (`main`, `complementary`); axe-core: 1280 ve 360 px de 0 ihlâl.
- Skriptniñ CSP heşi sürüm numerası yañartılğandan soñ qayta esaplanğan (v1.0 → v1.0.1).
- "Ima": aynı vaziyette ğayrı basışlar endi alternativ adımlar bere (evristik tertipli, "tasdiqlenmegen" dep belgilengen), faydalı adım qalmağanğa qadar ("Teklif etecek daa adımım yoq"); 7 tilniñ barısında 2 yañı interfeys açarı (155 açar × 7 til).

## Menbalar

Baqılğan qaideler: Vikipediya (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); Microsoft FreeCell tarqatuv üreticisi (LCG `s = s·214013 + 2531011 mod 2^31`, netice `s >> 16`), belli #1 tarqatuvında tasdiqlengen. #11982 tarqatuvı (çezilemez olğanı belli) çezgiç tarafından "saha tükendi" dep bildirile; bu malümat bu yerde baqılğan menbağa degil, FreeCell edebiyatına dayana.

## Yerli çalıştıruv

`index.html` dosyasını brauzerde açıñız — server, yığuv yaki quruv kerek degil.

## Vaziyet

Barqarar, sürüm 2.2.0 (2026-10-27). 13 oynalğan oyun; düğüm/vaqıt ögünlikli çezgiç vastasınen ima ve "Çezilemi?"; "Faqat çezilecek tarqatuvlar (tasdiqlengen)" (tarqatuv teklif etilgenden evel çezgiç ğalebeli plan tapıp onı oynata; ögünlik içinde tapılmasa yaptırım bunı bildire); künlük sınav; seriyalarnen yerli statistika. Kart oyunları arasında birleşik yerli çoq oyuncılı rejim planlaştırılğan, tatbiq etilmegen. Deñişiklikler: `CHANGELOG.md`.

## Oflayn

Bir dosya, `index.html`: CDN yoq, haricî şriftler yaki skriptler yoq, izleme yoq, hesaplar yoq. Qatı CSP tarmaq bağlantılarını bloklay; service worker yaptırımnı oflayn başlatuv içün keşke qoya. Statistika ve tercihler faqat bu brauzerniñ localStorage ında qala.

## Lisenziya

MIT — LICENSE dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Hulâsa

13 oynalğan bir kişilik solitaire oyunınıñ (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) ve faqat atlasta olğan 7 yazınıñ oflayn, bir dosyalı atlası. Tekrarlanğan tarqatuv numeraları, sınırsız keri al/tekrarla, sürüp / basıp / klaviatura ile oyun, ve imalar ile ihtiyariy avtomatik çezüv içün düğüm ögünlikli eñ-yahşı-evvel çezgiç (gizli kartalarnı köre; muvaffaqiyetsizlik asla çezilemezlikni isbat etmey). Ösi SVG kartalar, 8 interfeys tili, qatı CSP, tarmaqsız, telemetriyasız. Qaideler yaqınlaştırılğan yerlerde ⚠ ile belgilengen; Klondike çezüv nisbetleri faqat aşağı sıñır olaraq bildirile.
