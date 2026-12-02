---
title: "Charge, voltage and current"
lesson: 1
seotitle: "Lesson 1: Charge, voltage and current — HERCOSS University"
summary: "What actually moves in a wire, what a volt and an ampere are, why a circuit has to be closed, and your first circuit, a flashlight, simulated in ngspice."
prereq: "None. Curiosity and a browser are enough."
quiz:
  - q: "A multimeter shows 4.5 V. What exactly has it measured?"
    options:
      - "How much electricity is stored at one point of the circuit."
      - "The difference between two points: the one under the red probe and the one under the black probe."
      - "How many electrons pass through the meter per second."
    answer: 1
    why: "A voltage is always between two points. A single point has no voltage on its own; we only give it one by agreeing on a reference, ground."
  - q: "0.3 A flows for 2 ms. How much charge has passed?"
    options:
      - "0.6 mC (0.0006 coulombs)"
      - "0.15 C"
      - "6 C"
    answer: 0
    why: "Charge = current × time = 0.3 C/s × 0.002 s = 0.0006 C. That is exactly the 5.999e-04 the simulator printed for `charge` in the lab."
  - q: "In a loop of battery, switch and lamp, the current before the lamp is 300 mA. How much comes out of the lamp?"
    options:
      - "Less, because the lamp uses up some of the current."
      - "300 mA. The lamp turns energy into light and heat, but every charge that enters also leaves."
      - "Zero: the lamp uses it all."
    answer: 1
    why: "Charge is not used up. In a single loop the same current flows through every part. What the lamp takes is energy, which is what the voltage measures."
  - q: "What does the battery supply to the circuit?"
    options:
      - "The electrons: without the battery the wire would be empty."
      - "The push (energy) that makes the charges already in the wire move."
      - "Current that is stored inside it, like water in a bottle."
    answer: 1
    why: "A copper wire is full of free electrons whether a battery is connected or not. The battery provides the push, the voltage, that sets them moving around the loop."
  - q: "In the stairs animation, the red probe is on 0 and the black probe on c. What does the meter read?"
    options:
      - "4.5 V"
      - "0 V"
      - "−4.5 V"
    answer: 2
    why: "The meter shows V(red) − V(black) = 0 − 4.5 V = −4.5 V. Swapping the probes only changes the sign."
---

## The idea

Everything electronic, from a flashlight to the chips HERCOSS designs, runs on
three ideas: **charge**, **current** and **voltage**. Every later lesson builds
on them, so this one takes its time and does not use a single formula you
cannot check in your head.

The short version:

- **Charge** is what moves: in a metal wire, electrons.
- **Current** is how much charge passes a point every second.
- **Voltage** is the push that makes it move, and it is always measured
  **between two points**.

**Why it matters in a real system.** On a satellite there is nobody to swap a
fuse or wiggle a cable. Every board that flies was designed by someone who
knew, for every wire, how much current it carries and what voltage it sits at.
That is where this course ends, and it starts here.

## Charge: what moves

Matter is made of atoms, and atoms contain negative **electrons** and a
positive nucleus. In most materials the electrons are held tightly. In metals
such as copper, some of them are free to wander from atom to atom. A copper
wire is therefore **full of free electrons, all the time**, whether or not it
is connected to anything.

Charge is measured in **coulombs (C)**. One electron carries a tiny charge,
about 1.6 × 10⁻¹⁹ C, so one coulomb is roughly **6 × 10¹⁸ electrons**, six
billion billion.

## Current: how much charge passes per second

Pick a point in a wire and count the charge that passes it in one second. That
is the **current**, measured in **amperes (A)**:

**1 ampere = 1 coulomb per second.**

Try it: close the switch, change the battery, and watch the current and the
charge per second.

{{< anim name="flashlight" caption="A flashlight: battery, switch and lamp. The dots are charges that are always in the wire; closing the switch lets the battery push them around the loop. More voltage, more current, brighter lamp." >}}

Three things to notice in the animation:

1. **The dots are there before you close the switch.** The battery does not
   fill the wire with charges; it pushes the ones already there.
2. **The current is the same everywhere in the loop.** Charges are not used up
   in the lamp: as many leave it as enter it. What the lamp takes is
   **energy**, which it turns into light and heat.
3. **Open the switch and everything stops at once,** in every part of the
   loop. A current needs a **closed circuit**, a complete path from one
   terminal of the battery back to the other.

**Which way does current flow?** Long before electrons were discovered, people
agreed that current flows from **+ to −**. We now know that in a wire the
electrons actually move the other way, from − to +. Both descriptions give
exactly the same results, and every circuit diagram, datasheet and simulator
uses the old agreement, called **conventional current**. So will we. Press
"Show electrons" to see the difference: the dots turn around, nothing else
changes.

## Voltage: the push, between two points

A battery has two terminals. Chemistry inside it pushes charge from one
terminal to the other, which leaves a difference between them, like the
difference in height between two steps of a staircase. That difference is the
**voltage**, measured in **volts (V)**.

The key word is **between**. A voltage is never "at" one place; it is always
the difference between two points. To make drawings and measurements easier,
we choose one point of the circuit as the reference and call it **ground**, or
**0 V**. When someone says "this point is at 3 V", they mean "3 V above
ground".

A multimeter makes this very concrete. It has **two** probes and shows the
voltage of the red one minus the voltage of the black one. Move them around:

{{< anim name="volt-stairs" caption="Three 1.5 V cells stacked like steps, with a lamp across all of them. The multimeter always shows V(red) − V(black). Shift-click a node to move the black probe." >}}

- Between ground and the top, the three cells add up: **4.5 V**.
- Between a and c there are two cells: **3 V**, wherever that pair sits.
- Both probes on the same point: **0 V**, always.
- Swap the probes and the number turns negative. Nothing in the circuit
  changed; you only asked the question the other way round.

## Fast signal, slow electrons

Here is something that surprises almost everyone. In a 1 mm² copper wire
carrying 1 A, the electrons drift along at about **0.07 mm per second**, much
slower than a snail. Yet a lamp lights the instant you press the switch.

The reason is that the wire is already full. Press on one end of a garden hose
that is full of water, and water comes out of the other end immediately, even
though no single drop has travelled the whole length. In a wire, the **push**
travels at a large fraction of the speed of light; the charges themselves
barely move.

On a printed circuit board, a signal travels about **15 cm per nanosecond**.
That sounds instant, but when HERCOSS designs a link that carries 1.6 terabits
per second, a few centimetres of copper hold several bits at once. Lesson 16
is about exactly that.

## Real numbers

| What | Voltage | Current |
|---|---|---|
| AA cell | 1.5 V | up to about 1 A |
| USB port | 5 V | 0.5 A to 3 A (more with fast charging) |
| Car battery | 12 V | hundreds of amperes when starting |
| Mains socket in Europe | 230 V (alternating) | a few amperes per device |
| A red LED | about 2 V | about 10 to 20 mA |
| The core of a modern processor | under 1 V | tens to hundreds of amperes |

The last row is not a typo. Chips run at very low voltage so that they waste
less energy, which means they need enormous currents to do their work. Getting
100 A into a chip without the voltage sagging is the subject of lesson 17.

**Prefixes you will meet everywhere:**

| Prefix | Symbol | Factor | Example |
|---|---|---|---|
| kilo | k | 1,000 | 1 kV = 1,000 V |
| milli | m | 1/1,000 | 300 mA = 0.3 A |
| micro | µ | 1/1,000,000 | 5 µA, a sleeping sensor |
| nano | n | 1/1,000,000,000 | 1 ns, time for a signal to cross 15 cm of board |

## The lab: your first simulation

Engineers do not build a circuit to find out whether it works; they
**simulate** it first. In this course we use **ngspice**, a free simulator
that descends from SPICE, the program that has been checking circuits since the
1970s.

A circuit for SPICE is a **netlist**: a text file where each line is one
component and the points, called **nodes**, it connects. Here is the flashlight
from the animation as a netlist, and what ngspice printed when it ran it.

{{< spice-lab cir="flashlight.cir" lab="flashlight.json" >}}

**The netlist, line by line**

- **Lines 1–4** start with `*`: they are comments. SPICE ignores them, and the
  first line is always treated as the title.
- **Line 6** is the battery. `Vbat` is its name (the `V` makes it a voltage
  source), `bat` and `0` are the two nodes it connects, and `DC 4.5` says it
  keeps **4.5 V between them**. Node `0` is always ground.
- **Line 7** is the switch `S1`, between node `bat` and node `lamp`. It is
  controlled by the voltage between `ctrl` and `0`.
- **Line 8** is the lamp, `Rlamp`, between `lamp` and ground. For now it
  behaves as a fixed 15 Ω resistance; lesson 2 explains what that means.
- **Line 9** is the "hand": a voltage that goes to 1 at 1 ms and back to 0 at
  3 ms, closing the switch for 2 ms.
- **Line 11** describes the switch: it closes above 0.5 V, has 0.01 Ω when
  closed and 1 GΩ (a billion ohms) when open.
- **Lines 13–21** tell ngspice what to do. `tran 5u 4m` simulates 4 ms in
  steps of 5 µs. The `meas` lines read values off the result: the lamp voltage
  and the current at 2 ms (switch closed) and at 0.5 ms (switch open), and the
  total **charge** that flowed. `wrdata` saves the curves you see in the plot.

**What the simulator says**

- **`i_on = 2.998e-01`**: with the switch closed, 0.2998 A, about **300 mA**,
  flows. That is the same number the animation shows for 4.5 V.
- **`v_lamp_on = 4.497`**: almost all of the battery's 4.5 V is across the lamp.
  The missing 3 mV are across the closed switch, which is not quite perfect.
- **`i_off = 4.5e-09`**: with the switch open, 4.5 nA, a few billionths of an
  ampere, still sneaks through the switch's billion ohms. "Off" in electronics
  almost always means "very small", not zero.
- **`charge = 5.999e-04`**: 0.0006 C passed in total. Check it: 0.3 A for
  2 ms is 0.3 × 0.002 = 0.0006 C. **Charge = current × time**, measured.

Move the mouse over the plot to read the values at any moment: both curves jump
the instant the switch closes, and drop the instant it opens.

The second netlist is the staircase of cells from the animation. Here ngspice
does an **operating point** analysis (`op`): it finds the voltage of every node
once, without time.

{{< spice-lab cir="cells.cir" lab="cells.json" >}}

`v(a)`, `v(b)` and `v(c)` are the voltages of each node **above ground**: 1.5,
3 and 4.5 V. `v(c,a)` is the voltage **between** c and a: 3 V, exactly what the
multimeter showed. And `-i(v1)` says 0.3 A flows out of the cells, the same as
in the flashlight, because it is the same 4.5 V across the same lamp.

**Run it yourself.** ngspice is free for Linux, Windows and macOS. Save a
netlist as a file and run `ngspice -b flashlight.cir`; the output will match
the one above.

## Exercise

{{< exercise "Your turn: batteries and charge" >}}
1. A phone battery is labelled **4000 mAh** (milliampere-hours): it can deliver
   4000 mA for one hour. How many coulombs is that? If the phone draws 0.5 A
   on average, how long does the battery last?
2. Change line 6 of the flashlight netlist to a 9 V battery. **Before** running
   it, predict the current with the switch closed and the charge that flows in
   the 2 ms. Then run it and compare.
{{< /exercise >}}

{{< detalle "Solution" >}}
1. 4000 mAh = 4 A × 3600 s = **14,400 C**. At 0.5 A: 4 Ah ÷ 0.5 A = **8 hours**.
   Note that mAh measures **charge**, not current: it is current × time.
2. Twice the voltage across the same lamp gives twice the current: **600 mA**,
   and twice the charge in the same time: 0.6 A × 0.002 s = **1.2 mC**. ngspice
   prints `i_on = 5.996e-01` and `charge = 1.19982e-03`.
{{< /detalle >}}

## Typical mistakes

- **"The voltage at this point."** A voltage is always between two points. If
  only one is named, the other is ground; say so, or measure with the black
  probe on ground.
- **"Current through the battery is used up by the lamp."** No: in a loop the
  current is the same everywhere. The lamp takes energy, not charge.
- **Confusing mA and A.** 300 mA is 0.3 A, not 300 A. Write the unit next to
  every number, always.
- **Reading mAh as a current.** A 4000 mAh battery does not deliver 4000 mA; it
  holds a **charge** that lasts one hour at that current.
- **Forgetting the return path.** One wire from the battery to the lamp is not
  enough: without the path back to the other terminal, no current flows.

## Quiz

{{< quiz >}}

## What comes next

In lesson 2, **Ohm's law and power**, we find out what decides how much current
flows: **resistance**. You will see why the lamp drew exactly 300 mA, why a
resistor gets warm, and how much energy a battery really holds.
