---
title: "PQ_LSL: Post-Quanten-Sicherheit für den HERCOSS Exxo A1"
layout: article
weight: 9
estado: "Version 0.7 läuft auf einem AMD-Versal-FPGA mit 250 MHz · geschütztes Geheimnis × öffentliches Polynom auf dem Board · einstündige Dauertests bestanden (1. Dez. 2026) · Implementierungstechniken in Patentprüfung"
hidecover: true
seotitle: "PQ_LSL: Post-Quanten-Sicherheitsknoten für Raumfahrthardware, ML-KEM und ML-DSA — Hercoss"
summary: "Der Post-Quanten-Rechenkern des Sicherheitsknotens des HERCOSS Exxo A1, aufgebaut auf den NIST-Standards ML-KEM und ML-DSA. Jeder geheime Wert liegt in vier getrennten Lanes mit einem fehlerkorrigierenden Code, sodass eine Struktur zwei Zwecken dient: Geheimnisse schützen und Strahlungsstörungen tolerieren. Er läuft jetzt auf einem AMD-Versal-FPGA mit 250 MHz: In einem einstündigen Dauertest pro Core wurden über 1,7 Millionen beschädigte Lanes gefunden und wiederhergestellt, und kein einziger falscher Wert wurde zurückgelesen."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "Läuft auf AMD-Versal-FPGA, 250 MHz"
  - "5,3 Mio. Befehle, 0 falsche Daten"
  - "Konstante Zeit: Scrub 567 Takte"
  - "Geheimnis × öffentliches Polynom auf dem Board"
  - "4 Lanes statt 6 Datenpfade"
  - "In Patentprüfung"
---

{{< stats >}}
{{< stat "250 MHz" "zwei Cores in einem Bitstream auf einem AMD-Versal-FPGA, einer für ML-KEM, einer für ML-DSA" >}}
{{< stat "0" "falsch zurückgelesene Daten in 5,3 Millionen Befehlen, eine Stunde auf jedem Core" >}}
{{< stat "47.000" "Produkte aus geschütztem Geheimnis und öffentlichem Polynom pro Core in einer Stunde (Version 0.7), keine falschen Daten" >}}
{{< stat "567" "Takte pro Scrub, immer: sauber, repariert oder verweigert, auf dem Board wie in der Simulation" >}}
{{< /stats >}}

{{< aviso "In Patentprüfung" >}}
Mehrere Implementierungstechniken des A1-Sicherheitsknotens befinden sich in
der Patentprüfung und werden auf dieser Seite nicht beschrieben. Die Diagramme
zeigen die Idee, nie den Mechanismus. Details folgen, sobald diese Prüfung
abgeschlossen ist.
{{< /aviso >}}

## Neu am 1. Dezember: Version 0.7 multipliziert ein geschütztes Geheimnis

**Version 0.7 fügt die Multiplikation eines geschützten geheimen Polynoms mit
einem öffentlichen Polynom hinzu,** die Operation, die die ML-KEM-Entkapselung
und die ML-DSA-Signatur brauchen. **Auf dem Board berechnete der Core das
Produkt s·u aus einem geschützten Geheimnis s und einem öffentlichen u, und es
stimmte mit einer ausgeschriebenen Referenz überein.**

{{< fig "pq-product.de.svg" "Version 0.7 auf dem AMD-Versal-FPGA mit 250 MHz: Takte pro Produkt, Build-Größe und Timing-Reserve gegenüber Version 0.6." >}}

- **Ein Produkt dauert 5.260 Takte (ML-KEM) und 3.084 (ML-DSA), konstant.**
- **Timing bei 250 MHz mit +0,209 ns Setup-Reserve erfüllt,** mehr als bei
  Version 0.6 (+0,119 ns).
- **Größe:** 10.453 LUTs für den ML-KEM-Core, 18.253 für den ML-DSA-Core.

{{< fig "pq-v07soak.de.svg" "Einstündiger Dauertest von Version 0.7 pro Core auf dem FPGA. Fehler vom Testprogramm injiziert." >}}

**Einstündiger Dauertest auf beiden Cores bestanden:** 2,70 Millionen Befehle
pro Core, 933.000 beschädigte Lanes pro Core gefunden und wiederhergestellt,
47.000 Produkte pro Core, **keine falsch zurückgelesenen Daten.** Vollständige
ML-KEM- und ML-DSA-Operationen sind noch nicht implementiert.

## Neu am 30. November: Er läuft auf dem FPGA

**PQ_LSL läuft jetzt auf Hardware.** Ein Bitstream auf einem AMD Versal VE2302
(Trenz-TE0950-Board) enthält zwei Cores, einen für das ML-KEM-Modul
(q = 3329) und einen für das ML-DSA-Modul (q = 8380417), **beide mit 250 MHz.**
Ein Testprogramm auf dem Prozessor des Boards lädt ein geheimes Polynom, führt
Befehle aus, beschädigt gespeicherte Werte absichtlich und liest nach jedem
Befehl alle vier Lanes zurück, um sie mit der in Software berechneten
FIPS-203-/FIPS-204-Referenz zu vergleichen.

{{< fig "pq-board.de.svg" "So funktioniert der Board-Test: Das Testprogramm steuert beide Cores und prüft jedes Ergebnis gegen die FIPS-Referenz. Auf dem FPGA." >}}

Der Core kennt drei Befehle: **Scrub** (das ganze Polynom prüfen und eine
beschädigte Lane reparieren), **zahlentheoretische Transformation (NTT)
vorwärts** und **NTT invers.**

### Eine Stunde pro Core, jeder Befehl geprüft

{{< fig "pq-soak.de.svg" "Einstündiger Dauertest pro Core auf dem AMD-Versal-FPGA mit 250 MHz. Jeder Befehl zurückgelesen und geprüft. Fehler vom Testprogramm injiziert." >}}

| Einstündiger Dauertest, auf dem FPGA | ML-KEM-Core | ML-DSA-Core |
|---|---|---|
| Befehle | 2.658.170 | 2.658.031 |
| Scrubs | 1.786.995 | 1.787.519 |
| Beschädigte Lanes gefunden und wiederhergestellt | 894.561 | 893.531 |
| Transformationen gegen FIPS 203 / 204 geprüft | 871.141 | 870.478 |
| Zurückgefallene Lanes, gemeldet | 141.831 | 141.440 |
| Fehler im Steuerzustand, bemerkt | 282.232 | 282.367 |
| **Falsch zurückgelesene Daten** | **0** | **0** |

**Ergebnis: bestanden.** Die geprüften Fehlerarten:

- **Eine Lane beschädigt:** Der Core benennt die Lane und stellt sie wieder her.
- **Zwei Lanes beschädigt:** Der Core meldet es und schreibt nichts.
- **Eine Lane vor einer Transformation beschädigt,** sodass sich der Schaden
  über die ganze Lane verteilt: vom nächsten Scrub repariert.
- **Eine Kopie des Steuerzustands verfälscht:** keine Wirkung auf das
  Ergebnis, gezählt. Der Steuerzustand liegt in drei gevoteten Kopien.
- **Eine Lane während einer Transformation verzögert:** gemeldet, vom nächsten
  Scrub repariert.

### Konstante Zeit, auf dem Board wie in der Simulation

{{< fig "pq-consttime.de.svg" "Takte pro Befehl. Die Werte sind in der Simulation und auf dem Board identisch." >}}

Ein Scrub dauert **567 Takte, gleich ob die Daten sauber sind, eine Lane
repariert oder die Reparatur verweigert wird.** Auch die Transformationen
laufen in einer festen Zahl von Takten: ML-KEM-NTT vorwärts 11.660 und invers
14.220; ML-DSA-NTT vorwärts 13.324 und invers 15.884. **Die Werte sind in der
Simulation und auf dem Board identisch.**

### Build

- **Timing bei 250 MHz erfüllt:** +0,119 ns Setup-Reserve, +0,018 ns
  Hold-Reserve.
- **Größe (Version 0.6):** 7.900 LUTs für den ML-KEM-Core, 16.882 LUTs für den ML-DSA-Core.
- **11 von 11 Simulationstests** vor dem Build bestanden. Zuvor wurden in der
  Simulation mehr als 77.000 Testwörter einzeln mit einem Referenzmodell
  verglichen, jeder Ein-Lane-Fehler gefunden und repariert.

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

{{< fig "pq-cost.de.svg" "Benötigte Datenpfade für Seitenkanal-Maskierung plus Strahlungskorrektur. Entwurfszählung; die FPGA-Größen beider Cores stehen in der Fußnote." >}}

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

{{< fig "pq-status.de.svg" "Jeder Teil von PQ_LSL und sein Stand am 1. Dezember 2026." >}}

## Was noch nicht gezeigt ist

HERCOSS berichtet, was gemessen ist.

- **Die Fehler wurden vom Testprogramm injiziert.** Das ist kein
  Strahlungstest; ein Strahltest wurde nicht gemacht.
- **Resistenz gegen Seitenkanalanalyse (Leistung, elektromagnetisch) ist ein
  Entwurfsziel.** Sie ist weder gemessen noch bewiesen.
- **Die Zufallszahlen in diesem Test-Bitstream stammen aus einem einfachen
  Testgenerator,** nicht aus einer sicheren Quelle.
- **Der Core deckt Speicherung, Prüfung, Reparatur und Transformation
  geheimer Polynome ab.** Vollständige ML-KEM- und ML-DSA-Operationen
  (Schlüsselerzeugung, Kapselung, Signatur) sind noch nicht implementiert.
- **Das ist ein FPGA-Prototyp.** Den A1-Chip selbst gibt es noch nicht in
  Silizium.
- **Ein erster Dauerlauf wurde vom Testprogramm nach 47 Minuten gestoppt,**
  wegen eines Ereignisses, das sich danach nicht identifizieren ließ. Die
  wahrscheinliche Ursache war eine falsche Erwartung im Testprogramm, später
  absichtlich auf dem Board reproduziert; der volle einstündige Lauf bestand
  danach.

## Wie es weitergeht

1. **Eine stärkere Prüfung für das ML-KEM-Modul** und mehr Timing-Reserve.
2. **Erledigt, 1. Dezember: Multiplikation eines geschützten Geheimnisses mit
   einem öffentlichen Polynom** (Version 0.7). Als Nächstes: die vollständige
   ML-KEM-Entkapselung und die ML-DSA-Signatur darauf aufbauend.
3. **Geschütztes Hashing (Keccak) und eine geschützte Zufallsquelle.**
4. **Seitenkanalmessungen auf dem Board.**

## Geistiges Eigentum

Mehrere Implementierungstechniken des A1-Sicherheitsknotens sind **in
Patentprüfung** und werden auf dieser Seite nicht beschrieben. Details folgen,
sobald diese Prüfung abgeschlossen ist.

Interesse am HERCOSS Exxo A1 oder seinem Sicherheitsknoten?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
