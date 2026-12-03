# Architektur – arc42-orientierte Dokumentation

Diese Dokumentation folgt der Gliederung von arc42. Entscheidungen, die noch nicht getroffen wurden, sind ausdrücklich als offen markiert und werden während der Architekturarbeit ergänzt.

## 1. Einführung und Ziele

### Aufgabenstellung

Eine Software-Simulation soll den Betrieb einer automatischen Waschstraße verwalten: Fahrzeugannahme, Waschprogramme, Stationsdurchlauf, Kundenverwaltung, Störungen, Undo, Abrechnung und Statistik.

### Qualitätsziele

- Korrekte und nachvollziehbare Simulation des Waschbetriebs.
- Robuster Umgang mit Fehleingaben und Stationsstörungen.
- Verständliche, wartbare und testbare Umsetzung.

### Stakeholder

Waschpark Nordlicht GmbH (Auftraggeber), Bedienpersonal, Projektverantwortliche und bewertende Lehrkraft.

## 2. Randbedingungen

- Frontend: Angular und TypeScript.
- Backend: Go, sofern die Anforderungs- und Architekturarbeit einen separaten Backenddienst erforderlich macht.
- Die erste Ausbaustufe ist eine Simulation ohne echte Hardwareanbindung.
- Das Projekt soll ohne kostenpflichtige Software auf Windows oder Linux lauffähig sein.
- Vorgeschriebene Datenstrukturen und mindestens eine Eigenimplementierung sind Teil der Aufgabe.

## 3. Kontextabgrenzung

### Fachlicher Kontext

Bedienpersonal gibt Fahrzeuge, Kennzeichen und Waschprogramme ein. Das System simuliert die Waschstraße, verwaltet Kunden und gibt Betriebsdaten aus.

### Technischer Kontext

Noch festzulegen: lokale Ausführung oder getrennte Frontend-/Backend-Kommunikation, Persistenz und Schnittstellen. Eine externe Hardwareintegration ist zunächst ausgeschlossen.

## 4. Lösungsstrategie

- Angular-/TypeScript-Oberfläche für die Bedienung.
- Fachlogik und Simulationsverantwortlichkeiten werden vor der Implementierung abgegrenzt.
- Fahrzeugfluss, Blocking und Warteschlangenkennzahlen werden als eigenständige, testbare mathematische Funktionen modelliert; Herleitung und Grenzen stehen im [Formelmodell](../Architektur/Formelmodell.md).
- Die Relativitätsmetrik und Stau-Feldgleichung sind didaktische Analogien und bleiben von der betrieblichen Steuerung ausgeschlossen.
- Ein Go-Backend wird nur eingerichtet, wenn es durch Anforderungen wie getrennte Verantwortlichkeiten, Persistenz oder eine eigenständige API begründet ist.
- Datenstrukturen werden passend zu den fachlichen Aufgaben gewählt und im Pflichtenheft begründet.

## 5. Bausteinsicht

Noch auszuarbeiten. Geplante fachliche Bausteine sind Fahrzeugannahme und Warteschlangen, Waschprogramme, Stations- und Taktsteuerung, Kundenverwaltung, Störungsmanagement, Verlauf/Undo sowie Abrechnung und Statistik.

## 6. Laufzeitsicht

Noch auszuarbeiten. Mindestens die Abläufe Fahrzeugannahme, Taktwechsel, Stationsstörung, Stornierung/Undo und Statistik-Ausgabe werden beschrieben.

## 7. Verteilungssicht

Noch offen. Bei einer reinen Frontend-Simulation läuft die Anwendung lokal im Browser. Falls ein Go-Backend beschlossen wird, werden Laufzeitumgebung und Kommunikation hier dokumentiert.

## 8. Querschnittliche Konzepte

Noch auszuarbeiten: Validierung und Fehlerbehandlung, Zustandsmodell, Datenhaltung, Protokollierung, Teststrategie sowie Umgang mit Undo.

## 9. Architekturentscheidungen

| Entscheidung                                      | Status     | Begründung/Nachweis                                       |
| ------------------------------------------------- | ---------- | --------------------------------------------------------- |
| Angular und TypeScript für das Frontend           | Festgelegt | Vorgabe der Projektverantwortlichen                       |
| Go für ein mögliches Backend                      | Bedingt    | Einsatz nur, falls ein Backend benötigt wird              |
| arc42 als Gliederung der Architekturdokumentation | Festgelegt | Vorgabe der Projektverantwortlichen                       |
| Mathematische Rechenfunktionen in TypeScript      | Festgelegt | Frameworkunabhängig und über Unit-Tests prüfbar           |
| Persistenz und Backend-Schnittstelle              | Offen      | Nach Analyse der Muss- und Kann-Anforderungen entscheiden |

## 10. Qualitätsanforderungen

Die konkreten, messbaren Qualitätsanforderungen stehen im Pflichtenheft. Die Tests müssen insbesondere FIFO/Premium-Priorisierung, korrekte Taktübergänge, Störungsverhalten, Undo, Rabatt und Statistiken prüfen.

## 11. Risiken und technische Schulden

| Risiko                                             | Umgang                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------- |
| Umfang überschreitet 8–12 Stunden                  | Muss-Umfang priorisieren, Kann-Anforderungen nur nach Zeitbudget umsetzen |
| Backend erzeugt unnötigen Zusatzaufwand            | Backendentscheidung anhand konkreter Anforderungen treffen                |
| Unklare Randfälle bei Störung, Priorität oder Undo | Annahmen im Pflichtenheft festhalten und durch Tests absichern            |

## 12. Glossar

| Begriff | Bedeutung                                                                      |
| ------- | ------------------------------------------------------------------------------ |
| Takt    | Ein Simulationsschritt, in dem Fahrzeuge zur nächsten Station vorrücken können |
| Station | Bearbeitungsschritt der Waschstraße, z. B. Vorwäsche oder Trocknung            |
| FIFO    | First In, First Out: zuerst aufgenommenes Fahrzeug wird zuerst bedient         |
| Undo    | Rücknahme der zuletzt ausgeführten unterstützten Bedienaktion                  |
