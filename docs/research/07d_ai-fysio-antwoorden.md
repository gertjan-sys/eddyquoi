# ⚠ AI-review, geen vervanging van een fysioloog

**Antwoorden op het reviewpakket ETM v3 (07b), 02/12/2026**
Rol: onafhankelijke inspanningsfysioloog (gesimuleerd door een AI-model). Alleen het reviewpakket werd gelezen.

**Over de bronnen:** ik heb in deze review **geen enkele bron online geverifieerd**. Alle bronnen komen **uit kennis**. Waar ik niet zeker ben van jaartal, tijdschrift of auteurs, laat ik die details weg. Laat de bronnen nakijken voordat je ze in een ADR of extern document overneemt.

---

## 6. De 15 vragen

### 1. Model voor 3–6 u/week
- **Oordeel:** akkoord
- **Concreet voorstel:** piramidaal als default voor Recreant (3–6 u). Bij < 4 u/week schuif je naar een midden-accent (zoals Starter): 1 midden + 1 hoog + 1 losse duurrit. Polariserend is niet de default; je kunt het als opt-in aanbieden ("ik wil liever kort en hard + rustig"). Config: `segment.recreant.model = pyramidal`, `segment.recreant.mid_accent_below_hours = 4`.
- **Onderbouwing:** de meta-analyses tonen geen duidelijk voordeel van polariserend tegenover piramidaal. Het voordeel van polariserend lijkt vooral op te gaan voor goed getrainden met veel volume (Oliveira et al. 2024, *Sports Med*; Rosenblat et al. 2025, *Sports Med*, uit kennis). Bij weinig uren is de "laag"-tijd vooral opwarmen en uitbollen. De extra prikkel moet dan uit midden komen, anders is het totale prikkelvolume te klein. Drempelgericht als énig model geeft bij 4–5 sessies te veel cumulatieve vermoeidheid voor masters. Piramidaal is het compromis dat het best past bij de beperkte evidentie en de praktijk (Seiler 2010, *Int J Sports Physiol Perform*, over best practice in intensiteitsverdeling, uit kennis).
- **Zekerheid:** middel
- **Echte fysioloog nodig?** nee. Het bewijs is beperkt, maar er is ook geen veiligheidsrisico. Kalibreer met gebruiksdata.

### 2. Grens midden/hoog
- **Oordeel:** akkoord (met een kanttekening)
- **Concreet voorstel:** behoud 100% eFTP als telgrens, maar tel **gestructureerde trainingen op de bedoeling van het interval**, niet op het gemeten vermogen per seconde. Zo telt een over-under (95/105) als midden, en een VO2-interval van 102–105% (4×8) als hoog. Gemeten seconden die < 5% boven de doelzone van een midden-interval liggen, tellen niet als hoog. Config: `zones.mid_high_boundary = 1.00`, `count_by = interval_intent`, `overshoot_tolerance = 0.05`.
- **Onderbouwing:** FTP is een praktische benadering van de grens tussen het zware en het ernstige domein, maar met individuele afwijkingen van grofweg ±5–10% tegenover MLSS/CP (Borszcz et al. 2019; Jones et al. 2019, uit kennis). Een grens van 100% is eenvoudig en conservatief: bij twijfel tel je iets als hoog en beperk je dus de belasting. Het echte risico is telruis: een te hoge eFTP of een overshoot in een drempelblok verschuift tijd van categorie. Tellen op bedoeling vangt dat op.
- **Zekerheid:** middel
- **Echte fysioloog nodig?** nee

### 3. CP als anker (eFTP = 0,96 × CP)
- **Oordeel:** aanpassen
- **Concreet voorstel:** behoud de factor 0,96, maar voeg kwaliteitsregels toe vóór je CP gebruikt:
  - minstens **3** inspanningen die als maximaal beoordeeld zijn, waarvan minstens 1 tussen 3 en 5 min en minstens 1 tussen 12 en 20 min, allemaal binnen 90 dagen;
  - de fit voldoet aan SEE(CP) ≤ 5% en een plausibele W′ (bv. 6–30 kJ);
  - een update mag eFTP per keer met hoogstens ±5% veranderen;
  - is niet aan de regels voldaan, gebruik dan de laatste test-eFTP en markeer de waarde als "onzeker".

  Config: `cp.min_efforts = 3`, `cp.short_window = [180, 300]`, `cp.long_window = [720, 1200]`, `cp.max_see_pct = 5`, `cp.wprime_range_kj = [6, 30]`, `eftp.max_step_pct = 5`.
- **Onderbouwing:** het 2-parametermodel geeft een CP die afhangt van de gekozen duren. Duren rond 2–3 min en weinig datapunten geven doorgaans een hogere CP. CP ligt gemiddeld iets boven MLSS en FTP, dus een factor rond 0,95–0,96 is verdedigbaar (Jones et al. 2019; Vanhatalo, Jones & Burnley 2011, *Int J Sports Physiol Perform*, over CP in de sportpraktijk, uit kennis). Het grootste probleem bij recreanten is niet de factor, maar dat "gewone ritten" zelden echt maximaal zijn. Dat geeft een onderschatting die maandenlang onopgemerkt blijft. Vandaar de kwaliteitsregels en de begrensde stap.
- **Zekerheid:** middel
- **Echte fysioloog nodig?** nee voor de regel, ja als je de drempels wil valideren op echte data (een kleine vergelijking met labo- of testwaarden).

### 4. Plafonds hoog ≤ 10%, midden ≤ 35%
- **Oordeel:** aanpassen
- **Concreet voorstel:** behoud hoog ≤ 10%. Maak midden afhankelijk van het segment: ≤ 35% bij < 6 u/week, ≤ 25% bij 6–10 u, ≤ 20% bij > 10 u. Voeg een gecombineerde grens toe: **midden + hoog ≤ 40%** van de weektijd. Pas de plafonds pas toe vanaf een weektijd van ≥ 2 u; daaronder tel je in sessies. Config: `caps.high_pct = 10`, `caps.mid_pct_by_segment = {...}`, `caps.mid_plus_high_pct = 40`, `caps.min_week_minutes = 120`.
- **Onderbouwing:** er bestaat geen studie die deze plafonds test. Het zijn veiligheidsrails, geen optimum. Beschrijvende data van uithoudingsatleten tonen dat midden + hoog zelden boven ± 20–25% van de tijd uitkomt bij hoog volume (Seiler 2010, uit kennis). Bij laag volume is een hoger aandeel aanvaardbaar, omdat de absolute minuten klein blijven. Een vast plafond van 35% midden bij 12 u/week is echter ruim 4 u midden: dat is te veel voor masters.
- **Zekerheid:** laag
- **Echte fysioloog nodig?** nee. Het is een hypothese; monitor RPE/frisheid en stuur bij.

### 5. Stevige dagen voor de Recreant
- **Oordeel:** akkoord, met één wijziging
- **Concreet voorstel:** max 2 stevige dagen per week voor de Recreant, en een lange rit met een doelblok telt als stevig (dat is juist). Wijzig wel "max 2 op rij" naar **"geen 2 stevige dagen op rij" voor Starter en Recreant**, en minstens 1 rust- of lage dag ertussen (≥ 48 u tussen stevige dagen). Gedreven en hoger behouden "max 2 op rij". Config: `hard_days.max_consecutive = {starter: 1, recreant: 1, gedreven: 2, ...}`, `hard_days.min_hours_between = {starter: 48, recreant: 48}`.
- **Onderbouwing:** het bewijs dat masters fysiologisch trager herstellen is gemengd. Ervaren vermoeidheid en spierschade-herstel zijn bij ouderen wel vaak trager (Borges, Reaburn, Driller & Argus 2016, *J Aging Phys Act*, narratieve review, uit kennis). Bij 3–5 sessies per week kost "geen 2 op rij" bijna niets aan planningsvrijheid en verkleint het de kans op opgestapelde vermoeidheid. Een sweetspotblok aan het einde van een lange rit is metabool zwaar (glycogeen, duur) en hoort als stevig te tellen.
- **Zekerheid:** middel
- **Echte fysioloog nodig?** nee

### 6. VO2 vanaf week 1
- **Oordeel:** aanpassen
- **Concreet voorstel:** behoud min(12 min, 4%) als **plafond** van de basisfase, maar bouw het op: week 1–2 max 6 min boven 100%, week 3–4 max 9 min, daarna 12 min. Voor Starter (en iedereen vóór de veiligheidspoort): alleen korte, **submaximale** vormen (30/15 op ± 105–115%, 6×8–10 s krachtig, niet all-out), geen 30-s-all-out of sprints. Config: `vo2.base_ramp_minutes = [6, 6, 9, 9, 12]`, `vo2.pre_gate_forms = [30_15_submax, short_strides]`.
- **Onderbouwing:** HIT verbetert VO2max meer dan continue training, ook bij recreanten (Milanović et al. 2015, uit kennis). Kort-korte intervallen zijn effectief en goed verdraagbaar (Rønnestad et al. 2015, uit kennis). Een kleine, vroege prikkel is dus verdedigbaar. Bij weinig getrainde 45–60-jarigen ligt het risico niet in de dosis van 12 min, maar in de eerste weken: ongewone, plots hoge intensiteit, zonder gewenning. Een geleidelijke opbouw kost weinig effect en verlaagt het risico op klachten en uitval.
- **Zekerheid:** middel
- **Echte fysioloog nodig?** ja, kort: om te bevestigen welke vormen vóór de veiligheidspoort mogen (klinisch oordeel over inspanningsrisico).

### 7. Duurvermogen meten
- **Oordeel:** aanpassen
- **Concreet voorstel:**
  - **Primaire, passieve indicator:** de ontkoppeling tussen vermogen en hartslag (Pa:HR-drift) op gewone duurritten van ≥ 90 min in C2. Bereken die als het procentuele verschil in W/slag tussen de eerste en de tweede helft, na het eerste kwartier. Doel: < 5%. Gebruik alleen ritten met een stabiel vermogen (variabiliteitsindex ≤ 1,10) en een temperatuur ≤ 25 °C als die bekend is.
  - **Secundair, optioneel:** de geplande duurvermogen-poging (#40). Gebruik dan **5 min** in plaats van 10 min (beter haalbaar voor recreanten, minder afhankelijk van motivatie), met een frisse 5-min-referentie van ≤ 4 weken oud.
  - Gebruik **nooit** "beste 10 min na D" uit willekeurige ritten als doelwaarde: die zijn zelden maximaal.
  - D = P75 van de eigen kJ/kg, begrensd tussen 8 en 20 kJ/kg: akkoord.

  Config: `durability.primary = hr_decoupling`, `durability.decoupling_target_pct = 5`, `durability.test_duration_s = 300`.
- **Onderbouwing:** duurvermogen wordt in onderzoek gemeten als de daling van vermogensprofiel of drempels na een vaste hoeveelheid werk (kJ of kJ/kg). Er is nog geen gestandaardiseerde maat (Maunder et al. 2021; Jones 2024, uit kennis). Een maximale waarde uit gewone ritten meet vooral of iemand die dag diep ging, niet wat hij kan. Bij recreanten geeft dat veel ruis en valse dalingen. HR-ontkoppeling is minder specifiek (warmte, hydratatie en cafeïne spelen mee), maar wel passief, veilig en vaak meetbaar. Daarom de primaire rol, met een expliciet label "indicatief".
- **Zekerheid:** laag
- **Echte fysioloog nodig?** ja: er is weinig bewijs. Een expert in duurvermogen moet de keuze van maat en duur bevestigen.

### 8. Duurvermogen trainen
- **Oordeel:** akkoord, met een kleine aanpassing
- **Concreet voorstel:** de lange rit is het hoofdinstrument. Plan een doelblok aan het einde **om de week** (niet elke week). Start met 2×8 min sweetspot en ga naar 2×15. Combineer met koolhydraten volgens duur, zodat het blok de kwaliteit van de training test en niet de brandstofvoorraad. In de weken zonder doelblok is de lange rit volledig C2, met een iets langere duur (+15–30 min). Config: `long_ride.goal_block_every_n_weeks = 2`, `long_ride.goal_block_progression = [2x8, 2x10, 2x12, 2x15]`.
- **Onderbouwing:** er is geen interventiestudie bij recreanten (zoals het pakket zelf zegt). Mechanistisch hangt duurvermogen samen met het totale duurvolume en met de oxidatieve capaciteit (Maunder et al. 2021; Jones 2024, uit kennis). Bij 3–6 u/week is de lange rit dus de beste hefboom. Elke week een doelblok maakt van de lange rit een tweede of derde stevige dag. Dat botst met vraag 5 en kan het herstel voor de midweeksessies ondermijnen.
- **Zekerheid:** laag
- **Echte fysioloog nodig?** nee (gebrek aan bewijs, maar een laag risico)

### 9. Koolhydraten en darmtraining
- **Oordeel:** aanpassen
- **Concreet voorstel:** maak darmtraining beschikbaar voor doelen **≥ 3 u**, opgebouwd over ≥ 4–6 weken tot 60 g/u. Ga tot 75–90 g/u alleen bij doelen > 4 u én een toegestane inname > 60 g/u, en dan met glucose plus fructose. Voeg een **medische uitzondering** toe: wie diabetes heeft (type 1 of 2 met medicatie), krijgt geen getallen voor koolhydraten zonder een advies dat de gebruiker zelf bevestigt. Toon in dat geval een verwijzing naar de eigen arts of diëtist. Config: `cho.gut_training_min_goal_hours = 3`, `cho.max_gph_by_goal = {<4: 60, >=4: 90}`, `cho.mixed_carbs_above_gph = 60`, `screening.diabetes_blocks_cho_numbers = true`.
- **Onderbouwing:** de darm is trainbaar. Regelmatig oefenen met koolhydraatinname verhoogt de opname en vermindert maag-darmklachten (Jeukendrup 2017, *Sports Med*, "Training the gut for athletes", uit kennis). Bij doelen van 3–4 u en een doel van 60 g/u is gewenning al zinvol: bij recreanten zijn maag-darmklachten een veelvoorkomende reden van een mislukte cyclo. Inname boven ± 60 g/u vraagt meervoudige suikers (Jeukendrup 2014, uit kennis). 90 g/u bij een laag absoluut vermogen is voor veel recreanten meer dan nodig.
- **Zekerheid:** middel
- **Echte fysioloog nodig?** ja voor de diabetes-uitzondering (een arts of diëtist), nee voor de rest.

### 10. Wanneer het FTP-moment
- **Oordeel:** akkoord (dag 6–7 van de herstelweek), met een vangnet
- **Concreet voorstel:** plan op dag 6–7 van de herstelweek, met minstens 2 lage of rustdagen ervoor. Schuif automatisch naar dag 1–2 van het volgende blok als de frisheid niet genoeg hersteld is (bv. TSB < −10 of RPE van de vorige dag ≥ 7), of als de gebruiker ziek was. Zo werkt het nieuwe blok meteen met de nieuwe eFTP. Config: `ftp_moment.day = [6, 7]`, `ftp_moment.fallback_if_tsb_below = -10`.
- **Onderbouwing:** een test vraagt frisheid, en aan het einde van een herstelweek is die het grootst. De nieuwe zones gelden dan meteen voor het volgende blok. Testen op dag 1–3 van een opbouwblok kan ook, maar zet de eerste zware sessie onder druk. Hiervoor bestaat geen specifiek onderzoek: dit is praktijk (Allen, Coggan & McGregor 2019, handboek, uit kennis).
- **Zekerheid:** middel
- **Echte fysioloog nodig?** nee

### 11. Leeftijd als trigger voor 2:1
- **Oordeel:** akkoord met jullie keuze (niet op leeftijd alleen)
- **Concreet voorstel:**
  - 3:1 als default.
  - 2:1 als voorstel bij ≥ 2 signalen in 2 opeenvolgende blokken: lage frisheid ondanks belasting volgens plan, stijgende RPE bij gelijk vermogen, afgebroken sleutelsessies, of slaap/stress slecht.
  - Bij de onboarding krijgen **≥ 55 jaar én Starter** (of wie terugkomt na > 3 maanden stilstand) de keuze "3:1 of 2:1" te zien, met 2:1 voorgeselecteerd. Leeftijd is dan een default, geen regel.

  Config: `recovery.default = 3_1`, `recovery.suggest_2_1_signals_min = 2`, `recovery.onboarding_2_1_default = {age_min: 55, segments: [starter]}`.
- **Onderbouwing:** er is geen studie die 3:1 en 2:1 vergelijkt. Het verschil tussen masters in herstelsnelheid is groter dan het verschil tussen leeftijdsgroepen (Borges et al. 2016, uit kennis). Signalen zijn dus beter dan leeftijd. Een default voor de kwetsbaarste combinatie (oud én ongetraind) is een redelijke voorzorg die de gebruiker kan aanpassen.
- **Zekerheid:** middel
- **Echte fysioloog nodig?** nee

### 12. Veiligheid
- **Oordeel:** aanpassen (belangrijk)
- **Concreet voorstel:**
  1. **Los een tegenspraak op:** de rampetest ís een maximale inspanning (tot uitputting). Hij hoort dus achter de poort, niet ervoor. Vóór de poort: **CP uit gewone ritten of een submaximale schatting** (bv. eFTP uit een vaste RPE-6/7-rit van 20 min × 0,90, of HR-gebaseerd). Markeer die waarde als "voorlopig".
  2. **Poort:** ≥ 4 weken regelmatige training (≥ 2 sessies per week) voor wie al actief was. **≥ 8 weken** voor wie bij de onboarding inactief was (< 1 sessie per week de voorbije 3 maanden), en voor 55+ Starters.
  3. **Screening uitbreiden** naast het ACSM-algoritme (Riebe et al. 2015): vraag naar flauwvallen tijdens inspanning, hartkloppingen of onregelmatige hartslag, plotse hartdood in de familie < 50 jaar, en bekende hypertensie, diabetes en roken. Een positief antwoord betekent: geen maximale inspanningen en geen hoog tot bevestiging dat een arts toestemming gaf (de gebruiker vinkt dat zelf aan).
  4. Bij **mannen ≥ 45 / vrouwen ≥ 55 die inactief waren en hoog-intensief willen trainen**: toon een aanbeveling voor een medisch consult (eventueel met inspannings-ECG), naar analogie met de Europese richtlijnen sportcardiologie (ESC 2020, Pelliccia et al., *Eur Heart J*, uit kennis).
  5. **Ziekte-regel:** na koorts of een luchtweginfectie geen hoog of maximaal tot ≥ 7 dagen zonder symptomen. Bouw daarna op over ± 1 week.

  Config: `gate.min_weeks = {active: 4, inactive: 8}`, `gate.ramp_test_requires_gate = true`, `screening.extra_questions = [...]`, `illness.no_high_days_after_fever = 7`.
- **Onderbouwing:** het ACSM-algoritme van 2015 is bewust gericht op symptomen en bekende ziekte. Bij matige inspanning is het risico laag, maar het algoritme is niet ontworpen voor een app die maximale tests voorschrijft aan mensen die dat al jaren niet deden. Het risico op een acuut cardiaal event is het grootst bij ongewone, zware inspanning bij wie daar niet aan gewend is. Juist die groep (inactieve 45+, vaak mannen) is jullie Starter en een deel van de Recreanten. Zelfrapportage is beperkt: een app kan geen medische goedkeuring geven, alleen doorverwijzen en drempels opleggen.
- **Zekerheid:** hoog voor de richting (strenger, en de rampetest achter de poort), middel voor de exacte getallen
- **Echte fysioloog nodig?** **ja, en een (sport)arts:** medische aansprakelijkheid, klinisch oordeel over de screeningsvragen en de formulering van de doorverwijzing.

### 13. Gran fondo met weinig uren
- **Oordeel:** aanpassen (er is nu geen expliciete regel)
- **Concreet voorstel (deterministisch, [H]):** noem een doel als de Marmotte **"niet verantwoord haalbaar"** als minstens één van deze regels geldt:
  - verwachte duur > 10 u, of de verwachte duur haalt de tijdslimiet van het evenement niet bij het geplande paceplan (eFTP in W/kg + gewicht);
  - minder dan **12 weken** tot het doel, of < 16 weken bij een start-CTL < 30;
  - een gemiddelde haalbare weektijd < **5 u** (lange cols) of < 4 u (heuvelachtig, > 5 u verwachte duur);
  - de langst haalbare rit vóór week −3 is < **60% van de verwachte doelduur**.

  "Ambitieus" (wel planbaar, met een waarschuwing en een alternatief zoals een kortere afstand): weektijd 5–7 u, of start-CTL 30–40 bij 16 weken. Config in `goals/config.yaml`: `feasibility.max_expected_hours = 10`, `feasibility.min_weeks = 12`, `feasibility.min_weeks_low_ctl = 16`, `feasibility.low_ctl = 30`, `feasibility.min_weekly_hours = {long_cols: 5, hilly_long: 4}`, `feasibility.min_longest_ride_ratio = 0.6`.
- **Onderbouwing:** hier bestaat geen onderzoek; dit is een expertoordeel op basis van de eisen. De Marmotte vraagt voor een recreant 7–11 u inspanning met ± 5000 hoogtemeters. Dat vraagt een volgehouden aerobe capaciteit, duurvermogen, een getrainde darm en een lichaam dat gewend is aan lange zittijden. Die eigenschappen bouw je niet op in < 4–5 u per week. De belangrijkste praktische voorspellers zijn W/kg (tijdslimiet) en de langste rit die iemand vooraf al reed.
- **Zekerheid:** laag
- **Echte fysioloog nodig?** ja: praktijkervaring met recreanten op gran fondo's, en een aansprakelijkheidsaspect ("Eddy zei dat het kon").

### 14. Doelwaarden eFTP
- **Oordeel:** aanpassen
- **Concreet voorstel:**
  - Starter **+5–12%**. Breder, want de spreiding is groot. Het bovenste deel geldt alleen voor wie de voorbije 6 maanden < 2 u/week reed.
  - Recreant +4–7% (akkoord).
  - Gedreven **+2–5%** (iets lager).
  - Gevorderd +1–3%.
  - Atleet +0–2%.
  - Leeftijdscorrectie: −1 procentpunt aan beide grenzen bij ≥ 60 jaar (laag bewijs, conservatief).
  - Toon altijd een bandbreedte en het woord "verwacht", nooit een belofte.
  - Wie in de voorbije 12 weken een hogere eFTP had (de "terugkeerder"), krijgt +2 procentpunten bovenop zijn segment.

  Config: `goals.eftp_gain_pct = {...}`, `goals.age_adjust = {min_age: 60, pp: -1}`, `goals.returner_bonus_pp = 2`.
- **Onderbouwing:** de respons op training verschilt sterk tussen personen. Een deel van het "non-respons"-fenomeen is meetruis en een te kleine dosis (Montero & Lundby 2017, *J Physiol*, uit kennis). Winsten hangen meer af van de startstatus (hoe ongetraind of recent gestopt) dan van het segment. Bij de Gedreven-groep (6–10 u, CTL 45–70) is +6% in 12–16 weken al bovengemiddeld. Een te hoog doel leidt tot een "mislukt"-ervaring en tot een te hoge eFTP. Dat laatste is een veiligheids- en motivatierisico.
- **Zekerheid:** laag–middel
- **Echte fysioloog nodig?** nee (geen klinisch risico), maar kalibreer na 6–12 maanden met de eigen gebruikersdata.

### 15. Wat ontbreekt
- **Oordeel:** aanpassen (toevoegen)
- **Concreet voorstel, in volgorde:**
  1. **Kracht en botbelasting voor masters:** een optionele module van 2× per week 20–30 min met zware basisoefeningen (squat- of leg-press-varianten, heup, romp), 2–4 sets van 4–8 herhalingen, plus 2–3× per week korte impact (sprongetjes of stevig wandelen) voor botdichtheid. Telt als "laag" voor ETM, maar telt mee in de vermoeidheid: een krachtdag mag niet vóór een sleutelsessie.
  2. **Vrouwen:** geen planning volgens de menstruatiecyclus (het bewijs is te zwak), wel een optionele registratie van symptomen. Screen op signalen van **RED-S** (ongewenst gewichtsverlies, uitblijvende menstruatie, herhaalde stressfracturen), met een doorverwijzing. Zet een (peri)menopauze-vraag bij de onboarding, als input voor herstel (2:1-voorstel) en voor kracht en botten.
  3. **Een ziekte- en terugkeerregel** (zie vraag 12).
  4. **Hitte:** de doelen voor hartslag of RPE gaan omlaag bij > 28 °C, en je toont een drinkadvies op lange ritten.
  5. **Schrappen of verplaatsen:** #34 (30 s all-out) en #33 (staande starts) voor Starter en Recreant helemaal weg uit het standaardaanbod (ook na de poort): weinig meerwaarde voor het doel, en een hoger risico op blessures en cardiale belasting.

  Config: `library.strength.enabled = optional`, `library.exclude_for_segments = {34: [starter, recreant], 33: [starter, recreant]}`.
- **Onderbouwing:** zware krachttraining verbetert bij wielrenners de efficiëntie en de prestatie zonder hypertrofie, als ze goed gedoseerd wordt (Rønnestad & Mujika 2014, *Scand J Med Sci Sports*, review, uit kennis). Wielrennen alleen belast het skelet weinig. Wielrenners hebben vaak een lagere botdichtheid dan andere sporters (Olmedillas et al. 2012, *BMC Med*, systematische review, uit kennis). Dat is relevant voor 50+ en een valrisico. Voor RED-S bestaat een IOC-consensus (Mountjoy et al. 2023, *Br J Sports Med*, uit kennis). Effecten van de menstruatiecyclus op prestatie zijn klein en inconsistent (McNulty et al. 2020, *Sports Med*, meta-analyse, uit kennis).
- **Zekerheid:** middel (kracht en bot), laag (vrouwspecifieke regels)
- **Echte fysioloog nodig?** ja voor RED-S en menopauze (klinisch oordeel en doorverwijzing), nee voor de krachtmodule.

---

## 7. Andere opmerkingen

1. **Atleet in tijd polariserend (hoog > midden)?** Nee, maak het niet verplicht. Elite-uithoudingsatleten trainen in tijd-in-zone vaak piramidaal. Polariserend in sessies en piramidaal in tijd is een normaal en goed beschreven patroon. Een harde regel "hoog > midden" dwingt kunstmatig hoge VO2-minuten af of schrapt nuttige drempel- en tempo-arbeid. Een polarisatie-index kan als beschrijvende metric (Treff et al. 2019, *Front Physiol*, uit kennis), niet als harde regel. Het segment is bovendien "rand": geef het geen prioriteit. **Zekerheid: middel.**
2. **Rampetest 0,75 × beste 1 min:** gemiddeld redelijk, maar individueel onnauwkeurig. De verhouding hangt af van de anaerobe capaciteit (explosieve renners worden overschat, diesels onderschat) en van de helling van de ramp. Voorstel:
   - leg één protocol vast (bv. start 100 W, +20 W/min; voor lichte of zwakke renners +15 W/min) en gebruik de factor alleen bij dat protocol;
   - markeer de uitkomst als "voorlopig" en vervang die na 4–6 weken door een CP-eFTP;
   - begrens extreme waarden (bv. als de eFTP < 1,5 of > 4,5 W/kg uitkomt bij een Starter: laat bevestigen);
   - en zet de rampetest achter de veiligheidspoort (zie vraag 12).

   **Zekerheid: middel.**
3. **Telwijze van buitenritten:** de regel "≥ 60 s aaneengesloten > 100% na 30-s-afvlakking" mist herhaalde korte aanzetten (30–45 s hellingen in de Vlaamse Ardennen). Die zijn fysiologisch hoog en precies jullie doelcategorie "korte hellingen". Voorstel: tel ook **W′-uitputting** (bv. ≥ 50% W′ verbruikt in één inspanning) of blokken ≥ 20 s > 120% als hoog. Anders onderschat de app de hoog-tijd bij de kerngebruiker en plant hij te veel extra intensiteit.
4. **eFTP-onzekerheid is het grootste systeemrisico.** Bijna elke regel (zones, tellen, plafonds, VO2-dosis, doelwaarden) hangt aan eFTP. Voeg een eFTP-betrouwbaarheidslabel toe (test / CP-goed / CP-zwak / RPE). Bij "zwak" gebruik je bredere zones en hangen sessies meer aan RPE.
5. **HR-modus en LTHR:** een LTHR-test (30 min all-out, Friel) is een maximale inspanning en hoort dus ook achter de poort. Vóór de poort: zones uit een submaximale schatting of RPE. Voor bètablokkers en calciumantagonisten (zoals verapamil of diltiazem): RPE-modus is juist, en die verdient dezelfde poort.
6. **Herstelweek −40% en "1–2 korte prikkels":** dat is akkoord. Zorg wel dat het FTP-moment op dag 6–7 de enige maximale inspanning in die week is, en dat een kort-PR-moment in week 1 na het herstel niet samenvalt met de eerste zware sleutelsessie. Dat volgt al uit de regel "PR vervangt sleutelsessie", maar controleer het met een test.

---

## Top-5: eerst doorvoeren

1. **Rampetest (en LTHR-test) achter de veiligheidspoort.** Vóór de poort enkel een eFTP uit CP of een submaximale schatting, gemarkeerd als "voorlopig" (vraag 12, §7.2, §7.5).
2. **Strengere veiligheid:** extra screeningsvragen, een poort van 8 weken voor wie inactief was en voor 55+ Starters, een doorverwijzing naar een medisch consult voor inactieve 45+ die hoog-intensief willen trainen, en een ziekteregel (vraag 12).
3. **Kwaliteitsregels voor de CP-fit** (≥ 3 inspanningen, SEE ≤ 5%, een plausibele W′, een stap van ±5%) plus een eFTP-betrouwbaarheidslabel (vraag 3, §7.4).
4. **Geen 2 stevige dagen op rij voor Starter en Recreant,** een doelblok in de lange rit om de week, en VO2 opbouwen in de basisfase (vragen 5, 6, 8).
5. **Duurvermogen meten via HR-ontkoppeling** (passief) in plaats van "beste 10 min na D" uit gewone ritten. Plus een optionele krachtmodule en botbelasting voor masters (vragen 7, 15).

## Wat een menselijke fysioloog of arts écht moet bekijken vóór livegang

- **Screening en doorverwijzing** (vraag 12): de vragenlijst, de formulering, wanneer een arts nodig is, en de juridische positie ("geen medisch advies" én toch maximale tests voorschrijven). **Sportarts of cardioloog.**
- **De veiligheidspoort en de toegelaten vormen vóór de poort** (rampetest, LTHR-test, sprints, 30-s-all-out, VO2 in week 1). **Inspanningsfysioloog plus sportarts.**
- **Medicatie en aandoeningen:** de RPE-modus bij bètablokkers, diabetes en koolhydraatadvies, hypertensie, voorkamerfibrillatie (komt vaker voor bij oudere duursporters). **Arts.**
- **Haalbaarheid van doelen als de Marmotte** (vraag 13): de drempels en de boodschap aan de gebruiker, met praktijkervaring en aansprakelijkheid. **Fysioloog of coach met gran-fondo-ervaring.**
- **Vrouwspecifiek:** RED-S-signalen, (peri)menopauze, botgezondheid, en de doorverwijzing. **Sportarts of gespecialiseerd fysioloog.**
- **Duurvermogen-maat en eFTP-factoren** (vragen 3 en 7, rampetest 0,75): een validatie op een kleine groep echte gebruikers tegen een lab- of veldtest. **Fysioloog** (gebrek aan bewijs, geen klinisch risico).
