# Fysiologie-scenario's (worden golden tests voor planner/adapt)
Format (sinds v2.1; v3.0 voegt SC-16 t.e.m. SC-41 toe en past SC-03, SC-05, SC-06, SC-07, SC-08 en SC-11 aan voor ETM v3, ADR-017): **ID · titel** · Given / When / Then · Regel(s) · Label. Elk scenario wordt één test in `planner` of `adapt` (of `goals` voor de doelscore). Alle drempels komen uit config; de getallen hieronder zijn de defaults.

## SC-01 · Lage frisheid op een VO2-dag (R3)
*Gewijzigd in v2.1 (ADR-010): de input was "benen 2/5" uit de check-in, die vervalt. Nu TSB.*
- **Given** CTL 55, TSB −25 (−30 ≤ TSB < −20, de default van `r3_tsb_threshold`; let op: −20 valt in de gewone productieve zone van een Opbouw-week, de drempel is een open vraag in `STATUS.md`), dinsdag staat VO2 als sleutelsessie gepland, de week heeft donderdag nog ruimte, gekozen duur 60 min
- **When** de engine het menu van dinsdag opbouwt
- **Then** is VO2 niet de aanbevolen training; de aanbeveling is Duur (C2) 60 min, en VO2 schuift door naar donderdag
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
*Gewijzigd in v3.0 (ADR-017): stevige dagen en tijd-guardrails in plaats van Z3-sessies en Z3-tijd.*
- **Given** segment Gedreven, CTL 45, "Beter worden" (ramp 2 → ± 400 punten/week ≈ 7,7 u bij IF 0,72); de renner geeft 5 u op (300 min, ± 260 punten bij IF 0,72); dinsdag en woensdag zijn al stevige dagen
- **When** de haalbaarheidscheck het tekort probeert te compenseren met intensiteit
- **Then** legt de engine meer intensiteit in de week tot de eerste grens raakt, en niet verder:
  - geen 3e stevige dag op rij (donderdag krijgt geen midden- of hoog-sessie)
  - max 3 stevige dagen in de week (Gedreven)
  - hoog ≤ 30 min (10% van 300 min), midden ≤ 105 min (35% bij < 6 u), midden + hoog ≤ 120 min (40%)
  - gemiddelde IF van de week ≤ 0,80
  - nooit meer dan 50% van het tekort aan punten gecompenseerd
- **And** het resterende tekort blijft open: de uitkomst is "niet haalbaar", met 2–3 alternatieven (andere ambitie, latere datum, doel als B) en "toch zo"
- **And** de tekst is nooit verwijtend en noemt apart dat duurvermogen niet met intensiteit te compenseren is als het doel langer duurt dan de langste rit van de laatste 6 weken
- Regel: kader §5ter (haalbaarheidscheck + compensatie), §2.3, §3.1, §11 · Label: [H]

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
- **And** daarna volgt een terugbouw van 2–3 dagen zonder hoog, en pas dan komt de sleutelsessie terug in het menu
- **And** zolang "Ziek" actief is (zonder "Weer beter"), blijft de intensiteit geblokkeerd, ook na 48 u
- **And** de copy is zonder schuld ("Beterschap. Je plan pauzeert tot je 'Weer beter' meldt.")
- Regel: kader §8 R1, §11 · Label: [C] geen intensiteit + terugbouw · [H] inputbron, Herstel toegestaan, actief tot "Weer beter"

## SC-06 · Een categorie onder haar minimumduur verschijnt niet
*Nieuw in v2.1 (ADR-010).*
*v3.0: "Poging" heet nu "PR-moment".*
- **Given** de standaard minimumduren (Herstel 10 · Duur 20 · VO2max 20 · Kort & explosief 20 · Tempo/Sweetspot 30 · PR-moment 30 · Drempel 35 · Lange rit 90 min) en een Opbouw-week met een openstaande drempelsessie
- **When** de renner de duur op 15 min zet
- **Then** bevat het menu alleen Herstel (en Rust); Duur, VO2max, Kort & explosief, Tempo/Sweetspot, PR-moment, Drempel en Lange rit verschijnen niet
- **And** de uitleg zegt dat de drempelsessie niet in 15 min past en doorschuift ("Je drempelblok past niet in 15 min. Het schuift door naar donderdag.")
- **When** de renner de duur op 30 min zet
- **Then** komen Herstel, Duur, VO2max, Kort & explosief en Tempo/Sweetspot in aanmerking (PR-moment ook, maar alleen in een week met een PR-moment, kader §9), maar nog geen Drempel (35) en geen Lange rit (90)
- Regel: kader §10, §5bis stap 1 · Label: [H]

## SC-07 · Een gemiste sleutelsessie schuift op (max 1× per week)
*Nieuw in v2.1; de regel R4 zelf is ongewijzigd.*
*v3.0: stevige dagen (§2.3).*
- **Given** een Gedreven renner; dinsdag stond een VO2-sleutelsessie; er werd geen rit gereden (of < 50% van de doel-TSS); woensdag staat een drempelsessie (stevig) gepland, donderdag niet, zaterdag is de lange rit zonder doelblok (niet stevig)
- **When** de engine dinsdagavond de week herberekent
- **Then** schuift de VO2-sessie niet naar donderdag (dat zou 2 stevige dagen op rij geven, R4), maar naar vrijdag, de eerstvolgende geschikte dag, met het label "verschoven naar vr", zonder "gemist"
- **When** ook vrijdag niet gereden wordt
- **Then** schuift ze niet een 2e keer: ze vervalt in deze week, met uitleg, en wordt hoogstens als 1 sleutelsessie overgedragen naar het volgende 7 d-venster (I4)
- **And** een gemiste duurrit wordt niet ingehaald
- Regel: kader §8 R4, §5bis I4 · Label: [P]

## SC-08 · Een woon-werkrit telt volgens werkelijke intensiteit
*Nieuw in v2.1 (ADR-010).*
- **Given** thuis- en werklocatie zijn ingesteld; er is geen woon-werkrit gepland; er komt een rit binnen van 35 min met start en einde binnen 300 m van thuis en werk
- **When** de rit IF 0,50 heeft
- **Then** wordt hij herkend als woon-werk, ingedeeld als Herstel, en telt zijn TSS volledig mee in het weekdoel en in CTL/ATL
- **When** een andere woon-werkrit IF 0,85 heeft
- **Then** wordt hij ingedeeld als Tempo, telt hij als **stevige dag** voor de guardrails (IF ≥ 0,85, §2.3), maar nooit als sleutelsessie: de openstaande sleutelsessie blijft open
- Regel: kader §3.3 (woon-werk achteraf), §2.3, §11 · Label: [H] (de zonegrenzen: §2, [P])

## SC-09 · Haalbaarheid: haalbaar, krap en niet haalbaar
*Nieuw in v2.1 (ADR-011).*
- **Given** segment Gedreven, CTL 45, "Beter worden" (ramp 2 → ± 400 punten/week), IF_basis 0,72 (± 52 punten/u)
- **When** de renner 8 u opgeeft (± 415 punten)
- **Then** is er geen tekort: **haalbaar**
- **When** de renner 7 u opgeeft (± 363 punten, tekort ± 37)
- **Then** compenseert de engine max 50% (± 18 punten, binnen IF ≤ 0,80 en de guardrails); het restgat (± 19 punten ≈ 5% van 400) is ≤ 10%: **krap**, met de tekst "We leggen iets meer intensiteit in je sessies."
- **When** de renner 5 u opgeeft
- **Then** is het **niet haalbaar** (zie SC-03)
- Regel: kader §5ter (haalbaarheidscheck) · Label: [H]

## SC-10 · Zeer lage frisheid haalt de sleutelsessie uit het menu (R2)
*Gewijzigd in v2.1 (ADR-010): "of 2 slechte check-ins op rij" vervalt.*
- **Given** TSB −32, een openstaande sleutelsessie, gekozen duur 60 min
- **When** de engine het menu opbouwt
- **Then** verschijnt de sleutelsessie niet; de aanbeveling is Duur of Herstel, Herstel staat bovenaan de alternatieven en het volumebudget van de komende dagen daalt met 30–50%
- **Given** (grens) TSB precies −30
- **Then** geldt R3, niet R2: de sleutelsessie blijft kiesbaar in de alternatieven
- **And** de uitleg noemt geen TSB-getal en geen oordeel over het lichaam
- Regel: kader §8 R2, R3 · Label: [P] actie · [H] input en grens

## SC-11 · Een dag met twee trainingen telt als één dag
*Nieuw in v2.1 (ADR-010).*
*v3.0: stevige dagen (§2.3).*
- **Given** een Gedreven renner; maandag een VO2-sessie, dinsdag 's ochtends Duur en 's avonds Tempo (stevig), woensdag staat nog niets
- **When** de engine woensdag een sleutelsessie wil plannen
- **Then** telt dinsdag als één stevige dag; maandag + dinsdag zijn al 2 stevige dagen op rij, dus woensdag krijgt geen stevige sessie
- Regel: kader §2.3, §11 · Label: [H]

## SC-12 · Boven 120 min alleen Duur en Lange rit
*Nieuw in v2.1 (ADR-010).*
- **Given** zaterdag, de renner kiest "Langer…" en zet 2u30
- **When** de engine het menu opbouwt
- **Then** komen alleen Lange rit (met een doelblok) en Duur in aanmerking, plus Rust; geen Drempel, VO2max of Tempo/Sweetspot als aparte training
- **And** de maximale duur is 6 u; een hogere invoer wordt afgewezen met uitleg
- Regel: kader §10 · Label: [H]

## SC-13 · Defaults zonder doel, zonder ambitie en zonder historiek
*Nieuw in v2.1 (ADR-010, ADR-011).*
- **Given** de renner kiest op Doel "Later kiezen"
- **Then** is de ambitie Onderhouden en plant de engine rollende blokken van 4 weken zonder datum
- **Given** de renner kiest een doel maar op Afstemmen "Later invullen"
- **Then** is de ambitie Beter worden
- **Given** de renner heeft geen historiek
- **When** Afstemmen opent
- **Then** vraagt de app "Hoeveel train je nu gemiddeld per week?" met 5 knoppen, en het gekozen segment zet de defaults (sessies, ramp) uit kader §5ter
- **Given** (variant) 7 u/week maar CTL 30
- **Then** geldt het lagere segment (Recreant), zie SC-02
- Regel: kader §5ter · Label: [H]

## SC-14 · Doelscore: het doel vraagt niet meer dan je nu hebt, en de ruwe duurschatting
*Nieuw in v2.1 (ADR-011).*
- **Given** doel Brabantse Pijl-cyclo 75 km, ± 900 HM, nog geen paceplan; de renner rijdt op lange ritten gemiddeld 27 km/u; CTL nu 52
- **When** de verwachte duur geschat wordt
- **Then** is ze `75 / 27 + 0,5 × 900 / 600` ≈ 3,5 u → doel-CTL 50
- **And** omdat 50 ≤ de huidige CTL 52, toont de app "Je trainingsbasis is al genoeg voor dit doel" en legt ze de focus op specificiteit (korte hellingen, kader §6)
- **When** later het paceplan (S4b) een duur levert
- **Then** vervangt die de ruwe schatting
- Regel: kader §12bis · Label: [H]

## SC-15 · "Drukke week" via snelle actie
*Gewijzigd in v2.1 (ADR-010): de input komt uit de snelle actie, niet meer uit de check-in.*
- **Given** een weekdoel van 300–380 kasseien en 1 openstaande sleutelsessie
- **When** de renner maandag "Drukke week" kiest
- **Then** daalt het weekdoel met 15–25% (default 20% → 240–304), de sleutelsessie blijft waar mogelijk behouden, en de copy is zonder schuld ("Drukke week gemeld: ik heb je weekdoel met 20% verlaagd, en je doel blijft haalbaar.")
- Regel: kader §3.3 · Label: [H]

---
# ETM v3 (v3.0, ADR-017)
Bron per scenario: `docs/specs/methodology-v3.md` (v0.4), AC-nummers tussen haakjes.

## SC-16 · Week van een Gedreven renner in Opbouw (AC1)
- **Given** Gedreven, 8 u/week, 5 sessies, Beter worden, fase Opbouw, een week met doelblok (om de week)
- **When** de week gepland wordt
- **Then** bevat ze 1 midden- en 1 hoog-sleutelsessie en een lange rit met doelblok: 3 stevige dagen, nooit 3 op rij
- **And** ligt de geplande tijd in midden tussen 13 en 20% (guardrail ≤ 25%) en in hoog ≤ 5%
- **Given** (variant) de week zonder doelblok
- **Then** is de lange rit volledig laag en 15–30 min langer, en zijn er 2 stevige dagen
- Regel: kader §3.1, §2.3 · Label: [P] model · [H] getallen

## SC-17 · VO2-dosis in week 1 van Basis, opbouwend (AC2)
- **Given** een Recreant van 3 u/week (180 min) in week 1 van Basis, vóór de veiligheidspoort
- **When** de week gepland wordt
- **Then** is er precies 1 submaximale hoog-prikkel met ≤ 6 min boven 100% FTP (= min(6 min opbouw, 12 min, 4% van 180 min = 7,2 min))
- **And** telt een interval aan 102% FTP mee in die 6 min (één grens voor hoog)
- **When** het week 3 is
- **Then** is het plafond min(9, 12, 7,2) = 7,2 min
- Regel: kader §3.2, §2.1 · Label: [P] prikkel · [H] dosis

## SC-18 · Drie stevige dagen op rij geweigerd (AC3)
- **Given** een Gedreven renner met drempelsessies op maandag en dinsdag
- **When** de renner op woensdag een VO2-sessie wil zetten
- **Then** weigert de guardrail ("3 stevige dagen op rij")
- Regel: kader §2.3, §11 · Label: [H]

## SC-19 · Starter en Recreant: nooit 2 stevige dagen op rij (AC10)
- **Given** een Recreant met een stevige sessie op dinsdag
- **When** hij woensdag een sweetspot-sessie wil
- **Then** weigert de guardrail ("geen 2 stevige dagen op rij voor jouw segment"); sweetspot komt in aanmerking vanaf donderdag
- Regel: kader §2.3 · Label: [H]

## SC-20 · Een PR-moment vervangt een sleutelsessie (AC4)
- **Given** een Recreant met 3 sessies en een FTP-moment op dag 6 van de herstelweek, na de veiligheidspoort
- **When** de week gepland wordt
- **Then** vervangt de FTP-poging de midden-sessie, zijn er max 2 stevige dagen, en is de FTP-poging de enige maximale inspanning van de week
- Regel: kader §9, §2.3 · Label: [H]

## SC-21 · Duurvermogen-poging (AC5)
- **Given** een duurvermogen-poging met P5 vermoeid 238 W na D en een frisse P5 van 250 W van 3 weken oud
- **When** de metrics rekenen
- **Then** is het behoud 95,2% (indicatief)
- **Given** (variant) de frisse P5 is 5 weken oud
- **Then** is het resultaat "onzeker"
- Regel: kader §12 · Label: [H]

## SC-22 · Ontkoppeling vermogen–hartslag (AC5b)
- **Given** een duurrit van 120 min in C2 met variabiliteitsindex 1,05, W per hartslag 1,60 in de eerste helft (na het eerste kwartier) en 1,54 in de tweede
- **When** de metrics rekenen
- **Then** is de ontkoppeling 3,75% (< 5%, indicatief)
- **Given** (variant) variabiliteitsindex 1,15
- **Then** telt de rit niet mee
- Regel: kader §12 · Label: [P] maat · [H] drempels

## SC-23 · Geen PR-moment in de taper (AC6)
- **Given** een taper vóór een A-doel
- **When** de PR-momenten gepland worden
- **Then** is er geen; hoogstens een opener
- Regel: kader §9 · Label: [C]

## SC-24 · 2:1 als voorstel op signalen, niet op "Drukke week" (AC7)
- **Given** R3 ging 2× af in het lopende blok terwijl de belasting volgens plan was
- **When** het volgende blok gepland wordt
- **Then** stelt Eddy 2:1 voor, en verandert er niets zonder bevestiging
- **Given** (variant) 2× "Drukke week" zonder R2/R3
- **Then** geen voorstel
- **Given** (variant) onboarding van een Starter van 57 jaar
- **Then** ziet hij de keuze "3:1 of 2:1" met 2:1 voorgeselecteerd
- Regel: kader §4 · Label: [H]

## SC-25 · Vóór de veiligheidspoort (AC8)
- **Given** een renner zonder afgeronde screening, of die bij de onboarding inactief was en pas 5 weken traint
- **When** het menu wordt opgebouwd
- **Then** verschijnt geen ⚠-training (ook geen rampetest of LTHR-test), is de eFTP CP uit ritten of een submaximale schatting met het label "voorlopig", en zijn de hoog-vormen submaximaal
- **And** een gepland ⚠-PR-moment wordt overgeslagen of vervangen door een submaximale variant
- Regel: kader §12ter, §9, §3.2 · Label: [C] principe screening · [H] poort

## SC-26 · Doelcategorie uit het klimprofiel (AC9)
- **Given** de GPX's van de Ronde-cyclo, Luik-Bastenaken-Luik en de Marmotte
- **When** `goals` de categorie toewijst
- **Then**: Korte hellingen (duurvermogen 1 plaats hoger) · Heuvelachtig (duurvermogen 1 plaats hoger) · Lange cols
- Regel: kader §6.1 · Label: [H] · golden test in `goals`

## SC-27 · Haalbaarheid van een lang doel (AC11)
- **Given** een Marmotte-doel en een haalbare weektijd van 4,5 u
- **When** de haalbaarheid wordt berekend
- **Then** is het oordeel "niet verantwoord haalbaar", met een alternatief (bv. een kortere afstand of een later doel)
- **Given** (variant) 6 u/week, 20 weken, start-CTL 45, verwachte duur 9 u, de langst haalbare rit vóór week −3 ≥ 60% van 9 u
- **Then** is het "ambitieus": planbaar, met een waarschuwing
- Regel: kader §6.3 · Label: [H]

## SC-28 · CP-kwaliteit en eFTP-stap
- **Given** 3 maximale inspanningen in 90 d (4 min, 8 min, 15 min) met een fit SEE(CP) 3%, W′ 18 kJ en CP 260 W; de huidige eFTP is 235 W
- **When** de metrics eFTP herrekenen
- **Then** is 0,96 × CP = 249,6 W, maar de stap is begrensd tot +5%: de voorgestelde eFTP is 246,8 W (label *CP goed*), en de renner bevestigt (R7)
- **Given** (variant) alleen 2 inspanningen, of SEE(CP) 7%
- **Then** blijft de laatste test-eFTP, met label *CP zwak*, en bredere zones
- Regel: kader §9, §1 · Label: [P] CP · [H] factor en regels

## SC-29 · FTP-moment schuift bij te weinig frisheid
- **Given** een FTP-moment op dag 6 van de herstelweek, TSB −12 op die dag
- **When** de engine het menu opbouwt
- **Then** schuift het FTP-moment naar dag 1–2 van het volgende blok, zonder schuld
- Regel: kader §9 · Label: [P]/[H]

## SC-30 · Na koorts 7 dagen geen hoog
- **Given** de renner meldt "Ziek" met koorts op maandag en "Weer beter" op woensdag
- **When** de engine het menu opbouwt tot 7 dagen na het laatste symptoom
- **Then** verschijnen geen hoog-trainingen en geen ⚠-trainingen; daarna ± 1 week opbouw
- Regel: kader §8 R1, §11 · Label: [C] principe · [H] drempels

## SC-31 · Positieve frisheidszin mag, getallen niet (ADR-015 D1)
- **Given** TSB +8, een openstaande hoog-sleutelsessie, gekozen duur 60 min
- **When** de engine de uitleg van de aanbevolen training opbouwt
- **Then** mag de eerste regel "Je bent uitgerust: vandaag kan er iets stevigs bij." zijn, en de tweede regel zegt wat het doet voor het doel
- **And** de uitleg noemt nooit een TSB-getal, slaap- of rusthartslagwaarden, en geen negatief oordeel over het lichaam
- Regel: kader §5bis stap 5, §8 · Label: [H]

## SC-32 · Telwijze van een vrije buitenrit
- **Given** een vrije rit van 2 u met (na 30-s-afvlakking) één stuk van 90 s op 105% FTP, acht stukken van 25 s op 125% FTP, en tien pieken van 15 s op 130% FTP
- **When** de tijd in zone geteld wordt
- **Then** telt hoog 90 s + 8 × 25 s = 290 s; de pieken van 15 s tellen als midden
- Regel: kader §2.2 · Label: [H]

## SC-33 · Midden-guardrail volgens de uren
- **Given** een Gevorderd renner van 12 u/week (720 min)
- **When** de planner midden-blokken toevoegt (bv. bij compensatie)
- **Then** stopt hij bij 144 min midden (20%) en bij 288 min midden + hoog (40%)
- **Given** (variant) een Recreant van 5 u/week (300 min)
- **Then** is de midden-grens 105 min (35%)
- Regel: kader §3.1, §11 · Label: [H]

## SC-34 · Programma, lange-ritmomenten en taper volgens doelduur
- **Given** een A-doel Marmotte (verwachte duur 9 u) over 16 weken
- **When** het programma gepland wordt
- **Then** is het 4 wk Basis · 8 wk Opbouw · 2 wk Specifiek · 2 wk taper (≥ 5 u of lange cols → taper 10–14 d)
- **And** staan 2–3 lange-ritmomenten (90–120 km) op week −6 tot −3, nooit in een herstelweek
- **Given** (variant) een doel van 2,5 u
- **Then** is de taper 7 d
- Regel: kader §4, §5 · Label: [P] structuur · [H] lengtes

## SC-35 · Koolhydraten volgens ritduur en diabetes
- **Given** een lange rit van 2 u en een doel van 3,5 u
- **When** Eddy het voedingsadvies toont
- **Then** is het 30–60 g/u voor de rit, en start darmtraining opbouwend tot 60 g/u (doel ≥ 3 u), niet tot 90 g/u (doel ≤ 4 u)
- **Given** (variant) de screening meldt diabetes met medicatie
- **Then** toont Eddy geen KH-getallen, maar een verwijzing naar de eigen arts of diëtist
- Regel: kader §7, §12ter · Label: [P] · [H]

## SC-36 · Inhoud van het kort-PR-moment per fase
- **Given** een kort-PR-moment in week 1 na de herstelweek, na de veiligheidspoort
- **When** de fase Basis is en er geen FTP-poging was
- **Then** zijn de PR's 15 s · 30 s · 5 min
- **When** de fase Specifiek is met doelcategorie Heuvelachtig
- **Then** zijn de PR's 5 · 10 min
- Regel: kader §9 · Label: [H]

## SC-37 · R8 plant geen extra poging
- **Given** de laatste maximale inspanning van 3–20 min is 7 weken oud
- **When** R8 afgaat
- **Then** wordt er geen extra poging gepland; het eerstvolgende FTP-moment krijgt het label "aanbevolen"
- Regel: kader §8 R8 · Label: [H]

## SC-38 · Staande starts en 30 s all-out nooit voor Starter en Recreant
- **Given** een Recreant na de veiligheidspoort, doelcategorie Korte hellingen, fase Specifiek
- **When** het menu een Kort & explosief-training kiest
- **Then** komen #33 (Staande starts) en #34 (30 s all-out) niet in aanmerking
- Regel: kader §10 · Label: [H]

## SC-39 · Doelblok vervangt de midden-sessie (Starter en Recreant in Specifiek)
- **Given** een Recreant met 4 sessies in de fase Specifiek
- **When** de week gepland wordt
- **Then** vervangt het doelblok van de lange rit de midweekse midden-sessie; de midweek houdt de hoog-sessie en duur, en er zijn max 2 stevige dagen, nooit op rij
- Regel: kader §6.2, §2.3 · Label: [H]

## SC-40 · HR-modus met bètablokkers
- **Given** een renner zonder vermogensmeter die in de screening bètablokkers aangeeft
- **When** zones en trainingen worden opgebouwd
- **Then** gebruikt Eddy de RPE-modus (geen HR-zones), telt hij per sessie-doelzone + sessie-RPE, en zijn hoog-trainingen begrensd in herhalingen
- Regel: kader §12ter · Label: [P]/[H]

## SC-41 · eFTP-doelwaarde per segment
- **Given** een Gedreven renner van 62 jaar, Beter worden, programma van 16 weken, eFTP-start 240 W
- **When** de doelwaarde berekend wordt
- **Then** is de verwachte band +1–4% (Gedreven +2–5%, −1 procentpunt vanaf 60): 242–250 W, getoond als "verwacht", nooit als belofte
- Regel: kader §12 · Label: [H]
