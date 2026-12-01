---
title: "Hardware is not software"
lesson: 1
seotitle: "Lesson 1: Hardware is not software — HERCOSS University"
summary: "Why code that describes a chip behaves differently from a program, what a logic gate is, and your first circuit, a half adder, written in VHDL, Verilog and SystemVerilog and checked by a simulator."
prereq: "None. Curiosity and a browser are enough."
quiz:
  - q: "In the VHDL half adder, lines 15 and 16 are swapped. What changes in the circuit?"
    options:
      - "The carry is now computed before the sum."
      - "Nothing. Both lines describe hardware that exists at the same time."
      - "The design no longer compiles."
    answer: 1
    why: "Concurrent assignments describe wires and gates, not steps. Their order in the file means nothing to the hardware."
  - q: "What does a half adder output for a = 1 and b = 1?"
    options:
      - "sum = 1, carry = 1"
      - "sum = 0, carry = 0"
      - "sum = 0, carry = 1"
    answer: 2
    why: "1 + 1 = 2, which is `10` in binary: the sum bit is 0 and the carry bit is 1."
  - q: "Which keyword makes a Verilog output follow its inputs continuously?"
    options:
      - "`assign`"
      - "`initial`"
      - "`module`"
    answer: 0
    why: "`assign` is a continuous assignment: a piece of wiring that is always active. `initial` runs once, and only in simulation."
  - q: "Why does the testbench have no ports?"
    options:
      - "Because ports are optional in every design."
      - "Because it is the whole world around the design: nothing sits outside it."
      - "Because the simulator adds them automatically."
    answer: 1
    why: "The testbench is the top of the simulation. It creates the input signals, watches the outputs, and is never turned into hardware."
  - q: "In VHDL, which symbol assigns a value to a signal?"
    options:
      - "`=`"
      - "`:=`"
      - "`<=`"
    answer: 2
    why: "`<=` drives a signal. `=` compares two values, and `:=` assigns to variables and constants."
---

## The idea

A program is a list of instructions. A processor reads them **one after
another**: first line 1, then line 2, then line 3.

A chip is not a list. It is a **circuit**: millions or billions of tiny
switches, transistors, wired together into logic gates. All of them exist at
the same time, and all of them work **at the same time**. When an input
changes, every gate connected to it reacts at once.

A **hardware description language (HDL)** is a way to describe that circuit in
text. It looks like code, but it is closer to a drawing: each line says *"this
wire is connected to the output of that gate"*. A tool called a **synthesizer**
turns the text into real gates, and a **simulator** lets you test it on your
computer before any chip exists.

**Why it matters in a real chip.** On a satellite there is nobody to press a
reset button. The circuit you describe is literally what flies, so you must
understand exactly what hardware your code creates. That is the whole point of
this course, and the last lesson shows how chips like the ones HERCOSS designs
keep working when radiation hits them.

## Two gates are enough to start

A **logic gate** takes bits (0 or 1) and produces a bit:

- **AND** outputs 1 only if **both** inputs are 1.
- **XOR** ("exclusive or") outputs 1 if the inputs are **different**.

Put one of each side by side, feed them the same two inputs, and you have a
**half adder**: the circuit that adds two one-bit numbers. The XOR gives the
**sum** bit and the AND gives the **carry** bit. Try it:

{{< anim name="half-adder" caption="A half adder. Click A or B: both gates react at the same moment, not one after the other." >}}

| a | b | sum (a XOR b) | carry (a AND b) | in decimal |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 + 0 = 0 |
| 0 | 1 | 1 | 0 | 0 + 1 = 1 |
| 1 | 0 | 1 | 0 | 1 + 0 = 1 |
| 1 | 1 | 0 | 1 | 1 + 1 = 2, written `10` |

## The same thing over time

Engineers read circuits as **timing diagrams**: one line per signal, time
running from left to right, high means 1 and low means 0. This is the diagram
the simulator produced when it tried all four input combinations, 10 ns each.
Move the mouse over it to read the values at any moment.

{{< wave src="waves.json" caption="Simulation of the half adder: a and b step through 00, 01, 10, 11. sum is high when they differ, carry only when both are high. Recorded with GHDL." >}}

## The code, line by line

Here is the half adder in the three languages. Pick a tab; every code block on
this page follows your choice.

{{< hdl-tabs "half_adder" >}}

**VHDL, line by line**

- **Lines 1–2** load the standard library that defines `std_logic`, the type of
  a single wire. Almost every VHDL file starts like this.
- **Line 4** starts the **entity**: the outside of the circuit, like the pins of
  a chip. Nothing about what happens inside.
- **Lines 5–10** list the **ports**. `a` and `b` come **in**, `sum` and `carry`
  go **out**, each one wire of type `std_logic`.
- **Line 13** starts the **architecture**: what is inside. A design can have
  several; this one is called `rtl` (register-transfer level, the usual name
  for hardware you can build).
- **Line 15** says: *the wire `sum` is always the XOR of `a` and `b`.* The `<=`
  sign means "is driven by".
- **Line 16** says the same for `carry` with an AND gate.

The key point: **lines 15 and 16 are not steps.** Swap them and you get exactly
the same circuit, because they describe two gates that exist side by side.

**Verilog and SystemVerilog, what is different**

- **Line 1**, `` `timescale 1ns/1ps ``, tells the simulator what `#10` means in the
  testbench: 10 nanoseconds.
- **Lines 2–7** are the **module** header. Verilog puts the outside (ports) and
  the inside in one block, where VHDL uses an entity and an architecture.
- Ports are `wire` in Verilog and `logic` in SystemVerilog. `logic` is the
  newer, simpler type; you will see why in lesson 2.
- **Lines 8–9** use `assign`, a **continuous assignment**: like VHDL's `<=`, it
  is a permanent connection, not an instruction. `^` is XOR and `&` is AND.

## The lab

A design alone does nothing; you need a **testbench**: a second piece of code
that plays the outside world. It sets the inputs, waits, and checks the
outputs against the truth table. Open the testbench file below to read it, and
see what the simulator printed when it ran.

{{< hdl-lab design="half_adder" tb="tb_half_adder" lab="lab.json" >}}

## Exercise

{{< exercise "Your turn: a half subtractor" >}}
A **half subtractor** computes `a − b` for two bits. It has two outputs:
`diff`, which is 1 when the inputs are different, and `borrow`, which is 1 only
when `a = 0` and `b = 1`.

Copy the half adder, rename it `half_subtractor`, and change the two
assignments. Hint: you need XOR, AND and NOT (`not a` in VHDL, `~a` in
Verilog). When the lab opens with student accounts, a hidden testbench will
check your answer and tell you **PASS** or **FAIL**.
{{< /exercise >}}

## Typical mistakes

- **Reading hardware code like a program.** "First the sum, then the carry" is
  wrong. Every assignment is a piece of circuit that is always on.
- **Forgetting lines 1–2 in VHDL.** Without `library ieee; use
  ieee.std_logic_1164.all;` the type `std_logic` does not exist and the
  compiler stops.
- **Using `=` to assign in VHDL.** `=` compares; `<=` drives a signal.
- **Mixing files with and without `` `timescale `` in Verilog.** Icarus warns that
  some modules have no time unit. Put the same line at the top of every file.
- **Driving a Verilog `wire` from an `initial` block, or a `reg` with
  `assign`.** The two kinds of signal have different rules. SystemVerilog's
  `logic` removes most of this trap.

## Quiz

{{< quiz >}}

## What comes next

In lesson 2, **Anatomy of a design**, we open the box: entities and
architectures, modules, ports, and the types `std_logic`, `wire`, `reg` and
`logic`, and why picking the wrong one is the most common beginner error.
