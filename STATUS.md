# STATUS (bijgewerkt 2026-11-28)

**Stap:** S0 Merk en design-richting (bezig) · parallel: stap 1 Ontdekken afronden
**Setup:** klaar (2026-11-28): Superpowers, frontend-design, Figma, `eddy-training` en `eddy-merk` laden in cloudsessies; de Figma-connector werkt.
**Build:** 0 · Laatste tag: –
**Werkwijze S0:** code-first (ADR-008). De richtingen worden Next.js-pagina's met preview-URL's; Figma alleen voor feedback op de gekozen richting (G1).
**Figma-bestand:** https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled (ronde 1 en 2 staan er als geschiedenis)
**Design-benchmark:** `docs/research/06_design_benchmark.md` · Figma-pagina [00 Benchmark](https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled?node-id=13-248) (alleen interne referentie)
**Spec:** `docs/specs/S0-merk.md`

## Volgende 3 acties
1. Claude: de 3 richtingen (A Het pad, B De bidon, C Het wegbord) bouwen als Next.js-pagina's (Vandaag + Score/insights, light + dark, 390 px), met per richting een tokenblok in `docs/design-system.md` en een screenshot-lus met minstens 1 verbeterronde. Daarna de 3 preview-URL's naar Gertjan.
2. Gertjan: Vercel één keer koppelen aan de repo (nodig voor de preview-URL's) en 8–12 moodboardbeelden in `docs/design/moodboard/` zetten. Daarna een richting (of mix) kiezen op de preview-URL's → ADR "Visuele richting" → Figma voor G1 → design system v0.
3. Stap 1 afronden in het Claude-project: nota 3 (AI-kosten), nota 4 (interviewgids + landingspagina), nota 5 (ETM: sessies of tijd); 5 gesprekken met renners plannen. Optioneel: de 3 preview-URL's testen met 5–10 renners (5-secondentest, first-click).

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
Infra €0 (Vercel Hobby voor previews) · AI €0 · budget €25
