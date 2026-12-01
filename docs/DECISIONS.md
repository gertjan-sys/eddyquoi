# DECISIONS (ADR-light, nieuwste bovenaan)

> **Formaat:** `## ADR-<nnn>: <titel> (<datum>) · Status: Voorgesteld | Aanvaard`, daarna: Context · Opties A/B/C · Aanbeveling + reden · Gevolgen (kosten/complexiteit/rebuildbaarheid) · Herzien wanneer.

## ADR-014: Het Claude-project mag documenten rechtstreeks in de repo zetten (01/12/2026) · Status: Aanvaard
Context: tot nu toe leverde het Claude-project elke repo-wijziging als briefing voor Claude Code. Voor documenten (requirements, stijlrichtingen, notities) betekende dat: Gertjan moest bestanden zelf in GitHub plakken of uploaden. Dat is frictie zonder meerwaarde.
Opties:
- A: alles via briefings, zoals nu. Veilig, maar Gertjan sleept met bestanden.
- B: het Claude-project zet documenten zelf op een branch in de repo; Claude Code neemt ze mee in zijn PR.
- C: het Claude-project schrijft alles zelf, ook code. Botst met de werkwijze per slice (test-first, reviewer, G2).
Aanbeveling: B (beslist door Gertjan op 01/12/2026).
Beslissing:
- Het Claude-project mag **alleen documenten** schrijven: `docs/`, `STATUS.md`, en de skills/`CLAUDE.md` als een briefing dat expliciet vraagt. **Nooit code, nooit config die de app gebruikt, nooit op `main`.**
- Altijd op een branch `chore/<kort>` (of `docs/<kort>`), met een Conventional Commit (`docs:`). Geen eigen PR nodig als de branch het startpunt is van een Claude Code-PR; anders een PR die Gertjan merget.
- Werk dat Claude Code moet doen (bouwen, regels in het kader wijzigen met scenario + test, Figma) blijft een **briefing** in een codeblok. De briefing noemt de branch met de inputbestanden.
- Regelwijzigingen aan `eddy-training` blijven lopen via label + bron + scenario + test (kader §13); het Claude-project zet zo'n wijziging niet stil in de skill.
Gevolgen: minder handwerk voor Gertjan; het Claude-project heeft schrijfrechten op de repo (alleen via branches). Kosten: €0. Rebuild: met één regel terug te draaien.
Vervangt deels: de projectinstructie "Jij schrijft niet in de repo" (claude.ai-project, v2). Gertjan past die tekst in het project aan.
Herzien wanneer: bij de retro (G3) van Build 1.

## ADR-009: Strava-API + Terra, met een data-herkomst-firewall (28/11/2026) · Status: Aanvaard
Context: renners willen hun ritten niet handmatig uploaden; Strava en Garmin zijn waar hun data zit. Garmin-data via Intervals.icu wordt waarschijnlijk geblokkeerd en het Garmin Developer Program neemt geen nieuwe aanvragen aan (`docs/research/02_data_en_integraties.md`). De Strava-API-voorwaarden verbieden Strava-data "direct of indirect" te gebruiken voor AI/ML, terwijl Eddy AI-first is.
Opties:
- A: geen Strava, Garmin pas wanneer het Developer Program weer opent (de vorige lijn). Veilig, maar meer frictie bij de import.
- B: Strava via een eigen API-app + Garmin via de aggregator Terra, met een harde firewall die Strava-data weghoudt van elke AI/ML.
- C: alles via Terra, ook Strava. Eén koppeling, maar dezelfde Strava-voorwaarden blijven gelden en we zijn verder van de bron.
Aanbeveling: B (beslist door Gertjan op 28/11/2026). Minder importfrictie, en de AI-beperking wordt in code afgedwongen in plaats van op afspraak.
Beslissing:
- **Strava** via een eigen Strava-API-app (Standard-tier, met Strava-ontwikkelaarsabonnement; max 10 atleten tot Strava de app heeft gereviewd).
- **Garmin** via de Terra-API. **Intervals.icu** blijft optioneel.
- **Apple Health en WHOOP** via Terra: pas na G3. Apple vraagt een native/iOS-wrapper → ADR-001 (stack, nog open) dan herbekijken.
- **Harde voorwaarde: data-herkomst-firewall.** De Strava-API-voorwaarden verbieden Strava-data direct of indirect te gebruiken voor AI/ML. Daarom:
  - a) Elke activiteit en elke afgeleide metric draagt `source` (`strava` | `garmin_terra` | `fit` | `intervals` | …) en `derived_from_strava: bool` (true zodra minstens één input een Strava-rit is zonder Garmin- of FIT-tegenhanger na dedup). De vlag plant zich voort door `metrics` (bv. CTL van een dag met één Strava-rit = true).
  - b) `ai_gateway` weigert elke payload met data waarvoor `derived_from_strava=true` (exception + log), afgedwongen in code, niet op afspraak.
  - c) ML-trainingssets (bv. een later voorkeurmodel) sluiten rijen met `derived_from_strava=true` uit.
  - d) Dedup: dezelfde rit van Garmin en Strava (start ±2 min, afstand ±2%) → de Garmin-kopie is canoniek, de Strava-kopie valt weg.
  - e) Gebruikers met alleen Strava-data krijgen de sjabloonuitleg (niveau 0) in plaats van de LLM-feature "leg uit".
  - f) Strava-data is alleen zichtbaar voor de atleet die er eigenaar van is (Supabase RLS; geen deling, geen ranglijsten).
- **Verplichte tests in de S2-spec** (nu nog geen code): de gateway weigert een payload met Strava-afgeleide data; dedup verkiest Garmin; de ML-export sluit Strava-afgeleide rijen uit.
Waarom geen AI-feature-ADR-regel: deze ADR voegt geen LLM-call toe; hij beperkt welke data de bestaande gateway mag krijgen.
Gevolgen: Terra is verwerker van gezondheidsdata → een verwerkersovereenkomst (DPA) is nodig vóór de beta. Te checken: de Terra-prijzen, de continuïteit van Garmin-toegang via Terra en hoe ver de Garmin-historiek teruggaat. Kosten: Strava-ontwikkelaarsabonnement + Terra-abonnement (nog te bevestigen, vóór S2 in de kostentabel). Extra complexiteit: de herkomstvlag in het datamodel en in `metrics`, en een guard in `ai_gateway`. Dit is geen juridisch advies; de Strava API Agreement opnieuw nalezen vóór de beta.
Vervangt deels: het principe "Geen Strava-API-data" in `CLAUDE.md` en conclusie 3 van `docs/research/02_data_en_integraties.md` ("geen Strava, geen Garmin-API in Build 1").
Herzien wanneer: vóór de beta (Strava-voorwaarden, DPA met Terra) en bij de retro (G3) van Build 1.

## ADR-008: Design: code-first richtingen + designreview-skills (28/11/2026) · Status: Aanvaard (code-first S0, screenshot-lus, één tokenbron, moodboard) · Voorgesteld (designreview-skills)
Context: Gertjan is niet tevreden met de designkwaliteit van de S0-richtingen in Figma (ronde 1 en 2). Statische Figma-frames, door een agent getekend, missen echte letters, beweging, dark mode en het gevoel op een gsm. Er is ook geen vaste lus waarin de agent zijn eigen werk bekijkt vóór Gertjan het ziet.
Opties:
- A: Figma-first blijven, met een strengere review-checklist. Goedkoop, maar lost het "statisch en niet gevoeld"-probleem niet op.
- B: code-first richtingen met preview-URL's, Figma alleen voor feedback op de gekozen richting, plus een screenshot-lus en designreview-skills.
- C: richtingen zowel in Figma als in code. Dubbel werk en twee bronnen voor tokens.
Aanbeveling: B. Je beoordeelt een richting op je gsm met echte letters en beweging, de agent ziet zijn eigen resultaat, en de tokens krijgen één bron.
Beslissing (bij aanvaarding van B):
- **S0 code-first:** de 3 stijlrichtingen worden Next.js-pagina's (Vandaag + Score/insights) gebouwd met `frontend-design`, elk met een preview-URL. Per richting een concreet tokenblok in `docs/design-system.md`.
- **Figma voor feedback, niet voor verkennen:** de gekozen richting gaat via `figma-generate-design` naar Figma voor G1.
- **Eén bron voor tokens:** na S0 is `docs/design-system.md` de enige bron; Tailwind-thema en Figma-variabelen worden daaruit afgeleid.
- **Screenshot-lus:** bij elke UI eerst Playwright-screenshots (390 px, light + dark), zelf beoordelen tegen `eddy-merk` §5, minstens 1 verbeterronde vóór de link naar Gertjan.
- **Designreview-skills** (na goedkeuring): `impeccable` (pbakaus, Apache 2.0) met `critique` + `polish` vóór G1; `web-design-guidelines` (vercel-labs) in de reviewer vóór G2. Als projectskill in `.claude/skills/`, vastgepinde versie, zonder de impeccable-hook. Bij een botsing wint `eddy-merk`.
- Onderzoek: `docs/research/03_design_review_skills.md`.
- **Moodboard:** `docs/design/moodboard/` met 8–12 referentiebeelden van Gertjan (geen concurrenten, geen merklogo's).
Waarom geen AI-feature-ADR-regel: dit zijn bouwhulpmiddelen, geen LLM-calls in de app; kosten €0 extra in de app.
Gevolgen: S0 brengt het `web/`-skelet (Next.js + Tailwind) en Vercel-previews naar voren (Vercel Hobby: €0); Gertjan moet Vercel één keer koppelen aan de repo. Wat er in S0 gebouwd wordt, is wegwerpcode voor de richtingen; de gekozen tokens blijven. De oudere Figma-first teksten (PRODUCT.md §9, ARCHITECTURE.md §11, de S0-spec) zijn overschreven, niet bewaard naast de nieuwe aanpak. `impeccable` leest `docs/PRODUCT.md` als zijn productcontext en zoekt een `DESIGN.md`: we laten hem geen `DESIGN.md` schrijven, zodat `docs/design-system.md` de enige bron blijft.
Vervangt: de Figma-first aanpak voor S0 in `eddy-merk` → `references/design.md` §4 (vorige versie).
Herzien wanneer: na G1 van S0 en bij de retro (G3) van Build 1.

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
