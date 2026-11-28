# Budget-engine

## 5bis. Budget-engine (volume + samenstelling) en keuzemenu
**Budget per fase.** De planner rekent achterwaarts vanaf het doel een **CTL-traject** uit (start-CTL → doel-CTL op de doeldatum, binnen de ramp rate van het ambitieprofiel). Daaruit volgt per dag een *verwacht* TSS-niveau. Het budget is de som daarvan over de vensters:

| Venster | Wat | Tolerantie (default, configureerbaar) | Label |
|---|---|---|---|
| Voortschrijdend 7 d | Volume (TSS) | ±20% (doelgroep "drukke renner") | [H] |
| Voortschrijdend 28 d | Volume (TSS) | ±12% | [H] |
| 7 d | Samenstelling: min. # sleutelsessies van het juiste type (doelprofiel + fase) | bv. base 0–1, build 2, specialiteit 2, taper 1 kort | [P] |
| 7 d | Max. # intensieve dagen (Z3 in het 3-zonemodel) | 2–3 | [P] |

**Inhaalregels (het "eerlijk"-mechanisme):**
- **I1 Inhaalplafond:** een volumetekort in het 28 d-venster wordt gespreid over max. 2–3 weken. De extra belasting per week is ≤ 50% van het tekort en de ramp rate-limiet blijft gelden. [H]
- **I2 Geen tegoed:** een volumeoverschot schuift niet door. Het verlaagt alleen het budget van de komende 2–3 dagen (vermoeidheid). [P]
- **I3 Samenstelling gaat voor volume:** als het menu moet kiezen, krijgt de openstaande sleutelsessie voorrang op extra volume, mits de check-in en de TSB het toelaten. [P]
- **I4 Gemiste sleutelsessies stapelen niet:** max. 1 sleutelsessie "overgedragen" naar het volgende 7 d-venster. De rest vervalt, met uitleg. [P]
- **I5 Taper = weinig keuze:** in de taper toont het menu 1 aanbevolen optie + rust (de sturing is belangrijker dan de vrijheid). [C] voor het taperprincipe, [H] voor de UX-keuze.

**Keuzemenu-generator (deterministisch):**
1. Een kandidatenlijst uit de workoutbibliotheek, gefilterd op de fase, de beschikbare tijd vandaag, de ETM-verdeling van de fase en de veiligheidsgrenzen (§11).
2. Per kandidaat het effect op het 7 d/28 d-volume en op de samenstelling.
3. Een score per kandidaat: dicht het de grootste budgetkloof? Past het bij de TSB en de check-in? Er is een straf voor 2 intensieve dagen op rij.
4. Selecteer max. 1 per categorie (⭐ sleutel, 🚴 duur, ⏱ kort, 😴 rust). Toon er 2–4.
5. Een uitleg-sjabloon per optie ("Kies je dit, dan staat er deze week nog 1 klimblok open").

**Te loggen:** de getoonde opties, de gekozen optie, de context (TSB, check-in, dag, beschikbare tijd). Dat is de dataset voor een later voorkeursmodel (niveau 1).
