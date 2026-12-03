# Schrödingers Waschstraße: Ist das Auto sauber, bevor man hinschaut?

Fahrzeuge kommen an, warten, belegen Stationen, geraten ins Stocken und verlassen irgendwann glänzend die Anlage.
Hinter diesem Drama steckt eine kleine Produktionslinie, und die bekommt jetzt die Mathematik, die sie verdient:
Fahrzeugfluss, Warteschlangen, Priorisierung und Auswertung.

## 1. Wasch-Schrödinger: Zustände und Übergänge

Ein Zustand \(x\) weiß alles, was der nächste Schritt braucht:
Fahrzeugpositionen, Restzeiten und Störungen.
Die Wahrscheinlichkeit jedes Zustands sammeln wir in einem Ket:

\[
|P(t)\rangle = \sum_x p(x,t)\,|x\rangle
\]

Seine Entwicklung beschreibt die Mastergleichung eines zeitkontinuierlichen Markov-Prozesses:

\[
\frac{\partial |P\rangle}{\partial t} = Q^\mathsf{T}|P\rangle
\]

\(Q\) enthält die Übergangsraten \(q(x,y)\) von \(x\) nach \(y\): außerhalb der Diagonale nichtnegativ, jede Zeile summiert sich zu null. So geht keine Wahrscheinlichkeit im Abfluss verloren. Im Waschpark-Dialekt heißt \(Q^\mathsf{T}\) ehrfürchtig \(H\).

Der ewige Waschgang ist der stationäre Zustand:

\[
H|P^{\ast}\rangle=0,\qquad \sum_x p^{\ast}(x)=1,\quad p^{\ast}(x)\ge 0
\]

Bei einem endlichen, irreduziblen Prozess gibt es genau einen davon.

## 2. Stau-Rekursion: Fertig ist nicht frei

\(D_{j,k}\) ist der Moment, in dem Fahrzeug \(j\) Station \(k\) verlässt, \(a_j\) seine Ankunft, \(\tau_{j,k}\) die Bearbeitungsdauer. Die Fahrzeuge sind nach Ankunft sortiert und nehmen dieselbe Stationsfolge ohne Zwischenpuffer.

\[
D_{j,0}=\max(a_j,\;D_{j-1,1})
\]

\[
D_{j,k}=\max(D_{j,k-1}+\tau_{j,k},\;D_{j-1,k+1}),\quad 1\le k\le n
\]

Das erste Fahrzeug hat keinen Vordermann, die letzte Station keinen Nachfolger. Alle anderen erleben **Blocking-after-Service**: blitzblank, abfahrbereit und trotzdem gefangen.

## 3. Engpassmaß, Little und die Wahrheit über Montage

\[
\rho_k=\lambda\,p_k\,\mathbb{E}[S_k]
\]

Ankunftsrate mal Besuchsanteil mal mittlere Bearbeitungszeit. Stabil läuft es bei \(\rho_k<1\). Ab eins ist die Station nicht fleißig, sondern am Ende.

**Satz von Little:**

\[
L=\lambda W
\]

Mittlere Fahrzeugzahl gleich Ankunftsrate mal mittlere Aufenthaltszeit, gemessen im stationären Betrieb zwischen denselben Systemgrenzen.

**Systemzeit** einer M/M/1-Station (Poisson-Ankünfte, exponentielle Bedienzeit, ein Platz, \(\rho<1\)), Warten und Waschen inklusive:

\[
T=\frac{\mathbb{E}[S]}{1-\rho}
\]

## 4. Gnadenformel: Premium ja, Fossilien nein

\[
P_j=B_j+c\,w_j,\qquad c>0
\]

Basisvorrang \(B_j\) plus Wartebonus. Bei begrenzten Basisprioritäten holt auch der treueste Normalkunde irgendwann jeden neu ankommenden Premium-SUV ein.

## 5. Chefgleichung: Alles soll besser werden

\[
Z=\alpha W+\beta I+\gamma U
\]

Wartezeit \(W\), Leerlauf \(I\), Unfairness \(U\), alle normiert, mit nichtnegativen Gewichten. Kleiner ist besser. Wer die Gewichte festlegt, regiert den Waschpark.

## 6. Relativ spezieller Waschvorgang:

\[
ds^2=-(1-\rho)^2dt^2+\frac{dr^2}{(1-\rho)^2},\qquad d\tau=(1-\rho)\,dt \quad (dr=0)
\]

\(d\tau\) ist die gefühlte Zeit Waschmetrik. Bei \(\rho\to1\) nähert sich die Anlage dem Ereignishorizont der Waschstraße: Außen vergeht der Feierabend, innen läuft immer noch die Vorwäsche.

\[
G_{\text{Stau}}=\kappa\,T_{\text{Auto}}
\]

Die Feldgleichung: Autos sagen der Schlange, wie sie sich krümmt. Die Schlange sagt den Autos, dass sie warten.

## 7. Maschinenraum

Eine TypeScript-Bibliothek, deterministisch und unabhängig von Angular, rechnet:

- Generator prüfen, Mastergleichung ableiten, stationären Zustand bestimmen
- Abfahrtszeiten mit Blocking-after-Service
- Auslastung, Little, Aging-Priorität, Zielfunktion und M/M/1-Systemzeit
- Waschmetrik und Feldgleichung

Ungültige Eingaben, unlösbare Systeme und instabile M/M/1-Zustände fliegen hochkant raus.
