# STATUS (bijgewerkt 2026-12-01)

**Stap:** S0 stijlrichtingen ronde 3 (code-first, 3 richtingen: Clubmakker · Rugnummer · Blauw uur; `docs/design/S0-stijlrichtingen-ronde3.md`) · daarna designronde 2 van de MVP-schermen (variant B, `docs/design/B-mvp-design-requirements-r2.md`)
**Build:** 0 · Laatste tag: –
**Figma-bestand:** https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled

## Volgende 3 acties
1. Fase 2: de 3 stijlrichtingen van ronde 3 bouwen als Next.js-pagina's (Vandaag, Week, Voortgang) met preview-URL's en tokenblokken (branch `design/s0-r3`).
2. Gertjan kiest de stijlrichting (of een mix) op de preview-URL's.
3. Fase 3: ADR-013 "Visuele richting", de gekozen tokens actief in `docs/design-system.md`, en alle MVP-schermen van requirements r2 in Figma voor G1.

## Beslist op 01/12/2026
- **ADR-010** MVP-ervaring: 3 ambitieprofielen, geen check-in, locatie-agnostische trainingen, tijd als variabele 1 (10–120 min), woon-werk achteraf herkend, 10 gecureerde evenementen, "weekdoel" en "kasseien".
- **ADR-011** ramp per segment × ambitie, gedeeltelijke compensatie, doelscore.
- **ADR-012** WhatsApp als kanaal (optie C): mini-slice S6b alleen voor Gertjan.
- Nieuwe slicevolgorde: S0 → S1 → S2 → S3 → S5 → S6 → S6b → S4a → S4b → S7 → S8 (`docs/PRODUCT.md` §9).

## Open vragen en beslissingen
- **Dag aanpassen:** de volledige sheet (aangepast) of de lichte vraag na de slider ("Vaker 45 min op dinsdag?")? Default in het design: beide tonen; Gertjan kiest.
- **Stijlrichting S0 ronde 3:** Clubmakker, Rugnummer of Blauw uur (of een mix)?
- **[H]-regels uit `eddy-training` v2.1 zonder bron in `bronnen.md`** (te onderbouwen met een bron, of te toetsen in het dogfooden en de 5 gesprekken):
  - de segmentgrenzen (uren/week en CTL) en de defaults per segment (kader §5ter)
  - de ramp-tabel segment × ambitie, vooral "Beter worden" = 2–3 voor Recreant/Gedreven (kader §5ter)
  - de gemiddelde IF van 0,72 voor de ETM-mix, gebruikt in de urenberekening (kader §5ter)
  - de compensatiegrenzen: gemiddelde week-IF ≤ 0,80 en max 50% van het tekort (kader §5ter)
  - de doel-CTL per verwachte duur (40/50/60/70) en de ruwe duurschatting vóór het paceplan (kader §12bis)
  - de TSB-drempel voor R3 (−20) nu de check-in wegvalt (kader §8)
  - de minimumduur per workouttype (kader §10)
  - de herkenning en indeling van woon-werkritten (300 m, IF-grenzen) (kader §3.1)
  - R1 "Ziek": Herstel toegestaan en "actief tot 'Weer beter'" (kader §8)
  - boven 120 min alleen Duur en Lange rit; een dag met twee trainingen telt als één dag (kader §10, §11)
  - "het lagere segment wint" en "het CTL-traject plant op de ondergrens van de ramp" (kader §5ter)
  - de volgorde van de compensatie (eerst langere Z2-blokken, dan een extra sleutelsessie) en de grens "krap" = restgat ≤ 10% (kader §5ter)
  - doel-CTL 70 ook bij "≥ 2 beklimmingen > 45 min" (kader §12bis)
  - de default-ambitie zonder doel (Onderhouden) of met doel (Beter worden) (kader §5ter)
- **Evenementenlijst:** de 10 evenementen (requirements §2.1) zijn beslist; data, afstanden en GPX's verifiëren bij de organisator in S4a, met de licentie per GPX.
- ETM tellen in **sessies of in tijd**? Voorstel: sessies, met Z3-tijd ≤ ±10%/week als guardrail (`eddy-training`, kader §3). Deelvraag: welke Z3-tijd is veilig voor recreanten met 4–7 u/week?
- **Stack bevestigen** (ADR-001): Python/FastAPI + Supabase + Next.js, of alles in TypeScript.
- **Adaptatie:** voorstel aan de gebruiker of automatisch toepassen?
- **AI-coach:** Build 2 (ADR-005) of Build 3 (roadmap in PRODUCT.md §10)?
- **Garmin-data via Intervals.icu** wordt mogelijk geblokkeerd → FIT-upload is de ruggengraat (ARCHITECTURE.md §6).
- **Strava + Garmin via Terra** (ADR-009), vóór S2: Strava-ontwikkelaarsabonnement nemen · Terra-account + prijscheck · inschrijven op de wachtlijst van het Garmin Developer Program · DPA met Terra vóór de beta.
- **WhatsApp** (ADR-012), vóór S6b: Meta-app met testnummer. Vóór de beta: W1 met opt-in, W6/W7 proactief, Meta-bedrijfsverificatie, sjablonen, DPA, check van de Meta-voorwaarden.
- **Merkcheck "Eddy"** vóór publiek gebruik.
- Open productvragen: zie `docs/PRODUCT.md` §8.

## Kosten (maand, geschat)
| Post | Huidig | Opmerking |
|---|---|---|
| Infra | €0 | |
| AI | €0 | |
| WhatsApp | €0 | dogfood: 1.000 gratis antwoorden per nummer per maand; daarna ± $0,02 per bericht in België (ADR-012) |
| **Budget** | **€25** | |
