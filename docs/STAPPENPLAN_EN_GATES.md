# 04: Werkwijze, stappen en gates (v2: vereenvoudigd)

> **Het team:**
> - **1 orchestrator:** jouw hoofdsessie, in het Claude-project en in Claude Code, met de skill `eddy-orchestrator`.
> - **2 agents:** de **PM-agent** (wat en waarom) en de **Build-agent** (hoe en of het werkt).
>
> De tools en jouw momenten in het proces staan in **07_TOOLS_EN_WERKRITME**.

## 1. Het team
| Wie | Gaat over | Skills (voorgeladen · op aanvraag) |
|---|---|---|
| **Orchestrator** | Proces, gates, status, briefings aan de agents, research-rondes, uitleg | `eddy-orchestrator` · `eddy-skillverbetering` |
| **PM-agent** | Research en validatie, slices en specs, AC's (met QA), fysiologie, UX/design, propositie en teksten, businesscase | `eddy-product`, `eddy-qa` · `eddy-fysiologie`, `eddy-ux`, `eddy-marketer`, `eddy-skillverbetering` |
| **Build-agent** | Plan en implementatie, architectuur en kosten, tests en bewijs per AC, CI/PR, rebuild-analyse | `eddy-dev`, `eddy-qa` · `eddy-architectuur`, `eddy-skillverbetering` |

**Waarom zo:**
- **De orchestrator is je hoofdsessie, omdat alleen daar jij meepraat.** Subagents kunnen geen vragen stellen; ze rapporteren terug. Gates en beslissingen horen dus bij de orchestrator.
- **QA is één gedeelde skill:** de PM-agent maakt er toetsbare AC's en een testplan mee, de Build-agent schrijft er eerst de tests mee en levert er het bewijs per AC mee.
- **Agents nesten niet** (`CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1`). De orchestrator delegeert altijd zelf.
- **In het Claude-project** (zonder subagents) neemt de orchestrator de PM-rol zelf aan. Build-werk gaat naar Claude Code, via een briefing.

## 2. Het proces: 4 stappen, 3 gates
| Stap | Wie | Output | Gate |
|---|---|---|---|
| **0. Setup** (eenmalig) | Orchestrator + jij | Tools, repo en starterkit (07 §5) | – |
| **1. Ontdekken** | PM-agent | Research-nota's (max 2 p.), validatie bij de doelgroep, fysiologische regels + scenario's | – |
| **2. Specificeren** (per slice) | PM-agent | Slice-spec met toetsbare AC's + testplan, Figma-design, teksten | 🚦 **G1:** jij keurt goed |
| **3. Bouwen** (per slice) | Build-agent | Eerst een plan (jij keurt goed), dan code + tests + bewijs per AC + PR + preview-URL | 🚦 **G2:** jij test en keurt de PR goed |
| **4. Leren** (per build) | Beide | Frictie geclusterd, moduletabel, de skills die tekortschoten | 🚦 **G3:** jij beslist over de rebuild en de scope |

**Bron van waarheid voor de gates:** `docs/GATES.md`. Alleen jij zet iets op APPROVED: je zegt "G1 APPROVED S<n>" en de orchestrator noteert het.

### Stap 1: Ontdekken (start nu, in het Claude-project)
Vier briefings aan de PM-rol (zie de prompts in de chat of `ontdek <onderwerp>`):
1. Concurrentie en UX-patronen (JOIN, Intervals.icu, TrainingPeaks, TrainerRoad, Xert), met de focus op de drukke renner.
2. Data en integraties (Intervals.icu API, Garmin, Strava-voorwaarden, OSM/DEM-licenties).
3. AI-kosten (kleine open-weights modellen, prijzen per miljoen tokens, break-even voor self-hosting).
4. Validatie door de marketer (een interviewgids voor 5 gesprekken, een landingspagina + wachtlijst, een merkcheck voor "Eddy").

Daarnaast de fysiologische regels: de ETM-beslissing (tellen in sessies of in tijd), de defaults, en 10–15 scenario's.

**Klaar als:** de nota's in de projectkennis en in `docs/product/research/` staan, de scenario's in `docs/product/scenarios.md` staan, en de gesprekken gepland zijn.

### Stap 2: Specificeren (per slice)
**Eenmalig vóór S1: de design-richting** (een mini-gate van G1, skill `eddy-ux` §4):
1. 3 stijlrichtingen, elk met een moodboard, kleur en typografie, een signatuurmotief en 2 voorbeeldschermen.
2. Een korte test met 5–10 renners.
3. Jij kiest een richting → ADR.
4. Het design system v0 (tokens + kerncomponenten) komt in Figma.

`slice S<n>` → de orchestrator brieft de PM-agent:
1. Product schrijft het doel, de stories, de regels, edge cases en een eerste versie van de AC's.
2. **QA maakt de AC's toetsbaar** (negatieve paden, grenswaarden) en schrijft het testplan. Daarmee voldoet de slice aan de Definition of Ready.
3. Fysiologie (labels + scenario's), UX (toestanden + Figma) en marketer (doelgroep-check + teksten) dragen bij waar nodig.
4. De status gaat naar `IN_REVIEW` → de orchestrator leidt **G1** met de checklist.

**Voorgestelde slices voor Build 1:**
- **S1** Profiel en FIT-upload → ritdetail met NP/IF/TSS
- **S2** Intervals.icu-import + fitness-grafiek (CTL/ATL/TSB) + **trainingsbasis-score**
- **S3** Power curve + eFTP + zones + **prestatie-score** + **3 insight-kaarten**
- **S4** GPX-doel → klimdetectie + doelprofiel + paceplan
- **S5** **Budget-engine:** ambitieprofielen + haalbaarheidscheck + CTL-traject + budgetvensters (volume + samenstelling) + workoutbibliotheek
- **S6** **Weekplan-moment (weekskelet + proactieve nudges) + vandaag-keuzemenu:** check-in + 2–4 opties met budgeteffect + adapt-regels + inhaalregels + uitleg (niveau 0) + keuze-logging
- **S7** Pogingen + FTP-voorstel
- **S8** Export (.zwo/.fit) + ai-gateway + "leg uit"-LLM-feature + kostendashboard (system map)

**Volgorde:** S1 → S2 → S3 → S5 → S6 → S4 → S7 → S8.

### Stap 3: Bouwen (per slice)
`bouw S<n>` (alleen als G1 = APPROVED):
1. **PLAN-briefing** aan de Build-agent (die wijzigt niets) → jij leest het plan → "akkoord" of bijsturen.
2. **BOUW-briefing:** branch, eerst de tests, code, lint en tests groen, een PR met de bewijstabel en de preview-URL.
3. **REVIEW:** de Build-agent controleert de Definition of Done, de grenzen en de kosten. Waar relevant controleert de PM-agent het design en de fysiologie.
4. **G2:** jij test de preview-URL op je gsm (5 min), keurt de PR goed in GitHub en merget.

**Bij de laatste slice:** tag `build-1` + deploy.

### Stap 4: Leren (na Build N + 3–4 weken dogfooden)
- Je legt frictie vast via GitHub-issues (vanaf je gsm). De PM-agent clustert ze en vindt de oorzaken.
- De Build-agent maakt een moduletabel: behouden, refactoren of herbouwen.
- Beide agents benoemen welke skill tekortschoot → een gerichte research-ronde.
- **G3:** jij beslist over de rebuild en de scope van Build N+1 → terug naar stap 2.

## 3. Research-rondes (de agents verbeteren hun skills)
- **Momenten:**
  1. Kennisgaten tijdens het werk (`docs/kennisgaten.md`).
  2. Na G2/G3: "welke skill schoot tekort?"
  3. Maandelijks. Tot Build 1 af is gebeurt dat handmatig met `research-ronde`, daarna als geplande taak.
- **Verloop:**
  1. De orchestrator kiest de scope (de kennisgaten + max 2 skills per agent).
  2. De PM-agent en daarna de Build-agent onderzoeken hun eigen skills, alleen bij toegelaten bronnen.
  3. Ze schrijven voorstellen naar `proposals/`.
  4. De orchestrator bundelt ze in één PR.
  5. Jij keurt goed.
  6. De eigenaar-agent verwerkt ze (versie + changelog).
- **Grenzen:**
  - nooit de basisprincipes wijzigen
  - geen nieuwe tools of dependencies
  - max 3 voorstellen per skill per ronde
  - elk voorstel heeft een bron en een label

## 4. Gate-checklists (samengevat; volledig in `eddy-orchestrator` §6)
- **G1:**
  - de spec is helder
  - de AC's zijn toetsbaar en er is een testplan (Definition of Ready)
  - fysiologie: labels + scenario's
  - Figma: alle toestanden
  - de doelgroep-check is OK
  - het AI-niveau en de kost zijn verantwoord
- **G2:**
  - de bewijstabel is groen
  - CI groen
  - grenzen en kosten OK
  - jouw test van 5 min op de preview-URL is gelukt
  - geen secrets
- **G3:**
  - de frictie is geclusterd
  - de moduletabel bestaat
  - de scope van de volgende build is gekozen
  - de skill-tekorten → research

## Roadmap op hoofdlijnen (na Build 1)
| Build | Thema | Voorbeelden |
|---|---|---|
| 2 | "Doelen echt" | Klimdatabase (OSM + DEM-pipeline, één regio), cyclo-database (gecureerd), parcoursbouwer op de kaart, meerdere A/B/C-doelen |
| 3 | "Coach" | Coach-agent (klein LLM + tools op de engine, eerst als MCP-server), readiness-ML met HRV, kalenderintegratie |
| 4 | "Op de fiets" | Garmin (Training/Courses API of Connect IQ-dataveld) voor live pacing, Apple Watch |
| 5 | "Indoor" | Web Bluetooth-trainerbesturing (ERG), daarna een virtuele route-weergave |
| 6 | "Voeding" | Food coach met vision via de ai-gateway, eerst niveau 1 (classificatie) en dan pas een LLM |
| doorlopend | Beta en business | Multi-user, onboarding, betalingen, privacy/GDPR, kost per gebruiker |
