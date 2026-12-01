---
title: "Hardware ist keine Software"
lesson: 1
seotitle: "Lektion 1: Hardware ist keine Software — HERCOSS University"
summary: "Warum Code, der einen Chip beschreibt, sich anders verhält als ein Programm, was ein Logikgatter ist, und deine erste Schaltung, ein Halbaddierer, in VHDL, Verilog und SystemVerilog geschrieben und mit einem Simulator geprüft."
prereq: "Keine. Neugier und ein Browser reichen."
quiz:
  - q: "Im VHDL-Halbaddierer werden die Zeilen 15 und 16 vertauscht. Was ändert sich an der Schaltung?"
    options:
      - "Der Übertrag wird jetzt vor der Summe berechnet."
      - "Nichts. Beide Zeilen beschreiben Hardware, die gleichzeitig existiert."
      - "Das Design kompiliert nicht mehr."
    answer: 1
    why: "Nebenläufige Zuweisungen beschreiben Leitungen und Gatter, keine Schritte. Ihre Reihenfolge in der Datei bedeutet für die Hardware nichts."
  - q: "Was liefert ein Halbaddierer für a = 1 und b = 1?"
    options:
      - "sum = 1, carry = 1"
      - "sum = 0, carry = 0"
      - "sum = 0, carry = 1"
    answer: 2
    why: "1 + 1 = 2, binär `10`: Das Summenbit ist 0 und das Übertragsbit ist 1."
  - q: "Welches Schlüsselwort lässt einen Verilog-Ausgang seinen Eingängen ständig folgen?"
    options:
      - "`assign`"
      - "`initial`"
      - "`module`"
    answer: 0
    why: "`assign` ist eine kontinuierliche Zuweisung: ein Stück Verdrahtung, das immer aktiv ist. `initial` läuft einmal, und nur in der Simulation."
  - q: "Warum hat die Testbench keine Ports?"
    options:
      - "Weil Ports in jedem Design optional sind."
      - "Weil sie die ganze Welt um das Design ist: Außerhalb davon gibt es nichts."
      - "Weil der Simulator sie automatisch hinzufügt."
    answer: 1
    why: "Die Testbench ist die oberste Ebene der Simulation. Sie erzeugt die Eingangssignale, beobachtet die Ausgänge und wird nie zu Hardware."
  - q: "Welches Zeichen weist in VHDL einem Signal einen Wert zu?"
    options:
      - "`=`"
      - "`:=`"
      - "`<=`"
    answer: 2
    why: "`<=` treibt ein Signal. `=` vergleicht zwei Werte, und `:=` weist Variablen und Konstanten zu."
---

## Die Idee

Ein Programm ist eine Liste von Anweisungen. Ein Prozessor liest sie **eine
nach der anderen**: erst Zeile 1, dann Zeile 2, dann Zeile 3.

Ein Chip ist keine Liste. Er ist eine **Schaltung**: Millionen oder Milliarden
winziger Schalter, Transistoren, zu Logikgattern verdrahtet. Alle existieren
gleichzeitig, und alle arbeiten **gleichzeitig**. Wenn sich ein Eingang ändert,
reagiert jedes damit verbundene Gatter sofort.

Eine **Hardwarebeschreibungssprache (HDL)** beschreibt diese Schaltung als Text.
Sie sieht aus wie Code, ist aber eher eine Zeichnung: Jede Zeile sagt *"diese
Leitung hängt am Ausgang jenes Gatters"*. Ein Werkzeug namens **Synthese** macht
aus dem Text echte Gatter, und ein **Simulator** lässt dich das Ganze auf deinem
Rechner testen, bevor es überhaupt einen Chip gibt.

**Warum das in einem echten Chip zählt.** Auf einem Satelliten drückt niemand
einen Reset-Knopf. Die Schaltung, die du beschreibst, ist buchstäblich das, was
fliegt, also musst du genau verstehen, welche Hardware dein Code erzeugt. Darum
geht es in diesem ganzen Kurs, und die letzte Lektion zeigt, wie Chips wie die
von HERCOSS weiterarbeiten, wenn Strahlung sie trifft.

## Zwei Gatter reichen für den Anfang

Ein **Logikgatter** nimmt Bits (0 oder 1) und liefert ein Bit:

- **AND** liefert nur dann 1, wenn **beide** Eingänge 1 sind.
- **XOR** ("exklusives Oder") liefert 1, wenn die Eingänge **verschieden** sind.

Setze je eines nebeneinander, gib beiden dieselben zwei Eingänge, und du hast
einen **Halbaddierer**: die Schaltung, die zwei einstellige Binärzahlen
addiert. Das XOR liefert das **Summenbit** (`sum`), das AND das
**Übertragsbit** (`carry`). Probier es aus:

{{< anim name="half-adder" caption="Ein Halbaddierer. Klicke auf A oder B: Beide Gatter reagieren im selben Moment, nicht nacheinander." >}}

| a | b | sum (a XOR b) | carry (a AND b) | dezimal |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 + 0 = 0 |
| 0 | 1 | 1 | 0 | 0 + 1 = 1 |
| 1 | 0 | 1 | 0 | 1 + 0 = 1 |
| 1 | 1 | 0 | 1 | 1 + 1 = 2, geschrieben `10` |

## Dasselbe über die Zeit

Ingenieure lesen Schaltungen als **Zeitdiagramme**: eine Zeile pro Signal, die
Zeit läuft von links nach rechts, oben heißt 1 und unten 0. Das ist das
Diagramm, das der Simulator erzeugt hat, als er alle vier
Eingangskombinationen durchprobiert hat, je 10 ns. Fahre mit der Maus darüber,
um die Werte zu jedem Zeitpunkt abzulesen.

{{< wave src="waves.json" caption="Simulation des Halbaddierers: a und b durchlaufen 00, 01, 10, 11. sum ist oben, wenn sie verschieden sind, carry nur, wenn beide oben sind. Aufgezeichnet mit GHDL." >}}

## Der Code, Zeile für Zeile

Hier ist der Halbaddierer in den drei Sprachen. Wähle einen Reiter; alle
Codeblöcke auf dieser Seite folgen deiner Wahl.

{{< hdl-tabs "half_adder" >}}

**VHDL, Zeile für Zeile**

- **Zeilen 1–2** laden die Standardbibliothek, die `std_logic` definiert, den Typ
  einer einzelnen Leitung. Fast jede VHDL-Datei beginnt so.
- **Zeile 4** beginnt die **Entity**: das Äußere der Schaltung, wie die Pins
  eines Chips. Nichts darüber, was innen passiert.
- **Zeilen 5–10** zählen die **Ports** auf. `a` und `b` kommen **herein**
  (`in`), `sum` und `carry` gehen **hinaus** (`out`), jeweils eine Leitung vom
  Typ `std_logic`.
- **Zeile 13** beginnt die **Architecture**: das Innere. Ein Design kann mehrere
  haben; diese heißt `rtl` (Register-Transfer-Level, der übliche Name für
  baubare Hardware).
- **Zeile 15** sagt: *Die Leitung `sum` ist immer das XOR von `a` und `b`.* Das
  Zeichen `<=` bedeutet "wird getrieben von".
- **Zeile 16** sagt dasselbe für `carry` mit einem AND-Gatter.

Der Kernpunkt: **Die Zeilen 15 und 16 sind keine Schritte.** Vertausche sie, und
du bekommst genau dieselbe Schaltung, weil sie zwei Gatter beschreiben, die
nebeneinander existieren.

**Verilog und SystemVerilog, was anders ist**

- **Zeile 1**, `` `timescale 1ns/1ps ``, sagt dem Simulator, was `#10` in der
  Testbench bedeutet: 10 Nanosekunden.
- **Zeilen 2–7** sind der Kopf des **Module**. Verilog fasst Äußeres (Ports) und
  Inneres in einem Block zusammen, wo VHDL Entity und Architecture trennt.
- Ports sind in Verilog `wire` und in SystemVerilog `logic`. `logic` ist der
  neuere, einfachere Typ; warum, siehst du in Lektion 2.
- **Zeilen 8–9** verwenden `assign`, eine **kontinuierliche Zuweisung**: Wie
  VHDLs `<=` ist sie eine dauerhafte Verbindung, keine Anweisung. `^` ist XOR,
  `&` ist AND.

## Das Labor

Ein Design allein tut nichts; man braucht eine **Testbench**: ein zweites Stück
Code, das die Außenwelt spielt. Sie setzt die Eingänge, wartet und vergleicht
die Ausgänge mit der Wahrheitstabelle. Öffne unten die Testbench-Datei, um sie
zu lesen, und sieh dir an, was der Simulator beim Ausführen ausgegeben hat.

{{< hdl-lab design="half_adder" tb="tb_half_adder" lab="lab.json" >}}

## Übung

{{< exercise "Du bist dran: ein Halbsubtrahierer" >}}
Ein **Halbsubtrahierer** berechnet `a − b` für zwei Bits. Er hat zwei Ausgänge:
`diff`, der 1 ist, wenn die Eingänge verschieden sind, und `borrow`, der nur
dann 1 ist, wenn `a = 0` und `b = 1`.

Kopiere den Halbaddierer, benenne ihn in `half_subtractor` um und ändere die
beiden Zuweisungen. Tipp: Du brauchst XOR, AND und NOT (`not a` in VHDL, `~a` in
Verilog). Wenn das Labor mit den Studierendenkonten öffnet, prüft eine
versteckte Testbench deine Lösung und meldet **PASS** oder **FAIL**.
{{< /exercise >}}

## Typische Fehler

- **Hardware-Code wie ein Programm lesen.** "Erst die Summe, dann der Übertrag"
  ist falsch. Jede Zuweisung ist ein Stück Schaltung, das immer eingeschaltet
  ist.
- **Die Zeilen 1–2 in VHDL vergessen.** Ohne `library ieee; use
  ieee.std_logic_1164.all;` gibt es den Typ `std_logic` nicht, und der Compiler
  bricht ab.
- **`=` zum Zuweisen in VHDL verwenden.** `=` vergleicht; `<=` treibt ein Signal.
- **Dateien mit und ohne `` `timescale `` in Verilog mischen.** Icarus warnt, dass
  manche Module keine Zeiteinheit haben. Setze dieselbe Zeile an den Anfang
  jeder Datei.
- **Ein Verilog-`wire` aus einem `initial`-Block treiben oder ein `reg` mit
  `assign`.** Die beiden Signalarten haben unterschiedliche Regeln.
  SystemVerilogs `logic` entschärft diese Falle fast vollständig.

## Quiz

{{< quiz >}}

## Wie es weitergeht

In Lektion 2, **Anatomie eines Designs**, öffnen wir die Kiste: Entities und
Architectures, Module, Ports und die Typen `std_logic`, `wire`, `reg` und
`logic`, und warum die falsche Wahl der häufigste Anfängerfehler ist.
