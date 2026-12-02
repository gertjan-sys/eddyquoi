# Architectuur, AI-strategie en kostenbeheer

> Leeswijzer voor een PM: zie de architectuur als een organisatie. **Modules** zijn afdelingen met een duidelijke verantwoordelijkheid. **Interfaces** zijn de afspraken (SLA's) tussen afdelingen. De **event-log** is de interne mailbox waarin alles wat gebeurt, gelogd wordt. De **ai-gateway** is de inkoopafdeling: niemand mag zelf AI "inkopen", alles gaat via één loket met een budget.

## 1. Architectuurprincipes
1. **Deterministisch eerst** (formules en regels). Daarna **ML**, daarna **een klein LLM**. Een **groot LLM** alleen offline of in uitzonderingen. Dit is de *escalatieladder* (§3).
2. **Het LLM rekent nooit.** Het roept tools aan die de deterministische engine aanspreken. Zo krijg je geen gehallucineerde TSS-waarden.
3. **Modulaire monoliet:** één repo en één deploybare backend, met harde modulegrenzen. Elke module kan later losgeknipt worden naar een eigen service.
4. **Pure domeinkern:**
   - `metrics`, `planner`, `adapt` en `routes` zijn pure functies (input → output) met getypeerde input en output (pydantic/dataclasses), zonder database of netwerk.
   - Daardoor zijn ze supermakkelijk te testen, te herbouwen en later als tools aan agents te geven.
5. **Alles is vervangbaar via config:** modellen, providers en zelfs de ETM-parameters van de planner.
6. **Observeerbaar:**
   - Elke module schrijft events.
   - Een eenvoudige "system map"-pagina toont welke modules er zijn, wat ze recent deden en wat ze kostten.
   - Dit is jouw "ecosysteem dat zichtbaar met elkaar praat".

## 2. Module-overzicht (Build 1)

```
   ┌──────────────────────── web (Next.js PWA) ────────────────────────┐   ┌── WhatsApp (Meta Cloud API) ──┐
   │  Vandaag · Plan · Doelen · Analyse · Profiel · System map          │   │  webhook in · berichten uit    │
   └───────────────────────────────┬────────────────────────────────────┘   └───────────────┬────────────────┘
                                   │ REST/JSON (engine-API, §2bis)                          │ channels (adapter)
┌──────────────────────────────────── api (FastAPI) ───┴────────────────────────────────────┐
│ auth (Supabase) · endpoints · orkestratie van use-cases                                    │
├───────────┬───────────┬───────────┬───────────┬───────────┬───────────┬──────────────────┤
│  ingest   │  metrics  │  planner  │   adapt   │  routes   │   goals   │   ai-gateway     │
│ FIT, GPX, │ NP/TSS,   │ periodi-  │ dagelijkse│ GPX, klim-│ A/B/C,    │ model-aliassen,  │
│ Strava,   │ CTL/ATL,  │ sering,   │ regels,   │ detectie, │ demand    │ budget, cache,   │
│ Terra,    │ PD-curve, │ workout-  │ snelle    │ pacing-   │ profile,  │ logging, evals   │
│ Intervals │ eFTP/CP   │ bibliotheek│ acties,  │ model     │ taper,    │                  │
│           │           │           │ frisheid  │           │ doelscore │                  │
├───────────┴───────────┴───────────┴───────────┴───────────┴───────────┴──────────────────┤
│ events (outbox-tabel) · jobs (achtergrondverwerking) · storage (FIT-bestanden)            │
└──────────────────────────────── Postgres (+PostGIS) via Supabase ──────────────────────────┘
```

**Module `methodology` (ADR-016):** pure data + loader, geen DB of netwerk. Per versie een map `methodology/<versie>/*.yaml` (zones, segmenten, fasen, verdeling, doelcategorieën, PR-momenten, bibliotheek, guardrails) met JSON-schema's, een validatietest en een `CHANGELOG.md`; elke regel draagt een label [C]/[P]/[H], een bron en een reviewstatus. `planner`, `adapt`, `metrics` en `goals` lezen de methodiek alleen via `methodology/api.py` (`load(version) -> Methodology`); de actieve versie is één config-sleutel. De skill `eddy-training` blijft de leesbare bron; een test bewaakt dat skill en data overeenkomen.

**Regels voor modules:**
- Een module importeert nooit de interne code van een andere module. Ze gebruikt alleen de publieke interface (`module/api.py` of een vergelijkbaar bestand).
- Gaat er iets belangrijks gebeuren, dan schrijft de module een event, bv. `activity.imported`, `metrics.updated`, `plan.adapted` of `attempt.completed`. Andere modules reageren daarop via jobs.
- Elke module heeft een `README.md` met:
  - het doel
  - de publieke functies
  - de events (in/uit)
  - de eigenaar-subagent

## 2bis. Kanaal-onafhankelijke engine-API + module `channels` (ADR-012)
De engine (planner, adapt, goals) is bereikbaar via één API die **elk kanaal** gebruikt: de app (web) én WhatsApp. Een kanaal bevat geen trainingslogica; het vertaalt alleen in- en uitvoer.

**Engine-API (minstens; getypeerde input/output, in `api`):**
| Functie | Input | Output | Gebruikt door |
|---|---|---|---|
| `get_today(date, duration_min)` | datum + gekozen duur (10–120, of tot 360 via "Langer…") | `recommended` (training + profiel + waarom), `alternatives` (op dezelfde duur, max 4 + Rust), `week_goal_effect` (kasseien, % van het weekdoel, openstaande sleutelsessies) | Vandaag (app), W2/W3/W4 (WhatsApp) |
| `select_workout(workout_id)` | gekozen training | bevestiging + nieuwe weekstand; logt de keuze (dataset voor het voorkeursmodel, kader §5bis) | app, W2/W4 |
| `deliver_workout(workout_id, target)` | `target`: `intervals` \| `file` | `intervals`: de training staat in de Intervals.icu-kalender (Intervals synct naar Garmin/Zwift); `file`: een `.fit`/`.zwo`-bestand | ExportButton (app), W5 |

**Module `channels`:**
- `channels/whatsapp`: een adapter op de Meta Cloud API. **Webhook in** (bericht of knop van de gebruiker → intentie: "training", een getal als duur, "ziek") → engine-API → **berichten uit** (tekst, max 3 antwoordknoppen, lijsten van max 10 rijen, een afbeelding van het workoutprofiel).
- **Deterministisch:** knoppen, lijsten en vaste woorden; geen LLM (niveau 0). Een vrije-tekst-coach is ADR-005 (Build 2+).
- Schrijft events (`channel.message_in`, `channel.message_out`) en telt de berichten per maand voor het kostendashboard (kostenlijn "whatsapp").
- Importeert alleen `api` (de engine-API), nooit de interne code van `planner`, `adapt` of `goals`.
- **Strava-firewall (ADR-009) geldt voor alles wat een kanaal verlaat:** Strava-afgeleide data gaat alleen naar de eigenaar, en nooit via een LLM. Elke uitgaande payload draagt de herkomstvlag; een test bewijst dat een kanaal geen Strava-afgeleide data naar een andere ontvanger stuurt.
- **Build 1 (S6b):** alleen W2–W5, één testnummer, alleen Gertjan als ontvanger, geen sjablonen, geen proactieve berichten. De rest vóór de beta (ADR-012).

## 3. AI-strategie: de escalatieladder ("agents onder ML-modellen")

| Niveau | Wat | Voorbeelden in Eddy | Kost per call | Aandeel van de requests (doel) |
|---|---|---|---|---|
| **0: Deterministisch** | Formules, regels, optimalisatie | TSS/CTL, zones, klimdetectie, planopbouw, adaptatieregels, pacing-fysica, export | ~0 | > 95% |
| **1: Klassieke ML** | Kleine modellen (scikit-learn/LightGBM), lokaal getraind | Readiness-voorspelling (HRV, rusthartslag, belasting; geen check-in, ADR-010), kans op het overslaan van een sessie, FTP-trend, klim-matching | ~0 (CPU) | ~3–4% |
| **2: Klein LLM** | Goedkoop open-weights model via een API, of later self-hosted | Uitleg ("waarom is je plan veranderd"), intentie in de chat, gestructureerde extractie (cyclo-pagina → JSON) | heel laag | ~1% |
| **3: Groot LLM** | Frontier-model (bv. Claude) | Offline: het reviewen van regelsets, batch-research voor klim- en cyclo-data, de evals jureren, moeilijke coachvragen | hoger | < 0,1%, vaak batch/offline |

**Hoe "agents onder ML" werkt in de praktijk:**
1. Een request komt binnen, bv. "ik voel me moe, wat nu?".
2. Een **router** probeert eerst niveau 0/1: een intentieclassifier (een klein ML-model of zelfs keywords plus regels) herkent "vermoeidheid-melding". Daarna past de adapt-engine een regel toe en kiest een tekstsjabloon het antwoord. **Geen LLM nodig.**
3. Alleen als de confidence laag is, of als het een open vraag is, escaleert het naar niveau 2.
4. Het LLM krijgt dan **tools** (`get_fitness`, `get_plan`, `propose_adjustment`, `explain_rule`) en mag alleen via die tools iets doen. Het resultaat komt nog door een deterministische validatie: is de aanpassing binnen de veilige grenzen (ramp rate, max TSS per dag)?
5. **Caching en precompute:** teksten die voorspelbaar zijn (de uitleg van de workout van morgen) worden 's nachts in batch gegenereerd (goedkoper) en hergebruikt.

**Agents die je bouwt** (product-agents, niet te verwarren met je bouw-subagents):
- **Coach-agent** (later): een klein LLM met tools op de engine.
- **Data-agent** (offline, gepland): verzamelt klim- en cyclo-data, extraheert ze naar JSON en stelt ze voor ter review. Een mens of een regel keurt ze goed vóór publicatie.
- **Eval-agent** (offline): bij een modelupgrade draait die de golden set en vergelijkt hij de scores en kosten.

## 4. De ai-gateway (de belangrijkste "upgradebaarheids"-component)
**Functionaliteit:**
- **Model-aliassen** in config:
  ```yaml
  aliases:
    coach-small:    { provider: openrouter|together|groq|local, model: "<klein open-weights instruct-model>", max_tokens: 400 }
    extract-small:  { provider: ..., model: "<klein model met JSON-mode>", max_tokens: 800 }
    vision:         { provider: ..., model: "<vision-model>" }          # later: food coach
    reasoning-large:{ provider: anthropic, model: "<actueel Claude-model>" }  # alleen offline/batch
  budgets:
    per_user_month_eur: 0.10
    global_month_eur: 25
  ```
- Een OpenAI-compatibele interface: gebruik bv. **LiteLLM** (als library of proxy). Daarmee wissel je zonder codewijziging tussen providers en lokale modellen (Ollama/vLLM).
- Per call wordt gelogd: de alias, het model, de tokens in/uit, de kost, de latency, de cache-hit en de feature. De system map toont dit als dashboard.
- **Budgetbewaking:** wordt het budget overschreden, dan valt de app terug op een sjabloon of niveau 0/1. Het product mag nooit breken door AI-kosten.
- **Response-cache** (hash van prompt en context).
- **Strava-firewall (ADR-009), afgedwongen in code:** elke payload naar de gateway gaat eerst door een guard. Bevat ze data met `derived_from_strava=true`, dan weigert de gateway (exception + log, zonder de data zelf te loggen) en valt de feature terug op het sjabloon (niveau 0). Een gebruiker met alleen Strava-data krijgt zo altijd de sjabloonuitleg. Dezelfde regel geldt voor elke ML-trainingsset: rijen met `derived_from_strava=true` gaan er niet in.
- **Evalset per feature** (`evals/<feature>/*.jsonl`, 20–50 voorbeelden): een modelupgrade gaat alleen door als de score ≥ de huidige is en de kost ≤ een afgesproken plafond.

**Over welk model:** modelnamen verouderen snel. Kies op het moment van bouwen een klein instruct-model uit een actuele open-weights familie (Qwen, Llama, Mistral, Gemma of iets nieuws) en laat de evalset beslissen. Leg de keuze vast als ADR.

## 5. Kostenstrategie: zelf hosten of niet?
**Kernregel:** een GPU-server die 24/7 draait, kost al snel honderden euro per maand, ook als niemand hem gebruikt. Bij weinig gebruikers is **pay-per-token bij een open-weights provider** vrijwel altijd goedkoper. Self-hosting loont pas bij een continu hoog volume, of wanneer privacy het vereist.

**Gefaseerd:**
| Fase | Setup | Indicatieve maandkost |
|---|---|---|
| Ontwikkeling | Lokaal Ollama met een klein model (gratis) + een paar API-calls | ~€0–5 |
| Build 1 (1–10 gebruikers) | Pay-per-token open-weights via LiteLLM, plus niveau 0/1 voor bijna alles | < €5 |
| Beta (100–1.000) | Idem, plus batch/precompute en caching. Meet de kost per gebruiker. | €10–100 |
| Schaal | Break-even-berekening: self-hosted (vLLM op een gehuurde GPU, eventueel serverless GPU die naar 0 schaalt) versus API | Hangt af van het volume |

**Infra-kosten Build 1** (indicatief, check de actuele prijzen):
- Supabase free/pro (Postgres, auth, storage)
- frontend op een gratis tier (Vercel/Netlify/Cloudflare Pages)
- backend op een kleine container (Fly.io/Railway/Render) of een goedkope VPS (bv. Hetzner)
- Strava-ontwikkelaarsabonnement + Terra: prijs te checken vóór S2 (ADR-009); risico voor het doel hieronder

**Doel: < €25 per maand in totaal.**

**Kostenreview:** de kostenbewaker-subagent checkt bij elke PR of er nieuwe AI-calls zijn. Elke nieuwe call heeft een ADR-regel nodig: "waarom niet niveau 0/1?"

## 6. Data-bronnen en integraties
| Bron | Gebruik | Opmerking |
|---|---|---|
| **FIT-upload** | Ritten, primaire bron | Parse met bv. `fitdecode`/`fitparse` (Python) |
| **Intervals.icu API** | Historiek, wellness (HRV, rusthartslag), geplande workouts pushen | Ondersteunt een persoonlijke API-key en OAuth. Ideaal voor jou als eerste gebruiker. Gebruik ook als oracle om metrics te valideren. |
| **Garmin via Terra** | Activiteiten (en later gezondheid) automatisch binnenhalen, vanaf S2 | Garmin-ritten komen binnen via de aggregator Terra (ADR-009). Garmin-data is **niet** Strava-afgeleid: mag naar AI/ML. Bij een dubbele rit (Garmin + Strava) is de Garmin-kopie canoniek. |
| **Terra API** | Aggregator voor Garmin; na G3 ook Apple Health en WHOOP | Terra is verwerker van gezondheidsdata → DPA nodig vóór de beta. Nog te checken: prijzen, continuïteit van de Garmin-toegang, diepte van de Garmin-historiek. Apple Health vraagt een native/iOS-wrapper (ADR-001, stack, nog open: herbekijken). |
| **Garmin Connect Developer Program** (rechtstreeks) | Later: workouts en courses naar het toestel pushen | Business-aanvraag. De Training- en Courses-API zitten in de business-tiers. **Stand nov 2026:** nieuwe aanvragen liggen stil (wachtlijst); een persoonlijke key kan alleen ophalen, geen workouts pushen. Ten vroegste Build 3–4. |
| **⚠ Garmin-data via Intervals.icu** | Ritten van een Garmin-toestel komen nu vaak via Intervals.icu binnen | Intervals.icu meldde op 9 okt 2026 dat Garmins voorwaarden wijzigden en dat Garmin-data via hun API waarschijnlijk binnenkort geblokkeerd wordt. **Gevolg: FIT-upload is de ruggengraat, niet de Intervals-koppeling.** Zie `docs/research/02_data_en_integraties.md`. |
| **Strava API** (eigen app) | Activiteiten importeren, vanaf S2; **nooit voor AI/ML** | Standard-tier met ontwikkelaarsabonnement, max 10 atleten tot de Strava-review. De voorwaarden verbieden Strava-data direct of indirect te gebruiken voor AI/ML en ze aan anderen te tonen. Daarom de **herkomst-firewall** (§4, ADR-009): elke rij draagt `source` + `derived_from_strava`, de gateway weigert zulke data, ML-sets sluiten ze uit, alleen de eigenaar ziet ze. |
| **OpenStreetMap + open DEM** (bv. Copernicus/SRTM) | Wegennet en hoogte voor klimdetectie | Let op de ODbL-licentie (bronvermelding, share-alike voor afgeleide databases): ADR nodig. |
| **WhatsApp (Meta Cloud API)** | Kanaal voor W2–W5 in S6b, de rest vóór de beta (ADR-012) | Testnummer, alleen Gertjan in Build 1. Antwoorden op berichten van de gebruiker zijn sinds 01/10/2026 betalend per bericht, 1.000 gratis per nummer per maand (dogfood €0; indicatief ± $0,02 per bericht in België). Gezondheidsdata via Meta → privacy en DPA vóór de beta. Algemene AI-chatbots zijn sinds 15/01/2026 verboden in de voorwaarden; bedrijfsspecifieke bots niet (opnieuw checken vóór de beta, geen juridisch advies). |
| **Cyclo-kalenders** | Evenementen | **Build 1:** 10 handmatig gecureerde evenementen met een bronlink per evenement, geen scraping (ADR-010). Later: alleen bronnen waar de voorwaarden het toelaten. Respecteer robots.txt. Bewaar de bron-URL. Liefst partnerships of handmatige curatie in het begin. |
| **Figma (MCP)** | Designs maken (write to canvas) en lezen in Claude Code | Via de Figma-plugin in het claude.ai-account (laadt in cloudsessies; MCP-verkeer loopt via Anthropic, geen netwerk-allowlist nodig). Lokaal via `.claude/settings.json`. Write to canvas is bèta: nu gratis, later betalend per gebruik. |

**Klim-database zonder scrapen (aanbevolen route):**
1. Neem een regio-extract van het OSM-wegennet en een hoogtemodel.
2. Laat een **deterministisch klimdetectie-algoritme** (smoothing en segmentatie op gradient en minimale HM) kandidaat-beklimmingen vinden.
3. Laat een **ML/LLM-stap** (niveau 1/2) namen matchen (OSM-namen, nabije plaatsnamen) en dubbels clusteren.
4. Keur de data als mens of via regels goed vóór publicatie.

Zo is de database van jou, schaalbaar per regio, en ontwijk je juridische risico's.

## 7. Aanbevolen stack (Build 1): saai, goedkoop en goed gedocumenteerd
| Laag | Keuze | Waarom |
|---|---|---|
| Domein en backend | **Python 3.12 + FastAPI** | Het beste ecosysteem voor data, fysiologie en ML (numpy, pandas, scikit-learn, fitdecode) |
| Database | **Postgres (Supabase) + PostGIS** | Auth, storage en geo in één, met een gratis tier |
| Achtergrondjobs | Begin met een Postgres-gebaseerde queue (of simpele cron) | Geen extra infrastructuur |
| Frontend | **Next.js (React) + Tailwind**, als PWA | Werkt op gsm en desktop. Mobile native pas later. |
| Grafieken | uPlot of ECharts (performant bij lange tijdreeksen) | Power-streams en de PD-curve |
| Kaarten | MapLibre GL + gratis/goedkope tiles | Parcours en beklimmingen |
| AI | LiteLLM in de `ai-gateway`-module | Wisselen van provider en model via config |
| Tests | pytest (golden tests op fysiologie) + Playwright (screenshot-lus vanaf S0, E2E later) | |
| CI | GitHub Actions: lint, tests en evals. Optioneel Claude Code GitHub Action voor PR-review. | |

Alternatieven (bv. alles in TypeScript) kunnen. Leg de keuze vast in `DECISIONS.md` (ADR-001).

## 8. Repo-structuur
```
eddyquoi/
├── CLAUDE.md                  # regels + werkwijze (altijd geladen door Claude Code)
├── STATUS.md                  # huidige slice, volgende acties, open vragen
├── docs/
│   ├── PRODUCT.md             # visie, MVP, slices, backlog, businesscase
│   ├── ARCHITECTURE.md        # dit document
│   ├── DECISIONS.md           # ADR-light log + rebuild-lessen
│   ├── research/              # research-nota's (stap 1)
│   ├── specs/                 # één spec per slice (+ _TEMPLATE.md)
│   └── plans/                 # één bouwplan per slice
├── backend/                   # ontstaat bij de eerste backend-slice
│   ├── eddy/
│   │   ├── ingest/  metrics/  planner/  adapt/  routes/  goals/  ai_gateway/  events/  channels/
│   │   └── api/
│   └── tests/  (golden/ met referentie-FIT's en verwachte waarden)
├── web/                       # Next.js, ontstaat bij de eerste UI-slice
├── evals/                     # evalsets per LLM-feature (vanaf de eerste LLM-feature)
└── .claude/
    ├── skills/                # eddy-training, eddy-merk
    └── settings.json          # permissies + plugins voor lokaal gebruik (in de cloud: via het claude.ai-account)
```

## 9. Datamodel (eerste versie, kern)
- `athlete`: id, gewicht, ftp, lthr, max_hr, ambitieprofiel, beschikbaarheid (json)
- `activity`: id, athlete_id, start, sport, duur, source (`strava`|`garmin_terra`|`fit`|`intervals`|…), derived_from_strava, fit_path, samenvatting (np, if, tss, …)
- Elke afgeleide tabel (`power_curve_point`, `fitness_day`, …) draagt ook `derived_from_strava` (true zodra minstens één input een Strava-rit is zonder Garmin- of FIT-tegenhanger na dedup; ADR-009).
- `activity_stream`: activity_id, kolommen (tijd, watt, hr, cadans, snelheid, hoogte, lat/lon). Opslag als Parquet in storage, met de samenvatting in de DB.
- `power_curve_point`: athlete_id, duur_s, watt, datum, activity_id
- `fitness_day`: athlete_id, datum, ctl, atl, tsb, ramp
- `goal`: id, athlete_id, type, prioriteit (A/B/C), datum, route_id, demand_profile (json), paceplan (json)
- `route`: id, gpx_path, geom (PostGIS), afstand, hm
- `climb`: id, naam, geom, lengte, hm, gem_pct, max_pct, score, regio, bron, status (kandidaat/goedgekeurd)
- `route_climb`: route_id, climb_id, km_start
- `plan` / `planned_workout`: datum, workout_id, doel-TSS, fase, status (gepland/gedaan/aangepast/gemist), reden
- `workout`: structuur (json: stappen met duur en % FTP), tags (vo2, sweetspot, …), poging (nullable)
- `quick_action`: type (ziek, weer_beter, drukke_week, vakantie), start, einde (vervangt `checkin`, die vervalt met ADR-010)
- `commute_setting`: thuis- en werklocatie, match-straal (woon-werk achteraf herkennen, ADR-010)
- `event`: id, type, payload, created_at, verwerkt
- `ai_call`: alias, model, tokens, kost, feature, cache_hit, latency

## 10. Schaalbaarheid zonder over-engineering
- **Nu:** één backend, één DB, jobs via Postgres.
- **Bij de eerste pijn:** zware jobs (FIT-verwerking, klimdetectie over regio's) naar een aparte worker-container met dezelfde codebase.
- **Later:** de module met een eigen schaalprofiel (bv. `routes` of de `ai-gateway`) loskoppelen als service. De interface bestaat al, want de modulegrenzen zijn vanaf dag 1 hard.
- **Agent-interoperabiliteit:** stel de engine-functies later beschikbaar als **MCP-server**. Dan kunnen je eigen coach-agent, Claude en eventueel externe agents dezelfde tools gebruiken.

## 10bis. Reviewchecks en kostencheck
**Bij elke PR-review (reviewer-agent):**
- Modulegrenzen: modules importeren alleen elkaars `api.py`.
- Geen provider-SDK buiten `ai_gateway`: zoek naar `openai`, `anthropic`, `litellm`.
- Elke nieuwe LLM-call heeft een modelalias + een ADR-regel ("waarom niet niveau 0/1") + een evalset + een sjabloon-fallback.
- Strava-firewall (ADR-009): nieuwe data heeft `source` + `derived_from_strava`; geen pad naar `ai_gateway` of een ML-set dat de guard omzeilt; de tests ervoor zijn groen.
- Elke migratie heeft een rollback.
- Nieuwe dependencies zijn verantwoord (één regel uitleg in de PR).

**Kostencheck** (op vraag, en bij elke AI-feature): een tabel `post | huidig | budget | actie`, met telkens het goedkopere alternatief één niveau lager op de escalatieladder.

**Rebuild (G3):** een moduletabel `module | behouden/refactoren/herbouwen | waarom | kost`.

## 11. Tools en diensten
| Tool | Rol | Wanneer | Kost (indicatief, check) |
|---|---|---|---|
| **GitHub** (+ app op je gsm) | Repo, PR's (Merge = G2), issues voor frictie/bugs/ideeën | Nu | Gratis |
| **Claude Code op het web** (claude.ai/code) | De werkplaats: specs, UI in code, Figma, plannen, PR's. Geen installatie nodig. | Nu | In je Claude-abonnement |
| **Claude-project "Eddy AI"** | Denken, research, interviews, weekreview, retro (G3). `docs/` via de GitHub-koppeling ("Sync now"). | Nu | In je Claude-abonnement |
| **Figma** | Feedback via comments (G1) op de gekozen S0-richting en op de schermen per slice; tokens komen uit `docs/design-system.md` | Vanaf S0 (na de keuze) | Gratis plan kan; betaalde seat geeft meer MCP-functies (check) |
| **Intervals.icu** | Jouw ritdata + referentie om onze metrics te valideren | Vanaf S1/S2 | Gratis |
| **Strava API-app** | Ritten importeren (nooit naar AI/ML, ADR-009) | S2 | Ontwikkelaarsabonnement (prijs te checken) |
| **Terra** | Garmin-ritten importeren | S2 | Prijs te checken vóór S2; DPA vóór de beta |
| **Wachtwoordbeheerder** | API-sleutels (Intervals, Supabase, LLM) | Nu | Gratis/klein |
| **Supabase** | Postgres + PostGIS, auth, opslag van FIT-bestanden | Vanaf de eerste backend-slice | Gratis tier |
| **Vercel** | Frontend + **preview-URL per PR** (ook voor de 3 S0-richtingen) | Vanaf S0 | Gratis tier |
| **Backend-host** (Fly.io/Railway/Render of kleine VPS) | De FastAPI-backend | Vanaf de eerste backend-slice | ~€0–10/maand |
| **LLM-provider (open-weights) + LiteLLM** | Pas vanaf S8 (ai-gateway) | S8 | Cents per maand in Build 1 |
| **Meta Cloud API** (WhatsApp) | Kanaal `channels/whatsapp` (ADR-012) | S6b (testnummer), beta | €0 voor dogfood (1.000 gratis antwoorden/maand); daarna ± $0,02 per bericht in België, indicatief |
| **Ollama** (optioneel, lokaal) | Gratis lokaal testen met een klein model | Optioneel | Gratis |

**Later (bewust nog niet):** PostHog en Sentry (bij een beta), Garmin Connect Developer Program rechtstreeks (Build 3–4), Apple Health en WHOOP via Terra (na G3), weer-API (nudge "regen zaterdag"), domein + merkcheck "Eddy" + betaalprovider (vóór publiek gebruik).

**Bewust niet:** Jira, Notion, Slack, Docker/Kubernetes, aparte projectmanagement-tools.
