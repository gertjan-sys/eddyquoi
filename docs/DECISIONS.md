# DECISIONS (ADR-light, nieuwste bovenaan)

> **Formaat:** `## ADR-<nnn>: <titel> (<datum>) · Status: Voorgesteld | Aanvaard`, daarna: Context · Opties A/B/C · Aanbeveling + reden · Gevolgen (kosten/complexiteit/rebuildbaarheid) · Herzien wanneer.

## ADR-017: ETM v3, methodiek per segment, doelcategorie en fase (02/12/2026) · Status: Aanvaard voor dogfooden (02/12/2026); vóór publieke lancering een externe fysioloog en sportarts
Context: Gertjan bracht in designronde 4 input over de methodiek per uren-categorie (`docs/design/r4-feedback-en-requirements.md` §5.3) die afwijkt van de huidige ETM (70/10/20 "veel hoog", `eddy-training` kader §3). Hij besliste (D6) dat er een nieuwe, eigen ETM v3 komt, gebaseerd op zijn input na kritische review: eerst research en review, dan een ADR, pas dan bouwen. De research (`docs/research/07_methodiek_v3.md`) toont dat de huidige ETM voor de kern-doelgroep slechter onderbouwd is dan zijn input, maar ook dat delen van zijn input niet standhouden (20% VO2 vanaf de start in tijd, 2:1 op basis van leeftijd, "duurvermogen apart trainen" als bewezen methode).
Opties:
- A: de huidige ETM houden (70/10/20) en alleen de open vraag "sessies of tijd" beslissen. Geen werk, maar de positie "veel hoog" heeft voor recreanten geen bron, en drempel staat verkeerd als "hoog".
- B: Gertjans input letterlijk overnemen (5 uren-categorieën met eigen grenzen, 20% VO2 vanaf de start, 2:1 vanaf 40). Snel, maar delen ervan blijven niet overeind in de research.
- C: een **ETM v3** volgens `docs/specs/methodology-v3.md`: piramidaal voor alle segmenten (ADR-011), met de mix per segment × fase × doelcategorie; plannen in sessies, meten en begrenzen in tijd met een vaste telwijze; drempel = midden (grens midden/hoog op 100% FTP); een korte VO2-prikkel vanaf week 1 met een dosisgrens in minuten én %; stevige dagen begrensd per segment; duurvermogen als derde as (voorlopig indicatief gemeten); 3:1 default en 2:1 als voorstel; 2 PR-momenten per blok; 4 doelcategorieën; bibliotheek van 40; screening vóór maximale inspanningen.
Aanbeveling: C. Het neemt de richting van Gertjans input over waar de bronnen ze steunen, gebruikt de aanvaarde segmenten van ADR-011, en labelt elke regel. De meeste getallen blijven [H] en dus config.
Beslissing (Gertjan, 02/12/2026): **C, aanvaard voor bouwen en dogfooden** op basis van de AI-reviews en de AI-fysio-antwoorden (spec v0.4). **Niet aanvaard voor een publieke lancering:** daarvoor blijven open (blokkerend vóór livegang): de screening en doorverwijzing, de veiligheidspoort en de vormen vóór de poort, medicatie en aandoeningen (bètablokkers, diabetes), de haalbaarheidsdrempels van lange doelen en de vrouwspecifieke punten (spec §10), te beoordelen door een externe fysioloog en sportarts. De skill `eddy-training` wordt bijgewerkt via een aparte PR met scenario's en tests (kader §13, ADR-014), niet stil. Oorspronkelijke voorwaarden voor volledige aanvaarding: (1) de review door een externe fysioloog met het reviewpakket `docs/research/07b_reviewpakket_fysioloog.md`, (2) de verwerking ervan in de spec, (3) Gertjans akkoord. De AI-review (`docs/research/07c_ai-review_fysioloog.md`, 30 bevindingen, waarvan 3 blokkerend) is verwerkt in spec v0.2, maar is **geen vervanging** van die menselijke review (D5). Omdat er nog geen fysioloog is, beantwoordde op Gertjans vraag (02/12/2026) een AI-agent in de rol van fysioloog de 15 vragen (`docs/research/07d_ai-fysio-antwoorden.md`, verwerkt in spec v0.4 §10). Ook dat is een AI-review: voorwaarde (1) blijft open. Spec §10 noemt de punten die vóór een publieke lancering zeker een fysioloog of sportarts vragen (screening en poort, medicatie, haalbaarheid van lange doelen, vrouwspecifieke punten). Het reviewpakket 07b hoort bij v0.3 en moet bijgewerkt worden zodra er een fysioloog is.
Waarom geen AI-feature-ADR-regel: geen LLM-call; alles niveau 0 (tabellen en formules in config).
Gevolgen (na aanvaarding):
- `eddy-training` kader §2, §3, §3.1, §4, §5, §5bis, §5ter, §6, §7, §8 (R8), §9, §10, §11, §12 (afwijkingen A1–A22 in de spec) en `bronnen.md` (de gelabelde bronnen registreren), via een PR met scenario's SC-16 e.v. en tests (kader §13, ADR-014). Niet stil in de skill.
- `planner`: verdeling per segment × fase × categorie, programmalengtes, PR-momenten, de begrippen "stevige dag" en midden-guardrail, de poort vóór maximale inspanningen. Onboarding: screening vóór deelname en een vraag naar hartslagbeïnvloedende medicatie. `metrics`: duurvermogen-behoud en de 3 vermogens. `goals`: de toewijzing van de doelcategorie. `feasibility.base_if` herberekenen per segment.
- Kosten €0. Complexiteit: meer tabellen, geen nieuwe infrastructuur. Rebuildbaar: alles in versiebeheerde data (ADR-016).
Vervangt deels (na aanvaarding): de ETM 70/10/20 en de faseverdeling 75/15/10 · 70/10/20 (kader §3), "intensieve dag = Z3" (kader §5bis, §11), de herstelratio per ambitie (kader §5ter), R8 (kader §8), de lange rit van 2–3 u voor iedereen (kader §3.1) en de fase Herstel/transitie (kader §4).
**Conflict met een aanvaarde ADR: ADR-011.** ETM v3 wijzigt drie dingen die ADR-011 vastlegt: (1) het aantal stevige dagen per segment (Starter 0–1 · Recreant 1 · Gedreven 2 · Gevorderd 2–3 · Atleet 3 wordt 2 · 2 · 3 · 3 · 4, omdat midden en een lange rit met doelblok nu meetellen, en Starter en Recreant nooit 2 stevige dagen op rij; spec A5), (2) de grenzen van de gedeeltelijke compensatie ("max 3 Z3-sessies, Z3-tijd ≤ ± 10%" wordt hoog ≤ 10%, midden ≤ 35/25/20% volgens de uren, midden + hoog ≤ 40% en de max stevige dagen; spec A22) en (3) `feasibility.base_if`, dat per segment herberekend wordt (spec A14). De 5 segmenten, de ramp per segment × ambitie en de doelscore van ADR-011 blijven. Tot ADR-017 aanvaard is, geldt ADR-011 ongewijzigd; bij aanvaarding krijgt ADR-011 de vermelding "deels vervangen door ADR-017".
Uitvoering (02/12/2026): `eddy-training` v3.0 (kader §1–§12ter, scenario's SC-16 t.e.m. SC-31, gelabelde bronnen in `bronnen.md`). De afwijkingen van spec §7 en de AI-fysio-punten van spec §10 zitten erin.
Herzien wanneer: na de fysioloog-review; daarna bij de retro (G3) van de eerste build die ETM v3 gebruikt, met de gemeten tijdverdeling uit het dogfooden.

## ADR-016: Trainingsmodel als headless pakket met versiebeheerde data (02/12/2026) · Status: Voorgesteld
Context: Gertjan wil een fysiologisch data- en trainingsmodel dat los van de app staat, waarmee de app via een interface praat, zodat een fysioloog het model kan aanpassen zonder de app aan te raken (`docs/design/r4-feedback-en-requirements.md` §5.1). Vandaag zitten de regels verspreid: de leesbare bron is de skill `eddy-training` (kader §13: "enige bron"), de getallen staan gepland in `planner/config.yaml`, `adapt/config.yaml` en `goals/config.yaml` (`CLAUDE.md`, "Config boven code"). `metrics`, `planner` en `adapt` zijn al pure functies zonder DB of netwerk (ARCHITECTURE §1–2). ETM v3 (ADR-017) voegt veel tabellen toe (segment × fase × categorie, PR-momenten, bibliotheek van 40).
Opties:
- A: **status quo**: de getallen in de bestaande `config.yaml` per module, de skill als leesbare bron. + geen nieuw concept, + nu al gepland · − de methodiek zit verspreid over 3–4 bestanden, − geen versie of reviewstatus per regel, − een fysioloog moet code-mappen kennen, − geen manier om v2.1 en v3 naast elkaar te draaien (A/B, terugrollen).
- B: **een pakket `backend/eddy/methodology/`** met per versie een map data (`methodology/v3/*.yaml`: zones, segmenten, fasen, verdeling, doelcategorieën, PR-momenten, bibliotheek, guardrails), JSON-schema's, een validatietest (schema + interne consistentie, bv. verdelingen tellen op tot 100%, minimumduur ≤ 120 min) en een vaste, getypeerde API (`load(version) -> Methodology`). `planner`, `adapt`, `metrics` en `goals` lezen **alleen** via die API; de actieve versie is één config-sleutel. Elke versie heeft een `CHANGELOG.md`, een label [C]/[P]/[H] en een bron per regel, en een reviewstatus ("AI-review", "fysioloog-review"). + één plek, + versies naast elkaar en terugrollen in één regel, + een fysioloog leest/bewerkt YAML met labels, + past in de modulaire monoliet (pure data, geen DB) · − migratie van de bestaande config-sleutels, − de skill en de YAML kunnen uit elkaar lopen (mitigatie: een test die de labels en kernwaarden van de skill tegen de YAML controleert, of de skill verwijst naar de YAML als bron voor getallen).
- C: **een apart pakket of repo** (bv. `eddy-methodology` als pip-pakket met eigen releases en semver). + echte scheiding, + herbruikbaar buiten Eddy · − extra release- en versiebeheer, − overkill voor 1 ontwikkelaar en 0 gebruikers, − trager itereren.
- D: **in de database met een beheerscherm** voor de fysioloog. + bewerken zonder git · − nieuwe infrastructuur en UI, − geen code review of tests per wijziging, − botst met "goedkoop by design".
Aanbeveling: **B**, met de API zo ontworpen dat C later een verhuizing is en geen herbouw. Reden: het geeft Gertjan en de fysioloog één leesbare, versiebeheerde plek met labels en reviewstatus, zonder nieuwe infrastructuur. D past niet bij de kosten en het reviewproces; C is pas zinvol bij meerdere afnemers.
Beslissing: nog niet genomen (Gertjan). Aandachtspunten bij aanvaarding:
- `CLAUDE.md` "Config boven code" en ARCHITECTURE §2 krijgen de module `methodology` (pure data + loader, importeerbaar via `methodology/api.py`). De methodiekgetallen verhuizen uit `planner/config.yaml`, `adapt/config.yaml` en `goals/config.yaml`; technische config (bv. `commute.match_radius_m`) blijft waar ze is.
- Kader §13 wordt: de skill is de **leesbare** bron en het reviewdocument; `methodology/<versie>/` is de **uitvoerbare** bron; een test bewaakt dat ze overeenkomen. Een regelwijziging blijft label + bron + scenario + test + DECISIONS.
- Elke methodiekversie krijgt een eigen golden- en scenariotestset; een nieuwe versie wordt pas actief als die groen is.
Waarom geen AI-feature-ADR-regel: geen LLM-call.
Gevolgen: kosten €0 (geen infra, geen dependency buiten een YAML/JSON-schema-validator, wat pydantic al dekt). Complexiteit: één nieuwe module en een migratie van config-sleutels; past in S5 (budget-engine), vóór er veel planner-code bestaat. Rebuildbaar: hoog; de API is de naad.
Herzien wanneer: als een tweede afnemer (bv. een coach-tool) het model wil gebruiken (→ C), of als de fysioloog zonder git wil werken (→ een export/import of D).

## ADR-015: Designronde 4: D1–D4 (02/12/2026) · Status: Aanvaard
Context: Gertjans feedback op de S0-richtingen van ronde 3 (`docs/design/r4-feedback-en-requirements.md`) botste op zes punten met een aanvaarde ADR of regel. Hij besliste ze op 02/12/2026 (r4 §1). D5 (fysioloog) en D6 (ETM v3) lopen via ADR-017; deze ADR legt D1–D4 vast.
Opties: per punt was er de keuze "regel behouden" of "regel wijzigen"; Gertjan koos telkens de wijziging, met de grenzen hieronder.
Beslissing (beslist door Gertjan op 02/12/2026):
- **D1 · "Waarom vandaag" mag naar je frisheid verwijzen.** "Je bent uitgerust: vandaag kan er iets stevigs bij." mag, rechtstreeks. Elke aanbevolen training krijgt 2 regels: waarom vandaag (week + belasting) en wat het doet voor je doel. Grenzen (**voorstel van Claude, nog niet expliciet bevestigd door Gertjan**; ze gelden tot hij ze schrapt of wijzigt): nog steeds **geen TSB-getal**, geen slaap- of rusthartslagwaarden en geen negatief oordeel over je lichaam ("je bent moe" blijft een week-formulering: "je hebt al 3 stevige ritten"). [H]
- **D2 · 3 vermogens vervangen de conditiescore op Voortgang.** Drempelvermogen, duurvermogen en explosiviteit, elk met nu en doel. De trainingsbasis leeft verder in de belastingsgrafiek en in de doelscore (kader §12bis). De meetmethode staat in `docs/specs/methodology-v3.md` §5 (duurvermogen is [H]).
- **D3 · Patronen van concurrenten overnemen, hun look nooit.** De belastingsgrafiek (patroon PMC) en het vermogensprofiel als spinnenweb mogen; de concepten (belasting, blokken, PR's, doelen) staan samen op één tijdlijn. UX is de kern: leesbaarheid op 390 px gaat voor volledigheid.
- **D4 · Concepten C ("Kalender") en D ("Zacht") mogen afwijken van de stylingregels** van `eddy-merk` → `references/design.md` §2 en S0 ronde 3 "Wat niet mag". Toegankelijkheid, toon en woordenlijst blijven; geen logo, naam, illustraties of huisstijl van andere apps nabootsen.
Waarom geen AI-feature-ADR-regel: geen LLM-call.
Gevolgen:
- **ADR-010 / requirements r2 §1.3 ("Geen expliciete dag-analyse"):** gewijzigd door D1. Weg uit de verbodslijst: "uitgerust" en "je benen zijn fris" als positieve frisheidszin. Blijft verboden: getallen (TSB, slaap, rusthartslag) en negatieve lichaamsoordelen. Ook `eddy-training` kader §5bis stap 5 en §8 ("Geen dag-analyse in de UI") en `eddy-merk` → `design.md` UX-principe 1 en 5 volgen; die skill-teksten worden aangepast via een PR met een scenario (kader §13, ADR-014), niet stil.
- **Kader §12 (relatieve conditiescore):** de 2 componenten verdwijnen als kernconcept op Voortgang (D2). De formules blijven bruikbaar intern (de trainingsbasis voor de doelscore, §12bis). De nieuwe 3 vermogens komen in het kader met ETM v3 (ADR-017).
- **`eddy-merk` → `references/design.md`:** §1 UX-principe 5 ("de score (2 componenten)") wordt "de 3 vermogens + de belastingsgrafiek als tijdlijn"; §2 "Niet doen" krijgt een uitzondering voor concepten C en D (D4) en een expliciete regel "patronen ja, look nee" (D3); zonekleuren volgen de wielerconventie Z1 grijs · Z2 blauw · Z3 groen · Z4 geel · Z5 oranje · Z6–Z7 rood (r4 §2.1), naast tekst (kleur nooit alleen).
- **Requirements r2** §1.1 (geen "Langer…", duur tot 6 u), §3.1 (waarom, stappen), §4.2 (blokken, wisselen, Plan aanpassen), §5.2 (Voortgang): bijwerken via briefing A.
- Kosten €0. Rebuildbaar: tekst- en designregels; geen data-impact behalve de 3 vermogens (ADR-017).
Vervangt deels: ADR-010 (de "geen dag-analyse"-regel, voor de positieve frisheidszin), het kernconcept conditiescore op Voortgang (kader §12, requirements r2 §5.2).
Herzien wanneer: na G1 van de schermen van ronde 4, en bij de retro (G3): leest "Je bent uitgerust" als steun of als oordeel?

> Nummering: ADR-013 is gereserveerd voor "Visuele richting" (`STATUS.md`); ADR-014 staat op branch `design/s0-r3` en is nog niet op `main`.

## ADR-012: WhatsApp als kanaal, optie C (01/12/2026) · Status: Aanvaard
Context: de drukke renner wil vlak vóór het trainen snel weten wat hij doet en de training op zijn toestel krijgen, liefst zonder een app te openen. In de designfeedback van 01/12/2026 kwam daarom "Eddy op WhatsApp" erbij: training opvragen, een andere duur of iets anders kiezen en ze naar je toestel sturen (`docs/design/B-mvp-design-requirements-r2.md` §6, flows W1–W7). WhatsApp brengt eigen kosten, voorwaarden en privacyvragen mee (gezondheidsdata via Meta).
Opties:
- A: een volwaardige WhatsApp-slice in Build 1 (alle flows W1–W7, proactieve berichten, Meta-bedrijfsverificatie). Grootste waarde, maar veel werk en juridische voorbereiding vóór de eerste dogfood.
- B: de flows nu ontwerpen, pas bouwen in Build 2. Geen extra werk nu, maar de engine wordt rond de app gebouwd en moet later opengebroken worden.
- C: de flows nu ontwerpen, de engine kanaal-onafhankelijk bouwen (één API voor app en kanalen), en een mini-slice **S6b** alleen voor Gertjan.
Aanbeveling: C (beslist door Gertjan op 01/12/2026). Het dwingt een schone engine-API af die de app ook nodig heeft, en levert met weinig werk echte dogfood-ervaring op, zonder de beta-verplichtingen van A.
Beslissing:
- **WhatsApp is een kanaal op de engine,** geen tweede logica: een nieuwe module `channels` (WhatsApp-adapter: webhook in, berichten uit) bovenop een kanaal-onafhankelijke engine-API die ook de app gebruikt (`docs/ARCHITECTURE.md` §2bis). **Deterministisch:** knoppen en lijsten, geen LLM.
- **S6b** (direct na S6): de flows W2–W5 (training opvragen, andere duur, iets anders, naar toestel). Een testnummer van de Meta Cloud API, alleen Gertjan als ontvanger, geen sjabloonberichten, geen proactieve berichten.
- **"Naar toestel"** verloopt via de Intervals.icu-API: de training komt in de Intervals-kalender, Intervals synct ze door naar Garmin/Zwift. Dat deel verhuist van S8 naar S6b. Zonder Intervals krijgt de renner een `.fit`/`.zwo` als bestand.
- **Vóór de beta, niet in Build 1:** W1 koppelen met opt-in, W6/W7 proactief, Meta-bedrijfsverificatie, sjabloongoedkeuring, privacy en een verwerkersovereenkomst (gezondheidsdata via Meta), en een check van de Meta-voorwaarden (sinds 15/01/2026 zijn algemene AI-chatbots verboden; bedrijfsspecifieke bots niet). Dit is geen juridisch advies.
- **Proactieve berichten** (W6, W7) tellen mee in het maximum van 2–3 nudges per week.
- **Strava-firewall (ADR-009)** geldt voor alles wat een kanaal verlaat: Strava-afgeleide data gaat alleen naar de eigenaar en nooit via een LLM.
Waarom geen AI-feature-ADR-regel: deze ADR voegt geen LLM-call toe; de flows zijn deterministisch (niveau 0).
Gevolgen:
- Kosten: antwoorden op berichten van de gebruiker zijn sinds 01/10/2026 betalend per bericht, met 1.000 gratis per nummer per maand → dogfood €0. Indicatief ± $0,02 per bericht in België (Meta wijzigt de tarieven per kwartaal). Een kostenlijn "whatsapp" komt op het kostendashboard (S8) en in de kostentabel van `STATUS.md`.
- Complexiteit: een nieuwe module `channels`, een webhook-endpoint en een Meta-app met testnummer. De engine-API (`get_today`, `select_workout`, `deliver_workout`) moet al in S5/S6 bestaan.
- Rebuildbaar: het kanaal is een dunne adapter; een ander kanaal (Telegram, push) vraagt een nieuwe adapter, geen nieuwe logica.
Herzien wanneer: bij de retro (G3) van Build 1, en vóór de beta (voorwaarden, DPA, kosten per bericht).

## ADR-011: Ramp per segment, gedeeltelijke compensatie en doelscore (01/12/2026) · Status: Aanvaard · deels vervangen door ADR-017 (stevige dagen per segment, compensatiegrenzen, `feasibility.base_if`)
Context: in de designfeedback van 01/12/2026 (scherm 08 Afstemmen) vroeg Gertjan hoe de uren en sessies per week bepaald worden, en of dat gepersonaliseerd is (`docs/design/B-mvp-design-requirements-r2.md` §2.4). Het kader had één ramp rate per ambitieprofiel (`eddy-training`, kader §5ter, vorige versie), los van het niveau van de renner. Het rekenvoorbeeld in requirements §2.4 toont het probleem: een renner met CTL 45 en ramp 4 heeft tijdens de opbouw ± 485 punten per week nodig, ± 9 u/week: meer dan een Recreant (3–6 u) of de onderkant van Gedreven (6–10 u) heeft. Gertjan vroeg ook een aanbevolen conditiescore per doel (scherm 09) en, bij te weinig tijd, "wat meer intensiteit" (scherm 17).
Opties:
- A: één ramp per ambitieprofiel houden en alleen de haalbaarheidscheck strenger maken. Eenvoudig, maar niet gepersonaliseerd: een starter en een atleet krijgen dezelfde ramp.
- B: 5 segmenten × 3 ambitieprofielen bepalen de ramp; te weinig tijd wordt deels gecompenseerd met intensiteit binnen de guardrails; per doel een doelscore op de eigen schaal van de renner.
- C: de ramp volledig afleiden uit de eigen historiek (bv. de hoogste ramp die de renner de laatste 12 maanden zonder dip volhield). Het meest persoonlijk, maar onbruikbaar zonder historiek en moeilijk uit te leggen.
Aanbeveling: B (beslist door Gertjan op 01/12/2026). Personalisatie via een tabel in config: deterministisch en uitlegbaar. C kan later een niveau-1-verfijning worden zodra er historiek is.
Beslissing:
- **5 segmenten:** Starter · Recreant · Gedreven · Gevorderd · Atleet, ingedeeld op uren/week en CTL volgens requirements §2.4 (`eddy-training`, kader §5ter). [H]
- **Ramp = segment × ambitie** (tabel in `planner/config.yaml`, kader §5ter). "Beter worden" staat voor Recreant en Gedreven standaard op **2–3 CTL/week**. Reden: het rekenvoorbeeld van requirements §2.4 (CTL 45 + ramp 4 ≈ 9 u/week tijdens de opbouw; ramp 2 ≈ 7,7 u, wat past bij Gedreven). De absolute bovengrens van 8 CTL/week (kader §4) blijft.
- **Gedeeltelijke compensatie:** geeft de renner minder uren op dan het CTL-traject vraagt, dan legt de engine meer intensiteit in de weekmix, maar alleen tot de eerste veiligheidsgrens van kader §11 raakt (max 2 intensieve dagen op rij, max 3 Z3-sessies, Z3-tijd ≤ ± 10%/week). De haalbaarheidscheck zegt eerlijk wat niet te compenseren valt: **duurvermogen** vervang je niet door intensiteit.
- **Doelscore:** elk doel krijgt een doel-CTL volgens zijn verwachte duur (startwaarden 40/50/60/70, [H]), getoond op de eigen schaal van de renner met dezelfde formule als de trainingsbasis (kader §12 en §12bis). Een score > 100 = "nieuw persoonlijk niveau". **Alleen de trainingsbasis krijgt een doel in Build 1;** een prestatiedoel volgt met het paceplan (S4b).
- Alle nieuwe drempels zijn [H] en staan als open vraag in `STATUS.md` tot een bron uit `bronnen.md` ze onderbouwt.
Waarom geen AI-feature-ADR-regel: deze ADR voegt geen LLM-call toe; alle regels zijn niveau 0 (tabel + formule).
Gevolgen: de budget-engine (S5) krijgt een segmentbepaling, een ramp-tabel segment × ambitie en een compensatiestap in de haalbaarheidscheck; het doel (S4a) levert een verwachte duur en de doelscore. Kosten €0. Rebuildbaar: alle grenzen zitten in config, dus herijken na het dogfooden vraagt geen codewijziging. Nieuwe scenario's SC-02, SC-03, SC-04, SC-09, SC-13 en SC-14 in `references/scenarios.md`.
Vervangt deels: de kolom "Max ramp rate" per ambitieprofiel in kader §5ter (vorige versie).
Herzien wanneer: bij de retro (G3) van Build 1, of eerder zodra een bron uit `bronnen.md` de segmentgrenzen, de ramp-tabel of de doel-CTL-startwaarden onderbouwt of tegenspreekt.

## ADR-010: MVP-ervaring na designfeedback ronde 1 (01/12/2026) · Status: Aanvaard
Context: Gertjan gaf op 01/12/2026 feedback op de MVP-mock-ups van variant B ("Eén vraag"), uitgewerkt in `docs/design/B-mvp-design-requirements-r2.md`. De kern: tijd is wat de drukke renner eerst kiest; de check-in, de dag-analyse, de keuze binnen/buiten en woon-werk als plan-item voegden frictie toe zonder dat de renner er iets mee wint.
Opties:
- A: de bestaande MVP-ervaring houden (4 ambitieprofielen, check-in, binnen/buiten per training, vaste duurvarianten 45–120 min) en alleen de schermen bijwerken.
- B: de ervaring vereenvoudigen volgens de feedback: 3 ambitieprofielen, geen check-in, locatie-agnostische trainingen, tijd als eerste variabele, een kleine gecureerde evenementenlijst.
- C: B, plus een volledige cyclo-database met scraping in Build 1.
Aanbeveling: B (beslist door Gertjan op 01/12/2026). C botst met "geen scraping" en met de slicegrootte; de volledige database blijft Build 2.
Beslissing:
- **Ambitiespectrum: 3 profielen.** Onderhouden · Beter worden (= focus FTP) · Beter dan ooit (= FTP + duurvermogen). "Uitrijden / genieten" vervalt (kader §5ter).
- **De check-in vervalt.** R1 krijgt zijn input uit de snelle actie "Ziek" (later ook het WhatsApp-woord "ziek", ADR-012). R2 en R3 lopen via frisheid (TSB): de engine gebruikt die zonder ze te tonen; de renner kiest zelf Herstel. Geen dag-analyse in de UI (kader §8).
- **Trainingen zijn locatie-agnostisch** (geen binnen/buiten). De bestemming kies je bij de export: Zwift (`.zwo`), Garmin/Wahoo (`.fit`), of via Intervals.icu rechtstreeks naar het toestel. Een trainer-modus in Eddy gaat naar de backlog.
- **Woon-werk is geen plan-item meer.** Woon-werkritten worden achteraf herkend en tellen volgens hun werkelijke intensiteit (kader §3.1).
- **Tijd is variabele 1:** duur 10–120 min + "Langer…" (max 6 u). De workoutbibliotheek schaalt van 10 tot 120 min, met een minimumduur per type (requirements §1.2, kader §10).
- **Onboarding:** de standaardweek gaat eruit; volgorde Doel → Afstemmen, beide kunnen "later".
- **Evenementen in Build 1:** 10 gecureerde evenementen (5 Belgische cyclo's + 5 Europese gran fondo's, lijst in requirements §2.1), elk met 1–3 afstanden + GPX en een bronlink, handmatig gecureerd, zonder scraping. Een eigen GPX blijft mogelijk.
- **Woordenlijst:** "weekdoel" vervangt "bereik"; de eenheid is "kasseien" (1 kassei = 1 trainingspunt = 1 TSS), met de uitleg één tik verder (`eddy-merk`, propositie §5).
- **Slicing:** S4 splitst in S4a (evenementen + GPX-doel + klimdetectie + doelscore) en S4b (paceplan); nieuwe volgorde in `docs/PRODUCT.md` §9.
Waarom geen AI-feature-ADR-regel: deze ADR voegt geen LLM-call toe.
Gevolgen: minder schermen en minder state (geen check-in-opslag, geen locatie per training, geen woon-werk-slot). R2/R3 hangen nu alleen aan TSB, zonder subjectieve input: deterministischer, maar blinder voor slaap en stress (mitigatie: de snelle acties "Ziek" en "Drukke week", optionele wellness-data die stil meetelt, en de renner die zelf Herstel kiest). De workoutbibliotheek krijgt per workout een schaalregel van 10 tot 120 min en een minimumduur per type (meer werk in S5). De evenementenlijst vraagt eenmalig handwerk en een jaarlijkse controle van data en GPX's; per bron de licentie van de GPX nagaan (ODbL-vermelding als de GPX van OSM komt). Kosten €0.
Vervangt deels: de check-in in `docs/PRODUCT.md` §3.1 en §5, het profiel "Uitrijden / genieten", de indoor-varianten en het woon-werk-slot in kader §3.1 en §10, de "scrape-agent" voor Build 1 in `docs/PRODUCT.md` §3.2, het woord "trainingspunten" als UI-eenheid en UX-principes 1, 5, 7 en 9 van `eddy-merk` → `references/design.md`.
Herzien wanneer: na G1 van de MVP-schermen (ronde 2) en bij de retro (G3) van Build 1, vooral: missen we de check-in voor slaap en stress, en volstaan 10 evenementen?

## ADR-009: Strava-API + Terra, met een data-herkomst-firewall (28/11/2026) · Status: Aanvaard
Context: renners willen hun ritten niet handmatig uploaden; Strava en Garmin zijn waar hun data zit. Garmin-data via Intervals.icu wordt waarschijnlijk geblokkeerd en het Garmin Developer Program neemt geen nieuwe aanvragen aan (`docs/research/02_data_en_integraties.md`). De Strava-API-voorwaarden verbieden Strava-data "direct of indirect" te gebruiken voor AI/ML, terwijl Eddy AI-first is.
Opties:
- A: geen Strava, Garmin pas wanneer het Developer Program weer opent (de vorige lijn). Veilig, maar meer frictie bij de import.
- B: Strava via een eigen API-app + Garmin via de aggregator Terra, met een harde firewall die Strava-data weghoudt van elke AI/ML.
- C: alles via Terra, ook Strava. Eén koppeling, maar dezelfde Strava-voorwaarden blijven gelden en we zijn verder van de bron.
Aanbeveling: B (beslist door Gertjan op 28/11/2026). Minder importfrictie, en de AI-beperking wordt in code afgedwongen in plaats van op afspraak.
Beslissing:
- **Strava** via een eigen Strava-API-app (Standard-tier, met Strava-ontwikkelaarsabonnement; max 10 atleten tot Strava de app heeft gereviewd).
- **Garmin** via de Terra-API. **Intervals.icu** blijft optioneel.
- **Apple Health en WHOOP** via Terra: pas na G3. Apple vraagt een native/iOS-wrapper → ADR-001 (stack, nog open) dan herbekijken.
- **Harde voorwaarde: data-herkomst-firewall.** De Strava-API-voorwaarden verbieden Strava-data direct of indirect te gebruiken voor AI/ML. Daarom:
  - a) Elke activiteit en elke afgeleide metric draagt `source` (`strava` | `garmin_terra` | `fit` | `intervals` | …) en `derived_from_strava: bool` (true zodra minstens één input een Strava-rit is zonder Garmin- of FIT-tegenhanger na dedup). De vlag plant zich voort door `metrics` (bv. CTL van een dag met één Strava-rit = true).
  - b) `ai_gateway` weigert elke payload met data waarvoor `derived_from_strava=true` (exception + log), afgedwongen in code, niet op afspraak.
  - c) ML-trainingssets (bv. een later voorkeurmodel) sluiten rijen met `derived_from_strava=true` uit.
  - d) Dedup: dezelfde rit van Garmin en Strava (start ±2 min, afstand ±2%) → de Garmin-kopie is canoniek, de Strava-kopie valt weg.
  - e) Gebruikers met alleen Strava-data krijgen de sjabloonuitleg (niveau 0) in plaats van de LLM-feature "leg uit".
  - f) Strava-data is alleen zichtbaar voor de atleet die er eigenaar van is (Supabase RLS; geen deling, geen ranglijsten).
- **Verplichte tests in de S2-spec** (nu nog geen code): de gateway weigert een payload met Strava-afgeleide data; dedup verkiest Garmin; de ML-export sluit Strava-afgeleide rijen uit.
Waarom geen AI-feature-ADR-regel: deze ADR voegt geen LLM-call toe; hij beperkt welke data de bestaande gateway mag krijgen.
Gevolgen: Terra is verwerker van gezondheidsdata → een verwerkersovereenkomst (DPA) is nodig vóór de beta. Te checken: de Terra-prijzen, de continuïteit van Garmin-toegang via Terra en hoe ver de Garmin-historiek teruggaat. Kosten: Strava-ontwikkelaarsabonnement + Terra-abonnement (nog te bevestigen, vóór S2 in de kostentabel). Extra complexiteit: de herkomstvlag in het datamodel en in `metrics`, en een guard in `ai_gateway`. Dit is geen juridisch advies; de Strava API Agreement opnieuw nalezen vóór de beta.
Vervangt deels: het principe "Geen Strava-API-data" in `CLAUDE.md` en conclusie 3 van `docs/research/02_data_en_integraties.md` ("geen Strava, geen Garmin-API in Build 1").
Herzien wanneer: vóór de beta (Strava-voorwaarden, DPA met Terra) en bij de retro (G3) van Build 1.

## ADR-008: Design: code-first richtingen + designreview-skills (28/11/2026) · Status: Aanvaard (code-first S0, screenshot-lus, één tokenbron, moodboard) · Voorgesteld (designreview-skills)
Context: Gertjan is niet tevreden met de designkwaliteit van de S0-richtingen in Figma (ronde 1 en 2). Statische Figma-frames, door een agent getekend, missen echte letters, beweging, dark mode en het gevoel op een gsm. Er is ook geen vaste lus waarin de agent zijn eigen werk bekijkt vóór Gertjan het ziet.
Opties:
- A: Figma-first blijven, met een strengere review-checklist. Goedkoop, maar lost het "statisch en niet gevoeld"-probleem niet op.
- B: code-first richtingen met preview-URL's, Figma alleen voor feedback op de gekozen richting, plus een screenshot-lus en designreview-skills.
- C: richtingen zowel in Figma als in code. Dubbel werk en twee bronnen voor tokens.
Aanbeveling: B. Je beoordeelt een richting op je gsm met echte letters en beweging, de agent ziet zijn eigen resultaat, en de tokens krijgen één bron.
Beslissing (bij aanvaarding van B):
- **S0 code-first:** de 3 stijlrichtingen worden Next.js-pagina's (Vandaag + Score/insights) gebouwd met `frontend-design`, elk met een preview-URL. Per richting een concreet tokenblok in `docs/design-system.md`.
- **Figma voor feedback, niet voor verkennen:** de gekozen richting gaat via `figma-generate-design` naar Figma voor G1.
- **Eén bron voor tokens:** na S0 is `docs/design-system.md` de enige bron; Tailwind-thema en Figma-variabelen worden daaruit afgeleid.
- **Screenshot-lus:** bij elke UI eerst Playwright-screenshots (390 px, light + dark), zelf beoordelen tegen `eddy-merk` §5, minstens 1 verbeterronde vóór de link naar Gertjan.
- **Designreview-skills** (na goedkeuring): `impeccable` (pbakaus, Apache 2.0) met `critique` + `polish` vóór G1; `web-design-guidelines` (vercel-labs) in de reviewer vóór G2. Als projectskill in `.claude/skills/`, vastgepinde versie, zonder de impeccable-hook. Bij een botsing wint `eddy-merk`.
- Onderzoek: `docs/research/03_design_review_skills.md`.
- **Moodboard:** `docs/design/moodboard/` met 8–12 referentiebeelden van Gertjan (geen concurrenten, geen merklogo's).
Waarom geen AI-feature-ADR-regel: dit zijn bouwhulpmiddelen, geen LLM-calls in de app; kosten €0 extra in de app.
Gevolgen: S0 brengt het `web/`-skelet (Next.js + Tailwind) en Vercel-previews naar voren (Vercel Hobby: €0); Gertjan moet Vercel één keer koppelen aan de repo. Wat er in S0 gebouwd wordt, is wegwerpcode voor de richtingen; de gekozen tokens blijven. De oudere Figma-first teksten (PRODUCT.md §9, ARCHITECTURE.md §11, de S0-spec) zijn overschreven, niet bewaard naast de nieuwe aanpak. `impeccable` leest `docs/PRODUCT.md` als zijn productcontext en zoekt een `DESIGN.md`: we laten hem geen `DESIGN.md` schrijven, zodat `docs/design-system.md` de enige bron blijft.
Vervangt: de Figma-first aanpak voor S0 in `eddy-merk` → `references/design.md` §4 (vorige versie).
Herzien wanneer: na G1 van S0 en bij de retro (G3) van Build 1.

## ADR-007: Vereenvoudigde opzet v2: eigen domeinkennis, extern vakmanschap (28/11/2026) · Status: Aanvaard
Context: de opzet met orchestrator-skill, pm-agent, build-agent en 9 eigen skills was te zwaar voor één persoon die zijn eerste app bouwt. Superpowers (obra, MIT) levert een beproefd bouwproces: spec → plan → test-first bouwen → review → PR. Gertjan wil geen specs en geen PR's lezen; wel feedback geven in Figma en zelf op Merge klikken.
Beslissing:
- Eigen skills alleen voor kennis die niemand anders heeft: `eddy-training` (fysiologie, ETM) en `eddy-merk` (doelgroep, propositie, toon, design). Al de rest uit `docs/` en `CLAUDE.md`.
- Vakmanschap van buiten, als plugins in het claude.ai-account: Superpowers, frontend-design, Figma, Product Management en Design. Cloudsessies installeren geen plugins uit de repo; `.claude/settings.json` zet ze alleen aan voor lokaal gebruik.
- Geen eigen subagents en geen orchestrator-skill; `CLAUDE.md` legt de werkwijze vast en gaat voor op de plugins.
- Gates: G1 = Gertjans feedback in Figma tot "design goed" (geen spec-review) · G2 = review door een aparte reviewer-agent, Gertjan klikt op Merge · G3 = retro na een build.
- Bouwen in Claude Code op het web (claude.ai/code); geen lokale installatie nodig.
Gevolgen: veel minder te onderhouden; geen menselijke codereview (vangnet: test-first, reviewer per taak en per PR, golden tests, G3); afhankelijk van Superpowers (uit te zetten met één regel).
Vervangt: ADR-004c.
Herzien wanneer: bij de retro (G3) van Build 1.

## ADR-004c: Team = orchestrator + PM-agent + Build-agent (27/11/2026) · Status: Vervangen door ADR-007
Context: een eerdere opzet met 4 rol-agents was te complex voor een eerste app.
Beslissing: de hoofdsessie is de orchestrator (skill eddy-orchestrator). Er zijn 2 subagents: pm-agent en build-agent, met 9 skills (product, qa (gedeeld), fysiologie, ux, marketer, architectuur, dev, orchestrator, skillverbetering). Proces in 4 stappen (ontdekken, specificeren, bouwen, leren) met 3 gates. docs/GATES.md is de bron van waarheid. Research-rondes via proposals/ + één PR; handmatig tot Build 1.
Gevolgen: minder coördinatie, duidelijke verantwoordelijkheden; skills verbeteren zich via gecureerde research met goedkeuring van de gebruiker.

## ADR-000: Werkwijze en principes (Status: Aanvaard)
Context: eerste AI-gedreven app; build-to-rebuild.
Beslissing: deterministisch → ML → klein LLM → groot LLM; één ai-gateway; modulaire monoliet; Gate 1 vóór bouw per slice (G1 herdefinieerd door ADR-007: design-feedback in Figma, alleen bij slices met schermen).
Gevolgen: iets meer discipline vooraf, veel lagere kosten en makkelijke modelupgrades.
Herzien wanneer: na Gate 3 van Build 1.

## ADR-005: AI-coach-chat in Build 2, niet in Build 1 (27/11/2026) · Status: Voorgesteld
Context: de coach is een kerndroom, maar ook het grootste kostenrisico.
Beslissing: Build 1 = budget + keuzemenu + ETM + ambitiespectrum + relatieve score + insights. De coach komt in Build 2, bovenop een engine die als tools aanroepbaar is (later een MCP-server).
Gevolgen: eerst een stabiele, goedkope engine; de coach erft gratis de guardrails.

## ADR-004b: Agent-opzet v1 (27/11/2026) · Status: Vervangen door ADR-004c
Beslissing: de hoofdsessie = PM-lead/orchestrator; 4 subagents (fysioloog, ux-designer, researcher, tech-reviewer), één laag diep; 5 projectskills; maandelijkse kennisverversing via _inbox/ + een PR.
Reden: subagents kunnen de gebruiker geen vragen stellen, dus de gates horen in de hoofdsessie. Een architect-subagent is overbodig door plan mode.

---

# Rebuild-lessen
Per build: wat werkte, wat schuurde, wat we de volgende keer anders doen. Wordt ingevuld bij de retro (G3).

## Build 1
- (vul aan tijdens het zelf gebruiken)
