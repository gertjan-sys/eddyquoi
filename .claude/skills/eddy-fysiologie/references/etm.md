# ETM: Eddy Training Methodology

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
- **Voorstel:** tel de ETM-verdeling in **sessies** (sessie-doelzone), en bewaak daarnaast de tijd in Z3 als guardrail (max ±10% van de wekelijkse tijd, configureerbaar). Beslissen in fase 2 (ADR).

**Label:** de ETM als geheel is **[H]**: een eigen, onderbouwde keuze en geen wetenschappelijke consensus. Het onderzoek naar intensiteitsverdelingen is gemengd, en de effecten hangen af van niveau, volume en meetmethode. De ETM-parameters zijn dus configureerbaar en worden getoetst in het dogfooden (`REBUILD_LOG`).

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
- **Proactieve nudges** (zie 01 §3.1): deterministisch en gelimiteerd (max 2–3 per week). Ze baseren zich op het weekskelet, de openstaande samenstelling en de rustdagen. Bijvoorbeeld: als de sleutelsessie op donderdag nog open staat en zaterdag de lange rit is, raadt Eddy aan ze vandaag of uiterlijk donderdag te doen, en niet op vrijdag.

**Engine-regel:** de budget-engine kiest de opties zodat de **verdeling over 7 en 28 dagen** binnen de ETM-band van de fase valt (tolerantie ±5 procentpunt). De verdeling wordt *gemeten* op de uitgevoerde ritten, niet alleen op de planning.
