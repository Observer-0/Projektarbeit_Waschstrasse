# Pflichtenheft: Steuerungssystem Waschstraße

| | |
|---|---|
| Projekt | Steuerungssystem Autowaschstraße (Waschpark Nordlicht GmbH) |
| Autor/in | *Name* |
| Version | 0.1 |
| Datum | *TT.MM.JJJJ* |
| Status | Entwurf / zur Freigabe |

> Hinweis: Alle kursiven Platzhalter und Hinweise in Zeilen mit `>` ersetzen bzw. löschen. Formuliere prüfbar: Wer es nicht testen kann, hat es nicht präzise genug geschrieben.

## 1. Zielbestimmung und Abgrenzung

### 1.1 Zielbeschreibung

*In 3–5 Sätzen: Was soll dein System am Ende können? Wer bedient es?*

### 1.2 Muss-Ziele (aus dem Lastenheft übernommen und konkretisiert)

*Welche der Muss-Anforderungen 1–9 setzt du wie um?*

### 1.3 Kann-Ziele (gewählt)

*Welche Kann-Anforderungen nimmst du dir vor? Wenn keine: begründen.*

### 1.4 Abgrenzung (nicht Teil des Projekts)

*Was wird bewusst nicht umgesetzt? (z. B. echte Hardwareanbindung, Online-Zahlung)*

### 1.5 Annahmen und Klärungsbedarf

*Wo ist das Lastenheft unklar? Welche Annahme triffst du? (z. B. Dauer eines Takts, Rabatthöhe, Anzahl Fahrzeuge in der Anlage)*

| Nr. | Unklarheit im Lastenheft | Getroffene Annahme |
|---|---|---|
| A1 | | |

## 2. Funktionale Anforderungen

> Jede Anforderung: eindeutige ID, ein Satz, prüfbar. Beispiel: PF-012: Das System lehnt ein Kennzeichen, das nicht im Kundenstamm vorhanden ist, mit der Meldung "Kennzeichen unbekannt" ab.

| ID | Anforderung | Bezug Lastenheft | Priorität (Muss/Kann) |
|---|---|---|---|
| PF-001 | | 3.3 Nr. 1 | Muss |
| PF-002 | | | |
| PF-003 | | | |

> Richtwert: 20–35 Anforderungen. Decke alle Muss-Punkte 1–9 ab.

## 3. Nicht-funktionale Anforderungen

| ID | Kategorie | Anforderung (messbar) |
|---|---|---|
| NF-001 | Robustheit | Fehleingaben führen zu einer Fehlermeldung, nicht zum Absturz |
| NF-002 | Wartbarkeit | |
| NF-003 | Performance | |
| NF-004 | Portabilität | Lauffähig unter Windows und Linux |
| NF-005 | Dokumentation | |

## 4. Technologieentscheidung

| Punkt | Entscheidung | Begründung |
|---|---|---|
| Programmiersprache | | |
| Version / Laufzeitumgebung | | |
| Entwicklungsumgebung | | |
| Bibliotheken / Frameworks | | |
| Versionsverwaltung | Git / GitHub | |
| Testframework (optional) | | |

## 5. Datenstrukturen

> Mindestens vier Strukturen, davon mindestens eine als Eigenbau. Pro Struktur: Wo, warum, welche Alternative, welche Laufzeit.

| Nr. | Struktur | Eigenbau? | Einsatzort im System | Warum diese Struktur? | Alternative(n) | Laufzeit (O) für wichtigste Operationen |
|---|---|---|---|---|---|---|
| D1 | Queue | | | | | enqueue: , dequeue: |
| D2 | Stack | | | | | push: , pop: |
| D3 | HashMap / Dictionary | | | | | get: , put: |
| D4 | | | | | | |

### 5.1 Datenmodell

*Welche Klassen/Entitäten gibt es (Fahrzeug, Kunde, Programm, Station, Auftrag, Aktion ...)? Welche Attribute mit Datentyp?*

| Klasse | Attribute (Typ) | Verantwortung |
|---|---|---|
| Fahrzeug | | |
| Kunde | | |
| Waschprogramm | | |
| Station | | |

## 6. Grobentwurf

### 6.1 Architektur / Modulübersicht

*Welche Module oder Klassen gibt es, wer ruft wen auf? Diagramm unter docs/img/ ablegen und hier einbinden, oder Mermaid verwenden.*

```mermaid
classDiagram
    class Fahrzeug
    class Station
    class Waschstrasse
    Waschstrasse --> Station
    Waschstrasse --> Fahrzeug
```

### 6.2 Zustandsdiagramm einer Station

*Zustände frei, belegt, gestört. Welche Ereignisse lösen welchen Übergang aus?*

```mermaid
stateDiagram-v2
    [*] --> frei
    frei --> belegt : Fahrzeug rückt ein
    belegt --> frei : Bearbeitung fertig
    belegt --> gestoert : Störung
    gestoert --> frei : Störung behoben
```

### 6.3 Ablauf eines Takts

*Schrittfolge in Stichpunkten oder als Ablaufdiagramm. In welcher Reihenfolge werden Stationen bearbeitet (von hinten nach vorn?) und warum?*

### 6.4 Störungsverhalten

*Was passiert mit dem Fahrzeug in der gestörten Station? Läuft die Anlage weiter oder hält sie an? Begründung.*

### 6.5 Bedienkonzept

*Menüpunkte bzw. Kommandos mit kurzer Beschreibung.*

| Nr. | Menüpunkt / Kommando | Wirkung |
|---|---|---|
| 1 | | |

## 7. Testkonzept

> Mindestens 10 Testfälle. Das Testszenario aus dem Arbeitsblatt (Abschnitt 5) muss abgedeckt sein. Spalte "Ist" bleibt jetzt leer und wird in der Umsetzung ausgefüllt.

| TF-ID | Bezug (PF/NF) | Vorbedingung | Eingabe / Aktion | Soll-Ergebnis | Ist-Ergebnis | OK? |
|---|---|---|---|---|---|---|
| TF-001 | PF-001 | | | | | |
| TF-002 | | | | | | |

## 8. Zeit- und Arbeitsplan

> Umsetzung: 8–12 Stunden. Plane Meilensteine mit prüfbarem Git-Stand.

| Meilenstein | Inhalt | Geplante Zeit (h) | Nachweis (Git-Tag oder Commit) |
|---|---|---|---|
| M1 | Projektgerüst, Queue und Fahrzeugannahme | | |
| M2 | Programme und Stationen, Takt-Simulation | | |
| M3 | Kundenstamm, Störungen | | |
| M4 | Undo/Verlauf, Statistik | | |
| M5 | Tests, Dokumentation, KI-Protokoll | | |

### 8.1 Risiken

| Risiko | Wahrscheinlichkeit | Gegenmaßnahme |
|---|---|---|
| Zeit reicht nicht | | |

## 9. KI-Nutzung (Planung)

*Welche KI-Tools willst du wofür einsetzen? Wofür bewusst nicht? Wie stellst du sicher, dass du den Code verstehst?*

## 10. Änderungsprotokoll (wird in der Umsetzung gepflegt)

| Datum | Änderung am Pflichtenheft | Grund |
|---|---|---|
| | | |

