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
{{< stat "780 Mio.+" "ETH_1T6: Codewörter durch den vollständigen 1.6T-Empfänger in der Emulation, null stille Fehler" >}}
{{< stat "139 MHz" "DDRC_72: ein Controller für DDR4 und DDR5, 3,5× schneller als seine erste Version und dabei von 97 % auf 58 % des FPGA geschrumpft (Synthese)" >}}
{{< /stats >}}

| Core | Was er tut | Neuestes Ergebnis | Status | Seite |
|---|---|---|---|---|
| **RV128IMAC** | 128-Bit-RISC-V-Prozessor, die 16 Kerne des A1 | Linux 6.6 SMP; Aufrufe zwischen CPUs in 1,35 µs; SHA-3 mit 129 MB/s ohne Treiber; IEEE-754-Gleitkomma (F + D) auf Silizium, 140/140 Programme; Ring-Kapazität, die dem Verkehr folgt, −20 % Job-Zeit unter Volllast auf Silizium (Simulation sagte 19 % voraus) | Auf FPGA validiert | [Ansehen](/de/projects/rv128imac/) |
| **Kern-Ring** | Kerne und Beschleuniger rufen sich direkt auf | Ring mit 17 Stationen unter Volllast auf Silizium: ~9 Mio. Nachrichten pro Lauf, 0 Fehler; Software legt die Priorität zur Laufzeit fest, kritische Aufgabe 36 % früher; seit 2. Dez. 1,9-facher Verkehr, mit einem per Software garantierten Anteil bleibt der kritische Job 17 bis 20 % schneller | Auf FPGA validiert (17 Stationen) | [Ansehen](/de/projects/rv128imac/#priority) |
| **NOC_512** | Selbstheilendes 512-Bit-AXI4-Network-on-Chip | ≈ 289 Mrd. AXI4-Bursts und 161 Mrd. Stream-Pakete in einer Stunde mit allen Schutzfunktionen, 405.476 getötete Knoten, jede Heilung in 150–161 Takten, 0 Fehler; Router-Steuerung formal bewiesen; Nie-hängen-Logik im 255-MHz-Silizium-Build | Auf FPGA validiert (2 × 2) | [Ansehen](/de/projects/noc-512/) |
| **ETH_1T6** | 1,6-Tbit/s-Ethernet: MAC, PCS, FEC, Lane-Ausrichtung | Silizium: Serien-Funktionsumfang des MAC (Statistik, Filterung, PAUSE/PFC, Fehlersignalisierung), alle Prüfungen bestanden; 312,8 Mrd. Frames in einer Stunde über externes Kabel, 0 Fehler; 16 Lanes mit 326,4 Gbit/s, 1,08 Billionen Wörter, 0 Abweichungen. Emulation: vollständiger 1.6T-Empfänger, über 780 Millionen Codewörter, 0 stille Fehler | Auf FPGA validiert (skaliert + 16-Lane-Struktur) | [Ansehen](/de/projects/eth-1t6/) |
| **DDRC_72** | DDR4- und DDR5-Speichercontroller, bis 128 GiB, selbstheilender Rad-hard-Build | v0.7.0: 139,3 MHz auf 58 % des FPGA (3,5× die erste Version); zwei unabhängige DDR5-Lanes, Spiegelung, Reparatur im Feld; 0 JEDEC-Timing-Verletzungen; 9 Erfindungskandidaten | Simulation und FPGA-Synthese | [Ansehen](/de/projects/ddrc-72/) |
| **PCIE_G5** | PCI Express, ausgelegt für Gen1 bis Gen5 (2,5–32 GT/s), 1–16 Lanes, COTS und Rad-hard; ganzer Stack von Grund auf geschrieben | Silizium, 4 × 16 Gbit/s: eine funktionierende PCIe-Funktion, von einem Host über den echten Link gefunden und eingerichtet; 137,9 Milliarden Wörter in zehn Minuten geprüft, 0 falsch; +40 % Durchsatz nach dem Profiling der eigenen Pipeline auf Silizium; 2.111.789 MSI-Interrupts, 0 falsch; sechs Zuverlässigkeitsfunktionen auf Silizium gemessen (Patentprüfung läuft). 214 / 214 Simulationsläufe | Funktionierende PCIe-Funktion auf FPGA (4 Lanes, Gen4-Geschwindigkeit) + Simulation | [Ansehen](/de/projects/pcie-g5/) |
| **PQ_LSL** | Post-Quanten-Sicherheitsknoten: ML-KEM-1024, ML-DSA-87, SLH-DSA in einer Hardwarearchitektur, in der vier Lanes die Arbeit von sechs leisten, gegen Strahlung und Seitenkanalanalyse zugleich | FPGA, 250 MHz: die Arithmetik einer ML-KEM-1024-Entschlüsselung von einem geschützten Geheimnis bis zur Nachricht, 256 von 256 Bit stimmten auf dem Board; Zufallsquelle auf dem Chip für die Masken (Gesundheitstests nach SP 800-90B, 0,82 – 0,91 Bit/Sample gemessen, 44 Millionen Neu-Seedings pro Core in einer Stunde ohne Gesundheitsalarm); 0 falsche Daten in jedem abgeschlossenen einstündigen Dauertest; Scrub, NTT, Summen und Produkte in konstanter Zeit. In Patentprüfung | Läuft auf FPGA | [Ansehen](/de/projects/pq-lsl/) |
| **NPU + AOCS-Beschleuniger** | KI an Bord und Lageregelung | 0,333 ms pro Bild; MPC 70 × 70 bitgenau von der Simulation bis zum Silizium | Auf FPGA validiert | [Ansehen](/de/projects/onboard-ai/) |
| **HF-Frontend + ADC-Kette** | Software-Defined Radio und hochauflösender ADC | DDC/DUC bitgenau in sechs Domänen; ~16,4–18,9 effektive Bits | Auf FPGA validiert | [Ansehen](/de/projects/rf/) |
| **SerDes, 25G/40G-Ethernet, PTP** | Hochgeschwindigkeitsverbindungen | 103-Gbit/s-Verbindung, 0 Fehler in 1 h; 40GbE gegen eine kommerzielle NIC | Auf FPGA validiert | [Ansehen](/de/projects/high-speed-links/) |
| **Eigene eFPGA-Fabric** | Die rekonfigurierbare Logik des A1 | Läuft in einem Versal; 130-nm-Layout besteht den Tape-out-Precheck von IHP | Auf FPGA validiert · GDS bereit | [Ansehen](/de/projects/efpga-fabric/) |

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
3. **Echte Hardware.** Der Core wird in ein AMD-Versal-FPGA eingebaut, und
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
