# Fysiologie-scenario's (worden golden tests voor planner/adapt)
Format (sinds v2.1): **ID · titel** · Given / When / Then · Regel(s) · Label. Elk scenario wordt één test in `planner` of `adapt` (of `goals` voor de doelscore). Alle drempels komen uit config; de getallen hieronder zijn de defaults.

## SC-01 · Lage frisheid op een VO2-dag (R3)
*Gewijzigd in v2.1 (ADR-010): de input was "benen 2/5" uit de check-in, die vervalt. Nu TSB.*
- **Given** CTL 55, TSB −25 (tussen `r3_tsb_threshold` −20 en −30), dinsdag staat VO2 als sleutelsessie gepland, de week heeft donderdag nog ruimte, gekozen duur 60 min
- **When** de engine het menu van dinsdag opbouwt
- **Then** is VO2 niet de aanbevolen training; de aanbeveling is Duur (Z2) 60 min, en VO2 schuift door naar donderdag
- **And** VO2 blijft kiesbaar in de alternatieven (de renner kiest zelf), Herstel staat in de lijst
- **And** de uitleg noemt geen TSB-getal en geen oordeel over het lichaam ("Je hebt deze week al stevig gereden, je VO2-blok past donderdag beter")
- Regel: kader §8 R3 · Label: [P] actie · [H] TSB-drempel en UI-regel

## SC-02 · Ramp per segment × ambitie
*Nieuw in v2.1 (ADR-011).*
- **Given** renner A: 12 weken gemiddeld 7 u/week, CTL 50 → segment Gedreven; renner B: 2 u/week, CTL 20 → segment Starter; beiden kiezen "Beter worden" met een doel over 12 weken
- **When** de planner het CTL-traject berekent
- **Then** plant renner A met een ramp van 2 CTL/week (ondergrens van 2–3) en renner B met 1 CTL/week (ondergrens van 1–2)
- **And** geen enkele week van een van beiden heeft een ramp boven de bovengrens van zijn cel, en nooit boven 8
- **Given** (variant) een renner met 7 u/week maar CTL 30 (uren → Gedreven, CTL → Recreant)
- **Then** geldt het lagere segment: Recreant
- Regel: kader §5ter (segmenten, ramp-tabel), §4 · Label: [H]

## SC-03 · Compensatie stopt aan de guardrail
*Nieuw in v2.1 (ADR-011).*
- **Given** segment Gedreven, CTL 45, "Beter worden" (ramp 2 → ± 400 punten/week ≈ 7,7 u bij IF 0,72); de renner geeft 5 u op (300 min, ± 260 punten bij IF 0,72); dinsdag en woensdag zijn al intensieve dagen
- **When** de haalbaarheidscheck het tekort probeert te compenseren met intensiteit
- **Then** legt de engine meer intensiteit in de week tot de eerste grens raakt, en niet verder:
  - geen 3e intensieve dag op rij (donderdag krijgt geen Z3-sessie)
  - max 3 Z3-sessies in de week
  - Z3-tijd ≤ 30 min (10% van 300 min)
  - gemiddelde IF van de week ≤ 0,80
  - nooit meer dan 50% van het tekort aan punten gecompenseerd
- **And** het resterende tekort blijft open: de uitkomst is "niet haalbaar", met 2–3 alternatieven (andere ambitie, latere datum, doel als B) en "toch zo"
- **And** de tekst is nooit verwijtend en noemt apart dat duurvermogen niet met intensiteit te compenseren is als het doel langer duurt dan de langste rit van de laatste 6 weken
- Regel: kader §5ter (haalbaarheidscheck + compensatie), §11 · Label: [H]

## SC-04 · Doelscore > 100 (Ötztaler)
*Nieuw in v2.1 (ADR-011).*
- **Given** doel Ötztaler Radmarathon (238 km, ± 5.500 HM, verwachte duur > 7 u, ≥ 2 beklimmingen > 45 min); de renner heeft 12 maanden historiek met CTL_basis (P20) 30, CTL_top12m (P95) 60, CTL nu 45
- **When** de doelscore berekend wordt
- **Then** is de doel-CTL 70 en de doelscore `100 × (70 − 30) / (60 − 30)` ≈ 133
- **And** de app toont de score > 100 als "nieuw persoonlijk niveau" en verbergt ze niet
- **And** de haalbaarheidscheck toont eerlijk wat dat vraagt (uren, en apart het duurvermogen)
- **Given** (variant) minder dan 3 maanden historiek
- **Then** geen score, wel de absolute vergelijking ("Je doel vraagt een trainingsbasis van 70. Jij zit nu op 45.")
- Regel: kader §12bis, §12, §5ter · Label: [H]

## SC-05 · "Ziek" via snelle actie blokkeert 48 u intensiteit
*Nieuw in v2.1 (ADR-010).*
- **Given** de renner meldt maandag om 08:00 "Ziek" via de snelle acties; donderdag stond een sleutelsessie gepland
- **When** de renner dinsdag om 10:00 "Weer beter" meldt en het menu opent
- **Then** toont het menu tot woensdag 08:00 (48 u na de melding) alleen Herstel en Rust, voor elke gekozen duur
- **And** daarna volgt een terugbouw van 2–3 dagen zonder Z3, en pas dan komt de sleutelsessie terug in het menu
- **And** zolang "Ziek" actief is (zonder "Weer beter"), blijft de intensiteit geblokkeerd, ook na 48 u
- **And** de copy is zonder schuld ("Beterschap. Je plan pauzeert tot je 'beter' meldt.")
- Regel: kader §8 R1, §11 · Label: [C] actie · [H] inputbron

## SC-06 · Een categorie onder haar minimumduur verschijnt niet
*Nieuw in v2.1 (ADR-010).*
- **Given** de standaard minimumduren (Herstel 10 · Duur 20 · VO2max 20 · Kort & explosief 20 · Tempo/Sweetspot 30 · Poging 30 · Drempel 35 · Lange rit 90 min) en een build-week met een openstaande drempelsessie
- **When** de renner de duur op 15 min zet
- **Then** bevat het menu alleen Herstel (en Rust); Drempel, Tempo/Sweetspot, VO2max, Duur en Lange rit verschijnen niet
- **And** de uitleg zegt dat de drempelsessie niet in 15 min past en doorschuift ("Je drempelblok past niet in 15 min. Het schuift door naar donderdag.")
- **When** de renner de duur op 30 min zet
- **Then** verschijnen Herstel, Duur, VO2max, Kort & explosief en Tempo/Sweetspot, maar nog geen Drempel (35) en geen Lange rit (90)
- Regel: kader §10, §5bis stap 1 · Label: [H]

## SC-07 · Een gemiste sleutelsessie schuift op (max 1× per week)
*Nieuw in v2.1; de regel R4 zelf is ongewijzigd.*
- **Given** dinsdag stond een VO2-sleutelsessie; er werd geen rit gereden (of < 50% van de doel-TSS); woensdag is een intensieve dag, donderdag niet, zaterdag is de lange rit
- **When** de engine woensdagavond de week herberekent
- **Then** schuift de VO2-sessie naar donderdag (de eerstvolgende geschikte dag zonder 2 intensieve dagen op rij), met het label "verschoven naar do", zonder "gemist"
- **When** ook donderdag niet gereden wordt
- **Then** schuift ze niet een 2e keer: ze vervalt in deze week, met uitleg, en wordt hoogstens als 1 sleutelsessie overgedragen naar het volgende 7 d-venster (I4)
- **And** een gemiste duurrit wordt niet ingehaald
- Regel: kader §8 R4, §5bis I4 · Label: [P]

## SC-08 · Een woon-werkrit telt volgens werkelijke intensiteit
*Nieuw in v2.1 (ADR-010).*
- **Given** thuis- en werklocatie zijn ingesteld; er is geen woon-werkrit gepland; er komt een rit binnen van 35 min met start en einde binnen 300 m van thuis en werk
- **When** de rit IF 0,50 heeft
- **Then** wordt hij herkend als woon-werk, ingedeeld als Herstel, en telt zijn TSS volledig mee in het weekdoel en in CTL/ATL
- **When** een andere woon-werkrit IF 0,85 heeft
- **Then** wordt hij ingedeeld als Tempo, telt hij als intensieve dag voor de guardrails (§11), maar nooit als sleutelsessie: de openstaande sleutelsessie blijft open
- Regel: kader §3.1 (woon-werk achteraf), §11 · Label: [H] (de zonegrenzen: §2, [P])
