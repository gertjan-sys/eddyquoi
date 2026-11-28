# S0: Merk en design-richting
Design: WACHT OP PREVIEW-URL'S (code-first, ADR-008; Figma pas voor G1 van de gekozen richting)
Doel (1 zin, waarde voor de drukke renner): één herkenbare, warme visuele taal kiezen waarin de renner binnen 3 seconden ziet wat er vandaag past, zonder schuldgevoel.
Modules: web (wegwerp-pagina's; de tokens blijven)

## Geschiedenis
- Ronde 1 (Figma, 2026-11-28): A Kilometerbord, B Bidon, C Hoogtelijn op pagina "S0 Stijlrichtingen". Niet goed bevonden.
- Ronde 2 (Figma, 2026-11-28): A Het pad, B De bidon, C Het wegbord op pagina "S0 · ronde 2", op basis van de principes van Gentler Streak. Niet gekozen; de 3 richtingen zijn het vertrekpunt voor de code-first ronde hieronder.
- Vanaf ADR-008 werkt S0 **code-first** (`eddy-merk` → `references/design.md` §4): de richtingen worden Next.js-pagina's met een preview-URL. Figma dient alleen nog voor Gertjans feedback op de gekozen richting (G1). Dit document vervangt de Figma-first versie.

## User stories
- Als drukke renner wil ik dat een rustdag of een drukke week normaal voelt, zodat ik de app blijf openen in plaats van me schuldig te voelen.
- Als drukke renner wil ik mijn week in één beeld zien als een band waarbinnen het goed is, zodat ik niet hoef te rekenen.
- Als Gertjan wil ik 3 richtingen naast elkaar op mijn gsm openen, met echte letters, beweging en dark mode, zodat ik er één (of een mix) kan kiezen.

## Principes (uit Gentler Streak, alleen de principes)
1. Rust is een volwaardige, positieve keuze (😴 in het keuzemenu, nooit "gemist").
2. Status schakelt het advies: "drukke week" verandert scherm en toon.
3. Eén centrale visual die je week toont als een band (budget 7 d ±20%; binnen de band = goed).
4. Warme, speelse, gewone taal; diepte één tik verder.
5. Toegankelijkheid als basis: tekstschaling, "minder beweging", schermlezerlabels.
Niet overgenomen: geen hart- of figuurmascotte die erop lijkt, geen kleuren, iconen, layout of screenshots.

## De 3 richtingen (vertrekpunt uit ronde 2)
| Richting | Signatuurmotief (= de band) | Microinteractie | Signatuur | Letters (licentie) |
|---|---|---|---|---|
| A Het pad | weekweg met bermen | weg kleurt in, 250 ms | bermgroen #2F7A5B | Fredoka + Figtree (SIL OFL 1.1) |
| B De bidon | bidon = Eddy, streepjes = band (max. 1 figuurmoment per scherm) | laag klotst omhoog, 280 ms | petrol #0F7B74 | Bricolage Grotesque + Instrument Sans (SIL OFL 1.1) |
| C Het wegbord | km-bordjes met hellingsband + weekbord met meter | bordje klikt vast, 180 ms | fuchsia #C4006A | Big Shoulders (voorheen Big Shoulders Display) + Atkinson Hyperlegible (SIL OFL 1.1) |

Kleuren en letters mogen in de code-first ronde nog schuiven (bv. voor dark mode of de moodboardbeelden), zolang het motief herkenbaar blijft.

## Wat er gebouwd wordt
Per richting, met de plugin `frontend-design`, in `web/` (Next.js + Tailwind):
- 2 pagina's, 390 px breed ontworpen: **Vandaag (keuzemenu)** met de toestanden `default` en `drukke-week`, en **Score + insights**. Routes: `/s0/<richting>/vandaag`, `/s0/<richting>/vandaag?status=drukke-week`, `/s0/<richting>/score`.
- Light én dark mode (volgt het systeem, met een schakelaar voor de review).
- 1 signatuurmotief en 1 microinteractie (≤ 300 ms, valt terug op een directe overgang bij "minder beweging").
- Een eigen preview-URL op Vercel.
- Een tokenblok in `docs/design-system.md` (kleur light + dark met contrastparen, fonts met licentie, typeschaal met tabulaire cijfers, radius, spacing 4/8, schaduw, motion). De pagina's gebruiken **alleen** die tokens als CSS-variabelen / Tailwind-thema.
- Een screenshot-lus (Playwright, 390 px, light + dark, alle 3 toestanden) met minstens 1 verbeterronde, en `/impeccable critique` + `polish` vóór G1 (ADR-008).

## Acceptatiecriteria
- AC1 Given de 3 preview-URL's When Gertjan ze op zijn gsm opent Then toont elke richting Vandaag (default + drukke week) en Score + insights, met dezelfde voorbeelddata · E2E (Playwright) + handmatig
- AC2 Given elk Vandaag-scherm (default) Then zijn er 3 opties (⭐ 60 min, 🚴 75 min, 😴 rust), elk met het budgeteffect in mensentaal, en precies één primaire knop · E2E
- AC3 Given de toestand `drukke-week` Then zakt het budget met 20% (~300 → ~240 punten), zijn er 2 opties en een warme uitleg zonder "gemist", "je moet" of "achterstand" · E2E (tekstcheck)
- AC4 Given Score + insights Then staan er ScoreDuo (prestatie 72 + trainingsbasis 58) en 3 InsightCards, waarvan één met "+6% in 8 weken", in tabulaire cijfers · E2E
- AC5 Given elk tekst/achtergrond-paar in het tokenblok, in light én dark Then is het contrast ≥ 4,5:1 (grote tekst en UI-vormen ≥ 3:1) · unit (contrastscript op `docs/design-system.md`)
- AC6 Given de pagina's van een richting Then komt elke kleur, letter, afstand, radius en duur uit het tokenblok; een grep naar losse hex-waarden of px-waarden buiten het thema geeft 0 treffers · unit (lint/grep)
- AC7 Given "minder beweging" aan Then speelt de microinteractie niet af en verandert de toestand direct; uit Then duurt ze ≤ 300 ms · E2E (`prefers-reduced-motion`)
- AC8 Given de zones Z1–Z3 Then dragen ze altijd een emoji en een label (kleur is nooit het enige signaal) en zijn alle tapdoelen ≥ 44 px · E2E
- AC9 Given elk scherm Then is er precies één signatuurmoment, benoemd in het tokenblok of de PR · handmatig
- AC10 Given de screenshot-lus Then liggen de screenshots van de laatste ronde (3 richtingen × 3 toestanden × light/dark = 18) bij de PR, met de verbeterpunten van minstens 1 ronde · handmatig
- AC11 Given Gertjans keuze op basis van de preview-URL's Then volgt een ADR "Visuele richting", gaat de gekozen richting via `figma-generate-design` naar Figma (frames `S0/<richting>/<scherm>/<toestand>`, tokens als variabelen) voor G1, en na "design goed" design system v0 (tokens + kerncomponenten, dark + trainer-modus, logotest); de niet-gekozen tokenblokken gaan naar de archiefsectie · handmatig

## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1–4, 7, 8 | E2E | voorbeelddata (zie Aannames), Playwright 390 px | elementen, teksten en duur kloppen per richting | ja |
| AC5 | unit | tokenblokken in `docs/design-system.md` | alle paren ≥ 4,5:1 (light + dark) | ja |
| AC6 | unit | `web/app/s0/**` | 0 losse kleur- of maatwaarden | ja |
| AC9, AC10 | handmatig | screenshots laatste ronde | checklist §5 per richting groen | nee |
| AC11 | handmatig | Gertjans keuze + Figma-comments | ADR + Figma-frames + design system v0 | nee |
Regressie: geen (eerste code in `web/`).

## Succes
- Leading: Gertjan kiest een richting na hoogstens 2 rondes op de preview-URL's.
- Lagging: in de optionele 5-secondentest onthouden ≥ 3 van 5 renners het motief, en ≥ 4 van 5 tikken bij de first-click-test op een optie.

## AI-niveau en kost
Geen AI-feature. €0. Vercel Hobby (gratis) voor de previews; geen nieuwe betaalde infrastructuur.

## Data en events
Geen. Alleen vaste voorbeelddata in de pagina's; geen backend, geen gebruikersdata.

## Doelgroep-check (`eddy-merk`)
PAST: rust en "drukke week" voelen normaal (geen schuldtaal, geen streaks), elke optie toont de duur en het budgeteffect, indoor blijft mogelijk (sleutelsessie "kan op de hometrainer"), diepte zit achter "Waarom? ›".

## Aannames
- Alle richtingen gebruiken dezelfde voorbeelddata: zaterdag, 210 van ~300 trainingspunten (70%), drukke week = ~240 (−20%), prestatie 72 (+6% in 8 weken), trainingsbasis 58.
- "Binnen de band" = 80–120% van het weekbudget; in een drukke week schuift de band mee naar 64–96% van het oude budget, waardoor 210 punten al binnen de band vallen.
- Eén Next.js-app met de 3 richtingen als routes (`/s0/a`, `/s0/b`, `/s0/c`); de preview-URL per richting is de Vercel-preview van de PR plus dat pad. Overzicht op `/s0`.
- Benchmark (stap 0): `docs/research/06_design_benchmark.md`; elk tokenblok noemt de patronen die de richting gebruikt en hoe ze de logotest haalt.
- "Big Shoulders Display" heet bij Google Fonts nu "Big Shoulders" (zelfde familie, SIL OFL 1.1).
- De S0-pagina's zijn wegwerpcode (ADR-008); alleen de tokens en de geleerde lessen gaan mee naar S1.
- Fonts via `next/font/google` (zelf gehost bij de build, geen externe call bij de gebruiker).
- Emoji's (⭐ 🚴 😴 ⏱ ☕) zijn systeem-emoji, met een tekstlabel ernaast.
- Tabulaire cijfers via `font-variant-numeric: tabular-nums`; per font gecontroleerd in de screenshot-lus.
- De moodboardbeelden van Gertjan (`docs/design/moodboard/`) sturen de verfijning; zonder beelden vertrekken we van de moodboards uit ronde 2.
- Het Eddy-figuurtje in B is een eigen ontwerp (bidon met ogen en glimlach), geen hart en geen dier.

## Niet in deze slice
- Echte data, backend of login.
- Andere schermen dan Vandaag en Score + insights.
- Trainer-modus op de 3 richtingen (pas in design system v0, voor de gekozen richting).
- Logo en naamcheck "Eddy".
- De doelgroeptest zelf (optioneel, Gertjan beslist).
