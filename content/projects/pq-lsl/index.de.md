---
title: "PQ_LSL: Post-Quanten-Sicherheit für den HERCOSS Exxo A1"
layout: article
weight: 9
estado: "Version 0.13.1 läuft auf einem AMD-Versal-FPGA mit 250 MHz · die Arithmetik einer ML-KEM-1024-Entschlüsselung, bis zur Nachricht, auf geschützten Daten · Zufallsquelle auf dem Chip für die Masken · einstündige Dauertests bestanden (3. Dez. 2026) · Implementierungstechniken in Patentprüfung"
hidecover: true
seotitle: "PQ_LSL: Post-Quanten-Sicherheitsknoten für Raumfahrthardware, ML-KEM und ML-DSA — Hercoss"
summary: "Der Post-Quanten-Rechenkern des Sicherheitsknotens des HERCOSS Exxo A1, aufgebaut auf den NIST-Standards ML-KEM und ML-DSA. Jeder geheime Wert liegt in vier getrennten Lanes mit einem fehlerkorrigierenden Code, sodass eine Struktur zwei Zwecken dient: Geheimnisse schützen und Strahlungsstörungen tolerieren. Auf einem AMD-Versal-FPGA mit 250 MHz trägt er jetzt die Arithmetik einer ML-KEM-1024-Entschlüsselung von einem geschützten Geheimnis bis zur 256-Bit-Nachricht und bezieht seine Masken aus einer eigenen Zufallsquelle auf dem Chip. In jedem abgeschlossenen einstündigen Dauertest auf dem Board wurde kein einziger falscher Wert zurückgelesen."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "Läuft auf AMD-Versal-FPGA, 250 MHz"
  - "Entschlüsselungsarithmetik bis zur Nachricht, auf dem Board"
  - "256 / 256 Nachrichtenbits stimmten"
  - "Zufallsquelle auf dem Chip: 0,82 – 0,91 Bit/Sample gemessen"
  - "Keine Leckage erster Ordnung in der Simulation"
  - "4 Lanes statt 6 Datenpfade"
  - "In Patentprüfung"
---

{{< stats >}}
{{< stat "256 / 256" "Nachrichtenbits auf dem Board aus geschützten Daten gewonnen: die Arithmetik einer ML-KEM-1024-Entschlüsselung, bis zur Nachricht" >}}
{{< stat "0" "falsch zurückgelesene Daten, in jedem abgeschlossenen einstündigen Dauertest auf dem Board seit dem 30. November" >}}
{{< stat "0,82–0,91" "Bit Min-Entropie pro Rohbit aus der Zufallsquelle auf dem Chip, gemessen mit dem NIST-SP-800-90B-Werkzeug nach einem Kaltstart und nach einer Stunde Last (der Entwurf nimmt 0,5 an)" >}}
{{< stat "4 Tage" "vom ersten Lauf auf dem FPGA bis zur Entschlüsselungsarithmetik und einer Zufallsquelle auf dem Chip, jede Version eine Stunde Dauertest auf dem Board" >}}
{{< /stats >}}

{{< aviso "In Patentprüfung" >}}
Mehrere Implementierungstechniken des A1-Sicherheitsknotens befinden sich in
der Patentprüfung und werden auf dieser Seite nicht beschrieben. Die Diagramme
zeigen die Idee, nie den Mechanismus. Details folgen, sobald diese Prüfung
abgeschlossen ist.
{{< /aviso >}}

## Neu am 3. Dezember: vom geschützten Geheimnis bis zur Nachricht

**PQ_LSL trägt jetzt auf dem Board die Arithmetik einer
ML-KEM-1024-Entschlüsselung von einem geschützten Geheimnis bis zur
Nachricht.** Das Geheimnis wird nie zusammengesetzt: Es bleibt vom ersten
Produkt bis zum letzten Nachrichtenbit auf vier Lanes verteilt. Fehler unterwegs
werden erkannt: Eine beschädigte Lane wird wiederhergestellt, eine gestörte
Decodierung erkannt und wiederholt.

{{< fig "pq-chain.de.svg" "Auf dem AMD-Versal-FPGA mit 250 MHz: die Arithmetik einer ML-KEM-1024-Entschlüsselung, bis zur Nachricht, auf geschützten Daten. Takte pro Schritt, konstant." >}}

- **Acht geschützte Polynome nebeneinander, mit Summen und Produkten zwischen
  ihnen** (Version 0.10). Ein Produkt dauert 5.516 Takte (ML-KEM) und 3.340
  (ML-DSA), eine Summe 1.036 und 1.292, **immer gleich viele.**
- **Auf dem Board berechnete der ML-KEM-Core v − sᵀu für einen geschützten
  geheimen Vektor s aus vier Polynomen,** den geheimen Teil einer
  ML-KEM-1024-Entschlüsselung vor der Decodierung der Nachricht, und er stimmte
  mit einer ausgeschriebenen Referenz überein.
- **Die erste nichtlineare Operation: die Decodierung der Nachricht auf
  geschützten Daten,** mit eingebauter Konsistenzprüfung (Version 0.11.1).
  **Die 256 erzeugten Nachrichtenbits, noch in geschützter Form, stimmten mit der
  vom Test gewählten Nachricht überein.**
- **Die Nachricht verlässt die Decodierung in zwei geschützten Formen** (Version
  0.12): der für die Arithmetik und der, die eine Hashfunktion für die folgenden
  Schritte braucht.
- **Jeder geschützte Anteil wird in seinem eigenen Takt verarbeitet** (Version
  0.12.1). Eine Decodierung dauert 49.164 Takte, 0,2 ms bei 250 MHz, konstant.
  Version 0.13.1 gibt der Decodierung mehr Timing-Reserve: +0,157 ns bei
  250 MHz.

**Einstündiger Dauertest bestanden (Version 0.13.1):** 2,73 Millionen Befehle
auf dem ML-KEM-Core, 76.250 Decodierungen, davon 17.244 absichtlich gestört, von
der Prüfung erkannt und wiederholt; **keine falsch zurückgelesenen Daten.**

Das ist die Arithmetik der Entschlüsselung, bis zur Nachricht, keine
vollständige ML-KEM-Entkapselung: Das Geheimnis wird noch nicht so gezogen, wie
der Standard es vorschreibt, Geheimtexte werden nicht komprimiert, und Hashing
und Neuverschlüsselung sind nicht implementiert.

## Neu am 3. Dezember: eine Zufallsquelle auf dem Chip für die Masken

Maskierung ist nur so gut wie ihre Zufallszahlen. **Version 0.13 bringt eine
eigene Zufallsquelle auf den Chip,** aufgebaut aus Ringoszillatoren, mit den
kontinuierlichen Gesundheitstests nach NIST SP 800-90B an jedem Rohbit und einem
daraus geseedeten schnellen Generator. **Die Cores arbeiten nicht, solange die
Quelle nicht gesund ist.**

{{< fig "pq-trng.de.svg" "Versionen 0.13 und 0.13.1 auf dem AMD-Versal-FPGA: Zufallsquelle auf dem Chip mit Gesundheitstests nach SP 800-90B; 0,82 bis 0,91 Bit/Sample mit dem NIST-Werkzeug auf dem FPGA-Prototyp gemessen, nach einem Kaltstart und nach einer Stunde Last." >}}

- **0,82 bis 0,91 Bit Min-Entropie pro Rohbit,** gemessen auf dem TE0950 mit dem
  NIST-SP-800-90B-Werkzeug zur Entropiebewertung: 0,87 nach einem Kaltstart,
  sowie 0,91 (ML-KEM-Core) und 0,82 (ML-DSA-Core) direkt nach einer Stunde
  Volllast. Der Entwurf nimmt 0,5 an, selbst der niedrigste Wert lässt also
  reichlich Reserve.
- **Einstündiger Dauertest bestanden, jede Maske aus dieser Quelle** (Version
  0.13.1): **Die Quelle hat die Generatoren rund 44 Millionen Mal pro Core neu
  geseedet, ohne einen einzigen Gesundheitsalarm,** und **es wurden keine
  falschen Daten zurückgelesen.**
- **Größe (Version 0.13.1, mit Zufallsquelle):** 12.150 LUTs für den
  ML-KEM-Core, 13.996 für den ML-DSA-Core. Timing bei 250 MHz mit +0,157 ns
  Setup-Reserve erfüllt.

Nur die Gesundheitstests folgen SP 800-90B. Die Quelle ist weder validiert noch
zertifiziert, die Temperatur während der Messungen wurde weder geregelt noch
gemessen, und sie ist für Masken gedacht, nicht für Schlüssel.

## Leckagetests in der Simulation

Vor jeder Messung an Hardware wird der Entwurf in der Simulation geprüft: Die
Registeraktivität des ganzen Cores wird für ein festes und für zufällige
Geheimnisse aufgezeichnet und mit einem t-Test verglichen, wie Prüflabore es mit
gemessenen Spuren tun.

{{< fig "pq-leak.de.svg" "Test fest gegen zufällig auf der Registeraktivität des Entwurfs in der Simulation, 1.000 Spuren pro Hälfte. Keine Messung an Hardware." >}}

- **Arithmetik (Version 0.9):** größter t-Wert erster Ordnung 3,68 auf dem
  ML-KEM-Core und 3,91 auf dem ML-DSA-Core, unter der üblichen Grenze von 4,5.
  Die Kontrolle mit abgeschaltetem Schutz erreicht 9 bis 16: Der Test findet
  Leckage, wo es welche gibt.
- **Decodierung der Nachricht (Version 0.12.1), jeder Anteil in seinem eigenen
  Takt verarbeitet:** größter t-Wert erster Ordnung 2,98.

**Keine Leckage erster Ordnung in der Simulation der Registeraktivität gefunden;
keine Messung an Hardware.**

## Vier Tage auf dem Board

{{< fig "pq-progress.de.svg" "Jede Version vom 30. November bis 3. Dezember, mit 250 MHz gebaut und auf dem AMD-Versal-FPGA mit einstündigem Dauertest gelaufen." >}}

Vom ersten Lauf auf dem FPGA am 30. November bis zur Entschlüsselungsarithmetik
und der Zufallsquelle auf dem Chip am 3. Dezember **wurde jede hier gezeigte
Version mit 250 MHz gebaut, auf dem Board ausgeführt und eine Stunde im
Dauertest betrieben,** wobei jeder Befehl zurückgelesen und gegen eine Referenz
geprüft wurde.

## 1. Dezember: Version 0.7 multipliziert ein geschütztes Geheimnis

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

## 30. November: Er läuft auf dem FPGA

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
Simulation und auf dem Board identisch.** Seit Version 0.5, mit einer stärkeren
Prüfung für das ML-KEM-Modul, dauert der ML-KEM-Scrub 569 Takte, ebenfalls
unabhängig von den Daten.

### Build

- **Timing bei 250 MHz erfüllt:** +0,119 ns Setup-Reserve, +0,018 ns
  Hold-Reserve.
- **Größe (Version 0.4):** 7.900 LUTs für den ML-KEM-Core, 16.882 LUTs für den ML-DSA-Core.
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

{{< fig "pq-status.de.svg" "Jeder Teil von PQ_LSL und sein Stand am 3. Dezember 2026." >}}

## Was noch nicht gezeigt ist

HERCOSS berichtet, was gemessen ist.

- **Die Fehler wurden vom Testprogramm injiziert.** Das ist kein
  Strahlungstest; ein Strahltest wurde nicht gemacht.
- **Resistenz gegen Seitenkanalanalyse (Leistung, elektromagnetisch) ist ein
  Entwurfsziel.** In der Simulation der Registeraktivität wurde keine Leckage
  erster Ordnung gefunden; an Hardware ist noch nichts gemessen, und nichts ist
  bewiesen.
- **Die Zufallsquelle ist eine erste Version:** Nur ihre Gesundheitstests
  folgen SP 800-90B, sie ist weder validiert noch zertifiziert, die Temperatur
  während ihrer Messungen wurde weder geregelt noch gemessen, und sie liefert
  Masken, keine Schlüssel.
- **Vollständige ML-KEM- und ML-DSA-Operationen sind noch nicht
  implementiert.** Der Core trägt die Arithmetik einer ML-KEM-Entschlüsselung bis
  zur Nachricht; das Ziehen des Geheimnisses nach dem Standard, die Kompression
  der Geheimtexte, Hashing, Neuverschlüsselung, Schlüsselerzeugung, Kapselung und
  Signatur kommen noch.
- **Das ist ein FPGA-Prototyp.** Den A1-Chip selbst gibt es noch nicht in
  Silizium.
- **Ein erster Dauerlauf wurde vom Testprogramm nach 47 Minuten gestoppt,**
  wegen eines Ereignisses, das sich danach nicht identifizieren ließ. Die
  wahrscheinliche Ursache war eine falsche Erwartung im Testprogramm, später
  absichtlich auf dem Board reproduziert; der volle einstündige Lauf bestand
  danach.

## Wie es weitergeht

1. **Der Rest der ML-KEM-1024-Entkapselung:** Ziehen, Kompression sowie
   geschütztes Hashing (Keccak) mit Neuverschlüsselung, aufbauend auf der
   geschützten Arithmetik, die jetzt auf dem Board läuft.
2. **Die ML-DSA-Signatur** auf derselben geschützten Arithmetik.
3. **Formale Verifikation der Schutzaussagen** an der synthetisierten Netzliste.
4. **Seitenkanalmessungen an echter Hardware.**
5. **Integration in das Network-on-Chip des A1** als dessen Sicherheitsknoten,
   mit den RV128IMAC-Cores als Steuerungsebene.

## Geistiges Eigentum

Mehrere Implementierungstechniken des A1-Sicherheitsknotens sind **in
Patentprüfung** und werden auf dieser Seite nicht beschrieben. Details folgen,
sobald diese Prüfung abgeschlossen ist.

Interesse am HERCOSS Exxo A1 oder seinem Sicherheitsknoten?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
