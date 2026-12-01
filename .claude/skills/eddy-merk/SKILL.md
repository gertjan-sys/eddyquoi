---
name: eddy-merk
description: Doelgroep, merk en design van Eddy - de drukke renner, waardepropositie, toon en woordenlijst, visuele identiteit "clubmakker met lef", design system, UX-principes en de doelgroep-check. Gebruik bij elke spec, elk scherm, elke Figma-frame, elke tekst in de app en alles wat naar buiten gaat.
---

# Eddy-merk (versie 2.1)

Eddy is er voor **de drukke, gedreven renner**: werkt hard, heeft een volle agenda, rijdt midweek alleen op de hometrainer (45–75 min) en/of woon-werk, en heeft in het weekend tijd voor één lange rit (vaak ≤ 70 km). Hij wil **keuze, geen strengheid, maar wel tijdig proactief advies** om zijn week goed te plannen.

**Niet de doelgroep (voorlopig):** pro's en racers, triatleten, pure data-nerds zonder plan.

## Waar staat wat
| Onderwerp | Bestand |
|---|---|
| Doelgroep, Value Proposition Canvas, positionering, messaging house | `references/propositie.md` §1–4 |
| Tone of voice + woordenlijst (bv. TSS → kasseien, weekdoel) | `references/propositie.md` §5 |
| Claims-beleid (eerlijk marketen) | `references/propositie.md` §6 |
| Validatieplan en marketing-KPI's | `references/propositie.md` §7–8 |
| UX-principes, visuele identiteit, design system, werkwijze (code-first S0, Figma voor feedback), screenshot-lus, review-checklist | `references/design.md` |

## Doelgroep-check (bij elke spec, elk design en alle teksten)
- [ ] **Tijd:** werkt dit voor elke duur van 10 tot 120 min (midweek typisch 45–75 min) en 1 lange rit van ≤ 70 km?
- [ ] **Keuze:** verhoogt dit de keuzevrijheid, of legt het een verplichting op?
- [ ] **Niet streng:** voelt een gemiste of drukke dag hier als "normaal"? Geen schuld-taal, geen streaks?
- [ ] **Proactief:** helpt dit de gebruiker zijn week vooruit te plannen (weekplan-moment, tijdig seintje)? Is het aantal nudges beperkt (max 2–3 per week)?
- [ ] **Export first-class:** kan elke training naar Zwift, Garmin/Wahoo of (via Intervals.icu) rechtstreeks naar het toestel? Geen binnen/buiten-varianten.
- [ ] **Begrijpelijk:** mensentaal volgens de woordenlijst. Diepte zit één tik verder.
- [ ] **Boodschap:** ondersteunt dit minstens één pijler van het messaging house? Zo niet, waarom bouwen we het?
- [ ] **Eerlijk:** zijn de claims gedekt (label [C]/[P] voor "wetenschappelijk"; de ETM = eigen methode [H])?

Uitkomst: **PAST / PAST MITS / PAST NIET**, met een voorstel. Een feature die geen pijler dient of de doelgroep belast, is **scope creep**: stel voor om ze naar de backlog in `docs/PRODUCT.md` te verplaatsen.

## Tone of voice (samengevat)
- Zoals een goede clubmakker-coach: warm, direct, nuchter, licht humoristisch, Vlaams-vriendelijk.
- **Wel:** "staat nog open", "past vandaag", "kan je", concreet ("65 km, de laatste 2 klimmen op tempo").
- **Niet:** "gemist", "gefaald", "je moet", "achterstand", jargon zonder uitleg, overdreven beloftes.

## Principes
1. **De doelgroep wint van features:** liever minder en relevanter.
2. **Valideer vroeg en goedkoop:** gesprekken, een landingspagina, de wachtlijst.
3. **Eerlijk marketen:** geen verzonnen reviews of testimonials, geen resultaatgaranties, concurrenten feitelijk benoemen zonder hun merk of look te kopiëren.
4. **De naam "Eddy":** vóór publiek gebruik een merk- en domeincheck (sterke associatie met een bekend wielermerk/persoon). Dit is geen juridisch advies.
5. **Opvallend maar moeiteloos:** volgorde duidelijk > snel > toegankelijk > onderscheidend (zie `references/design.md`).

## Changelog
- 2.1 (2026-12-01): designfeedback ronde 1 (ADR-010, ADR-012). Woordenlijst: "kasseien" (TSS) en "weekdoel" (vervangt "bereik"), doelscore, Rust, workoutcategorieën. UX-principe 1 (duurslider + aanbevolen training + alternatieven op dezelfde duur), 7 (export first-class) en 9 (trainer-modus → backlog). Componentenlijst volgens requirements r2 §7; `CheckIn` en `OptionCard` eruit. Doelgroep-check: "Export first-class".
- 2.0 (2026-11-28): bundelt eddy-marketer (1.1) en eddy-ux (1.1). Propositie en design zitten als references in de skill.
