# Eddy · Ronde 4: designfeedback, nieuwe requirements en trainingsmodel

> **Bron:** Gertjans document "Design & requirement feedback" (Google Doc, 02/12/2026) op de S0-richtingen van ronde 3 (`docs/design/s0-r3/*.png`).
> **Voor:** briefing A (design, Claude Code met `frontend-design`) en briefing B (trainingsmodel, alleen documenten).
> **Labels:** [C] consensus · [P] gangbare praktijk · [H] hypothese/eigen keuze. Alle getallen zijn config, niet hardcoded.
> **Status:** input, beslissingen in §1 genomen op 02/12/2026. Werkversie: Claude-document "Eddy · Ronde 4" (https://claude.ai/artifact/KHVyax2wqxtPNngTRKcsAe).

---

## 0. Samenvatting in 8 regels
1. **Clubmakker en Blauw uur gaan door** en worden aangepast (§2). Rugnummer valt af.
2. **Twee nieuwe, ambitieuze concepten** dicht bij de UX-filosofie van benchmark-apps: **C · "Kalender"** (Moonlitt + Structured) en **D · "Zacht"** (Gentler Streak). Samen 4 concepten (§3).
3. **Vandaag:** de duur werkt met +/− en slepen (ook boven 2 u, geen "Langer"-link), stappen zie je door op een blok te tikken, zonekleuren volgen de bekende wielerconventie, "waarom vandaag" krijgt echte inhoud (§2.1).
4. **Week:** toont waar je zit in je plan (opbouw, herstelweek, taper) als blokken, trainingen wisselen is één gebaar, en er is een duidelijke ingang "Plan aanpassen" (§2.2).
5. **Voortgang:** 3 vermogens (drempelvermogen, duurvermogen, explosiviteit) met nu en doel, een belastingsgrafiek zo leesbaar als TrainingPeaks, en een vermogensprofiel als spinnenweb (§2.3).
6. **Nieuw in de MVP:** een workoutbibliotheek van ± 40 trainingen, PR-moment(en) per blok, A- en B-doelen, doelcategorieën volgens fysiologische noden (§4).
7. **Trainingsmodel:** een fysiologisch model dat los van de app staat (headless, als versiebeheerde data + regels) en dat een fysioloog kan reviewen (§5).
8. **Methodiek per uren-categorie:** Gertjans input wijkt af van de huidige ETM (70/10/20). Dat is een regelwijziging: eerst research + review door een fysioloog, dan pas bouwen (§5.3).

---

## 1. Beslissingen (Gertjan, 02/12/2026)
Zes punten botsten met een aanvaarde ADR of regel. Ze gaan als ADR in `docs/DECISIONS.md`.

| # | Vraag | Waarom het botste | Beslissing |
|---|---|---|---|
| D1 | Mag "waarom vandaag" naar je frisheid verwijzen? | ADR-010 §1.3: geen dag-analyse, geen oordeel over je lichaam | **Ja, rechtstreeks.** "Je bent uitgerust" mag. Wijzigt ADR-010 §1.3. |
| D2 | Vervangen 3 vermogens (drempel, duur, explosief) de conditiescore "prestatie + basis" op Voortgang? | Kernconcept conditiescore met 2 componenten (kader §12) | **Ja.** De trainingsbasis leeft verder in de belastingsgrafiek en de doelscore. Nieuwe ADR. |
| D3 | "Kopie van TrainingPeaks" en "het spinnenweb van Strava" | `eddy-merk`: van concurrenten nemen we patronen over, nooit hun look | **Patronen overnemen, UX is key.** Zeer veel aandacht voor hoe we data presenteren. De concepten (belasting, blokken, PR's, doelen) samen op één tijdlijn (§2.3). |
| D4 | Mogen concepten C en D afwijken van de stylingregels? | design.md en S0 ronde 3 "Wat niet mag" | **Akkoord.** Toegankelijkheid, toon en woordenlijst blijven; geen merk of huisstijl nabootsen. |
| D5 | Wie is "de fysioloog"? | Claude is geen fysioloog | **Externe fysioloog zoeken; tot dan een zeer kritische reviewer-agent**, gelabeld "AI-review, geen vervanging". |
| D6 | Nieuwe methodiek per uren-categorie (§5.3) | Vervangt de ETM 70/10/20 | **Een nieuwe, eigen ETM (v3)**, gebaseerd op Gertjans input na kritische review. Eerst research en review, dan een ADR, pas dan bouwen. |

---

## 2. Aanpassingen aan Clubmakker en Blauw uur

### 2.1 Vandaag
**Duur (`DurationPicker`)**
- Bug in Blauw uur: +/− verandert het getal maar niet de lijn. **+/−, slepen en het getal zijn één waarde**: elke wijziging rekt het profiel, de alternatieven en de weekbalk live mee.
- **"Langer dan 2 uur?" valt weg.** +/− en slepen lopen door tot 6 u. Stap 5 min tot 120 min, daarboven 15 min. Boven 120 min alleen Duur en Lange rit (kader §10). → wijzigt requirements r2 §1.1
- Lang indrukken op +/− versnelt (voor 60 → 180 min zonder 30 tikken).

**"Waarom deze?" → "Waarom vandaag?"**
- Het huidige "Je klimblok staat nog open" zegt niets. Elke aanbevolen training krijgt **2 regels**:
  1. **Waarom vandaag** (week + belasting, zie D1)
  2. **Wat het doet voor jouw doel** (§4.4)
- Kop-opties (kies er één): **"Waarom vandaag?"** (aanbevolen, kort) · "Waarom past dit vandaag?" · "Waarom deze training?"
- Voorbeelden (Ronde-cyclo, doelcategorie "korte hellingen"):
  - "Je bent uitgerust: vandaag kan er iets stevigs bij."
  - "Deze sessie traint herhaald hard rijden net onder je drempel. Daarmee kom je frisser over de Kwaremont en de Paterberg."
- Voorbeelden (Marmotte, doelcategorie "lange cols"):
  - "Je weekend wordt lang, dus vandaag kort en gericht."
  - "Dit traint je duurvermogen: op de Alpe d'Huez, na 4 cols, hou je je tempo langer vast."
- Altijd zichtbaar (geen uitklap), max 2 regels. Een derde reden mag één tik verder.

**Stappen**
- Het uitklapblok "Stappen" valt weg. **Tik op een blok in het profiel** → het blok licht op en een kleine strook toont: "Blok 3 van 7 · 10 min · 230–245 W · sweetspot". Vegen over het profiel loopt door de blokken. Toegankelijk: de blokken zijn ook een lijst voor VoiceOver.

**Zonekleuren**
- Gebruik de bekende wielerconventie (zoals Zwift en de meeste trainingsapps), aangepast aan de tint van de richting, maar herkenbaar: **Z1 grijs · Z2 blauw · Z3 groen · Z4 geel · Z5 oranje · Z6–Z7 rood.** Groen is groen. [P] (conventie, geen merk)
- Kleur nooit alleen: de zone staat ook als tekst in de strook en in de legende. Contrast ≥ 3:1 als grafisch element.

**Weg:** "Je klimblok staat nog open" (ook in de weekbalk-tekst), "Langer dan 2 uur?", het "Stappen"-uitklapblok.

### 2.2 Week
- **Bovenaan: waar je zit in je plan.** Een horizontale strook met de blokken tot je doel: Basis · Opbouw · Herstelweek · Specifiek · Taper · Doel, met "je bent hier". Tik op een blok = wat dat blok doet (1 zin). Geen verwachte prestaties.
- **Wisselen:** sleep een training naar een andere dag (de twee wisselen van plaats) of tik "Wissel" → kies een dag. Een wissel die een guardrail breekt (bv. 3 intensieve dagen op rij) mag niet, met 1 zin uitleg.
- **Vervangen** door een training uit de bibliotheek (§4.1) op dezelfde dag en duur.
- **Ingang "Plan aanpassen"** (los van "Pas je week aan" = snelle acties): doelen (A/B), uren per week, ambitie, startdatum en lengte van het programma. Ontwerp het startscherm daarvan; de detailschermen volgen in Figma.

### 2.3 Voortgang
1. **Je 3 vermogens, nu en doel** (vervangt "prestatie / basis", D2):
   | Vermogen | Gemeten met | In mensentaal |
   |---|---|---|
   | Drempelvermogen | eFTP (W en W/kg) | "Hoe hard je lang kan rijden" |
   | Duurvermogen | vermogensbehoud na arbeid (bv. beste 20 min na 2.000 kJ vs fris) + langste rit [H] | "Hoe sterk je blijft na uren rijden" |
   | Explosiviteit | beste 15 s · 30 s · 2 min | "Hoe hard je kan aanzetten" |
   Per vermogen: huidige waarde, doelwaarde (afgeleid van je doelcategorie, §4.4) en een balk. Duurvermogen meten is nog [H]: zie §5.
2. **Belastingsgrafiek (patroon TrainingPeaks PMC):** drie duidelijk benoemde lijnen (trainingsbasis, vermoeidheid, frisheid), de planlijn tot de doeldag gestippeld, schuiven met de vinger toont de waarden per dag, de taper en de doeldag gemarkeerd, de frisheid als staven of vlak onder nul. Groot genoeg (volle breedte, ≥ 220 px hoog).
3. **Vermogensprofiel als spinnenweb (patroon Strava):** assen 15 s · 30 s · 2 min · 5 min · 10 min · 20 min; twee vormen: "nu (90 dagen)" en "beste dit seizoen", plus een stippellijn "wat je doel vraagt". Tik op een as = je PR en de datum.
4. Daaronder blijft "Voor je doel" (3 doelregels).

**Alles op één tijdlijn (D3).** De belastingsgrafiek is de ruggengraat van Voortgang: op dezelfde tijdas staan de blokken van je plan (opbouw, herstelweek, taper), je PR-momenten en nieuwe records, en je A- en B-doelen. Zo zie je in één beeld waar je zit, wat je deed en wat komt. UX is hier de kern: leesbaarheid op 390 px gaat voor volledigheid; de diepte zit één tik verder.

---

## 3. Twee nieuwe concepten (filosofie dicht bij de benchmark, D4)
Zelfde voorbeelddata als ronde 3. Per concept dezelfde 3 schermen (Vandaag, Week, Voortgang) + 1 signatuurinteractie. Alle functionele requirements uit §2 gelden ook hier.

### C · "Kalender" (Moonlitt + Structured)
- **Filosofie Moonlitt:** tijd als raster. Een **maand-/seizoensraster met één glyph per dag**: de glyph is de training (vorm = categorie, vulling = gedaan/gepland). Je hele plan tot de doeldag leest als patroon; blokken (opbouw, herstel, taper) zijn rijen of tinten.
- **Filosofie Structured:** de dag als **verticale tijdlijn** met iconen en duur. Vandaag = je training als blok in je dag (bv. 18:30–19:30), met opwarming, blokken en cooldown als segmenten op die tijdlijn. Wisselen = slepen op de tijdlijn.
- Week = een weekstrip met gekleurde glyphs + de tijdlijn per dag.
- Signatuur: het raster "groeit" naar de doeldag; tik op een dag zoomt van raster naar tijdlijn.

### D · "Zacht" (Gentler Streak)
- **Filosofie:** zachte suggesties in plaats van opdrachten, rust is een volwaardige keuze, een warm "activiteitspad" toont je belasting in een band waarin het goed is.
- Vandaag = 3–4 suggesties als grote, zachte kaarten (incl. Rust), elk met 1 zin waarom; de aanbevolen staat eerst, niet groter.
- Week en Voortgang = het pad: een band over 30 dagen (je belasting binnen je weekdoel-band) met de blokken van je plan erop.
- Toon: nog zachter dan de clubmakker, nooit schuld.
- Signatuur: het pad tekent zich mee wanneer je een suggestie kiest.

**Grenzen voor C en D:** geen logo, naam, illustraties of huisstijl van die apps; wel hun gedrag en filosofie. Toegankelijkheid en woordenlijst blijven.

---

## 4. Nieuwe requirements in de MVP

### 4.1 Workoutbibliotheek (± 40 trainingen)
- Uitbreiding van kader §10 (nu "start ± 30"). Verdeling (voorstel, review door fysioloog): Herstel 3 · Duur 5 · Lange rit 4 · Tempo/Sweetspot 7 · Drempel 6 · VO2max 6 · Kort & explosief 5 · PR-moment/poging 4.
- Elke training schaalt van zijn minimumduur tot 120 min (kader §10) en is exporteerbaar.
- Scherm: filter op categorie en duur, zoeken, en "Gebruik vandaag" / "Zet op dag…".
- Doelgroep-check: **PAST MITS** de bibliotheek een uitwijkmogelijkheid blijft en niet het startpunt (de aanbeveling blijft de kern).

### 4.2 PR-moment ("PR time")
Elke trainingsblok bevat 1, soms 2 sessies waarin je een record probeert. Overslaan kan altijd (één tik, geen schuld). Duur van een poging: max 30 min (hometrainer).

**Voorstel timing** (te reviewen, label per regel):
| Moment | Welke PR's | Waarom | Label |
|---|---|---|---|
| Laatste 1–2 dagen van de herstelweek | 20 min (FTP-schatting) of 10 min | Je bent fris maar niet uit vorm; de nieuwe FTP stuurt het volgende blok | [P] |
| Week 1 na de herstelweek | 1 sessie korte PR's: 15 s, 30 s, 2 min, 5 min | Kort, weinig vermoeidheid, houdt het speels | [H] |
| Basis | vooral 15 s / 30 s / 5 min | Neuromusculair en VO2, kleine belasting | [H] |
| Opbouw | 2 min / 5 min / 10 min | Past bij de intensievere blokken | [H] |
| Specifiek | 15 min / 20 min (max 30), afhankelijk van de doelcategorie | Hoe meer duurvermogen het doel vraagt, hoe later en langer | [H] |
| Taper vóór een A-doel | geen PR-moment (hoogstens een korte opener) | Fris aan de start gaat voor | [P] |

- Een PR-moment telt als intensieve dag voor de guardrails (kader §11). Een nieuwe FTP wordt altijd voorgesteld, nooit stil doorgevoerd (kader §9).
- Open vraag voor de fysioloog: FTP-PR aan het einde van de herstelweek of in de eerste week erna?

### 4.3 A- en B-doelen en lange programma's
- Kader §5 kent A/B/C al; nu ook in de UI: meerdere doelen kiezen, prioriteit A of B, een programma van 12, 16, 20 weken of langer (meerdere opeenvolgende blokken).
- Een B-doel krijgt een mini-taper (2–4 d) en is zichtbaar in de blokkenstrook (§2.2).

### 4.4 Doelcategorieën volgens fysiologische noden
Elk doel (uit de lijst of eigen GPX) krijgt een categorie. De categorie stuurt de trainingsmix, de PR-timing, de doelwaarden van de 3 vermogens en de "wat het doet voor je doel"-zin.
| Categorie (voorstel) | Voorbeelden | Belangrijkste noden | Label |
|---|---|---|---|
| Korte hellingen / klassiekers | Omloop, Ronde, In Flanders Fields, Brabantse Pijl | herhaalde inspanningen rond en boven drempel met herstel ertussen, explosiviteit | [P] |
| Heuvelachtig, lang | Luik-Bastenaken-Luik | drempel + duurvermogen | [P] |
| Lange cols / gran fondo | Marmotte, Étape, Ötztaler, Quebrantahuesos, Maratona | duurvermogen (absolute kern), lange sweetspot/tempo, pacing, voeding | [P] |
| Fitter worden (geen datum) | – | drempelvermogen, algemene basis | [H] |
De mapping categorie → mix is een voorstel voor de fysioloog en hoort in het trainingsmodel (§5), niet in de app.

---

## 5. Trainingsmodel (fysiologie)

### 5.1 Headless en los van de app
Gertjans vraag: een fysiologisch data- en trainingsmodel dat los van de rest staat; de app praat ermee via een interface. Voordeel: een fysioloog kan het model aanpassen zonder de app aan te raken.
- Dit past bij de bestaande architectuur (`metrics`, `planner`, `adapt` zijn al pure functies zonder DB of netwerk). Nieuw is dat de **kennis als versiebeheerde data** leeft (zones, fasen, doelcategorieën, methodiek per uren-categorie, PR-timing, workoutbibliotheek) in een eigen pakket, bv. `backend/eddy/methodology/` met `methodology/v3/*.yaml` + schema's + een validatietest, en dat `planner`/`adapt` alleen via die data en een vaste API werken.
- Elke versie heeft een changelog, labels per regel en een reviewstatus ("AI-review", "fysioloog-review").
- → voorstel ADR (architectuur), zie briefing B.

### 5.2 Review door een fysioloog
- Claude is geen fysioloog. De reviewer-agent leest zeer kritisch tegen de bronnen-whitelist, maar vervangt geen menselijke review.
- **Actie Gertjan:** een onafhankelijke inspanningsfysioloog vinden (bv. via een universitaire sportwetenschappelijke vakgroep of een sportmedisch centrum) als extern adviseur. Briefing B levert een reviewpakket dat die persoon in ± 2 uur kan lezen.

### 5.3 Gertjans input over methodiek per uren-categorie (te reviewen)
Kern van zijn input (uit een AI-overzicht; de meta-analyses zijn onderbouwing volgens de whitelist, de blogs alleen signaal):
- Polariserend is voor recreanten met weinig uren niet aantoonbaar beter dan piramidaal of sweetspot/drempel voor FTP. [P, te verifiëren]
- Duurvermogen (fatigue resistance) is een aparte eigenschap die je apart moet trainen. [P, te verifiëren]
- Per weekuren: 0–5 u sweetspot/drempel + 1 duurprikkel; 5–10 u hybride sweetspot/piramidaal; 10–15 u piramidaal; 15–20 u piramidaal → polariserend; 20+ u polariserend + durability-blokken. [H]
- 3:1-ritme (2:1 bij hoge werkstress of 40+), herstelweek −30–50% volume met 1–2 korte intensieve prikkels. [P] (staat al in kader §4)
- Programma's van 12/16/20 weken: Basis → Opbouw → Specifiek/durability → Taper. [P]
- Gertjans eigen notitie: "ook vanaf de start ± 20% VO2max". Te toetsen; de huidige ETM-basisfase is 75/15/10.

**Spanning met de huidige ETM (70/10/20, "veel hoog"):** voor onze kerngroep (3–10 u) wijst deze input eerder naar meer midden (sweetspot/drempel) en minder hoog. Dat is een methodiekwijziging (kader §3, §4, §5ter) → research, scenario's, review, ADR. Niet stil in de skill.

**Beslist (D6):** het resultaat is een nieuwe, eigen ETM v3: gebaseerd op deze input, maar pas na kritische review tegen de whitelist en door de fysioloog. Wat de review niet overleeft, gaat eruit.

---

## 6. Wat dit verandert
- `docs/design/B-mvp-design-requirements-r2.md` §1.1 (geen "Langer…"), §3.1 (waarom, stappen), §4.2 (blokken, wisselen, plan aanpassen), §5.2 (Voortgang)
- ADR-010 §1.3 (D1), kernconcept conditiescore (D2), ADR-008/design.md (D3, D4)
- `eddy-training` kader §3, §4, §5, §5ter, §6, §9, §10, §12 en de scenario's (na review, via PR)
- `docs/ARCHITECTURE.md` §2 (module/pakket `methodology`)
- `docs/PRODUCT.md` §5 en §9 (bibliotheek, PR-moment, A/B-doelen, doelcategorieën in de MVP; slices)
