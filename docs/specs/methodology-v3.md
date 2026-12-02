# Methodiek: Eddy Training Methodology v3 (ETM v3), voorstel
Design: n.v.t. (geen scherm; de UI-gevolgen lopen via briefing A van ronde 4)
Status: **VOORSTEL**, wacht op de review van een externe fysioloog (D5). Pas daarna een ADR-017 "Aanvaard", de update van `eddy-training` (kader + scenario's + tests, kader §13) en een bouwslice.
Doel (1 zin, waarde voor de drukke renner): elke renner krijgt een trainingsmix die past bij **zijn uren, zijn doel en zijn fase**, onderbouwd en uitlegbaar, in plaats van één 70/10/20 voor iedereen.
Modules (later): `methodology` (nieuw pakket met versiebeheerde data, ADR-016) · `planner` · `adapt` · `metrics` · `goals`
Bronnen: `docs/research/07_methodiek_v3.md` (research met labels), `docs/design/r4-feedback-en-requirements.md` (§1 D6, §2.3, §4, §5.3), `eddy-training` kader v2.1. AI-review: `docs/research/07c_ai-review_fysioloog.md`.
Labels: **[C]** consensus · **[P]** gangbare praktijk / beperkt bewijs · **[H]** eigen keuze. Elk getal hieronder is **config** (ADR-016), geen code.

---

## 0. ETM v3 in 8 regels
1. **Geen vaste 70/10/20 meer:** de verdeling hangt af van het **segment** (uren/week, kader §5ter), de **fase** en de **doelcategorie**.
2. **Weinig uren → meer midden** (sweetspot/drempel), **veel uren → piramidaal en dan polariserend**. De kern-doelgroep (Recreant, Gedreven) traint **piramidaal met een sterke midden-component**. [P] voor de richting, [H] voor de getallen
3. **Plannen in sessies, meten en begrenzen in tijd.** Het menu stuurt op sessie-doelzones; de guardrails bewaken de tijd in Z3 en in Z2.
4. **Drempel is midden**, niet hoog. "Hoog" = VO2max, anaeroob en sprint. (Correctie van de zonelogica, §2)
5. **Een korte VO2-prikkel vanaf week 1** (± 1 per week, dosis-beperkt), niet "20% van de tijd". [P]
6. **Duurvermogen is de derde as** naast drempel en explosiviteit: de lange rit krijgt in elke fase een doel, het vermogen wordt gemeten, en voeding wordt geoefend. [P]/[H]
7. **3:1 als default, 2:1 als keuze**, herstelweek −30–50% volume met 1–2 korte prikkels en een **PR-moment op het einde**. [P]/[H]
8. **PR-momenten per fase** en **4 doelcategorieën** sturen de mix en de doelwaarden van de 3 vermogens.

---

## 1. Begrippen en telwijze
| Begrip | Definitie in v3 | Label |
|---|---|---|
| **Laag (Z1)** | onder de 1e drempel ≈ < 75–80% FTP (Coggan Z1–Z2) | [P] |
| **Midden (Z2)** | tussen de drempels ≈ 76–105% FTP (Coggan Z3 tempo, sweetspot, Z4 drempel) | [P] (grenzen configureerbaar, kader §2) |
| **Hoog (Z3)** | boven de 2e drempel ≈ > 105% FTP (Coggan Z5–Z7) | [P] |
| **Sessie-doelzone** | de zone waarvoor een sessie bedoeld is (Tempo/Sweetspot/Drempel = midden; VO2max/Kort & explosief = hoog; Herstel/Duur = laag; Lange rit = laag, of midden als het doelblok ≥ 20 min in midden ligt) | [H] |
| **Stevige dag** | een dag met een midden- of hoog-sleutelsessie, een PR-moment, een lange rit met een doelblok (≥ 20 min midden of ≥ 5 min hoog), of een woon-werkrit met IF ≥ 0,85. Max 2 op rij en max 3 per week (kader §11, nu op stevige dagen in plaats van Z3-sessies). | [H] (vervangt "intensieve dag = Z3" in kader §5bis/§11) |
| **Telwijze** | **plannen** in sessie-doelzones (per 7 d en 28 d) · **meten** in tijd-in-zone uit de uitgevoerde ritten · **guardrails** in tijd | [H] (beslist de open vraag van kader §3 "sessies of tijd": beide, elk met een rol) |

---

## 2. Methodiek per uren-categorie (segmenten van kader §5ter)
We gebruiken de **5 segmenten van ADR-011** in plaats van Gertjans grenzen (0–5 / 5–10 / 10–15 / 15–20 / 20+): geen bron onderbouwt die grenzen beter (research §7 G3), en de segmenten zijn aanvaard. Mapping: Gertjans 0–5 u ≈ Starter + Recreant · 5–10 u ≈ Gedreven · 10–15 u = Gevorderd · 15–20 en 20+ ≈ Atleet.

### 2.1 Defaults per segment (ambitie "Beter worden", fase Opbouw)
| Segment | Uren/wk | Model | Sessies/wk | Sleutelsessies | Tijd laag / midden / hoog (doel) | Lange rit | Label |
|---|---|---|---|---|---|---|---|
| **Starter** | < 3 | Drempelgericht | 2–3 | 1 midden, + 0–1 korte hoog-prikkel | 60–70 / 25–35 / ≤ 5% | 60–90 min, laag | [H] |
| **Recreant** | 3–6 | Drempelgericht → piramidaal | 3–5 | 1 midden + 1 hoog | 65–75 / 20–30 / ≤ 7% | 1,5–2,5 u met een midden-blok | [H] |
| **Gedreven** (kern) | 6–10 | Piramidaal met sterke midden-component ("hybride") | 4–6 | 1 midden + 1 hoog (+ midden-blok in de lange rit) | 72–80 / 15–22 / ≤ 8% | 2–3,5 u met een doelblok op het einde | [H] |
| **Gevorderd** | 10–15 | Piramidaal | 5–8 | 2–3 (min. 1 midden, 1 hoog) | 78–83 / 10–15 / 5–8% | 3–4 u | [H] |
| **Atleet** | 15–25 | Piramidaal (Basis) → polariserend (Opbouw, Specifiek) | 7–12 | 3 | 80–85 / 5–10 / 6–10% | 4–5 u, back-to-back weekends | [P] richting (Seiler & Kjerland 2006) · [H] getallen |

- **Harde guardrail blijft:** tijd in hoog ≤ 10% van de weektijd (kader §3, §11). De doelbanden hierboven zitten eronder. [H]
- **Max stevige dagen per week:** 2 (Starter) · 3 (Recreant, Gedreven, Gevorderd) · 4 (Atleet); altijd max 2 op rij. [H]
- **Midden-guardrail (nieuw):** tijd in midden ≤ 35% van de weektijd. Reden: midden is vermoeiend en verdringt de herstelcapaciteit voor de hoog-sessie. [H]
- **Ambitie schaalt het aantal sleutelsessies, niet het model:** Onderhouden = 1 sleutelsessie (wisselend midden/hoog) · Beter worden = de tabel · Beter dan ooit = de tabel + doelblok in de lange rit in elke fase. [H] (kader §5ter blijft voor ramp en doel-CTL)
- **Compensatie (kader §5ter) volgt v3:** bij te weinig tijd eerst langere midden-blokken in de geplande sessies, dan pas een extra sleutelsessie; stop aan de eerste guardrail. Ongewijzigd in volgorde; nieuw is de midden-guardrail van 35%. [H]

### 2.2 Verschuiving per fase (Recreant en Gedreven; de andere segmenten analoog)
| Fase | Midden | Hoog | Lange rit | Label |
|---|---|---|---|---|
| **Basis** | 1× tempo/sweetspot (bv. 2×15–3×15 min) | **1× korte VO2- of neuromusculaire prikkel vanaf week 1**, max **10–12 min** tijd in Z5+ per week (bv. 2×8×30/15 s of 6×10 s sprints in een duurrit) | laag, langer wordend; voeding oefenen | [P] prikkel (Milanović 2015, Rønnestad 2015) · [H] dosis |
| **Opbouw** | 1× drempel / over-unders | 1× VO2 (korte of lange intervallen), max 15–20 min in Z5+ per week | met een midden-blok (2×10–2×20 min) | [P]/[H] |
| **Specifiek** | volgens de doelcategorie (§3) | volgens de doelcategorie (§3) | de meest doelgelijke sessie van de week | [P] |
| **Herstelweek** | geen lange blokken | 1–2 korte prikkels (opener, korte PR's) | korter, laag | [P] (Bosquet 2007, extrapolatie) |
| **Taper** | kort, op doelvermogen | korte openers | geen lange rit in de laatste 5–7 d | [C] (Bosquet 2007; kader §5 ongewijzigd) |

### 2.3 Herstelritme
- **3:1 is de default** voor alle segmenten. [P]
- **2:1 is een keuze** in "Plan aanpassen", en Eddy **stelt het voor** (nooit automatisch) als: de renner ≥ 2× "Drukke week" in de laatste 4 weken gebruikte, of de renner 50+ is en het zelf aangeeft bij het afstemmen. [H] (research §4: geen vergelijkende studie; leeftijd alleen is te zwak als regel)
- **Herstelweek:** −30–50% van de weekpunten van de vorige belastingsweek (default −40%), frequentie zoveel mogelijk behouden, 1–2 korte prikkels, PR-moment op dag 6–7 (§4). [P]

### 2.4 Programma's van 12 / 16 / 20 weken
Achterwaarts vanaf het A-doel. De laatste herstelweek van Specifiek valt samen met het begin van de taper. [P] structuur · [H] lengtes

| Programma | Basis | Opbouw | Specifiek | Taper | Herstelweken |
|---|---|---|---|---|---|
| 12 wk | 4 (3+1) | 4 (3+1) | 3 | 1 | 2 + taper |
| 16 wk | 4 (3+1) | 8 (2× 3+1) | 3 | 1 | 3 + taper |
| 20 wk | 8 (2× 3+1) | 8 (2× 3+1) | 3 | 1 | 4 + taper |
| > 20 wk | herhaal Basis/Opbouw-blokken van 4 wk; Specifiek + taper blijven 4 wk | | | | |

- Taper 7–14 d (kader §5): bij een doel < 3 u volstaat 7 d; bij ≥ 5 u of een lange-cols-doel 10–14 d (Specifiek wordt dan 2 wk). [C] taperprincipe · [H] koppeling aan duur
- Bij 2:1 worden de blokken 3 weken (2+1); het aantal herstelweken stijgt. [H]
- Zonder doel ("Fitter worden"): rollende blokken van 4 wk Basis/Opbouw, elke 3e blok een "Specifiek"-blok op drempel. [H]

---

## 3. Doelcategorieën en hun trainingsmix (r4 §4.4)
De categorie wordt **voorgesteld** uit het doelprofiel (kader §6, `routes`) en is aanpasbaar door de renner. [H]

**Toewijzingsregel (voorstel)** [H]:
1. ≥ 2 beklimmingen > 20 min, of totale klimtijd > 45 min in klimmen > 10 min → **Lange cols / gran fondo**
2. anders: verwachte duur ≥ 4,5 u en ≥ 1.500 Hm → **Heuvelachtig, lang**
3. anders: ≥ 60% van de klimtijd in klimmen < 5 min → **Korte hellingen / klassiekers**
4. anders (vlak of gemengd) → **Heuvelachtig, lang** als ≥ 4,5 u, anders **Korte hellingen**
5. geen doel → **Fitter worden**

### 3.1 Mix in de fase Specifiek (Gedreven; voor andere segmenten schaalt het aantal sleutelsessies mee met §2.1)
| Categorie | Midden-sessie | Hoog-sessie | Lange rit | Prioriteit van de 3 vermogens | Label |
|---|---|---|---|---|---|
| **Korte hellingen / klassiekers** (Omloop, Ronde, In Flanders Fields, Brabantse Pijl) | over-unders, drempel 4×8 min met aanzet | 30/15 s, 6–10 × 1 min, 5×3 min | 2,5–3,5 u met herhaalde aanzetten van 1–2 min in de laatste 90 min | explosiviteit = drempel > duurvermogen | [P] noden · [H] sessies |
| **Heuvelachtig, lang** (Luik-Bastenaken-Luik) | drempel 3×12–2×20 min | 5×4 min VO2 | 3,5–4,5 u, klimmen op 90–100% FTP in het laatste derde | drempel > duurvermogen > explosiviteit | [P]/[H] |
| **Lange cols / gran fondo** (Marmotte, Étape, Ötztaler, Quebrantahuesos, Maratona) | sweetspot/tempo 2×20–3×30 min, deels lage cadans | 1× per 2 weken VO2 (onderhoud) | de langste rit van het plan; tempoblokken in het laatste uur; 60–90 g KH/u oefenen; 2–3× 90–120 km (kader §3.1) | **duurvermogen** > drempel > explosiviteit | [P] noden (Clark 2019 voor KH) · [H] sessies |
| **Fitter worden** (geen datum) | wisselend sweetspot/drempel | wisselend kort/lang VO2 | 1,5–3 u, laag | drempel > explosiviteit = duurvermogen | [H] |

### 3.2 Tijdverdeling in Specifiek per categorie (Gedreven, doelband)
| Categorie | Laag / midden / hoog | Label |
|---|---|---|
| Korte hellingen | 72–78 / 12–18 / 6–9% | [H] |
| Heuvelachtig, lang | 74–80 / 15–20 / 5–7% | [H] |
| Lange cols | 75–82 / 15–22 / 3–5% | [H] |
| Fitter worden | 72–80 / 15–22 / ≤ 8% | [H] |

### 3.3 Doelwaarden van de 3 vermogens (startwaarden)
Altijd ten opzichte van de **eigen** waarde van de renner (zoals kader §12). [H] voor alle getallen.
| Vermogen | Korte hellingen | Heuvelachtig, lang | Lange cols | Fitter worden |
|---|---|---|---|---|
| Drempel (eFTP, W/kg) | nu + 4–6% | nu + 5–7% | nu + 4–6% | nu + 5–8% |
| Duurvermogen (behoud, §5) | ≥ 90% | ≥ 93% | ≥ 95% | ≥ 90% |
| Explosiviteit (15 s · 30 s · 2 min) | beste van 12 m + 3% | beste van 12 m | beste van 12 m − 5% toegelaten | beste van 12 m |
- De drempelwinst wordt begrensd door de ambitie en de programmalengte (bv. "Onderhouden" = nu ± 2%). [H]
- Duurvermogen: het doel geldt bij de **kJ/kg-drempel van de doelcategorie** (§5). [H]

---

## 4. PR-momenten per fase (r4 §4.2, na review)
Regels: 1, soms 2 PR-momenten per blok · overslaan = één tik, geen schuld · de poging zelf duurt max 30 min · een PR-moment is een **stevige dag** voor de guardrails (kader §11) · een nieuwe FTP wordt altijd **voorgesteld**, nooit stil doorgevoerd (kader §9). **PR's uit gewone ritten tellen ook** (R7): een PR-moment is een uitnodiging, geen enige bron. [P] (Karsten 2015)

| Moment | Welke PR's | Waarom | Label | Wijziging t.o.v. r4 |
|---|---|---|---|---|
| **Dag 6–7 van de herstelweek** | 20 min (FTP) **of** 10 min; alternatief rampetest | Na een belastingsblok herstelt de prestatie binnen 1–2 weken lagere belasting (Aubry 2014); de nieuwe FTP stuurt meteen het volgende blok | [P] | Gepreciseerd: "laatste 1–2 dagen" = dag 6–7, met de lange rit dan op dag 5 of weg |
| **Week 1 na de herstelweek** | 1 sessie korte PR's: 15 s · 30 s · 2 min (5 min alleen als er geen FTP-poging was) | Weinig vermoeidheid, speels | [H] | 5 min alleen als alternatief, om niet 2 maximale aerobe pogingen in 4 dagen te hebben |
| **Basis** | 15 s · 30 s · 5 min | Neuromusculair + VO2, kleine belasting | [H] | ongewijzigd |
| **Opbouw** | 2 min · 5 min · 10 min | Past bij de intensievere blokken | [H] | ongewijzigd |
| **Specifiek** | Korte hellingen: 2 · 5 min · Heuvelachtig: 10 · 20 min · Lange cols: 20 min + **duurvermogen-poging** (10 min na ± 15–20 kJ/kg) | Hoe meer duurvermogen het doel vraagt, hoe later en langer | [H] | Duurvermogen-poging toegevoegd |
| **Taper vóór een A-doel** | geen PR-moment; hoogstens een opener | Fris aan de start | [C] | ongewijzigd |
| **B-doel** | het B-doel zelf is het PR-moment (data uit de rit) | Geen extra maximale dag | [H] | nieuw |

- **Open vraag voor de fysioloog** (Q8 in het reviewpakket): einde herstelweek of begin volgend blok voor de FTP-poging.
- Vervangt **R8** gedeeltelijk: R8 ("poging in de volgende onbelaste build-week") wordt "het eerstvolgende PR-moment". [H]

---

## 5. De 3 vermogens meten (r4 §2.3, D2)
| Vermogen | Meting | Bron in de data | Wanneer "onzeker" | Label |
|---|---|---|---|---|
| **Drempelvermogen** | eFTP uit het CP-model (2-parameter, kader §1) op de beste inspanningen van 3–20 min van de laatste 90 d, plus geldige pogingen; getoond in W en W/kg | gewone ritten + PR-momenten | geen maximale inspanning van 3–20 min in 6 wk (R8) | [P] (Karsten 2015; Borszcz 2019 voor de beperking van P20 × 0,95) |
| **Duurvermogen** | **Behoud** = beste 10 min na ≥ D kJ/kg ÷ beste 10 min fris (beide laatste 90 d), D volgens doelcategorie: Korte hellingen 10 · Heuvelachtig 15 · Lange cols 20 kJ/kg. Arbeid **vóór** het meetvenster telt alleen mee met de intensiteit erbij (kJ boven CP apart bijhouden). | lange ritten + duurvermogen-poging | geen rit met ≥ D kJ/kg in 6 wk, of minder dan 2 geldige metingen | [P] concept (Maunder 2021; Sánchez-Jiménez 2025) · [H] D-waarden, 10 min en de ratio |
| | **Aanvullend (tekst, geen score):** langste rit van 6 wk (u en kJ/kg) en decoupling (Pw:HR) op de lange rit | lange ritten | – | [P] |
| **Explosiviteit** | beste 15 s · 30 s · 2 min van 90 d, met de seizoensbeste als referentie | gewone ritten + PR-momenten | geen nieuwe waarde in 6 wk | [P] |

- **Waarom 10 min en niet 5 of 20:** bij amateurs was het verschil na vermoeiing zichtbaar op 20 min maar niet op 5 min (Barsumyan 2025, n = 14); 20 min na 3 u is voor de doelgroep een zware vraag. 10 min is een compromis en ligt op een as van het vermogensprofiel. [H] (Q11 voor de fysioloog)
- **Vermogensprofiel (spinnenweb):** assen 15 s · 30 s · 2 · 5 · 10 · 20 min; "nu (90 d)", "beste dit seizoen" en een stippellijn "wat je doel vraagt" (§3.3). [P]
- **Validatie:** de golden tests (kader §1) krijgen per vermogen een FIT met een verwachte waarde; eFTP en piekwaarden ≤ 2% van Intervals.icu. [P]

---

## 6. Workoutbibliotheek (40, alleen de lijst)
Verdeling volgens r4 §4.1. Elke training schaalt van haar minimumduur tot 120 min (kader §10), is exporteerbaar en draagt haar sessie-doelzone (§1). [H] voor de keuze en de structuren; [P] voor de klassieke formats (Allen, Coggan & McGregor 2019; Laursen & Buchheit 2019; Rønnestad 2015 voor 30/15).

| # | Naam (werktitel) | Categorie | Doelzone | Kern | Vooral voor |
|---|---|---|---|---|---|
| 1 | Losrijden | Herstel | laag | Z1 constant | alle |
| 2 | Herstel met cadans | Herstel | laag | Z1 + 6×30 s hoge cadans | alle |
| 3 | Activatie | Herstel | laag | Z1 + 3×10 s licht aanzetten | dag vóór doel/PR |
| 4 | Duur constant | Duur | laag | Z2 constant | alle |
| 5 | Duur met cadansblokken | Duur | laag | Z2 met 4×5 min wisselende cadans | Basis |
| 6 | Duur met sprintjes | Duur | laag | Z2 + 6×8 s sprint | Basis, klassiekers |
| 7 | Duur met tempo-afsluiter | Duur | laag | Z2, laatste 10–15 min tempo | duurvermogen |
| 8 | Duur lage cadans | Duur | laag | Z2 + 4×5 min 60–70 rpm | cols |
| 9 | Lange duurrit met voeding | Lange rit | laag | Z2, 60–90 g KH/u oefenen | alle |
| 10 | Lange rit + doelblok op het einde | Lange rit | midden | Z2, in het laatste uur 2×10–2×15 min sweetspot | duurvermogen, Beter dan ooit |
| 11 | Lange rit klimmen op doelvermogen | Lange rit | midden | Z2 + klimmen op paceplanvermogen | cols |
| 12 | Lange rit met herhaalde aanzetten | Lange rit | midden | Z2 + 6–10 × 1–2 min boven drempel in de laatste 90 min | klassiekers |
| 13 | Tempo 2×20 | Tempo/Sweetspot | midden | 2×20 min Z3 | Basis |
| 14 | Sweetspot 3×10 | Tempo/Sweetspot | midden | 3×10 min 88–94% | Basis, Starter |
| 15 | Sweetspot 2×20 | Tempo/Sweetspot | midden | 2×20 min 88–94% | Opbouw, cols |
| 16 | Sweetspot klim lage cadans | Tempo/Sweetspot | midden | 3×15 min 88–92% @ 60–70 rpm | cols |
| 17 | Sweetspot piramide | Tempo/Sweetspot | midden | 10-15-10 min | Basis |
| 18 | Tempo met aanzetten | Tempo/Sweetspot | midden | 2×15 min tempo, elke 3 min 10 s hard | klassiekers |
| 19 | Lange sweetspot | Tempo/Sweetspot | midden | 1×40–60 min 85–90% | cols, Gevorderd |
| 20 | Drempel 3×10 | Drempel | midden | 3×10 min 95–100% | Opbouw |
| 21 | Drempel 2×15 | Drempel | midden | 2×15 min 95–100% | Opbouw |
| 22 | Drempel 2×20 | Drempel | midden | 2×20 min 95–100% | Specifiek heuvel |
| 23 | Over-unders | Drempel | midden | 3×9 min (2 min 95% / 1 min 105%) | klassiekers |
| 24 | Drempel met startaanzet | Drempel | midden | 4×8 min, elk begin 20 s hard | klassiekers |
| 25 | Klimsimulatie drempel | Drempel | midden | 3×12 min 95–100% lage cadans | cols, heuvel |
| 26 | 30/15 | VO2max | hoog | 2–3 × (10–13 × 30 s / 15 s) | alle, vanaf Basis |
| 27 | 40/20 | VO2max | hoog | 2–3 × (8 × 40 s / 20 s) | Basis, klassiekers |
| 28 | VO2 5×3 | VO2max | hoog | 5×3 min 110–120% | Opbouw |
| 29 | VO2 5×4 | VO2max | hoog | 5×4 min 106–115% | Opbouw, heuvel |
| 30 | VO2 6×2 | VO2max | hoog | 6×2 min 115–120% | klassiekers |
| 31 | VO2 30/30 | VO2max | hoog | 2 × 10 × 30 s / 30 s | Starter, Recreant |
| 32 | Sprints | Kort & explosief | hoog | 8×10 s max, volledig herstel | alle |
| 33 | Staande starts | Kort & explosief | hoog | 6×15 s uit lage snelheid | klassiekers |
| 34 | 30 s all-out | Kort & explosief | hoog | 4–6 × 30 s | klassiekers |
| 35 | 1-min-herhalingen | Kort & explosief | hoog | 8×1 min 130%, 2 min herstel | klassiekers |
| 36 | Hellingsimulatie | Kort & explosief | hoog | 10 × 45 s 130% met tempo-herstel | klassiekers |
| 37 | Korte PR's | PR-moment | hoog | 15 s · 30 s · 2 min | week 1 na herstelweek |
| 38 | 5-min-poging | PR-moment | hoog | 5 min max (+ 15 s) | Basis, Opbouw |
| 39 | FTP-poging | PR-moment | midden/hoog | 20 min of 10 min max; alternatief rampetest | dag 6–7 herstelweek |
| 40 | Duurvermogen-poging | PR-moment | midden | duurblok tot ± 15–20 kJ/kg, dan 10 min max | Specifiek, lange cols |

---

## 7. Afwijkingen van de huidige ETM (kader v2.1)
| # | Kader v2.1 | ETM v3 | Waarom | Raakt |
|---|---|---|---|---|
| A1 | Eén ETM: 70/10/20 "veel hoog", voor iedereen | Verdeling per **segment × fase × doelcategorie** (§2, §3) | Research §1, §7 G1/G3: geen bron voor 20% hoog bij recreanten; recreanten mogelijk beter met piramidaal | kader §3, §3.1 |
| A2 | Basis 75/15/10, Opbouw 70/10/20 | Per segment, met een **dosisgrens voor hoog in tijd** (Basis max 10–12 min Z5+ per week) | Research §3 | kader §3 |
| A3 | Drempel/threshold telt als "hoog" (sleutelsessie Z3) | **Drempel = midden**; hoog = VO2, anaeroob, sprint | Zonelogica van het 3-zonemodel (kader §2) | kader §3, §5bis, §11 |
| A4 | Open vraag "sessies of tijd?" | **Plannen in sessies, meten en begrenzen in tijd** | Research §1.3 (telmethode bepaalt het getal) | kader §3, `STATUS.md` |
| A5 | Intensieve dag = Z3-dag | **Stevige dag** = midden- of hoog-sleutelsessie, PR-moment of woon-werk IF ≥ 0,85 | Midden is ook vermoeiend; anders mag 3× drempel op rij | kader §5bis, §11, R4 |
| A6 | Guardrail alleen op Z3-tijd (≤ 10%) | + **midden-guardrail ≤ 35%** van de weektijd | Meer midden vraagt een eigen plafond | kader §11, §5ter compensatie |
| A7 | Duurvermogen alleen in "Beter dan ooit" en in de haalbaarheidscheck | **Derde as** voor iedereen: doel per categorie, meting (§5), lange rit met doel in elke fase | Research §2 | kader §3.1, §5ter, §12 |
| A8 | Herstelratio per ambitie (Beter dan ooit: 2:1 of 3:1 volgens leeftijd/historiek) | **3:1 default**, 2:1 als keuze, voorgesteld bij vaak "Drukke week" of op vraag (50+) | Research §4, §7 G5 | kader §4, §5ter |
| A9 | Pogingen via R8 en een kalibratieweek | **PR-momenten per fase** (§4); R8 → "eerstvolgende PR-moment" | r4 §4.2 + research §5 | kader §8 (R8), §9 |
| A10 | Doelprofiel → accenten (kader §6) | **4 doelcategorieën** met een toewijzingsregel, een mix per fase en doelwaarden voor de 3 vermogens | r4 §4.4 | kader §6 |
| A11 | Conditiescore (prestatie + trainingsbasis) op Voortgang | **3 vermogens** (drempel, duur, explosiviteit); trainingsbasis leeft verder in de belastingsgrafiek en de doelscore | D2 (ADR-015) | kader §12, §12bis |
| A12 | Workoutbibliotheek ± 30 | **40**, met sessie-doelzone per training | r4 §4.1 | kader §10 |
| A13 | Programmalengte impliciet | **12 / 16 / 20 wk** met vaste faseverdeling | r4 §5.3, research §6 | kader §4 |
| A14 | `feasibility.base_if` = 0,72 (ETM-mix) | **Herberekenen per segment** (meer midden → hogere gemiddelde IF, bv. ± 0,74–0,76 voor Gedreven) | De haalbaarheidscheck hangt aan de mix | kader §5ter |
| A15 | Kennis in `planner/config.yaml` + de skill | Kennis als **versiebeheerde data** in `methodology/v3/` (ADR-016); de skill blijft de leesbare bron | r4 §5.1 | `CLAUDE.md` "Config boven code", ARCHITECTURE §2 |

**Ongewijzigd:** kernmetrics (§1), zonegrenzen (§2), taper en A/B/C (§5), ramp per segment × ambitie (§5ter), paceplan (§7), R1–R7, R9–R10, veiligheidsgrenzen (behalve A5/A6), doelscore-formule (§12bis).

---

## 8. Regels en edge cases
- **Weinig historiek:** segment uit de vraag in Afstemmen (kader §5ter); vermogens tonen "kalibratie" tot er data is; duurvermogen "nog onvoldoende data" tot 2 geldige metingen. [H]
- **Geen powermeter (HR-modus):** de 3-zoneverdeling op HR-zones (LTHR); de 3 vermogens zijn dan **niet beschikbaar** (alleen langste rit en decoupling). [P]
- **Ziek / drukke week:** R1 en de snelle actie gaan voor; een gemist PR-moment schuift naar het eerstvolgende moment, nooit inhalen. [H]
- **Taper:** geen PR-moment, geen midden-blokken > 10 min in de laatste 5 d. [C]/[H]
- **Woon-werk:** telt in de tijdverdeling volgens de werkelijke zones; IF ≥ 0,85 = stevige dag. [H]
- **Segmentwissel midden in een blok:** pas bij het begin van het volgende blok. [H]

## 9. Acceptatiecriteria (voor de latere bouwslice; nu toetsbaar als scenario)
- AC1 Given een Gedreven renner (8 u/wk, Beter worden, Opbouw), When de week gepland wordt, Then bevat ze 1 midden- en 1 hoog-sleutelsessie en een lange rit met een midden-blok, en is de geplande tijd in hoog ≤ 8% en in midden ≤ 35%. · scenario
- AC2 Given een Recreant in week 1 van Basis, When de week gepland wordt, Then staat er precies 1 hoog-prikkel met ≤ 12 min in Z5+. · scenario
- AC3 Given 2 drempelsessies op ma en di, When de renner op wo een VO2-sessie wil zetten, Then weigert de guardrail ("3 stevige dagen op rij"). · scenario
- AC4 Given dag 6 van een herstelweek en geen poging in 6 wk, When Vandaag laadt, Then is de aanbeveling de FTP-poging en staat "Overslaan" als één tik. · scenario
- AC5 Given een lange-cols-doel en een rit met 22 kJ/kg waarin de beste 10 min na 20 kJ/kg 238 W is en de frisse beste 10 min 250 W, When de metrics rekenen, Then is het duurvermogen-behoud 95,2%. · unit
- AC6 Given een taper vóór een A-doel, When PR-momenten gepland worden, Then is er geen. · scenario
- AC7 Given ≥ 2× "Drukke week" in 4 weken, When het volgende blok gepland wordt, Then stelt Eddy 2:1 voor (bevestigen nodig) en verandert er niets zonder bevestiging. · scenario
Nieuwe scenario's SC-16 e.v. komen in `references/scenarios.md` **na** de fysioloog-review (kader §13).

## AI-niveau en kost
Alles niveau 0 (tabellen, formules, config). €0. Geen LLM-call.

## Doelgroep-check (`eddy-merk`)
**PAST MITS** de extra structuur (fases, PR-momenten, 3 vermogens) de keuzevrijheid niet aantast: PR-momenten zijn overslaanbaar zonder schuld, 2:1 is een voorstel, en de aanbeveling op Vandaag blijft één beslissing.

## Aannames
- De segmenten van ADR-011 vervangen Gertjans uren-categorieën (zelfde richting, aanvaarde grenzen).
- De ambitie schaalt het aantal sleutelsessies, niet het model.
- 2:1 wordt niet op leeftijd alleen gekozen.
- Het duurvermogen meet op 10 min met een kJ/kg-drempel per doelcategorie.
- Een B-doel is zelf het PR-moment van zijn blok.
- "Vlak en lang" krijgt geen eigen categorie in v3 (valt onder Heuvelachtig, lang of Korte hellingen).

## Niet in dit voorstel
- Wijzigingen aan `eddy-training` (pas na de fysioloog-review, via PR met scenario's en tests, kader §13 en ADR-014).
- Krachttraining, voeding buiten KH-oefening op de lange rit, hoogte, hitte.
- ML-personalisatie van de verdeling (later niveau 1, met de logs van kader §5bis).
