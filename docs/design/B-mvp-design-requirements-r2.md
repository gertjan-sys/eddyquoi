# Eddy MVP · Design-requirements ronde 2 (variant B · "Eén vraag")

> **Voor:** de designer (Claude Code met `figma-generate-design` + `frontend-design`), te toetsen aan `eddy-merk`.
> **Bron:** Gertjans feedback op de Figma-pagina "B · Eén vraag — MVP" (1/12/2026), telkens op de eerste variant per rij.
> **Status:** input voor G1-ronde 2. Waar een keuze nog open staat, staat de **default** erbij: ontwerp die, en toon het alternatief alleen als het in dit document gevraagd wordt.
> **Labels:** [C] consensus · [P] gangbare praktijk · [H] hypothese/eigen keuze. Alle getallen zijn config, niet hardcoded.

---

## 0. Samenvatting in 10 regels
1. **Tijd is variabele nummer 1.** Eén duurcomponent (slider 10 → 120 min + "Langer…") overal: Vandaag, Weekplan, Dag aanpassen, WhatsApp.
2. **Trainingen zijn fysiologie, geen locatie.** Binnen/buiten/woon-werk/Zwift verdwijnen als eigenschap van een training. De bestemming kies je pas bij **export**.
3. **Vandaag wordt het startscherm vlak vóór het trainen:** slider bovenaan → aanbevolen training mét profiel → "waarom" → export → alternatieven voor dezelfde duur → je week.
4. **De check-in verdwijnt.** De engine gebruikt je data stil; we tonen geen dag-analyse ("uitgerust", "benen fris").
5. **Workout-detail wordt overbodig:** alles staat uitklapbaar op Vandaag. Export (Zwift, Garmin/Wahoo) kan vanop Vandaag. Trainer-modus in Eddy valt weg.
6. **Onboarding:** standaardweek eruit · eerst Doel, dan Afstemmen · beide "later invullen" · 3 ambities (Genieten valt weg) · uren en sessies zijn persoonlijk · aanbevolen doelscore per doel.
7. **Week:** start vanuit de training (categorie-iconen), "Vrij" bestaat niet (= Rust), snelle acties achter één knop, meerdere trainingen per dag, eigen minuten.
8. **Na de rit:** gepland versus gereden als basis, plus Intervals-achtige diepte.
9. **Voortgang:** trainingsbasis / vermoeidheid / frisheid naar het doel toe, plus hoe we je conditie evalueren. De "+6%"-kaarten gaan weg.
10. **Nieuw: Eddy op WhatsApp.** Training opvragen, kiezen en naar je toestel sturen zonder de app te openen (flows W1–W7).

---

## 1. Globale regels (gelden op alle schermen)

### 1.1 De duurcomponent (`DurationPicker`) · nieuw kerncomponent
| Eigenschap | Requirement |
|---|---|
| Bereik | 10 → 120 min, stap 5 min, met "snap"-punten op 30 · 45 · 60 · 75 · 90 · 120 |
| Langer | Na 120 een chip **"Langer…"** → numeriek veld (u:min, max 6u00). Nodig voor de lange weekendrit (2–3 u) en woon-werk-combinaties. |
| Default | De geplande duur van die dag uit het weekplan. Geen weekplan: je gemiddelde op die weekdag (laatste 6 weken). Geen historiek: de default van je segment (§2.3). |
| Live feedback | Tijdens het slepen updaten de aanbevolen training, de alternatieven en de week-balk (preview, gestippeld segment). Geen laadspinner: < 100 ms gevoel. |
| Toegankelijkheid | Slider bedienbaar met +/− knoppen (stap 5), hitbox ≥ 44 px, waarde voorgelezen als "60 minuten". |
| Varianten | `slider` (Vandaag), `compact` (Weekplan-rij, Dag aanpassen), `list` (WhatsApp, zie W3) |

> Waarom 120 + "Langer": een slider tot 120 min blokkeert anders de **lange rit**, de anker-sessie van onze doelgroep (`eddy-training` §3.1).

### 1.2 Trainingscategorieën en iconen (`WorkoutCategory`)
Eén set categorieën voor de hele app, elk met een eigen lijn-icoon (geen emoji) en een kleurtoken per intensiteit:

| Categorie | Systeem | Min. duur (default, [H], `planner/config.yaml: min_duration_per_type`) | Icoon-idee |
|---|---|---|---|
| Rust | – | – | maan |
| Herstel | Z1 | 10 min | blad / golf |
| Duur | Z2 | 20 min | weg / oneindig |
| Lange rit | Z2 + doelblok | 90 min | heuvelprofiel |
| Tempo / Sweetspot | Z3–Z4 (Coggan) | 30 min | meter |
| Drempel | Z4 | 35 min | vlam |
| VO2max | Z5 | 20 min | pieken-hartslag |
| Kort & explosief (anaeroob/sprint) | Z6–Z7 | 20 min | bliksem |
| Poging (test) | variabel | 30 min | doelwit |

- "Vrij" bestaat niet meer: een dag zonder training = **Rust**.
- **Sleutelsessie ⭐** is geen categorie maar een badge bovenop een categorie.
- **Woon-werk** is geen categorie meer. Woon-werkritten worden achteraf herkend en tellen als Duur of Herstel (werkelijke intensiteit telt). **Beslist 1/12/2026.**
- Onder de minimumduur verschijnt een categorie niet (bv. bij 15 min geen Drempel). Bij 10 min: Herstel + een korte activatie.

### 1.3 Geen expliciete dag-analyse
- Weg: "uitgerust", "je benen zijn fris", "Je sliep 7u20, je rusthartslag…".
- De engine gebruikt frisheid (TSB), belasting en eventuele wellness-data **stil** om de aanbeveling te kiezen.
- Uitleg ("waarom") verwijst naar **je week en je doel**, nooit naar een oordeel over je lichaam vandaag. Goed: "Je hebt deze week al 3 stevige ritten, dus vandaag rustig." Niet: "Je bent moe."

### 1.4 Export overal waar een training staat
- Een `ExportButton` met 2 bestemmingen: **Zwift (.zwo)** en **Garmin / Wahoo (.fit)**. Trainer-modus in Eddy valt weg (backlog).
- Is Intervals.icu gekoppeld, dan wordt de primaire actie **"Stuur naar je toestel"** (Eddy zet de training in je Intervals-kalender, Intervals synct ze door naar Garmin/Zwift). Anders: bestand downloaden/delen.
- Plek: Vandaag (hero + elk alternatief via ⋯), Weekplan (per dag), WhatsApp (W5).

### 1.5 Woordenlijst-wijzigingen
**Beslist 1/12/2026: het woord is "weekdoel", de eenheid is "kasseien"** (1 kassei = 1 trainingspunt/TSS; die uitleg staat één tik verder, bv. in een infoknopje bij de weekdoel-balk). Voorbeeld: "Nog 140 kasseien tot je weekdoel" · "240 van 280–380 kasseien". De afweging hieronder blijft ter info.
"Bereik" en "doelrange" gaan weg. Voorstellen voor het week-doel:

| Optie | Zo klinkt het | Voor | Tegen |
|---|---|---|---|
| **Weekdoel** (aanbevolen) | "Nog ± 2 ritten tot je weekdoel" · "Weekdoel gehaald 👍" | Iedereen snapt het meteen, positief | Klinkt als één getal; de band moet visueel blijven |
| Speelruimte | "Je speelruimte deze week: 280–380" | Benadrukt keuzevrijheid | Minder duidelijk wat "gehaald" is |
| Weekmarge | "Je zit in je weekmarge" | Kort | Wat technisch |
| Streefzone / doelzone | – | – | Botst met trainingszones (Z1–Z7) → niet doen |

Overal waar in dit document "trainingspunten" staat in UI-tekst, lees "kasseien".

---

## 2. Onboarding

### Nieuwe volgorde
`04 Koppelen ✓` → `05 Import ✓` → `06 Profiel ✓` → **`09 Doel`** → **`08 Afstemmen`** → **`W1 WhatsApp (optioneel)`** → `11 Vandaag`
Standaardweek: **weg uit de onboarding** (leeft enkel nog in 17 Weekplan).

### 2.1 Scherm 09 · Doel (vóór Afstemmen)
- Secundaire actie **"Later kiezen"** (tekstknop). Gevolg: geen doel → ambitie default **Onderhouden**, plan zonder datum (rollende blokken van 4 weken). Op Vandaag komt een kaartje "Kies een doel" (telt als 1 van de max 2–3 nudges/week).
- Per doel in de lijst: datum · afstand · HM · **aanbevolen doelscore** (zie 2.2), bv. "Doelscore 60".
- **Doelenlijst in Build 1 (beslist door Gertjan, 1/12/2026):** een gecureerde lijst van **± 10 evenementen**, doorzoekbaar, met daarnaast "📍 Eigen route (GPX)" als gelijkwaardige tweede optie. Geen volledige cyclo-database (die blijft Build 2).
  - **De lijst (beslist 1/12/2026):** 5 Belgische cyclo's (korte hellingen, kasseien) + 5 bekende Europese gran fondo's (lange cols). Zo zijn beide doelprofielen vanaf Build 1 vertegenwoordigd. Data en afstanden hieronder komen uit secundaire bronnen (dec. 2026) → **altijd verifiëren bij de organisator** in S4a.

    | # | Evenement | Land | Verwachte datum 2027 | Afstanden (indicatief) | Type |
    |---|---|---|---|---|---|
    | 1 | Ronde van Vlaanderen-cyclo | BE | za 3 april (dag voor de profkoers van 4 april) | ± 229 / 158 / 128 / 80 km | hellingen |
    | 2 | In Flanders Fields-cyclo (ex-Gent-Wevelgem) | BE | eind maart (profkoers 28 maart) | ± 225 / 150 / 125 / 95 / 70 km | hellingen |
    | 3 | Liège-Bastogne-Liège Challenge | BE | eind april (profkoers 25 april) | ± 253 / 155 / 80 km | hellingen (Ardennen) |
    | 4 | Omloop Het Nieuwsblad-cyclo | BE | eind februari | te bevestigen | hellingen |
    | 5 | Brabantse Pijl-cyclo (La Flèche Brabançonne) | BE | april | ± 145 / 110 / 75 km | hellingen |
    | 6 | Marmotte Granfondo Alpes | FR | juni | ± 175 km | cols |
    | 7 | Quebrantahuesos | ES | 19 juni | ± 200 km | cols |
    | 8 | Maratona dles Dolomites (40e editie) | IT | 4 juli | 138 / 106 / 55 km | cols |
    | 9 | L'Étape du Tour (Cluses → Les Saisies) | FR | 11 juli | 154 km, ± 4.850 HM | cols |
    | 10 | Ötztaler Radmarathon | AT | 29 augustus | 238 km, ± 5.500 HM | cols |

    Nr. 10 is bewust extreem: de demo-case voor "doelscore > 100" en een eerlijke haalbaarheidscheck.
  - **Per evenement:** naam · datum · land/regio · 1–3 afstanden (elk met km, HM, GPX) · type-label ("hellingen" / "cols") · aanbevolen doelscore per afstand.
  - **Kiezen:** eerst het evenement, dan de afstand (segmented control), dan pas de doelscore.
  - **States:** lijst · zoeken · geen resultaten (→ "Gebruik je eigen GPX") · datum voorbij (grijs, "volgend jaar?") · datum nog niet bekend ("datum volgt", wel kiesbaar zonder taper-datum).
  - Bron per evenement: de publiek gepubliceerde route/datum van de organisator, handmatig gecureerd, met bronlink. Geen scraping.
- "💪 Gewoon fitter worden" blijft (= geen datum).

### 2.2 Nieuw: aanbevolen doelscore per doel
Gertjan vraagt per doel een aanbevolen conditiescore. Onze score is **relatief** (`kader` §12: 0–100 op je eigen schaal), een doel stelt een **absolute** eis. Oplossing:
1. Per doel berekent Eddy een **doel-trainingsbasis** (CTL) uit het doelprofiel: verwachte duur + HM. Startwaarden [H], `goals/config.yaml: target_ctl_by_duration`:

   | Verwachte duur van het doel | Doel-trainingsbasis |
   |---|---|
   | < 3 u | 40 |
   | 3–5 u | 50 |
   | 5–7 u | 60 |
   | > 7 u of veel lange cols | 70 |

2. Die waarde wordt **op jouw eigen schaal** getoond: `doelscore = 100 × (CTL_doel − basis) / (top − basis)`. Boven 100 = "nieuw persoonlijk niveau".
3. UI-tekst: "Voor de Ronde-cyclo (140 km, ± 5u30) mik je op een trainingsbasis van 60. Jij zit nu op 45." Getoond op 09 (compact) en op 08 (uitgebreid, zie 2.3).
4. Alleen de **trainingsbasis**-component krijgt een doel in Build 1. Een prestatie-doel (bv. W/kg op de klimmen) volgt met het paceplan (S4).

> Label [H]: de mapping duur → CTL is een eigen startpunt, te toetsen tegen Gertjans eigen historiek en de 5 gesprekken. Nieuwe sectie `kader` §12bis nodig (briefing 2).

### 2.3 Scherm 08 · Afstemmen
**Behouden:** de vraag-opbouw, de haalbaarheidsbadge (✓ Haalbaar / krap / niet haalbaar), "Maak mijn plan".
**Wijzigen:**
- **"Later invullen"** als secundaire actie. Default dan: Onderhouden (zonder doel) of Beter worden (met doel).
- **3 ambities, Genieten valt weg.** Elk met een uitkomst in mensentaal en een korte uitleg:

  | Ambitie | Wat het betekent (UI) | Onder de motorkap | Label |
  |---|---|---|---|
  | **Onderhouden** | "Houd je niveau vast met zo weinig mogelijk tijd." | CTL ± 10%, ramp ≤ 2/week, 1 sleutelsessie/week | [H] |
  | **Beter worden** | "Hoger drempelvermogen: je kan langer harder." | Focus FTP: sweetspot/drempel/VO2-sessies, CTL +10–20%, ramp volgens segment (Gedreven: 2–3) | [H] |
  | **Beter dan ooit** | "Hoger drempelvermogen én langer sterk blijven op het einde van een lange rit." | Focus FTP + duurvermogen (durability): + lange ritten met doelblok op het einde, CTL richting top-12m, ramp volgens segment (bovengrens 5–6) | [H] |

- **Uren en sessies zijn persoonlijk** en tonen een vergelijking met wat je nu doet: "± 7 u/week, 2 stevige sessies · jij reed de laatste 12 weken ± 5 u/week".
- **Doelscore** van het gekozen doel + de verwachte score op de doeldag per ambitie: "Met Beter worden sta je op 3 april op ± 90 van je doelscore."
- **Segment** wordt niet getoond (interne parameter), wel gebruikt als fallback zonder historiek: één extra vraag "Hoeveel train je nu gemiddeld per week?" met 5 knoppen (zie 2.4).

**States:** haalbaar · krap · niet haalbaar (met 2–3 alternatieven: andere ambitie, latere datum, doel als B) · leeg (geen historiek → segmentvraag) · later.

### 2.4 Antwoord op "hoe baseren we die uren?" (voor Gertjan, niet voor het scherm)
In de huidige mock is "± 7 u/week, 2 zware sessies" een **vaste placeholder**. Zo moet het wél (deterministisch, `planner`):
1. **Startpunt = jouw trainingsbasis** (CTL uit de import). Steady state: CTL ≈ gemiddelde dagelijkse trainingspunten, dus weekpunten ≈ 7 × CTL. [C] (wiskunde van het 42-dagengemiddelde)
2. **Punten per uur** = 100 × IF². Bij de ETM-mix van een drukke renner (gemiddelde IF ± 0,72) is dat ± 52 per uur. [C] formule · [P] gemiddelde IF
3. **Ambitie = gewenste stijging per week.** Om CTL met x per week te laten stijgen, moet je gemiddeld 6·x punten per dag bóven je huidige CTL zitten. [C] wiskunde
4. **Rekenvoorbeeld** (CTL 45):

   | Ambitie | Weekpunten tijdens de opbouw | Uren bij IF 0,72 | Uren bij IF 0,80 (meer intensiteit) |
   |---|---|---|---|
   | Onderhouden | ± 315 | ± 6,1 u | ± 4,9 u |
   | Beter worden (ramp 2) | ± 400 | ± 7,7 u | ± 6,2 u |
   | Beter worden (ramp 4) | ± 485 | ± 9,3 u | ± 7,5 u |

5. **Segmenten** (Gertjans vraag: van ongetraind tot 25 u/week), default [H], `planner/config.yaml: segments`:

   | Segment | Uren/week nu | CTL nu (indicatief) | Defaults die het segment zet |
   |---|---|---|---|
   | Starter | < 3 | < 25 | 2–3 sessies, 0–1 stevig, ramp ≤ 2 |
   | Recreant | 3–6 | 25–45 | 3–5 sessies, 1 stevig |
   | Gedreven (kern-doelgroep) | 6–10 | 45–70 | 4–6 sessies, 2 stevig |
   | Gevorderd | 10–15 | 70–100 | 5–8 sessies, 2–3 stevig |
   | Atleet | 15–25 | > 100 | 7–12 sessies, 3 stevig, dubbele dagen |

**Twee eerlijke vaststellingen:**
- **De ramp rates uit `kader` §5ter (4 voor Beter worden, 5–6 voor Beter dan ooit) vragen voor onze doelgroep meer uren dan ze hebben** (zie rij 3 van het voorbeeld). **Beslist (1/12/2026):** ramp per segment in plaats van per ambitie alleen, en "Beter worden" voor Recreant/Gedreven standaard op ramp 2–3. Dit is een regelwijziging → scenario + test + DECISIONS, niet stil (briefing 2).
- **Intensiteit compenseert tijd maar deels** (kolom IF 0,80). Een hogere IF levert meer punten per uur, maar niet het duurvermogen dat een rit van 5u30 vraagt, en ze botst met de guardrails (max 2 intensieve dagen op rij, Z3-tijd ≤ ± 10%/week). [P] **Beslist:** Eddy compenseert deels (meer intensiteit binnen de guardrails) en zegt eerlijk in de haalbaarheidscheck wat niet te compenseren valt.

---

## 3. Dagelijks gebruik

### 3.1 Scherm 11 · Vandaag (herontwerp, het belangrijkste scherm)
**Doel van het scherm:** de renner opent dit vlak vóór hij gaat trainen. In < 10 seconden: duur kiezen, zien wat hij doet, naar zijn toestel sturen.

**Opbouw van boven naar onder:**
1. **Datum + `DurationPicker` (slider)**, default = geplande minuten van vandaag (bv. 60). Geen chips "uitgerust ✎" en "binnen ✎" meer (die zijn niet aanpasbaar en verdwijnen).
2. **Hero: de aanbevolen training voor deze duur**
   - categorie-icoon + naam ("Sweetspot 3×10 min") + ⭐ als het een sleutelsessie is
   - **workoutprofiel** (blokjesgrafiek: opwarming, intervallen, herstel, cooldown; hoogte = % drempelvermogen, kleur = zone), zoals nu op 13 Workout
   - kerncijfers in één regel: duur · trainingspunten · % van je weekdoel
   - **"Waarom deze?"** (de inhoud van 16 Waarom), standaard 1 regel zichtbaar, uitklapbaar naar max 3 redenen. Alleen voor deze aanbevolen training.
   - **"Stappen"** uitklapbaar (de intervaltabel van het oude workout-detail)
   - primaire knop **"Stuur naar je toestel"** (of "Exporteer") + secundair ⋯ (bestand, Zwift, Garmin)
3. **"Of kies iets anders · 60 min"**: de andere trainingen die deze week in het plan passen, **allemaal op de gekozen duur**. Bij 30 min dus bv. VO2max 30 min, Duur 30 min, Herstel 30 min. Per rij: icoon · naam · mini-profiel · effect op je week ("+12% van je weekdoel"). Max 4 rijen + Rust. Tik = wordt de hero.
4. **"Je week"-balk (behouden, Gertjan vindt die goed):** voortgang naar het weekdoel, met een gestippeld preview-segment voor de gekozen training. Tekst: "Nog ± 2 ritten zoals vandaag tot je weekdoel. Je klimblok staat nog open." + "Opbouwblok · week 2 van 4 · op koers".

**Gedrag bij het verschuiven van de slider:**
- Past de sleutelsessie niet meer in de gekozen duur (bv. 20 min), dan wordt de best passende training de hero, en de waarom zegt: "Je klimblok past niet in 20 min. Het schuift door naar donderdag."
- Categorieën onder hun minimumduur verdwijnen uit de lijst (§1.2).
- De week-balk toont live het effect.

**States (te ontwerpen):** standaard · slider op 30 min · slider op 10 min · sleutelsessie past niet · rustdag gepland (hero = Rust, slider staat op 0 met "Toch trainen?") · gedaan (gepland versus gereden kort, link naar 22) · ziek (via snelle actie, enkel Herstel/Rust) · taper (1 aanbevolen + rust, slider beperkt, I5) · geen doel/ambitie ingevuld (kaartje "Kies een doel") · offline · dark · 375 px.

**Weg van dit scherm:** "uitgerust", "binnen", "je benen zijn fris", de check-in.

### 3.2 Scherm 12 · Check-in → **schrappen**
- Alle drie de varianten verdwijnen. De bijbehorende bottom-sheet ook.
- Wat de check-in deed, wordt zo opgevangen:

  | Vroeger via check-in | Nu |
  |---|---|
  | Ziek (R1) | Snelle actie "Ziek" (19) of WhatsApp-woord "ziek" (W7) |
  | Slechte benen/slaap (R3) | De renner kiest zelf Herstel in de lijst; de engine filtert stil op frisheid (R2) |
  | Wellness (slaap, rusthartslag) | Optioneel uit Intervals/Terra, alleen stil gebruikt |

### 3.3 Scherm 13 · Workout-detail → **opgaan in Vandaag**
- Varianten binnen / buiten / hr-modus / trainer-modus verdwijnen.
- Profiel, stappen en export zitten op Vandaag (3.1). Een aparte detailpagina blijft alleen als **deep-link-doel** (vanuit Week, WhatsApp of een notificatie) en heeft dezelfde opbouw als de hero op Vandaag, zonder slider-lijst.
- HR-modus (zonder powermeter) blijft wel bestaan als **weergave** van de doelen: hartslagzones in plaats van watt, in het profiel en de stappen.

### 3.4 Scherm 14 · Export
- Behouden: Zwift (.zwo) · Garmin of Wahoo (.fit).
- Weg: "Trainer-modus in Eddy".
- Nieuw bovenaan (als Intervals.icu gekoppeld is): **"Rechtstreeks naar je toestel"** met de gekoppelde bestemmingen (Garmin Connect, Zwift) en de status "staat klaar bij je volgende sync".
- States: kiezen · gelukt · fout (bestaan al) · nieuw: "niet gekoppeld" (uitleg + knop koppelen).

### 3.5 Scherm 16 · Waarom
- Geen eigen scherm/bottom-sheet meer: wordt het uitklapblok in de hero van Vandaag.
- Alleen voor de aanbevolen training. Inhoud: max 3 redenen, elk 1 regel, gekoppeld aan **week en doel**. De reden "🔋 Je sliep 7u20 en je rusthartslag…" verdwijnt (§1.3).

### 3.6 Scherm 21 · Dag aanpassen
- Gebruikt de `DurationPicker` compact: 10 · 30 · 45 · 60 · 75 · 90+ · "Zelf…" (consistent met de slider).
- Binnen / Buiten / Woon-werk verdwijnen. Rust blijft als optie.
- "Alleen vandaag" / "Altijd zo op dinsdag" blijft.
- **Aanbeveling:** omdat de slider op Vandaag "alleen vandaag" al regelt, wordt 21 een kleine vraag die verschijnt nadat je de slider verschoven hebt: "Vaker 45 min op dinsdag? [Ja, pas mijn week aan] [Nee, alleen vandaag]". Ontwerp beide: de huidige sheet (aangepast) én deze lichte variant. Gertjan kiest.

---

## 4. Week

### 4.1 Scherm 17 · Weekplan-moment
**Behouden:** de opbouw per dag, "Maak mijn week".
**Wijzigen/toevoegen:**
- Per dag de `DurationPicker` compact (Rust · 30 · 45 · 60 · 90+ · **Zelf…**) in plaats van vaste chips.
- **Meer dan één training per dag:** "+ Nog een training" per dag (bv. ochtend en avond, of woon-werk heen en terug). Een dubbele dag telt als één dag voor "max 2 intensieve dagen op rij". [P]
- **Feedback t.o.v. je doel**, live onderaan terwijl je invult, met 3 toestanden:
  - ✓ "Hiermee blijf je op koers voor Beter worden."
  - ~ "Krap: 4u30 is minder dan je doel vraagt. We leggen iets meer intensiteit in je sessies." (compensatie, binnen de guardrails)
  - ✕ "Hiermee haal je je doel niet. Opties: [ambitie bijstellen] [doel later] [toch zo]". Nooit verwijtend.
- Toont welke sleutelsessies op welke dag landen (⭐ + categorie-icoon).

**States:** standaard · eerste week · na drukke week · krap · niet haalbaar · dubbele dag.

### 4.2 Scherm 18 · Week-blok
**Behouden:** het overzicht per dag, sleutelsessies, drag-handles, blokinfo ("Opbouwblok · week 2 van 4"), de weekdoel-balk.
**Wijzigen:**
- Elke dag start vanuit de **training** (categorie-icoon + naam + duur), zonder "binnen/buiten".
- "Vrij" → **Rust**.
- **Gemiste sleutelsessie schuift op** naar de eerstvolgende geschikte dag (R4, max 1× per week, nooit 2 intensieve dagen op rij). Visueel: zachte verplaatsing met label "verschoven naar do", geen rood, geen "gemist".
- De drie knoppen Drukke week · Ziek · Vakantie worden **één knop: "Pas je week aan"** → opent 19 Snelle acties.

**States:** standaard · boven het weekdoel · onder het weekdoel ("achter" mag niet in de copy: "nog open") · herstelweek · taper · dark · sleutelsessie verschoven.

### 4.3 Scherm 19 · Snelle acties
- Behouden zoals het is. Wordt geopend vanuit "Pas je week aan" (18) en vanuit Vandaag (⋯).

---

## 5. Analyse

### 5.1 Scherm 22 · Na de rit
**Basis = gepland versus gereden.** Opbouw (progressive disclosure):
1. **Kop:** "Lekker gereden" + 1 zin conclusie (bestaat).
2. **Gepland vs gereden** (nieuw, bovenaan): het geplande profiel als schaduw met het gereden vermogen (of hartslag) erover; per interval een vinkje of percentage ("3×10 min op 92–96%: precies goed"); totaal "96% van je plan".
   Ongepland: "ongepland · telt even goed" + welke training het het meest benaderde ("Dit leek op een Duurrit met een tempoblok").
3. **Kerncijfers (grid van 6):** duur · afstand · HM · trainingspunten · gemiddeld/genormaliseerd vermogen · gemiddelde hartslag.
4. **Eén tik dieper (tabs of uitklap):**
   - tijd in zones (vermogen en hartslag)
   - vermogensgrafiek + hartslag + cadans over de rit
   - beste waarden van deze rit (5 s, 1 min, 5 min, 20 min) + nieuwe records
   - decoupling (Pw:HR) voor duurritten ("je hartslag bleef stabiel: goede duurbasis") [P]
   - IF, kJ, gemiddelde snelheid, cadans
   - laps/intervallen-tabel
5. **Effect:** op je weekdoel en je trainingsbasis.

**States:** gepland-gehaald · gepland-deels · ongepland · record (bestaat) · kapotte data (bestaat) · alleen hartslag.
> Strava-ritten krijgen dezelfde (deterministische) inzichten. Geen LLM-tekst op Strava-afgeleide data (ADR-009).

### 5.2 Scherm 24 · Voortgang
**Behouden:** het bovenste stuk (doel, datum, "over 25 d").
**Weg:** de kaarten met "+6%" e.d.
**Nieuw, in deze volgorde:**
1. **Conditiescore** met de 2 componenten (prestatie + trainingsbasis), met de **doelscore** als lijn (2.2).
2. **Trainingsbasis · vermoeidheid · frisheid** (CTL/ATL/TSB, Intervals-stijl) als grafiek: laatste 12 weken gerealiseerd + **geplande lijn tot de doeldatum**, met de taper zichtbaar en een band voor de frisheid op de doeldag (+5 tot +20, [P]). Labels volgens de woordenlijst, de afkortingen in de legende.
3. **"Hoe evalueren we je conditie?"** uitklapbaar: in 4 regels uitgelegd wat de score meet (trainingsbasis vs je eigen 12 maanden, prestatie uit je beste inspanningen) + wanneer de prestatie "onzeker" is (data > 6 weken, R8 → poging voorstellen).
4. **Drempelvermogen (eFTP) en W/kg-trend** + de vermogenscurve (huidig vs 90 d vs seizoen).
5. **Toegepast op je doel:** 3 doel-specifieke regels in plaats van de huidige 4 kaarten, bv. "Langste rit 3u10 van de ± 5u30 die je doel vraagt" (de huidige "Duur"-kaart was inhoudelijk goed, alleen de vorm niet).

**States:** doel · geplande dip · comeback · kalibratie · dark (bestaan) · nieuw: geen doel (zonder doellijn).
> Spanning met §1.3 bewust opgelost: **Vandaag = actie, Voortgang = analyse.** Hier mag de diepte, op Vandaag niet.

---

## 6. Nieuw: Eddy op WhatsApp (W-flows)

**Belofte:** "Vraag je training op in WhatsApp, kies, en hij staat op je Garmin of in Zwift. Zonder de app te openen."
**Principe:** WhatsApp is een **kanaal** op dezelfde engine, geen tweede logica. Alles deterministisch met knoppen en lijsten; geen LLM nodig in de eerste versie.

| Flow | Trigger | Wat de gebruiker ziet | Knoppen |
|---|---|---|---|
| **W1 Koppelen** | In de app (onboarding-stap of Profiel) | Uitleg + opt-in + "Open WhatsApp" (link met code) → bevestiging in de chat | Koppel · Later |
| **W2 Training vandaag** | Gebruiker typt "training", "vandaag" of een getal ("45"), of tikt in het menu | Afbeelding van het workoutprofiel + "⭐ Sweetspot 3×10 · 60 min · +25% van je weekdoel" + 1 regel waarom | Stuur naar toestel · Andere duur · Iets anders |
| **W3 Andere duur** | Knop | Lijst: 20 · 30 · 45 · 60 · 75 · 90 · 120 · "Typ zelf (bv. 50)" | – |
| **W4 Iets anders** | Knop | Lijst met de alternatieven op dezelfde duur, per rij het effect op je weekdoel | – |
| **W5 Naar toestel** | Knop | Gekoppeld met Intervals: "Staat klaar op je Garmin bij de volgende sync ✓". Niet gekoppeld: .fit/.zwo als bestand + uitleg in 1 regel | Garmin · Zwift · Bestand |
| **W6 Weekplan-moment** | Zondag, door Eddy (tijdstip zelf gekozen) | "Je week staat klaar: di 60 · do 45 · za 2u30. Zo goed?" | Klopt · Pas aan in de app |
| **W7 Na de rit + snelle acties** | Na import / gebruiker typt "ziek", "druk" | "Lekker! 96% van je plan. Weekdoel: 240/280–380." · "Beterschap. Je plan pauzeert tot je 'beter' stuurt." | Bekijk in de app · Ongedaan maken |

**Designrequirements:**
- Ontwerp W1–W7 als chat-mockups (WhatsApp-look **zonder** WhatsApp-logo of merkelementen na te bootsen: generieke chat-bubbels, Eddy-avatar).
- Respecteer de WhatsApp-limieten bij het ontwerp (te checken bij de build): max 3 antwoordknoppen per bericht, lijsten max 10 rijen, korte rij-titels (± 24 tekens) en beschrijvingen (± 72 tekens).
- Een bericht = één beslissing. Geen kettingen van 4 berichten.
- Proactieve berichten (W6, W7 na de rit) tellen mee in het **maximum van 2–3 nudges per week** en staan standaard uit, behalve W6.
- De toon volgt `eddy-merk`: clubmakker, nooit "je hebt gemist".
- Profiel krijgt een rij **"Eddy op WhatsApp"** (aan/uit, welke berichten, tijdstip weekplan).

**Wat de designer NIET hoeft te ontwerpen:** vrije-tekst-chat met de coach (dat is de AI-coach, buiten Build 1, ADR-005).

---

## 7. Overzicht per scherm

| Scherm | Beslissing | Kern |
|---|---|---|
| 04 Koppelen | Behouden | – |
| 05 Import | Behouden | – |
| 06 Profiel | Behouden + rij "Eddy op WhatsApp" | – |
| 08 Afstemmen | Aanpassen | 3 ambities, persoonlijke uren, doelscore, later invullen, na 09 |
| 09 Doel | Aanpassen | vóór 08, later kiezen, doelscore per doel, ± 10 evenementen + eigen GPX |
| 11 Vandaag | Herontwerp | slider, hero met profiel + waarom + export, alternatieven op duur, weekbalk |
| 12 Check-in | Schrappen | – |
| 13 Workout | Opgaan in 11 | detail enkel als deep-link-doel |
| 14 Export | Aanpassen | trainer-modus weg, "rechtstreeks naar toestel" |
| 16 Waarom | Opgaan in 11 | alleen voor de aanbevolen training |
| 17 Weekplan | Aanpassen | eigen minuten, meerdere trainingen/dag, doel-feedback |
| 18 Week-blok | Aanpassen | categorie-iconen, Rust i.p.v. Vrij, verschuiven, "Pas je week aan" |
| 19 Snelle acties | Behouden | nieuwe ingang |
| 21 Dag aanpassen | Aanpassen | duurcomponent, locatie weg, lichte variant |
| 22 Na de rit | Uitbreiden | gepland vs gereden + Intervals-diepte |
| 24 Voortgang | Herontwerp onderste deel | CTL/ATL/TSB naar doel, scoredoel, evaluatie-uitleg |
| W1–W7 | Nieuw | WhatsApp-kanaal |

**Nieuwe/gewijzigde componenten:** `DurationPicker` (3 varianten) · `WorkoutCategory`-iconenset · `WorkoutProfile` (groot + mini) · `ExportButton` · `WeekGoalBar` (met preview-segment) · `FitnessChart` (CTL/ATL/TSB + planlijn) · `PlannedVsActual` · `ChatBubble`/`ChatButtons` (W-flows).

---

## 8. Beslissingen en open punten
**Beslist (1/12/2026):**
1. **Woon-werk:** geen plan-item meer, alleen achteraf herkend.
2. **Weekdoel** als woord, **kasseien** als eenheid.
3. **WhatsApp:** optie C. Alle 7 flows nu ontwerpen. Bouwen: een kanaal-onafhankelijke engine in S5/S6, daarna een mini-slice **S6b** alleen voor Gertjan (W2–W5, testnummer, geen proactieve berichten). W1, W6 en W7 worden gebouwd vóór de beta.
4. **Evenementen:** de lijst in §2.1.

**Nog open (ontwerp gaat door met de default):**
- **Dag aanpassen:** volledige sheet of de lichte vraag na de slider. Default: beide tonen.

## 9. Wat dit verandert in de repo (na akkoord, via briefing 2)
- `PRODUCT.md` §3.1 (ambitiespectrum 3 in plaats van 4, geen check-in, trainingen locatie-agnostisch), §5 punt 4 (± 10 gecureerde evenementen naast GPX) en punt 6 (geen check-in), §9 (WhatsApp-slice, S4 groter)
- `eddy-training` kader §3.1 (indoor = exporteerbaar, geen apart type), §5ter (3 profielen, ramp per segment), §8 R1–R3 (bron = snelle actie + stille frisheid), §10 (duurvarianten 10–120 + min. duur per type), nieuw §12bis (doelscore)
- `eddy-merk` woordenlijst (weekdoel, categorieën), design.md (componenten)
- `ARCHITECTURE.md`: module `channels` (WhatsApp) bovenop de engine-API
