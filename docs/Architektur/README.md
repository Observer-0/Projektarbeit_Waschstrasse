# Mathematischer Lösungsansatz

Die Waschstraße wird als diskretes, zustandsabhängiges Flusssystem modelliert. Fahrzeuge durchlaufen eine geordnete Folge von Stationen; Warteschlangen, Bearbeitungszeiten und Störungen bestimmen, wann ein Fahrzeug weiterfahren kann. Das Modell liefert eine prüfbare Grundlage für die Simulation und ihre Statistiken.

Die Herleitung, Annahmen und Grenzen der einzelnen Formeln stehen im [Formelmodell](Formelmodell.md). Die erste TypeScript-Umsetzung liegt in [`frontend/src/app/core/mathematik/`](../../frontend/src/app/core/mathematik/).

## UML-Skizze

```mermaid
classDiagram
    class WaschstrassenSimulation {
        +Zustand zustand
        +ausfuehren(Aktion) Zustand
    }
    class Zustandsverteilung {
        +Wahrscheinlichkeit[] p
    }
    class Uebergangsgenerator {
        +Matrix Q
    }
    class Stationsfolge {
        +Station[] stationen
    }
    class BlockingZeitplan {
        +berechneAbfahrten(Ankunft[], Dauer[][]) Abfahrt[][]
    }
    class WarteschlangenKennzahlen {
        +Auslastung rho
        +mittlereSystemzeit T
        +mittlereFahrzeuge L
    }
    class Prioritaetsregel {
        +basisprioritaet B
        +wartezeit w
        +alterung c
    }
    class Zielfunktion {
        +wartezeit W
        +leerlauf I
        +unfairness U
    }
    class WaschmetrikAnalogie {
        <<Analogie, nicht betriebliche Logik>>
        +rho
        +intervall(dt, dr)
    }

    WaschstrassenSimulation --> Zustandsverteilung
    Zustandsverteilung --> Uebergangsgenerator
    WaschstrassenSimulation --> Stationsfolge
    Stationsfolge --> BlockingZeitplan
    WaschstrassenSimulation --> WarteschlangenKennzahlen
    WaschstrassenSimulation --> Prioritaetsregel
    WaschstrassenSimulation --> Zielfunktion
    WaschmetrikAnalogie ..> WarteschlangenKennzahlen : veranschaulicht rho
```

Die durchgezogenen Beziehungen beschreiben fachliche Modellbausteine. Die gestrichelte Beziehung kennzeichnet ausdrücklich eine Veranschaulichung: Die relativistische Metrik und die „Feldgleichung“ sind keine physikalische Theorie der Waschstraße und steuern den Betrieb nicht.

## Umsetzung und Prüfung

Die Formeln sind als reine TypeScript-Funktionen ohne Angular-Abhängigkeit umgesetzt. So bleiben die mathematischen Regeln unabhängig von UI und späterer Persistenz testbar.

```powershell
npm install
npm run test:math
npm run typecheck:math
```

Annahmen wie Stationenfolge, Prioritätsgewichtung und Systemgrenze der Kennzahlen werden vor einer betrieblichen Verwendung im Pflichtenheft festgelegt.
