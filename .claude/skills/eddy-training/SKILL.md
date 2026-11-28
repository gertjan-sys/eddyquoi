---
name: eddy-training
description: Trainingskennis van Eddy - Eddy Training Methodology (ETM), weekskelet van de drukke renner, metrics (NP/IF/TSS, CTL/ATL/TSB), budget-engine en keuzemenu, ambitieprofielen, taper, paceplan, adaptatieregels, pogingen, veiligheidsgrenzen en conditiescore. Gebruik bij elke spec, test of code over trainingsregels, planner, adapt, metrics of goals.
---

# Eddy-training (versie 2.0)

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
| Ambitieprofielen + haalbaarheidscheck | §5ter |
| Doelprofiel en specificiteit | §6 |
| Paceplan | §7 |
| Adaptatieregels R1–R10 | §8 |
| Pogingen (tests) | §9 |
| Workoutbibliotheek | §10 |
| Veiligheidsgrenzen (guardrails, ook voor LLM-voorstellen) | §11 |
| Relatieve conditiescore | §12 |
| Kennisbeheer en bronnenbeleid | §13 |

Daarnaast:
- `references/scenarios.md`: Given/When/Then-scenario's. **Elk scenario wordt een test** voor `planner` of `adapt`.
- `references/bronnen.md`: toegelaten bronnen en gelabelde claims.

## Werkregels
1. **Label per claim:** [C] consensus · [P] gangbare praktijk · [H] hypothese of eigen keuze (de ETM is [H]).
2. **Parameter in config:** noem de sleutel (`planner/config.yaml`, `adapt/config.yaml`). Nooit hardcoded.
3. **Scenario per regel** in `references/scenarios.md`. Nieuwe of gewijzigde regel = nieuw of aangepast scenario = test.
4. **Veiligheid gaat voor ambitie:**
   - de ramp rate per ambitieprofiel
   - max 2 intensieve dagen op rij
   - geen intensiteit < 48 u na "ziek"
   - geen inhalen in de taper
   - Z3-tijd ≤ ±10% per week als guardrail
5. **Afgestemd op de doelgroep:**
   - hometrainer midweek (45/60/75 min)
   - woon-werk = Z1-volume
   - 1 lange rit ≤ 70 km als anker
   - brede toleranties
   - een "drukke week"-knop
6. **Geen medisch advies.** Verwijs bij twijfel naar een arts.
7. **Golden tests:** onze metrics worden gevalideerd tegen Intervals.icu op echte FIT-bestanden, max 2% afwijking (of een verklaring in een ADR).
8. **Ontbreekt de onderbouwing:** label [H] en zet de vraag bij "Open vragen" in `STATUS.md`.
9. **Wijzig je een regel:** werk `kader.md`, het scenario en de test samen bij, en noteer het in `docs/DECISIONS.md`.

## Changelog
- 2.0 (2026-11-28): vervangt eddy-fysiologie. Het kader zit nu in de skill zelf (`references/kader.md`); dubbele uittreksels verwijderd.
- 1.0 (2026-11-27): eerste versie als eddy-fysiologie.
