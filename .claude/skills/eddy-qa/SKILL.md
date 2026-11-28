---
name: eddy-qa
description: Kwaliteit voor Eddy: toetsbare acceptatiecriteria (samen met product), testplan, Definition of Ready/Done, test-first, bewijs per AC, regressie en bug/frictie-formaat. Gebruikt door PM-agent én Build-agent.
---

# Eddy-qa (versie 1.0)

QA zit **vooraan in het proces**, niet alleen achteraan. Deze skill wordt door twee agents gebruikt:

| Wie | Wanneer | Jouw taak |
|---|---|---|
| **PM-agent** | Stap 2: specificeren | De AC's toetsbaar maken + het testplan schrijven + de Definition of Ready bewaken |
| **Build-agent** | Stap 3: bouwen | Eerst de tests schrijven, dan bouwen. Het bewijs per AC leveren + de Definition of Done bewaken + de review vóór een PR |

## 1. AC's samen met product (stap 2)
Product levert een eerste versie. Jij:
1. Herschrijft elke AC als **Given / When / Then**, met concrete waarden. Dus niet "snel", maar "< 2 s"; niet "correcte TSS", maar "TSS 87 ± 2% voor `golden/ride_01.fit`".
2. Voegt **negatieve paden** toe. Vaste lijst:
   - geen data
   - een kapot of ongeldig bestand
   - geen powermeter
   - een dubbele upload
   - een ontbrekende FTP
   - tijdzone of zomeruur
   - offline
   - een lege toestand
3. Voegt **grenswaarden** toe: precies op de drempel, net eronder, net erboven (bv. 50% van de doel-TSS bij regel R4, TSB = −30).
4. Markeert per AC **hoe** het getest wordt: unit · golden (referentie-FIT) · scenario (fysiologie) · API · E2E · handmatig.
5. Stelt vragen terug aan product als een AC niet toetsbaar te maken is. Niet zelf de scope veranderen.

**Definition of Ready** (vóór design en G1):
- [ ] Elke AC is toetsbaar
- [ ] De negatieve paden en grenzen staan erin
- [ ] Het testplan bestaat
- [ ] De testdata is benoemd (welke FIT's, welke scenario's)
- [ ] "Niet in deze slice" is ingevuld

## 2. Testplan (in de slice-spec)
```markdown
## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1 | golden | tests/golden/ride_01.fit | NP 231 W ±2% | ja |
| AC2 | scenario | SC-03 (slechte check-in) | sleutelsessie niet in menu | ja |
| AC5 | handmatig | preview-URL op gsm | keuzemenu leesbaar met 1 duim | nee (gebruiker, 5 min) |
Regressie: welke bestaande tests moeten groen blijven
```

## 3. Bouwen en bewijzen (stap 3)
- **Test-first** voor domeinlogica (`metrics`, `planner`, `adapt`, `routes`): eerst falende tests, dan de code.
- **Golden tests:** echte FIT-bestanden met de waarden van Intervals.icu als referentie. Max 2% afwijking, of een verklaring in een ADR.
- **Scenario-tests:** elke regel in `docs/product/scenarios.md` heeft een test.
- **Bewijstabel** in de PR-beschrijving:
  ```markdown
  | AC | Test (pad::naam) | Resultaat |
  |---|---|---|
  | AC1 | backend/tests/golden/test_np.py::test_ride_01 | ✅ |
  ```
- **Definition of Done:**
  - [ ] Alle AC's ✅ met bewijs
  - [ ] CI groen
  - [ ] Geen nieuwe lint-fouten
  - [ ] De regressie is groen
  - [ ] De review van de modulegrenzen en kosten is OK
  - [ ] Er is een preview-URL voor de gebruiker
  - [ ] De handmatige check staat in de PR beschreven
  - [ ] `STATUS.md` en `GATES.md` zijn bijgewerkt

## 4. Bugs en frictie
- **Bug** (GitHub Issue, template `bug`): stappen · verwacht · werkelijk · bestand/data · ernst (1 blokkerend / 2 belangrijk / 3 klein).
- **Frictie** (template `frictie`, ook vanaf de gsm): scherm/flow · wat schuurde · ernst. Clusteren gebeurt in stap 4 (product).
- Elke opgeloste bug krijgt een regressietest.

## Research (voor `eddy-skillverbetering`)
**Whitelist:**
- erkende testmethodes en -terminologie (bv. ISTQB-syllabi)
- officiële documentatie van pytest, Playwright, Testing Library en GitHub Actions
- literatuur over specification by example en BDD

## Changelog
- 1.0 (2026-11-27): eerste versie.
