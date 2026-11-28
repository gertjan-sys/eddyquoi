# Relatieve conditiescore

## 12. Relatieve conditiescore
Twee componenten, elk 0–100 (en > 100 = "persoonlijk record"), altijd ten opzichte van **jezelf**:

| Component | Formule (v0) | Wat ze zegt | Label |
|---|---|---|---|
| **Vorm/prestatie** | `100 × (eFTP_nu − eFTP_basis) / (eFTP_top12m − eFTP_basis)`. Optioneel een gewogen mix met de 5-min- en 60-min-punten van de PD-curve. | Wat je nu kunt | [H] |
| **Trainingsbasis** | `100 × (CTL_nu − CTL_basis) / (CTL_top12m − CTL_basis)` | Hoeveel belasting je aankunt | [H] |

- **Basis:** het 20e percentiel van de waarde over 12 maanden (robuust tegen uitschieters). **Top:** het 95e percentiel (niet het absolute maximum: één uitschieterdag mag de schaal niet bepalen). [H]
- **Weinig historiek** (< 3 maanden): de basis = de waarde bij onboarding, en de top wordt opgebouwd naarmate er data is. Label: "kalibratie".
- **Afvlakking:** de prestatiecomponent verandert alleen bij nieuwe (sub)maximale inspanningen of na een eFTP-update. De trainingsbasis volgt de CTL (die is al traag, met een tijdsconstante van 42 d).
- **Framing-regels:**
  - een geplande dip (rustweek of taper) wordt gemarkeerd als "gepland"
  - na een stop van meer dan 14 dagen toont de app de terugbouwtrend en een referentie ("vorige keer: 5 weken")
  - nooit een daling verbergen
- **Gelinkt aan pogingen:** als de prestatiecomponent op verouderde data steunt (> 6 weken), staat er een "onzeker"-label en stelt de app een poging voor (R8).
