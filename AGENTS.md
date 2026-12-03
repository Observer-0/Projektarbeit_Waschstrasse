# Projektleitlinien für AI-Coding-Agents

Diese Regeln gelten für Änderungen im gesamten Repository. Lies vor einer Änderung die passende Aufgabenstellung und beachte das [Pflichtenheft](docs/Aufgabenstellung/pflichtenheft.md), die [Projektaufgabe](docs/Aufgabenstellung/Projektaufgabe.md) und die [Architekturdokumentation](docs/arc42/README.md).

## Zusammenarbeit und AI-Nutzung

- AI-Tools werden bewusst für Recherche, Entwurf, Implementierung und/oder Tests eingesetzt. AI-Unterstützung ist erlaubt, ersetzt aber weder fachliche Entscheidungen noch die Verantwortung für das Ergebnis.
- Erkläre Änderungen nachvollziehbar und übernimm keinen Code ungeprüft. Prüfe insbesondere fachliche Korrektheit, Sicherheit, Lizenzhinweise und Tests.
- Dokumentiere wesentliche AI-Nutzung im Ordner [`docs/KI-Protokoll/`](docs/KI-Protokoll/) gemäß den Abgabeanforderungen: verwendetes Tool, Zweck, zusammengefasste Eingabe, übernommene oder geänderte Vorschläge und eigene Prüfung.
- Gib keine Zugangsdaten, Geheimnisse oder vertraulichen personenbezogenen Daten in AI-Tools ein. Füge keine Geheimnisse ins Repository ein.
- Halte Änderungen auf die Aufgabe beschränkt. Aktualisiere direkt betroffene Dokumentation und Tests.

## Architektur

- Das Frontend wird mit Angular und TypeScript entwickelt.
- Verwende Angular-Standalone-Komponenten und trenne Darstellung, Zustandsverwaltung und fachliche Logik entsprechend ihrer Verantwortung.
- Nutze TypeScript im Strict-Modus; vermeide `any` und unsichere Typumgehungen. Modellieren und validieren von außen kommende Daten explizit.
- Nutze Angular Signals für synchronen, lokalen UI-Zustand und RxJS für asynchrone Datenströme und zusammengesetzte Ereignisfolgen. Vermeide unnötige manuelle Subscriptions.
- Bevorzuge Angular-Template-Bindings gegenüber direktem DOM-Zugriff. Baue barrierearme Oberflächen mit semantischem HTML, zugänglichen Beschriftungen und sichtbaren Validierungs- und Fehlermeldungen.
- Ein Backend ist nicht vorausgesetzt. Ergänze einen Go-Dienst nur, wenn die Anforderungen dies begründen, und dokumentiere die Entscheidung sowie Schnittstellen in der arc42-Dokumentation.
- Richte Module und Verantwortlichkeiten an der fachlichen Aufgabe aus; vermeide unnötige Abstraktionen.

## Code und Tests

- Folge der Formatierung, Benennung und Projektstruktur, die durch die Angular-Toolchain und vorhandene Dateien vorgegeben wird.
- Verwende Prettier für unterstützte Dateien. Prüfe Formatierungsänderungen mit `npm run format:check`; formatiere bei Bedarf mit `npm run format`.
- Halte Komponenten und Services fokussiert. Verwende sprechende Namen und übernimm bestehende Projektmuster.
- Ergänze oder aktualisiere Tests für geändertes Verhalten. Prüfe insbesondere die Muss-Anforderungen und das Abnahmeszenario aus der Projektaufgabe.
- Führe die passenden verfügbaren Tests, Linter und Builds aus. Behaupte keine erfolgreiche Prüfung, wenn sie nicht ausgeführt wurde; nenne blockierende Voraussetzungen ausdrücklich.
- Start-, Test- und Build-Befehle richten sich nach den tatsächlich vorhandenen Projektmanifesten. Erfinde keine Befehle, bevor die Toolchain eingerichtet ist.

## Dokumentation und fachliche Anforderungen

- Halte Architekturentscheidungen und relevante Laufzeit- oder Bausteinsichten in [`docs/arc42/`](docs/arc42/README.md) aktuell.
- Mathematische Herleitungen und Modellgrenzen gehören nach [`docs/Architektur/`](docs/Architektur/README.md). Halte die TypeScript-Funktionen dort testbar und frameworkunabhängig; behandle die Relativitätsmetrik ausschließlich als Analogie, nicht als Betriebslogik.
- Beachte Fahrzeugannahme mit FIFO und Premium-Vorrang, konfigurierbare Waschprogramme, Stationszustände, taktbasierten Ablauf, Kundenrabatte, störungssichere Verarbeitung, Undo sowie Abrechnung und Statistik.
- Bei fachlich mehrdeutigem Verhalten dokumentiere Annahmen im Pflichtenheft und sichere die gewählte Semantik durch Tests ab.
