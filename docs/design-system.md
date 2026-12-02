# Design system: tokens

**Status:** S0, nog geen richting gekozen. Na S0 is dit bestand de **enige bron voor tokens** (ADR-008). Het Tailwind-thema (`web/`) en de Figma-variabelen worden hieruit afgeleid; een wijziging begint altijd hier.

Principes en componenten: `eddy-merk` → `references/design.md`. Moodboard: `docs/design/moodboard/`.

## Hoe dit bestand werkt
- Tijdens S0 staat hier **één tokenblok per richting** (ronde 3: Clubmakker, Rugnummer, Blauw uur), elk volgens het sjabloon hieronder.
- Na de keuze (ADR "Visuele richting") blijft alleen het gekozen blok over onder **Actief**. De andere gaan naar **Archief**.
- Elke waarde is concreet: hex, fontnaam, px/rem, ms. Geen "ongeveer" of "zoals Figma".
- Elk tekst/achtergrond-paar staat in de contrasttabel en haalt WCAG AA (≥ 4,5:1, grote tekst ≥ 3:1), in light én dark.

## Sjabloon per richting

### Richting <X>: <naam>
Signatuurmotief: <…> · Microinteractie: <…> · Preview: <url>

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #… | #… | achtergrond ("papier/asfalt") |
| `color.surface` | #… | #… | kaarten |
| `color.text` | #… | #… | hoofdtekst |
| `color.text-muted` | #… | #… | secundaire tekst |
| `color.signature` | #… | #… | de ene luide kleur |
| `color.on-signature` | #… | #… | tekst op signatuur |
| `color.z1` / `z2` / `z3` | #… | #… | intensiteitsschaal (kleurenblind-veilig, altijd met label) |
| `color.success` / `warning` / `danger` | #… | #… | semantisch |

**Contrast:** tabel met elk paar, de ratio en ✅/❌.

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | … | … |
| `font.text` | … | … |

| Stap | Grootte (px / rem) | Regelhoogte | Gewicht | Gebruik |
|---|---|---|---|---|
| `type.hero-number` | … | … | … | grote cijfers, tabulair (`tnum`) |
| `type.title` | … | … | … | schermtitel |
| `type.body` | … | … | … | lopende tekst |
| `type.label` | … | … | … | chips, labels |
| `type.caption` | … | … | … | kleine toelichting |

**Vorm en ruimte**
| Token | Waarde |
|---|---|
| `space.1`…`space.8` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px |
| `radius.sm` / `md` / `lg` / `pill` | … |
| `shadow.card` / `shadow.sheet` | … |

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | … ms | … | knop/kaart "klikt vast" |
| `motion.enter` | … ms | … | sheet, kaart verschijnt |
| `motion.signature` | ≤ 300 ms | … | de microinteractie |
| Reduced motion | – | – | wat er gebeurt bij `prefers-reduced-motion` |

## Actief
(leeg tot de ADR "Visuele richting")

## Richtingen in S0
**Ronde 4 (2/12/2026).** Input: `docs/design/r4-feedback-en-requirements.md` (beslissingen D1–D6), daarnaast `docs/design/S0-stijlrichtingen-ronde3.md` en `docs/design/B-mvp-design-requirements-r2.md`. Vier concepten: Clubmakker en Blauw uur (aangepast), Kalender en Zacht (nieuw). Rugnummer staat in het archief. De wegwerppagina's in `web/app/s0/` lezen deze tabellen via `web/scripts/build-tokens.mjs`, dat er CSS-variabelen van maakt. Wijzig een waarde dus hier, nooit in de code. De contrasttabellen hieronder komen uit `cd web && npm run contrast`; `web/tests/tokens.test.mjs` faalt als een paar onder de norm zakt.

### Gedeeld door alle richtingen
| Token | Waarde |
|---|---|
| `space.1`…`space.8` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px (Tailwind-raster van 4 px) |
| Zonekleuren (r4 §2.1) | De bekende wielerconventie [P], per concept in de eigen tint maar herkenbaar: **Z1 grijs** herstel (≤ 55% drempel) · **Z2 blauw** duur (56–75%) · **Z3 groen** tempo (76–90%) · **Z4 geel** drempel (91–105%) · **Z5 oranje** VO2max (106–120%) · **Z6–Z7 rood** anaeroob en sprint (> 120%). Hoogte in het profiel = % drempelvermogen en de zone staat ook als tekst in de strook en de legende, dus kleur is nooit het enige signaal. Elke zonekleur haalt ≥ 3:1 als vorm op achtergrond én kaart. |
| Tapdoel | ≥ 44 px |
| Semantisch let op / fout | Nog niet nodig op Vandaag, Week en Voortgang. Komt in het gekozen blok bij fase 3 (Figma, alle toestanden). |

**Lettertypes (licentie en gewichten gecontroleerd):** Archivo, Sora, Instrument Sans, DM Mono, Fraunces en Figtree staan alle zes onder de SIL Open Font License 1.1. Ronde 3: Archivo, Big Shoulders, Atkinson Hyperlegible Next en Sora staan alle vier onder de SIL Open Font License 1.1 en worden als variabel lettertype geladen (alle gewichten beschikbaar, Archivo ook met de breedte-as 62–125%). Afwijking van de brief: "Big Shoulders Display" bestaat op Google Fonts niet meer als aparte familie; het is nu **Big Shoulders** met een optische-grootte-as, die op display-formaat automatisch de Display-snit toont. Zelfde letter, andere naam.

### Richting clubmakker: Clubmakker
Signatuurmotief: de weekdoel-balk met het gestippelde preview-segment · Microinteractie: het segment schuift mee met de slider en klikt vast bij loslaten (200 ms, ease-out) · Preview: `/s0/clubmakker/vandaag`
**Logotest:** signaaloranje + de zware Archivo-trainingsnaam op één warme kaart. **Signatuurmoment per scherm:** Vandaag: de weekdoel-balk · Week: de 7-dagenstrip · Voortgang: de doelscore-lijn op de trainingsbasis.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #F7F3EC | #191613 | papier, minder geel dan B |
| `color.surface` | #FFFFFF | #24201C | de ene kaart (hero) |
| `color.text` | #1E1A16 | #F4EFE8 | hoofdtekst |
| `color.text-muted` | #6B6259 | #A99F94 | secundaire tekst |
| `color.line` | #E3DACD | #3A332C | scheiding, sliderbaan |
| `color.track` | #EFE8DC | #332D27 | leeg deel van de weekdoel-balk |
| `color.signature` | #E4570A | #FF6A2B | signaaloranje (fluohesje); nooit als tekstkleur in light |
| `color.on-signature` | #1E1A16 | #1E1A16 | tekst op signatuur |
| `color.primary` | #1E1A16 | #F4EFE8 | donkere pil (in dark omgekeerd) |
| `color.on-primary` | #FFFFFF | #1E1A16 | tekst op de pil |
| `color.primary-fill` | #1E1A16 | #F4EFE8 | vulling van de pil (= primary) |
| `color.z1` | #857D74 | #9C948A | Z1 herstel (grijs) |
| `color.z2` | #2F6DB0 | #6FA8E0 | Z2 duur (blauw) |
| `color.z3` | #2E8545 | #5DBB6E | Z3 tempo (groen) |
| `color.z4` | #A88000 | #F2C230 | Z4 drempel (geel, in light een oker) |
| `color.z5` | #C26100 | #F2A03A | Z5 VO2max (oranje, amber zodat het niet samenvalt met het signaaloranje) |
| `color.z6` | #C42B2B | #F0605A | Z6–Z7 anaeroob en sprint (rood) |
| `color.success` | #2F7A4F | #5DB582 | "op koers" |
| `color.pin` | #E3DACD | #3A332C | niet gebruikt in deze richting (= line) |

**Vergelijking (alleen voor de vergelijkingspagina, niet actief):** B-origineel uit Figma (`B · Eén vraag — system`)
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `compare.bg` | #FBF7F2 | #1A1512 | crème papier van B |
| `compare.surface` | #FFFFFF | #251E19 | kaart |
| `compare.text` | #1D1A17 | #F5EDE4 | tekst |
| `compare.text-muted` | #5E564E | #BFB2A5 | secundaire tekst |
| `compare.line` | #E8DED3 | #3A2F27 | lijn |
| `compare.track` | #EFE6DA | #332922 | leeg deel |
| `compare.signature` | #B8400D | #FF9A5C | terracotta van B |
| `compare.on-signature` | #FFFFFF | #1A1208 | tekst op signatuur |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Archivo | SIL OFL 1.1 |
| `font.number` | Archivo | SIL OFL 1.1 |
| `font.text` | Archivo | SIL OFL 1.1 |

| Stap | Grootte (px) | Regelhoogte | Gewicht | Breedte | Gebruik |
|---|---|---|---|---|---|
| `type.hero-number` | 56 | 1 | 700 | 87.5% | grote cijfers (Voortgang), tabulair |
| `type.display` | 40 | 1.1 | 800 | 100% | trainingsnaam, 40/44 |
| `type.title` | 24 | 1.2 | 800 | 100% | schermtitel, kop van een blok |
| `type.number` | 20 | 1.2 | 700 | 87.5% | cijfers in rijen (SemiCondensed Bold), tabulair |
| `type.body` | 16 | 1.5 | 400 | 100% | lopende tekst, 16/24 |
| `type.label` | 14 | 1.3 | 600 | 100% | knoppen, rijnamen |
| `type.caption` | 13 | 1.4 | 400 | 100% | kleine toelichting |

**Vorm**
| Token | Waarde |
|---|---|
| `radius.card` | 28 |
| `radius.row` | 0 |
| `radius.control` | 999 |
| `rule.weight` | 1 |

Geen schaduwen: alleen vlakken.

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 120 | cubic-bezier(0.2, 0.8, 0.2, 1) | rij wordt hero, knop drukt in |
| `motion.signature` | 200 | cubic-bezier(0, 0, 0.2, 1) | preview-segment klikt vast (ease-out) |
| `motion.enter` | 180 | cubic-bezier(0, 0, 0.2, 1) | uitklapblok opent |

Minder beweging: alle duurwaarden 0 ms, de balk springt meteen naar de nieuwe waarde.

**Contrast Clubmakker** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)

| Paar | Light | Dark |
|---|---|---|
| tekst op achtergrond (`text` op `bg`) | 15,63 ✅ | 15,75 ✅ |
| tekst op kaart (`text` op `surface`) | 17,29 ✅ | 14,14 ✅ |
| grijze tekst op achtergrond (`text-muted` op `bg`) | 5,40 ✅ | 6,93 ✅ |
| grijze tekst op kaart (`text-muted` op `surface`) | 5,97 ✅ | 6,22 ✅ |
| tekst op primaire knop (`on-primary` op `primary-fill`) | 17,29 ✅ | 15,12 ✅ |
| tekst op signatuur (`on-signature` op `signature`) | 4,67 ✅ | 6,05 ✅ |
| op koers (tekst) (`success` op `bg`) | 4,73 ✅ | 7,20 ✅ |
| signatuur als vorm op achtergrond (vorm) (`signature` op `bg`) | 3,35 ✅ | 6,31 ✅ |
| gevuld deel op lege baan (vorm) (`signature` op `track`) | 3,04 ✅ | 4,76 ✅ |
| primaire knop (vlak of omtrek) (vorm) (`primary` op `bg`) | 15,63 ✅ | 15,75 ✅ |
| Z1 herstel op kaart (vorm) (`z1` op `surface`) | 4,05 ✅ | 5,40 ✅ |
| Z1 herstel op achtergrond (vorm) (`z1` op `bg`) | 3,66 ✅ | 6,02 ✅ |
| Z2 duur op kaart (vorm) (`z2` op `surface`) | 5,34 ✅ | 6,43 ✅ |
| Z2 duur op achtergrond (vorm) (`z2` op `bg`) | 4,82 ✅ | 7,17 ✅ |
| Z3 tempo op kaart (vorm) (`z3` op `surface`) | 4,61 ✅ | 6,78 ✅ |
| Z3 tempo op achtergrond (vorm) (`z3` op `bg`) | 4,17 ✅ | 7,55 ✅ |
| Z4 drempel op kaart (vorm) (`z4` op `surface`) | 3,65 ✅ | 9,65 ✅ |
| Z4 drempel op achtergrond (vorm) (`z4` op `bg`) | 3,30 ✅ | 10,75 ✅ |
| Z5 VO2max op kaart (vorm) (`z5` op `surface`) | 4,20 ✅ | 7,60 ✅ |
| Z5 VO2max op achtergrond (vorm) (`z5` op `bg`) | 3,79 ✅ | 8,46 ✅ |
| Z6–7 anaeroob op kaart (vorm) (`z6` op `surface`) | 5,63 ✅ | 5,03 ✅ |
| Z6–7 anaeroob op achtergrond (vorm) (`z6` op `bg`) | 5,09 ✅ | 5,60 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 1,25 n.v.t. | 1,45 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,10 n.v.t. | 1,33 n.v.t. |




Signaaloranje haalt als tekst op papier geen 4,5:1 (3,35): het oranje is in light dus nooit tekstkleur, alleen vorm (balk, sliderknop, ster, doelscore-streep).

### Richting blauw-uur: Blauw uur
Signatuurmotief: één doorlopende lijn (training, week, seizoen) · Microinteractie: het profiel tekent zichzelf van links naar rechts (300 ms) en rekt mee als je de duur sleept · Preview: `/s0/blauw-uur/vandaag`
**Logotest:** de witte lijn op schemerblauw. **Signatuurmoment per scherm:** Vandaag: het profiel dat zichzelf tekent · Week: de lijn door de 7 dagen · Voortgang: de lijn tot de doeldag.

**Kleur** (donker is de standaard; "ochtend" is de lichte modus)
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #EEF2F7 | #17243B | ochtend / schemerblauw (geen zwart) |
| `color.surface` | #EEF2F7 | #17243B | geen kaarten: gelijk aan bg |
| `color.text` | #17243B | #E8EDF5 | hoofdtekst |
| `color.text-muted` | #55657F | #93A1B8 | secundaire tekst |
| `color.line` | #17243B | #F2F5FA | de signatuurlijn |
| `color.track` | #C3CDDB | #33445F | leeg deel, hulplijnen (1 px) |
| `color.signature` | #17243B | #F2F5FA | = de lijn |
| `color.on-signature` | #EEF2F7 | #17243B | tekst op lijnkleur |
| `color.primary` | #17243B | #F2F5FA | omtrek van de pil (geen vulling) |
| `color.on-primary` | #17243B | #E8EDF5 | tekst in de omtrek-pil |
| `color.primary-fill` | #EEF2F7 | #17243B | geen vulling (= bg) |
| `color.z1` | #6E7787 | #9AA6B8 | Z1 herstel (grijs, vulling onder de lijn) |
| `color.z2` | #2D69B0 | #5FA3E8 | Z2 duur (blauw) |
| `color.z3` | #2B8048 | #5CC08A | Z3 tempo (groen) |
| `color.z4` | #957000 | #EDC24A | Z4 drempel (geel) |
| `color.z5` | #B85C08 | #F09A4A | Z5 VO2max (oranje) |
| `color.z6` | #C22F3E | #EE6670 | Z6–Z7 anaeroob en sprint (rood) |
| `color.success` | #2E7A55 | #7CC6A0 | "op koers" |
| `color.pin` | #C3CDDB | #33445F | niet gebruikt (= track) |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Sora | SIL OFL 1.1 |
| `font.number` | Sora | SIL OFL 1.1 |
| `font.text` | Sora | SIL OFL 1.1 |

| Stap | Grootte (px) | Regelhoogte | Gewicht | Breedte | Gebruik |
|---|---|---|---|---|---|
| `type.hero-number` | 96 | 1 | 200 | 100% | de duur, ExtraLight, tabulair |
| `type.display` | 24 | 1.25 | 400 | 100% | trainingsnaam |
| `type.title` | 18 | 1.3 | 400 | 100% | kop van een blok |
| `type.number` | 28 | 1.1 | 200 | 100% | cijfers in rijen |
| `type.body` | 16 | 1.625 | 400 | 100% | lopende tekst, 16/26 |
| `type.label` | 14 | 1.4 | 400 | 100% | knoppen, rijnamen |
| `type.caption` | 12 | 1.5 | 400 | 100% | kleine toelichting |

**Vorm**
| Token | Waarde |
|---|---|
| `radius.card` | 0 |
| `radius.row` | 0 |
| `radius.control` | 999 |
| `rule.weight` | 1 |
| `line.main` | 2 |
| `line.thin` | 1 |

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 120 | cubic-bezier(0.2, 0.8, 0.2, 1) | knop drukt in |
| `motion.signature` | 300 | cubic-bezier(0.4, 0, 0.2, 1) | het profiel tekent zichzelf |
| `motion.enter` | 180 | cubic-bezier(0, 0, 0.2, 1) | uitklapblok opent |

Minder beweging: de lijn staat er meteen.

**Contrast Blauw uur** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)

| Paar | Light | Dark |
|---|---|---|
| tekst op achtergrond (`text` op `bg`) | 13,82 ✅ | 13,21 ✅ |
| tekst op kaart (`text` op `surface`) | 13,82 ✅ | 13,21 ✅ |
| grijze tekst op achtergrond (`text-muted` op `bg`) | 5,26 ✅ | 5,94 ✅ |
| grijze tekst op kaart (`text-muted` op `surface`) | 5,26 ✅ | 5,94 ✅ |
| tekst op primaire knop (`on-primary` op `primary-fill`) | 13,82 ✅ | 13,21 ✅ |
| tekst op signatuur (`on-signature` op `signature`) | 13,82 ✅ | 14,21 ✅ |
| op koers (tekst) (`success` op `bg`) | 4,63 ✅ | 7,72 ✅ |
| signatuur als vorm op achtergrond (vorm) (`signature` op `bg`) | 13,82 ✅ | 14,21 ✅ |
| gevuld deel op lege baan (vorm) (`signature` op `track`) | 9,67 ✅ | 9,01 ✅ |
| primaire knop (vlak of omtrek) (vorm) (`primary` op `bg`) | 13,82 ✅ | 14,21 ✅ |
| Z1 herstel op kaart (vorm) (`z1` op `surface`) | 4,02 ✅ | 6,30 ✅ |
| Z1 herstel op achtergrond (vorm) (`z1` op `bg`) | 4,02 ✅ | 6,30 ✅ |
| Z2 duur op kaart (vorm) (`z2` op `surface`) | 4,97 ✅ | 5,84 ✅ |
| Z2 duur op achtergrond (vorm) (`z2` op `bg`) | 4,97 ✅ | 5,84 ✅ |
| Z3 tempo op kaart (vorm) (`z3` op `surface`) | 4,36 ✅ | 6,92 ✅ |
| Z3 tempo op achtergrond (vorm) (`z3` op `bg`) | 4,36 ✅ | 6,92 ✅ |
| Z4 drempel op kaart (vorm) (`z4` op `surface`) | 4,06 ✅ | 9,18 ✅ |
| Z4 drempel op achtergrond (vorm) (`z4` op `bg`) | 4,06 ✅ | 9,18 ✅ |
| Z5 VO2max op kaart (vorm) (`z5` op `surface`) | 4,09 ✅ | 6,97 ✅ |
| Z5 VO2max op achtergrond (vorm) (`z5` op `bg`) | 4,09 ✅ | 6,97 ✅ |
| Z6–7 anaeroob op kaart (vorm) (`z6` op `surface`) | 4,95 ✅ | 5,01 ✅ |
| Z6–7 anaeroob op achtergrond (vorm) (`z6` op `bg`) | 4,95 ✅ | 5,01 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 13,82 n.v.t. | 14,21 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,43 n.v.t. | 1,58 n.v.t. |



De zonevulling onder de lijn staat op 85% dekking (r4: de zones moeten leesbaar zijn): de lijn zelf (14:1) en de hoogte dragen het profiel, de zonekleur is extra en staat ook in de legende.

### Richting kalender: Kalender
Signatuurmotief: tijd als raster (één glyph per dag, vorm = soort training, vulling = gereden of gepland) en de dag als verticale tijdlijn · Microinteractie: tik op een dag in het seizoensraster en het raster zoomt in naar de tijdlijn van die dag (280 ms) · Preview: `/s0/kalender/vandaag`
**Logotest:** het raster van glyphs met de violette ring op vandaag, en tijden in een monoletter. **Signatuurmoment per scherm:** Vandaag: je training als blok in je avond · Week: de weekstrip met glyphs · Voortgang: het seizoensraster dat naar de doeldag groeit.
Filosofie (r4 §3, D4): het gedrag van een maandraster met één teken per dag en van een dagplanner als tijdlijn. Geen logo, naam, illustratie of huisstijl van die apps.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #F4F4F1 | #121317 | kalenderpapier / nacht |
| `color.surface` | #FFFFFF | #1C1E24 | cellen en blokken |
| `color.text` | #16181C | #ECEDEF | hoofdtekst |
| `color.text-muted` | #5C6068 | #9EA2AC | secundaire tekst |
| `color.line` | #DADBD5 | #2E3038 | rasterlijnen |
| `color.track` | #E6E7E2 | #262830 | lege cel, leeg deel van een balk |
| `color.signature` | #5A3FD6 | #A693FF | violet: vandaag, "je bent hier", de geplande lijn |
| `color.on-signature` | #FFFFFF | #121317 | tekst op violet |
| `color.primary` | #16181C | #ECEDEF | primaire knop |
| `color.on-primary` | #FFFFFF | #121317 | tekst op de knop |
| `color.primary-fill` | #16181C | #ECEDEF | vulling van de knop |
| `color.z1` | #80838A | #959AA4 | Z1 herstel (grijs) |
| `color.z2` | #2F6DB0 | #6FA8E0 | Z2 duur (blauw) |
| `color.z3` | #2E8545 | #5DBB6E | Z3 tempo (groen) |
| `color.z4` | #A88000 | #F2C230 | Z4 drempel (geel) |
| `color.z5` | #C26100 | #F59A3C | Z5 VO2max (oranje) |
| `color.z6` | #C42B2B | #F0605A | Z6–Z7 anaeroob en sprint (rood) |
| `color.success` | #2B7A48 | #6CC58E | "op koers" |
| `color.pin` | #E6E7E2 | #262830 | niet gebruikt (= track) |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Instrument Sans | SIL OFL 1.1 |
| `font.number` | DM Mono | SIL OFL 1.1 |
| `font.text` | Instrument Sans | SIL OFL 1.1 |

| Stap | Grootte (px) | Regelhoogte | Gewicht | Breedte | Gebruik |
|---|---|---|---|---|---|
| `type.hero-number` | 40 | 1 | 500 | 100% | tijden en de duur (18:30–19:30), mono, tabulair |
| `type.display` | 30 | 1.15 | 600 | 100% | trainingsnaam |
| `type.title` | 20 | 1.25 | 600 | 100% | kop van een blok |
| `type.number` | 17 | 1.2 | 500 | 100% | tijden en cijfers in rijen, mono |
| `type.body` | 16 | 1.5 | 400 | 100% | lopende tekst |
| `type.label` | 14 | 1.3 | 600 | 100% | knoppen, rijnamen |
| `type.caption` | 13 | 1.4 | 400 | 100% | kleine toelichting |

**Vorm**
| Token | Waarde |
|---|---|
| `radius.card` | 14 |
| `radius.row` | 8 |
| `radius.control` | 10 |
| `rule.weight` | 1 |

Geen schaduwen. Een fijn raster van 1 px draagt de structuur; kleur zit alleen in de glyphs en de zones.

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 120 | cubic-bezier(0.2, 0.8, 0.2, 1) | knop drukt in, glyph licht op |
| `motion.signature` | 280 | cubic-bezier(0.3, 0, 0.1, 1) | raster zoomt in naar de dag |
| `motion.enter` | 180 | cubic-bezier(0, 0, 0.2, 1) | strook en blad openen |

Minder beweging: de tijdlijn verschijnt meteen, zonder zoom.

**Contrast Kalender** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)

| Paar | Light | Dark |
|---|---|---|
| tekst op achtergrond (`text` op `bg`) | 16,13 ✅ | 15,85 ✅ |
| tekst op kaart (`text` op `surface`) | 17,77 ✅ | 14,22 ✅ |
| grijze tekst op achtergrond (`text-muted` op `bg`) | 5,73 ✅ | 7,26 ✅ |
| grijze tekst op kaart (`text-muted` op `surface`) | 6,31 ✅ | 6,52 ✅ |
| tekst op primaire knop (`on-primary` op `primary-fill`) | 17,77 ✅ | 15,85 ✅ |
| tekst op signatuur (`on-signature` op `signature`) | 6,74 ✅ | 7,28 ✅ |
| op koers (tekst) (`success` op `bg`) | 4,79 ✅ | 8,85 ✅ |
| signatuur als vorm op achtergrond (vorm) (`signature` op `bg`) | 6,11 ✅ | 7,28 ✅ |
| gevuld deel op lege baan (vorm) (`signature` op `track`) | 5,42 ✅ | 5,77 ✅ |
| primaire knop (vlak of omtrek) (vorm) (`primary` op `bg`) | 16,13 ✅ | 15,85 ✅ |
| Z1 herstel op kaart (vorm) (`z1` op `surface`) | 3,80 ✅ | 5,90 ✅ |
| Z1 herstel op achtergrond (vorm) (`z1` op `bg`) | 3,45 ✅ | 6,57 ✅ |
| Z2 duur op kaart (vorm) (`z2` op `surface`) | 5,34 ✅ | 6,63 ✅ |
| Z2 duur op achtergrond (vorm) (`z2` op `bg`) | 4,84 ✅ | 7,38 ✅ |
| Z3 tempo op kaart (vorm) (`z3` op `surface`) | 4,61 ✅ | 6,98 ✅ |
| Z3 tempo op achtergrond (vorm) (`z3` op `bg`) | 4,18 ✅ | 7,78 ✅ |
| Z4 drempel op kaart (vorm) (`z4` op `surface`) | 3,65 ✅ | 9,94 ✅ |
| Z4 drempel op achtergrond (vorm) (`z4` op `bg`) | 3,31 ✅ | 11,08 ✅ |
| Z5 VO2max op kaart (vorm) (`z5` op `surface`) | 4,20 ✅ | 7,59 ✅ |
| Z5 VO2max op achtergrond (vorm) (`z5` op `bg`) | 3,81 ✅ | 8,46 ✅ |
| Z6–7 anaeroob op kaart (vorm) (`z6` op `surface`) | 5,63 ✅ | 5,18 ✅ |
| Z6–7 anaeroob op achtergrond (vorm) (`z6` op `bg`) | 5,11 ✅ | 5,77 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 1,26 n.v.t. | 1,41 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,13 n.v.t. | 1,26 n.v.t. |


### Richting zacht: Zacht
Signatuurmotief: het pad, een zachte band over 30 dagen waarin je belasting goed zit · Microinteractie: kies een suggestie en het pad tekent zich mee tot vandaag (300 ms) · Preview: `/s0/zacht/vandaag`
**Logotest:** de bessenkleurige band met het pad erin, ronde kaarten en een zachte serif. **Signatuurmoment per scherm:** Vandaag: het pad dat meetekent · Week: het pad over deze week · Voortgang: het pad van 30 dagen met je blokken.
Filosofie (r4 §3, D4): zachte suggesties in plaats van opdrachten, rust als volwaardige keuze, een band waarin het goed is. Geen logo, naam, illustratie of huisstijl van die app.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #F4F1F7 | #1C1924 | zacht lavendelgrijs / avond |
| `color.surface` | #FFFFFF | #27232F | de kaarten |
| `color.text` | #2A2540 | #F0ECF6 | hoofdtekst |
| `color.text-muted` | #635C7A | #A9A1BB | secundaire tekst |
| `color.line` | #E4DEEC | #37313F | randen |
| `color.track` | #EAE5F0 | #2F2A38 | leeg deel |
| `color.band` | #EED9E8 | #43293E | de band waarin het goed zit (vlak, decoratie: het pad en de tekst dragen de betekenis) |
| `color.signature` | #A0407E | #E08BBE | bes: het pad, de gekozen kaart |
| `color.on-signature` | #FFFFFF | #1C1924 | tekst op bes |
| `color.primary` | #A0407E | #E08BBE | primaire knop |
| `color.on-primary` | #FFFFFF | #1C1924 | tekst op de knop |
| `color.primary-fill` | #A0407E | #E08BBE | vulling van de knop |
| `color.z1` | #857E92 | #A39DB0 | Z1 herstel (grijs) |
| `color.z2` | #4677BD | #7FA9E6 | Z2 duur (blauw) |
| `color.z3` | #3A8A5A | #72C493 | Z3 tempo (groen) |
| `color.z4` | #A08000 | #E6C35A | Z4 drempel (geel) |
| `color.z5` | #C06528 | #F0A766 | Z5 VO2max (oranje) |
| `color.z6` | #C24A55 | #EE7C86 | Z6–Z7 anaeroob en sprint (rood) |
| `color.success` | #2E7A55 | #7CC6A0 | "goed bezig" |
| `color.pin` | #EAE5F0 | #2F2A38 | niet gebruikt (= track) |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Fraunces | SIL OFL 1.1 |
| `font.number` | Figtree | SIL OFL 1.1 |
| `font.text` | Figtree | SIL OFL 1.1 |

| Stap | Grootte (px) | Regelhoogte | Gewicht | Breedte | Gebruik |
|---|---|---|---|---|---|
| `type.hero-number` | 44 | 1 | 600 | 100% | de duur, tabulair |
| `type.display` | 30 | 1.15 | 500 | 100% | kop van het scherm (Fraunces, zachte as op 100) |
| `type.title` | 21 | 1.25 | 500 | 100% | naam op een kaart |
| `type.number` | 18 | 1.2 | 600 | 100% | cijfers in rijen, tabulair |
| `type.body` | 17 | 1.5 | 400 | 100% | lopende tekst |
| `type.label` | 15 | 1.35 | 600 | 100% | knoppen, rijnamen |
| `type.caption` | 13 | 1.45 | 400 | 100% | kleine toelichting |

**Vorm**
| Token | Waarde |
|---|---|
| `radius.card` | 26 |
| `radius.row` | 18 |
| `radius.control` | 999 |
| `rule.weight` | 1 |

Geen schaduwen, geen verlopen: zachte vlakken en ronde hoeken.

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 140 | cubic-bezier(0.2, 0.8, 0.2, 1) | kaart wordt gekozen |
| `motion.signature` | 300 | cubic-bezier(0.4, 0, 0.2, 1) | het pad tekent zich mee |
| `motion.enter` | 220 | cubic-bezier(0, 0, 0.2, 1) | kaart klapt open |

Minder beweging: het pad staat er meteen.

**Contrast Zacht** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)

| Paar | Light | Dark |
|---|---|---|
| tekst op achtergrond (`text` op `bg`) | 13,06 ✅ | 14,86 ✅ |
| tekst op kaart (`text` op `surface`) | 14,61 ✅ | 13,19 ✅ |
| grijze tekst op achtergrond (`text-muted` op `bg`) | 5,62 ✅ | 7,00 ✅ |
| grijze tekst op kaart (`text-muted` op `surface`) | 6,28 ✅ | 6,22 ✅ |
| tekst op primaire knop (`on-primary` op `primary-fill`) | 5,95 ✅ | 7,09 ✅ |
| tekst op signatuur (`on-signature` op `signature`) | 5,95 ✅ | 7,09 ✅ |
| op koers (tekst) (`success` op `bg`) | 4,66 ✅ | 8,60 ✅ |
| signatuur als vorm op achtergrond (vorm) (`signature` op `bg`) | 5,32 ✅ | 7,09 ✅ |
| gevuld deel op lege baan (vorm) (`signature` op `track`) | 4,81 ✅ | 5,70 ✅ |
| primaire knop (vlak of omtrek) (vorm) (`primary` op `bg`) | 5,32 ✅ | 7,09 ✅ |
| Z1 herstel op kaart (vorm) (`z1` op `surface`) | 3,89 ✅ | 5,85 ✅ |
| Z1 herstel op achtergrond (vorm) (`z1` op `bg`) | 3,48 ✅ | 6,60 ✅ |
| Z2 duur op kaart (vorm) (`z2` op `surface`) | 4,53 ✅ | 6,38 ✅ |
| Z2 duur op achtergrond (vorm) (`z2` op `bg`) | 4,05 ✅ | 7,18 ✅ |
| Z3 tempo op kaart (vorm) (`z3` op `surface`) | 4,23 ✅ | 7,34 ✅ |
| Z3 tempo op achtergrond (vorm) (`z3` op `bg`) | 3,78 ✅ | 8,26 ✅ |
| Z4 drempel op kaart (vorm) (`z4` op `surface`) | 3,76 ✅ | 9,01 ✅ |
| Z4 drempel op achtergrond (vorm) (`z4` op `bg`) | 3,36 ✅ | 10,15 ✅ |
| Z5 VO2max op kaart (vorm) (`z5` op `surface`) | 4,09 ✅ | 7,62 ✅ |
| Z5 VO2max op achtergrond (vorm) (`z5` op `bg`) | 3,66 ✅ | 8,59 ✅ |
| Z6–7 anaeroob op kaart (vorm) (`z6` op `surface`) | 4,77 ✅ | 5,75 ✅ |
| Z6–7 anaeroob op achtergrond (vorm) (`z6` op `bg`) | 4,26 ✅ | 6,48 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 1,18 n.v.t. | 1,38 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,11 n.v.t. | 1,24 n.v.t. |


## Archief

### Ronde 3 · Rugnummer (afgevallen op 2/12/2026, r4 §0)
Signatuurmotief: het scherm is een rugnummer, het reusachtige getal is de bediening · Microinteractie: de cijfers rollen als een kilometerteller, elk cijfer apart, 120 ms per stap · Preview: `/s0/rugnummer/vandaag`
**Logotest:** het reusachtige getal met de vier speldengaatjes. **Signatuurmoment per scherm:** Vandaag: het rugnummer (de duur) · Week: de weekdag-getallen · Voortgang: het getal 45 met de doellijn.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #F1F2EE | #000000 | tyvek / omgekeerd rugnummer |
| `color.surface` | #F1F2EE | #000000 | geen kaarten: gelijk aan bg |
| `color.text` | #000000 | #F1F2EE | ink |
| `color.text-muted` | #5E625C | #A3A79F | secundaire tekst |
| `color.line` | #000000 | #F1F2EE | de drukregel van 4 px |
| `color.track` | #D9DBD5 | #262724 | leeg deel van de weekdoel-balk |
| `color.signature` | #000000 | #F1F2EE | geen signatuurkleur: het rugnummer is de signatuur |
| `color.on-signature` | #F1F2EE | #000000 | tekst op ink |
| `color.primary` | #000000 | #F1F2EE | zwart blok, volle breedte |
| `color.on-primary` | #F1F2EE | #000000 | witte tekst op het blok |
| `color.primary-fill` | #000000 | #F1F2EE | vulling van het blok (= primary) |
| `color.z1` | #3E6FA8 | #7FA8DB | Z1 rustig, altijd met label |
| `color.z2` | #B07D00 | #E0B23A | Z2 duur, altijd met label |
| `color.z3` | #C2364A | #FF6B7F | Z3 stevig, altijd met label |
| `color.success` | #000000 | #F1F2EE | "op koers" staat in tekst, niet in kleur |
| `color.pin` | #C9CCC5 | #3A3C38 | de 4 speldengaatjes (decoratie) |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Big Shoulders | SIL OFL 1.1 |
| `font.number` | Big Shoulders | SIL OFL 1.1 |
| `font.text` | Atkinson Hyperlegible Next | SIL OFL 1.1 |

| Stap | Grootte (px) | Regelhoogte | Gewicht | Breedte | Gebruik |
|---|---|---|---|---|---|
| `type.hero-number` | 168 | 0.82 | 900 | 100% | het rugnummer, tabulair |
| `type.display` | 32 | 1 | 700 | 100% | trainingsnaam |
| `type.title` | 24 | 1.1 | 800 | 100% | kop van een blok |
| `type.number` | 40 | 0.9 | 800 | 100% | weekdag-getallen, cijfers in rijen |
| `type.body` | 16 | 1.5 | 400 | 100% | lopende tekst, 16/24 |
| `type.label` | 15 | 1.3 | 700 | 100% | knoppen, rijnamen |
| `type.caption` | 13 | 1.4 | 400 | 100% | kleine toelichting |

**Vorm**
| Token | Waarde |
|---|---|
| `radius.card` | 0 |
| `radius.row` | 0 |
| `radius.control` | 0 |
| `rule.weight` | 4 |

Geen kaarten, kaders of schaduwen. Primaire knop: volle breedte, 56 px hoog.

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 100 | cubic-bezier(0.2, 0.8, 0.2, 1) | knop drukt in |
| `motion.signature` | 120 | cubic-bezier(0.3, 0, 0.2, 1) | één cijfer rolt één stap (kilometerteller) |
| `motion.enter` | 150 | cubic-bezier(0, 0, 0.2, 1) | uitklapblok opent |

Minder beweging: het getal verspringt meteen.

**Contrast Rugnummer** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)

| Paar | Light | Dark |
|---|---|---|
| tekst op achtergrond (`text` op `bg`) | 18,68 ✅ | 18,68 ✅ |
| tekst op kaart (`text` op `surface`) | 18,68 ✅ | 18,68 ✅ |
| grijze tekst op achtergrond (`text-muted` op `bg`) | 5,53 ✅ | 8,59 ✅ |
| grijze tekst op kaart (`text-muted` op `surface`) | 5,53 ✅ | 8,59 ✅ |
| tekst op primaire knop (`on-primary` op `primary-fill`) | 18,68 ✅ | 18,68 ✅ |
| tekst op signatuur (`on-signature` op `signature`) | 18,68 ✅ | 18,68 ✅ |
| op koers (tekst) (`success` op `bg`) | 18,68 ✅ | 18,68 ✅ |
| signatuur als vorm op achtergrond (vorm) (`signature` op `bg`) | 18,68 ✅ | 18,68 ✅ |
| gevuld deel op lege baan (vorm) (`signature` op `track`) | 15,04 ✅ | 13,36 ✅ |
| primaire knop (vlak of omtrek) (vorm) (`primary` op `bg`) | 18,68 ✅ | 18,68 ✅ |
| Z1 rustig (vorm) (`z1` op `surface`) | 4,62 ✅ | 8,53 ✅ |
| Z2 duur (vorm) (`z2` op `surface`) | 3,23 ✅ | 10,60 ✅ |
| Z3 stevig (vorm) (`z3` op `surface`) | 4,76 ✅ | 7,66 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 18,68 n.v.t. | 18,68 n.v.t. |
| speldengaatjes (decoratie) (`pin` op `bg`) | 1,44 n.v.t. | 1,88 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,24 n.v.t. | 1,40 n.v.t. |


De 4 speldengaatjes zijn decoratie en dragen geen betekenis (WCAG 1.4.11 geldt niet). Z2 haalt in light 3,23: genoeg als vorm, en elke zone staat ook als tekstlabel in de legende.

(niet-gekozen richtingen, ter referentie)
