---
build:
  publishResources: false
title: "PQ_LSL: der Post-Quanten-Sicherheitsknoten des HERCOSS Exxo A1"
layout: article
weight: 9
estado: "PQ_LSL v0.17.4 · auf Silizium mit 250 MHz · NIST-ACVP-Vektoren 35/35 · Prozessor mit Gitterbefehlen auf Silizium · Patentanalyse läuft · Stand 11. Dezember 2026"
hidecover: true
seotitle: "PQ_LSL: Post-Quanten-Sicherheitsknoten für Raumfahrt-Hardware, ML-KEM-1024 auf Silizium — Hercoss"
summary: "Ein Core, der die geheimen Schlüssel des Chips hütet, jeden seiner Schritte prüft und sich selbst repariert, wenn Strahlung trifft. Version 0.17.4 läuft im eigenen Labor auf Silizium mit 250 MHz: eine vollständige geschützte ML-KEM-1024-Entkapselung in 2,86 ms, 35 von 35 NIST-ACVP-Vektoren getroffen und eine Stunde mit 1,57 Millionen eingespeisten, reparierten Fehlern, keiner übersehen."
datos:
  - "Prozessor mit Gitterbefehlen auf Silizium: ML-KEM 16× in vier Tagen"
  - "ML-KEM-1024-Entkapselung auf Silizium, 250 MHz"
  - "35 / 35 NIST-ACVP-Vektoren getroffen"
  - "2,86 ms pro geschützter Entkapselung"
  - "1,57 Mio. eingespeiste Fehler in einer Stunde repariert, 0 übersehen"
  - "Neun Tage von der Idee zu den NIST-Vektoren"
  - "Patentanalyse läuft"
---

{{< stats >}}
{{< stat "16×" "schnelleres ML-KEM-1024 auf unserem eigenen Prozessor in vier Tagen, mit neuen Gitterbefehlen auf Silizium (153,4 → 9,35 ms)" >}}
{{< stat "35 / 35" "NIST-ACVP-Entkapselungsvektoren auf Silizium getroffen, 5 davon mit manipulierten Chiffraten" >}}
{{< stat "2,86 ms" "pro geschützter ML-KEM-1024-Entkapselung, gleiche Zeit bei gültiger und manipulierter Eingabe" >}}
{{< stat "1,57 Mio." "absichtlich eingespeiste Fehler in einer Stunde repariert, keiner von den Prüfungen übersehen" >}}
{{< /stats >}}

{{< aviso "Patentanalyse läuft" >}}
Diese Seite zeigt, was PQ_LSL leistet, nie wie. Die Struktur hinter seinem
Schutz ist in Patentanalyse; ihre Neuheit ist ein Kandidat, die Recherche zum
Stand der Technik steht noch aus.
{{< /aviso >}}

*Ein Core, der die geheimen Schlüssel des Chips hütet, jeden seiner Schritte
prüft und sich selbst repariert, wenn Strahlung trifft. Läuft auf Silizium,
geprüft mit den Testvektoren von NIST.*

## Was es ist

Jeder Chip, der mit der Außenwelt spricht, braucht einen Ort für seine
geheimen Schlüssel. Quantencomputer werden die heute verwendete Kryptografie
(RSA, elliptische Kurven) brechen, also müssen die Schlüssel eines Chips, der
in diesem Jahrzehnt startet, schon mit den neuen NIST-Standards geschützt sein:
**ML-KEM (FIPS 203)** für den Schlüsselaustausch und **ML-DSA (FIPS 204)** für
Signaturen.

PQ_LSL ist dieser Ort im HERCOSS Exxo A1. Es ist ein Hardware-Core, **von
Hercoss von Grund auf geschrieben,** mit drei Aufgaben, die sonst drei
getrennte Techniken brauchen:

- **Das Geheimnis verborgen halten, während es benutzt wird.** Der geheime
  Schlüssel liegt in keinem Register des Cores im Klartext vor.
- **Fehler erkennen.** Jeder Rechenschritt wird geprüft, bevor sein Ergebnis
  verwendet wird; ein Schritt, der die Prüfung nicht besteht, wird wiederholt.
- **Strahlung überstehen.** Ein von einem Teilchen gekipptes Bit wird gefunden
  und an Ort und Stelle repariert, während der Core weiterarbeitet. Ein Monitor
  unterscheidet eine gelegentliche Störung von einem Muster, das nach Angriff
  aussieht.

**In PQ_LSL erledigt eine einzige Struktur alle drei Aufgaben.** Das ist die
Idee in Patentanalyse und der Grund, warum es den Core gibt: ein
raumfahrttauglicher Chip braucht alle drei zugleich, und drei getrennte
Schutzschichten kosten Fläche, Takt und Leistung.

## Wo es steht: Version 0.17.4 auf Silizium

**Version 0.17.4 läuft im eigenen Labor, mit eigenen Methoden, auf Silizium
mit 250 MHz.**

{{< fig "pq-score.de.svg" "PQ_LSL v0.17.4 auf Silizium mit 250 MHz, 8. Dezember 2026. Fehler absichtlich von der Testlogik eingespeist." >}}

| | |
|---|---|
| Algorithmus | **ML-KEM-1024-Entkapselung**, die höchste Sicherheitsstufe von FIPS 203, vollständig im Core |
| Prüfung gegen NIST | **35 von 35 ACVP-Entkapselungsvektoren ergeben den Schlüssel von NIST**, darunter 5 mit manipulierten Chiffraten |
| Geschwindigkeit | **2,86 ms pro geschützter Entkapselung**, gleich bei gültiger und manipulierter Eingabe |
| Ausdauer | Eine Stunde Dauerbetrieb mit absichtlich eingespeisten Fehlern: **5,78 Millionen Befehle** auf beiden Cores, jedes Ergebnis zurückgelesen und geprüft |
| Selbstreparatur | **1,57 Millionen eingespeiste Fehler repariert** in dieser Stunde; **keiner übersehen** |
| Zufallszahlen | Zufallsquelle auf dem Chip mit Gesundheitstests: etwa **44 Millionen Seeds pro Core** in der Stunde, kein Alarm |
| Zweiter Algorithmus | Der ML-DSA-Arithmetik-Core läuft daneben auf demselben Board; Signieren steht auf der Roadmap |
| Verifikation | **19 von 19 Regressions-Suites**: mathematische Modelle, Unit-Testbänke, Simulation des ganzen Cores |

## Neun Tage von der Idee zu den NIST-Vektoren

Das erste Modell der Idee entstand am **30. November 2026**. Am selben Tag lief
die erste Version auf dem Board. Am **6. Dezember** schloss der Core eine
vollständige geschützte Entkapselung ab und traf die NIST-Vektoren; am
**8. Dezember** bestand Version 0.17.4 die ganze Suite erneut, mit jeder
öffentlichen Berechnung im Core.

{{< fig "pq-timeline.de.svg" "PQ_LSL-Meilensteine vom 30. November bis 8. Dezember 2026." >}}

Jede Version wird gleich abgeschlossen, bevor die nächste beginnt:
**Regression in der Simulation, 250-MHz-Build, die NIST-Vektoren auf dem
Board, ein Selbsttest und ein Stundentest.** Hier steht nichts, was nicht auf
Silizium bestanden hat, außer es heißt „Simulation“.

## Wie er in den Chip passt

Der Prozessor-Cluster erledigt alles Öffentliche. **Der Sicherheitsknoten
erledigt alles, was einen geheimen Schlüssel berührt.** Im Serienknoten
schickt der Prozessor ein Chiffrat und bekommt ein „fertig“ zurück; der
Sitzungsschlüssel geht direkt in die Chiffre, die ihn nutzt, und **läuft nie
durch Software.**

{{< fig "pq-node.de.svg" "Der Sicherheitsknoten des HERCOSS Exxo A1 auf öffentlicher Ebene: was hineingeht, was herauskommt und was nie herauskommt." >}}

## Ein Serien-Core, auf wenig Leistung ausgelegt

PQ_LSL ist geschrieben als **Core für einen Chip, der gefertigt wird,** nicht als
Labordemonstrator:

- **Jede Version wird wie ein Release abgeschlossen:** Regression in der
  Simulation, 250-MHz-Build, die NIST-Vektoren auf dem Board, ein Selbsttest und
  ein Stundentest mit absichtlich eingespeisten Fehlern. Erst wenn alles besteht,
  geht es weiter.
- **Die Serien-Netzliste steht auf der Roadmap,** ohne Testzugang und mit der
  vollen Bus-Schnittstelle des HERCOSS Exxo A1 (Versionen 0.18 bis 0.21).
- **Wenig Leistung als Entwurfsprinzip.** Eine Struktur erledigt, wofür sonst
  drei getrennte Schutzschichten nötig sind, und drei Schutzschichten kosten
  Fläche, Takt und Leistung. Die neuen Prozessorbefehle kosten etwa 3 % der Logik
  und keinen Takt. Fläche und Leistung auf einem Siliziumprozess kommen mit der
  Synthese auf der Roadmap.
- **Konstante Zeit, wo es zählt:** eine geschützte Entkapselung dauert bei
  gültiger und manipulierter Eingabe gleich 2,86 ms, und jeder neue
  Prozessorbefehl braucht gleich lang, egal welche Daten.

## Auch der Prozessor lernt Post-Quanten

Der eigene Prozessor des A1, der [RV128IMAC](/de/projects/rv128imac/),
erledigt die öffentliche Hälfte: Kapselung gegenüber anderen Parteien,
Signaturprüfung in der Bootkette, Protokollverarbeitung. **In vier Tagen
Messung auf dem Board sank seine ML-KEM-1024-Entkapselung von 153,4 ms auf 9,35 ms: sechzehnmal schneller.**

{{< fig "pq-rvprog.de.svg" "ML-KEM-1024-Entkapselungszeit auf dem RV128IMAC, sieben Messungen auf Silizium: von 153,4 ms auf 9,35 ms in vier Tagen." >}}

- Software auf Referenzniveau: 69,9 ms.
- Hashing in den Keccak-Knoten des Chips verlagert, aus einem Linux-Prozess mit
  einem Befehl aufgerufen: 28,4 ms.
- Arithmetik ohne Divisionen: 25,8 ms.
- Ein 75-MHz-Build des Prozessors: 20,7 ms.
- Neue Befehle für Gitterarithmetik: 15,1 ms.
- **Software um diese Befehle herum neu gebaut: 9,35 ms.**

Aus dieser Arbeit entstanden drei Erweiterungen des Prozessors, **alle drei
laufen auf Silizium:**

- **Neue Befehle für Gitterarithmetik.** Sie verarbeiten mehrere Koeffizienten
  eines Polynoms in einem Register. Am 10. Dezember 2026 auf Silizium validiert:
  die drei Kernschleifen von ML-KEM laufen **5,1-, 5,4- und 4,9-mal schneller,** eine ganze Entkapselung **2,2-mal schneller,**
  mit Ergebnissen gleich dem Standardcode und dem FIPS-203-Testvektor. Sie
  kosten etwa 3 % der Logik und keinen Takt, und jeder braucht gleich lang, egal
  welche Daten.
- **Ein datenunabhängiger Zeitmodus** für Multiplikation und Division, sodass
  die Dauer einer Operation nichts über ihre Operanden verrät. Am 9. Dezember
  2026 auf Silizium validiert.
- **Hashing als Dienst des Chips:** die Keccak-Engine ist eine Station, die jeder
  Kern ohne Treiber aufrufen kann.

{{< fig "pq-rvinstr.de.svg" "Die drei Kernschleifen von ML-KEM auf dem RV128IMAC bei 75 MHz, Standard- gegen neue Befehle, im selben Lauf auf Silizium gemessen." >}}

**Pro Takt leistet unser Prozessor jetzt mehr Post-Quanten-Arbeit als ein
herkömmlicher Anwendungskern.** Mit diesen Befehlen braucht er 0,70 Millionen
Takte für eine ML-KEM-1024-Entkapselung; ein ARM Cortex-A72 mit demselben
einfachen C-Code braucht 1,21 Millionen. Der A72 ist auf dem Prototyp-Board
trotzdem früher fertig, weil sein Takt dort dreizehnmal höher ist; die Zahl, die
auf das A1-Silizium übertragbar ist, ist die Taktanzahl.

{{< fig "pq-cycles.de.svg" "Takte pro ML-KEM-1024-Entkapselung, derselbe einfache C-Code: 0,70 Millionen auf dem RV128IMAC mit Gitterbefehlen, 1,21 Millionen auf einem ARM Cortex-A72." >}}

**Als Nächstes für den Prozessor.** Ein zweiter Befehlssatz deckt den Rest von
ML-KEM ab: die Byteformate, in denen Schlüssel und Chiffrate reisen,
Kompression und Dekompression und die Rauschabtastung. Damit **bleibt ein
Polynom in den Registern des Prozessors, von den Bytes, in denen es ankommt,
bis zu den Bytes, in denen es geht.** Er ist in der Simulation gegen die
Definitionen von FIPS 203 für jedes Format und jeden Wert verifiziert, mit
gleicher Ausführungszeit für jede Eingabe, und besteht die NIST-Testvektoren
über den neuen Pfad; die Messung auf dem Board folgt. Danach derselbe Ansatz für
ML-DSA, damit der A1 Post-Quanten-Signaturen in seiner Bootkette auf dem
eigenen Prozessor prüft: dieser Schritt ist entworfen, noch nicht gebaut.

{{< fig "pq-steps.de.svg" "Die Post-Quanten-Befehle des Prozessors: vier Schritte auf Silizium, drei in der Simulation verifiziert, drei für ML-DSA entworfen." >}}

## Wohin es geht: Post-Quanten als Dienst des Chips

Die Post-Quanten-Arbeit bringt die zwei teuren Hälften der neuen NIST-Standards
in Hardware: **Hashing und die Polynomarithmetik der Gitterkryptografie.** Die
Transformationen, auf die die neuen Prozessorbefehle zielen, machten 63 % einer
Entkapselung in Software aus, auf dem Board gemessen.

{{< fig "pq-system.de.svg" "Nächste Stufe: ein eigener Post-Quanten-Kern bedient Linux über den HERCOSS-Ring, isoliert von den Anwendungen, die er schützt. Im Entwurf." >}}

| Baustein | Stand |
|---|---|
| SHA-3-/SHAKE-Engine am Ring | **Auf Silizium:** 123- bis 150-mal Software auf derselben CPU, aus einem Linux-Prozess |
| Gitterbefehle und datenunabhängige Zeit | **Auf Silizium:** ML-KEM-1024-Entkapselung in 9,35 ms auf dem Prozessor |
| Byteformate, Kompression, Rauschabtastung | In der Simulation verifiziert; Board-Lauf folgt |
| Eigener Post-Quanten-Kern, der Linux über den Ring bedient | Im Entwurf; der ganze Schlüsselaustausch wird Ende zu Ende auf Silizium gemessen |
| Beide Threads des Post-Quanten-Kerns rechnen zugleich | Im Entwurf; zielt auf etwa doppelten Durchsatz pro Kern für wenig Fläche |

**Warum das zählt.** NIST hat die ersten Post-Quanten-Standards, ML-KEM
(FIPS 203) und ML-DSA (FIPS 204), im August 2024 veröffentlicht. Heute
aufgezeichnete Daten lassen sich entschlüsseln, sobald Quantencomputer reif
sind, also beginnt die Migration jetzt. Die neuen Algorithmen sind schwerer als
RSA und elliptische Kurven; **ein Kern, der sie schnell, in konstanter Zeit und
isoliert von den geschützten Anwendungen ausführt,** ist das, was Satelliten,
Netze und Edge-Geräte brauchen werden. Unser Ziel ist der schnellste RISC-V-Kern
für Post-Quanten-Kryptografie.

## Warum der A1 Post-Quanten-Sicherheit braucht

{{< fig "pq-threats.de.svg" "Die drei Bedrohungen, die ein Raumfahrtchip mit zehnjähriger Mission überstehen muss, und der eine Sicherheitsknoten, der sie gemeinsam angeht." >}}

**Heute aufgezeichnete Daten können Jahre später entschlüsselt werden,** sobald
die Mathematik hinter RSA und elliptischen Kurven Quantencomputern nachgibt.
Für ein Raumfahrzeug mit zehnjähriger Mission liegt diese Zukunft innerhalb der
Lebensdauer der Hardware. Auch klassische Angriffe kommen voran: 2026 stieg der
öffentliche Faktorisierungsrekord innerhalb weniger Wochen von 862 auf 896 Bit.
RSA-2048 ist nicht öffentlich gebrochen, und der A1 hängt nicht davon ab, wann
sich das ändert: **Er verlässt sich nirgends allein auf RSA oder elliptische
Kurven.**

Im Orbit kippt Strahlung Bits in gespeicherten Geheimnissen. Am Boden kann
jeder, der die Hardware in der Hand hat, Stromversorgung und
elektromagnetische Abstrahlung messen, um zu erfahren, was sie berechnet. Ein
Sicherheitsknoten für die Raumfahrt muss alle drei Probleme zugleich lösen.

## Standards statt einer eigenen Chiffre

**Der A1 erfindet keinen Verschlüsselungsalgorithmus.** Einer Chiffre vertraut
man, weil viele Leute jahrelang öffentlich versucht haben, sie zu brechen, und
gescheitert sind, und weil sie zertifiziert werden kann. Der A1 verwendet die
veröffentlichten NIST-Standards auf ihrer höchsten Sicherheitsstufe:

{{< fig "pq-suite.de.svg" "Die Algorithmen des A1-Sicherheitsknotens. Alles ist öffentlich und standardisiert." >}}

- **ML-KEM-1024 (FIPS 203)** für die Schlüsselvereinbarung.
- **ML-DSA-87 (FIPS 204)** für Signaturen im Betrieb.
- **SLH-DSA (FIPS 205) an der Wurzel der Bootkette.** Ein Image muss gültige
  Signaturen beider Familien tragen, sodass der Bruch einer Familie den Chip
  nicht öffnet.
- **AES-256-GCM und SHA-3** für Daten und Hashing.

**Der Beitrag von HERCOSS liegt darin, wie diese Algorithmen in Silizium
gebaut werden.**

## Wie es weitergeht

{{< fig "pq-road.de.svg" "Versionen 0.18 bis 0.22: der Weg zum Serienknoten." >}}

| Version | Inhalt |
|---|---|
| 0.18 | Ein Befehl pro Operation: der ganze Ablauf läuft im Knoten |
| 0.19 | Schlüssel-Lebenszyklus: Schlüssel im Knoten erzeugt und gehalten; Kapselung |
| 0.20 | Schlüsselport und geschützte Chiffre: der Sitzungsschlüssel erreicht nie Software |
| 0.21 | Serien-Netzliste ohne Testzugang; volle Bus-Schnittstelle |
| 0.22 | Höhere Schutzordnung, je Produktvariante wählbar (kommerziell, strahlungstolerant) |

Parallel dazu: eine unabhängige Bewertung des Schutzes (Analyse auf
Gatterebene und gemessene Traces), Synthese für einen Siliziumprozess für
Fläche und Leistung, und die Recherche zum Stand der Technik für das Patent.

## Ehrlicher Stand

- **Die Version auf dem Board ist eine Testversion:** ein Host-Prozessor steuert
  sie Schritt für Schritt und kann Fehler einspeisen. Der Serienknoten entfernt
  diesen Zugang (Versionen 0.18 bis 0.21).
- **Die Fehler in den Dauertests speist die Testlogik ein.** Der Core war noch
  nicht in einem Strahlungsstrahl.
- **Der Schutz gegen physikalische Angriffe ist eine in der Simulation
  geprüfte Entwurfseigenschaft.** Er wurde weder im Labor gemessen noch von
  Dritten bewertet.
- **Das Treffen der NIST-Vektoren ist eine Korrektheitsprüfung durch
  Hercoss.** Es ist keine Zertifizierung.
- **Der zweite Befehlssatz des Prozessors** (Byteformate, Kompression,
  Abtastung) ist nur in der Simulation verifiziert; er lief noch nicht auf dem
  Board. ML-DSA-Unterstützung im Prozessor ist ein Entwurf, keine Hardware.

## Geistiges Eigentum

Die Idee, mit der eine einzige Struktur zugleich verbirgt, prüft und
repariert, ist **in Patentanalyse**. Ihre Neuheit ist ein Kandidat; die
Recherche zum Stand der Technik steht aus. Diese Seite beschreibt Ergebnisse
und Zweck, nie den Mechanismus.

Interesse am HERCOSS Exxo A1 oder seinem Sicherheitsknoten?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
