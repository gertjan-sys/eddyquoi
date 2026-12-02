# Fysiologisch kader (domeinregels voor de engine)

> **Status:** dit is een startkader voor de trainingsregels. Elke regel heeft een **betrouwbaarheidslabel**:
> - **[C]** consensus / goed onderbouwd
> - **[P]** gangbare praktijk in coaching en tools
> - **[H]** hypothese of eigen keuze, te testen
>
> Alle drempels staan in config (`planner/config.yaml`), niet hardcoded.
>
> **Versie 3.0 (02/12/2026):** ETM v3 (ADR-017, aanvaard voor dogfooden) en designronde 4 (ADR-015, D1–D2). Uitwerking en onderbouwing: `docs/specs/methodology-v3.md` (v0.4), `docs/research/07_methodiek_v3.md`, AI-reviews in `07c` en `07d`. Gewijzigde secties dragen een kader "v3.0" met wat ze vervangen. **Vóór een publieke lancering beoordelen een externe fysioloog en sportarts §12ter en de punten in spec §10** (ADR-017).
>
> **Versie 2.1 (01/12/2026):** aangepast na de designfeedback ronde 1 (ADR-010, ADR-011). Gewijzigde regels dragen de vermelding "(v2.1, ADR-0xx)" naast hun label; wat ze vervangen, staat erbij. Bron: `docs/design/B-mvp-design-requirements-r2.md`. Eddy geeft geen medisch advies. Er komt een gezondheidsdisclaimer en een "bij twijfel: arts"-melding bij onboarding. (v3.0: vervangen door de screening van §12ter.)

## 1. Kernmetrics (deterministisch, `metrics`-module)
| Metric | Definitie | Label |
|---|---|---|
| **NP** (Normalized Power) | 30-s voortschrijdend gemiddelde van het vermogen → elk punt tot de 4e macht → gemiddelde → 4e-machtswortel | [C] |
| **IF** | NP / FTP | [C] |
| **TSS** | (duur_s × NP × IF) / (FTP × 3600) × 100 | [C] |
| **hrTSS / TRIMP** | Belasting op basis van hartslag als er geen vermogen is (Banister-TRIMP of tijd in HR-zones × gewicht) | [P] |
| **CTL** (fitness) | Exponentieel gewogen gemiddelde van de dagelijkse TSS met tijdsconstante 42 d: `CTL_t = CTL_{t-1} + (TSS_t − CTL_{t-1})/42` | [P] |
| **ATL** (vermoeidheid) | Idem met 7 d | [P] |
| **TSB** (vorm) | CTL_{gisteren} − ATL_{gisteren} | [P] |
| **Ramp rate** | De stijging van CTL per week | [P] |
| **Power-duration curve** | Het maximale gemiddelde vermogen per duur (1 s … 5 h), per periode | [C] |
| **CP / W′** | 2-parametermodel `P(t) = W′/t + CP`, gefit op maximale inspanningen van ±3–20 min. **eFTP = 0,96 × CP**, met kwaliteitsregels (§9). | [C] model · [H] factor (v3.0, ADR-017; vervangt "eFTP ≈ CP, of een andere conventie") |
| **Decoupling (Pw:HR)** | Het verschil in de vermogen/hartslag-verhouding tussen de 1e en de 2e helft van een duurrit. < 5% = goede aerobe basis. | [P] |
| **Efficiency factor** | NP / gemiddelde HR bij duurritten | [P] |

**Validatie:** een golden-testset van minstens 10 eigen FIT-bestanden met de waarden die Intervals.icu geeft voor NP, TSS en de piekwaarden. Toegestane afwijking ≤ 2%, of het verschil verklaard in een ADR (bv. een andere manier van omgaan met nul-waarden of gaten in de data).

## 2. Zones en telwijze
> **v3.0 (02/12/2026, ADR-017):** drempel telt als midden, één grens voor hoog (100% FTP), een vaste telwijze en het begrip "stevige dag". Vorige versie: Z1 < 75–80% FTP, Z3 > 100–105% FTP, drempel telde als hoog, "intensieve dag = Z3-dag".

### 2.1 Twee systemen, twee namen
- **Coggan-zones C1–C7** (op FTP), voor de workoutdefinities: C1 Actief herstel < 55% · C2 Duur 56–75% · C3 Tempo 76–90% · C4 Drempel 91–105% · C5 VO2max 106–120% · C6 Anaeroob 121–150% · C7 Neuromusculair. [P]
- **3-zonemodel laag / midden / hoog**, voor de intensiteitsverdeling (`planner/config.yaml: zones`): [P] grenzen · [H] keuzes

| 3-zone | Grenzen (default) | Coggan | Label |
|---|---|---|---|
| **Laag** | < 75% FTP (configureerbaar 70–80%) | C1–C2 | [P] · [H] keuze 75% |
| **Midden** | 75–100% FTP (tempo, sweetspot, drempel) | C3 + C4 tot 100% | [P] |
| **Hoog** | > 100% FTP | C4 boven 100% + C5–C7 | [P] (FTP ≈ MLSS met ± 9% individuele fout, Borszcz 2019; CP ligt doorgaans boven het maximale metabole evenwicht, Jones et al. 2019) |

- **Eén grens voor hoog:** overal (VO2-dosis, guardrails, telwijze, stevige dagen) betekent "hoog" **tijd boven 100% FTP**. De Coggan-grens C4/C5 (105%) telt niet. [H]
- **HR-zones** uit LTHR, als alternatief zonder powermeter (§12ter). [P]

### 2.2 Telwijze (tijd in zone)
| Situatie | Hoe tellen | Label |
|---|---|---|
| **Gestructureerde Eddy-training** (≥ 80% van de structuur uitgevoerd) | de werkintervallen tellen in hun **bedoelde** zone (niet seconde per seconde); overschieten tot 5% boven een midden-interval blijft midden. Over-unders (95/105) = midden; VO2 4×8 aan 102–105% = hoog. Opwarming, herstel en cooldown tellen in hun eigen zone. | [H] |
| **Vrije rit** (buiten, woon-werk) | 30-s voortschrijdend gemiddeld vermogen, nullen uitgesloten; **hoog** = stukken van ≥ 60 s aaneengesloten > 100% FTP, of ≥ 20 s > 120% FTP; kortere pieken = midden | [H] (toetsen op de golden set) |
| **Zonder vermogen** (HR-modus) | per sessie-doelzone + sessie-RPE, niet op tijd in HR-zone | [P] (Foster et al. 2001) |

- **Sessie-doelzone:** Tempo/Sweetspot/Drempel = midden · VO2max/Kort & explosief = hoog · Herstel/Duur = laag · Lange rit = laag, of midden/hoog volgens het doelblok. [H]

### 2.3 Stevige dagen
- **Stevige dag:** een dag met een midden- of hoog-sleutelsessie, een PR-moment, een lange rit met een doelblok (≥ 20 min midden of ≥ 5 min hoog), of een vrije rit met IF ≥ 0,85. Een dag met meer dan één training telt als één dag. [H] (vervangt "intensieve dag = Z3")
- **Max per week:** Starter 2 · Recreant 2 · Gedreven 3 · Gevorderd 3 · Atleet 4, altijd ≤ het aantal sessies − 1. [H]
- **Op rij:** Starter en Recreant **nooit 2 op rij** (≥ 48 u ertussen); Gedreven en hoger **max 2 op rij**. [H] (`planner/config.yaml: hard_days`)
- **Voorrang als het niet past:** (1) een PR-moment **vervangt** de sleutelsessie van dezelfde soort, nooit erbij · (2) het doelblok van de lange rit vervalt eerst · (3) een stevige vrije rit telt achteraf en schuift de volgende sleutelsessie op. [H]

## 3. Eddy Training Methodology v3 (ETM v3): intensiteitsverdeling
> **v3.0 (02/12/2026, ADR-017, aanvaard voor dogfooden):** geen vaste verdeling meer. De mix hangt af van het **segment** (§5ter), de **fase** (§4) en de **doelcategorie** (§6). Uitgewerkt en onderbouwd in `docs/specs/methodology-v3.md` (v0.4) en `docs/research/07_methodiek_v3.md`. Vorige versie (v2.1): één ETM ± 70/10/20 in **sessies**, base 75/15/10, build 70/10/20, met hoog ≤ 10% in tijd als grens; "veel hoog (±20%)".

**Principes** [P] voor piramidaal bij recreanten (Rosenblat et al. 2025, subgroep; Oliveira et al. 2024) · [H] voor de getallen:
1. **Piramidaal in tijd voor alle segmenten** (veel laag, dan midden, weinig hoog); weinig uren krijgen relatief meer midden.
2. **Plannen in sessies, meten en begrenzen in tijd** (telwijze §2.2).
3. **Drempel is midden;** hoog begint bij 100% FTP.
4. **Een korte VO2-prikkel vanaf week 1**, begrensd in minuten én % van de weektijd (§3.2).
5. **Duurvermogen is de derde as** (§12).
6. **De ambitie schaalt het aantal sleutelsessies, niet het model:** Onderhouden = 1 sleutelsessie (wisselend midden/hoog) · Beter worden = de tabel · Beter dan ooit = de tabel + een doelblok in de lange rit in elke fase (binnen de max stevige dagen). [H]

### 3.1 Defaults per segment (Beter worden, fase Opbouw)
De tijdbanden zijn afgeleid uit de geplande sessies op het midden van de urenband. Parameters in `planner/config.yaml: distribution_by_segment`. [H]

| Segment | Model | Sessies/wk | Sleutelsessies | Tijd laag / midden / hoog | Lange rit | Label |
|---|---|---|---|---|---|---|
| **Starter** (< 3 u) | piramidaal, midden-accent | 2–3 | 1 midden (+ sprintjes in een duurrit) | 65–80 / 15–30 / ≤ 4% | 60–90 min, laag | [H] |
| **Recreant** (3–6 u) | piramidaal | 3–5 | 1 midden + 1 hoog | 70–80 / 15–25 / ≤ 6% | 1,5–2,5 u, laag (doelblok pas in Specifiek) | [P] model · [H] getallen |
| **Gedreven** (6–10 u) | piramidaal | 4–6 | 1 midden + 1 hoog + om de week een doelblok in de lange rit | 75–82 / 13–20 / ≤ 5% | 2–3,5 u; doelblok om de week (2×8 → 2×15 min), anders volledig laag en 15–30 min langer | [P] model · [H] getallen |
| **Gevorderd** (10–15 u) | piramidaal | 5–8 | 2–3 | 78–85 / 10–16 / 3–6% | 3–4 u | [P]/[H] |
| **Atleet** (15–25 u) | piramidaal (Basis) → in sessies polariserend (Opbouw, Specifiek: 2 hoog + 1 midden); in tijd blijft midden > hoog | 7–12 | 3 | 82–88 / 6–12 / 4–7% | 4–5 u, back-to-back | [P] richting (Seiler & Kjerland 2006; Stöggl & Sperlich 2015) · [H] getallen |

**Rekenvoorbeeld (Gedreven, 8 u = 480 min):** midden-sessie 2×20 = 40 · doelblok 2×15 = 30 · tempo-afsluiter 10 → midden ≈ 80 min = 17% · VO2 5×4 = 20 min → hoog ≈ 4%. [H]

**Harde guardrails (tijd)** (`planner/config.yaml: caps`): hoog ≤ 10% · midden ≤ 35% bij < 6 u/week, ≤ 25% bij 6–10 u, ≤ 20% bij > 10 u · midden + hoog ≤ 40%. Pas vanaf ≥ 120 min weektijd; daaronder tellen in sessies. [H]

### 3.2 Verschuiving per fase
**VO2-dosis** = de kleinste van de absolute minuten en het % van de weektijd, en begrenst alle hoog-tijd. De minutengrens geldt voor Starter, Recreant en Gedreven; bij Gevorderd en Atleet alleen het %. [H]

| Fase | Midden | Hoog (tijd > 100% FTP per week) | Lange rit | Label |
|---|---|---|---|---|
| **Basis** | 1× tempo/sweetspot (2×15–3×15 min) | 1 korte VO2- of neuromusculaire prikkel vanaf week 1, plafond **min(12 min, 4%)**, opbouwend: week 1–2 max 6 min, week 3–4 max 9, daarna 12. Vóór de veiligheidspoort (§12ter) alleen submaximale vormen (30/15 op ± 105–115%, 6×8–10 s krachtig, niet all-out) | laag, langer wordend; KH volgens duur (§7) | [P] prikkel (Milanović et al. 2015; Rønnestad et al. 2015) · [H] dosis |
| **Opbouw** | 1× drempel / over-unders | 1× VO2, max **min(20 min, 6%)** | Gedreven: om de week een doelblok | [P]/[H] |
| **Specifiek** | volgens de doelcategorie (§6) | volgens de doelcategorie, max **min(35 min, 8%)** | de meest doelgelijke sessie; lange-ritmomenten (§4) | [P]/[H] |
| **Herstelweek** | geen lange blokken | 1–2 korte prikkels; met een FTP-moment max 1 extra | korter, laag | [P] (Bosquet et al. 2007, extrapolatie) |
| **Taper** | kort, op doelvermogen; geen midden-blokken > 10 min in de laatste 5 d | korte openers | geen lange rit in de laatste 5–7 d | [C] taperprincipe · [P] voor recreanten · [H] 10 min |

- In Specifiek gaat de band van de doelcategorie (§6) voor die van het segment, binnen de harde guardrails en de midden-guardrail van het segment. [H]

### 3.3 Weekskelet van de drukke renner
> In de segmenten van §5ter is de kern-doelgroep Recreant (3–6 u) tot Gedreven (6–10 u). [H] (v2.1, ADR-011) · v3.0: de sleutelsessies en de lange rit volgen §3.1.
**Typische week** (het weekskelet dat het weekplan-moment voorstelt; alles verschuifbaar):

| Slot | Inhoud | ETM-zone (sessie-doel) | Opmerking | Label |
|---|---|---|---|---|
| 1–2× midweek **sleutelsessie** (typisch 45/60/75 min) | volgens het segment (§3.1): typisch 1× midden (tempo/sweetspot/drempel) + 1× hoog (VO2) | midden / hoog | Korte sessies op de hometrainer (ERG) zijn zeer efficiënt: hier zit de intensiteit. [P] Een training is **locatie-agnostisch**: geen apart binnen- of buitentype; binnen rijden = de training exporteren naar Zwift (`.zwo`) of Garmin/Wahoo (`.fit`), of via Intervals.icu naar het toestel sturen. [H] (v2.1, ADR-010; vervangt "hometrainer" als slottype) | [P] / [H] |
| **Woon-werk** (geen plan-item) | Wordt niet gepland, maar **achteraf herkend** | volgens de werkelijke intensiteit | Telt mee voor het volume, nooit als sleutelsessie, en wordt ingedeeld volgens de werkelijke intensiteit van de rit (zie "Woon-werk achteraf" hieronder). [H] (v2.1, ADR-010; vervangt "0–5× woon-werk, Z1" als slot in het weekskelet) | [H] |
| 1× **lange rit in het weekend** (duur per segment, §3.1) | De **anker-sessie**: duur, en volgens segment en fase een doelblok (bv. de laatste klimmen op tempo, 2×15 min sweetspot) en voedingsoefening | laag, of midden/hoog met een doelblok | De duur en het "doelgevoel" van de week | [P] |
| 1–2 rustdagen | Bewust ingepland, vaak vóór de lange rit | – | | [P] |

**Waarom dit bij ETM v3 past:** de midweek draagt de midden- en hoog-sleutelsessies, de lange rit draagt het duurvermogen; de stevige dagen blijven begrensd per segment (§2.3). Weinig uren betekent dat de intensiteit relatief belangrijker wordt, maar het herstel ook. [P] (v3.0; vervangt de uitleg bij ±70/10/20 in sessies)

**Aanpassingen voor deze doelgroep** (defaults; configureerbaar):
- **Bredere toleranties:** het 7 d-volume ±20% (in plaats van ±15%) en het 28 d-volume ±12%. Een drukke week is "normaal", geen afwijking. [H]
- **Werkstress telt:** de snelle actie "Drukke week" verlaagt het budget met 15–25% zonder schuldgevoel, en de samenstelling (1 sleutelsessie) blijft waar mogelijk behouden. [H] (v2.1, ADR-010: de check-in, waarin stress zwaarder meewoog, vervalt)
- **Export is first-class:** elke training is exporteerbaar (`.zwo`, `.fit`, of via Intervals.icu naar het toestel), vanop Vandaag en vanop het workoutdetail. Er zijn geen aparte indoorvarianten meer: de duur schaalt van 10 tot 120 min (§10). [H] (v2.1, ADR-010; vervangt "Indoor is first-class: elke sleutelsessie heeft een indoorvariant van 45/60/75 min")
- **Woon-werk achteraf** (v2.1, ADR-010), parameters in `planner/config.yaml: commute`:
  - Herkenning: een rit waarvan start en einde binnen `commute.match_radius_m` (default 300 m) van de opgegeven thuis- en werklocatie liggen. [H]
  - Indeling volgens de **werkelijke** intensiteit van de rit (IF): < 0,55 → Herstel, 0,55–0,75 → Duur, daarboven → de categorie met de best passende zone (bv. Tempo). De TSS telt volledig mee in het weekdoel en in CTL/ATL. [H] (de zonegrenzen zelf: §2, [P]); de tijd telt volgens de telwijze voor vrije ritten (§2.2).
  - Een woon-werkrit met IF ≥ 0,85 telt als **stevige dag** voor de guardrails (§2.3, §11), maar nooit als sleutelsessie. [H] (v3.0; vervangt "intensieve dag")
- **Doelen versus lange ritten van ≤ 70 km:** voor een cyclo van ±100 km of meer, of een bergdoel, signaleert de haalbaarheidscheck het gat ("je langste rit is 70 km, je doel is 140 km") en stelt hij voor [P]:
  - 2–3 lange-ritmomenten (90–120 km) op week −6 tot −3 vóór het A-doel (§4), als de agenda het toelaat; de haalbaarheidsregel voor lange doelen staat in §6.3.
  - De lange rit "zwaarder maken" in plaats van langer: tempo- of sweetspotblokken en klimmen op doelvermogen.
  - Voeding oefenen tijdens elke lange rit.
  - Pacing op de doeldag zelf conservatiever plannen.
- **Proactieve nudges** (zie `docs/PRODUCT.md` §3.1): deterministisch en gelimiteerd (max 2–3 per week). Ze baseren zich op het weekskelet, de openstaande samenstelling en de rustdagen. Bijvoorbeeld: als de sleutelsessie op donderdag nog open staat en zaterdag de lange rit is, raadt Eddy aan ze vandaag of uiterlijk donderdag te doen, en niet op vrijdag.

**Engine-regel:** de budget-engine kiest de opties zodat de **tijdverdeling over 7 en 28 dagen** binnen de band van segment × fase (× doelcategorie in Specifiek) valt (tolerantie ±5 procentpunt), binnen de guardrails van §3.1. De verdeling wordt *gemeten* op de uitgevoerde ritten met de telwijze van §2.2, niet alleen op de planning. [H] (v3.0; vervangt "de ETM-band van de fase")

## 4. Periodisering
> **v3.0 (ADR-017):** fasen Basis · Opbouw · Specifiek · Taper, programma's van 12/16/20 weken, 3:1 als default. Vorige versie: base/build/specialiteit met een aparte fase "Herstel/transitie" en een microcyclus "2:1 of 3:1".

**Fases** (achterwaarts gepland vanaf het A-doel) [P] structuur (Bompa & Buzzichelli 2019; Issurin 2010) · [H] lengtes:
1. **Basis:** aerobe opbouw, 1 midden-sessie, een korte VO2-prikkel vanaf week 1 (§3.2).
2. **Opbouw:** drempel en VO2.
3. **Specifiek:** volgens de doelcategorie (§6); de workouts lijken het meest op het doel.
4. **Taper** → **doel**.
- **Na een A-doel:** 1–2 weken herstel (los rijden, geen sleutelsessies) vóór week 1 van het volgende programma. Dat vervangt de aparte fase "Herstel/transitie". [P]/[H]

| Programma | Basis | Opbouw | Specifiek | Taper |
|---|---|---|---|---|
| 12 wk | 4 (3+1) | 4 (3+1) | 3 (of 2 bij een taper van 2 wk) | 1 (of 2) |
| 16 wk | 4 (3+1) | 8 (2× 3+1) | 3 (of 2) | 1 (of 2) |
| 20 wk | 8 (2× 3+1) | 8 (2× 3+1) | 3 (of 2) | 1 (of 2) |
| > 20 wk | extra blokken van 4 wk Basis/Opbouw | | | |

- **Lange-ritmomenten:** 2–3× 90–120 km op week −6 tot −3 vóór het A-doel, ongeacht de fase, nooit in een herstelweek. Lange cols / gran fondo ≥ 5 u: Eddy raadt ≥ 16 weken aan. [H]
- **Zonder doel** ("Fitter worden"): rollende blokken van 4 wk Basis/Opbouw; elke 3e blok een drempelblok. [H]
- **Segmentwissel** midden in een blok: pas bij het begin van het volgende blok. [H]

**Herstelritme** (`planner/config.yaml: recovery`):
- **3:1 is de default** voor alle segmenten. [P]
- **2:1 is een voorstel** (nooit automatisch) als R2 of R3 (§8) ≥ 2× in het lopende blok afging terwijl de belasting volgens plan was, of op vraag van de renner. Niet op leeftijd alleen, niet op "Drukke week". Bij 2:1 worden de blokken 3 weken (2+1). [H]
- **Uitzondering bij de onboarding:** ≥ 55 jaar én Starter, of terugkeer na > 3 maanden stilstand: de keuze "3:1 of 2:1" met 2:1 voorgeselecteerd. [H]
- **Herstelweek:** −30–50% van de weekpunten van de vorige belastingsweek (default −40%), frequentie zoveel mogelijk behouden, 1–2 korte prikkels, FTP-moment op dag 6–7 (§9). [P]

**Ramp rate-limiet:** de toegelaten ramp hangt af van segment × ambitie (§5ter). De **absolute bovengrens** blijft 8 CTL per week; daarboven volgt altijd een uitleg en een waarschuwing. [P] voor de bovengrens · [H] voor de tabel per segment (v2.1, ADR-011)

**Startsituatie:** als er weinig data is (< 6 weken historiek), schat de engine de CTL conservatief. eFTP komt dan uit CP uit ritten of een submaximale schatting met het label "voorlopig" (§9); geen maximale poging vóór de veiligheidspoort (§12ter). [H] (v3.0; vervangt "een kalibratieweek met 1 poging")

## 5. Doelen: A/B/C, tapering en herstel
| Prioriteit | Taper | Belasting rondom | Herstel na | Label |
|---|---|---|---|---|
| **A** | 7–14 d: doel < 3 u → 7 d · 3–5 u → 7–10 d · ≥ 5 u of lange cols → 10–14 d; hogere belasting vooraf → de lange kant (v3.0; Bosquet et al. 2007, Wang et al. 2023). Het volume daalt geleidelijk met ±40–60%, de intensiteit (korte, scherpe prikkels) en de frequentie blijven behouden. | De plan-ruggengraat is erop gericht. Doel-TSB op de dag zelf: licht positief (bv. +5 tot +20). | 1–2 wk licht, vóór het volgende programma (§4; v3.0, vervangt "3–7 d licht") | [C] voor de taperprincipes, [P] voor de TSB-band |
| **B** | 2–4 d mini-taper | Het plan wijkt beperkt af | 2–4 d | [P] |
| **C** | Geen taper (hoogstens een rustdag vooraf) | Telt als een zware trainingsdag of key-workout | 1–2 d | [P] |

**Meerdere doelen:**
- Een A-doel heeft altijd voorrang.
- Een B-doel binnen 3 weken vóór een A-doel wordt automatisch gedegradeerd naar C, met uitleg. [H]

## 5bis. Budget-engine (volume + samenstelling) en keuzemenu
**Budget per fase.** De planner rekent achterwaarts vanaf het doel een **CTL-traject** uit (start-CTL → doel-CTL op de doeldatum, binnen de ramp rate van het ambitieprofiel). Daaruit volgt per dag een *verwacht* TSS-niveau. Het budget is de som daarvan over de vensters:

| Venster | Wat | Tolerantie (default, configureerbaar) | Label |
|---|---|---|---|
| Voortschrijdend 7 d | Volume (TSS) | ±20% (doelgroep "drukke renner") | [H] |
| Voortschrijdend 28 d | Volume (TSS) | ±12% | [H] |
| 7 d | Samenstelling: # sleutelsessies van het juiste type (segment, fase en doelcategorie, §3, §6) | volgens §3.1; taper 1 kort | [P]/[H] |
| 7 d | Max. # stevige dagen (§2.3) | per segment 2–4 | [H] (v3.0; vervangt "intensieve dagen (Z3) 2–3") |
| 7 d | Tijd in midden en hoog | de guardrails van §3.1 | [H] (v3.0) |

**Inhaalregels (het "eerlijk"-mechanisme):**
- **I1 Inhaalplafond:** een volumetekort in het 28 d-venster wordt gespreid over max. 2–3 weken. De extra belasting per week is ≤ 50% van het tekort en de ramp rate-limiet blijft gelden. [H]
- **I2 Geen tegoed:** een volumeoverschot schuift niet door. Het verlaagt alleen het budget van de komende 2–3 dagen (vermoeidheid). [P]
- **I3 Samenstelling gaat voor volume:** als het menu moet kiezen, krijgt de openstaande sleutelsessie voorrang op extra volume, mits de TSB het toelaat. [P] (v2.1, ADR-010: "de check-in en" geschrapt)
- **I4 Gemiste sleutelsessies stapelen niet:** max. 1 sleutelsessie "overgedragen" naar het volgende 7 d-venster. De rest vervalt, met uitleg. [P]
- **I5 Taper = weinig keuze:** in de taper toont het menu 1 aanbevolen optie + rust (de sturing is belangrijker dan de vrijheid). [C] voor het taperprincipe, [H] voor de UX-keuze.

**Keuzemenu-generator (deterministisch):**
1. Een kandidatenlijst uit de workoutbibliotheek, gefilterd op de fase, de **gekozen duur** (de duurkiezer, 10–120 min + "Langer…", default = de geplande duur van die dag), de minimumduur per type (§10), de ETM-verdeling van de fase en de veiligheidsgrenzen (§11). [H] (v2.1, ADR-010; vervangt "de beschikbare tijd vandaag")
2. Per kandidaat het effect op het 7 d/28 d-volume en op de samenstelling.
3. Een score per kandidaat: dicht het de grootste budgetkloof? Past het bij de TSB? Er is een straf voor 2 stevige dagen op rij (voor Starter en Recreant: uitgesloten). [H] (v2.1, ADR-010; v3.0: stevige dagen)
4. Selecteer **1 aanbevolen training** + max. 4 alternatieven, elk uit een andere categorie (§10) en **allemaal op de gekozen duur**, plus Rust. Een sleutelsessie is een badge ⭐ op een categorie, geen eigen categorie. [H] (v2.1, ADR-010; vervangt "max. 1 per categorie (⭐ sleutel, 🚴 duur, ⏱ kort, 😴 rust), toon er 2–4")
5. Een uitleg-sjabloon per optie, gekoppeld aan de week en het doel ("Kies je dit, dan staat er deze week nog 1 klimblok open"). Elke aanbevolen training krijgt 2 regels: waarom vandaag (week + belasting) en wat het doet voor je doel. Een **positieve frisheidszin** mag ("Je bent uitgerust: vandaag kan er iets stevigs bij."); nooit een TSB-getal, slaap- of rusthartslagwaarden of een negatief oordeel over het lichaam. [H] (v2.1, ADR-010; v3.0, ADR-015 D1)

**Te loggen:** de getoonde opties, de gekozen optie, de context (TSB, dag, gekozen duur, actieve snelle actie). [H] (v2.1, ADR-010: check-in vervangen door gekozen duur en snelle actie) Dat is de dataset voor een later voorkeursmodel (niveau 1).

## 5ter. Ambitieprofielen, segmenten en haalbaarheid
> **v2.1 (01/12/2026, ADR-010 + ADR-011):** 3 profielen in plaats van 4 ("Uitrijden / genieten" vervalt), de ramp hangt af van segment × ambitie, en te weinig tijd wordt deels gecompenseerd. Vorige versie: één tabel met 4 profielen en een vaste max ramp per profiel (Onderhouden 2 · Beter worden 4 · Beter dan ooit 5–6 · Uitrijden 3).

### Ambitieprofielen (3)
| Profiel | Wat het betekent (UI) | Doel-CTL-verandering tot de doeldatum | Focus van de sleutelsessies | Aandeel sleutelsessies | Herstelratio | Label |
|---|---|---|---|---|---|---|
| **Onderhouden** | "Houd je niveau vast met zo weinig mogelijk tijd." | ±0 (houd de huidige CTL ±10%) | gevarieerd | laag (1/week) | 3:1 of vrije week | [H] |
| **Beter worden** | "Hoger drempelvermogen: je kan langer harder." | +10–20% | **FTP:** sweetspot, drempel, VO2 | middel | 3:1 | [H] (v2.1, ADR-010: focus FTP expliciet) |
| **Beter dan ooit** | "Hoger drempelvermogen én langer sterk blijven op het einde van een lange rit." | richting of boven de hoogste CTL van 12 maanden, binnen de veiligheid | **FTP + duurvermogen:** zoals Beter worden, plus lange ritten met een doelblok op het einde | hoog | 3:1 (2:1 als voorstel, §4) | [H] (v2.1, ADR-010; v3.0: herstelratio volgens §4) |

- Zonder doel ("Later kiezen" of "Gewoon fitter worden"): default **Onderhouden**, met rollende blokken van 4 weken. Met een doel maar zonder gekozen ambitie: default **Beter worden**. [H] (v2.1, ADR-010)
- "Beter dan ooit" vereist ≥ 3 maanden historiek. Zonder historiek: een kalibratieperiode van 4 weken. [H]

### Segmenten (5)
Het segment is een interne parameter (nooit getoond). Het zet de defaults voor uren, sessies en ramp. Parameters in `planner/config.yaml: segments`. Alle grenzen [H] (v2.1, ADR-011, bron: requirements §2.4).

| Segment | Uren/week nu | CTL nu (indicatief) | Defaults die het segment zet | Label |
|---|---|---|---|---|
| **Starter** | < 3 | < 25 | 2–3 sessies, max 2 stevige dagen, nooit 2 op rij | [H] |
| **Recreant** | 3–6 | 25–45 | 3–5 sessies, max 2 stevige dagen, nooit 2 op rij | [H] |
| **Gedreven** (kern-doelgroep) | 6–10 | 45–70 | 4–6 sessies, max 3 stevige dagen | [H] |
| **Gevorderd** | 10–15 | 70–100 | 5–8 sessies, max 3 stevige dagen | [H] |
| **Atleet** | 15–25 | > 100 | 7–12 sessies, max 4 stevige dagen, dubbele dagen | [H] |

> v3.0 (ADR-017): "stevig" volgt de nieuwe definitie (§2.3, ook midden en een lange rit met doelblok); vorige versie: Starter 0–1 · Recreant 1 · Gedreven 2 · Gevorderd 2–3 · Atleet 3. Meer dan 25 u/week valt buiten de doelgroep: Eddy plant als Atleet met het plafond van 25 u en zegt eerlijk dat een coach beter past. [H]

- **Bepaling:** uit de historiek (gemiddelde uren/week en CTL over de laatste 12 weken; uren 6 = de ondergrens van Gedreven, de ondergrens hoort bij het hogere segment). Wijzen uren en CTL naar een ander segment, dan geldt het **lagere** segment (veiligheid gaat voor ambitie). [H]
- **Zonder historiek:** één vraag in Afstemmen, "Hoeveel train je nu gemiddeld per week?", met 5 knoppen (één per segment). [H]

### Ramp rate per segment × ambitie (CTL/week)
Parameters in `planner/config.yaml: ramp_by_segment`. Het CTL-traject plant op de **ondergrens**; de bovengrens is de limiet die de haalbaarheidscheck mag gebruiken (bv. bij een latere start). De absolute bovengrens van 8 (§4) geldt altijd. [H] (v2.1, ADR-011)

| Segment | Onderhouden | Beter worden | Beter dan ooit | Label |
|---|---|---|---|---|
| Starter | ≤ 2 | 1–2 | 2 | [H] |
| Recreant | ≤ 2 | **2–3** | 3–4 | [H] |
| Gedreven | ≤ 2 | **2–3** | 3–5 | [H] |
| Gevorderd | ≤ 2 | 3–4 | 4–6 | [H] |
| Atleet | ≤ 2 | 3–5 | 5–6 | [H] |

**Waarom "Beter worden" voor Recreant/Gedreven op 2–3 en niet op 4** (rekenvoorbeeld requirements §2.4, CTL 45):
- Steady state: CTL ≈ de gemiddelde dagelijkse TSS, dus weekpunten ≈ 7 × CTL. [C] (rekenkundig gevolg van de CTL-definitie in §1)
- Om CTL met x per week te laten stijgen, moet je gemiddeld 6·x TSS per dag bóven je huidige CTL zitten (42 d / 7 d = 6). [C] (idem)
- TSS per uur = 100 × IF² (uit de TSS-formule in §1). [C] Bij een gemiddelde IF van ± 0,72 voor de ETM-mix van een drukke renner is dat ± 52 per uur. [H] (de gemiddelde IF)
- Gevolg: ramp 4 vraagt ± 485 punten/week ≈ 9,3 u; ramp 2 vraagt ± 400 punten/week ≈ 7,7 u. Ramp 4 vraagt dus meer dan een Recreant (3–6 u) of de onderkant van Gedreven (6–10 u) heeft; ramp 2 past bij Gedreven. [H] (de conclusie hangt aan de gemiddelde IF)

### Haalbaarheidscheck en gedeeltelijke compensatie
1. **Benodigde uren** = benodigde weekpunten / (100 × IF_basis²), met IF_basis uit `planner/config.yaml: feasibility.base_if`, **per segment herberekend uit de geplande mix van §3.1** (tot die herberekening: default 0,72). [H] (v2.1, ADR-011; v3.0, ADR-017)
2. **Tekort** = benodigde uren − opgegeven uren. Geen tekort → **haalbaar**.
3. **Gedeeltelijke compensatie** (v2.1, ADR-011): bij een tekort verhoogt de engine stap voor stap de intensiteit van de weekmix (langere midden-blokken in de sessies, daarna een extra sleutelsessie). Hij **stopt aan de eerste grens die raakt**: [H]
   - de stevige dagen per segment en op rij (§2.3, §11)
   - hoog ≤ 10%, midden ≤ 35/25/20% volgens de uren, midden + hoog ≤ 40% en de VO2-dosis van de fase (§3.1, §3.2) (v3.0, ADR-017; vervangt "max 3 Z3-sessies, Z3-tijd ≤ ± 10%")
   - de gemiddelde IF van de week ≤ `feasibility.max_week_if` (default 0,80)
   - de compensatie dekt nooit meer dan `feasibility.max_compensation_share` (default 50%) van het tekort aan punten
   - volgorde: eerst langere midden-blokken in de geplande sessies, pas daarna een extra sleutelsessie
4. **Uitkomst** (de badge op Afstemmen en de feedback op het Weekplan): [H]
   - **haalbaar:** geen tekort
   - **krap:** er is een tekort, maar het **restgat na compensatie** is ≤ `feasibility.tight_gap_share` (default 10%) van de benodigde weekpunten ("We leggen iets meer intensiteit in je sessies.")
   - **niet haalbaar:** het restgat na compensatie is groter dan dat. De app toont 2–3 alternatieven (een andere ambitie, een latere datum, het doel als B) en "toch zo". Nooit verwijtend.
5. **Duurvermogen valt niet te compenseren.** Intensiteit levert meer punten per uur, maar niet het vermogen om een lange rit uit te rijden. Is de verwachte duur van het doel (§12bis) langer dan de langste rit van de laatste 6 weken, dan noemt de check dat apart en eerlijk, ook als de punten "haalbaar" zijn, met het advies uit §3.3 (lange-ritmomenten in de fase Specifiek, de lange rit zwaarder maken). [P] voor het advies (§3.1) · [H] voor de regel (v2.1, ADR-011)
6. Uren en sessies worden getoond naast wat de renner nu doet ("± 7 u/week, 2 stevige sessies · jij reed de laatste 12 weken ± 5 u/week"). [H] (v2.1, ADR-011)

## 6. Doelprofiel en doelcategorieën
> **v3.0 (ADR-017):** 4 doelcategorieën (klimprofiel × duur-modifier) met een eigen trainingsmix in Specifiek, en een haalbaarheidsregel voor lange doelen. Vorige versie: een mapping van profielkenmerken naar accenten.

Uit route en klimdetectie (`routes`) berekent de engine:
- de totale afstand, HM, de verwachte duur (via het paceplan) en de maximale aaneengesloten klimduur
- de **verdeling van de klimtijd**: < 5 min, 5–20 min, 20–45 min, > 45 min
- de moeilijkheid per beklimming, bv. de **FIETS-index**: `H² / (D × 10) + (T − 1000)/1000`, met H = hoogteverschil (m), D = afstand (m) en T = tophoogte (m). De laatste term geldt alleen als T > 1000. [P]

### 6.1 Toewijzing van de doelcategorie
De categorie wordt **voorgesteld** en is aanpasbaar door de renner (`goals/config.yaml: categories`). [H]

**Klimprofiel** (klimtijd op de eigen VAM, default 600 m/u, §12bis):
1. ≥ 1 beklimming met verwachte klimtijd ≥ 45 min, of ≥ 2 ≥ 30 min → **Lange cols / gran fondo**
2. anders: ≥ 60% van de klimtijd in klimmen < 5 min → **Korte hellingen / klassiekers**
3. anders (heuvels van 5–30 min, of vlak) → **Heuvelachtig**
4. geen doel → **Fitter worden**

**Duur-modifier:** verwachte duur ≥ 4 u → duurvermogen schuift 1 plaats op in de prioriteit; ≥ 6 u → duurvermogen staat eerst. [H]

**Controle met de voorbeelden** (golden tests in `goals`): Ronde-cyclo (korte hellingen, 5–7 u) → Korte hellingen, duurvermogen 1 plaats hoger · Luik-Bastenaken-Luik (klimmen van 10–25 min) → Heuvelachtig, duurvermogen hoger · Marmotte, Ötztaler, Maratona → Lange cols · een vlakke rit van 5 u → Heuvelachtig, duurvermogen hoger. [H]

### 6.2 Mix in de fase Specifiek (Gedreven; andere segmenten schalen mee met §3.1, binnen de midden-guardrail van hun segment)
Voor **Starter en Recreant** (max 2 stevige dagen) vervangt het doelblok van de lange rit in Specifiek de midweekse midden-sessie; de midweek houdt de hoog-sessie en duur. [H]
| Categorie | Midden-sessie | Hoog-sessie | Lange rit | Basisvolgorde vermogens | Tijd laag / midden / hoog | Label |
|---|---|---|---|---|---|---|
| **Korte hellingen / klassiekers** (Omloop, Ronde, In Flanders Fields, Brabantse Pijl) | over-unders | 30/15 s of 6–10 × 1 min | herhaalde aanzetten van 1–2 min in de laatste 90 min (= hoog) | explosiviteit = drempel > duur | 80–87 / 8–14 / 5–7% | [P] noden · [H] rest |
| **Heuvelachtig** (Luik-Bastenaken-Luik) | drempel 2×15–2×20 | 5×4 min of 4×8 min (Seiler et al. 2013) | klimmen op 90–100% FTP in het laatste derde | drempel > duur > explosiviteit | 77–83 / 13–20 / 3–5% | [P]/[H] |
| **Lange cols / gran fondo** (Marmotte, Étape, Ötztaler, Quebrantahuesos, Maratona) | sweetspot/tempo 2×20–3×30, deels lage cadans | 1× per 2 wk VO2 (onderhoud) | langste rit van het plan; tempo in het laatste uur; KH volgens §7 | duur > drempel > explosiviteit | 72–82 / 18–25 / 1–3% | [P] noden · [H] rest |
| **Fitter worden** | wisselend sweetspot/drempel | wisselend kort/lang VO2 | 1,5–3 u laag | drempel > explosiviteit = duur | 75–82 / 13–20 / 3–5% | [H] |

### 6.3 Haalbaarheid van lange doelen
Eddy noemt een doel **"niet verantwoord haalbaar"** als minstens één regel geldt; anders, bij een weektijd van 5–7 u of een start-CTL van 30–40 bij 16 weken, **"ambitieus"** (planbaar, met een waarschuwing en een alternatief zoals een kortere afstand). Alle getallen zijn config in `goals/config.yaml`. [H] (07d; geen onderzoek, te toetsen door een fysioloog of coach met gran-fondo-ervaring)
- verwachte duur > 10 u, of de verwachte duur haalt de tijdslimiet van het evenement niet bij het paceplan;
- < 12 weken tot het doel, of < 16 weken bij een start-CTL < 30;
- haalbare weektijd < 5 u (Lange cols) of < 4 u (Heuvelachtig met > 5 u verwachte duur);
- de langst haalbare rit vóór week −3 is < 60% van de verwachte doelduur.

## 7. Paceplan (`routes`/`goals`)
**Fysicamodel per segment** (50–200 m):

`P_benen × (1 − verlies_aandrijving) = m·g·v·(sin θ + Crr·cos θ) + ½·ρ·CdA·v_lucht²·v`

Defaults [P], allemaal configureerbaar per renner en fiets:
- Crr ≈ 0,004–0,005 (wegband)
- CdA ≈ 0,32–0,40 m² (toerhouding)
- ρ afhankelijk van de hoogte
- verlies ≈ 2–3%

**Vermogensstrategie** [H], als startpunt:
- Op de beklimmingen een %FTP afhankelijk van de duur van de klim en de totale ritduur, bv.:
  - lange col in een rit > 4 h: 75–85% FTP
  - korte helling: tot 100–110%, met een beperkt W′-budget
- Vlak: 60–70%.
- Afdalingen: snelheid begrensd door een veilige maximumsnelheid of bochtenparameters.
- Een **W′-balans** (Skiba-model) controleert dat het plan niet "leeg" loopt. [P]

**Output:** per segment het doelvermogen, de verwachte tijd en de cumulatieve tijd, plus een voedingsindicatie.
- **Voeding (doel én lange rit in training), volgens ritduur** (v3.0, ADR-017; vervangt "> 2,5 h ±60–90 g/u"): < 1 u niet nodig · 1–2,5 u 30–60 g/u · > 2,5 u tot 60 g/u; 75–90 g/u (glucose + fructose) alleen bij doelen > 4 u. **Darmtraining** vanaf doelen ≥ 3 u, opbouwend over ≥ 4–6 weken tot 60 g/u. Plus vocht volgens temperatuur. [P] (Jeukendrup 2014) · [H] grenzen. **Diabetes:** geen getallen, verwijzing naar arts of diëtist (§12ter). Algemene info, geen medisch of dieetadvies.

## 8. Dagelijkse adaptatie (`adapt`): regelset v0
De regels worden in volgorde geëvalueerd. Elke regel geeft een actie plus een **uitleg-sjabloon** (dat is de niveau-0-tekst; het LLM is optioneel om het natuurlijker te maken).

> **Sinds het budgetmodel (§5bis)** passen deze regels in de eerste plaats het **keuzemenu** en het **budget** aan, niet één vaste geplande workout. "Verschuiven" betekent dus: de sleutelsessie blijft in het budget openstaan en komt morgen terug in het menu. Waar hieronder "key-workout" staat, lees je "sleutelsessie-optie".

| # | Conditie | Actie | Label |
|---|---|---|---|
| R1 | Snelle actie **"Ziek"** (app, scherm Snelle acties; vanaf de beta ook het WhatsApp-woord "ziek") | Alle intensiteit eruit: het menu toont alleen Herstel en Rust, **minstens 48 u** vanaf de melding (§11) en zolang "Ziek" actief is. "Ziek" blijft actief tot de renner "Weer beter" meldt. Bij herstart: een terugbouw van 2–3 dagen. **Na koorts of een luchtweginfectie** (de renner geeft het aan bij "Ziek"): geen hoog en geen maximale inspanning tot ≥ 7 dagen zonder symptomen, daarna ± 1 week opbouwen (v3.0, §11). | [C] voor "geen intensiteit" en de terugbouw · [H] voor de inputbron, "Herstel toegestaan" en "actief tot 'Weer beter'" (v2.1, ADR-010; vervangt "check-in 'ziek' / koorts" en "rust tot een nieuwe check-in") |
| R2 | TSB < −30 (strikt; `adapt/config.yaml: r2_tsb_threshold`) | Sleutelsessie → Duur/Herstel: ze verschijnt niet in het menu. Het volume daalt met 30–50%. Herstel staat bovenaan de alternatieven. | [P] voor de actie · [H] voor het schrappen van "of 2 slechte check-ins op rij" (v2.1, ADR-010) |
| R3 | −30 ≤ TSB < `adapt/config.yaml: r3_tsb_threshold` (default −20) | De sleutelsessie is niet de aanbevolen training: uitstellen met 1 dag als de week dat toelaat, anders downgraden (bv. VO2 → tempo). Ze blijft wel kiesbaar in de alternatieven; de renner kiest zelf. | [P] voor de actie · [H] voor de TSB-drempel als input (v2.1, ADR-010; vervangt "slechte check-in (benen/slaap ≤ 2/5)") |
| R4 | Gemiste sessie (geen sessie of < 50% van de doel-TSS) | Is het een key-workout, dan verschuiven naar de eerstvolgende geschikte dag, max 1× per week, zonder 2 stevige dagen op rij (§2.3). Een duurrit niet inhalen, gewoon laten vallen. | [P] |
| R5 | Rit korter of lichter dan gepland (50–90%) | Markeren als "deels". Geen compensatie. Monitor de weekverdeling. | [P] |
| R6 | Rit zwaarder dan gepland (> 120% doel-TSS) | De volgende dag lichter als de TSB onder de drempel zakt | [P] |
| R7 | Nieuwe piekwaarde die de eFTP met > 3% verhoogt | Een FTP-update voorstellen (de gebruiker bevestigt) → zones en doel-TSS herrekenen | [P] |
| R8 | eFTP-data ouder dan 6 weken zonder maximale inspanning van 3–20 min | Geen extra poging: het eerstvolgende FTP-moment (§9) krijgt het label "aanbevolen" | [H] (v3.0, ADR-017; vervangt "een poging inplannen in de volgende onbelaste build-week") |
| R9 | Taperfase | Geen extra intensiteit toevoegen. Nooit inhalen. | [C] |
| R10 | Ramp rate boven de limiet | De volgende week afvlakken | [P] |

**R4 versus §11:** R4 verschuift een sleutelsessie nooit naar een dag die 2 stevige dagen op rij oplevert. Dat is bewust strenger dan de algemene grens van §11 (max 2 op rij): een verschoven sessie mag de week niet zwaarder maken dan gepland. [P] (v2.1: verduidelijking, de regel zelf is ongewijzigd)

**Input zonder check-in** (v2.1, ADR-010): de check-in vervalt. [H]
- R1 komt uit een expliciete melding van de renner (snelle actie "Ziek").
- R2 en R3 gebruiken frisheid (TSB) en, als ze er is, optionele wellness-data (slaap, rusthartslag uit Intervals.icu of Terra) **stil**: de engine rekent ermee, de UI toont ze niet.
- **Beperkte dag-analyse in de UI** (v3.0, ADR-015 D1; vervangt "geen dag-analyse"): de uitleg verwijst naar de week en het doel ("Je hebt deze week al 3 stevige ritten, dus vandaag rustig"). Een **positieve frisheidszin** mag ("Je bent uitgerust: vandaag kan er iets stevigs bij."). Nooit een TSB-getal, slaap- of rusthartslagwaarden, of een negatief oordeel over het lichaam ("je bent moe" blijft een week-formulering).
- De renner kan altijd zelf Herstel of Rust kiezen; Herstel staat altijd in de alternatieven.

**Modus:** in Build 1 standaard "voorstel + 1 tik om te bevestigen". Volledig automatisch als opt-in. [H] (zie de open productvraag)

## 9. PR-momenten en pogingen
> **v3.0 (ADR-017):** 2 PR-momenten per blok, testtypes met omrekening, en de veiligheidspoort. Vorige versie: pogingen via R8 en een kalibratieweek; rampetest als laagdrempelige test.

**Regels** [P]/[H]:
- Per blok van 4 weken **2 PR-momenten**: één **FTP-moment** en één **kort-PR-moment**.
- Een PR-moment **vervangt** een sleutelsessie van die week (§2.3), komt er nooit bij. Overslaan = één tik, geen schuld.
- De maximale inspanning zelf duurt max 30 min (uitzondering: de duurvermogen-poging, #40).
- **Records uit gewone ritten tellen ook** (R7); een PR-moment is een uitnodiging (Karsten et al. 2015).
- **Eerst de veiligheidspoort** (§12ter). Vóór de poort wordt een ⚠-PR-moment overgeslagen of vervangen door een submaximale variant (bv. 3×15 s krachtig, niet all-out).
- Een gemist PR-moment schuift naar het volgende, het wordt nooit ingehaald. Ook bij Ziek of Drukke week gaan R1 en de snelle actie voor. [H]
- Een poging telt alleen als de workout volledig is uitgevoerd en de data geldig is (geen gaten of pieken van > 2× het verwachte vermogen). Een nieuwe FTP wordt altijd **voorgesteld**, nooit stil doorgevoerd.

| Moment | Welke PR's | Label |
|---|---|---|
| **FTP-moment:** dag 6–7 van de herstelweek, met ≥ 2 lage of rustdagen ervoor, de enige maximale inspanning van die week. Schuift naar dag 1–2 van het volgende blok bij TSB < −10, sessie-RPE ≥ 7 de dag ervoor, of ziekte. | volgens de tabel hieronder | [P] (Aubry et al. 2014, extrapolatie) · [H] |
| **Kort-PR-moment:** week 1 na de herstelweek | Basis 15 s · 30 s (+ 5 min als er geen FTP-poging was) · Opbouw 2 · 5 min · Specifiek: Korte hellingen 15 s · 2 min / Heuvelachtig 5 · 10 min / Lange cols: duurvermogen-poging | [H] |
| **Taper vóór een A-doel** | geen; hoogstens een opener | [C] |
| **B-doel** | het B-doel zelf is het PR-moment van dat blok | [H] |

**FTP-types en omrekening** (`metrics/config.yaml: eftp`):
| Type | Omrekening | Onzekerheid en regels | Default voor | Label |
|---|---|---|---|---|
| **CP uit gewone ritten** (≥ 3 maximale inspanningen in 90 d, ≥ 1 van 3–5 min en ≥ 1 van 12–20 min) | eFTP = 0,96 × CP | alleen als SEE(CP) ≤ 5% en W′ 6–30 kJ; een update verandert eFTP met hoogstens ±5%; anders de laatste test-eFTP met label *CP zwak* | iedereen met genoeg data | [P] (Karsten et al. 2015) · [H] factor en regels |
| **Submaximale schatting** (vóór de poort) | 20 min op RPE 6–7 × 0,90, of uit HR | groot; label *voorlopig* | iedereen vóór de poort zonder bruikbare CP | [H] |
| **Rampetest ⚠** (maximaal, pas na de poort) | 0,75 × beste 1 min, alleen bij één vast protocol (start 100 W, +20 W/min; +15 W/min voor lichte renners) | overschat anaeroob sterke renners, onderschat diesels; label *voorlopig*, na 4–6 wk vervangen door CP; < 1,5 of > 4,5 W/kg bij een Starter: laten bevestigen | Starter na de poort | [P] gangbare praktijk, geen peer-reviewde validatie in onze bronnen · [H] protocol |
| **20-min-poging ⚠** | 0,95 × P20 | ± 9% individueel (Borszcz et al. 2019; grotere bias in Lillo-Beviá et al. 2022, referentie nog niet volledig geverifieerd); pacing moeilijk voor beginners | Gedreven en hoger, na ≥ 1 eerdere poging | [P] |
| **10-min-poging ⚠** | 0,90 × P10 | groter dan bij 20 min; liefst met een 3-min-waarde → 2-punts-CP | wie geen 20 min wil | [H] |

- **Betrouwbaarheidslabel van eFTP:** *test* · *CP goed* · *CP zwak* · *voorlopig* · *RPE*. Bij *CP zwak*, *voorlopig* of *RPE* gebruikt Eddy bredere zones en stuurt hij meer op RPE. [H]

## 10. Workoutbibliotheek (40)
> **v3.0 (ADR-017):** 40 trainingen met een sessie-doelzone (§2.2) en een ⚠-markering voor maximale of all-out formats (alleen na de veiligheidspoort, §12ter). Vorige versie: ± 30 trainingen. De categorieën, minimumduren en duurregels van v2.1 blijven (ADR-010).

**Categorieën** (één set voor de hele app; parameters in `planner/config.yaml: min_duration_per_type`). Alle minimumduren [H] (v2.1, ADR-010).

| Categorie | Systeem | Minimumduur | Label |
|---|---|---|---|
| Rust | – | – | [H] |
| Herstel | C1 | 10 min | [H] |
| Duur | C2 | 20 min | [H] |
| Lange rit | C2 + doelblok | 90 min | [H] |
| Tempo / Sweetspot | C3–C4 | 30 min | [H] |
| Drempel | C4 | 35 min | [H] |
| VO2max | C5 | 20 min | [H] |
| Kort & explosief (anaeroob/sprint) | C6–C7 | 20 min | [H] |
| PR-moment (poging) | variabel | 30 min | [H] |

- **Sleutelsessie ⭐** is een badge op een categorie, geen eigen categorie. **"Vrij" bestaat niet:** een dag zonder training is Rust. **Woon-werk** is geen categorie (§3.3). [H]

**Duurregels** (v2.1, ADR-010):
- De gekozen duur loopt van **10 tot 120 min** in stappen van 5 min, plus **"Langer…"** tot max 6 u. Boven 120 min verschijnen alleen Duur en Lange rit. [H]
- **Een categorie onder haar minimumduur verschijnt niet** in het menu. Bij 10 min: Herstel, met een korte activatie. [H]
- Een training is **locatie-agnostisch**; de bestemming kies je bij de export (§3.3). [H]
- Zonder powermeter: HR-modus (§12ter). [P]

**Elke workout bevat:** de structuur (JSON-stappen) · de doel-TSS per duur (berekend uit de geschaalde structuur) · de sessie-doelzone · het geschikte fase-bereik · een schaalregel van 10 tot 120 min binnen de minimumduur van haar categorie. [H]

**De lijst** [H] keuze en structuren · [P] klassieke formats (Allen, Coggan & McGregor 2019; Laursen & Buchheit 2019; Rønnestad et al. 2015 voor 30/15; Seiler et al. 2013 voor 4×8). ⚠ = alleen na de veiligheidspoort (§12ter). **#33 en #34 nooit voor Starter en Recreant.**

| # | Naam (werktitel) | Categorie | Doelzone | Kern | Vooral voor |
|---|---|---|---|---|---|
| 1 | Losrijden | Herstel | laag | C1 constant | alle |
| 2 | Herstel met cadans | Herstel | laag | C1 + 6×30 s hoge cadans | alle |
| 3 | Activatie | Herstel | laag | C1 + 3×10 s licht aanzetten | dag vóór doel/PR |
| 4 | Duur constant | Duur | laag | C2 constant | alle |
| 5 | Duur met cadansblokken | Duur | laag | C2 met 4×5 min wisselende cadans | Basis |
| 6 | Duur met sprintjes | Duur | laag | C2 + 6×8 s krachtig (niet all-out) | Basis, Starter |
| 7 | Duur met tempo-afsluiter | Duur | laag | C2, laatste 10 min C3 | duurvermogen |
| 8 | Duur lage cadans | Duur | laag | C2 + 4×5 min 60–70 rpm | cols |
| 9 | Lange duurrit met voeding | Lange rit | laag | C2, KH volgens duur (§7) | alle |
| 10 | Lange rit + doelblok op het einde | Lange rit | midden | C2, in het laatste uur 2×8 → 2×15 min sweetspot (om de week) | duurvermogen, Gedreven+ |
| 11 | Lange rit klimmen op doelvermogen | Lange rit | midden | C2 + klimmen op paceplanvermogen | cols |
| 12 | Lange rit met herhaalde aanzetten | Lange rit | **hoog** | C2 + 6–10 × 1–2 min boven drempel in de laatste 90 min | klassiekers |
| 13 | Tempo 2×20 | Tempo/Sweetspot | midden | 2×20 min C3 | Basis |
| 14 | Sweetspot 3×10 | Tempo/Sweetspot | midden | 3×10 min 88–94% | Basis, Starter |
| 15 | Sweetspot 2×20 | Tempo/Sweetspot | midden | 2×20 min 88–94% | Opbouw, cols |
| 16 | Sweetspot klim lage cadans | Tempo/Sweetspot | midden | 3×15 min 88–92% @ 60–70 rpm | cols |
| 17 | Sweetspot piramide | Tempo/Sweetspot | midden | 10-15-10 min | Basis |
| 18 | Tempo met aanzetten | Tempo/Sweetspot | midden | 2×15 min tempo, elke 3 min 10 s stevig | klassiekers |
| 19 | Lange sweetspot | Tempo/Sweetspot | midden | 1×40–60 min 85–90% | cols, Gevorderd |
| 20 | Drempel 3×10 | Drempel | midden | 3×10 min 95–100% | Opbouw |
| 21 | Drempel 2×15 | Drempel | midden | 2×15 min 95–100% | Opbouw |
| 22 | Drempel 2×20 | Drempel | midden | 2×20 min 95–100% | Specifiek heuvel |
| 23 | Over-unders | Drempel | midden | 3×9 min (2 min 95% / 1 min 105%) | klassiekers |
| 24 | Drempel met startaanzet | Drempel | midden | 4×8 min 95–100%, elk begin 20 s stevig | klassiekers |
| 25 | Klimsimulatie drempel | Drempel | midden | 3×12 min 95–100% lage cadans | cols, heuvel |
| 26 | 30/15 | VO2max | hoog | 2–3 × (10–13 × 30 s / 15 s) | alle, vanaf Basis |
| 27 | 40/20 | VO2max | hoog | 2–3 × (8 × 40 s / 20 s) | Basis, klassiekers |
| 28 | VO2 5×3 | VO2max | hoog | 5×3 min 110–120% | Opbouw |
| 29 | VO2 5×4 | VO2max | hoog | 5×4 min 106–115% | Opbouw, heuvel |
| 30 | VO2 4×8 | VO2max | hoog | 4×8 min ± 102–105%, 2 min herstel | heuvel, Recreant+ (Seiler et al. 2013) |
| 31 | VO2 30/30 | VO2max | hoog | 2 × 10 × 30 s / 30 s | Starter, Recreant |
| 32 | Sprints ⚠ | Kort & explosief | hoog | 6–8 × 10 s max, volledig herstel; binnen of op veilig terrein | alle (na de poort) |
| 33 | Staande starts ⚠ | Kort & explosief | hoog | 6×15 s uit lage snelheid; binnen of afgesloten terrein | klassiekers, **niet voor Starter en Recreant** |
| 34 | 30 s all-out ⚠ | Kort & explosief | hoog | 4–6 × 30 s | klassiekers, Gedreven+ (**niet voor Starter en Recreant**) |
| 35 | 1-min-herhalingen | Kort & explosief | hoog | 8×1 min 130%, 2 min herstel | klassiekers |
| 36 | Hellingsimulatie | Kort & explosief | hoog | 10 × 45 s 130% met tempo-herstel | klassiekers |
| 37 | Korte PR's ⚠ | PR-moment | hoog | 15 s · 30 s · 2 min | kort-PR-moment |
| 38 | 5-min-poging ⚠ | PR-moment | hoog | 5 min max (+ 15 s) | Basis, Opbouw |
| 39 | FTP-poging ⚠ | PR-moment | midden/hoog | volgens §9 (rampetest, 20 of 10 min) | FTP-moment |
| 40 | Duurvermogen-poging ⚠ | PR-moment | **hoog (stevig)** | duurblok in C2 tot D (§12), dan **5 min max** (configureerbaar 5–10). Uitzondering op "max 30 min": de rit duurt langer, de maximale inspanning 5 min. Optioneel (§12). Telt als de lange rit én het PR-moment van die week. Alleen als D haalbaar is. | Specifiek, lange cols |

## 11. Veiligheidsgrenzen (deterministische guardrails, ook voor LLM-voorstellen)
> **v3.0 (ADR-017):** stevige dagen in plaats van intensieve dagen (§2.3), guardrails in tijd per segment (§3.1), de veiligheidspoort en de ziekteregel (§12ter). Vorige versie: "max 2 intensieve dagen op rij, max 3 Z3-sessies, Z3-tijd ≤ ± 10%".

- **Stevige dagen** (§2.3): max per segment; Starter en Recreant nooit 2 op rij, de andere segmenten max 2 op rij. Een dag met meer dan één training telt als één dag. [H]
- **Tijd per week** (§3.1): hoog ≤ 10% · midden ≤ 35/25/20% volgens de uren · midden + hoog ≤ 40% · de VO2-dosis van de fase (§3.2). [H]
- De dagelijkse TSS ≤ een gebruikerslimiet, en de weekbelasting binnen de ramp rate. [P]
- **Ziek:** geen intensiteit binnen 48 u na de snelle actie "Ziek", en zolang "Ziek" actief is (R1). Na koorts of een luchtweginfectie geen hoog en geen maximale inspanning tot ≥ 7 dagen zonder symptomen; daarna ± 1 week opbouwen. [C] principe · [H] inputbron en drempels
- **Veiligheidspoort** (§12ter): geen ⚠-training (maximaal of all-out, ook de rampetest en de LTHR-test) vóór de poort. [H]
- De gedeeltelijke compensatie (§5ter) mag deze grenzen nooit overschrijden: ze stopt aan de eerste grens die raakt. [H]
- Een LLM-voorstel dat deze grenzen schendt, wordt afgewezen of gecorrigeerd en gelogd.

## 12. De 3 vermogens (Voortgang) en de trainingsbasis
> **v3.0 (ADR-015 D2, ADR-017):** drempelvermogen, duurvermogen en explosiviteit vervangen de conditiescore als kernconcept op Voortgang. De trainingsbasis (formule hieronder) blijft intern bestaan voor de doelscore (§12bis) en leeft verder in de belastingsgrafiek. Vorige versie: een relatieve conditiescore met 2 componenten (vorm/prestatie en trainingsbasis).

| Vermogen | Meting | Bron in de data | "Onzeker" als | Label |
|---|---|---|---|---|
| **Drempelvermogen** | eFTP (§9), in W en W/kg, met betrouwbaarheidslabel | gewone ritten + FTP-momenten | geen geldige waarde in 6 wk | [P] |
| **Duurvermogen** (indicatief) | zie hieronder | lange duurritten (passief) + optioneel de duurvermogen-poging | < 2 geldige metingen in 12 wk; bij < 6 wk historiek "kalibratie" voor alle 3 | [P] concept (Maunder et al. 2021; Jones 2024) · [H] meting |
| **Explosiviteit** | beste 15 s · 30 s · 2 min van 90 d, seizoensbeste als referentie | gewone ritten + kort-PR-momenten | geen nieuwe waarde in 6 wk | [P] |

**Duurvermogen meten** (`metrics/config.yaml: durability`) [H]:
1. **Persoonlijke arbeidsdrempel D:** het 75e percentiel van de kJ/kg van de eigen ritten ≥ 90 min in de laatste 12 wk, begrensd tussen 8 en 20 kJ/kg.
2. **Primair, passief: ontkoppeling vermogen–hartslag (Pw:HR)** op duurritten van ≥ 90 min in C2: het procentuele verschil in W per hartslag tussen de eerste en de tweede helft, na het eerste kwartier. Doel < 5%. Alleen ritten met een variabiliteitsindex ≤ 1,10 en ≤ 25 °C als de temperatuur bekend is. [P] (handboekpraktijk, Allen, Coggan & McGregor 2019) · [H] drempels
3. **Secundair, optioneel: de duurvermogen-poging** (#40): een duurblok in C2 tot D, dan 5 min maximaal (configureerbaar 5–10). Behoud = P5 vermoeid ÷ P5 fris, met een frisse referentie van ≤ 4 wk oud bij dezelfde eFTP-periode; anders "onzeker". [H]
4. **Niet:** "beste 10 min na D" uit willekeurige ritten.
5. **Tonen als indicatie** ("je hartslag liep 3% weg op je rit van 2,5 u"), niet als score met een harde doelwaarde, tot een fysioloog oordeelt. Aanvullend: langste rit van 6 wk (u en kJ/kg).

**Doelwaarden** (altijd ten opzichte van de eigen startwaarde; `goals/config.yaml: capacity_targets`) [H]:
| eFTP-winst per programma van 12–16 wk (Beter worden) | Starter +5–12% | Recreant +4–7% | Gedreven +2–5% | Gevorderd +1–3% | Atleet +0–2% |
|---|---|---|---|---|---|
- Staat de renner al dicht bij zijn hoogste eFTP van 12 maanden: de onderkant · per extra blok van 4 wk + ¼ van de band, plafond 1,5× de band · Fitter worden: per 12 wk de onderkant.
- Starter: de bovenkant alleen bij < 2 u/week de voorbije 6 maanden · vanaf 60 jaar −1 procentpunt · terugkeerder (hogere eFTP in de voorbije 12 weken) +2 procentpunten · Onderhouden ± 2% · Beter dan ooit de bovenkant · altijd als bandbreedte en "verwacht", nooit als belofte.
- **Duurvermogen:** ontkoppeling < 5% op een rit van de duur van de lange rit; bij een duurvermogen-poging de eigen start + 2–4 procentpunten (Korte hellingen +2, Heuvelachtig +3, Lange cols +4).
- **Explosiviteit:** Korte hellingen seizoensbeste + 3%; andere categorieën behouden (Lange cols mag −5%).

**Vermogensprofiel (spinnenweb):** assen 15 s · 30 s · 2 · 5 · 10 · 20 min; "nu (90 d)", "beste dit seizoen" en een stippellijn "wat je doel vraagt". [P] (Allen, Coggan & McGregor 2019) · [H] assen

**Trainingsbasis** (intern, voor de doelscore §12bis en de belastingsgrafiek): `100 × (CTL_nu − CTL_basis) / (CTL_top12m − CTL_basis)`. [H]
- **Basis:** het 20e percentiel van de waarde over 12 maanden. **Top:** het 95e percentiel. [H]
- **Weinig historiek** (< 3 maanden): de basis = de waarde bij onboarding, de top wordt opgebouwd. Label: "kalibratie".
- **Framing:** een geplande dip (herstelweek of taper) wordt gemarkeerd als "gepland"; na een stop van > 14 dagen toont de app de terugbouwtrend; nooit een daling verbergen.

## 12bis. Doelscore (nieuw in v2.1, ADR-011)
De trainingsbasis (§12) is **relatief** (je eigen schaal); een doel stelt een **absolute** eis. De doelscore vertaalt die eis naar je eigen schaal. In Build 1 krijgt **alleen de trainingsbasis** een doel; een prestatiedoel (bv. W/kg op de klimmen) volgt met het paceplan (S4b). [H]

1. **Verwachte duur van het doel:** uit het paceplan (§7) zodra dat bestaat (S4b). Daarvóór een ruwe schatting: `afstand / v_vlak + 0,5 × HM / VAM` (de helft van de klimtijd telt extra; de afdaling wint de rest terug), met `v_vlak` = de gemiddelde snelheid van de renner op ritten > 2 u in de laatste 12 weken (default 25 km/u zonder historiek) en `VAM` = 600 m/u (`goals/config.yaml: duration_estimate`). [H]
2. **Doel-trainingsbasis (doel-CTL)** volgens de verwachte duur, `goals/config.yaml: target_ctl_by_duration`: [H]

   | Verwachte duur | Doel-CTL | Label |
   |---|---|---|
   | < 3 u | 40 | [H] |
   | 3–5 u | 50 | [H] |
   | 5–7 u | 60 | [H] |
   | > 7 u, of ≥ 2 beklimmingen > 45 min (§6) | 70 | [H] |

3. **Doelscore op je eigen schaal:** `doelscore = 100 × (CTL_doel − CTL_basis) / (CTL_top12m − CTL_basis)`, met dezelfde basis en top als de trainingsbasis-component (§12). [H]
   - **> 100** = het doel vraagt meer dan je beste niveau van de laatste 12 maanden: "nieuw persoonlijk niveau". De haalbaarheidscheck (§5ter) toont dan eerlijk wat dat vraagt; nooit verbergen. [H]
   - **CTL_doel ≤ je huidige CTL:** "Je trainingsbasis is al genoeg voor dit doel"; de focus ligt dan op specificiteit (§6) en duurvermogen. [H]
   - **Kalibratie** (< 3 maanden historiek, of top = basis): geen score, wel de absolute vergelijking ("Je doel vraagt een trainingsbasis van 60. Jij zit nu op 45."). [H]
4. **Verwachte score op de doeldag per ambitie:** de waarde van het CTL-traject (§5bis) op de doeldatum, op dezelfde schaal ("Met Beter worden sta je op 3 april op ± 90 van je doelscore"). [H]
5. **Waar getoond:** Doel (compact, per afstand), Afstemmen (uitgebreid, met de verwachte score per ambitie) en Voortgang (in de belastingsgrafiek, bij de 3 vermogens, §12). [H] (v3.0, ADR-015 D2)

## 12ter. Veiligheid, screening en HR-modus
> **Nieuw in v3.0 (ADR-017).** Vorige versie: alleen een gezondheidsdisclaimer en een "bij twijfel: arts"-melding. ⚠ Deze regels zijn opgesteld met AI-reviews; **vóór een publieke lancering beoordelen een externe fysioloog en sportarts ze** (ADR-017). Eddy geeft geen medisch advies en stelt geen diagnose.

**Screening bij de onboarding** [C] principe (Riebe et al. 2015) · [H] uitwerking:
- Volgens het ACSM-algoritme: huidige activiteit, bekende hart-, vaat-, stofwisselings- of nierziekte, symptomen.
- Daarnaast: flauwvallen tijdens inspanning, hartkloppingen of onregelmatige hartslag, plotse hartdood in de familie vóór 50 jaar, bekende hoge bloeddruk, diabetes, roken, en **bètablokkers of andere hartslagbeïnvloedende medicatie**.
- Bij een positieve uitkomst: "eerst langs je arts", en geen ⚠-trainingen en geen hoog tot de renner aanvinkt dat een arts toestemming gaf.
- **Medisch consult aanbevolen** voor mannen ≥ 45 en vrouwen ≥ 55 die inactief waren en hoog-intensief willen trainen. [P]/[H] (te bevestigen door een sportarts)
- **Diabetes:** geen koolhydraatgetallen (§7), wel een verwijzing naar de eigen arts of diëtist. [H]

**Veiligheidspoort vóór ⚠-trainingen** (maximale pogingen, sprints, all-out, rampetest, LTHR-test) (`planner/config.yaml: gate`) [H]:
- ≥ 4 weken regelmatige training (≥ 2 sessies/week) in Eddy of historiek; **≥ 8 weken** voor wie inactief was bij de onboarding (< 1 sessie/week de voorbije 3 maanden) en voor Starters van 55+;
- én een afgeronde screening.
- Tot dan: eFTP uit CP uit ritten of een submaximale schatting (*voorlopig*, §9), alleen submaximale hoog-vormen (§3.2), en een ⚠-PR-moment wordt overgeslagen of submaximaal vervangen.
- **Stopsignalen** in elke ⚠-training: pijn of druk op de borst, hartkloppingen of onregelmatige hartslag, ongewone kortademigheid, duizeligheid → stoppen en een arts raadplegen.
- **Sprints en staande starts** alleen binnen of op veilig, afgesloten terrein.

**HR-modus (geen vermogensmeter)** [P]/[H]:
- Zones uit **LTHR** (veldtest: 30 min gelijkmatig maximaal, gemiddelde HR van de laatste 20 min; Friel 2018; **pas na de poort**), uit een bekende waarde, of vóór de poort uit RPE.
- Tellen per sessie-doelzone + sessie-RPE (Foster et al. 2001), niet per tijd in HR-zone.
- **Bètablokkers en calciumantagonisten** (zoals verapamil of diltiazem): HR-zones zijn ongeldig → RPE-modus, met dezelfde poort.
- Hoog-trainingen in HR-modus: begrensd in aantal herhalingen (bv. max 2 sets 30/15), niet in HR-tijd.
- De 3 vermogens zijn niet beschikbaar; Voortgang toont belasting, langste rit en de trend van sessie-RPE.

**Buiten scope van v3** (bekend risico): kracht- en botbelasting voor masters (aanbevolen als volgende uitbreiding), vrouwspecifieke punten (RED-S-signalen, (peri)menopauze), hitte en hoogte.

## 13. Kennisbeheer van dit kader
- Dit document (in de skill `eddy-training`) en `scenarios.md` zijn de **enige bron** die de engine, de specs en de tests gebruiken. Wordt ADR-016 (headless pakket met versiebeheerde data) aanvaard, dan wordt dit de **leesbare** bron en `methodology/<versie>/` de **uitvoerbare** bron, bewaakt door een test.
- **Bronnen-whitelist** (zie `bronnen.md`): peer-reviewed onderzoek (PubMed/Google Scholar, liefst reviews en meta-analyses), erkende trainingsliteratuur, officiële API- en productdocumentatie. Blogs, fora en SEO-sites tellen alleen als *signaal*, nooit als onderbouwing.
- Er wordt nooit stil iets overschreven. Elke wijziging aan een regel: een nieuw label, de bron, een update van het scenario/de test en een notitie in `docs/DECISIONS.md`. Grotere herzieningen gebeuren bij de retro (G3).
