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
**Ronde 3 (1/12/2026).** Input: `docs/design/S0-stijlrichtingen-ronde3.md` en `docs/design/B-mvp-design-requirements-r2.md`. De wegwerppagina's in `web/app/s0/` lezen deze tabellen via `web/scripts/build-tokens.mjs`, dat er CSS-variabelen van maakt. Wijzig een waarde dus hier, nooit in de code. De contrasttabellen hieronder komen uit `cd web && npm run contrast`; `web/tests/tokens.test.mjs` faalt als een paar onder de norm zakt.

### Gedeeld door alle richtingen
| Token | Waarde |
|---|---|
| `space.1`…`space.8` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px (Tailwind-raster van 4 px) |
| Intensiteitsschaal | 3 stappen, overal dezelfde betekenis: **Z1 rustig** (≤ 55% drempel: herstel, opwarmen) · **Z2 duur** (56–75%) · **Z3 stevig** (> 75%: sweetspot, drempel, VO2max). Hoogte in het profiel = % drempelvermogen, dus kleur is nooit het enige signaal. |
| Tapdoel | ≥ 44 px |
| Semantisch let op / fout | Nog niet nodig op Vandaag, Week en Voortgang. Komt in het gekozen blok bij fase 3 (Figma, alle toestanden). |

**Lettertypes (licentie en gewichten gecontroleerd):** Archivo, Big Shoulders, Atkinson Hyperlegible Next en Sora staan alle vier onder de SIL Open Font License 1.1 en worden als variabel lettertype geladen (alle gewichten beschikbaar, Archivo ook met de breedte-as 62–125%). Afwijking van de brief: "Big Shoulders Display" bestaat op Google Fonts niet meer als aparte familie; het is nu **Big Shoulders** met een optische-grootte-as, die op display-formaat automatisch de Display-snit toont. Zelfde letter, andere naam.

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
| `color.signature` | #E4570A | #FF7A33 | signaaloranje (fluohesje); nooit als tekstkleur in light |
| `color.on-signature` | #1E1A16 | #1E1A16 | tekst op signatuur |
| `color.primary` | #1E1A16 | #F4EFE8 | donkere pil (in dark omgekeerd) |
| `color.on-primary` | #FFFFFF | #1E1A16 | tekst op de pil |
| `color.primary-fill` | #1E1A16 | #F4EFE8 | vulling van de pil (= primary) |
| `color.z1` | #5E8AAE | #4F7DA6 | Z1 rustig |
| `color.z2` | #2E5E8C | #8FB4D6 | Z2 duur |
| `color.z3` | #6B2A86 | #C9A0DC | Z3 stevig |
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
| tekst op signatuur (`on-signature` op `signature`) | 4,67 ✅ | 6,66 ✅ |
| op koers (tekst) (`success` op `bg`) | 4,73 ✅ | 7,20 ✅ |
| signatuur als vorm op achtergrond (vorm) (`signature` op `bg`) | 3,35 ✅ | 6,94 ✅ |
| gevuld deel op lege baan (vorm) (`signature` op `track`) | 3,04 ✅ | 5,23 ✅ |
| primaire knop (vlak of omtrek) (vorm) (`primary` op `bg`) | 15,63 ✅ | 15,75 ✅ |
| Z1 rustig (vorm) (`z1` op `surface`) | 3,67 ✅ | 3,71 ✅ |
| Z2 duur (vorm) (`z2` op `surface`) | 6,78 ✅ | 7,45 ✅ |
| Z3 stevig (vorm) (`z3` op `surface`) | 9,13 ✅ | 7,35 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 1,25 n.v.t. | 1,45 n.v.t. |
| speldengaatjes (decoratie) (`pin` op `bg`) | 1,25 n.v.t. | 1,45 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,10 n.v.t. | 1,33 n.v.t. |


Signaaloranje haalt als tekst op papier geen 4,5:1 (3,35): het oranje is in light dus nooit tekstkleur, alleen vorm (balk, sliderknop, ster, doelscore-streep).

### Richting rugnummer: Rugnummer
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
| `color.z1` | #28707D | #5BA8B5 | Z1 rustig (vulling onder de lijn) |
| `color.z2` | #946200 | #E8B44C | Z2 duur |
| `color.z3` | #B3304F | #E0607E | Z3 stevig |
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
| Z1 rustig (vorm) (`z1` op `surface`) | 5,04 ✅ | 5,71 ✅ |
| Z2 duur (vorm) (`z2` op `surface`) | 4,66 ✅ | 8,18 ✅ |
| Z3 stevig (vorm) (`z3` op `surface`) | 5,41 ✅ | 4,54 ✅ |
| scheidingslijn / sliderbaan (de knop en het getal dragen de bediening) (`line` op `bg`) | 13,82 n.v.t. | 14,21 n.v.t. |
| speldengaatjes (decoratie) (`pin` op `bg`) | 1,43 n.v.t. | 1,58 n.v.t. |
| lege baan (vorm wordt gedragen door de rand/het gevulde deel) (`track` op `bg`) | 1,43 n.v.t. | 1,58 n.v.t. |

De zonevulling onder de lijn staat op 35% dekking: de lijn zelf (14:1) en de hoogte dragen het profiel, de zonekleur is extra en staat ook in de legende.

## Archief
(niet-gekozen richtingen, ter referentie)
