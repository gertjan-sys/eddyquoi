---
name: eddy-skillverbetering
description: Procedure waarmee de PM-agent en Build-agent zelfstandig best practices onderzoeken en verbeteringen aan hun eigen Eddy-skills voorstellen, via proposals/ en één PR. Gebruik bij kennisgaten en research-rondes.
---

# Eddy-skillverbetering (versie 1.0)

**Doel:** de skills worden beter door gecureerde kennis, niet doordat een model zichzelf traint. Een agent mag zelfstandig onderzoeken en **voorstellen**, maar nooit stil iets aanpassen. De gebruiker keurt goed via een PR.

## Eigenaarschap
| Agent | Onderzoekt en verbetert |
|---|---|
| PM-agent | `eddy-product`, `eddy-fysiologie`, `eddy-ux`, `eddy-marketer`, `eddy-qa` (het spec-deel) |
| Build-agent | `eddy-architectuur`, `eddy-dev`, `eddy-qa` (het bouw- en bewijsdeel) |
| Orchestrator | `eddy-orchestrator`, `eddy-skillverbetering` (alleen na feedback van de gebruiker) |

## Wanneer
1. **Kennisgat tijdens het werk:** voeg één regel toe aan `docs/kennisgaten.md` (`datum | skill | vraag | gevonden door`) en werk gewoon verder.
2. **Na G2/G3:** de orchestrator vraagt "welke skill schoot tekort?" → max 2 gerichte onderwerpen.
3. **De maandelijkse research-ronde** (georkestreerd): de open kennisgaten + max 2 skills per agent.

## Procedure (RESEARCH-modus)
1. Lees de skill(s), hun sectie "Research" (de whitelist), `docs/kennisgaten.md` en je eigen geheugen (wat al onderzocht is).
2. Zoek gericht: max ±10 bronnen per onderwerp, **alleen van de whitelist**. Een bron daarbuiten geldt alleen als signaal en nooit als onderbouwing.
3. Schrijf per skill één bestand: `proposals/<YYYY-MM>-<skill>.md`
   ```markdown
   # Voorstel: <skill> (<datum>, door <agent>)
   ## Aanleiding
   - kennisgat / tekort na G2 / maandronde
   ## Voorstellen (max 3)
   1. **Sectie:** … · **Nu:** … · **Wordt:** …
      **Bron:** <titel, auteur/organisatie, jaar, link> · **Label:** [C]/[P]/[H]
      **Impact:** config / scenario / test / UI / kost
   ## Bewust niet gewijzigd
   ## Onzeker / te bespreken met de gebruiker
   ```
4. Rapporteer aan de orchestrator: max 10 regels.
5. **De orchestrator** bundelt alle voorstellen in één PR `research/<YYYY-MM>`. De gebruiker reviewt.
6. **Na akkoord** werkt de eigenaar-agent de skill bij:
   - de inhoud aanpassen
   - het **versienummer** verhogen (1.0 → 1.1)
   - een regel toevoegen aan de **changelog**
   - bij fysiologie ook `FYSIOLOGIE_KADER.md`, de scenario's en tests bijwerken
   - het proposal-bestand verwijderen
   - het kennisgat afvinken
7. De orchestrator stelt voor om de account-skills in Claude bij te werken. De repo is de bron van waarheid.

## Harde grenzen
- Wijzig nooit de basisprincipes (`CLAUDE.md`, `00_PROJECT_INSTRUCTIES`). Dat kan alleen via een ADR van de gebruiker.
- Voeg geen tools, dependencies of nieuwe agents toe via een skill-update.
- Max 3 voorstellen per skill per ronde. Kwaliteit gaat voor volume.
- Geen voorstel zonder bron en label.
- Geen auteursrechtelijk beschermde tekst overnemen: vat samen in eigen woorden en link naar de bron.

## Changelog
- 1.0 (2026-11-27): eerste versie (vervangt kennis-verversen).
