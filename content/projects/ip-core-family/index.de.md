---
title: "IP-Core-Familie"
layout: article
weight: 13
estado: "Die meisten Cores auf FPGA-Silizium validiert · Werden zum Exxo A1"
summary: "Hercoss' eigene Bibliothek von Hardwarebausteinen, geschrieben in VHDL-2008: ein 128-Bit-RISC-V-Prozessor, ein selbstheilendes Network-on-Chip, ein 1,6-Tbit/s-Ethernet-Core, ein selbstheilender DDR4-/DDR5-Speichercontroller, ein PCI-Express-Controller, KI, HF, Raumfahrtbusse und Post-Quanten-Kryptografie. Die meisten sind bereits auf FPGA-Silizium validiert; zusammen werden sie zum HERCOSS Exxo A1."
datos:
  - "VHDL-2008"
  - "Simulation + echte Hardware"
  - "Vollständige AXI4-Schnittstellen"
  - "47 der 67 Controller des A1"
seotitle: "Raumfahrt-IP-Cores: SpaceWire, MIL-STD-1553, CAN, Ethernet, PQC — Hercoss"
---

## Die wichtigsten Cores, November 2026

{{< stats >}}
{{< stat "129 MB/s" "RV128IMAC: SHA-3 in Hardware aus Linux ohne Treiber, ~140× Software" >}}
{{< stat "≈ 289 Mrd." "NOC_512: AXI4-Bursts in einer Stunde auf Silizium mit allen Schutzfunktionen, während ein Knoten 405.476-mal getötet wurde: null Fehler, 0 Wörter verloren" >}}
{{< stat "0" "ETH_1T6: Frames mit falscher Zeit, die Zeit aller 312,8 Milliarden Frames pro Stunde auf Silizium in Hardware verifiziert, Zeitstempel exakt mit FEC" >}}
{{< stat "139 MHz" "DDRC_72: ein Controller für DDR4 und DDR5, 3,5× schneller als seine erste Version und dabei von 97 % auf 59 % des FPGA geschrumpft (Synthese)" >}}
{{< /stats >}}

| Core | Was er tut | Neuestes Ergebnis | Status | Seite |
|---|---|---|---|---|
| **RV128IMAC** | 128-Bit-RISC-V-Prozessor, die 16 Kerne des A1 | 128-Bit-RISC-V-Prozessor: läuft als RV128, RV64 oder zwei RV64-CPUs; Linux 6.6 SMP, IEEE-754-Gleitkomma in einfacher und doppelter Genauigkeit auf Silizium (140/140 Programme, über 66 Mio. Vektoren bitgenau); Prototyp-Takt am 9. Dez. von 60 auf 75 MHz, etwa 17 % mehr Leistung; Aufrufe zwischen Kernen in 1,35 µs; Hardware-SHA-3 bis 129 MB/s aus Linux; Post-Quanten-Gitterbefehle auf Silizium: ML-KEM-1024-Entkapselung in vier Tagen von 153,4 auf 9,35 ms (16×). | Auf FPGA validiert | [Ansehen](/de/projects/rv128imac/) |
| **Kern-Ring** | Kerne und Beschleuniger rufen sich direkt auf | Ring mit 17 Stationen unter Volllast auf Silizium: ~9 Mio. Nachrichten pro Lauf, 0 Fehler; Software legt die Priorität zur Laufzeit fest, kritische Aufgabe 36 % früher; seit 2. Dez. 1,9-facher Verkehr, mit einem per Software garantierten Anteil bleibt der kritische Job 17 bis 20 % schneller | Auf FPGA validiert (17 Stationen) | [Ansehen](/de/projects/rv128imac/#priority) |
| **NOC_512** | Selbstheilendes 512-Bit-AXI4-Network-on-Chip | Selbstreparierendes 512-Bit-AXI4-Network-on-Chip mit Paket- und Stream-Ebene. Nie hängen auf Silizium bewiesen (9. Dez.): 36 von 36 Fällen mit blockiertem Slave in etwa 1 ms abgeschottet, kein Master wartet. Eine Stunde mit allen Schutzfunktionen: ≈ 289 Milliarden AXI4-Bursts, 0 Fehler, 405.476 getötete Knoten in 150–157 Takten geheilt. Router-Steuerung formal bewiesen. | Auf FPGA validiert (2 × 2) | [Ansehen](/de/projects/noc-512/) |
| **P4-Netzwerk-Engine** | Umprogrammierbare P4-Paketverarbeitungs-Engine für Satelliten und Konstellationen: Routing, Sicherheit und Prioritäten per Software-Upload geändert | Simulation des Gesamtsystems; jedes Paket und jede Statistik gegen ein exaktes Referenzmodell | In Entwicklung; Silizium-Validierung als Nächstes | [Ansehen](/de/projects/programmable-networking/) |
| **ETH_1T6** | 1,6-Tbit/s-Ethernet: MAC, PCS, FEC, Lane-Ausrichtung | 1,6-Tb/s-Ethernet-Core: MAC, PCS, Reed–Solomon-FEC und IEEE-1588-Präzisionszeit in einem Design für Ports von 200G bis 1.6T. Auf Silizium im eigenen Labor: 312,8 Milliarden Frames pro Stunde ohne schlechten Frame, One-Step Transparent Clock und Grandmaster-Sync mit Leitungsrate, Tageszeit bis aufs letzte Bit an eine 15-fs-Hardware-Uhr gekoppelt; volle 1,6-Tb/s-Breite in der Simulation verifiziert. | Auf FPGA validiert (skaliert + 16-Lane-Struktur) | [Ansehen](/de/projects/eth-1t6/) |
| **DDRC_72** | DDR4- und DDR5-Speichercontroller, bis 128 GiB, selbstheilender Rad-hard-Build | Ein DDR4- und DDR5-Speichercontroller, bis 128 GiB (64 + 8 ECC-Bits), COTS- und Rad-hard-Build aus einer Quelle. v0.8.2 am 10. Dez. veröffentlicht: 18× weniger Lesezugriffe, um einen Teilchentreffer zu bereinigen, jeder eingespeiste Fehler repariert, volle Regression mit 0 JEDEC-Timing-Verletzungen; 139 MHz in der FPGA-Synthese auf 59 % des Bausteins. | Simulation und FPGA-Synthese; v0.8.2 veröffentlicht | [Ansehen](/de/projects/ddrc-72/) |
| **PCIE_G5** | PCI-Express-Gen4/Gen5-Core, COTS- und strahlungstolerante Variante aus einer Quelle; ganzer Stack von Grund auf geschrieben | Eigener PCI-Express-Gen4/Gen5-Core als COTS- und strahlungstolerante Variante aus einer Quelle. Dreizehn Tage nach der ersten Zeile: 2802,2 MB/s auf Silizium mit 16 GT/s auf vier Lanes, kleine Pakete +47 % in zwei Tagen, 253,3 Milliarden Wörter in zehn Minuten geprüft, keines falsch. Entwickelt für Gen4 und Gen5; Konformitätstests geplant. | Auf FPGA validiert | [Ansehen](/de/projects/pcie-g5/) |
| **PQ_LSL** | Post-Quanten-Sicherheitsknoten: verbirgt die Schlüssel des Chips, prüft jeden Schritt und repariert Strahlungsstörungen mit einer Struktur (ML-KEM-1024, ML-DSA-87, SLH-DSA) | Post-Quanten-Sicherheitsknoten: verbirgt die Schlüssel des Chips, prüft jeden Schritt und repariert Strahlungsstörungen mit einer einzigen Struktur. v0.17.4 auf Silizium mit 250 MHz: geschützte ML-KEM-1024-Entkapselung in 2,86 ms, 35/35 NIST-ACVP-Vektoren getroffen, 1,57 Mio. eingespeiste Fehler in einer Stunde repariert, keiner übersehen. Patentanalyse läuft. | Auf Silizium (FPGA-Prototyp) | [Ansehen](/de/projects/pq-lsl/) |
| **NPU + AOCS-Beschleuniger** | KI an Bord und Lageregelung | 0,333 ms pro Bild; MPC 70 × 70 bitgenau von der Simulation bis zum Silizium | Auf FPGA validiert | [Ansehen](/de/projects/onboard-ai/) |
| **HF-Frontend + ADC-Kette** | Software-Defined Radio und hochauflösender ADC | DDC/DUC bitgenau in sechs Domänen; ~16,4–18,9 effektive Bits | Auf FPGA validiert | [Ansehen](/de/projects/rf/) |
| **SerDes, 25G/40G-Ethernet, PTP** | Hochgeschwindigkeitsverbindungen | 103-Gbit/s-Verbindung, 0 Fehler in 1 h; 40GbE gegen eine kommerzielle NIC | Auf FPGA validiert | [Ansehen](/de/projects/high-speed-links/) |
| **Eigene eFPGA-Fabric** | Die rekonfigurierbare Logik des A1 | Läuft in einem FPGA; 130-nm-Layout besteht den Tape-out-Precheck von IHP | Auf FPGA validiert · GDS bereit | [Ansehen](/de/projects/efpga-fabric/) |

## Was ein IP-Core ist

Chips werden nicht jedes Mal von einem leeren Blatt aus entworfen. Sie werden
aus **IP-Cores** zusammengesetzt: in sich geschlossenen, wiederverwendbaren
Hardwarebausteinen mit je einer Aufgabe, etwa einem Ethernet-Port oder einem
Prozessor. Hercoss baut und pflegt seine eigene Familie, sodass der Exxo A1 aus
Bausteinen entsteht, die das Unternehmen vollständig versteht und kontrolliert.

## Der Katalog

Nach Kategorie filtern. Jeder Core zeigt seinen Status und seine Rolle im Exxo
A1. "Auf FPGA validiert" heißt, er hat auf echter Hardware bestanden; "In der
IP-Familie" heißt, er gehört zur Bibliothek und ist für den Chip geplant.

{{< cores >}}

## Vom IP-Core zum Chip

Im [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) werden diese Cores zu **47
der 67 festen Peripherie-Controller des Chips**: 10 SpaceWire, 5 MIL-STD-1553,
10 CAN, 5 UART, 5 I²C, 5 I³C, 5 SPI und 2 SD, alle aus bereits auf FPGA
validierter IP gebaut. Der [RV128IMAC](/de/projects/rv128imac/) wird zu den
sechzehn Prozessoren des Chips, verbunden durch ihren eigenen Ring; die SerDes-,
PCS-, MAC- und PTP-Cores und [ETH_1T6](/de/projects/eth-1t6/) bilden sein
Ethernet bis 1,6 Tbit/s; [NOC_512](/de/projects/noc-512/) ist das selbstheilende
Netz, das alle verbindet; [DDRC_72](/de/projects/ddrc-72/) ist sein selbstheilender Speichercontroller für DDR4 und DDR5, funktional vollständig und in der Simulation validiert, mit der Silizium-Validierung als Nächstem; und [PCIE_G5](/de/projects/pcie-g5/), das neueste Mitglied, begonnen am 27. November 2026, wird zu seinen drei PCIe-Gen5-x16-Ports.

Jeder Core wird jetzt auf Chiptauglichkeit geprüft, mit einer gemeinsamen
Registerkonvention und vollständigen AXI4-Schnittstellen sowie mit
Flugfunktionen wie dem Löschen von Post-Quanten-Schlüsseln.

## Wie ein Core validiert wird

1. **Simulation gegen Referenzmodelle.** Eine mehrstufige Regression lässt jeden
   Core neben in Python geschriebenen Software-Modellen laufen und vergleicht
   jedes Ergebnis automatisch. Prozessoren werden Befehl für Befehl geprüft.
2. **Synthese und Timing** auf dem Ziel-FPGA.
3. **Echte Hardware.** Der Core wird in ein FPGA im eigenen Labor eingebaut, und
   dieselben Prüfungen laufen auf dem Board, jede mit eigenem Bestanden oder
   Nicht bestanden. Wo es einen Standard gibt, wird der Core auch gegen
   kommerzielle Geräte getestet, etwa der 40G-Ethernet-MAC gegen eine
   kommerzielle Netzwerkkarte.

"Auf FPGA validiert" heißt auf dieser Website, dass der dritte Schritt bestanden
ist.

{{< detalle "Haben Hardwaretests Fehler gefunden, die die Simulation übersehen hat?" >}}
Ja, und genau darum geht es. Beispiele: ein Verhalten des Synthesewerkzeugs, das
auf dem FPGA stillschweigend eine Lookup-Tabelle veränderte, eine Lane, die nach
einem Transceiver-Reset gelegentlich nicht einrastete, und ein Reset während
eines Speichertransfers, der das Board aufhängen konnte. Für jeden davon gibt es
jetzt einen Test, der ihn erkennt.
{{< /detalle >}}

## Quellcode

Der Quellcode ist für Partner und Kunden auf Anfrage erhältlich:
[adrian@hercoss.com](mailto:adrian@hercoss.com).
