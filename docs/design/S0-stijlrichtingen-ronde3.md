# Eddy · Stijlrichtingen ronde 3

> **Voor:** de designer (Claude Code met `frontend-design`, daarna `figma-generate-design`), te toetsen aan `eddy-merk` → `references/design.md`.
> **Aanleiding:** Gertjans feedback van 1/12/2026 op de richtingen A · Stil, B · Eén vraag en C · Buiten de app.
> - C valt af.
> - A en B lijken te veel op elkaar: voeg ze samen, met B als basis.
> - Maak 2 nieuwe richtingen die echt anders durven te zijn in styling, en **minimalistischer**.
>
> **Wat gelijk blijft voor alle 3:** de functionele requirements uit `B-mvp-design-requirements-r2.md` (slider, hero met profiel, alternatieven op duur, weekdoel-balk, ...). Alleen de **styling** verschilt. Gebruik in alle 3 dezelfde voorbeelddata.
> **Werkwijze (ADR-008):** code-first. Per richting een preview-URL, 390 px, light + dark, screenshot-lus. Pas na Gertjans keuze gaat één richting met alle schermen naar Figma.

---

## Wat we bouwen per richting
Per richting 3 schermen, de nieuwe versies uit requirements r2:
1. **11 Vandaag** (standaard, en slider op 30 min)
2. **18 Week**
3. **24 Voortgang**

Plus 1 signatuur-microinteractie (≤ 300 ms, met een "minder beweging"-variant).

**Voorbeelddata (identiek in de 3 richtingen):**
- Dinsdag 9 maart, 60 min gepland.
- Hero: Sweetspot 3×10 min ⭐. Alternatieven: VO2max, Duur, Herstel.
- Weekdoel 240 van 280–380 kasseien.
- Doel: Ronde van Vlaanderen-cyclo, 140 km, over 25 dagen.
- Trainingsbasis 45, doel 60.

---

## Richting 1 · "Clubmakker" (B + het beste van A)

**Idee:** de warme, zelfzekere B-richting, opgeruimd, met de twee dingen die A beter deed.

**Uit B (basis):**
- het warme papier
- de zware grotesk voor de trainingsnaam
- de donkere pil-knop als primaire actie
- de horizontale weekdoel-balk (Gertjan vond die goed)
- oranje als signatuurkleur

**Uit A:**
- **Alternatieven als rijen** met een rond categorie-icoon in plaats van B's kleine chips. Dat is nodig, want elke rij krijgt nu een mini-profiel.
- **De 7-dagenstrip** (ma–zo, vandaag gevuld) als kop van het Week-scherm.
- **Groen** als semantische kleur voor "op koers".

**Weg:**
- A's bidon
- A's begroeting met de dag-analyse
- B's chips "uitgerust" en "binnen"
- dubbele kaders: één kaart per scherm (de hero), de rest staat op het papier

**Bijsturing:** B's combinatie van crème papier en terracotta-oranje ligt dicht bij een zeer gangbare "AI-look". Daarom:
- het oranje wordt een feller **signaaloranje**, zoals een fluohesje
- het papier wordt iets minder geel

Toon beide (B-origineel en bijgestuurd) op één vergelijkingsframe.

| Token | Light | Dark |
|---|---|---|
| `color.bg` | #F7F3EC | #191613 |
| `color.surface` | #FFFFFF | #24201C |
| `color.text` | #1E1A16 | #F4EFE8 |
| `color.text-muted` | #6B6259 | #A99F94 |
| `color.signature` | #E4570A | #FF7A33 |
| `color.on-signature` | #1E1A16 | #1E1A16 |
| `color.success` | #2F7A4F | #5DB582 |

**Contrast (light):**
| Paar | Ratio |
|---|---|
| tekst op bg | 15,6 |
| muted op bg | 5,4 |
| tekst op signatuur | 4,7 |
| signatuur als grafisch element op bg | 3,4 (≥ 3 vereist) |

**Typografie:** **Archivo** (SIL OFL), één familie, die we via de breedte-as inzetten:
| Gebruik | Instelling |
|---|---|
| Trainingsnaam | Archivo ExtraBold, breedte 100, 40/44 |
| Cijfers | Archivo SemiCondensed Bold, tabulair |
| Tekst | Archivo Regular 16/24 |

**Vorm:**
| Element | Radius |
|---|---|
| Hero-kaart | 28 |
| Rijen | 0 (scheiding door ruimte) |
| Knop | pil |

Geen schaduwen, enkel vlakken.

**Signatuurmoment:** de weekdoel-balk. Bij het verschuiven van de slider schuift het gestippelde preview-segment mee, en het "klikt" vast als je loslaat (200 ms, ease-out). Bij "minder beweging": geen animatie, de waarde verandert direct.

```
┌───────────────────────────────┐
│ di 9 maart                    │
│ ──────────●────────  60 min   │  slider
│ ╭───────────────────────────╮ │
│ │ ⭐ Sweetspot              │ │  hero-kaart
│ │ 3×10 min                  │ │  (zware grotesk)
│ │ ▁▁▃▃▅▁▅▁▅▁▁  profiel      │ │
│ │ Je klimblok staat open ▾  │ │
│ │ (  Stuur naar je toestel )│ │  donkere pil
│ ╰───────────────────────────╯ │
│ ◯ VO2max      ▃▅▃▅   +14%    │  rijen, geen kaarten
│ ◯ Duur        ▂▂▂▂   +9%     │
│ ◯ Herstel     ▁▁▁▁   +4%     │
│ ▓▓▓▓▓▓▓▓░░░┊┊┊     weekdoel   │
└───────────────────────────────┘
```

---

## Richting 2 · "Rugnummer" (nieuw, minimalistisch)

**Idee:** het scherm ís een rugnummer. Tyvek-wit, zwart drukwerk, één reusachtig getal. En dat getal is de variabele die er nu het meest toe doet: **de duur**. Je kiest je minuten zoals een renner zijn nummer opspeldt: groot, zonder franjes.

**Principes:**
1. **Kleur draagt alleen data.** De interface is zwart op wit. Kleur verschijnt enkel in het workoutprofiel en de zones. Er is geen signatuurkleur: het rugnummer is de signatuur.
2. **Het getal is de bediening.** De "60" bovenaan is de slider. Veeg er horizontaal over (of tik −/+) en het getal verandert. Er is geen apart slider-element.
3. **Geen kaarten, geen kaders, geen schaduwen.** Structuur komt uit witruimte en uit één dikke drukregel (4 px) onder de hero.
4. **Vier speldengaatjes:** 4 kleine cirkels (8 px, lichtgrijs) in de hoeken van het hero-gebied. Ze zijn het enige decoratieve element, en verschijnen alleen op Vandaag.

| Token | Light | Dark (omgekeerd rugnummer) |
|---|---|---|
| `color.bg` | #F1F2EE (tyvek) | #000000 |
| `color.ink` | #000000 | #F1F2EE |
| `color.text-muted` | #5E625C | #A3A79F |
| `color.pin` | #C9CCC5 | #3A3C38 |
| `color.z1` / `z2` / `z3` | #3E6FA8 / #B07D00 / #C2364A | lichtere varianten, AA te checken |

**Contrast:**
| Paar | Ratio |
|---|---|
| ink op bg | 18,7 |
| muted op bg | 5,5 |
| Z1 op bg | 4,6 |
| Z2 op bg (grafisch) | 3,2 |
| Z3 op bg | 4,8 |

Zones krijgen altijd ook een tekstlabel.

**Typografie:**
| Rol | Font (SIL OFL) | Instelling |
|---|---|---|
| Het getal | **Big Shoulders Display** Black | 168 px, tabulair |
| Trainingsnaam | Big Shoulders Display | Bold 32 |
| Tekst | **Atkinson Hyperlegible Next** | Regular 16/24 |

Een condensed letter voor het getal, en voor de tekst een letter die gemaakt is voor maximale leesbaarheid: je leest dit moe en bezweet.

**Vorm:**
| Element | Radius |
|---|---|
| Alles | 0 |
| Primaire knop | volle breedte, zwart blok, witte tekst, 56 px hoog |

**Signatuurmoment:** het getal rolt als een kilometerteller wanneer je de duur verandert. Elk cijfer apart, 120 ms per stap. Bij "minder beweging" verspringt het getal direct.

```
┌───────────────────────────────┐
│ ∘                           ∘ │  speldengaatjes
│                               │
│   ██████  ██████              │
│   ██      ██  ██    min       │  "60" = de slider
│   ██████  ██  ██              │  (veeg ← →)
│   ██  ██  ██  ██              │
│   ██████  ██████              │
│ ∘                           ∘ │
│ ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬ │  drukregel 4 px
│ SWEETSPOT 3×10 ⭐              │
│ ▁▁▃▃▅▁▅▁▅▁▁                   │  enige kleur
│ Je klimblok staat nog open.   │
│ ███ Stuur naar je toestel ███ │
│                               │
│ VO2max         +14%           │  platte tekstrijen
│ Duur           +9%            │
│ Herstel        +4%            │
│ 240 / 280–380 weekdoel        │
└───────────────────────────────┘
```

**Week en Voortgang in deze richting:**
- **Week:** 7 regels, elk met het weekdag-getal groot links en de training als één regel tekst.
- **Voortgang:** het grote getal is je trainingsbasis (45), met de doellijn (60) als een dunne zwarte lijn in de grafiek.

**Risico:** zo kaal kan het streng aanvoelen, terwijl ons merk warm moet zijn. Compenseer met de toon van de teksten, niet met decoratie.

---

## Richting 3 · "Blauw uur" (nieuw, minimalistisch)

**Idee:** onze renner traint vroeg of 's avonds op de hometrainer, in het blauwe uur. De app krijgt de kleur van dat moment. Daarin staat **één doorlopende lijn**: het hoogteprofiel van je training, je week en je seizoen. De hele identiteit is die ene lijn.

**Principes:**
1. **Eén lijn, overal.**
   - Op Vandaag is de training een lijn (geen blokjes), van rand tot rand.
   - Op Week loopt die lijn door de 7 dagen.
   - Op Voortgang is ze je trainingsbasis tot de doeldag.
2. **De tijd is de x-as, en de x-as is de slider.** Sleep de rechterkant van het profiel naar links of rechts: de training wordt korter of langer, en de intervallen schuiven live mee. Daaronder staat een klein getal ("60 min") voor de duidelijkheid, plus −/+ voor toegankelijkheid.
3. **Geen kaarten, geen iconen-in-cirkels.** De alternatieven zijn kleine lijnen (sparklines) met een naam ernaast.
4. **Donker is de standaard** (het blauwe uur). Light ("ochtend") is volwaardig en schakelt mee met het systeem.

| Token | Dark (standaard) | Light ("ochtend") |
|---|---|---|
| `color.bg` | #17243B (schemerblauw, geen zwart) | #EEF2F7 |
| `color.text` | #E8EDF5 | #17243B |
| `color.text-muted` | #93A1B8 | #55657F |
| `color.line` (signatuur) | #F2F5FA | #17243B |
| `color.z1` / `z2` / `z3` (vulling onder de lijn) | #5BA8B5 / #E8B44C / #E0607E | donkerdere varianten, AA te checken |

**Contrast (dark):**
| Paar | Ratio |
|---|---|
| tekst op bg | 13,2 |
| muted op bg | 5,9 |
| lijn op bg | 14,2 |
| Z1 op bg | 5,7 |
| Z2 op bg | 8,2 |
| Z3 op bg | 4,5 |

**Typografie:** **Sora** (SIL OFL), één familie:
| Gebruik | Instelling |
|---|---|
| Cijfers | Sora ExtraLight 200, groot en luchtig (96 px voor de duur) |
| Trainingsnaam | Sora Regular 24 |
| Tekst | Sora Regular 16/26 |

Een brede, open letter, het tegendeel van richting 2.

**Vorm:**
| Element | Instelling |
|---|---|
| Lijndikte | 2 px voor de hoofdlijn, 1 px voor de rest |
| Radius | 0, behalve de primaire knop (pil, lijn-omtrek, geen vulling) |

**Signatuurmoment:** het profiel tekent zichzelf van links naar rechts bij het openen (300 ms), en rekt mee als je de duur sleept. Bij "minder beweging" staat de lijn er meteen.

```
┌───────────────────────────────┐
│ dinsdag                       │
│                               │
│ Sweetspot 3×10 ⭐              │
│        ╭─╮  ╭─╮  ╭─╮          │
│   ╭────╯ ╰──╯ ╰──╯ ╰────╮     │  het profiel
│ ──╯                     ╰──◉  │  ◉ = sleep = duur
│   60 min              − +     │  (dun, groot)
│ Je klimblok staat nog open.   │
│ (  Stuur naar je toestel  )   │  omtrek-pil
│                               │
│ VO2max   ⌇⌇⌇⌇     +14%        │  sparklines
│ Duur     ‾‾‾‾     +9%         │
│ Herstel  ____     +4%         │
│ ──────────────────·····  240  │  weekdoel als lijn
└───────────────────────────────┘
```

**Risico:**
- Een interactie op het profiel zelf is minder ontdekbaar dan een gewone slider. Daarom staan −/+ en het getal er altijd bij, en wijst een eenmalige hint de eerste keer de sleep aan.
- Donker als standaard moet de logotest halen zonder te verzanden in de "donker + neon"-fitnesslook. Daarom: blauw in plaats van zwart, en een witte lijn in plaats van neon.

---

## Vergelijking voor Gertjan

| | 1 Clubmakker | 2 Rugnummer | 3 Blauw uur |
|---|---|---|---|
| Gevoel | warm, zelfzeker, vertrouwd | grafisch, direct, licht brutaal | rustig, stil, focus |
| Minimalisme | middel | hoog (zwart-wit) | hoog (één lijn) |
| Waar zit de duur | slider bovenaan | het grote getal ís de slider | de x-as van het profiel ís de slider |
| Kleur | papier + signaaloranje + groen | alleen zones | schemerblauw + zones |
| Risico | te gewoon | te streng | minder ontdekbaar |
| Logotest | via oranje + zware letter | via het rugnummer | via de lijn |

## Wat niet mag (alle richtingen)
- de huisstijl van een koers, ploeg, fietsmerk of trainingsapp nabootsen (geen echte rugnummers met sponsors, geen regenboogstrepen)
- emoji als iconen in de nieuwe richtingen (⭐ voor de sleutelsessie mag blijven, mits als tekensymbool)
- vervaging, glas-effecten of gradiënten als decoratie
- meer dan één signatuurmoment per scherm

> **C · Buiten de app:** de schermen van C (slotscherm-widget, thuiswidget, meldingen, Live Activity) gaan niet verder in deze ronde. Het idee "buiten de app" leeft verder in het WhatsApp-kanaal (requirements r2 §6). Widgets komen pas terug na de keuze over de native app (ADR-001).
