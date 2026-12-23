---
build:
  publishResources: false
title: "PCIE_G5: ein vollständiger PCI-Express-Gen4/Gen5-Controller, eine Stunde mit null Fehlern auf Silizium"
layout: article
weight: 8
estado: "24. Dez. 2026: jeder Test auf Silizium bestanden, 0 Fehler, 0 Wiederholungen · Link aktiv ohne Verkehr: drei von vier Stufen brauchen ihren Takt in unter 1 % der Zyklen, zwei nie · 21. Dez.: standardkonform als Voreinstellung · 16. Dez.: vollständige Transaktionsschicht, Link-Schlaf bis L1.2 · 1,5 Billionen Wörter in einer Stunde, null Fehler · 2,8 GB/s bei 16 GT/s auf vier Lanes · Gen5 entworfen und simuliert · COTS und strahlungstolerant"
hidecover: true
seotitle: "PCIE_G5: Europäische PCI-Express-Gen4/Gen5-Controller-IP, COTS und strahlungstolerant — Hercoss"
summary: "Ein vollständiger PCI-Express-Gen4/Gen5-Controller, alle drei Schichten Hercoss' eigene Arbeit: 1,5 Billionen Wörter in einer Stunde auf Silizium mit null Fehlern, null Wiederholungen und null Link-Recoveries. PCIE_G5 ist Hercoss' eigener PCI-Express-Core für den HERCOSS Exxo A1, aus einer leeren Datei geschrieben, ohne Fremd-IP. Auf Silizium mit 16 GT/s auf vier Lanes bewegt er 2,8 GB/s Daten, Wort für Wort geprüft, schläft im Leerlauf bis L1.2 (84 % der Zeit) und wacht in etwa 21 µs auf, und sein universeller Empfänger nimmt jeden konformen Paketstrom mit null verlorenen Paketen an. Gen5 (32 GT/s) ist entworfen und simuliert. COTS- und strahlungstolerante Variante aus einer Quelle, für die Serienfertigung gebaut."
datos:
  - "Vollständiger PCI-Express-Controller: alle drei Schichten eigen"
  - "1,5 Billionen Wörter in einer Stunde auf Silizium, 0 Fehler"
  - "Link-Schlaf bis L1.2 auf Silizium: 84 % der Leerlaufzeit"
  - "2,8 GB/s auf Silizium, jedes Wort geprüft"
  - "Universeller Empfänger: 0 Pakete verloren auf Silizium"
  - "Standardkonformes Link-Verhalten bei jeder Geschwindigkeit (20. Dez.)"
  - "Standardkonform als Voreinstellung, ohne Kosten bei Durchsatz oder Leistung (21. Dez.)"
  - "Jede Schicht von uns: keine Protokollblöcke von Dritten"
  - "Ruhig, wenn der Link ruht: 3 von 4 Stufen unter 1 % Taktbedarf, auf Silizium (24. Dez.)"
  - "295 automatische Regressionsläufe vor jedem Release"
  - "COTS und strahlungstolerant aus einer Quelle"
---

{{< stats >}}
{{< stat "1,5 Bio." "Wörter in einem einstündigen Lauf auf Silizium bewegt, mit null Fehlern, null Wiederholungen und null Link-Recoveries (Bitfehlerrate unter 7,8 × 10⁻¹⁴)" >}}
{{< stat "84 %" "der Leerlaufzeit im tiefsten Schlafzustand des Standards (L1.2), auf Silizium; in etwa 21 µs zurück im vollen Betrieb" >}}
{{< stat "< 1 %" "der Taktzyklen brauchen drei der vier überwachten Stufen bei aktivem Link ohne Verkehr, zwei davon gar keine; auf Silizium gemessen (24. Dez.)" >}}
{{< stat "2,8 GB/s" "Nutzdaten auf Silizium bei 16 GT/s auf vier Lanes, jedes Wort geschrieben, zurückgelesen und geprüft" >}}
{{< stat "1,28 µs" "vom Absenden eines Pakets bis zur Rückkehr seiner Quittung, durch den ganzen Stack und den physischen Link, auf Silizium" >}}
{{< stat "295" "automatische Regressionsläufe vor jedem Release, einschließlich unabhängiger Monitore, die jede Paketgrenze auf der Leitung beobachten" >}}
{{< /stats >}}

## Neu am 24. Dezember: ein Empfangspfad, der ruhig wird, wenn der Link ruhig wird {#quiet}

**Das neueste Release von PCIE_G5 hat auf Silizium im eigenen Labor jeden Test
mit null Fehlern und null Wiederholungen bestanden,** bei 16 GT/s auf vier Lanes
und mit **mehr als 2,8 GB/s** geprüften Daten.

{{< fig "pcie-hero24.de.svg" "Das neueste Release auf Silizium im eigenen Labor, mit unserem eigenen Core an beiden Enden des Links." >}}

### Gemessen, nicht angenommen

Der Core enthält jetzt einen **eingebauten Aktivitätsmonitor,** der Stufe für
Stufe meldet, wie oft jeder Teil des Datenpfads seinen Takt wirklich braucht. Bei
aktivem Link ohne Verkehr brauchen **drei der vier überwachten Stufen ihren Takt
in unter 1 % der Zyklen; zwei davon nie.**

{{< fig "pcie-quiet24.de.svg" "Taktbedarf der vier überwachten Stufen bei aktivem Link ohne Verkehr, auf Silizium gemessen. Die Stufen sind nach Taktbedarf sortiert, nicht nach ihrem Platz im Core." >}}

Im Chip ist jeder dieser Leerlaufzyklen ein Takt, der sich abschalten lässt,
**ohne den aktiven Link-Zustand zu verlassen und ohne jede Aufwachzeit.** Es ist
die Ruhe zwischen zwei Paketen, für die die Schlafzustände des Standards zu
langsam sind.

### Tiefschlaf, der schnell aufwacht

Ist die Pause länger, schläft der Link. Sein sparsamster Zustand wird im
Weckzyklus des Tests **84 % der Zeit** gehalten und kehrt in **etwa 21 µs** in den
vollen Betrieb zurück; der leichtere Schlaf wacht in **1,3 µs** auf.

{{< fig "pcie-rest24.de.svg" "Drei Arten zu ruhen: ruhig bei aktivem Link, für den Chip geplant, und die zwei Schlafzustände des Standards, auf Silizium gemessen." >}}

### Mehr Timing-Reserve

Eine Überarbeitung der Steuerlogik des Empfängers hat seinen längsten Pfad **nach
unseren Schätzungen um etwa ein Drittel** verkürzt und im Gesamtdesign wieder
eine komfortable Reserve geschaffen. **Der Empfänger ist nicht mehr das, was den
Takt begrenzt.**

{{< fig "pcie-path24.de.svg" "Der längste Steuerpfad des Empfängers vor und nach der Überarbeitung. Design-Schätzung." >}}

### Nach dem Standard gebaut, und klar bei dem, was noch fehlt

Der Core folgt den Framing-Regeln der Spezifikation **als Voreinstellung bei jeder
Geschwindigkeit,** validiert mit **295 automatischen Regressionsläufen** vor jedem
Release.

{{< fig "pcie-proof24.de.svg" "Was auf Silizium gemessen ist, was Design-Schätzung ist und was noch Designziel ist." >}}

Leistungszahlen sind Design-Schätzungen, bis sie an unserem eigenen Chip gemessen
sind. Das Zusammenspiel mit Geräten Dritter ist ein Designziel; die aktuelle
Validierung verbindet zwei Instanzen unseres eigenen Cores.

## Neu am 21. Dezember: standardkonform als Voreinstellung, jedes Paket gezählt {#dec21}

**Jede Schicht von PCIE_G5 ist unser eigenes Design, von Grund auf für die
HERCOSS-Chipfamilie geschrieben:** physikalische Schicht, Link-Training,
Data-Link-Schicht, Transaktionsschicht, Power-Management und die
Testwerkzeuge drumherum. Im Inneren steckt kein Protokollblock von Dritten.

{{< fig "pcie-hero21.de.svg" "PCIE_G5 auf Silizium im eigenen Labor, 21. Dezember 2026: jede Schicht von Hercoss, und die neuesten Ergebnisse." >}}

**Auf Silizium im eigenen Labor validiert** (4 Lanes, 16 GT/s pro Lane, jedes
Wort geprüft):

- **Null Fehler:** **61,8 Millionen Pakete gesendet und 61,8 Millionen in
  Reihenfolge empfangen,** nichts verloren, nichts wiederholt.
- **51,5 Millionen Pakete pro Sekunde** durch die Data-Link-Schicht.
- **1,28 µs** vom Absenden eines Pakets bis zur Rückkehr seiner Quittung, durch
  den ganzen Stack und den physischen Link.
- **2,8 GB/s** dauerhafter, vollständig geprüfter Lese- und Schreibverkehr mit
  großen Transfers; 1,66 GB/s mit gemischten kleinen Transfers.
- **Tiefschlaf auf Abruf:** etwa **84 % der Leerlaufzeit im tiefsten
  Stromsparzustand,** in etwa 20 µs zurück auf voller Geschwindigkeit; der
  leichte Schlaf wacht in **1,25 µs** auf.
- **Standardkonform als Voreinstellung, ohne Kosten bei Durchsatz oder
  Leistung:** Link-Wartung findet nur zwischen Paketen statt, genau wie die
  Spezifikation es verlangt; das braucht ein Link zu Geräten jenseits
  unserer eigenen Chips.

{{< fig "pcie-rtt21.de.svg" "Ein Paket hinaus und seine Quittung zurück in 1,28 µs, auf Silizium; 61,8 Millionen Pakete in Reihenfolge gesendet und empfangen, keines verloren, keines wiederholt. Darstellung des Ergebnisses, nicht der Methode." >}}

**Auf Zuverlässigkeit ausgelegt:**

- **Verlustfreies Retraining:** wenn der Link neu trainiert oder die
  Geschwindigkeit wechselt, wird das laufende Paket zuerst beendet; nichts wird
  abgeschnitten, nichts wiederholt. Auf Silizium bei den höheren
  Geschwindigkeiten validiert, in der Simulation bei den niedrigen.
- **Taktunterschiede, viermal so groß wie der Standard erlaubt,** werden
  toleriert, auch mit den längsten Paketen, die der Core sendet (in der
  Simulation verifiziert).
- **292 automatische Prüfungen** laufen in jeder Version, darunter unabhängige
  Monitore, die jede Paketgrenze auf der Leitung beobachten.

{{< fig "pcie-clock21.de.svg" "Oben: Takttoleranz, viermal die Grenze des Standards, in der Simulation verifiziert. Unten: der standardkonforme Modus ist auf Silizium die Voreinstellung, bei gleichem Durchsatz und gleicher Leistung." >}}

**Ein Core, jede Geschwindigkeit:** 2,5 bis 32 GT/s und 1 bis 16 Lanes aus
einem einzigen Design, für eine kommerzielle und eine (by design)
strahlungstolerante Version des HERCOSS-Chips. Silizium-Ergebnisse liegen bisher
bei 16 GT/s auf vier Lanes vor; die anderen Geschwindigkeiten, einschließlich
Gen5, sind in der Simulation verifiziert.

## Neu am 20. Dezember: ein Link, der sich genau so verhält, wie der Standard es erwartet {#dec20}

**PCIE_G5 entwickelt sich von einem funktionierenden Link zu einem Link, der
sich genau so verhält, wie der PCI-Express-Standard es erwartet,** damit er mit
unseren eigenen Chips und mit Geräten anderer Hersteller sprechen kann.

{{< fig "pcie-conf20.de.svg" "Standardkonformes Link-Verhalten: Wartungs- und Taktausgleichssequenzen nur zwischen Paketen, nie innerhalb eines Pakets, überwacht von einem unabhängigen Prüfer. Darstellung des Ergebnisses, nicht der Methode." >}}

- **Standardkonformes Link-Verhalten bei jeder Geschwindigkeit.** Wartungs- und
  Taktausgleichssequenzen stehen jetzt nur zwischen Paketen, nie innerhalb
  eines Pakets, bei niedrigen wie hohen Geschwindigkeiten, wie die
  Spezifikation es verlangt. Genau das erwartet ein Gerät eines anderen
  Herstellers auf der Leitung.
- **Verlustfreies Retraining.** Wenn der Link neu trainiert, wird das laufende
  Paket zuerst beendet: **kein Paket wird abgeschnitten, keines muss erneut
  gesendet werden.**
- **Eine Link-Schicht für jede Geschwindigkeit.** Dieselbe Data-Link-Schicht
  trägt jetzt Verkehr mit 2,5, 5, 8, 16 und 32 GT/s, auf 1 bis 16 Lanes.
  Silizium-Ergebnisse liegen bei 16 GT/s auf vier Lanes vor; die anderen
  Geschwindigkeiten laufen in der Simulation.
- **Keine Kosten bei Geschwindigkeit oder Leistung.** Der standardkonforme Modus
  läuft mit demselben Durchsatz und demselben Stromsparverhalten wie zuvor.

{{< fig "pcie-retrain20.de.svg" "Verlustfreies Retraining: das laufende Paket wird beendet, bevor der Link neu trainiert, dann läuft der Verkehr weiter." >}}

{{< fig "pcie-speeds20.de.svg" "Eine Data-Link-Schicht für jede PCI-Express-Geschwindigkeit von 2,5 bis 32 GT/s. Grün: auf Silizium im eigenen Labor validiert; blau: in der Simulation verifiziert." >}}

**Auf Silizium im eigenen Labor validiert (4 Lanes):** jedes übertragene Wort
geprüft, **null Fehler, null wiederholte Pakete;** etwa **2,8 GB/s**
dauerhafter, vollständig geprüfter Lese- und Schreibverkehr mit großen
Transfers und etwa 1,66 GB/s mit gemischten kleinen Transfers;
Link-Power-Management mit **84 % der Leerlaufzeit im tiefsten Schlaf** und
Aufwachen in etwa 20 µs, mit durchgängig funktionierender
Latenz-Toleranz-Aushandlung. **Sowohl der bisherige als auch der neue
standardkonforme Modus bestehen die volle Testsuite auf dem Chip.**

**Verifikation:** **287 automatische Simulationsprüfungen** bestehen in jeder
Version, darunter ein neuer unabhängiger Prüfer, der jede Paketgrenze auf der
Leitung beobachtet und sofort anschlägt, wenn eine Sequenz in einem Paket
landet.

**Als Nächstes:** das standardkonforme Verhalten wird zum Standardmodus, dasselbe
verlustfreie Retraining bei den niedrigen Geschwindigkeiten und mehr Reserve für
lange Transfers von externen Geräten.

## Neu am 17. Dezember: ein vollständiger PCI-Express-Controller, der auf Silizium schläft und aufwacht {#dec16}

**PCIE_G5 ist jetzt ein vollständiger PCI-Express-Controller.** Alle drei
Schichten des Standards (Physical, Data Link und Transaction) sind Hercoss'
eigene Arbeit, ohne Fremd-IP, für PCIe Gen4 (16 GT/s pro Lane) und Gen5 (32 GT/s
pro Lane), 1 bis 16 Lanes, in einer kommerziellen und einer strahlungstoleranten
Version. Er ist für die Serienfertigung gebaut, nicht als Labordemo. Alle
Ergebnisse unten wurden mit eigenen Methoden im eigenen Labor erzielt, auf 4
Lanes mit je 16 GT/s.

{{< fig "pcie-hero16.de.svg" "PCIE_G5 auf Silizium im eigenen Labor, 16. Dezember 2026: die drei Schichten des Standards, alle Hercoss' eigene Arbeit, und die wichtigsten Ergebnisse." >}}

### Eine Stunde, null Fehler

In einem einstündigen Dauerlauf bewegte der Link **1,5 Billionen Wörter mit null
Fehlern** (Bitfehlerrate unter 7,8 × 10⁻¹⁴), **null Wiederholungen und null
Link-Recoveries.** Der Data Link Layer trug **51,5 Millionen Link-Pakete pro
Sekunde, alle in Reihenfolge zugestellt.** Nutzdaten erreichen **2,8 GB/s**,
geschrieben und zurückgelesen mit jedem Wort geprüft, und 1,66 GB/s bei
gemischten kleinen und großen Transfers.

{{< fig "pcie-soak16.de.svg" "Der einstündige Dauerlauf auf Silizium, 4 Lanes mit je 16 GT/s." >}}

### Der Link schläft von selbst und wacht bei Bedarf auf

Der Link geht jetzt im Leerlauf von selbst schlafen und wacht auf, wenn er
gebraucht wird, **bis in die tiefsten Schlafzustände des Standards (L1.1 und
L1.2).** Die Latenz-Toleranz-Meldung lässt den Host entscheiden, wie tief der
Link schlafen darf. **Auf Silizium verbrachte der untätige Link 84 % seiner Zeit
im tiefsten Schlaf, wachte in 20 µs aus dem Tiefschlaf und in 1,3 µs aus
leichtem Schlaf auf und bediente 32,4 Millionen Reads mit aktivem
Power-Management, alle korrekt.**

{{< fig "pcie-pm16.de.svg" "Link-Power-Management auf Silizium: Anteil der Leerlaufzeit im tiefsten Schlaf und die Aufwachzeiten." >}}

### Ein universeller Empfänger

Der Core nimmt jetzt **jeden Paketstrom an, den ein standardkonformes Gerät
senden darf:** Pakete an beliebiger Stelle im Datenwort, mehrere Pakete pro
Wort und abgebrochene Pakete. So kann er mit Geräten anderer Hersteller
sprechen, nicht nur mit sich selbst. **Er bestand dieselben Silizium-Tests mit
null verlorenen Paketen.**

{{< fig "pcie-rx16.de.svg" "Der universelle Empfänger nimmt jede Paketanordnung an, die der Standard erlaubt. Darstellung des Ergebnisses, nicht der Methode." >}}

### Ebenfalls neu

- **Vollständiger Transaction Layer:** Konfigurationsraum mit der vollen
  Capability-Liste, Requester und Completer mit Tags, Ende-zu-Ende-CRC-Schutz,
  Interrupts (MSI), die Ordnungsregeln des Standards und
  Konfigurationsregister, die sich nach einer Störung selbst reparieren, was im
  All zählt.
- **Heute: der langsame Link (2,5 und 5 GT/s).** Jeder PCIe-Link startet mit der
  niedrigsten Geschwindigkeit und erhöht sie danach. Dieselbe Link-Logik bedient
  jetzt jede Geschwindigkeit, von 1 bis 16 Lanes (Simulationsstadium; Silizium
  als Nächstes).
- **270 automatische Verifikationstests** laufen in jeder Version (287 seit dem 20. Dezember).

### Was ihn unterscheidet

- **Eine Lane kann im Betrieb ausfallen** im strahlungstoleranten Modus, ohne
  ein einziges Paket zu verlieren und ohne Wiederholung.
- **Selbstreparierendes Inneres:** Flusskontroll-Buchführung und
  Konfigurationsregister prüfen und korrigieren sich im Betrieb selbst.
- **Eingebaute Messinstrumente:** der Controller misst seine eigene Latenz Stufe
  für Stufe und profiliert seine Pipeline in Echtzeit, sodass jeder Puffer aus
  Messungen dimensioniert wird, nicht aus Schätzungen, was Siliziumfläche und
  Leistung spart.
- **Low Power als Ziel in jedem Schritt,** nicht als Nachgedanke.

{{< fig "pcie-status16.de.svg" "Ehrlicher Stand: was auf Silizium läuft, was in der Simulation verifiziert ist und was als Nächstes kommt." >}}

**Ehrlicher Stand.** Auf Silizium validiert bis 16 GT/s pro Lane, die Grenze
unserer aktuellen Testplattform. Der 32-GT/s-Pfad (Gen5) ist entworfen und
simuliert. Als Nächstes: der langsame Link auf Silizium mit dem automatischen
Geschwindigkeitswechsel, dann Tests mit Geräten anderer Hersteller, die
restlichen Link-Zustände und Testmodi des Standards und der strahlungstolerante
Build.

## Neu am 9. Dezember: kleine Pakete +47 %, 253 Milliarden Wörter, null falsch

**Dreizehn Tage nach der ersten Codezeile läuft PCIE_G5 auf Silizium mit
16 GT/s auf vier Lanes und bewegt 2802,2 MB/s Daten, die geschrieben,
zurückgelesen und Wort für Wort geprüft werden.** In zwei Tagen stieg der
schwierige Fall, ein Stress-Mix kleiner Pakete, **von 1147,6 auf 1689,1 MB/s
(+47 %)**, und der bisher längste saubere Lauf prüfte **253 Milliarden Wörter
ohne ein einziges falsches.** Entwickelt für PCI Express Gen4 und Gen5;
Konformitätstests sind geplant.

{{< fig "pcie-prog10.de.svg" "Durchsatz auf Silizium vom 4. bis 9. Dezember 2026: 512-Byte-Nutzlasten erreichen 2802,2 MB/s, der Mix kleiner Pakete 1689,1 MB/s. Jedes Wort geschrieben, zurückgelesen und geprüft." >}}

| Datum | Was sich änderte | 512-Byte-Nutzlasten | Mix kleiner Pakete |
|---|---|---|---|
| 4. Dez. | Erste volle PCIe-Funktion | – | 656,6 |
| 6. Dez. | Empfangsseite nach dem Profiling neu entworfen | – | 918,9 |
| 6. Dez. | Schnellerer Schreibpfad im Completer | – | 969,8 |
| 7. Dez. | Nutzlasten von 512 Byte | 2037,5 | 1057,5 |
| 7. Dez. | COTS-Variante, vier Daten-Lanes | 2295,4 | 1151,1 |
| 8. Dez. | Puffer in ihrer gemessenen Größe | 2782,6 | 1147,6 |
| 8. Dez. | Pakete direkt hintereinander auf der Empfangsseite | 2773,6 | 1264,2 |
| 9. Dez. | **Puffer für kleine Pakete bemessen; Credit-Buchhaltung korrigiert** | **2802,2** | **1689,1** |

- **Große Nutzlasten: von 656,6 auf 2802,2 MB/s, Faktor 4,3 in fünf Tagen.**
- **Kleine Pakete: +47 % in zwei Tagen;** Faktor 2,6 seit der ersten vollen
  Funktion.
- **Kein Paket wartet auf Flow-Control-Credits** in der COTS-Variante, bei
  keiner der beiden Verkehrsarten. Der Mix kleiner Pakete sind Schreibzugriffe
  von 4 bis 128 Byte, gruppenweise zurückgelesen; der 512-Byte-Verkehr ist das,
  was eine DMA-Engine erzeugt.

### Ein Core, zwei Varianten

{{< fig "pcie-variants.de.svg" "Ein Core, zwei Varianten aus derselben Quelle: strahlungstolerant und COTS, beide am 9. Dezember 2026 auf Silizium gemessen." >}}

| | Strahlungstolerant | COTS |
|---|---|---|
| Lanes mit Daten | 3 von 4 | **4 von 4** |
| Vierte Lane | Parität: stellt eine schlechte Lane sofort wieder her, nichts neu gesendet | Daten |
| Durchsatz, 512-Byte-Nutzlasten | **2145,0 MB/s** | **2802,2 MB/s** |
| Durchsatz, Mix kleiner Pakete | 1461,1 MB/s (+38 %) | **1689,1 MB/s** |

- **Strahlungstolerant:** Wenn eine Lane ausfällt (eine Störung im All, ein
  grenzwertiger Stecker), werden ihre Daten sofort aus den anderen Lanes
  wiederhergestellt. **Der Link hält nicht an, nichts wird neu gesendet.**
  Am 9. Dezember wurden ihre Puffer mit derselben Messung bemessen: **+23 % bei
  kleinen Paketen und +6 % bei großen Nutzlasten in einem Schritt, ohne mehr
  Speicherblöcke.** Obwohl sie eine von vier Lanes der Parität gibt, bewegt sie
  noch **77 % (große Nutzlasten) und 87 % (kleine Pakete)** dessen, was die
  COTS-Variante bewegt, und in keiner Variante wartet ein Paket auf Credits.
- **COTS:** Alle vier Lanes tragen Daten, **ein Drittel mehr Platz für
  Nutzdaten.**
- **Warum das zählt:** Ein Design bedient einen kommerziellen und einen
  Raumfahrtmarkt. **Ein Wort im Build wählt die Variante; Verifikation,
  Software und Testergebnisse werden geteilt.**

### Was diese Woche neu ist

- **Pakete direkt hintereinander.** Die Empfangsseite gibt das nächste Paket im
  Takt direkt nach dem letzten Wort des vorherigen weiter, und der Completer
  nimmt Schreibdaten ohne Pause zwischen Paketen an. Kleine Pakete: 1147,6 →
  1264,2 MB/s, belegt durch einen Zehn-Minuten-Lauf mit 190,6 Milliarden
  Wörtern, keines falsch.
- **Puffer für kleine Pakete bemessen.** Der Puffer-Sweep auf Silizium wurde
  mit kleinen Paketen wiederholt: ein Puffer hatte die Hälfte dessen, was dieser
  Verkehr braucht. Ihn nach der Messung zu bemessen brachte **sofort +34 %**,
  und die Speicherblöcke wuchsen nicht.
- **Flow-Control-Updates nach Bedarf.** Der Empfänger meldet sich früher beim
  Sender, wenn diesem die Credits ausgehen, und schweigt sonst: **+13 % mit
  sehr kleinen Puffern**, und kein Update mehr auf dem Link, wenn die Puffer
  groß sind. Bei den Puffergrößen des Produkts ändert es nichts; sein Wert liegt
  in kleinen, flächensparenden Konfigurationen.
- **Der Core misst, wie voll seine eigenen Takte sind.**
  Diese Messung hat einen großen Umbau gestoppt, siehe unten.

### Ein Fehler, im Review gefunden, bevor ihn ein Kunde sah

Als die Nutzlast von 128 auf 512 Byte stieg, blieb ein Wert in der
Credit-Buchhaltung zurück. **Bei einer bestimmten Mischung von Paketlängen hätte
der Core mehr senden können, als die Gegenseite angeboten hatte.** Unser eigener
Verkehr traf diese Mischung nie, also zeigte das Board es nie; ein Gerät eines
anderen Herstellers hätte es tun können.

Er wurde in einem Code-Review gefunden, **in einer Testbench reproduziert**
(1.493 Pakete über dem Angebot), behoben, und die Korrektur auf Silizium
gemessen: **volle Geschwindigkeit und 0 Pakete über dem Angebot in 214.569
Credit-Prüfungen.** Wir beheben, was die Tests noch nicht sehen, und dann
bringen wir die Tests dazu, es zu sehen.

### Eine Messung, die Wochen gespart hat

{{< fig "pcie-fill10.de.svg" "Wie voll die vom Core gesendeten Takte sind, auf Silizium gemessen. Die Messung zeigte, dass sich ein geplanter Umbau nicht lohnen würde." >}}

Der Core zählt jetzt die Wörter jedes Pakets gegen die Takte, die sie
getragen haben: **79,8 % voll bei kleinen Paketen und 89,1 % bei großen
Nutzlasten** in der COTS-Variante, 86,6 % und 98,2 % in der
strahlungstoleranten. Der geplante nächste Schritt, mehrere Pakete pro Takt,
hätte einen Neubau des ganzen Datenpfads bedeutet, für 9 bis 13 Punkte einer
Verbindung, die nicht voll ist. **Die Messung hat ihn gestoppt.**
Ingenieurszeit geht dorthin, wo eine Messung sagt, dass sie sich lohnt.

## Gebaut wie ein Serien-Core

Jede Funktion unten wird erst nach demselben Tor ausgeliefert: **volle
Regression, Timing bei 250 MHz, Build, Selbsttest und Messung auf dem Board.**


- **Puffer auf Silizium bemessen, nicht auf dem Papier.** Ein Sweep auf dem
  Board maß den Durchsatz für jede Empfangspuffergröße und fand den Knick.
  **Das Produkt trägt genau so viel Speicher und nicht mehr,** und liegt
  trotzdem innerhalb von 1,5 % eines Builds mit allen Puffern am Maximum
  (2782,6 gegenüber 2824,9 MB/s). Speicher ist Siliziumfläche und
  Leckleistung.
- **Große Nutzlasten durchgehend.** Max_Payload_Size von **512 Byte** (vorher
  128) und Lese-Antworten bis 512 Byte (vorher 64). Ein 512-Byte-Paket füllt
  **84 bis 93 % seiner Takte mit Nutzdaten**, gegenüber etwa 45 % vorher.
  Diese eine Änderung **verdoppelte den Durchsatz** (969,8 → 2037,5 MB/s).
- **Unsere Testbenches suchen Regelverstöße, nicht nur falsche Daten.** Ein
  neuer Monitor prüft die Reihenfolgeregeln von PCI Express. Er fand, dass der
  Core eine davon unter Credit-Druck verletzen konnte (76 und 28 Fälle in zwei
  Testläufen), **bevor das je einen Kunden erreichte.** Nach der Korrektur:
  null.
- **Geringer Verbrauch als Designregel.** Breite Datenpfade halten still, wenn
  sie nichts tragen, bereit für Clock-Gating im Chip-Flow; der geschützte
  Konfigurationsspeicher wird nur neu geschrieben, wenn sich etwas geändert hat.
  **Jeder Build zeichnet einen Leistungsbericht auf,** und ein schlanker Build
  entfernt die Messlogik aus dem Produkt. Werkzeugschätzung: **etwa ein
  Viertelwatt auf einem FPGA** für den Core mit seiner Testlogik; eine
  Chipzahl gibt es noch nicht.
- **237 Simulationsläufe in der Regression, alle bestanden,** darunter das
  vollständige Board-Design in beiden Varianten. **Mutationsprüfungen:** Ein
  absichtlicher Fehler wird ins Design eingebaut, und die Testbenches müssen
  ihn finden, für jede neue Funktion.

## Warum wir unseren eigenen bauen

**Über PCIe spricht ein Chip mit Speicher, Beschleunigern, Netzwerkkarten und
anderen Prozessoren.** Ein Gen5-x16-Port trägt etwa **504 Gbit/s Nutzlast pro
Richtung.**

- **Keine Lizenzgebühr pro Chip.** Jeder Exxo A1 trägt drei dieser Ports, ohne
  sie erneut zu bezahlen.
- **Volle Kontrolle über die strahlungstolerante Variante.** Ein zugekaufter
  Controller ist eine Blackbox; unseren können wir dort härten, wo die
  Raumfahrt es verlangt.
- **Eine europäische Quelle** für einen Block, der normalerweise bei einer
  Handvoll IP-Anbieter gekauft wird.
- **Das Tempo ist selbst ein Beleg:** acht Tage von der ersten Zeile zu einer
  vollständigen PCIe-Funktion auf Silizium, jeder Schritt auf dem Board
  gemessen.

## Was es ist

**PCIE_G5 ist Hercoss' eigener PCI-Express-Controller-Core** für den FPGA-SoC
[HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/), von Grund auf in VHDL-2008
geschrieben. Ein Core deckt **alle fünf Raten ab, von 2,5 GT/s (Gen1) bis
32 GT/s (Gen5), auf 1 bis 16 Lanes**, und er entsteht in zwei Versionen aus
derselben Quelle: einer kommerziellen (COTS) und einer strahlungstoleranten für
die Raumfahrt. Der Plan des Exxo A1 sieht **drei PCIe-Gen5-x16-Ports** vor.

Die Entwicklung begann am 27. November 2026. **Am ersten Tag lief der Physical
Layer eine Stunde fehlerfrei auf echten Transceivern. Am fünften Tag war der
Data Link Layer auf Silizium komplett. Am achten Tag lief der ganze Stack auf
dem Board als funktionierende PCI-Express-Funktion. Am zehnten Tag hatte er seine eigene Pipeline auf
Silizium profiliert, und der Durchsatz stieg um 40 %.** Der Aufstieg von 2,5 GT/s
auf 32 GT/s mit Geschwindigkeitsaushandlung und Equalization ist in der
Simulation bewiesen.

{{< fig "pcie-a1.de.svg" "Wo PCIE_G5 im HERCOSS Exxo A1 sitzt: drei Gen5-x16-Ports zwischen dem 512-Bit-Netz des Chips und der Außenwelt. Plan." >}}

## Von der leeren Datei zu 2,8 GB/s in dreizehn Tagen

{{< fig "pcie-timeline.de.svg" "Jeder Schritt auf dem Board gemessen, vom Physical Layer am 27. November zur funktionierenden PCI-Express-Funktion am 4. Dezember, profiliert und umgebaut am 6. Dezember." >}}

Jeder Schritt auf dieser Zeitachse wurde **auf echtem Silizium gemessen,** auf
demselben Board, bevor der nächste begann: **27. Nov.** Physical Layer →
**1. Dez.** Data Link Layer → **2. Dez.** Flusskontrolle → **3. Dez.**
Transaction Layer → **4. Dez.** vollständige PCIe-Funktion → **6. Dez.**
profiliert und umgebaut, 918,9 MB/s → **7.–8. Dez.** 512-Byte-Nutzlasten, zwei Varianten, Puffer auf Silizium bemessen, **2782,6 MB/s.**

## Ein Chip, der sich selbst vermisst

{{< fig "pcie-profile.de.svg" "Die Ingenieursmethode, auf Silizium: die echte Grenze finden, messen, was nicht hilft, die Grenze beseitigen und neu messen. Testdesign-Werte." >}}

1. **Ein PCIe-Core, der sich selbst vermisst.** Das Testdesign hat einen
   eingebauten Profiler für die Transaktions-Pipeline. Bei jeder Übergabe
   zwischen den Blöcken der Pipeline zählt er auf Silizium, wie oft Daten
   flossen, warteten oder ausblieben, und er misst, wie lange ein Lesezugriff
   unterwegs ist. **Er läuft bei voller Geschwindigkeit, während weiterhin jedes
   Datenwort geprüft wird.** Die Grenzen des Designs werden auf dem Chip
   gemessen, nicht in der Simulation geraten: **Das erste Profil widerlegte zwei
   plausible Annahmen, dass mehr Puffer und ein schnellerer Completer helfen
   würden, und zeigte auf die echte Grenze.** *Auf Silizium, 5. Dezember 2026.*
2. **Empfangsseite aus der Messung neu gebaut: +40 %.** Die Empfangsseite
   bedient die Anfragen und die Antworten der Geräteseite jetzt nebeneinander
   und hält dabei jede Reihenfolgeregel von PCI Express ein. *Auf Silizium,
   gleiches Board, gleicher Test:* **Der Durchsatz stieg von 656,6 auf
   918,9 MB/s; die mittlere Lesezeit wurde um 41 % kürzer (566 → 336 Takte); in
   zehn Minuten wurden 137,9 Milliarden Wörter mit 0 falschen geprüft.**
   *6. Dezember 2026.*
3. **Siliziumfläche durch Messung entschieden.** Jeder Puffer des Transaction
   Layer wurde verdoppelt und der Durchsatz auf Silizium Puffer für Puffer
   gemessen: **38 Messpunkte, jedes Datenwort geprüft. Verdoppeln brachte
   nichts (639 gegenüber 656,6 MB/s), also bleiben die kleineren Puffer.** Die
   Entscheidung spart Blockspeicher auf dem Chip und damit Fläche und Leistung.
   Dieselbe Messung zeigt den einen Puffer, der größer vielleicht noch etwas
   bringt, und der wird als Nächstes gemessen. *Auf Silizium, 5. Dezember 2026.*

**Wir haben jeden Puffer verdoppelt, auf Silizium gemessen, festgestellt, dass
es nichts bringt, und ihn wieder herausgenommen. Fläche wird aus Daten
entschieden.**

## Gebaut für Störungen

Im Weltraum kann ein Teilchen überall ein Bit kippen: auf der Leitung, in einem
Puffer, in einem Zähler, in einem Konfigurationsregister. Ein Standard-PCIe-Gerät
deckt die Leitung gut ab. Für den Rest verlässt es sich darauf, dass die
Software einen Timeout oder ein verschwundenes Gerät bemerkt und es zurücksetzt,
was Millisekunden bis Sekunden dauert. **PCIE_G5 ist so ausgelegt, dass jede
dieser Störungen im Core repariert oder eingedämmt wird, meist innerhalb weniger
Takte, und der Link weiterläuft.**

{{< fig "pcie-survive.de.svg" "Sechs Zuverlässigkeitsfunktionen, jede mit ihrem Ergebnis auf Silizium." >}}

4. **Konfiguration, die sich selbst heilt.** Alles, was Software in die
   Konfiguration des Geräts schreibt, seine Adresse auf dem Bus, seine
   Command-Bits, seine Interrupt-Einstellungen und seinen Fehlerstatus, ist
   geschützt und wird fortlaufend geprüft. **Ein gekipptes Bit wird im nächsten
   Takt korrigiert und ist von außen nie sichtbar.** Bei zwei gekippten Bits
   antwortet das Gerät nicht unter einer falschen Adresse: Es geht in einen
   sicheren Zustand, den die Software erkennt. *Auf Silizium: 2 von 2
   injizierten Einzelstörungen geheilt; eine Doppelstörung brachte das Gerät in
   seinen sicheren Zustand.*
5. **Ein Gerät, das ohne Neustart neu eingerichtet wird.** Als die Konfiguration
   nicht geheilt werden konnte, sah der Test-Host "unsupported request", ließ
   die laufenden Anfragen zu Ende gehen, enumerierte das Gerät neu und nahm den
   Verkehr wieder auf. *Auf Silizium: Der Verkehr kam mit 0 falschen Wörtern
   zurück (52,4 Millionen Wörter nach dem Ereignis in einem Lauf geprüft).* Das
   sollte ein gut geschriebener Treiber tun; **Hercoss macht die Geräteseite
   davon sicher: Das Gerät wird nie unter einer falschen Adresse gefunden.**
6. **Ein Completer, der für eine hängende Anwendung antwortet.** Normalerweise
   wird ein Lesezugriff, den die Anwendung hinter dem Port nie beantwortet, am
   anderen Ende nach Dutzenden Millisekunden zum Timeout und dann zur Sache der
   Software. **PCIE_G5 beantwortet ihn selbst nach einer festen Zeit mit einem
   sauberen Fehler und verwirft die späten Daten.** *Auf Silizium: genau eine
   Fehler-Completion pro injiziertem Hänger gesendet und gesehen.*
7. **Poison statt Schweigen.** Erkennt der eigene Speicher des Geräts beim
   Beantworten eines Lesezugriffs ein fehlerhaftes Byte, wird die Antwort als
   "vergiftet" markiert gesendet, damit der Empfänger weiß, dass die Daten
   schlecht sind. **Falsche Daten werden nie als gut ausgeliefert.** *Auf
   Silizium: 1 injizierter Speicherfehler, 1 vergiftete Antwort, gesendet und
   erkannt.*
8. **Flusskontroll-Zähler, die sich selbst reparieren.** Die Zähler werden im
   laufenden Betrieb gegeneinander geprüft, und jetzt repariert die Prüfung sie
   auch. *Auf Silizium, mit der schlimmsten Bitstörung in einem Zähler:* **mit
   der Reparatur schlug eine Prüfung fehl, eine Reparatur wurde ausgeführt und
   der Verkehr lief weiter; ohne sie stoppte diese Verkehrsklasse für immer,
   und nichts im Standard meldete es.** In 600 Sekunden vollem Verkehr wurden
   214.575 Prüfungen bestanden.
9. **Completions, die nie warten.** Bevor er einen Lesezugriff sendet, stellt
   der Requester sicher, dass die Antwort Platz haben wird. So müssen die
   Antworten nie auf die Erlaubnis des anderen Endes warten und können nie ohne
   Platz bleiben. *Auf Silizium:* **Die Takte, in denen Antworten auf Credits
   warteten, fielen im selben Test von 219 Millionen auf 43.092.** Der Durchsatz
   stieg, und in zehn Minuten ging keine Antwort verloren, wurde verworfen oder
   kam zu spät.

Jede Zuverlässigkeitsfunktion wurde auch umgekehrt geprüft: **Die Tests liefen
gegen eine absichtlich kaputte Kopie der Funktion und mussten fehlschlagen.**
Und **ein in der Simulation gefundener Deadlock hat das Silizium nie erreicht.**

## Zehn Minuten, 253,3 Milliarden Wörter, null falsch

{{< fig "pcie-soak10.de.svg" "Der Zehn-Minuten-Lauf der COTS-Variante auf Silizium, 9. Dezember 2026: 253,3 Milliarden Wörter, keines falsch." >}}

**Zehn-Minuten-Lauf, COTS-Variante, Mix kleiner Pakete, 9. Dezember 2026.
Alle Werte auf Silizium:**

- **253.316.197.948 Wörter geschrieben, zurückgelesen und geprüft: 0 falsch.**
- **967.269 Interrupt-Umläufe, 0 falsch;** 0 Wiederholungen, 0
  Link-Recoveries, 0 Fehler auf den vier Lanes.
- **214.569 Credit-Prüfungen bestanden, 0 fehlgeschlagen.**
- **Bitfehlerrate unter 7,8 × 10⁻¹⁴** (95 % Konfidenz).
- Die sauberen Läufe wachsen mit dem Tempo: 137,9 → 172,7 → 190,6 → **253,3
  Milliarden Wörter** in zehn Minuten, nie ein falsches.

{{< fig "pcie-enum.de.svg" "Auf Silizium: Ein Test-Host im FPGA findet, konfiguriert und nutzt die PCIE_G5-Funktion über den echten x4-Link, wie es der Treiber eines Computers täte." >}}

Board: unserem FPGA-Prototyp im eigenen Labor. Vier Lanes mit
16,0000 Gbit/s, die Transceiver im internen Loopback, der Core spricht also mit
sich selbst. Ein Test-Host im FPGA tut, was der Treiber eines Computers tut:
**Er findet das Gerät, bemisst und platziert sein Speicherfenster, durchläuft
die Capability-Liste, vergleicht gemeldete Geschwindigkeit und Breite (x4,
16 GT/s) mit dem echten Link, programmiert den MSI-Interrupt und schreibt und
liest dann den Speicher des Geräts ohne Ende, wobei er jedes Wort prüft.**

{{< fig "pcie-soak9.de.svg" "Früher: der Zehn-Minuten-Lauf der strahlungstoleranten Variante auf Silizium, 8. Dezember 2026." >}}

**Früher, strahlungstolerante Variante, 8. Dezember 2026. Alle Werte auf
Silizium:**

- **158.717.181.066 Wörter geschrieben, zurückgelesen und geprüft: 0 falsch.**
- **606.049 Interrupt-Umläufe, 0 falsch.**
- **0 Wiederholungen:** nichts musste neu gesendet werden.
- **Bitfehlerrate unter 7,8 × 10⁻¹⁴** (95 % Konfidenz).

Frühere Versionen desselben Laufs: 98,5 Milliarden Wörter am 4. Dezember und
137,9 Milliarden am 6. Dezember, ebenfalls mit 0 falschen. Die COTS-Variante
hat diese Zahl danach übertroffen, siehe oben.

**Board-Selbsttest, 35 Schritte mit injizierten Fehlern:** Störungen im
Konfigurationsraum werden geheilt, vergiftete und abgelehnte Anfragen werden
so beantwortet, wie der Standard es verlangt, und eine doppelte Störung wird
durch erneutes Enumerieren der Funktion behoben.

## Früheres Silizium und die Neuerungen im Physical Layer

All das gilt weiterhin für den aktuellen Code.

- **Physical Layer, 27. und 30. November:** zwei einstündige Läufe, je etwa
  390 Milliarden Wörter, null Fehler, Bitfehlerrate unter 1,3 × 10⁻¹⁴.
- **Data Link Layer:** 170.227.843.570 Pakete in einer Stunde, keines verloren,
  wiederholt oder außer der Reihe.
- **Flusskontrolle:** 41.770.552.938 Pakete in einer Stunde.
- **Transaction Layer mit echten Headern, 3. Dezember:** 9.267.403.958 Pakete in
  600 s, alle in Reihenfolge. Mit End-to-End-Prüfsumme: 9.232.883.646 Pakete,
  keines falsch. Ein absichtlich beschädigtes Paket: genau 1 markiert.

### Was im Physical und Data Link Layer neu ist

10. **Null verlorene Wörter bei der Störung einer Lane.** Zwischen zwei
    PCIE_G5-Ports kann der Link die Kapazität einer Lane für Redundanz
    verwenden. Ein Schaden auf einer Lane wird dann beim Empfänger repariert:
    Nichts wird neu gesendet, und der Link trainiert nicht neu. *Auf Silizium, je
    21 Läufe: eine Descrambler-Störung, die sonst etwa 600 Wörter beschädigt,
    0 falsche und 0 verlorene Wörter; ein gekipptes Bit, 0 falsche und 0
    verlorene Wörter.* Die Kosten, ebenfalls gemessen: Die Nutzlast mit vier
    Lanes fällt von 55,4 auf 41,5 Gbit/s. Das ist ein Hercoss-Modus zwischen
    Hercoss-Ports, außerhalb des Standards.
11. **Zwei Schutzschichten, gegeneinander gemessen.** Die Wiederholung des
    Standards funktioniert auf Silizium. Mit der Hercoss-Reparatur darunter
    verursachen dieselben Fehler überhaupt keine Wiederholung.
12. **Eine Lane, die sich selbst repariert.** Zwei Arten von Empfängerstörungen,
    die normalerweise den ganzen Link zum Neutraining zwingen, repariert die Lane
    selbst. *Auf Silizium: etwa 4 und 7 µs Ausfall nur auf dieser Lane, und der
    Link verließ nie den Datenmodus.*
13. **Ein Link, der eine tote Lane überlebt.** Eine von vier Lanes unter Verkehr
    abgeschaltet: Der Link kam nach 25 ms auf zwei Lanes zurück, ohne das
    Link-Training neu zu starten. *Auf Silizium.*
14. **Ein Takt von 2,5 bis 32 GT/s; Equalization, die zu jedem Transceiver
    passt; Lanes, die sich selbst wieder ausrichten.** *In der Simulation.*
15. **COTS und strahlungstolerant aus einer Quelle.** Die Härtungsfunktionen
    sind Schalter im selben Code, kein zweites Design.

*Geplant, noch nicht geschrieben:* eine beschädigte Lane ohne jede
Unterbrechung stilllegen, Zustandsüberwachung pro Lane und Lesezugriffe, die
der Core selbst wiederholt, wenn eine Antwort verloren geht.

{{< fig "pcie-upset.de.svg" "Die Absicht, nebeneinander. Links: Eine Standardverbindung stoppt auf allen Lanes. Rechts: PCIE_G5 repariert die getroffene Lane lokal, während die anderen weiterlaufen, wie auf Silizium gemessen. Konzept, nicht maßstabsgetreu." >}}

### Erstes Silizium, 27. November: eine Stunde, null Fehler

Am 27. November 2026, dem Tag, an dem die Entwicklung begann, lief PCIE_G5 auf
unserem FPGA-Prototyp im eigenen Labor: **vier Lanes mit je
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

#### Dann haben wir absichtlich zugeschlagen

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

### 30. November: gleiches Board, gleiche Tests, drei Tage später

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

{{< fig "pcie-t16.de.svg" "Der gesamte Physical Layer mit Link-Training und Equalization bei 16 Lanes auf dem FPGA, out-of-context." >}}

Der vollständige Physical Layer mit Link-Training und Equalization **schließt
das FPGA-Timing jetzt bei 16 Lanes mit 250 MHz ohne fehlerhaften Pfad.** Gen5 braucht in dieser
Architektur etwa 246 MHz. Der erste 16-Lane-Lauf erreichte 181 MHz mit 13.456
fehlerhaften Pfaden; **drei Arbeitsrunden am 29. und 30. November brachten sie
auf null.**

### Von 2,5 bis 32 GT/s, in der Simulation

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

| Punkt | Stand am 24. Dezember 2026 |
|---|---|
| Leitungsrate | **16 GT/s (Gen4) auf 4 Lanes, auf Silizium** |
| Physical, Data Link und Transaction Layer | **Auf Silizium** |
| Requester und Completer, Konfigurationsraum, MSI | **Auf Silizium** |
| Link-Power-Management bis L1.1 / L1.2 | **Auf Silizium:** 84 % der Leerlaufzeit in L1.2, Aufwachen in etwa 21 µs (tief) und 1,3 µs (leicht) |
| Taktbedarf bei aktivem Link ohne Verkehr | **Auf Silizium gemessen:** unter 1 % der Zyklen in drei von vier überwachten Stufen, null in zwei davon; das Abschalten dieser Takte kommt mit dem Chip |
| Steuerlogik des Empfängers | Längster Pfad etwa ein Drittel kürzer (Schätzung); komfortable Timing-Reserve im Gesamtdesign wiederhergestellt |
| Geräte von Dritten | Designziel: die aktuelle Validierung verbindet zwei Instanzen unseres eigenen Cores |
| Universeller Empfänger (jeder konforme Paketstrom) | **Auf Silizium:** 0 Pakete verloren |
| Standardkonformes Link-Verhalten | **Auf Silizium, jetzt Voreinstellung:** gleicher Durchsatz und gleiche Leistung |
| Verlustfreies Retraining und Geschwindigkeitswechsel | **Auf Silizium** bei den höheren Geschwindigkeiten; Simulation bei den niedrigen |
| Pakete durch die Data-Link-Schicht | **Auf Silizium:** 61,8 Millionen in Reihenfolge gesendet und empfangen, 0 verloren, 0 wiederholt; 51,5 Millionen pro Sekunde; 1,28 µs hin und zurück |
| Taktunterschied zwischen beiden Enden | Viermal so groß wie der Standard erlaubt, mit den längsten Paketen: Simulation |
| Eine Link-Schicht für 2,5 bis 32 GT/s, 1 bis 16 Lanes | Silizium bei 16 GT/s × 4; andere Geschwindigkeiten in der Simulation |
| Langsamer Link 2,5 / 5 GT/s, 1 bis 16 Lanes | Simulation |
| Max_Payload_Size | 512 Byte |
| COTS-Variante, 512-Byte-Nutzlasten | **Auf Silizium: 2802,2 MB/s** |
| COTS-Variante, Mix kleiner Pakete | **Auf Silizium: 1689,1 MB/s** |
| Strahlungstolerante Variante, 512-Byte-Nutzlasten | **Auf Silizium: 2145,0 MB/s** |
| Strahlungstolerante Variante, Mix kleiner Pakete | **Auf Silizium: 1461,1 MB/s** |
| Längster sauberer Lauf | **3.600 s, 1,5 Billionen Wörter, 0 Fehler,** 0 Wiederholungen, 0 Link-Recoveries |
| Regression | **295 automatische Regressionsläufe** vor jedem Release, mit unabhängigen Paketgrenzen-Monitoren |
| Timing | Jeder Block schließt für sich bei 250 MHz |
| Leistung | Etwa ein Viertel Watt auf einem FPGA (Tool-Schätzung) |
| Gen5 (32 GT/s) | Dafür entwickelt, noch nicht auf Silizium |
| Konformitätstests | Geplant |

**Ingenieurstempo:** dreizehn Tage von der leeren Datei zu 2,8 GB/s auf
Silizium; sechs Versionen in den letzten zwei Tagen. Eine Version schaffte es
nicht: sie war korrekt, aber 2 % langsamer. Die Ursache wurde am selben Tag aus
der eigenen Messung des Boards gefunden, und die nächste Version hatte das Tempo
zurück. Jede Version der Durchsatztabelle durchlief dieselben Schritte: volle
Regression, Timing bei 250 MHz, Build, Selbsttest und Messung auf dem Board.

## Timing

{{< fig "pcie-timing.de.svg" "FPGA-Timing des Physical Layer auf dem FPGA, out-of-context. In dieser Architektur braucht Gen5 etwa 246 MHz, Gen4 etwa 123 MHz." >}}

Auf dem FPGA; **Gen5 braucht in dieser Architektur etwa
246 MHz.**

- **Physical Layer:** 4 Lanes mit 265 MHz, **16 Lanes mit 250 MHz.**
- **Data Link Layer:** 4 Lanes mit 261 MHz, **16 Lanes mit 255 MHz.**
- **Transaction Layer,** Senden und Empfangen mit End-to-End-Prüfsumme: beide
  über 250 MHz.
- **Requester mit seiner Antwortreservierung:** 250,5 MHz.
- **Empfangsseite nach dem Umbau,** mit End-to-End-Prüfsumme und den Puffern
  des Produkts: **250,9 MHz.**

## Ehrliche Grenzen

- **Die Messungen erfolgen auf einem FPGA-Prototyp, mit unserem eigenen Core an
  beiden Enden des Links.** Das Zusammenspiel mit Geräten Dritter ist ein
  Designziel; der Core war noch nicht mit einem Gerät eines anderen Herstellers
  verbunden.
- **PCI-Express-Konformität wird nicht behauptet;** ausgelegt für PCI Express
  Gen4 und Gen5, Konformitätstests sind geplant.
- **Gen5-Geschwindigkeit (32 GT/s) ist ausgelegt, aber noch nicht auf Silizium
  gezeigt.**
- **Verlustfreies Retraining bei den niedrigen Geschwindigkeiten und die vierfache Takttoleranz sind in der Simulation verifiziert,** noch nicht auf Silizium.
- **Die strahlungstolerante Variante ist es durch ihr Design** (Lane-Parität,
  Fehlerkorrektur, selbstheilende Konfiguration); **sie wurde nicht unter
  Strahlung getestet.**
- **Leistungszahlen sind Design-Schätzungen,** bis sie an unserem eigenen Chip
  gemessen sind. Die Taktaktivität vom 24. Dezember ist gemessen, aber keine
  Leistungszahl.
- **Der längste saubere Lauf dauert eine Stunde.** Läufe über Tage stehen noch
  aus; die früheren Läufe von je zehn Minuten bleiben auf dieser Seite.
- In diesen Messungen **ist der Link in 66 % (kleine Pakete) und 83 % (große
  Nutzlasten) seiner Takte belegt;** der Rest ist der Testverkehr selbst, nicht
  der Link.

## Roadmap

1. **Erledigt, 27.–30. Nov. 2026:** Physical Layer auf Silizium, vollständig in
   der Simulation (alle fünf Raten), Timing bei 16 Lanes geschlossen.
2. **Erledigt, 30. Nov. – 2. Dez. 2026:** Data Link Layer auf Silizium:
   Reparatur einer Lane, Wiederholung, Flusskontrolle, Zählerprüfung.
3. **Erledigt, 2.–4. Dez. 2026:** Transaction Layer auf Silizium, eine
   funktionierende PCIe-Funktion.
4. **Erledigt, 5.–6. Dez. 2026:** die Pipeline auf Silizium profiliert, die
   Empfangsseite neu gebaut: +40 %.
5. **Erledigt, 6.–8. Dez. 2026:** 512-Byte-Nutzlasten, zwei Varianten aus einer
   Quelle, Puffer auf Silizium bemessen: **2782,6 MB/s.**
6. **Erledigt, 8.–9. Dez. 2026:** Pakete direkt hintereinander, Puffer für
   kleine Pakete, Credit-Buchhaltung korrigiert: **kleine Pakete +47 %, 253,3
   Milliarden Wörter geprüft, null falsch.**
7. **Erledigt, 9. Dez. 2026:** die strahlungstolerante Variante mit nach
   Messung bemessenen Puffern, wie sie die COTS-Variante hat: **2145,0 und
   1461,1 MB/s.**
8. **Erledigt, 10.–16. Dez. 2026:** vollständiger Transaction Layer,
   Link-Power-Management bis L1.2 auf Silizium (84 % der Leerlaufzeit im
   Schlaf), universeller Empfänger auf Silizium, **eine Stunde mit 1,5
   Billionen Wörtern und null Fehlern.**
9. **Erledigt, 17.–21. Dez. 2026:** eine Data-Link-Schicht für jede Geschwindigkeit, verlustfreies Retraining und das standardkonforme Verhalten als Voreinstellung auf Silizium, ohne Kosten bei Durchsatz oder Leistung.
10. **In der Simulation erledigt, 21. Dez. 2026:** verlustfreies Retraining bei den niedrigen Geschwindigkeiten und Taktunterschiede von viermal der Grenze des Standards, toleriert mit den längsten Paketen.
11. **Erledigt, 24. Dez. 2026:** eingebauter Aktivitätsmonitor auf Silizium und ein Empfänger, der den Takt nicht mehr begrenzt.
12. **Der langsame Link auf Silizium mit dem automatischen Geschwindigkeitswechsel.**
13. **Zusammenspiel mit Geräten anderer Hersteller.**
14. **Die restlichen Link-Zustände und Testmodi des Standards.**
15. **Der strahlungstolerante Build der neuen Funktionen.**
16. **Gen5 (32 GT/s) auf Silizium.**
17. **AXI4-Schnittstelle zum Rest des
    [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/).**
18. **Konformitätstests.**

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
