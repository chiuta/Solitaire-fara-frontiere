# Solitaire fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Novo u 2.2.0:** pod „Samo rješiva dijeljenja” aplikacija sada prikazuje **izmjerenu** stopu pronalaženja plana za trenutačnu igru (30 dijeljenja, ograničenja aplikacije, jedno računalo: FreeCell/Eight Off 97 %, Klondike 47 %, **Spider/Golf/Forty Thieves 0 %**); za te igre s 0 % pretraživanje staje nakon 8 pokušaja umjesto nakon 60. To nije stvarna stopa rješivosti igara.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas kartaškog pasijansa (patience) — 13 igara za jednog igrača koje možete igrati, u jednoj HTML datoteci, izvan mreže, bez računa i bez telemetrije.

**Aplikacija uživo:** https://chiuta.github.io/Solitaire-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

**Novo u 2.1.0:** lokalna statistika sada prikazuje trenutačni i najdulji niz pobjeda po igri i skupu opcija (aplikacija je već nudila provjereno rješiva dijeljenja i dnevni izazov). Vidi `CHANGELOG.md`.

## Što je to

Atlas (listovi s podrijetlom, pravilima, bodovanjem, oznakama i gumbom „▶ Igraj”) plus zajednički mehanizam hrpa / temeljnih hrpa / zalihe / stupaca (tableau) s parametriziranim pravilima. Nema protivnika ni umjetne inteligencije igre: umjesto toga **„Savjet”** koristi rješavač (solver) s ograničenjem čvorova/vremena, a **„Automatsko rješavanje”** (neobavezno) izvršava plan koji je rješavač pronašao. Karte su nacrtane vlastitim SVG-om (♠♥♦♣, neobavezni 4-bojni način).

## Značajke (provjerene u kodu i testovima)

- 13 igrivih igara, s opcijama (vidi tablicu).
- Ponovljiv broj dijeljenja (1 … 2 147 483 647), „novo dijeljenje” (crypto.getRandomValues s odbacivanjem uzoraka) i „isto dijeljenje”.
- Neograničeno Poništi / Ponovi; Poništi točno vraća i bodove.
- Premještanje povlačenjem (pointer events, `touch-action`), klikom-klikom, dvostrukim dodirom (automatski potez) i s tipkovnice (strelice / Enter / Space).
- Automatsko dovršavanje na kraju; sigurni automatski potezi na temeljne hrpe (neobavezno, može se isključiti).
- Mjerač vremena, potezi, bodovi (vidi „Bodovanje”).
- Savjet putem rješavača, s alternativama pri ponovljenim pritiscima (heuristički rangiranim, neprovjerenim); „Može li se riješiti?” samo za FreeCell, s trostanjskim ishodom: *rješivo* / *nije riješeno u granicama ograničenja* / *nepoznato* — nikada sigurnost.
- Neobavezna lokalna statistika (localStorage, u try/catch; aplikacija radi i bez nje).
- 8 jezika sučelja: RO / EN / FR / IT / ES / PT / DE / HU, s automatskim prepoznavanjem, dinamičnim `lang` i skriptom za paritet ključeva (155 ključeva × 7 jezika).
- Mobile-first: 390 px bez vodoravnog pomicanja, prilagodljivo preklapanje karata, aria-live za poruke, vidljiv fokus, `prefers-reduced-motion`, `<noscript>`.

### Igre

| Igra | Igriva? | ⚠ Aproksimacije / odabiri pravila |
|---|---|---|
| Klondike (vuci 1/3; 0, 1 ili 3 prolaza; standardno / Vegas / bez bodovanja) | da | Kazna od −20 pri vučenju 3 (od 4. prolaza): potvrđena iz dva sekundarna izvora (rarepike.com, solitairecat.com); Wikipedia navodi samo −100 pri vučenju 1 |
| FreeCell (3/4/5 ćelija; supermove se može uključiti) | da | numeriranje dijeljenja je algoritamsko, kompatibilno s Microsoftovim LCG-om (provjereno na br. 1) |
| Spider (1/2/4 boje) | da | bodovanje 500 / −1 po potezu / +100 po nizu; Poništi vraća bodove (razlika u odnosu na klasične implementacije) |
| Yukon | da | — |
| Pyramid | da | ⚠ gornja karta zalihe je dostupna; 2 ponovna dijeljenja zadano; „opuštena” pobjeda zadano; vlastito bodovanje |
| TriPeaks | da | ⚠ vlastito bodovanje (nizovi); opcija prelaska A–K |
| Golf | da | ⚠ vlastito bodovanje (uklonjene karte); kralj „blokiran” (tradicionalno), opcije prelaska / K–Q |
| Scorpion | da | — |
| Canfield | da | ⚠ popunjavanje praznina samo iz odbačenih; premještanje cijelog stupca zadano strogo |
| Forty Thieves | da | — |
| Clock | da | čista sreća (≈1/13); nema odluka |
| Baker's Dozen | da | — |
| Eight Off | da | prostor: kralj / bilo koja karta (opcija) |
| Spiderette, Seahaven Towers, Beleaguered Castle, Calculation, Accordion, Aces Up, Russian | **samo atlas** | listovi s pravilima, bez igre |

Klondike Aces nije implementiran.

### Bodovanje

- **Standardni Klondike:** odbačene→stupac +5, odbačene→temeljna hrpa +10, stupac→temeljna hrpa +10, okrenuta karta +5, temeljna hrpa→stupac −15, recikliranje pri vučenju 1: −100, pri vučenju 3: −20 od 4. prolaza; minimum 0; bez bonusa za vrijeme.
- **Vegas Klondike:** −52 na početku, +5 po karti premještenoj na temeljnu hrpu.
- Spider, TriPeaks, Golf, Pyramid, Clock: vidi listove u atlasu; TriPeaks i Golf koriste vlastite konvencije, a ne službeni standard.

## Korisnički vodič

1. Otvorite `index.html` (ili stranicu uživo). Kartica **Atlas** popisuje igre; filtrirajte ili pretražujte.
2. Pritisnite **▶ Igraj** na listu; odaberite opcije (vučenje, boje, ćelije…) i, ako želite, upišite broj dijeljenja.
3. Premještanje: povucite kartu, **ili** pritisnite kartu pa odredište, **ili** koristite strelice + Enter. Dvostruki dodir karte automatski je premješta gdje god je moguće.
4. **Savjet** prikazuje sljedeći potez; **Poništi / Ponovi** su neograničeni; **Novo dijeljenje** / **Isto dijeljenje** ponovno pokreću igru.
5. Samo FreeCell: **Može li se riješiti?** pokreće rješavač s ograničenjem; **Automatsko rješavanje** izvršava pronađeni plan.
6. Upravljačka ploča može se sažeti na uskim zaslonima.

## Privatnost i mreža

Nula mrežnih zahtjeva (bez fetch/XHR, bez vanjskih fontova ili CDN-a), nula telemetrije. Strogi CSP u `<meta>`: `default-src 'none'`, `img-src data:`, bez `connect-src`; skripta je dopuštena putem SHA-256 hasha (bez `unsafe-inline` za skripte); `style-src 'unsafe-inline'` je zadržan jer se karte pozicioniraju atributima `style`. localStorage (`sol.stats.v1`, `sol.prefs.v1`) samo u try/catch. Jedine vanjske poveznice (Buy Me a Coffee) imaju `rel="noopener"`.

## Ograničenja i upozorenja

- **Rješavač nije DFS**, nego pretraga „najbolji prvi” (best-first; heuristika, portfelj od 3 težinske postavke) s ograničenjem čvorova i vremena. **Vidi skrivene karte** (savršena informacija): pomoć je, a ne vjerna simulacija igrača. To što ne pronalazi rješenje **ne** znači da je dijeljenje nerješivo.
- Izmjerena stopa rješavanja Klondikea (60 000 čvorova, 300 dijeljenja, savršena informacija) samo je **donja granica**: vučenje 1 ≥ 67,3 %, vučenje 3 ≥ 59,0 % (4,7 % potpuno iscrpljeno).
- „Iscrpljeno” u FreeCellu (npr. br. 11982, 61 643 stanja) snažan je pokazatelj, a ne formalan dokaz.
- Spider: rješavač je ovdje slab (što potvrđuje i revizija) — na 10 dijeljenja (1 boja, zatim 2 boje) nije pronašao potpun plan unutar 150 000 čvorova / 5 s; savjet je samo heuristički potez, a ne plan do pobjede. Automatsko rješavanje u Spideru nije pouzdano.
- Ciljevi dodira: u igrama s ≥8 stupaca (Spider, Forty Thieves, Baker's Dozen, TriPeaks, FreeCell s 5 ćelija) karte su široke najmanje 44 px; na uskim zaslonima stol se pomiče vodoravno unutar svojeg spremnika (gumbi ◀ ▶, pomicanje prstom po pozadini, automatsko pomicanje tijekom povlačenja). Opcija „Prilagodi cijeli stol” vraća male karte. Pri 320 px igre sa 7 stupaca imaju karte od 40 px, a vidljiva visina preklopljenih karata u stupcima je < 44 px (svojstveno pasijansu).
- Prečaci tipkovnice (U/Y/H/A/N) aktivni su samo kad je stol u fokusu; N traži dva pritiska ako je igra započeta.
- Rješavač ima gornju granicu memorije (30 000 otvorenih stanja) i radi u kratkim dijelovima; heuristički „Savjet” označen je kao „neprovjereno, može dovesti do blokirane pozicije”.
- Poruka „nema više korisnih poteza” može izostati u blokiranim pozicijama u kojima još postoje potezi bez učinka (npr. cijeli stupac na prazan stupac) ili neograničeno recikliranje zalihe.
- „Novo dijeljenje” bira među 1 000 000 brojeva (kao u Microsoftovu FreeCellu), a ne među svim mogućim permutacijama.
- Dugi tekstovi u atlasu potpuni su samo na RO i EN; na FR/IT/ES/PT/DE/HU prikazuje se engleski uz napomenu „tekst na engleskom”. Gumbi i poruke prevedeni su na svih 8 jezika.
- Testovi su izvan paketa (nisu dio repozitorija).

## Povijest / Dnevnik promjena

### 1.2.5 — 2026-10-23

- Ciljevi dodira od najmanje 44 px na uređajima s dodirom (`pointer:coarse`); radna površina nepromijenjena.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga
- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.4 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- Na zaslonima visine manje od 900 px (npr. 1280×800) ploča „Igra i opcije” počinje zatvorena kako bi stol za igru bio vidljiv bez pomicanja (sažetak prikazuje igru i broj dijeljenja; strelica ▾ i klik otvaraju je); na visokim zaslonima ostaje otvorena. Premještanje, Poništi i prebacivanje igara provjereni su nakon promjene.
- Kartice Atlas / Igraj / O aplikaciji i widget za podršku sada su u semantičkim orijentirima (`main`, `complementary`); axe-core: 0 povreda pri 1280 i 360 px.
- CSP hash skripte ponovno je izračunat nakon ažuriranja broja verzije (v1.0 → v1.0.1).
- „Savjet”: ponovljeni pritisci na istu poziciju sada daju alternativne poteze (heuristički rangirane, označene „neprovjereno”), sve dok ne ostane koristan potez („Nemam više poteza za predložiti”); 2 nova ključa sučelja na svih 7 jezika (155 ključeva × 7 jezika).

## Izvori

Konzultirana pravila: Wikipedia (Klondike, FreeCell, Spider, Yukon, Pyramid, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off); solitairebliss.com (TriPeaks); solitairelaboratory.com (Golf); Microsoftov generator dijeljenja za FreeCell (LCG `s = s·214013 + 2531011 mod 2^31`, rezultat `s >> 16`), provjeren na poznatom dijeljenju br. 1. Dijeljenje br. 11982 (poznato kao nerješivo) rješavač prijavljuje kao „prostor iscrpljen”; ta činjenica temelji se na literaturi o FreeCellu, a ne na ovdje konzultiranom izvoru.

## Lokalno pokretanje

Otvorite `index.html` u pregledniku — ne treba poslužitelj, izgradnja ni instalacija.

## Stanje

Stabilno, verzija 2.2.0 (2026-10-27). 13 igrivih igara; savjet i „Može li se riješiti?” putem rješavača ograničenog čvorovima/vremenom; „Samo rješiva dijeljenja (provjerena)” (rješavač pronalazi i reproducira pobjednički plan prije nego što se dijeljenje ponudi; ako ga ne pronađe unutar ograničenja, aplikacija to kaže); dnevni izazov; lokalna statistika s nizovima. Ujedinjeni lokalni višeigrački način za sve kartaške igre planiran je, ali nije implementiran. Promjene: `CHANGELOG.md`.

## Izvan mreže

Jedna datoteka, `index.html`: bez CDN-a, bez vanjskih fontova ili skripti, bez praćenja, bez računa. Strogi CSP blokira mrežne veze; service worker sprema aplikaciju u predmemoriju za pokretanje izvan mreže. Statistika i postavke ostaju samo u localStorageu ovog preglednika.

## Licencija

MIT — vidi datoteku LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță (alexio@trom.tf)

## Sažetak

Atlas u jednoj datoteci, izvan mreže, s 13 igrivih pasijansa za jednog igrača (Klondike, FreeCell, Spider, Yukon, Pyramid, TriPeaks, Golf, Scorpion, Canfield, Forty Thieves, Clock, Baker's Dozen, Eight Off) plus 7 unosa samo u atlasu. Ponovljivi brojevi dijeljenja, neograničeno poništavanje/ponavljanje, igra povlačenjem / klikom / tipkovnicom te rješavač „najbolji prvi” ograničen čvorovima za savjete i neobavezno automatsko rješavanje (vidi skrivene karte; neuspjeh nikada ne dokazuje nerješivost). Vlastite SVG karte, 8 jezika sučelja, strogi CSP, bez mreže, bez telemetrije. Oznaka ⚠ gdje su pravila aproksimirana; stope rješavanja Klondikea navedene su samo kao donje granice.
