# 07 · Research voor ETM v3: intensiteitsverdeling, duurvermogen, VO2 in de basis, herstelritme en PR-timing

> **Datum:** 02/12/2026 · **Status:** research, input voor `docs/specs/methodology-v3.md` en ADR-017 (Voorgesteld).
> **Aanleiding:** designronde 4, beslissing D6 (`docs/design/r4-feedback-en-requirements.md` §1 en §5.3).
> **Bronnen:** alleen volgens de whitelist (`.claude/skills/eddy-training/references/bronnen.md`): peer-reviewed onderzoek (bij voorkeur meta-analyses en systematische reviews, daarna RCT's) en erkende handboeken. Blogs, fora en podcasts zijn niet gebruikt, ook niet als signaal.
> **Labels:** **[C]** consensus / goed onderbouwd · **[P]** gangbare praktijk of beperkt maar consistent bewijs · **[H]** hypothese of eigen keuze.
> **Beperking:** Claude is geen fysioloog. Abstracts en kernresultaten zijn nagekeken; niet elke volledige tekst is gelezen. Waar een effectgrootte uit een abstract komt, staat dat erbij. Dit document wacht op de review van een externe fysioloog (D5, `07b_reviewpakket_fysioloog.md`). De AI-review staat in `07c_ai-review_fysioloog.md`.

---

## 0. Samenvatting in 11 regels
1. **Polariserend is niet aantoonbaar beter dan piramidaal** voor tijdritprestatie; het voordeel voor VO2max zit vooral bij goed getrainde atleten en korte interventies. Voor recreanten wijst de enige IPD-netwerkmeta-analyse eerder naar piramidaal. [P]
2. **Voor weinig uren** is het bewijs **gemengd**: één RCT bij recreatieve lopers vond gelijke winst met drempelgericht trainen in minder tijd, maar de enige meta-analyse die polariserend en drempelgericht rechtstreeks vergelijkt, bevoordeelt polariserend. Piramidaal is de best verdedigbare default. Er is **geen studie die per uren-categorie** het beste model bepaalt. [H]
3. **"Sweetspot"** is een handboek- en praktijkbegrip zonder eigen RCT-basis. Fysiologisch is het "midden" (tussen de drempels). [P]
4. **Duurvermogen (durability)** is goed gedefinieerd en blijkt een **eigen determinant**, los van VO2max en FTP. [P]
5. **Hoe je het specifiek traint, is niet onderzocht met interventiestudies.** Volume, lange ritten en koolhydraten tijdens de rit zijn de best onderbouwde hefbomen. [H] voor "apart trainen", [P] voor koolhydraten.
6. **Een VO2-prikkel vanaf de start** is verdedigbaar (HIIT verhoogt VO2max snel, intensiteit vroeg is niet schadelijk) maar **niet als 20% van de tijd**; wel als ± 1 korte sessie per week. [P]
7. **3:1 en 2:1** zijn praktijk uit handboeken, niet vergeleken in studies. 2:1 voor 40+ steunt op narratieve reviews over trager herstel: een optie, geen regel. [P]/[H]
8. **Herstelweek −30–50% volume met behoud van intensiteit** volgt het taperprincipe (meta-analyse). [P] (extrapolatie van taper naar herstelweek)
9. **Een FTP-test aan het einde van de herstelweek** is verdedigbaar: na een belastingsblok herstelt de prestatie binnen 1–2 weken lagere belasting. [P]
10. **Veiligheid:** wie maximale pogingen plant voor mensen die zelden maximaal rijden, hoort vóór deelname te screenen (ACSM-algoritme, Riebe 2015), niet alleen een disclaimer te tonen. [C] voor het principe van screening vóór deelname · [P]/[H] voor de poort en de uitwerking in Eddy (spec §8). Riebe 2015 gebruikt leeftijd bewust niet meer als criterium; de screening hangt aan activiteit, ziekte en symptomen.
11. **Waar Gertjans input niet overeind blijft:** zie §7.

---

## 1. Intensiteitsverdeling: polariserend vs piramidaal vs sweetspot/drempel

### 1.1 Begrippen (3-zonemodel, kader §2)
- **Z1 laag** onder de 1e drempel · **Z2 midden** tussen de drempels · **Z3 hoog** boven de 2e drempel. [C] (gangbare indeling in de literatuur, Seiler 2010)
- **Polariserend (POL):** Z1 > Z3 > Z2 (bv. ± 80/5/15). **Piramidaal (PYR):** Z1 > Z2 > Z3 (bv. ± 75/20/5). **Drempelgericht (THR / "focused"):** veel Z2. [C] (definities, Seiler 2010; Stöggl & Sperlich 2015)
- **Sweetspot** (± 84–97% FTP in de handboeken) valt in Z2 midden. Er is geen peer-reviewed RCT die "sweetspot" als apart model test. [P] (Allen, Coggan & McGregor 2019)
- **Let op voor Eddy:** "drempel" (Coggan Z4, 91–105% FTP) ligt **grotendeels** in Z2 midden van het 3-zonemodel. De huidige ETM rekent drempelsessies tot "hoog" (kader §3). Maar de grens is niet scherp: FTP benadert MLSS met ± 9% individuele fout (Borszcz 2019), anderen vinden een systematische overschatting (Lillo-Beviá et al. 2022), en CP (waaruit eFTP vaak komt) ligt doorgaans boven het maximale metabole evenwicht (Jones et al. 2019). 100–105% FTP valt voor een deel van de renners dus al in het zware domein. v3 legt de grens midden/hoog daarom op ± 100% FTP. [P]

### 1.2 Wat de meta-analyses zeggen
| Bron | Type | Kernresultaat | Label |
|---|---|---|---|
| Rosenblat, Perrotta & Vicenzino 2019, *J Strength Cond Res* 33(12):3491–3500 | SR + MA van RCT's, POL vs THR | Tijdrit: matig effect ten voordele van POL (ES −0,66; 95% BI −1,17 tot −0,15), maar op **3 studies**. | [P] (klein bewijs) |
| Oliveira, Boppre & Fonseca 2024, *Sports Med* 54:2071–2083 | SR + MA, 17 studies, n = 437 | POL beter voor **VO2peak**, vooral bij interventies **< 12 weken** en bij **hoog getrainde** atleten. Na > 12 weken geen verschil. **Geen voordeel van POL voor de andere prestatiematen** (o.a. tijdrit). | [C] voor "geen duidelijke winnaar op prestatie" |
| Rosenblat et al. 2025, *Sports Med* 55:655–673 | IPD-netwerkmeta-analyse, 13 studies, n = 348 (150 recreatief) | POL vs PYR: **geen verschil** in VO2max (SMD −0,06) of tijdrit (SMD −0,05). Subgroep: **competitieve** atleten mogelijk beter met POL, **recreatieve** mogelijk beter met **PYR**. (abstract) | [P] (subgroep, niet confirmatorisch) |
| Mølmen, Øfsteng & Rønnestad 2019, *Open Access J Sports Med* 10:145–160 | SR + MA blokperiodisering | Klein voordeel van blokperiodisering voor VO2max (SMD 0,40) en Wmax (0,28); lage studiekwaliteit (PEDro 3,7/10). | [P] |

### 1.3 Recreanten en weinig tijd
| Bron | Type | Kernresultaat | Label |
|---|---|---|---|
| Festa et al. 2020, *Front Sports Act Living* 1:70 | RCT, recreatieve lopers, 8 wk | POL (± 77/3/20) vs drempelgericht (± 40/50/10), gelijke TRIMP: **gelijke winst**, drempelgericht met **17% minder trainingstijd**. | [P] (lopers, kleine n) |
| Muñoz et al. 2014, *IJSPP* 9(2):265–272 | RCT, recreatieve lopers | 10 km: niet-significant verschil ten voordele van POL (5,0% vs 3,6%). | [P] |
| Milanović, Sporiš & Weston 2015, *Sports Med* 45:1469–1481 | MA, 28 studies, gezonde volwassenen 18–45 | HIIT én continue training geven grote VO2max-winst; HIIT iets meer. | [C] |
| Stöggl & Sperlich 2014, *Front Physiol* 5:33 | RCT, goed getrainde atleten, 9 wk | POL gaf de grootste winst op de meeste uithoudingsvariabelen. | [P] (één studie, getrainde populatie) |

**Interpretatie voor Eddy** [P] tenzij anders vermeld:
- Er is **geen model dat voor iedereen wint**. Bij gelijke belasting zijn de verschillen klein; de totale belasting en de consistentie wegen zwaarder. [P]
- De studies die POL bevoordelen, gaan vooral over **goed getrainde atleten met veel uren**. Polariseren met 4 u/week betekent ± 3 u Z1 en weinig prikkel: daar is geen bewijs voor. [P]
- Voor recreanten wijst de IPD-analyse eerder naar **PYR** (Rosenblat 2025, subgroep, hypothesevormend). **Drempelgericht** heeft minder steun dan het lijkt: Festa 2020 (lopers) vond gelijke winst in 17% minder tijd, maar Rosenblat 2019 bevoordeelt POL boven THR en Muñoz 2014 wijst (niet-significant) naar POL. Conclusie: **piramidaal met een vaste midden-sessie** is de verdedigbare default voor weinig uren; zuiver drempelgericht is [H]. [P]
- **Geen enkele studie stratificeert per weekuren.** De uren-categorieën van Gertjan (0–5, 5–10, …) zijn dus een **eigen keuze**, logisch afgeleid, niet bewezen. [H]
- **FTP als uitkomst** is in deze studies zelden gemeten (meestal VO2max, tijdrit of drempelvermogen in het labo). "Beter voor FTP" is dus indirect. [P]
- **Tellen:** de studies tellen in tijd-in-zone (HR) of in sessie-doelzone; de verdeling verschilt sterk naargelang de methode (Treff et al. 2019 en Seiler 2010 over de telmethode). Eddy moet kiezen en het vastleggen. [C] voor "methode bepaalt het getal"

---

## 2. Duurvermogen (durability / fatigue resistance)

### 2.1 Definitie
- **Durability** = het tijdstip waarop en de mate waarin fysiologische kenmerken (bv. drempelvermogen, CP, efficiëntie) verslechteren tijdens langdurige inspanning. [C] (Maunder et al. 2021, *Sports Med* 51:1619–1628)
- Jones (2024, *J Physiol* 602(17):4113–4128) noemt het de "vierde dimensie" naast VO2max, drempel en efficiëntie: een **onafhankelijke determinant** van prestaties. [P] (review, sterk geciteerd)
- Bij amateurrenners correleert durability **niet** met VO2max of relatieve FTP (Barsumyan, Soost & Burchard 2025, *BMC Sports Sci Med Rehabil*, n = 20). [P] (kleine studie)

### 2.2 Belang voor prestatie
- Profs die beter hun vermogen behouden na veel arbeid, zijn succesvoller (van Erp, Sanders & Lamberts 2021, *MSSE* 53(9):1903–1910). [P]
- Bij amateurs: de succesvollere groep verloor minder 20-min-vermogen na 1.000 kJ op 70–80% van het 20-min-vermogen (Barsumyan et al. 2025, *Front Sports Act Living* 7, n = 14). [P] (heel kleine studie)

### 2.3 Meten uit vermogensdata
- **Gangbaar:** beste vermogen over 5, 12 of 20 min **na** een hoeveelheid arbeid (kJ of kJ/kg), vergeleken met het frisse vermogen. [P] (Spragg, Leo & Swart 2023; van Erp et al. 2021)
- **kJ alleen is onvolledig:** dezelfde kJ geleverd boven CP vermoeit veel meer dan aan lage intensiteit (systematische review, 21 studies: Sánchez-Jiménez et al. 2025, *Eur J Appl Physiol*). Meet dus **kJ/kg + de intensiteit** waarmee de arbeid geleverd werd. [P]
- **Drempels voor recreanten:** de literatuur gebruikt vaak 1.000–3.000 kJ (profs, goed getrainde amateurs). Een recreant met 3–6 u/week haalt 2.000 kJ zelden (± 3 u aan 185 W). Al ± 15 kJ/kg matige of zware arbeid (60–90 min) verlaagt het piekvermogen van een rampetest en W′ meetbaar; drempelvermogen bleef wel gelijk (Evans, Chorley & Highton 2025, *Eur J Sport Sci*, n = 12). Eddy moet dus **lagere, relatieve drempels** gebruiken (bv. 10 / 15 / 20 kJ/kg). [H]
- **5 of 20 min?** Bij goed getrainde amateurs daalde zowel het 5- als het 20-min-vermogen met ± 10% na ± 1.000 kJ aan 70–80% van P20 (Barsumyan et al. 2025, BMC). In de kleine Frontiers-studie (n = 14) onderscheidde alleen 20 min de succesvolle groep. "5 min is ongevoelig" klopt dus niet; 5 min onderscheidt in die ene studie de groepen niet. [P]
- **Evans et al. 2025** vonden na 15 kJ/kg (60–90 min) alleen een daling van het rampetest-piekvermogen en W′, niet van CP of de lactaatdrempel, en geen verschil tussen matige en zware arbeid. Een lage arbeidsdrempel kan dus ongevoelig zijn voor maten dicht bij drempel. [P]
- **Veldmeting is ruis:** "beste 20 min na X kJ" uit gewone ritten hangt af van het parcours en van de wil. Het is een **indicator**, geen test. Een gestandaardiseerde poging (bv. 5 min na een duurblok) is betrouwbaarder. [H]
- **Aanvullende indicator:** decoupling (Pw:HR) op lange ritten < 5% (kader §1). [P] (handboekpraktijk, Allen, Coggan & McGregor 2019; geen validatie als durability-maat)

### 2.4 Trainen
- **Er bestaat (voor zover gevonden) geen gecontroleerde interventiestudie die een specifieke durability-training test bij recreatieve fietsers.** [H] voor elke specifieke methode
- Bij profs is méér tijd onder VT1 en een verschuiving naar POL **geassocieerd** met een beter vermoeid vermogensprofiel (Spragg, Leo & Swart 2023, *Eur J Sport Sci* 23(4):489–498; observationeel, n = 30). [P] (associatie, geen oorzaak)
- **Koolhydraten tijdens de rit** behouden CP na 2 u zware inspanning (Clark et al. 2019, *J Appl Physiol* 127(3):726–736). Voeding is dus een hefboom voor duurvermogen op de doeldag én in training. [P]
- **Praktijk** (handboeken): lange ritten, intervallen aan het einde van een lange rit, back-to-back dagen. [P] (Friel 2018; Allen, Coggan & McGregor 2019)
- **Koolhydraatdosis volgens duur:** ± 30–60 g/u bij 1–2,5 u, tot 90 g/u (glucose + fructose, getrainde darm) pas > 2,5 u (Jeukendrup 2014, *Sports Med* 44 Suppl 1:S25–S33). Clark 2019 gebruikte 60 g/u; dat steunt geen 90 g/u voor iedereen. [P]
- **Conclusie:** "duurvermogen is een aparte eigenschap" houdt stand [P]; "die je met een aparte methode moet trainen" is **niet bewezen** [H]. Voor Eddy: de lange rit is het hoofdinstrument; een doelblok op het einde is een redelijke, testbare hypothese.

---

## 3. VO2max-prikkels in de basisfase ("± 20% vanaf de start")
- HIIT verhoogt VO2max snel bij gezonde volwassenen, ook bij weinig uren (Milanović et al. 2015). [C]
- Korte intervallen (bv. 30/15 s) gaven bij getrainde fietsers meer VO2max- en vermogenswinst dan lange intervallen met dezelfde inspanning (Rønnestad et al. 2015, *Scand J Med Sci Sports* 25(2):143–151; replicatie bij elite 2020). [P]
- **Omgekeerde periodisering** (intensiteit eerst, volume later) is **niet beter, maar ook niet slechter** dan traditionele periodisering (González-Ravé et al. 2022, *Sports Med Open* 8:56; 11 studies, lage kwaliteit). [P]
- Blokperiodisering (geconcentreerde HIIT-blokken) geeft een klein voordeel (Mølmen et al. 2019). [P]
- **Wat "20%" betekent, maakt het verschil:**
  - **20% van de tijd** in Z5 = bij 5 u/week 1 u VO2-werk. Typische VO2-sessies bevatten 12–20 min in de zone; 2 zulke sessies is al ± 10% van 5 u. 20% van de tijd is voor recreanten **niet onderbouwd en riskant** (kader §3 noemt 20% tijd boven de drempel al "zeer zwaar"). [P]
  - **± 20% van de sessies** (± 1 op 4–5) als korte VO2- of neuromusculaire prikkel vanaf week 1 is **verdedigbaar**. [P]
- **Conclusie:** een VO2-prikkel vanaf de start: ja, als 1 korte, dosis-beperkte sessie (of een blok in een sessie) per week. Niet als 20% van de tijd. [P]

---

## 4. Herstelritme: 3:1 vs 2:1, en de herstelweek
- **3:1 en 2:1** komen uit de periodiseringsliteratuur en handboeken (Bompa & Buzzichelli 2019; Friel 2018; Issurin 2010, *Sports Med* 40(3):189–206). **Geen studie vergelijkt 3:1 met 2:1** direct bij fietsers. [P] voor het gebruik, [H] voor de keuze tussen beide
- **Masters (40+):** narratieve reviews beschrijven trager herstel na spierschade-inducerende inspanning; objectieve data zijn gemengd en houden zelden rekening met trainingsstatus (Fell & Williams 2008, *J Aging Phys Act* 16(1):97–115; Borges et al. 2016, *J Aging Phys Act* 24(1):149–157). [P] voor "mogelijk trager herstel", [H] voor "dus 2:1 vanaf 40"
- **Herstelweek −30–50% volume, intensiteit behouden:** de taper-meta-analyse toont het best effect bij **−41–60% volume, intensiteit en frequentie behouden**, over ± 2 weken (Bosquet et al. 2007, *MSSE* 39(8):1358–1365; bevestigd voor duursporters in een MA uit 2023, Wang et al., *PLoS One* 18(5):e0282838). [C] voor taper · [P] voor de extrapolatie naar een herstelweek
- **Werkstress** telt mee als belasting in de overtrainingsliteratuur (consensus ECSS/ACSM: Meeusen et al. 2013, *MSSE* 45(1):186–205). [C] voor "niet-trainingsstress telt", [H] voor de vertaling naar 2:1

---

## 5. Timing van tests en PR's rond de herstelweek
- Na een overbelastingsblok daalt de prestatie tijdelijk; na een periode met lagere belasting volgt een herstel boven het startniveau. Bij triatleten viel **60–83% van de pieken in de eerste 2 weken** van een taper van 4 weken na 3 weken overbelasting; functioneel overreachte atleten wonnen minder (Aubry et al. 2014, *MSSE* 46(9):1769–1777). **Let op:** dat is een taper na overbelasting, geen herstelweek in een 3:1-blok; de toepassing op dag 6–7 van een herstelweek is een extrapolatie. [P]/[H]
- **Gevolg:** test **niet** midden of aan het einde van een belastingsblok (onderschatting). **Laatste 1–2 dagen van de herstelweek** of **de eerste dagen erna** zijn beide verdedigbaar. [P]
- **Afweging Eddy** [H]: einde herstelweek → de nieuwe FTP stuurt meteen het volgende blok en de test vervangt een "lege" herstelweekdag; begin volgend blok → iets frisser na 1 week reductie, maar de eerste blokweek begint met een test in plaats van training.
- **Betrouwbaarheid:** FTP = 0,95 × P20 ligt gemiddeld dicht bij MLSS, maar met **grote individuele fout** (± 9% limits of agreement; Borszcz, Tramontin & Costa 2019, *IJSPP* 14(8):1029–1035). Lillo-Beviá et al. (2022, *J Strength Cond Res*) vonden een duidelijke bias en stellen een individuele factor voor. [P]
- **CP uit veldvermogens** (beste 3, 7 en 12 min uit gewone trainingen en wedstrijden) is valide en betrouwbaar (CV 2–7%; Karsten et al. 2015, *Eur J Appl Physiol* 115(1):197–204). Dat steunt het idee om **PR's uit gewone ritten** te halen in plaats van enkel uit formele tests. [P]
- **Taper:** geen maximale test; hoogstens een korte opener. [C] voor het taperprincipe (Bosquet 2007)
- **Korte PR's (15 s, 30 s, 2 min)** vragen weinig herstel en passen in elke fase buiten de taper. [P] (handboekpraktijk; Allen, Coggan & McGregor 2019)

## 5bis. Veiligheid: screening vóór maximale inspanningen
- Het ACSM-algoritme voor screening vóór deelname (Riebe et al. 2015) vraagt naar de huidige activiteit, bekende hart-, vaat-, stofwisselings- of nierziekte en symptomen, en adviseert medische toestemming vóór intensieve training bij wie daarop positief scoort. [C]
- Eddy plant maximale pogingen en all-out formats bij 35–60-jarigen die zelden maximaal rijden. Een disclaimer alleen volstaat dus niet: screening bij de onboarding, een poort vóór het eerste maximale moment en stopsignalen in elke poging. [P] principe · [H] uitwerking (spec §8)
- Bètablokkers en andere medicatie maken HR-zones onbetrouwbaar; dan RPE (sessie-RPE, Foster et al. 2001). [P]

---

## 6. Programma's van 12 / 16 / 20 weken
- Achterwaarts plannen vanaf het doel, met fases Basis → Opbouw → Specifiek → Taper: [P] (Bompa & Buzzichelli 2019; Friel 2018; Issurin 2010).
- Taper 7–14 d met −41–60% volume: [C] voor getrainde atleten (Bosquet 2007); [P] voor recreanten met weinig volume (extrapolatie; bij 14 d risico op verlies van trainingsbasis). Wang et al. 2023 koppelen het effect aan de belasting vóór de taper, niet aan de duur van het doel.
- De exacte lengte per fase is een **eigen keuze**. [H]

---

## 7. Waar Gertjans input (r4 §5.3) niet overeind blijft
| # | Gertjans input | Oordeel | Waarom |
|---|---|---|---|
| G1 | "Polariserend is voor recreanten met weinig uren niet aantoonbaar beter dan piramidaal of sweetspot/drempel voor FTP." | **Half.** T.o.v. **piramidaal**: ja [P]. T.o.v. **drempelgericht/sweetspot**: niet aangetoond, eerder omgekeerd [P] | Geen voordeel van POL op prestatie t.o.v. PYR (Oliveira 2024, Rosenblat 2025); recreanten mogelijk beter met PYR. Maar Rosenblat 2019 bevoordeelt POL boven THR, FTP is zelden de gemeten uitkomst, en "sweetspot" als model is niet apart getest. |
| G2 | "Duurvermogen is een aparte eigenschap die je **apart moet trainen**." | **Half.** "Aparte eigenschap": ja [P]. "Apart trainen": **niet bewezen** [H] | Geen interventiestudie bij recreanten. Het enige trainingsverband (profs) wijst naar méér laag volume, iets wat de doelgroep juist niet heeft. Koolhydraten tijdens de rit is de best onderbouwde hefboom. |
| G3 | Per weekuren 0–5 / 5–10 / 10–15 / 15–20 / 20+ een ander model (0–5 u sweetspot/drempel). | **Richting deels, grenzen niet onderbouwd** [H] | Geen studie stratificeert per uren. "Veel uren → meer POL" volgt uit beschrijvende data van elite. "Weinig uren → drempelgericht" heeft gemengd bewijs: piramidaal met een vaste midden-sessie is de veiligere keuze. We gebruiken de **segmenten van kader §5ter** (ADR-011) in plaats van nieuwe grenzen. |
| G4 | "20+ u: polariserend + durability-blokken" | **Grotendeels** [P] | POL bij veel volume past bij beschrijvende data van elite (Seiler & Kjerland 2006; Stöggl & Sperlich 2015). "Durability-blokken" is [H]. Bovendien buiten de kern-doelgroep. |
| G5 | 3:1, en **2:1 bij hoge werkstress of 40+** | **3:1 als default: ja [P]. 2:1 bij 40+ als regel: nee [H]** | Geen vergelijkende studie; leeftijd alleen is een zwakke voorspeller. Wel als **keuze** aanbieden, en voorstellen bij signalen van te weinig herstel (lage frisheid ondanks een belasting volgens plan). Niet bij "Drukke week": die weken zijn al lichter. |
| G6 | Herstelweek −30–50% volume met 1–2 korte intensieve prikkels | **Blijft overeind** [P] | Volgt het taperprincipe (Bosquet 2007), al is de extrapolatie naar een herstelweek niet apart getest. |
| G7 | "Ook vanaf de start ± 20% VO2max" | **Niet als 20% van de tijd. Wel als ± 1 korte prikkel per week** [P] | 20% van de tijd in Z5 is voor recreanten te veel (§3). Intensiteit vroeg is niet schadelijk en niet beter dan traditioneel (González-Ravé 2022). |
| G8 | Programma's 12/16/20 weken, Basis → Opbouw → Specifiek → Taper | **Blijft overeind** [P] | Standaard periodisering; de faselengtes zijn [H]. |

**Wat de research zegt over de huidige ETM (v2.1):** v2.1 telde ± 70/10/20 in **sessies** (± 1 harde sessie op 5) met hoog ≤ 10% in **tijd** als grens (kader §3); in sessies doet v3 iets vergelijkbaars. De echte verschillen zijn: (1) v2.1 rekende **drempelsessies tot hoog**, terwijl ze fysiologisch grotendeels midden zijn (§1.1); (2) v2.1 gaf midden een kleine plek, terwijl de bronnen voor recreanten eerder **piramidaal** (meer midden dan hoog) steunen; (3) v2.1 had geen dosisgrens voor hoog in minuten en geen begrip "stevige dag" dat midden meetelt. [P]

---

## 8. Open vragen voor de fysioloog
Opgenomen in `07b_reviewpakket_fysioloog.md` (max 15 vragen).

## 9. Bronnenlijst (whitelist: peer-reviewed of handboek)
**Meta-analyses en systematische reviews**
- Bosquet L, Montpetit J, Arvisais D, Mujika I. Effects of tapering on performance: a meta-analysis. *Med Sci Sports Exerc* 2007;39(8):1358–1365.
- González-Ravé JM, González-Mohino F, Rodrigo-Carranza V, Pyne DB. Reverse periodization for improving sports performance: a systematic review. *Sports Med Open* 2022;8:56.
- Milanović Z, Sporiš G, Weston M. Effectiveness of high-intensity interval training (HIT) and continuous endurance training for VO2max improvements. *Sports Med* 2015;45(10):1469–1481.
- Mølmen KS, Øfsteng SJ, Rønnestad BR. Block periodization of endurance training: a systematic review and meta-analysis. *Open Access J Sports Med* 2019;10:145–160.
- Oliveira PS, Boppre G, Fonseca H. Comparison of polarized versus other types of endurance training intensity distribution on athletes' endurance performance: a systematic review with meta-analysis. *Sports Med* 2024;54(8):2071–2083.
- Rosenblat MA, Perrotta AS, Vicenzino B. Polarized vs. threshold training intensity distribution on endurance sport performance: a systematic review and meta-analysis of randomized controlled trials. *J Strength Cond Res* 2019;33(12):3491–3500.
- Rosenblat MA, Watt JA, Arnold JI, et al. Which training intensity distribution intervention will produce the greatest improvements in maximal oxygen uptake and time-trial performance in endurance athletes? A systematic review and network meta-analysis of individual participant data. *Sports Med* 2025;55(3):655–673.
- Sánchez-Jiménez JL, Salas-Montoro JA, Mateo-March M, et al. Is intensity the most important factor in determining the amount of prior work accumulated that affects cyclists' acute durability? A systematic review. *Eur J Appl Physiol* 2025. *(volume en DOI nog aan te vullen; niet geverifieerd vanuit deze omgeving)*
- Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. *Sports Med* 2014;44(Suppl 1):S25–S33.
- Wang Z, Wang YT, Gao W, Zhong Y. Effects of tapering on performance in endurance athletes: a systematic review and meta-analysis. *PLoS One* 2023;18(5):e0282838.

**Reviews en consensus**
- Borges N, Reaburn P, Driller M, Argus C. Age-related changes in performance and recovery kinetics in masters athletes: a narrative review. *J Aging Phys Act* 2016;24(1):149–157.
- Fell J, Williams AD. The effect of aging on skeletal-muscle recovery from exercise: possible implications for aging athletes. *J Aging Phys Act* 2008;16(1):97–115.
- Issurin VB. New horizons for the methodology and physiology of training periodization. *Sports Med* 2010;40(3):189–206.
- Jones AM. The fourth dimension: physiological resilience as an independent determinant of endurance exercise performance. *J Physiol* 2024;602(17):4113–4128.
- Maunder E, Seiler S, Mildenhall MJ, Kilding AE, Plews DJ. The importance of "durability" in the physiological profiling of endurance athletes. *Sports Med* 2021;51(8):1619–1628.
- Jones AM, Burnley M, Black MI, Poole DC, Vanhatalo A. The maximal metabolic steady state: redefining the "gold standard". *Physiol Rep* 2019;7(10):e14098.
- Meeusen R, Duclos M, Foster C, et al. Prevention, diagnosis, and treatment of the overtraining syndrome: joint consensus statement of the ECSS and the ACSM. *Med Sci Sports Exerc* 2013;45(1):186–205.
- Riebe D, Franklin BA, Thompson PD, et al. Updating ACSM's recommendations for exercise preparticipation health screening. *Med Sci Sports Exerc* 2015;47(11):2473–2479.
- Seiler S. What is best practice for training intensity and duration distribution in endurance athletes? *Int J Sports Physiol Perform* 2010;5(3):276–291.
- Seiler KS, Kjerland GØ. Quantifying training intensity distribution in elite endurance athletes: is there evidence for an "optimal" distribution? *Scand J Med Sci Sports* 2006;16(1):49–56.
- Stöggl TL, Sperlich B. The training intensity distribution among well-trained and elite endurance athletes. *Front Physiol* 2015;6:295.
- Treff G, Winkert K, Sareban M, Steinacker JM, Sperlich B. The polarization-index: a simple calculation to distinguish polarized from non-polarized training intensity distributions. *Front Physiol* 2019;10:707.

**Primaire studies**
- Aubry A, Hausswirth C, Louis J, Coutts AJ, Le Meur Y. Functional overreaching: the key to peak performance during the taper? *Med Sci Sports Exerc* 2014;46(9):1769–1777.
- Barsumyan A, Soost C, Burchard R. Enhanced durability predicts success in amateur road cycling: evidence of power output declines. *Front Sports Act Living* 2025;7:1530162.
- Barsumyan A, Soost C, Burchard R. Durability as an independent parameter of endurance performance in cycling. *BMC Sports Sci Med Rehabil* 2025. *(volume en DOI nog aan te vullen; niet geverifieerd vanuit deze omgeving)*
- Borszcz FK, Tramontin AF, Costa VP. Is the functional threshold power interchangeable with the maximal lactate steady state in trained cyclists? *Int J Sports Physiol Perform* 2019;14(8):1029–1035.
- Clark IE, Vanhatalo A, Thompson C, et al. Dynamics of the power-duration relationship during prolonged endurance exercise and influence of carbohydrate ingestion. *J Appl Physiol* 2019;127(3):726–736.
- Foster C, Florhaug JA, Franklin J, et al. A new approach to monitoring exercise training. *J Strength Cond Res* 2001;15(1):109–115.
- Festa L, Tarperi C, Skroce K, La Torre A, Schena F. Effects of different training intensity distribution in recreational runners. *Front Sports Act Living* 2020;1:70.
- Evans G, Chorley A, Highton J. Durability of the major determinants of endurance performance is not different after 15 kJ·kg−1 of moderate or heavy exercise. *Eur J Sport Sci* 2025. *(volume en DOI nog aan te vullen; niet geverifieerd vanuit deze omgeving)*
- Karsten B, Jobson SA, Hopker J, Stevens L, Beedie C. Validity and reliability of critical power field testing. *Eur J Appl Physiol* 2015;115(1):197–204.
- Lillo-Beviá JR, Courel-Ibáñez J, Cerezuela-Espejo V, et al. Is the functional threshold power a valid metric to estimate the maximal lactate steady state in cyclists? *J Strength Cond Res* 2022. *(volume en DOI nog aan te vullen; niet geverifieerd vanuit deze omgeving)*
- Muñoz I, Seiler S, Bautista J, et al. Does polarized training improve performance in recreational runners? *Int J Sports Physiol Perform* 2014;9(2):265–272.
- Rønnestad BR, Hansen J, Vegge G, Tønnessen E, Slettaløkken G. Short intervals induce superior training adaptations compared with long intervals in cyclists: an effort-matched approach. *Scand J Med Sci Sports* 2015;25(2):143–151.
- Seiler S, Jøranson K, Olesen BV, Hetlelid KJ. Adaptations to aerobic interval training: interactive effects of exercise intensity and total work duration. *Scand J Med Sci Sports* 2013;23(1):74–83.
- Spragg J, Leo P, Swart J. The relationship between training characteristics and durability in professional cyclists across a competitive season. *Eur J Sport Sci* 2023;23(4):489–498.
- Stöggl T, Sperlich B. Polarized training has greater impact on key endurance variables than threshold, high intensity, or high volume training. *Front Physiol* 2014;5:33.
- van Erp T, Sanders D, Lamberts RP. Maintaining power output with accumulating levels of work done is a key determinant for success in professional cycling. *Med Sci Sports Exerc* 2021;53(9):1903–1910.

**Handboeken**
- Allen H, Coggan AR, McGregor S. *Training and Racing with a Power Meter*. 3rd ed. VeloPress; 2019.
- Bompa TO, Buzzichelli CA. *Periodization: Theory and Methodology of Training*. 6th ed. Human Kinetics; 2019.
- Friel J. *The Cyclist's Training Bible*. 5th ed. VeloPress; 2018.
- Laursen P, Buchheit M (eds). *Science and Application of High-Intensity Interval Training*. Human Kinetics; 2019.
