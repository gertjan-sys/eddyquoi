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
(hier komen de blokken A, B en C)

## Archief
(niet-gekozen richtingen, ter referentie)
