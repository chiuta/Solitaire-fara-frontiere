# Changelog — Solitaire fără frontiere

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH. Istoricul versiunilor 1.x se află în secțiunea „Istoric / Changelog” din `README.ro.md`.

## 2.4.2 — 2026-12-27

- Salvează partida în curs și o reface la reîncărcare
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.5 — 2026-12-13

Audit adversarial (13 decembrie 2026):

- **SEO:** `rel=canonical`, Open Graph și Twitter complete (cu `og:image` din depozit), date structurate JSON-LD `WebApplication`, `meta referrer`, `robots.txt` și `sitemap.xml`; descrierea `meta` scurtată sub 160 de caractere.
- Constanta de versiune din cod (`VER`, `VER_DATE`) adusă la zi cu `app.json`; fff-info / `app.json` regenerate.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.3.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.2.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27

### Adăugat
- **Rata MĂSURATĂ de găsire a unui plan**, afișată sub opțiunea „Doar înțelegeri rezolvabile”, pentru jocul curent (8 limbi; fr/it/es/pt/de/hu: traducere automată). Măsurătoare: 30 de înțelegeri (#1001–#1030) per joc, opțiunile implicite, limita aplicației (40 000 de noduri / 2,5 s), un singur calculator: FreeCell 97 %, Eight Off 97 %, Yukon 60 %, Pyramid 50 %, Klondike 47 %, Baker’s 43 %, Canfield 37 %, Tri Peaks 23 %, Scorpion 13 %, Clock 7 %, **Spider / Golf / Forty Thieves 0 %**. Nu este rata reală de rezolvabilitate (multe înțelegeri sunt rezolvabile, dar solverul nu le găsește în limită) și depinde de viteza dispozitivului; textul spune asta.
- Pentru jocurile cu rată măsurată 0 % (Spider, Golf, Forty Thieves) căutarea se oprește după **8 încercări** (în loc de 60), cu același mesaj de eșec: înainte, utilizatorul aștepta minute întregi fără șanse. Restul jocurilor păstrează 60 de încercări.
- Test nou: `tests/solv-rate.test.mjs` (9 verificări): tabela acoperă toate jocurile, plafonul de încercări, mesajele în 8 limbi, reproducerea ratelor pe probe (FreeCell/Eight Off ≥ 6 din 8; Spider/Golf 0), 0 cereri de rețea.

### NU implementat
- **Garanția de soluție pentru Spider / Forty Thieves / Golf**: solverul actual nu găsește planuri acolo (≈1,3k noduri/s la Spider și atinge limita de căutare); ar cere un solver nou, nu o modificare sigură. Rămâne documentat, nu simulat.
- „Mod multiplayer local unificat”: planificat.

## 2.1.0 — 2026-10-27

### Adăugat
- **Statistici locale: serii de victorii.** Două coloane noi în tabelul „Statistici”: *Serie curentă* și *Cea mai lungă serie*, per joc și set de opțiuni. Seria crește la fiecare victorie și revine la 0 când începi o partidă nouă (același joc și aceleași opțiuni) fără să o fi câștigat pe cea precedentă; recordul se păstrează. Datele vechi (`sol.stats.v1`) se încarcă fără migrare. Textele sunt în cele 8 limbi (fr/it/es/pt/hu/de: traduceri automate, neverificate nativ).
- Test nou: `tests/stats-streak.test.mjs` (serii, abandon, compatibilitate cu date vechi, tabelul din dialog).

### Deja prezent (din v2.0.0), fără modificări în acest PR
- **Garanția că înțelegerea are soluție:** opțiunea „Doar înțelegeri rezolvabile (verificate)” – solverul local găsește un plan câștigător și îl reia mutare cu mutare înainte să accepte înțelegerea; „Sugestie” și „Rezolvă automat” folosesc apoi planul. Verificat în `tests/solvable-daily.test.mjs` pentru FreeCell, Klondike și Eight Off. La Spider și Forty Thieves solverul găsește rar soluții și căutarea poate eșua (limită 60 de încercări); aplicația spune acest lucru.
- Provocarea zilei (seed determinist din dată și joc).

### Neschimbat
- Offline: un singur `index.html`, fără CDN, fără urmărire, fără conturi. Hash-urile CSP ale scripturilor inline au fost recalculate.
- „Mod multiplayer local unificat” între jocurile de cărți: **planificat**, nu implementat.
