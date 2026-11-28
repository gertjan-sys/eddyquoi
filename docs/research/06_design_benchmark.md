# 06 Design-benchmark: 12 award-winnaars (S0, stap 0)

**Doel:** de kwaliteitslat en bewezen *patronen* leren van de best ontworpen apps, als input voor de 3 stijlrichtingen van S0. We nemen gedrag over, nooit een visuele identiteit (`eddy-merk` → `references/design.md` §2 "Niet doen", §6).
**Concurrenten** (JOIN, TrainerRoad, Intervals.icu) zitten bewust niet in deze set; die blijven een functionele referentie in `01_concurrentie_en_ux_patronen.md`.
**Beelden:** Figma, pagina [00 Benchmark](https://www.figma.com/design/IpEth0yJTWLEvvuxdUMbcm/Untitled?node-id=13-248) (alleen interne referentie, nooit hergebruikt in ontwerpen).

**Methode en grenzen.** Per app: de publieke App Store-screenshots en -beschrijving (opgehaald 2026-11-28) en de juryteksten van de Apple Design Awards (developer.apple.com/design/awards, Apple Newsroom 2025 en 2026). We hebben de apps niet zelf geïnstalleerd. Scores zijn dus een oordeel op basis van publieke beelden: `?` = niet te zien in publiek materiaal, `–` = niet van toepassing (1 = zwak). **g** gaat over leesbaarheid in dark/trainer-modus, niet over stijl. **i** is alleen gescoord waar een bron is (contrast en tapdoelen uit screenshots, Dynamic Type/VoiceOver alleen uit juryteksten); de rest is `?`. Hoe je tussen opties **wisselt** (dimensie b) is op screenshots zelden te zien: we beschrijven het waar het zichtbaar is. Mobbin of vergelijkbare betaalde bronnen zijn niet gebruikt.

## De set
| App | Prijs | Waarom in de set |
|---|---|---|
| Oura | Webby 2026 (Health/Fitness, Visual Design–Function, UI) | score + dagadvies |
| Gentler Streak | ADA 2024 Social Impact | dagelijkse suggestie, rust als keuze |
| Flighty | ADA 2023 Interaction | data in één oogopslag, live status |
| Moonlitt | ADA 2026 Interaction (winnaar) | data over tijd, kalenderraster |
| Structured | ADA 2026 Inclusivity (finalist) | dag- en weekplanning als tijdlijn |
| grug | ADA 2026 Delight and Fun (winnaar) | handgetekende stijl, één ding per dag |
| CapWords | ADA 2025 Delight and Fun (winnaar) | geluid + animatie per overgang |
| Denim | ADA 2025 Delight and Fun (finalist) | haptiek, overgangen |
| Feather | ADA 2025 Visuals and Graphics (winnaar) | visueel vakmanschap, minimale UI |
| Guitar Wiz | ADA 2026 Inclusivity (winnaar) | Dynamic Type, contrast, niet-alleen-kleur |
| Focus Friend | Google Play Best App 2025 | motivatie |
| Duolingo | ADA 2023 Delight | motivatie, en anti-patroon (streakdruk) |
| *Extra:* The Outsiders | ADA 2026 Interaction (finalist) | trainingsreadiness + trainingsbelasting; dekt "score" en "data over tijd" voor sport |

## Scores (1–5)
a onboarding · b "vandaag"/dagadvies · c scorepresentatie · d dataviz · e typografie · f motion · g dark/trainer · h toon · i toegankelijkheid

| App | a | b | c | d | e | f | g | h | i | Opvallend (1 regel) |
|---|---|---|---|---|---|---|---|---|---|---|
| Oura | ? | 5 | 5 | 4 | 4 | ? | 4 | 4 | 3 | Eén score (88) + statuswoord + één zin advies + "Learn more"; serif-kop geeft warmte. Klein grijs op donker. |
| Gentler Streak | ? | 5 | 4 | 4 | 4 | ? | 4 | 5 | ? | "Go Gentler"-suggesties als rij chips (wisselen = andere chip tikken), met **Rest** ertussen; activiteitspad als band over 30 dagen. |
| Flighty | 4 | 4 | – | 5 | 5 | 4 | 4 | 4 | 3 | Status per vlucht ("On Time", "Tight") in plaats van een score; tabulaire tijden als held, "why delayed" in gewone taal, Live Activity; geen account nodig. |
| Moonlitt | 4 | 4 | – | 5 | 3 | 4 | 3 | 3 | 3 | Maandraster met één glyph per dag (de maanfase) leest als patroon over tijd; jury: "easy onboarding". |
| Structured | ? | 5 | – | 4 | 3 | 3 | 3 | 4 | ? | Dag als verticale tijdlijn met iconen en duur; weekstrip met gekleurde stippen per dag; "downtime" telt mee. |
| grug | 5 | 5 | – | – | 4 | ? | 4 | 5 | ? | Eén gedachte per dag, handgetekende letters en status bar als volledige identiteit; geen login. |
| CapWords | ? | 3 | – | – | 4 | 5 | ? | 5 | ? | Elke kaartovergang heeft een echt geluid en een animatie; stickers als vormtaal. |
| Denim | 5 | – | – | – | 4 | 5 | ? | 4 | ? | 3 stappen tot resultaat; jury: "custom haptics", vloeiende scrollovergangen. |
| Feather | ? | – | – | – | 3 | 4 | ? | 3 | 3 | Minimale UI, het werk is de held; jury: "accessible to all skill levels". |
| Guitar Wiz | ? | 4 | 4 | 4 | 4 | ? | 4 | 4 | 5 | "In Tune" = vinkje + woord + kleur; jury: VoiceOver, Dynamic Type, Increased Contrast, Differentiate Without Color. |
| Focus Friend | ? | 4 | – | – | 3 | 4 | ? | 2 | ? | Eén timer, een figuur dat beloont; maar: "your Bean will be really really sad" als je stopt. |
| Duolingo | 5 | 4 | 3 | 2 | 4 | 5 | 3 | 1 | ? | Eerst een les, dan pas een account; topmotion; streak- en hartjesdruk is schuldtaal. |
| The Outsiders | ? | 5 | 5 | 5 | 5 | ? | 3 | 4 | 3 | "95% Prime readiness" + één zin wat je vandaag kan; belastingratio met een groene "sweet spot"-band. Donker + neon. |

## Top 10 patronen om over te nemen (gedrag, niet de look)
| # | Patroon | Bron | Waarom voor de drukke renner | Eddy-scherm |
|---|---|---|---|---|
| 1 | **Eén getal + statuswoord + één zin advies + één actie** | Oura, The Outsiders | Binnen 3 s weten wat vandaag past, zonder te rekenen | Vandaag, Score + insights |
| 2 | **De band als grafiek:** een "sweet spot"-zone waarbinnen het goed is | The Outsiders (belastingratio), Gentler Streak (activiteitspad) | Precies onze budgetband (7 d ±20%): je ziet of je goed zit, niet hoeveel je "achter" staat | Vandaag, Weekplan |
| 3 | **Rust als gewone keuze** tussen de suggesties | Gentler Streak ("Go Gentler", Rest-chip) | Een rustdag voelt als een plan, niet als falen | Vandaag (😴 in het keuzemenu) |
| 4 | **Status is nooit alleen kleur:** vinkje/emoji + woord + kleur | Guitar Wiz, Flighty ("On Time", "Tight"), Oura ("Optimal") | Kleurenblind-veilig en sneller te lezen | Vandaag, Score + insights, Weekplan (Z1–Z3, de band) |
| 5 | **Het waarom in gewone taal, één tik verder** | Flighty ("why delayed"), Oura (advisor) | Vertrouwen zonder grafiekenkerkhof | Score + insights ("Waarom? ›") |
| 6 | **Cijfers als held:** groot, tabulair, de eenheid klein ernaast | Flighty, Guitar Wiz (G3 + hertz/cents), The Outsiders | Eén blik volstaat, ook op de hometrainer | Vandaag, Score |
| 7 | **Een glyph per dag in een raster** dat als patroon leest | Moonlitt (maanfasen), The Outsiders (stippen naar belasting), Structured (weekstrip) | Je week in één beeld, zonder assen of legendes | Weekplan, Score + insights |
| 8 | **De dag of week als tijdlijn** met duur per blok | Structured | Past bij wie in gaten plant (midweek 45–75 min) | Weekplan, Vandaag |
| 9 | **Waarde vóór een account** | grug, Flighty ("no account required"), Duolingo (eerst een les) | Minder drempel; FIT-upload of voorbeeldweek eerst | Onboarding/koppelen |
| 10 | **Eén betekenisvolle microinteractie per overgang**, met haptiek (optioneel geluid) | CapWords, Denim | Bevestigt wat je koos; geeft karakter zonder drukte | Vandaag (optie klikt vast), Doel |

## Top 5 anti-patronen
1. **Schuldstreaks en een verdrietige mascotte** (Duolingo-streak, Focus Friend: "your Bean will be really really sad"). Eddy: geen streaks, nooit "gemist".
2. **Donker + neon + grafiek** (The Outsiders magenta/groen op zwart, Oura's donkere verlopen). Dat is exact het cliché uit design.md §2. Dark mode mag, maar met een warme basis en één signatuurkleur.
3. **Scoreoverload bovenaan:** 5 scores of een rij lichaamsmetingen voor je het advies ziet (Oura topbalk, The Outsiders "Body Metrics"). Eddy: maximaal 2 scores (ScoreDuo).
4. **Klein grijs op donker** voor secundaire tekst (Oura, Moonlitt). Eddy: elke tekst ≥ 4,5:1, ook in dark.
5. **Decor zonder betekenis:** een figuur of kamer die het scherm vult maar niets zegt (Focus Friend) of AI-chat als hoofdknop (Structured "let AI plan your day"). Eddy: max 1 figuurmoment per scherm; de kernactie blijft een gewone knop.

## Kwaliteitslat (toetsbaar)
1. De kernactie (een training kiezen) lukt in **≤ 2 tikken** vanaf het openen, met **één primaire knop** per scherm.
2. Het hoofdgetal op Vandaag is **≥ 34 pt, tabulair**, en staat **nooit zonder statuswoord** (bv. "binnen de band"). In trainer-modus (liggend, dark) is het **≥ 96 pt** en leesbaar op 1,5 m.
3. Elke animatie duurt **≤ 300 ms**, toont wat er veranderde, en valt weg bij **"minder beweging"**.
4. **Alle tekst ≥ 4,5:1** contrast, in light én dark; betekenis zit **nooit alleen in kleur** (emoji, woord of vorm erbij).
5. Elk getal krijgt **context in één zin** (vergelijking of advies, bv. "+6% in 8 weken"), en het waarom zit **één tik** verder.

## Witruimte: waar ze op elkaar lijken, en waar Eddy anders kan
- **Ringen en bogen** voor elke score (Oura, Gentler, The Outsiders). → Eddy maakt de band fysiek: een weg met bermen, een bidon met streepjes, een km-bordje met een meter (motieven uit design.md §2).
- **Generieke systeemletters** (SF Pro of een ronde sans) in bijna alle apps; alleen grug maakt van letters een identiteit. → Eddy: een display-letter als **rugnummer of wegbelettering**; niemand in de set gebruikt de taal van bewegwijzering.
- **Pastel-wit of zwart-met-verloop** als basis. → Eddy: **papier/asfalt** als warme basis in beide modes, met één luide signatuurkleur.
- **Weinig fysieke wereld:** alleen grug (handgetekend) en CapWords (stickers van echte objecten) halen de echte wereld binnen, en net zij winnen "Delight". → Eddy haalt de **wielerwereld** binnen: km-bordjes van cols, de bidon, **krijt op het asfalt** voor feestmomenten (grug bewijst dat handgetekend award-niveau haalt, als het spaarzaam en consequent is).
- **Geen app gebruikt een lijn als handtekening.** → Het **hoogteprofiel** van je doel kan als lijn door de app lopen (laadanimatie, lege toestand), en **hoogtelijnen** als stille textuur op kaarten.
- **Feest = confetti of een mascotte.** → Eddy: een wegschildering die verschijnt, alleen bij een echt feestmoment (regel van één).

De 3 S0-richtingen noemen elk welke patronen (1–10) ze gebruiken en hoe ze de logotest halen: zie `docs/specs/S0-merk.md`.

## Bronnen
- Apple Design Awards 2025 en 2026: developer.apple.com/design/awards; Apple Newsroom, juni 2025 en juni 2026.
- App Store-pagina's en -screenshots van de 13 apps (US-store, opgehaald 2026-11-28).
- The Outsiders: ADA 2026 Interaction-finalist volgens de finalistenlijst op developer.apple.com/design/awards; "95% Prime readiness" en de belastingratio komen uit zijn App Store-screenshots (Gentler Stories, apps.apple.com/app/id6751584800).
- Gentler Streak, Flighty, Moonlitt, CapWords, Duolingo: awards zoals vermeld in hun App Store-beschrijving of de briefing; Oura Webby 2026 en Focus Friend Google Play 2025 volgens de briefing, niet apart nagekeken.
