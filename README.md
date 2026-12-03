# Steuerungssystem für eine Autowaschstraße

Software-Simulation für die Steuerung und Verwaltung der Autowaschstraße der Waschpark Nordlicht GmbH. Das System soll Fahrzeuge annehmen, Waschprogramme und Stationen verwalten, den Durchlauf taktbasiert simulieren und den Betrieb abrechnen und protokollieren.

## Projektziele

- Fahrzeuge in einer FIFO-Warteschlange annehmen; Premium-Fahrzeuge können bevorzugt behandelt werden.
- Waschprogramme mit konfigurierbaren Preisen und Stationsfolgen verwalten.
- Den Durchlauf durch Vorwäsche, Schaumbürste, Hochdruck und Trocknung simulieren.
- Kunden und Fahrzeuge über das Kennzeichen verwalten und Stammkundenrabatte berücksichtigen.
- Störungen sicher behandeln, Bedienaktionen nachvollziehbar machen und Undo unterstützen.
- Tagesumsatz, gewaschene Fahrzeuge je Programm und durchschnittliche Wartezeit ausgeben.
- Eingaben validieren und die geforderten Datenstrukturen nachvollziehbar einsetzen.

Die Simulation bildet zunächst keine echte Hardwareanbindung ab. Die vollständigen Anforderungen stehen in [Projektaufgabe](docs/Aufgabenstellung/Projektaufgabe.md) und [Pflichtenheft](docs/Aufgabenstellung/pflichtenheft.md).

## Technologie und Architektur

- **Frontend:** Angular und TypeScript für die Bedienoberfläche.
- **Backend:** Go, falls die fachlichen Anforderungen eine separate Backend-Komponente benötigen. Ob ein Backend erforderlich ist und welche Verantwortlichkeiten es übernimmt, wird während der Architektur- und Anforderungsanalyse entschieden.
- **Architekturdokumentation:** orientiert sich am arc42-Template und liegt unter [`docs/arc42/`](docs/arc42/README.md).
- **Mathematisches Modell:** Lösungsansatz, Formeln und UML-Skizze stehen unter [`docs/Architektur/`](docs/Architektur/README.md); die Rechenfunktionen sind als testbare TypeScript-Logik umgesetzt.
- **AI-Tools:** werden bewusst zur Unterstützung bei Recherche, Entwurf, Implementierung und/oder Tests eingesetzt. Die Nutzung und eigene Überprüfung werden im [KI-Protokoll](docs/KI-Protokoll/) dokumentiert.
- **Arbeitsregeln für AI-Coding-Agents:** stehen in [`AGENTS.md`](AGENTS.md).

## Projektstatus

Das Repository enthält Aufgabenstellung, Planung, Dokumentationsstruktur und einen getesteten Prototyp der mathematischen Rechenfunktionen. Die fachliche Waschstraßen-Umsetzung beginnt nach Freigabe des Pflichtenhefts. Fortschritt und Abnahmepunkte stehen in der [Roadmap](ROADMAP.md).

## Vorgesehene Struktur

```text
.
├── backend/                  # Optionaler Go-Dienst, falls fachlich erforderlich
├── docs/
│   ├── Architektur/          # Mathematisches Modell und UML
│   ├── Aufgabenstellung/     # Vorgegebene Projektaufgabe und Pflichtenheft
│   ├── arc42/                # Architekturentscheidungen und arc42-Dokumentation
│   ├── Benutzerhandbuch/
│   ├── KI-Protokoll/
│   └── Testprotokoll/
├── frontend/                 # Angular-/TypeScript-Anwendung
├── tests/
│   ├── abnahme/              # Tests des vorgegebenen Abnahmeszenarios
│   └── integration/
├── README.md
└── ROADMAP.md
```

## Lokale Entwicklung und Formatierung

Prettier ist als lokale Entwicklungsabhängigkeit installiert und formatiert unterstützte Projektdateien. Voraussetzung ist eine installierte Node.js-/npm-Version.

```powershell
npm install
npm run format       # Unterstützte Dateien formatieren
npm run format:check # Formatierung prüfen, ohne Dateien zu ändern
npm run test:math    # Tests der mathematischen Funktionen
npm run typecheck:math # TypeScript-Prüfung der mathematischen Funktionen
```

Die Angular-Anwendung und gegebenenfalls das Go-Backend werden in den jeweiligen Projektordnern eingerichtet. Konkrete Start- und Testbefehle werden ergänzt, sobald die Implementierung und Toolchain festgelegt sind.

## Qualitätssicherung und Abgabe

Die Muss-Anforderungen und das vorgegebene Testszenario werden überprüfbar umgesetzt. Zur Abgabe gehören neben dem Quellcode die Architektur- und Entwurfsdokumentation, Testprotokoll, Benutzerhandbuch, KI-Nutzungsprotokoll und Reflexion.
