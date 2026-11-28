# S0: Merk en design-richting
Design: WACHT OP FEEDBACK https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled?node-id=8-125 (pagina "S0 · ronde 2")
Doel (1 zin, waarde voor de drukke renner): één herkenbare, warme visuele taal kiezen waarin de renner binnen 3 seconden ziet wat er vandaag past, zonder schuldgevoel.
Modules: web (alleen design, geen code)

## Geschiedenis
- Ronde 1 (2026-11-28): A Kilometerbord, B Bidon, C Hoogtelijn op pagina "S0 Stijlrichtingen". Niet goed bevonden door Gertjan; blijft staan als referentie.
- Ronde 2 (2026-11-28): 3 nieuwe richtingen op basis van de principes van Gentler Streak (niet de look). Briefing: projectchat 2026-11-28.

## User stories
- Als drukke renner wil ik dat een rustdag of een drukke week normaal voelt, zodat ik de app blijf openen in plaats van me schuldig te voelen.
- Als drukke renner wil ik mijn week in één beeld zien als een band waarbinnen het goed is, zodat ik niet hoef te rekenen.
- Als Gertjan wil ik 3 duidelijk verschillende richtingen naast elkaar zien, zodat ik er één (of een mix) kan kiezen.

## Principes uit Gentler Streak (alleen principes)
1. Rust is een volwaardige, positieve keuze (😴 in het keuzemenu, nooit "gemist").
2. Status schakelt het advies: "drukke week" verandert scherm en toon.
3. Eén centrale visual die je week toont als een band (budget 7 d ±20%; binnen de band = goed).
4. Warme, speelse, gewone taal; diepte één tik verder.
5. Toegankelijkheid als basis: Dynamic Type, Reduce Motion, VoiceOver-labels.
Niet overgenomen: geen hart- of figuurmascotte die erop lijkt, geen kleuren, iconen, layout of screenshots.

## De 3 richtingen (ronde 2)
| Richting | Signatuurmotief (= de band) | Microinteractie | Signatuur | Letters (licentie) |
|---|---|---|---|---|
| A Het pad | weekweg met bermen | weg kleurt in, 250 ms | bermgroen #2F7A5B | Fredoka + Figtree (SIL OFL 1.1) |
| B De bidon | BudgetBidon = Eddy (bidon met gezicht), streepjes = band | laag klotst omhoog, 280 ms | petrol #0F7B74 | Bricolage Grotesque + Instrument Sans (SIL OFL 1.1) |
| C Het wegbord | km-bordjes met hellingsband + weekbord met meter | bordje klikt vast, 180 ms | fuchsia #C4006A | Big Shoulders Display + Atkinson Hyperlegible (SIL OFL 1.1) |

Per richting in Figma: moodboard, kleur (basis, signatuur, Z1–Z3, succes/let op/fout) met contrasttabel, typografie met licentie, motief + microinteractie, componenten `OptionCard` en `InsightCard`, 3 schermen en de review-checklist (§5) + Gentler-check.
Frames: `S0/<richting>/vandaag/default`, `S0/<richting>/vandaag/drukke-week`, `S0/<richting>/score/default` (390×844, light mode).

## Acceptatiecriteria
- AC1 Given de pagina "S0 · ronde 2" Then staan er 3 richtingen, elk met moodboard, kleur, typografie, motief, microinteractie en 3 schermen · handmatig
- AC2 Given elk Vandaag-scherm Then zijn er 3 opties (⭐ 60 min, 🚴 75 min, 😴 rust), elk met het budgeteffect in mensentaal, en één primaire knop · handmatig
- AC3 Given de toestand "drukke week" Then zakt het budget met 20%, zijn er 2 opties en een warme uitleg zonder schuldtaal · handmatig
- AC4 Given het scorescherm Then staan er ScoreDuo (prestatie + trainingsbasis) en 3 InsightCards met "+6% in 8 weken" · handmatig
- AC5 Given elk tekst/achtergrond-paar in de contrasttabel Then is het contrast ≥ 4,5:1 (berekend in Figma, alle 30 paren groen) · handmatig
- AC6 Given de zones Z1–Z3 Then dragen ze altijd een emoji en een label (kleur is nooit het enige signaal) · handmatig
- AC7 Given elk scherm Then is er precies één signatuurmoment, benoemd naast de schermen · handmatig
- AC8 Given Gertjans keuze via Figma-comments en "design goed" Then volgt een ADR "Visuele richting" in `docs/DECISIONS.md` en pas daarna design system v0 (tokens, kerncomponenten, dark + trainer-modus) · handmatig

## Testplan
| AC | Type | Testdata | Verwacht | Auto? |
|---|---|---|---|---|
| AC1–7 | handmatig | Figma "S0 · ronde 2" | checklist §5 per richting groen (Dynamic Type: te testen in S1) | nee |
| AC8 | handmatig | Figma-comments | ADR + design system v0 | nee |

## Succes
- Leading: Gertjan kiest een richting na hoogstens 2 feedbackrondes.
- Lagging: in de optionele 5-secondentest onthouden ≥ 3 van 5 renners het motief, en ≥ 4 van 5 tikken bij de first-click-test op een optie.

## AI-niveau en kost
Geen AI-feature. €0. Geen beeldgeneratie gebruikt: moodboards zijn grafische tegels.

## Data en events
Geen.

## Doelgroep-check (`eddy-merk`)
PAST: rust en "drukke week" voelen normaal (geen schuldtaal, geen streaks), elke optie toont de duur en het budgeteffect, indoor blijft mogelijk (sleutelsessie "kan op de hometrainer"), diepte zit achter "Waarom? ›".

## Aannames
- Alle schermen gebruiken dezelfde voorbeelddata: zaterdag, 210 van ~300 trainingspunten (70%), drukke week = ~240 (−20%), prestatie 72 (+6% in 8 weken), trainingsbasis 58.
- "Binnen de band" = 80–120% van het weekbudget; in een drukke week schuift de band mee naar 64–96% van het oude budget, waardoor 210 punten al binnen de band vallen.
- Emoji's (⭐ 🚴 😴 ⏱ ☕) zijn systeem-emoji; in code komen ze uit het platform, met een tekstlabel ernaast.
- Tabulaire cijfers via `font-feature-settings: "tnum"`; per font controleren in S1.
- Dynamic Type is ontworpen (auto-layout), niet getest; testen op 200% in S1.
- Kleuren en letters staan nog als vaste waarden; Figma-variabelen komen in design system v0, na de keuze.
- Het Eddy-figuurtje in B is een eigen ontwerp (bidon met ogen en glimlach), geen hart en geen dier.

## Niet in deze slice
- Code of Tailwind-tokens (komt bij S1).
- Dark mode en trainer-modus (pas voor de gekozen richting, in design system v0).
- Logo en naamcheck "Eddy".
- De doelgroeptest zelf (optioneel, Gertjan beslist).
