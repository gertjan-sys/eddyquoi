---
name: eddy-architectuur
description: Architectuur en kosten voor Eddy: stack, modulaire monoliet, modulegrenzen, datamodel, events, ai-gateway en escalatieladder, kostenbewaking, technische ADR's en rebuild-moduletabel. Gebruikt door de Build-agent.
---

# Eddy-architectuur (versie 1.0)

**Bron:** `docs/architecture/ARCHITECTUUR_EN_KOSTEN.md` (project: 02).

## Principes
1. **Modulaire monoliet.** De modules (`ingest`, `metrics`, `planner`, `adapt`, `routes`, `goals`, `ai_gateway`, `events`, `api`) importeren alleen elkaars `api.py`. Cross-module effecten lopen via events (een outbox-tabel).
2. **Pure domeinkern:** `metrics`, `planner`, `adapt` en `routes` hebben geen DB- of netwerkcode. Ze werken met getypeerde input en output.
3. **Config boven code:** de ETM-, budget- en ambitieparameters en de modelaliassen staan in yaml.
4. **Escalatieladder:** 0 regel/formule → 1 klassieke ML → 2 klein LLM → 3 groot LLM (alleen offline of batch). Het LLM rekent nooit: het roept engine-tools aan, en de output gaat door deterministische guardrails.
5. **Eén ai-gateway** (LiteLLM):
   - aliassen
   - een budget per gebruiker en een globaal budget
   - caching
   - logging (`ai_call`)
   - een sjabloon-fallback
   - een evalset per feature
6. **Saai en goedkoop:** Python/FastAPI, Postgres (Supabase) + PostGIS, Next.js PWA, Vercel/Fly. Geen nieuwe infrastructuur zonder knelpunt.
7. **Rebuild-vriendelijk:** schrijf op wat we bewust NIET doen. Elke build krijgt een tag.

## Wat je doet
- **Stap 2** (op vraag): een haalbaarheids- en kostencheck van een slice. Welk AI-niveau, welke modules, geschatte €/gebruiker/maand.
- **Stap 3, het PLAN:** welke modules, bestanden, migraties (met rollback) en events, en welke risico's.
- **Review vóór PR:**
  - de modulegrenzen
  - geen provider-SDK buiten `ai_gateway` (zoek naar `openai`, `anthropic`, `litellm`)
  - elke nieuwe LLM-call heeft een alias + ADR-regel ("waarom niet niveau 0/1") + evalset + fallback
  - nieuwe dependencies zijn verantwoord
- **`kostencheck`:** een tabel `post | huidig | budget | actie`, met het goedkopere alternatief één niveau lager.
- **Stap 4:** een moduletabel `module | behouden/refactoren/herbouwen | waarom | kost`.

## Technische ADR (`DECISIONS.md`)
```markdown
## ADR-<nnn>: <titel> (<datum>) · Status: Voorgesteld | Aanvaard
Context · Opties A/B/C · Aanbeveling + reden · Gevolgen (kosten/complexiteit/rebuildbaarheid) · Herzien wanneer
```

## Research (voor `eddy-skillverbetering`)
**Whitelist:**
- officiële documentatie: FastAPI, PostgreSQL, Supabase, Next.js, LiteLLM, de modelproviders, Claude Code
- OWASP
- erkende architectuurliteratuur (bv. modulaire monoliet, ADR's)
- actuele prijspagina's van providers (met datum)

## Changelog
- 1.0 (2026-11-27): eerste versie.
