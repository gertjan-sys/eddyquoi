# S0: Stijlrichtingen ronde 3
Design: WACHT OP FEEDBACK (preview-URL's in PR "design: S0 style directions round 3")
Doel (1 zin, waarde voor de drukke renner): Gertjan kiest op zijn gsm één visuele richting voor Eddy, getoond op de drie schermen die de renner het vaakst ziet.
Modules: web (wegwerp-previews; alleen de tokens in `docs/design-system.md` blijven)

Input: `docs/design/S0-stijlrichtingen-ronde3.md` (HOE) en `docs/design/B-mvp-design-requirements-r2.md` §3.1, §4.2, §5.2 (WAT). ADR-008 (code-first).

## User stories
- Als Gertjan wil ik dezelfde drie schermen in drie stijlen naast elkaar op mijn gsm zien, licht en donker, zodat ik een richting (of een mix) kan kiezen.
- Als drukke renner wil ik op Vandaag mijn minuten kiezen en meteen zien wat past en wat het doet voor mijn week.

## Regels en edge cases
- Duur 10–120 min, stap 5, snappunten 30/45/60/75/90/120, daarna "Langer…" tot 6 u (requirements §1.1).
- Minimumduur per type [H] (requirements §1.2): onder de minimumduur verschijnt een categorie niet; op 10 min blijft enkel Herstel over.
- Past de sleutelsessie niet (< 30 min), dan wordt de best passende training de hero en zegt de waarom: "Je klimblok past niet in 20 min. Het schuift door naar donderdag."
- Kasseien = TSS: minuten/60 × IF² × 100 [C].
- Geen dag-analyse, geen binnen/buiten, geen check-in, geen "gemist" (requirements §1.3, eddy-merk).
- Niet van toepassing op deze wegwerp-previews: FIT-bestanden, HR-modus, offline, taper, ziek (komen in fase 3 als toestanden in Figma).

## Acceptatiecriteria
- AC1 Given Vandaag op 60 min, When de pagina opent, Then staat de hero "Sweetspot 3×10 min ★" met profiel, kerncijfers, waarom (1 regel, uitklapbaar), stappen, één primaire knop "Stuur naar je toestel" en 3 alternatieven (VO2max, Duur, Herstel) op 60 min, in alle 3 richtingen · E2E
- AC2 Given Vandaag met `?min=30`, Then staan alle opties op 30 min; When ik 2× "5 minuten korter" tik, Then is de duur 20 min en past de sleutelsessie niet meer; pijltjestoets → 25 min · E2E + unit
- AC3 Given een alternatief, When ik erop tik, Then wordt het de hero · E2E
- AC4 Given de weekdoel-component, Then toont ze "240 van 280–380 kasseien" met het effect van de gekozen training en een uitleg van "kassei" één tik verder · E2E + unit
- AC5 Given Week, Then 7 dagen (8–14 maart), "Rust" in plaats van "Vrij", sleutelsessies met ★ en één knop "Pas je week aan" · E2E
- AC6 Given Voortgang, Then doel + "25 dagen" te gaan, conditiescore met doelscore, trainingsbasis/vermoeidheid/frisheid tot de doeldag met taper en frisheidsband, "Hoe evalueren we je conditie?", drempelvermogen + vermogenscurve, 3 doelregels, geen "+6%"-kaarten · E2E
- AC7 Given elke richting, Then één signatuur-microinteractie ≤ 300 ms die 0 ms wordt bij "minder beweging" · E2E
- AC8 Given de tokens, Then elk tekstpaar ≥ 4,5:1 en elke vorm ≥ 3:1 in light én dark, fonts SIL OFL, en de pagina's gebruiken alleen tokens · unit + lint
- AC9 Given alle schermen, Then tapdoelen ≥ 44 px en geen verboden woorden (gemist, je moet, achterstand, streak, uitgerust, binnen, vrij, bereik, trainingspunten, check-in) · E2E
- AC10 Given Clubmakker, Then een vergelijkingspagina toont het B-origineel naast het bijgestuurde palet · E2E
- AC11 Screenshot-lus: 390 px, light + dark, minstens 1 verbeterronde per richting · handmatig (verslag in de PR)

## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1, AC3, AC9 | E2E | `/s0/<richting>/vandaag` | zie AC | ja (`web/tests/e2e.test.mjs`) |
| AC2 | E2E + unit | `?min=30`, `getToday(20)` | 30 min / 20 min | ja |
| AC4 | unit + E2E | `WEEK` 240/280–380 | "Hiermee haal je je weekdoel." | ja |
| AC5, AC6 | E2E | `/week`, `/voortgang` | zie AC | ja |
| AC7 | E2E | reducedMotion: reduce | 0 ms | ja |
| AC8 | unit + lint | `docs/design-system.md` | ratio's, OFL | ja (`tokens.test.mjs`, `check-raw-values.mjs`) |
| AC10 | E2E | `/s0/clubmakker/palet` | #B8400D naast #E4570A | ja |
| AC11 | handmatig | screenshots | verbeterronde gedaan | nee |

## Succes
- Leading: Gertjan kiest binnen één feedbackronde een richting of een mix.
- Doelwaarde: de gekozen richting haalt de logotest en gaat naar Figma (fase 3).

## AI-niveau en kost
Geen AI (niveau 0). Infra: Vercel Hobby, €0.

## Data en events
Geen. Alle data is voorbeelddata in `web/app/s0/model.ts`.

## Doelgroep-check (`eddy-merk`)
PAST: tijd is de eerste keuze (slider), keuze zonder schuld (alternatieven op dezelfde duur, "Rust telt ook"), het waarom verwijst naar week en doel, export staat op Vandaag.

## Aannames
- **Blauw uur is altijd donker tenzij je "licht" kiest**, ook op een gsm in lichte modus. De brief zegt "donker is de standaard" én "light schakelt mee met het systeem"; die twee botsen. De previews volgen "donker is de standaard"; de themaknop toont "ochtend". Makkelijk om te draaien.
- **"% van je weekdoel" rekent tegen de onderkant van het weekdoel (280)**, want daar begint "weekdoel gehaald". Zo geeft Sweetspot 60 min (55 kasseien) +20%.
- **Intensiteitsschaal in 3 stappen** (Z1 rustig ≤ 55%, Z2 duur 56–75%, Z3 stevig > 75%), zoals eddy-merk; sweetspot en VO2max verschillen in hoogte, niet in kleur.
- **Clubmakker krijgt eigen zonekleuren** (blauw → donkerblauw → pruim), want de brief gaf er geen en rood/oker botst met signaaloranje.
- **⭐ als tekensymbool:** ★ (U+2605) in plaats van de emoji, zodat hij de kleur van de richting volgt.
- **De voorbeelddata klopt niet helemaal:** 240 kasseien op dinsdagochtend is veel na één gereden dag. Uit het stijldocument overgenomen, zodat de 3 richtingen dezelfde getallen tonen.
- De conditiescore gebruikt een eigen schaal met laagste punt 25 en top 62 (12 maanden), dus trainingsbasis 45 → 54, doel 60 → doelscore 95 [H].

## Niet in deze slice
- Andere schermen en toestanden (komen in Figma in fase 3), WhatsApp-mockups, echte export, echte engine, Dag aanpassen.
