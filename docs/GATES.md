# GATES: bron van waarheid

Alleen de gebruiker zet iets op APPROVED (via de orchestrator: "G1 APPROVED S<n>"). De agents zetten hoogstens `IN_REVIEW`.

## Gate 1-0: design-richting (eenmalig, vóór S1)
Zie eddy-ux §"design-richting" en eddy-orchestrator §6. Zonder G1-0 APPROVED start geen G1-review van S1.

| Onderdeel | Figma | G1-0 | Datum |
|---|---|---|---|
| Visuele richting + design system v0 (tokens, kerncomponenten, dark mode, trainer-modus) | | open | |

## Gate 1 (spec + design) en Gate 2 (build) per slice
| Slice | Spec | Figma | G1 | G1-datum | PR / preview | G2 | G2-datum |
|---|---|---|---|---|---|---|---|
| S1 Profiel + FIT-upload | docs/product/slices/S1.md | | DRAFT | | | – | |
| S2 Intervals-import + fitness + trainingsbasis-score | | | DRAFT | | | – | |
| S3 Power curve + eFTP + prestatie-score + insights | | | DRAFT | | | – | |
| S4 GPX-doel + klimdetectie + paceplan | | | DRAFT | | | – | |
| S5 Budget-engine + ambitie | | | DRAFT | | | – | |
| S6 Weekplan-moment + keuzemenu + adapt | | | DRAFT | | | – | |
| S7 Pogingen + FTP-voorstel | | | DRAFT | | | – | |
| S8 Export + ai-gateway + system map | | | DRAFT | | | – | |

Statussen G1: DRAFT · READY_FOR_DESIGN · IN_REVIEW · CHANGES_REQUESTED · **APPROVED**
Statussen G2: – · PR_OPEN · CHANGES_REQUESTED · **APPROVED (gemerged)**

## Gate 3 (rebuild-beslissing) per build
| Build | Tag | Dogfood-periode | G3 | Datum | Beslissing (link ADR) |
|---|---|---|---|---|---|
| 1 | build-1 | | open | | |
