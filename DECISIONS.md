# DECISIONS (ADR-light, nieuwste bovenaan)

## ADR-004c: Team = orchestrator + PM-agent + Build-agent (27/11/2026) · Status: Aanvaard
Context: een eerdere opzet met 4 rol-agents was te complex voor een eerste app.
Beslissing: de hoofdsessie is de orchestrator (skill eddy-orchestrator). Er zijn 2 subagents: pm-agent en build-agent, met 9 skills (product, qa (gedeeld), fysiologie, ux, marketer, architectuur, dev, orchestrator, skillverbetering). Proces in 4 stappen (ontdekken, specificeren, bouwen, leren) met 3 gates. docs/GATES.md is de bron van waarheid. Research-rondes via proposals/ + één PR; handmatig tot Build 1.
Gevolgen: minder coördinatie, duidelijke verantwoordelijkheden; skills verbeteren zich via gecureerde research met goedkeuring van de gebruiker.

## ADR-000: Werkwijze en principes (Status: Aanvaard)
Context: eerste AI-gedreven app; build-to-rebuild.
Beslissing: deterministisch → ML → klein LLM → groot LLM; één ai-gateway; modulaire monoliet; Gate 1 vóór bouw per slice.
Gevolgen: iets meer discipline vooraf, veel lagere kosten en makkelijke modelupgrades.
Herzien wanneer: na Gate 3 van Build 1.

## ADR-005: AI-coach-chat in Build 2, niet in Build 1 (27/11/2026) · Status: Voorgesteld
Context: de coach is een kerndroom, maar ook het grootste kostenrisico.
Beslissing: Build 1 = budget + keuzemenu + ETM + ambitiespectrum + relatieve score + insights. De coach komt in Build 2, bovenop een engine die als tools aanroepbaar is (later een MCP-server).
Gevolgen: eerst een stabiele, goedkope engine; de coach erft gratis de guardrails.

## ADR-004b: Agent-opzet v1 (27/11/2026) · Status: Vervangen door ADR-004c
Beslissing: de hoofdsessie = PM-lead/orchestrator; 4 subagents (fysioloog, ux-designer, researcher, tech-reviewer), één laag diep; 5 projectskills; maandelijkse kennisverversing via _inbox/ + een PR.
Reden: subagents kunnen de gebruiker geen vragen stellen, dus de gates horen in de hoofdsessie. Een architect-subagent is overbodig door plan mode.
