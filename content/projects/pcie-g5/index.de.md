---
title: "PCIE_G5: PCIe Gen5 für die Raumfahrt, ein Link, der sich selbst repariert, ein Gerät, das sich selbst heilt"
layout: article
weight: 8
estado: "In Entwicklung — vollständige PCIe-Funktion auf Silizium mit 4 × 16 Gbit/s, auf dem Chip profiliert und abgestimmt: 137,9 Milliarden Wörter geprüft, 0 falsch (6. Dez. 2026)"
hidecover: true
seotitle: "PCIE_G5: Europäische PCI-Express-Gen1–Gen5-Controller-IP für die Raumfahrt — Hercoss"
summary: "Hercoss' eigener PCI-Express-Controller für den HERCOSS Exxo A1, von Grund auf in VHDL-2008 geschrieben: alle fünf Raten von 2,5 bis 32 GT/s, 1 bis 16 Lanes, COTS und strahlungsgehärtet aus einer Quelle. Acht Tage nach der ersten Codezeile lief der ganze Stack auf echtem Silizium als funktionierende PCI-Express-Funktion. Am zehnten Tag vermaß der Core seine eigene Pipeline auf dem Chip, Hercoss beseitigte den gefundenen Engpass, und der Durchsatz stieg um 40 %. In zehn Minuten prüfte er danach 137,9 Milliarden Datenwörter ohne ein einziges falsches, mit sechs Zuverlässigkeitsfunktionen, die Standard-PCIe nicht hat, jede auf dem Board gemessen."
datos:
  - "Ausgelegt für PCIe Gen1 bis Gen5 · 2,5 bis 32 GT/s"
  - "1 bis 16 Lanes · COTS und strahlungsgehärtet"
  - "Funktionierende PCIe-Funktion auf Silizium, 4 × 16 Gbit/s"
  - "+40 % durch Profiling der eigenen Pipeline auf Silizium"
  - "137,9 Milliarden Wörter geprüft, 0 falsch"
  - "2.111.789 MSI-Interrupts, 0 falsch"
  - "6 Zuverlässigkeitsfunktionen, auf Silizium gemessen"
  - "214 / 214 Simulationsläufe bestanden"
---

{{< stats >}}
{{< stat "8 Tage" "von der ersten Codezeile zu einer funktionierenden PCI-Express-Funktion auf echtem Silizium" >}}
{{< stat "+40 %" "Durchsatz am zehnten Tag, nachdem der Core seine eigene Pipeline auf dem Chip vermessen hat: 656,6 → 918,9 MB/s vom Test-Host geschriebene, zurückgelesene und geprüfte Daten (Testdesign-Wert, nicht die Link-Rate)" >}}
{{< stat "137,9 Mrd." "32-Bit-Wörter in zehn Minuten geschrieben, zurückgelesen und geprüft: null falsch" >}}
{{< stat "6" "Zuverlässigkeitsfunktionen, die Standard-PCIe nicht hat, jede auf dem Board gemessen" >}}
{{< /stats >}}

{{< aviso "Patentprüfung läuft" >}}
Die innovativen Funktionen von PCIE_G5 sind in der Patentprüfung. Diese Seite
sagt, was sie tun und was gemessen wurde, nie wie sie funktionieren.
{{< /aviso >}}

## Neu am 6. Dezember: Der Core hat sich selbst vermessen und ist 40 % schneller

**Acht Tage von der ersten Codezeile zu einem funktionierenden PCI-Express-Gerät
auf echtem Silizium, mit sechs Zuverlässigkeitsfunktionen, die Standard-PCIe
nicht hat, jede auf dem Board gemessen. Zwei Tage später profilierte der Core
seine eigene Pipeline auf dem Chip, und diese Messung brachte 40 % mehr
Durchsatz.**

- **Ein im Testdesign eingebauter Profiler** zeigt Takt für Takt, welche Stufe
  der Transaktions-Pipeline arbeitet, wartet oder leer läuft.
- **Er fand den echten Engpass, und ein Umbau der Empfangsseite beseitigte
  ihn:** 656,6 → 918,9 MB/s geprüfte Daten, jeder Schritt auf Silizium
  gemessen.
- **Jeden Puffer zu verdoppeln wurde auf Silizium probiert, gemessen, als
  nutzlos befunden und zurückgenommen.** Siliziumfläche wird aus Daten
  entschieden.
- **Ein neuer Zehn-Minuten-Lauf prüfte 137,9 Milliarden Wörter ohne einen
  einzigen Fehler.**

> Jeder Schritt auf Silizium gemessen: **3,5× Durchsatz in zwei Tagen, mit
> 137,9 Milliarden geprüften Wörtern und null Fehlern.**

## Warum wir unseren eigenen bauen

**Über PCIe spricht ein Chip mit Speicher, Beschleunigern, Netzwerkkarten und
anderen Prozessoren.** Ein Gen5-x16-Port trägt etwa **504 Gbit/s Nutzlast pro
Richtung.**

- **Keine Lizenzgebühr pro Chip.** Jeder Exxo A1 trägt drei dieser Ports, ohne
  sie erneut zu bezahlen.
- **Volle Kontrolle über die strahlungsgehärtete Version.** Ein zugekaufter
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
derselben Quelle: einer kommerziellen (COTS) und einer strahlungsgehärteten für
die Raumfahrt. Der Plan des Exxo A1 sieht **drei PCIe-Gen5-x16-Ports** vor.

Die Entwicklung begann am 27. November 2026. **Am ersten Tag lief der Physical
Layer eine Stunde fehlerfrei auf echten Transceivern. Am fünften Tag war der
Data Link Layer auf Silizium komplett. Am achten Tag lief der ganze Stack auf
dem Board als funktionierende PCI-Express-Funktion. Am zehnten Tag hatte er seine eigene Pipeline auf
Silizium profiliert, und der Durchsatz stieg um 40 %.** Der Aufstieg von 2,5 GT/s
auf 32 GT/s mit Geschwindigkeitsaushandlung und Equalization ist in der
Simulation bewiesen.

{{< fig "pcie-a1.de.svg" "Wo PCIE_G5 im HERCOSS Exxo A1 sitzt: drei Gen5-x16-Ports zwischen dem 512-Bit-Netz des Chips und der Außenwelt. Plan." >}}

## Von der ersten Zeile zum funktionierenden Gerät in acht Tagen, +40 % am zehnten Tag

{{< fig "pcie-timeline.de.svg" "Jeder Schritt auf dem Board gemessen, vom Physical Layer am 27. November zur funktionierenden PCI-Express-Funktion am 4. Dezember, profiliert und umgebaut am 6. Dezember." >}}

Jeder Schritt auf dieser Zeitachse wurde **auf echtem Silizium gemessen,** auf
demselben Board, bevor der nächste begann: **27. Nov.** Physical Layer →
**1. Dez.** Data Link Layer → **2. Dez.** Flusskontrolle → **3. Dez.**
Transaction Layer → **4. Dez.** vollständige PCIe-Funktion → **6. Dez.**
profiliert und umgebaut, **918,9 MB/s.**

## Ein Chip, der sich selbst vermisst

{{< fig "pcie-profile.de.svg" "Die Ingenieursmethode, auf Silizium: die echte Grenze finden, messen, was nicht hilft, die Grenze beseitigen und neu messen. Testdesign-Werte. Patentprüfung läuft." >}}

1. **Ein PCIe-Core, der sich selbst vermisst.** Das Testdesign hat einen
   eingebauten Profiler für die Transaktions-Pipeline. Bei jeder Übergabe
   zwischen den Blöcken der Pipeline zählt er auf Silizium, wie oft Daten
   flossen, warteten oder ausblieben, und er misst, wie lange ein Lesezugriff
   unterwegs ist. **Er läuft bei voller Geschwindigkeit, während weiterhin jedes
   Datenwort geprüft wird.** Die Grenzen des Designs werden auf dem Chip
   gemessen, nicht in der Simulation geraten: **Das erste Profil widerlegte zwei
   plausible Annahmen, dass mehr Puffer und ein schnellerer Completer helfen
   würden, und zeigte auf die echte Grenze.** *Auf Silizium, 5. Dezember 2026.*
   Patentprüfung läuft.
2. **Empfangsseite aus der Messung neu gebaut: +40 %.** Die Empfangsseite
   bedient die Anfragen und die Antworten der Geräteseite jetzt nebeneinander
   und hält dabei jede Reihenfolgeregel von PCI Express ein. *Auf Silizium,
   gleiches Board, gleicher Test:* **Der Durchsatz stieg von 656,6 auf
   918,9 MB/s; die mittlere Lesezeit wurde um 41 % kürzer (566 → 336 Takte); in
   zehn Minuten wurden 137,9 Milliarden Wörter mit 0 falschen geprüft.**
   *6. Dezember 2026.* Patentprüfung läuft.
3. **Siliziumfläche durch Messung entschieden.** Jeder Puffer des Transaction
   Layer wurde verdoppelt und der Durchsatz auf Silizium Puffer für Puffer
   gemessen: **38 Messpunkte, jedes Datenwort geprüft. Verdoppeln brachte
   nichts (639 gegenüber 656,6 MB/s), also bleiben die kleineren Puffer.** Die
   Entscheidung spart Blockspeicher auf dem Chip und damit Fläche und Leistung.
   Dieselbe Messung zeigt den einen Puffer, der größer vielleicht noch etwas
   bringt, und der wird als Nächstes gemessen. *Auf Silizium, 5. Dezember 2026.*
   Patentprüfung läuft.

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

{{< fig "pcie-survive.de.svg" "Sechs Zuverlässigkeitsfunktionen, jede mit ihrem Ergebnis auf Silizium. Patentprüfung läuft." >}}

4. **Konfiguration, die sich selbst heilt.** Alles, was Software in die
   Konfiguration des Geräts schreibt, seine Adresse auf dem Bus, seine
   Command-Bits, seine Interrupt-Einstellungen und seinen Fehlerstatus, ist
   geschützt und wird fortlaufend geprüft. **Ein gekipptes Bit wird im nächsten
   Takt korrigiert und ist von außen nie sichtbar.** Bei zwei gekippten Bits
   antwortet das Gerät nicht unter einer falschen Adresse: Es geht in einen
   sicheren Zustand, den die Software erkennt. *Auf Silizium: 2 von 2
   injizierten Einzelstörungen geheilt; eine Doppelstörung brachte das Gerät in
   seinen sicheren Zustand.* Patentprüfung läuft.
5. **Ein Gerät, das ohne Neustart neu eingerichtet wird.** Als die Konfiguration
   nicht geheilt werden konnte, sah der Test-Host "unsupported request", ließ
   die laufenden Anfragen zu Ende gehen, enumerierte das Gerät neu und nahm den
   Verkehr wieder auf. *Auf Silizium: Der Verkehr kam mit 0 falschen Wörtern
   zurück (52,4 Millionen Wörter nach dem Ereignis in einem Lauf geprüft).* Das
   sollte ein gut geschriebener Treiber tun; **Hercoss macht die Geräteseite
   davon sicher: Das Gerät wird nie unter einer falschen Adresse gefunden.**
   Patentprüfung läuft.
6. **Ein Completer, der für eine hängende Anwendung antwortet.** Normalerweise
   wird ein Lesezugriff, den die Anwendung hinter dem Port nie beantwortet, am
   anderen Ende nach Dutzenden Millisekunden zum Timeout und dann zur Sache der
   Software. **PCIE_G5 beantwortet ihn selbst nach einer festen Zeit mit einem
   sauberen Fehler und verwirft die späten Daten.** *Auf Silizium: genau eine
   Fehler-Completion pro injiziertem Hänger gesendet und gesehen.*
   Patentprüfung läuft.
7. **Poison statt Schweigen.** Erkennt der eigene Speicher des Geräts beim
   Beantworten eines Lesezugriffs ein fehlerhaftes Byte, wird die Antwort als
   "vergiftet" markiert gesendet, damit der Empfänger weiß, dass die Daten
   schlecht sind. **Falsche Daten werden nie als gut ausgeliefert.** *Auf
   Silizium: 1 injizierter Speicherfehler, 1 vergiftete Antwort, gesendet und
   erkannt.* Patentprüfung läuft.
8. **Flusskontroll-Zähler, die sich selbst reparieren.** Die Zähler werden im
   laufenden Betrieb gegeneinander geprüft, und jetzt repariert die Prüfung sie
   auch. *Auf Silizium, mit der schlimmsten Bitstörung in einem Zähler:* **mit
   der Reparatur schlug eine Prüfung fehl, eine Reparatur wurde ausgeführt und
   der Verkehr lief weiter; ohne sie stoppte diese Verkehrsklasse für immer,
   und nichts im Standard meldete es.** In 600 Sekunden vollem Verkehr wurden
   214.575 Prüfungen bestanden. Patentprüfung läuft.
9. **Completions, die nie warten.** Bevor er einen Lesezugriff sendet, stellt
   der Requester sicher, dass die Antwort Platz haben wird. So müssen die
   Antworten nie auf die Erlaubnis des anderen Endes warten und können nie ohne
   Platz bleiben. *Auf Silizium:* **Die Takte, in denen Antworten auf Credits
   warteten, fielen im selben Test von 219 Millionen auf 43.092.** Der Durchsatz
   stieg, und in zehn Minuten ging keine Antwort verloren, wurde verworfen oder
   kam zu spät. Patentprüfung läuft.

Jede Zuverlässigkeitsfunktion wurde auch umgekehrt geprüft: **Die Tests liefen
gegen eine absichtlich kaputte Kopie der Funktion und mussten fehlschlagen.**
Und **ein in der Simulation gefundener Deadlock hat das Silizium nie erreicht.**

## Zehn Minuten, 137,9 Milliarden Wörter, null falsch

{{< fig "pcie-enum.de.svg" "Auf Silizium: Ein Test-Host im FPGA findet, konfiguriert und nutzt die PCIE_G5-Funktion über den echten x4-Link, wie es der Treiber eines Computers täte." >}}

Board: Trenz TE0950 mit einem AMD Versal xcve2302. Vier Lanes mit
16,0000 Gbit/s, die Transceiver im internen Loopback, der Core spricht also mit
sich selbst. Ein Test-Host im FPGA tut, was der Treiber eines Computers tut:
**Er findet das Gerät, bemisst und platziert sein Speicherfenster, durchläuft
die Capability-Liste, vergleicht gemeldete Geschwindigkeit und Breite (x4,
16 GT/s) mit dem echten Link, programmiert den MSI-Interrupt und schreibt und
liest dann den Speicher des Geräts ohne Ende, wobei er jedes Wort prüft.**

{{< fig "pcie-endure.de.svg" "Der Zehn-Minuten-Lauf der vollständigen PCIe-Funktion auf Silizium, neueste Version, 6. Dezember 2026." >}}

**Zehn-Minuten-Lauf, 6. Dezember 2026, neueste Version. Alle Werte auf
Silizium:**

- **137.857.622.131 Wörter zu 32 Bit geschrieben, zurückgelesen und geprüft:
  0 falsch.**
- 8.376.159.019 Schreib- und 2.106.709.136 Lesezugriffe, **jeder Lesezugriff
  richtig beantwortet.**
- **2.111.789 MSI-Interrupts gesendet und geprüft, 0 falsch.**
- Keine Fehlerantwort, kein Timeout, keine verlorene Antwort.
- 214.575 Prüfungen der Flusskontroll-Zähler bestanden.
- **Bitfehlerrate unter 7,81 × 10⁻¹⁴** (95 % Konfidenz).

Derselbe Lauf am 4. Dezember, vor dem Umbau, prüfte 98,5 Milliarden Wörter,
ebenfalls mit 0 falschen.

**Selbsttest mit injizierten Fehlern, jeder genau einmal gesehen:** 1 fehlerhaftes
Speicherbyte → 1 vergiftete Antwort; 1 hängender Lesezugriff → 1 saubere
Fehlerantwort vom Watchdog; 2 einfache Konfigurationsstörungen → 2 geheilt;
1 doppelte Konfigurationsstörung → sicherer Zustand → der Host richtete das
Gerät neu ein → Verkehr weiter mit 0 falschen Wörtern.

## Durchsatz, mit seinem Kontext

{{< fig "pcie-thru.de.svg" "Vom Test-Host auf Silizium geschriebene, zurückgelesene und geprüfte Daten, 4. bis 6. Dezember 2026. Ein Testdesign-Wert, nicht die Link-Rate: siehe Text." >}}

| Wann | MB/s | Was sich änderte |
|---|---|---|
| 4. Dez. | 262 | Erster vollständiger Stack |
| 4. Dez. | 624 | Am selben Tag |
| 4. Dez. | 656,6 | Antworten warten nie auf Credits |
| 6. Dez. | **918,9** | **Empfangsseite aus dem Silizium-Profil neu gebaut** |

**Das ist 3,5× in zwei Tagen, jeder Schritt auf dem Board gemessen.**

Das ist **nicht die Link-Rate des Cores.** Der Wert zählt jedes Wort einmal,
obwohl es den Link zweimal überquert (geschrieben, dann zurückgelesen); jedes
Wort wird geprüft; und das Testdesign läuft mit Gen4-Geschwindigkeit auf vier
Lanes mit einem absichtlich einfachen Test-Host. **Auf demselben Board trug der
Link selbst 55,4 Gbit/s geprüfte Nutzdaten.**

**Wie die 40 % gefunden wurden:** Der Profiler zeigte eine Stufe der
Empfangsseite zu etwa 92 % der Zeit belegt, während alles um sie herum wartete.
Eine lange Lesezeit (8 µs in einer Messung) war das sichtbare Symptom. **Nach
dem Umbau dauert ein Lesezugriff unter Volllast im Mittel 2,7 µs.**

**Auch die nächsten Grenzen sind gemessen:** ein Puffer, der größer noch einen
Test wert ist, die Anfrageannahme der Geräteseite und der Test-Host selbst.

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
    Hercoss-Ports, außerhalb des Standards. Patentprüfung läuft.
11. **Zwei Schutzschichten, gegeneinander gemessen.** Die Wiederholung des
    Standards funktioniert auf Silizium. Mit der Hercoss-Reparatur darunter
    verursachen dieselben Fehler überhaupt keine Wiederholung. Patentprüfung
    läuft.
12. **Eine Lane, die sich selbst repariert.** Zwei Arten von Empfängerstörungen,
    die normalerweise den ganzen Link zum Neutraining zwingen, repariert die Lane
    selbst. *Auf Silizium: etwa 4 und 7 µs Ausfall nur auf dieser Lane, und der
    Link verließ nie den Datenmodus.* Patentprüfung läuft.
13. **Ein Link, der eine tote Lane überlebt.** Eine von vier Lanes unter Verkehr
    abgeschaltet: Der Link kam nach 25 ms auf zwei Lanes zurück, ohne das
    Link-Training neu zu starten. *Auf Silizium.* Patentprüfung läuft.
14. **Ein Takt von 2,5 bis 32 GT/s; Equalization, die zu jedem Transceiver
    passt; Lanes, die sich selbst wieder ausrichten.** *In der Simulation.*
    Patentprüfung läuft.
15. **COTS und strahlungsgehärtet aus einer Quelle.** Die Härtungsfunktionen
    sind Schalter im selben Code, kein zweites Design.

*Geplant, noch nicht geschrieben:* eine beschädigte Lane ohne jede
Unterbrechung stilllegen, Zustandsüberwachung pro Lane und Lesezugriffe, die
der Core selbst wiederholt, wenn eine Antwort verloren geht.

{{< fig "pcie-upset.de.svg" "Die Absicht, nebeneinander. Links: Eine Standardverbindung stoppt auf allen Lanes. Rechts: PCIE_G5 repariert die getroffene Lane lokal, während die anderen weiterlaufen, wie auf Silizium gemessen. Konzept, nicht maßstabsgetreu." >}}

### Erstes Silizium, 27. November: eine Stunde, null Fehler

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

{{< fig "pcie-t16.de.svg" "Der gesamte Physical Layer mit Link-Training und Equalization bei 16 Lanes auf dem AMD Versal xcve2302-1LP, out-of-context." >}}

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

{{< fig "pcie-status.de.svg" "Jeder Teil von PCIE_G5 und sein Stand am 6. Dez. 2026, mit der Art des Belegs für jeden." >}}

| Teil | Stand am 6. Dez. 2026 | Beleg |
|---|---|---|
| Physical Layer 8 / 16 / 32 GT/s, 1–16 Lanes | Geschrieben | **Auf Silizium** mit 4 × 16 Gbit/s; alle Raten und Breiten in der Simulation |
| Physical Layer 2,5 / 5 GT/s; Geschwindigkeitsaushandlung; Equalization | Geschrieben | In der Simulation |
| Link-Training (baut sich selbst auf, Breite, Recovery) | Geschrieben | **Auf Silizium** |
| Data Link Layer: Framing, Prüfsumme, Quittung, Wiederholung, Flusskontrolle | Geschrieben | **Auf Silizium**: eine Stunde, 170 Milliarden Pakete, keines verloren oder wiederholt |
| Reparatur einer Lane ohne Wiederholung (Hercoss-Modus) | Geschrieben | **Auf Silizium** |
| Transaction Layer: echte Paket-Header, Empfangspuffer pro Verkehrsklasse, Reihenfolgeregeln, End-to-End-Prüfsumme (ECRC) | Geschrieben | **Auf Silizium**: 9,27 Milliarden Pakete in 600 s, alle in Reihenfolge; 9,23 Milliarden mit End-to-End-Prüfsumme, keines falsch |
| Selbstreparierende Flusskontroll-Zähler (Hercoss) | Geschrieben | **Auf Silizium** |
| Konfigurationsraum mit Capability-Liste (Power-Management, MSI, PCI Express) und selbstheilenden Registern | Geschrieben | **Auf Silizium** |
| Completer (beantwortet Lese- und Schreibzugriffe für die Anwendung, Watchdog, Poison) | Geschrieben | **Auf Silizium** |
| Requester (sendet Lese- und Schreibzugriffe, prüft jede Antwort, wartet nie auf Completion-Credits) | Geschrieben | **Auf Silizium** |
| MSI-Interrupts | Geschrieben | **Auf Silizium**: 2.111.789 Umläufe in 600 s, keiner falsch |
| Pipeline-Profiler und Puffer-Sweep (Testdesign) | Geschrieben | **Auf Silizium** |
| Empfangsseite bedient Anfragen und Antworten nebeneinander | Geschrieben | **Auf Silizium**: +40 % Durchsatz |
| Verifikation | 214 automatisierte Simulationsläufe | Alle bestanden |
| Weitere Funktionen, 64-Bit-Adressraum, erweiterte Fehlermeldung, MSI-X | Nicht begonnen | |
| Test gegen ein kommerzielles PCIe-Gerät | Späterer Meilenstein | Braucht ein anderes Board |

**Umfang und Tempo:** Begonnen am 27. November 2026. Am 6. Dezember: etwa
11.400 Zeilen VHDL-2008 in 47 Designdateien, etwa 9.300 Zeilen Testbenches,
etwa 3.300 Zeilen On-Board-Testdesign und ein Testprogramm mit 1.700 Zeilen
für den Prozessor des Boards. **214 automatisierte Simulationsläufe, alle
bestanden.** Sie decken 1 bis 16 Lanes und alle fünf Raten ab und injizieren
Fehler in jede Schicht: Bitfehler und verlorene Wörter auf der Leitung;
Störungen in Zählern, Buchführung und Konfigurationsregistern; eine hängende
Anwendung; fehlerhaften Speicher.

## Timing

{{< fig "pcie-timing.de.svg" "FPGA-Timing des Physical Layer auf dem AMD Versal xcve2302-1LP, out-of-context. In dieser Architektur braucht Gen5 etwa 246 MHz, Gen4 etwa 123 MHz." >}}

Auf dem AMD Versal xcve2302-1LP; **Gen5 braucht in dieser Architektur etwa
246 MHz.**

- **Physical Layer:** 4 Lanes mit 265 MHz, **16 Lanes mit 250 MHz.**
- **Data Link Layer:** 4 Lanes mit 261 MHz, **16 Lanes mit 255 MHz.**
- **Transaction Layer,** Senden und Empfangen mit End-to-End-Prüfsumme: beide
  über 250 MHz.
- **Requester mit seiner Antwortreservierung:** 250,5 MHz.
- **Empfangsseite nach dem Umbau,** mit End-to-End-Prüfsumme und den Puffern
  des Produkts: **250,9 MHz.**

## Ehrliche Grenzen

- **Auf Silizium bisher: 4 Lanes mit 16 Gbit/s, der Core gegen sich selbst**
  über den internen Loopback der Transceiver. Kein Steckverbinder, kein Kabel,
  kein Gerät eines anderen Herstellers. Beide Enden jedes Tests sind PCIE_G5.
- **Ausgelegt für PCI Express Gen1 bis Gen5; Kompatibilitätstests mit
  kommerziellen Geräten sind ein späterer Meilenstein.** Zwischen zwei
  PCIE_G5-Ports ist es bewiesen.
- **Eine Funktion, ein Speicherfenster mit 32-Bit-Adressen, ein MSI-Vektor,**
  noch kein MSI-X und keine erweiterte Fehlermeldung.
- **Der Durchsatz auf dem Board ist der eines Testdesigns,** nicht die Rate des
  Produkts. **Gen5 und 16 Lanes sind nur in der Simulation und im Timing
  bewiesen.** Das heute verfügbare Board ist auf vier Lanes mit
  Gen4-Geschwindigkeit begrenzt.
- **Auf Silizium wurden alle Fehler vom Testdesign injiziert;** ein
  Strahlungstest wurde nicht gemacht.
- **Start mit 2,5 GT/s, Geschwindigkeitswechsel und Equalization: nur in der
  Simulation.**
- **Die reinen Hercoss-Funktionen** (Reparatur einer Lane, die Zählerprüfung)
  arbeiten zwischen Hercoss-Ports und sind gegenüber anderen Geräten
  abgeschaltet.
- **Retimer** im Pfad werden noch nicht unterstützt.

## Roadmap

1. **Erledigt, 27.–30. Nov. 2026:** Physical Layer auf Silizium, vollständig in
   der Simulation (alle fünf Raten), Timing bei 16 Lanes geschlossen.
2. **Erledigt, 30. Nov. – 2. Dez. 2026:** Data Link Layer auf Silizium:
   Reparatur einer Lane, Wiederholung, Flusskontrolle, Zählerprüfung.
3. **Erledigt, 2.–4. Dez. 2026:** Transaction Layer auf Silizium: echte Pakete,
   Reihenfolge, End-to-End-Prüfsumme, selbstreparierende Zähler,
   Konfigurationsraum mit Capability-Liste und selbstheilenden Registern,
   Requester, Completer, MSI. **Eine funktionierende PCIe-Funktion,
   98,5 Milliarden Wörter fehlerfrei geprüft.**
4. **Erledigt, 5.–6. Dez. 2026:** die Pipeline auf Silizium profiliert, Fläche
   durch Messung festgelegt, die Empfangsseite neu gebaut: **+40 %.**
5. **Als Nächstes:** Serienhärtung des Sendepfads, die Anfrageannahme der
   Geräteseite, Leistung (ungenutzte Logik abschalten und Energie pro Byte auf
   dem Board messen) und Lesezugriffe, die der Core selbst wiederholt, wenn eine
   Antwort verloren geht.
6. **Transaction Layer auf dem 512-Bit-Netz des Chips
   ([NOC_512](/de/projects/noc-512/));** Root Complex und Endpoint in einem
   Core; 64-Bit-Adressierung, MSI-X, erweiterte Fehlermeldung.
7. **Weitere Strahlungsfunktionen:** eine beschädigte Lane stilllegen, ohne den
   Link zu verlieren, Zustandsüberwachung pro Lane, schnelles Neuverbinden nach
   einer Störung.
8. **PCI-SIG-Mitgliedschaft und Spezifikation;** Tests gegen kommerzielle Geräte
   auf einem Board mit PCIe-Steckverbinder.
9. **Gen5 und 16 Lanes auf einem größeren FPGA-Board,** dann Silizium des
   [Exxo A1](/de/projects/hercoss-exxo-a1/).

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
