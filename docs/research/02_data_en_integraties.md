# Nota 2 · Data en integraties (stap 1, 27/11/2026)

**Conclusie:** Build 1 steunt op FIT-upload als basis en de Intervals.icu-API als gemak. Garmin-data via Intervals.icu kan binnenkort wegvallen, dus FIT-upload is geen nice-to-have maar de ruggengraat.

| Bron | Stand (nov 2026) | Bruikbaar in Build 1? |
| --- | --- | --- |
| FIT/GPX-upload | Altijd mogelijk, geen derde partij nodig | **Ja, basis** |
| [Intervals.icu API](https://www.intervals.icu/features/open-api/) | REST-API met persoonlijke API-key of OAuth 2.0; FIT/GPX up- en download, wellness, geplande workouts op de kalender, webhooks. Voor apps met meerdere gebruikers is OAuth verplicht; aanvraag via een online formulier ([API-thread](https://forum.intervals.icu/t/api-access-to-intervals-icu/609)) | **Ja**, met je eigen API-key (alleen jouw data) |
| Garmin via Intervals.icu | Intervals.icu meldde op 9 oktober 2026 dat Garmin zijn voorwaarden wijzigde en dat Garmin-data via de API waarschijnlijk binnenkort geblokkeerd wordt | **Risico**: niet op bouwen |
| Strava-data via Intervals.icu | Niet beschikbaar via de API | Nee |
| [Garmin Connect Developer Program](https://developer.garmin.com/gc-developer-program/overview) | Persoonlijke key: alleen activiteiten en gezondheid ophalen. Workouts naar het toestel (Training API) alleen in de business-tiers. Nieuwe aanvragen liggen stil sinds 2026 ([the5krunner](https://the5krunner.com/2026/09/14/garmin-developer-api-access-paused/)) | Nee, ten vroegste Build 3–4 |
| [Strava API](https://www.techrepublic.com/article/news-strava-api-scraping-crackdown/) | Gebruik van API-data in AI-modellen verboden (sinds nov 2024); sinds juni 2026 abonnement vereist voor Standard-ontwikkelaars; ook "inference" is volgens de communitylezing niet toegestaan | **Nee** (bevestigt ons principe) |
| OpenStreetMap | Open data onder ODbL: vrij te gebruiken met bronvermelding; afgeleide databanken blijven open | Ja, voor wegen en namen van beklimmingen |
| [Copernicus DEM GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM) | 30 m hoogtemodel, wereldwijd vrije licentie; bronvermelding en een aansprakelijkheidszin verplicht. Let op: het is een oppervlaktemodel (bomen, gebouwen) | Ja, voor klimdetectie; hoogte gladstrijken |

## Wat betekent dit voor Build 1?
1. S1 = FIT-upload + parser; de Intervals.icu-koppeling met je eigen API-key (S2) komt erbovenop, niet in de plaats.
2. Gebruik Intervals.icu als referentie om onze TSS/CTL te controleren (golden tests), niet als enige databron.
3. Geen Strava, geen Garmin-API in Build 1. Een workout naar je toestel sturen = een .FIT/.ZWO-bestand exporteren (S8).
4. Klimdatabank (Build 2): OSM + Copernicus DEM, met bronvermelding in de app (zet dat in de AC's van die slice).
5. Voor een publieke versie: OAuth-aanvraag bij Intervals.icu en hun API-voorwaarden laten nalezen (Zuid-Afrikaans recht). Dit is geen juridisch advies.

## Addendum 28/11/2026: zie ADR-009
Gertjan besliste op 28/11/2026 om Strava (eigen API-app) en Garmin (via de aggregator Terra) toch te koppelen, vanaf S2. Dat vervangt conclusie 3 hierboven deels. De AI/ML-beperking van Strava blijft gelden en wordt afgedwongen met een data-herkomst-firewall. Zie `docs/DECISIONS.md` → ADR-009. De tekst hierboven blijft staan als de stand van 27/11/2026.
