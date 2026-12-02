# S0: Concepten ronde 4
Design: WACHT OP FEEDBACK (preview-URL's in de PR "design: S0 concepts round 4")
Doel (1 zin, waarde voor de drukke renner): Gertjan kiest op zijn gsm één van vier concepten, getoond op Vandaag, Week en Voortgang, met de r4-functionaliteit erin.
Modules: web (wegwerp-previews; alleen de tokens in `docs/design-system.md` blijven)

Input: `docs/design/r4-feedback-en-requirements.md` (beslissingen D1–D6, §2 en §3), daarnaast `docs/design/B-mvp-design-requirements-r2.md` en `docs/design/S0-stijlrichtingen-ronde3.md`. Benchmark: `docs/research/06_design_benchmark.md` (branch `slice/S0-design-direction`). ADR-008 (code-first).

## User stories
- Als Gertjan wil ik vier concepten (A Clubmakker, B Blauw uur, C Kalender, D Zacht) naast elkaar op mijn gsm zien, licht en donker, zodat ik er één kies voor Figma.
- Als drukke renner wil ik mijn duur kiezen met één waarde (getal, −/+, slepen), zien waarom de training vandaag past en wat ze doet voor mijn doel, en elk blok kunnen lezen.
- Als drukke renner wil ik in mijn week zien waar ik zit in mijn plan, trainingen wisselen of vervangen, en mijn plan kunnen aanpassen.
- Als drukke renner wil ik op Voortgang in één beeld zien waar ik zit, wat ik deed en wat komt: belasting, blokken, PR's en doelen op één tijdlijn.

## Regels en edge cases
- Duur: één waarde van 10 min tot 6 u, stap 5 min tot 120 min, daarboven 15 min. Lang indrukken op −/+ herhaalt en versnelt. Geen "Langer dan 2 uur?" (r4 §2.1).
- Boven 120 min alleen Duur en Lange rit (kader §10) [H, voorbeeldlogica].
- "Waarom vandaag?" in 2 regels, altijd zichtbaar: waarom vandaag (frisheid mag, D1) + wat het doet voor je doel. Een derde reden staat één tik verder.
- Tik of veeg over het profiel: "Blok 3 van 7 · 10 min · 230–245 W · sweetspot", de zone ook in tekst. Toetsenbord en VoiceOver: het profiel is een slider over de blokken, plus een verborgen lijst.
- Zonekleuren volgens de wielerconventie [P]: Z1 grijs, Z2 blauw, Z3 groen, Z4 geel, Z5 oranje, Z6–7 rood; ≥ 3:1 als vorm.
- Wisselen: slepen of "Wissel" → dag kiezen. Een wissel die een guardrail breekt, mag niet, met 1 zin uitleg. In deze previews komt het oordeel uit een **opzoektabel met voorbeelduitkomsten** (`SWAP_REFUSED` in `model.ts`), niet uit een regel in code.
- De 3 vermogens, PR-momenten, doelcategorieën, de bibliotheek en het plan zijn **mockdata** (brief punt 5). Geen trainingsregels in code; de eddy-training-skill is niet gewijzigd.
- Niet van toepassing op deze wegwerp-previews: FIT, HR-modus, offline, ziek of taper als toestand (komen in Figma, fase 3).

## Acceptatiecriteria
- AC1 Given Vandaag op 60 min, Then hero "Sweetspot 3×10 min", "Waarom vandaag?" met "Je bent uitgerust" en de Kwaremont, één primaire knop "Stuur naar je toestel", 3 alternatieven, Rust, het weekdoel (240 van 280–380 kasseien), geen "Stappen" en geen "Langer dan 2 uur?" · E2E ×4
- AC2 Given het profiel, When ik op het tweede blok tik, Then toont de strook "Blok 2 van 7 · 10 min · 220–235 W · sweetspot" met Z4; de pijltjestoets gaat naar blok 3 · E2E ×4 + unit
- AC3 Given `?min=30`, When ik 2× korter tik, Then 20 min en de sleutelsessie schuift door; pijltje → 25 min; lang indrukken op + brengt de duur boven 120 min · E2E ×4 + unit
- AC4 Given `?min=150`, Then hero Lange rit, 1 alternatief (Duur), + geeft 165 min · E2E ×4 + unit
- AC5 Given Blauw uur, When ik + tik, Then schuift het einde van de lijn op en is het getal 70 (bugfix r3) · E2E
- AC6 Given Week, Then de blokkenstrook met "je bent hier" en per blok 1 zin, 7 dagen met Rust, een geweigerde wissel (do ↔ wo) met uitleg, een toegelaten wissel (do ↔ vr), "Vervang" opent de bibliotheek van 40 trainingen, een link "Plan aanpassen" en één knop "Pas je week aan" · E2E ×4 + unit
- AC7 Given Plan aanpassen, Then Doelen, Uren per week, Ambitie, Start en lengte · E2E ×4
- AC8 Given Voortgang, Then de 3 vermogens met doel, één tijdlijn (≥ 220 px hoog, volle breedte) met blokken, 5 PR-momenten, A- en B-doel, trainingsbasis, vermoeidheid, frisheid als staven, de frisheidsband op de doeldag; vegen of tikken leest een dag; het spinnenweb toont per as je record en de datum; "Voor je doel" · E2E ×4 + unit
- AC9 Given elk concept, Then één signatuur-microinteractie ≤ 300 ms, 0 ms bij "minder beweging" · E2E ×4
- AC10 Given de tokens, Then elk tekstpaar ≥ 4,5:1, elke vorm (ook de 6 zones op achtergrond en kaart) ≥ 3:1 in light en dark, de zones volgen de conventie, fonts SIL OFL, alleen tokens in de code · unit + lint
- AC11 Given alle schermen, Then tapdoelen ≥ 44 px en geen verboden woorden · E2E
- AC12 Screenshot-lus: 390 px, light + dark, minstens 2 verbeterrondes op Voortgang · handmatig (verslag in de PR)

## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1–AC9, AC11 | E2E | `/s0/<concept>/<scherm>` | zie AC | ja (`web/tests/e2e.test.mjs`) |
| AC2–AC4, AC6, AC8 | unit | `model.ts` | blokken, duurstappen, wissels, tijdas | ja (`web/tests/model.test.mjs`) |
| AC10 | unit + lint | `docs/design-system.md` | ratio's, tinten, OFL | ja (`tokens.test.mjs`, `check-raw-values.mjs`) |
| AC12 | handmatig | screenshots | 2 rondes gedaan | nee |

## Succes
- Leading: Gertjan kiest binnen één feedbackronde een concept (of een mix) voor Figma.

## AI-niveau en kost
Geen AI (niveau 0). Infra: Vercel Hobby, €0.

## Data en events
Geen. Alle data is voorbeelddata in `web/app/s0/model.ts`.

## Doelgroep-check (`eddy-merk`)
PAST MITS: tijd blijft de eerste keuze en rust telt overal als keuze, maar Voortgang is dichter geworden. Daarom zit de diepte één tik verder (tijdlijn lezen door te vegen, record per as) en blijft Vandaag actie, Voortgang analyse.

## Aannames
- **Voorbeeldplan:** het plan loopt van 14 december tot 3 april: Basis, Herstelweek, Opbouw, Herstelweek, Opbouw, Specifiek, Taper, Doel. Vandaag valt in "Opbouw, week 2 van 2" (was "Opbouwblok, week 2 van 4") zodat de strook ook Specifiek toont. Het B-doel is een fictieve "Clubklassieker, 110 km" op 20 maart (geen echt evenement).
- **Sweetspot op 91%** (was 90%) valt in Z4 geel, zoals de r4-strook ("230–245 W · sweetspot"). Daardoor is Sweetspot 60 min nu 56 kasseien (was 55).
- **De tijdlijn op Voortgang heeft een gebroken as:** de 12 weken achter je krijgen 56% van de breedte, de 25 dagen naar je doel 44%. Daar zitten de beslissingen (taper, B- en A-doel).
- **Het spinnenweb is per as geschaald op je doel** (doel = regelmatige zeshoek) en versterkt het verschil, zodat 5% zichtbaar wordt. Ringen op −10% en +10%.
- **De balk per vermogen loopt van je begin van het seizoen tot je doel**, want "nu / doel" alleen geeft overal ± 95%.
- **Clubmakker Z5 is amber** (#C26100), zodat het niet samenvalt met het signaaloranje. Z4 geel is in light een oker (3:1 op wit haalt fel geel niet).
- **Kalender en Zacht krijgen eigen letters** (Instrument Sans + DM Mono; Fraunces + Figtree, alle OFL) en eigen tokens. Rugnummer staat in het archief van `design-system.md`.
- "Je bent uitgerust" staat in de voorbeelddata; de tijdlijn toont vandaag frisheid +2 (neutraal, frisheid = gisteren trainingsbasis min vermoeidheid). De mock-simulatie heeft een mini-taper voor het B-doel en een taper die op de doeldag in de frisheidsband (+5 tot +20) eindigt.

## Niet in deze slice
- Figma (pas na Gertjans keuze), de detailschermen van Plan aanpassen, de echte engine, ADR's voor D1–D6 (aparte docs-PR), de eddy-training-skill.
