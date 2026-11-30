---
title: "PCIE_G5: PCIe Gen5 für die Raumfahrt, eine Verbindung, die sich selbst repariert"
layout: article
weight: 8
estado: "In Entwicklung · Physical Layer vollständig · 4 × 16 Gbit/s auf Silizium, eine Stunde fehlerfrei, mit dem aktuellen Code wiederholt · 16 Lanes schließen das Timing bei 250 MHz · Aushandlung Gen1 bis Gen5 in der Simulation (30. Nov. 2026)"
hidecover: true
seotitle: "PCIE_G5: europäische PCI-Express-Gen1–Gen5-Controller-IP für die Raumfahrt — Hercoss"
summary: "Hercoss' eigener PCI-Express-Controller für den HERCOSS Exxo A1, von Grund auf in VHDL-2008 geschrieben. Ein Core deckt alle fünf Raten ab, von 2,5 GT/s bis 32 GT/s, auf 1 bis 16 Lanes, in einer kommerziellen und einer strahlungsgehärteten Version aus einer Quelle. Zwei Tage von der ersten Codezeile bis zu einer selbst trainierten Verbindung, die fehlerfrei auf echten Transceivern läuft, mit Strahlungs-Selbstreparatur in Mikrosekunden gemessen."
datos:
  - "Gen1 bis Gen5 · 2,5 bis 32 GT/s"
  - "1 bis 16 Lanes"
  - "Silizium: 4 × 16 Gbit/s, 1 Stunde, 0 Fehler"
  - "Selbstreparatur in µs, auf Silizium"
  - "82 / 82 Simulationsläufe bestanden"
  - "16 Lanes: Timing bei 250 MHz geschlossen"
---

{{< stats >}}
{{< stat "2 Tage" "von der ersten Codezeile bis zu einer selbst trainierten Verbindung, die fehlerfrei auf echten Transceivern läuft" >}}
{{< stat "0" "Fehler in zwei einstündigen Läufen auf Silizium, drei Tage auseinander: je etwa 390 Milliarden Wörter bei 4 × 16,0 Gbit/s" >}}
{{< stat "~4 µs" "um eine Störung in einem Empfänger auf Silizium zu reparieren, ohne den Datenmodus zu verlassen; ein Standard-Neutraining dauert Millisekunden" >}}
{{< stat "250 MHz" "der gesamte Physical Layer mit 16 Lanes schließt das FPGA-Timing, null fehlerhafte Pfade; Gen5 braucht etwa 246" >}}
{{< /stats >}}

{{< aviso "Patentprüfung läuft" >}}
Die unten aufgeführten neuen Funktionen von PCIE_G5 befinden sich in der
Patentprüfung. Diese Seite sagt, was sie tun und was gemessen wurde, nie wie
sie funktionieren.
{{< /aviso >}}

## Neu am 30. November: Es hält, und es skaliert auf 16 Lanes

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
das FPGA-Timing jetzt bei 16 Lanes mit 250 MHz ohne fehlerhaften Pfad**, mit
etwa 100.000 LUTs, zwei Dritteln dieses FPGA. Gen5 braucht in dieser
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
- Der FPGA-Build des Board-Tests erfüllte das Timing mit 1,4 ns Reserve bei
  125 MHz.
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

{{< fig "pcie-status.de.svg" "Jeder Teil von PCIE_G5 und sein Stand am 30. November 2026, mit der Art des Belegs für jeden." >}}

| Teil | Stand am 30. Nov. 2026 | Beleg |
|---|---|---|
| Physical Layer für 8 / 16 / 32 GT/s (128b/130b), 1–16 Lanes | Geschrieben | **Auf Silizium** mit 4 × 16 Gbit/s; alle Raten und Breiten in der Simulation |
| Transceiver-Schnittstelle (Bit-Ausrichtung, Taktdomänenübergang, Lane-Deskew) | Geschrieben | **Auf Silizium** |
| Link-Training, erster Teil: Verbindung baut sich selbst auf, Breitenaushandlung, Recovery | Geschrieben | **Auf Silizium**: Selbsttest und eine Stunde, null Fehler, null Recoveries; am 30. Nov. mit dem aktuellen Code wiederholt |
| Physical Layer für 2,5 / 5 GT/s (8b/10b), 1–16 Lanes | Geschrieben | In der Simulation; FPGA-Timing bei 4 und 16 Lanes geschlossen |
| Link-Training mit allen Raten: Start mit 2,5 GT/s, Geschwindigkeitsaushandlung und -wechsel | Geschrieben | In der Simulation: Endrate 2,5, 5, 8, 16 oder 32 GT/s, je nachdem, was beide Seiten können |
| Equalization (die vier Phasen) | Geschrieben | In der Simulation: Jeder Sender endet auf der Einstellung, die der Empfänger gegenüber angefordert hat |
| Gesamter Physical Layer in einem Block, 4 und 16 Lanes | Geschrieben | FPGA-Timing bei 250 MHz in beiden Breiten geschlossen (Gen5 braucht 246) |
| Data Link Layer (Replay, Flusssteuerung) | Nicht begonnen | |
| Transaction Layer, Konfigurationsraum, Rollen Root Complex / Endpoint | Nicht begonnen | |
| Test gegen ein kommerzielles PCIe-Gerät | Späterer Meilenstein | Braucht ein anderes Board |

**Umfang und Tempo:** begonnen am 27. November 2026; zwei Tage später etwa
5.600 Zeilen VHDL-2008 in 28 Designdateien, dazu etwa 3.450 Zeilen
Testbenches. **82 automatisierte Simulationsläufe, alle bestanden:** 1, 2, 4, 8
und 16 Lanes, alle fünf Leitungsraten, zwei Enden mit unabhängigen Takten und
bis zu ±5000 ppm Versatz, Versatz zwischen den Lanes, injizierte Bitfehler,
beschädigte Ordered Sets, Verbindungen, die schmaler und wieder breiter
werden, und das Testdesign, das auf dem Board läuft.

## Timing

{{< fig "pcie-timing.de.svg" "FPGA-Timing auf dem AMD Versal xcve2302-1LP, out-of-context. In dieser Architektur braucht Gen5 etwa 246 MHz, Gen4 etwa 123 MHz." >}}

- **128b/130b-Schicht, 4 Lanes:** 286 MHz. Die erste Version erreichte
  138 MHz; eine Redesign-Runde später 286 MHz, wobei die Logik von 10,7k auf
  8,3k LUTs schrumpfte.
- **8b/10b-Schicht:** 270 MHz bei 16 Lanes. Drei Runden brachten die
  16-Lane-Reserve von 0,007 ns auf 0,298 ns.
- **Gesamter Physical Layer mit Link-Training und Equalization:** 4 Lanes
  schließen bei 265 MHz, etwa 26.000 LUTs; **16 Lanes schließen bei 250 MHz
  ohne fehlerhaften Pfad**, etwa 100.000 LUTs, zwei Drittel dieses FPGA.

## Ehrliche Grenzen

- **Es gibt nur den Physical Layer.** Ein vollständiger PCIe-Controller braucht
  den Data Link und den Transaction Layer.
- **Auf Silizium bisher:** 4 Lanes mit 16 Gbit/s, der Core gegen sich selbst
  über die interne Schleife der Transceiver. Kein Steckverbinder, kein Kabel,
  kein Gerät eines anderen Herstellers.
- **Start mit 2,5 GT/s, Geschwindigkeitswechsel und Equalization sind nur in
  der Simulation bewiesen.** Das heute verfügbare Board kann seine
  Leitungsrate im Betrieb nicht ändern und ist auf vier Lanes und
  Gen4-Geschwindigkeit begrenzt.
- **Im Equalization-Test stammt die Bewertung des Empfängers aus einem
  Modell,** nicht von einem echten Transceiver.
- **Die Simulationen lassen den Core gegen sich selbst antreten.** Sie beweisen,
  dass er konsistent ist, nicht dass er mit Geräten anderer Hersteller
  kompatibel ist.
- **Ausgelegt für PCI Express Gen1 bis Gen5; Kompatibilitätstests mit
  kommerziellen Geräten sind ein späterer Meilenstein.**
- **Retimer** im Pfad werden noch nicht unterstützt.

## Roadmap

1. **Erledigt, 27. Nov. 2026, erstes Silizium:** 4 Lanes mit 16 Gbit/s,
   Verbindung vom Core trainiert, eine Stunde mit null Fehlern,
   Selbstreparatur gemessen.
2. **Erledigt in der Simulation, 28. Nov. 2026, vollständiger Physical Layer:**
   alle fünf Raten, Geschwindigkeitsaushandlung, Equalization.
3. **Erledigt, 30. Nov. 2026, Timing des gesamten Physical Layer bei 16 Lanes
   geschlossen.** Als Nächstes: Equalization auf jeder Stufe des Aufstiegs;
   der Board-Test über ein externes Kabel.
4. **Data Link Layer mit strahlungstolerantem Replay.**
5. **Transaction Layer** auf dem 512-Bit-Netz des Chips
   ([NOC_512](/de/projects/noc-512/)), Root Complex und Endpoint in einem Core.
6. **Weitere Strahlungsfunktionen:** eine beschädigte Lane stilllegen, ohne die
   Verbindung zu verlieren, Zustandsüberwachung pro Lane, schnelles
   Wiederverbinden nach einer Störung.
7. **PCI-SIG-Mitgliedschaft und Spezifikation;** Tests gegen kommerzielle Geräte
   auf einem Board mit PCIe-Steckplatz und 100-MHz-Referenztakt.
8. **Gen5 und 16 Lanes auf einem größeren FPGA-Board**, dann das Silizium des
   Exxo A1.

## Teil der Hercoss-IP-Familie

PCIE_G5 ergänzt die [Hercoss-IP-Cores](/de/projects/ip-core-family/), aus denen
der Exxo A1 besteht: den Prozessor [RV128IMAC](/de/projects/rv128imac/), das
selbstheilende Network-on-Chip [NOC_512](/de/projects/noc-512/), den
[1,6-Tbit/s-Ethernet](/de/projects/eth-1t6/)-Core und den selbstheilenden
Speichercontroller [DDRC_72](/de/projects/ddrc-72/). Dieselbe Idee verbindet sie
alle: **ein Chip für die Raumfahrt, der weiterarbeitet, wenn ihn ein Teilchen
trifft**, in Europa und im Haus entwickelt.

Interesse am HERCOSS Exxo A1 oder an PCIE_G5?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
