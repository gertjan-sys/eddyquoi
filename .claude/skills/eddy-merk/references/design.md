# Design: UX-principes, visuele identiteit en design system

**Ambitie:** Eddy moet er **uniek en opvallend** uitzien. Je moet het herkennen zonder logo. Tegelijk is het **moeiteloos te gebruiken**.

**Volgorde van prioriteit** (bij twijfel wint de bovenste):
1. **Duidelijk:** binnen 3 seconden weet je wat je kan doen.
2. **Snel:** met één duim, in max 2 tikken naar de kernactie.
3. **Toegankelijk:** contrast WCAG AA, tapdoelen ≥ 44 pt, dynamische tekstgrootte, "minder beweging" wordt gerespecteerd, kleur is nooit het enige signaal.
4. **Onderscheidend en fun:** pas daarna, maar dan wel echt.

We volgen de platformrichtlijnen (Apple HIG, Material) voor gedrag en navigatie. We wijken bewust af in **visuele taal**, niet in gedrag: een knop moet zich als een knop gedragen, maar mag er als Eddy uitzien.

## 1. UX-principes (gedrag)
1. **Vandaag = tijd kiezen, dan 1 beslissing.** Bovenaan een duurslider (10–120 min + "Langer…", default = de geplande duur van vandaag). Daaronder de **aanbevolen training** voor die duur (met profiel, "waarom" en export) en de **alternatieven op dezelfde duur** (max 4 + Rust), elk met het effect op je weekdoel in gewone taal. Geen dag-analyse van je lichaam ("uitgerust", "benen fris"). (ADR-010; vervangt het keuzemenu met 2–4 vaste opties)
2. **Weekplan-moment:** een weekskelet dat je met één tik verschuift. Max 2–3 proactieve nudges per week, en ze zijn uit te zetten.
3. **Positief bijsturen:** "nog 1 klimblok open", nooit "gemist". Geen streaks.
4. **Het waarom zit één tik verder** bij elke aanpassing en elke score.
5. **Vandaag = actie, Voortgang = analyse.** Op Vandaag geen analyse van je lichaam; op Voortgang mag de diepte: de score (2 componenten) met de doelscore als lijn, trainingsbasis/vermoeidheid/frisheid naar het doel toe, en 3 regels toegepast op je doel. De grafieken en de Intervals-diepte zitten één tik verder (requirements r2 §5.2; vervangt "de score + 3 insight-kaarten").
6. **Getallen met context** ("+6% in 8 weken"). Mensentaal volgens de woordenlijst in `propositie.md` §5.
7. **Export first-class:** een training is locatie-agnostisch; de export (Zwift `.zwo`, Garmin/Wahoo `.fit`, of via Intervals.icu "Stuur naar je toestel") staat overal waar een training staat. (ADR-010; vervangt "Indoor first-class")
8. **Gsm eerst**, leesbaar na een training (bezweet, moe).
9. **Trainer-modus: backlog** (ADR-010). Niet in Build 1: de training gaat naar Zwift of het toestel. Komt ze terug, dan geldt: grote cijfers, leesbaar op 1,5 m, liggend formaat, donker.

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
- Dark mode is volwaardig.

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
- **Tokens** (bron: `docs/design-system.md` → Tailwind-thema + Figma-variabelen):
  - kleur (basis, signatuur, intensiteitsschaal, semantisch: succes/let op/fout)
  - typografie-schaal
  - spacing (raster van 4/8)
  - radius, schaduw/elevatie
  - motion (duur, easing)
- **Kerncomponenten** (v0):
  - knoppen, chips
  - `DurationPicker` (varianten `slider`, `compact`, `list`): 10–120 min, stap 5, + "Langer…" tot 6 u
  - `WorkoutCategory` (lijn-iconenset per categorie, geen emoji; ⭐ als badge voor een sleutelsessie)
  - `WorkoutProfile` (groot + mini: blokjesgrafiek, hoogte = % drempelvermogen, kleur = zone)
  - `ExportButton` (Zwift, Garmin/Wahoo, of "Stuur naar je toestel" via Intervals.icu)
  - `WeekGoalBar` (voortgang naar het weekdoel in kasseien, met een gestippeld preview-segment)
  - `ScoreDuo` (prestatie + trainingsbasis, met de doelscore als lijn), `FitnessChart` (trainingsbasis/vermoeidheid/frisheid + geplande lijn tot de doeldatum)
  - `PlannedVsActual` (gepland profiel als schaduw, gereden vermogen erover)
  - `ElevationProfile`, `ClimbMarker` (km-bordje)
  - `ChatBubble` / `ChatButtons` (de WhatsApp-flows W1–W7 als generieke chat, zonder WhatsApp-logo of -branding)
  - `WeekSkeleton`, `BottomSheet`, `Nav` (max 4–5 tabs), `EmptyState`, `Toast`/`Nudge`
  - Uit het design system (ADR-010): `CheckIn` (de check-in vervalt), `OptionCard` (opgegaan in de hero + alternatieven op Vandaag). `BudgetBidon` en `InsightCard` blijven alleen als ze in de gekozen S0-richting terugkomen.
- **Datavisualisatie:**
  - dezelfde intensiteitskleuren overal
  - labels in de grafiek zelf, waar mogelijk zonder losse legende
  - eerst één conclusie in tekst, dan de grafiek
  - kleurenblind-veilig
  - de tik-interactie toont de exacte waarde

## 4. Werkwijze: eerst in code, feedback in Figma

### S0: de design-richting (eenmalig, vóór S1): code-first
Waarom code-first: een richting beoordeel je pas echt op je gsm, met echte letters, echte beweging en dark mode. Figma blijft de plek voor Gertjans feedback (G1), niet voor het verkennen. Zie ADR-008.

1. **3 verschillende stijlrichtingen als Next.js-pagina's**, gebouwd met de plugin `frontend-design`. Per richting:
   - 2 pagina's: **Vandaag (duurslider + aanbevolen training + alternatieven)** en **Score + insights**, met dezelfde voorbeelddata voor alle richtingen
   - 1 signatuurmotief en 1 microinteractie (≤ 300 ms, met "minder beweging")
   - light én dark mode, op 390 px breed ontworpen
   - een eigen **preview-URL** (Vercel), zodat Gertjan ze naast elkaar op zijn gsm opent
2. **Per richting een concreet tokenblok** in `docs/design-system.md`:
   - kleur in hex: basis (light + dark), signatuur, Z1–Z3, succes/let op/fout, met de contrastparen
   - fontnamen met licentie (bv. SIL OFL), display + tekst
   - typeschaal (stap, px/rem, regelhoogte, gewicht, tabulaire cijfers)
   - radius, spacing (raster 4/8), schaduw/elevatie
   - motion: duur en easing per type beweging
   De pagina's gebruiken **alleen** deze tokens (CSS-variabelen / Tailwind-thema), geen losse waarden.
3. **Screenshot-lus** (zie §5) per richting, met minstens 1 verbeterronde vóór de links naar Gertjan gaan.
4. Optioneel een **snelle test met de doelgroep** (5–10 renners) op de preview-URL's:
   - een **5-secondentest**: wat onthoud je?
   - een **first-click-test**: waar tik je om je training te kiezen?
   - de vraag: welke past bij Eddy?
5. **Gertjan kiest** een richting (of een mix) op basis van de preview-URL's → ADR "Visuele richting" in `docs/DECISIONS.md`.
6. **De gekozen richting gaat naar Figma** via de Figma-skill `figma-generate-design` (frames `S0/<richting>/<scherm>/<toestand>`, met de tokens als Figma-variabelen). Daar geeft Gertjan zijn feedback in comments: **G1** tot "design goed".
7. Werk het **design system v0** af (tokens + kerncomponenten), **inclusief dark mode** (trainer-modus: backlog, ADR-010), vóór S1. De gekozen richting moet de **logotest** halen.
8. **Na S0 is `docs/design-system.md` de enige bron voor tokens.** Figma-variabelen en het Tailwind-thema worden daaruit afgeleid; een wijziging begint altijd in dat bestand. De niet-gekozen tokenblokken verhuizen naar een archiefsectie onderaan.

### Per slice met schermen
1. De flow (stappen + beslispunten).
2. Een schermlijst met **alle toestanden**: leeg · laden · fout · geen powermeter (HR-modus) · kalibratie · offline.
3. De content-hiërarchie: wat staat bovenaan, wat zit achter "meer".
4. **UI in Figma:** met de componenten uit het design system. Frames `S<n>/<scherm>/<state>`, met dark mode waar relevant. Benoem per scherm het **signatuurmoment**.
5. Teksten volgens de toon en de woordenlijst (`propositie.md` §5).
6. Zet de Figma-link in de spec en stuur hem naar Gertjan. Hij geeft feedback via **Figma-comments**; verwerk ze en vat de wijzigingen samen. Pas na "design goed" wordt er gebouwd.
7. Bij het bouwen lees je de frames via de Figma MCP (layout, variabelen, componenten). Gebruik de tokens uit `docs/design-system.md`, niet "op het oog".

## 5. Review-checklist (vóór je een Figma-link of preview-URL stuurt, en bij de PR-review)
- [ ] **Duidelijk:** de kernactie is binnen 3 s duidelijk, en er is één primaire knop per scherm.
- [ ] **Snel:** de kernactie bereik je in ≤ 2 tikken met één duim.
- [ ] **Toegankelijk:** contrast AA, tapdoelen ≥ 44 pt, dynamische tekst werkt, betekenis zit niet alleen in kleur, "minder beweging" wordt gerespecteerd.
- [ ] **Alle toestanden** zijn ontworpen, inclusief leeg, fout en zonder powermeter.
- [ ] **Consistent:** alleen tokens en componenten uit het design system. De intensiteitskleuren zijn overal gelijk.
- [ ] **Onderscheidend:** de *logotest*: herken je Eddy zonder logo? Is er één signatuurmoment, niet meer?
- [ ] **Teksten:** volgen de toon en de woordenlijst.
- [ ] **Gebouwd = ontworpen:** de preview-URL is vergeleken met Figma (layout, toestanden, teksten, beweging).
- [ ] **Screenshot-lus gedaan:** Playwright-screenshots van elk scherm en elke toestand op **390 px breed**, in **light én dark** mode. Beoordeel ze zelf tegen deze checklist, noteer wat beter moet, pas aan en maak nieuwe screenshots. **Minstens 1 verbeterronde** vóór de link naar Gertjan gaat. Zet de screenshots van de laatste ronde bij de PR of de Figma-link.
- [ ] **Designreview-skills** (pas na goedkeuring van ADR-008):
  - vóór G1: `/impeccable critique` op elk scherm, bevindingen verwerken, daarna `/impeccable polish`
  - vóór G2: de reviewer draait `web-design-guidelines` op de gewijzigde UI-bestanden
  - Bij een botsing wint deze referentie (`eddy-merk`): bv. teksten volgen onze woordenlijst ("kasseien", "weekdoel") (Nederlands, geen Title Case).

## 6. Bronnen
- Erkende UX-onderzoeksbronnen (bv. Nielsen Norman Group, Baymard), Apple HIG, Material Design, WCAG, de officiële Figma-documentatie.
- Inspiratie (alleen als signaal, nooit kopiëren): design-showcases, wielercultuur (bewegwijzering, rugnummers, wegschilderingen), vakprijzen voor apps.
- Concurrenten (JOIN, Intervals.icu, TrainingPeaks, TrainerRoad, Xert) bestudeer je alleen op *patronen*.
