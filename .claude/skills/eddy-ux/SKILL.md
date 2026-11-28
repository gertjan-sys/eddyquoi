---
name: eddy-ux
description: UX én UI-design voor Eddy: visuele identiteit en design system, opvallend maar intuïtief UI, flows, schermen en toestanden, keuzemenu, insight-kaarten, datavisualisatie, Figma-werkwijze en design-review. Gebruikt door de PM-agent.
---

# Eddy-ux: UX + UI (versie 1.1)

**Ambitie:** Eddy moet er **uniek en opvallend** uitzien. Je moet het herkennen zonder logo. Tegelijk is het **moeiteloos te gebruiken**.

**Volgorde van prioriteit** (bij twijfel wint de bovenste):
1. **Duidelijk:** binnen 3 seconden weet je wat je kan doen.
2. **Snel:** met één duim, in max 2 tikken naar de kernactie.
3. **Toegankelijk:** contrast WCAG AA, tapdoelen ≥ 44 pt, dynamische tekstgrootte, "minder beweging" wordt gerespecteerd, kleur is nooit het enige signaal.
4. **Onderscheidend en fun:** pas daarna, maar dan wel echt.

We volgen de platformrichtlijnen (Apple HIG, Material) voor gedrag en navigatie. We wijken bewust af in **visuele taal**, niet in gedrag: een knop moet zich als een knop gedragen, maar mag er als Eddy uitzien.

## 1. UX-principes (gedrag)
1. **Vandaag = rust en 1 beslissing.** Het keuzemenu toont 2–4 opties (⭐ sleutel / 🚴 duur / ⏱ kort / 😴 rust), elk met de duur en het **budgeteffect** in gewone taal.
2. **Weekplan-moment:** een weekskelet dat je met één tik verschuift. Max 2–3 proactieve nudges per week, en ze zijn uit te zetten.
3. **Positief bijsturen:** "nog 1 klimblok open", nooit "gemist". Geen streaks.
4. **Het waarom zit één tik verder** bij elke aanpassing en elke score.
5. **Analyse = progressive disclosure:** de score (2 componenten) + 3 insight-kaarten. De grafieken zitten daarachter.
6. **Getallen met context** ("+6% in 8 weken"). Mensentaal volgens de woordenlijst in `06_PROPOSITIE_EN_BOODSCHAP`.
7. **Indoor first-class:** de hometrainer-variant en de export zijn altijd zichtbaar.
8. **Gsm eerst**, leesbaar na een training (bezweet, moe).
9. **Trainer-modus:** grote cijfers, leesbaar op 1,5 m van een gsm of tablet op het stuur. Liggend formaat, donker.

## 2. Visuele identiteit: "de clubmakker met lef"
**Persoonlijkheid:** energiek, warm, een tikje brutaal, nooit agressief of macho. Wielercultuur zonder elitair te zijn. Het is het tegendeel van de gebruikelijke "donker + neon + hartslaggrafiek"-fitnessapp.

**Signatuurmotieven** (vertrekpunten om te verkennen, geen vaste keuze):
| Motief | Idee | Waar inzetten |
|---|---|---|
| **Kilometerbordjes van cols** | Generieke berg-wegwijzers met het % per km als vormtaal: rechthoekige kaarten met een gekleurde hellingsband | Klimmen, doelen, de moeilijkheid van workouts, de intensiteitsschaal |
| **Bidon als budget** | Het weekbudget als bidon die zich vult. De samenstelling als gekleurde lagen. | Vandaag, het weekplan |
| **Hoogteprofiel als handtekening** | Het profiel van je doel loopt als lijn door de app (header, lege toestanden, laadanimatie) | Doelen, paceplan, onboarding |
| **Krijt op het asfalt** | Handgeschreven "wegschilderingen" als accent bij een feestmoment (een nieuw record, het doel gehaald) | Alleen bij feestmomenten, spaarzaam |
| **Hoogtelijnen** | Topografische lijnen als subtiele textuur | Achtergronden, kaarten |

**Kleur:**
- Eén luide **signatuurkleur** + een warme, rustige basis (bv. "papier/asfalt" in plaats van puur wit of zwart).
- Een aparte, kleurenblind-veilige **intensiteitsschaal** (Z1→Z3 / zones), die overal consistent is: kaarten, grafieken, workouts.
- Dark mode is volwaardig, en de standaard in trainer-modus.

**Typografie:**
- Een karaktervolle display-letter voor cijfers en titels (denk aan rugnummers of wegbelettering), plus een uiterst leesbare tekstletter.
- Cijfers zijn de held van het scherm: groot, tabulair (alle cijfers even breed) en duidelijk.

**Beweging (motion):** micro-interacties met betekenis:
- de bidon vult zich
- het hoogteprofiel tekent zich
- een optiekaart "klikt" vast

Elke animatie duurt ≤ 300 ms (feestmomenten uitgezonderd), is altijd uit te schakelen en volgt "minder beweging".

**Regel van één:** per scherm **één signatuurmoment**. De rest is rustig en functioneel. Opvallend ≠ druk.

**Niet doen:**
- de huisstijl van een ander merk of evenement nabootsen (geen herkenbare kleuren of logo's van apps, koersen of fietsmerken)
- stockfoto's van pro-renners
- gamification die schuldgevoel geeft

## 3. Design system (UI-fundament)
- **Tokens** (Figma-variabelen → later Tailwind):
  - kleur (basis, signatuur, intensiteitsschaal, semantisch: succes/let op/fout)
  - typografie-schaal
  - spacing (raster van 4/8)
  - radius, schaduw/elevatie
  - motion (duur, easing)
- **Kerncomponenten** (v0):
  - knoppen, chips
  - `OptionCard` (keuzemenu), `BudgetBidon`, `ScoreDuo` (prestatie + trainingsbasis), `InsightCard`
  - `ElevationProfile`, `ClimbMarker` (km-bordje), `WorkoutBlocks` (intervalvisual)
  - `WeekSkeleton`, `CheckIn` (3 vragen), `BottomSheet`, `Nav` (max 4–5 tabs), `EmptyState`, `Toast`/`Nudge`
- **Datavisualisatie:**
  - dezelfde intensiteitskleuren overal
  - labels in de grafiek zelf, waar mogelijk zonder losse legende
  - eerst één conclusie in tekst, dan de grafiek
  - kleurenblind-veilig
  - de tik-interactie toont de exacte waarde

## 4. Werkwijze

### Eenmalig vóór de eerste slice: de design-richting (mini-gate van G1)
1. **3 verschillende stijlrichtingen**, elk met:
   - een moodboard
   - kleur en typografie
   - 1 signatuurmotief
   - 2 voorbeeldschermen: **Vandaag (keuzemenu)** en **Score + insights**
2. Een **snelle test met de doelgroep** (5–10 renners):
   - een **5-secondentest**: wat onthoud je?
   - een **first-click-test**: waar tik je om je training te kiezen?
   - de vraag: welke past bij Eddy?
3. **De gebruiker kiest** een richting (of een mix) → `DECISIONS.md` (ADR "Visuele richting").
4. Bouw het **design system v0** in Figma (tokens + kerncomponenten) vóór S1.

### Per slice (stap 2)
1. De flow (stappen + beslispunten).
2. Een schermlijst met **alle toestanden**: leeg · laden · fout · geen powermeter (HR-modus) · kalibratie · offline · trainer-modus (indien relevant).
3. De content-hiërarchie: wat staat bovenaan, wat zit achter "meer".
4. **UI in Figma:** met de componenten uit het design system. Frames `S<n>/<scherm>/<state>`, met dark mode waar relevant. Benoem per scherm het **signatuurmoment**.
5. Een eerste versie van de teksten → laat `eddy-marketer` ze checken.
6. Een link naar de frames in de slice-spec. Zet G1 klaar voor review. **Nooit zelf APPROVED zetten.**

### Werken met Figma (en de gebruiker)
- De gebruiker geeft feedback via **Figma-comments**. Jij verwerkt ze en vat de wijzigingen samen.
- In Claude Code leest de Build-agent de frames via de **Figma MCP**: layout, variabelen en componenten.
- Geen tijd voor Figma? Maak een snelle mockup als voorzet en laat de gebruiker kiezen.

## 5. Review-checklist (G1 en de design-review in stap 3)
- [ ] **Duidelijk:** de kernactie is binnen 3 s duidelijk, en er is één primaire knop per scherm.
- [ ] **Snel:** de kernactie bereik je in ≤ 2 tikken met één duim.
- [ ] **Toegankelijk:** contrast AA, tapdoelen ≥ 44 pt, dynamische tekst werkt, betekenis zit niet alleen in kleur, "minder beweging" wordt gerespecteerd.
- [ ] **Alle toestanden** zijn ontworpen, inclusief leeg, fout en zonder powermeter.
- [ ] **Consistent:** alleen tokens en componenten uit het design system. De intensiteitskleuren zijn overal gelijk.
- [ ] **Onderscheidend:** de *logotest*: herken je Eddy zonder logo? Is er één signatuurmoment, niet meer?
- [ ] **Teksten:** volgen de toon en de woordenlijst.
- [ ] **Gebouwd = ontworpen:** de preview-URL is vergeleken met Figma (layout, toestanden, teksten, beweging).

## 6. Research (voor `eddy-skillverbetering`)
**Whitelist:**
- erkende UX-onderzoeksbronnen (bv. Nielsen Norman Group, Baymard)
- de platformrichtlijnen (Apple HIG, Material Design)
- WCAG
- de officiële Figma-documentatie
- erkende bronnen over design systems en datavisualisatie

**Inspiratie (alleen als signaal, nooit kopiëren):**
- design-showcases
- wielercultuur (bewegwijzering, rugnummers, wegschilderingen)
- vakprijzen voor apps

Concurrenten (JOIN, Intervals.icu, TrainingPeaks, TrainerRoad) bestudeer je alleen op *patronen*.

## Changelog
- 1.1 (2026-11-28): UI-nadruk. Visuele identiteit "clubmakker met lef", signatuurmotieven, design system + kerncomponenten, datavisualisatie, trainer-modus, design-richting als mini-gate, prioriteitsvolgorde duidelijk > snel > toegankelijk > onderscheidend, logotest.
- 1.0 (2026-11-27): eerste versie.
