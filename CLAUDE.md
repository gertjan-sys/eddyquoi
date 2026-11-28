# CLAUDE.md: Eddy AI

## Project
Eddy AI is een AI-first, goedkoop en modulair ecosysteem voor wielertoeristen: adaptieve training (zoals JOIN) plus diepe prestatie-analyse (zoals Intervals.icu). De productowner is een ervaren PM die nieuw is in code. Leg technische keuzes kort en helder uit, en stel bij keuzes altijd opties met een aanbeveling voor.

Lees bij twijfel:
- `docs/product/` (visie, slices, scenario's)
- `docs/architecture/` (architectuur, kosten)
- `docs/product/FYSIOLOGIE_KADER.md`
- `STATUS.md`
- `DECISIONS.md`

## Werkwijze (verplicht)
- **Plan mode eerst** voor elke slice of elke wijziging aan meerdere bestanden. Wacht op akkoord.
- **Gate 1:**
  - Implementeer een slice alleen als `docs/GATES.md` voor die slice `G1 APPROVED` toont.
  - Is dat niet zo: stop en meld wat ontbreekt.
  - Een override kan alleen met een expliciete instructie en een notitie in `DECISIONS.md`.
- **Branches:** `slice/S<n>-<kort>`, `fix/<kort>`, `chore/<kort>`. Nooit direct op `main` committen.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `test:`, `chore:`, `docs:`), in het Engels.
- **Afsluiten:** werk `STATUS.md` bij na elke slice. Bij een architectuurkeuze komt er een ADR in `DECISIONS.md`.

## Architectuurregels
- **Modulaire monoliet.** Modules in `backend/eddy/`: `ingest`, `metrics`, `planner`, `adapt`, `routes`, `goals`, `ai_gateway`, `events`, `api`.
  - Modules importeren alleen elkaars publieke interface (`<module>/api.py`). Nooit interne bestanden van een andere module.
  - Cross-module effecten lopen via events (outbox-tabel `event`).
- **Pure domeinkern:** `metrics`, `planner`, `adapt` en `routes` hebben geen DB- of netwerkcode. Het zijn pure functies met getypeerde input en output (pydantic/dataclasses).
- **Config boven code:**
  - Fysiologische drempels, ETM-verdeling, budgetvensters en ambitieprofielen staan in `planner/config.yaml` / `adapt/config.yaml`.
  - Modelaliassen staan in `ai_gateway/config.yaml`.

## AI-regels (escalatieladder)
- Niveau 0 deterministisch → 1 klassieke ML → 2 klein LLM → 3 groot LLM (alleen offline of batch).
- **Elke LLM-call gaat via `ai_gateway`.** Nooit een provider-SDK direct in een andere module aanroepen.
- **Het LLM rekent nooit.** Getallen komen uit engine-functies. LLM-voorstellen die het plan wijzigen, gaan langs `adapt.guardrails`.
- **Elke nieuwe AI-feature heeft nodig:**
  - een ADR-regel ("waarom niet niveau 0/1")
  - een evalset in `evals/<feature>/`
  - een sjabloon-fallback
- **Budget:** respecteer `ai_gateway/config.yaml` (`budgets`). Wordt het budget overschreden, val dan terug op het sjabloon.

## Data en veiligheid
- Secrets staan alleen in `.env` (staat in `.gitignore`). Gebruik `.env.example` voor documentatie.
- **Geen Strava-API-data voor AI-features.** De bronnen zijn FIT-upload, de Intervals.icu-API en (later) Garmin.
- OSM-afgeleide data krijgt een ODbL-bronvermelding.
- Gebruikersdata is standaard alleen zichtbaar voor de eigenaar (Supabase RLS).

## Stack en commando's
> Werk deze sectie bij zodra het skelet bestaat (fase 5).
- Backend: Python 3.12, FastAPI, pytest
  - `cd backend && pytest`
  - `ruff check .`
- Frontend: Next.js + Tailwind
  - `cd web && npm run dev`
  - `npm run lint`
  - `npm test`
- Evals: `python -m eddy.ai_gateway.evals <feature>`

## Testen
- Golden tests in `backend/tests/golden/`: echte FIT-bestanden met de verwachte NP/TSS/piekwaarden (bron: Intervals.icu, max 2% afwijking).
- Fysiologie-scenario's uit `docs/product/scenarios.md` zijn tests voor `planner` en `adapt`.
- Domeinlogica schrijf je test-first.

## Team: orchestrator + 2 agents
- **Deze hoofdsessie is de orchestrator.** Volg de skill `eddy-orchestrator`:
  - begin met de kopregel
  - lees `STATUS.md` + `docs/GATES.md`
  - delegeer met de briefing-template
  - gates en beslissingen gebeuren hier, met de gebruiker
- **Subagents** (nesten staat uit in `.claude/settings.json`). Ze kunnen de gebruiker niets vragen en rapporteren terug.
  - `pm-agent` (wat en waarom): voorgeladen `eddy-product` en `eddy-qa`; op aanvraag `eddy-fysiologie`, `eddy-ux`, `eddy-marketer`
  - `build-agent` (hoe en of het werkt): voorgeladen `eddy-dev` en `eddy-qa`; op aanvraag `eddy-architectuur`
  - Beide gebruiken `eddy-skillverbetering` voor research naar hun eigen skills (alleen naar `proposals/`).
- **Proces:**
  - 0 Setup → 1 Ontdekken → 2 Specificeren (G1) → 3 Bouwen (eerst PLAN, dan BOUW; G2) → 4 Leren (G3)
  - Zie `docs/STAPPENPLAN_EN_GATES.md` en `docs/TOOLS_EN_WERKRITME.md`.
- **Gates:** `docs/GATES.md` is de bron van waarheid. **Alleen de gebruiker** zet APPROVED, en de orchestrator noteert het.
- **Kennisgaten** gaan naar `docs/kennisgaten.md`. Research-rondes via `proposals/` + één PR.
- **Productkern:**
  - trainingsbudget (7/28 d, volume + samenstelling) + dagelijks keuzemenu
  - weekplan-moment + max 2–3 nudges per week
  - de ETM
  - ambitieprofielen
  - de relatieve conditiescore (prestatie + trainingsbasis)
  - 3 insight-kaarten
  - AI-coach = Build 2
- **Doelgroep:** de drukke renner (midweek hometrainer/woon-werk, 1 lange rit ≤ 70 km). Keuze, niet streng, proactief planadvies. UI-copy volgt `docs/product/PROPOSITIE_EN_BOODSCHAP.md`.
