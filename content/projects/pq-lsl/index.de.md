---
title: "PQ_LSL: Post-Quanten-Sicherheit für den HERCOSS Exxo A1"
layout: article
weight: 9
estado: "In Entwicklung · RTL in der Simulation verifiziert (30. Nov. 2026) · Implementierungstechniken in Patentprüfung"
hidecover: true
seotitle: "PQ_LSL: Post-Quanten-Sicherheitsknoten für Raumfahrthardware, ML-KEM und ML-DSA — Hercoss"
summary: "Ein Chip, der zehn Jahre fliegt, muss seine Schlüssel geheim halten, wenn Quantencomputer kommen, während Strahlung seine Bits kippt und am Boden jemand seine Stromversorgung misst. Der Sicherheitsknoten des HERCOSS Exxo A1 geht alle drei Probleme gemeinsam an: NIST-Post-Quanten-Standards auf höchster Sicherheitsstufe, in einer Hardwarearchitektur, in der eine einzige Redundanz gegen Strahlung und gegen Seitenkanalanalyse schützt. Vier Lanes leisten die Arbeit von sechs."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "AES-256-GCM · SHA-3"
  - "4 Lanes statt 6 Datenpfade"
  - "77.098 Testwörter, jeder Ein-Lane-Fehler repariert"
  - "Bisher nur Simulation"
  - "In Patentprüfung"
---

{{< stats >}}
{{< stat "3 Bedrohungen" "Quantencomputer, Strahlung im Orbit, Leistungs- und EM-Analyse am Boden: eine Antwort für alle drei" >}}
{{< stat "4 statt 6" "Datenpfade für Seitenkanal-Maskierung plus Strahlungskorrektur: Vier Lanes leisten die Arbeit von sechs" >}}
{{< stat "77.098" "Testwörter einzeln gegen ein Referenzmodell verglichen, in der Simulation" >}}
{{< stat "34.679" "Ein-Lane-Fehler, jeder gefunden und repariert, auch Werte, die aus dem Wertebereich gedrückt wurden" >}}
{{< /stats >}}

{{< aviso "In Patentprüfung" >}}
Mehrere Implementierungstechniken des A1-Sicherheitsknotens befinden sich in
der Patentprüfung und werden auf dieser Seite nicht beschrieben. Die Diagramme
zeigen die Idee, nie den Mechanismus. Details folgen, sobald diese Prüfung
abgeschlossen ist.
{{< /aviso >}}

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

## Eine Redundanz für zwei Bedrohungen

Sichere Chips zahlen normalerweise doppelt. Um Geheimnisse vor Leistungs- und
elektromagnetischer Analyse zu verbergen, teilen sie jeden geheimen Wert in
zufällige Anteile. Um Strahlung zu überstehen, verdreifachen sie die Logik.
Beides zusammen vervielfacht die Hardware um sechs.

{{< fig "pq-cost.de.svg" "Benötigte Datenpfade für Seitenkanal-Maskierung plus Strahlungskorrektur. Entwurfszählung; Fläche und Frequenz sind noch unbekannt." >}}

**Der A1-Sicherheitsknoten hält jeden geheimen Gitterwert als vier verwandte
Zufallswerte, jeden in seiner eigenen, physisch getrennten Lane.** Jede Lane
für sich sieht wie Rauschen aus. Zusammen bilden die vier einen
fehlerkorrigierenden Code, sodass eine von Strahlung getroffene Lane gefunden
und aus den anderen wiederhergestellt wird, **ohne dass das Geheimnis je
zusammengesetzt wird. Vier Lanes leisten die Arbeit von sechs.**

{{< fig "pq-lanes.de.svg" "Die Idee: ein geheimer Wert in vier Lanes; eine von Strahlung getroffene Lane wird aus den anderen wiederhergestellt. Wie die Lanes geprüft und wiederhergestellt werden, ist in Patentprüfung und wird nicht gezeigt." >}}

Die mathematische Grundlage, codierte Maskierung mit Reed-Solomon-Codes,
stammt aus veröffentlichter akademischer Arbeit zum Schutz von ML-KEM in
Software. **HERCOSS baut sie als Hardwarearchitektur für eine
Strahlungsumgebung**, in VHDL, als Teil seiner eigenen
[IP-Core-Familie](/de/projects/ip-core-family/). Die
[RV128IMAC](/de/projects/rv128imac/)-Cores des A1 dienen als ihre
Steuerungsebene.

## Wo es steht

Der Core heißt **PQ_LSL**. Am 30. November 2026 existiert er als RTL und ist
**nur in der Simulation verifiziert.**

{{< fig "pq-status.de.svg" "Jeder Teil von PQ_LSL und sein Stand am 30. November 2026." >}}

- **Der Lane-Code ist für beide Standardmoduli implementiert,** 3329 (ML-KEM)
  und 8380417 (ML-DSA).
- **Mehr als 77.000 Testwörter wurden einzeln mit einem Referenzmodell
  verglichen** (insgesamt 77.098). Jeder Ein-Lane-Fehler wurde gefunden und
  repariert, auch Bitkipper, die einen gespeicherten Wert aus dem Wertebereich
  drücken.
- **Ein vollständiges Polynom mit 256 Koeffizienten wird als Ganzes geprüft
  und repariert,** das Geheimnis bleibt danach intakt.
- **Fehler in zwei Lanes gleichzeitig werden erkannt und gemeldet,** statt
  falsch repariert zu werden.
- **Eine Störung in der Steuerlogik des Prüfers wird überstimmt und
  gemeldet.**
- Die Regression besteht 6 von 6 Tests; der größte Fall, q = 8380417, läuft in
  33 Sekunden durch die Simulation.

## Was noch nicht fertig ist

HERCOSS berichtet, was gemessen ist.

- **Resistenz gegen Seitenkanalanalyse ist ein Entwurfsziel** von PQ_LSL; sie
  ist weder bewiesen noch gemessen.
- **Der Core ist noch nicht synthetisiert,** Fläche und Taktfrequenz sind
  deshalb unbekannt.
- **Er lief noch nicht auf dem TE0950-Board.** Die Korrektur von
  Ein-Lane-Störungen ist in der Simulation gezeigt, nicht auf Silizium oder in
  einem Strahltest.
- **Die vollständigen ML-KEM- und ML-DSA-Operationen sind noch nicht
  implementiert;** der jetzige Core deckt Speicherung, Prüfung und Reparatur
  geheimer Werte ab.

## Wie es weitergeht

1. **Synthese für den AMD Versal VE2302,** um Fläche und Frequenz zu erhalten.
2. **Die zahlentheoretische Transformation in jeder Lane,** und daraus die
   erste vollständige ML-KEM-Operation.
3. **Ein Selbsttest auf TE0950-Silizium:** Fehler injizieren, ihre Heilung
   beobachten, stundenlang laufen lassen.
4. **Formale Verifikation der Schutzaussagen** auf der synthetisierten Netzliste.
5. **Integration in das Network-on-Chip des A1** ([NOC_512](/de/projects/noc-512/))
   als dessen Sicherheitsknoten, mit den RV128IMAC-Cores als Steuerungsebene.

## Geistiges Eigentum

Mehrere Implementierungstechniken des A1-Sicherheitsknotens sind **in
Patentprüfung** und werden auf dieser Seite nicht beschrieben. Details folgen,
sobald diese Prüfung abgeschlossen ist.

Interesse am HERCOSS Exxo A1 oder seinem Sicherheitsknoten?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
