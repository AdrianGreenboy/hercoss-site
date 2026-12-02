---
title: "Ladung, Spannung und Strom"
lesson: 1
seotitle: "Lektion 1: Ladung, Spannung und Strom — HERCOSS University"
summary: "Was sich in einem Draht wirklich bewegt, was ein Volt und ein Ampere sind, warum ein Stromkreis geschlossen sein muss, und deine erste Schaltung, eine Taschenlampe, simuliert in ngspice."
prereq: "Keine. Neugier und ein Browser genügen."
quiz:
  - q: "Ein Multimeter zeigt 4,5 V. Was genau hat es gemessen?"
    options:
      - "Wie viel Elektrizität an einem Punkt der Schaltung gespeichert ist."
      - "Den Unterschied zwischen zwei Punkten: dem unter der roten und dem unter der schwarzen Messspitze."
      - "Wie viele Elektronen pro Sekunde durch das Messgerät fließen."
    answer: 1
    why: "Eine Spannung liegt immer zwischen zwei Punkten. Ein einzelner Punkt hat für sich keine Spannung; wir geben ihm eine, indem wir uns auf einen Bezug einigen, die Masse."
  - q: "0,3 A fließen 2 ms lang. Wie viel Ladung ist geflossen?"
    options:
      - "0,6 mC (0,0006 Coulomb)"
      - "0,15 C"
      - "6 C"
    answer: 0
    why: "Ladung = Strom × Zeit = 0,3 C/s × 0,002 s = 0,0006 C. Genau das 5.999e-04, das der Simulator im Labor für `charge` ausgegeben hat."
  - q: "In einem Kreis aus Batterie, Schalter und Lampe fließen vor der Lampe 300 mA. Wie viel kommt aus der Lampe heraus?"
    options:
      - "Weniger, weil die Lampe einen Teil des Stroms verbraucht."
      - "300 mA. Die Lampe wandelt Energie in Licht und Wärme, aber jede Ladung, die hineingeht, kommt auch heraus."
      - "Null: Die Lampe verbraucht alles."
    answer: 1
    why: "Ladung wird nicht verbraucht. In einem einzigen Kreis fließt durch jeden Teil derselbe Strom. Was die Lampe nimmt, ist Energie, und die misst die Spannung."
  - q: "Was liefert die Batterie an die Schaltung?"
    options:
      - "Die Elektronen: Ohne Batterie wäre der Draht leer."
      - "Den Antrieb (Energie), der die Ladungen bewegt, die schon im Draht sind."
      - "Strom, der in ihr gespeichert ist wie Wasser in einer Flasche."
    answer: 1
    why: "Ein Kupferdraht ist voller freier Elektronen, ob eine Batterie angeschlossen ist oder nicht. Die Batterie liefert den Antrieb, die Spannung, der sie durch den Kreis bewegt."
  - q: "In der Treppen-Animation ist die rote Spitze auf 0 und die schwarze auf c. Was zeigt das Messgerät?"
    options:
      - "4,5 V"
      - "0 V"
      - "−4,5 V"
    answer: 2
    why: "Das Messgerät zeigt V(rot) − V(schwarz) = 0 − 4,5 V = −4,5 V. Vertauschen der Spitzen ändert nur das Vorzeichen."
---

## Die Idee

Alles Elektronische, von der Taschenlampe bis zu den Chips, die HERCOSS
entwirft, beruht auf drei Ideen: **Ladung**, **Strom** und **Spannung**. Jede
spätere Lektion baut darauf auf, deshalb lässt sich diese Zeit und verwendet
keine Formel, die du nicht im Kopf nachprüfen kannst.

Die Kurzfassung:

- **Ladung** ist das, was sich bewegt: in einem Metalldraht Elektronen.
- **Strom** ist, wie viel Ladung pro Sekunde an einem Punkt vorbeifließt.
- **Spannung** ist der Antrieb, der sie bewegt, und sie wird immer **zwischen
  zwei Punkten** gemessen.

**Warum das in einem echten System zählt.** Auf einem Satelliten ist niemand,
der eine Sicherung tauscht oder an einem Kabel wackelt. Jede Platine, die
fliegt, hat jemand entworfen, der für jeden Draht wusste, wie viel Strom er
führt und auf welcher Spannung er liegt. Dort endet dieser Kurs, und hier
beginnt er.

## Ladung: was sich bewegt

Materie besteht aus Atomen, und Atome enthalten negative **Elektronen** und
einen positiven Kern. In den meisten Stoffen sind die Elektronen fest
gebunden. In Metallen wie Kupfer können sich einige frei von Atom zu Atom
bewegen. Ein Kupferdraht ist deshalb **immer voller freier Elektronen**, ob er
an etwas angeschlossen ist oder nicht.

Ladung wird in **Coulomb (C)** gemessen. Ein Elektron trägt eine winzige
Ladung, etwa 1,6 × 10⁻¹⁹ C, also sind ein Coulomb ungefähr **6 × 10¹⁸
Elektronen**, sechs Trillionen.

## Strom: wie viel Ladung pro Sekunde fließt

Wähle einen Punkt in einem Draht und zähle die Ladung, die in einer Sekunde
vorbeikommt. Das ist der **Strom**, gemessen in **Ampere (A)**:

**1 Ampere = 1 Coulomb pro Sekunde.**

Probier es aus: Schließ den Schalter, wechsle die Batterie und beobachte den
Strom und die Ladung pro Sekunde.

{{< anim name="flashlight" caption="Eine Taschenlampe: Batterie, Schalter und Lampe. Die Punkte sind Ladungen, die immer im Draht sind; schließt du den Schalter, kann die Batterie sie durch den Kreis schieben. Mehr Spannung, mehr Strom, hellere Lampe." >}}

Drei Dinge, auf die du in der Animation achten solltest:

1. **Die Punkte sind da, bevor du den Schalter schließt.** Die Batterie füllt
   den Draht nicht mit Ladungen; sie schiebt die an, die schon da sind.
2. **Der Strom ist überall im Kreis gleich.** Ladungen werden in der Lampe
   nicht verbraucht: Es kommen so viele heraus, wie hineingehen. Was die Lampe
   nimmt, ist **Energie**, die sie in Licht und Wärme umwandelt.
3. **Öffne den Schalter, und alles stoppt sofort,** in jedem Teil des Kreises.
   Ein Strom braucht einen **geschlossenen Stromkreis**, einen vollständigen
   Weg von einem Pol der Batterie zurück zum anderen.

**In welche Richtung fließt der Strom?** Lange bevor man Elektronen entdeckte,
einigte man sich darauf, dass Strom von **+ nach −** fließt. Heute wissen wir,
dass sich die Elektronen in einem Draht in die andere Richtung bewegen, von −
nach +. Beide Beschreibungen liefern genau dieselben Ergebnisse, und alle
Schaltpläne, Datenblätter und Simulatoren verwenden die alte Vereinbarung, die
**technische Stromrichtung**. Wir auch. Drück „Elektronen zeigen“, um den
Unterschied zu sehen: Die Punkte drehen um, sonst ändert sich nichts.

## Spannung: der Antrieb, zwischen zwei Punkten

Eine Batterie hat zwei Pole. Die Chemie in ihr schiebt Ladung von einem Pol
zum anderen und hinterlässt einen Unterschied zwischen ihnen, wie den
Höhenunterschied zwischen zwei Treppenstufen. Dieser Unterschied ist die
**Spannung**, gemessen in **Volt (V)**.

Das entscheidende Wort ist **zwischen**. Eine Spannung ist nie „an“ einem Ort;
sie ist immer der Unterschied zwischen zwei Punkten. Um Zeichnungen und
Messungen zu vereinfachen, wählen wir einen Punkt der Schaltung als Bezug und
nennen ihn **Masse** oder **0 V**. Wenn jemand sagt „dieser Punkt liegt auf
3 V“, meint er „3 V über Masse“.

Ein Multimeter macht das sehr anschaulich. Es hat **zwei** Messspitzen und
zeigt die Spannung der roten minus die Spannung der schwarzen. Verschieb sie:

{{< anim name="volt-stairs" caption="Drei 1,5-V-Zellen, gestapelt wie Stufen, mit einer Lampe über alle drei. Das Multimeter zeigt immer V(rot) − V(schwarz). Mit Umschalt+Klick auf einen Knoten verschiebst du die schwarze Spitze." >}}

- Zwischen Masse und ganz oben addieren sich die drei Zellen: **4,5 V**.
- Zwischen a und c liegen zwei Zellen: **3 V**, egal wo das Paar sitzt.
- Beide Spitzen auf demselben Punkt: **0 V**, immer.
- Vertausch die Spitzen, und die Zahl wird negativ. An der Schaltung hat sich
  nichts geändert; du hast nur andersherum gefragt.

## Schnelles Signal, langsame Elektronen

Das überrascht fast alle. In einem Kupferdraht mit 1 mm² Querschnitt, der 1 A
führt, driften die Elektronen mit etwa **0,07 mm pro Sekunde**, viel langsamer
als eine Schnecke. Trotzdem leuchtet die Lampe in dem Moment, in dem du den
Schalter drückst.

Der Grund: Der Draht ist schon voll. Drück auf ein Ende eines Gartenschlauchs
voller Wasser, und am anderen Ende kommt sofort Wasser heraus, obwohl kein
einzelner Tropfen die ganze Länge zurückgelegt hat. In einem Draht läuft der
**Antrieb** mit einem großen Bruchteil der Lichtgeschwindigkeit; die Ladungen
selbst bewegen sich kaum.

Auf einer Leiterplatte legt ein Signal etwa **15 cm pro Nanosekunde** zurück.
Das klingt nach sofort, aber wenn HERCOSS eine Verbindung mit 1,6 Terabit pro
Sekunde entwirft, sind auf wenigen Zentimetern Kupfer mehrere Bits
gleichzeitig unterwegs. Genau darum geht es in Lektion 16.

## Echte Zahlen

| Was | Spannung | Strom |
|---|---|---|
| AA-Zelle | 1,5 V | bis etwa 1 A |
| USB-Anschluss | 5 V | 0,5 A bis 3 A (mehr beim Schnellladen) |
| Autobatterie | 12 V | Hunderte Ampere beim Starten |
| Steckdose in Europa | 230 V (Wechselspannung) | einige Ampere pro Gerät |
| Eine rote LED | etwa 2 V | etwa 10 bis 20 mA |
| Der Kern eines modernen Prozessors | unter 1 V | Dutzende bis Hunderte Ampere |

Die letzte Zeile ist kein Tippfehler. Chips laufen mit sehr niedriger
Spannung, um weniger Energie zu verschwenden, und brauchen deshalb enorme
Ströme für ihre Arbeit. 100 A in einen Chip zu bringen, ohne dass die Spannung
einbricht, ist das Thema von Lektion 17.

**Vorsätze, die dir überall begegnen:**

| Vorsatz | Zeichen | Faktor | Beispiel |
|---|---|---|---|
| Kilo | k | 1.000 | 1 kV = 1.000 V |
| Milli | m | 1/1.000 | 300 mA = 0,3 A |
| Mikro | µ | 1/1.000.000 | 5 µA, ein schlafender Sensor |
| Nano | n | 1/1.000.000.000 | 1 ns, die Zeit, in der ein Signal 15 cm Platine überquert |

## Das Labor: deine erste Simulation

Ingenieure bauen eine Schaltung nicht, um herauszufinden, ob sie funktioniert;
sie **simulieren** sie zuerst. In diesem Kurs verwenden wir **ngspice**, einen
freien Simulator, der von SPICE abstammt, dem Programm, das seit den
1970er-Jahren Schaltungen prüft.

Für SPICE ist eine Schaltung eine **Netzliste**: eine Textdatei, in der jede
Zeile ein Bauteil ist und die Punkte, **Knoten** genannt, die es verbindet.
Hier ist die Taschenlampe aus der Animation als Netzliste, und was ngspice
beim Ausführen ausgegeben hat. (Ausgaben von ngspice verwenden einen
Dezimalpunkt.)

{{< spice-lab cir="flashlight.cir" lab="flashlight.json" >}}

**Die Netzliste, Zeile für Zeile**

- **Zeilen 1–4** beginnen mit `*`: Das sind Kommentare. SPICE ignoriert sie,
  und die erste Zeile gilt immer als Titel.
- **Zeile 6** ist die Batterie. `Vbat` ist ihr Name (das `V` macht sie zur
  Spannungsquelle), `bat` und `0` sind die beiden Knoten, die sie verbindet,
  und `DC 4.5` sagt, dass sie **4,5 V zwischen ihnen** hält. Knoten `0` ist
  immer Masse.
- **Zeile 7** ist der Schalter `S1`, zwischen Knoten `bat` und Knoten `lamp`.
  Er wird von der Spannung zwischen `ctrl` und `0` gesteuert.
- **Zeile 8** ist die Lampe, `Rlamp`, zwischen `lamp` und Masse. Vorerst
  verhält sie sich wie ein fester Widerstand von 15 Ω; Lektion 2 erklärt, was
  das bedeutet.
- **Zeile 9** ist die „Hand“: eine Spannung, die bei 1 ms auf 1 geht und bei
  3 ms zurück auf 0, und so den Schalter 2 ms lang schließt.
- **Zeile 11** beschreibt den Schalter: Er schließt oberhalb von 0,5 V, hat
  geschlossen 0,01 Ω und offen 1 GΩ (eine Milliarde Ohm).
- **Zeilen 13–21** sagen ngspice, was es tun soll. `tran 5u 4m` simuliert 4 ms
  in Schritten von 5 µs. Die `meas`-Zeilen lesen Werte aus dem Ergebnis: die
  Lampenspannung und den Strom bei 2 ms (Schalter zu) und bei 0,5 ms (Schalter
  offen) sowie die gesamte geflossene **Ladung**. `wrdata` speichert die
  Kurven, die du im Diagramm siehst.

**Was der Simulator sagt**

- **`i_on = 2.998e-01`**: Bei geschlossenem Schalter fließen 0,2998 A, etwa
  **300 mA**. Das ist dieselbe Zahl, die die Animation bei 4,5 V zeigt.
- **`v_lamp_on = 4.497`**: Fast die ganzen 4,5 V der Batterie liegen an der
  Lampe. Die fehlenden 3 mV liegen am geschlossenen Schalter, der nicht ganz
  perfekt ist.
- **`i_off = 4.5e-09`**: Bei offenem Schalter schleichen sich noch 4,5 nA,
  wenige Milliardstel Ampere, durch die Milliarde Ohm des Schalters.
  „Aus“ heißt in der Elektronik fast immer „sehr klein“, nicht null.
- **`charge = 5.999e-04`**: Insgesamt sind 0,0006 C geflossen. Prüf es nach:
  0,3 A für 2 ms sind 0,3 × 0,002 = 0,0006 C. **Ladung = Strom × Zeit**,
  gemessen.

Fahr mit der Maus über das Diagramm, um die Werte zu jedem Zeitpunkt
abzulesen: Beide Kurven springen in dem Moment, in dem der Schalter schließt,
und fallen, sobald er öffnet.

Die zweite Netzliste ist die Zellentreppe aus der Animation. Hier macht
ngspice eine **Arbeitspunkt**-Analyse (`op`): Es berechnet einmal die Spannung
jedes Knotens, ohne Zeit.

{{< spice-lab cir="cells.cir" lab="cells.json" >}}

`v(a)`, `v(b)` und `v(c)` sind die Spannungen jedes Knotens **über Masse**:
1,5, 3 und 4,5 V. `v(c,a)` ist die Spannung **zwischen** c und a: 3 V, genau
das, was das Multimeter zeigte. Und `-i(v1)` sagt, dass 0,3 A aus den Zellen
fließen, wie bei der Taschenlampe, weil es dieselben 4,5 V an derselben Lampe
sind.

**Führ es selbst aus.** ngspice ist frei für Linux, Windows und macOS.
Speichere eine Netzliste als Datei und führe `ngspice -b flashlight.cir` aus;
die Ausgabe stimmt mit der oben überein.

## Übung

{{< exercise "Du bist dran: Batterien und Ladung" >}}
1. Auf einem Handy-Akku steht **4000 mAh** (Milliamperestunden): Er kann eine
   Stunde lang 4000 mA liefern. Wie viele Coulomb sind das? Wenn das Handy im
   Mittel 0,5 A zieht, wie lange hält der Akku?
2. Ändere Zeile 6 der Taschenlampen-Netzliste auf eine 9-V-Batterie. Sag
   **vor** dem Ausführen den Strom bei geschlossenem Schalter und die in den
   2 ms fließende Ladung voraus. Dann führ sie aus und vergleiche.
{{< /exercise >}}

{{< detalle "Lösung" >}}
1. 4000 mAh = 4 A × 3600 s = **14.400 C**. Bei 0,5 A: 4 Ah ÷ 0,5 A =
   **8 Stunden**. Beachte: mAh misst **Ladung**, nicht Strom; es ist Strom ×
   Zeit.
2. Doppelte Spannung an derselben Lampe ergibt doppelten Strom: **600 mA**,
   und doppelte Ladung in derselben Zeit: 0,6 A × 0,002 s = **1,2 mC**.
   ngspice gibt `i_on = 5.996e-01` und `charge = 1.19982e-03` aus.
{{< /detalle >}}

## Typische Fehler

- **„Die Spannung an diesem Punkt.“** Eine Spannung liegt immer zwischen zwei
  Punkten. Wird nur einer genannt, ist der andere Masse; sag das dazu, oder
  miss mit der schwarzen Spitze auf Masse.
- **„Die Lampe verbraucht den Strom.“** Nein: In einem Kreis ist der Strom
  überall gleich. Die Lampe nimmt Energie, keine Ladung.
- **mA und A verwechseln.** 300 mA sind 0,3 A, nicht 300 A. Schreib die
  Einheit immer neben jede Zahl.
- **mAh als Strom lesen.** Ein 4000-mAh-Akku liefert nicht 4000 mA; er
  speichert eine **Ladung**, die bei diesem Strom eine Stunde reicht.
- **Den Rückweg vergessen.** Ein Draht von der Batterie zur Lampe reicht
  nicht: Ohne den Weg zurück zum anderen Pol fließt kein Strom.

## Quiz

{{< quiz >}}

## Wie es weitergeht

In Lektion 2, **Ohmsches Gesetz und Leistung**, finden wir heraus, was
bestimmt, wie viel Strom fließt: der **Widerstand**. Du siehst, warum die Lampe
genau 300 mA zog, warum ein Widerstand warm wird und wie viel Energie eine
Batterie wirklich speichert.
