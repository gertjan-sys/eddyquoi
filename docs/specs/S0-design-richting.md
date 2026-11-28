# S0: Merk en design-richting
Design: WACHT OP FEEDBACK https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled?node-id=0-1 (pagina "S0 Stijlrichtingen")
Doel (1 zin, waarde voor de drukke renner): één herkenbare, rustige visuele taal kiezen waarin de renner binnen 3 seconden ziet wat er vandaag past.
Modules: web (alleen design, geen code)

## User stories
- Als drukke renner wil ik Eddy herkennen zonder logo, zodat de app voelt als een clubmakker en niet als nog een fitnessapp.
- Als Gertjan wil ik 3 duidelijk verschillende richtingen naast elkaar zien, zodat ik er één (of een mix) kan kiezen.

## Wat er in Figma staat (per richting)
Volgens `eddy-merk` → `references/design.md` §4: moodboard, kleur (basis, kaart, inkt, signatuur + intensiteitsschaal Z1–Z4), typografie, 1 signatuurmotief, en 2 voorbeeldschermen:
`S0/<richting>/Vandaag/standaard` (keuzemenu) en `S0/<richting>/Analyse/standaard` (score + 3 insights). Plus de bouwstenen `OptionCard` en `InsightCard` als component.

| Richting | Motief | Signatuurkleur | Letters |
|---|---|---|---|
| A Kilometerbord | km-bordje van een col | signaaloranje #FF4F1A | Barlow Condensed + Barlow |
| B Bidon | bidon als budget | ultramarijn #3D3BF3 | Bricolage Grotesque + DM Sans |
| C Hoogtelijn | hoogteprofiel als handtekening | framboos #FF3D6E | Fraunces + Space Grotesk |

## Acceptatiecriteria
- AC1 Given het Figma-bestand When Gertjan de pagina "S0 Stijlrichtingen" opent Then ziet hij 3 richtingen, elk met moodboard, kleur, typografie, motief en de 2 schermen · handmatig
- AC2 Given elk Vandaag-scherm Then is er precies één primaire knop en bereik je de kernactie (training kiezen) in ≤ 2 tikken · handmatig
- AC3 Given elk scherm Then zit er precies één signatuurmoment op (regel van één) · handmatig
- AC4 Given de intensiteitsschaal Then verschillen de 4 zones in lichtheid en dragen ze altijd een label (kleur is nooit het enige signaal) · handmatig
- AC5 Given alle teksten Then volgen ze de toon en woordenlijst (geen "gemist", "je moet"; "trainingsbasis", "frisheid") · handmatig
- AC6 Given Gertjans keuze via Figma-comments Then volgt een ADR "Visuele richting" in `docs/DECISIONS.md` en design system v0 (tokens, kerncomponenten, dark mode, trainer-modus) · handmatig

## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1–5 | handmatig | Figma-pagina "S0 Stijlrichtingen" | review-checklist `design.md` §5 groen | nee |
| AC6 | handmatig | Figma-comments | ADR + design system v0 | nee |

## Succes
- Leading: Gertjan kiest een richting na hoogstens 2 feedbackrondes.
- Lagging: in de optionele 5-secondentest onthouden ≥ 3 van 5 renners het motief.

## AI-niveau en kost
Geen AI-feature. €0.

## Data en events
Geen.

## Doelgroep-check (`eddy-merk`)
PAST: alle drie de richtingen tonen keuze (4 opties met duur en budgeteffect), positieve taal ("staat nog open") en indoor als volwaardige optie.

## Aannames
- De voorbeeldschermen gebruiken dezelfde voorbeelddata (zaterdag, week 48, 3 van 5 blokken, prestatie 72, trainingsbasis 58), zodat alleen de stijl verschilt.
- Het moodboard is opgebouwd uit grafische tegels (vormen, kleur, letters) in plaats van foto's: geen stockfoto's van pro-renners en geen kosten voor beeldgeneratie.
- Kleuren en letters staan nog als vaste waarden in de verkenning; Figma-variabelen (tokens) komen pas in design system v0, na de keuze.
- Het doel in richting C heet generiek "Ardennen-cyclo, 110 km": geen bestaand evenement of merk.
- Dark mode en trainer-modus worden pas uitgewerkt voor de gekozen richting.

## Niet in deze slice
- Code of Tailwind-tokens (komt bij S1).
- Logo en naamcheck "Eddy".
- De doelgroeptest zelf (optioneel, Gertjan beslist).
