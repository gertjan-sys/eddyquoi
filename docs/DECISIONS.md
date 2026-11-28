# DECISIONS (ADR-light, nieuwste bovenaan)

> **Formaat:** `## ADR-<nnn>: <titel> (<datum>) · Status: Voorgesteld | Aanvaard`, daarna: Context · Opties A/B/C · Aanbeveling + reden · Gevolgen (kosten/complexiteit/rebuildbaarheid) · Herzien wanneer.

## ADR-007: Vereenvoudigde opzet v2: eigen domeinkennis, extern vakmanschap (28/11/2026) · Status: Aanvaard
Context: de opzet met orchestrator-skill, pm-agent, build-agent en 9 eigen skills was te zwaar voor één persoon die zijn eerste app bouwt. Superpowers (obra, MIT) levert een beproefd bouwproces: spec → plan → test-first bouwen → review → PR. Gertjan wil geen specs en geen PR's lezen; wel feedback geven in Figma en zelf op Merge klikken.
Beslissing:
- Eigen skills alleen voor kennis die niemand anders heeft: `eddy-training` (fysiologie, ETM) en `eddy-merk` (doelgroep, propositie, toon, design). Al de rest uit `docs/` en `CLAUDE.md`.
- Vakmanschap van buiten, als plugins in het claude.ai-account: Superpowers, frontend-design, Figma, Product Management en Design. Cloudsessies installeren geen plugins uit de repo; `.claude/settings.json` zet ze alleen aan voor lokaal gebruik.
- Geen eigen subagents en geen orchestrator-skill; `CLAUDE.md` legt de werkwijze vast en gaat voor op de plugins.
- Gates: G1 = Gertjans feedback in Figma tot "design goed" (geen spec-review) · G2 = review door een aparte reviewer-agent, Gertjan klikt op Merge · G3 = retro na een build.
- Bouwen in Claude Code op het web (claude.ai/code); geen lokale installatie nodig.
Gevolgen: veel minder te onderhouden; geen menselijke codereview (vangnet: test-first, reviewer per taak en per PR, golden tests, G3); afhankelijk van Superpowers (uit te zetten met één regel).
Vervangt: ADR-004c.
Herzien wanneer: bij de retro (G3) van Build 1.

## ADR-004c: Team = orchestrator + PM-agent + Build-agent (27/11/2026) · Status: Vervangen door ADR-007
Context: een eerdere opzet met 4 rol-agents was te complex voor een eerste app.
Beslissing: de hoofdsessie is de orchestrator (skill eddy-orchestrator). Er zijn 2 subagents: pm-agent en build-agent, met 9 skills (product, qa (gedeeld), fysiologie, ux, marketer, architectuur, dev, orchestrator, skillverbetering). Proces in 4 stappen (ontdekken, specificeren, bouwen, leren) met 3 gates. docs/GATES.md is de bron van waarheid. Research-rondes via proposals/ + één PR; handmatig tot Build 1.
Gevolgen: minder coördinatie, duidelijke verantwoordelijkheden; skills verbeteren zich via gecureerde research met goedkeuring van de gebruiker.

## ADR-000: Werkwijze en principes (Status: Aanvaard)
Context: eerste AI-gedreven app; build-to-rebuild.
Beslissing: deterministisch → ML → klein LLM → groot LLM; één ai-gateway; modulaire monoliet; Gate 1 vóór bouw per slice (G1 herdefinieerd door ADR-007: design-feedback in Figma, alleen bij slices met schermen).
Gevolgen: iets meer discipline vooraf, veel lagere kosten en makkelijke modelupgrades.
Herzien wanneer: na Gate 3 van Build 1.

## ADR-005: AI-coach-chat in Build 2, niet in Build 1 (27/11/2026) · Status: Voorgesteld
Context: de coach is een kerndroom, maar ook het grootste kostenrisico.
Beslissing: Build 1 = budget + keuzemenu + ETM + ambitiespectrum + relatieve score + insights. De coach komt in Build 2, bovenop een engine die als tools aanroepbaar is (later een MCP-server).
Gevolgen: eerst een stabiele, goedkope engine; de coach erft gratis de guardrails.

## ADR-004b: Agent-opzet v1 (27/11/2026) · Status: Vervangen door ADR-004c
Beslissing: de hoofdsessie = PM-lead/orchestrator; 4 subagents (fysioloog, ux-designer, researcher, tech-reviewer), één laag diep; 5 projectskills; maandelijkse kennisverversing via _inbox/ + een PR.
Reden: subagents kunnen de gebruiker geen vragen stellen, dus de gates horen in de hoofdsessie. Een architect-subagent is overbodig door plan mode.

---

# Rebuild-lessen
Per build: wat werkte, wat schuurde, wat we de volgende keer anders doen. Wordt ingevuld bij de retro (G3).

## Build 1
- (vul aan tijdens het zelf gebruiken)
