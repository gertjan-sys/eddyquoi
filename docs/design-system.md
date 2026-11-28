# Design system: tokens

**Status:** S0, nog geen richting gekozen. Na S0 is dit bestand de **enige bron voor tokens** (ADR-008). Het Tailwind-thema (`web/`) en de Figma-variabelen worden hieruit afgeleid; een wijziging begint altijd hier.

Principes en componenten: `eddy-merk` → `references/design.md`. Moodboard: `docs/design/moodboard/`.

## Hoe dit bestand werkt
- Tijdens S0 staat hier **één tokenblok per richting** (A, B, C), elk volgens het sjabloon hieronder.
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
De Next.js-pagina's in `web/app/s0/` lezen deze waarden via `web/scripts/build-tokens.mjs`, dat er CSS-variabelen van maakt. Wijzig een waarde dus hier, nooit in de code.

### Gedeeld door alle richtingen
| Token | Waarde |
|---|---|
| `space.1`…`space.8` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px (Tailwind-raster van 4 px) |

De contrasttabel per richting wordt berekend uit deze tabellen: `cd web && npm run contrast` (zie de PR voor de uitvoer). De test `web/tests/tokens.test.mjs` faalt als een paar onder 4,5:1 zakt.

### Richting A: Het pad
Signatuurmotief: de weekweg met bermen (de band) · Microinteractie: de weg kleurt verder in, 250 ms · Preview: `/s0/a/vandaag` (volledige URL in de PR)
**Benchmarkpatronen** (`docs/research/06_design_benchmark.md`): #1 getal + statuswoord + zin, #2 de band als weg met bermen, #3 rust als gewone optie, #4 emoji + woord + kleur, #6 tabulaire cijfers, #10 de weg kleurt in.
**Logotest:** een kronkelende weg met twee bermen in bermgroen; zonder logo herkenbaar, maar het minst uitgesproken van de drie.
**Signatuurmoment per scherm:** Vandaag: de weekweg · Drukke week: dezelfde weg, de bermen schuiven mee met het lagere budget · Score: een pad door de band, één punt per week.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #EEF0E6 | #151B17 | achtergrond (papier / nacht) |
| `color.surface` | #FBFBF6 | #1F2721 | kaarten |
| `color.text` | #24302A | #E8EDE6 | hoofdtekst |
| `color.text-muted` | #56615A | #A9B3AA | secundaire tekst |
| `color.line` | #D9DDCD | #334036 | lijnen, randen |
| `color.track` | #DCDCCB | #2C352E | het lege deel van het motief |
| `color.signature` | #2C7556 | #6CC79A | de ene luide kleur |
| `color.on-signature` | #FFFFFF | #0F1D16 | tekst op signatuur |
| `color.signature-soft` | #D7E8DA | #284832 | zachte vlakken, gekozen optie |
| `color.z1` | #C4E0EE | #9CC9E0 | Z1 rustig (altijd met 😴/🚴 + label) |
| `color.on-z1` | #24302A | #151B17 | tekst op Z1 |
| `color.z2` | #3572B5 | #6FA3E0 | Z2 duur |
| `color.on-z2` | #FFFFFF | #0F1620 | tekst op Z2 |
| `color.z3` | #E07B2E | #F0A060 | Z3 pittig (altijd met ⭐ + label) |
| `color.on-z3` | #24302A | #1A1208 | tekst op Z3 |
| `color.success` | #2E7D4F | #6CCB8F | binnen de band |
| `color.warning` | #8F5500 | #F0B85A | let op |
| `color.danger` | #B3261E | #FF8A80 | fout |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Fredoka | SIL OFL 1.1 |
| `font.text` | Figtree | SIL OFL 1.1 |

| Stap | Grootte (px / rem) | Regelhoogte | Gewicht | Gebruik |
|---|---|---|---|---|
| `type.hero-number` | 56 px / 3.5 rem | 1.0 | 600 | grote cijfers, tabulair |
| `type.title` | 30 px / 1.875 rem | 1.15 | 600 | schermtitel |
| `type.body` | 16 px / 1 rem | 1.45 | 400 | lopende tekst |
| `type.label` | 14 px / 0.875 rem | 1.3 | 600 | chips, labels, knoppen |
| `type.caption` | 13 px / 0.8125 rem | 1.4 | 400 | kleine toelichting |

**Vorm**
| Token | Light | Dark |
|---|---|---|
| `radius.sm` | 10 px | 10 px |
| `radius.md` | 18 px | 18 px |
| `radius.lg` | 28 px | 28 px |
| `radius.pill` | 999 px | 999 px |
| `shadow.card` | 0 1px 2px rgb(36 48 42 / 0.08) | none |
| `shadow.sheet` | 0 -8px 24px rgb(36 48 42 / 0.10) | 0 -8px 24px rgb(0 0 0 / 0.40) |

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 120 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | optie wordt gekozen |
| `motion.enter` | 220 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | kaart verschijnt |
| `motion.signature` | 250 ms | cubic-bezier(0.22, 1, 0.36, 1) | de weg kleurt in |
| Reduced motion | 0 ms | – | bij `prefers-reduced-motion: reduce` staat de nieuwe toestand er meteen |

### Richting B: De bidon
Signatuurmotief: de bidon = Eddy; de streepjes op de bidon zijn de band · Microinteractie: het water klotst omhoog naar het nieuwe peil, 280 ms · Preview: `/s0/b/vandaag` (volledige URL in de PR)
**Benchmarkpatronen** (`docs/research/06_design_benchmark.md`): #1 getal + statuswoord + zin, #2 de band als streepjes op de bidon, #3 rust als gewone optie, #4 emoji + woord + kleur, #6 tabulaire cijfers, #10 de bidon vult zich.
**Logotest:** de bidon met twee ogen en een glimlach, gevuld met petrol; niemand in de benchmark gebruikt een fietsvoorwerp als figuur. Max 1 figuurmoment per scherm.
**Signatuurmoment per scherm:** Vandaag: de bidon die zich vult · Drukke week: dezelfde bidon, de streepjes zakken mee met het lagere budget en je zit er al tussen · Score: geen grote bidon, wel 8 mini-bidons als weekglyph.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #EAF3F2 | #0F1A24 | achtergrond |
| `color.surface` | #FFFFFF | #172635 | kaarten |
| `color.text` | #1E2238 | #EAF1F4 | hoofdtekst |
| `color.text-muted` | #535A6E | #A3B2BF | secundaire tekst |
| `color.line` | #CFE0DE | #27394A | lijnen, randen |
| `color.track` | #D9E6E4 | #213244 | het lege deel van het motief |
| `color.signature` | #0F7B74 | #4FC2B8 | de ene luide kleur (het water) |
| `color.on-signature` | #FFFFFF | #062320 | tekst op signatuur |
| `color.signature-soft` | #CDEBE7 | #16403D | zachte vlakken, gekozen optie |
| `color.z1` | #BFE3F5 | #8FCBEA | Z1 rustig (altijd met 😴/🚴 + label) |
| `color.on-z1` | #1E2238 | #0F1A24 | tekst op Z1 |
| `color.z2` | #2F74C0 | #6EA6E8 | Z2 duur |
| `color.on-z2` | #FFFFFF | #0B1420 | tekst op Z2 |
| `color.z3` | #F28C28 | #F5A65B | Z3 pittig (altijd met ⭐ + label) |
| `color.on-z3` | #1E2238 | #1E1206 | tekst op Z3 |
| `color.success` | #1F7A4D | #63C995 | binnen de band |
| `color.warning` | #8F5500 | #F2BE5C | let op |
| `color.danger` | #B42318 | #FF8F85 | fout |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Bricolage Grotesque | SIL OFL 1.1 |
| `font.text` | Instrument Sans | SIL OFL 1.1 |

| Stap | Grootte (px / rem) | Regelhoogte | Gewicht | Gebruik |
|---|---|---|---|---|
| `type.hero-number` | 60 px / 3.75 rem | 0.95 | 800 | grote cijfers, tabulair |
| `type.title` | 30 px / 1.875 rem | 1.1 | 700 | schermtitel |
| `type.body` | 16 px / 1 rem | 1.45 | 400 | lopende tekst |
| `type.label` | 14 px / 0.875 rem | 1.3 | 600 | chips, labels, knoppen |
| `type.caption` | 13 px / 0.8125 rem | 1.4 | 400 | kleine toelichting |

**Vorm**
| Token | Light | Dark |
|---|---|---|
| `radius.sm` | 12 px | 12 px |
| `radius.md` | 22 px | 22 px |
| `radius.lg` | 32 px | 32 px |
| `radius.pill` | 999 px | 999 px |
| `shadow.card` | 0 3px 0 rgb(30 34 56 / 0.10) | 0 3px 0 rgb(0 0 0 / 0.35) |
| `shadow.sheet` | 0 -8px 24px rgb(30 34 56 / 0.12) | 0 -8px 24px rgb(0 0 0 / 0.40) |

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 120 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | optie wordt gekozen |
| `motion.enter` | 220 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | kaart verschijnt |
| `motion.signature` | 280 ms | cubic-bezier(0.34, 1.56, 0.64, 1) | het water klotst omhoog |
| Reduced motion | 0 ms | – | bij `prefers-reduced-motion: reduce` staat de nieuwe toestand er meteen |

### Richting C: Het wegbord
Signatuurmotief: km-bordjes met een hellingsband + het weekbord met een meter · Microinteractie: het bordje klikt vast en de meter tikt door, 180 ms · Preview: `/s0/c/vandaag` (volledige URL in de PR)
**Benchmarkpatronen** (`docs/research/06_design_benchmark.md`): #1 getal + statuswoord + zin, #2 de band als zone op de meter van het weekbord, #3 rust als gewone optie, #4 emoji + woord + kleur, #6 cijfers als wegbelettering, #7 een bordje per week, #10 het bordje klikt vast.
**Logotest:** een rechthoekig wegbord met een gekleurde hellingsband en smalle, zware cijfers; de taal van bewegwijzering gebruikt niemand in de benchmark. Het meest uitgesproken van de drie.
**Signatuurmoment per scherm:** Vandaag: het weekbord met meter · Drukke week: het bord zegt "drukke week" en de meterzone schuift mee met het lagere budget · Score: een rij km-bordjes, één per week.

**Kleur**
| Token | Light | Dark | Gebruik |
|---|---|---|---|
| `color.bg` | #EDEBE6 | #1C1D20 | achtergrond (licht asfalt / asfalt) |
| `color.surface` | #FFFFFF | #27292D | kaarten, bordjes |
| `color.text` | #16171A | #F3F1EC | hoofdtekst |
| `color.text-muted` | #55534E | #B5B1A8 | secundaire tekst |
| `color.line` | #C9C5BC | #3D4045 | lijnen, randen |
| `color.track` | #D6D3CB | #34373C | het lege deel van het motief |
| `color.signature` | #C4006A | #FF5FA8 | de ene luide kleur |
| `color.on-signature` | #FFFFFF | #2A0016 | tekst op signatuur |
| `color.signature-soft` | #F7D3E4 | #4A1A33 | zachte vlakken, gekozen optie |
| `color.z1` | #BCD7EA | #9DC3E0 | Z1 rustig (altijd met 😴/🚴 + label) |
| `color.on-z1` | #16171A | #16171A | tekst op Z1 |
| `color.z2` | #2C6AAE | #6B9FDA | Z2 duur |
| `color.on-z2` | #FFFFFF | #0E1520 | tekst op Z2 |
| `color.z3` | #F2A900 | #F7BE2E | Z3 pittig (altijd met ⭐ + label) |
| `color.on-z3` | #16171A | #16171A | tekst op Z3 |
| `color.success` | #1E7A3F | #5FCB86 | binnen de band |
| `color.warning` | #8A5A00 | #F0BC52 | let op |
| `color.danger` | #B3261E | #FF8A80 | fout |

**Typografie**
| Token | Font | Licentie |
|---|---|---|
| `font.display` | Big Shoulders | SIL OFL 1.1 |
| `font.text` | Atkinson Hyperlegible | SIL OFL 1.1 |

| Stap | Grootte (px / rem) | Regelhoogte | Gewicht | Gebruik |
|---|---|---|---|---|
| `type.hero-number` | 72 px / 4.5 rem | 0.9 | 900 | grote cijfers, tabulair |
| `type.title` | 34 px / 2.125 rem | 1.0 | 800 | schermtitel |
| `type.body` | 16 px / 1 rem | 1.45 | 400 | lopende tekst |
| `type.label` | 14 px / 0.875 rem | 1.3 | 700 | chips, labels, knoppen |
| `type.caption` | 13 px / 0.8125 rem | 1.4 | 400 | kleine toelichting |

**Vorm**
| Token | Light | Dark |
|---|---|---|
| `radius.sm` | 2 px | 2 px |
| `radius.md` | 4 px | 4 px |
| `radius.lg` | 6 px | 6 px |
| `radius.pill` | 999 px | 999 px |
| `shadow.card` | none | none |
| `shadow.sheet` | 0 -8px 24px rgb(22 23 26 / 0.12) | 0 -8px 24px rgb(0 0 0 / 0.40) |

**Motion**
| Token | Duur | Easing | Gebruik |
|---|---|---|---|
| `motion.tap` | 100 ms | cubic-bezier(0.2, 0, 0, 1) | optie wordt gekozen |
| `motion.enter` | 200 ms | cubic-bezier(0.2, 0, 0, 1) | kaart verschijnt |
| `motion.signature` | 180 ms | cubic-bezier(0.2, 0, 0, 1) | het bordje klikt vast |
| Reduced motion | 0 ms | – | bij `prefers-reduced-motion: reduce` staat de nieuwe toestand er meteen |


## Archief
(niet-gekozen richtingen, ter referentie)
