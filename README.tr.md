# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**2.2.0 sürümünde yeni:** "Yalnızca çözülebilir dağıtımlar" seçeneği altında uygulama artık geçerli oyun için **ölçülen** plan bulma oranını gösteriyor (30 dağıtım, uygulamanın sınırları, tek makine: FreeCell/Eight Off %97, Klondike %47, **Spider/Golf/Forty Thieves %0**); %0 olan oyunlarda arama 60 yerine 8 denemeden sonra duruyor. Bu, oyunların gerçek çözülebilirlik oranı değildir.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kart solitaire (patience) atlası — oynayabileceğiniz 13 tek kişilik oyun; tek bir HTML dosyasında, çevrimdışı, hesapsız ve telemetrisiz.

**Canlı uygulama:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

**2.1.0 sürümünde yeni:** yerel istatistikler artık her oyun ve seçenek kümesi için mevcut ve en uzun galibiyet serisini gösteriyor (uygulama zaten doğrulanmış çözülebilir dağıtımlar ve günlük meydan okuma sunuyordu). Bkz. `CHANGELOG.md`.

## Nedir

Bir atlas (köken, kurallar, puanlama, etiketler ve "▶ Oyna" düğmesi içeren kartlar) ile parametreli kurallara sahip ortak bir yığın / temel / destek / tablo motoru. Rakip ve oyun yapay zekâsı yoktur: bunun yerine **"İpucu"** düğüm/süre sınırlı bir çözücü kullanır, **"Otomatik çözüm"** (isteğe bağlı) ise çözücünün bulduğu planı yürütür. Kartlar özel SVG ile çizilir (♠♥♦♣, isteğe bağlı 4 renkli mod).

## Özellikler (kodda ve testlerde doğrulanmıştır)

- Seçeneklerle birlikte 13 oynanabilir oyun (tabloya bakın).
- Yeniden üretilebilir dağıtım numarası (1 … 2.147.483.647), "yeni dağıtım" (reddetmeli örneklemeyle crypto.getRandomValues) ve "aynı dağıtım".
- Sınırsız Geri Al / Yinele; Geri Al puanı da tam olarak geri yükler.
- Sürükleyerek (pointer events, `touch-action`), tıkla-tıkla, çift dokunuşla (otomatik hamle) ve klavyeden (oklar / Enter / Boşluk) taşıma.
- Sonda otomatik tamamlama; temellere güvenli otomatik hamleler (isteğe bağlı, kapatılabilir).
- Zamanlayıcı, hamleler, puan ("Puanlama" bölümüne bakın).
- Çözücü aracılığıyla ipucu; tekrarlanan basışlarda alternatifler (sezgisel olarak sıralanmış, doğrulanmamış); "Çözülebilir mi?" yalnızca FreeCell için, üç durumlu sonuçla: *çözülebilir* / *sınır içinde çözülemedi* / *bilinmiyor* — asla kesinlik değil.
- İsteğe bağlı yerel istatistikler (localStorage, try/catch içinde; uygulama onsuz da çalışır).
- 8 arayüz dili: RO / EN / FR / IT / ES / PT / DE / HU; otomatik algılama, dinamik `lang` ve anahtar eşitliği betiği (155 anahtar × 7 dil) ile.
- Önce mobil: 390 px'te yatay kaydırma yok, uyarlanabilir kart bindirmesi, iletiler için aria-live, görünür odak, `prefers-reduced-motion`, `<noscript>`.

### Oyunlar

| Oyun | Oynanabilir mi? | ⚠ Yaklaşımlar / kural tercihleri |
|---|---|---|
| Klondike (1/3 çekme; 0, 1 veya 3 geçiş; standart / Vegas / puansız) | evet | 3'lü çekmede −20 ceza (4. geçişten itibaren): iki ikincil kaynakla doğrulandı (rarepike.com, solitairecat.com); Vikipedi yalnızca 1'li çekmede −100 veriyor |
| FreeCell (3/4/5 hücre; supermove etkinleştirilebilir) | evet | dağıtım numaralandırması algoritmiktir, Microsoft'un LCG'siyle uyumludur (#1 üzerinde doğrulandı) |
| Spider (1/2/4 takım) | evet | puanlama 500 / hamle başına −1 / dizi başına +100; Geri Al puanı geri yükler (klasik uygulamalardan bir fark) |
| Yukon | evet | — |
| Pyramid | evet | ⚠ destenin üstü kullanılabilir; varsayılan olarak 2 yeniden dağıtım; varsayılan olarak "gevşek" kazanma; kendi puanlaması |
| TriPeaks | evet | ⚠ kendi puanlaması (seriler); A–K döngü seçeneği |
| Golf | evet | ⚠ kendi puanlaması (kaldırılan kartlar); papaz "engellenmiş" (geleneksel), döngü / K–Q seçenekleri |
| Scorpion | evet | — |
| Canfield | evet | ⚠ boşlukları yalnızca atık yığınından doldurma; tüm sütunu taşıma varsayılan olarak katı |
| Forty Thieves | evet | — |
| Clock | evet | saf şans (≈1/13); karar yok |
| Baker's Dozen | evet | — |
| Eight Off | evet | boşluk: papaz / herhangi (seçenek) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **yalnızca atlas** | kural kartları, oyun yok |

Klondike Aces uygulanmamıştır.

### Puanlama

- **Standart Klondike:** atık→tablo +5, atık→temel +10, tablo→temel +10, açılan kart +5, temel→tablo −15, 1'li çekmede geri dönüşüm: −100, 3'lü çekmede: 4. geçişten itibaren −20; en az 0; zaman bonusu yok.
- **Vegas Klondike:** başlangıçta −52, temele çıkarılan her kart için +5.
- Spider, TriPeaks, Golf, Pyramid, Clock: atlastaki kartlara bakın; TriPeaks ve Golf resmî bir standart değil, kendi kurallarını kullanır.

## Kullanım kılavuzu

1. `index.html` dosyasını (veya Canlı sayfayı) açın. **Atlas** sekmesi oyunları listeler; süzün veya arayın.
2. Bir karttaki **▶ Oyna**'ya basın; seçenekleri (çekme, takımlar, hücreler…) seçin ve isterseniz bir dağıtım numarası yazın.
3. Taşıma: bir kartı sürükleyin, **ya da** karta ve ardından hedefe basın, **ya da** oklar + Enter kullanın. Bir karta çift dokunmak onu mümkün olan yere otomatik olarak taşır.
4. **İpucu** bir sonraki hamleyi gösterir; **Geri Al / Yinele** sınırsızdır; **Yeni dağıtım** / **Aynı dağıtım** yeniden başlatır.
5. Yalnızca FreeCell: **Çözülebilir mi?** çözücüyü sınırla çalıştırır; **Otomatik çözüm** bulunan planı yürütür.
6. Dar ekranlarda kontrol paneli daraltılabilir.

## Gizlilik ve ağ

Sıfır ağ isteği (fetch/XHR yok, harici yazı tipi veya CDN yok), sıfır telemetri. `<meta>` içinde katı CSP: `default-src 'none'`, `img-src data:`, `connect-src` yok; betiğe SHA-256 özetiyle izin verilir (betikler için `unsafe-inline` yok); kartlar `style` öznitelikleriyle konumlandırıldığından `style-src 'unsafe-inline'` korunmuştur. localStorage (`sol.stats.v1`, `sol.prefs.v1`) yalnızca try/catch içinde. Tek harici bağlantılar (Buy Me a Coffee) `rel="noopener"` taşır.

## Sınırlar ve uyarılar

- **Çözücü DFS değildir**, düğüm ve süre sınırlı bir en-iyi-önce aramasıdır (sezgisel, 3 ağırlıklandırmalı bir portföy). **Gizli kartları görür** (tam bilgi): bu bir yardımdır, bir oyuncunun sadık simülasyonu değildir. Çözüm bulamaması dağıtımın çözülemez olduğu anlamına **gelmez**.
- Ölçülen Klondike çözüm oranı (60.000 düğüm, 300 dağıtım, tam bilgi) yalnızca bir **alt sınırdır**: 1'li çekme ≥ %67,3, 3'lü çekme ≥ %59,0 (%4,7'si tamamen tüketildi).
- FreeCell'de "tükendi" (ör. #11982, 61.643 durum) güçlü bir göstergedir, biçimsel bir kanıt değildir.
- Spider: çözücü burada zayıftır (ve denetimle doğrulanmıştır) — 10 dağıtımda (önce 1 takım, sonra 2 takım) 150.000 düğüm / 5 sn içinde eksiksiz bir plan bulamadı; ipucu yalnızca sezgisel bir hamledir, zafere giden bir plan değildir. Spider otomatik çözümü güvenilir değildir.
- Dokunma hedefleri: ≥8 sütunlu oyunlarda (Spider, Forty Thieves, Baker's Dozen, TriPeaks, 5 hücreli FreeCell) kartlar en az 44 px genişliğindedir; dar ekranlarda tablo kendi kapsayıcısı içinde yatay kayar (◀ ▶ düğmeleri, arka planda parmakla kaydırma, sürüklerken otomatik kaydırma). "Tüm masayı sığdır" seçeneği küçük kartlara geri döner. 320 px'te 7 sütunlu oyunlarda kartlar 40 px'tir ve sütunlarda üst üste binen kartların görünen yüksekliği < 44 px'tir (solitaire'e özgüdür).
- Tuş kısayolları (U/Y/H/A/N) yalnızca masa odaktayken etkindir; oyun başlamışsa N iki basış ister.
- Çözücünün bir bellek tavanı (30.000 açık durum) vardır ve kısa parçalar hâlinde çalışır; sezgisel "İpucu" "doğrulanmamış, tıkanmış bir konuma götürebilir" olarak etiketlenir.
- "Yararlı hamle kalmadı" iletisi, etkisiz hamlelerin hâlâ mümkün olduğu (ör. bütün bir sütunu boş bir sütuna taşıma) veya sınırsız deste geri dönüşümünün olduğu tıkanmış konumlarda görünmeyebilir.
- "Yeni dağıtım" olası tüm permütasyonlar arasından değil, 1.000.000 numara arasından seçer (Microsoft FreeCell'deki gibi).
- Atlastaki uzun metinler yalnızca RO ve EN'de eksiksizdir; FR/IT/ES/PT/DE/HU dillerinde İngilizce, "text in English" notuyla gösterilir. Düğmeler ve iletiler 8 dilin tümüne çevrilmiştir.
- Testler paketin dışındadır (depoya dâhil değildir).

## Geçmiş / Değişiklik günlüğü

### 1.2.5 — 2026-10-23

- Dokunmatik cihazlarda en az 44 px dokunma hedefleri (`pointer:coarse`); masaüstü değişmedi.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması
- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Yüksekliği 900 px'in altındaki ekranlarda (ör. 1280×800) "Oyun ve seçenekler" paneli kapalı başlar; böylece oyun masası kaydırmadan görünür (özet oyunu ve dağıtım numarasını gösterir; bir ▾ işareti ve bir tıklama onu açar); yüksek ekranlarda açık kalır. Değişiklikten sonra taşıma, Geri Al ve oyun değiştirme doğrulandı.
- Atlas / Oyna / Hakkında sekmeleri ve destek bileşeni artık anlamsal işaret noktalarındadır (`main`, `complementary`); axe-core: 1280 ve 360 px'te 0 ihlal.
- Sürüm numarası güncellendikten sonra betiğin CSP özeti yeniden hesaplandı (v1.0 → v1.0.1).
- "İpucu": aynı konumda tekrarlanan basışlar artık alternatif hamleler verir (sezgisel olarak sıralanmış, "doğrulanmamış" işaretli); yararlı hamle kalmayana dek ("Önerecek başka hamlem yok"); 7 dilin tümünde 2 yeni arayüz anahtarı (155 anahtar × 7 dil).

## Kaynaklar

Başvurulan kurallar: Vikipedi (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); Microsoft FreeCell dağıtım üreteci (LCG `s = s·214013 + 2531011 mod 2^31`, sonuç `s >> 16`), bilinen #1 dağıtımı üzerinde doğrulandı. #11982 dağıtımı (çözülemez olduğu bilinir) çözücü tarafından "alan tükendi" olarak bildirilir; bu bilgi burada başvurulan bir kaynağa değil, FreeCell literatürüne dayanır.

## Yerelde çalıştırma

`index.html` dosyasını bir tarayıcıda açın — sunucu, derleme veya kurulum gerektirmez.

## Durum

Kararlı, sürüm 2.2.0 (2026-10-27). 13 oynanabilir oyun; düğüm/süre sınırlı bir çözücü aracılığıyla ipucu ve "Çözülebilir mi?"; "Yalnızca çözülebilir dağıtımlar (doğrulanmış)" (dağıtım sunulmadan önce çözücü kazanan bir plan bulur ve yeniden oynatır; sınır içinde bulunamazsa uygulama bunu söyler); günlük meydan okuma; serilerle yerel istatistikler. Kart oyunları genelinde birleşik bir yerel çok oyunculu mod planlanmıştır, uygulanmamıştır. Değişiklikler: `CHANGELOG.md`.

## Çevrimdışı

Tek dosya, `index.html`: CDN yok, harici yazı tipi veya betik yok, izleme yok, hesap yok. Katı bir CSP ağ bağlantılarını engeller; bir service worker uygulamayı çevrimdışı başlatma için önbelleğe alır. İstatistikler ve tercihler yalnızca bu tarayıcının localStorage'ında kalır.

## Lisans

MIT — LICENSE dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Özet

13 oynanabilir tek kişilik solitaire oyununun (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) ve yalnızca atlasta yer alan 7 girdinin bulunduğu, çevrimdışı, tek dosyalık bir atlas. Yeniden üretilebilir dağıtım numaraları, sınırsız geri al/yinele, sürükle / tıkla / klavye ile oyun ve ipuçları ile isteğe bağlı otomatik çözüm için düğüm sınırlı bir en-iyi-önce çözücü (gizli kartları görür; başarısızlık asla çözülemezliği kanıtlamaz). Kendi SVG kartları, 8 arayüz dili, katı CSP, ağ yok, telemetri yok. Kuralların yaklaşık olduğu yerler ⚠ ile işaretlidir; Klondike çözüm oranları yalnızca alt sınır olarak bildirilir.
