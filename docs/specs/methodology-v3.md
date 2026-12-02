# Methodiek: Eddy Training Methodology v3 (ETM v3), voorstel
Design: n.v.t. (geen scherm; de UI-gevolgen lopen via briefing A van ronde 4)
Status: **VOORSTEL v0.4** (na drie AI-reviews, `docs/research/07c_ai-review_fysioloog.md`, en de antwoorden van een AI-fysioloog op de 15 vragen, `docs/research/07d_ai-fysio-antwoorden.md`; verwerking in §10). **Aanvaard voor dogfooden** (ADR-017, Gertjan 02/12/2026). Vóór een publieke lancering beoordelen een externe fysioloog en sportarts de punten van §10. Volgende stappen: de update van `eddy-training` (kader + scenario's + tests, kader §13) via een aparte PR, dan een bouwslice.
Doel (1 zin, waarde voor de drukke renner): elke renner krijgt een trainingsmix die past bij **zijn uren, zijn doel en zijn fase**, onderbouwd en uitlegbaar, in plaats van één verdeling voor iedereen.
Modules (later): `methodology` (nieuw pakket met versiebeheerde data, **als ADR-016 aanvaard wordt**; anders `planner/config.yaml`) · `planner` · `adapt` · `metrics` · `goals`
Bronnen: `docs/research/07_methodiek_v3.md` (research met labels), `docs/design/r4-feedback-en-requirements.md` (§1 D6, §2.3, §4, §5.3), `eddy-training` kader v2.1.
Labels: **[C]** consensus · **[P]** gangbare praktijk / beperkt bewijs · **[H]** eigen keuze. Elk getal hieronder is **config** (ADR-016), geen code. Waar geen bron staat, is het [H].

---

## 0. ETM v3 in 9 regels
1. **Geen vaste verdeling meer:** de mix hangt af van het **segment** (uren/week, kader §5ter), de **fase** en de **doelcategorie**.
2. **Alle segmenten trainen piramidaal in tijd** (veel laag, dan midden, weinig hoog); weinig uren krijgen relatief meer midden. Het segment Atleet verschuift in Opbouw en Specifiek **in sessies** naar polariserend (meer hoog- dan midden-sleutelsessies), maar blijft in tijd piramidaal (§2.1). [P] voor piramidaal bij recreanten (Rosenblat 2025, subgroep) · [H] voor de getallen
3. **Plannen in sessies, meten en begrenzen in tijd**, met een vaste telwijze (§1.2).
4. **Drempel is midden**, niet hoog; de grens midden/hoog ligt op **100% FTP**, overal dezelfde (§1.1). [P]
5. **Een korte VO2-prikkel vanaf week 1**, begrensd in minuten én in % van de weektijd. Niet "20% van de tijd". [P]
6. **Duurvermogen is de derde as:** de lange rit krijgt een doel, het vermogen wordt (voorlopig indicatief) gemeten, koolhydraten worden geoefend volgens de ritduur. [P]/[H]
7. **Stevige dagen zijn begrensd per segment;** een PR-moment vervangt een sleutelsessie, komt er nooit bij.
8. **3:1 als default, 2:1 als voorstel bij signalen van te weinig herstel;** herstelweek −30–50% volume.
9. **Veiligheid eerst:** screening vóór deelname en een poort vóór het eerste maximale PR-moment of all-out format (§8). [C] voor het principe van screening vóór deelname (Riebe et al. 2015) · [H] voor de poort en de uitwerking

---

## 1. Begrippen en telwijze

### 1.1 Zones: twee systemen, twee namen
Om verwarring te vermijden: het **3-zonemodel** heet altijd **laag / midden / hoog**; de **Coggan-zones** heten **C1–C7** (kader §2). [H] (naamgeving)

| 3-zone | Grenzen (default) | Coggan | Label |
|---|---|---|---|
| **Laag** | < 75% FTP (voor recreanten conservatief; configureerbaar 70–80%) | C1–C2 | [P] grens · [H] keuze 75% |
| **Midden** | 75–100% FTP (tempo, sweetspot, drempel) | C3 + C4 tot 100% | [P] |
| **Hoog** | > 100% FTP | C4 boven 100% (100–105%) + C5–C7 | [P] (FTP ≈ MLSS met ± 9% individuele fout, Borszcz 2019; CP ligt doorgaans boven MLSS, Jones et al. 2019) |

- **Eén grens voor hoog:** overal in v3 (VO2-dosis, guardrails, telwijze, stevige dagen, AC's) betekent "hoog" **tijd boven 100% FTP**. De Coggan-grens C4/C5 (105%) gebruiken we niet om te tellen. Zo telt VO2 4×8 aan 102–105% (#30) zowel als hoog als in de VO2-dosis. [H]
- **Anker:** de zones hangen aan eFTP. Als eFTP uit het CP-model komt (kader §1), dan **eFTP = 0,96 × CP** als startwaarde, omdat CP boven het maximale metabole evenwicht kan liggen. [H] (vraag 3 voor de fysioloog)

### 1.2 Telwijze (tijd in zone)
| Situatie | Hoe tellen | Label |
|---|---|---|
| **Gestructureerde Eddy-training** (uitgevoerd ≥ 80% van de structuur) | de **werkintervallen** tellen in hun **bedoelde** doelzone (niet seconde per seconde); overschieten tot 5% boven een midden-interval blijft midden. Een over-under (95/105) is midden, VO2 4×8 aan 102–105% is hoog. Opwarming, herstel en cooldown tellen in hun eigen zone | [H] (07d) |
| **Vrije rit** (buiten, woon-werk) | 30-s voortschrijdend gemiddeld vermogen, nullen (uitbollen) uitgesloten; tijd telt als **hoog** in stukken van ≥ 60 s aaneengesloten > 100% FTP, **of** in stukken van ≥ 20 s > 120% FTP (korte hellingen, aanzetten); kortere pieken tellen als midden | [H] (toetsen op echte buitenritten in de golden set; 20 s / 120% uit 07d) |
| **Zonder vermogen (HR-modus)** | per **sessie-doelzone** + **sessie-RPE** (Foster et al. 2001), niet op tijd-in-HR-zone (HR loopt achter bij korte intervallen) | [P] |

| Begrip | Definitie in v3 | Label |
|---|---|---|
| **Sessie-doelzone** | de zone waarvoor een sessie bedoeld is: Tempo/Sweetspot/Drempel = midden · VO2max/Kort & explosief = hoog · Herstel/Duur = laag · Lange rit = laag, of midden/hoog volgens het doelblok | [H] |
| **Stevige dag** | een dag met een midden- of hoog-sleutelsessie, een PR-moment, een lange rit met een doelblok (≥ 20 min midden of ≥ 5 min hoog), of een vrije rit met IF ≥ 0,85 | [H] (vervangt "intensieve dag = Z3", kader §5bis/§11) |

### 1.3 Stevige dagen: grenzen en voorrang
- **Max stevige dagen per week:** Starter 2 · Recreant 2 · Gedreven 3 · Gevorderd 3 · Atleet 4, en altijd **≤ het aantal sessies − 1** (min. 1 niet-stevige sessie per week). Op rij: **Starter en Recreant nooit 2 stevige dagen op rij** (≥ 48 u ertussen); Gedreven en hoger max **2 op rij** (kader §11). [H] (07d)
- **Voorrang als het niet past:** (1) een PR-moment **vervangt** de sleutelsessie van dezelfde soort in die week (een FTP-poging vervangt de midden-sessie, korte PR's vervangen de hoog-sessie), nooit erbij · (2) het doelblok van de lange rit vervalt eerst · (3) een stevige vrije rit (IF ≥ 0,85) telt achteraf en schuift de volgende sleutelsessie op. [H]

---

## 2. Methodiek per uren-categorie (segmenten van kader §5ter)
We gebruiken de **5 segmenten van ADR-011** in plaats van Gertjans grenzen (0–5 / 5–10 / 10–15 / 15–20 / 20+): geen bron onderbouwt die grenzen beter (research §7 G3), en de segmenten zijn aanvaard. Mapping: 0–5 u ≈ Starter + Recreant · 5–10 u ≈ Gedreven · 10–15 u = Gevorderd · 15–20 en 20+ ≈ Atleet. **Meer dan 25 u/week** valt buiten de doelgroep: Eddy plant dan als Atleet met het plafond van 25 u en zegt eerlijk dat een coach beter past. [H]

### 2.1 Defaults per segment (ambitie "Beter worden", fase Opbouw)
De tijdbanden zijn **afgeleid uit de geplande sessies** op het midden van de urenband (rekenvoorbeeld onder de tabel), niet omgekeerd. De validatietest van ADR-016 herrekent ze. [H]

| Segment | Uren/wk | Model | Sessies/wk | Sleutelsessies | Tijd laag / midden / hoog | Lange rit | Label |
|---|---|---|---|---|---|---|---|
| **Starter** | < 3 | piramidaal, midden-accent | 2–3 | 1 midden (+ sprintjes in een duurrit) | 65–80 / 15–30 / ≤ 4% | 60–90 min, laag | [H] |
| **Recreant** | 3–6 | piramidaal | 3–5 | 1 midden + 1 hoog | 70–80 / 15–25 / ≤ 6% | 1,5–2,5 u, laag (doelblok pas in Specifiek) | [P] model · [H] getallen |
| **Gedreven** (kern) | 6–10 | piramidaal | 4–6 | 1 midden + 1 hoog + doelblok in de lange rit **om de week** | 75–82 / 13–20 / ≤ 5% | 2–3,5 u; doelblok om de week (2×8 → 2×15 min), anders volledig laag en 15–30 min langer | [P] model · [H] getallen |
| **Gevorderd** | 10–15 | piramidaal | 5–8 | 2–3 | 78–85 / 10–16 / 3–6% | 3–4 u | [P]/[H] |
| **Atleet** | 15–25 | piramidaal (Basis) → in sessies polariserend (Opbouw, Specifiek: 2 hoog + 1 midden) | 7–12 | 3 | 82–88 / 6–12 / 4–7% | 4–5 u, back-to-back | [P] richting (Seiler & Kjerland 2006; Stöggl & Sperlich 2015) · [H] getallen |

**Atleet, sessies versus tijd:** "polariserend" slaat bij Atleet op de **sleutelsessies** (sessie-doelzone, §1.2: 2 hoog, 1 midden), zoals Seiler het model in sessies beschrijft. In tijd blijft midden (6–12%) groter dan hoog (4–7%), omdat werkintervallen hoog kort zijn en lange duurritten ook tempo-stukken bevatten. In tijd is het dus nog piramidaal. Dat is bewust; of een echt polariserende tijdband (hoog > midden) beter is, staat als open punt in het reviewpakket (§7). [H]

**Rekenvoorbeeld (Gedreven, 8 u = 480 min):** midden-sessie 2×20 min = 40 · doelblok lange rit 2×15 = 30 · tempo-afsluiter in een duurrit 10 → midden ≈ 80 min = 17% · VO2 5×4 min = 20 → hoog ≈ 4%. **Recreant 4,5 u (270 min):** sweetspot 2×15 = 30 + tempo 10 → 15%; 30/15 (2×8×30 s) = 8 min → 3%. In **sessies** is dat ± 1 hoog op 4–5, wat overeenkomt met de "20% hoog in sessies" van v2.1; het verschil zit in drempel → midden en meer midden. [H]

- **Harde guardrails (tijd):** hoog ≤ 10% · midden ≤ **35%** bij < 6 u/week, ≤ **25%** bij 6–10 u, ≤ **20%** bij > 10 u · midden + hoog samen ≤ **40%**. Pas vanaf een weektijd van ≥ 120 min; daaronder tellen in sessies. [H] (hoog ≤ 10% uit kader §3; de rest nieuw, 07d)
- **Ambitie schaalt het aantal sleutelsessies, niet het model:** Onderhouden = 1 sleutelsessie (wisselend midden/hoog) · Beter worden = de tabel · Beter dan ooit = de tabel + een doelblok in de lange rit in elke fase (binnen de max stevige dagen). [H]
- **Compensatie (kader §5ter):** eerst langere midden-blokken in de geplande sessies, dan een extra sleutelsessie; stop aan de eerste guardrail, nu ook de midden-guardrail en de max stevige dagen. [H]

### 2.2 Verschuiving per fase (Recreant en Gedreven; de andere segmenten analoog)
**VO2-dosis = de kleinste van** de absolute minuten en het percentage van de weektijd. Omdat "hoog" overal tijd > 100% FTP is, begrenst die dosis alle hoog-tijd. De **minutengrens geldt voor Starter, Recreant en Gedreven**; bij **Gevorderd en Atleet geldt alleen het percentage** (anders botst ze met hun tijdband, bv. Atleet 4–7% bij 15 u = ≥ 36 min). [H]

| Fase | Midden | Hoog (tijd > 100% FTP per week) | Lange rit | Label |
|---|---|---|---|---|
| **Basis** | 1× tempo/sweetspot (2×15–3×15 min) | **1 korte VO2- of neuromusculaire prikkel vanaf week 1**: plafond **min(12 min, 4% van de weektijd)**, opbouwend: week 1–2 max 6 min, week 3–4 max 9 min, daarna 12 min. Vóór de veiligheidspoort (§8) alleen **submaximale** vormen (30/15 op ± 105–115%, 6×8–10 s krachtig, niet all-out) | laag, langer wordend; KH volgens duur (§3.4) | [P] prikkel (Milanović 2015; Rønnestad 2015) · [H] dosis |
| **Opbouw** | 1× drempel / over-unders | 1× VO2: max **min(20 min, 6%)** | Gedreven: om de week een doelblok (2×8 → 2×15 min midden) | [P]/[H] |
| **Specifiek** | volgens de doelcategorie (§3) | volgens de doelcategorie, max **min(35 min, 8%)** | de meest doelgelijke sessie van de week; lange-ritmomenten (§2.4) | [P]/[H] |
| **Herstelweek** | geen lange blokken | 1–2 korte prikkels; **met een FTP-poging: max 1 extra korte prikkel** | korter, laag | [P] (Bosquet 2007, extrapolatie) |
| **Taper** | kort, op doelvermogen | korte openers | geen lange rit in de laatste 5–7 d | [C] taperprincipe voor getrainde atleten · [P] voor recreanten (extrapolatie) |

- **In Specifiek gaat de band van de doelcategorie (§3.2) voor die van het segment**, binnen de harde guardrails. [H]

### 2.3 Herstelritme
- **3:1 is de default** voor alle segmenten. [P]
- **2:1 is een keuze** in "Plan aanpassen". Eddy **stelt het voor** (nooit automatisch) als R2 of R3 (lage frisheid, kader §8) ≥ 2× in het lopende blok afging terwijl de belasting volgens plan was, of als de renner het zelf vraagt. Niet op leeftijd alleen, en niet op "Drukke week" (die weken zijn al lichter). [H] (research §4)
- **Uitzondering bij de onboarding:** wie **≥ 55 jaar én Starter** is, of terugkomt na > 3 maanden stilstand, ziet de keuze "3:1 of 2:1" met 2:1 voorgeselecteerd. Leeftijd is daar een default, geen regel. [H] (07d)
- **Herstelweek:** −30–50% van de weekpunten van de vorige belastingsweek (default −40%), frequentie zoveel mogelijk behouden, 1–2 korte prikkels, FTP-moment op dag 6–7 (§4). [P]

### 2.4 Programma's van 12 / 16 / 20 weken
Achterwaarts vanaf het A-doel. [P] structuur (Bompa & Buzzichelli 2019; Issurin 2010) · [H] lengtes

| Programma | Basis | Opbouw | Specifiek | Taper |
|---|---|---|---|---|
| 12 wk | 4 (3+1) | 4 (3+1) | 3 (of 2 bij een taper van 2 wk) | 1 (of 2) |
| 16 wk | 4 (3+1) | 8 (2× 3+1) | 3 (of 2) | 1 (of 2) |
| 20 wk | 8 (2× 3+1) | 8 (2× 3+1) | 3 (of 2) | 1 (of 2) |
| > 20 wk | extra blokken van 4 wk Basis/Opbouw | | | |

- **Taperlengte** (kader §5: 7–14 d): doel < 3 u → 7 d · 3–5 u → 7–10 d · ≥ 5 u of lange cols → 10–14 d; hogere belasting vooraf (segment, CTL) → de lange kant. [P] (Bosquet 2007; Wang 2023 koppelt het effect aan de belasting vóór de taper) · [H] koppeling aan doelduur
- **Lange-ritmomenten** (kader §3.1: 2–3× 90–120 km, 3–6 wk vóór het A-doel) staan **in de fasekalender op week −6 tot −3**, ongeacht de fase waarin die weken vallen, nooit in een herstelweek. [H]
- **Lange cols / gran fondo ≥ 5 u:** Eddy raadt **≥ 16 weken** aan; bij 12 wk toont de haalbaarheidscheck dat eerlijk. [H]
- Bij 2:1 worden de blokken 3 weken (2+1). [H]
- **Na een A-doel:** 1–2 weken herstel (los rijden, geen sleutelsessies) vóór week 1 van het volgende programma. Dat vervangt de aparte fase "Herstel/transitie" van kader §4 (A21). [P] (kader §4) · [H] plaats
- Zonder doel ("Fitter worden"): rollende blokken van 4 wk Basis/Opbouw; elke 3e blok een drempelblok. [H]

---

## 3. Doelcategorieën en hun trainingsmix (r4 §4.4)
De categorie wordt **voorgesteld** uit het doelprofiel (kader §6, `routes`) en is aanpasbaar door de renner. Twee assen: **klimprofiel** bepaalt de categorie, **verwachte duur** verschuift de prioriteit van duurvermogen. [H]

### 3.1 Toewijzing
**Klimprofiel** (klimtijd op de eigen VAM, default 600 m/u, kader §12bis):
1. ≥ 1 beklimming met verwachte klimtijd ≥ 45 min, of ≥ 2 ≥ 30 min → **Lange cols / gran fondo**
2. anders: ≥ 60% van de klimtijd in klimmen < 5 min → **Korte hellingen / klassiekers**
3. anders (heuvels van 5–30 min, of vlak) → **Heuvelachtig**
4. geen doel → **Fitter worden**

**Duur-modifier:** verwachte duur ≥ 4 u → duurvermogen schuift 1 plaats op in de prioriteit; ≥ 6 u → duurvermogen staat eerst. [H]

**Controle met de voorbeelden** (golden tests in `goals`): Ronde-cyclo (korte hellingen, 5–7 u) → Korte hellingen, duurvermogen 1 plaats hoger · Luik-Bastenaken-Luik (klimmen van 10–25 min) → Heuvelachtig, duurvermogen hoger · Marmotte, Ötztaler, Maratona → Lange cols · een vlakke rit van 5 u → Heuvelachtig, duurvermogen hoger. [H]

### 3.2 Mix in de fase Specifiek (Gedreven; andere segmenten schalen mee met §2.1, altijd binnen de midden-guardrail van hun segment, bv. ≤ 20% bij > 10 u)
Voor **Starter en Recreant** (max 2 stevige dagen) vervangt het doelblok van de lange rit in Specifiek de midweekse midden-sessie; de midweek houdt de hoog-sessie en duur. [H]
| Categorie | Midden-sessie | Hoog-sessie | Lange rit | Basisvolgorde vermogens | Tijd laag / midden / hoog | Label |
|---|---|---|---|---|---|---|
| **Korte hellingen / klassiekers** (Omloop, Ronde, In Flanders Fields, Brabantse Pijl) | over-unders | 30/15 s of 6–10 × 1 min | herhaalde aanzetten van 1–2 min in de laatste 90 min (= hoog) | explosiviteit = drempel > duur | 80–87 / 8–14 / 5–7% | [P] noden · [H] rest |
| **Heuvelachtig** (Luik-Bastenaken-Luik) | drempel 2×15–2×20 | 5×4 min of 4×8 min (Seiler et al. 2013) | klimmen op 90–100% FTP in het laatste derde | drempel > duur > explosiviteit | 77–83 / 13–20 / 3–5% | [P]/[H] |
| **Lange cols / gran fondo** (Marmotte, Étape, Ötztaler, Quebrantahuesos, Maratona) | sweetspot/tempo 2×20–3×30, deels lage cadans | 1× per 2 wk VO2 (onderhoud) | langste rit van het plan; tempo in het laatste uur; KH volgens §3.4 | duur > drempel > explosiviteit | 72–82 / 18–25 / 1–3% | [P] noden · [H] rest |
| **Fitter worden** | wisselend sweetspot/drempel | wisselend kort/lang VO2 | 1,5–3 u laag | drempel > explosiviteit = duur | 75–82 / 13–20 / 3–5% | [H] |

### 3.3 Doelwaarden van de 3 vermogens (startwaarden)
Altijd ten opzichte van de **eigen startwaarde** van de renner (zoals kader §12). [H] voor alle getallen.

**Drempel (eFTP), winst per programma van 12–16 wk, ambitie "Beter worden":**
| Segment | Starter | Recreant | Gedreven | Gevorderd | Atleet |
|---|---|---|---|---|---|
| eFTP-winst | +5–12% | +4–7% | +2–5% | +1–3% | +0–2% |
- Starter: de bovenkant alleen voor wie de voorbije 6 maanden < 2 u/week reed. Vanaf 60 jaar: −1 procentpunt aan beide grenzen. Wie in de voorbije 12 weken een hogere eFTP had (terugkeerder): +2 procentpunten. Altijd als bandbreedte en "verwacht", nooit als belofte. [H] (07d)
- Onderhouden: ± 2% · Beter dan ooit: de bovenkant. Staat de renner al dicht bij zijn hoogste eFTP van 12 maanden, dan de onderkant. Per extra blok van 4 wk: + ¼ van de band, met een plafond op 1,5× de band. Fitter worden: per 12 wk de onderkant. [H]

**Duurvermogen:** doel = ontkoppeling < 5% op een rit van de doelduur van de lange rit; bij een duurvermogen-poging: eigen startbehoud + 2–4 procentpunten (Korte hellingen +2, Heuvelachtig +3, Lange cols +4). **Indicatief** tot een fysioloog oordeelt (§5). [H]
**Explosiviteit (15 s · 30 s · 2 min):** Korte hellingen: seizoensbeste + 3% · andere: seizoensbeste behouden (Lange cols mag −5%). [H]

### 3.4 Koolhydraten op de lange rit (oefenen)
Volgens ritduur, niet voor iedereen hetzelfde. Algemene info, geen medisch of dieetadvies. [P] (Jeukendrup 2014)
| Ritduur | KH per uur | Opmerking |
|---|---|---|
| < 1 u | niet nodig | |
| 1–2,5 u | 30–60 g | |
| > 2,5 u | tot 60 g; **75–90 g alleen bij doelen > 4 u** (glucose + fructose) | "darmtraining" vanaf doelen **≥ 3 u**, opbouwend over ≥ 4–6 wk tot 60 g/u; > 60 g/u alleen bij doelen > 4 u |

- **Diabetes** (type 1, of type 2 met medicatie, uit de screening): Eddy toont geen KH-getallen, maar verwijst naar de eigen arts of diëtist. [H] (07d; te bevestigen door een arts)

### 3.5 Haalbaarheid van lange doelen (gran fondo)
Eddy noemt een doel **"niet verantwoord haalbaar"** als minstens één regel geldt; anders, bij een weektijd van 5–7 u of een start-CTL van 30–40 bij 16 weken, **"ambitieus"** (planbaar, met een waarschuwing en een alternatief zoals een kortere afstand). Alle getallen zijn config in `goals/config.yaml`. [H] (07d; geen onderzoek, te toetsen door een fysioloog of coach met gran-fondo-ervaring)
- verwachte duur > 10 u, of de verwachte duur haalt de tijdslimiet van het evenement niet bij het paceplan;
- < 12 weken tot het doel, of < 16 weken bij een start-CTL < 30;
- haalbare weektijd < 5 u (Lange cols) of < 4 u (Heuvelachtig met > 5 u verwachte duur);
- de langst haalbare rit vóór week −3 is < 60% van de verwachte doelduur.

---

## 4. PR-momenten (r4 §4.2, na review)
**Regels:** per blok van 4 wk **2 PR-momenten**: één **FTP-moment** en één **kort-PR-moment** (welke duren, volgt uit de fase) · een PR-moment **vervangt** een sleutelsessie van die week (§1.3), komt er nooit bij · overslaan = één tik, geen schuld · de maximale inspanning zelf duurt max 30 min · een nieuwe FTP wordt altijd **voorgesteld** (kader §9) · **records uit gewone ritten tellen ook** (R7), een PR-moment is een uitnodiging (Karsten 2015) · **eerst de poort van §8**; vóór de poort wordt een ⚠-PR-moment overgeslagen of vervangen door een submaximale variant (bv. 3×15 s krachtig, niet all-out). [P]/[H]

| Moment | Welke PR's | Waarom | Label |
|---|---|---|---|
| **FTP-moment: dag 6–7 van de herstelweek** | volgens §4.1 | Na een belastingsblok herstelt de prestatie bij lagere belasting (Aubry 2014, wel bij een taper van 4 wk na overbelasting: extrapolatie); de nieuwe FTP stuurt meteen het volgende blok | [P]/[H] |
| **Kort-PR-moment: week 1 na de herstelweek**, inhoud per fase: | Basis 15 s · 30 s (+ 5 min als er geen FTP-poging was) · Opbouw 2 · 5 min · Specifiek: Korte hellingen 15 s · 2 min / Heuvelachtig 5 · 10 min / Lange cols: **duurvermogen-poging** (§5) | Weinig vermoeidheid, speels; past bij de fase | [H] |
| **Taper vóór een A-doel** | geen; hoogstens een opener | Fris aan de start | [C] |
| **B-doel** | het B-doel zelf is het PR-moment van dat blok | Geen extra maximale dag | [H] |

- **Vervangt R8** (kader §8) gedeeltelijk: "geen maximale inspanning van 3–20 min in 6 wk" plant geen extra poging meer, maar zet het eerstvolgende FTP-moment op "aanbevolen". [H]
- **FTP-moment:** dag 6–7 van de herstelweek, met ≥ 2 lage of rustdagen ervoor, en de enige maximale inspanning van die week. Het schuift automatisch naar dag 1–2 van het volgende blok als de renner niet fris genoeg is (TSB < −10 of sessie-RPE de dag ervoor ≥ 7) of ziek was. [P]/[H] (07d, vraag 10)

### 4.1 FTP-pogingen: types en omrekening
| Type | Omrekening | Onzekerheid | Voor wie (default) | Label |
|---|---|---|---|---|
| **CP uit gewone ritten** (≥ **3** maximale inspanningen in 90 d, waarvan ≥ 1 van 3–5 min en ≥ 1 van 12–20 min) | eFTP = 0,96 × CP (§1.1) | alleen bruikbaar als de fit klopt: SEE(CP) ≤ 5% en W′ 6–30 kJ; een update verandert eFTP met hoogstens ±5%; anders de laatste test-eFTP, gelabeld *CP zwak* | iedereen, als de data volstaan | [P] (Karsten 2015) · [H] factor en kwaliteitsregels (07d) |
| **Rampetest ⚠** (maximaal, dus **pas na de poort**, §8) | 0,75 × beste 1 min, alleen bij één vast protocol (start 100 W, +20 W/min; +15 W/min voor lichte renners) | overschat bij anaeroob sterke renners, onderschat diesels; uitkomst "voorlopig", na 4–6 wk vervangen door CP-eFTP; < 1,5 of > 4,5 W/kg bij een Starter: laten bevestigen | Starter na de poort, wie nog nooit een maximale 20 min reed | [P] gangbare praktijk; geen peer-reviewde validatie in onze bronnen · [H] protocol (07d) |
| **Submaximale schatting** (vóór de poort) | 20 min op RPE 6–7 ("stevig maar beheerst") × 0,90, of uit HR | groot; altijd "voorlopig" | iedereen vóór de poort zonder bruikbare CP | [H] (07d) |
| **20-min-poging** | 0,95 × P20 | ± 9% individueel (Borszcz 2019; grotere bias in Lillo-Beviá et al. 2022); pacing moeilijk voor beginners | Gedreven en hoger, na ≥ 1 eerdere poging | [P] |
| **10-min-poging** | 0,90 × P10 | groter dan bij 20 min | wie geen 20 min wil; liefst gecombineerd met een 3-min-waarde → 2-punts-CP | [H] |

- **Betrouwbaarheidslabel van eFTP:** elke eFTP draagt een label: *test* · *CP goed* · *CP zwak* · *voorlopig* (rampetest of submaximale schatting) · *RPE*. Bij *CP zwak*, *voorlopig* of *RPE* gebruikt Eddy bredere zones en stuurt hij sessies meer op RPE. Bijna elke regel in v3 hangt aan eFTP, dus dit is het grootste systeemrisico. [H] (07d)

---

## 5. De 3 vermogens meten (r4 §2.3, D2)
| Vermogen | Meting | Bron in de data | "Onzeker" als | Label |
|---|---|---|---|---|
| **Drempelvermogen** | eFTP (§4.1), in W en W/kg | gewone ritten + FTP-momenten | geen geldige waarde in 6 wk | [P] |
| **Duurvermogen** (indicatief) | zie hieronder | lange duurritten (passief) + optioneel de duurvermogen-poging | < 2 geldige metingen in 12 wk | [P] concept (Maunder 2021) · [H] meting |
| **Explosiviteit** | beste 15 s · 30 s · 2 min van 90 d, seizoensbeste als referentie | gewone ritten + kort-PR-momenten | geen nieuwe waarde in 6 wk | [P] |

**Duurvermogen, meetmethode v3** [H] (vraag 7 voor de fysioloog):
1. **Persoonlijke arbeidsdrempel D:** het 75e percentiel van de kJ/kg van de eigen ritten ≥ 90 min in de laatste 12 wk, begrensd tussen 8 en 20 kJ/kg. Zo haalt elke renner D in zijn eigen lange ritten. (Ter info: een Recreant aan ± 1,8 W/kg rijdt in 2,5 u ± 16 kJ/kg.) [H]
2. **Primair, passief: ontkoppeling vermogen–hartslag (Pw:HR)** op gewone duurritten van ≥ 90 min in C2: het procentuele verschil in W per hartslag tussen de eerste en de tweede helft, na het eerste kwartier. Doel < 5%. Alleen ritten met een stabiel vermogen (variabiliteitsindex ≤ 1,10) en ≤ 25 °C als de temperatuur bekend is. Minder specifiek (warmte, vocht, cafeïne), maar veilig en vaak meetbaar. [P] (handboekpraktijk, Allen, Coggan & McGregor 2019) · [H] drempels (07d)
3. **Secundair, optioneel: de duurvermogen-poging** (#40): een duurblok in C2 tot D, dan **5 min maximaal**. Behoud = P5 vermoeid ÷ P5 fris, met als referentie een frisse 5-min-waarde van **≤ 4 wk oud**, bij dezelfde eFTP-periode. 5 min is haalbaarder voor recreanten en minder afhankelijk van motivatie dan 10 of 20 min; de duur is config (5–10 min). [H] (07d; Barsumyan 2025: 5 en 20 min dalen allebei met ± 10%)
4. **Niet meer:** "beste 10 min na D" uit willekeurige ritten. Die zijn zelden maximaal en meten vooral of de renner die dag diep ging. [H] (07d)
5. **Tonen:** tot de fysioloog oordeelt **als indicatie** ("je hartslag liep 3% weg op je rit van 2,5 u" of "je hield 93% vast na 14 kJ/kg"), niet als score met een harde doelwaarde. Aanvullend: langste rit van 6 wk (u en kJ/kg). [H]/[P]

- **Vermogensprofiel (spinnenweb):** assen 15 s · 30 s · 2 · 5 · 10 · 20 min; "nu (90 d)", "beste dit seizoen" en een stippellijn "wat je doel vraagt" (§3.3). [P] (vermogensprofiel: Allen, Coggan & McGregor 2019) · [H] keuze van de assen
- **Validatie:** golden tests per vermogen; eFTP en piekwaarden ≤ 2% van Intervals.icu (kader §1). [P]

---

## 6. Workoutbibliotheek (40, alleen de lijst)
Verdeling volgens r4 §4.1. Elke training schaalt van haar minimumduur tot 120 min (kader §10), is exporteerbaar en draagt haar sessie-doelzone (§1.2). [H] keuze en structuren · [P] klassieke formats (Allen, Coggan & McGregor 2019; Laursen & Buchheit 2019; Rønnestad 2015 voor 30/15; Seiler et al. 2013 voor 4×8). **⚠ = valt onder de poort van §8** (maximaal of all-out).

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
| 9 | Lange duurrit met voeding | Lange rit | laag | C2, KH volgens duur (§3.4) | alle |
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
| 39 | FTP-poging ⚠ | PR-moment | midden/hoog | volgens §4.1 (rampetest, 20 of 10 min) | FTP-moment |
| 40 | Duurvermogen-poging ⚠ | PR-moment | **hoog (stevig)** | duurblok in C2 tot D (§5), dan **5 min max** (configureerbaar 5–10). Uitzondering op "max 30 min": de rit duurt langer, de maximale inspanning 5 min. Optioneel (§5). Telt als de lange rit én het PR-moment van die week. Alleen als D haalbaar is. | Specifiek, lange cols |

Gewijzigd t.o.v. v0.1: #12 en #40 hoog · #30 "VO2 6×2" vervangen door "VO2 4×8" (Seiler et al. 2013) · ⚠-markering · KH volgens duur.

---

## 7. Afwijkingen van de huidige ETM (kader v2.1)
| # | Kader v2.1 | ETM v3 | Waarom | Raakt |
|---|---|---|---|---|
| A1 | Eén ETM ± 70/10/20 in **sessies**, met hoog ≤ 10% in tijd als grens | Piramidaal per **segment × fase × doelcategorie**, met tijdbanden afgeleid uit de sessies (§2, §3) | Research §1, §7: recreanten mogelijk beter met piramidaal; v2.1 rekende drempel tot hoog | kader §3, §3.1 |
| A2 | Basis 75/15/10, Opbouw 70/10/20 | Per segment, met een **VO2-dosis in minuten én %** | Research §3 | kader §3 |
| A3 | Drempel telt als hoog (sleutelsessie "Z3") | **Drempel = midden**; grens midden/hoog op 100% FTP | Zonelogica; FTP ≈ MLSS met marge | kader §2, §3, §5bis, §11 |
| A4 | Open vraag "sessies of tijd?" | **Plannen in sessies, meten en begrenzen in tijd**, met een vaste telwijze (§1.2) | Research §1.3 | kader §3, `STATUS.md` |
| A5 | Intensieve dag = Z3-dag; stevig per segment: Starter 0–1 · Recreant 1 · Gedreven 2 · Gevorderd 2–3 · Atleet 3 | **Stevige dag** incl. midden en lange rit met doelblok; max per segment: Starter **2** · Recreant **2** · Gedreven **3** · Gevorderd **3** · Atleet **4** (§1.3); Starter en Recreant **nooit 2 op rij** (kader §11: max 2 op rij); PR vervangt, komt er niet bij | Midden en een lange rit met doelblok tellen nu mee als stevig, dus het maximum stijgt mee; de echte hoog-dosis daalt (§2.2) | kader §5bis, §5ter, §11, R4 · **ADR-011** |
| A6 | Guardrail alleen op hoog-tijd | + midden ≤ **35/25/20%** volgens de uren en midden + hoog ≤ 40% | Meer midden vraagt een plafond | kader §11, §5ter |
| A7 | Duurvermogen alleen in "Beter dan ooit" en in de haalbaarheidscheck | **Derde as** voor iedereen: doel, indicatieve meting, lange rit met doel, duur-modifier per doel | Research §2 | kader §3.1, §5ter, §12 |
| A8 | Herstelratio per ambitie (2:1 of 3:1 volgens leeftijd) | **3:1 default**, 2:1 als voorstel bij R2/R3-signalen of op vraag | Research §4 | kader §4, §5ter |
| A9 | Pogingen via R8 en een kalibratieweek | **2 PR-momenten per blok**, typen + omrekening (§4.1) | r4 §4.2 + research §5 | kader §8 (R8), §9 |
| A10 | Doelprofiel → accenten (kader §6) | **4 doelcategorieën** (klimprofiel × duur-modifier) | r4 §4.4 | kader §6 |
| A11 | Conditiescore op Voortgang | **3 vermogens**; trainingsbasis in de belastingsgrafiek en de doelscore | D2 (ADR-015) | kader §12, §12bis |
| A12 | Bibliotheek ± 30 | **40**, met doelzone en ⚠-poort | r4 §4.1 | kader §10 |
| A13 | Programmalengte impliciet | **12/16/20 wk**, taperlengte volgens doelduur, lange-ritmomenten op week −6 tot −3 | research §6 | kader §4, §5, §3.1 |
| A14 | `feasibility.base_if` = 0,72 | **Herberekenen per segment** uit de geplande mix | De haalbaarheidscheck hangt aan de mix | kader §5ter |
| A15 | Kennis in `planner/config.yaml` + de skill | **Versiebeheerde data** in `methodology/v3/` (ADR-016) | r4 §5.1 | `CLAUDE.md`, ARCHITECTURE §2 |
| A16 | Alleen een gezondheidsdisclaimer | **Screening vóór deelname** + **poort** vóór maximale inspanningen (§8) | Riebe et al. 2015 | kader (intro), §9, §11 |
| A17 | KH 60–90 g/u bij > 2,5 u (kader §7) | KH **volgens ritduur** ook in training (§3.4) | Jeukendrup 2014 | kader §7, §3.1 |
| A18 | HR-modus: dezelfde training in HR-zones | HR-modus telt per sessie + sessie-RPE; bètablokkers → RPE (§8) | HR-vertraging, medicatie | kader §2, §10 |
| A19 | Laag < 75–80% FTP | Laag < **75%** (configureerbaar 70–80%) | Verborgen midden-tijd bij recreanten vermijden | kader §2 |
| A20 | Lange rit 2–3 u (± ≤ 70 km) voor iedereen (kader §3.1) | Lange rit **per segment**: Starter 60–90 min · Recreant 1,5–2,5 u · Gedreven 2–3,5 u · Gevorderd 3–4 u · Atleet 4–5 u (§2.1) | Duurvermogen als derde as; de lange rit schaalt mee met de uren | kader §3.1 |
| A21 | Fase **Herstel/transitie** na het doel (1–2 wk, kader §4) | Valt weg als aparte fase in de programma's van 12/16/20 wk (§2.4); na een A-doel start Eddy met 1–2 weken herstel vóór het volgende programma (Basis week 1) | Eenvoudiger fasekalender; het herstel na een doel blijft | kader §4 |
| A22 | Compensatie stopt bij "max 3 Z3-sessies, Z3-tijd ≤ ± 10%" (kader §5ter, §11; **ADR-011**) | Compensatie stopt bij hoog ≤ 10%, midden ≤ **35/25/20%** volgens de uren en midden + hoog ≤ 40% en de max stevige dagen per segment (§2.1, §1.3) | Drempel telt niet meer als hoog | kader §5ter, §11 · **ADR-011** |

**Conflict met een aanvaarde ADR:** A5, A14 en A22 wijzigen regels die **ADR-011** (Aanvaard) vastlegt: de stevige dagen per segment, de grenzen van de gedeeltelijke compensatie en `feasibility.base_if`. Dat gebeurt alleen als ADR-017 aanvaard wordt; tot dan geldt ADR-011. ADR-017 vermeldt dit.

**Ongewijzigd:** kernmetrics (§1), Coggan-zonegrenzen, A/B/C-doelen (§5), ramp per segment × ambitie (§5ter), paceplan (§7), R1–R7, R9–R10, doelscore-formule (§12bis).

---

## 8. Veiligheid, gezondheid en edge cases
**Screening en poort** [C] principe (Riebe et al. 2015) · [H] uitwerking:
- **Bij de onboarding:** een korte screening volgens het ACSM-algoritme (huidige activiteit, bekende hart-, vaat-, stofwisselings- of nierziekte, symptomen) en de vraag naar **bètablokkers of andere hartslagbeïnvloedende medicatie**. Daarnaast (07d): flauwvallen tijdens inspanning, hartkloppingen of onregelmatige hartslag, plotse hartdood in de familie vóór 50 jaar, bekende hoge bloeddruk, diabetes en roken. Bij een positieve uitkomst: "eerst langs je arts", en geen maximale of all-out formats en geen hoog tot de renner aanvinkt dat een arts toestemming gaf. Eddy stelt geen diagnose.
- **Medisch consult aanbevolen** voor mannen ≥ 45 en vrouwen ≥ 55 die inactief waren en hoog-intensief willen trainen (eventueel met een inspannings-ECG), naar analogie met de Europese richtlijn sportcardiologie (ESC 2020, uit 07d, bron nog te verifiëren). [P]/[H]
- **Poort vóór ⚠-trainingen** (maximale pogingen, sprints, all-out): ≥ 4 weken regelmatige training (≥ 2 sessies/week) in Eddy of historiek, **≥ 8 weken** voor wie inactief was bij de onboarding (< 1 sessie/week de voorbije 3 maanden) en voor Starters van 55+, én een afgeronde screening. **De rampetest en de LTHR-test zijn zelf maximaal en vallen ook onder de poort.** Tot dan: eFTP uit CP uit ritten of een submaximale schatting (§4.1), gemarkeerd "voorlopig", en alleen submaximale hoog-vormen (§2.2). [H] (07d)
- **Ziekte:** na koorts of een luchtweginfectie geen hoog en geen maximale inspanning tot ≥ 7 dagen zonder symptomen; daarna ± 1 week opbouwen. [P]/[H] (07d)
- **Stopsignalen** in elke ⚠-training en in de pogingsuitleg: pijn of druk op de borst, hartkloppingen of onregelmatige hartslag, ongewone kortademigheid, duizeligheid → stoppen en een arts raadplegen.
- **Sprints en staande starts** alleen binnen of op veilig, afgesloten terrein.

**HR-modus (geen vermogensmeter)** [P]/[H]:
- Zones uit **LTHR** (veldtest: 30 min gelijkmatig maximaal, gemiddelde HR van de laatste 20 min; Friel 2018; **pas na de poort**) of uit een bekende waarde; vóór de poort uit RPE.
- **Bètablokkers en calciumantagonisten** (zoals verapamil of diltiazem): HR-zones zijn ongeldig → RPE-modus, met dezelfde poort.
- Tellen per **sessie-doelzone + sessie-RPE** (Foster et al. 2001), niet per tijd in HR-zone.
- Hoog-trainingen in HR-modus: begrensd in **aantal herhalingen** (bv. max 2 sets 30/15), niet in HR-tijd.
- De 3 vermogens zijn niet beschikbaar; Voortgang toont belasting, langste rit en sessie-RPE-trend.

**Overige edge cases** [H]:
- **Weinig historiek:** segment uit de vraag in Afstemmen (kader §5ter); vermogens tonen "kalibratie".
- **Ziek / drukke week:** R1 en de snelle actie gaan voor; een gemist PR-moment schuift naar het volgende, nooit inhalen.
- **Taper:** geen PR-moment, geen midden-blokken > 10 min in de laatste 5 d.
- **Woon-werk:** telt in de tijdverdeling volgens §1.2; IF ≥ 0,85 = stevige dag.
- **Segmentwissel midden in een blok:** pas bij het begin van het volgende blok.

**Bekend risico buiten scope:** wielrennende masters hebben een verhoogd risico op lage botdichtheid en spiermassaverlies; ETM v3 bevat geen kracht- of botbelastende training. Zie "Niet in dit voorstel" (krachtmodule als volgende uitbreiding). [P]

---

## 9. Acceptatiecriteria (voor de latere bouwslice; nu toetsbaar als scenario)
- AC1 Given een Gedreven renner (8 u/wk, 5 sessies, Beter worden, Opbouw), When de week gepland wordt, Then bevat ze 1 midden- en 1 hoog-sleutelsessie, en in een week met doelblok (om de week) een lange rit met doelblok (3 stevige dagen, nooit 3 op rij), en ligt de geplande tijd in midden tussen 13 en 20% (≤ 25% guardrail) en in hoog ≤ 5%. · scenario
- AC2 Given een Recreant van 3 u/wk in week 1 van Basis, When de week gepland wordt, Then is er precies 1 submaximale hoog-prikkel (vóór de poort) met ≤ 6 min boven 100% FTP (= min(6 min opbouw, 12 min, 4% van 180 min)), en telt een interval aan 102% mee in die 6 min. · scenario
- AC3 Given een Gedreven renner met drempelsessies op ma en di, When de renner op wo een VO2-sessie wil zetten, Then weigert de guardrail ("3 stevige dagen op rij"). · scenario
- AC4 Given een Recreant met 3 sessies en een FTP-moment op dag 6 van de herstelweek, When de week gepland wordt, Then vervangt de FTP-poging de midden-sessie en zijn er max 2 stevige dagen. · scenario
- AC5 Given een duurvermogen-poging met P5 vermoeid 238 W na D en een frisse P5 van 250 W van 3 wk oud, When de metrics rekenen, Then is het behoud 95,2% (indicatief). Met een frisse P5 van 5 wk oud: "onzeker". · unit
- AC5b Given een duurrit van 120 min in C2 met VI 1,05 en W/slag 1,60 in de eerste helft (na 15 min) en 1,54 in de tweede, When de metrics rekenen, Then is de ontkoppeling 3,75% (< 5%, indicatief). · unit
- AC6 Given een taper vóór een A-doel, When PR-momenten gepland worden, Then is er geen. · scenario
- AC7 Given R3 ging 2× af in het lopende blok terwijl de belasting volgens plan was, When het volgende blok gepland wordt, Then stelt Eddy 2:1 voor en verandert er niets zonder bevestiging. Given 2× "Drukke week" zonder R2/R3, Then geen voorstel. · scenario
- AC8 Given een renner zonder afgeronde screening, When het menu wordt opgebouwd, Then verschijnt geen ⚠-training (ook geen rampetest of LTHR-test), is de eFTP CP uit ritten of een submaximale schatting met het label "voorlopig", en zijn de hoog-vormen submaximaal. · scenario
- AC9 Given de GPX's van de Ronde-cyclo, Luik-Bastenaken-Luik en de Marmotte, When `goals` de categorie toewijst, Then: Korte hellingen (duur +1) · Heuvelachtig (duur +1) · Lange cols. · golden
- AC10 Given een Recreant met een stevige sessie op dinsdag, When hij woensdag een sweetspot-sessie wil, Then weigert de guardrail ("geen 2 stevige dagen op rij voor Recreant"). · scenario
- AC11 Given een Marmotte-doel met een haalbare weektijd van 4,5 u, When de haalbaarheid wordt berekend, Then is het oordeel "niet verantwoord haalbaar" met een alternatief. · scenario
Nieuwe scenario's SC-16 e.v. komen in `references/scenarios.md` **na** de fysioloog-review (kader §13).

## AI-niveau en kost
Alles niveau 0 (tabellen, formules, config). €0. Geen LLM-call.

## Doelgroep-check (`eddy-merk`)
**PAST MITS** de extra structuur de keuzevrijheid niet aantast: PR-momenten vervangen een sessie en zijn overslaanbaar zonder schuld, 2:1 is een voorstel, de screening is kort en niet betuttelend, en de aanbeveling op Vandaag blijft één beslissing.

## Aannames
- De segmenten van ADR-011 vervangen Gertjans uren-categorieën (zelfde richting, aanvaarde grenzen).
- Alle segmenten piramidaal (niet "drempelgericht"): de bronnen steunen drempelgericht niet beter dan piramidaal (research §1.3).
- De ambitie schaalt het aantal sleutelsessies, niet het model.
- 2:1 niet op leeftijd alleen en niet op "Drukke week".
- Duurvermogen is indicatief tot de fysioloog oordeelt.
- Een B-doel is zelf het PR-moment van zijn blok.
- Vlakke doelen vallen onder Heuvelachtig, met de duur-modifier.

## Niet in dit voorstel
- Wijzigingen aan `eddy-training` en `bronnen.md` (pas na de fysioloog-review, via PR met scenario's en tests, kader §13 en ADR-014).
- Krachttraining en botbelasting voor masters: de AI-fysioloog raadt een optionele module aan (2× per week 20–30 min zware basisoefeningen, plus korte impact voor de botten; een krachtdag niet vóór een sleutelsessie). **Aanbevolen als volgende uitbreiding**, niet in v3 (07d).
- Vrouwspecifiek: geen planning volgens de cyclus (te weinig bewijs); wel later een optionele (peri)menopauzevraag en RED-S-signalen met doorverwijzing. Vraagt een sportarts (07d).
- Hitte (> 28 °C: lagere HR/RPE-doelen, drinkadvies) en hoogte.
- ML-personalisatie van de verdeling (later niveau 1).

## 10. Verwerking van de AI-fysio-antwoorden (v0.4)
> ⚠ **AI-review, geen vervanging van een fysioloog.** Een verse AI-agent beantwoordde de 15 vragen van het reviewpakket in de rol van onafhankelijke fysioloog, op basis van alleen het pakket (`docs/research/07d_ai-fysio-antwoorden.md`). De agent kon **geen enkele bron online controleren**; de nieuwe bronnen in 07d (o.a. ESC 2020, Jeukendrup 2017, Montero & Lundby 2017, Rønnestad & Mujika 2014, Mountjoy 2023) staan nog niet in research §9 en moeten nagekeken worden vóór ze in de skill komen.

| Vraag | Oordeel AI-fysio | Verwerking in v0.4 | Echte fysioloog/arts nodig? |
|---|---|---|---|
| 1 Model 3–6 u | akkoord (piramidaal) | ongewijzigd; "midden-accent onder 4 u" nog niet overgenomen (open) | nee |
| 2 Grens 100% | akkoord, tellen op bedoeling | §1.2: tellen op bedoeling, 5% overschot; buitenritten ook ≥ 20 s > 120% | nee |
| 3 CP-anker | aanpassen | §4.1: ≥ 3 inspanningen, SEE ≤ 5%, W′ 6–30 kJ, stap ≤ ±5%; eFTP-betrouwbaarheidslabel | validatie op echte data |
| 4 Plafonds | aanpassen | §2.1: midden 35/25/20% per uren, midden + hoog ≤ 40%; Lange cols midden 18–25% | nee |
| 5 Stevige dagen | akkoord + geen 2 op rij | §1.3: Starter en Recreant nooit 2 op rij; AC10 | nee |
| 6 VO2 week 1 | aanpassen | §2.2: opbouw 6 → 9 → 12 min; vóór de poort alleen submaximaal | **ja** (welke vormen vóór de poort) |
| 7 Duurvermogen meten | aanpassen | §5: primair Pw:HR-ontkoppeling < 5%; poging optioneel met 5 min; AC5/AC5b | **ja** (keuze van maat en duur) |
| 8 Duurvermogen trainen | akkoord, doelblok om de week | §2.1 Gedreven: doelblok om de week, 2×8 → 2×15 | nee |
| 9 Koolhydraten | aanpassen | §3.4: darmtraining vanaf ≥ 3 u tot 60 g/u, 90 g/u pas > 4 u; diabetes: geen getallen | **ja** (diabetes: arts/diëtist) |
| 10 FTP-moment | akkoord + vangnet | §4: dag 6–7, schuift bij TSB < −10 of ziekte | nee |
| 11 2:1 en leeftijd | akkoord (signalen) | §2.3: 55+ én Starter krijgt 2:1 voorgeselecteerd | nee |
| 12 Veiligheid | aanpassen (belangrijkste punt) | §8: rampetest en LTHR-test achter de poort, submaximale schatting vóór de poort, extra screeningsvragen, poort 8 wk voor inactieven en 55+ Starters, consultadvies, ziekteregel; AC8 | **ja, ook een sportarts** |
| 13 Gran fondo | aanpassen | §3.5: deterministische haalbaarheidsregel; AC11 | **ja** (praktijk en aansprakelijkheid) |
| 14 Doelwaarden | aanpassen | §3.3: Starter +5–12, Gedreven +2–5, Gevorderd +1–3, Atleet +0–2; −1 pp vanaf 60; terugkeerder +2 pp | nee (kalibreren met data) |
| 15 Wat ontbreekt | toevoegen | #33 en #34 niet voor Starter/Recreant; kracht, vrouwspecifiek en hitte in "Niet in dit voorstel" als volgende stap | **ja** voor RED-S en menopauze |
| §7 Atleet polariserend in tijd | nee, niet verplichten | ongewijzigd (in sessies polariserend, in tijd piramidaal) | nee |
| §7 Rampetest 0,75 | vast protocol, "voorlopig", grenzen | §4.1 | validatie |

**Wat vóór een publieke lancering écht een mens vraagt** (uit 07d): de screening, de doorverwijzing en de juridische positie (sportarts of cardioloog) · de veiligheidspoort en de vormen vóór de poort · medicatie en aandoeningen (bètablokkers, diabetes, hoge bloeddruk, voorkamerfibrillatie) · de haalbaarheidsdrempels van lange doelen · de vrouwspecifieke punten · een validatie van de duurvermogenmaat en de eFTP-factoren op echte gebruikers.

