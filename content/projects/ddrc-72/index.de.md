---
build:
  publishResources: false
title: "DDRC_72 — der Speichercontroller des HERCOSS Exxo A1"
layout: article
weight: 7
estado: "v0.8.2 veröffentlicht (10. Dez. 2026) · neue Reaktion auf Teilchentreffer: 18× weniger Lesezugriffe pro Störung, jeder eingespeiste Fehler repariert · DDR4 und DDR5, volle Regression grün, 0 Timing-Verletzungen · 139 MHz in der FPGA-Synthese, 59 % des Bausteins"
hidecover: true
seotitle: "DDRC_72: selbstheilende DDR4- und DDR5-Speichercontroller-IP für die Raumfahrt — Hercoss"
summary: "Ein Controller, DDR4 und DDR5, gebaut, um den Weltraum zu überstehen. Hercoss' eigener Speichercontroller für den HERCOSS Exxo A1 betreibt beide Standards aus einem Core, bis 128 GiB mit 64 Datenbits plus 8 Bits Fehlerkorrektur, in einem kommerziellen Build und einem strahlungsgehärteten Build, der weiterarbeitet, nachdem ein Teilchen einen Teil von ihm zerstört hat. Zwischen November und Dezember 2026 wurde aus einem ersten Entwurf mit 40 MHz, der 97 % eines FPGA füllte, ein selbstreparierender Controller für zwei Standards mit 139,3 MHz auf 59 % desselben FPGA, und unterwegs kamen DDR5, Spiegelung und Reparatur im Feld hinzu. In Simulation und FPGA-Synthese validiert, ohne eine JEDEC-Timing-Verletzung; noch nicht auf Silizium."
datos:
  - "v0.8.2 veröffentlicht: 256 → 14 Lesezugriffe pro Störung (18× weniger)"
  - "DDR4 und DDR5 in einem Core"
  - "Bis 128 GiB · 64 + 8 ECC-Bits"
  - "139,3 MHz, 3,5× die erste Version (FPGA-Stellvertreter)"
  - "59 % des FPGA, vorher 97 %"
  - "0 JEDEC-Timing-Verletzungen"
  - "9 Erfindungskandidaten"
---

{{< stats >}}
{{< stat "139 MHz" "Controller-Takt in der FPGA-Synthese, 3,5× die erste Version, während der Core von 97 % auf 59 % des Bausteins schrumpfte" >}}
{{< stat "18×" "weniger Speicherlesezugriffe, um einen Teilchentreffer zu bereinigen, in v0.8.2, veröffentlicht am 10. Dezember, jeder eingespeiste Fehler repariert" >}}
{{< stat "0" "JEDEC-Timing-Verletzungen in allen DDR4- und DDR5-Regressionen" >}}
{{< stat "9" "Erfindungskandidaten, Patentverfahren läuft; ein weiterer wurde gemessen und verworfen" >}}
{{< /stats >}}

{{< aviso "Patentverfahren läuft" >}}
Neun Erfindungen von DDRC_72 sind Patentkandidaten; noch keine ist
eingereicht. Diese Seite sagt, was jede erreicht, nie wie sie funktioniert. Der
Controller ist in Simulation und FPGA-Synthese validiert, **noch nicht auf
Silizium**.
{{< /aviso >}}

## Neu am 10. Dezember: v0.8.2 veröffentlicht, mit einer klügeren Reaktion auf Teilchentreffer

**DDRC_72 v0.8.2 ist veröffentlicht und hat die volle Regression bestanden:
DDR4 und DDR5, Standard- und strahlungsgehärtete Builds, null
JEDEC-Timing-Verletzungen.** Sie bringt eine neue Reaktion auf Teilchentreffer.
Ein Teilchen kann mehrere benachbarte Speicherzellen zugleich beschädigen; der
Controller findet und repariert diesen Schaden jetzt mit einem Bruchteil der
Arbeit. *Patentverfahren läuft, noch nicht angemeldet: diese Seite zeigt das
Ergebnis, nie die Methode.*

{{< fig "ddr-v08.de.svg" "v0.8.2, veröffentlicht am 10. Dezember 2026: die neue Reaktion auf Teilchentreffer, in der Simulation gemessen, volle Regression grün." >}}

- **Eine einzelne Störung kostet jetzt 14 Speicherlesezugriffe statt 256** im
  DDR5-Test: **18× weniger.** Weniger Hintergrundarbeit heißt mehr Bandbreite
  für die Anwendung und weniger Energie.
- **Jeder eingespeiste Fehler wird gefunden und repariert** im DDR4-Stresstest,
  der ohne Pause Fehler einspeist, und die eigenen Hintergrund-Lesezugriffe des
  Controllers sanken um etwa ein Viertel.
- **Treffer oder sterbender Chip?** Dieselbe Reaktion unterscheidet einen
  einmaligen Teilchentreffer von einem Chip, der auszufallen beginnt, und zählt
  Mehrzellentreffer als lebendes Maß der Strahlungsumgebung.
- **Nichts verpasst unter Last.** Treffer, die kommen, während ein anderer
  bearbeitet wird, warten in einer Warteschlange, statt übersprungen zu werden.

### Ebenfalls veröffentlicht: v0.7.1 (9. Dezember)

- **Schnellerer Weg in den Controller.** Anfragen werden einen Schritt vorher
  vorbereitet, ohne Kosten bei der Latenz.
- **Sichere Rekonfiguration.** Eine Änderung der Speicher-Layout-Einstellungen
  kann nicht mehr wirken, solange Anfragen unterwegs sind; der Controller wendet
  sie erst an, wenn er ruht. **Eine ganze Klasse von Software-Timing-Fehlern ist
  konstruktiv ausgeschlossen.**
- Volle Regression: DDR4 12 von 12 im kommerziellen und 12 von 12 im
  Rad-hard-Build, DDR5 mit einem und zwei Subkanälen je 4 von 4, der
  DDR5-Rad-hard-Lauf, **alle mit 0 Timing-Verletzungen;** 139 MHz in der
  FPGA-Synthese auf 89.100 Logikzellen (59 % des Bausteins).

## Ein Controller. DDR4 und DDR5. Gebaut, um den Weltraum zu überstehen.

DDRC_72 sitzt zwischen den Prozessoren des Chips und seinem Hauptspeicher und
**entscheidet jeden Befehl, den der Speicher erhält, mehrmals pro
Controller-Takt.** Er ist von Grund auf in VHDL-2008 für den
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) geschrieben und aus derselben
Quelle für zwei Welten gebaut: einen **kommerziellen (COTS) Chip** und einen
**strahlungsgehärteten Chip für die Raumfahrt, der weiterarbeitet, nachdem ein
Teilchen einen Teil von ihm zerstört hat.**

| Was | Zahl |
|---|---|
| Speicherstandards | **DDR4 und DDR5 in einem Core**, gewählt per Pin oder Build-Option |
| Kapazität | **Bis 128 GiB** (64 Datenbits + 8 ECC-Bits) |
| Takt (FPGA-Stellvertreter) | **139,3 MHz**, von 40 MHz in der ersten Version (**3,5×**) |
| Größe | **87.700 Logikzellen (59 % des Bausteins)**, vorher 97 %, und jetzt mit DDR5 |
| Übersteht | Einen toten Speicherchip, einen toten DDR5-Subkanal, eine zerstörte Logikinsel (Rad-hard-Build) |
| DDR5-Struktur | **2 unabhängige Subkanäle**, jeder mit eigenem Scheduler |
| Timing-Fehler in allen Tests | **0 JEDEC-Verletzungen** in allen DDR4- und DDR5-Regressionen |
| Scheduler-Effizienz | **Weniger als 2 %** der gewählten Befehle brauchen beim Absenden einen neuen Versuch |
| Patent-Pipeline | 10 Erfindungsideen dokumentiert; **9 bleiben Kandidaten**, nachdem 1 gemessen und verworfen wurde |

## Was er tut

{{< fig "ddr-dual.de.svg" "DDRC_72 auf Blockebene: ein 512-Bit-AXI4-Port, zwei unabhängige DDR5-Lanes, optionale Spiegelung. DDR4 oder DDR5 per Pin oder Build-Option. Der analoge PHY ist nicht Teil dieser IP." >}}

- **Zwei Standards, ein Core.** DDR4 (JESD79-4) und DDR5 (JESD79-5) aus
  derselben IP; ein Doppel-Top wählt per Pin einen davon, **sodass ein
  Chipdesign mit beiden Speichern ausgeliefert werden kann.**
- **Kapazität.** Bis 128 GiB: bis zu 8 logische Ranks, 3D-gestapelter Speicher,
  Registered DIMMs wie in Servern.
- **DDR5 richtig gemacht.** Die beiden DDR5-Subkanäle laufen als **zwei
  unabhängige Lanes**, jede mit eigener Befehlswarteschlange, eigenem
  Scheduler, eigener Refresh-Einheit und eigenem Fehlerdecoder, hinter einem
  512-Bit-AXI4-Port.
- **Fehlerkorrektur auf Chipebene.** Symbolbasiertes ECC, das **den Ausfall
  eines ganzen DRAM-Chips korrigiert**, nicht nur einzelne Bits; Teilschreiben
  wird automatisch behandelt.
- **Selbstwartung.** Hintergrund-Scrubbing, automatisches Markieren
  ausgefallener Chips, Zeilen-Sparing, **Post-Package-Repair defekter
  DRAM-Zeilen im Feld** und Rowhammer-Schutz mit Refresh-Management.
- **Spiegelung (DDR5).** Optional wird jede Zeile in beiden Subkanälen
  gespeichert: Fällt eine Kopie aus, antwortet die andere und repariert sie;
  **stirbt ein ganzer Subkanal, läuft das System weiter.**
- **Zwei Builds.** COTS für kommerzielle Chips; rad-hard für die Raumfahrt, mit
  **vier Spannungsinseln, die über jeden Ausgang abstimmen und nach einem
  Latch-up oder der Zerstörung einer Insel heilen.**

## Der Weg: 3,5× schneller und dabei kleiner

{{< fig "ddr-journey.de.svg" "Vom ersten Entwurf zu v0.7.0 in der FPGA-Synthese auf einem FPGA, als Stellvertreter für Tempo und Größe des Chips." >}}

In fünf Wochen ging der Core **von 40 MHz auf 139,3 MHz (3,5×) und schrumpfte
dabei von 97 % auf 59 % des FPGA**, und unterwegs kam DDR5 hinzu. Die zwei
Einbrüche auf diesem Weg waren bewusste Abwägungen: die erste DDR5-Version mit
zwei vollen Lanes, dann Spiegelung, Wiederaufbau und Reparatur im Feld. **Der
neue dreistufige Scheduler holte das Tempo für nur 1.000 Logikzellen mehr
(+1,2 %) zurück**, und 150 MHz ist ein Ziel, kein Versprechen.

## Was er übersteht

Der Controller ist darauf ausgelegt, die Daten korrekt zu halten, wenn Teile
des Speichersystems oder des Chips selbst ausfallen. **Jeder Fall wird in den
Regressionstests durchgespielt.**

{{< fig "ddr-survive.de.svg" "Was DDRC_72 übersteht und in welchen Builds jeder Fall getestet wird. Simulation." >}}

**Gemessene Ergebnisse:**

- **2.995 Fehler korrigiert, 0 falsche Antworten** in einem DDR5-Rad-hard-Testlauf,
  beide Subkanäle, alle Ausfallphasen.
- **40 % weniger DRAM-Lesezugriffe und 63 % weniger Schreibzugriffe** im
  Szenario mit totem Chip seit v0.6.1, weil überflüssige Reparaturdurchläufe
  wegfallen: **Diese Bandbreite geht an die Anwendung zurück.**
- **11 bis 16 % weniger Zeilenaktivierungen** im Closed-Page-Modus mit dem
  Scheduler von v0.7.0: **weniger Energie pro Zugriff.**

{{< fig "ddr-islands.de.svg" "Der strahlungsgehärtete Build auf Blockebene: vier abstimmende Inseln, eine davon wird geheilt. Patentverfahren läuft." >}}

## Innovation: neun Kandidaten, und einer, den wir verworfen haben

{{< fig "ddr-patents.de.svg" "Neun Erfindungskandidaten, jeder über das gezeigt, was er erreicht. Patentverfahren läuft; noch keiner ist eingereicht." >}}

| Code | Was er erreicht | Bereich |
|---|---|---|
| D1 | Ein Speichercontroller, der seine eigene Logik nach Strahlungsschäden heilt, ohne den Speicher anzuhalten oder Daten zu verlieren | Raumfahrt |
| D2 | Unterscheidet einen sterbenden Speicherchip von zufälligen Strahlungstreffern am Fehlermuster über die Zeit und reagiert selbst | Zuverlässigkeit |
| D3 | Hintergrund-Scrubbing, das sein Tempo der Strahlungsumgebung anpasst | Raumfahrt |
| D4 | Findet und repariert nach einem Teilchentreffer jede beschädigte Zelle mit einem Bruchteil der Speicherlesezugriffe und unterscheidet einen Treffer von einem sterbenden Chip (v0.8.2) | Raumfahrt |
| D5 | Verlagert Daten aus einer ausfallenden Speicherzeile, während das System weiterläuft | Zuverlässigkeit |
| D6 | Markiert als verloren bekannte Daten, sodass sie nie für gültige Daten gehalten werden | Sicherheit |
| D7 | Frischt DDR5-Speicher Bank für Bank auf, ohne den Rest anzuhalten, und macht den Rowhammer-Schutz zum Angriffssensor | Leistung, Sicherheit |
| D8 | Hält ein DDR5-System mit der Hälfte seines Speicherkanals am Laufen, wenn die andere Hälfte ausfällt | Verfügbarkeit |
| D10 | Repariert eine defekte DRAM-Zeile im Feld und befüllt sie automatisch aus der Spiegelkopie | Verfügbarkeit |

**Ehrlichkeit als Eigenschaft.** Idee D9, eine klügere Wahl, welche
Spiegelkopie gelesen wird, wurde in 18 Benchmark-Läufen gemessen. **Sie brachte
keinen wiederholbaren Nutzen, also haben wir sie** als Patentkandidat
**verworfen** und die einfachere Regel zum Standard gemacht. Nur Ideen, die die
Daten stützen, gehen weiter.

**Technisches Highlight, v0.7.0.** Der neue dreistufige Scheduler prüft jeden
Befehl ein letztes Mal gegen den aktuellen Zustand des Speichers, bevor er den
Chip verlässt. Alle Timing-Regeln des Speichers liegen an einer prüfbaren
Stelle, was das Design auch zu einem guten Ziel für einen mathematischen
(formalen) Beweis macht. Das ist technische Qualität, kein Erfindungsanspruch.

## Getestet, nicht versprochen

Jede Version läuft gegen Speichermodelle, die **jeden Befehl gegen die
JEDEC-Timing-Regeln prüfen; eine einzige Verletzung lässt den Lauf scheitern.
Alle Läufe bis heute enden mit 0 Verletzungen.**

| Testsuite | Was sie abdeckt | Neuestes Ergebnis |
|---|---|---|
| DDR4-Sweep, kommerzieller Build | 6 Betriebsarten × 2 Zufalls-Seeds: Open und Closed Page, einfaches und Chip-ECC, Adresskarten, toter Chip, Scrubbing, Zeilen-Sparing | **12 von 12 bestanden** (v0.7.1); 24 von 24 mit v0.6.1 |
| DDR4-Sweep, Rad-hard-Build | Dasselbe plus Inselstörungen, Latch-up und eine zerstörte Insel | **12 von 12 bestanden** (v0.7.1) |
| DDR5, ein Subkanal | Refresh, Same-Bank-Refresh, Rowhammer-Management, Hochfahren | **4 von 4 bestanden** (v0.7.1); 8 von 8 auf v0.6.1 |
| DDR5, zwei Subkanäle | Beide Lanes, ECC, Scrubbing, automatisches Chip-Markieren, Spiegelung, Wiederaufbau, Post-Package-Repair | **4 von 4 bestanden** (v0.7.1); 8 von 8 auf v0.6.1 |
| DDR5 rad-hard | Alles oben auf vier abstimmenden Inseln | **Bestanden** (v0.7.1) |
| ECC-Unit-Test | Jedes korrigierbare Fehlermuster | **3.776 von 3.776** |
| Lese-Latenz-Bench | Drei Leseregeln, je 4.000 Lesezugriffe | v0.7.0: im Mittel **61 Controller-Takte**, 0 Verletzungen |

Die FPGA-Synthese auf einem FPGA dient als Stellvertreter für Tempo
und Größe des Chips; die endgültigen Zahlen kommen aus der ASIC-Synthese.

## Warum es zählt

**Jeder Prozessor ist nur so vertrauenswürdig wie sein Speicher.** Im Orbit
kippen Teilchen Bits, legen ganze Speicherchips lahm und können Transistoren
zerstören. Kommerzielle Controller gehen davon aus, dass der Speicher meist
gesund ist und der Controller selbst nie ausfällt. **DDRC_72 geht von keinem
von beiden aus.**

Für Investoren: Der Speichercontroller und seine Fehlerbehandlung gehören zu
den Teilen eines System-on-Chip, die für die Raumfahrt am schwersten
zuzukaufen sind. Eigene IP beseitigt im A1 **eine Lizenzabhängigkeit und eine
Abhängigkeit von Exportkontrollen.**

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

## Stand und Roadmap

**DDRC_72 v0.8.2 ist veröffentlicht, für DDR4 und DDR5 funktional vollständig und in der
Simulation validiert.** Die nächsten Meilensteine machen aus einem validierten
Design ein auf Silizium bewiesenes.

| Erledigt | |
|---|---|
| DDR4- und DDR5-Controller | Chip-ECC, Scrubbing, Sparing, Post-Package-Repair, Spiegelung und Wiederaufbau |
| Rad-hard-Build | Vier abstimmende Inseln, für beide Standards |
| Dreistufiger Scheduler | 139,3 MHz auf dem FPGA-Stellvertreter |
| Volle Regression, v0.7.1 | 0 Timing-Verletzungen |
| Sichere Rekonfiguration (v0.7.1) | Layout-Änderungen nur bei ruhendem Controller |
| Neue Trefferreaktion (v0.8.2) | 18× weniger Lesezugriffe pro Störung, jeder eingespeiste Fehler repariert; volle Regression grün |

**Als Nächstes:**

1. **Formaler (mathematischer) Beweis** der letzten Timing-Prüfung des
   Schedulers.
2. **Jede DDR5-Befehlscodierung gegen den JEDEC-DDR5-Standard geprüft,** dann
   ein Lauf gegen das Modell eines Speicherherstellers.
3. **DDR5-Physical-Interface (PHY):** die analoge I/O-Schicht, zugekauft oder
   separat entwickelt.
4. **Silizium-Validierung.** Das aktuelle Hercoss-Board hat
   keinen DDR-Speicher auf der programmierbaren Seite, daher braucht der erste
   Hardwarebeweis ein Board mit diesem Speicher oder den A1-Testchip.

*Was wir nicht behaupten: dass DDRC_72 schon auf Silizium oder mit echtem
DDR5-Speicher läuft; endgültige Chip-Takte (die FPGA-Zahlen sind ein
Stellvertreter); oder dass ein Patent eingereicht oder erteilt ist. Nichts
wurde unter Strahlung getestet.*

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
