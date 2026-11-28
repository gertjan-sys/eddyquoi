# STATUS (bijgewerkt 2026-11-28)

**Stap:** S0 Merk en design-richting (bezig) · parallel: stap 1 Ontdekken afronden
**Setup:** klaar (2026-11-28): Superpowers, frontend-design, Figma, `eddy-training` en `eddy-merk` laden in cloudsessies; de Figma-connector werkt.
**Build:** 0 · Laatste tag: –
**Figma-bestand:** https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled

## Volgende 3 acties
1. Gertjan: de 3 stijlrichtingen van **ronde 2** (pagina "S0 · ronde 2", spec `docs/specs/S0-merk.md`) bekijken en via Figma-comments een richting (of mix) kiezen (G1). Daarna: ADR "Visuele richting" + design system v0. Ronde 1 blijft als referentie staan.
2. Stap 1 afronden in het Claude-project: nota 3 (AI-kosten), nota 4 (interviewgids + landingspagina), nota 5 (ETM: sessies of tijd); 5 gesprekken met renners plannen.
3. Optioneel: snelle test van de 3 richtingen met 5–10 renners (5-secondentest, first-click).

## Open vragen en beslissingen
- ETM tellen in **sessies of in tijd**? Voorstel: sessies, met Z3-tijd ≤ ±10%/week als guardrail (`eddy-training`, kader §3). Deelvraag: welke Z3-tijd is veilig voor recreanten met 4–7 u/week?
- **Stack bevestigen** (ADR-001): Python/FastAPI + Supabase + Next.js, of alles in TypeScript.
- **Adaptatie:** voorstel aan de gebruiker of automatisch toepassen?
- **AI-coach:** Build 2 (ADR-005) of Build 3 (roadmap in PRODUCT.md §10)?
- **Garmin-data via Intervals.icu** wordt mogelijk geblokkeerd → FIT-upload is de ruggengraat (ARCHITECTURE.md §6).
- **Merkcheck "Eddy"** vóór publiek gebruik.
- Open productvragen: zie `docs/PRODUCT.md` §8.

## Kosten (maand, geschat)
Infra €0 · AI €0 · budget €25
