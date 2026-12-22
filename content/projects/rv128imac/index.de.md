---
build:
  publishResources: false
title: "RV128IMAC — der Kern des Exxo A1: selbstheilender Speicher, Gleitkomma und Isolation"
layout: rv128
weight: 2
estado: "23. Dez. 2026: selbstheilender Speicher auf beiden Kernen und 100 MHz, in Simulation und Timing-Abschluss verifiziert, 48 / 48 gepflanzte Designfehler gefunden, 0 Zyklen verloren; Silizium als Nächstes · Auf Silizium seit 15. Dez. 2026: Speicherschutz zwischen Threads und Betriebssystemen auf Silizium, 35 / 35 Prüfungen, Linux 20 / 20 · 13. Dez.: eine Gleitkomma-Einheit für beide Hardware-Threads · 75 MHz seit 9. Dez. · 128-Bit-RISC-V mit IEEE-754 einfacher und doppelter Genauigkeit, 140 / 140 Programme · Prozessorkern des HERCOSS Exxo A1"
seotitle: "RV128IMAC — 128-Bit-RISC-V-Kern mit IEEE-754-Gleitkomma, auf Silizium — Hercoss"
summary: "Ein 128-Bit-RISC-V-Prozessor, der seinen eigenen Speicher repariert: seit dem 23. Dezember 2026 sind Caches, Adressübersetzung und alle Register beider Kerne gegen gekippte Bits geschützt, in der Simulation verifiziert, der Siliziumlauf folgt als Nächstes. Er führt Linux aus, spricht mit einem Befehl über CPUs hinweg und rechnet in IEEE-754-Gleitkomma, auf Silizium bewiesen. Der Hercoss RV128IMAC ist der Prozessor des HERCOSS Exxo A1: 128- und 64-Bit-RISC-V in einem Kern, Linux 6.6, ein CPU-übergreifender Aufruf in 1,35 µs und Hardware-SHA-3 mit bis zu 129 MB/s aus einem Linux-Prozess ohne Treiber. Am 7. Dezember 2026 bestand seine neue Gleitkomma-Einheit für einfache und doppelte Genauigkeit 140 von 140 Testprogrammen auf dem FPGA-Prototyp, nachdem mehr als 66 Millionen IEEE-754-Testvektoren Bit für Bit mit der Referenz übereinstimmten."
datos:
  - "Selbstheilender Speicher auf beiden Kernen (23. Dez., Simulation): 48 / 48 gepflanzte Designfehler gefunden"
  - "100 MHz im Timing-Abschluss mit allem Schutz (23. Dez.); 75 MHz auf Silizium"
  - "Speicherschutz pro Thread auf Silizium (15. Dez.): 35 / 35, Linux 20 / 20"
  - "Eine FPU für beide Hardware-Threads, auf Silizium (13. Dez.)"
  - "75 MHz Prototyp-Takt seit 9. Dez., ≈ +17 % Leistung"
  - "128- und 64-Bit-RISC-V in einem Kern"
  - "IEEE-754 F + D auf Silizium: 140 / 140"
  - "66 Mio.+ IEEE-Vektoren bitgenau"
  - "CPU-zu-CPU-Aufruf in 1,35 µs"
  - "SHA-3 bis 129 MB/s, ohne Treiber"
  - "Linux 6.6 SMP"
  - "17-Stationen-Ring, 36 Threads auf Silizium"
  - "1,89–1,92 CoreMark/MHz"
---

{{< stats >}}
{{< stat "48 / 48" "absichtlich in den neuen Speicherschutz gepflanzte Designfehler, alle von den Tests gefunden (23. Dez., Simulation)" >}}
{{< stat "100 MHz" "Timing auf dem Prototyp geschlossen, mit zwei Kernen, Gleitkomma und allem Schutz, zuvor 75 MHz; Siliziumlauf als Nächstes (23. Dez.)" >}}
{{< stat "0" "Taktzyklen verloren: Programme brauchen mit dem neuen Schutz exakt gleich viele Zyklen (23. Dez., Simulation)" >}}
{{< stat "35 / 35" "Speicherschutz-Prüfungen bestehen auf Silizium; Linux startet 20 / 20, jeder Thread in seinem eigenen Speicher abgeschottet (15. Dez.)" >}}
{{< stat "+25 %" "mehr Takt in drei Tagen: der Prototyp ging am 9. Dezember von 60 auf 75 MHz, Gleitkomma inklusive, 140 / 140 Programme" >}}
{{< stat "140 / 140" "Testprogramme auf Silizium bestanden, mit der neuen FPU für einfache und doppelte Genauigkeit (7. Dez. 2026)" >}}
{{< stat "66 Mio.+" "IEEE-754-Testvektoren, jedes Ergebnis und jedes Ausnahme-Flag bitgenau wie die Referenz" >}}
{{< stat "1,35 µs" "ein Linux-Programm ruft eine Funktion auf einer anderen CPU auf, etwa 5× schneller als ein leerer Systemaufruf" >}}
{{< stat "129 MB/s" "Hardware-SHA3-256 aus einem normalen Linux-Prozess, ohne Treiber" >}}
{{< /stats >}}

{{< aviso "Ergebnisse, keine Methoden" >}}
Diese Seite zeigt, was der Kern erreicht und warum es zählt, nicht wie er
intern funktioniert. Jedes Ergebnis nennt, wo es bewiesen wurde: in der
Simulation, im Timing-Abschluss oder auf Silizium.
{{< /aviso >}}

## Neu am 23. Dezember: ein Prozessor, der seinen eigenen Speicher repariert, mit 100 MHz {#selfheal}

**Der HERCOSS-Prozessor schützt jetzt seinen eigenen Speicher gegen gekippte
Bits und ist dabei schneller geworden.** Jede Speicherstruktur im Prozessor, die
Programmzustand hält, wird jetzt geprüft, und die meisten Fehler werden sofort
repariert, ohne dass die Software es merkt.

{{< fig "rv-heal23.de.svg" "Gekippte Bits in Caches, Übersetzungspuffern und Registern, und was der Prozessor jeweils tut. In der Simulation verifiziert. Darstellung des Ergebnisses, nicht der Methode." >}}

| Struktur | Schutz | Was bei einem gekippten Bit passiert |
|---|---|---|
| Befehls-Cache | Fehlererkennung | Neu geladen, unsichtbar für die Software |
| Daten-Cache | Korrigiert Einzelfehler, erkennt Doppelfehler | An Ort und Stelle korrigiert, unsichtbar; ein Scrubber im Hintergrund beseitigt Fehler, bevor sie sich ansammeln |
| Puffer für Adressübersetzung und Speicherschutz | Fehlererkennung, auch benachbarte Doppelkipper | Fehlerhafter Eintrag verworfen und neu aufgebaut, unsichtbar |
| Ganzzahl- und Gleitkomma-Register, beide Kerne, 64- und 128-Bit-Modus | Korrigiert Einzelfehler, erkennt Doppelfehler | Register repariert, Befehl wiederholt, unsichtbar |

**Warum es zählt:** im Orbit, im Auto oder im Rechenzentrum kann ein einziges
gekipptes Bit aus einem korrekten Programm eine falsche Antwort machen, die
niemand bemerkt. Dieser Prozessor ist dafür gebaut, es zu reparieren oder
anzuhalten und es zu melden.

### Nie stillschweigend benutzt

{{< fig "rv-errpath23.de.svg" "Die meisten Fehler werden sofort repariert; ein nicht korrigierbarer stoppt den Befehl präzise, und jedes Ereignis wird im RISC-V-Standardformat protokolliert." >}}

- **Nicht korrigierbare Fehler werden nie stillschweigend benutzt.** Der
  betroffene Befehl stoppt mit einer präzisen Hardwarefehler-Ausnahme, sodass
  das Betriebssystem den Schaden begrenzen kann.
- **Jedes Ereignis wird protokolliert,** in einer Fehlerbank nach dem offenen
  RISC-V-Standard für Fehlermeldungen (RERI), sodass Standard-Systemsoftware sie
  lesen kann.
- **Der Chip kann sich selbst testen:** mit einem eingebauten Fehlerinjektor
  prüft er seinen eigenen Schutz im Feld.

### Ein Drittel mehr Takt, null verlorene Zyklen

{{< fig "rv-clock23.de.svg" "Der Prototyp-Takt von 60 auf 100 MHz, und dieselben Programme in gleich vielen Taktzyklen mit dem neuen Schutz. Die 100 MHz sind ein Timing-Ergebnis; der Siliziumlauf folgt als Nächstes." >}}

Der Prozessor, mit zwei Kernen, Caches, Gleitkomma und allem genannten Schutz,
**schließt das Timing in unserer Prototyp-Implementierung jetzt bei 100 MHz,
zuvor 75 MHz.** Und der Schutz kostet keine Geschwindigkeit: die 20
Referenzprogramme, die Mehrkern-Tests und die Speicherschutz-Tests brauchen
vorher und nachher **exakt gleich viele Taktzyklen.**

### 48 Fehler gepflanzt, 48 gefunden

{{< fig "rv-bugs23.de.svg" "Achtundvierzig Designfehler wurden absichtlich in die Schutzlogik gepflanzt; die Tests haben alle gefunden." >}}

Jede geschützte Struktur wird getestet, indem echte Bits gekippt werden, während
der Prozessor Programme ausführt, Befehl für Befehl gegen ein Referenzmodell,
auf beiden Kernen, mit und ohne Gleitkomma, im 64- und 128-Bit-Modus.

### Was bewiesen ist, und wo

{{< fig "rv-status23.de.svg" "Stand am 23. Dezember 2026 und die nächsten drei Schritte." >}}

- **Auf Silizium im eigenen Labor, mit eigenen Methoden:** der Prozessor bei
  75 MHz, mit Speicherschutz (PMP) und Gleitkomma auf beiden Kernen.
- **In der Simulation und im Timing-Abschluss:** alles Neue in diesem Abschnitt.
- **Noch nicht auf Silizium:** der neue Fehlerschutz und der Schritt auf
  100 MHz. **Dieser Laborlauf ist der nächste Meilenstein.** Ein Strahlungstest
  wird nicht behauptet.
- **Was es heute kostet:** der Registerschutz fügt der Logik des Prozessors etwa
  **4 %** hinzu; eine Optimierung, die das senken soll, ist in Validierung. Der
  Schritt bei den Übersetzungspuffern machte den Prozessor etwas kleiner, nicht
  größer.

**Als Nächstes:** der geschützte Prozessor auf Silizium; dann Busfehler,
Watchdogs und Fehlerbehandlung in Firmware und Linux; danach zwei Linux-Systeme
nebeneinander auf einem Chip, isoliert und fehlersicher.

## Neu am 15. Dezember: jeder Thread in seinem eigenen Speicher abgeschottet, auf Silizium {#memprot}

**Zwei Betriebssysteme können sich jetzt einen RV128IMACFD-Kern teilen, ohne
den Speicher des anderen berühren zu können, auf Silizium.** Jeder
Hardware-Thread erhält 16 eigene geschützte Speicherbereiche. Alle 35
Schutzprüfungen bestehen, und Linux startet 20 von 20 Mal auf zwei Threads mit
aktivem Schutz. Die Standard-RISC-V-Linux-Firmware erkennt ihn unverändert.

{{< fig "rv-memprot15.de.svg" "Speicherschutz zwischen den beiden Hardware-Threads eines Kerns, auf Silizium am 15. Dezember 2026. Darstellung des Ergebnisses, nicht der Methode." >}}

- **Warum es zählt:** ein Satellit kann seine Flugsoftware und eine
  Nutzlastanwendung, ein Fahrzeug seine Sicherheitsfunktionen und sein
  Infotainment auf einem Kern betreiben, jedes in seinem eigenen Speicher
  abgeschottet. Ein Fehler oder Angriff im einen erreicht das andere nicht.
- **Isolation ohne Geschwindigkeitsverlust:** der Schutz kostet **2,5 % mehr
  Fläche, der Takt bleibt bei 75 MHz.**
- **Standard, nicht exotisch:** die vorhandene RISC-V-Linux-Firmware nutzt ihn,
  wie er ist; keine spezielle Software nötig.
- **Am selben Tag begonnen: selbstheilende Speicher.** Das erste Ergebnis kam am
  [23. Dezember](#selfheal), in der Simulation verifiziert.

## Der Kern auf einen Blick {#glance}

{{< fig "rv-glance15.de.svg" "Ein RV128IMACFD-Kern und der HERCOSS-Ring. Alles im schattierten Kasten läuft heute auf Silizium." >}}

Der Ring verbindet den Kern mit Beschleunigern und anderen CPUs ohne
Software-Schicht dazwischen. Alle Zahlen unten stammen vom FPGA-Prototyp des
Exxo A1 im eigenen Labor; sie sind **nicht der Takt des finalen Chips.**

{{< fig "rv-numbers15.de.svg" "Kennzahlen des RV128IMACFD, auf dem FPGA-Prototyp gemessen." >}}

| Bereich | Ergebnis | Was es bedeutet |
|---|---|---|
| Speicherschutz | **16 Bereiche pro Thread; 35 / 35 Prüfungen; Linux 20 / 20** | Jeder Thread oder jedes Betriebssystem in seinem eigenen Speicher abgeschottet |
| Kosten des Speicherschutzes | **+2,5 % Fläche, gleiche 75 MHz** | Isolation ohne Taktverlust |
| Gleitkomma auf beiden Threads | **7 / 7 Zwei-Thread-Tests, 140 / 140 Programme** | Beide Threads rechnen gleichzeitig in Gleitkomma auf einer geteilten Einheit |
| Kosten einer geteilten FPU | **+0,7 % Fläche, gleiche 75 MHz** | Ein zweiter Thread erhält Gleitkomma fast ohne Fläche |
| FPU-Größe | 11.908 LUT, 8 DSP | Eine vollständige F + D-Einheit |
| FPU-Takt allein | **113 MHz** | Bereit für höhere Chip-Takte als die des Prototyps |
| Division und Quadratwurzel | 3 bis 33 Takte, 0 DSP | Endet früh bei exakten Ergebnissen: schneller und sparsamer |
| Fused Multiply-Add | 7 Takte, ein Ergebnis pro Takt | Voller Durchsatz für f32 und f64 |
| Taktreserve der CPU | 91 → 113 MHz allein | Eine tiefere Pipeline hob die eigene Grenze der CPU um etwa 24 % |
| Gesparte Fläche durch Ring-Kreditleihe | 6.160 LUT | Gleiche Geschwindigkeit, etwa 5 % des Prototyps |

## Neu am 13. Dezember: eine FPU, zwei Threads, auf Silizium {#fpushare}

**Beide Hardware-Threads eines RV128IMACFD-Kerns rechnen jetzt gleichzeitig in
Gleitkomma, auf einer einzigen geteilten Einheit, auf Silizium.** Alle 140
Testprogramme und 7 von 7 eigenen Zwei-Thread-Tests bestehen bei 75 MHz. Der
zweite Thread bekommt volle IEEE-754-Genauigkeit, einfach und doppelt, für
**1.085 LUT mehr, 0,7 % des FPGA,** und ohne Taktverlust.

{{< fig "rv-fpushare.de.svg" "Eine Gleitkomma-Einheit bedient beide Hardware-Threads eines Kerns, am 13. Dezember 2026 auf Silizium gemessen." >}}

- **Warum das zählt:** Mehrkern-Linux bekommt Gleitkomma auf jedem Thread für
  die Fläche einer Einheit. Fläche ist Siliziumkosten und Ruheleistung, im Orbit
  wie am Boden.
- **Jede Operation trägt eine Marke,** sodass eine unterbrochene Operation nie
  mit der nächsten verwechselt wird; dieselben Marken lassen eine Einheit zwei
  Threads bedienen. Mehrere Operationen gleichzeitig unterwegs ist der nächste
  Schritt.
- **Gleitkomma, das nichts kostet, wenn es nicht gebraucht wird:** die Einheit
  lässt sich abschalten, wenn kein Programm sie braucht, sie wacht in einem
  Schritt auf, den das Betriebssystem ohnehin macht, und reine
  Ganzzahlprogramme schalten sie nie ein.

## Wohin es geht: ein High-End-Prozessorsystem {#next}

**Die nächste Stufe macht aus einem bewiesenen Kern ein vollständiges
High-End-Prozessorsystem:** zwei RV128IMACFD-Kerne arbeiten zugleich, jeder
kann sich in zwei 64-Bit-Threads teilen, voneinander isoliert und gegen
Speicherfehler geschützt.

{{< fig "rv-system.de.svg" "Die nächste Stufe: zwei RV128IMACFD-Kerne, einer mit zwei isolierten Betriebssystemen, der andere als Post-Quanten-Dienst, verbunden nur über den HERCOSS-Ring. In Arbeit." >}}

| Teil des Systems | Rolle |
|---|---|
| Kern 0, Thread A | Linux, allein oder mit Thread B als ein Mehrkern-Linux |
| Kern 0, Thread B | Ein zweites Linux oder ein Echtzeitprogramm, von Thread A abgeschottet |
| Kern 1 | Post-Quanten-Engine: Schlüsselaustausch und Signaturen als Dienst |
| HERCOSS-Ring | **Der einzige Weg zwischen den Kernen:** kein geteilter Speicher, nur Nachrichten |

| Neue Fähigkeit | Warum sie zählt | Bewiesen in |
|---|---|---|
| Speicherschutz zwischen Threads | Zwei Betriebssysteme auf einem Kern können den Speicher des anderen nicht berühren | **Auf Silizium seit 15. Dezember** |
| Fehlerkorrigierende Speicher (Caches, Registerdateien, Adressübersetzung) mit Fehlermeldung | **Ein gekipptes Bit wird korrigiert oder über die Standard-RISC-V-Fehlermeldeschnittstelle gemeldet, nie stillschweigend benutzt:** der Maßstab für Raumfahrt, Automobil und Server | **In Simulation und Timing-Abschluss verifiziert seit 23. Dezember;** Siliziumlauf als Nächstes |
| Linux mit Gleitkomma auf jedem Thread; zwei Linux nebeneinander | Gemischte Lasten auf einem Chip, jede in ihrer geschützten Domäne | Silizium |
| Post-Quanten-Dienst zwischen Kernen | Ein Linux-Programm bekommt quantensichere Schlüssel vom anderen Kern, ohne den eigenen zu verlassen | Silizium, Ende zu Ende gemessen |
| Debug-Port, formaler Beweis des Befehlssatzes, offizielle Konformitäts-Suite | Was Lizenznehmer prüfen, bevor sie einen Kern übernehmen | Simulation und formale Werkzeuge |
| Busfehler, Watchdogs, Fehlerbehandlung in Firmware und Linux | Ein Fehler irgendwo im System wird begrenzt und gemeldet, nicht nur im Prozessor | Als Nächstes, nach dem Siliziumlauf |

### Warum diese Tests so erschöpfend sind

{{< fig "rv-verify.de.svg" "Jede Funktion besteht dieselben drei Beweise, bevor sie zählt: Referenzmodell, gepflanzte Fehler und Silizium." >}}

Jede Funktion wird in der Simulation Befehl für Befehl gegen ein unabhängiges
Referenzmodell geprüft, mit zufälligem Speichertiming und absichtlich
gepflanzten Fehlern. **Eine Funktion gilt erst als verifiziert, wenn jeder
gepflanzte Fehler gefunden wird;** danach bestätigt Silizium sie auf dem
Prototyp-Board. Wo das ganze System größer ist als das Prototyp-FPGA (zwei
vollständige Kerne mit allen Schutzfunktionen), wird es in erschöpfender
Simulation bewiesen und auf dem Board in Teilen gezeigt; das ganze System ist
für den HERCOSS Exxo A1 bemessen. Die Reihenfolge der Roadmap ist fest, und
**Termine werden erst genannt, wenn ein Schritt auf Silizium besteht.**

## Warum HERCOSS so leistungsfähige Kerne baut {#why}

{{< fig "rv-why.de.svg" "Drei Anforderungen, die heute von getrennten Chips kommen, in einer Kernfamilie vereint." >}}

Satelliten, Rechenzentren, Fahrzeuge und sichere Netze brauchen heute drei
Dinge zugleich auf einem Chip: **viele isolierte Software-Domänen, Toleranz
gegen Hardwarefehler und Kryptografie, die Quantencomputer übersteht.** Heute
kommen sie von getrennten Chips oder Zusatzblöcken, jeder mit eigenen Kosten an
Fläche, Leistung, Latenz und Angriffsfläche.

HERCOSS baut alle drei in eine Kernfamilie, verbunden durch einen Ring, der die
Kerne konstruktiv trennt. Das ist die Absicht hinter dem RV128IMACFD und dem
PQ_LSL-Sicherheitsknoten:

- **Leistung, wo sie über eine Mission entscheidet:** ein Prozessor, der Linux
  ausführt, eine andere CPU mit einem Befehl aufruft, in IEEE-754 rechnet und
  Post-Quanten-Arithmetik in Hardware ausführt, bei jedem Schritt auf Silizium
  gemessen.
- **Zuverlässigkeit als Entwurfsregel, nicht als Zusatz:** Fehler werden
  korrigiert oder gemeldet, nie stillschweigend benutzt, von den Speichern bis
  zum Ring.
- **Sicherheit für die ganze Lebensdauer der Hardware:** ein Satellit, der in
  diesem Jahrzehnt startet, muss seine Verbindungen noch schützen, wenn
  Quantencomputer kommen.
- **Souveränität:** jeder Kern ist aus einer leeren Datei geschrieben und im
  Besitz von Hercoss, ohne lizenzierten Prozessor darin.

**Das ist kein herkömmlicher Prozessor.** Er wird mit einem Ziel gebaut: der
schnellste Prozessor zu sein, der von der Erde ins All gehen kann,
strahlungstolerant ausgelegt, und unser Ziel für Post-Quanten-Arbeit ist der
schnellste RISC-V-Kern für Post-Quanten-Kryptografie. Jede Zahl auf dieser
Seite ist gemessen; das Ziel ist, worauf die Messungen hinarbeiten.

## Neu am 10. Dezember: Post-Quanten-Befehle auf Silizium {#lattice}

**RV128IMAC hat jetzt eigene Befehle für Gitterarithmetik, die Mathematik hinter
den neuen Post-Quanten-Standards, und sie laufen auf Silizium.** Sie verarbeiten
mehrere Koeffizienten eines Polynoms in einem Register. Am 10. Dezember 2026
liefen die drei Kernschleifen von ML-KEM **5,1-, 5,4- und 4,9-mal schneller** als mit Standardbefehlen, eine ganze Entkapselung 2,2-mal schneller, mit Ergebnissen gleich dem Standardcode und dem
FIPS-203-Testvektor. Sie kosten etwa 3 % der Logik und keinen Takt, und jeder
braucht gleich lang, egal welche Daten.

{{< fig "rv-lattice.de.svg" "Die drei Kernschleifen von ML-KEM bei 75 MHz, Standard- gegen neue Befehle, im selben Lauf auf Silizium gemessen." >}}

- **ML-KEM-1024-Entkapselung: 153,4 ms → 9,35 ms in vier Tagen, sechzehnmal schneller,** alles auf dem Board gemessen.
- **Pro Takt schlägt er einen herkömmlichen Anwendungskern:** 0,70 Millionen Takte pro Entkapselung gegen 1,21 Millionen bei einem ARM Cortex-A72 mit
  demselben einfachen C-Code. Der A72 ist auf dem Prototyp-Board trotzdem früher
  fertig, weil sein Takt dort dreizehnmal höher ist; auf das A1-Silizium
  übertragbar ist die Taktanzahl.
- Die ganze Geschichte steht auf der [PQ_LSL-Seite](/de/projects/pq-lsl/).
- **Als Nächstes:** ein zweiter Befehlssatz für den Rest von ML-KEM
  (Byteformate, Kompression, Rauschabtastung) ist in der Simulation verifiziert,
  der Board-Lauf folgt; ML-DSA-Unterstützung ist entworfen.

{{< fig "rv-pqsteps.de.svg" "Die Post-Quanten-Befehle des Prozessors: auf Silizium, in Simulation, entworfen." >}}

## Neu am 9. Dezember: ein Viertel mehr Takt in drei Tagen {#clock}

**Zwei Tage nachdem Gleitkomma auf Silizium kam, bekam dasselbe System ein
Viertel mehr Takt.** Eine tiefere Pipeline hob die eigene Grenze der CPU um
etwa 24 %, und am 9. Dezember ging der ganze Prototyp, FPU inklusive, **von 60
auf 75 MHz**. Alle **140 Testprogramme** bestehen erneut, und Programme laufen
insgesamt **etwa 17 % schneller**.

{{< fig "rv-clock.de.svg" "7. Dezember gegen 9. Dezember 2026: dasselbe System, Gleitkomma inklusive, auf Silizium im eigenen Labor." >}}

| | 7. Dez. 2026 | 9. Dez. 2026 |
|---|---|---|
| Prototyp-Takt | 60 MHz | **75 MHz** |
| Verbleibende Timing-Reserve | 0,02 ns | **0,50 ns** (plus 1 ns Sicherheitsband) |
| CPU allein, Taktreserve | 91 MHz | **113 MHz** |
| Testprogramme bestanden auf Silizium | 140 / 140 | **140 / 140** |
| Nettoleistung | Basis | **etwa 17 % höher** |
| Belegte Logik | 116.489 LUT | 119.749 LUT (+2,8 %) |

Auch eine Zwei-CPU-Konfiguration mit der SHA-3-Engine schließt das Timing bei
75 MHz.

**Was als Nächstes am Kern kommt:** eine Gleitkomma-Einheit für beide
Hardware-Threads ist in der Verifikation, damit Mehrkern-Linux auf jeder CPU
Gleitkomma bekommt, für die Fläche einer Einheit. Befehle für
Post-Quanten-Arithmetik laufen seit 10. Dezember auf Silizium, und ein **datenunabhängiger
Zeitmodus** für Multiplikation und Division, damit die Dauer einer Operation
nichts über ihre Operanden verrät, wurde am 9. Dezember auf Silizium
validiert. Auf demselben Board sank die ML-KEM-1024-Entkapselung des Kerns in
vier Tagen von 153,4 ms auf **9,35 ms**; die ganze Geschichte steht auf der
[PQ_LSL-Seite](/de/projects/pq-lsl/).

## Neu am 7. Dezember: Gleitkomma, richtig gemacht {#fpu}

**RV128IMAC rechnet jetzt in Gleitkomma: ein 128-Bit-RISC-V-Kern mit einer
IEEE-754-Einheit in Serienqualität, auf Silizium.** Am 7. Dezember 2026
bestand die neue Einheit für einfache (F) und doppelte (D) Genauigkeit **140
von 140 Testprogrammen auf dem FPGA-Prototyp**, nachdem **mehr als 66
Millionen IEEE-754-Testvektoren Bit für Bit mit der Referenz
übereinstimmten.** Integer, Multiplikation/Division, Atomics, komprimierte
Befehle und jetzt F und D: Im 64-Bit-Modus ist das die RV64GC-Klasse, die Basis,
die ein Betriebssystem und echte Anwendungen brauchen.

{{< fig "rv-fpu.de.svg" "Die Gleitkomma-Einheit auf Silizium, 7. Dezember 2026. FPGA-Prototyp des Exxo A1 mit 60 MHz; nicht die Geschwindigkeit des fertigen Chips." >}}

| | Ergebnis | Was es bedeutet |
|---|---|---|
| Gleitkomma auf Silizium | **140 / 140** Testprogramme bestanden | F und D laufen auf echter Hardware, Integer-Seite unberührt |
| IEEE-754-Genauigkeit | **Über 66 Millionen** Testvektoren, bitgenau | Jedes Ergebnis und jedes Ausnahme-Flag stimmt mit der Referenz überein |
| FPU-Größe | **11.908 LUT, 8 DSP** | Volle F + D-Einheit, etwa 8 % des Prototyp-FPGA |
| FPU-Takt allein | **113 MHz** | Bereit für höhere Chip-Takte als die 75 MHz des Prototyps |
| Division und Quadratwurzel | **3 bis 33 Takte, 0 DSP** | Früher fertig bei exakten Ergebnissen: schneller und sparsamer |
| Fused Multiply-Add | **7 Takte, eine pro Takt** | Voller Durchsatz für 32- und 64-Bit-Gleitkommazahlen |
| Prototyp mit FPU, 75 MHz | **119.749 LUT (79,7 %)** | Platz für weitere Beschleuniger |

### Was die FPU leistet

- **Gleitkomma, das nichts kostet, wenn es ungenutzt ist.** Die FPU lässt sich
  abschalten, solange kein Programm sie nutzt. Sie wacht beim normalen
  Erstnutzungsschritt des Betriebssystems auf, das Aufwachen versteckt sich also
  in einem Schritt, der ohnehin stattfindet, und reine Integer-Programme
  schalten sie nie ein.
- **Still beim Warten, schnell bei exakten Werten.** In der FPU schaltet nichts,
  während sie wartet, und der Dividierer stoppt, sobald das Ergebnis exakt ist,
  etwa beim Teilen durch eine Zweierpotenz: weniger Takte und weniger Energie.
- **Ergebnisse durchgehend markiert.** Jede FPU-Operation trägt eine Markierung,
  sodass eine unterbrochene Operation nie mit der nächsten verwechselt werden
  kann. Dieselben Markierungen erlauben künftig, dass eine FPU zwei
  Hardware-Threads bedient oder mehrere Operationen gleichzeitig unterwegs hat.

## Sechs Wochen, jeder Schritt auf dem Prototyp bewiesen

{{< fig "rv-journey23.de.svg" "Vom ersten Silizium zum selbstheilenden Kern. Grün: auf Silizium; blau: in der Simulation verifiziert." >}}

| Datum (2026) | Meilenstein | Beweis |
|---|---|---|
| 23. Dez. | **Selbstheilender Speicher auf beiden Kernen, und 100 MHz** | **In Simulation und Timing-Abschluss verifiziert: 48 / 48 gepflanzte Designfehler gefunden, gleiche Zyklenzahl; Silizium als Nächstes** |
| 15. Dez. | **Speicherschutz zwischen Threads und Betriebssystemen, auf Silizium** | **Alle 35 Schutzprüfungen bestehen; Linux startet 20 / 20 auf zwei Threads; 2,5 % mehr Fläche, gleiche 75 MHz** |
| 13. Dez. | **Eine Gleitkomma-Einheit für beide Hardware-Threads, auf Silizium** | **140 / 140 Programme und 7 / 7 Zwei-Thread-Tests bei 75 MHz; 0,7 % mehr Fläche** |
| 12. Dez. | Multiplikation und Division in konstanter Zeit, wie Kryptografie es verlangt | In der Simulation verifiziert; volle Regression grün, jede Ebene gegen das Referenzmodell |
| 11. Dez. | Zweiter Post-Quanten-Befehlssatz (Byteformate, Kompression, Abtastung) | In der Simulation gegen FIPS 203 verifiziert; Board-Lauf folgt |
| 10. Dez. | **Befehle für Gitterarithmetik auf Silizium** | **ML-KEM-1024-Entkapselung in 9,35 ms, 16× schneller als die erste Messung** |
| 9. Dez. | **Prototyp-Takt von 60 auf 75 MHz** mit tieferer Pipeline, Gleitkomma inklusive | **140 / 140 Programme bei 75 MHz; etwa 17 % mehr Leistung** |
| 7. Dez. | **Gleitkomma mit einfacher und doppelter Genauigkeit auf Silizium** | **140 / 140 Programme** |
| 6. Dez. | Vollständige FPU: Arithmetik, Division, Quadratwurzel, Umwandlungen, Vergleiche | Über 66 Millionen IEEE-Vektoren bitgenau; 113 MHz allein |
| 5. Dez. | Tiefere Pipeline-Stufe auf Silizium | Etwa 1 ns mehr Timing-Reserve für den ganzen Chip |
| 3. Dez. | Credit-Verleih-Zustand des Rings in den Speicher verlagert | 6.160 LUT gespart bei gleichem Tempo, auf Silizium |
| 26. Nov. | 17-Stationen-Ring mit 36 Hardware-Threads auf einem FPGA | Voll ausgelastet, null Fehler |
| 23.–25. Nov. | SHA-3-Einheit aus Linux: 97,7 MB/s, dann 129 MB/s | 123- bis 150-mal Software; Linux-SMP-Stresstest 20 / 20 |
| 20. Nov. | XCALL aus einem Standard-Linux-6.6-Programm an eine andere CPU | 10.000-Aufrufe-Schleife bestanden; etwa 1,35 µs pro Aufruf |
| Nov. | Doppelbreiter 128/64-Bit-Kern; erster Bare-Metal-Lauf auf Silizium | 29 / 29 Programme wie die Referenz |

## Beweise, keine Versprechen

**Jede Funktion wird auf drei Wegen bewiesen, bevor sie ausgeliefert wird:
gegen die offizielle Referenz, gegen absichtliche Fehler und auf Silizium.**

{{< fig "rv-proof.de.svg" "Die drei Beweise hinter der Gleitkomma-Einheit." >}}

| Beleg | Ergebnis |
|---|---|
| IEEE-754 Fused Multiply-Add, Industrie-Testsuite (TestFloat) | **62,7 Millionen Vektoren, bitgenau** |
| IEEE-754-Umwandlungen, Industrie-Testsuite | **2,7 Millionen Vektoren, bitgenau** |
| Befehlsgenauer Vergleich mit dem Referenzmodell | 1 Million FPU-Befehlsvektoren, dazu Zufallsprogramme im Gleichschritt |
| Absichtlich injizierte Designfehler, von den Tests gefunden | **38 von 38** (vier Suiten: 12/12, 8/8, 6/6, 12/12) |
| In den neuen Speicherschutz gepflanzte Designfehler, von den Tests gefunden | **48 von 48** (23. Dezember, Simulation) |
| Offizielle RISC-V-Architekturtests, F und D | Alle bestanden, in Simulation und auf Silizium |
| Silizium-Regression mit FPU | **140 / 140 Programme** |
| Linux-SMP-Stress mit der SHA-3-Einheit | 20 / 20 Läufe |
| Ring unter Volllast, 36 Hardware-Threads | Null Fehler |

Die Fehlerinjektions-Quote zählt für Käufer: Sie zeigt, dass **die Testsuite
echte Fehler findet,** statt nur das eigene Design zu bestehen.

## Ein Kern, zwei Breiten, viele CPUs

- **RV128 für die Adressräume von morgen, RV64 für das Linux von heute, im
  selben Silizium.** Der RV128-Modus bietet 128-Bit-Integer-Register und einen
  128-Bit-Adressraum; der RV64-Modus führt Standard-RISC-V-Software (Linux 6.6,
  OpenSBI, RTOS, Standard-Compiler) unverändert aus. Der RV128-Basisbefehlssatz
  ist in der RISC-V-Spezifikation noch ein Entwurf, **ein funktionierender
  RV128-Kern auf Silizium ist daher selten.**
- **Der HERCOSS-Ring**: CPUs und Beschleuniger als
  Gleichrangige. **17 Stationen und 36 Hardware-Threads auf einem FPGA, null
  Fehler unter Volllast.** Stationen leihen einander ungenutzte Kapazität, was
  **6.160 LUT bei gleichem Tempo sparte** und unter Volllast fair blieb.
- **XCALL**: Ein normales Linux-Programm ruft eine
  Funktion auf einer anderen CPU auf, auch auf einer anderen Breite mit eigenem
  privatem Speicher, **mit einem Befehl:** ohne Systemaufruf, Treiber,
  gemeinsamen Speicher oder Mailbox. Funktionen lassen sich auf der entfernten
  CPU hinzufügen, während Linux weiterläuft.
- **Beschleuniger, die Linux-Programme direkt nutzen**: Die SHA-3-/Keccak-Einheit am Ring läuft **123- bis 150-mal schneller
  als Software,** ohne Kernel-Treiber im Datenpfad. Keccak ist der zentrale
  Baustein der NIST-Post-Quanten-Standards ML-KEM und ML-DSA.
- **Kerneffizienz: 1,89 bis 1,92 CoreMark/MHz**, und die Pipeline-Arbeit hob die
  eigene Taktgrenze der CPU um etwa 8 % auf 87–94 MHz allein.

*Jede Siliziumzahl auf dieser Seite stammt vom FPGA-Prototyp des Exxo A1, bis 8. Dezember mit 60 MHz, seitdem mit 75 MHz. Diese Taktraten sind
nicht die Geschwindigkeit des fertigen Chips.*

## 2. Dezember: doppelter Verkehr, und der kritische Kern ist trotzdem zuerst fertig {#guaranteed}

**Auf Silizium gemessen: Der HERCOSS-Kern-Ring trägt jetzt fast den doppelten
Verkehr, und der kritische Kern beendet seinen Job trotzdem 17 bis 20 %
früher. Eine einzige Einstellung bestimmt, wie viel des Rings diesem Kern
garantiert ist.**

{{< stats >}}
{{< stat "1,9×" "Nachrichten pro Takt auf demselben Ring, jede Station sendet so schnell sie kann" >}}
{{< stat "−17 %" "Jobdauer des Prozessors unter Volllast mit einem per Software garantierten Anteil; −20 % mit einem größeren Anteil" >}}
{{< stat "−36 %" "gegenüber vor drei Wochen auf gesättigtem Ring: 10,16 → 6,49 Millionen Takte" >}}
{{< stat "0" "Fehler in 9 bis 14 Millionen Nachrichten pro Lauf, jede geprüft" >}}
{{< /stats >}}

Eine geteilte Verbindungsstruktur zwingt meist zu einer Wahl. Optimiert man sie
auf Durchsatz, bekommt der eine Kern, der nicht warten darf, nur den Rest.
Optimiert man sie für diesen Kern, werden alle anderen langsamer.

**Dieser Schritt hebt den größten Teil dieser Wahl auf.** Die Kapazität des
Rings hat sich ungefähr verdoppelt, das hilft jeder Station. Zusätzlich kann
die Systemsoftware einer Station zur Laufzeit einen **garantierten Anteil** des
Rings geben und ihn wieder zurücknehmen. Ein Raumfahrzeugrechner könnte dem
Lageregelungskern während eines Manövers seinen Anteil garantieren und ihn
danach freigeben, ohne Hardwareänderung und ohne Neustart, während die
Nutzlastdaten mit der doppelten Rate weiterfließen. Es ist ein Ansatz, den wir
anderswo nicht gesehen haben.

### Kapazität allein war nicht der Gewinn

{{< fig "rv-guarantee.de.svg" "Derselbe 1-MiB-SHA-3-Job auf demselben Ring mit 15 Stationen unter Volllast. Ohne garantierten Anteil ging die zusätzliche Kapazität an die beschäftigten Stationen; mit ihm ist der Job schneller als zuvor, während der Ring den 1,9-fachen Verkehr trägt. Silizium, FPGA-Prototyp mit 60 MHz." >}}

| Auf Silizium, Ring mit 15 Stationen, 60 MHz, Volllast | Jobdauer | Verkehr pro Takt | Geprüfte Nachrichten |
|---|---|---|---|
| Vor zwei Tagen (Ergebnis vom 30. November) | 8,13 Mio. Takte | 1,0× | 6,0 Mio., 0 Fehler |
| Neue Kapazität, ohne garantierten Anteil | 10,40 Mio. (+28 %) | 1,9× | 14,4 Mio., 0 Fehler |
| Neue Kapazität, **garantierter Anteil** | **6,75 Mio. (−17 %)** | **1,9×** | 9,4 Mio., 0 Fehler |
| Neue Kapazität, größerer garantierter Anteil | **6,49 Mio. (−20 %)** | 1,9× | 9,0 Mio., 0 Fehler |
| Ruhender Ring, alt und neu | jeweils 5,36 Mio. | | |

- **Wir verstecken die mittlere Zeile nicht.** Mit doppelter Kapazität und
  ohne Garantie nahmen die beschäftigten Nachbarn alles, und der kritische Kern
  wurde 28 % langsamer. Auch das haben wir auf dem Chip gemessen. Das Ergebnis
  ist die Kombination.
- **Eine Einstellung, dasselbe Chip-Image.** Der garantierte Anteil wird über
  ein Register auf ein und demselben FPGA-Image geschaltet; der Vergleich hat
  also nur eine Variable.
- **Im Leerlauf kostet es nichts.** Auf einem ruhenden Ring braucht der Job mit
  den neuen Fähigkeiten 5.361.259 Takte und ohne sie 5.361.230: 29 Takte
  Unterschied bei 5,4 Millionen.
- **Klein.** Etwa 200 Logikzellen pro Station, 2 % des Prototyps.

**Drei Wochen in einer Zeile:** Ohne die adaptiven Funktionen des Rings
brauchte derselbe Job auf gesättigtem Ring 10,16 Millionen Takte; mit allen
braucht er 6,49 Millionen (36 % weniger), während der Ring den 1,9-fachen
Verkehr trägt. Unter Volllast liegt der Job jetzt nur noch 21 % über seiner
Leerlaufzeit; früher waren es 52 %.

### Die Simulation sagte 23 %, das Silizium sagt 17 %

Die Simulation hatte für den garantierten Anteil 23 % vorhergesagt; das
Silizium liefert 17 %. Gleiche Richtung, kleinerer Betrag. Der Unterschied ist
noch nicht erklärt und als offener Punkt festgehalten. **Wir veröffentlichen
die 17.**

{{< detalle "Wie es verifiziert wurde und was noch offen ist" >}}
- Taktgenaue Simulation, Befehl für Befehl gegen ein Referenzmodell geprüft,
  vor jedem Chip-Build.
- 18 absichtlich eingebaute Fehler in der Flusssteuerung, einer nach dem
  anderen: alle 18 erkannt.
- 18 Stresskonfigurationen nur des Rings, darunter eine, in der jede Station
  gleichzeitig einen garantierten Anteil bekommt, mehr als der Ring erfüllen
  kann: Er wird langsamer, blockiert aber nie.
- Auf Silizium 9 bis 14 Millionen Nachrichten pro Lauf, jede verifiziert:
  gesendet = empfangen, null Fehler, in jedem Lauf.
- **Noch nicht erledigt:** ein eigener Fairness-Test für die Logik des
  garantierten Anteils. Er ist der nächste Verifikationspunkt.
{{< /detalle >}}

**Umfang, ehrlich gesagt:** FPGA-Prototyp mit einem echten Prozessorkern, dem
SHA-3-Beschleuniger und 13 selbstprüfenden Verkehrsstationen, nicht 16 echte
Kerne und kein ASIC. Die Last ist ein bewusster Worst Case, jede
Verkehrsstation sendet so schnell sie kann; echte Lasten sind leichter, und
dort ist der Gewinn für den kritischen Kern kleiner (im Leerlauf null). „1,9×“
ist ein Verhältnis zwischen gleich gemessenen Läufen. Dieser Build hat die
knappste Timing-Reserve der Serie, sie wird aber eingehalten; die Grenze liegt
im Prozessorkern, nicht im Ring, und eine höhere Taktfrequenz wird nicht
behauptet.

## 30. November: 19 % vorhergesagt, 20 % gemessen, auf Silizium {#adaptive}

**Auf Silizium gemessen: Die HERCOSS-Fabric gibt dem Kapazität, der gerade
streamt, und ein Prozessor, der einen Beschleuniger speist, ist auf einem
gesättigten Ring 20 % früher fertig. Die Simulation hatte 19 % vorhergesagt.**

{{< stats >}}
{{< stat "−20 %" "Job-Zeit unter Volllast, auf Silizium gemessen; die Simulation sagte 19 % voraus" >}}
{{< stat "2,3×" "schnellere langsamste Schleife unter Volllast: 26,1 → 11,4 Takte pro 8 Byte" >}}
{{< stat "−34 %" "zusammen mit der Dienstpriorität der Vorwoche: 10,16 → 6,67 Millionen Takte" >}}
{{< stat "0" "Fehler in 6 bis 8 Millionen Hintergrundnachrichten pro Lauf, jede geprüft" >}}
{{< /stats >}}

Auf jeder gemeinsam genutzten Verbindung darf jeder Sender eine feste Menge
Verkehr gleichzeitig zu jedem Empfänger unterwegs haben. Ist sie klein, kriecht
ein Core, der Daten an einen Beschleuniger streamt, weil Entfernung auf dem Ring
zu Warten wird. Ist sie groß, trägt jede Station Speicher, der fast immer leer
ist.

**Die HERCOSS-Fabric trifft diese Wahl nicht mehr beim Entwurf. Die Kapazität
folgt dem Verkehr, automatisch.** Die Software tut nichts: kein Setup, kein
Tuning, keine Codeänderung. Ein Ansatz, den wir sonst nirgends gesehen haben.

### Ein Chip-Image, die Funktion aus- und eingeschaltet

Ein A/B-Test auf einem Chip bedeutet normalerweise zwei Builds, zwei
Platzierungen und einen Streit darüber, welchen Unterschied man eigentlich
misst. **Wir haben den Schalter in die Hardware gelegt: ein FPGA-Image, eine
Platzierung, ein Registerbit.** Derselbe 1-MiB-SHA-3-Job läuft unter derselben
Last mit aus- und eingeschalteter Funktion durch den Beschleuniger. Sonst
ändert sich nichts.

{{< fig "rv-silicon-ab.de.svg" "Derselbe Job auf demselben Chip-Image mit aus- und eingeschalteter adaptiver Kapazität, bei drei Ringlasten. Silizium, FPGA-Prototyp mit 60 MHz." >}}

| Auf Silizium, Ring mit 15 Stationen, 60 MHz | Adaptive Kapazität | Gesamter Job | Langsamste Schleife (Takte pro 8 Byte) |
|---|---|---|---|
| Gesättigt | aus | 10,16 Mio. Takte | 26,1 |
| Gesättigt | **an** | **8,13 Mio. (−20 %)** | **11,4 (−57 %)** |
| Gesättigt, Core als kritisch markiert | aus | 8,07 Mio. | 18,5 |
| Gesättigt, Core als kritisch markiert | **an** | **6,67 Mio. (−17 %)** | **7,95 (−57 %)** |
| Leer | aus | 5,95 Mio. | 10,5 |
| Leer | **an** | **5,36 Mio. (−10 %)** | **6,9** |

- **20 % unter Volllast, 10 % auf einem leeren Ring.** Der Gewinn gilt für
  einen Core, der an einen Beschleuniger streamt; die anderen Schleifen bleiben
  gleich oder werden etwas besser.
- **Niemand sonst zahlt dafür.** 6 bis 8 Millionen Hintergrundnachrichten pro
  Lauf, jede geprüft: gesendet = empfangen, null Fehler, in jedem Lauf.
- **Auf dem leeren Ring wartet die langsamste Schleife gar nicht mehr auf die
  Fabric:** Ihre Wartezeit fiel von 479.000 Takten auf 148.

### Die Simulation hatte die Zahl, bevor es den Chip gab

{{< fig "rv-predict.de.svg" "Vorhersage gegen Messung auf dem gesättigten Ring und die Wartezeit auf dem leeren Ring. Simulation und Silizium." >}}

Die Funktion wurde entworfen, Takt für Takt gegen ein Referenzmodell simuliert
und mit 14 injizierten Fehlern angegriffen, bevor sie in die Nähe des Chips
kam. **Die Simulation sagte voraus, dass sich die langsamste Schleife um 57 %
und der Job um 19 % verbessern; das Silizium liefert 57 % und 20 %.** Zwei
Wiederholungen desselben Laufs auf Silizium unterscheiden sich um 0,07 %. So
wird jeder Schritt zum Exxo A1 abgesichert: eine Zahl vorhersagen und dann
dieselbe Zahl auf Silizium messen.

### Es addiert sich zum Ergebnis der Vorwoche

{{< fig "rv-stack.de.svg" "Adaptive Kapazität und softwaredefinierte Dienstpriorität zusammen, gesättigter Ring. Silizium." >}}

Zusammen mit der [softwaredefinierten Dienstpriorität](#priority) sinkt derselbe
Job von **10,16 auf 6,67 Millionen Takte (34 % weniger)**, und die langsamste
Schleife von **26,1 auf 7,95 Takte pro 8 Byte (3,3-mal schneller).**

{{< detalle "Für Chip-Enthusiasten: Der Weg zu diesen Zahlen war nicht glatt" >}}
Die erste Version der Funktion beschleunigte die Hauptschleife und bremste zwei
andere Schleifen; das wurde nach der Messung behoben, bevor etwas
veröffentlicht wurde. Auf der Chipseite waren zwei Builds zu voll, um zu
schließen: Einer verfehlte das Timing, einer ließ sich nicht routen. Wir haben
den Prototyp-Ring von 17 auf 15 Stationen gekürzt, um Reserve
zurückzugewinnen, und der Build mit diesen Ergebnissen hat die beste
Timing-Reserve der Serie. Die Ergebnisse mit 17 Stationen vom 27. November
gelten für jenen Build weiterhin. Zwei Wiederholungen auf Silizium
unterscheiden sich um 0,07 %, die 20 % sind also kein Rauschen.
{{< /detalle >}}

**Reichweite, ehrlich:** FPGA-Prototyp mit einem echten Prozessor-Core, dem
SHA-3-Beschleuniger und 13 selbstprüfenden Verkehrsstationen, keine 16 echten
Cores und kein ASIC. Der Gewinn ist für einen Core gemessen, der an einen
Beschleuniger streamt. Eine Speicherersparnis wird nicht behauptet.

## 27. November: Software entscheidet, wer zuerst drankommt {#priority}

**Der HERCOSS-Kern-Ring läuft jetzt in voller Länge und unter Volllast auf
echtem Silizium, und Software entscheidet, wer zuerst bedient wird.**

{{< stats >}}
{{< stat "17" "Stationen auf einem Ring, auf Silizium: ein echter Kern, der SHA-3-Beschleuniger und 15 Verkehrsstationen" >}}
{{< stat "~9 Mio." "Nachrichten pro Lauf, jede geprüft: 0 Fehler, 0 verloren, 0 doppelt" >}}
{{< stat "−36 %" "Zeit für dieselbe Aufgabe, wenn Kern und Beschleuniger als kritisch markiert sind, bei weiterhin gesättigtem Ring" >}}
{{< stat "0" "Neustarts oder Hardwareänderungen: Software legt die Priorität pro Station zur Laufzeit fest" >}}
{{< /stats >}}

{{< fig "ring17-silicon.de.svg" "Eine Version des HERCOSS-Kern-Rings mit 17 Stationen auf dem FPGA-Board: ein RV128IMAC-Kern, der SHA-3-Beschleuniger und fünfzehn selbstprüfende Verkehrsstationen. Sie belegt 95 % des Bausteins." >}}

Jede der rund neun Millionen Nachrichten pro Lauf wird auf Inhalt, Absender,
Empfänger und Reihenfolge geprüft, in wiederholten Läufen, während der Kern
1 MiB durch den Beschleuniger hasht. **Null Fehler, null verloren, null
doppelt.**

### Warum das zählt

In einem Vielkernchip erledigen einige Kerne Arbeit, die nicht warten kann:
Regelschleifen, Sicherheitsmonitore, den Kern, der einen Beschleuniger
versorgt. Andere erledigen Massenarbeit, bei der nur der Durchsatz zählt. Die
meisten On-Chip-Verbindungen behandeln alle gleich oder legen die Prioritäten
beim Chipentwurf fest in Hardware fest.

Der HERCOSS-Ring lässt **die Systemsoftware die Dienstpriorität pro Station
zur Laufzeit festlegen.** Auf einem Satelliten kann der Kern für die
Lageregelung während eines Manövers als kritisch markiert und danach wieder
auf normal gesetzt werden: ohne Hardwareänderung, ohne Neustart.

{{< fig "prio-mission.de.svg" "Wie eine Mission es nutzen könnte. Eine Darstellung; in Flugsoftware ist das noch nicht demonstriert." >}}

### Auf Silizium gemessen, unter einem absichtlichen Worst Case

Der Test ist jedes Mal dieselbe Aufgabe, 1 MiB SHA-3 durch den Beschleuniger,
auf einem Ring, den fünfzehn Nachbarn absichtlich gesättigt halten. Nur die
Prioritätseinstellung ändert sich.

{{< fig "prio-results.de.svg" "Dieselbe Aufgabe auf Silizium bei 60 MHz mit drei Prioritätseinstellungen. Mit Kern und Beschleuniger als kritisch ist die Aufgabe 36 % früher fertig, und ihre Hauptschleife läuft 42 % schneller." >}}

| Dienstpriorität | Zeit für die Aufgabe | Hauptschleife | Bewegte Verkehrsnachrichten |
|---|---|---|---|
| Gleich für alle Stationen | 13,35 Mio. Takte | 9,19 Takte / 8 Byte | 8,9 Mio. |
| **Kern + Beschleuniger kritisch** | **8,60 Mio. Takte (−36 %)** | **5,29 (−42 %)** | 8,4 Mio. |
| Kritisch, mildere Einstellung | 9,28 Mio. Takte (−30 %) | 6,20 | 9,1 Mio. |

Die kritischen Stationen waren mit ihrer Arbeit mehr als ein Drittel früher
fertig (bis zu 50 % bei einzelnen Schleifen), und **der Verkehr des übrigen
Rings ging nicht zurück.** Jeder Lauf: gesendet = empfangen, 0 Fehler, nichts
offen. Die Simulation bestätigt die Richtung, mit der kritischen Station 23 %
schneller und 33 % mehr Verkehr pro Takt, und prüft dieselben Konfigurationen
Befehl für Befehl gegen ein Referenzmodell.

### Entfernung kostet fast nichts

{{< fig "ring-distance.de.svg" "Auf einem freien Ring läuft die Hashing-Hauptschleife mit 17 Stationen exakt so schnell wie mit 2." >}}

{{< detalle "Für Chip-Begeisterte: Fairness ohne den üblichen Kompromiss" >}}
Auf einer gemeinsam genutzten Verbindung ist Fairness meist ein Kompromiss,
der beim Entwurf festgelegt wird. Bevorzugt man den Durchsatz, verhungert eine
Station; bevorzugt man Fairness, werden alle langsamer. Wir haben diesen
Kompromiss zuerst auf unserem eigenen Ring gemessen und ihn dann beseitigt:
Werden latenzkritische Stationen und Massenstationen unterschiedlich
konfiguriert, gewinnen beide gleichzeitig. Die Software wählt die Klassen,
und die Silizium-Werte stehen in der Tabelle oben. Wir haben keinen On-Chip-Ring
gesehen, der der Software die Dienstpriorität pro Station zur Laufzeit auf
diese Weise zugänglich macht, haben das aber noch nicht mit der Literatur
abgeglichen.
{{< /detalle >}}

{{< detalle "Was diese Zahlen sind und was nicht" >}}
- **Ein FPGA-Prototyp mit einem echten Kern und fünfzehn Verkehrsstationen**,
  nicht sechzehn echte Kerne. Sechzehn echte Kerne brauchen einen größeren
  Baustein.
- **Die Last ist ein absichtlicher Worst Case:** Jede Verkehrsstation sendet
  so schnell, wie der Ring es zulässt. Reale Lasten sind leichter.
- **Verkehr pro Lauf:** Ist die kritische Aufgabe früher fertig, ist der Lauf
  kürzer, und es werden weniger Nachrichten darin gezählt; die Rate des
  übrigen Rings sinkt nicht. Gewinne pro Takt auf Silizium sind durch wenige
  Millisekunden Messfenster überzeichnet, daher nennen wir den Wert pro Takt
  nur aus der Simulation (+33 %).
- **Das Satellitenbeispiel** zeigt eine Anwendung. In Flugsoftware ist es
  noch nicht demonstriert.
{{< /detalle >}}

## Was es ist

RV128IMAC ist ein RISC-V-Prozessorkern, den Hercoss von Grund auf in VHDL
entworfen und geschrieben hat. Er ist ein **128-Bit**-Prozessor, doppelt so breit
wie die 64-Bit-Prozessoren heutiger Computer und Telefone, und er ist der für den
**HERCOSS Exxo A1** gewählte Prozessor: Der CPU-Cluster des Chips besteht aus
sechzehn dieser Kerne.

Was ihn unterscheidet, ist nicht nur die Breite:

- **Kerne rufen sich direkt gegenseitig auf.** Ein gewöhnliches Linux-Programm
  führt eine Funktion auf einem anderen Prozessor aus und erhält die Antwort in
  1,35 µs, ohne Treiber und ohne Umweg über das Betriebssystem.
- **Ein eigener Kern-Ring.** Kerne und Beschleuniger teilen sich einen eigenen
  Ring, inzwischen für 64 Hardware-Threads skaliert und fair unter Volllast.
- **Hardware-Beschleuniger ohne Treiber.** Der erste, eine SHA-3-/SHAKE-Engine,
  bedient einen Linux-Prozess mit 129 MB/s, etwa 140× derselbe Algorithmus in
  Software auf derselben CPU.
- **Ein Kern, drei Persönlichkeiten:** 128-Bit-CPU, 64-Bit-CPU oder zwei
  64-Bit-CPUs.

Alles auf dieser Seite läuft auf einem funktionierenden FPGA-Prototyp: zwei CPUs
auf einem FPGA-Board im eigenen Labor, jetzt mit 75 MHz, unter Linux. **Vom ersten Linux-Boot bis
zu einem treiberlosen Hardware-SHA-3, das 140× schneller als Software läuft: zwei
Wochen, alles auf echtem Silizium.**

## Der HERCOSS-Kern-Ring: ein Ring für Aufrufe {#the-hercoss-core-fabric-a-ring-built-for-calls}

Die meisten Mehrkernchips verbinden ihre Kerne über gemeinsamen Speicher: Ein
Kern schreibt, der andere fragt ab oder erhält einen Interrupt, und das
Betriebssystem sitzt dazwischen. **Der HERCOSS-Kern-Ring ist anders. Kerne und
Hardware-Beschleuniger sprechen direkt miteinander, in Hardware, mit
Befehlsgeschwindigkeit**, über einen eigenen Ring.

{{< fig "ring-vs-memory.svg" "Einen anderen Kern um Arbeit bitten: der übliche Weg über Speicher und Betriebssystem im Vergleich zum HERCOSS-Kern-Ring." >}}

{{< fig "ring-concept.svg" "Der HERCOSS-Kern-Ring für den Exxo A1: sechzehn Kerne und ihre Beschleuniger auf einem Ring; Speicher und I/O laufen getrennt über NOC_512. Konzept, nicht maßstäblich." >}}

### Warum ein Ring

Ring-Verbindungen sind einfach, sparsam an Leitungen und lassen sich bei hohen
Takten leicht schließen, genau das, was ein strahlungstoleranter Chip mit 16
Kernen braucht. Bleiben Nachrichten auf ihrem eigenen Ring und der
Speicherverkehr auf dem separaten Netz [NOC_512](/de/projects/noc-512/), wartet
ein Aufruf zwischen Kernen nie hinter einem Speichertransfer.

### Warum er neu ist

Neu ist nicht "ein Ring". **Neu ist, was darauf unterwegs ist:**

- **Funktionsaufrufe, Beschleuniger-Anfragen und ihre Antworten, alle gleich
  behandelt.** Software ruft die SHA-3-Engine genauso auf wie einen anderen
  Prozessor. Die Beschleuniger von morgen stecken am selben Ring, und die
  Software ändert sich nicht.
- **Aus gewöhnlicher Software mit einzelnen Befehlen erreichbar:** kein Treiber,
  kein Postfach im Speicher, kein Interrupt.
- **Robust gegen abstürzende Programme:** Eine Antwort kann nie den falschen
  Prozess erreichen.
- **Fair durch Konstruktion unter Volllast.** Unsere Stresstests haben gezeigt,
  dass ein herkömmlicher Ring eine Station unbegrenzt warten lassen kann, wenn
  ihre Nachbarn beschäftigt sind. Der HERCOSS-Ring **garantiert jedem Kern und
  jedem Beschleuniger seinen Zug**, egal wie ausgelastet der Ring ist. Die
  Simulation bestätigt das, und es ist jetzt Teil der A1-Architektur.

{{< fig "ring-fair.svg" "In unseren eigenen Stresstests gefunden und auf Architekturebene behoben, vor dem ersten Wafer." >}}

### Skalierung auf den A1: 64 Threads, 16 Stationen

{{< stats >}}
{{< stat "64" "adressierbare Hardware-Threads: viermal die 16 Kerne des A1" >}}
{{< stat "16" "Stationen auf einem Ring bis zur Sättigung belastet (Simulation)" >}}
{{< stat "0" "Nachrichten verloren, doppelt oder vertauscht" >}}
{{< stat "5 / 5" "absichtlich defekte Ring-Designs von unseren Tests erkannt" >}}
{{< /stats >}}

- **Gleiches Silizium, mehr Raum.** Der Ring wurde umgebaut, um bis zu 64
  Hardware-Threads zu adressieren, und der neue Build fiel etwa **2.900
  Logikzellen kleiner** aus als der vorherige, bei weiterhin mit Reserve
  erfülltem Timing.
- **Jedes bestehende Programm läuft unverändert.** Binärdateien, die auf dem
  früheren Ring mit 8 Threads liefen, mussten nicht neu kompiliert werden.
- **Ein Ring mit 16 Stationen in voller Länge unter Maximallast.** Zwei echte
  Prozessorkerne laufen Befehl für Befehl gegen ein unabhängiges Referenzmodell,
  während 14 Verkehrsstationen den Ring um sie herum sättigen. Sie absolvieren
  eine vollständige SHA-3-Testsuite und einen Hashing-Benchmark über 64 KiB mit
  **null Abweichungen**, und keine einzige Nachricht geht verloren, wird
  verdoppelt oder vertauscht.
- **Der Prüfer wird geprüft.** Fünf absichtlich defekte Versionen der
  Ring-Hardware wurden gebaut: eine verlorene Bestätigung, eine verworfene
  Nachricht, ein falscher Absender, eine akzeptierte veraltete Antwort, ein
  einzelnes gekipptes Bit. **Die Testbench erkennt alle fünf, jede aus dem
  richtigen Grund.**

{{< detalle "Was kostet der Ring bei ungünstigster Last?" >}}
Auf einem Ring, den jede Verkehrsstation mit maximaler Rate sättigt, was keine
reale Last tut, ist die Hashing-Schleife 2,1× langsamer als auf einem freien Ring
(7,4 gegenüber 3,5 Takten pro 8 Byte). Jeder Station ihren Zug zu garantieren,
kostet bei Sättigung auch etwas Spitzendurchsatz. Wir veröffentlichen diese
Worst-Case-Zahlen, weil sie die Daten sind, nach denen der Interconnect des A1
dimensioniert wird, und seit dem 27. November messen wir ihn auf Silizium: siehe [Software entscheidet, wer zuerst drankommt](#priority).

Der Build mit 64 Threads hat Synthese und Timing-Closure bestanden (125,1 Tsd.
Logikzellen, 83 % des Bausteins, +0,33 ns Reserve über einer
Sicherheitsmarge von 1,0 ns). Ein Ring mit 17 Stationen läuft seit dem 27. November auf dem Board.
{{< /detalle >}}

## Ein Kern, drei Persönlichkeiten

Derselbe Kern lässt sich auf drei Arten konfigurieren. Wählen Sie eine aus, um sie
zu sehen.

{{< modes >}}

## Eine andere CPU mit Hardware-Geschwindigkeit aufrufen

In einem Mehrkernchip heißt Arbeit auf einem anderen Prozessor erledigen zu
lassen normalerweise, über das Betriebssystem zu gehen: ein Systemaufruf, ein
Treiber, gemeinsamer Speicher und ein Interrupt. Jeder Schritt kostet Zeit, und
zusammen dauern sie Mikrosekunden bis zehn Mikrosekunden und mehr.

Der RV128IMAC ergänzt **XCALL**, eine Hercoss-Erweiterung von RISC-V. Ein
gewöhnliches Linux-Programm bittet eine andere CPU, eine Funktion auszuführen,
und erhält die Antwort zurück, ohne Treiber dazwischen. Das Betriebssystem
entscheidet nur, welche Programme das dürfen.

{{< fig "xcall-latency.svg" "Ein vollständiger Aufruf einer anderen CPU und zurück, 1.352 ns, gegenüber einem leeren Systemaufruf, der nichts tut, 6.590 ns." >}}

{{< detalle "Was genau wird verglichen?" >}}
Beide Zahlen stammen aus demselben Linux-Prozess auf derselben CPU des
FPGA-Prototyps bei 60 MHz. Der Systemaufruf ist `getppid()`, einer der
günstigsten Aufrufe, die Linux hat; der XCALL ist ein vollständiger Hin- und
Rückweg, der eine Funktion auf der zweiten CPU ausführt und ihr Ergebnis
zurückgibt. In der RTL-Simulation dauert der Hardware-Teil des Aufrufs 26 Takte.
Der Vergleich gilt den beiden Mechanismen auf diesem Kern, er ist keine Aussage
gegenüber Produkten anderer Hersteller.
{{< /detalle >}}

## Parallel arbeiten, ohne zu warten

Aufrufe können auch **asynchron** sein: Ein Programm startet mehrere Aufrufe,
arbeitet weiter und holt die Antworten später in beliebiger Reihenfolge ab. Beide
CPUs rechnen gleichzeitig, und die Gesamtzeit nähert sich dem Ideal.

{{< fig "xcall-async.svg" "Zwei große Fakultäten, eine auf jeder CPU. Gemeinsam ausgeführt, sind sie in der Zeit der längeren fertig." >}}

## Robust durch Design

Ein Satellit kann nicht jedes Mal neu gestartet werden, wenn sich ein Programm
falsch verhält, daher sind die Aufrufe darauf ausgelegt, Fehler zu überstehen:

- Ein Programm, das mit noch laufenden Aufrufen abstürzt oder hängt, wird vom
  Betriebssystem aufgeräumt; die andere CPU ist nicht betroffen.
- Eine Antwort kann nie das falsche Programm erreichen. Das erzwingt die
  Hardware, nicht eine Software-Konvention.
- Programme können mit Timeout warten, einen Aufruf abbrechen oder beim Warten
  schlafen, damit ihre CPU für andere Arbeit frei ist.

## Beschleuniger ohne Treiber: SHA-3 in Hardware

SHA-3 und SHAKE sind die Grundlage der neuen Standards für
Post-Quanten-Kryptografie, ML-KEM (FIPS 203) und ML-DSA (FIPS 204). Für einen
Raumfahrtchip mit zehn Jahren Lebensdauer ist es ein starkes Argument, sie in
Hardware und aus gewöhnlicher Software erreichbar zu haben.

Auf den meisten Chips bedeutet ein Beschleuniger einen Kernel-Treiber,
speicherabgebildete Register, DMA, Interrupts und gemeinsame Puffer:
Mikrosekunden pro Anfrage und viel Software. Auf dem RV128IMAC nutzt ein
gewöhnlicher Linux-Prozess die SHA-3-Engine **direkt, ohne Treiber**.

{{< stats >}}
{{< stat "129 MB/s" "SHA3-256 aus einem Linux-Prozess (1 MiB)" >}}
{{< stat "140 MB/s" "auf Bare Metal" >}}
{{< stat "8,2 µs" "für eine kurze 64-Byte-Nachricht, gegenüber 143 µs in Software (×17)" >}}
{{< stat "~8.000" "LUTs für die gesamte Engine" >}}
{{< /stats >}}

Die Engine deckt SHA3-224, -256, -384, -512 und SHAKE128 / 256 ab, eine Runde
Keccak-f[1600] pro Takt.

### Von 33 auf 129 MB/s in fünf Tagen

Jeder Schritt wurde auf Silizium validiert, bevor der nächste begann.

{{< fig "sha3-journey.svg" "SHA3-256 aus einem Linux-Prozess auf demselben Board bei denselben 60 MHz. Jeder Balken auf Silizium gemessen." >}}

| Datum | Was sich geändert hat | Linux SHA3-256, 1 MiB | gegenüber Software |
|---|---|---|---|
| 21. Nov. | SHA-3-Engine läuft auf Silizium, aus Linux ohne Treiber genutzt | 33 MB/s | ×54 |
| 22. Nov. | Nur Software | 53–60 MB/s | – |
| 22. Nov. | Ein neuer Befehl im Kern | 74,5 MB/s | ×94 |
| 23. Nov. | Der Daten-Cache lernt, die nächste Zeile vorab zu holen | 97,7 MB/s | ×150 |
| 24. Nov. | Timing-Neuentwurf im Befehlsabruf: gleiche Geschwindigkeit, weit mehr Reserve, weniger Gatter | 99,8 MB/s | ×153 |
| 25. Nov. | Verbesserungen an Pipeline und Befehlsabruf | **129,0 MB/s** | ×143 |

Das Verhältnis sank aus gutem Grund von ×153 auf ×143: Dieselbe Verbesserung
machte auch die *Software*-Version 1,39× schneller. Deshalb messen wir den
Fortschritt in MB/s und Takten, nicht im Verhältnis.

## Gemessen, nicht angenommen

Der Kern trägt eigene Hardware-Leistungszähler, und jede Optimierung beginnt mit
einer Messung, wohin die Takte gehen, nicht mit einer Vermutung.

{{< fig "sha3-cycles.svg" "Kosten jedes 8-Byte-Schritts des Hashs auf Bare Metal: von 7,31 auf 3,44 Takte, alles auf Silizium gemessen." >}}

- **Die Messung hat die Arbeit umgelenkt.** Die Zähler zeigten, dass der Weg
  zwischen Kern und Engine fast nichts kostet. Damit wurde aus "einer größeren
  Warteschlange", die nicht geholfen hätte, ein neuer Befehl (+25 %) und ein
  Prefetch im Daten-Cache (+30 %).
- **Wir korrigieren uns öffentlich.** Eine frühere Messung schrieb etwa zwei
  Takte pro Schritt dem Warten der Pipeline auf ältere Befehle zu. Dieses Warten
  zu entfernen brachte weniger als vorhergesagt. Genaueres Hinsehen zeigte, dass
  die meisten dieser Takte woanders herkamen: Die Befehlsabruf-Warteschlange lief
  bei bestimmten Code-Ausrichtungen leer. Dieselbe Schleife brauchte 5,15 oder
  3,28 Takte pro Schritt, nur abhängig davon, wo sie im Speicher lag. Die
  Korrektur macht die Ausrichtung bedeutungslos und beschleunigt jeden kompakten
  Code: Auf Silizium lief das Software-SHA-3 in C damit 1,39× schneller und der
  Hardware-Pfad 1,29× schneller.
- **Schneller, ohne Timing-Reserve zu verbrauchen.** Der Prefetch-Schritt ließ
  fast keine Timing-Reserve übrig (+0,010 ns). Der nächste Schritt gestaltete
  den kritischen Pfad neu und gewann +0,556 ns mit 1.300 LUTs weniger bei
  identischer Leistung. Die Reserve von heute macht die nächsten Funktionen
  möglich.

{{< detalle "Wohin gehen die restlichen Takte?" >}}
Die Zähler zeigen bereits die nächsten Schritte. Von den 3,44 Takten pro
8-Byte-Schritt entfallen etwa 1,9 auf die Befehle selbst, etwa 0,9 auf das Warten
auf den Daten-Cache und etwa 0,66 auf das Warten, bis Daten an die Engine
übergeben sind. Zwei weitere Optimierungen sind identifiziert; jede wird auf
Silizium gemessen, bevor sie berichtet wird.
{{< /detalle >}}

## Ein 128-Bit-Koprozessor, der sich lohnt

Manche Aufgaben brauchen Zahlen weit jenseits von 64 Bit: Kryptografie, exakte
Arithmetik, hochpräzise Navigationsrechnung. Mit 128-Bit-Wörtern verarbeitet jeder
Schritt doppelt so viele Bits.

{{< fig "bignum-128.svg" "Berechnung von 1000! (eine Zahl mit 2568 Stellen): derselbe Algorithmus, 64-Bit-Wörter gegenüber 128-Bit-Wörtern." >}}

Die zweite CPU führt außerdem eine native 128-Bit-Programmierumgebung aus. Neue
Dienste lassen sich darauf definieren, **während Linux weiterläuft**, und Linux
kann sie sofort aufrufen, ohne Neubau und ohne Neustart.

## Ergebnisse auf dem FPGA-Prototyp

| Was | Ergebnis |
|---|---|
| SHA3-256 aus einem Linux-Prozess, ohne Treiber (1 MiB) | **129,0 MB/s** gegenüber 0,90 MB/s in Software auf derselben CPU: ×143 (×123–×153 je nach Boot und Bitstream) |
| SHA3-256, Bare Metal | 140 MB/s (3,44 Takte pro 8 Byte) |
| Kurze Nachricht (64-Byte-Hash) | 8,2 µs in Hardware gegenüber 143 µs in Software (×17) |
| Aufruf einer anderen CPU und zurück (XCALL) | **1,35 µs** (1.352 ns) |
| Leerer Linux-Systemaufruf, zum Vergleich | 6,59 µs (6.590 ns) |
| Großzahl-Arithmetik 128 Bit gegenüber 64 Bit (1000!) | 1,63× schneller |
| Zwei Berechnungen parallel über asynchrone Aufrufe | 1,60× (ideal 1,61×) |
| Linux 6.6 SMP auf zwei Hardware-Threads eines Kerns | 20 / 20 aufeinanderfolgende Boots, plus 20 / 20 SMP-Stressläufe auf dem neuesten Bitstream |
| Board-Testsuite | 214 / 214 selbstprüfende Programme (RV128, RV64, FreeRTOS, Zephyr, RTEMS, CoreMark, Forth) |
| CoreMark 1.0 (64-Bit-Modus) | 1,89 bis 1,92 CoreMark/MHz |
| Gleitkomma, einfache und doppelte Genauigkeit (IEEE-754) | **140 / 140** Programme auf Silizium; über 66 Millionen Vektoren bitgenau; 11.908 LUT + 8 DSP; 113 MHz allein |
| Neuestes Design mit FPU, 75 MHz | 119.749 LUT (79,7 % des Prototyp-FPGAs) |
| Neuestes Design: 2 CPUs + SHA-3-Engine | 128,0 Tsd. LUTs (85 % des Prototyp-FPGAs); Timing erfüllt mit 1,0 ns Sicherheitsmarge plus +0,444 ns Reserve |

{{< detalle "Wo liegen die Grenzen dieser Zahlen?" >}}
Sie stammen von einem FPGA-Prototyp im eigenen Labor, gemessen bei 60 MHz; seit 9. Dezember läuft der Prototyp mit 75 MHz. Ein gefertigter Chip wird einen anderen Takt, eine andere Leistung und
eine andere Fläche haben; diese Werte sind noch nicht bekannt, und die absoluten
MB/s werden sich auf dem A1 ändern. Das ×143 (×153 auf einem früheren Bitstream)
vergleicht mit dem Software-Algorithmus auf derselben In-Order-CPU mit 60 MHz,
nicht mit Produkten anderer Hersteller oder Desktop-Prozessoren. Die
Software-Referenz schwankt zwischen Boots je nach Speicherplatzierung um bis zu
etwa 20 %, daher ist die Beschleunigung ein Bereich, und jeder Gewinn wird
innerhalb eines Laufs verglichen.

Der 128-Bit-Befehlssatz basiert auf dem RV128I-Entwurf der RISC-V-Spezifikation,
der kein ratifizierter Standard ist. XCALL und die Beschleuniger-Schnittstelle
sind Hercoss-Erweiterungen, nicht Teil von RISC-V. Für 128-Bit-RISC-V gibt es
nirgends einen C-Compiler, daher wird 128-Bit-Code mit Hercoss' eigenen
Werkzeugen geschrieben; Linux und die Echtzeitbetriebssysteme laufen im
standardkonformen 64-Bit-Modus. Unter Linux hat die SHA-3-Engine einen Kontext,
daher wird der Hashing-Prozess an einen Kern gebunden. Die vollständige Suite
mit 214 Programmen lief zuletzt auf einem früheren Bitstream; spätere bestanden
die Stresstests für SHA-3, Aufrufe und SMP.
{{< /detalle >}}

## Verifiziert wie ein Produkt

Jede Hardwareänderung wird **Befehl für Befehl** gegen unabhängige Referenzmodelle
(128-Bit-, 64-Bit-, Mehrkern- und Beschleuniger-Versionen) in einer Regression mit
mehr als zwanzig Ebenen geprüft. Jeder Unterschied in einem Ergebnis, einem
Speicherschreibzugriff oder einer Exception stoppt den Test. Dazu kommt:

- **Linux 6.6 bootet identisch** in Hardware und Modell, vom Boot-ROM bis zum
  ersten Anwenderprogramm.
- **FreeRTOS, Zephyr und RTEMS** laufen in der Co-Simulation.
- **Zufällige Speicherverzögerungen** werden eingespeist, um Timing-Fehler
  aufzudecken.
- **Drei unabhängige Implementierungen stimmen überein:** Der auf dem Board
  berechnete SHA-3-Digest über 1 MiB ist Byte für Byte identisch mit dem auf einem
  PC berechneten und mit den offiziellen FIPS-202-Vektoren.
- **Die Tests sind getestet:** Ein gekipptes Bit in einer Konstante des
  Algorithmus erzeugt 570 Fehler.

Dann laufen dieselben Programme auf dem Board, jedes mit eigenem Urteil bestanden
/ nicht bestanden.

{{< detalle "Wurden vor dem Silizium echte Fehler gefunden?" >}}
Ja. Ein Flutungstest, der die Engine an ihre Grenze treibt, zeigte, dass eine
interne Eingangswarteschlange übergelaufen wäre: Sie brauchte 47 Einträge und
hatte 32. Früher erkannte der Prozess einen Reset während eines
Speichertransfers, der das Board aufhängen konnte, einen Interrupt, der an die
falsche Privilegstufe ging, und eine subtile Verletzung der Spezifikation, durch
die Linux nur gelegentlich hängen blieb. Jeder Fehler wurde behoben, und für jeden
gibt es jetzt einen Test, der ihn wieder erkennen würde.
{{< /detalle >}}

## Die Architektur in Kürze

| | |
|---|---|
| Befehlssatz | 128-Bit-RISC-V (auf Basis des RV128I-Entwurfs) und RV64IMAC + F/D (IEEE-754 einfache und doppelte Genauigkeit), beim Reset gewählt; komprimierte Befehle; Hercoss-Erweiterungen für Aufrufe und Beschleuniger; Hardware-Leistungszähler |
| System | M/S/U-Privilegien, virtueller Speicher Sv39 mit Page-Table-Walker in Hardware; OpenSBI + Linux 6.6 SMP; FreeRTOS, Zephyr, RTEMS |
| Pipeline | 5 Stufen, In-Order; Sprungvorhersage; schneller Multiplizierer; Befehls- und Daten-Cache mit Prefetch der nächsten Datenzeile; 128-Bit-AXI4 |
| Caches | Prototyp: 16 KiB + 16 KiB; Plan des Exxo A1: 64 KiB Befehle, 32 KiB Daten |
| Dual-Modus | Zwei 64-Bit-Hardware-Threads auf einem 128-Bit-Datenpfad |
| SHA-3-Engine | Keccak-f[1600], eine Runde pro Takt; alle SHA-3- und SHAKE-Varianten; ~8.000 LUTs |
| Gleitkomma | Einfache und doppelte Genauigkeit, IEEE-754; Fused Multiply-Add in 7 Takten, eine pro Takt; Division und Quadratwurzel in 3 bis 33 Takten; abgeschaltet, wenn ungenutzt |

## Fortschritt im November und Dezember 2026

| Datum | Meilenstein |
|---|---|
| Anfang November | 128-Bit-Kern von Grund auf, erste Programme auf dem FPGA |
| 10. Nov. | Linux bootet auf dem Kern |
| 11. Nov. | Schnellerer Kern: Sprungvorhersage, schneller Multiplizierer, 60 MHz, CoreMark 1,85 / MHz |
| 19. Nov. | Linux SMP auf zwei Hardware-Threads eines Kerns |
| 20. Nov. | Zwei CPUs; erster XCALL aus einem Linux-Programm; asynchrone Aufrufe |
| 21. Nov. | Robuste Aufrufe, Live-Dienste, Leistungszähler, sicherer Bus-Reset |
| 21. Nov. | **SHA-3 in Hardware aus Linux ohne Treiber: 33 MB/s** |
| 22. Nov. | Neuer Befehl: 74,5 MB/s |
| 23. Nov. | Prefetch im Daten-Cache: 97,7 MB/s, ×150 |
| 24. Nov. | Timing-Neuentwurf: 99,8 MB/s, ×153, mehr Reserve mit weniger Gattern |
| 25. Nov. | Verbesserungen an Pipeline und Befehlsabruf: **129 MB/s**; kompiliertes C bis zu 1,39× schneller |
| 25. Nov. | Kern-Ring für 64 Hardware-Threads umgebaut: neuer Build 2.900 Logikzellen kleiner, Timing erfüllt |
| 26. Nov. | **Ring mit 16 Stationen unter Volllast in der Simulation**: echte Kerne, null Abweichungen, jede Station kommt garantiert an die Reihe |
| 27. Nov. | **Ring mit 17 Stationen auf Silizium unter Volllast**: ~9 Mio. Nachrichten pro Lauf, 0 Fehler; Dienstpriorität per Software, kritische Aufgabe 36 % früher |
| 30. Nov. | Adaptive Kapazität auf Silizium: 19 % vorhergesagt, 20 % unter Volllast gemessen |
| 2. Dez. | **1,9-facher Verkehr auf demselben Ring**; ein per Software garantierter Anteil: kritischer Job 17 bis 20 % früher, 0 Fehler in bis zu 14 Mio. Nachrichten pro Lauf |
| 3. Dez. | Credit-Verleih des Rings in den Speicher verlagert: 6.160 LUT gespart bei gleichem Tempo |
| 5. Dez. | Tiefere Pipeline-Stufe auf Silizium: etwa 1 ns mehr Timing-Reserve |
| 6. Dez. | Vollständige FPU: über 66 Millionen IEEE-754-Vektoren bitgenau, 113 MHz allein |
| 7. Dez. | **Gleitkomma mit einfacher und doppelter Genauigkeit auf Silizium: 140 / 140 Programme** |

## Als Nächstes: von 17 Stationen zum A1

**Als Nächstes für die Gleitkomma-Einheit:** eine FPU, die zwei
Hardware-Threads bedient, und mehrere Operationen gleichzeitig unterwegs, mit
den Ergebnis-Markierungen, die sie schon trägt. Jeder Schritt wird erst nach
denselben drei Beweisen ausgeliefert wie die FPU: Referenzabgleich,
Fehlerinjektion und Silizium.

**Das Ziel: der schnellste RISC-V-Kern für Post-Quanten-Kryptografie.**

Der Exxo A1 setzt **sechzehn RV128IMAC-Kerne** mit ihren Beschleunigern auf den
Kern-Ring, rund um das Netz [NOC_512](/de/projects/noc-512/), das Speicher und
I/O trägt. Der Ring in voller Länge läuft jetzt auf Silizium; die nächsten
Schritte:

1. **Stundenlange Dauertests** des Rings mit 17 Stationen, mit Prüfung jeder
   Nachricht.
2. **Ein eigener Fairness-Test für den garantierten Anteil**, der nächste
   Verifikationspunkt, und eine Erklärung für den Abstand zwischen den
   simulierten 23 % und den gemessenen 17 %.
3. **Prioritätseinstellungen unter realen Software-Lasten**, nicht nur im
   absichtlichen Worst Case.
4. **Mehr echte Kerne auf dem Ring**, auf einem größeren Baustein als dem
   heutigen Board, das der Build mit 17 Stationen bereits zu 95 % füllt.
5. **Ein Ring oder zwei für den A1**, entschieden anhand dieser
   Silizium-Messungen, bevor die Chiparchitektur eingefroren wird.

{{< fig "a1-cluster.svg" "Geplanter Prozessorcluster des HERCOSS Exxo A1. Konzeptdiagramm; nicht maßstäblich." >}}

{{< detalle "Was muss noch geschehen, bevor der A1 diesen Kern nutzt?" >}}
Der Prototyp hat zwei CPUs auf Silizium, und ein Ring mit 17 Stationen mit einem echten Kern und fünfzehn Verkehrsstationen läuft unter Volllast; sechzehn echte Kerne auf einem Ring brauchen einen größeren Baustein. Die für den
A1 geplanten Funktionen zur Strahlungstoleranz und die größeren Caches müssen
noch ergänzt werden. Und der Kern wurde bisher nur für FPGA gebaut: Der Chip-Flow
(Speichermakros, Testlogik, Timing und Fläche auf Silizium) kommt als Nächstes.
{{< /detalle >}}

*Prototyp im eigenen Labor, bis 8. Dezember 2026 mit 60 MHz, seitdem mit 75 MHz. Werte auf Silizium gemessen, sofern nicht
anders angegeben.*

Fragen, Zusammenarbeit oder Investition:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
