---
title: "1.6T-Ethernet: 780 Millionen Codewörter, null stille Fehler"
layout: article
weight: 6
estado: "16-Lane-Struktur und überarbeitete Fehlerkorrektur auf Silizium · vollständiger 1.6T-Korrekturempfänger Ende zu Ende in der Emulation verifiziert · Patentverfahren läuft"
hidecover: true
seotitle: "1,6-Tbit/s-Ethernet-MAC-, PCS- und FEC-IP-Core, europäisch und im Haus entwickelt — Hercoss"
summary: "Hercoss' eigener 1,6-Tbit/s-Ethernet-Link-Layer für den HERCOSS Exxo A1. Der vollständige fehlerkorrigierende 1.6T-Empfänger mit zwei Strömen ist Ende zu Ende verifiziert: In mehr als 780 Millionen Codewörtern und 62 Milliarden Datenblöcken hat er nie verfälschte Daten als gut ausgeliefert. Eine neue Empfängerarchitektur (Patentverfahren läuft) hat die Codewörter, die er nicht rechtzeitig bedienen konnte, in drei Tagen um den Faktor 1.660 reduziert, mit derselben Anzahl Decoder, und die empfohlene Konfiguration hat am Auslegungspunkt in 464 Millionen keines verloren, einschließlich des IEEE-Burst-Modells, und auch mit 10 % mehr Leitungsfehlern keines. Die überarbeitete Fehlerkorrektur läuft wieder auf Silizium: eine Stunde, 108 Milliarden Codewörter, null Fehler. Die 16-Lane-Struktur lief auf Silizium mit 326,4 Gbit/s über mehr als eine Billion Wörter ohne Abweichung."
datos:
  - "780 Mio.+ Codewörter, 0 stille Fehler"
  - "Keines verloren in 464 Mio. am Auslegungspunkt, inkl. IEEE-Bursts"
  - "×1.660 in drei Tagen, gleiche Decoder"
  - "108 Mrd. Codewörter, 0 Fehler (Silizium, 1. Dez.)"
  - "16 Lanes auf Silizium: 326,4 Gbit/s"
  - "Bitgenau zu den IEEE-802.3-Vektoren"
---

{{< stats >}}
{{< stat "780 Mio.+" "Codewörter durch die vollständige 1.6T-Verbindung in der Emulation; nie ein verfälschter Block als gut weitergegeben" >}}
{{< stat "0 in 464 Mio." "von der empfohlenen Konfiguration am Auslegungspunkt verlorene Codewörter, über fünf Fehlerkanäle einschließlich des IEEE-Burst-Modells (Emulation)" >}}
{{< stat "×1.660" "weniger Codewörter, die nicht rechtzeitig bedient wurden, in drei Tagen, mit derselben Anzahl Decoder (Emulation)" >}}
{{< stat "108 Mrd." "Codewörter in einer Stunde mit der überarbeiteten Fehlerkorrektur auf Silizium, null Fehler" >}}
{{< /stats >}}

{{< aviso "Patentverfahren läuft" >}}
Die Architektur des Fehlerkorrektur-Empfängers ist neu, und ihr Patentverfahren
läuft. Diese Seite zeigt, was der Core erreicht; technische Details werden
zurückgehalten, bis das Verfahren es erlaubt.
{{< /aviso >}}

## Neu am 2. Dezember: 780 Millionen Codewörter, null stille Fehler

{{< fig "eth-evidence.de.svg" "Zwei Arten von Belegen, getrennt gehalten: was auf Silizium lief, und was in Simulation und kompilierter Emulation des echten Designs festgestellt wurde." >}}

Alles Folgende ist gemessen. Wir halten zwei Arten von Belegen sichtbar
getrennt: was **auf Silizium** lief, auf einem AMD-Versal-FPGA, und was in
**Simulation oder kompilierter Emulation** des echten Designs festgestellt wurde.
Eine Emulationszahl wird nie als Siliziumzahl ausgegeben.

### Auf Silizium: die überarbeitete Fehlerkorrektur ist zurück

Die Fehlerkorrektur wurde während der unten beschriebenen Arbeit an der
Empfängerarchitektur neu geschrieben. Die skalierte Korrekturverbindung wurde
damit neu gebaut und lief erneut auf dem FPGA bei 300 MHz. **Gemessen auf
Silizium am 1. Dezember:**

| Ergebnis | Gemessen auf Silizium |
|---|---|
| Einstündiger Dauertest, Korrektur aktiv | **312,8 Milliarden Frames, 108 Milliarden Codewörter, null Fehler** |
| Beschädigte Codewörter | 1 bis 15 beschädigte Symbole: **alle repariert**. 16: erkannt und markiert |
| Schutz beim Neustart | Nach jedem Verlust und jeder Wiederherstellung der Lanes markiert der Empfänger seine ersten Wörter, statt ihnen zu vertrauen: **auf Silizium bei 4 von 4 erzwungenen Neustarts gesehen**, gefolgt von 452 Millionen sauberen Frames |

Die Frame- und Codewortzahlen stimmen bis auf eine Rundungsdifferenz mit dem
Lauf des früheren Designs überein, **das Neuschreiben hat also nichts
gekostet** in der skalierten Konfiguration. Dieser Silizium-Build ist die
skalierte Verbindung mit einem Strom, nicht der vollständige Empfänger mit zwei
Strömen.

### Auf Silizium: die volle 16-Lane-Struktur

Die ersten Ergebnisse auf dieser Seite stammten aus einer skalierten
8-Lane-Konfiguration. Die **16-Lane-Sendestruktur mit Lane-Ausrichtung** lief
inzwischen auf demselben AMD-Versal-FPGA bei 300 MHz:

| Ergebnis | Gemessen auf Silizium |
|---|---|
| Durch die 16-Lane-Struktur geprüfte Daten | **326,4 Gbit/s** |
| Dauertest | **1,08 Billionen Wörter verglichen, null Abweichungen** |
| Lane-Behandlung | Alle 16 Lanes eingerastet, entzerrt und automatisch wieder in die richtige Reihenfolge gebracht |

### Der vollständige 1.6T-Empfänger, Ende zu Ende verifiziert

Das ist die volle 1.6T-Empfangsstruktur: zwei Fehlerkorrekturströme, 16 Lanes,
vier Codewörter gleichzeitig, mit Fehlerkorrektur. **All das ist Simulation oder
Emulation, nicht Silizium:**

| Ergebnis | Wie es festgestellt wurde |
|---|---|
| Jeder Korrekturpfad stimmt mit einem unabhängigen Referenzdecoder überein | 55.000 zufällige Codewörter, mit einem getrennt vom Design geschriebenen Decoder; jeder Zählwert identisch |
| 30 Stresskonfigurationen bestanden | Zufallsfehler, Bursts, zerstörte Wörter, gezogene Kabel und erneutes Einrasten, drei Datenpfadbreiten, ein und zwei Ströme |
| **Mehr als 780 Millionen Codewörter durch die vollständige Verbindung** | Kompilierte Emulation des echten Designs, vom Senden bis zum Empfangen |
| **Etwa 62 Milliarden Datenblöcke ausgeliefert; keiner falsch ohne Markierung** | Jeder Block ist entweder der gesendete oder als Fehler markiert. Null Ausnahmen |

Die letzte Zeile ist die Eigenschaft, die in einer Verbindung am meisten zählt:
**Der Empfänger darf Daten aufgeben, die nicht mehr zu retten sind, aber er gibt
nie verfälschte Daten als gut weiter.** Das galt in jedem Lauf, auch in
absichtlich weit über den Auslegungspunkt hinaus überlasteten.

### Eine neue Empfängerarchitektur, gemessen statt geschätzt

Bei 1.6T muss ein Empfänger einen ununterbrochenen Strom beschädigter Codewörter
reparieren. Die übliche Antwort sind mehr vollständige Decoder, was Fläche und
Energie kostet. **Unser Empfänger geht einen anderen Weg (Patentverfahren
läuft), und wir haben gemessen, was er bringt.**

Die Testbedingung ist **der schlimmste Fall, für den die Verbindung ausgelegt
ist**, kein bequemer: zufällige Leitungsfehler bei einer Bitfehlerrate von
2,4 × 10⁻⁴ vor der Korrektur, dem Wert, für den diese FEC-Klasse spezifiziert
ist.

{{< fig "eth-rx.de.svg" "Codewörter, die der Empfänger nicht rechtzeitig bedienen konnte, bei der Worst-Case-Fehlerrate, für die die Verbindung ausgelegt ist. Emulation." >}}

| Gemessen per Emulation | Codewörter, die der Empfänger nicht rechtzeitig bedienen konnte |
|---|---|
| Ausgangspunkt, drei Tage zuvor | 1 von 4.800 |
| Nach der Architekturarbeit, **gleiche Anzahl Decoder** | **1 von 8.000.000** |
| Empfohlene Konfiguration, am Auslegungspunkt | **Keines in 464 Millionen**, über fünf verschiedene Fehlerkanäle |

- **Eine 1.660-fache Verbesserung in drei Tagen, ohne einen einzigen Decoder
  hinzuzufügen.**
- **Unser eigenes Modell hat die Verbesserung vor jeder Messung vorhergesagt, und
  die Messungen trafen die Vorhersagen, dreimal hintereinander.** Das Design wird
  von Zahlen gesteuert, nicht von Versuch und Irrtum.
- Mit langen Fehlerbursts zusätzlich zur Worst-Case-Fehlerrate verlor die
  empfohlene Konfiguration weiterhin nichts.
- **Neu am 1. Dezember: getestet mit dem Burst-Modell der Branche selbst.** Neben
  unserem eigenen Stressprofil speisen wir jetzt das Fehlerburst-Modell ein, das
  die Arbeitsgruppe IEEE 802.3 für 200-Gbit/s-Lanes verwendet
  (Fehlerfortpflanzung im Entzerrer des Empfängers, Worst-Case-Einstellung), mit
  beiden Arten, eine physische Lane zu teilen, und mit Vorkodierung. **Die
  empfohlene Konfiguration verlor in 96 Millionen Codewörtern nichts.**
- **Neu am 2. Dezember: jenseits des Auslegungspunkts ist die Reserve gemessen,
  nicht angenommen.** Wir haben die Leitungsfehlerrate über das hinaus erhöht,
  wofür diese FEC spezifiziert ist (Emulation, 32 Millionen Codewörter pro
  Zeile):

  | Leitungsfehler | Empfohlene Konfiguration | Eine kleinere Konfiguration mit weniger Fläche |
  |---|---|---|
  | Auslegungspunkt, zufällig | Keines verloren | 1 von 8.000.000 |
  | 10 % darüber, zufällig | **Keines verloren** | Nicht gelaufen |
  | 22 % darüber, zufällig plus IEEE-Bursts | **Keines verloren** | 1 von 94.000 |
  | 22 % darüber, alles zufällig | 1 von 2.300.000 | 1 von 2.000 |

  Die kleinere Konfiguration bricht knapp hinter dem Auslegungspunkt ein; die
  empfohlene arbeitet weiter, und wo sie schließlich aufgibt, ist jeder
  betroffene Block markiert. **In keiner Zeile wurde etwas falsch ausgeliefert.**
- Nach unserer eigenen Analyse bräuchte ein herkömmlicher Empfänger ein
  Mehrfaches an vollständigen Decodern, um dasselbe Ergebnis zu erreichen.

### Er erreicht seine Geschwindigkeit auf echter FPGA-Logik

Die vollständige Fehlerkorrektur in der empfohlenen Konfiguration wurde für sich
allein auf dem Evaluierungs-FPGA platziert und verdrahtet: eine echte
Implementierung, keine Schätzung. **Sie erreicht 300 MHz.** Sie belegt allein etwa
drei Viertel dieses kleinen Bausteins, weshalb der vollständige Empfänger einen
größeren braucht (siehe „Was noch vor uns liegt“).

### Eine Verifikationsmethode für genau dieses Problem

Seltene Ereignisse lassen sich mit gewöhnlicher Simulation nicht untersuchen: Bei
wenigen Link-Zyklen pro Sekunde würde ein Ereignis mit einer Wahrscheinlichkeit
von eins zu einer Million Monate brauchen, um einmal aufzutreten. Deshalb haben
wir eine **kompilierte Emulation des echten Designs** gebaut, derselben Quelle,
die auf Silizium geht, kein Modell davon, die **etwa 2.400-mal schneller** läuft
als die Simulation: 8.400 Link-Zyklen pro Sekunde und Prozessorkern. Viele
unabhängige Verbindungen laufen parallel auf einer gewöhnlichen Workstation:
**32 Millionen Codewörter in etwa einer Stunde.** Das hat aus „wir schätzen“ ein
„wir haben gemessen“ gemacht.

## Zuvor: die skalierte Verbindung auf Silizium (26. November)

## Was es ist

Der HERCOSS-1.6T-Ethernet-Core ist unsere eigene Implementierung der schnellsten
Ethernet-Rate, die heute standardisiert wird: **1,6 Terabit pro Sekunde**. Er ist
ein vollständiger Link-Layer, im Haus von einem leeren Blatt aus für den Chip
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) entworfen.

{{< fig "eth-stack.svg" "Alles zwischen dem internen Netz des Chips und den 16 Leitungs-Lanes ist Hercoss' eigenes Design." >}}

- **MAC:** Erzeugung und Prüfung von Frames.
- **PCS:** Leitungscodierung, Verwürfelung und Verteilung auf die Lanes.
- **FEC:** Reed-Solomon-Vorwärtsfehlerkorrektur RS(544,514): Encoder,
  Fehlererkennung und vollständige Fehlerkorrektur.
- **Lane-Ausrichtung:** automatisches Einrasten, Deskew und Umsortieren der
  Lanes.
- **Software-Schnittstelle:** eine Registerbank mit Zählern, Ereignissen und
  Interrupts.

**Es ist kein Wrapper um Fremd-IP. Jeder Block ist unser eigener**, und die
Architektur seines Fehlerkorrektur-Empfängers ist neu.

## Warum es zählt

KI-Cluster und Rechenzentren wechseln von 400G- und 800G- zu 1.6T-Verbindungen.
Bei dieser Geschwindigkeit ist die Logik, die die Daten rahmt, schützt und
ausrichtet, einer der schwierigsten digitalen Blöcke eines Chips, und heute gibt
es ihn nur bei einer Handvoll Anbietern. Ein europäischer, unabhängig
entwickelter 1.6T-Core gibt dem HERCOSS Exxo A1 eigene
Hochgeschwindigkeitsnetzwerke, **ohne Lizenzabhängigkeit**.

Bei 1,6 Tbit/s kann ein Controller nicht mehr einen Frame nach dem anderen
abarbeiten: Jeder Takt trägt 4.096 Bit, genug, damit mehrere vollständige Frames
im selben Takt beginnen und enden. Der Core ist von Anfang an dafür gebaut, und
seine Breite entspricht acht Lanes des [NOC_512](/de/projects/noc-512/)-Netzes,
sodass Daten ohne Umwandlung zwischen dem Port und dem Rest des Chips fließen.

{{< fig "eth-cycle.svg" "Ein Takt bei 1,6 Tbit/s: 4.096 Bit, acht Netz-Lanes, mehrere Frames. Konzeptionell." >}}

## Gemessen, nicht versprochen

Der Core läuft heute auf echtem Silizium, einem AMD-Versal-FPGA, in einer
skalierten Konfiguration, die in den Baustein passt (ein FEC-Strom, 8 Lanes), bei
300 MHz Systemtakt mit gemessener Timing-Reserve. Die komplette Kette läuft
gleichzeitig: MAC, PCS, FEC und Lane-Ausrichtung.

{{< fig "eth-hour.svg" "Eine Stunde unter Volllast auf dem FPGA-Board, mit unabhängigen Zählern an beiden Enden der Verbindung." >}}

| Ergebnis | Auf Silizium gemessen |
|---|---|
| Dauerhafte Nutzlast | **129 Gbit/s** durch MAC + PCS + FEC + Lane-Ausrichtung |
| Einstündiger Dauerlauf | **312 Milliarden Frames, null Fehler** |
| In dieser Stunde geprüfte Codewörter | **108 Milliarden, keines fehlerhaft** |
| Fehlerkorrektur | **1 bis 15 Symbolfehler pro Codewort: alle korrigiert, kein Frame verloren** |
| Jenseits der Grenze des Codes | 16 Symbolfehler: erkannt und gekennzeichnet, nie als gute Daten ausgeliefert |
| Mehrere beschädigte Codewörter gleichzeitig | **Gemeinsam repariert, bei voller Geschwindigkeit** |
| Lane-Handhabung | Lanes absichtlich vertauscht, verschoben und versetzt: automatisch eingerastet und umsortiert |
| Timing | Schließt bei 300 MHz mit gemessener Reserve |

### Er korrigiert Fehler, in Hardware, bei voller Geschwindigkeit

Wir injizieren absichtlich Fehler in die laufende Verbindung, per Software, mit
voller Kontrolle darüber, wie viele Symbole wo getroffen werden. Mit aktiver
Korrektur werden Schäden, die Frames zerstören würden, im Fluss repariert: Der
Empfänger meldet die reparierten Codewörter, und die Anwendung verliert nichts.
Der Durchsatz ändert sich nicht.

### Er kennt seine eigene Grenze

{{< fig "eth-fec.svg" "Injizierte Symbolfehler pro Codewort auf der laufenden Verbindung. 1 bis 15: repariert. 16: als nicht korrigierbar erklärt, nie weitergegeben." >}}

Der Code kann bis zu 15 Symbolfehler pro Codewort reparieren. Wir haben jeden
Fall getestet, 1, 2, 3 … 15: alle repariert. Bei 16 tut der Core genau, was er
muss: Er erklärt das Codewort für nicht korrigierbar und markiert die Daten als
ungültig. **In keinem Test wurden verfälschte Daten als gültig weitergegeben.**

### Er hält mit, wenn Fehler in Bursts kommen

Echte Verbindungen fallen nicht ein Codewort nach dem anderen aus. Auf Silizium
haben wir zwei Codewörter im selben Augenblick getroffen und das zehnmal
hintereinander wiederholt: **Jedes Codewort wurde repariert, kein Frame ging
verloren.** Ein kompakter Empfänger, der mit Bursts mithält, verträgt weit mehr
Fehler, als seine Größe vermuten lässt.

{{< fig "eth-burst.svg" "Zwei Codewörter im selben Augenblick beschädigt, zehn Runden hintereinander, auf der laufenden Verbindung auf Silizium." >}}

### Er folgt dem Standard Bit für Bit

{{< fig "eth-vectors.svg" "Der Sendepfad reproduziert die offiziellen Referenz-Testvektoren exakt." >}}

Der Sendepfad reproduziert exakt die offiziellen Referenz-Testvektoren von IEEE
802.3 für 200G, 400G und 800G sowie die veröffentlichten Beispielvektoren des
1.6T-Standardentwurfs (P802.3dj).

## Wie wir hierher gekommen sind

| Schritt | Meilenstein |
|---|---|
| MAC | Frame-Controller fertig und in der Simulation bei vier Datenpfadbreiten verifiziert, einschließlich der vollen 1,6-Tbit/s-Breite; von der ersten Zeile bis zum timing-sauberen Design in einer einzigen Arbeitssitzung |
| MAC + PCS auf Silizium | Bei einem Viertel der Endbreite: 258,3 Gbit/s Nutzlast, exakt der theoretische Wert; 625 Milliarden Frames in einer Stunde, null Fehler |
| Vollständiger Link-Layer auf Silizium | Fehlerkorrektur und Lane-Ausrichtung ergänzt: 129 Gbit/s durch die komplette Kette, 312 Milliarden Frames in einer Stunde, null Fehler |
| Fehlerbursts auf Silizium | Zwei Codewörter gleichzeitig getroffen, zehnmal hintereinander: alle bei voller Geschwindigkeit repariert, kein Frame verloren |
| 16-Lane-Struktur auf Silizium | 326,4 Gbit/s durch die volle 16-Lane-Sendestruktur mit Lane-Ausrichtung; 1,08 Billionen Wörter verglichen, null Abweichungen |
| Vollständiger 1.6T-Empfänger (Emulation) | Mehr als 780 Millionen Codewörter, etwa 62 Milliarden Datenblöcke, keiner falsch ohne Markierung |
| Neue Empfängerarchitektur (Emulation) | Nicht rechtzeitig bediente Codewörter: von 1 zu 4.800 auf 1 zu 8.000.000 mit denselben Decodern; keines in 464 Millionen in der empfohlenen Konfiguration am Auslegungspunkt, einschließlich des IEEE-Burst-Modells, und keines mit 10 % mehr Leitungsfehlern |
| Überarbeitete Fehlerkorrektur auf Silizium | Skalierte Verbindung neu gebaut, bei 300 MHz: 312,8 Milliarden Frames und 108 Milliarden Codewörter in einer Stunde, null Fehler; Schutz beim Neustart bei 4 von 4 erzwungenen Neustarts gesehen |

{{< detalle "Warum ist der neueste Durchsatz niedriger als der frühere?" >}}
Der frühere Lauf mit 258,3 Gbit/s enthielt den Frame-Controller und die ersten
PCS-Stufen. Der neueste Lauf enthält den vollständigen Link-Layer, einschließlich
Reed-Solomon-Decoder und Lane-Ausrichtung, in einer Konfiguration, die auf
dasselbe FPGA skaliert ist. Beide wurden bei 300 MHz auf demselben Board
gemessen. Die Rate des vollen 1,6-Tbit/s-Datenpfads wird auf dem A1-Chip selbst
ermittelt.
{{< /detalle >}}

## Was noch vor uns liegt

Wir sagen lieber offen, was noch nicht fertig ist.

- **Die Ergebnisse des neuen Empfängers stammen aus Emulation und Simulation,
  nicht von Silizium.** Der vollständige 1.6T-Korrekturempfänger ist größer als
  unser Evaluierungs-FPGA. Er wird auf einem größeren Baustein oder auf dem
  A1-Chip auf Silizium bewiesen, wo auch seine volle Geschwindigkeit ermittelt
  wird.
- **Heute auf Silizium:** die skalierte Korrekturverbindung mit der
  überarbeiteten Fehlerkorrektur (am 1. Dezember erneut gelaufen) und die volle
  16-Lane-Struktur.
- **„Keines in 464 Millionen“ ist eine Schranke, nicht null:** Der Verlust am
  Auslegungspunkt liegt unter etwa 1 zu 150 Millionen (95 % Konfidenz),
  summiert über fünf Fehlerkanäle: Zufallsfehler (32 Millionen), unsere eigenen
  langen Bursts (336 Millionen) und drei Varianten des IEEE-Burst-Modells
  (96 Millionen). Pro Kanal ist die Schranke schwächer; für Zufallsfehler allein
  1 zu 10 Millionen.
- **Jenseits des Auslegungspunkts verliert auch die empfohlene Konfiguration
  irgendwann Codewörter:** 14 von 32 Millionen bei 22 % mehr Zufallsfehlern. Alle
  waren markiert.
- **Die Burst-Kanäle sind unser eigenes Stressprofil und ein veröffentlichtes
  Modell.** Keines von beiden ist eine Messung an einem echten Transceiver. Die
  Emulation ist bereit, ein gemessenes Fehlerprofil abzuspielen, sobald eines
  verfügbar ist.
- **Die Fälle jenseits des Auslegungspunkts sind von uns gewählte Stresstests**,
  keine normativen Testbedingungen.
- **Der Testkanal ist intern** im Baustein oder in der Emulation. Die Anbindung
  an optische oder elektrische Transceiver ist der nächste
  Integrationsschritt.

## Die Methode

Jedes Ergebnis auf dieser Seite folgt derselben Regel: **simulieren,
synthetisieren, dann auf dem Board beweisen.** Nichts gilt als funktionierend,
bevor es auf Silizium mit unabhängigen Zählern an beiden Enden der Verbindung
gelaufen ist, und jede Änderung läuft mindestens eine Stunde mit ununterbrochenem Verkehr, bevor sie zählt. Wo Silizium ein seltenes Ereignis nicht zeigen kann, zeigt es die kompilierte Emulation derselben Quelle, und die Seite sagt, was was ist.

## Aufgebaut auf bewährtem Ethernet

Der 1.6T-Core baut auf der Hercoss-Ethernet-Familie auf, die bereits auf
FPGA-Silizium läuft: ein 40G-MAC und -PCS, die mit einer kommerziellen
Netzwerkkarte in einem einstündigen Dauertest mit null Fehlern zusammenarbeiten,
25G-Ethernet und eine 103-Gbit/s-SerDes-Verbindung. Siehe
[Hochgeschwindigkeitsverbindungen](/de/projects/high-speed-links/).

## Im Exxo A1

Im [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) steuert dieser Core den
1.6TbE-Port auf acht PAM4-Lanes mit 224 Gbit/s, Teil der bis zu ~2 Tbit/s
Ethernet, die der Chip gleichzeitig tragen kann.

*Technische Details werden zurückgehalten, solange das Patentverfahren läuft.*
Für technische Anfragen oder Investitionsanfragen:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
