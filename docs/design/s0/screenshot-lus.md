# S0 screenshot-lus (eddy-merk → references/design.md §5)

Playwright, 390 × 844, light én dark, per richting 3 toestanden: Vandaag, Vandaag drukke week, Score. Laatste ronde: `screenshots/<richting>-<toestand>-<light|dark>.png` (18 beelden).

## Ronde 1 (volledige pagina)
Beoordeeld tegen de checklist §5. Wat beter moest:
1. **Snel:** de primaire knop stond onder de vouw (op 390 × 844 pas na scrollen). Kernactie ≤ 2 tikken, maar de knop was niet zichtbaar.
2. **Duidelijk:** "Waarom dit voorstel? ›" stond tussen de knop en de tabbalk en duwde de knop omhoog.
3. **Consistent / dark:** in A dark viel de berm (de band) weg tegen de kaart (`color.signature-soft` dark te donker).

## Ronde 2
Aanpassingen: de knop staat nu vast boven de tabbalk (sticky), "Waarom dit voorstel?" staat onder de opties, de weekkaart is compacter (minder padding, lager motief), de bovenbalk is lager. Resultaat: in A en B zie je de weekkaart, 2 opties en de knop zonder te scrollen.
Nieuw probleem: de lichtere berm in A dark gaf 4,21:1 voor grijze tekst op een gekozen optie (test rood). Opgelost met `#284832` (4,71:1).

## Ronde 3
Alle 29 tests groen (contrast light + dark, alleen tokens, E2E op 390 px, minder beweging). Nog open, bewust voor na de keuze:
- In C neemt de grote display-letter veel hoogte: 1 optie zichtbaar boven de knop. Na de keuze: compactere optiekaart in C.
- Dynamic Type op 200% is niet getest (komt in S1).
- `/impeccable critique` + `polish` en `web-design-guidelines` waren niet beschikbaar in deze sessie; de beoordeling hierboven is handmatig tegen §5 gedaan.

## Ronde 4 (na de reviewer-agent, laatste, in `screenshots/`)
De reviewer vond dat de band zelf bijna onzichtbaar was (vorm-contrast 1,0–1,25:1 tegen de lege baan). Nu heeft de band een rand in `color.text-muted` (≥ 3:1, getest in `UI_PAIRS`). Verder: weekdata en tekst kloppen ("6 van de 8 weken"), de opties werken met pijltjestoetsen als echte radiogroep, de zone zit in het schermlezerlabel, "Waarom? ›" klapt een uitleg open, de rustoptie toont "rust" in plaats van "–", en de signatuurmomenten in `docs/design-system.md` beschrijven wat er echt gebouwd is. 33 tests groen.
