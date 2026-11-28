# Onderzoek: designreview-skills (28/11/2026)

Gelezen, **niet geïnstalleerd**. Bronnen: `pbakaus/impeccable` (plugin v4.11.1, engine 0.1.31, Apache 2.0) en `vercel-labs/agent-skills` → `skills/web-design-guidelines` (v1.1.0, regels vastgepind op upstream-commit `434b7f9`).

## impeccable
- **Wat:** één skill met 24 commando's (`/impeccable critique`, `audit`, `polish`, `typeset`, `layout`, `bolder`, `quieter`, …) die een agent als "design director" laat werken, met een kwaliteitsvloer (`craft-floor.md`) en een anti-patroondetector.
- **Commando's die hij uitvoert:** `scripts/impeccable context` (laadt PRODUCT.md + DESIGN.md), `impeccable detect <bestanden|url>` (detector), `impeccable shot` (screenshots), `critique-storage`. De launcher draait een binaire engine die naast de skill staat, of die hij downloadt van GitHub Releases; via `npx impeccable` komt de engine uit npm (`@impeccable/cli-linux-x64`).
- **Critique** start 2 aparte subagents (design-review + detector/browser) en bewaart een snapshot in `.impeccable/critique/`. Nieuw ontwerp haalt stijlrichtingen op uit de catalogus op impeccable.style (met optionele telemetrie, uit te zetten met `DO_NOT_TRACK=1`).
- **Optionele hook:** de installer zet een hook die bij elke UI-edit de detector draait, buiten de goedkeuring van het model om. Aanbeveling: niet aanzetten.
- **Botsingen met eddy-merk:**
  - `craft-floor` verbiedt emoji als iconen; ons keuzemenu gebruikt bewust ⭐ 🚴 ⏱ 😴 (altijd met label). Zijn eigen regel "The brief wins" lost dit op als we het in de brief vastzetten.
  - Hij zoekt `PRODUCT.md`/`DESIGN.md` in de root, anders in `docs/`: hij leest dus onze `docs/PRODUCT.md` (ander formaat) en wil een `DESIGN.md` schrijven. Dat is een tweede tokenbron naast `docs/design-system.md`. Oplossing: geen `init`/`document` draaien, alleen `critique`, `audit`, `polish`.
  - Zijn modus "Operate" (app-UI: rust en precisie boven expressie) past goed bij "Duidelijk > Snel > Toegankelijk > Onderscheidend".

## web-design-guidelines
- **Wat:** een review-skill die UI-code toetst aan de Web Interface Guidelines van Vercel (~100 regels: toegankelijkheid, focus, formulieren, animatie, typografie, dark mode, touch, safe areas, performance, i18n, copy, anti-patronen).
- **Commando's:** geen. Pure markdown: lees `references/command.md`, lees de opgegeven bestanden, rapporteer `bestand:regel`. Haalt niets van het netwerk.
- **Botsingen met eddy-merk:** de copy-regels zijn Engels (Title Case voor koppen en knoppen, "&" in plaats van "and"); onze teksten zijn Nederlands in zinsvorm volgens de woordenlijst. Al de rest (reduced motion, `tabular-nums`, tapdoelen, `color-scheme: dark`) versterkt eddy-merk.

## Werkt installeren in Claude Code op het web?
| Route | Werkt in cloudsessies? | Opmerking |
|---|---|---|
| Kopie in `.claude/skills/<naam>/` (gecommit) | **Ja.** Zo laden `eddy-merk` en `eddy-training` nu ook. | Aanbevolen voor beide. Vastgepinde versie, review via PR. |
| `.claude/settings.json` → `enabledPlugins` + marketplace | Onzeker. ADR-007: cloudsessies installeren geen plugins uit de repo. | Werkt wel lokaal (`/plugin marketplace add pbakaus/impeccable`). |
| Plugin in het claude.ai-account | Zoals Superpowers, als de marketplace daar toegevoegd kan worden | Niet getest. |
| Hook van impeccable via `settings.json` | Technisch ja | Afgeraden: draait bij elke edit buiten goedkeuring. |

**Netwerk in deze cloudomgeving (getest):** GitHub Releases gaf 403 en impeccable.style was onbereikbaar; de npm-registry werkt wel. Gevolg: de launcher kan zijn engine niet van GitHub downloaden. Oplossing: in het setup-script van de omgeving `npm i -g impeccable` (engine komt via npm) en `IMPECCABLE_BIN` daarnaar laten wijzen, of `npx impeccable detect …` gebruiken. Zonder engine valt impeccable terug op "lees de context zelf" en is de critique gemarkeerd als *degraded*. De catalogus met stijlrichtingen is niet nodig: wij gebruiken alleen critique/polish.
