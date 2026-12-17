---
build:
  publishResources: false
title: "DDRC_72 — der Speichercontroller des HERCOSS Exxo A1"
layout: article
weight: 7
estado: "v0.9.6 veröffentlicht (17. Dez. 2026) · Low Power in DDR4 und DDR5: untätiger Speicher schläft 91–93 % der Zeit, während das Fehler-Scrubbing vollständig bleibt · volle Regression, 0 Timing-Verletzungen · 139 MHz in der FPGA-Synthese · in der Simulation validiert, noch nicht auf Silizium"
hidecover: true
seotitle: "DDRC_72: selbstheilende DDR4- und DDR5-Speichercontroller-IP für die Raumfahrt — Hercoss"
summary: "Ein Controller, DDR4 und DDR5, gebaut, um den Weltraum zu überstehen. Hercoss' eigener Speichercontroller für den HERCOSS Exxo A1 betreibt beide Standards aus einem Core, bis 128 GiB mit 64 Datenbits plus 8 Bits Fehlerkorrektur, in einem kommerziellen Build und einem strahlungstoleranten Build, der weiterarbeitet, nachdem ein Teilchen einen Teil von ihm zerstört hat. Zwischen November und Dezember 2026 wurde aus einem ersten Entwurf mit 40 MHz, der 97 % eines FPGA füllte, ein selbstreparierender Controller für zwei Standards mit 139,3 MHz auf 59 % desselben FPGA, und unterwegs kamen DDR5, Spiegelung und Reparatur im Feld hinzu. In Simulation und FPGA-Synthese validiert, ohne eine JEDEC-Timing-Verletzung; noch nicht auf Silizium."
datos:
  - "v0.9.6 veröffentlicht: untätiger Speicher 91–93 % im Schlaf, Scrubbing vollständig"
  - "v0.8.2: 256 → 14 Lesezugriffe pro Störung (18× weniger)"
  - "DDR4 und DDR5 in einem Core"
  - "Bis 128 GiB · 64 + 8 ECC-Bits"
  - "139,3 MHz, 3,5× die erste Version (FPGA-Stellvertreter)"
  - "59 % des FPGA, vorher 97 %"
  - "0 JEDEC-Timing-Verletzungen"
  - "10 Erfindungskandidaten"
---

{{< stats >}}
{{< stat "139 MHz" "Controller-Takt in der FPGA-Synthese, 3,5× die erste Version, während der Core von 97 % auf 59 % des Bausteins schrumpfte" >}}
{{< stat "91 %" "einer Leerlaufphase im Self-Refresh verschlafen (91–93 %), während das Hintergrund-Scrubbing volle Abdeckung behält: Low Power in DDR4 und DDR5, v0.9.6" >}}
{{< stat "18×" "weniger Speicherlesezugriffe, um einen Teilchentreffer zu bereinigen, in v0.8.2, veröffentlicht am 10. Dezember, jeder eingespeiste Fehler repariert" >}}
{{< stat "0" "JEDEC-Timing-Verletzungen in allen DDR4- und DDR5-Regressionen" >}}
{{< stat "10" "Erfindungskandidaten, Patentverfahren läuft; einer wurde gemessen und verworfen, einer bis zur Stand-der-Technik-Recherche zurückgehalten" >}}
{{< /stats >}}

{{< aviso "Patentverfahren läuft" >}}
Zehn Erfindungen von DDRC_72 sind Patentkandidaten; noch keine ist
eingereicht. Diese Seite sagt, was jede erreicht, nie wie sie funktioniert. Der
Controller ist in Simulation und FPGA-Synthese validiert, **noch nicht auf
Silizium**.
{{< /aviso >}}

## Neu am 17. Dezember: v0.9.6, Speicher, der schläft, wenn er nicht gebraucht wird {#lowpower}

**DDRC_72 v0.9.6 ist veröffentlicht und validiert: Low-Power-Betrieb in DDR4 und
DDR5, ohne auf irgendeinen Schutz zu verzichten.** Jeder Speicher-Rank geht in
einen Stromsparzustand, wenn er nichts zu tun hat, und wacht rechtzeitig für
die nächste Anfrage auf. Im Test **verbrachten untätige Ranks 91 bis 93 % der
Zeit schlafend im Self-Refresh, und das Hintergrund-Scrubbing besuchte jede
Zeile trotzdem planmäßig.**

{{< fig "ddr-v096.de.svg" "DDRC_72 v0.9.6, veröffentlicht am 17. Dezember 2026. In der Simulation validiert; der Takt stammt aus der FPGA-Synthese als Stellvertreter für den Chip." >}}

- **Power-down und Self-Refresh, automatisch.** In DDR4 und DDR5. Software
  setzt die Strategie einmal; der Controller übernimmt jedes Ein- und
  Aussteigen.
- **Er lernt, wann sich Schlaf lohnt.** Statt eines festen Timers lernt jeder
  Rank aus seinen jüngsten Leerlaufphasen, wie lange er vor dem Schlafen wartet,
  und schläft gar nicht, wenn der Verkehr jedes Nickerchen zum Verlust machen
  würde.
- **Schlafen, ohne die Wache fallen zu lassen.** Das Hintergrund-Scrubbing
  behält volle Abdeckung, während der Speicher schläft (Patentverfahren läuft).
- **Wacht auf, bevor man fragt.** Ein Rank beginnt aufzuwachen, während die
  Anfrage noch durch den Controller läuft, was den Großteil der Aufwachzeit
  verbirgt.
- **Gemessen, nicht geschätzt.** Eingebaute Zähler melden, wie lange jeder Rank
  in jedem Stromsparzustand war, sodass die echte Ersparnis mit jedem
  Speicherbaustein messbar ist.

{{< fig "ddr-sleep.de.svg" "Low Power in DDR4 und DDR5: verschlafener Anteil einer Leerlaufphase und das hinter der Anfrage verborgene Aufwachen. Nur Ergebnisse, in der Simulation gemessen." >}}

**Hart validiert.** Die Speichermodelle prüfen jede Low-Power-Timing-Regel der
JEDEC-Standards: **0 Verletzungen** in der vollen DDR4-Regression (16 Läufe,
Standard- und strahlungstolerante Builds) und in jedem DDR5-Test, einschließlich
der Inselreparatur im strahlungstoleranten Build mit schlafendem Speicher.
Selbst in der vollen DDR5-Regression, einem von Verkehr und eingespeisten
Fehlern dominierten Test, war der Speicher fast die Hälfte der Zeit in einem
Stromsparzustand.

## Neu am 10. Dezember: v0.8.2 veröffentlicht, mit einer klügeren Reaktion auf Teilchentreffer

**DDRC_72 v0.8.2 ist veröffentlicht und hat die volle Regression bestanden:
DDR4 und DDR5, Standard- und strahlungstolerante Builds, null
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
  strahlungstoleranter Build, DDR5 mit einem und zwei Subkanälen je 4 von 4, der
  DDR5-Strahlungstolerant-Lauf, **alle mit 0 Timing-Verletzungen;** 139 MHz in der
  FPGA-Synthese auf 89.100 Logikzellen (59 % des Bausteins).

## Ein Controller. DDR4 und DDR5. Gebaut, um den Weltraum zu überstehen.

DDRC_72 sitzt zwischen den Prozessoren des Chips und seinem Hauptspeicher und
**entscheidet jeden Befehl, den der Speicher erhält, mehrmals pro
Controller-Takt.** Er ist von Grund auf in VHDL-2008 für den
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) geschrieben und aus derselben
Quelle für zwei Welten gebaut: einen **kommerziellen (COTS) Chip** und einen
**strahlungstoleranten Chip für die Raumfahrt, der weiterarbeitet, nachdem ein
Teilchen einen Teil von ihm zerstört hat.**

| Was | Zahl |
|---|---|
| Speicherstandards | **DDR4 und DDR5 in einem Core**, gewählt per Pin oder Build-Option |
| Kapazität | **Bis 128 GiB** (64 Datenbits + 8 ECC-Bits) |
| Takt (FPGA-Stellvertreter) | **139,3 MHz**, von 40 MHz in der ersten Version (**3,5×**) |
| Größe | **89.100 Logikzellen (59 % des Bausteins)**, vorher 97 %, und jetzt mit DDR5 |
| Übersteht | Einen toten Speicherchip, einen toten DDR5-Subkanal, eine zerstörte Logikinsel (strahlungstoleranter Build) |
| DDR5-Struktur | **2 unabhängige Subkanäle**, jeder mit eigenem Scheduler |
| Timing-Fehler in allen Tests | **0 JEDEC-Verletzungen** in allen DDR4- und DDR5-Regressionen |
| Scheduler-Effizienz | **Weniger als 2 %** der gewählten Befehle brauchen beim Absenden einen neuen Versuch |
| Stromsparzustände | **Power-down und Self-Refresh für jeden Rank,** DDR4 und DDR5, automatisch betreten und verlassen |
| Untätiger Speicher im Schlaf | **91 bis 93 %** einer Leerlaufphase im Self-Refresh, Hintergrund-Scrubbing weiter mit voller Abdeckung |
| Patent-Pipeline | 12 Erfindungsideen dokumentiert; **10 als Kandidaten gezeigt,** 1 gemessen und verworfen, 1 bis zur Stand-der-Technik-Recherche zurückgehalten |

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
- **Low Power.** Power-down und Self-Refresh für jeden Rank in DDR4 und DDR5,
  eine Schlafstrategie, die aus dem Verkehr lernt, Scrubbing, das im Schlaf seine
  Abdeckung behält, und Verweilzähler, um die Ersparnis zu messen.
- **Spiegelung (DDR5).** Optional wird jede Zeile in beiden Subkanälen
  gespeichert: Fällt eine Kopie aus, antwortet die andere und repariert sie;
  **stirbt ein ganzer Subkanal, läuft das System weiter.**
- **Zwei Builds.** COTS für kommerzielle Chips; strahlungstolerant für die Raumfahrt, mit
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

- **2.995 Fehler korrigiert, 0 falsche Antworten** in einem DDR5-Strahlungstolerant-Testlauf,
  beide Subkanäle, alle Ausfallphasen.
- **40 % weniger DRAM-Lesezugriffe und 63 % weniger Schreibzugriffe** im
  Szenario mit totem Chip seit v0.6.1, weil überflüssige Reparaturdurchläufe
  wegfallen: **Diese Bandbreite geht an die Anwendung zurück.**
- **11 bis 16 % weniger Zeilenaktivierungen** im Closed-Page-Modus mit dem
  Scheduler von v0.7.0: **weniger Energie pro Zugriff.**

{{< fig "ddr-islands.de.svg" "Der strahlungstolerante Build auf Blockebene: vier abstimmende Inseln, eine davon wird geheilt. Patentverfahren läuft." >}}

## Innovation: zehn Kandidaten, und einer, den wir verworfen haben

{{< fig "ddr-patents11.de.svg" "Zehn Erfindungskandidaten, jeder über das gezeigt, was er erreicht, plus die verworfene Idee und eine zurückgehaltene. Patentverfahren läuft; noch keiner ist eingereicht." >}}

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
| D11 | Lässt den Speicher schlafen, ohne das Hintergrund-Scrubbing aufzugeben: das Schutzniveau bleibt garantiert, während die Energie sinkt (v0.9) | Low Power, Zuverlässigkeit |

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

**Technisches Highlight, v0.9.** Die gelernte Schlafstrategie wägt die Energie,
die ein Nickerchen spart, gegen die Kosten des Aufwachens ab, anhand der
eigenen Historie jedes Ranks, in wenigen kleinen Hardwareschritten. Adaptive
Schlaf-Timer sind aus der Literatur bekannt, daher ist das technische Qualität,
kein Erfindungsanspruch.

## Getestet, nicht versprochen

{{< fig "ddr-tests96.de.svg" "Die volle Regression von v0.9.6, 17. Dezember 2026: jede Suite besteht mit 0 JEDEC-Timing-Verletzungen." >}}

Jede Version läuft gegen Speichermodelle, die **jeden Befehl gegen die
JEDEC-Timing-Regeln prüfen; eine einzige Verletzung lässt den Lauf scheitern.
Alle Läufe bis heute enden mit 0 Verletzungen.**

| Testsuite | Was sie abdeckt | Neuestes Ergebnis |
|---|---|---|
| DDR4-Sweep, kommerzieller Build | 8 Betriebsarten × 2 Zufalls-Seeds: Open und Closed Page, einfaches und Chip-ECC, Adresskarten, toter Chip, Scrubbing, Zeilenersatz, Low Power (auch ab dem ersten Takt aktiv) | **16 von 16 bestanden** (v0.9.6) |
| DDR4-Sweep, strahlungstoleranter Build | Dasselbe plus Inselstörungen, Latch-up und eine zerstörte Insel | **16 von 16 bestanden** (v0.9.4), auf v0.9.6 bestätigt |
| DDR5, ein Subkanal | Refresh, Same-Bank-Refresh, Rowhammer-Management, Hochfahren | **4 von 4 bestanden** (v0.9.6) |
| DDR5, zwei Subkanäle | Beide Lanes, ECC, Scrubbing, automatisches Chip-Markieren, Spiegelung, Wiederaufbau, Post-Package-Repair, Low Power | **4 von 4 bestanden** (v0.9.6) |
| DDR5 strahlungstolerant | Alles oben auf vier abstimmenden Inseln | **Bestanden** (v0.9.6), mit schlafendem Speicher während der Inselreparatur |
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

**DDRC_72 v0.9.6 ist veröffentlicht, für DDR4 und DDR5 funktional vollständig, Low Power inklusive, und in der
Simulation validiert.** Die nächsten Meilensteine machen aus einem validierten
Design ein auf Silizium bewiesenes.

| Erledigt | |
|---|---|
| DDR4- und DDR5-Controller | Chip-ECC, Scrubbing, Sparing, Post-Package-Repair, Spiegelung und Wiederaufbau |
| strahlungstoleranter Build | Vier abstimmende Inseln, für beide Standards |
| Dreistufiger Scheduler | 139,3 MHz auf dem FPGA-Stellvertreter |
| Volle Regression, v0.7.1 | 0 Timing-Verletzungen |
| Sichere Rekonfiguration (v0.7.1) | Layout-Änderungen nur bei ruhendem Controller |
| Neue Trefferreaktion (v0.8.2) | 18× weniger Lesezugriffe pro Störung, jeder eingespeiste Fehler repariert; volle Regression grün |
| Low Power (v0.9.6) | Power-down, Self-Refresh, gelernte Schlafstrategie, Scrubbing mit voller Abdeckung; volle Regression, 0 Verletzungen |

**Als Nächstes:**

{{< fig "ddr-road96.de.svg" "Die fünf nächsten Schritte, vom validierten Design zum Silizium-Beweis." >}}

1. **Noch weniger Leerlaufleistung und alle gängigen Bausteintypen (v0.9.7,
   v0.10):** Verkehr so gelenkt, dass ganze Ranks schlafen bleiben, Unterstützung
   aller gängigen DDR4- und DDR5-Bausteine und -Module und Bus-Integritätsschutz
   auf Befehls- und Datenpfaden.
2. **Formaler (mathematischer) Beweis** der letzten Timing-Prüfung des
   Schedulers.
3. **Jede DDR5-Befehlscodierung gegen den JEDEC-DDR5-Standard geprüft,** dann
   ein Lauf gegen das Modell eines Speicherherstellers.
4. **DDR5-Physical-Interface (PHY):** die analoge I/O-Schicht, zugekauft oder
   separat entwickelt.
5. **Silizium-Validierung.** Das aktuelle Hercoss-Board hat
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
[All About Circuits, strahlungstoleranter 16-GB-DDR4](https://www.allaboutcircuits.com/news/teledyne-e2v-adds-16-gb-variant-strahlungstolerant-ddr4-memory-portfolio/)
