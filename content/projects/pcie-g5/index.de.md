---
title: "PCIE_G5: PCIe Gen4/Gen5 für die Raumfahrt, eine Verbindung, die sich selbst repariert"
layout: article
weight: 8
estado: "Vollständiger PCIe-Stack auf Silizium · x4 mit 16 GT/s (Gen4-Rate) · enumeriert sich selbst über den eigenen Link, MSI-Interrupts · 94 Milliarden Wörter, 0 Fehler · 627 MB/s geprüft (4. Dez. 2026)"
hidecover: true
seotitle: "PCIE_G5: europäische PCI-Express-Gen4/Gen5-Controller-IP für die Raumfahrt — Hercoss"
summary: "Hercoss' eigener PCI-Express-Controller für den HERCOSS Exxo A1, von Grund auf in VHDL-2008 geschrieben, ohne PCIe-Hardblöcke des Herstellers und ohne lizenzierte IP. Acht Tage nach der ersten Codezeile läuft der ganze Stack auf echtem Silizium: ein x4-Link mit 16 GT/s pro Lane, zuverlässige Zustellung mit Wiederholung, Lese- und Schreibzugriffe und Completions, ein Konfigurationsraum, der wie von einem Betriebssystem über den Link enumeriert wird, und MSI-Interrupts. 94 Milliarden Datenwörter geschrieben, zurückgelesen und geprüft, mit null Fehlern, und eine Konfiguration, die sich in jedem Takt selbst repariert."
datos:
  - "Gen4 auf Silizium · Gen5 (32 GT/s) ausgelegt"
  - "Ganzer Stack: Physical, Data Link, Transaction, Konfiguration"
  - "Silizium: x4 mit 16 GT/s, 94 Mrd. Wörter, 0 Fehler"
  - "BER < 7,8 × 10⁻¹⁴ auf allen vier Lanes"
  - "Über den eigenen Link enumeriert · MSI"
  - "Selbstheilende Konfiguration, auf Silizium"
  - "~200 Simulationsläufe pro Release"
  - "Keine lizenzierte IP, kein PCIe-Block des Herstellers"
---

{{< stats >}}
{{< stat "94 Mrd." "Datenwörter in 10 Minuten über den echten Link geschrieben, zurückgelesen und geprüft: null falsch, keine Wiederholungen, keine Timeouts" >}}
{{< stat "< 10⁻¹³" "Bitfehlerrate auf allen vier Lanes bei 16 GT/s pro Lane: unter 7,8 × 10⁻¹⁴" >}}
{{< stat "627 MB/s" "geprüfter, zurückgelesener Verkehr, 2,4× das vorige Release" >}}
{{< stat "8 Tage" "von der ersten Codezeile bis zu einem PCIe-Gerät, das sich über den echten Link selbst enumeriert, mit Interrupts" >}}
{{< /stats >}}

{{< aviso "Patentverfahren läuft" >}}
Die Zuverlässigkeitsfunktionen von PCIE_G5 sind Teil eines laufenden
Patentverfahrens. Diese Seite sagt, was sie tun und was gemessen wurde, nie wie
sie funktionieren.
{{< /aviso >}}

## Neu am 4. Dezember: ein vollständiges PCIe-Gerät, auf Silizium

**PCIE_G5 ist nicht mehr nur ein Physical Layer. Der ganze Stack läuft jetzt auf
echtem Silizium:** Link-Training und Lane-Ausrichtung, ein Data Link Layer, der
mit Wiederholung zuverlässig zustellt, ein Transaction Layer mit Lese- und
Schreibzugriffen, Completions und Flusskontrolle, und ein Konfigurationsraum,
den ein Betriebssystem enumeriert. Alles von Grund auf geschrieben, **ohne
PCIe-Hardblöcke des Herstellers und ohne lizenzierte IP**, und jedes Release
besteht vor dem Board eine Regression von etwa 200 Simulationsläufen.

### Es findet sich selbst, wie ein Betriebssystem

{{< fig "pcie-enum.de.svg" "Version 0.3.7.5 auf dem AMD-Versal-FPGA: Der Requester des Cores enumeriert den Completer desselben Cores über den echten x4-Link mit 16 GT/s pro Lane." >}}

Eine Funktion spricht über den echten Link mit sich selbst. **Der Requester des
Cores enumeriert den Completer desselben Cores Schritt für Schritt, wie ein
Betriebssystem:** Er liest die Gerätekennungen, bemisst und platziert sein
Speicherfenster, durchläuft die Capability-Liste (Power-Management,
MSI-Interrupts, die PCI-Express-Capability) und prüft die Link-Geschwindigkeit
und -Breite, die das Gerät meldet. Dann beginnt der Verkehr.

### Zehn Minuten, 94 Milliarden Wörter, null falsch

{{< fig "pcie-endure.de.svg" "Der Dauerlauf auf Silizium: fortlaufende Schreib- und Lesezugriffe über den x4-Link mit 16 GT/s pro Lane, jedes Wort zurückgelesen und geprüft." >}}

- **94 Milliarden Datenwörter geschrieben, zurückgelesen und geprüft: null
  falsch.** Keine Wiederholungen, keine Timeouts.
- **Bitfehlerrate unter 7,8 × 10⁻¹⁴ auf allen vier Lanes.**
- **MSI-Interrupts durchgängig bewiesen:** etwa 12.000 Interrupt-Umläufe mit null
  Fehlern, während der Datenverkehr weiterlief.
- **x4-Link mit 16 GT/s pro Lane (Gen4-Rate),** vom Core trainiert und stabil.

### 2,4× schneller, vom Chip selbst gefunden

{{< fig "pcie-thru.de.svg" "Durchsatz an geprüftem, zurückgelesenem Verkehr auf Silizium: 627 MB/s, 2,4× das vorige Release." >}}

**627 MB/s geprüfter, zurückgelesener Verkehr, 2,4× das vorige Release.** Der
Gewinn wurde mit den eigenen Hardware-Zählern des Cores gefunden, die zeigen, wo
der Datenpfad wartet. **Das nächste Release nimmt sich den nächsten Engpass vor,
den diese Zähler schon gefunden haben,** und misst die echte Obergrenze des
x4-Links.

## Gebaut, um zu überleben

Die meisten PCIe-Controller gehen davon aus, dass das Silizium nie ein Bit
kippt. **PCIE_G5 ist für Chips gebaut, die im Weltraum und in rauen Umgebungen
weiterarbeiten müssen.** Der Core kann die Fehler, die er überleben soll,
absichtlich selbst injizieren, und beweist dann auf echter Hardware, dass jeder
genau einmal erkannt und behandelt wird, in jedem Lauf.

{{< fig "pcie-survive.de.svg" "Fehler, die der Core sich auf Silizium selbst injiziert, und was jeweils passiert." >}}

- **Selbstheilende Konfiguration.** Alles, was das Betriebssystem in das Gerät
  programmiert, das Adressfenster, die Freigaben, die Interrupt-Einstellungen,
  wird in jedem Takt geprüft und korrigiert. **Eine einzelne Strahlungsstörung
  ist im nächsten Takt verschwunden und von außen nie sichtbar.** Eine
  Doppelstörung versetzt das Gerät in einen definierten sicheren Zustand; die
  Treiberseite enumeriert es automatisch neu und macht weiter. **Auf dem Board:
  eine injizierte Doppelstörung, automatische Wiederherstellung, null
  beschädigte Daten.**
- **Ein Watchdog, der für eine hängende Anwendung antwortet.** Hängt die Logik
  hinter dem PCIe-Link, bekommt der Host sofort einen sauberen Standardfehler
  statt eines langen Timeouts.
- **Poison statt Schweigen.** Daten, denen nicht zu trauen ist, werden als solche
  markiert und nie ausgeliefert, als wären sie gut.
- **Selbstprüfende Flusskontrolle.** Die Credit-Buchhaltung zwischen den beiden
  Enden des Links wird im Betrieb geprüft und repariert, wenn eine Störung sie
  verfälscht.
- **Ein Deadlock, gefunden bevor er die Hardware erreichte.** Die
  Verifikationsumgebung fand einen seltenen Deadlock auf Protokollebene, und er
  wurde aus dem Entwurf entfernt, bevor er auf dem Board auftreten konnte.

## Acht Tage, von der ersten Zeile zum enumerierten Gerät

{{< fig "pcie-timeline.de.svg" "Von der ersten Codezeile am 27. November zu einem Gerät, das sich am 4. Dezember selbst enumeriert. Jeder Schritt auf Silizium, außer der Geschwindigkeitsaushandlung Gen1 bis Gen5, die in der Simulation liegt." >}}

Jede Version durchläuft **Simulation → Synthese → Board → veröffentlichtes
Ergebnis.** So kam PCIE_G5 von einem Link, der sich am 27. November selbst
trainierte, zu einem vollständigen PCIe-Gerät am 4. Dezember: **Wochen, nicht
Jahre.**

## 30. November: Es hält, und es skaliert auf 16 Lanes

**Tag vier von PCIE_G5 brachte zwei Ergebnisse, die mehr zählen als eine neue
Funktion: Die Siliziumwerte gelten für den heutigen Code, und der vollständige
Physical Layer schließt das FPGA-Timing in der vollen Breite von 16 Lanes.**

### Gleiches Board, gleiche Tests, drei Tage später: wieder null Fehler

Die Siliziumtests des ersten Tages wurden am 30. November mit dem Code nach
drei Tagen wiederholt, einschließlich zweier Blöcke des Empfangspfads, die für
16 Lanes überarbeitet wurden. **All das ist auf Silizium:**

{{< fig "pcie-repeat.de.svg" "Die Siliziumtests des ersten Tages, mit dem aktuellen Code auf demselben Board wiederholt. Auf Silizium, 4 × 16,0 Gbit/s." >}}

- **Zweiter einstündiger Lauf: 389.812.477.510 Testwörter gesendet und genauso
  viele korrekt empfangen. Null Fehler jeder Art, null Link-Recoveries.**
  Wieder eine Bitfehlerrate unter 1,3 × 10⁻¹⁴ (95 % Konfidenz).
- **Beide Selbstreparaturfälle bestanden erneut ohne Link-Recovery** (diesmal
  374 und 516 betroffene Wörter; der Wert hängt davon ab, wo die Störung
  trifft).
- **Tote Lane:** nach 25 ms mit einer Recovery wieder auf zwei Lanes, nach dem
  Neustart wieder vier Lanes.

Damit gilt jeder Siliziumwert auf dieser Seite für den aktuellen Code, nicht
nur für die Version des ersten Tages.

### 16 Lanes: von 13.456 fehlerhaften Pfaden auf null

{{< fig "pcie-t16.de.svg" "Der gesamte Physical Layer mit Link-Training und Equalization bei 16 Lanes auf dem AMD Versal xcve2302-1LP, out-of-context." >}}

Der vollständige Physical Layer mit Link-Training und Equalization **schließt
das FPGA-Timing jetzt bei 16 Lanes mit 250 MHz ohne fehlerhaften Pfad.** Gen5 braucht in dieser
Architektur etwa 246 MHz. Der erste 16-Lane-Lauf erreichte 181 MHz mit 13.456
fehlerhaften Pfaden; **drei Arbeitsrunden am 29. und 30. November brachten sie
auf null.**

## Was es ist

**PCIE_G5 ist Hercoss' eigener PCI-Express-Controller-Core** für den FPGA-SoC
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/), von Grund auf in VHDL-2008
geschrieben. Ein Core deckt **alle fünf Raten ab, von 2,5 GT/s (Gen1) bis
32 GT/s (Gen5), auf 1 bis 16 Lanes**, und er entsteht in zwei Versionen aus
derselben Quelle: einer kommerziellen (COTS) und einer strahlungsgehärteten für
die Raumfahrt. Der Plan des Exxo A1 sieht **drei PCIe-Gen5-x16-Ports** vor.

Die Entwicklung begann am 27. November 2026. **Am ersten Tag lief der Physical
Layer auf echten Transceivern:** vier Lanes mit je 16 Gbit/s auf einem
AMD-Versal-Board, die Verbindung vom Core selbst trainiert, eine Stunde mit
null Fehlern. **Nach zwei Tagen existiert der vollständige Physical Layer:** Die
Verbindung startet mit 2,5 GT/s, handelt Breite und Geschwindigkeit aus,
führt die Equalization durch und steigt auf die höchste Rate, die beide Seiten
können, bis 32 GT/s. Dieser Aufstieg ist in der Simulation bewiesen.

{{< fig "pcie-a1.de.svg" "Wo PCIE_G5 im HERCOSS Exxo A1 sitzt: drei Gen5-x16-Ports zwischen dem 512-Bit-Netz des Chips und der Außenwelt. Plan." >}}

## Warum wir unseren eigenen bauen

**Über PCIe spricht ein Chip mit dem Rest des Rechners:** Speicher,
Beschleuniger, Netzwerkkarten und andere Prozessoren. Ein Gen5-x16-Port trägt
etwa **504 Gbit/s Nutzlast pro Richtung.**

- **Keine Lizenzgebühr pro Chip.** Jeder Exxo A1 trägt drei dieser Ports, ohne
  sie erneut zu bezahlen.
- **Volle Kontrolle über die strahlungsgehärtete Version.** Ein zugekaufter
  Controller ist eine Blackbox; unseren können wir dort härten, wo die
  Raumfahrt es verlangt.
- **Eine europäische Quelle** für einen Block, der normalerweise bei einer
  Handvoll IP-Anbieter gekauft wird.
- **Für die Raumfahrt gebaut.** Ein Teilchentreffer kann eine
  Hochgeschwindigkeitsverbindung aus dem Takt bringen. Eine Standardverbindung
  stoppt dann und trainiert neu, was Millisekunden dauert. PCIE_G5 ist so
  ausgelegt, dass die häufigsten dieser Störungen **lokal in Mikrosekunden
  repariert** werden, während die Daten auf den anderen Lanes weiterfließen.

## Was an diesem Core neu ist

1. **Eine Lane, die sich selbst repariert.** Zwei Arten von Empfängerstörungen,
   die normalerweise die ganze Verbindung zum Neutraining zwingen, repariert
   die Lane selbst. *Auf Silizium:* etwa 4 und etwa 7 µs Ausfall, nur auf der
   betroffenen Lane; die Verbindung hat den Datenmodus nie verlassen. Auf der
   selbst trainierten Verbindung wiederholt: null Link-Recoveries.
2. **Eine Verbindung, die eine tote Lane übersteht.** Wurde eine von vier Lanes
   unter Verkehr abgeschaltet, kam die Verbindung nach 25 ms auf zwei Lanes
   zurück, ohne das Link-Training von vorne zu beginnen. *Auf Silizium.*
3. **Lanes, die sich selbst wieder ausrichten.** Bei den niedrigeren Raten
   richtet der Empfänger alle Lanes im laufenden Datenstrom neu aus, wenn eine
   Lane eine Markierung verliert. *In der Simulation, 1 bis 16 Lanes.*
4. **Ein Takt von 2,5 bis 32 GT/s.** Beide Leitungscodierungen laufen mit
   demselben Core-Takt, sodass ein Geschwindigkeitswechsel im Core keine Takte
   umschaltet. *In der Simulation; Timing auf dem FPGA geschlossen.*
5. **Equalization, die zu jedem Transceiver passt.** Der Core führt die gesamte
   Aushandlung und fragt den Empfänger nur nach einer Zahl: wie gut es gerade
   ist. Derselbe Core kann deshalb auf einem FPGA-Transceiver oder auf
   Hercoss' eigenem analogen Frontend im Chip sitzen. *In der Simulation.*
6. **COTS und strahlungsgehärtet aus einer Quelle.** Die Härtungsfunktionen
   sind Schalter desselben Codes, kein zweites Design.

*Geplant, noch nicht geschrieben:* eine beschädigte Lane ganz ohne
Unterbrechung stilllegen, Zustandsüberwachung pro Lane und ein
strahlungstoleranter Replay-Puffer im Data Link Layer.

{{< fig "pcie-upset.de.svg" "Die Absicht im Vergleich. Links: Eine Standardverbindung stoppt auf allen Lanes. Rechts: PCIE_G5 repariert die getroffene Lane lokal, während die anderen weiterlaufen, so auf Silizium gemessen. Konzept, nicht maßstäblich." >}}

## Erstes Silizium: eine Stunde, null Fehler

Am 27. November 2026, dem Tag, an dem die Entwicklung begann, lief PCIE_G5 auf
einem Trenz-TE0950-Board mit einem AMD-Versal-Baustein: **vier Lanes mit je
16,0000 Gbit/s (gemessen)**, die Transceiver in interner Schleife. Alle Werte
in diesem Abschnitt sind **auf Silizium** gemessen.

{{< fig "pcie-hour.de.svg" "Der einstündige Lauf des reinen Datenpfads: 389.812.475.855 Testwörter gesendet und genauso viele korrekt empfangen, auf allen vier Lanes." >}}

- **Einstündiger Lauf auf der vom Core selbst trainierten Verbindung:**
  389.812.506.472 Testwörter gesendet und genauso viele korrekt empfangen.
  **Null Fehler jeder Art auf jeder Lane, null Link-Recoveries.** 2,3 × 10¹⁴
  Bit auf der Leitung: eine **Bitfehlerrate unter 1,3 × 10⁻¹⁴** (95 %
  Konfidenz). Nutzlast bei 55,4 Gbit/s geprüft.
- Ein früherer einstündiger Lauf des reinen Datenpfads am selben Tag:
  389.812.475.855 Wörter, dasselbe Ergebnis.
- **Am 30. November mit dem aktuellen Code wiederholt:** ein zweiter
  einstündiger Lauf, 389.812.477.510 Wörter, null Fehler, null
  Link-Recoveries.

### Dann haben wir absichtlich zugeschlagen

{{< fig "pcie-inject.de.svg" "Auf Silizium injizierte Fehler, während die Verbindung Daten trug. Bei jeder Injektion meldete nur die betroffene Lane etwas; die anderen drei blieben bei null." >}}

| Auf Silizium injizierter Fehler | Ergebnis |
|---|---|
| Ein gekipptes Bit | Erkannt, der richtigen Lane zugeordnet, die Verbindung bleibt bestehen |
| Störung im Descrambler-Zustand eines Empfängers | **Vom Empfänger selbst repariert**; 438 Wörter betroffen (etwa 4 µs); die Verbindung hat den Datenmodus nie verlassen |
| Bit-Slip in der Taktrückgewinnung einer Lane | **Vom Empfänger selbst repariert**; 724 Wörter verloren (etwa 7 µs); die Verbindung hat den Datenmodus nie verlassen |
| Neutraining unter Verkehr | 54 Millionen Wörter, keines fehlerhaft oder verloren |

{{< fig "pcie-train.de.svg" "Eine Lane unter laufender Verbindung abgeschaltet: Die Verbindung kommt nach 25 ms mit einer Recovery auf zwei Lanes zurück und kehrt auf vier Lanes zurück, wenn die Lane wieder eingeschaltet wird. Welche Lane als abgeschaltet gezeichnet ist, dient nur der Darstellung." >}}

- **Eine Lane unter laufender Verbindung abgeschaltet:** nach 25 ms wieder auf
  zwei Lanes, eine Recovery, kein Neustart des Link-Trainings. Verkehr auf zwei
  Lanes: null Fehler bei 27,7 Gbit/s.
- **Lane wieder eingeschaltet** und Verbindung neu gestartet: vier Lanes, null
  Fehler bei 55,4 Gbit/s.

## Von 2,5 bis 32 GT/s

Alle Ergebnisse in diesem Abschnitt stammen **aus der Simulation**, 28. November
2026.

{{< fig "pcie-speed.de.svg" "Geschwindigkeitsaushandlung zwischen zwei Ports mit unabhängigen Takten: Die Verbindung endet bei der höchsten Rate, die beide Seiten können. In der Simulation." >}}

- Zwei Ports, jeder mit eigenem Takt, **starten mit 2,5 GT/s, teilen sich mit,
  welche Raten sie können, und wechseln mit einem einzigen
  Geschwindigkeitswechsel auf die höchste gemeinsame**, ohne an den Anfang des
  Link-Trainings zurückzufallen.
- **Getestete Kombinationen:** beide bis 32 GT/s → 32; 16 gegen 32 → 16; 32
  gegen 8 → 8; 5 gegen 32 → 5; nur 2,5 gegen 32 → bleibt bei 2,5.
- **Ab 8 GT/s führen die Ports zuerst die Equalization durch:** Jede Seite
  probiert zehn Sendereinstellungen der anderen aus, lässt ihren Empfänger
  jede bewerten und legt sich Lane für Lane auf die beste fest. Im Test will
  jede Lane eine andere Einstellung, und jeder Sender endet auf der
  angeforderten.
- **Nach dem Wechsel:** Daten in beide Richtungen, nichts fehlerhaft oder
  verloren, ein Neutraining ohne zweiten Geschwindigkeitswechsel und
  Verbindung aus und wieder an.

## Wo es steht

{{< fig "pcie-status.de.svg" "Jeder Teil von PCIE_G5 und sein Stand am 4. Dezember 2026, mit der Art des Belegs für jeden." >}}

| Teil | Stand am 4. Dez. 2026 | Beleg |
|---|---|---|
| Physical Layer, 128b/130b, Link-Training, Lane-Ausrichtung | Geschrieben | **Auf Silizium** mit x4, 16 GT/s pro Lane; alle Raten und 1–16 Lanes in der Simulation |
| Data Link Layer: zuverlässige Zustellung mit Wiederholung, Flusskontrolle | Geschrieben | **Auf Silizium**: 94 Milliarden Wörter, keine Wiederholung nötig, null Fehler |
| Transaction Layer: Lese-, Schreibzugriffe, Completions | Geschrieben | **Auf Silizium** |
| Konfigurationsraum, über den Link enumeriert | Geschrieben | **Auf Silizium**: IDs, Speicherfenster, Capability-Liste, Link-Status |
| MSI-Interrupts | Geschrieben | **Auf Silizium**: etwa 12.000 Umläufe, null Fehler, bei laufendem Verkehr |
| Selbstheilende Konfiguration, Watchdog, Poison, Credit-Prüfung | Geschrieben | **Auf Silizium**, mit Fehlern, die der Core sich selbst injiziert |
| Geschwindigkeitsaushandlung Gen1 bis Gen5, Equalization | Geschrieben | In der Simulation |
| Gen5-Rate (32 GT/s), x8- und x16-Links, MSI-X, 64-Bit-BARs, Advanced Error Reporting | Geplant | |
| Gegen einen echten Host-PC oder ein fremdes Gerät; PCI-SIG-Konformität | Späterer Meilenstein | Braucht ein anderes Board |

**Tempo:** begonnen am 27. November 2026; acht Tage später läuft der ganze Stack
auf Silizium. Jedes Release besteht zuerst eine Regression von etwa 200
Simulationsläufen.

## Timing

{{< fig "pcie-timing.de.svg" "FPGA-Timing auf dem AMD Versal xcve2302-1LP, out-of-context. In dieser Architektur braucht Gen5 etwa 246 MHz, Gen4 etwa 123 MHz." >}}

- **128b/130b-Schicht, 4 Lanes:** 286 MHz. Die erste Version erreichte
  138 MHz; eine Redesign-Runde später 286 MHz.
- **8b/10b-Schicht:** 270 MHz bei 16 Lanes, nach drei Arbeitsrunden.
- **Gesamter Physical Layer mit Link-Training und Equalization:** 4 Lanes
  schließen bei 265 MHz; **16 Lanes schließen bei 250 MHz ohne fehlerhaften
  Pfad.**

## Ehrliche Grenzen

- **Bisher im Loopback auf einem Board validiert:** Der Core spricht über den
  physischen Link mit sich selbst. Noch nicht gegen einen fremden Host oder ein
  fremdes Gerät.
- **32 GT/s (Gen5) ist das Entwurfsziel. Heute gezeigt sind 16 GT/s (Gen4),** auf
  vier Lanes: Das heute verfügbare Board ist auf vier Lanes und
  Gen4-Geschwindigkeit begrenzt.
- **Start mit 2,5 GT/s, Geschwindigkeitswechsel und Equalization sind nur in der
  Simulation bewiesen.**
- **Mehrere Protokolldetails sind nach der Spezifikation umgesetzt** und sollen
  vor dem Tape-out formal gegen die offiziellen PCI-SIG-Dokumente verifiziert
  werden.
- **627 MB/s sind noch nicht die Obergrenze des Links.** Das ist der heute
  geprüfte, zurückgelesene Verkehr; das nächste Release arbeitet am nächsten
  Engpass.
- **Retimer** im Pfad werden noch nicht unterstützt.

## Roadmap

1. **Erledigt, 27. Nov. 2026:** erstes Silizium, x4 mit 16 Gbit/s, Link vom Core
   trainiert, eine Stunde mit null Fehlern, Selbstreparatur gemessen.
2. **Erledigt, 28.–30. Nov. 2026:** vollständiger Physical Layer,
   Geschwindigkeitsaushandlung Gen1 bis Gen5 und Equalization in der
   Simulation; 16 Lanes schließen das Timing.
3. **Erledigt, 3.–4. Dez. 2026, auf Silizium:** Data Link Layer, Transaction
   Layer, Konfigurationsraum, Enumeration über den Link, MSI-Interrupts,
   selbstheilende Konfiguration; Durchsatz × 2,4.
4. **Als Nächstes, in Arbeit:** der nächste Durchsatzschritt, 64-Bit-Hardware-
   Statistiken für lange Dauerläufe und die Messung der echten Obergrenze des
   x4-Links.
5. **Danach:** Gen5-Rate (32 GT/s pro Lane), x8- und x16-Links für den A1, MSI-X
   und 64-Bit-BARs, Advanced Error Reporting.
6. **Betrieb gegen einen echten Host-PC** und formale Konformitätsprüfung gegen
   die PCI-SIG-Spezifikation.
7. **Integration in den [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/)**
   neben dem Network-on-Chip [NOC_512](/de/projects/noc-512/), dem
   Prozessorverbund [RV128IMAC](/de/projects/rv128imac/), dem
   Speichercontroller [DDRC_72](/de/projects/ddrc-72/) und dem
   Post-Quanten-Sicherheitscore [PQ_LSL](/de/projects/pq-lsl/).

## Teil der Hercoss-IP-Familie

PCIE_G5 ergänzt die [Hercoss-IP-Cores](/de/projects/ip-core-family/), aus denen
der Exxo A1 besteht: den Prozessor [RV128IMAC](/de/projects/rv128imac/), das
selbstheilende Network-on-Chip [NOC_512](/de/projects/noc-512/), den
[1,6-Tbit/s-Ethernet](/de/projects/eth-1t6/)-Core und den selbstheilenden
Speichercontroller [DDRC_72](/de/projects/ddrc-72/) sowie den
Post-Quanten-Sicherheitscore [PQ_LSL](/de/projects/pq-lsl/). Dieselbe Idee verbindet sie
alle: **ein Chip für die Raumfahrt, der weiterarbeitet, wenn ihn ein Teilchen
trifft**, in Europa und im Haus entwickelt.

Interesse am HERCOSS Exxo A1 oder an PCIE_G5?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
