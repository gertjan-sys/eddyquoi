# S<n>: <naam>
Design: n.v.t. (geen scherm) | WACHT OP FEEDBACK <figma-link of preview-URL> | APPROVED <datum> (G1)
Doel (1 zin, waarde voor de drukke renner):
Modules: ingest | metrics | planner | adapt | routes | goals | ai_gateway | api | web

## User stories
- Als <renner> wil ik … zodat …

## Regels en edge cases
Regels uit `eddy-training` (met label [C]/[P]/[H] en config-sleutel). Loop deze standaardlijst na:
geen data of weinig historiek · kapot of ongeldig bestand · ontbrekende FTP · geen powermeter (HR-modus) · rit korter/langer dan gepland · nieuwe piekwaarde · ziek of op reis · drukke week · dubbele upload · tijdzones/zomeruur · woon-werk · taper · offline · lege toestand.

## Acceptatiecriteria
Given / When / Then met concrete waarden (niet "snel" maar "< 2 s"; niet "correcte TSS" maar "TSS 87 ± 2% voor `golden/ride_01.fit`"). Inclusief negatieve paden en grenswaarden (precies op, net onder, net boven de drempel).
- AC1 Given … When … Then … · test: unit | golden | scenario | API | E2E | handmatig

## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1 | golden | tests/golden/ride_01.fit | NP 231 W ±2% | ja |
| AC2 | scenario | SC-05 (ziek via snelle actie) | alleen Herstel en Rust in het menu | ja |
| AC5 | handmatig | preview-URL op gsm | Vandaag leesbaar met 1 duim | nee |
Regressie: welke bestaande tests moeten groen blijven.

## Succes
- Leading (meteen meetbaar): …
- Lagging (na enkele weken gebruik): …
- Doelwaarde: …

## AI-niveau en kost
Per feature: 0 regel / 1 ML / 2 klein LLM / 3 groot LLM, met de reden en de geschatte €/gebruiker/maand.

## Data en events

## Doelgroep-check (`eddy-merk`)
PAST / PAST MITS / PAST NIET, met 1–3 regels uitleg.

## Aannames
Keuzes die Claude zelf maakte omdat ze niet veranderen wat er gebouwd wordt. Gertjan mag ze altijd aanpassen.
- …

## Niet in deze slice
- …

---
**Klaar voor design/plan als:** elke AC toetsbaar is (met negatieve paden en grenzen) · het testplan bestaat · de testdata benoemd is (welke FIT's, welke scenario's) · "Niet in deze slice" ingevuld is.
