# Reviewpakket voor een inspanningsfysioloog: Eddy Training Methodology v3

> **Voor:** een onafhankelijke inspanningsfysioloog (extern adviseur).
> **Van:** Gertjan (productowner Eddy) · opgesteld met hulp van Claude (AI) · 02/12/2026 · hoort bij spec v0.2.
> **Leestijd:** ± 2 uur. 30 min dit pakket · 60 min de spec `docs/specs/methodology-v3.md` (§1–§5 en §8 zijn de kern) · 30 min de research `docs/research/07_methodiek_v3.md` (§1–§5bis en §7) en het beantwoorden van de vragen.
> **Wat we vragen:** een kritisch oordeel op **15 concrete vragen** (§6). Per vraag: *akkoord* / *aanpassen (hoe)* / *verwerpen (waarom)*, en als je wil een bron. Andere opmerkingen zijn welkom in §7.
> **Belangrijk:** het voorstel werd al nagelezen door een AI-reviewer in de rol van fysioloog (`07c_ai-review_fysioloog.md`, 30 bevindingen, verwerkt). Dat is **geen vervanging** van jouw review; daarom dit pakket. Je hoeft 07c niet te lezen, maar het toont welke zwaktes al aangepakt zijn.
> Afspraken over vergoeding, vertrouwelijkheid en vermelding: met Gertjan.

---

## 1. Eddy in 1 minuut
- **Wat:** een trainingsapp voor **recreatieve wielertoeristen** ("de drukke renner"): midweek korte sessies (45–75 min, vaak op de rollen, soms aangevuld met woon-werk of een korte duurrit), in het weekend één lange rit (2–3 u, typisch ≤ 70 km). Doelen: Belgische cyclo's (Ronde, Omloop) en Europese gran fondo's (Marmotte, Étape).
- **Hoe:** de renner kiest elke dag **hoeveel tijd** hij heeft; Eddy stelt de training voor die dag voor, binnen een weekbudget aan trainingspunten (TSS) en een gewenste samenstelling. Alles wordt **deterministisch** berekend (regels en formules); een taalmodel rekent nooit.
- **Data:** vermogen (FTP-gebaseerd, Coggan-zones C1–C7), hartslag of RPE als fallback; CTL/ATL/TSB (42 d / 7 d) als belastingsmodel.
- **Geen medisch advies.** Er komt een screening bij de onboarding (§4.7).

## 2. Wie de gebruikers zijn (segmenten, intern)
| Segment | Uren/week | Sessies/week | CTL (indicatief) | Aandeel |
|---|---|---|---|---|
| Starter | < 3 | 2–3 | < 25 | klein |
| Recreant | 3–6 | 3–5 | 25–45 | **kern** |
| Gedreven | 6–10 | 4–6 | 45–70 | **kern** |
| Gevorderd | 10–15 | 5–8 | 70–100 | klein |
| Atleet | 15–25 | 7–12 | > 100 | rand |
Leeftijd: verwacht vooral 35–60. Drie ambitieprofielen: Onderhouden · Beter worden (FTP) · Beter dan ooit (FTP + duurvermogen). Opbouw 2–3 CTL/week voor "Beter worden" bij Recreant en Gedreven.

## 3. Wat er verandert en waarom
De huidige methode (**ETM v2.1**) is één verdeling: **± 70% laag / 10% midden / 20% hoog, geteld in sessies** (± 1 harde sessie op 5), met hoog ≤ 10% van de tijd als grens. Drempelsessies telden als "hoog". Gertjan stelde een methode per uren-categorie voor: weinig uren → sweetspot/drempel, meer uren → piramidaal, veel uren → polariserend, plus duurvermogen als aparte eigenschap, 3:1 (2:1 bij 40+ of stress) en ± 20% VO2max vanaf de start.

Wat de literatuurscan (alleen peer-reviewed en handboeken) zegt:
1. Polariserend wint niet op prestatie tegenover piramidaal; recreanten doen het mogelijk beter met piramidaal (Oliveira 2024; Rosenblat 2025, subgroep). Drempelgericht heeft gemengd bewijs (Festa 2020 positief; Rosenblat 2019 bevoordeelt polariserend boven drempel).
2. Drempel (± 95–105% FTP) ligt grotendeels in het midden van het 3-zonemodel, maar de grens met het zware domein is individueel onscherp.
3. Duurvermogen is een eigen determinant (Maunder 2021; Jones 2024), maar er is geen interventiestudie over hoe je het bij recreanten traint.
4. 20% van de tijd in VO2 is te veel; 1 korte prikkel per week vanaf de start is verdedigbaar.
5. 3:1 vs 2:1 is niet vergeleken; leeftijd alleen is te zwak als regel.

De echte verschillen met v2.1 zijn dus: drempel → midden, meer midden (piramidaal), een minutengrens voor hoog, "stevige dagen" die ook midden tellen, duurvermogen als derde as, en screening.

## 4. Het voorstel ETM v3 in tabellen (uit de spec)
**4.1 Zones en telwijze.** Laag < 75% FTP · **midden 75–100%** (tempo, sweetspot, drempel) · hoog > 100%. eFTP = 0,96 × CP als eFTP uit het CP-model komt. We **plannen in sessies** en **meten in tijd**: gestructureerde trainingen tellen per werkinterval; vrije ritten met 30-s-afvlakking, hoog pas vanaf ≥ 60 s aaneengesloten; zonder vermogen per sessie + sessie-RPE. Harde grenzen: hoog ≤ 10% en midden ≤ 35% van de weektijd.

**4.2 Stevige dagen.** Een midden- of hoog-sleutelsessie, een PR-moment, een lange rit met een doelblok (≥ 20 min midden of ≥ 5 min hoog), of een vrije rit met IF ≥ 0,85. Max per week: Starter 2 · Recreant 2 · Gedreven 3 · Gevorderd 3 · Atleet 4, altijd ≤ sessies − 1, max 2 op rij. Een PR-moment **vervangt** een sleutelsessie.

**4.3 Per segment (Beter worden, Opbouw; banden afgeleid uit de geplande sessies)**
| Segment | Model | Sleutelsessies/wk | Tijd laag / midden / hoog |
|---|---|---|---|
| Starter | piramidaal, midden-accent | 1 midden (+ sprintjes in een duurrit) | 65–80 / 15–30 / ≤ 4% |
| Recreant | piramidaal | 1 midden + 1 hoog | 70–80 / 15–25 / ≤ 6% |
| Gedreven | piramidaal | 1 midden + 1 hoog + doelblok in de lange rit | 75–82 / 13–20 / ≤ 5% |
| Gevorderd | piramidaal | 2–3 | 78–85 / 10–16 / 3–6% |
| Atleet | piramidaal → polariserend | 3 | 82–88 / 6–12 / 4–7% |

**4.4 Fasen.** VO2-dosis = de kleinste van minuten en % weektijd: Basis min(12 min, 4%) vanaf week 1 · Opbouw min(20 min, 6%) · Specifiek min(35 min, 8%). Herstelweek −40% punten (−30–50%), 1–2 korte prikkels, FTP-moment op dag 6–7 (dan max 1 extra prikkel). Taper: < 3 u 7 d · 3–5 u 7–10 d · ≥ 5 u of cols 10–14 d, −41–60% volume. Programma's 12/16/20 wk (lange cols: ≥ 16 wk aanbevolen); lange-ritmomenten (90–120 km) op week −6 tot −3. 3:1 default; 2:1 als voorstel bij herhaalde lage frisheid ondanks een belasting volgens plan.

**4.5 Doelcategorieën (fase Specifiek, Gedreven).** Categorie uit het klimprofiel; een verwachte duur ≥ 4 u schuift duurvermogen 1 plaats op, ≥ 6 u zet het eerst.
| Categorie | Kern | Tijd laag / midden / hoog | Volgorde vermogens |
|---|---|---|---|
| Korte hellingen / klassiekers | over-unders, 30/15, 1-min-herhalingen, aanzetten op het einde van de lange rit | 80–87 / 8–14 / 5–7% | explosiviteit = drempel > duur |
| Heuvelachtig | drempel 2×20, VO2 5×4 of 4×8 | 77–83 / 13–20 / 3–5% | drempel > duur > explosiviteit |
| Lange cols / gran fondo | sweetspot 2×20–3×30, VO2 1× per 2 wk | 72–82 / 18–27 / 1–3% | duur > drempel > explosiviteit |
| Fitter worden | wisselend | 75–82 / 13–20 / 3–5% | drempel > explosiviteit = duur |
KH op de lange rit volgens duur: 30–60 g/u bij 1–2,5 u, tot 60–90 g/u > 2,5 u (Jeukendrup 2014).

**4.6 PR-momenten en de 3 vermogens.** Per blok van 4 wk: 1 FTP-moment (dag 6–7 herstelweek; CP uit ritten, rampetest, 20 min × 0,95 of 10 min × 0,90) en 1 kort-PR-moment (week 1 erna; duren per fase). Records uit gewone ritten tellen ook. Drempel = eFTP · Explosiviteit = beste 15 s / 30 s / 2 min (90 d) · **Duurvermogen (indicatief)** = beste 10 min na een persoonlijke arbeidsdrempel D (75e percentiel van de eigen kJ/kg op ritten ≥ 90 min, begrensd 8–20 kJ/kg) ÷ een frisse 10-min-waarde van ≤ 4 wk oud; doel = eigen start + 2–4 procentpunten.

**4.7 Veiligheid.** Screening bij de onboarding volgens het ACSM-algoritme (Riebe 2015) + de vraag naar bètablokkers. Een poort vóór maximale en all-out trainingen: ≥ 4 wk regelmatige training + screening afgerond; tot dan rampetest of CP uit ritten. Stopsignalen in elke poging. Sprints en staande starts alleen binnen of op afgesloten terrein.

## 5. Wat we bewust níet vragen
Kernmetrics (NP, TSS, CTL/ATL/TSB) en het paceplan zijn gangbaar en worden getest tegen Intervals.icu.

## 6. De 15 vragen
Per vraag: ons voorstel (zie §4), het label ([C] consensus · [P] praktijk / beperkt bewijs · [H] eigen keuze), en wat we van je willen weten.

1. **Model per segment (§4.3).** Piramidaal voor alle segmenten met relatief meer midden bij weinig uren, en polariserend voor het segment Atleet in Opbouw en Specifiek. Zou je voor 3–6 u/week eerder drempelgericht, piramidaal of polariserend kiezen? Zijn de tijdbanden redelijk voor 35–60-jarigen? [P]/[H]
2. **Zone-anker en grenzen (§4.1).** eFTP = 0,96 × CP; laag < 75%, midden 75–100%, hoog > 100% FTP. Waar leg jij de grenzen laag/midden en midden/hoog voor recreanten, en is CP (2-parameter, 3–20 min) een goed anker? [P]/[H]
3. **Telwijze (§4.1).** Hoe tel je tijd in zone uit buitenritten (afvlakking, korte pieken) en wat doe je zonder vermogen (HR-vertraging bij korte intervallen, bètablokkers)? Is per sessie + sessie-RPE de juiste fallback? Zijn de plafonds hoog ≤ 10% en midden ≤ 35% zinvol? [H]
4. **Stevige dagen (§4.2).** Hoeveel stevige dagen per week zijn aanvaardbaar bij 3–4 sessies voor 45–60-jarigen? Telt een lange rit met een sweetspotblok terecht als stevige dag? [H]
5. **VO2 vanaf week 1 (§4.4).** Basis min(12 min, 4%) in C5+, Opbouw min(20 min, 6%). Te veel, te weinig, of liever neuromusculair (sprints) in de basis? Ontbreekt een format (wij voegden 4×8 min toe na Seiler et al. 2013)? [P]/[H]
6. **Duurvermogen meten (§4.6).** Is een persoonlijke kJ/kg-drempel + 10 min max + frisse referentie ≤ 4 wk een bruikbare indicator voor recreanten? Verkies je een vaste tijd, de arbeid boven CP, gepaarde metingen binnen één rit, of iets anders? Welke duur (5, 10, 12, 20 min)? [H]
7. **Duurvermogen trainen en voeding.** Bij 3–6 u/week is de lange rit (2–3 u) het hoofdinstrument, met een doelblok op het einde en KH volgens duur. Is er betere evidentie of een betere aanpak? Is "darmtraining" (tot 90 g/u) alleen voor doelen > 4 u een goede grens? [P]/[H]
8. **FTP-moment (§4.6).** Dag 6–7 van de herstelweek of dag 1–3 van het volgende blok? En welk testtype verkies je per segment (CP uit ritten, rampetest × 0,75, 20 min × 0,95, 10 min × 0,90)? [P]/[H]
9. **Herstelritme en herstelweek (§4.4).** 3:1 default, 2:1 als voorstel bij herhaalde lage frisheid, niet op leeftijd. Herstelweek −40% met 1–2 korte prikkels. Zou jij leeftijd toch als trigger nemen? [P]/[H]
10. **Veiligheid (§4.7).** Volstaat de ACSM-screening + een poort van 4 weken vóór maximale en all-out inspanningen bij 40–60-jarigen die zelden maximaal rijden? Welke uitsluitingen, stopsignalen of extra voorwaarden zou je toevoegen? [C]/[H]
11. **Doelcategorieën (§4.5).** Volstaan 4 categorieën met een duur-modifier? Klopt de toewijzing (lange cols = ≥ 1 klim ≥ 45 min of ≥ 2 ≥ 30 min; korte hellingen = ≥ 60% van de klimtijd in klimmen < 5 min) en de volgorde van de vermogens? [P]/[H]
12. **Gran fondo met weinig uren.** Is een doel van 5–10 u (Marmotte, Ötztaler) verantwoord voor te bereiden met lange ritten van 2–3 u en 2–3 lange-ritmomenten van 90–120 km? Waar ligt de grens om "niet haalbaar" te zeggen? [H]
13. **Doelwaarden.** eFTP-winst per 12–16 wk: Starter +6–10% · Recreant +4–7% · Gedreven +3–6% · Gevorderd +2–4% · Atleet +1–3%. Realistisch? [H]
14. **Wat ontbreekt.** Krachttraining of botbelasting voor wielrennende masters, en aanpassingen voor vrouwen (o.a. perimenopauze): moet een eerste versie daar iets mee, of is "buiten scope + verwijzing" aanvaardbaar? [H]
15. **Workoutbibliotheek (spec §6, 40 trainingen) en jouw prioriteit.** Mist er iets essentieels, staat er iets in dat je zou schrappen? En als je één regel van ETM v3 mocht veranderen, welke? [H]

## 7. Ruimte voor andere opmerkingen
(vrij)

## 8. Bijlagen
- Spec: `docs/specs/methodology-v3.md` (vooral §1–§5, §7 "Afwijkingen" en §8 "Veiligheid")
- Research met bronnen en labels: `docs/research/07_methodiek_v3.md` (§9 bronnenlijst)
- AI-review en hoe we ze verwerkten: `docs/research/07c_ai-review_fysioloog.md`
- Huidig kader (v2.1): `.claude/skills/eddy-training/references/kader.md`
