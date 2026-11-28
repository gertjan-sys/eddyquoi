---
name: eddy-dev
description: Bouwwerkwijze voor Eddy: werkritme per slice (branch, plan, test-first, bouwen, CI, PR, preview), git-conventies, lokale setup, debuggen en Figma MCP gebruiken. Gebruikt door de Build-agent.
---

# Eddy-dev (versie 1.0)

De vaste codeerregels staan in `CLAUDE.md` (die worden altijd geladen). Deze skill beschrijft **hoe** we bouwen.

## Werkritme per slice
1. **Check G1:** `docs/GATES.md` toont `APPROVED` voor de slice. Zo niet: stop en meld het aan de orchestrator.
2. **Branch:** `git switch -c slice/S<n>-<kort>` (nooit op `main`).
3. **PLAN-modus** (de orchestrator vraagt eerst alleen een plan; dan wijzig je niets):
   - de bestanden en modules
   - de migraties (met rollback)
   - de events
   - de tests (uit het testplan)
   - de risico's
   - de geschatte omvang

   Max 1 pagina. Wacht op akkoord.
4. **BOUW-modus:**
   - a) Tests eerst, volgens het testplan (`eddy-qa`).
   - b) Implementeer in kleine commits (Conventional Commits, Engels): `feat:`, `fix:`, `test:`, `chore:`, `docs:`.
   - c) Lees voor de UI de Figma-frames via de Figma MCP (layout, variabelen, componenten). Gebruik de tokens, niet "op het oog".
   - d) Draai de lint en alle tests, en fix tot alles groen is.
5. **PR:** push en open een PR met de template: de bewijstabel AC → test, een handmatige check van 5 min voor de gebruiker, de preview-URL (Vercel) en de impact op kosten.
6. **Review:** `eddy-qa` (bewijs, Definition of Done) + `eddy-architectuur` (grenzen, kosten) → een rapport aan de orchestrator.
7. **Na de merge** (de gebruiker keurt goed = G2): werk `STATUS.md` en `GATES.md` bij. Bij de laatste slice van een build: `git tag build-N`.

## Lokale setup en commando's
> Werk dit bij zodra het skelet bestaat.
- Backend:
  - `cd backend && python -m venv .venv && source .venv/bin/activate && pip install -e ".[dev]"`
  - `pytest`
  - `ruff check .`
- Frontend:
  - `cd web && npm install && npm run dev`
  - `npm run lint`
  - `npm test`
- **Secrets:** alleen in `.env`, volgens `.env.example`. Leg nooit sleutels vast in code, logs of PR's.

## Debuggen
1. Lees de volledige foutmelding of stacktrace.
2. Reproduceer het probleem met een falende test.
3. Fix het.
4. Zorg dat de test groen wordt.
5. Leg het in 1 zin uit aan de gebruiker (die leert mee).

Na 2 mislukte pogingen: stop, vat samen wat je weet, en vraag via de orchestrator om richting.

## Grenzen
- Geen features buiten de spec.
- Geen nieuwe dependency zonder een regel uitleg in de PR.
- Geen LLM-calls buiten `ai_gateway`.
- Geen wijzigingen aan `docs/product/` (dat is van de PM-agent). Meld afwijkingen.
- Ontbrekende kennis: zet een regel in `docs/kennisgaten.md`.

## Research (voor `eddy-skillverbetering`)
**Whitelist:** officiële documentatie van Python, FastAPI, pytest, ruff, Next.js, React, Tailwind, Playwright, GitHub Actions, Vercel, Supabase, Figma MCP en Claude Code.

## Changelog
- 1.0 (2026-11-27): eerste versie.
