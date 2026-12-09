---
build:
  publishResources: false
title: "ETH_1T6 — 1,6-Tb/s-Ethernet mit einer Zeit, die sich beweisen lässt"
layout: article
weight: 6
estado: "IEEE-1588-Präzisionszeit auf Silizium (9. Dez.): Zeitstempel exakt mit FEC, die Zeit jedes Frames selbst verifiziert, 312,8 Milliarden Frames pro Stunde mit null Fehlern · One-Step Transparent Clock in Verifikation"
hidecover: true
seotitle: "ETH_1T6: 1,6-Tb/s-Ethernet-IP-Core mit MAC, PCS, RS-FEC und IEEE-1588-Präzisionszeit — Hercoss"
summary: "Die Ethernet-Schnittstelle des HERCOSS Exxo A1: ein Core vom Frame bis zur Lane, mit MAC, PCS, RS-FEC, Flusskontrolle und IEEE-1588-Präzisionszeit. Von einem leeren Blatt entworfen und im Besitz von Hercoss. Auf Silizium bleiben seine Zeitstempel mit aktivem FEC exakt, 120,000 ns für jeden Frame, und der Core prüft die Zeit jedes Frames in Hardware: 312,8 Milliarden Frames in einer Stunde, keiner mit falscher Zeit, null Fehler."
datos:
  - "IEEE-1588-Präzisionszeit auf Silizium"
  - "Zeitstempel exakt mit FEC: 120,000 ns, min = max"
  - "312,8 Mrd. Frames pro Stunde, 0 Fehler, 0 falsch getaktet"
  - "65 Mio. Zeitstempel gegengeprüft, alle gleich"
  - "129,2 Gb/s Nutzdaten auf dem Prototyp"
  - "One-Step Transparent Clock in Verifikation"
---

{{< stats >}}
{{< stat "0" "Frames mit falscher Zeit: der Core prüfte die Zeit aller 312,8 Milliarden Frames eines Stundenlaufs in Hardware" >}}
{{< stat "120,000 ns" "Schleifenverzögerung jedes PTP-Frames mit aktivem FEC, Minimum gleich Maximum (6,667 ns Streuung ohne die Kompensation)" >}}
{{< stat "312,8 Mrd." "Frames pro Stundenlauf auf Silizium, null Fehler, vier Releases in Folge" >}}
{{< stat "65 Mio." "Zeitstempel gegen einen unabhängigen Pfad im Core geprüft, jeder gleich bis zum letzten Bit" >}}
{{< /stats >}}

{{< aviso "Patentverfahren läuft" >}}
Die Architektur des Fehlerkorrektur-Empfängers ist neu, und ihr Patentverfahren
läuft. Diese Seite zeigt, was der Core leistet; technische Details werden
zurückgehalten, bis das Verfahren es erlaubt. Die Ergebnisse der Präzisionszeit werden veröffentlicht, die Methoden dahinter nicht.
{{< /aviso >}}

**Die Ethernet-Schnittstelle des HERCOSS Exxo A1. Ein Core vom Frame bis zur
Lane: MAC, PCS, RS-FEC, Flusskontrolle und IEEE-1588-Präzisionszeit.** Von
einem leeren Blatt entworfen, im Besitz von Hercoss, gebaut für die Fertigung.

{{< fig "eth-blocks.de.svg" "Blockdiagramm des ETH_1T6-Cores: Client, MAC, Flusskontrolle, PCS, RS-FEC, Lanes, Präzisionszeit-Einheit, Registerbank, Aktivitäts-Gating." >}}

## Warum präzise Zeit zählt

Schnelles Ethernet ist nicht mehr nur Geschwindigkeit. **5G- und 6G-Funk,
Rechenzentrumsnetze, Industriesteuerung und Satelliten brauchen alle Knoten auf
derselben Zeit, auf die Nanosekunde,** über dieselben Links, die die Daten
tragen. Das ist genau dort schwer, wo Links am schnellsten sind:
Vorwärtsfehlerkorrektur (FEC), die jeder Hochgeschwindigkeitslink braucht,
stört das Timing der Frames, die sie schützt.

**ETH_1T6 ist um dieses Problem herum gebaut.** Seine Zeitstempel bewegen sich
nicht, wenn FEC aktiv ist. Und er verlangt nicht, dass man das glaubt: **der Core
prüft sein eigenes Timing bei jedem Frame, in Hardware, im laufenden Betrieb.**

## Neu am 9. Dezember: auf Silizium gemessen

{{< fig "eth-sil9.de.svg" "Sechs Werte, auf Silizium im eigenen Labor gemessen, Dezember 2026." >}}

- **312,8 Milliarden Frames in einer Stunde, null Fehler.** Wiederholt in vier
  aufeinanderfolgenden Releases, mit und ohne FEC. Kein schlechter Frame, kein
  schlechtes Codewort, die Ausrichtung nie verloren.
- **129,2 Gb/s Nutzdaten** auf dem FPGA-Prototyp bei 300 MHz Core-Takt.
- **Jede Funktion auf der Leitung geprüft:** Fehlereinspeisung und Erholung,
  Link-Neustarts, PAUSE und prioritätsbasierte Flusskontrolle,
  Adressfilterung, maximale Länge, Link-Fehlersignalisierung.
- **Wenig Leistung als Entwurfsprinzip:** Stufen ohne Arbeit schalten nicht.
  **In sechzig Millionen Leerlauftakten luden die abgeschalteten Stufen null
  Mal.**

## Präzisionszeit

{{< fig "eth-ts.de.svg" "Schleifenverzögerung von PTP-Frames mit aktivem RS-FEC: 120,000 bis 126,667 ns ohne Kompensation, 120,000 ns für jeden Frame mit ihr. Auf Silizium gemessen." >}}

- **Eine Hardware-Uhr** mit Auflösung unter einer Nanosekunde und feiner
  Ratensteuerung, Zeitstempel in beiden Richtungen, ein Sekundenpuls als
  Ausgang und Eingang.
- **Exakt mit FEC.** Mit aktivem FEC und ausgeschalteter Kompensation streut
  die gemessene Schleifenverzögerung von PTP-Frames über 6,667 ns. **Mit der
  Kompensation von ETH_1T6 sind es 120,000 ns für jeden Frame: Minimum und
  Maximum gleich.**
- **Selbst verifiziert.** Der Core verifiziert die Sendezeit jedes Frames in
  Hardware. **In einem Stundenlauf prüfte er alle 312,8 Milliarden Frames und
  widersprach keinem.** Fünfundsechzig Millionen Zeitstempel wurden gegen einen
  unabhängigen Pfad im selben Core geprüft: alle gleich, bis zum letzten Bit.
- **One-Step Transparent Clock (in Verifikation).** Der Core schreibt die Zeit
  in PTP-Frames, während sie durchlaufen, sodass ein Netz dieser Ports die Zeit
  ohne Software im Pfad verteilt.

## Gebaut für die Serie

- **Ein Core, ein Eigentümer:** keine lizenzierten Blöcke darin.
- Eine Registerbank mit Status, Zählern und Interrupt für jede Funktion.
- Portables RTL: dasselbe Design heute auf dem FPGA und im A1-Silizium.
- Eine Regressions-Suite und ein Hardware-Selbsttest, der auf dem echten Gerät
  läuft.
- **Jedes Release wird auf Silizium abgeschlossen, bevor das nächste beginnt.**

## Roadmap

{{< fig "eth-road9.de.svg" "Sieben Schritte: fünf auf Silizium bewiesen, die One-Step Transparent Clock in Verifikation, 1,6 Tb/s auf Silizium als Nächstes." >}}

| Schritt | Stand |
|---|---|
| MAC, PCS, RS-FEC, Lane-Ausrichtung | **Auf Silizium bewiesen** |
| Flusskontrolle, Statistik, Filter | **Auf Silizium bewiesen** |
| IEEE-1588-Uhr und Zeitstempel | **Auf Silizium bewiesen** |
| Zeitstempel exakt mit FEC | **Auf Silizium bewiesen** |
| Selbst verifizierte Zeit jedes Frames | **Auf Silizium bewiesen** |
| One-Step Transparent Clock | In Verifikation |
| 1,6-Tb/s-Modus auf Silizium | Als Nächstes: braucht eine Plattform mit voller Rate |

## Wo wir ehrlich sind

Die Werte oben stammen von einem FPGA-Prototyp in einer 129-Gb/s-Konfiguration.
**Der 1,6-Tb/s-Modus ist dasselbe Design in seiner breitesten Konfiguration; er
läuft in der Simulation und geht auf einer Plattform, die ihn tragen kann, auf
Silizium.** Auf dem Prototyp läuft das FEC als Fehlererkennung; der Korrektor
ist in der Simulation verifiziert. Wir veröffentlichen, was wir gemessen haben,
und sagen, was nicht.

## 6. Dezember: alles, was ein Serienchip von einem Ethernet-MAC braucht

Ein MAC, der nur Frames bewegt, ist eine Demonstration. Ein MAC, der in einem
Chip ausgeliefert wird, muss außerdem zählen, filtern, begrenzen, pausieren und
melden. **Am 6. Dezember erhielt der Core diesen vollständigen
Funktionsumfang, und alles wurde in einer einzigen Sitzung auf Silizium
bewiesen.**

{{< fig "eth-mac.de.svg" "Der Serien-Funktionsumfang des MAC auf der laufenden Verbindung auf Silizium, gefolgt von einer Stunde über ein externes Kabel. eigenes Board, 300 MHz." >}}

- **Vollständige Verkehrsstatistik:** Frame-Zähler, Größen und Fehlerklassen,
  die Zahlen, auf die sich Netzwerksoftware und Betreiber verlassen.
- **Adressfilterung:** Unicast, Multicast und Broadcast.
- **Durchsetzung der maximalen Framelänge.**
- **Flusssteuerung, klassisches PAUSE und prioritätsbasiertes PFC:** Die
  Verbindung wurde pausiert und wieder freigegeben, **ohne einen einzigen Frame
  zu verlieren oder zu verfälschen.** Prioritätsbasierte Flusssteuerung ist die
  Grundlage verlustfreier Rechenzentrums- und KI-Netze.
- **Link-Fehlersignalisierung:** lokale und entfernte Fehler werden erkannt und
  gemeldet.

| Ergebnis | Gemessen auf Silizium, eigenes Board, 300 MHz |
|---|---|
| Funktionsprüfungen | **Jede Prüfung bestanden** |
| Eine Stunde über ein externes Kabel | **312,8 Milliarden Frames, null Fehler** |
| Nutzdaten in dieser Stunde | **129 Gbit/s** |

Die Siliziumläufe prüfen eine exakte Abrechnung Frame für Frame: Ein Ergebnis
zählt nur, wenn die Zahlen an beiden Enden übereinstimmen.

## Von den Daten rein zu den 1.6T-Lanes raus

{{< fig "eth-path.de.svg" "Alles zwischen den Daten des Chips und den 16 Leitungs-Lanes ist Hercoss' eigenes Design. Grün: auf Silizium in der skalierten Konfiguration bewiesen. Blau: Emulation." >}}

Der HERCOSS-1.6T-Ethernet-Core ist ein **vollständiger Ethernet-Link-Layer-IP-Core
für 1,6 Terabit pro Sekunde**, die neueste Ethernet-Generation, von Hercoss von
Grund auf für den Chip [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/)
geschrieben. Er deckt alles zwischen den Daten des Chips und den optischen oder
elektrischen Lanes ab:

- **MAC:** Frame-Verarbeitung, mit dem Serien-Funktionsumfang oben.
- **PCS:** Leitungscodierung und Verteilung auf die Lanes, mit automatischem
  Einrasten, Deskew und Umordnen der Lanes.
- **RS-FEC:** Reed-Solomon-Vorwärtsfehlerkorrektur. Sie repariert beschädigte
  Codewörter bis zur Grenze des Standardcodes und markiert alles darüber
  zuverlässig. Ihre Einheiten haben eine Energiesparsteuerung.
- **Software-Registerschnittstelle:** Zähler, Ereignisse und volle Steuerung per
  Software.

**Er ist skalierbar ausgelegt:** Dieselbe Quelle läuft von einer schmalen
Testkonfiguration bis zur vollen 1.6T-Breite. **Es ist kein Wrapper um
Fremd-IP. Jeder Block ist unser eigener.**

## Warum es zählt

1.6T-Ethernet ist die Verbindung, auf die **KI-Cluster und Rechenzentren jetzt
umsteigen.** Bei dieser Geschwindigkeit ist die Logik, die die Daten rahmt,
schützt und ausrichtet, einer der schwierigsten digitalen Blöcke eines Chips,
und **nur sehr wenige Unternehmen haben eine eigene Implementierung.** Der
eigene Core bedeutet, dass der A1 **für seine schnellste Schnittstelle nicht von
Fremdlizenzen abhängt.**

Bei 1,6 Tbit/s kann ein Controller nicht mehr einen Frame nach dem anderen
abarbeiten: Jeder Takt trägt 4.096 Bit, genug, damit mehrere vollständige Frames
im selben Takt beginnen und enden. Der Core ist von Anfang an dafür gebaut, und
seine Breite entspricht acht Lanes des [NOC_512](/de/projects/noc-512/)-Netzes,
sodass Daten ohne Umwandlung zwischen dem Port und dem Rest des Chips fließen.

{{< fig "eth-cycle.svg" "Ein Takt bei 1,6 Tbit/s: 4.096 Bit, acht Netz-Lanes, mehrere Frames. Konzeptionell." >}}

## Wie validiert wird

- **Das Entwicklungsboard kann keine 1.6T-Leitungsrate fahren.** Sein FPGA ist weit kleiner als der A1. Deshalb **wird jede Funktion
  auf echtem Silizium in einer skalierten Konfiguration bewiesen, beim selben
  300-MHz-Takt.**
- **Die volle 1.6T-Breite und die Lane-Struktur werden in Simulation und
  Emulation bewiesen**, mit derselben Quelle, die auf Silizium geht.
- **Jede Version durchläuft lange automatisierte Testkampagnen**, bevor sie das
  Board erreicht.

Wir halten beide Arten von Belegen sichtbar getrennt: Eine Emulationszahl wird
nie als Siliziumzahl ausgegeben.

## Sechs Meilensteine, November bis 6. Dezember

{{< fig "eth-milestones.de.svg" "Vom ersten Silizium zum Serien-MAC. Jeder einstündige Lauf: null Fehler." >}}

| Wann | Meilenstein | Ergebnis |
|---|---|---|
| Nov. 2026 | **Erstes Silizium** | 236,8 Gbit/s im ersten Durchgang, dann 258,3 Gbit/s Nutzdaten geprüft bei 300 MHz; eine Stunde: etwa 626 Milliarden Frames, null Fehler |
| Nov. 2026 | **Vollständige Software-Registerschnittstelle auf Silizium** | Einschließlich externer Kabelschleife, erzeugter Leitungsfehler und Erholung; eine Stunde: 626 Milliarden Frames, null Fehler |
| Nov. 2026 | **1.6T-Lane-Struktur auf Silizium** | Zwei Ströme, 16 Lanes: 326,4 Gbit/s Leitung Bit für Bit geprüft; eine Stunde: über 1 Billion Lane-Wörter, keines falsch |
| Dez. 2026 | **Vorwärtsfehlerkorrektur auf Silizium** | Fehler bis zur Grenze des Standards korrigiert, alles darüber zuverlässig markiert; eine Stunde: 313 Milliarden Frames und 108 Milliarden Codewörter, null Fehler |
| Dez. 2026 | **Energiesparsteuerung** der Fehlerkorrektur-Einheiten | In Emulation verifiziert |
| 6. Dez. 2026 | **Serien-Funktionsumfang des MAC auf Silizium** | Statistik, Filterung, Framelänge, PAUSE und PFC, Fehlersignalisierung: jede Prüfung bestanden; eine Stunde über externes Kabel: 312,8 Milliarden Frames, null Fehler, 129 Gbit/s Nutzdaten |

## Technische Qualität

- **Timing bei 300 MHz auf dem Board geschlossen, mit null fehlerhaften
  Pfaden**, nach einer eigenen Bereinigungsrunde. Die Probleme wurden mit Hercoss'
  eigenen Analysewerkzeugen gefunden und **im Design behoben, nicht durch einen
  niedrigeren Takt versteckt.**
- **Jede Funktion hat eine eigene automatisierte Testbench über alle
  unterstützten Breiten**, und die Siliziumläufe prüfen eine exakte Abrechnung
  Frame für Frame.

## Im Detail: der Fehlerkorrektur-Empfänger (2. Dezember)

{{< fig "eth-evidence.de.svg" "Zwei Arten von Belegen, getrennt gehalten: was auf Silizium lief, und was in Simulation und kompilierter Emulation des echten Designs festgestellt wurde." >}}

Alles Folgende ist gemessen. Wir halten zwei Arten von Belegen sichtbar
getrennt: was **auf Silizium** lief, auf einem FPGA im eigenen Labor, und was in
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
inzwischen auf demselben FPGA im eigenen Labor bei 300 MHz:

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
- **Unser eigenes Modell lieferte die Verbesserung vor jeder Messung, und die
Messungen stimmten damit überein, dreimal hintereinander.** Das Design wird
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

## Zuvor auf Silizium: die skalierte Verbindung (26. November)

Der Core läuft heute auf echtem Silizium, einem FPGA im eigenen Labor, in einer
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
| MAC + PCS auf Silizium | 236,8 Gbit/s im ersten Durchgang; dann, bei einem Viertel der Endbreite, 258,3 Gbit/s Nutzlast, exakt der theoretische Wert; etwa 626 Milliarden Frames in einer Stunde, null Fehler |
| Software-Registerschnittstelle auf Silizium | Vollständige Registerschnittstelle, externe Kabelschleife, erzeugte Leitungsfehler und Erholung; 626 Milliarden Frames in einer Stunde, null Fehler |
| Vollständiger Link-Layer auf Silizium | Fehlerkorrektur und Lane-Ausrichtung ergänzt: 129 Gbit/s durch die komplette Kette, 312 Milliarden Frames in einer Stunde, null Fehler |
| Fehlerbursts auf Silizium | Zwei Codewörter gleichzeitig getroffen, zehnmal hintereinander: alle bei voller Geschwindigkeit repariert, kein Frame verloren |
| 16-Lane-Struktur auf Silizium | 326,4 Gbit/s durch die volle 16-Lane-Sendestruktur mit Lane-Ausrichtung; 1,08 Billionen Wörter verglichen, null Abweichungen |
| Vollständiger 1.6T-Empfänger (Emulation) | Mehr als 780 Millionen Codewörter, etwa 62 Milliarden Datenblöcke, keiner falsch ohne Markierung |
| Neue Empfängerarchitektur (Emulation) | Nicht rechtzeitig bediente Codewörter: von 1 zu 4.800 auf 1 zu 8.000.000 mit denselben Decodern; keines in 464 Millionen in der empfohlenen Konfiguration am Auslegungspunkt, einschließlich des IEEE-Burst-Modells, und keines mit 10 % mehr Leitungsfehlern |
| Überarbeitete Fehlerkorrektur auf Silizium | Skalierte Verbindung neu gebaut, bei 300 MHz: 312,8 Milliarden Frames und 108 Milliarden Codewörter in einer Stunde, null Fehler; Schutz beim Neustart bei 4 von 4 erzwungenen Neustarts gesehen |
| Energiesparen (Emulation) | Energiesparsteuerung der Fehlerkorrektur-Einheiten, in Emulation verifiziert |
| Serien-Funktionsumfang des MAC auf Silizium (6. Dez.) | Statistik, Adressfilterung, Framelänge, PAUSE und PFC, Fehlersignalisierung: jede Prüfung bestanden; eine Stunde über externes Kabel: 312,8 Milliarden Frames, null Fehler, 129 Gbit/s Nutzdaten |
| Timing-Bereinigung | 300 MHz auf dem Board mit null fehlerhaften Pfaden, im Design behoben, Takt unverändert |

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

- **Als Nächstes: die verbleibenden Konformitätspunkte auf der Empfangsseite
  und weitere Flächenreduktion für den Chip.**
- **1.6T-Silizium mit voller Rate braucht einen größeren Baustein oder den A1
  selbst.** Das Design ist in Simulation und Emulation dafür bereit.
- **Die Ergebnisse des neuen Empfängers stammen aus Emulation und Simulation,
  nicht von Silizium.** Der vollständige 1.6T-Korrekturempfänger ist größer als
  unser Evaluierungs-FPGA. Er wird auf einem größeren Baustein oder auf dem
  A1-Chip auf Silizium bewiesen, wo auch seine volle Geschwindigkeit ermittelt
  wird.
- **Heute auf Silizium:** der Serien-Funktionsumfang des MAC, die
  Software-Registerschnittstelle, die skalierte Korrekturverbindung mit der
  überarbeiteten Fehlerkorrektur und die volle 16-Lane-Struktur, alles in
  skalierten Konfigurationen bei 300 MHz.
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
- **Der Testkanal ist intern** im Baustein, ein kurzes externes Kabel auf dem
  Board oder die Emulation. Die Anbindung an optische oder elektrische
  Transceiver ist der nächste Integrationsschritt.

## Die Methode

Jedes Ergebnis auf dieser Seite folgt derselben Regel: **simulieren,
synthetisieren, dann auf dem Board beweisen.** Nichts gilt als funktionierend,
bevor es auf Silizium mit unabhängigen Zählern an beiden Enden der Verbindung
gelaufen ist, und jede Änderung läuft mindestens eine Stunde mit ununterbrochenem Verkehr, bevor sie zählt. Wo Silizium ein seltenes Ereignis nicht zeigen kann, zeigt es die kompilierte Emulation derselben Quelle, und die Seite sagt, was was ist.

## Aufgebaut auf bewährtem Ethernet

Der 1.6T-Core baut auf der Hercoss-Ethernet-Familie auf, die bereits auf
FPGA-Silizium läuft: ein 40G-MAC und -PCS, die mit einer kommerziellen
Netzwerkkarte in einem einstündigen Dauertest mit null Fehlern zusammenarbeiten,
25G-Ethernet, eine 103-Gbit/s-SerDes-Verbindung und ein Core für präzise Zeit (PTP). Siehe
[Hochgeschwindigkeitsverbindungen](/de/projects/high-speed-links/).

## Im Exxo A1

Im [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) steuert dieser Core den
1.6TbE-Port auf acht PAM4-Lanes mit 224 Gbit/s, Teil der bis zu ~2 Tbit/s
Ethernet, die der Chip gleichzeitig tragen kann.

*Technische Details werden zurückgehalten, solange das Patentverfahren läuft.*
Für technische Anfragen oder Investitionsanfragen:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
