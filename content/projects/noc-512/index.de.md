---
build:
  publishResources: false
title: "NOC_512 — das selbstheilende Network-on-Chip des Exxo A1"
layout: article
weight: 3
estado: "22. Dez. 2026, v0.71: Quality of Service auf Silizium bei vollen 250 MHz, null fehlschlagende Pfade, Stundentest mit einem dringenden Master und 0 Fehlern; +3,2 % Logik, kein Takt abgegeben · 21. Dez. 2026, v0.69.1: auf Silizium bei 250 MHz mit null fehlschlagenden Pfaden, Stundentest mit 255,0 Milliarden AXI4-Bursts und 0 Fehlern; Router-Steuerung mit dem neuen Schutz erneut formal bewiesen; Paketformat bereit für P2 · 16. Dez. 2026, v0.67: Timing bei 250 MHz mit null fehlschlagenden Pfaden; Stundentest auf Silizium, 255 Milliarden AXI4-Bursts, 0 Fehler, Firewall scharf; Router-ECC auf Silizium · Nie hängen, auf Silizium bewiesen: 36 von 36 Fällen mit blockiertem Slave in etwa 1 ms abgeschottet, kein Master wartet · eine Stunde mit allen Schutzfunktionen: ≈ 289 Milliarden AXI4-Bursts, 0 Fehler (255 MHz)"
hidecover: true
seotitle: "NOC_512 — selbstheilendes 512-Bit-AXI4-Network-on-Chip für die Raumfahrt, auf Silizium validiert — Hercoss"
summary: "Das Network-on-Chip des HERCOSS Exxo A1: 512-Bit-Daten, volles AXI4 an jedem Port, ein 5 × 5-Gitter mit einer Paketebene und einer Ebene von Stream-Lanes mit fester Latenz, gebaut, um weiterzuarbeiten, wenn Teile des Chips ausfallen. Auf Silizium, mit allen Schutzfunktionen an, trug es in einer Stunde etwa 289 Milliarden AXI4-Bursts und 161 Milliarden Stream-Pakete ohne Fehler, während einer seiner Knoten 405.476-mal getötet und wiederbelebt wurde. Jedes Mal fand das Netz seinen Umweg selbst in 150–157 Takten und verlor kein Wort. Seine Router-Steuerung ist formal bewiesen, und die Logik, die jeder AXI4-Anfrage eine Antwort gibt, was auch schiefgeht, ist jetzt auf Silizium bewiesen: jeder absichtlich blockierte Slave wurde unter voller Last in etwa 1 ms abgeschottet, und kein Master musste je warten."
datos:
  - "v0.71: Quality of Service auf Silizium bei 250 MHz, null fehlschlagende Pfade (22. Dez.)"
  - "v0.69.1: 250 MHz, null fehlschlagende Pfade (21. Dez.)"
  - "Router-Steuerung mit dem neuen Schutz erneut bewiesen"
  - "255 Mrd. AXI4-Bursts in 1 h, 0 Fehler (v0.67)"
  - "≈ 289 Mrd. AXI4-Bursts in 1 h, 0 Fehler"
  - "405.476 getötete Knoten in dieser Stunde"
  - "Heilt in 150–157 Takten, 0 Wörter verloren"
  - "Router: 4 Eigenschaften formal bewiesen"
  - "Nie hängen auf Silizium bewiesen: 36 / 36 Fälle"
  - "Timing bei 255 MHz geschlossen"
---

{{< stats >}}
{{< stat "0" "fehlschlagende Timing-Pfade bei 250 MHz für v0.71 mit aktivem Quality of Service, eine Stunde auf Silizium, 255 Milliarden AXI4-Bursts und null Fehler mit einem dringenden Master (22. Dez.)" >}}
{{< stat "−38 %" "mittlere Wartezeit eines dringenden Pakets an einem umkämpften Router-Ausgang, 6,3 auf 3,9 Takte, in der Simulation, ohne Kosten bei der Taktfrequenz (22. Dez.)" >}}
{{< stat "180,7 Mio." "Takte mit einer verfälschten Kopie des Steuerzustands überstanden, 0 Fehler" >}}
{{< stat "36 / 36" "Slaves auf Silizium absichtlich blockiert, jeder in etwa 1 ms abgeschottet, während alle Master weiterliefen" >}}
{{< stat "≈ 289 Mrd." "AXI4-Bursts in einer Stunde auf Silizium mit allen Schutzfunktionen, null Fehler" >}}
{{< stat "405.476" "Mal wurde in derselben Stunde ein Knoten getötet und wiederbelebt" >}}
{{< stat "0" "Wörter beim Heilen verloren: jede Heilung in 150–157 Takten, vom Netz selbst gefunden" >}}
{{< stat "4 / 4" "Eigenschaften der Router-Steuerung formal bewiesen, ohne Tiefenbegrenzung" >}}
{{< /stats >}}

{{< aviso "Patentprüfung läuft" >}}
Diese Seite berichtet, was NOC_512 leistet. Wie seine Schutz-, Routensuch- und
Selbstheilungsmechanismen funktionieren, wird nicht veröffentlicht, solange
eine Patentprüfung läuft.
{{< /aviso >}}

## Die Kurzfassung

Jeder große Chip ist eine Stadt aus Blöcken: Prozessorcluster, Ethernet, PCIe,
KI-Einheiten, Funkwandler, Speicher. Das Network-on-Chip ist ihr Straßennetz.
**Wird eine Straße gesperrt, steht die Stadt still.**

**NOC_512** ist das Network-on-Chip des
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/): **512-Bit-Daten, volles AXI4
an jedem Port** und ein 5 × 5-Gitter, das CPU-Cluster, FPGA-Fabric, PCIe Gen5,
Terabit-Ethernet, KI-Arrays, Wandler und Speicher verbindet. Es hat zwei
Ebenen: eine **Paketebene** für AXI4-Transaktionen und eine **Schaltkreisebene**
mit Stream-Lanes fester Latenz. Jede Schicht ist darauf gebaut, weiterzuarbeiten,
wenn Teile des Chips ausfallen: **End-to-End-ECC, dreifacher Steuerzustand,
Streams über disjunkte Pfade, automatisches Umleiten und eine Routensuche, die
das Netz selbst in Hardware erledigt, ohne Tabelle und ohne Software.**

Es läuft heute auf echtem Silizium und hat stundenlange Tests mit
Fehlerinjektion ohne einen Fehler bestanden. Seit dem 22. Dezember gibt es außerdem dringendem Verkehr in jedem Router Vorrang, auf Silizium, beim vollen Takt.

## Update, 22. Dezember: Quality of Service auf Silizium {#qos}

**NOC_512 v0.71 bringt den ersten Systemdienst, Quality of Service, bei vollen
250 MHz auf Silizium:** null fehlschlagende Pfade, die ganze Testbatterie
bestanden, und ein Stundentest mit einem als dringend markierten Master endete
mit **null Fehlern.**

Mit Quality of Service kann die Software den Verkehr jedes Masters zur Laufzeit
als dringend markieren. **Dringende Pakete fahren in jedem Router vor normalen,
und normaler Verkehr behält einen garantierten Anteil, sodass
Massentransfers nicht verhungern können.** Für den Exxo A1 heißt das: Wandler,
Ethernet und PCIe halten ihr Timing, während Massentransfers mit voller Rate
laufen.

{{< fig "noc-qos22.de.svg" "Quality of Service in jedem Router: Dringendes fährt zuerst, Normales behält einen garantierten Anteil. Unten: dringende Pakete warten an einem umkämpften Router-Ausgang 38 % kürzer (Simulation), ohne Kosten bei der Taktfrequenz. Darstellung des Ergebnisses, nicht der Methode." >}}

| Gemessen | Ergebnis |
|---|---|
| Timing bei 250 MHz | Geschlossen mit **null fehlschlagenden Pfaden**, schlechtester Slack +0,004 ns (+0,006 ns vor dem Dienst): **keine Taktfrequenz abgegeben** |
| Fläche | **+3,2 % Logik** und +1,5 % Flipflops im gesamten Testdesign |
| Stundentest mit einem dringenden Master | **21,25 Milliarden Batches, 255,0 Milliarden AXI4-Bursts,** 158,3 Milliarden und 118,7 Milliarden Stream-Pakete, **0 Fehler,** Firewall an jedem Port scharf, Speicherfehlerzähler der Router bei null |
| Frühere Tests wiederholt | Firewall, Dreifachredundanz, ECC, Verbindungsschutz, Never-Hang und Umleitung **bestehen alle erneut** |
| Wartezeit eines dringenden Pakets an einem umkämpften Router-Ausgang (Simulation) | Mittel **6,3 → 3,9 Takte**, schlimmster Fall **11 → 6 Takte** |
| Priorität auf dem Silizium-Testgitter | Der dringende Master war 0,4–0,5 % früher fertig, die anderen 0,2 % später, null Fehler |

**Warum die Prioritätszahl auf Silizium klein ist:** das 2 × 2-Testgitter hat
kaum Konkurrenz, also gibt es für die Priorität wenig zu gewinnen. Es zeigt,
dass der Dienst funktioniert und nichts stört. Den Latenzgewinn unter starker
Konkurrenz auf Silizium zu messen ist der nächste Schritt.

{{< fig "noc-qoscost22.de.svg" "Was Quality of Service kostete, warum die gewählte Variante den vollen Takt hält, und was das kleine Silizium-Testgitter zeigt." >}}

**Zwei Varianten des Dienstes wurden gebaut und gemessen.** Die strengere sparte
dringenden Paketen weniger als einen Takt pro Hop, verfehlte aber 250 MHz um
0,5 ns, etwa 11 % des Takts des ganzen Netzes. Die gewählte Variante kostet
keine Frequenz; die strengere bleibt als Build-Option verfügbar.

{{< fig "noc-v071.de.svg" "Vier Releases beim gleichen 250-MHz-Takt, mit gleichem Verkehr und jedes Mal null Fehlern, auf FPGA-Silizium im eigenen Labor." >}}

**Vier Releases, gleicher Takt, gleicher Verkehr bis auf die letzte gezeigte
Stelle, jedes Mal null Fehler:** kein Schutz, keine Vorbereitung für P2 und
jetzt auch nicht der erste Systemdienst hat Durchsatz gekostet.

## Update, 21. Dezember: v0.69.1 auf Silizium, Beweise erneuert {#v0691}

**NOC_512 v0.69.1 schließt das Timing bei 250 MHz mit null fehlschlagenden
Pfaden, besteht einen vollen Stundentest auf FPGA-Silizium mit null Fehlern, und
die Router-Steuerung ist mit dem neuen Schutz erneut formal bewiesen.** Das
Release trägt das Paketformat für die kommenden Systemdienste und hat exakt
denselben Verkehr bewegt wie die beiden Releases davor.

{{< fig "noc-v0691.de.svg" "Drei Releases beim gleichen 250-MHz-Takt, mit gleichem Verkehr und jedes Mal null Fehlern, auf FPGA-Silizium im eigenen Labor. Unten: eine strukturelle Änderung brachte das breitere Paket von 352 fehlschlagenden Pfaden auf null." >}}

| Schritt | Ergebnis |
|---|---|
| Router-Beweise erneuert | Die vier Steuerungseigenschaften des Routers (Credits, Credit-Rückgabe, Paketform, kein Flit aus dem Nichts) sind **erneut ohne Grenze der Taktzahl bewiesen**, jetzt auf dem Router mit fehlerkorrigiertem Routing-Zustand, Hintergrund-Scrubbing und Routen-Prefetch. Auch ein begrenzter Check von 16 Takten ab Reset wurde bestanden, nach 55 Stunden Solverzeit |
| Paketformat bereit für P2 | Der Header wuchs um **14 Bit** für die kommenden Systemdienste, innerhalb der bestehenden Header-Fehlerkorrektur: **keine neuen Prüfbits, kein altes Feld geändert.** Der Flit hat jetzt 808 Bit |
| v0.69.1 auf Silizium bei 250 MHz | Timing geschlossen mit **null fehlschlagenden Pfaden** (schlechtester Slack +0,006 ns). Volle Board-Testbatterie bestanden; Stundentest: **21,25 Milliarden Batches, 255,0 Milliarden AXI4-Bursts, null Fehler,** Firewall an jedem Port scharf, Speicherfehlerzähler der Router bei null |

{{< fig "noc-flit21.de.svg" "Das Paket wuchs um 14 Bit für die Systemdienste von P2, innerhalb der bestehenden Header-Fehlerkorrektur." >}}

Das breitere Paket kostete zunächst Timing: 352 fehlschlagende Pfade. Die
Pfadkarte zeigte auf eine Kette in der Ordnungslogik der Netzwerkschnittstellen;
**eine strukturelle Änderung entfernte sie und mit ihr alle 352 fehlschlagenden
Pfade,** bei taktgenau identischem Verhalten.

| Release | Flit | Schlechtester Slack bei 250 MHz | Fehlschlagende Pfade | Stundentest |
|---|---|---|---|---|
| v0.62.2 | 794 Bit | −0,010 ns | 45 | 21,25 Milliarden Batches, 0 Fehler |
| v0.67 | 794 Bit | 0,000 ns | 0 | 21,25 Milliarden Batches, 0 Fehler |
| **v0.69.1** | **808 Bit** | **+0,006 ns** | **0** | **21,25 Milliarden Batches, 0 Fehler** |

**Drei Releases, gleicher Takt, gleicher Verkehr bis auf die letzte gezeigte
Stelle, jedes Mal null Fehler:** kein Schutz und keine Vorbereitung für P2 hat
bisher Durchsatz gekostet.

{{< fig "noc-proof21.de.svg" "Die vier Steuerungseigenschaften des Routers, erneut formal bewiesen ohne Grenze der Taktzahl, auf dem geschützten Router." >}}

## Neu am 16. Dezember: v0.67, jeder Router schützt jetzt seinen eigenen Speicher {#v067}

**NOC_512 v0.67 schließt das Timing bei 250 MHz mit null fehlschlagenden
Pfaden und besteht einen vollen Stundentest auf Silizium mit null Fehlern.**
Die Version bringt fehlerkorrigierenden Speicher in jedem Router mit
Hintergrund-Scrubbing, einen optionalen vollen Dreifach-Redundanzmodus und
einen schnelleren Entscheidungspfad in jeder Netzwerkschnittstelle. Sie kostet
**etwa 1 % mehr Logik und keinen einzigen Takt Durchsatz:** der Test bewegte
denselben Verkehr wie die Vorversion beim selben Takt. Die Hardware-Firewall
war die ganze Zeit an jedem Port scharf.

{{< fig "noc-v067.de.svg" "NOC_512 v0.67 auf FPGA-Silizium im eigenen Labor: ein 2 × 2 Selbsttest-Mesh mit vier AXI4-Mastern, vier Speichern, drei Streams und scharfer Firewall." >}}

Jeder Board-Test der Version bestand:

{{< fig "noc-tests67.de.svg" "Die neun Board-Tests von v0.67, alle auf FPGA-Silizium bestanden." >}}

| Test | Was er tut | Ergebnis |
|---|---|---|
| Stundentest | Alle Master und Streams unter Volllast für 3.600 s | **255,0 Milliarden AXI4-Bursts,** 158,3 und 118,7 Milliarden Stream-Pakete, **0 Fehler** |
| Dreifache Redundanz | Eine Kopie des Steuerzustands in jedem Takt verfälscht | **180,7 Millionen Takte mit falscher Kopie, 0 Fehler** |
| ECC | Ein- und Zwei-Bit-Fehler in Flits eingespeist | **10,5 Millionen Flits korrigiert,** jeder Doppelfehler erkannt |
| Hängt nie | Slaves auf drei Arten blockiert, Reads still verloren | 12 Hängefälle und 4 verlorene Reads: **jede Anfrage beantwortet, kein Master hat gewartet** |
| Umleitung | Ein Pfad unter Verkehr getrennt, dann repariert | Verkehr auf eine Ersatzroute und zurück, **kein Wort verloren** |
| Firewall | Zugriffskontrolle unter Zufallsverkehr | **Auf Silizium validiert:** 200.000 zufällige Anfragen wie konfiguriert beantwortet, kein verweigerter Schreibzugriff erreichte den Speicher |
| Router-Speicher | Fehlerzähler des neuen Router-ECC nach dem Test | **0** |

### Timing-Schluss aus Daten

Der neue Schutz kostete zuerst Timing: das Design verfehlte 250 MHz um bis zu
0,207 ns. Statt zu raten, wurde jeder Build Pfad für Pfad mit einem eigenen
Werkzeug kartiert, das genau zeigte, wohin jede Änderung den Engpass
verschoben hatte. **Zwei Versionen später wurden aus 1.417 fehlschlagenden
Pfaden null.**

{{< fig "noc-endpoints67.de.svg" "Von 1.417 fehlschlagenden Pfaden auf null in zwei Versionen, bei 250 MHz." >}}

Drei strukturelle Änderungen schafften es, und jede wurde vor dem Gang auf
Silizium Takt für Takt in der Simulation gegen die Vorversion geprüft, mit
identischen Ergebnissen in jeder Regression. Die ungeschützte Paketebene lief
auf demselben Silizium mit bis zu 375 MHz; das voll gehärtete Netz läuft auf
dieser sparsamen FPGA-Geschwindigkeitsklasse mit 250 MHz.

### 25 Blöcke, ein Netz

Jeder Block des A1 spricht über NOC_512: die 16 RV128IMAC-Kerne, die
FPGA-Fabric, drei PCIe-Gen5-x16-Ports, 1,6-Tb/s- und 400-Gb/s-Ethernet, das
KI-Array, die Wandler und RF, der externe Speicher und der Boot- und
Krypto-Knoten.

{{< fig "noc-floor67.de.svg" "25 Blöcke, ein Netz: der Exxo-A1-Grundriss auf NOC_512. Das volle 5 × 5 Mesh läuft in der Simulation." >}}

Zwei Ebenen laufen nebeneinander auf demselben Mesh. Die **Paketebene** trägt
vollständige AXI4-Transaktionen zwischen jedem Master und jedem Slave, mit
Ende-zu-Ende-ECC auf jedem Flit; bei 250 MHz bewegt ein 512-Bit-Link **128 Gb/s
in jede Richtung.** Die **Stream-Ebene** trägt Spuren mit Leitungsrate für
Ethernet, PCIe, Wandler und KI, im Betrieb umkonfigurierbar und über disjunkte
Pfade geschützt: **57 Spuren, 7,73 Tb/s Nutzdaten** im A1-Plan.

### Serienfunktionen heute

| Funktion | Was sie dem Chip gibt | Status |
|---|---|---|
| Volles AXI4, 512-Bit-Daten, 64-Bit-Adressen | Jeder Master zu jedem Slave, Bursts bis 256 Beats | Silizium |
| Reihenfolge pro ID in jeder Netzwerkschnittstelle | Transaktionen mit einer ID überholen sich nie | Silizium |
| Ende-zu-Ende-ECC auf Header und Daten | Ein-Bit-Fehler korrigiert, Zwei-Bit-Fehler erkannt | Silizium |
| ECC auf dem Routing-Zustand jedes Routers, mit Scrubbing | Störungen in gespeicherten Routen im Hintergrund gefunden und korrigiert | **Silizium (v0.67)** |
| Dreifach redundanter Steuerzustand | Arbeitet mit einer verfälschten Kopie weiter | Silizium |
| Volle Dreifach-Redundanz pro Blockfamilie | Auch Voter und Logik verdreifacht, pro Familie wählbar | Simulation |
| Hängt nie | Fehlende Knoten, Timeouts, Quarantäne, blockierte Slaves abgeschottet | Silizium |
| Hardware-Firewall | Zugriffskontrolle zwischen Sicherheitsdomänen, geschlossener Start | **Auf Silizium validiert** |
| Quality of Service | Dringender Verkehr fährt in jedem Router zuerst, normaler Verkehr verhungert nie, Priorität pro Master zur Laufzeit per Software gesetzt | **Silizium (v0.71)** |
| Leitungsvermittelte Stream-Ebene, über disjunkte Pfade geschützt | Spuren mit Leitungsrate; toter Pfad oder gekippte Bits kosten kein Datenwort | Silizium |
| Automatische Umleitung und Routensuche in Hardware | Neue Route in etwa 150 Takten, wenn ein Knoten stirbt, ohne Software | Silizium |
| Steuereigenschaften des Routers | Credits, Credit-Rückgabe, Paketform, kein Flit aus dem Nichts | **Formal bewiesen (unbeschränkt)** |
| Volles 5 × 5 A1-Mesh | Alle 25 Blöcke, Knotenausfall-Kampagnen | Simulation: ein toter Knoten, kein Wort verloren |

### Als Nächstes: P2, die Systemdienste

Mit Transport, Schutz und Sicherheit an ihrem Platz fügt Phase P2 die Dienste
hinzu, die NOC_512 zum Nervensystem des Chips machen statt nur zu seiner
Verdrahtung.

{{< fig "noc-p2.de.svg" "Phase P2: die vier Systemdienste, die als Nächstes kommen." >}}

Jeder Dienst wird nach demselben Standard gebaut wie der Rest des Netzes: beim
Build zuschaltbar, Takt für Takt gegen die Vorversion verifiziert und auf
Silizium validiert. Der erste Dienst, **Quality of Service, ist seit v0.71 auf Silizium** mit seinen Prioritätsklassen, die Bandbreitenregelung folgt; das Paketformat trägt bereits die Felder, die die anderen drei brauchen, und seit dem 21. Dezember decken die Router-Beweise den neuen Schutz des Routing-Zustands ab.

## Neu am 9. Dezember: ein Master wartet nie, auf Silizium bewiesen

Eine Serien-Verbindungsstruktur muss **jede Anfrage beantworten, was auch
schiefgeht.** Am 9. Dezember hat NOC_512 das auf dem Board bewiesen. Der
Speicher hinter jedem der vier Knoten wurde absichtlich auf drei verschiedene
Arten blockiert, einer nach dem anderen, während vier AXI4-Master und drei
Streams mit voller Rate liefen, und danach zurückgeholt. **36 Fälle, 36
bestanden.**

{{< fig "noc-hang36.de.svg" "Jeder Slave auf Silizium bei 255 MHz unter voller Last auf drei Arten blockiert: in etwa 1 ms abgeschottet, kein Master wartet, kein Fehler nach der Rückkehr." >}}

| Lauf | Fälle | Abgeschottet nach | Wartende Master | Fehler nach Rückkehr | Verlorene Stream-Wörter |
|---|---|---|---|---|---|
| Last-Seed 1 | 12 | 0,97–1,02 ms | **0** | **0** | **0** von 378 Mio. Paketen |
| Last-Seed 77 | 12 | 0,97–1,03 ms | **0** | **0** | **0** von 378 Mio. Paketen |
| Last ohne Pausen | 12 | 0,99–1,02 ms | **0** | **0** | **0** von 496 Mio. Paketen |

Das Zeitlimit der Slave-Einheit liegt in diesem Build bei 1,03 ms; der
Chip-Integrator wählt es. Derselbe Build schließt das Timing bei **255 MHz mit
+0,044 ns Reserve** und besteht auch alle früheren Board-Tests.

### Der Weg zurück zur Normalität

Das Schwierige an einem fehlertoleranten Design ist nicht der Fehler, sondern
**der Weg zurück.** Der Board-Test wurde zuerst als Simulation geschrieben. Im
ersten Lauf tat das Netz genau das Richtige, solange der Slave hing, und
zeigte dann Hunderte Fehler, als der Slave zurückkam: die Abschottung wurde
mitten in einem Paket aufgehoben. Die Freigabe wurde neu entworfen, sodass sie
auf eine Paketgrenze wartet und vorher die Netzseite des Ports leert. Die
Simulation bestand mit vier verschiedenen Einstellungen, und **das Board
bestand danach 36 von 36 Fällen im ersten Versuch.**

## Eine Stunde, alle Schutzfunktionen an, null Fehler (8. Dezember)

Der neueste Build trägt **alle Schutzfunktionen gleichzeitig, dazu die
AXI4-Reihenfolge, die Routensuche in Hardware und die neue Nie-hängen-Logik**,
und schließt das Timing weiterhin bei **255 MHz**, demselben Takt wie vor
dieser Logik. Auf dem Board lief er eine Stunde unter voller Last, während einer
seiner Stream-Switches zufällig getötet und wiederbelebt wurde, von direkt
hintereinander bis 20 ms Abstand.

{{< fig "noc-soak6.de.svg" "Eine Stunde auf Silizium mit allen Schutzfunktionen, 255 MHz, eigenes Board. Der neueste Build." >}}

| In dieser Stunde, auf Silizium | |
|---|---|
| AXI4-Bursts | **≈ 289 Milliarden, null Fehler** (24,08 Milliarden Testpakete × 12 Bursts; dieselbe Stunde vor der Nie-hängen-Logik ergab ≈ 294 Milliarden) |
| Stream-Pakete | **161 Milliarden, null Fehler** |
| Knoten getötet und wiederbelebt | **405.476-mal** |
| Zeit bis zur Heilung, jedes Mal | **150–157 Takte (0,59–0,62 µs)**, im Mittel 150,8 Takte, den Umweg findet das Netz selbst |
| Beim Heilen verlorene Wörter | **0**: Inzwischen baut der Wächter jedes Wort neu auf |

### Der neueste Build, Test für Test

Board: unserem FPGA-Prototyp im eigenen Labor. Der Selbsttest ist ein
2 × 2-Netz mit vier AXI4-Mastern, drei Stream-Verbindungen und einem
geschützten Stream über zwei disjunkte Pfade, gesteuert von einem
Linux-Werkzeug auf dem Board.

| Was dem Chip angetan wird | Ergebnis auf Silizium |
|---|---|
| Eine Anfrage an einen nicht vorhandenen Knoten; dann jeder Slave unter voller Last auf drei Arten blockiert und zurückgeholt | **DECERR für den fehlenden Knoten; 36 von 36 Fällen bestanden** |
| Volle AXI4-Last auf vier Mastern und drei Streams | **96 Millionen Bursts, 0 Fehler** |
| Ein-Bit-Fehler auf den Dateneinheiten, dann Zwei-Bit-Fehler | **10,5 Millionen korrigiert; jeder Doppelfehler erkannt** |
| Eine von drei Kopien des Steuerzustands in jedem Takt falsch | **163 Millionen Takte mit falscher Kopie, 48 Millionen Bursts, 0 Fehler**; mit einem zweiten Verkehrs-Seed wiederholt |
| Ein Pfad tot, dann gekippte Bits, dann Wörter im Empfänger beschädigt | **191 Millionen Wörter neu aufgebaut, 0 verloren.** Mit totem Pfad *und* gekippten Bits gehen Wörter verloren, und **jedes wird gezählt** |
| Ein Stream-Switch unter Last getötet | Lane nach 150 Takten zurück, vom Netz gefunden, danach alles zurückgegeben, **0 Wörter verloren** |
| Der Switch eine Stunde lang zufällig getötet und wiederbelebt | **405.476 Ausfälle, jede Heilung 150–157 Takte, 0 Wörter verloren, 0 AXI4-Fehler** |

## Ein Master wartet nie vergeblich

Eine Serien-Verbindungsstruktur muss **jeder Anfrage eine Antwort geben, was
auch schiefgeht.** NOC_512 tut das, in beiden Bridges, und hält dabei die
AXI4-Reihenfolge pro ID ein.

{{< fig "noc-neverhang.de.svg" "Jede AXI4-Anfrage bekommt genau eine Antwort, in AXI4-Reihenfolge, auch wenn ein Knoten, ein Slave oder eine Adresse falsch ist. Auf Silizium bei 255 MHz bewiesen; das Zeitlimit pro Transaktion in der Simulation." >}}

| Situation | Was NOC_512 tut | Gemessen |
|---|---|---|
| Adresse ohne Knoten | Die Master-Einheit antwortet selbst mit DECERR, mit der richtigen Zahl an Beats | **Silizium:** DECERR beim Lesen und beim Schreiben |
| Gleiche AXI4-ID an zwei verschiedene Knoten | Die zweite wartet auf die erste: die AXI4-Reihenfolge bleibt | Simulation: **16 Reihenfolgefehler ohne, 0 mit** |
| Ein Slave nimmt keine Anfragen mehr an | Seine Slave-Einheit schottet ihn ab und beantwortet jede Anfrage mit einem Fehler | **Silizium:** abgeschottet nach 0,97–1,03 ms |
| Ein Slave stoppt mitten in einem Lese-Burst | Seine Slave-Einheit schließt das Paket; die Master-Einheit vervollständigt den Burst mit Fehler-Beats | **Silizium:** abgeschottet nach 0,97–1,02 ms |
| Ein Slave nimmt Anfragen an und antwortet nie | Der Knoten geht in Quarantäne: offene Anfragen mit Fehler beantwortet, späte Antworten verworfen, neue sofort beantwortet | **Silizium:** Quarantäne in jedem Fall; nächste Anfrage in **7 Takten** beantwortet (Simulation) |
| Ein Slave verliert eine Transaktion und beantwortet die anderen weiter | Jede Transaktion hat ihr eigenes Zeitlimit; die verlorene bekommt ihren Fehler | Simulation: Fehler nach **259 Takten**, Limit 256; Board-Build läuft |
| Der Slave ist repariert | Sein Besitzer setzt ihn zurück und fordert ihn an; das Netz lässt ihn an einer Paketgrenze wieder herein | **Silizium:** null Fehler nach jeder der 36 Rückkehren |

**Was auf Silizium bewiesen ist und was noch nicht:** Fehlerantworten,
Abschottung und Quarantäne sind auf Silizium bei 255 MHz bewiesen. Das
Zeitlimit pro Transaktion ist in der Simulation bewiesen, sein Board-Build
läuft.

## Formal bewiesen, nicht nur getestet

Ein Test zeigt, was in den Fällen passiert, die man ausprobiert. **Ein formaler
Beweis deckt jeden Fall ab.** Wir sagen *formal bewiesen* nur, wo der Beweis
keine Tiefenbegrenzung hat, und sonst *formal verifiziert bis N Takte*.

| Block | Eigenschaft | Ergebnis |
|---|---|---|
| Paket-Router | Sendet nie ohne Credit; gibt nie mehr Credit zurück, als Flits angenommen wurden; Pakete verlassen ihn ganz und nie verschachtelt; sendet nie mehr Flits, als er hält | **Formal bewiesen, ohne Tiefenbegrenzung.** Alle vier zusammen in **77 Sekunden** neu bewiesen. Am 21. Dezember erneut bewiesen, auf dem Router mit fehlerkorrigiertem Routing-Zustand, Hintergrund-Scrubbing und Routen-Prefetch; ein begrenzter Check von 16 Takten ab Reset nach 55 Stunden Solverzeit bestanden |
| 2 × 2-Stream-Gitter | Keine Schaltkreisschleifen, keine Lieferung an den falschen Schaltkreis, jede Lane kehrt heim | Formal verifiziert bis 20 und 44 Takte |
| Routensuche in Hardware | Korrektes Verhalten der Suchlogik eines Knotens | Formal verifiziert bis 32 Takte |
| Ihre dreifache Version | Eine ganze Scheibe beliebig zerstört: weiterhin korrekt | Formal verifiziert bis 16 Takte |

{{< detalle "Umfang des Router-Beweises" >}}
Ein Router, mit Nachbarn, die dem Credit-Protokoll folgen. Die Nutzlast ist im
Beweis auf 4 Bit reduziert; das deckt die vollen 512 Bit ab, weil der Router die
Nutzlast nie liest. Dieser letzte Schritt ist ein Designargument, kein
Werkzeugergebnis.
{{< /detalle >}}

## Jede Schutzstufe, auf Silizium gemessen

Jede Schutzfunktion kam einzeln hinzu, ging aufs Board und **lief eine Stunde
unter Volllast**, bevor die nächste dazukam. **Jede Stufe: null Fehler.**

{{< fig "noc-protclock.de.svg" "Auf Silizium bewiesener Takt jeder Schutzstufe, von 375 MHz ungeschützt bis 255 MHz mit allen Schutzfunktionen. Je eine Stunde, null Fehler." >}}

| Konfiguration | Takt | AXI4-Bursts in der Stunde |
|---|---|---|
| Ungeschützt | 375 MHz | 491.570 Millionen |
| + End-to-End-ECC | 375 MHz | 437.630 Millionen |
| + dreifacher Router- und Link-Zustand | 300 MHz | 350.107 Millionen |
| + dreifache Brücken und Stream-Konfiguration | 285 MHz | 332.598 Millionen |
| + Schaltkreis-Wächter über disjunkte Pfade | 275 MHz | 320.931 Millionen |
| + geschützte FIFOs, dreifache Brückenspeicher | 275 MHz | 320.928 Millionen |
| + automatisches Umleiten mit Probe-Rückkehr | 265 MHz | 309.260 Millionen |
| 794-Bit-Dateneinheit für den 5 × 5-Chip | 265 MHz | 309.261 Millionen |
| + Routensuche in Hardware, AXI4-Reihenfolge | 255 MHz | ≈ 294.000 Millionen, mit 405.478 getöteten Knoten |
| **+ nie hängen: Fehlerantworten, Timeouts, Quarantäne** | **255 MHz** | **≈ 289.000 Millionen, mit 405.476 getöteten Knoten** |

**Schutz kostet auf einem FPGA Takt. Jeder Schritt wurde gemessen, nicht
geschätzt, und keiner kostete einen einzigen Fehler.** Im A1-Chip ist diese
Logik eigenes Silizium, kein FPGA-Fabric.

{{< detalle "Was bedeuten die FPGA-Taktwerte für den Chip?" >}}
Sie sind auf einem FPGA gemessen, nicht auf dem Exxo A1. Der Takt des Chips
hängt vom Fertigungsknoten ab; der A1 zielt auf etwa 1,5 GHz für das Netz. Auf
dem FPGA bräuchten 1,6 Tbit/s über eine einzige 512-Bit-Verbindung 3,1 GHz,
deshalb wird Massenverkehr auf mehrere Stream-Verbindungen parallel verteilt.
{{< /detalle >}}

{{< fig "noc-why.svg" "Benötigter Takt für 1,6 Tbit/s auf einer 512-Bit-Verbindung, gegenüber den auf dem FPGA gemessenen Obergrenzen." >}}

## Die Ingenieursgeschichte dieser Woche: von −2,6 ns auf +0,066 ns

Die AXI4-Reihenfolge ließ den 255-MHz-Build **das Timing um 2,6 ns verfehlen.**
Fünf Builds später schließt er mit Reserve: Die Reihenfolgeentscheidung wanderte
in Register, die Suche wurde gepipelinet, die Empfängerzähler ebenfalls, und
zuletzt kam die 544-Bit-Integritätsprüfung des Stream-Empfängers durch eine
algebraische Vorausberechnung aus ihrer kritischen Schleife, **für jeden Fall
gegen die volle Berechnung geprüft.**

{{< fig "noc-closure.de.svg" "Schlechtester Slack von fünf aufeinanderfolgenden Builds bei 255 MHz auf dem FPGA. Der letzte erfüllt das Timing." >}}

**Gleiches Verhalten, Bit für Bit:** Die Ergebnisse des Stundenlaufs blieben
unverändert, und das Design erfüllt 255 MHz. Der Takt wurde dafür nicht
gesenkt.

### Das Board fand, was die Simulation übersehen hatte (7. Dezember)

So wird jede Schutzfunktion behandelt: **auf echter Hardware angegriffen, nicht
nur simuliert.** Widerspricht die Hardware der Simulation, wird zuerst die
Simulation korrigiert.

{{< fig "noc-nhtiming.de.svg" "Sechs Builds, um die Nie-hängen-Logik zurück auf 255 MHz zu bringen. Der 245-MHz-Build bestand jede Simulation, fiel aber in einem Board-Test durch; der neueste Build, mit dem Board-Test für blockierte Slaves, schließt mit +0,044 ns." >}}

1. **Der erste Build mit der neuen Logik bestand jede Simulation** und
   erfüllte das Timing bei 245 MHz. Auf dem Board **meldete** der
   Dreifach-Redundanz-Test, der in jedem Takt eine von drei Kopien des
   Steuerzustands verfälscht, **Fehler.** Alle anderen Tests bestanden,
   einschließlich eines Stundenlaufs.
2. **Die Ursache wurde am selben Tag gefunden:** In der neuen Logik konnte eine
   falsche Kopie einen Takt länger falsch bleiben, sodass zwei von drei Kopien
   gleichzeitig falsch sein konnten und die Abstimmung verlor. Die Simulation
   hatte diesen Test auf diesem Pfad nie ausgeführt.
3. **Die Simulation wurde erweitert, bis sie das Board nachstellte,** dann
   wurde das Design korrigiert: Alle drei Kopien folgen jetzt dem abgestimmten
   Ergebnis. Dieselbe Simulation besteht mit fünf verschiedenen Verkehrs-Seeds.
4. **Die Korrektur kostete Timing,** und der nächste Build holte es mehr als
   zurück: **+0,036 ns bei 255 MHz**, derselbe Takt wie vor der
   Nie-hängen-Logik.
5. **Auf dem Board bei 255 MHz besteht jeder Test:** der
   Dreifach-Redundanz-Test mit 0 Fehlern in 48 Millionen Bursts und der
   Stundenlauf mit 405.476 getöteten Knoten, ohne ein verlorenes Wort.
6. **Am 9. Dezember schloss der neueste Build mit +0,044 ns** und bestand
   den neuen Board-Test für blockierte Slaves: 36 von 36 Fällen.

## Das volle A1-Netz, in der Simulation (5 × 5)

Das Netz des Chips ist ein 5 × 5-Gitter aus 25 Knoten mit **8 Stream-Lanes pro
Verbindung und 92 geschützten Lanes in 35 Gruppen.** Die Dateneinheiten sind
794 Bit breit: 512 Bit Daten plus Header und Prüfungen.

| Szenario | Ergebnis |
|---|---|
| Sauberer Verkehr, 35 geschützte Stream-Gruppen gleichzeitig | Kein Wort neu aufgebaut, keines verloren |
| Sechs Transitknoten nacheinander abgeschaltet | 227.768 Wörter, 14.039 neu aufgebaut, **0 verloren** |
| Dasselbe mit ECC und voller Verdreifachung | 231.216 Wörter, 14.279 neu aufgebaut, **0 verloren** |
| Zwei Knoten gleichzeitig tot, alle 25 schlimmsten Paare | **54 / 54 Läufe bestanden.** Wörter gehen nur verloren, wo kein Pfad bleibt, **jedes gezählt, keines falsch**; mit Suchpriorität **68 % weniger verlorene Wörter** |

{{< fig "noc-a1plan.svg" "Verkehrsplan des Exxo A1 auf dem 5 × 5-Gitter, in der Simulation mit dem vollständigen Netz ausgeführt." >}}

Auf dem A1-Plan mit 25 Knoten, in der RTL-Simulation:

- **19 Stream-Verbindungen gleichzeitig**, 57 Daten-Lanes, **7,73 Tbit/s**
  garantierte Bandbreite bei 265 MHz, neben der Paketebene.
- **Jeweils ein toter Switch** (sechs verschiedene Switches, jeder für 800 Takte
  tot): **65 von 66 betroffenen Lanes wieder in Betrieb**, während der Switch
  noch tot ist. Für die verbleibende gibt es im ganzen Gitter keinen freien Pfad.
  **Null Wörter verloren**, und jede Verbindung kehrt nach Hause zurück, sobald
  sich der Switch erholt.
- Mit gehärteter Selbstheilungslogik und in **jedem Takt in allen 25 Switches**
  verfälschtem internem Zustand sind die Ergebnisse **Wort für Wort identisch**
  mit dem Lauf ohne Verfälschung.

{{< fig "noc-chipfail.svg" "Auf dem vollständigen 5 × 5-Gitter in der Simulation durchgespielte Ausfälle." >}}

## Roadmap zum Serien-Network-on-Chip

| Schritt | Was | Status |
|---|---|---|
| P1a | AXI4-Reihenfolge pro ID | **Fertig, auf Silizium** |
| P1b | Nie hängen: DECERR, Timeouts, Quarantäne, abgeschottete Slaves | **Fertig, auf Silizium bei 255 MHz bewiesen** (36 von 36 Fällen); Zeitlimit pro Transaktion in der Simulation bewiesen, Board-Build läuft |
| P1c | Firewall: Zugriffskontrolle zwischen Sicherheitsdomänen | **Auf Silizium validiert** (v0.67) |
| P2 | Quality of Service, Interrupts und Doorbells als Nachrichten, atomare Operationen, Multicast-Schreibzugriffe | **In Arbeit:** Quality of Service auf Silizium mit Prioritätsklassen (v0.71, 22. Dezember), Bandbreitenregelung als Nächstes; Paketformat bereit für die anderen drei |
| P3 | Management im Band: jeder Zähler über das Netz lesbar, Topologie-Erkennung, Befehle zu einer globalen Zeit | Geplant |
| P4 | Paketrouten um tote Router herum | Geplant |

Außerdem vor uns: Prüfungen für beliebig lange Zeit, wo sie heute begrenzt
sind, ein größerer Baustein für das volle 25-Knoten-Netz in Hardware und eine
Kampagne mit Strahlungstests.

## Warum ein Network-on-Chip zählt

In einem modernen System-on-Chip ist reine Rechenleistung selten der Engpass.
**Daten zu bewegen ist es.** Ein 1,6-Tbit/s-Ethernet-Port, eine PCIe-Gen5-x16-
Verbindung, ein KI-Array und ein HF-Frontend müssen gleichzeitig Daten
austauschen, ohne dass einer die anderen ausbremst, und ohne dass der ganze Chip
ausfällt, wenn sich ein Teil falsch verhält.

Für einen Chip, der für lange Raumfahrtmissionen gedacht ist, ist dieser letzte
Punkt entscheidend. In zehn Jahren im Orbit oder im tiefen Weltraum werden Teile
eines Chips von energiereichen Teilchen getroffen. Ein Bit kippt; ein Switch
hängt sich auf. Auf der Erde zählt dieselbe Zuverlässigkeit für Rechenzentren,
Telekommunikation und jedes System, das sich nicht für eine Reparatur anhalten
lässt. **Ein Netz, das seine Daten intakt hält und seine eigenen Ausfälle
umgeht, ist das, was den Rest des Chips am Laufen hält.**

## Was NOC_512 ist

Zwei Netze in einem, die sich dasselbe Gitter aus Knoten teilen:

| | Paketebene | Stream-Ebene |
|---|---|---|
| Trägt | Speicherlese- und -schreibzugriffe zwischen zwei beliebigen Blöcken (AXI4) | Kontinuierliche Datenströme mit hoher Bandbreite: Ethernet, PCIe, KI, HF, Wandler |
| Wie | Pakete finden ihren Weg von Knoten zu Knoten | Lanes, die Ende zu Ende reserviert sind: garantierte Bandbreite, konstante Latenz |
| Breite | 512-Bit-Daten, mit Schutz | 512-Bit-Lanes, 8 Lanes pro Verbindung im A1 |

{{< fig "noc-planes.svg" "Ein Gitter, zwei Ebenen. Konzeptionell." >}}

**Gebaut für den A1-Chip:** ein 5 × 5-Gitter aus 25 Knoten, das vier
Prozessorcluster (16 [RV128IMAC](/de/projects/rv128imac/)-Kerne), sechs Ports der
FPGA-Fabric, drei PCIe- und drei Ethernet-Ports (einschließlich
[1,6 Tbit/s](/de/projects/eth-1t6/)), drei Ports des KI-Arrays, die ADC- und
HF-Wandler, zwei externe Speicherports ([DDRC_72](/de/projects/ddrc-72/)) sowie
den Knoten für Boot, Krypto und langsame Peripherie verbindet.

**Auf jeder Ebene geschützt:**

- **Ende-zu-Ende-Fehlerkorrektur** auf jedem Paket: Einzelbitfehler korrigiert,
  Doppelbitfehler erkannt.
- **Fehlertoleranter Steuerzustand** in Routern, Verbindungen, Bridges und
  Konfiguration: Ein in jedem Takt verfälschter interner Zustand liefert exakt
  dasselbe Ergebnis wie ein Lauf ohne Fehler.
- **Geschützte Speicher** in den Bridges.
- **Geschützte Ströme:** Ein unterbrochener Pfad oder gekippte Bits kosten keine
  Daten.
- **Automatisches Umrouten** auf vorbereitete Ersatzrouten, mit automatischer
  Rückkehr, wenn der ursprüngliche Pfad wieder funktioniert.
- **Selbstheilung mit Routensuche in Hardware.** Das Gitter findet selbst
  den Weg um einen ausgefallenen Switch herum: keine Tabelle, keine Software.
- **Neu: AXI4-Reihenfolge pro ID,** und **ein Master wartet nie vergeblich:**
  Jede Anfrage bekommt genau eine Antwort, was auch immer schiefgeht.
- **Es sagt die Wahrheit, wenn es nicht mehr kann:** Jedes verlorene Wort wird
  gezählt, und keines wird je falsch ausgeliefert.

### Absichtliche Fehler, auf Silizium

{{< fig "noc-faults.svg" "Frühere Läufe mit Fehlerinjektion auf dem FPGA-Board, während das Netz Verkehr trug." >}}

## Wie die Selbstheilung auf Silizium kam (26.–29. November)

Das erste Kapitel der Silizium-Geschichte von NOC_512, hier vollständig.

### 29. November: ein zweiter Build und eine Selbstheilung, die sich selbst schützt

**Die Selbstheilungslogik wurde umstrukturiert, neu gebaut und zurück aufs
Board gebracht. Sie verhält sich genau wie der erste Build:** gleiche
Reparaturzeit, gleiche Statistik, null Verlust. Zwei unabhängige einstündige
Läufe mit zwei verschiedenen Builds ergeben jetzt **mehr als 810.000
Switch-Ausfälle auf Silizium, ohne ein einziges Datenwort zu verlieren.**

{{< fig "noc-builds.de.svg" "Zwei einstündige Läufe auf Silizium bei 255 MHz mit zwei verschiedenen Builds der Selbstheilungslogik. Auf Silizium." >}}

Reparaturzeiten im zweiten Build: 311.836 Reparaturen in 0–150 Takten,
12.846 in 151–200, **keine über 200.** Kein langer Ausläufer: Die
Reparaturzeit ist praktisch deterministisch.

#### Selbstheilungslogik, die selbst dreifach redundant ist

Bisher wurde nur der gespeicherte Zustand der Selbstheilungslogik in drei
gevoteten Kopien gehalten. **Die neue Version verdreifacht alles:**
Entscheidungslogik, interne Register, Voter und Ausgänge. Ein Fehler irgendwo
in einer Kopie, transient oder permanent, wird überstimmt. Sie ist in der
Simulation auf dem vollständigen 25-Knoten-Chip verifiziert, synthetisiert und
formal darauf geprüft, sich genau wie die einfache Version zu verhalten
(16 Takte tief, mit beliebig in ihren gespeicherten Zustand injizierten
Fehlern). In der Gesamtchip-Simulation **waren die Ergebnisse mit einer in
jedem Takt in allen 25 Switches verfälschten Kopie Wort für Wort identisch.**

{{< fig "noc-tmrcost.de.svg" "FPGA-Kosten und Geschwindigkeit eines 8-Lane-Switches für jede Version der Selbstheilungslogik. Synthese. Im A1 ist das dediziertes Silizium." >}}

| Version der Selbstheilungslogik | LUTs | Max. Takt |
|---|---|---|
| Eine Kopie | 16.400 | 301 MHz |
| Gespeicherter Zustand in drei gevoteten Kopien, Steuerung mit halber Rate | 28.000 | 314 MHz |
| **Vollständig dreifach redundant, Steuerung mit halber Rate** | **75.500** | **344 MHz** |

- **Steuerung mit halber Rate:** Die Selbstheilungslogik entscheidet jeden
  zweiten Takt, während die Daten mit voller Geschwindigkeit weiterlaufen. Das
  kostet ein paar Takte Reparaturzeit und bringt Timing-Reserve.
- **Etwa 4,6-mal die Logik der einfachen Kopie, und keine Geschwindigkeit
  verloren.** Sie ist für die strahlungstolerante Variante des A1 gedacht; die
  kommerzielle Variante kann die einfache Kopie verwenden. Ein Design, pro
  Variante wählbar.
- **Der Datenpfad bleibt in jeder Version unberührt:** Datenwörter laufen nie
  durch die Selbstheilungslogik.
- Die dreifach redundanten Versionen passen zusammen mit allem anderen nicht
  auf unser kleines Evaluierungs-FPGA, deshalb **verwenden die Läufe auf
  Silizium die einfache Kopie.**

#### Drei Belege, die übereinstimmen

1. **Die Simulation sagte 149 Takte voraus.**
2. **Das Silizium maß 149 Takte**, dann 148–156 über mehr als 810.000
   Reparaturen mit zwei Builds.
3. **Die formale Prüfung fand keine Verletzung:** ein Switch (neun
   Sicherheitsregeln, 32 Takte tief mit allen erreichbaren Wartezeiten, 24 mit
   den echten) und ein gesamtes 2 × 2-Netz (keine Schleife in 20 Takten, 44 im
   langen Lauf; vollständige Rückkehr nach Hause in 44 Takten, nach 27 h 41 min
   Solverzeit). Die Erreichbarkeit jedes Verhaltens wurde separat gezeigt, die
   Prüfungen sind also nicht leer.

### 28. November: das gesamte Netz, formal verifiziert

Tests zeigen, was in den Fällen passiert, die man ausprobiert. **Eine formale
Prüfung deckt jeden Fall ab, bis zu ihrer Tiefe.** Am 28. November hat der Prüfer das gesamte Netz
abgeschlossen: ein 2 × 2-Netz aus vier Switches, mit **jeder Konfiguration und
jedem Muster ausgefallener Switches** für ihn offen.

{{< stats >}}
{{< stat "0" "Wege, auf denen die Switches eine Schleife bilden, in jeder Konfiguration und jedem Ausfallmuster" >}}
{{< stat "0" "Wege, die Daten einer Verbindung an das Ziel einer anderen zu liefern" >}}
{{< stat "20–44" "Takte tief, die begrenzten Prüfungen, mit verifizierter vollständiger Rückkehr nach Hause" >}}
{{< stat "27 h" "dauerte die längste dieser Prüfungen" >}}
{{< /stats >}}

{{< fig "noc-formal-net.de.svg" "Formale Verifikation des gesamten 2 × 2-Netzes, abgeschlossen am 28. November 2026. Begrenzte Prüfungen von 20 bis 44 Takten." >}}

Formal verifiziert wurde, dass das Netz **nie eine Schleife bildet**, **die Daten einer
Verbindung nie an das Ziel einer anderen liefert** und, sobald die Ausfälle
enden, **vollständig zu seiner ursprünglichen Konfiguration zurückkehrt.** Es
sind begrenzte Prüfungen von 20 bis 44 Takten; Prüfungen für beliebig lange
Zeit sind der nächste Schritt.

### Was sich am 26. November 2026 geändert hat

**An einem Tag ging das selbstheilende Netz von der Simulation aufs Silizium und
in die formale Verifikation.**

{{< fig "noc-day.svg" "Ein Tag: Die Simulation sagte 149 Takte voraus, das Silizium maß 149 Takte, ein einstündiger Dauertest bestätigte es 405.522-mal, und ein Model Checker fand keinen Weg, es zu brechen." >}}

- **Erster Lauf auf Silizium.** Ein Switch wurde auf dem Testboard unter
  Volllast deaktiviert. Das Netz stellte die betroffene Lane selbstständig in
  **149 Takten (0,58 µs)** wieder her, exakt dem von der Simulation
  vorhergesagten Wert, und kehrte zur ursprünglichen Konfiguration zurück, als
  der Switch wieder da war. Keine Daten verloren.
- **Einstündiger Dauertest auf Silizium.** **405.522 Switch-Ausfälle** mit
  zufälligem Timing, jede Reparatur in **148 bis 156 Takten**. Mehr als **160
  Milliarden Datenwörter, keines verloren oder beschädigt.**
- **Formale Verifikation.** Ein mathematischer Model Checker untersuchte *jede
  mögliche Eingabefolge* an einen Switch und fand **keinen Weg, eine seiner neun
  Sicherheitsregeln zu verletzen**, innerhalb der geprüften Tiefe.
- **Regression des Gesamtchips.** Das A1-Netz mit 25 Knoten liefert in der
  Simulation dieselben Ergebnisse wie zuvor: null verlorene Wörter bei einem
  ausgefallenen Switch.
- **Ehrliche Grenzen.** Die gehärtete Version der Selbstheilungslogik passt nicht
  zusammen mit allem anderen in das kleine Test-FPGA, daher lief auf Silizium die
  Basisversion. Die gehärtete Version ist in der Simulation und formal
  verifiziert.

### Das zentrale Ergebnis: Selbstheilung, auf Silizium

#### Der Test

Eine 2 × 2-Version von NOC_512 läuft auf einem FPGA im eigenen Labor mit **255 MHz**, mit Speicherverkehr auf der Paketebene und zwei
Stream-Verbindungen auf der Stream-Ebene, eine davon geschützt. Ein Test-Hook
**schaltet den Stream-Switch eines Knotens tot**: Er sendet nichts mehr, genau
wie ein ausgefallener Switch.

Niemand sagt dem Netz, welcher Switch ausgefallen ist. Keine Software reagiert.
Keine Ersatzroute ist vorbereitet.

{{< fig "noc-heal-concept.svg" "Selbstheilung in drei Schritten: normale Route, vom Gitter selbst gefundener Umweg, automatische Rückkehr. Konzeptzeichnung." >}}

#### Was passiert

{{< fig "noc-heal-withwithout.svg" "Ohne Selbstheilung überlebt der Strom, läuft aber ohne Sicherheitsnetz. Mit ihr ist das Sicherheitsnetz in weniger als einer Mikrosekunde zurück." >}}

| | Ohne Selbstheilung | Mit Selbstheilung |
|---|---|---|
| Die Lane durch den ausgefallenen Switch | Bleibt tot, solange der Switch tot ist | **Nach 148–156 Takten (≈ 0,6 µs) wieder aktiv** |
| Datenwörter, die der Schutz rekonstruieren muss | **191 Millionen pro Sekunde** | **Keine**, sobald die Lane zurück ist |
| Verlorene Wörter | 0 (der Schutz fängt es ab) | **0** |
| Wenn der Switch zurückkommt | – | Das Netz kehrt selbstständig zur ursprünglichen Konfiguration zurück |

Ohne Selbstheilung überlebt der Strom nur, weil sein Schutz jedes Wort
rekonstruiert. Das funktioniert, aber der Strom läuft ohne Sicherheitsnetz: noch
ein Fehler, und Daten gehen verloren. **Mit Selbstheilung ist das Sicherheitsnetz
in weniger als einer Mikrosekunde wiederhergestellt.**

#### Eine Stunde, 405.522 Ausfälle (erster Build)

Ein einzelner Erfolg beweist, dass die Idee funktioniert. Um zu zeigen, dass sie
zuverlässig ist, wurde der Switch eine Stunde lang immer wieder abgeschaltet und
wiederbelebt, mit zufälligem Timing von Mikrosekunden bis zu zehn Millisekunden,
einschließlich Ausfällen, die eintreten, während das Netz noch den vorherigen
repariert.

{{< fig "noc-heal-soak.svg" "Der einstündige Dauertest auf Silizium bei 255 MHz, jeder Zähler am Ende geprüft." >}}

| Einstündiger Dauertest auf Silizium | |
|---|---|
| Switch-Ausfälle | **405.522** |
| Gemessene Reparaturen | 324.687, **alle zwischen 148 und 156 Takten** (Mittel 148,8) |
| Ausfälle, die eintraten, während die Reparatur noch aktiv war | 80.835: Die Lane fiel gar nicht erst aus |
| Rückkehr zur ursprünglichen Konfiguration geprüft | 6.336-mal, 6.336-mal korrekt |
| Datenwörter des Stroms | Mehr als **160 Milliarden**, **keines verloren, keines beschädigt** |
| Speicherverkehr parallel | **24,8 Milliarden** Transaktionsbündel, **null Fehler** |

#### Praktisch deterministisch

{{< fig "noc-heal-time.svg" "Wie lange eine Lane ausfällt, nachdem ihr Switch ausgefallen ist. Selbstheilung auf Silizium gemessen; vorbereitete Ersatzrouten aus der Simulation des Gesamtchips." >}}

| Reparaturzeit (Takte) | Reparaturen |
|---|---|
| 0 – 150 | 311.774 |
| 151 – 200 | 12.913 |
| Mehr als 200 | **0** |

Eine Streuung von acht Takten über Hunderttausende Ereignisse, ohne lange
Ausläufer. Dieselben 149 Takte wurden vor dem ersten Lauf auf Silizium in der
RTL-Simulation gemessen: **Die Hardware tut genau, was das Modell vorhergesagt
hat.**

#### Warum das anders ist

Die meisten fehlertoleranten Netze reparieren sich mit Hilfe: Software, die den
Ausfall bemerkt, vorab vorbereitete Tabellen, ein Controller, der entscheidet.
**NOC_512 braucht nichts davon.**

{{< fig "noc-ideas.svg" "Vier Dinge, die das Netz nicht braucht, um sich selbst zu heilen." >}}

- **Keine Software in der Schleife.** Die Reparatur ist vorbei, bevor ein
  Prozessor überhaupt einen Interrupt bemerkt hätte.
- **Keine Routing-Tabellen.** Für keinen möglichen Ausfall muss vorab etwas
  vorbereitet werden.
- **Kein zentraler Controller.** Es gibt keinen einzelnen Block, dessen Ausfall
  die Reparatur selbst stoppen würde.
- **Kein Wissen darüber, was ausgefallen ist.** Dem Netz muss niemand sagen,
  welcher Switch fehlt.

#### Formal verifiziert, nicht nur getestet

Tests zeigen, was in den Fällen passiert, die man ausprobiert. **Formale
Verifikation prüft jeden möglichen Fall, bis zu einer angegebenen Tiefe.** Ein
Model Checker untersuchte jede mögliche Eingabefolge an die Selbstheilungslogik
eines Switches (beliebiger Verkehr, beliebiges Verhalten der Nachbarn, beliebige
Konfiguration) und fand innerhalb dieser Tiefe keinen Weg, eine seiner neun
Sicherheitsregeln zu verletzen.

{{< fig "noc-formal.svg" "Formale Verifikation der Selbstheilungslogik eines Switches, per Model Checking innerhalb der angegebenen Tiefen." >}}

- **Neun Sicherheitsregeln, alle erfüllt** für jede Eingabefolge: 32 Takte tief
  mit jeder erreichbaren Wartezeit, 24 mit den realen.
- **Die gehärtete Version verhält sich exakt wie die Basisversion**, mit beliebig
  injizierten Fehlern, geprüft bis 16 Takte Tiefe.
- **Das gesamte Netz, erledigt am 28. November:** In einem 2 × 2-Netz, mit
  jeder Konfiguration und jedem Muster ausgefallener Switches für den Prüfer
  offen, bilden die Switches nie eine Schleife, liefern die Daten einer
  Verbindung nie ans falsche Ziel und kehren immer nach Hause zurück
  (begrenzte Prüfungen von 20 bis 44 Takten).

{{< detalle "Takte, nicht Mikrosekunden: Was bedeutet das für den Chip?" >}}
Die Reparatur dauert unabhängig vom Takt etwa 149 Takte. Bei 255 MHz auf dem FPGA
sind das 0,58 µs; bei den Gigahertz-Takten eines dedizierten Chips wäre es ein
Bruchteil davon. Im 2 × 2-Testsystem belegt die Selbstheilungslogik aller vier
Knoten etwa 10.300 LUTs, rund 9 % des Testsystems. Ihre gehärtete Version ist in
der Simulation verifiziert; sie passt nicht zusammen mit allem anderen in diesen
kleinen Baustein und wartet auf einen größeren.
{{< /detalle >}}

## Wie wir hierher gekommen sind

| Stufe | Ergebnis |
|---|---|
| Paket-Router, 512 Bit | ~409 MHz out-of-context auf dem Prototyp-FPGA |
| Stream-Ebene | Obergrenze ~583 MHz out-of-context |
| Erstes Silizium, 2 × 2 | Bestanden bei **250 MHz**, dann **350** und **375 MHz**; einstündige Dauertests mit null Fehlern |
| Ende-zu-Ende-Fehlerkorrektur | Silizium bei **375 MHz**: Selbsttest, injizierte Fehler korrigiert, einstündiger Dauertest, null Fehler |
| Fehlertoleranter Steuerzustand | Silizium bei **285–300 MHz**, mit in jedem Takt verfälschtem internem Zustand: null Fehler |
| Geschützte Stream-Verbindungen | Silizium bei **275 MHz**: Ein toter Pfad oder gekippte Bits kosten keine Daten |
| Geschützte Bridge-Speicher | Silizium bei **275 MHz** |
| Automatisches Umrouten mit Rückkehr | Silizium bei **265 MHz**: kein Wort verloren beim Wechsel auf die Ersatzroute und zurück |
| Breitere Dateneinheiten für den Chip mit 25 Knoten | Silizium bei **265 MHz**, einstündiger Dauertest, null Fehler |
| A1-Plan mit 25 Knoten | Vollständiger Verbindungsplan in der Simulation, 7,73 Tbit/s garantiert |
| **Selbstheilung** | Simulation auf dem Gesamtchip, dann **Silizium bei 255 MHz mit zwei Builds: mehr als 810.000 Ausfälle in ≈ 0,6 µs repariert, keine Daten verloren** |
| **Formale Verifikation** | Selbstheilungslogik eines Switches: neun Sicherheitsregeln gelten für jede Eingabefolge innerhalb der geprüften Tiefe; gehärtete Version unter Fehlerinjektion äquivalent; **gesamtes 2 × 2-Netz: keine Schleifen, keine Fehlzustellung, vollständige Rückkehr nach Hause** |
| **Vollständig dreifach redundante Selbstheilungslogik** | Simulation auf dem vollständigen 25-Knoten-Chip, Synthese bei **344 MHz**, formale Äquivalenz zur einfachen Kopie |
| **Alle Schutzfunktionen plus Routensuche in Hardware und AXI4-Reihenfolge** | Silizium bei **255 MHz** nach fünf Builds Timing-Arbeit: **≈ 289 Milliarden AXI4-Bursts und 161 Milliarden Stream-Pakete in einer Stunde, 405.476 getötete Knoten, null Fehler** |
| **Router-Steuerung formal bewiesen** | Vier Eigenschaften, ohne Tiefenbegrenzung, in 77 s neu bewiesen |
| **Nie hängen** | DECERR, Timeouts, Quarantäne und abgeschottete Slaves **auf Silizium bewiesen**: 36 von 36 Fällen mit blockiertem Slave in etwa 1 ms abgeschottet, kein Master wartet, null Fehler nach der Rückkehr |

Jeder Schritt folgte derselben Regel: **simulieren, aufs Silizium bringen, eine
Stunde laufen lassen, die Zahl veröffentlichen.** Was noch nicht auf unser Board
passt, ist als Simulation gekennzeichnet, nicht als Ergebnis.

## Was das ist und was es noch nicht ist

| | Status |
|---|---|
| Alle Schutzfunktionen mit Routensuche in Hardware und AXI4-Reihenfolge, 2 × 2, 255 MHz | **Auf Silizium gemessen** (eine Stunde, null Fehler) |
| Steuerung des Paket-Routers (vier Eigenschaften) | **Formal bewiesen, ohne Tiefenbegrenzung** |
| Nie-hängen-Schutz (DECERR, Abschottung, Quarantäne) | **Auf Silizium bewiesen** (36 von 36 Fällen); Zeitlimit pro Transaktion in der Simulation, Board-Build läuft |
| Paketebene mit allen Schutzschichten, Stream-Schutz, automatisches Umrouten | **Auf Silizium gemessen** |
| Selbstheilung der Stream-Ebene, 2 × 2-Netz mit einem möglichen Umweg | **Auf Silizium gemessen** |
| Selbstheilungslogik eines Switches, Basis- und gehärtete Version | **Formal verifiziert** innerhalb der geprüften Tiefe (32 / 24 Takte; gehärtete Version 16 Takte unter beliebiger Fehlerinjektion) |
| A1-Netz mit 25 Knoten, zwei gleichzeitige Ausfälle, gehärtete Selbstheilungslogik | Simulation und Synthese |
| Gesamtes Netz (2 × 2): keine Schleifen, keine Daten ans falsche Ziel, vollständige Rückkehr nach Hause nach Ausfällen | **Formal verifiziert** (begrenzte Prüfungen von 20 bis 44 Takten) |
| Vollständig dreifach redundante Selbstheilungslogik | Simulation auf dem Gesamtchip, Synthese (344 MHz), **formal geprüft** äquivalent zur einfachen Kopie (16 Takte) |
| v0.67: Router-ECC, Firewall, schnellere Schnittstellen, 2 × 2, 250 MHz | **Auf Silizium gemessen** (eine Stunde, null Fehler, null fehlschlagende Timing-Pfade) |
| v0.69.1: 808-Bit-Paket bereit für P2, 2 × 2, 250 MHz | **Auf Silizium gemessen** (eine Stunde, null Fehler, null fehlschlagende Timing-Pfade, Speicherfehlerzähler der Router bei null) |
| v0.71: Quality of Service, 2 × 2, 250 MHz | **Auf Silizium gemessen** (eine Stunde mit einem dringenden Master, null Fehler, null fehlschlagende Timing-Pfade, alle früheren Tests erneut bestanden); Latenzgewinn unter starker Konkurrenz in der Simulation gemessen |
| Volle Dreifach-Redundanz pro Blockfamilie | Simulation |
| Strahlungstests | Noch nicht durchgeführt. Die Fehlerinjektion zeigt Toleranz gegenüber den Fehlern, die wir injizieren, nicht mehr. **Es wird keine Strahlungsqualifikation behauptet** |
| ASIC-Implementierung | Teil des Chipprogramms HERCOSS Exxo A1 |

## Im Exxo A1

NOC_512 ist das Rückgrat des [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/): Es
verbindet die sechzehn RV128IMAC-Kerne, die FPGA-Fabric, die Engines für KI und
Lageregelung, den Speicher und alle I/O. Der kommerzielle A1 kann das Netz mit
leichterem Schutz betreiben; der strahlungstolerante A1 nutzt ihn vollständig.

*Alle Werte stammen aus unseren eigenen Läufen. Silizium-Werte stammen von einem
FPGA-Prototyp, nicht vom
endgültigen Chip.*

Interesse am HERCOSS Exxo A1 oder an NOC_512?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
