# Waardepropositie en marketingboodschap (v0)

> Onderdeel van de skill `eddy-merk`. Status: v0, te valideren in stap 1 (Ontdekken) (5 doelgroepgesprekken + een landingspagina-test). Elke spec, elk design en alle copy wordt hieraan getoetst.

## 1. Doelgroep
**Primair: "de drukke, gedreven renner"**
- Werkt hard en heeft een volle agenda.
- Midweek: hometrainer (45–75 min) en/of woon-werk.
- Weekend: één lange rit, vaak ≤ 70 km.
- Wil beter worden of fit blijven, soms met een cyclo- of bergdoel.

**Niet (voorlopig) de doelgroep:**
- (semi)pro's en racers die een gedetailleerde, strikte periodisering willen
- triatleten
- mensen die alleen data willen zonder plan (die zitten goed bij Intervals.icu)

## 2. Value Proposition Canvas (v0)
| Klantzijde | | Eddy-zijde | |
|---|---|---|---|
| **Jobs** | Fit blijven of beter worden met weinig tijd. Klaar zijn voor een doelrit. Een week plannen rond werk en gezin. | **Producten/features** | Weekdoel + training op jouw duur (10–120 min) met alternatieven, weekplan-moment, export naar Zwift/Garmin/Wahoo, herkenning van woon-werk, de lange rit als anker, paceplan, relatieve score + doelscore, Eddy op WhatsApp |
| **Pains** | Schema's die uitgaan van tijd die er niet is. Schuldgevoel bij een gemiste dag. Te veel apps. Data die intimideert. Niet weten of de lange rit "genoeg" is voor je doel. | **Pain relievers** | Geen "gemist", wel een budget dat opvangt. Snelle acties ("Drukke week", "Ziek") in plaats van een dagelijkse check-in. Eén app. 3 insights in plaats van 30 grafieken. Een haalbaarheidscheck met concrete opties. |
| **Gains** | Merken dat je sterker wordt. Controle over je week. Vertrouwen op de doeldag. | **Gain creators** | De relatieve score + "+6% in 8 weken". Een proactief seintje op het juiste moment. Een paceplan voor je cyclo. |

## 3. Positioneringsstatement (v0)
> **Voor** drukke wielrenners die midweek alleen tijd hebben voor de hometrainer of de woon-werkrit, en in het weekend voor één lange rit,
> **is Eddy** de trainingscoach die je week rond jouw leven plant.
> **Anders dan** schema-apps die je elke dag één verplichte training voorschrijven, en analyse-tools waar je alles zelf moet interpreteren,
> **geeft Eddy** je elke dag keuze binnen een slim trainingsbudget, en zegt hij op tijd wat je volgende stap is, zodat je klaar bent voor je doel zonder dat training een tweede job wordt.

## 4. Messaging house (v0)
**Kernboodschap** (kandidaten, te testen):
- A. *"Train slim rond je leven, niet andersom."*
- B. *"Jouw week. Jouw keuze. Eddy houdt het overzicht."*
- C. *"Weinig tijd? Elke rit telt."*

| Pijler | Boodschap | Bewijs (feature) |
|---|---|---|
| **1. Keuze zonder schuldgevoel** | Kies elke dag wat past; je week blijft kloppen. | Weekdoel + alternatieven op dezelfde duur, brede toleranties, de snelle actie "Drukke week", geen streaks |
| **2. Elke minuut telt** | 20 minuten of 2 uur, binnen of buiten, of je rit naar het werk: alles werkt mee. | Trainingen van 10 tot 120 min, export naar Zwift en Garmin/Wahoo, herkenning van woon-werk, de ETM |
| **3. Klaar voor je doel** | Je lange rit en je sleutelsessies bereiden je echt voor op jouw cyclo of berg. | Doelprofiel, haalbaarheidscheck, paceplan, de lange rit als anker |
| **(fundament) Eerlijk en slim** | Gebaseerd op sportwetenschap, en eerlijk over wat werkt. | Labels [C]/[P]/[H], de relatieve score met geplande dips, geen hype |

## 5. Tone of voice
**Zoals een goede clubmakker die ook coach is:** warm, direct, nuchter, met een vleugje humor. Vlaams-vriendelijk Nederlands.

| Wel | Niet |
|---|---|
| "staat nog open", "past vandaag", "kan je", "slim", "nice!" | "gemist", "gefaald", "je moet", "achterstand", "streak verloren" |
| Concreet: "65 km, de laatste 2 klimmen op tempo" | Vaag: "doe een duurtraining" |
| Eerlijk: "je bouwt terug op; vorig jaar duurde dat 5 weken" | Verbloemen of overdrijven: "je bent in topvorm!" zonder data |
| Uitleg in mensentaal: "trainingsbasis", "frisheid" | Jargon zonder uitleg: CTL, TSB, IF |

**Woordenlijst** (definitief maken in S0, de design-richting; "weekdoel" en "kasseien" beslist op 01/12/2026, ADR-010):
| Technisch | In de UI |
|---|---|
| TSS | **kasseien** (1 kassei = 1 trainingspunt = 1 TSS; die uitleg staat één tik verder, bv. een infoknopje bij de weekdoel-balk). Voorbeelden: "Nog 140 kasseien tot je weekdoel" · "240 van 280–380 kasseien". |
| Tolerantieband van het weekvolume (7 d) | **weekdoel** ("Nog ± 2 ritten tot je weekdoel", "Weekdoel gehaald"). Niet: "bereik", "doelrange", "streefzone" of "doelzone" (botst met de trainingszones). |
| CTL | trainingsbasis |
| ATL | vermoeidheid |
| TSB | frisheid |
| Sleutelsessie | sleutelsessie ⭐ |
| eFTP | je drempelvermogen |
| Doel-CTL op je eigen schaal | doelscore |
| Dag zonder training | Rust (niet "Vrij") |
| Workoutcategorieën | Rust · Herstel · Duur · Lange rit · Tempo / Sweetspot · Drempel · VO2max · Kort & explosief · Poging |

## 6. Claims-beleid (eerlijk marketen)
- "Wetenschappelijk onderbouwd" alleen voor regels met label [C]/[P]. De ETM is een eigen methode [H] en wordt zo gecommuniceerd ("gebaseerd op sportwetenschap, afgestemd op mensen met weinig tijd").
- Geen verzonnen reviews of testimonials. Geen resultaatbeloftes ("+20 W gegarandeerd").
- Concurrenten benoemen we feitelijk en zonder hun merk of look te kopiëren.

## 7. Validatieplan (stap 1: Ontdekken)
1. **5 gesprekken** van 30 min met renners uit de doelgroep (club, collega's), op basis van de pains, jobs en reacties op de 3 kernboodschappen.
2. Een **landingspagina met wachtlijst** (eenvoudige test, A/B op de kernboodschap). Meet de conversie naar de wachtlijst.
3. **Naamcheck:** "Eddy" roept sterke associaties op met een bekend wielermerk/persoon. Laat een merk- en domeincheck doen vóór publiek gebruik (dit is geen juridisch advies; raadpleeg een merkenadviseur).

## 8. Marketing-KPI's (later)
- conversie van landingspagina naar wachtlijst
- activatie: het eerste weekplan aanvaard + 1 sleutelsessie in week 1
- week-4-retentie
- het % gebruikers dat de "drukke week"-knop gebruikt en tóch blijft
- NPS na 8 weken
