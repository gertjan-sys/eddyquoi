# 01: Productvisie, ecosysteem en MVP-scope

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
1. **Keuze boven discipline:** het keuzemenu en het budget, nooit een "gemist!"-toon.
2. **Niet te streng:** brede toleranties. Een week met minder is normaal en wordt opgevangen.
3. **Proactief planadvies:** Eddy denkt vooruit over de week en geeft tijdig een concreet voorstel (zie §3.1, "Weekritme & proactief advies").
4. **Indoor is first-class:** de sleutelsessies zijn ontworpen voor de hometrainer (ERG/export), 45/60/75 min-varianten.
5. **Woon-werk telt mee:** automatisch herkend als rustig volume, zonder extra moeite.
6. **De lange rit is de "anker-sessie"** van de week, met een duidelijke opdracht (bv. "65 km, de laatste 2 klimmetjes op tempo, oefen je voeding").

**Eerste gebruiker = jijzelf** (dogfooding). Build 1 hoeft maar voor één echte renner goed te werken. Daarnaast stelt de marketer-rol voor fase 1 5 korte gesprekken met renners uit de doelgroep voor.

## 3. De geïntegreerde kern-journey (MVP-ruggengraat)

```
[Profiel & data]  →  [Doel]  →  [Doelprofiel & paceplan]  →  [Plan]  →  [Vandaag]  →  [Analyse]
  FTP/HR/gewicht     A/B/C       klimmen, HM, duur,          periodes,     check-in,     CTL/ATL/TSB,
  FIT-historiek      datum       moeilijkheid, pacing        ETM-budget,  adaptatie,    power curve,
  Intervals-import   GPX/cyclo   → trainingsspecificiteit    pyramidal     workout-      pogingen,
                                                              taper         export        progressie
        ↑_____________________________ feedback-lus (elke rit past het model aan) ________________|
```

### 3.1 Dynamische training (vervangt JOIN): trainingsbudget + keuzemenu
**Kernidee (onderscheidend):** Eddy schrijft geen vast schema voor. Je krijgt een **trainingsbudget** en kiest elke dag zelf uit **2–4 opties**. Dat is de grootste breuk met JOIN, dat elke dag één training voorschrijft.

- **Het budget heeft twee dimensies:**
  1. **Volume:** stresspunten (TSS, of hrTSS zonder powermeter) binnen een tolerantieband. Dit werkt met *voortschrijdende* vensters van 7 en 28 dagen in plaats van kalenderweken en -maanden, zodat een drukke maandag niet "de week verpest".
  2. **Samenstelling:** per periode een minimum aan **sleutelsessies** richting je doelprofiel (bv. "1 klimblok + 1 VO2-sessie per 7 dagen" in de build-fase) en een maximum aan intensieve dagen. Wie altijd de makkelijke optie kiest, haalt zijn TSS maar niet zijn doel.
- **Het keuzemenu van vandaag** wordt deterministisch gegenereerd, bv.:
  - ⭐ **Sleutelsessie** (staat nog open in je budget)
  - 🚴 **Duur/Z2** (veilig volume)
  - ⏱ **Kort & krachtig** (weinig tijd)
  - 😴 **Rust/herstel**

  Elke optie toont haar effect: *"Na deze sessie: nog 180 TSS en 1 klimblok open deze week."* De engine **stuurt positief bij** ("er staat nog één klimblok open") en straft niet.
- **Regels die het eerlijk houden** (zie 03 §5bis):
  - Inhalen heeft een **plafond**: een achterstand wordt over meerdere weken gespreid en de ramp rate blijft begrensd.
  - Te veel ineens schuift niet door als "tegoed".
  - De vermoeidheid (TSB) en de check-in filteren de opties: bij een slechte check-in verdwijnt de sleutelsessie uit het menu, of wordt ze gedowngraded.
- **Het ambitiespectrum** (één schuifregelaar voor de gebruiker):

  `Onderhouden / geen doel` → `Beter worden` → `Beter dan ooit` → `Uitrijden / genieten`

  Onder de motorkap stuurt deze keuze een configureerbaar **ambitieprofiel**: de beoogde CTL-stijging tot de doeldatum, de max ramp rate, het aandeel sleutelsessies en de herstelratio. Een **haalbaarheidscheck** zegt eerlijk wanneer ambitie, beschikbare uren en doeldatum niet samengaan ("Beter dan ooit vraagt ±8 u/week; je gaf 5 u op. Opties: ambitie bijstellen of het doel als B-doel markeren").
- **De periodisering blijft bestaan, maar als kader voor het budget:** base → build → specialiteit → taper → doel → herstel. De fase bepaalt de grootte en de samenstelling van het budget, niet de dagelijkse training.
- **Eddy Training Methodology (ETM):** Eddy heeft één eigen methode in plaats van een keuze tussen gepolariseerd en piramidaal. De ETM zit qua intensiteitsverdeling tussen beide in, met een stevig hoog aandeel: ±20% hoog (zoals gepolariseerd), iets minder laag en iets meer midden (tempo/sweetspot). Ze bepaalt welke opties in het menu verschijnen en de gewenste intensiteitsverdeling per fase. Details en kanttekeningen staan in 03 §3.
- **Workouts met intervallen**, exporteerbaar naar `.zwo` (Zwift), `.fit`-workout en `.mrc/.erg`, en via Intervals.icu naar Garmin/Wahoo/Zwift. Check wat Intervals.icu op dat moment ondersteunt.
- **Weekritme & proactief advies** (afgestemd op de doelgroep):
  - **Weekplan-moment** (bv. zondagavond, het tijdstip kies je zelf): Eddy stelt een *weekskelet* voor op basis van je beschikbaarheid. Bijvoorbeeld: "di + do hometrainer 60 min (1× VO2, 1× sweetspot), ma/wo/vr woon-werk rustig, za lange rit 65 km." Je verschuift met één tik. Het is een voorstel, geen contract.
  - **Proactieve nudges** (deterministisch, max ±2–3 per week, uit te zetten):
    - "Je sleutelsessie staat nog open; donderdag past het best, want vrijdag is je rustdag vóór de lange rit."
    - "Zaterdag regen, zondag droog: verplaats je lange rit?" (later, met een weer-API)
    - "Drukke week gemeld: ik heb je budget met 20% verlaagd, en je doel blijft haalbaar."
  - **Toon:** coachend, nooit belerend. Geen streaks die je schuldig laten voelen.
  - Later: integratie met de agenda (Google Calendar) om de beschikbaarheid automatisch voor te stellen.
- **Bijkomend voordeel:** elke keuze wordt gelogd (welke optie, in welke context). Dat is later trainingsdata voor een **voorkeursmodel (niveau 1 ML)** dat de volgorde van de opties personaliseert, goedkoop en zonder LLM.

### 3.2 Doelen (A/B/C) en bergen
- **Doeltypes:** een cyclo/koers uit de database, een eigen parcours (zelf samengesteld met de bergen erop), een GPX-upload of een losse berg/beklimming.
- **Prioriteit:**
  - **A:** volledige piek en taper
  - **B:** mini-taper
  - **C:** doortrainen
  - Effect op tapering, belasting in de weken ervoor en herstel erna: zie 03_FYSIOLOGIE_KADER.
- **Klimdatabase:**
  - Per beklimming: naam, start/top, lengte, HM, gemiddeld en maximaal stijgingspercentage, een profiel per 100–500 m, een moeilijkheidsscore (bv. de FIETS-index of een eigen score) en de regio.
  - Bij elk parcours worden de beklimmingen automatisch gedetecteerd en gematcht met de DB.
- **Cyclo-database:** evenementen met datum, afstanden, GPX en de gelinkte beklimmingen. Hier zit de "scrape-agent": zie 02_ARCHITECTUUR, §6, voor hoe dat goedkoop en legaal kan.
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
- **Relatieve, positieve conditiescore** (zie 03 §12):
  - De score wordt afgezet tegen **je eigen** baseline en bereik, niet tegen een absolute schaal of andere renners.
  - Twee componenten die apart getoond worden: **Vorm/prestatie** (wat je nu kúnt: eFTP en PD-curve versus je eigen bereik van 12 maanden) en **Trainingsbasis** (wat je aankunt: CTL versus je eigen bereik).
  - Waarom twee: CTL stijgt ook als je veel traag rijdt. Eén getal zou suggereren dat je sneller bent terwijl je alleen meer gereden hebt.
  - Rustweken en tapers zijn zichtbaar als **geplande dips**.
  - Conditieverlies na een lange stop wordt eerlijk getoond: positief geframed ("je bouwt terug op; vorig jaar duurde dat 5 weken"), maar niet verbloemd. De nadruk ligt op trend en progressie, niet op het dagcijfer.
- **Insights met progressive disclosure:** standaard **3 kaarten met een conclusie** ("je 20-min vermogen steeg 6% in 8 weken", "je duurritten zijn efficiënter: decoupling 3% in plaats van 7%"). De Intervals-diepte zit altijd één tik verder. De kaarten zijn deterministisch (niveau 0 sjablonen + regels die "opvallende" veranderingen detecteren). Een LLM is optioneel, alleen voor de formulering.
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

## 5. MVP-scope Build 1 ("Eddy voor één renner")
**Wél in Build 1** (voorstel, te valideren in fase 3):
1. **Profiel:** FTP, max HR/LTHR, gewicht, beschikbare uren per weekdag, ambitie (de ETM is de vaste methode).
2. **Data-import:** FIT-upload plus een Intervals.icu-import via je persoonlijke API-key (historiek en wellness).
3. **Metrics-engine:** NP/IF/TSS, CTL/ATL/TSB, power curve, eFTP (CP-model), zones.
4. **Eén doel:**
   - een A-doel via GPX-upload
   - klimdetectie en een moeilijkheidsscore
   - een basispaceplan
5. **Budget-engine + ambitiespectrum:**
   - periodisering naar dat A-doel, uitgedrukt als budgetten (volume + samenstelling) per fase
   - 4 ambitieprofielen met een haalbaarheidscheck
   - een workoutbibliotheek van ±30 gestructureerde workouts
6. **Weekplan-moment + vandaag-scherm met keuzemenu:**
   - een weekskelet-voorstel (indoor-sleutelsessies, woon-werk, lange rit) + 2–3 proactieve nudges per week
   - een check-in van 3 vragen
   - 2–4 opties met hun budgeteffect
   - een positieve bijsturing ("nog 1 klimblok open")
   - uitleg waarom
7. **Pogingen:** 2 testtypes (bv. 5 min en 20 min) die de FTP/zones bijwerken.
8. **Analyse:**
   - een home met de relatieve conditiescore (2 componenten) + 3 insight-kaarten
   - daarachter de fitness-grafiek, de power curve en het ritdetail
9. **Export** van workouts als `.zwo` en `.fit`.
10. **AI in Build 1:** minimaal. Eén LLM-functie, "Leg uit waarom mijn plan vandaag veranderde", via de ai-gateway met een goedkoop model. Dit is vooral bedoeld om de gateway, de kostenmeting en de evals te bewijzen.

**Bewust NIET in Build 1:**
- de volledige klim- en cyclo-database (alleen een seed van ±50 beklimmingen in een regio naar keuze)
- een parcoursbouwer op de kaart
- B/C-doelen in combinatie
- een AI-coach-chat, watch, virtuele omgeving of food coach
- multi-user/betalingen
- Strava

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

## 7. Businesscase in één alinea (detail: 05_BUSINESSCASE; propositie en boodschap: 06_PROPOSITIE_EN_BOODSCHAP)
Eddy wint niet op prijs: Intervals.icu is gratis (supporter $4/maand), en JOIN, TrainingPeaks en TrainerRoad zitten tussen ±€10 en $20 per maand. Eddy wint op **plan + keuzevrijheid + (later) coach + UX in één app**. De grootste kostenrisico's zijn de AI-coach en de LLM-kost per gebruiker. De escalatieladder en de ai-gateway zijn dus geen technisch detail, maar de kern van de marge. **Beslissing (ADR-005):** de AI-coach-chat blijft buiten Build 1 en wordt Build 2, bovenop een engine die als tools aanroepbaar is.

## 8. Open productvragen (voor fase 1–3)
- Keuzemenu: hoeveel opties tonen we standaard (2, 3 of 4)? Is "rust" altijd een optie?
- Budgetvensters: welke tolerantieband (voorstel voor de doelgroep: 7 d ±20%, 28 d ±12%)? Communiceren we in TSS, of in een eigen, begrijpelijker "punten"-eenheid?
- Wanneer schakelt Eddy van "keuzemenu" naar een duidelijk advies (bv. in de taper: weinig keuze, veel sturing)?
- Hoe gaat de app om met renners zonder powermeter? Moet hartslag als volwaardige modus vanaf Build 1 werken?
- Welke regio voor de seed van de klimdatabase (Vlaamse Ardennen? Ardennen? Vogezen? Alpen)?
- Het businessmodel: freemium? Welk deel is gratis? Dat bepaalt het kostenplafond per gebruiker.
