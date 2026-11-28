# STATUS (bijgewerkt 2026-11-28)

**Stap:** 1 Ontdekken (bezig) · daarna S0 Merk en design-richting
**Build:** 0 · Laatste tag: –
**Figma-bestand:** https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled

## Volgende 3 acties
1. Gertjan: setup-checklist uit PR "chore: setup v2" afwerken (account, project, Figma, eerste sessie op claude.ai/code).
2. Stap 1 afronden in het Claude-project: nota 3 (AI-kosten), nota 4 (interviewgids + landingspagina), nota 5 (ETM: sessies of tijd); 5 gesprekken met renners plannen.
3. S0 starten in Claude Code op het web: 3 stijlrichtingen in Figma.

## Open vragen en beslissingen
- ETM tellen in **sessies of in tijd**? Voorstel: sessies, met Z3-tijd ≤ ±10%/week als guardrail (`eddy-training`, kader §3). Deelvraag: welke Z3-tijd is veilig voor recreanten met 4–7 u/week?
- **Stack bevestigen** (ADR-001): Python/FastAPI + Supabase + Next.js, of alles in TypeScript.
- **Adaptatie:** voorstel aan de gebruiker of automatisch toepassen?
- **AI-coach:** Build 2 (ADR-005) of Build 3 (roadmap in PRODUCT.md §10)?
- **Garmin-data via Intervals.icu** wordt mogelijk geblokkeerd → FIT-upload is de ruggengraat (ARCHITECTURE.md §6).
- **Strava + Garmin via Terra** (ADR-009), vóór S2: Strava-ontwikkelaarsabonnement nemen · Terra-account + prijscheck · inschrijven op de wachtlijst van het Garmin Developer Program · DPA met Terra vóór de beta.
- **Merkcheck "Eddy"** vóór publiek gebruik.
- Open productvragen: zie `docs/PRODUCT.md` §8.

## Kosten (maand, geschat)
Infra €0 · AI €0 · budget €25
