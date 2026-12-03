# Roadmap und Checkliste

Die Umsetzung erfolgt gemäß Projektaufgabe. Die Implementierung startet nach Freigabe des Pflichtenhefts; der vorgesehene Umsetzungsumfang beträgt 8–12 Stunden.

## Phase 1 – Anforderungen und Repository

- [x] Repository mit aussagekräftigem Namen anlegen und Sichtbarkeit auf öffentlich setzen.
- [x] README, Projektaufgabe und Ordnerstruktur prüfen und vervollständigen.
- [x] Pflichtenheft ausfüllen: Ziele, Abgrenzung, Annahmen und Technologieentscheidung.
- [x] Alle Muss-Anforderungen mit eindeutigen, prüfbaren IDs beschreiben.
- [x] Mindestens vier Datenstrukturen begründen; mindestens eine davon selbst implementieren.
- [x] Mindestens zehn Testfälle dokumentieren und alle Schritte des vorgegebenen Szenarios abdecken.
- [x] Architektur- und Zustandsdiagramm ergänzen.
- [x] Zeitplan und Risiken vervollständigen.
- [x] Pflichtenheft und zugehörige Änderungen auf `main` committen und pushen.
- [ ] Repository-Link an die Lehrkraft teilen und Freigabe des Pflichtenhefts einholen.

## Phase 2 – Architektur und Umsetzung (8–12 Stunden nach Freigabe)

- [ ] Technologie- und Architekturentscheidungen im arc42-Dokument festhalten.
- [ ] Angular-/TypeScript-Frontend einrichten und Bedienkonzept umsetzen.
- [ ] Entscheiden und dokumentieren, ob ein Backend erforderlich ist; falls ja, Go-Backend einrichten und Verantwortlichkeiten festlegen.
- [ ] Fahrzeugannahme mit FIFO- und bevorzugter Premium-Warteschlange implementieren.
- [ ] Konfigurierbare Waschprogramme und Stationen implementieren.
- [ ] Taktsteuerung und Stationszustände abbilden.
- [ ] Kundenverwaltung, Kennzeichensuche und Stammkundenrabatt umsetzen.
- [ ] Störungsbehandlung so implementieren, dass kein Fahrzeug verloren geht.
- [ ] Verlauf und Undo für die festgelegten Bedienaktionen implementieren.
- [ ] Abrechnung und geforderte Statistiken implementieren.
- [ ] Eingabevalidierung und Fehlerbehandlung ergänzen.
- [ ] Regelmäßig committen und Abweichungen im Pflichtenheft protokollieren.

## Phase 3 – Tests, Dokumentation und Abgabe

- [ ] Automatisierte Tests für die Kernfunktionen ausführen und Ergebnisse dokumentieren.
- [ ] Vorgeschriebenes Szenario aus der Projektaufgabe vollständig durchspielen.
- [ ] Soll-/Ist-Ergebnisse und behobene Fehler im Testprotokoll festhalten.
- [ ] arc42-Dokumentation, Benutzerhandbuch und Datenstrukturbegründungen vervollständigen.
- [ ] KI-Nutzung mit Zweck, übernommenen Vorschlägen und eigener Prüfung dokumentieren.
- [ ] Reflexion erstellen.
- [ ] README um tatsächliche Installations-, Start- und Testanleitung ergänzen.
- [ ] Kurze Demo vorbereiten und Abgabeumfang kontrollieren.

## Abnahmeszenario

- [ ] Fünf Fahrzeuge annehmen: zwei Basic, zwei Standard und ein Premium mit Vorrang.
- [ ] Zehn Takte simulieren und Einfahrtsreihenfolge prüfen.
- [ ] In Takt 4 die Hochdruckstation stören und das festgelegte Verhalten prüfen.
- [ ] Ein Fahrzeug stornieren und die Stornierung per Undo zurücknehmen.
- [ ] Unbekanntes Kennzeichen abfragen und Rabatt für einen Stammkunden prüfen.
- [ ] Statistik ausgeben und mit einer Handrechnung vergleichen.

## Nachweise

| Meilenstein             | Ergebnis/Nachweis                                              |
| ----------------------- | -------------------------------------------------------------- |
| M1 – Grundlagen         | Freigegebenes Pflichtenheft, Projektgerüst und Fahrzeugannahme |
| M2 – Waschbetrieb       | Programme, Stationen und Takt-Simulation                       |
| M3 – Verwaltung         | Kundenstamm, Rabatte und Störungsbehandlung                    |
| M4 – Betriebsauswertung | Undo/Verlauf und Statistiken                                   |
| M5 – Abschluss          | Tests, Dokumentation, KI-Protokoll und Demo                    |
