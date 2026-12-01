# Eddy: productvisie, ecosysteem en MVP-scope

## 1. Visie in één zin
Eddy ontzorgt de wielertoerist van "ik wil die cyclo/berg rijden" tot "ik sta er klaar voor". Het combineert de eenvoud van JOIN (wat doe ik vandaag) met de diepte van Intervals.icu (hoe evolueer ik), in één geïntegreerd en betaalbaar AI-first ecosysteem.

## 2. Doelgebruiker: "de drukke, gedreven renner"
**Wie:**
- Een hardwerkende man of vrouw (±30–55 jaar), met een job, misschien een gezin, en een volle agenda.
- Midweek is er alleen tijd voor de **hometrainer** (45–75 min, vaak 's avonds of vroeg) en/of **woon-werkritten**.
- In het weekend is er tijd voor **één lange rit**, meestal **niet meer dan ±70 km** (±2–3 u).
- Heeft een slimme trainer en/of powermeter, of minstens hartslag. Rijdt soms een cyclo of droomt van een berg.

**Wat die persoon wil:**
- Beter worden (of fit blijven) **zonder dat training een tweede job wordt**.
- **Zelf kiezen** wat vandaag past, maar wel weten dat de week klopt.
- Op tijd een **seintje**: "dit weekend kan je best je lange rit doen, plan je sleutelsessie dan op dinsdag."

**Pijnpunten:**
- Schema's gaan uit van tijd die er niet is. Eén gemiste dag en het plan voelt "kapot" (schuldgevoel → afhaken).
- Je hebt meerdere apps nodig: JOIN of TrainerRoad voor het plan, Intervals of TrainingPeaks voor analyse.
- Analyse-tools zijn krachtig maar intimiderend. Plannen houden geen rekening met het profiel van je doel.

**Productconsequenties (niet-onderhandelbaar):**
1. **Keuze boven discipline:** je kiest je duur en je training binnen je weekdoel, nooit een "gemist!"-toon.
2. **Niet te streng:** brede toleranties. Een week met minder is normaal en wordt opgevangen.
3. **Proactief planadvies:** Eddy denkt vooruit over de week en geeft tijdig een concreet voorstel (zie §3.1, "Weekritme & proactief advies").
4. **Export is first-class:** trainingen zijn locatie-agnostisch en schalen van 10 tot 120 min; je stuurt ze naar Zwift, Garmin/Wahoo of via Intervals.icu rechtstreeks naar je toestel (ADR-010).
5. **Woon-werk telt mee:** achteraf herkend en geteld volgens de werkelijke intensiteit, zonder extra moeite (ADR-010).
6. **De lange rit is de "anker-sessie"** van de week, met een duidelijke opdracht (bv. "65 km, de laatste 2 klimmetjes op tempo, oefen je voeding").

**Eerste gebruiker = jijzelf** (dogfooding). Build 1 hoeft maar voor één echte renner goed te werken. Daarnaast voeren we in stap 1 (Ontdekken) 5 korte gesprekken met renners uit de doelgroep.

## 3. De geïntegreerde kern-journey (MVP-ruggengraat)

```
[Profiel & data]  →  [Doel]  →  [Doelprofiel & paceplan]  →  [Plan]  →  [Vandaag]  →  [Analyse]
  FTP/HR/gewicht     A/B/C       klimmen, HM, duur,          periodes,     duur kiezen,  CTL/ATL/TSB,
  FIT-historiek      datum       moeilijkheid, pacing        ETM-budget,  snelle acties,power curve,
  Strava/Garmin      GPX/cyclo   → trainingsspecificiteit    pyramidal     workout-      pogingen,
                                                              taper         export        progressie
        ↑_____________________________ feedback-lus (elke rit past het model aan) ________________|
```

### 3.1 Dynamische training (vervangt JOIN): trainingsbudget (weekdoel) + training op jouw duur
**Kernidee (onderscheidend):** Eddy schrijft geen vast schema voor. Je krijgt een **trainingsbudget** (in de UI: je **weekdoel**, in kasseien) en kiest elke dag zelf je duur en je training: een aanbevolen training plus alternatieven op dezelfde duur. Dat is de grootste breuk met JOIN, dat elke dag één training voorschrijft.

- **Het budget heeft twee dimensies:**
  1. **Volume:** stresspunten (TSS, of hrTSS zonder powermeter; in de UI "kasseien") binnen een tolerantieband (in de UI het "weekdoel"). Dit werkt met *voortschrijdende* vensters van 7 en 28 dagen in plaats van kalenderweken en -maanden, zodat een drukke maandag niet "de week verpest".
  2. **Samenstelling:** per periode een minimum aan **sleutelsessies** richting je doelprofiel (bv. "1 klimblok + 1 VO2-sessie per 7 dagen" in de build-fase) en een maximum aan intensieve dagen. Wie altijd de makkelijke optie kiest, haalt zijn TSS maar niet zijn doel.
- **Tijd is variabele 1** (ADR-010). Vandaag start met een duur: een slider van 10 tot 120 min (+ "Langer…" tot 6 u), standaard de geplande duur van die dag. Daaronder, deterministisch gegenereerd:
  - de **aanbevolen training** voor die duur, met haar profiel, "waarom" (max 3 redenen, over je week en je doel) en de export
  - de **alternatieven op dezelfde duur** (max 4, elk uit een andere categorie: Herstel, Duur, Tempo/Sweetspot, Drempel, VO2max, …) + Rust. Een sleutelsessie draagt een ⭐.
  - je **weekdoel**-balk

  Elke optie toont haar effect in **kasseien** (1 kassei = 1 trainingspunt/TSS): *"Na deze sessie: nog 180 kasseien tot je weekdoel en 1 klimblok open."* De engine **stuurt positief bij** ("er staat nog één klimblok open") en straft niet. Een categorie onder haar minimumduur verschijnt niet (`eddy-training`, kader §10).
- **Regels die het eerlijk houden** (zie `eddy-training`, kader §5bis):
  - Inhalen heeft een **plafond**: een achterstand wordt over meerdere weken gespreid en de ramp rate blijft begrensd.
  - Te veel ineens schuift niet door als "tegoed".
  - De frisheid (TSB) filtert de opties stil: bij weinig frisheid is de sleutelsessie niet de aanbeveling, of verdwijnt ze uit de lijst (R2/R3). De app toont geen dag-analyse ("uitgerust", "benen fris"); de renner kiest zelf Herstel. Er is geen check-in (ADR-010).
  - Ziek of een drukke week meld je met een **snelle actie** ("Pas je week aan"): "Ziek" haalt minstens 48 u alle intensiteit uit het menu.
- **Het ambitiespectrum** (3 profielen, ADR-010):

  `Onderhouden` → `Beter worden` (focus FTP) → `Beter dan ooit` (FTP + duurvermogen)

  Onder de motorkap stuurt deze keuze een configureerbaar **ambitieprofiel**: de beoogde CTL-stijging tot de doeldatum, het aandeel sleutelsessies en de herstelratio. De **ramp rate** hangt af van ambitie × **segment** (Starter, Recreant, Gedreven, Gevorderd, Atleet; intern, nooit getoond), zodat uren en sessies persoonlijk zijn (ADR-011). Een **haalbaarheidscheck** zegt eerlijk wanneer ambitie, beschikbare uren en doeldatum niet samengaan. Te weinig tijd wordt **deels** gecompenseerd met meer intensiteit, binnen de veiligheidsgrenzen; wat niet te compenseren valt (duurvermogen), zegt de check eerlijk ("Beter dan ooit vraagt ± 8 u/week; je gaf 5 u op. We leggen iets meer intensiteit in je sessies, maar je langste rit blijft te kort voor je doel. Opties: ambitie bijstellen, een latere datum of het doel als B-doel"). Details: `eddy-training`, kader §5ter.
- **Doelscore** (ADR-011): elk doel krijgt een doel-trainingsbasis volgens zijn verwachte duur, getoond op je eigen schaal ("Doelscore 60"; > 100 = nieuw persoonlijk niveau). In Build 1 krijgt alleen de trainingsbasis een doel. Details: kader §12bis.
- **De periodisering blijft bestaan, maar als kader voor het budget:** base → build → specialiteit → taper → doel → herstel. De fase bepaalt de grootte en de samenstelling van het budget, niet de dagelijkse training.
- **Eddy Training Methodology (ETM):** Eddy heeft één eigen methode in plaats van een keuze tussen gepolariseerd en piramidaal. De ETM zit qua intensiteitsverdeling tussen beide in, met een stevig hoog aandeel: ±20% hoog (zoals gepolariseerd), iets minder laag en iets meer midden (tempo/sweetspot). Ze bepaalt welke opties in het menu verschijnen en de gewenste intensiteitsverdeling per fase. Details en kanttekeningen staan in `eddy-training`, kader §3.
- **Workouts met intervallen, locatie-agnostisch** (ADR-010): een training is gewoon een training volgens de trainingsleer, zonder binnen- of buitenvariant, en schaalt van 10 tot 120 min. De bestemming kies je bij de export: `.zwo` (Zwift), `.fit` (Garmin/Wahoo), of via Intervals.icu rechtstreeks naar het toestel ("Stuur naar je toestel"). Check wat Intervals.icu op dat moment ondersteunt.
- **Weekritme & proactief advies** (afgestemd op de doelgroep):
  - **Weekplan-moment** (bv. zondagavond, het tijdstip kies je zelf): Eddy stelt een *weekskelet* voor op basis van je beschikbaarheid. Bijvoorbeeld: "di 60 min VO2 ⭐, do 45 min sweetspot, za lange rit 2u30." Per dag kies je zelf de minuten, en een dag mag meer dan één training hebben. Je verschuift met één tik. Het is een voorstel, geen contract. De standaardweek zit niet meer in de onboarding (ADR-010).
  - **Woon-werk** is geen plan-item: woon-werkritten worden achteraf herkend en tellen volgens hun werkelijke intensiteit (ADR-010).
  - **Proactieve nudges** (deterministisch, max ±2–3 per week, uit te zetten):
    - "Je sleutelsessie staat nog open; donderdag past het best, want vrijdag is je rustdag vóór de lange rit."
    - "Zaterdag regen, zondag droog: verplaats je lange rit?" (later, met een weer-API)
    - "Drukke week gemeld: ik heb je budget met 20% verlaagd, en je doel blijft haalbaar."
  - **Toon:** coachend, nooit belerend. Geen streaks die je schuldig laten voelen.
  - Later: integratie met de agenda (Google Calendar) om de beschikbaarheid automatisch voor te stellen.
- **Eddy op WhatsApp** (ADR-012): je training opvragen, een andere duur of iets anders kiezen en ze naar je toestel sturen, zonder de app te openen. WhatsApp is een kanaal op dezelfde engine, met knoppen en lijsten, zonder LLM. Build 1: een mini-slice S6b alleen voor Gertjan (W2–W5). Proactieve berichten tellen mee in het maximum van 2–3 nudges per week.
- **Bijkomend voordeel:** elke keuze wordt gelogd (welke optie, in welke context). Dat is later trainingsdata voor een **voorkeursmodel (niveau 1 ML)** dat de volgorde van de opties personaliseert, goedkoop en zonder LLM.

### 3.2 Doelen (A/B/C) en bergen
- **Doeltypes:** een cyclo/koers uit de database, een eigen parcours (zelf samengesteld met de bergen erop), een GPX-upload of een losse berg/beklimming.
- **Prioriteit:**
  - **A:** volledige piek en taper
  - **B:** mini-taper
  - **C:** doortrainen
  - Effect op tapering, belasting in de weken ervoor en herstel erna: zie de skill `eddy-training` (`references/kader.md` §5).
- **Klimdatabase:**
  - Per beklimming: naam, start/top, lengte, HM, gemiddeld en maximaal stijgingspercentage, een profiel per 100–500 m, een moeilijkheidsscore (bv. de FIETS-index of een eigen score) en de regio.
  - Bij elk parcours worden de beklimmingen automatisch gedetecteerd en gematcht met de DB.
- **Evenementen in Build 1** (ADR-010): 10 gecureerde evenementen (5 Belgische cyclo's + 5 Europese gran fondo's, lijst in `docs/design/B-mvp-design-requirements-r2.md` §2.1), elk met 1–3 afstanden + GPX en een bronlink, handmatig gecureerd, zonder scraping. Een eigen GPX blijft een gelijkwaardige optie.
- **Cyclo-database (Build 2):** evenementen met datum, afstanden, GPX en de gelinkte beklimmingen. Zie `docs/ARCHITECTURE.md`, §6, voor hoe dat goedkoop en legaal kan.
- **Paceplan per doel:**
  - Een fysicamodel (zwaartekracht, rol- en luchtweerstand) per segment, plus een vermogensstrategie (bv. % FTP per klim, W'-balans), geeft een tijdsschatting per segment, een vermogensdoel per klim en een ruwe voedingsindicatie.
- **Doelprofiel → trainingsspecificiteit:**
  - Het doel krijgt een "demand profile": de verdeling van de klimduur (bv. 60% van de klimtijd in klimmen > 20 min) en het totaal aantal HM en uren.
  - Dat profiel stuurt het type key-workouts: lange cols vragen sweetspot/threshold-blokken van 20–60 min, korte hellingen vragen VO2max- en anaerobe herhalingen, lange dagen vragen duur en voedingstraining.

### 3.3 Conditie en progressie (vervangt Intervals.icu / TrainingPeaks-light)
- **Per rit:** NP, IF, TSS (en hrTSS/TRIMP zonder powermeter), tijd in zones, decoupling (Pw:HR), intervaldetectie en piekwaarden.
- **Over tijd:**
  - CTL/ATL/TSB-grafiek (fitness/vermoeidheid/vorm)
  - ramp rate
  - een power-duration curve (huidig, 42 d, 90 d, seizoen)
  - een geschatte FTP/CP en W' via een CP-model
  - W/kg-evolutie
  - efficiëntiefactor
- **"Pogingen"** (geïntegreerde tests):
  - Een workout kan een poging bevatten (bv. "beste 15 min", "5 min max", "20 min-test", een rampetest).
  - Het resultaat werkt de power curve en de FTP-schatting bij, en daarmee de zones en het plan.
  - De app stelt zelf pogingen voor als de data verouderd is (bv. geen maximale inspanning van 3–8 min in de laatste 6 weken).
- **Relatieve, positieve conditiescore** (zie `eddy-training`, kader §12):
  - De score wordt afgezet tegen **je eigen** baseline en bereik, niet tegen een absolute schaal of andere renners.
  - Twee componenten die apart getoond worden: **Vorm/prestatie** (wat je nu kúnt: eFTP en PD-curve versus je eigen bereik van 12 maanden) en **Trainingsbasis** (wat je aankunt: CTL versus je eigen bereik).
  - Waarom twee: CTL stijgt ook als je veel traag rijdt. Eén getal zou suggereren dat je sneller bent terwijl je alleen meer gereden hebt.
  - Rustweken en tapers zijn zichtbaar als **geplande dips**.
  - Conditieverlies na een lange stop wordt eerlijk getoond: positief geframed ("je bouwt terug op; vorig jaar duurde dat 5 weken"), maar niet verbloemd. De nadruk ligt op trend en progressie, niet op het dagcijfer.
- **Voortgang** (na de designfeedback van 01/12/2026): de conditiescore met de doelscore als lijn, de grafiek trainingsbasis/vermoeidheid/frisheid met een geplande lijn tot de doeldatum, uitleg over hoe we je conditie evalueren, het drempelvermogen en de vermogenscurve, en 3 regels toegepast op je doel ("Langste rit 3u10 van de ± 5u30 die je doel vraagt"). De losse "+6%"-kaarten vervallen. **Na de rit:** gepland versus gereden als basis, met de Intervals-diepte één tik verder.
- **Insights met progressive disclosure:** conclusies in tekst eerst, de diepte altijd één tik verder. De kaarten zijn deterministisch (niveau 0 sjablonen + regels die "opvallende" veranderingen detecteren). Een LLM is optioneel, alleen voor de formulering.
- **Uitgangspunt:** de focus ligt op de renner en zijn vooruitgang, niet op data-overload. Diepte kan altijd, maar is nooit verplicht.

## 4. Ecosysteem-uitbreidingen (roadmap, NIET in Build 1)
| Module | Idee | Waarom later | Voorbereiding in Build 1 |
|---|---|---|---|
| AI-coach (dialoog) | Chat over je training. Kan het plan aanpassen via tools. | Hangt af van een stabiele engine en tools | De engine is aanroepbaar via schone functies of een API (later een MCP-server) |
| Smartwatch-pacing | Live doelvermogen per klim op Garmin (Connect IQ) en Apple Watch | Vereist aparte SDK's en partnerprogramma's | Het paceplan als data-object (JSON) per segment |
| Virtuele omgeving (Zwift-achtig) | Trainen op echte cols met trainerbesturing | Zeer groot. Begin met ERG-bediening via Web Bluetooth (FTMS) in de browser. | Een workoutformaat dat ook als ERG-stream bruikbaar is |
| Food coach | Coaching op basis van foto's van je maaltijden | Vision-LLM-kosten en voedingsdatabase | De ai-gateway heeft een `vision`-alias |
| Sociaal/clubs | Gedeelde doelen, groepsplannen | Privacy en complexiteit | Het datamodel is multi-user |
| Push naar watch (Garmin Training API) | Workouts direct naar het Garmin-toestel | Business-aanvraag bij Garmin | Eerst via export of Intervals.icu |
| Trainer-modus in Eddy | Grote cijfers op 1,5 m, liggend, donker, tijdens de training | Niet nodig zolang de training naar Zwift of het toestel gaat (ADR-010) | Export en "Stuur naar je toestel" |
| Widgets en Live Activity | Je training van vandaag op het startscherm of het vergrendelscherm | Vraagt een native app (ADR-001) | De engine-API `get_today` (ADR-012) |

## 5. MVP-scope Build 1 ("Eddy voor één renner")
**Wél in Build 1** (voorstel, te valideren bij de specs):
1. **Profiel en onboarding:** FTP, max HR/LTHR, gewicht; daarna Doel → Afstemmen (ambitie, uren), beide met "later" (ADR-010). Geen standaardweek in de onboarding. De ETM is de vaste methode.
2. **Data-import:** FIT-upload plus een Strava- en Garmin-import (Garmin via Terra); Intervals.icu optioneel via je persoonlijke API-key (historiek en wellness). Strava-data gaat nooit naar AI/ML (ADR-009).
3. **Metrics-engine:** NP/IF/TSS, CTL/ATL/TSB, power curve, eFTP (CP-model), zones.
4. **Eén doel:**
   - een A-doel uit 10 gecureerde evenementen (5 Belgische cyclo's + 5 Europese gran fondo's, elk 1–3 afstanden + GPX, bronlink, geen scraping), of een eigen GPX-upload (ADR-010)
   - klimdetectie en een moeilijkheidsscore
   - een doelscore per doel (doel-trainingsbasis op je eigen schaal, ADR-011)
   - een basispaceplan
5. **Budget-engine + ambitiespectrum:**
   - periodisering naar dat A-doel, uitgedrukt als budgetten (volume + samenstelling) per fase
   - 3 ambitieprofielen × 5 segmenten (ramp per segment), met een haalbaarheidscheck en gedeeltelijke compensatie (ADR-011)
   - een workoutbibliotheek van ±30 gestructureerde workouts, schaalbaar van 10 tot 120 min, met een minimumduur per type
6. **Weekplan-moment + Vandaag** (ADR-010):
   - een weekskelet-voorstel (sleutelsessies, lange rit; eigen minuten per dag, meer dan één training per dag) + 2–3 proactieve nudges per week
   - Vandaag: een duurslider (10–120 min + "Langer…"), de aanbevolen training met profiel en "waarom", de alternatieven op dezelfde duur, de weekdoel-balk in kasseien
   - snelle acties ("Drukke week", "Ziek", "Vakantie") achter één knop "Pas je week aan"; **geen check-in**
   - een positieve bijsturing ("nog 1 klimblok open")
   - woon-werkritten worden achteraf herkend, niet gepland
7. **Pogingen:** 2 testtypes (bv. 5 min en 20 min) die de FTP/zones bijwerken.
8. **Analyse:**
   - Voortgang: de relatieve conditiescore (2 componenten) met de doelscore als lijn, de fitness-grafiek met een geplande lijn tot de doeldatum, uitleg over de evaluatie, drempelvermogen en power curve
   - Na de rit: gepland versus gereden + de Intervals-diepte één tik verder
9. **Export** van workouts als `.zwo` en `.fit`, en via Intervals.icu rechtstreeks naar het toestel. Trainer-modus in Eddy: backlog (ADR-010).
9b. **Eddy op WhatsApp (mini, alleen Gertjan):** training opvragen, andere duur, iets anders, naar toestel (W2–W5), via een testnummer van de Meta Cloud API, zonder proactieve berichten (ADR-012).
10. **AI in Build 1:** minimaal. Eén LLM-functie, "Leg uit waarom mijn plan vandaag veranderde", via de ai-gateway met een goedkoop model. Dit is vooral bedoeld om de gateway, de kostenmeting en de evals te bewijzen.

**Bewust NIET in Build 1:**
- de volledige klim- en cyclo-database (alleen een seed van ±50 beklimmingen in een regio naar keuze en 10 gecureerde evenementen)
- een trainer-modus in Eddy, widgets en Live Activity
- WhatsApp voor andere gebruikers dan Gertjan, proactieve WhatsApp-berichten en de koppel-flow W1 (vóór de beta, ADR-012)
- een parcoursbouwer op de kaart
- B/C-doelen in combinatie
- een AI-coach-chat, watch, virtuele omgeving of food coach
- multi-user/betalingen
- Apple Health en WHOOP (via Terra, na G3)

## 6. Succesmetrics
**Build 1 (dogfood):**
- Je gebruikt Eddy 4 weken in plaats van JOIN.
- Minstens 80% van de geplande sessies wordt door jou als "zinvol" beoordeeld.
- De metrics wijken < 2% af van Intervals.icu voor dezelfde ritten (dat is je oracle).
- De AI-kost is < €1 per maand.

**Productmetrics** (later):
- week-4-retentie
- budgetrealisatie: het % van de 28-dagenvensters binnen de band, *en* de samenstelling gehaald
- de keuzeverdeling in het menu (wordt de sleutelsessie gekozen?)
- planadherentie
- het percentage aangepaste sessies dat werd uitgevoerd
- de doelrealisatie: rit voltooid, binnen ±10% van de geplande tijd
- de LLM-kost per actieve gebruiker per maand

## 7. Businesscase in één alinea (detail: bijlage A hieronder; propositie en boodschap: skill `eddy-merk`)
Eddy wint niet op prijs: Intervals.icu is gratis (supporter $4/maand), en JOIN, TrainingPeaks en TrainerRoad zitten tussen ±€10 en $20 per maand. Eddy wint op **plan + keuzevrijheid + (later) coach + UX in één app**. De grootste kostenrisico's zijn de AI-coach en de LLM-kost per gebruiker. De escalatieladder en de ai-gateway zijn dus geen technisch detail, maar de kern van de marge. **Voorstel (ADR-005, nog te bevestigen):** de AI-coach-chat blijft buiten Build 1 en wordt Build 2, bovenop een engine die als tools aanroepbaar is.

## 8. Open productvragen (voor stap 1 en de eerste specs)
- Budgetvensters: welke tolerantieband (voorstel voor de doelgroep: 7 d ±20%, 28 d ±12%)?
- Wanneer schakelt Eddy van keuze naar een duidelijk advies (bv. in de taper: 1 aanbevolen training + rust, I5)?
- Hoe gaat de app om met renners zonder powermeter? De HR-modus blijft als weergave (doelen in hartslagzones); moet ze vanaf Build 1 volwaardig werken?
- Welke regio voor de seed van de klimdatabase (Vlaamse Ardennen? Ardennen? Vogezen? Alpen)?
- Het businessmodel: freemium? Welk deel is gratis? Dat bepaalt het kostenplafond per gebruiker.

## 9. Slices van Build 1
Elke slice werkt van scherm tot data en is apart te testen. Spec in `docs/specs/S<n>-<kort>.md`, plan in `docs/plans/S<n>-<kort>.md`.

**Prioriteren:** waarde voor de doelgroep × leerwaarde voor de rebuild ÷ inspanning; leg de keuze uit in 3 regels. **Grootte:** een slice is ≤ ±1 week avondwerk (max één nieuw scherm of één rekenmodule). Regels uit de spec werk je uit tot state machines en edge cases.

- **S0** Merk en design-richting: 3 stijlrichtingen als Next.js-pagina's met preview-URL's (Vandaag + Score/insights), keuze, de gekozen richting naar Figma voor G1, design system v0 met tokens in `docs/design-system.md` + kerncomponenten, woordenlijst definitief. Zie `eddy-merk` → `references/design.md` §4.
- **S1** Profiel en FIT-upload → ritdetail met NP/IF/TSS
- **S2** Strava + Garmin (Terra)-import + fitness-grafiek (CTL/ATL/TSB) + **trainingsbasis-score**; Intervals.icu optioneel. Met de herkomst-firewall (ADR-009): `source` + `derived_from_strava` op elke rij, dedup Garmin vóór Strava. Te groot voor één slice: de S2-spec stelt een splitsing voor (bv. S2a import + firewall + dedup, S2b fitness-grafiek + trainingsbasis-score). Verplichte tests: de gateway weigert een payload met Strava-afgeleide data; dedup verkiest Garmin; de ML-export sluit Strava-afgeleide rijen uit.
- **S3** Power curve + eFTP + zones + **prestatie-score** + Voortgang (conditiescore, fitness-grafiek, 3 regels toegepast op je doel; zonder doel tot S4a: zonder doellijn en met 3 algemene regels)
- **S4a** **Evenementen + GPX-doel + klimdetectie + doelscore:** de 10 gecureerde evenementen (datum, afstanden, GPX, bronlink; data verifiëren bij de organisator) + eigen GPX + klimdetectie + doelprofiel + doelscore (kader §12bis, met een ruwe duurschatting) (ADR-010, ADR-011)
- **S4b** **Paceplan** per doel (kader §7); daarna gebruikt de doelscore de duur uit het paceplan
- **S5** **Budget-engine:** 3 ambitieprofielen × 5 segmenten + ramp per segment + haalbaarheidscheck met gedeeltelijke compensatie + CTL-traject + budgetvensters (volume + samenstelling) + workoutbibliotheek (10–120 min, minimumduur per type) + de kanaal-onafhankelijke engine-API (`get_today`, `select_workout`, `deliver_workout`; ADR-012). Zonder doel of zonder doelduur (S4a komt later) slaat de haalbaarheidscheck het duurvermogen-punt over en is er geen doelscore.
- **S6** **Weekplan-moment (weekskelet + proactieve nudges) + Vandaag:** duurslider + aanbevolen training + alternatieven op dezelfde duur + weekdoel in kasseien + snelle acties + adapt-regels (R1 via "Ziek", R2/R3 via frisheid) + inhaalregels + uitleg (niveau 0) + keuze-logging + **export** (`.zwo`/`.fit` als bestand, de ExportButton). Geen check-in.
- **S6b** **WhatsApp-mini (alleen Gertjan):** module `channels`, flows W2–W5 op de engine-API, testnummer van de Meta Cloud API, geen sjablonen, geen proactieve berichten; "naar toestel" via de Intervals.icu-API (verhuist van S8), anders `.fit`/`.zwo` als bestand (ADR-012)
- **S7** Pogingen + FTP-voorstel
- **S8** ai-gateway + "leg uit"-LLM-feature + kostendashboard (system map, met een kostenlijn "whatsapp"). De export zit sinds ADR-010/012 in S6 (bestand) en S6b (Intervals.icu).

**Volgorde:** S0 → S1 → S2 → S3 → S5 → S6 → S6b → S4a → S4b → S7 → S8.

Na S8 (of eerder, als het nuttig is): Build 1 een paar weken zelf gebruiken, dan de retro (G3) en `git tag build-1`.

## 10. Roadmap op hoofdlijnen (na Build 1)
| Build | Thema | Voorbeelden |
|---|---|---|
| 2 | "Doelen echt" | Klimdatabase (OSM + DEM-pipeline, één regio), cyclo-database (gecureerd), parcoursbouwer op de kaart, meerdere A/B/C-doelen |
| 3 | "Coach" | Coach-agent (klein LLM + tools op de engine, eerst als MCP-server), readiness-ML met HRV, kalenderintegratie |
| 4 | "Op de fiets" | Garmin (Training/Courses API of Connect IQ-dataveld) voor live pacing, Apple Watch |
| 5 | "Indoor" | Web Bluetooth-trainerbesturing (ERG), daarna een virtuele route-weergave |
| 6 | "Voeding" | Food coach met vision via de ai-gateway, eerst niveau 1 (classificatie) en dan pas een LLM |
| doorlopend | Beta en business | Multi-user, onboarding, betalingen, privacy/GDPR, kost per gebruiker |

Let op: ADR-005 legt de AI-coach-chat in Build 2; deze roadmap zet de coach in Build 3. Beslis dit bij de retro van Build 1.

## 11. Backlog (bewust niet in Build 1)
- Klimdatabase per regio (OSM + DEM-pipeline)
- Cyclo-database (gecureerd)
- Parcoursbouwer op kaart
- Meerdere A/B/C-doelen gecombineerd
- AI-coach (dialoog, tools op engine via MCP)
- Smartwatch-pacing (Garmin Connect IQ / Training API, Apple Watch)
- Trainer-modus in Eddy (ADR-010)
- Widgets en Live Activity (vraagt een native app)
- WhatsApp vóór de beta: koppelen met opt-in (W1), proactieve berichten (W6/W7), Meta-bedrijfsverificatie, sjablonen, DPA (ADR-012)
- Virtuele trainingsomgeving (Web Bluetooth FTMS → visuals)
- Food coach (vision)
- Multi-user, betalingen, GDPR

## Bijlage A: Businesscase (light, v0: hypotheses om te toetsen)

> Status: v0 na de sparring van 27/11/2026. Alle cijfers zijn **hypotheses** of **gecheckte marktprijzen** (met datum). Werk dit bij na Build 1 (dogfood) en vóór een beta.

### 1. Probleem en kans
De ambitieuze wielertoerist combineert nu een plan-app (JOIN, TrainerRoad) met een analyse-tool (Intervals.icu, TrainingPeaks). Geen enkele app geeft **keuzevrijheid binnen een fysiologisch eerlijk kader**, gekoppeld aan **het profiel van zijn doel** (cols versus hellingen), met **begrijpelijke voortgang**.

### 2. Marktprijzen (gecheckt nov. 2026; herverifiëren vóór pricing-beslissing)
| Product | Rol | Prijs |
|---|---|---|
| JOIN | Adaptief plan | €9,99/maand of €89,99/jaar op de pricingpagina. Er zijn signalen van hogere prijzen voor nieuwe abonnees (±€12,99). |
| TrainingPeaks Premium | Plan + analyse | $19,95/maand of $134,99/jaar |
| TrainerRoad | Gestructureerde training | ±$19,95/maand of ±$209,99/jaar (secundaire bron) |
| Intervals.icu | Analyse (+ plan) | Gratis, supporter $4/maand |
| Xert | Analyse + adaptief | ±$10/maand (secundaire bron) |
| Menselijke coach (TrainingPeaks Coach Match) | Coaching | $149–359/maand |

**Conclusie:** analyse alleen is gratis te krijgen (Intervals), dus op prijs win je niet. De bandbreedte waarin Eddy kan zitten is ±€8–13/maand, tussen JOIN en TrainingPeaks in, met de belofte "plan + keuze + analyse in één app", en later de coach als upsell.

### 3. Waardepropositie en differentiatie
1. **Budget + keuzemenu:** autonomie zonder je doel te verliezen.
2. **Doelgedreven specificiteit:** je cyclo of berg bepaalt de sleutelsessies (doelprofiel + paceplan).
3. **Relatieve conditiescore + 3 insights:** motiverend en eerlijk.
4. **Eén app:** geen JOIN + Intervals meer nodig.
5. **Later:** een AI-coach die echt *doet* (plan aanpassen via tools), niet alleen praat. Smartwatch-pacing.

### 4. Verdienmodel (hypotheses om te kiezen in een ADR)
| Optie | Gratis | Betaald | Voor | Tegen |
|---|---|---|---|---|
| **A. Freemium** | Analyse + score + 1 doel | Budget-engine, keuzemenu, paceplan, export | Lage instap, concurreert met Intervals | Conversie typisch laag |
| **B. Trial → abonnement** | 14–30 d | Alles | Eenvoudig, zoals JOIN | Hogere drempel |
| **C. Tiered** | Basis | Plus (plan) / Pro (coach + watch) | De dure AI-coach betaalt zichzelf | Complexer |

**Voorkeur v0:** **C**, met een gratis basis die richting A leunt. De coach komt alleen in de hoogste tier. Zo blijft de LLM-kost gekoppeld aan omzet.

### 5. Unit economics: de kern is de AI-kost per gebruiker
**Formule per actieve gebruiker per maand:**
```
AI-kost = Σ_features ( calls/maand × (tokens_in × prijs_in + tokens_out × prijs_uit) ) × (1 − cache_hit)
Infra   = (vaste hosting + DB + storage) / # actieve gebruikers  + variabele opslag (FIT-streams)
Marge   = netto prijs (na app-store/payment fee) − AI-kost − infra − support
```

**Budgetregels (hypothese):**
- AI-kost ≤ **5%** van de netto omzet per gebruiker.
- Infra ≤ **10%** bij 1.000 gebruikers.

**Rekenvoorbeeld** (illustratief; vul in met de echte prijzen van de gekozen provider):
- Een Plus-gebruiker zonder coach: ~30 uitlegteksten per maand, waarvan 90% een sjabloon of cache is. Dat zijn 3 LLM-calls van ±1.500 tokens, dus ±5k tokens per maand: **verwaarloosbaar (< €0,01)** bij een klein open-weights model.
- Een Pro-gebruiker met coach: 40 berichten × ±4.000 tokens (context + tools) ≈ 160k tokens per maand. Bij een klein model is dat cents, bij een frontier-model kan het oplopen tot euro's per gebruiker. **Dat is precies waarom de coach in Build 2 begint op een klein model met tools, en het grote model alleen via escalatie draait.**

**Wat vóór de beta gemeten moet worden:**
- de echte tokens per feature (via de ai-gateway-logging)
- de cache-hit ratio
- de opslag per gebruiker (FIT-streams in Parquet)

### 6. Kostenrisico's en mitigatie
| Risico | Mitigatie |
|---|---|
| De AI-coach-kost explodeert | Escalatieladder, alleen in de hoogste tier, een budget per gebruiker met sjabloon-fallback, een klein model + tools, caching |
| Opslag van ruwe streams | Parquet + compressie, downsampling van oude ritten |
| App-store fees | Een web/PWA-abonnement als primair kanaal (check de actuele store-regels) |
| Afhankelijkheid van databronnen | FIT-upload als basis. Strava en Garmin (via Terra) als integraties, Intervals optioneel. Strava-data nooit voor AI/ML (ADR-009). |

### 7. Go-to-market (later, ter info)
- Doelgroep 1: Vlaamse/Nederlandse wielertoeristen met een cyclo- of bergdoel (Ronde-cyclo, Marmotte, Ventoux).
- Kanalen: clubs, cyclo-organisatoren (partnership = ook cyclo-data!), communities.
- Hefboom: "plan je cyclo" als instap. Het doel en het paceplan zijn het haakje.

### 8. Open beslissingen
- [ ] ADR-005: coach in Build 2 (**voorgesteld = aanvaard in sparring**, te bevestigen)
- [ ] ADR-006: verdienmodel A/B/C
- [ ] De doelprijs en het AI-budget per tier
- [ ] Wanneer valideren we de betaalbereidheid (bv. landingspagina + wachtlijst tijdens Build 1)?
