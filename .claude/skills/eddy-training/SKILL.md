---
name: eddy-training
description: Trainingskennis van Eddy - Eddy Training Methodology v3 (ETM v3, mix per segment, fase en doelcategorie), stevige dagen, PR-momenten, de 3 vermogens, veiligheidspoort, weekskelet van de drukke renner, metrics (NP/IF/TSS, CTL/ATL/TSB), budget-engine en keuzemenu, ambitieprofielen, taper, paceplan, adaptatieregels, pogingen, veiligheidsgrenzen, screening, de 3 vermogens en de doelscore. Gebruik bij elke spec, test of code over trainingsregels, planner, adapt, metrics of goals.
---

# Eddy-training (versie 3.0)

Dit is de fysiologische laag van Eddy: de geloofwaardigheid van het product. **Geen enkele trainingsregel komt in een spec of in code zonder een regel uit dit kader, met label.**

## Waar staat wat
Het volledige kader staat in `references/kader.md`. Lees alleen de sectie die je nodig hebt:

| Onderwerp | Sectie in `references/kader.md` |
|---|---|
| Metrics (NP/IF/TSS, CTL/ATL/TSB, CP/W′) | §1 |
| Zones laag/midden/hoog, telwijze, stevige dagen | §2 |
| ETM v3: mix per segment, VO2-dosis per fase, weekskelet van de drukke renner | §3 |
| Periodisering, programma's 12/16/20 wk, herstelritme 3:1/2:1 | §4 |
| Doelen A/B/C, taper, herstel | §5 |
| Budget-engine, vensters, inhaalregels, keuzemenu | §5bis |
| Ambitieprofielen, segmenten, ramp per segment, haalbaarheidscheck + compensatie | §5ter |
| Doelprofiel, doelcategorieën, haalbaarheid van lange doelen | §6 |
| Paceplan, voeding volgens ritduur | §7 |
| Adaptatieregels R1–R10 | §8 |
| PR-momenten, FTP-types, eFTP-betrouwbaarheid | §9 |
| Workoutbibliotheek (40), categorieën, duur 10–120 min + minimumduur per type | §10 |
| Veiligheidsgrenzen (guardrails, ook voor LLM-voorstellen) | §11 |
| De 3 vermogens (drempel, duur, explosiviteit) en de trainingsbasis | §12 |
| Doelscore (doel-CTL op je eigen schaal) | §12bis |
| Veiligheid: screening, veiligheidspoort, HR-modus | §12ter |
| Kennisbeheer en bronnenbeleid | §13 |

Daarnaast:
- `references/scenarios.md`: Given/When/Then-scenario's. **Elk scenario wordt een test** voor `planner` of `adapt`.
- `references/bronnen.md`: toegelaten bronnen en gelabelde claims.

## Werkregels
1. **Label per claim:** [C] consensus · [P] gangbare praktijk · [H] hypothese of eigen keuze (de ETM is [H]).
2. **Parameter in config:** noem de sleutel (`planner/config.yaml`, `adapt/config.yaml`). Nooit hardcoded.
3. **Scenario per regel** in `references/scenarios.md`. Nieuwe of gewijzigde regel = nieuw of aangepast scenario = test.
4. **Veiligheid gaat voor ambitie:**
   - de ramp rate per segment × ambitie (max 8 CTL/week)
   - stevige dagen per segment (Starter en Recreant nooit 2 op rij, anderen max 2 op rij)
   - hoog ≤ 10%, midden ≤ 35/25/20% volgens de uren, midden + hoog ≤ 40% van de weektijd, en de VO2-dosis van de fase
   - geen intensiteit < 48 u na de snelle actie "Ziek"; na koorts 7 dagen geen hoog
   - geen maximale of all-out training (ook geen rampetest) vóór de veiligheidspoort
   - geen inhalen in de taper
5. **Afgestemd op de doelgroep:**
   - tijd is variabele 1: elke training schaalt van 10 tot 120 min (+ "Langer…" tot 6 u)
   - trainingen zijn locatie-agnostisch; de export (Zwift, Garmin/Wahoo, Intervals.icu) is first-class
   - woon-werk wordt achteraf herkend en telt volgens de werkelijke intensiteit
   - 1 lange rit als anker, met een duur per segment
   - brede toleranties
   - snelle acties ("Drukke week", "Ziek") in plaats van een check-in
6. **Geen medisch advies.** Verwijs bij twijfel naar een arts. De regels van §12ter worden vóór een publieke lancering beoordeeld door een externe fysioloog en sportarts (ADR-017).
7. **Golden tests:** onze metrics worden gevalideerd tegen Intervals.icu op echte FIT-bestanden, max 2% afwijking (of een verklaring in een ADR).
8. **Ontbreekt de onderbouwing:** label [H] en zet de vraag bij "Open vragen" in `STATUS.md`.
9. **Wijzig je een regel:** werk `kader.md`, het scenario en de test samen bij, en noteer het in `docs/DECISIONS.md`.

## Changelog
- 3.0 (2026-12-02): ETM v3 (ADR-017, aanvaard voor dogfooden; spec `docs/specs/methodology-v3.md` v0.4) en designronde 4 (ADR-015 D1–D2). Kader §1 (eFTP = 0,96 × CP), §2 (zones laag/midden/hoog met hoog > 100% FTP, telwijze, stevige dagen), §3 (mix per segment × fase, VO2-dosis, tijd-guardrails), §4 (12/16/20 wk, 3:1 default), §5 (taperlengte), §5bis (stevige dagen, positieve frisheidszin), §5ter (stevig per segment, compensatie, base_if per segment), §6 (doelcategorieën, haalbaarheid lange doelen), §7 (KH volgens ritduur), §8 (R1 koorts, R8, D1), §9 (PR-momenten, FTP-types), §10 (40 trainingen), §11, §12 (3 vermogens), nieuw §12ter (screening, poort, HR-modus). Scenario's SC-16 t.e.m. SC-41; SC-03, SC-05–SC-08 en SC-11 aangepast.
- 2.1 (2026-12-01): designfeedback ronde 1 (ADR-010, ADR-011). Kader §3.1 (locatie-agnostisch, export first-class, woon-werk achteraf herkend), §4 (ramp-bovengrens), §5bis (keuzemenu op de gekozen duur, check-in eruit), §5ter (3 ambitieprofielen, 5 segmenten, ramp per segment × ambitie, gedeeltelijke compensatie), §8 (R1 via snelle actie "Ziek", R2/R3 via frisheid zonder ze te tonen), §10 (categorieën, 10–120 min + minimumduur per type), §11 ("Ziek", dubbele dagen, compensatie), nieuw §12bis (doelscore). Scenario's SC-02 t.e.m. SC-15 (SC-01 bijgewerkt).
- 2.0 (2026-11-28): vervangt eddy-fysiologie. Het kader zit nu in de skill zelf (`references/kader.md`); dubbele uittreksels verwijderd.
- 1.0 (2026-11-27): eerste versie als eddy-fysiologie.
