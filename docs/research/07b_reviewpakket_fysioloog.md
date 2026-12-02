# Reviewpakket voor een inspanningsfysioloog: Eddy Training Methodology v3

> **Voor:** een onafhankelijke inspanningsfysioloog (extern adviseur).
> **Van:** Gertjan (productowner Eddy) · opgesteld met hulp van Claude (AI) · 02/12/2026.
> **Leestijd:** ± 2 uur. 30 min dit pakket · 60 min de spec `docs/specs/methodology-v3.md` (§2–§5 zijn de kern) · 30 min de research `docs/research/07_methodiek_v3.md` (alleen §1–§5 en §7) en het beantwoorden van de vragen.
> **Wat we vragen:** een kritisch oordeel op **15 concrete vragen** (§6). Per vraag: *akkoord* / *aanpassen (hoe)* / *verwerpen (waarom)*, en als je wil een bron. Andere opmerkingen zijn welkom in §7.
> **Belangrijk:** het voorstel werd al nagelezen door een AI-reviewer in de rol van fysioloog (`07c_ai-review_fysioloog.md`). Dat is **geen vervanging** van jouw review; daarom dit pakket.
> Afspraken over vergoeding, vertrouwelijkheid en vermelding: met Gertjan.

---

## 1. Eddy in 1 minuut
- **Wat:** een trainingsapp voor **recreatieve wielertoeristen** ("de drukke renner"): midweek 1–2 korte sessies (45–75 min, vaak op de rollen), in het weekend één lange rit (≤ 70 km, 2–3 u). Doelen: Belgische cyclo's (Ronde, Omloop) en Europese gran fondo's (Marmotte, Étape).
- **Hoe:** de renner kiest elke dag **hoeveel tijd** hij heeft; Eddy stelt de training voor die dag voor, binnen een weekbudget aan trainingspunten (TSS) en een gewenste samenstelling. Alles wordt **deterministisch** berekend (regels en formules); een taalmodel rekent nooit.
- **Data:** vermogen (FTP-gebaseerd, Coggan-zones), hartslag als fallback; CTL/ATL/TSB (42 d / 7 d) als belastingsmodel.
- **Geen medisch advies.** Er komt een gezondheidsdisclaimer bij de onboarding.

## 2. Wie de gebruikers zijn (segmenten, intern)
| Segment | Uren/week | CTL (indicatief) | Aandeel in de doelgroep |
|---|---|---|---|
| Starter | < 3 | < 25 | klein |
| Recreant | 3–6 | 25–45 | **kern** |
| Gedreven | 6–10 | 45–70 | **kern** |
| Gevorderd | 10–15 | 70–100 | klein |
| Atleet | 15–25 | > 100 | rand |
Leeftijd: verwacht vooral 35–60 jaar. Drie ambitieprofielen: Onderhouden · Beter worden (FTP) · Beter dan ooit (FTP + duurvermogen). De opbouwsnelheid (CTL/week) hangt af van segment × ambitie (2–3 CTL/week voor "Beter worden" bij Recreant en Gedreven).

## 3. Wat er verandert en waarom
De huidige methode (**ETM v2.1**) is één verdeling voor iedereen: **± 70% laag / 10% midden / 20% hoog** (3-zonemodel), geteld in sessies, met "veel hoog" als kern. Gertjan stelde een methode per uren-categorie voor: weinig uren → sweetspot/drempel, meer uren → piramidaal, veel uren → polariserend, plus duurvermogen als aparte eigenschap, 3:1 (2:1 bij 40+ of stress) en ± 20% VO2max vanaf de start.

Onze literatuurscan (alleen peer-reviewed en handboeken) concludeert:
1. Polariserend wint niet op prestatie tegenover piramidaal; recreanten doen het mogelijk beter met piramidaal (Oliveira 2024; Rosenblat 2025). → de huidige "veel hoog" is zwak onderbouwd voor onze kern.
2. Drempelgericht trainen gaf bij recreatieve lopers gelijke winst in 17% minder tijd (Festa 2020).
3. Duurvermogen is een eigen determinant (Maunder 2021; Jones 2024), maar er is geen interventiestudie over hoe je het bij recreanten traint.
4. 20% van de tijd in VO2 is te veel; 1 korte prikkel per week vanaf de start is verdedigbaar.
5. 3:1 vs 2:1 is niet vergeleken; leeftijd alleen is te zwak als regel.

## 4. Het voorstel ETM v3 in tabellen (uit de spec)
**4.1 Begrippen.** Laag < ± 75–80% FTP · **midden** ± 76–105% FTP (tempo, sweetspot, **drempel**) · hoog > ± 105% FTP. Een **stevige dag** = een midden- of hoog-sleutelsessie, een PR-moment, een lange rit met een doelblok, of een stevige woon-werkrit. Max 2 stevige dagen op rij, max 3 per week (Atleet 4). We **plannen in sessies** en **meten en begrenzen in tijd**: hoog ≤ 10% en midden ≤ 35% van de weektijd.

**4.2 Per segment (ambitie "Beter worden", fase Opbouw)**
| Segment | Model | Sleutelsessies/wk | Tijd laag / midden / hoog |
|---|---|---|---|
| Starter | drempelgericht | 1 midden (+ 0–1 korte hoog) | 60–70 / 25–35 / ≤ 5% |
| Recreant | drempelgericht → piramidaal | 1 midden + 1 hoog | 65–75 / 20–30 / ≤ 7% |
| Gedreven | piramidaal, sterke midden-component | 1 midden + 1 hoog + doelblok in de lange rit | 72–80 / 15–22 / ≤ 8% |
| Gevorderd | piramidaal | 2–3 | 78–83 / 10–15 / 5–8% |
| Atleet | piramidaal → polariserend | 3 | 80–85 / 5–10 / 6–10% |

**4.3 Fasen.** Basis: 1 midden + **1 korte VO2/neuromusculaire prikkel vanaf week 1, max 10–12 min in Z5+ per week**. Opbouw: drempel + VO2 (max 15–20 min Z5+/week). Specifiek: volgens de doelcategorie. Herstelweek: −40% punten (band −30–50%), 1–2 korte prikkels, PR-moment op dag 6–7. Taper 7–14 d, −41–60% volume, intensiteit behouden. Programma's 12/16/20 wk; 3:1 default, 2:1 als voorstel bij ≥ 2× "Drukke week" in 4 wk of op vraag.

**4.4 Doelcategorieën (fase Specifiek)**
| Categorie | Kern | Lange rit | Volgorde vermogens |
|---|---|---|---|
| Korte hellingen / klassiekers | over-unders, 30/15, 1-min-herhalingen | herhaalde aanzetten in de laatste 90 min | explosiviteit = drempel > duur |
| Heuvelachtig, lang | drempel 2×20, VO2 5×4 | klimmen op 90–100% FTP in het laatste derde | drempel > duur > explosiviteit |
| Lange cols / gran fondo | sweetspot 2×20–3×30, VO2 1× per 2 wk | tempo in het laatste uur, 60–90 g KH/u | duur > drempel > explosiviteit |
| Fitter worden | wisselend | 1,5–3 u laag | drempel > explosiviteit = duur |

**4.5 PR-momenten.** Dag 6–7 herstelweek: 20- of 10-min-poging (of rampetest) · week 1 erna: 15 s / 30 s / 2 min · Basis: 15 s / 30 s / 5 min · Opbouw: 2 / 5 / 10 min · Specifiek: per categorie, bij lange cols een **duurvermogen-poging** (10 min max na ± 15–20 kJ/kg) · taper: geen. Altijd overslaanbaar; een nieuwe FTP wordt voorgesteld, niet opgelegd. Records uit gewone ritten tellen ook.

**4.6 De 3 vermogens.** Drempel = eFTP uit het CP-model (beste 3–20 min, 90 d). **Duurvermogen = beste 10 min na ≥ D kJ/kg ÷ beste 10 min fris**, D = 10 / 15 / 20 kJ/kg volgens de doelcategorie. Explosiviteit = beste 15 s / 30 s / 2 min (90 d).

## 5. Wat we bewust níet vragen
Kernmetrics (NP, TSS, CTL/ATL/TSB), het paceplan en de taperprincipes zijn gangbaar en worden getest tegen Intervals.icu. Kracht, voeding (buiten KH op de lange rit), hitte en hoogte vallen buiten deze versie.

## 6. De 15 vragen
Per vraag: ons voorstel, het label ([C] consensus · [P] praktijk / beperkt bewijs · [H] eigen keuze), en wat we van je willen weten.

1. **Verdeling per segment (§4.2).** Zijn de tijdbanden laag/midden/hoog per segment redelijk voor recreatieve fietsers van 35–60? Zou je voor Recreant (3–6 u) eerder drempelgericht of piramidaal kiezen? [H]
2. **Drempel = midden, en "stevige dag" (§4.1).** Akkoord dat drempelsessies (95–105% FTP) als midden tellen en dat midden-sessies meetellen voor "max 2 stevige dagen op rij, max 3 per week"? Te streng of te los? [H]
3. **Telwijze en guardrails.** Plannen in sessie-doelzones, meten in tijd-in-zone, met hoog ≤ 10% en midden ≤ 35% van de weektijd als harde grenzen. Zijn die plafonds zinvol voor deze doelgroep, en ontbreekt er een grens? [H]
4. **VO2 vanaf week 1 (§4.3).** Max 10–12 min in Z5+ per week in de basisfase (bv. 2×8×30/15 s), 15–20 min in de opbouw. Te veel, te weinig, of liever neuromusculair (sprints) in de basis? [P]/[H]
5. **Duurvermogen trainen.** Bij 3–6 u/week is de lange rit (2–3 u) het hoofdinstrument, met een doelblok (sweetspot) op het einde en KH-inname. Is er betere evidentie of een betere aanpak voor renners met weinig uren? [H]
6. **Duurvermogen meten (§4.6).** Beste 10 min na 10/15/20 kJ/kg gedeeld door de beste 10 min fris, uit veldritten. Is 10 min een goede duur (literatuur: 5 min ongevoelig, 20 min gevoelig bij amateurs)? Zijn kJ/kg-drempels zinvol, of verkies je een vaste tijd of de arbeid boven CP? Hoe ga je om met de ruis van veldritten? [H]
7. **Herstelritme.** 3:1 als default; 2:1 als voorstel na ≥ 2× "Drukke week" in 4 weken of op vraag, niet automatisch op leeftijd. Zou jij leeftijd (bv. 50+) toch als trigger nemen? [P]/[H]
8. **Timing FTP-poging.** Dag 6–7 van de herstelweek (de nieuwe FTP stuurt meteen het volgende blok) of dag 1–3 van het volgende blok? En verkies je voor deze doelgroep een 20-min-test (× 0,95), een 10-min-test, een rampetest of een CP-schatting uit gewone ritten? [P]
9. **Herstelweek.** −40% punten (band −30–50%), frequentie behouden, 1–2 korte prikkels (opener of korte PR's). Akkoord? [P]
10. **PR-momenten en veiligheid.** 1–2 per blok, met korte maximale inspanningen (15 s, 30 s) ook in de basis. Zie je risico's (blessures, cardiaal) bij 40–60-jarigen die zelden maximaal rijden, en welke voorwaarden zou je stellen? [H]
11. **Doelcategorieën (§4.4).** Volstaan 4 categorieën? Klopt de volgorde van de vermogens per categorie, en de toewijzingsregel (spec §3: ≥ 2 klimmen > 20 min → lange cols, enz.)? [P]/[H]
12. **Doelwaarden.** Drempel +4–8% in een programma van 12–16 weken, duurvermogen-behoud ≥ 90–95% volgens de categorie. Realistisch voor recreanten, of te optimistisch/pessimistisch? [H]
13. **Programma's en taper.** 12 wk = Basis 4 · Opbouw 4 · Specifiek 3 · Taper 1; 16 en 20 wk met extra blokken (spec §2.4). Taper 7 d bij doelen < 3 u, 10–14 d bij ≥ 5 u of cols. Akkoord? [P]/[H]
14. **Workoutbibliotheek (spec §6, 40 trainingen).** Mist er iets essentieels voor deze doelgroep, staat er iets in dat je zou schrappen (te riskant, te weinig effect), en klopt de verdeling (o.a. 6 VO2, 5 kort & explosief)? [H]
15. **Wat zou jij als eerste veranderen?** Als je één regel in ETM v3 mocht schrappen of toevoegen, welke, en waarom?

## 7. Ruimte voor andere opmerkingen
(vrij)

## 8. Bijlagen
- Spec: `docs/specs/methodology-v3.md` (vooral §2–§5 en §7 "Afwijkingen")
- Research met bronnen en labels: `docs/research/07_methodiek_v3.md` (§9 bronnenlijst)
- AI-review en hoe we ze verwerkten: `docs/research/07c_ai-review_fysioloog.md`
- Huidig kader (v2.1): `.claude/skills/eddy-training/references/kader.md`
