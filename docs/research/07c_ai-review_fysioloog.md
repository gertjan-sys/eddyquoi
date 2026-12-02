# 07c · AI-review van ETM v3 in de rol van inspanningsfysioloog

> ## ⚠ AI-review, geen vervanging van een fysioloog
> Deze review is gedaan door een verse AI-reviewer-agent (Claude) in de rol van een zeer kritische inspanningsfysioloog (beslissing D5, r4 §1). Het is een kwaliteitsfilter vóór de menselijke review, **geen fysiologisch oordeel**. ETM v3 blijft "Voorgesteld" tot een externe fysioloog het reviewpakket (`07b_reviewpakket_fysioloog.md`) beoordeeld heeft (ADR-017).

**Datum:** 02/12/2026 · **Gereviewd:** spec v0.1, research `07_methodiek_v3.md`, reviewpakket v0.1, ADR-015–017 (commit `c0cc651`).
**Werkwijze reviewer:** alle documenten volledig gelezen, plus kader v2.1, `bronnen.md` en r4. 11 bronnen online nagekeken (PubMed en uitgeversrecords, meestal alleen het abstract); de rest inhoudelijk beoordeeld.
**Resultaat na verwerking:** spec v0.2, research en reviewpakket bijgewerkt. Alle 30 bevindingen verwerkt; geen enkele verworpen.

## 1. Oordeel van de reviewer (samengevat)
1. De richting klopt (drempel grotendeels midden, een dosisgrens voor hoog, de "veel hoog"-positie losgelaten), maar **de getallen spraken elkaar tegen**: minutengrenzen vs procentgrenzen, het aantal stevige dagen vs het aantal sessies, de toewijzingsregel vs de eigen voorbeelden.
2. De **duurvermogensmeting en de doelen waren voor de kerngroep niet bruikbaar**: 20 kJ/kg haalt een Recreant bijna nooit, een verhouding van twee losse besten meet vooral parcours en wil, en ≥ 95% behoud is onrealistisch.
3. **Geen screening vóór deelname** terwijl maximale pogingen gepland worden bij 40–60-jarigen. Meerdere labels waren te sterk, en de AI-review werd "verwerkt" genoemd vóór ze bestond.

## 2. Bevindingen en verwerking
Ernst: **B** blokkerend · **I** belangrijk · **K** klein.

| # | Ernst | Bevinding (kort) | Verwerking |
|---|---|---|---|
| 1 | B | Te veel stevige dagen: Recreant kreeg 1 midden + 1 hoog + lange rit met blok = 3; geen voorrangsregel bij een PR-moment; sprong van "1 stevig" niet in de afwijkingen | Spec §1.3: max per segment (Recreant 2) en ≤ sessies − 1; een PR-moment **vervangt** een sleutelsessie; voorrangsvolgorde; Recreant krijgt geen doelblok in de lange rit vóór Specifiek; A5 aangevuld |
| 2 | B | Duurvermogen niet meetbaar of niet realistisch (20 kJ/kg, ongepaarde besten, absolute doelen ≥ 90–95%, dubbel strenger per categorie) | Spec §5: persoonlijke D (75e percentiel eigen kJ/kg, 8–20); primair een gestandaardiseerde poging met frisse referentie ≤ 4 wk; veldwaarde enkel binnen dezelfde rit en als indicator; doel = eigen start + 2–4 pp; **indicatief** tot de fysioloog oordeelt |
| 3 | B | Geen screening vóór maximale inspanningen; geen stopsignalen; bètablokkers niet bevraagd | Spec §8 nieuw: ACSM-screening (Riebe 2015), poort vóór ⚠-trainingen (≥ 4 wk + screening), stopsignalen, sprints alleen op veilig terrein; ⚠ in de bibliotheek; A16; research §5bis |
| 4 | I | Vaste VO2-minuten botsen met procentbanden bij weinig uren | Spec §2.2: dosis = min(minuten, % weektijd) per fase; AC2 rekent het voor 3 u |
| 5 | I | "Drempel = midden tot 105%" te sterk ([C]); CP ligt boven MLSS | Midden 75–100%, hoog > 100%; eFTP = 0,96 × CP als startwaarde [H]; research §1.1 naar [P] met Lillo-Beviá 2022 en Jones 2019; Q2 |
| 6 | I | Tijd-in-zone niet gedefinieerd (pieken buiten, HR-vertraging) | Spec §1.2: telwijze per situatie (werkintervallen, 30-s-afvlakking + ≥ 60 s voor hoog, HR-modus per sessie + RPE); Q3 |
| 7 | I | "Drempelgericht" te sterk onderbouwd voorgesteld; Rosenblat 2019 bevoordeelt POL boven THR | Alle segmenten **piramidaal**; research §0, §1.3 en G1/G3 gecorrigeerd |
| 8 | I | 07c bestond niet maar werd "verwerkt" genoemd | Dit document; ADR-017 en de spec verwijzen pas nu |
| 9 | I | 3 PR-momenten per blok in de tabel vs "1, soms 2" | Spec §4: 2 per blok (1 FTP-moment + 1 kort-PR-moment), fase-PR's = inhoud van het kort-PR-moment |
| 10 | I | Duurvermogen-poging botst met "max 30 min" en heeft de verkeerde doelzone | Spec §6 #40: hoog/stevig, expliciete uitzondering, telt als lange rit + PR-moment, alleen als D haalbaar |
| 11 | I | Toewijzingsregel geeft de eigen voorbeelden de verkeerde categorie | Spec §3.1: klimprofiel bepaalt de categorie, verwachte duur is een modifier; drempels op klimtijd ≥ 45 / ≥ 30 min; AC9 met Ronde, LBL, Marmotte |
| 12 | I | Programmalengte en lange cols passen niet; lange ritten vallen buiten Specifiek; geen taper voor 3–5 u | Spec §2.4: lange-ritmomenten op week −6 tot −3; lange cols ≥ 16 wk aanbevolen; taper 3–5 u = 7–10 d; Specifiek 2 wk bij een taper van 2 wk |
| 13 | I | Zelfde zonenamen voor twee systemen | 3-zone = laag/midden/hoog, Coggan = C1–C7 (spec §1.1, §6) |
| 14 | I | #12 "aanzetten" had doelzone midden | Hoog |
| 15 | I | FTP-poging: geen omrekening voor 10 min, rampetest overschat, beginners pacen slecht | Spec §4.1: tabel per testtype met omrekening, onzekerheid en default per segment; Q8 |
| 16 | I | v2.1 oneerlijk voorgesteld (telde in sessies) | Research §7 en reviewpakket §3 neutraal herschreven: de echte verschillen benoemd |
| 17 | I | Premisse "5 min ongevoelig" fout | Research §2.3 en spec §5 gecorrigeerd; Q6 neutraal |
| 18 | I | HR-modus onderbedeeld (geen LTHR-protocol, HR-vertraging, bètablokkers, lege Voortgang) | Spec §8: LTHR-veldtest, sessie + RPE, bètablokkers → RPE, cap in herhalingen, alternatieve Voortgang; A18 |
| 19 | I | Rekenfout bij Lange cols (hoog/midden-banden kloppen niet met de sessies) | Alle banden opnieuw afgeleid uit de geplande sessies (rekenvoorbeeld in spec §2.1); Lange cols 72–82 / 18–27 / 1–3% |
| 20 | I | 60–90 g KH/u voor "alle" te veel | Spec §3.4: KH volgens ritduur (Jeukendrup 2014); darmtraining alleen voor doelen > 4 u; A17 |
| 21 | K | Starter midden-band 35% = guardrail | Starter 15–30% |
| 22 | K | Categorieband vs segmentband: welke gaat voor? | Spec §2.2: categorie gaat voor in Specifiek, binnen de guardrails; banden en VO2-cap op elkaar afgestemd |
| 23 | K | Herstelweek + FTP-poging = te veel intensiteit | Met een FTP-poging max 1 extra korte prikkel |
| 24 | K | Taper [C] voor recreanten te sterk | [P] voor recreanten; taperlengte ook volgens de belasting vooraf (Wang 2023) |
| 25 | K | FTP-doel niet afhankelijk van segment/historiek | Spec §3.3: tabel per segment + correctie voor historiek en programmalengte; Q13 |
| 26 | K | Laag < 75–80% laat verborgen midden toe | Laag < 75% (configureerbaar 70–80%); A19; Q2 |
| 27 | K | 2:1 op "Drukke week" stapelt de verlichting | 2:1-voorstel op R2/R3-signalen bij een belasting volgens plan, niet op "Drukke week"; AC7 |
| 28 | K | Kracht/botdichtheid bij masters niet vermeld | Spec §8 als bekend risico buiten scope; Q14 |
| 29 | K | Reviewpakket "1–2 sessies midweek" vs segmenten | Reviewpakket §1 en §2 op één lijn gebracht |
| 30 | K | AC's toetsten de guardrail i.p.v. de band; AC4 mengde R8 en PR-moment; `bronnen.md` leeg | AC1 toetst band + stevige dagen; AC4 herschreven; AC8–AC9 toegevoegd. `bronnen.md` wordt gevuld in de skill-PR na de fysioloog-review (kader §13, ADR-014: niet stil in de skill) |

## 3. Bronnencheck door de reviewer
| Bron | Oordeel | Opmerking | Verwerking |
|---|---|---|---|
| Rosenblat 2019 | OK | bevoordeelt POL boven THR | gebruikt tegen "drempelgericht" (#7) |
| Oliveira 2024 | OK | | – |
| Rosenblat 2025 | OK | subgroep hypothesevormend; wijst naar PYR, niet THR | label en tekst aangepast |
| Festa 2020 | OK | lopers, n = 38 | – |
| Muñoz 2014 | OK | niet-significant, in het voordeel van POL | vermeld in §1.3 |
| Barsumyan 2025 (2×) | twijfel over gebruik | 5 min daalt ook ± 10% | #17 |
| Evans et al. 2025 | OK met nuance | alleen ramppiek en W′ dalen na 15 kJ/kg | nuance in research §2.3 |
| Sánchez-Jiménez 2025 | OK | | – |
| Clark 2019 | OK | 60 g/u; steunt geen 90 g/u | research §2.4 |
| Karsten 2015 | OK | | – |
| Borszcz 2019 | OK, onvolledig | tegenbronnen ontbraken | Lillo-Beviá 2022 toegevoegd |
| Aubry 2014 | twijfel extrapolatie | taper van 4 wk na overbelasting, geen herstelweek | label [P]/[H] en "extrapolatie" in research §5 en spec §4 |
| Wang 2023 | OK | belasting vóór de taper versterkt het effect | gebruikt voor de taperlengte |
| Bosquet 2007 | OK | extrapolatie naar herstelweek eerlijk gelabeld | – |
| Overige (Maunder, Jones 2024, Meeusen, Seiler, Milanović, Rønnestad, Issurin, Fell & Williams, Borges, González-Ravé, Treff, Stöggl & Sperlich, Mølmen, Spragg) | niet door de reviewer nagekeken | Milanović: 18–45 jaar → extrapolatie naar 45–60 | Mølmen, Spragg, Stöggl & Sperlich 2014, González-Ravé, Fell & Williams en Borges zijn vooraf door Claude op abstractniveau nagekeken |
| **Ontbrekend, toegevoegd** | | Seiler et al. 2013 (4×8) · Jeukendrup 2014 (KH) · Riebe et al. 2015 (screening) · Jones et al. 2019 (maximaal metabool evenwicht) · Lillo-Beviá et al. 2022 · Foster et al. 2001 (sessie-RPE) | research §9 |

De reviewer vond **geen blogs of fora als onderbouwing**: de whitelist wordt gerespecteerd. Claims zonder bron zijn nu als [H] gelabeld.

## 4. Vragen die de reviewer miste voor de menselijke fysioloog
Alle 10 zijn opgenomen in het reviewpakket, binnen het maximum van 15 vragen (samengevoegd waar nodig): zone-anker en grenzen (Q2) · telwijze en HR/bètablokkers (Q3) · stevige dagen bij 3–4 sessies (Q4) · screening en poort (Q10) · gran fondo met korte lange ritten (Q12) · gepaarde duurvermogenmeting en haalbare D (Q6) · KH-dosis en darmtraining (Q7) · kracht/bot bij masters en vrouwen (Q14) · Q6 en Q13 herschreven zonder foute premisse en met segment/historiek.

> De vraagnummers hierboven horen bij reviewpakket v0.2. In v0.3 is het pakket herschreven tot 15 enkelvoudige vragen; de onderwerpen blijven, de nummers zijn verschoven.

## 5. Tweede AI-review (v0.2 → v0.3)
> ⚠ **AI-review, geen vervanging van een fysioloog.**

**Datum:** 02/12/2026 · **Gereviewd:** spec v0.2, research, reviewpakket v0.2, ADR-015–017 (commit `7dc5895`), door een verse reviewer-agent. Doel: de verwerking van de eerste review nakijken, want die was zelf nog niet nagelezen.
**Oordeel:** groen met opmerkingen; geen blokkerende punten. Alle vijf opdrachtonderdelen geleverd; de skill `eddy-training` is niet gewijzigd.

| # | Ernst | Bevinding (kort) | Verwerking in v0.3 |
|---|---|---|---|
| 1 | I | Hoog = > 100% FTP, maar gemapt op C5–C7 (vanaf 106%) en de VO2-dosis telde "C5+": VO2 4×8 aan 102–105% telde als hoog maar niet in de dosis | Spec §1.1: één grens, hoog = tijd > 100% FTP overal; mapping "C4 boven 100% + C5–C7"; §2.2 en AC2 tellen "> 100% FTP" |
| 2 | I | ADR-017 noemde het conflict met de aanvaarde ADR-011 niet (stevige dagen, compensatiegrenzen, `base_if`) | ADR-017: expliciete alinea "Conflict met een aanvaarde ADR: ADR-011"; spec §7 idem |
| 3 | I | Afwijkingentabel onvolledig: A5 miste 3 van de 5 segmenten; lange rit per segment en het wegvallen van Herstel/transitie ontbraken | Spec §7: A5 volledig, nieuwe A20 (lange rit), A21 (Herstel/transitie, met een regel in §2.4), A22 (compensatiegrenzen) |
| 4 | I | Atleet "polariserend" maar de tijdband is piramidaal | Spec §0 en §2.1: polariserend **in sessies**, piramidaal in tijd, met uitleg; vraag 1 aan de fysioloog |
| 5 | I | Reviewpakket: 15 vragen met ± 35 deelvragen, verwijst naar repo-paden | Pakket v0.3: losstaand, 15 enkelvoudige vragen, bibliotheek en bronnen als bijlage, ook als pdf |
| 6 | I | De verwerking van review 1 was door niemand nagekeken | Deze review; v0.3 krijgt nog een korte controle door een verse reviewer vóór Gertjan de PR mergt |
| 7 | K | [C] dekte ook de eigen poort en een leeftijdsframing (Riebe 2015 schrapte leeftijd net als criterium) | Research §0.10 en spec §0.9: [C] alleen voor het principe, [P]/[H] voor de uitwerking, leeftijd weg |
| 8 | K | Rampetest (0,75) en vermogensprofiel zonder bron | Rampetest: "[P] gangbare praktijk, geen peer-reviewde validatie in onze bronnen"; vermogensprofiel: Allen, Coggan & McGregor 2019 |
| 9 | K | 4 bronnen zonder volume of DOI | Gemarkeerd als "nog aan te vullen" in research §9 (niet te verifiëren vanuit de werkomgeving) |
| 10 | K | ADR-015 D1 (Aanvaard) bevat aannames van Claude | Gemarkeerd als voorstel van Claude; daarna bevestigd door Gertjan op 02/12/2026 (positieve communicatie, geen negatief oordeel over het lichaam) |
| 11 | K | Spec noemt de module `methodology` terwijl ADR-016 Voorgesteld is | Spec-kop: "als ADR-016 aanvaard wordt" |
| 12 | K | > 25 u/week valt in geen segment | Spec §2: regel toegevoegd (plannen als Atleet met plafond 25 u) |

**Controle van v0.3 door een derde verse reviewer-agent** (⚠ AI-review, geen vervanging van een fysioloog): groen met opmerkingen; alle punten hierboven opgelost. Nog verwerkt: de VO2-minutengrens botste met de tijdbanden van Gevorderd en Atleet (nu: minutengrens alleen voor Starter, Recreant en Gedreven; spec §2.2) · in het pakket de darmtrainingsregel in §4.5, vraag 5 per segment, vraag 8 op 1,5–2,5 u, eFTP en IF uitgelegd · A19 terug in volgorde.
