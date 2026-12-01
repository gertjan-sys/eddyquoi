---
name: eddy-training
description: Trainingskennis van Eddy - Eddy Training Methodology (ETM), weekskelet van de drukke renner, metrics (NP/IF/TSS, CTL/ATL/TSB), budget-engine en keuzemenu, ambitieprofielen, taper, paceplan, adaptatieregels, pogingen, veiligheidsgrenzen en conditiescore. Gebruik bij elke spec, test of code over trainingsregels, planner, adapt, metrics of goals.
---

# Eddy-training (versie 2.1)

Dit is de fysiologische laag van Eddy: de geloofwaardigheid van het product. **Geen enkele trainingsregel komt in een spec of in code zonder een regel uit dit kader, met label.**

## Waar staat wat
Het volledige kader staat in `references/kader.md`. Lees alleen de sectie die je nodig hebt:

| Onderwerp | Sectie in `references/kader.md` |
|---|---|
| Metrics (NP/IF/TSS, CTL/ATL/TSB, CP/W′), zones | §1–2 |
| ETM-verdeling, weekskelet van de drukke renner, sessies vs tijd | §3, §3.1 |
| Periodisering | §4 |
| Doelen A/B/C, taper, herstel | §5 |
| Budget-engine, vensters, inhaalregels, keuzemenu | §5bis |
| Ambitieprofielen, segmenten, ramp per segment, haalbaarheidscheck + compensatie | §5ter |
| Doelprofiel en specificiteit | §6 |
| Paceplan | §7 |
| Adaptatieregels R1–R10 | §8 |
| Pogingen (tests) | §9 |
| Workoutbibliotheek, categorieën, duur 10–120 min + minimumduur per type | §10 |
| Veiligheidsgrenzen (guardrails, ook voor LLM-voorstellen) | §11 |
| Relatieve conditiescore | §12 |
| Doelscore (doel-CTL op je eigen schaal) | §12bis |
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
   - max 2 intensieve dagen op rij
   - geen intensiteit < 48 u na de snelle actie "Ziek"
   - geen inhalen in de taper
   - Z3-tijd ≤ ±10% per week als guardrail
5. **Afgestemd op de doelgroep:**
   - tijd is variabele 1: elke training schaalt van 10 tot 120 min (+ "Langer…" tot 6 u)
   - trainingen zijn locatie-agnostisch; de export (Zwift, Garmin/Wahoo, Intervals.icu) is first-class
   - woon-werk wordt achteraf herkend en telt volgens de werkelijke intensiteit
   - 1 lange rit ≤ 70 km als anker
   - brede toleranties
   - snelle acties ("Drukke week", "Ziek") in plaats van een check-in
6. **Geen medisch advies.** Verwijs bij twijfel naar een arts.
7. **Golden tests:** onze metrics worden gevalideerd tegen Intervals.icu op echte FIT-bestanden, max 2% afwijking (of een verklaring in een ADR).
8. **Ontbreekt de onderbouwing:** label [H] en zet de vraag bij "Open vragen" in `STATUS.md`.
9. **Wijzig je een regel:** werk `kader.md`, het scenario en de test samen bij, en noteer het in `docs/DECISIONS.md`.

## Changelog
- 2.1 (2026-12-01): designfeedback ronde 1 (ADR-010, ADR-011). Kader §3.1 (locatie-agnostisch, export first-class, woon-werk achteraf herkend), §4 (ramp-bovengrens), §5bis (keuzemenu op de gekozen duur, check-in eruit), §5ter (3 ambitieprofielen, 5 segmenten, ramp per segment × ambitie, gedeeltelijke compensatie), §8 (R1 via snelle actie "Ziek", R2/R3 via frisheid zonder ze te tonen), §10 (categorieën, 10–120 min + minimumduur per type), §11 ("Ziek", dubbele dagen, compensatie), nieuw §12bis (doelscore). Scenario's SC-02 t.e.m. SC-15 (SC-01 bijgewerkt).
- 2.0 (2026-11-28): vervangt eddy-fysiologie. Het kader zit nu in de skill zelf (`references/kader.md`); dubbele uittreksels verwijderd.
- 1.0 (2026-11-27): eerste versie als eddy-fysiologie.
