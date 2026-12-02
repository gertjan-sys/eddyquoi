# CLAUDE.md: Eddy AI

## Project
Eddy is een AI-first, goedkope en modulaire trainingsapp voor wielertoeristen: adaptieve training (zoals JOIN) plus diepe prestatie-analyse (zoals Intervals.icu), in één journey: doel → paceplan → trainingsbudget (ETM, in de UI het weekdoel) → vandaag: kies je duur, krijg je training → export naar je toestel → analyse → plan past zich aan.

**Doelgroep:** de drukke, gedreven renner. Midweek korte trainingen (typisch 45–75 min, vaak op de hometrainer) en/of woon-werk, in het weekend één lange rit (≤ 70 km). Keuze, niet streng, wel proactief planadvies. Tijd is variabele 1; trainingen zijn locatie-agnostisch en **export is first-class** (Zwift, Garmin/Wahoo, via Intervals.icu naar het toestel) (ADR-010).

**Productowner:** Gertjan, ervaren PM, nieuw in code. Praat Nederlands met hem. Leg technische keuzes kort uit en geef bij elke keuze opties met een aanbeveling. Code, commits en identifiers in het Engels.

## Waar staat wat
| Wat | Waar |
|---|---|
| Visie, MVP, slices S0–S8, roadmap, backlog, businesscase | `docs/PRODUCT.md` |
| Architectuur, modules, AI-strategie, kosten, stack, tools | `docs/ARCHITECTURE.md` |
| Beslissingen (ADR's) en rebuild-lessen | `docs/DECISIONS.md` |
| Research uit stap 1 | `docs/research/` |
| Trainingsregels (ETM, budget, scores, scenario's) | skill `eddy-training` |
| Doelgroep, toon, woordenlijst, design system, doelgroep-check | skill `eddy-merk` |
| Waar we nu staan, open vragen | `STATUS.md` |
| Live sturing per slice, designaccenten, parkeerplaats | `docs/STEERING.md` |

## Niet-onderhandelbare principes
- **Deterministisch eerst.** Escalatieladder: 0 regel/formule → 1 klassieke ML → 2 klein LLM → 3 groot LLM (alleen offline/batch). Het LLM rekent nooit: getallen komen uit engine-functies; LLM-voorstellen die het plan wijzigen gaan langs `adapt.guardrails`.
- **Eén ai-gateway.** Elke LLM-call loopt via `ai_gateway` (aliassen, budgetten, logging, caching, sjabloon-fallback). Nooit een provider-SDK in een andere module. Elke AI-feature heeft een ADR-regel ("waarom niet niveau 0/1"), een evalset in `evals/<feature>/` en een fallback. Budget overschreden → sjabloon.
- **Modulaire monoliet.** Modules in `backend/eddy/`: `ingest`, `metrics`, `methodology`, `planner`, `adapt`, `routes`, `goals`, `ai_gateway`, `events`, `channels`, `api`. Modules importeren alleen elkaars `<module>/api.py`; cross-module effecten via events (outbox-tabel `event`). Kanalen (`channels`, bv. WhatsApp) bevatten geen trainingslogica: app en kanalen gebruiken dezelfde engine-API (`get_today`, `select_workout`, `deliver_workout`; ADR-012, ARCHITECTURE §2bis). `metrics`, `planner`, `adapt`, `routes` zijn pure functies met getypeerde input en output (pydantic/dataclasses), zonder DB- of netwerkcode; `methodology` is pure data + loader (ADR-016).
- **Config boven code.** De trainingskennis (zones, ETM-verdeling, segmenten en ramp, fasen, doelcategorieën, PR-momenten, workoutbibliotheek, guardrails, doel-CTL) leeft als versiebeheerde data in `methodology/<versie>/*.yaml`, met label, bron en reviewstatus per regel; `planner`, `adapt`, `metrics` en `goals` lezen ze alleen via `methodology/api.py` (ADR-016). Technische config (bv. budgetvensters, woon-werkradius) blijft in `<module>/config.yaml`; modelaliassen in `ai_gateway/config.yaml`.
- **Goedkoop by design.** Kostendoel per actieve gebruiker per maand bewaken; geen nieuwe infrastructuur of dependency zonder één regel uitleg in de PR.
- **Data en veiligheid.** Secrets alleen in `.env` (zie `.env.example`), nooit in code, logs of PR's. Bronnen: FIT-upload (ruggengraat), Strava-API, Garmin via Terra, Intervals.icu-API (optioneel) (ADR-009). OSM-afgeleide data krijgt een ODbL-bronvermelding. Gebruikersdata standaard alleen zichtbaar voor de eigenaar (Supabase RLS).
- **Strava-firewall.** Strava-afgeleide data bereikt nooit `ai_gateway` of ML-training, en verlaat een kanaal (`channels`) alleen richting de eigenaar. Afgedwongen met de herkomstvlag (`source`, `derived_from_strava`) + een guard in de gateway + tests (ADR-009).
- **Build-to-rebuild.** Snel iets werkends, dan leren en bewust herbouwen. Elke build krijgt een git-tag (`build-N`).

## Werkwijze per slice
Eén slice = één sessie, van idee tot PR. Superpowers levert het vakmanschap; **deze afspraken gaan voor op de Superpowers-skills.**

**Plugins:** Superpowers, frontend-design en Figma staan aan in Gertjans claude.ai-account; zo laden ze in cloudsessies (claude.ai/code). `.claude/settings.json` zet dezelfde plugins aan voor wie lokaal werkt (CLI/desktop). Ontbreekt een plugin in een sessie, meld dat dan meteen aan Gertjan in plaats van zonder te werken.

1. **Spec** (Superpowers `brainstorming`):
   - Lees `docs/STEERING.md` vóór je een slice plant: actieve sturing gaat voor op defaults, maar nooit op een aanvaarde ADR. Meld conflicten in plaats van ze stil op te lossen.
   - Lees daarna `docs/PRODUCT.md` §9, de relevante docs en de Eddy-skills.
   - Stel Gertjan **alleen vragen waarvan het antwoord verandert wat er gebouwd wordt** (max 3 per slice). Al de rest beslis je zelf en noteer je in de spec als **Aanname**.
   - Schrijf de spec naar `docs/specs/S<n>-<kort>.md` volgens `docs/specs/_TEMPLATE.md`, laat hem door een reviewer nalezen en commit hem.
   - **Gertjan keurt specs niet goed.** De spec-goedkeuring van brainstorming wordt vervangen door stap 2–3 (UI-slices) of vervalt (slices zonder scherm). Hij mag wel altijd opmerkingen geven.
2. **Design in Figma** (alleen bij slices met schermen; Figma-plugin):
   - Zet alle schermen en toestanden in het Figma-bestand uit `STATUS.md`, met frames `S<n>/<scherm>/<toestand>` en het design system van S0. Volg `eddy-merk` → `references/design.md` en zijn review-checklist.
   - Stuur Gertjan de link met 3 regels uitleg.
   - **S0 werkt code-first:** 3 richtingen als Next.js-pagina's met preview-URL's, de gekozen richting gaat daarna naar Figma (`eddy-merk` → `references/design.md` §4, ADR-008).
3. 🚦 **G1: Gertjans feedback in Figma.** Lees zijn comments, pas de frames aan, vat de wijzigingen samen. Herhaal tot hij **"design goed"** zegt. Zet dan bovenaan de spec `Design: APPROVED <datum>`. **Zonder die regel wordt er niet gebouwd.**
4. **Plan** (Superpowers `writing-plans`): opslaan als `docs/plans/S<n>-<kort>.md`. Gertjan leest het plan niet; kies zelf de uitvoering: `subagent-driven-development` voor slices met meerdere taken, inline voor kleine slices.
5. **Bouwen** op branch `slice/S<n>-<kort>` (nooit op `main`): test-first (Superpowers `test-driven-development`), `verification-before-completion` vóór elke "klaar". Domeinlogica altijd test-first. Lees UI uit Figma via de Figma MCP en gebruik de tokens uit `docs/design-system.md` (na S0 de enige bron voor tokens).
6. **Review door een agent**, vóór de PR (Superpowers `requesting-code-review`, verse reviewer). De reviewer controleert:
   - elke AC uit de spec heeft een groene test → bewijstabel
   - de principes hierboven en de reviewchecks in `docs/ARCHITECTURE.md` §10bis (modulegrenzen, ai-gateway, rollback per migratie, geen secrets, kosten)
   - trainingsregels kloppen met `eddy-training`; UI en teksten met `eddy-merk` (gebouwd = ontworpen)
   - bij UI: de **screenshot-lus** is gedaan (Playwright, 390 px, light + dark, beoordeeld tegen `eddy-merk` → `references/design.md` §5, minstens 1 verbeterronde); de reviewer maakt zelf nieuwe screenshots van de preview en vergelijkt
   - bij UI, na goedkeuring van ADR-008: `/impeccable critique` + `polish` is gedaan vóór G1, en de reviewer draait `web-design-guidelines` op de gewijzigde UI-bestanden vóór G2 (bij een botsing wint `eddy-merk`)
   - Verwerk de bevindingen tot de reviewer groen geeft.
7. **PR** (Superpowers `finishing-a-development-branch`): kies **altijd "Push and create a Pull Request"**. **Nooit zelf mergen.** Vul het PR-sjabloon in (bewijstabel, reviewer-oordeel, preview-URL, kosten).
8. 🚦 **G2: Gertjan klikt op Merge.** Stuur hem: "klaar om te mergen", de PR-link, de preview-link en 3 regels samenvatting.
9. **Afsluiten:** werk `STATUS.md` bij (wat gemerged is, de volgende slice, open vragen). Een architectuurkeuze → ADR in `docs/DECISIONS.md`.

**Slices klein houden:** max één nieuw scherm of één rekenmodule per slice. Is het groter, stel dan een splitsing voor.

🚦 **G3: retro na een build** (in het Claude-project): de top-5 frictiepunten clusteren met hun oorzaak (product / fysiologie / UX / techniek), per module behouden/refactoren/herbouwen, scope van de volgende build. Lessen → sectie "Lessen" hieronder; beslissingen → `docs/DECISIONS.md`; tag `build-N`.

## Commits en branches
- Branches: `slice/S<n>-<kort>`, `fix/<kort>`, `chore/<kort>`. Nooit direct op `main`.
- Conventional Commits in het Engels: `feat:`, `fix:`, `test:`, `chore:`, `docs:`.

## Testen
- Golden tests in `backend/tests/golden/`: echte FIT-bestanden met de verwachte NP/TSS/piekwaarden (bron: Intervals.icu, max 2% afwijking).
- Elk scenario uit `eddy-training` → `references/scenarios.md` is een test voor `planner`/`adapt`.
- Elke opgeloste bug krijgt een regressietest.

## Stack en commando's
> Werk deze sectie bij zodra het skelet bestaat.
- Backend: Python 3.12, FastAPI, pytest, ruff (`cd backend && pytest`, `ruff check .`)
- Frontend: Next.js + Tailwind, PWA (`cd web && npm run dev`, `npm run lint`, `npm test`)
- Database: Postgres (Supabase) + PostGIS · Previews: Vercel
- Evals: `python -m eddy.ai_gateway.evals <feature>`

## Lessen
- (wordt aangevuld na elke retro)
