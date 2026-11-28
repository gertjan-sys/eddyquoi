# 07: Tools, jouw rol en werkritme

> Hoe de hele workflow in elkaar zit, inclusief jezelf: welke externe tools we gebruiken, wie wat waar doet, en wanneer jij aan zet bent. **Principe:** zo weinig mogelijk tools, en elke tool heeft één duidelijke rol. Jij werkt vooral in **Claude**, **GitHub** en **Figma**.

## 1. Het landschap in één beeld
```
   JIJ (PM / beslisser)
    │  beslist, keurt goed, test, geeft feedback
    ▼
┌──────────────────────┐   briefings/rapporten   ┌───────────────────────────┐
│ Claude-project       │ ◄─────────────────────► │ Claude Code (repo)        │
│ "Eddy AI"            │   (via repo-docs)       │ Orchestrator (hoofdsessie)│
│ Orchestrator + PM-rol│                         │  ├─ pm-agent              │
│ research, specs,     │                         │  └─ build-agent           │
│ gates, weekreview    │                         └───────┬───────────┬───────┘
└────────┬─────────────┘                                 │           │
         │ Google Agenda/Gmail (interviews)    Figma MCP │           │ git/gh
         ▼                                               ▼           ▼
   Doelgroep-gesprekken                       ┌──────────────┐ ┌──────────────────────┐
   Landingspagina + wachtlijst                │ Figma        │ │ GitHub               │
                                              │ designs, flows│ │ code, PR's, issues,  │
                                              │ comments (jij)│ │ CI, research-PR's    │
                                              └──────────────┘ └─────────┬────────────┘
                                                                         │ deploy
                                                  ┌──────────────────────▼──────────────┐
                                                  │ Vercel (preview-URL per PR → jij    │
                                                  │ test op gsm) · Supabase (DB/auth)   │
                                                  │ · backend-host · Intervals.icu (data)│
                                                  └─────────────────────────────────────┘
```

## 2. Tools per laag

### Nu nodig (stap 0–2)
| Tool | Rol | Wie gebruikt het | Kost (indicatief, check) |
|---|---|---|---|
| **Claude (project "Eddy AI")** | Product-HQ: orchestrator + PM-rol, research (met web search), specs, gates, weekreview | Jij + orchestrator + PM | Je Claude-abonnement |
| **Claude Code** (terminal, desktop-app of web) | De werkplaats in de repo: orchestrator + `pm-agent` + `build-agent` | Jij + agents | Zit in je abonnement (of API-credits) |
| **GitHub** + `gh` CLI + de **GitHub-app op je gsm** | Repo, PR's (= G2-goedkeuring en research-PR's), Issues (frictie/bugs/kennisgaten vanaf je gsm), Actions (CI) | Jij + Build-agent + orchestrator | Gratis (private repo) |
| **Figma** (+ FigJam) | Designs per slice en flows. **Jij geeft feedback via comments.** | PM-agent (UX), jij, Build-agent (leest via MCP) | Gratis starterplan kan; een betaalde seat geeft meer MCP-functies (check) |
| **Figma MCP** (remote) | Laat Claude Code de frames, variabelen en componenten lezen | Build-agent | – |
| **Google Agenda + Gmail** (al gekoppeld aan Claude) | Doelgroep-interviews inplannen, uitnodigingen opstellen, je weekreview als vaste afspraak | Jij + PM (marketer) | – |
| **Formulier + eenvoudige landingspagina** (bv. Tally/Google Forms + Carrd/Framer, of een Claude-pagina) | Validatie: wachtlijst + test van de kernboodschap | Jij + PM (marketer) | Gratis instap |
| **Wachtwoordbeheerder** (bv. 1Password/Bitwarden) | API-sleutels veilig bewaren (Intervals, Supabase, LLM) | Jij | Gratis/klein |
| **Intervals.icu** | Jouw ritdata + **referentie** om onze metrics te valideren | Jij + Build-agent | Gratis |

### Nodig vanaf stap 3 (bouwen)
| Tool | Rol | Kost |
|---|---|---|
| **Supabase** | Postgres + PostGIS, auth, opslag van FIT-bestanden | Gratis tier |
| **Vercel** | Frontend + **een preview-URL per PR**: jij test elke slice op je gsm vóór je de PR goedkeurt (G2) | Gratis tier |
| **Backend-host** (Fly.io/Railway/Render of een kleine VPS) | De FastAPI-backend | ~€0–10/maand |
| **LLM-provider (open-weights) + LiteLLM** | Pas vanaf slice S8 (ai-gateway) | Cents per maand in Build 1 |
| **Ollama** (optioneel, lokaal) | Gratis lokaal testen met een klein model | Gratis |

### Later (bewust nog niet)
| Tool | Wanneer |
|---|---|
| PostHog (productanalytics), Sentry (fouten) | Bij de beta met andere gebruikers |
| Garmin Connect Developer Program | Build 3–4 (watch-pacing, workouts pushen) |
| Weer-API | Bij de nudge "regen zaterdag, droog zondag" |
| Claude in GitHub (`@claude` in PR's/issues) | Optioneel, als je reviews vanuit GitHub wilt starten |
| Domein, merkcheck "Eddy", betaalprovider | Vóór publiek gebruik |
| Geplande taak voor de maandelijkse research-ronde | Na Build 1 (tot dan handmatig) |

**Bewust niet:** Jira, Notion, Slack, Docker/Kubernetes, aparte projectmanagement-tools. GitHub en het Claude-project volstaan voor een team van één persoon en twee agents.

## 3. Jouw momenten in het proces
| Moment | Waar | Wat jij doet | Tijd |
|---|---|---|---|
| **Weekreview** | Claude-project (`weekreview`) | Status lezen, beslissingen nemen, de volgende slice kiezen | 30 min/week |
| **Research lezen** | Claude-project (research-documenten) | Lezen, kritische vragen stellen, toevoegen aan de projectkennis | 15 min per nota |
| **Doelgroepgesprekken** | Agenda/Meet + project | 5× 30 min gesprekken, notities plakken in het project | 1× in stap 1 |
| **Design-feedback** | **Figma-comments** | Commentaar op de frames per slice | 15–30 min/slice |
| **🚦 Gate 1** | Claude-project of Claude Code | De spec + AC's + design reviewen en dan zeggen: **"G1 APPROVED S<n>"** | 20 min/slice |
| **Plan-akkoord** | Claude Code | Het bouwplan van de Build-agent lezen en dan "akkoord" of bijsturen | 5–10 min/slice |
| **🚦 Gate 2** | **De preview-URL op je gsm** + **PR in GitHub** (app of web) | 5 min testen volgens de PR-checklist → "Approve" en merge | 10–15 min/slice |
| **Frictie vastleggen** | **GitHub-app → Issue "frictie"** | 1 regel na een training met Eddy | 1 min |
| **🚦 Gate 3** | Claude-project | De rebuild-tabel en scope beslissen | 45 min/build |
| **Research-PR** | GitHub | De voorstellen lezen → goedkeuren of commentaar geven | 15 min/maand |

## 4. Werkritme (voorstel, voor de drukke PM die je zelf bent 😉)
| Wanneer | Wat |
|---|---|
| **Zondagavond, 30 min** | `weekreview` in het project: gates, beslissingen, de slice voor volgende week. Een vaste afspraak in je agenda. |
| **1–2 bouwavonden** (bv. di/do, 60–90 min) | Claude Code: `slice` of `bouw` voor één slice (of een deel ervan). Gebruik `/clear` tussen slices. |
| **Na een training** | Frictie of een idee? Een issue in de GitHub-app. |
| **Ad hoc** | Een gate klaar? De orchestrator meldt het in je volgende sessie en je reviewt meteen als je tijd hebt. |
| **1× per maand** | `research-ronde` → de PR lezen. |

## 5. Volgorde van setup (stap 0)
1. Claude-project: instructies plakken, skills aan, web search aan *(gedaan of bijna)*.
2. GitHub-account ✅ → `gh auth login` → repo `eddy` aanmaken → starterkit erin → push.
3. Claude Code installeren → `claude` in de repo → rooktest.
4. De GitHub-app op je gsm (voor PR-reviews en issues).
5. Figma-account → een bestand "Eddy" → `claude mcp add --transport http figma https://mcp.figma.com/mcp` → in Claude Code `/mcp` → authenticeren.
6. Intervals.icu: je API-sleutel en atleet-ID in je wachtwoordbeheerder (in `.env` pas in stap 3).
7. Een agenda-afspraak "Eddy weekreview" (zondag 30 min).
8. *(Stap 3)* Supabase + Vercel koppelen aan de repo (de Build-agent begeleidt dat).

## 6. Hoe informatie tussen de twee Claude-plekken stroomt
- **De repo is de bron van waarheid** voor specs, gates, beslissingen en skills.
- Het Claude-project bevat de **kerndocumenten (00–07)** als achtergrondkennis.
- **Resultaten uit het project** (research, specs): laat ze als document maken en zet ze in de repo. Bijvoorbeeld: download ze en vraag in Claude Code "zet dit in docs/product/research/". Of werk de specs meteen in Claude Code uit met de `pm-agent`.
- **Aanbeveling:** research en brainstorm in het project; specs, gates en alles daarna in Claude Code. Dan hoef je minder te kopiëren.
- Na een research-PR stelt de orchestrator voor om ook de account-skills in Claude bij te werken.
