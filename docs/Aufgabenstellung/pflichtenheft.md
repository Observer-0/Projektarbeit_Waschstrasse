# Pflichtenheft: Steuerungssystem für eine Autowaschstraße

|         |                                                             |
| ------- | ----------------------------------------------------------- |
| Projekt | Steuerungssystem Autowaschstraße – Waschpark Nordlicht GmbH |
| Autor   | Adrian Zander                                               |
| Version | 1.0                                                         |
| Datum   | 03.12.2026                                                  |
| Status  | Entwurf – bereit zur Freigabe                               |

## 1. Zielbestimmung und Abgrenzung

### 1.1 Zielbeschreibung

Das System simuliert die Annahme und den Durchlauf von Fahrzeugen durch eine automatische Waschstraße. Bedienende können Waschprogramme und Kunden verwalten, Fahrzeuge annehmen und den Betrieb schrittweise ausführen. Die Simulation bildet Stationsbelegung, Störungen und die bevorzugte Behandlung von Premium-Fahrzeugen ab, ohne reale Hardware zu steuern. Nach abgeschlossenen Waschvorgängen stellt das System Umsatz, Programmverteilung und Wartezeiten nachvollziehbar dar.

### 1.2 Muss-Ziele

- Fahrzeuge nach Programm und Priorität annehmen und ohne Verlust durch die Anlage führen.
- Mindestens drei konfigurierbare Waschprogramme und vier Stationen abbilden.
- Stationsbelegung und Bearbeitungszeiten in diskreten Takten simulieren.
- Kunden anhand eines Kennzeichens auffinden und Stammkundenrabatt anwenden.
- Störungen melden und Fahrzeuge sicher halten, bis der Betrieb fortgesetzt werden kann.
- Bedienaktionen protokollieren und festgelegte reversible Aktionen per Undo zurücknehmen.
- Tageskennzahlen aus abgeschlossenen Waschvorgängen berechnen und über eine Bedienoberfläche zugänglich machen.

### 1.3 Gewählte Kann-Ziele

- Automatisierte Tests für fachliche Regeln und mathematische Rechenfunktionen.
- Einfache Weboberfläche mit Angular.
- Das mathematische Modell aus [docs/Architektur](../Architektur/README.md) als dokumentierte und separat testbare TypeScript-Funktionen.

Persistenz, zeitgesteuerter Betrieb, mehrere parallele Waschbahnen, Wartungsplanung und echte Hardwareanbindung sind nicht Teil des ersten Umfangs.

### 1.4 Abgrenzung

- Keine Ansteuerung realer Maschinen, Sensoren, Schranken oder Not-Aus-Einrichtungen.
- Keine echte Zahlungsabwicklung, Rechnungsstellung oder Anbindung eines Kassensystems.
- Keine Anmeldung, Rollenverwaltung oder Verarbeitung produktiver Kundendaten.
- Keine Speicherung über das Ende einer Anwendungssitzung hinaus.
- Kein Go-Backend im ersten Umfang: Die lokal laufende Simulation benötigt zunächst weder Netzwerkschnittstelle noch serverseitige Persistenz. Der Einsatz eines Backends bedarf einer späteren begründeten Architekturentscheidung.
- Keine quantenmechanische oder relativistische Berechnung in der Betriebssteuerung. Der „Relativ spezielle Waschvorgang“ ist eine dokumentierte Analogie; nur die fachlich definierten Kennzahlen beeinflussen den Simulationsbetrieb.

### 1.5 Annahmen und Klärungsbedarf

| Nr. | Unklarheit                                            | Getroffene Annahme                                                                                                                                                      |
| --- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | Wie lang ist ein Takt?                                | Ein Takt ist ein diskreter Simulationsschritt; Bearbeitungszeiten werden als ganze Takte angegeben. Es gibt keine Echtzeituhr.                                          |
| A2  | Wie werden Fahrzeuge priorisiert?                     | Premium-Kundenfahrzeuge erhalten 10, reguläre Fahrzeuge 0 Basispunkte; pro Wartetakt steigt die Priorität um einen Punkt. Gleichstände entscheidet die frühere Annahme. |
| A3  | Wie hoch ist der Stammkundenrabatt?                   | Für die erste Version gelten 10 %; der Satz ist zentral konfiguriert und in Tests fest vorgegeben.                                                                      |
| A4  | Was geschieht bei einer Stationsstörung?              | Die Anlage hält sicher an. Fahrzeugpositionen und Restbearbeitungszeiten bleiben erhalten; nach Behebung kann die Simulation fortgesetzt werden.                        |
| A5  | Wann entsteht Umsatz und wie wird Wartezeit gemessen? | Umsatz entsteht bei abgeschlossener Wäsche. Wartezeit ist die Zeit von der Annahme bis zum Eintritt in die erste Station.                                               |
| A6  | Was bedeutet Tagesumsatz ohne Persistenz?             | Die erste Version wertet den laufenden Betriebstag der Anwendungssitzung aus. Ein Neustart beginnt eine neue Sitzung.                                                   |
| A7  | Wie wird die Relativitätsmetrik verwendet?            | Nur als didaktische Analogie. Sie wird nicht für Einfahrtsentscheidungen, Taktsteuerung, Abrechnung oder Sicherheit verwendet.                                          |
| A8  | Sind Stationsfolgen für alle Programme gleich?        | Programme besitzen konfigurierbare geordnete Stationsfolgen. Die Blocking-Rechenfunktion gilt zunächst nur für Fahrzeuge mit gleicher Folge und ohne Zwischenpuffer.    |
| A9  | Was bestimmt die Premium-Warteschlange?               | Die Premium-Mitgliedschaft des Kunden, nicht die Wahl des Premium-Waschprogramms. Nicht registrierte oder nicht als Premium geführte Kunden gelten als regulär.         |

## 2. Funktionale Anforderungen

| ID     | Anforderung                                                                                                                                                                                                                                                                          | Bezug Lastenheft             | Priorität |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- | --------- |
| PF-001 | Das System nimmt ein Fahrzeug mit Kennzeichen, Fahrzeugtyp und ausgewähltem Programm in die Warteschlange auf, sofern für das normalisierte Kennzeichen keine andere aktive Wäsche läuft.                                                                                            | 3.3 Nr. 1                    | Muss      |
| PF-002 | Das System normalisiert Kennzeichen durch Entfernen äußerer Leerzeichen und Umwandlung in Großbuchstaben, bevor es nach einer aktiven Wäsche desselben Fahrzeugs sucht; nach Abschluss oder Stornierung darf eine neue Wäsche angenommen werden.                                     | 3.3 Nr. 1, 5                 | Muss      |
| PF-003 | Das System verwaltet getrennte FIFO-Warteschlangen für Premium-Kundenfahrzeuge und reguläre Fahrzeuge; die Wahl des Premium-Waschprogramms allein verleiht keinen Premium-Kundenstatus.                                                                                              | 3.3 Nr. 1                    | Muss      |
| PF-004 | Bei freier Einfahrt vergleicht das System die Köpfe beider Warteschlangen mit \(P_j=B_j+c\,w_j\), wobei \(B=10\) für Premium-Kundenfahrzeuge, \(B=0\) für reguläre Fahrzeuge und \(c=1\) Punkt pro Takt gilt; den höheren Wert wählt es zuerst, bei Gleichstand die frühere Annahme. | 3.3 Nr. 1                    | Muss      |
| PF-005 | Das System stellt mindestens die Programme Basic, Standard und Premium bereit; jedes besitzt Preis und geordnete Stationsfolge.                                                                                                                                                      | 3.3 Nr. 2                    | Muss      |
| PF-006 | Bedienende können Programmname, Preis und Stationsfolge ändern; nicht leere Namen, nichtnegative Preise in Cent und eine nichtleere Folge eindeutiger, gültiger Stationsreferenzen werden vor Übernahme validiert; Änderungen gelten nur für danach angenommene Fahrzeuge.           | 3.3 Nr. 2                    | Muss      |
| PF-007 | Das System bildet mindestens Vorwäsche, Schaumbürste, Hochdruck und Trocknung ab.                                                                                                                                                                                                    | 3.3 Nr. 3                    | Muss      |
| PF-008 | Jede Station zeigt ihren Zustand frei, belegt oder gestört sowie gegebenenfalls das zugeordnete Fahrzeug und die verbleibende Bearbeitungszeit an.                                                                                                                                   | 3.3 Nr. 3                    | Muss      |
| PF-009 | Bearbeitungszeiten werden als positive ganze Taktzahlen konfiguriert und bei Annahme eines Fahrzeugs für dessen Waschvorgang übernommen.                                                                                                                                             | 3.3 Nr. 3                    | Muss      |
| PF-010 | Pro Takt sinkt die Restzeit der zu Taktbeginn belegten Stationen um höchstens eins; abgeschlossene Fahrzeuge werden von der letzten zur ersten Station bearbeitet und rücken höchstens eine Station vor.                                                                             | 3.3 Nr. 4                    | Muss      |
| PF-011 | Eine Station nimmt höchstens ein Fahrzeug gleichzeitig auf; ein Fahrzeug belegt höchstens eine Station gleichzeitig.                                                                                                                                                                 | 3.3 Nr. 4                    | Muss      |
| PF-012 | Ein Fahrzeug wechselt nur zur nächsten Station seines Programms und nur dann, wenn diese frei und betriebsbereit ist.                                                                                                                                                                | 3.3 Nr. 2, 4                 | Muss      |
| PF-013 | Kunden werden über ein normalisiertes Kennzeichen als Schlüssel-Wert-Eintrag auffindbar gemacht.                                                                                                                                                                                     | 3.3 Nr. 5                    | Muss      |
| PF-014 | Bei unbekanntem Kennzeichen zeigt das System „Kennzeichen unbekannt“ an und verändert Kunden- und Fahrzeugdaten nicht.                                                                                                                                                               | 3.3 Nr. 5                    | Muss      |
| PF-015 | Für als Stammkunden markierte Fahrzeuge berechnet das System bei Annahme 10 % Rabatt auf den Programmpreis; der Endpreis wird auf volle Cent gerundet und für diesen Waschvorgang festgehalten.                                                                                      | 3.3 Nr. 5                    | Muss      |
| PF-016 | Eine Bedienaktion kann eine Station auf gestört setzen; das System meldet die Station und hält den Anlagenbetrieb an.                                                                                                                                                                | 3.3 Nr. 6                    | Muss      |
| PF-017 | Während eines Anlagenhalts bleiben Fahrzeuge an ihren Positionen; laufende Restbearbeitungszeiten ändern sich nicht.                                                                                                                                                                 | 3.3 Nr. 6                    | Muss      |
| PF-018 | Nach Behebung der Störung setzt das System den Betrieb mit denselben Fahrzeugpositionen und Restbearbeitungszeiten fort.                                                                                                                                                             | 3.3 Nr. 6                    | Muss      |
| PF-019 | Jede Fahrzeugannahme, Programmänderung, Stornierung, Taktaktion, Störungsmeldung und Störungsbehebung wird mit Aktionstyp und Simulationszeitpunkt im Verlauf angezeigt.                                                                                                             | 3.3 Nr. 7                    | Muss      |
| PF-020 | Die zuletzt ausgeführte reversible Annahme, Programmänderung oder Stornierung kann per Undo rückgängig gemacht werden, sofern kein nachfolgender Takt die betroffenen Daten bereits verändert hat.                                                                                   | 3.3 Nr. 7                    | Muss      |
| PF-021 | Undo führt Aktionen in umgekehrter Reihenfolge aus und stellt die vor der Aktion gültigen Daten wieder her.                                                                                                                                                                          | 3.3 Nr. 7                    | Muss      |
| PF-022 | Stornierungen entfernen nur wartende Fahrzeuge; bei Fahrzeugen in der Anlage oder bereits abgeschlossenen Vorgängen lehnt das System die Stornierung mit einer verständlichen Meldung ab.                                                                                            | 3.3 Nr. 7                    | Muss      |
| PF-023 | Tagesumsatz wird als Summe der Endpreise abgeschlossener Wäschen des laufenden Betriebstags in Euro und Cent ausgegeben.                                                                                                                                                             | 3.3 Nr. 8                    | Muss      |
| PF-024 | Das System gibt die Anzahl abgeschlossener Wäschen je Waschprogramm für den laufenden Betriebstag aus.                                                                                                                                                                               | 3.3 Nr. 8                    | Muss      |
| PF-025 | Das System gibt die durchschnittliche Wartezeit abgeschlossener Waschvorgänge von der Annahme bis zum Eintritt in die erste Station in Takten aus.                                                                                                                                   | 3.3 Nr. 8                    | Muss      |
| PF-026 | Das Bedienkonzept bietet Aktionen für Fahrzeugannahme, Programmverwaltung, Takt, Status, Störung/Behebung, Stornierung, Undo, Kundenabfrage und Statistik.                                                                                                                           | 3.3 Nr. 9                    | Muss      |
| PF-027 | Eingaben für Kennzeichen, Fahrzeugtyp, Programm, Preis, Taktzeit und Kundenrabatt werden vor der Zustandsänderung validiert.                                                                                                                                                         | 3.5                          | Muss      |
| PF-028 | Mindestens eine selbst implementierte Datenstruktur wird im produktiven Projektcode für eine fachliche Aufgabe verwendet.                                                                                                                                                            | 3.6                          | Muss      |
| PF-029 | Die deterministische Blocking-Rechenfunktion berechnet Eintritts- und Abfahrtszeiten für Fahrzeuge mit derselben Stationsfolge unter Blocking-after-Service.                                                                                                                         | Mathematischer Lösungsansatz | Muss      |
| PF-030 | Die mathematische Bibliothek berechnet Stationsauslastung, Little'sche mittlere Population, Aging-Priorität, gewichtete Zielfunktion und M/M/1-Systemzeit für zulässige Eingaben.                                                                                                    | Mathematischer Lösungsansatz | Muss      |
| PF-031 | Die Bibliothek berechnet die Mastergleichungsableitung und eine stationäre Verteilung für einen gültigen endlichen Übergangsgenerator; ungültige oder nicht eindeutig lösbare Fälle werden als Fehler gemeldet.                                                                      | Mathematischer Lösungsansatz | Muss      |
| PF-032 | Die Waschmetrik- und Stau-Feld-Analogie ist als solche gekennzeichnet und bleibt ohne Einfluss auf Betriebsentscheidungen.                                                                                                                                                           | Mathematischer Lösungsansatz | Muss      |

## 3. Nicht-funktionale Anforderungen

| ID     | Kategorie           | Anforderung                                                                                                                                                                                          |
| ------ | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NF-001 | Robustheit          | Jede ungültige Benutzereingabe wird mit einer konkreten Fehlermeldung abgelehnt; der zuletzt gültige Simulationszustand bleibt unverändert.                                                          |
| NF-002 | Datenintegrität     | Nach jeder Aktion befindet sich jedes angenommene Fahrzeug genau an einem Ort: Warteschlange, Station, abgeschlossen oder storniert.                                                                 |
| NF-003 | Sicherheit          | Bei einer Störung bewegt die Simulation kein Fahrzeug und verringert keine Bearbeitungsrestzeit, bis die Störung behoben ist.                                                                        |
| NF-004 | Wartbarkeit         | Fachlogik und mathematische Funktionen sind unabhängig von Angular-Komponenten aufrufbar und durch automatisierte Tests prüfbar.                                                                     |
| NF-005 | Performance         | Auf dem Entwicklungsrechner verarbeitet die reine Blocking-Rechenfunktion 1.000 Fahrzeuge mit vier Stationen in höchstens einer Sekunde. Messumgebung und Ergebnis werden im Testprotokoll vermerkt. |
| NF-006 | Portabilität        | Die Anwendung lässt sich mit dokumentierten, kostenfreien Werkzeugen unter Windows und Linux installieren und starten.                                                                               |
| NF-007 | Datenschutz         | Für Tests werden ausschließlich synthetische Kennzeichen und Kundendaten verwendet; die erste Version speichert keine produktiven personenbezogenen Daten dauerhaft.                                 |
| NF-008 | Nachvollziehbarkeit | Geldwerte werden intern in ganzzahligen Cent verarbeitet; jede Ausgabe von Kennzahlen benennt Zeitraum und Einheit.                                                                                  |
| NF-009 | Bedienbarkeit       | Status, Validierungsfehler und Störungsmeldungen sind ohne Auswertung von Konsolenlogs in der Oberfläche sichtbar.                                                                                   |
| NF-010 | Dokumentation       | Anforderungen, Architekturannahmen, Tests, Benutzeranleitung und wesentliche AI-Nutzung werden im Repository dokumentiert.                                                                           |

## 4. Technologieentscheidung

| Punkt                    | Entscheidung                                                                                   | Begründung                                                                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend                 | Angular und TypeScript                                                                         | Vorgabe; Komponenten, Typen und UI werden für die lokale Simulationsanwendung verwendet.                                                                         |
| Backend                  | Kein Backend in Version 1                                                                      | Die initiale Anwendung simuliert lokal und benötigt weder echte Hardware noch serverseitige Persistenz. Bei späterem Bedarf wird Go als Backend-Sprache geprüft. |
| Laufzeit                 | Node.js/npm für Entwicklungswerkzeuge; Browser für die Angular-Anwendung                       | Unterstützt Installation, Tests und lokalen Start; konkrete kompatible Versionen werden beim Angular-Projektgerüst festgeschrieben.                              |
| TypeScript-Konfiguration | Strict-Modus                                                                                   | Verringert unbemerkte Typ- und Zustandsfehler in der Fachlogik.                                                                                                  |
| Mathematische Bibliothek | Reine TypeScript-Funktionen in `frontend/src/app/core/mathematik/`                             | Unabhängig von Angular-Komponenten und separat testbar.                                                                                                          |
| Testwerkzeug             | Vitest für die mathematischen Funktionen; Angular-Tests nach Einrichtung der Angular-Toolchain | Die mathematischen Kernformeln werden bereits gezielt automatisiert geprüft.                                                                                     |
| Formatierung             | Prettier                                                                                       | Einheitliche Formatierung über den npm-Befehl.                                                                                                                   |
| Versionsverwaltung       | Git / öffentliches GitHub-Repository                                                           | Nachvollziehbare Commits und Abgabe des Quellcodes.                                                                                                              |
| AI-Werkzeuge             | Bewusste Unterstützung bei Recherche, Entwurf, Implementierung und Tests                       | Ergebnisse werden fachlich geprüft; wesentliche Nutzung wird im KI-Protokoll festgehalten.                                                                       |

## 5. Datenstrukturen

| Nr. | Struktur                      | Eigenbau? | Einsatzort                                                                                              | Begründung                                                                                                                                      | Alternative                                        | Laufzeit wichtiger Operationen                                                                                        |
| --- | ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| D1  | Verkettete FIFO-Warteschlange | Ja        | Wartende reguläre und Premium-Fahrzeuge; Queue-Knoten speichern Annahmezeit und Fahrzeugreferenz.       | FIFO bleibt sichtbar und die geforderte Eigenimplementierung löst unmittelbar die Warteschlangenaufgabe. Kopf und Ende werden separat gehalten. | TypeScript-Array oder Standardbibliotheks-Queue    | enqueue: \(O(1)\), dequeue: \(O(1)\), Suche/Löschen nach Kennzeichen: \(O(n)\)                                        |
| D2  | Stack                         | Nein      | Verlauf umkehrbarer Bedienaktionen mit den nötigen Vorher-Werten.                                       | LIFO entspricht der vorgeschriebenen Undo-Reihenfolge.                                                                                          | Liste mit manuellem Zugriff auf das letzte Element | push: \(O(1)\), pop/peek: \(O(1)\)                                                                                    |
| D3  | HashMap/`Map`                 | Nein      | Kunden und Programme über normalisiertes Kennzeichen beziehungsweise Programm-ID/Name finden.           | Schlüssel-Wert-Zugriff passt zur schnellen Suche; durchschnittlicher Zugriff ist \(O(1)\).                                                      | Lineare Suche in einer Liste                       | get/set: durchschnittlich \(O(1)\), schlechtester Fall \(O(n)\)                                                       |
| D4  | Liste/Array                   | Nein      | Stationsbelegung, abgeschlossene Vorgänge und Statistikdatensätze; feste Stationsfolge eines Programms. | Geordnete Iteration unterstützt Taktverarbeitung und Auswertung.                                                                                | Verkettete Liste                                   | Indexzugriff: \(O(1)\), vollständige Auswertung: \(O(n)\), Einfügen/Entfernen an bekanntem Ende: amortisiert \(O(1)\) |

### 5.1 Datenmodell

| Entität           | Attribute (TypeScript-Typen)                                                                                                                                                                                                                                           | Verantwortung                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Vehicle`         | `id: string`, `licensePlate: string`, `type: string`, `programId: string`, `acceptedAtTick: number`, `priorityClass: "regular" \| "premium"`                                                                                                                           | Fahrzeugdaten und aktueller Waschauftrag                                                                                 |
| `Customer`        | `licensePlate: string`, `membership: "regular" \| "premium"`, `isLoyal: boolean`, `discountRate: number`                                                                                                                                                               | Premium-Warteschlange und Stammkundenrabatt                                                                              |
| `WashProgram`     | `id: string`, `name: string`, `priceCents: number`, `stationIds: string[]`                                                                                                                                                                                             | Preis und geordnete Stationsfolge                                                                                        |
| `Station`         | `id: string`, `name: string`, `state: "free" \| "occupied" \| "faulted"`, `vehicleId?: string`, `remainingTicks: number`, `serviceTicks: number`                                                                                                                       | Belegung, Betriebszustand und Bearbeitungszeit                                                                           |
| `WashSession`     | `vehicleId: string`, `programId: string`, `grossPriceCents: number`, `discountCents: number`, `netPriceCents: number`, `acceptedAtTick: number`, `enteredAtTick: number`, `completedAtTick?: number`, `status: "queued" \| "inProgress" \| "completed" \| "cancelled"` | Ablauf- und Abrechnungsdaten eines Fahrzeugs                                                                             |
| `ActionRecord`    | `id: string`, `type: ActionType`, `tick: number`, `reversible: boolean`, `payload: ActionPayload`, `undoData?: ReversibleActionSnapshot`                                                                                                                               | Verlaufseintrag als diskriminierte Union; reversible Aktionen speichern die benötigten Vorher-Werte mit konkreten Typen. |
| `SimulationState` | `currentTick: number`, `stations: Station[]`, `regularQueue`, `premiumQueue`, `vehiclesByPlate: Map<string, Vehicle>`, `customersByPlate: Map<string, Customer>`, `programsById: Map<string, WashProgram>`, `history: ActionRecord[]`                                  | Zusammenhängender Zustand des laufenden Betriebstags                                                                     |

## 6. Grobentwurf

### 6.1 Architektur und Modulübersicht

Die erste Ausbaustufe läuft lokal im Browser. Angular stellt Bedienung und Statusanzeigen dar; Fachlogik und mathematische Bibliothek werden davon getrennt gehalten. Ein Backend und eine externe Schnittstelle sind nicht vorgesehen.

```mermaid
classDiagram
    class WaschstrassenUI {
        +FahrzeugAnnehmen()
        +TaktAusfuehren()
        +StatusAnzeigen()
        +StatistikAnzeigen()
    }
    class SimulationService {
        +state: SimulationState
        +acceptVehicle()
        +advanceTick()
        +triggerFault()
        +repairStation()
        +undo()
    }
    class Queue~T~ {
        +enqueue(item)
        +dequeue()
        +peek()
    }
    class ProgramCatalog {
        +get(programId)
        +update(program)
    }
    class CustomerRegistry {
        +getByLicensePlate(plate)
    }
    class StatisticsService {
        +calculateDailyRevenue()
        +countByProgram()
        +averageWaitingTime()
    }
    class ActionHistory {
        +record(action)
        +undoLast()
    }
    class FormulaLibrary {
        +calculateBlockingSchedule()
        +calculateStationUtilization()
        +calculateStationaryDistribution()
    }
    WaschstrassenUI --> SimulationService
    SimulationService --> Queue~T~
    SimulationService --> ProgramCatalog
    SimulationService --> CustomerRegistry
    SimulationService --> ActionHistory
    SimulationService --> StatisticsService
    FormulaLibrary ..> SimulationService : Analyse und Kennzahlen
```

### 6.2 Zustandsdiagramm einer Station

```mermaid
stateDiagram-v2
    [*] --> Frei
    Frei --> Belegt : Fahrzeug rückt ein
    Belegt --> Frei : Bearbeitung fertig und Station verlassen
    Frei --> Gestoert : Ausfall
    Belegt --> Gestoert : Ausfall; Fahrzeug bleibt gesichert
    Gestoert --> Frei : Störung behoben, Station leer
    Gestoert --> Belegt : Störung behoben, Fahrzeug steht weiter dort
```

Ein Stationsausfall hält zusätzlich die gesamte Simulation an. Die Station und der zugeordnete Auftrag bleiben sichtbar; kein Timer läuft während des Halts weiter.

### 6.3 Ablauf eines Takts

1. Ist eine Station gestört, wird kein Taktfortschritt ausgeführt.
2. Andernfalls wird der Simulationszähler um genau einen Takt erhöht.
3. Die Restzeit der Fahrzeuge, die zu Taktbeginn eine Station belegen, wird um einen Takt vermindert. Fahrzeuge, die erst in diesem Takt einrücken, beginnen ihre Bearbeitungszeit im nächsten Takt.
4. Abgeschlossene Fahrzeuge werden von der letzten zur ersten Station betrachtet. Ein Fahrzeug wechselt nur zur nächsten Station seines Programms, wenn diese frei ist oder im selben Takt von einem weiter hinten stehenden Fahrzeug verlassen wurde. So rückt kein Fahrzeug mehr als eine Station pro Takt vor.
5. Ein abgeschlossenes Fahrzeug an der letzten Programmstation verlässt die Anlage; der Vorgang wird abgerechnet.
6. Ist die Einfahrt frei, wird der wartende Queue-Kopf mit dem höchsten Aging-Prioritätswert ausgewählt; Gleichstände entscheidet die frühere Annahme.
7. Die Änderungen werden in Status und Verlauf sichtbar gemacht.

### 6.4 Störungsverhalten

Eine Störung kann zwischen zwei Takten ausgelöst werden. Die betroffene Station wechselt in den Zustand „gestört“, ihr Fahrzeug bleibt dort gesichert, und die gesamte Taktverarbeitung pausiert. Alle Fahrzeugpositionen sowie Restbearbeitungszeiten bleiben unverändert. Nach einer expliziten Behebung wird die Station je nach Belegung als „belegt“ oder „frei“ geführt und der nächste Takt kann ausgeführt werden. Diese konservative Regel ist für die Simulation eindeutig und verliert kein Fahrzeug; sie ersetzt keine reale Sicherheitssteuerung.

### 6.5 Bedienkonzept

| Aktion                   | Wirkung                                                                          |
| ------------------------ | -------------------------------------------------------------------------------- |
| Fahrzeug annehmen        | Kennzeichen, Typ, Programm und Prioritätsklasse eingeben und validiert einreihen |
| Programme verwalten      | Programme anzeigen und deren Preis oder Stationsfolge ändern                     |
| Kunden suchen            | Kundenstatus für ein Kennzeichen anzeigen                                        |
| Nächster Takt            | Einen Simulationsschritt ausführen, sofern keine Störung vorliegt                |
| Status anzeigen          | Warteschlangen, Fahrzeuge, Stationen, Takt und Störungen darstellen              |
| Störung auslösen/beheben | Station anhalten oder den Betrieb nach Prüfung fortsetzen                        |
| Fahrzeug stornieren      | Ein wartendes Fahrzeug anhand seiner ID/Kennzeichen stornieren                   |
| Undo                     | Letzte unterstützte reversible Bedienaktion zurücknehmen                         |
| Statistik                | Umsatz, Programmzahlen und durchschnittliche Wartezeit anzeigen                  |

## 7. Testkonzept

Automatisierte Unit-Tests prüfen Datenstrukturen, Fachlogik und mathematische Bibliothek. Integrationstests prüfen die Verbindung mit der Angular-Oberfläche. Das vorgegebene Szenario wird zusätzlich als dokumentierter Abnahmetest ausgeführt. Die Spalten „Ist-Ergebnis“ und „OK?“ bleiben bis zur Ausführung offen.

Für den deterministischen Abnahmedatensatz gelten: Basic 10,00 €, Standard 15,00 €, Premium 20,00 €, Stammkundenrabatt 10 %, je Station eine Bearbeitungsdauer von einem Takt. Der Datensatz ist ein Testfixture, keine bindende Preisvorgabe für einen späteren Betreiber.

| TF-ID  | Bezug                  | Vorbedingung                                                                                                     | Eingabe/Aktion                                                                                                                                                                                                                                                                                                 | Soll-Ergebnis                                                                                                                                                                                                                                                         | Ist-Ergebnis | OK?   |
| ------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----- |
| TF-001 | PF-001–002             | Kennzeichen noch nicht vorhanden                                                                                 | Fahrzeug mit `ab 123 cd` annehmen                                                                                                                                                                                                                                                                              | Fahrzeug wird mit normalisiertem Kennzeichen `AB 123 CD` genau einmal vorgemerkt.                                                                                                                                                                                     | Offen        | Offen |
| TF-002 | PF-002, PF-027         | Eine aktive Wäsche für `AB 123 CD` ist vorgemerkt                                                                | Gleiches Kennzeichen mit anderer Groß-/Kleinschreibung erneut annehmen                                                                                                                                                                                                                                         | Annahme wird abgelehnt; vorhandener Zustand bleibt unverändert. Nach Abschluss der ersten Wäsche ist eine erneute Annahme erlaubt.                                                                                                                                    | Offen        | Offen |
| TF-003 | PF-003–004             | Premium-Basispriorität 10, regulär 0, Aging 1 Punkt/Takt                                                         | Premium- und reguläres Fahrzeug mit gleicher Wartezeit vergleichen; danach den regulären Kopf 11 Takte warten lassen, einen neuen Premium-Kopf annehmen und erneut Einfahrt freigeben                                                                                                                          | Zunächst gewinnt Premium; im zweiten Vergleich gewinnt der reguläre Kopf mit Priorität 11 gegen den neu angenommenen Premium-Kopf mit Priorität 10. Gleichstände entscheidet die frühere Annahme.                                                                     | Offen        | Offen |
| TF-004 | PF-005–006             | Programmkatalog geladen                                                                                          | Preis auf negativen Wert und danach auf 12,50 € setzen                                                                                                                                                                                                                                                         | Negativer Preis wird abgelehnt; gültiger Preis wird in 1.250 Cent gespeichert.                                                                                                                                                                                        | Offen        | Offen |
| TF-005 | PF-007–009             | Stationen initialisiert                                                                                          | Status und Bearbeitungsdauer einer Station anzeigen                                                                                                                                                                                                                                                            | Vorwäsche, Schaumbürste, Hochdruck und Trocknung besitzen Status und eine positive Taktzeit.                                                                                                                                                                          | Offen        | Offen |
| TF-006 | PF-010–012             | Zwei Fahrzeuge durchlaufen dieselbe Stationsfolge; Dauer pro Station ein Takt                                    | Zwei aufeinanderfolgende Takte ausführen                                                                                                                                                                                                                                                                       | Bewegung erfolgt von hinten nach vorn; kein Fahrzeug überspringt eine Station oder fährt in eine belegte Station; pro Fahrzeug höchstens ein Stationswechsel je Takt.                                                                                                 | Offen        | Offen |
| TF-007 | PF-013–014             | Kundenregister enthält `AB 123 CD`                                                                               | `ZZ 999 ZZ` suchen                                                                                                                                                                                                                                                                                             | Meldung „Kennzeichen unbekannt“; Register und Simulationszustand bleiben unverändert.                                                                                                                                                                                 | Offen        | Offen |
| TF-008 | PF-015                 | Basic kostet 1.000 Cent; Kunde ist Stammkunde                                                                    | Fahrzeug abrechnen                                                                                                                                                                                                                                                                                             | Rabatt 100 Cent, Endpreis 900 Cent.                                                                                                                                                                                                                                   | Offen        | Offen |
| TF-009 | PF-016–018             | Fahrzeug steht an Hochdruck; Restzeit und alle Positionen sind bekannt                                           | Störung auslösen, Taktversuch, Störung beheben, Takt ausführen                                                                                                                                                                                                                                                 | Störung wird angezeigt; während des Halts ändern sich keine Positionen und Restzeiten; nach Behebung wird vom gespeicherten Zustand fortgesetzt.                                                                                                                      | Offen        | Offen |
| TF-010 | PF-019–021             | Wartendes Fahrzeug und gültige Programmdaten vorhanden                                                           | Fahrzeug stornieren und unmittelbar Undo ausführen                                                                                                                                                                                                                                                             | Verlauf enthält beide Aktionen; Undo stellt Fahrzeug und vorherige Daten in den Zustand vor der Stornierung zurück.                                                                                                                                                   | Offen        | Offen |
| TF-011 | PF-020–022             | Fahrzeug ist bereits in einer Station                                                                            | Fahrzeug stornieren                                                                                                                                                                                                                                                                                            | Stornierung wird mit verständlicher Meldung abgelehnt; Fahrzeug verbleibt an seiner Station.                                                                                                                                                                          | Offen        | Offen |
| TF-012 | PF-023–025             | Ein Basic- und ein Standard-Fahrzeug wurden vollständig gewaschen; beide Wartezeiten sind 2 Takte; keine Rabatte | Statistik abfragen                                                                                                                                                                                                                                                                                             | Tagesumsatz 25,00 €, Basic 1, Standard 1, Premium 0; durchschnittliche Wartezeit 2 Takte.                                                                                                                                                                             | Offen        | Offen |
| TF-013 | PF-029                 | Ankünfte `[0, 0]`, Bearbeitungszeiten `[[2, 3], [1, 1]]`                                                         | Blocking-Rechenfunktion aufrufen                                                                                                                                                                                                                                                                               | Eintrittszeiten `[0, 2]`, Abfahrtszeiten `[[2, 5], [5, 6]]`.                                                                                                                                                                                                          | Offen        | Offen |
| TF-014 | PF-030                 | M/M/1-Beispiel: \(\mathbb{E}[S]=2\), \(\rho=0{,}5\); separates Little-Beispiel: \(\lambda=2\), \(W=3\)           | M/M/1- und Little-Funktionen aufrufen                                                                                                                                                                                                                                                                          | M/M/1-Systemzeit 4; Little'sche mittlere Population 6; \(\rho=1\) wird für M/M/1 abgelehnt.                                                                                                                                                                           | Offen        | Offen |
| TF-015 | PF-031                 | Generator \(Q=[[-2,2],[1,-1]]\)                                                                                  | Stationäre Verteilung berechnen                                                                                                                                                                                                                                                                                | Ergebnis `[1/3, 2/3]`; singulärer Generator ohne eindeutige Lösung wird als Fehler gemeldet.                                                                                                                                                                          | Offen        | Offen |
| TF-016 | PF-032                 | Relativitätsfunktionen verfügbar                                                                                 | Wert bei \(\rho=0{,}5\) berechnen und Ergebnis mit Betriebszustand vergleichen                                                                                                                                                                                                                                 | Metrik liefert nur den dokumentierten Analogiewert; Fahrzeugpriorität, Stationszustand und Abrechnung ändern sich dadurch nicht.                                                                                                                                      | Offen        | Offen |
| TF-017 | PF-001–004, PF-010–025 | Testfixture mit den oben festgelegten Preisen und Taktzeiten                                                     | Zwei Basic-, zwei Standard- und eine Premium-Wäsche für einen Premium-Kunden annehmen; zehn Takte simulieren; Hochdruck bei Beginn des 4. Takts ausfallen lassen und beheben; wartendes Fahrzeug stornieren und Undo ausführen; unbekanntes Kennzeichen abfragen; Stammkundenrabatt prüfen; Statistik ausgeben | Einfahrt folgt FIFO und Aging; die Störung hält den Betrieb ohne Positions- oder Zeitverlust an; Undo stellt die Stornierung wieder her; die unbekannte Suche ändert keine Daten; Rabatt, Umsätze, Programmzahlen und Wartezeit stimmen mit der Handrechnung überein. | Offen        | Offen |
| TF-018 | NF-005                 | Entwicklungsrechner und Laufzeit im Testprotokoll festgehalten                                                   | 1.000 Fahrzeuge mit vier Stationen durch Blocking-Funktion berechnen                                                                                                                                                                                                                                           | Laufzeit höchstens 1 Sekunde; alle Abfahrtszeiten sind endlich und monoton.                                                                                                                                                                                           | Offen        | Offen |

## 8. Zeit- und Arbeitsplan

Geplanter Implementierungsumfang: insgesamt 10,5 Stunden innerhalb des vorgegebenen Rahmens von 8–12 Stunden. Architektur- und Formelprototypen im Repository dienen als Vorbereitung; die unten aufgeführten Zeiten beziehen sich auf die fachliche Umsetzung und Abnahme nach Freigabe.

| Meilenstein | Inhalt                                                                            | Geplante Zeit (h) | Nachweis                                           |
| ----------- | --------------------------------------------------------------------------------- | ----------------: | -------------------------------------------------- |
| M1          | Angular-Projektgerüst, Datenmodelle, selbst implementierte Queue, Fahrzeugannahme |               1,5 | Commit mit Start der Anwendung und Queue-Tests     |
| M2          | Programme, Stationen, Stationszustände und Taktsteuerung                          |               3,0 | Commit mit nachgewiesenen Stationsübergängen       |
| M3          | Kundenregister, Rabatt, Störungen und sicherer Wiederanlauf                       |               2,0 | Commit mit Kunden- und Störungstests               |
| M4          | Verlauf, Undo, Abrechnung und Statistiken                                         |               1,5 | Commit mit Undo- und Handrechnungsvergleich        |
| M5          | Gesamtszenario, Fehlerbehebung, Dokumentation, KI-Protokoll und Demo              |               2,5 | Testprotokoll, finale Dokumentation und Demo-Stand |
| **Gesamt**  |                                                                                   |          **10,5** |                                                    |

### 8.1 Risiken

| Risiko                                                      | Wahrscheinlichkeit | Gegenmaßnahme                                                                                |
| ----------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| Umfang überschreitet das Zeitbudget                         | Mittel             | Muss-Anforderungen zuerst umsetzen; Kann-Anforderungen bleiben außerhalb des ersten Umfangs. |
| Priorität oder Blocking erzeugt unerwartete Randfälle       | Mittel             | Semantik vor Implementierung festlegen; Grenzfälle als Unit-Tests aufnehmen.                 |
| Undo stellt abhängige Simulationszustände falsch wieder her | Mittel             | Undo nur für festgelegte reversible Aktionen vor nachfolgenden Takten erlauben.              |
| Störung verliert oder verschiebt ein Fahrzeug ungewollt     | Niedrig bis mittel | Anlage während der Störung vollständig anhalten; Zustand vor und nach Reparatur testen.      |
| Formeln werden als reale Physik missverstanden              | Mittel             | Relativitätsanalogien in Dokumentation und Oberfläche als nicht betrieblich kennzeichnen.    |
| Angular-Einrichtung dauert länger als geplant               | Mittel             | Zunächst Kernlogik und Tests unabhängig von UI entwickeln; UI schrittweise integrieren.      |
| AI-Vorschläge sind fehlerhaft oder nicht verstanden         | Mittel             | Vorschläge prüfen, Tests ausführen, Code selbst erklären und Nutzung dokumentieren.          |

## 9. Geplante KI-Nutzung

AI-Tools werden bewusst zur Unterstützung bei Recherche, Strukturierung, Erklärungen, Codeentwürfen und Testideen eingesetzt. Sie treffen keine fachlichen Entscheidungen eigenständig. Übernommener Code wird gelesen, angepasst und mit Tests oder nachvollziehbaren Handrechnungen geprüft. Zugangsdaten und echte Kundendaten werden nicht eingegeben. Wesentliche Nutzung wird im Ordner [`docs/KI-Protokoll/`](../KI-Protokoll/) mit Werkzeug, Zweck, zusammengefasster Anfrage, übernommenen Änderungen und eigener Prüfung dokumentiert.

## 10. Änderungsprotokoll

| Datum      | Änderung                                                                                                                                         | Grund                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 03.12.2026 | Pflichtenheft projektspezifisch erstellt; funktionale und nicht-funktionale Anforderungen, Datenstrukturen, Architektur, Tests und Plan ergänzt. | Aufgabenstellung konkretisiert und mathematischen Lösungsansatz eingeordnet. |

## Freigabe

| Rolle                    | Name          | Datum      | Entscheidung/Unterschrift                     |
| ------------------------ | ------------- | ---------- | --------------------------------------------- |
| Projektverantwortliche/r | Adrian Zander | 03.12.2026 | Erstellt; Freigabe durch Lehrkraft ausstehend |
| Lehrkraft                | Offen         | Offen      | Offen                                         |
