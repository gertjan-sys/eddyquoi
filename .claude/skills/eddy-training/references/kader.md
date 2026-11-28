# Fysiologisch kader (domeinregels voor de engine)

> **Status:** dit is een startkader voor de trainingsregels. Elke regel heeft een **betrouwbaarheidslabel**:
> - **[C]** consensus / goed onderbouwd
> - **[P]** gangbare praktijk in coaching en tools
> - **[H]** hypothese of eigen keuze, te testen
>
> Alle drempels staan in config (`planner/config.yaml`), niet hardcoded. Eddy geeft geen medisch advies. Er komt een gezondheidsdisclaimer en een "bij twijfel: arts"-melding bij onboarding.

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
| **CP / W′** | 2-parametermodel `P(t) = W′/t + CP`, gefit op maximale inspanningen van ±3–20 min. eFTP ≈ CP, of een andere conventie (vastleggen in een ADR). | [C]/[P] |
| **Decoupling (Pw:HR)** | Het verschil in de vermogen/hartslag-verhouding tussen de 1e en de 2e helft van een duurrit. < 5% = goede aerobe basis. | [P] |
| **Efficiency factor** | NP / gemiddelde HR bij duurritten | [P] |

**Validatie:** een golden-testset van minstens 10 eigen FIT-bestanden met de waarden die Intervals.icu geeft voor NP, TSS en de piekwaarden. Toegestane afwijking ≤ 2%, of het verschil verklaard in een ADR (bv. een andere manier van omgaan met nul-waarden of gaten in de data).

## 2. Zones
- **7-zonemodel op basis van FTP (Coggan-stijl)**, voor de workoutdefinities: Z1 Actief herstel < 55%, Z2 Duur 56–75%, Z3 Tempo 76–90%, Z4 Drempel 91–105%, Z5 VO2max 106–120%, Z6 Anaeroob 121–150%, Z7 Neuromusculair. [P]
- **3-zonemodel**, voor de *intensiteitsverdeling*:
  - Z1 = onder de 1e drempel (≈ < 75–80% FTP of onder LT1/VT1)
  - Z2 = tussen de drempels
  - Z3 = boven de 2e drempel (≈ > 100–105% FTP)
  - [P] De exacte mapping is configureerbaar.
- **HR-zones** op basis van LTHR, als alternatief zonder powermeter. [P]

## 3. Eddy Training Methodology (ETM): intensiteitsverdeling
Eddy gebruikt **één eigen methode**, de **Eddy Training Methodology (ETM)**. Ze positioneert zich ten opzichte van de bekende modellen (in het 3-zonemodel: Z1 laag / Z2 midden / Z3 hoog):

| Model | Z1 laag | Z2 midden | Z3 hoog | Rol in Eddy |
|---|---|---|---|---|
| Gepolariseerd (referentie) | ±80% | ±0–5% | ±15–20% | Alleen als vergelijking |
| Piramidaal (referentie) | ±75–80% | ±15–20% | ±5% | Alleen als vergelijking |
| **ETM (Eddy)** | **±70%** | **±10%** | **±20%** | **De standaardmethode** |

**ETM-principes** (de startwaarden staan in `planner/config.yaml`):
- **Veel hoog (±20%)**, zoals gepolariseerd: de sleutelsessies (VO2, threshold, klimblokken) zijn het hart van het budget.
- **Iets minder laag (±70%)** en **iets meer midden (±10%)**: tempo/sweetspot heeft een vaste plek. Dat past bij wielertoeristen met beperkte tijd en bij lange beklimmingen.
- **Per fase verschuift de verdeling** binnen de ETM [H]:
  - base: ±75/15/10
  - build: ±70/10/20
  - specialiteit: volgens het doelprofiel (cols → meer Z2-blokken, hellingen → meer Z3)
  - taper: weinig volume, de intensiteit blijft behouden

**⚠️ Belangrijke kanttekening: tellen in sessies of in tijd?**
- In de literatuur wordt "80/20" vaak geteld in **aantal sessies** (of de sessie-doelzone). Geteld in **pure tijd in de zone** zit Z3 bij gepolariseerd trainende atleten typisch veel lager, rond 5–10%, omdat ook een harde sessie grotendeels uit opwarming, herstel tussen de intervallen en cooldown bestaat.
- **20% tijd boven de drempel** is voor een recreant zeer zwaar en verhoogt het risico op overbelasting.
- **Voorstel:** tel de ETM-verdeling in **sessies** (sessie-doelzone), en bewaak daarnaast de tijd in Z3 als guardrail (max ±10% van de wekelijkse tijd, configureerbaar). Beslissen in stap 1 (nota 5) → ADR in `docs/DECISIONS.md`. Open deelvraag: welke Z3-tijd is veilig voor recreanten met 4–7 u/week?

**Label:** de ETM als geheel is **[H]**: een eigen, onderbouwde keuze en geen wetenschappelijke consensus. Het onderzoek naar intensiteitsverdelingen is gemengd, en de effecten hangen af van niveau, volume en meetmethode. De ETM-parameters zijn dus configureerbaar en worden getoetst in het dogfooden (de rebuild-lessen in `docs/DECISIONS.md`).

### 3.1 ETM voor de doelgroep: "de drukke renner" (4–7 u/week)
**Typische week** (het weekskelet dat het weekplan-moment voorstelt; alles verschuifbaar):

| Slot | Inhoud | ETM-zone (sessie-doel) | Opmerking | Label |
|---|---|---|---|---|
| 1–2× midweek **hometrainer** (45/60/75 min) | 1× hoog (VO2 / threshold / klimsimulatie), 1× midden (sweetspot/tempo) of een 2e hoge sessie in de build | Z3 / Z2 | De indoor-ERG maakt korte sessies zeer efficiënt: hier zit de intensiteit | [P] |
| 0–5× **woon-werk** | Rustig, automatisch herkend | Z1 | Telt mee voor het volume en de herstelvriendelijkheid, nooit als sleutelsessie. Rijdt iemand stevig, dan telt de werkelijke intensiteit. | [P] |
| 1× **lange rit in het weekend** (± ≤ 70 km, 2–3 u) | De **anker-sessie**: duur + een doelspecifiek blok (bv. de laatste klimmen op tempo, 2×15 min sweetspot, voedingsoefening) | Z1 met een Z2-blok | De duur en het "doelgevoel" van de week | [P] |
| 1–2 rustdagen | Bewust ingepland, vaak vóór de lange rit | – | | [P] |

**Waarom dit bij ±70/10/20 (in sessies) past:** met ±5 sessies per week is 20% ≈ 1 harde sessie, en 10% ≈ een half Z2-moment (vaak het blok in de lange rit). In de build mag er een 2e harde indoor-sessie bij als het budget en de check-in het toelaten. Weinig uren betekent dat de intensiteit relatief belangrijker wordt, maar het herstel ook. [P]

**Aanpassingen voor deze doelgroep** (defaults; configureerbaar):
- **Bredere toleranties:** het 7 d-volume ±20% (in plaats van ±15%) en het 28 d-volume ±12%. Een drukke week is "normaal", geen afwijking. [H]
- **Werkstress telt:** in de check-in weegt stress zwaarder mee (R2/R3). Een "drukke week"-knop verlaagt het budget met 15–25% zonder schuldgevoel, en de samenstelling (1 sleutelsessie) blijft waar mogelijk behouden. [H]
- **Indoor is first-class:** elke sleutelsessie heeft een indoorvariant van 45/60/75 min. De export (.zwo/.fit) is standaard.
- **Doelen versus lange ritten van ≤ 70 km:** voor een cyclo van ±100 km of meer, of een bergdoel, signaleert de haalbaarheidscheck het gat ("je langste rit is 70 km, je doel is 140 km") en stelt hij voor [P]:
  - In de specialiteitsfase 2–3 keer een langere rit (90–120 km), 3–6 weken vóór het A-doel, als de agenda het toelaat.
  - De lange rit "zwaarder maken" in plaats van langer: tempo- of sweetspotblokken en klimmen op doelvermogen.
  - Voeding oefenen tijdens elke lange rit.
  - Pacing op de doeldag zelf conservatiever plannen.
- **Proactieve nudges** (zie `docs/PRODUCT.md` §3.1): deterministisch en gelimiteerd (max 2–3 per week). Ze baseren zich op het weekskelet, de openstaande samenstelling en de rustdagen. Bijvoorbeeld: als de sleutelsessie op donderdag nog open staat en zaterdag de lange rit is, raadt Eddy aan ze vandaag of uiterlijk donderdag te doen, en niet op vrijdag.

**Engine-regel:** de budget-engine kiest de opties zodat de **verdeling over 7 en 28 dagen** binnen de ETM-band van de fase valt (tolerantie ±5 procentpunt). De verdeling wordt *gemeten* op de uitgevoerde ritten, niet alleen op de planning.

## 4. Periodisering
**Fases** (achterwaarts gepland vanaf het A-doel):
1. **Herstel/transitie** (na het doel): 1–2 weken
2. **Base:** aerobe opbouw, techniek, kracht-uithouding (ETM-base-verdeling, zie §3).
3. **Build:** meer intensiteit. Het doelprofiel bepaalt het type.
4. **Specialiteit:** de workouts lijken het meest op het doel (lange klimblokken, back-to-back lange ritten, pacing-oefening).
5. **Taper** → **doel**.

**Microcyclus:** 2:1 of 3:1 (belasting:herstel in weken). Herstelweek ≈ −30–50% volume. [P]

**Ramp rate-limiet:** standaard max ±5 CTL per week, configureerbaar tussen 3 en 8. Is de belasting hoger, dan moet een uitleg en een waarschuwing volgen. [P]

**Startsituatie:** als er weinig data is (< 6 weken historiek), schat de engine de CTL conservatief en plant hij een "kalibratieweek" met 1 poging. [H]

## 5. Doelen: A/B/C, tapering en herstel
| Prioriteit | Taper | Belasting rondom | Herstel na | Label |
|---|---|---|---|---|
| **A** | 7–14 d. Het volume daalt geleidelijk met ±40–60%, de intensiteit (korte, scherpe prikkels) en de frequentie blijven behouden. | De plan-ruggengraat is erop gericht. Doel-TSB op de dag zelf: licht positief (bv. +5 tot +20). | 3–7 d licht | [C] voor de taperprincipes, [P] voor de TSB-band |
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
| 7 d | Samenstelling: min. # sleutelsessies van het juiste type (doelprofiel + fase) | bv. base 0–1, build 2, specialiteit 2, taper 1 kort | [P] |
| 7 d | Max. # intensieve dagen (Z3 in het 3-zonemodel) | 2–3 | [P] |

**Inhaalregels (het "eerlijk"-mechanisme):**
- **I1 Inhaalplafond:** een volumetekort in het 28 d-venster wordt gespreid over max. 2–3 weken. De extra belasting per week is ≤ 50% van het tekort en de ramp rate-limiet blijft gelden. [H]
- **I2 Geen tegoed:** een volumeoverschot schuift niet door. Het verlaagt alleen het budget van de komende 2–3 dagen (vermoeidheid). [P]
- **I3 Samenstelling gaat voor volume:** als het menu moet kiezen, krijgt de openstaande sleutelsessie voorrang op extra volume, mits de check-in en de TSB het toelaten. [P]
- **I4 Gemiste sleutelsessies stapelen niet:** max. 1 sleutelsessie "overgedragen" naar het volgende 7 d-venster. De rest vervalt, met uitleg. [P]
- **I5 Taper = weinig keuze:** in de taper toont het menu 1 aanbevolen optie + rust (de sturing is belangrijker dan de vrijheid). [C] voor het taperprincipe, [H] voor de UX-keuze.

**Keuzemenu-generator (deterministisch):**
1. Een kandidatenlijst uit de workoutbibliotheek, gefilterd op de fase, de beschikbare tijd vandaag, de ETM-verdeling van de fase en de veiligheidsgrenzen (§11).
2. Per kandidaat het effect op het 7 d/28 d-volume en op de samenstelling.
3. Een score per kandidaat: dicht het de grootste budgetkloof? Past het bij de TSB en de check-in? Er is een straf voor 2 intensieve dagen op rij.
4. Selecteer max. 1 per categorie (⭐ sleutel, 🚴 duur, ⏱ kort, 😴 rust). Toon er 2–4.
5. Een uitleg-sjabloon per optie ("Kies je dit, dan staat er deze week nog 1 klimblok open").

**Te loggen:** de getoonde opties, de gekozen optie, de context (TSB, check-in, dag, beschikbare tijd). Dat is de dataset voor een later voorkeursmodel (niveau 1).

## 5ter. Ambitieprofielen
| Profiel | Doel-CTL-verandering tot de doeldatum | Max ramp rate (CTL/week) | Aandeel sleutelsessies | Herstelratio | Label |
|---|---|---|---|---|---|
| **Onderhouden / geen doel** | ±0 (houd de huidige CTL ±10%) | 2 | laag (1/week, gevarieerd) | 3:1 of vrije week | [H] |
| **Beter worden** | +10–20% | 4 | middel | 3:1 | [H] |
| **Beter dan ooit** | richting of boven de hoogste CTL van 12 maanden, binnen de veiligheid | 5–6 (configureerbare bovengrens 8) | hoog | 2:1 of 3:1 (leeftijd/historiek) | [H] |
| **Uitrijden / genieten** | doel "uitrijden zonder kapot te gaan" | 3 | laag; nadruk op duur en voeding | 3:1 | [H] |

**Haalbaarheidscheck:**
- Benodigde uren ≈ f(doel-CTL, intensiteitsverdeling). Als die groter zijn dan de opgegeven uren, toont de app 2–3 alternatieven (een ander profiel, een latere datum, het doel als B).
- "Beter dan ooit" vereist ≥ 3 maanden historiek. Zonder historiek: een kalibratieperiode van 4 weken.

## 6. Doelprofiel (demand profile) → trainingsspecificiteit
Uit route en klimdetectie (`routes`) berekent de engine:
- de totale afstand, HM, de verwachte duur (via het paceplan) en de maximale aaneengesloten klimduur
- de **verdeling van de klimtijd**: < 5 min, 5–20 min, 20–45 min, > 45 min
- de moeilijkheid per beklimming, bv. de **FIETS-index**: `H² / (D × 10) + (T − 1000)/1000`, met H = hoogteverschil (m), D = afstand (m) en T = tophoogte (m). De laatste term geldt alleen als T > 1000. [P]

**Mapping** (configureerbare gewichten, [H]):
| Profielkenmerk | Accent in de build/specialiteit |
|---|---|
| Veel klimtijd > 20 min (cols) | Sweetspot/threshold-blokken van 2×20 tot 3×30 min, low-cadence-klimblokken, lange Z2 met klimmen |
| Veel korte hellingen < 5 min | VO2max (5×4 min, 30/15's), anaerobe herhalingen, "over-unders" |
| Lange duur > 5 h | Lange duurritten, voedingstraining, back-to-back weekends |
| Hoge HM met afdalingen | (Info) afdaaltechniek, koude, voeding op de top |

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
- **Voeding:** bij inspanningen > 2,5 h ±60–90 g koolhydraten per uur (getraind), plus vocht volgens temperatuur. [C] Dit is algemene info, geen medisch advies.

## 8. Dagelijkse adaptatie (`adapt`): regelset v0
De regels worden in volgorde geëvalueerd. Elke regel geeft een actie plus een **uitleg-sjabloon** (dat is de niveau-0-tekst; het LLM is optioneel om het natuurlijker te maken).

> **Sinds het budgetmodel (§5bis)** passen deze regels in de eerste plaats het **keuzemenu** en het **budget** aan, niet één vaste geplande workout. "Verschuiven" betekent dus: de sleutelsessie blijft in het budget openstaan en komt morgen terug in het menu. Waar hieronder "key-workout" staat, lees je "sleutelsessie-optie".

| # | Conditie | Actie | Label |
|---|---|---|---|
| R1 | Check-in "ziek" / koorts | Alle intensiteit eruit, rust tot een nieuwe check-in. Bij herstart: een terugbouw van 2–3 dagen. | [C] |
| R2 | TSB < −30 (configureerbaar) of 2 slechte check-ins op rij | Key-workout → Z2/herstel. Het volume daalt met 30–50%. | [P] |
| R3 | Slechte check-in (benen/slaap ≤ 2/5) | Key-workout uitstellen met 1 dag als de week dat toelaat, anders downgraden (bv. VO2 → tempo) | [P] |
| R4 | Gemiste sessie (geen sessie of < 50% van de doel-TSS) | Is het een key-workout, dan verschuiven naar de eerstvolgende geschikte dag, max 1× per week, zonder 2 intensieve dagen op rij. Een duurrit niet inhalen, gewoon laten vallen. | [P] |
| R5 | Rit korter of lichter dan gepland (50–90%) | Markeren als "deels". Geen compensatie. Monitor de weekverdeling. | [P] |
| R6 | Rit zwaarder dan gepland (> 120% doel-TSS) | De volgende dag lichter als de TSB onder de drempel zakt | [P] |
| R7 | Nieuwe piekwaarde die de eFTP met > 3% verhoogt | Een FTP-update voorstellen (de gebruiker bevestigt) → zones en doel-TSS herrekenen | [P] |
| R8 | eFTP-data ouder dan 6 weken zonder maximale inspanning van 3–20 min | Een poging inplannen in de volgende onbelaste build-week | [H] |
| R9 | Taperfase | Geen extra intensiteit toevoegen. Nooit inhalen. | [C] |
| R10 | Ramp rate boven de limiet | De volgende week afvlakken | [P] |

**Modus:** in Build 1 standaard "voorstel + 1 tik om te bevestigen". Volledig automatisch als opt-in. [H] (zie de open productvraag)

## 9. Pogingen (tests)
| Poging | Protocol (kern) | Update |
|---|---|---|
| 20-min-test | Warm-up met opener, 20 min all-out gepaced | FTP ≈ 0,95 × P20 [P], of via het CP-model |
| 5-min max | Warm-up, 5 min all-out | Een PD-curvepunt (VO2-indicator), input voor CP/W′ |
| 15-min "beste poging" | Zoals jij voorstelt: een poging binnen een normale workout | Een PD-curvepunt |
| Rampetest | +x W/min tot uitputting | FTP ≈ 0,75 × beste 1-min [P]. Minder nauwkeurig, wel laagdrempelig. |

**Regels:**
- Een poging telt alleen als de workout volledig is uitgevoerd en de data geldig is (geen gaten of pieken van > 2× het verwachte vermogen).
- Een FTP-wijziging wordt altijd **voorgesteld** en niet stil doorgevoerd.

## 10. Workoutbibliotheek (start ±30)
Categorieën: herstel, Z2-duur, tempo, sweetspot, threshold, over-unders, VO2max, anaeroob/sprint, klimspecifiek (low-cadence, lange blokken), pogingen, plus duurritten met voeding.

**Elke workout bevat:**
- de structuur (JSON-stappen)
- de doel-TSS
- het "systeem" (aeroob, drempel, VO2, …)
- het geschikte fase-bereik
- schaalbaarheid in duur (45–120 min-varianten)

## 11. Veiligheidsgrenzen (deterministische guardrails, ook voor LLM-voorstellen)
- Max 2 intensieve dagen op rij. Max 3 Z3-sessies per week (configureerbaar).
- De dagelijkse TSS ≤ een gebruikerslimiet, en de weekbelasting binnen de ramp rate.
- Geen intensiteit binnen 48 h na een check-in "ziek".
- Een LLM-voorstel dat deze grenzen schendt, wordt afgewezen of gecorrigeerd en gelogd.

## 12. Relatieve conditiescore
Twee componenten, elk 0–100 (en > 100 = "persoonlijk record"), altijd ten opzichte van **jezelf**:

| Component | Formule (v0) | Wat ze zegt | Label |
|---|---|---|---|
| **Vorm/prestatie** | `100 × (eFTP_nu − eFTP_basis) / (eFTP_top12m − eFTP_basis)`. Optioneel een gewogen mix met de 5-min- en 60-min-punten van de PD-curve. | Wat je nu kunt | [H] |
| **Trainingsbasis** | `100 × (CTL_nu − CTL_basis) / (CTL_top12m − CTL_basis)` | Hoeveel belasting je aankunt | [H] |

- **Basis:** het 20e percentiel van de waarde over 12 maanden (robuust tegen uitschieters). **Top:** het 95e percentiel (niet het absolute maximum: één uitschieterdag mag de schaal niet bepalen). [H]
- **Weinig historiek** (< 3 maanden): de basis = de waarde bij onboarding, en de top wordt opgebouwd naarmate er data is. Label: "kalibratie".
- **Afvlakking:** de prestatiecomponent verandert alleen bij nieuwe (sub)maximale inspanningen of na een eFTP-update. De trainingsbasis volgt de CTL (die is al traag, met een tijdsconstante van 42 d).
- **Framing-regels:**
  - een geplande dip (rustweek of taper) wordt gemarkeerd als "gepland"
  - na een stop van meer dan 14 dagen toont de app de terugbouwtrend en een referentie ("vorige keer: 5 weken")
  - nooit een daling verbergen
- **Gelinkt aan pogingen:** als de prestatiecomponent op verouderde data steunt (> 6 weken), staat er een "onzeker"-label en stelt de app een poging voor (R8).

## 13. Kennisbeheer van dit kader
- Dit document (in de skill `eddy-training`) en `scenarios.md` zijn de **enige bron** die de engine, de specs en de tests gebruiken.
- **Bronnen-whitelist** (zie `bronnen.md`): peer-reviewed onderzoek (PubMed/Google Scholar, liefst reviews en meta-analyses), erkende trainingsliteratuur, officiële API- en productdocumentatie. Blogs, fora en SEO-sites tellen alleen als *signaal*, nooit als onderbouwing.
- Er wordt nooit stil iets overschreven. Elke wijziging aan een regel: een nieuw label, de bron, een update van het scenario/de test en een notitie in `docs/DECISIONS.md`. Grotere herzieningen gebeuren bij de retro (G3).
