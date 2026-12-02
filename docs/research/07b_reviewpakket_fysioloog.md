# Reviewpakket voor een inspanningsfysioloog: Eddy Training Methodology v3

> **Voor:** een onafhankelijke inspanningsfysioloog (extern adviseur).
> **Van:** Gertjan Van Attenhoven (productowner Eddy), opgesteld met hulp van een AI-assistent · 02/12/2026 · hoort bij voorstel v0.3.
> **Dit document staat op zichzelf.** Je hebt geen toegang tot onze code of andere documenten nodig. Alles wat je nodig hebt om de vragen te beantwoorden, staat hieronder.
> **Leestijd:** ± 2 uur. ± 45 min om §1–§5 te lezen, ± 75 min voor de 15 vragen (§6).
> **Wat we vragen:** per vraag een kort oordeel: *akkoord* / *aanpassen (hoe)* / *verwerpen (waarom)*, en als je wil een bron. Andere opmerkingen zijn welkom in §7.
> **Belangrijk:** het voorstel werd al twee keer nagelezen door een AI-model in de rol van fysioloog. Dat is **geen vervanging** van jouw oordeel; daarom dit pakket.
> Afspraken over vergoeding, vertrouwelijkheid en vermelding: met Gertjan.

**Labels** bij elke regel: **[C]** consensus · **[P]** gangbare praktijk of beperkt bewijs · **[H]** eigen keuze (hypothese).

---

## 1. Eddy in 1 minuut

- **Wat:** een trainingsapp voor **recreatieve wielertoeristen** ("de drukke renner"): midweek korte sessies (45–75 min, vaak op de rollen, soms woon-werk), in het weekend één lange rit. Doelen: Belgische cyclo's (Ronde van Vlaanderen-cyclo, Omloop) en Europese gran fondo's (Marmotte, Étape du Tour).
- **Hoe:** de renner kiest elke dag **hoeveel tijd** hij heeft; Eddy stelt de training voor, binnen een weekbudget aan trainingspunten (TSS) en een gewenste samenstelling. Alles wordt **deterministisch** berekend (regels en formules); een taalmodel rekent nooit.
- **Data:** vermogen (FTP-gebaseerd, Coggan-zones C1–C7), hartslag of RPE als fallback; CTL/ATL/TSB (42 d / 7 d) als belastingsmodel.
- **Geen medisch advies.** Er komt een screening bij de onboarding (§4.7).

## 2. De gebruikers (segmenten)

| Segment | Uren/week | Sessies/week | CTL (indicatief) | Aandeel |
|---|---|---|---|---|
| Starter | < 3 | 2–3 | < 25 | klein |
| Recreant | 3–6 | 3–5 | 25–45 | **kern** |
| Gedreven | 6–10 | 4–6 | 45–70 | **kern** |
| Gevorderd | 10–15 | 5–8 | 70–100 | klein |
| Atleet | 15–25 | 7–12 | > 100 | rand |

Leeftijd: verwacht vooral 35–60. Drie ambities: Onderhouden · Beter worden (FTP) · Beter dan ooit (FTP + duurvermogen). Opbouw 2–3 CTL/week bij "Beter worden" voor Recreant en Gedreven.

## 3. Wat er verandert en waarom
De huidige methode (**v2.1**) is één verdeling: **± 70% laag / 10% midden / 20% hoog, geteld in sessies** (± 1 harde sessie op 5), met hoog ≤ 10% van de tijd als grens. Drempelsessies telden als "hoog". De productowner stelde een methode per uren-categorie voor: weinig uren → sweetspot/drempel, meer uren → piramidaal, veel uren → polariserend, plus duurvermogen als aparte eigenschap, 3:1 (2:1 bij 40+ of stress) en ± 20% VO2max vanaf de start.

Wat onze literatuurscan (alleen peer-reviewed en handboeken) zegt:

1. Polariserend wint niet op prestatie tegenover piramidaal; recreanten doen het mogelijk beter met piramidaal (Oliveira et al. 2024, *Sports Med*; Rosenblat et al. 2025, *Sports Med*, subgroepanalyse). Drempelgericht heeft gemengd bewijs (Festa et al. 2020 positief; Rosenblat et al. 2019 bevoordeelt polariserend boven drempel).
2. Drempel (± 95–105% FTP) ligt grotendeels in het midden van het 3-zonemodel, maar de grens met het zware domein is individueel onscherp (Borszcz et al. 2019; Jones et al. 2019).
3. Duurvermogen (durability) is een eigen determinant (Maunder et al. 2021; Jones 2024), maar er is geen interventiestudie over hoe je het bij recreanten traint.
4. 20% van de tijd in VO2 is te veel; 1 korte prikkel per week vanaf de start is verdedigbaar (Milanović et al. 2015; Rønnestad et al. 2015).
5. 3:1 vs 2:1 is niet vergeleken in studies; leeftijd alleen is te zwak als regel.

De echte verschillen met v2.1: drempel → midden, meer midden (piramidaal), een minutengrens voor hoog, "stevige dagen" die ook midden tellen, duurvermogen als derde as, en screening.

## 4. Het voorstel (ETM v3) in tabellen
**4.1 Zones en telwijze.** Laag < 75% FTP · **midden 75–100%** (tempo, sweetspot, drempel) · **hoog > 100%** (overal dezelfde grens; de Coggan-grens van 105% gebruiken we niet om te tellen). eFTP = de geschatte FTP die Eddy uit de ritten afleidt; als ze uit het critical-power-model (CP) komt: eFTP = 0,96 × CP. We **plannen in sessies** en **meten in tijd**: gestructureerde trainingen tellen per werkinterval; vrije ritten met 30-s-afvlakking, hoog pas vanaf ≥ 60 s aaneengesloten > 100%; zonder vermogen per sessie + sessie-RPE (Foster et al. 2001). Harde grenzen: hoog ≤ 10% en midden ≤ 35% van de weektijd.

**4.2 Stevige dagen.** Een midden- of hoog-sleutelsessie, een PR-moment, een lange rit met een doelblok (≥ 20 min midden of ≥ 5 min hoog), of een vrije rit met IF ≥ 0,85 (intensiteitsfactor = genormaliseerd vermogen ÷ FTP). Max per week: Starter 2 · Recreant 2 · Gedreven 3 · Gevorderd 3 · Atleet 4, altijd ≤ sessies − 1, max 2 op rij. Een PR-moment **vervangt** een sleutelsessie, komt er nooit bij.

**4.3 Per segment (ambitie Beter worden, fase Opbouw)**

| Segment | Model | Sleutelsessies/wk | Lange rit | Tijd laag / midden / hoog |
|---|---|---|---|---|
| Starter | piramidaal, midden-accent | 1 midden (+ sprintjes in een duurrit) | 60–90 min | 65–80 / 15–30 / ≤ 4% |
| Recreant | piramidaal | 1 midden + 1 hoog | 1,5–2,5 u | 70–80 / 15–25 / ≤ 6% |
| Gedreven | piramidaal | 1 midden + 1 hoog + doelblok in de lange rit | 2–3,5 u | 75–82 / 13–20 / ≤ 5% |
| Gevorderd | piramidaal | 2–3 | 3–4 u | 78–85 / 10–16 / 3–6% |
| Atleet | piramidaal in tijd; in sessies polariserend (2 hoog + 1 midden) | 3 | 4–5 u | 82–88 / 6–12 / 4–7% |

De tijdbanden zijn afgeleid uit de geplande sessies. Voorbeeld Gedreven 8 u (480 min): sweetspot 2×20 + doelblok 2×15 + tempo-afsluiter 10 = 80 min midden (17%); VO2 5×4 = 20 min hoog (4%).

**4.4 Fasen en herstel.** VO2-dosis (alle tijd > 100% FTP) = de kleinste van minuten en % weektijd (de minutengrens geldt voor Starter, Recreant en Gedreven; Gevorderd en Atleet alleen het %): Basis min(12 min, 4%) vanaf week 1 (bv. 2×8×30/15 s of 6–8 × 10 s sprints in een duurrit) · Opbouw min(20 min, 6%) · Specifiek min(35 min, 8%). Herstelweek −40% punten (−30–50%), 1–2 korte prikkels, FTP-moment op dag 6–7. Taper: doel < 3 u 7 d · 3–5 u 7–10 d · ≥ 5 u of lange cols 10–14 d. Programma's van 12/16/20 weken (lange cols: ≥ 16 wk aanbevolen); 2–3 lange ritten van 90–120 km op week −6 tot −3. **3:1 default**; 2:1 als voorstel bij herhaalde lage frisheid ondanks een belasting volgens plan, niet op leeftijd alleen.

**4.5 Doelcategorieën (fase Specifiek, segment Gedreven).** De categorie volgt uit het klimprofiel; een verwachte duur ≥ 4 u schuift duurvermogen 1 plaats op, ≥ 6 u zet het eerst.

| Categorie | Toewijzing | Kern | Tijd laag / midden / hoog | Volgorde vermogens |
|---|---|---|---|---|
| Korte hellingen / klassiekers | ≥ 60% van de klimtijd in klimmen < 5 min | over-unders, 30/15, 1-min-herhalingen, aanzetten op het einde van de lange rit | 80–87 / 8–14 / 5–7% | explosiviteit = drempel > duur |
| Heuvelachtig | klimmen van 5–30 min, of vlak | drempel 2×20, VO2 5×4 of 4×8 | 77–83 / 13–20 / 3–5% | drempel > duur > explosiviteit |
| Lange cols / gran fondo | ≥ 1 klim ≥ 45 min of ≥ 2 klimmen ≥ 30 min | sweetspot 2×20–3×30, VO2 1× per 2 wk | 72–82 / 18–27 / 1–3% | duur > drempel > explosiviteit |
| Fitter worden | geen doel | wisselend | 75–82 / 13–20 / 3–5% | drempel > explosiviteit = duur |

Koolhydraten op de lange rit volgens duur: niets < 1 u, 30–60 g/u bij 1–2,5 u, tot 60–90 g/u > 2,5 u (Jeukendrup 2014). "Darmtraining" (opbouwen tot 90 g/u) alleen voor doelen > 4 u.

**4.6 PR-momenten en de 3 vermogens.** Per blok van 4 weken: 1 **FTP-moment** (dag 6–7 van de herstelweek) en 1 **kort-PR-moment** (week 1 na de herstelweek; duren volgens de fase). Records uit gewone ritten tellen ook.

| FTP-type | Omrekening | Default voor |
|---|---|---|
| CP uit gewone ritten (≥ 2 duren tussen 3 en 20 min, 90 d) | eFTP = 0,96 × CP | iedereen met genoeg data |
| Rampetest | 0,75 × beste 1 min | Starter, wie nooit een maximale 20 min reed |
| 20-min-poging | 0,95 × P20 | Gedreven en hoger, na ≥ 1 eerdere poging |
| 10-min-poging | 0,90 × P10 | wie geen 20 min wil |

- **Drempelvermogen** = eFTP. **Explosiviteit** = beste 15 s / 30 s / 2 min van 90 d.
- **Duurvermogen (indicatief)** = beste 10 min na een persoonlijke arbeidsdrempel D, gedeeld door een frisse 10-min-waarde van ≤ 4 weken oud. D = het 75e percentiel van de eigen kJ/kg op ritten ≥ 90 min, begrensd tussen 8 en 20 kJ/kg. Doel = eigen startwaarde + 2–4 procentpunten.
- **Doelwaarden eFTP** per programma van 12–16 wk: Starter +6–10% · Recreant +4–7% · Gedreven +3–6% · Gevorderd +2–4% · Atleet +1–3%.

**4.7 Veiligheid.** Screening bij de onboarding volgens het ACSM-algoritme (Riebe et al. 2015) + de vraag naar bètablokkers en andere hartslagbeïnvloedende medicatie. Een poort vóór maximale en all-out trainingen: ≥ 4 weken regelmatige training én een afgeronde screening; tot dan een rampetest of CP uit ritten. Stopsignalen in elke poging (pijn op de borst, hartkloppingen, ongewone kortademigheid, duizeligheid). Sprints en staande starts alleen binnen of op afgesloten terrein. In HR-modus: zones uit LTHR (Friel 2018), bètablokkers → RPE-modus.

## 5. Wat we bewust níet vragen
De kernmetrics (NP, TSS, CTL/ATL/TSB) en het paceplan zijn gangbaar en worden getest tegen Intervals.icu.

## 6. De 15 vragen
Eén vraag per nummer. Het verwijzingsnummer wijst naar §4.

1. **Model voor 3–6 u/week (§4.3).** Kies jij voor de kerngroep van 3–6 u/week piramidaal, drempelgericht of polariserend, en waarom? [P]/[H]
2. **Grens midden/hoog (§4.1).** Is 100% FTP een goede grens tussen midden en hoog voor recreanten, of leg je ze elders? [P]/[H]
3. **CP als anker (§4.1).** Is eFTP = 0,96 × CP (2-parameter-model, 3–20 min uit gewone ritten) een verdedigbare startwaarde? [H]
4. **Plafonds (§4.1).** Zijn hoog ≤ 10% en midden ≤ 35% van de weektijd zinvolle harde grenzen? [H]
5. **Stevige dagen (§4.2).** Is max 2 stevige dagen per week voor de Recreant (3–5 sessies) juist voor 45–60-jarigen, als een lange rit met een sweetspotblok ook als stevig telt? [H]
6. **VO2 vanaf week 1 (§4.4).** Is min(12 min, 4% van de weektijd) boven 100% FTP in de basisfase een goede dosis? [P]/[H]
7. **Duurvermogen meten (§4.6).** Is "beste 10 min na een persoonlijke kJ/kg-drempel ÷ frisse 10 min" een bruikbare indicator voor recreanten, of verkies je een andere maat (bv. arbeid boven CP, een andere duur)? [H]
8. **Duurvermogen trainen (§4.3–4.5).** Is bij 3–6 u/week een lange rit van 1,5–2,5 u met een doelblok op het einde het beste instrument, of ken je een betere aanpak? [P]/[H]
9. **Koolhydraten (§4.5).** Is "darmtraining" tot 90 g/u alleen voor doelen > 4 u een goede grens? [P]/[H]
10. **FTP-moment (§4.6).** Plan je de FTP-test op dag 6–7 van de herstelweek of op dag 1–3 van het volgende blok? [P]/[H]
11. **Herstelritme (§4.4).** Zou jij leeftijd toch als trigger voor 2:1 nemen, in plaats van alleen signalen van te weinig herstel? [P]/[H]
12. **Veiligheid (§4.7).** Volstaat ACSM-screening + een poort van 4 weken vóór maximale en all-out inspanningen bij 40–60-jarigen die zelden maximaal rijden? [C]/[H]
13. **Gran fondo met weinig uren (§4.4–4.5).** Bij welke combinatie van weekuren en doelduur zou jij een doel als de Marmotte "niet verantwoord haalbaar" noemen? [H]
14. **Doelwaarden (§4.6).** Zijn de eFTP-winsten per 12–16 weken realistisch per segment? [H]
15. **Wat ontbreekt (bijlage A).** Welke training of regel zou jij als eerste toevoegen, schrappen of veranderen? (Bv. krachttraining of botbelasting voor masters, aanpassingen voor vrouwen.) [H]

## 7. Ruimte voor andere opmerkingen
(vrij; bv. over de rampetest-omrekening, de doelcategorieën, de telwijze van buitenritten, of de vraag of het segment Atleet ook in tijd polariserend moet zijn: hoog > midden)

---

## Bijlage A. Workoutbibliotheek (40 trainingen)
Elke training schaalt van haar minimumduur tot 120 min en is exporteerbaar. **⚠** = alleen na de veiligheidspoort (§4.7).

| # | Naam | Categorie | Zone | Kern |
|---|---|---|---|---|
| 1 | Losrijden | Herstel | laag | C1 constant |
| 2 | Herstel met cadans | Herstel | laag | C1 + 6×30 s hoge cadans |
| 3 | Activatie | Herstel | laag | C1 + 3×10 s licht aanzetten |
| 4 | Duur constant | Duur | laag | C2 constant |
| 5 | Duur met cadansblokken | Duur | laag | C2 met 4×5 min wisselende cadans |
| 6 | Duur met sprintjes | Duur | laag | C2 + 6×8 s krachtig (niet all-out) |
| 7 | Duur met tempo-afsluiter | Duur | laag | C2, laatste 10 min C3 |
| 8 | Duur lage cadans | Duur | laag | C2 + 4×5 min 60–70 rpm |
| 9 | Lange duurrit met voeding | Lange rit | laag | C2, KH volgens duur |
| 10 | Lange rit + doelblok op het einde | Lange rit | midden | laatste uur 2×10–2×15 min sweetspot |
| 11 | Lange rit klimmen op doelvermogen | Lange rit | midden | klimmen op paceplanvermogen |
| 12 | Lange rit met herhaalde aanzetten | Lange rit | hoog | 6–10 × 1–2 min boven drempel in de laatste 90 min |
| 13 | Tempo 2×20 | Tempo/Sweetspot | midden | 2×20 min C3 |
| 14 | Sweetspot 3×10 | Tempo/Sweetspot | midden | 3×10 min 88–94% |
| 15 | Sweetspot 2×20 | Tempo/Sweetspot | midden | 2×20 min 88–94% |
| 16 | Sweetspot klim lage cadans | Tempo/Sweetspot | midden | 3×15 min 88–92% @ 60–70 rpm |
| 17 | Sweetspot piramide | Tempo/Sweetspot | midden | 10-15-10 min |
| 18 | Tempo met aanzetten | Tempo/Sweetspot | midden | 2×15 min tempo, elke 3 min 10 s stevig |
| 19 | Lange sweetspot | Tempo/Sweetspot | midden | 1×40–60 min 85–90% |
| 20 | Drempel 3×10 | Drempel | midden | 3×10 min 95–100% |
| 21 | Drempel 2×15 | Drempel | midden | 2×15 min 95–100% |
| 22 | Drempel 2×20 | Drempel | midden | 2×20 min 95–100% |
| 23 | Over-unders | Drempel | midden | 3×9 min (2 min 95% / 1 min 105%) |
| 24 | Drempel met startaanzet | Drempel | midden | 4×8 min 95–100%, elk begin 20 s stevig |
| 25 | Klimsimulatie drempel | Drempel | midden | 3×12 min 95–100% lage cadans |
| 26 | 30/15 | VO2max | hoog | 2–3 × (10–13 × 30 s / 15 s) |
| 27 | 40/20 | VO2max | hoog | 2–3 × (8 × 40 s / 20 s) |
| 28 | VO2 5×3 | VO2max | hoog | 5×3 min 110–120% |
| 29 | VO2 5×4 | VO2max | hoog | 5×4 min 106–115% |
| 30 | VO2 4×8 | VO2max | hoog | 4×8 min ± 102–105%, 2 min herstel (Seiler et al. 2013) |
| 31 | VO2 30/30 | VO2max | hoog | 2 × 10 × 30 s / 30 s |
| 32 | Sprints ⚠ | Kort & explosief | hoog | 6–8 × 10 s max, volledig herstel |
| 33 | Staande starts ⚠ | Kort & explosief | hoog | 6×15 s uit lage snelheid |
| 34 | 30 s all-out ⚠ | Kort & explosief | hoog | 4–6 × 30 s |
| 35 | 1-min-herhalingen | Kort & explosief | hoog | 8×1 min 130%, 2 min herstel |
| 36 | Hellingsimulatie | Kort & explosief | hoog | 10 × 45 s 130% met tempo-herstel |
| 37 | Korte PR's ⚠ | PR-moment | hoog | 15 s · 30 s · 2 min |
| 38 | 5-min-poging ⚠ | PR-moment | hoog | 5 min max (+ 15 s) |
| 39 | FTP-poging ⚠ | PR-moment | midden/hoog | rampetest, 20 of 10 min |
| 40 | Duurvermogen-poging ⚠ | PR-moment | hoog | duurblok in C2 tot D, dan 10 min max |

## Bijlage B. Belangrijkste bronnen
De volledige bronnenlijst (± 45 bronnen) stuurt Gertjan op vraag mee.

- Allen H, Coggan AR, McGregor S. *Training and Racing with a Power Meter*. 3rd ed. VeloPress; 2019.
- Borszcz FK, Tramontin AF, Costa VP. Is the functional threshold power interchangeable with the maximal lactate steady state in trained cyclists? *Int J Sports Physiol Perform* 2019;14(8):1029–1035.
- Festa L, Tarperi C, Skroce K, La Torre A, Schena F. Effects of different training intensity distribution in recreational runners. *Front Sports Act Living* 2020;1:70.
- Foster C, Florhaug JA, Franklin J, et al. A new approach to monitoring exercise training. *J Strength Cond Res* 2001;15(1):109–115.
- Friel J. *The Cyclist's Training Bible*. 5th ed. VeloPress; 2018.
- Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. *Sports Med* 2014;44(Suppl 1):S25–S33.
- Jones AM, Burnley M, Black MI, Poole DC, Vanhatalo A. The maximal metabolic steady state: redefining the "gold standard". *Physiol Rep* 2019;7(10):e14098.
- Jones AM. The fourth dimension: physiological resilience as an independent determinant of endurance exercise performance. *J Physiol* 2024;602(17):4113–4128.
- Maunder E, Seiler S, Mildenhall MJ, Kilding AE, Plews DJ. The importance of "durability" in the physiological profiling of endurance athletes. *Sports Med* 2021;51(8):1619–1628.
- Milanović Z, Sporiš G, Weston M. Effectiveness of high-intensity interval training (HIT) and continuous endurance training for VO2max improvements. *Sports Med* 2015;45(10):1469–1481.
- Oliveira PS, Boppre G, Fonseca H. Comparison of polarized versus other types of endurance training intensity distribution on athletes' endurance performance: a systematic review with meta-analysis. *Sports Med* 2024;54(8):2071–2083.
- Riebe D, Franklin BA, Thompson PD, et al. Updating ACSM's recommendations for exercise preparticipation health screening. *Med Sci Sports Exerc* 2015;47(11):2473–2479.
- Rønnestad BR, Hansen J, Vegge G, Tønnessen E, Slettaløkken G. Short intervals induce superior training adaptations compared with long intervals in cyclists: an effort-matched approach. *Scand J Med Sci Sports* 2015;25(2):143–151.
- Rosenblat MA, Perrotta AS, Vicenzino B. Polarized vs. threshold training intensity distribution on endurance sport performance: a systematic review and meta-analysis of randomized controlled trials. *J Strength Cond Res* 2019;33(12):3491–3500.
- Rosenblat MA, Watt JA, Arnold JI, et al. Which training intensity distribution intervention will produce the greatest improvements in maximal oxygen uptake and time-trial performance in endurance athletes? A systematic review and network meta-analysis of individual participant data. *Sports Med* 2025;55(3):655–673.
- Seiler S, Jøranson K, Olesen BV, Hetlelid KJ. Adaptations to aerobic interval training: interactive effects of exercise intensity and total work duration. *Scand J Med Sci Sports* 2013;23(1):74–83.
