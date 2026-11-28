---
title: "DDRC_72: der selbstheilende Speichercontroller, heute DDR4 und als Nächstes DDR5"
layout: article
weight: 7
estado: "DDR4 in der Simulation verifiziert · 240 / 240 Läufe, 0 JEDEC-Timing-Verletzungen · DDR5 auf der Roadmap"
hidecover: true
seotitle: "DDRC_72: selbstheilender, strahlungstoleranter DDR4-/DDR5-Speichercontroller für die Raumfahrt — Hercoss"
summary: "Hercoss' eigener Speichercontroller für den HERCOSS Exxo A1: 64 Datenbits plus 8 ECC-Bits für bis zu 128 GiB, als COTS- und als strahlungsgehärteter Build aus einer Codebasis; der gehärtete läuft nach einem Latch-up oder dem dauerhaften Verlust eines Teils seiner eigenen Logik weiter und repariert sich selbst. Heute DDR4, in Erweiterung auf DDR5, damit derselbe Chip den Speicher nutzen kann, den es heute für die Raumfahrt gibt, und den Speicher, zu dem die Industrie wechselt."
datos:
  - "64 + 8 Bit, bis 128 GiB"
  - "Übersteht einen toten Speicherchip"
  - "Heilt die eigene Logik (Rad-hard)"
  - "240 / 240 Läufe, 0 Timing-Verletzungen"
  - "Heute DDR4 · als Nächstes DDR5"
---

{{< stats >}}
{{< stat "240 / 240" "randomisierte Simulationsläufe bestanden, jeder mit einem ausgefallenen Speicherchip und einer hängenden Zeile" >}}
{{< stat "0" "JEDEC-Timing-Verletzungen, geprüft von einem unabhängigen Protokollmonitor" >}}
{{< stat "1 Chip" "kann komplett ausfallen, und die Daten kommen trotzdem korrekt zurück" >}}
{{< stat "DDR4 + DDR5" "eine Zuverlässigkeits-Engine für beide Speichergenerationen: heute DDR4, DDR5 auf der Roadmap" >}}
{{< /stats >}}

{{< aviso "Patentanmeldungen in Vorbereitung" >}}
Mehrere Innovationen von DDRC_72 werden für Patentanmeldungen vorbereitet.
Diese Seite sagt, was jede Funktion erreicht, nie wie sie funktioniert.
{{< /aviso >}}

## Was es ist

DDRC_72 ist **Hercoss' eigene Speichercontroller-IP für den Chip
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/)**: ein Controller für **64
Datenbits plus 8 Fehlerkorrekturbits und bis zu 128 GiB**, von Grund auf in
VHDL-2008 geschrieben. Es gibt ihn als **zwei Builds aus einer Codebasis**:
einen COTS-Build und einen strahlungsgehärteten Build, der **nach einem Latch-up
oder dem dauerhaften Verlust eines Teils seiner eigenen Logik weiterläuft und
sich selbst repariert.**

**Heute ist es DDR4, und es wird auf DDR5 erweitert**, damit derselbe Chip den
Speicher nutzen kann, den es heute für die Raumfahrt gibt, und den Speicher,
zu dem die Industrie wechselt.

{{< fig "ddr-block.de.svg" "DDRC_72 auf Blockebene: vom Network-on-Chip bis zum DRAM, mit Fehlerkorrektur und Zuverlässigkeits-Engine neben dem Datenpfad. Der analoge PHY ist nicht Teil dieser IP." >}}

## Warum Speicher die Schwachstelle im Orbit ist

**Jeder Prozessor ist nur so vertrauenswürdig wie sein Speicher.** Im Orbit
kippen Teilchen Bits, legen ganze Speicherchips lahm und können Transistoren
zerstören. Kommerzielle Controller gehen davon aus, dass der Speicher meist
gesund ist und der Controller selbst nie ausfällt. **DDRC_72 geht von keinem
von beiden aus.**

Für Investoren: Der Speichercontroller und seine Fehlerbehandlung gehören zu
den Teilen eines System-on-Chip, die für die Raumfahrt am schwersten
zuzukaufen sind. Eigene IP beseitigt im A1 **eine Lizenzabhängigkeit und eine
Abhängigkeit von Exportkontrollen.**

## Drei Schutzebenen

### Fehlerkorrektur

- **Übersteht den vollständigen Ausfall eines Speicherchips** (Chipkill) mit
  x4-Bausteinen und korrigiert danach einen weiteren Fehler, sobald der
  ausgefallene Chip bekannt ist.
- Ein klassischer Modus, der einen Fehler korrigiert und zwei erkennt, für
  x8-Bausteine.
- **Nicht korrigierbare Daten werden markiert**, damit sie später nie für gute
  Daten gehalten werden. In jedem simulierten Doppelfehlerfall meldete der
  Controller einen Fehler an den Bus, statt stillschweigend falsche Daten
  zurückzugeben.
- Ein bitgenaues Referenzmodell prüft den Hardware-Decoder gegen.

{{< fig "ddr-chipkill.svg" "Ein Speicherchip des Wortes fällt komplett aus; der Controller liefert weiterhin korrekte Daten. Konzept." >}}

### Selbstverwaltete Zuverlässigkeit, ohne Software in der Schleife

- **Scrubbing im Hintergrund, das von selbst schneller wird,** wenn die
  Fehlerrate steigt, etwa bei einem solaren Teilchenereignis, und zusätzliches
  Scrubbing rund um die Stelle, an der gerade ein Fehler gefunden wurde.
- **Fehlerdiagnose auf dem Chip:** Der Controller unterscheidet ein
  durchfliegendes Teilchen, eine ausfallende Zeile und einen ausfallenden Chip
  und reagiert selbst. Transiente Störungen werden repariert, **eine
  ausfallende Zeile wird bei laufendem Verkehr durch eine Ersatzzeile
  ersetzt**, ein ausfallender Chip wird aus dem Datenpfad genommen.
- Recovery bei funktionalen Unterbrechungen eines Speicherchips, Soft Post
  Package Repair, Fehlerprotokoll und Interrupts.

{{< fig "ddr-scrub.svg" "Darstellung des Verhaltens: Der Scrubbing-Aufwand folgt der Strahlungsumgebung. Nicht maßstäblich; keine Flugdaten." >}}

### Ein Controller, der sich selbst heilt (gehärteter Build)

- Nach einem **Latch-up** wird der betroffene Teil des Controllers
  abgeschaltet, gekühlt, getestet und wieder in den Gleichtakt mit den anderen
  gebracht, **ohne den Speicherverkehr zu stoppen und ohne das DRAM-Timing zu
  verletzen.**
- Ein **dauerhaft zerstörter** Teil wird erkannt, stillgelegt und durch eine
  Reserve ersetzt.
- Die DRAM-Pins werden in einem sicheren Zustand gehalten, wenn kein gesunder
  Teil verfügbar ist.

{{< fig "ddr-islands.de.svg" "Der gehärtete Build auf Blockebene: redundante Inseln, eine kalte Reserve und abgestimmte Ausgänge. Patentanmeldungen in Vorbereitung." >}}

## Was neu ist

1. **Ein Controller, der sich selbst heilt.** Redundante Logik ist üblich. Eine
   reparierte Kopie in einen laufenden DRAM-Controller zurückzubringen, im
   Gleichtakt und ohne die Timing-Regeln des Speichers zu verletzen, ist der
   schwierige Teil, und hier geschieht es in Hardware.
2. **Erst prüfen, dann vertrauen.** Ein abgeschalteter Teil wird getestet,
   bevor er wieder mitstimmen darf, und dauerhaft stillgelegt, wenn er weiter
   ausfällt.
3. **Scrubbing, das dem Weltraumwetter folgt.** Der Controller schätzt den
   Teilchenfluss aus seiner eigenen Fehlerstatistik und passt sich an.
4. **Fehlerdiagnose auf dem Chip.** Er unterscheidet ein durchfliegendes
   Teilchen, eine sterbende Zeile und einen sterbenden Chip und wählt für jeden
   Fall die günstigste Reparatur.
5. **Zeilenreparatur im Betrieb.** Eine ausfallende Zeile wird in eine
   Ersatzzeile verlegt, während das System weiterarbeitet.
6. **Verlorene Daten bleiben als verloren erkennbar.** Fehler können ein
   verlorenes Wort nicht wieder in etwas verwandeln, das gültig aussieht.

## Heute DDR4, als Nächstes DDR5

{{< fig "ddr-gen.de.svg" "Ein Controller, zwei Speichergenerationen. DDR4 gibt es heute; DDR5 ist auf der Roadmap. Die Zuverlässigkeits-Engine ist für beide dieselbe." >}}

### Warum DDR5

- **Die Industrie hat gewechselt.** Die drei großen DRAM-Hersteller haben das
  Ende von Mainstream-DDR4 angekündigt und verlagern ihre Kapazität auf DDR5
  und HBM. Die Auslauftermine haben sich mit steigenden Preisen verschoben, und
  kleinere Anbieter machen weiter, aber ein Chip, der zehn Jahre oder länger
  verkauft wird, kann nicht nur von DDR4 abhängen.
- **Mehr Speicher pro Chip und mehr Geschwindigkeit.** DDR5 hebt die maximale
  Chipdichte von 16 Gbit auf 64 Gbit. Es startete mit bis zu 6,4 Gbit/s pro Pin,
  doppelt so viel wie die 3,2 von DDR4, und JEDEC hat es 2024 auf 8,8 Gbit/s
  erweitert.
- **Eine Architektur, die der Zuverlässigkeit hilft.** Ein Modul trägt zwei
  unabhängige 40-Bit-Subkanäle (je 32 Daten + 8 ECC), 32 statt 16 Bänke, doppelt
  so lange Bursts, feineres Refresh, Fehlerkorrektur in jedem Speicherchip und
  Spannungsregelung auf dem Modul.
- **KI und Verarbeitung an Bord.** Die Nutzlastverarbeitung im Orbit braucht
  die Speicherbandbreite und -kapazität, die künftig nur DDR5 bietet.

### Warum beide, in einem Controller

- **Raumfahrtspeicher ist heute DDR4.** Strahlungstolerantes,
  raumfahrtqualifiziertes DDR4 mit genau dieser 64 + 8-Bit-Organisation ist in
  Bausteinen mit 4, 8 und 16 GB am Markt. Ein Raumfahrtrechner, der heute gebaut
  wird, nutzt DDR4.
- **Kommerzieller Speicher ist morgen DDR5.** Die COTS-Variante des A1 und jede
  New-Space-Mission mit kommerziellen Bauteilen werden DDR5 jedes Jahr leichter
  beschaffen können.
- **Verschiedene Missionen, ein Chip.** DDR4 für Missionen, die Flugerfahrung
  und qualifizierte Bauteile brauchen; DDR5 für Missionen, die Kapazität und
  Bandbreite brauchen. **Der Kunde wählt den Speicher, nicht den Chip.**
- **Eine Versicherung für die Lieferkette.** Wird eine Generation knapp oder
  teuer, wechselt dasselbe Design zur anderen. Der DDR4-Preisanstieg 2025 und
  2026 zeigt, dass das keine Theorie ist.
- **Eine Zuverlässigkeits-Engine für beide.** Fehlerkorrektur, Fehlerdiagnose,
  Reparatur und Selbstheilung sind gemeinsam; nur die Protokollschicht
  unterscheidet sich.

**Geplant für DDR5:** zwei 40-Bit-Subkanal-Controller hinter einem
gemeinsamen AXI-Frontend, DDR4 oder DDR5 beim Build und per Register wählbar,
derselbe Fehlerkorrekturcode auf die Subkanalbreite gekürzt, DDR5-Refresh-
Management und der Modul-Managementbus. Die Architektur ist festgelegt; die
Implementierung hat noch nicht begonnen.

## Auf die harte Tour verifiziert

{{< fig "ddr-matrix.de.svg" "Die randomisierte Kampagne des COTS-Builds: 6 Konfigurationsmodi × 40 Seeds, alle bestanden, in der Simulation." >}}

- **240 randomisierte Läufe, alle bestanden:** 6 Konfigurationsmodi (Open- oder
  Closed-Page-Strategie, beide Fehlerkorrekturmodi, zwei Adresszuordnungen,
  Bank-Hashing an oder aus) × 40 Seeds.
- **Null JEDEC-Timing-Verletzungen,** gemeldet von einem unabhängigen
  Protokollmonitor im Speichermodell.
- **Jeder Lauf ist feindlich:** Er injiziert Einzelstörungen, lässt einen ganzen
  Speicherchip ausfallen, setzt eine hängende Zeile und prüft jedes
  zurückgelesene Byte.
- **Die Kampagne hat echte Fehler gefunden, bevor ein Kunde es konnte:** einen
  Livelock im Scheduler, einen Warteschlangenüberlauf, der eine Anfrage
  verlor, und zwei Schwächen in der Fehlerklassifikation. Alle vier sind
  behoben.
- **Gehärteter Build:** Die vollständige Regression (Störung, Latch-up,
  zerstörte Insel) wurde mit einer früheren Revision bestanden; der Seed-Sweep
  der aktuellen Revision läuft.
- **FPGA-Synthese** auf AMD Versal VE2302, out-of-context: etwa 78.500 LUTs bei
  125,5 MHz, aus einer früheren Revision, wird neu gemessen. Ziel 150 MHz.

{{< detalle "Für Chip-Begeisterte" >}}
Reines VHDL-2008, keine Hersteller-IP, simuliert mit dem Open-Source-Simulator
GHDL, dieselbe Quelle für FPGA und ASIC. Ein zweistufiger Scheduler und ein
11-stufig gepipelineter Reed-Solomon-Decoder. Zum Chip hin ein AXI4-Slave mit
512-Bit-Daten, eine Cache-Zeile pro Takt, plus eine separate
AXI4-Registerschnittstelle; zum PHY hin eine Schnittstelle nach Art von DFI.
Ausgelegt nach den Befehls- und Timing-Regeln von JEDEC DDR4, in der
Simulation von einem Protokollmonitor geprüft.
{{< /detalle >}}

## Stand, ohne Umschweife

| | |
|---|---|
| DDR4-Controller, COTS-Build | **In der Simulation verifiziert:** 240 / 240 Läufe, 0 JEDEC-Timing-Verletzungen |
| Gehärteter Build | Vollständige Regression mit einer früheren Revision bestanden; aktueller Seed-Sweep läuft |
| FPGA-Synthese | Etwa 78.500 LUTs bei 125,5 MHz (frühere Revision, wird neu gemessen) |
| Board-Selbsttest, COTS-Build, Trenz TE0950 | Design vorhanden; noch nicht auf Hardware gelaufen |
| DDR5 | Architektur festgelegt; Implementierung nicht begonnen |
| Analoger PHY | Nicht Teil dieser IP |

*Nur in der Simulation verifiziert: noch kein echtes DRAM, kein Silizium, kein
Strahlungstest. Der gehärtete Build passt nicht auf das aktuelle FPGA und wird
daher nur in der Simulation verifiziert. JEDEC-Standards sind
kostenpflichtig; die Timing-Werte der Standardkonfiguration werden vor jedem
Tape-out gegen die offiziellen Dokumente geprüft.*

## Roadmap

1. **DDR5:** zwei 40-Bit-Subkanäle hinter einem AXI-Frontend, DDR4 oder DDR5
   beim Build und per Register wählbar.
2. **Timing und Fläche:** 150 MHz auf dem aktuellen FPGA; DDR5 braucht einen
   deutlich schnelleren Controller-Takt.
3. **Hardware-Lauf** des COTS-Builds auf dem Trenz TE0950 (AMD Versal VE2302).
4. **Längere Kampagnen** für den gehärteten Build; gezielte Tests für mehr
   Ranks und schnellere Speed-Grades.
5. **PHY:** nicht Teil dieser IP. Für DDR5 braucht er einen fortschrittlicheren
   Prozess als den offenen 130-nm-Knoten der frühen A1-Arbeit; das ist ein
   offener Punkt.

## Teil der Hercoss-IP-Familie

DDRC_72 ergänzt die [Hercoss-IP-Cores](/de/projects/ip-core-family/), aus denen
der Exxo A1 besteht: den Prozessor [RV128IMAC](/de/projects/rv128imac/), das
Network-on-Chip [NOC_512](/de/projects/noc-512/), den
[1,6-Tbit/s-Ethernet](/de/projects/eth-1t6/)-Core und den PCI-Express-Controller
[PCIE_G5](/de/projects/pcie-g5/). Wie sie ist er in Europa und im Haus
entwickelt: ein Speichersubsystem für die Raumfahrt, das nicht von
exportkontrollierten Bauteilen abhängt.

Interesse am HERCOSS Exxo A1 oder an DDRC_72?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)

Quellen für die Marktdaten zu DDR4 und DDR5:
[TrendForce, DDR4-Ausstiegsplan](https://www.trendforce.com/news/2025/07/09/news-ddr4-exit-timeline-unfolds-for-top-memory-makers-plans-for-samsung-sk-hynix-and-micron) ·
[Tom's Hardware, DDR4-Produktion bis 2026](https://www.tomshardware.com/pc-components/ddr4/ddr4-production-expected-to-continue-until-2026-samsung-sk-hynix-and-micron-will-continue-serving-industry-clients-for-longer) ·
[AnandTech, DDR5-Spezifikation](https://www.anandtech.com/show/15912) ·
[AnandTech, DDR5 auf 8800 MT/s erweitert](https://www.anandtech.com/show/21363) ·
[Semiconductor Engineering, fünf zentrale Änderungen bei DDR5-DIMMs](https://semiengineering.com/five-key-changes-coming-with-ddr5-dimms) ·
[All About Circuits, strahlungsgehärteter 16-GB-DDR4](https://www.allaboutcircuits.com/news/teledyne-e2v-adds-16-gb-variant-rad-hard-ddr4-memory-portfolio/)
