# 05: Businesscase (light, v0: hypotheses om te toetsen)

> Status: v0 na de sparring van 27/11/2026. Alle cijfers zijn **hypotheses** of **gecheckte marktprijzen** (met datum). De skill `businesscase` werkt dit bij na Build 1 (dogfood) en vóór een beta.

## 1. Probleem en kans
De ambitieuze wielertoerist combineert nu een plan-app (JOIN, TrainerRoad) met een analyse-tool (Intervals.icu, TrainingPeaks). Geen enkele app geeft **keuzevrijheid binnen een fysiologisch eerlijk kader**, gekoppeld aan **het profiel van zijn doel** (cols versus hellingen), met **begrijpelijke voortgang**.

## 2. Marktprijzen (gecheckt nov. 2026; herverifiëren vóór pricing-beslissing)
| Product | Rol | Prijs |
|---|---|---|
| JOIN | Adaptief plan | €9,99/maand of €89,99/jaar op de pricingpagina. Er zijn signalen van hogere prijzen voor nieuwe abonnees (±€12,99). |
| TrainingPeaks Premium | Plan + analyse | $19,95/maand of $134,99/jaar |
| TrainerRoad | Gestructureerde training | ±$19,95/maand of ±$209,99/jaar (secundaire bron) |
| Intervals.icu | Analyse (+ plan) | Gratis, supporter $4/maand |
| Xert | Analyse + adaptief | ±$10/maand (secundaire bron) |
| Menselijke coach (TrainingPeaks Coach Match) | Coaching | $149–359/maand |

**Conclusie:** analyse alleen is gratis te krijgen (Intervals), dus op prijs win je niet. De bandbreedte waarin Eddy kan zitten is ±€8–13/maand, tussen JOIN en TrainingPeaks in, met de belofte "plan + keuze + analyse in één app", en later de coach als upsell.

## 3. Waardepropositie en differentiatie
1. **Budget + keuzemenu:** autonomie zonder je doel te verliezen.
2. **Doelgedreven specificiteit:** je cyclo of berg bepaalt de sleutelsessies (doelprofiel + paceplan).
3. **Relatieve conditiescore + 3 insights:** motiverend en eerlijk.
4. **Eén app:** geen JOIN + Intervals meer nodig.
5. **Later:** een AI-coach die echt *doet* (plan aanpassen via tools), niet alleen praat. Smartwatch-pacing.

## 4. Verdienmodel (hypotheses om te kiezen in een ADR)
| Optie | Gratis | Betaald | Voor | Tegen |
|---|---|---|---|---|
| **A. Freemium** | Analyse + score + 1 doel | Budget-engine, keuzemenu, paceplan, export | Lage instap, concurreert met Intervals | Conversie typisch laag |
| **B. Trial → abonnement** | 14–30 d | Alles | Eenvoudig, zoals JOIN | Hogere drempel |
| **C. Tiered** | Basis | Plus (plan) / Pro (coach + watch) | De dure AI-coach betaalt zichzelf | Complexer |

**Voorkeur v0:** **C**, met een gratis basis die richting A leunt. De coach komt alleen in de hoogste tier. Zo blijft de LLM-kost gekoppeld aan omzet.

## 5. Unit economics: de kern is de AI-kost per gebruiker
**Formule per actieve gebruiker per maand:**
```
AI-kost = Σ_features ( calls/maand × (tokens_in × prijs_in + tokens_out × prijs_uit) ) × (1 − cache_hit)
Infra   = (vaste hosting + DB + storage) / # actieve gebruikers  + variabele opslag (FIT-streams)
Marge   = netto prijs (na app-store/payment fee) − AI-kost − infra − support
```

**Budgetregels (hypothese):**
- AI-kost ≤ **5%** van de netto omzet per gebruiker.
- Infra ≤ **10%** bij 1.000 gebruikers.

**Rekenvoorbeeld** (illustratief; vul in met de echte prijzen van de gekozen provider):
- Een Plus-gebruiker zonder coach: ~30 uitlegteksten per maand, waarvan 90% een sjabloon of cache is. Dat zijn 3 LLM-calls van ±1.500 tokens, dus ±5k tokens per maand: **verwaarloosbaar (< €0,01)** bij een klein open-weights model.
- Een Pro-gebruiker met coach: 40 berichten × ±4.000 tokens (context + tools) ≈ 160k tokens per maand. Bij een klein model is dat cents, bij een frontier-model kan het oplopen tot euro's per gebruiker. **Dat is precies waarom de coach in Build 2 begint op een klein model met tools, en het grote model alleen via escalatie draait.**

**Wat vóór de beta gemeten moet worden:**
- de echte tokens per feature (via de ai-gateway-logging)
- de cache-hit ratio
- de opslag per gebruiker (FIT-streams in Parquet)

## 6. Kostenrisico's en mitigatie
| Risico | Mitigatie |
|---|---|
| De AI-coach-kost explodeert | Escalatieladder, alleen in de hoogste tier, een budget per gebruiker met sjabloon-fallback, een klein model + tools, caching |
| Opslag van ruwe streams | Parquet + compressie, downsampling van oude ritten |
| App-store fees | Een web/PWA-abonnement als primair kanaal (check de actuele store-regels) |
| Afhankelijkheid van databronnen | FIT-upload als basis. Geen Strava voor AI. Garmin en Intervals als integraties. |

## 7. Go-to-market (later, ter info)
- Doelgroep 1: Vlaamse/Nederlandse wielertoeristen met een cyclo- of bergdoel (Ronde-cyclo, Marmotte, Ventoux).
- Kanalen: clubs, cyclo-organisatoren (partnership = ook cyclo-data!), communities.
- Hefboom: "plan je cyclo" als instap. Het doel en het paceplan zijn het haakje.

## 8. Open beslissingen
- [ ] ADR-005: coach in Build 2 (**voorgesteld = aanvaard in sparring**, te bevestigen)
- [ ] ADR-006: verdienmodel A/B/C
- [ ] De doelprijs en het AI-budget per tier
- [ ] Wanneer valideren we de betaalbereidheid (bv. landingspagina + wachtlijst tijdens Build 1)?
