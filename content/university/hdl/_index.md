---
title: "HDL Design: VHDL, Verilog and SystemVerilog"
course: hdl
weight: 1
summary: "Twelve lessons from \"what is a logic gate\" to designing hardware that survives radiation. You learn the three hardware description languages used in industry side by side, so you can read and write any of them."
---

**Who it is for:** anyone who wants to understand how chips are designed.
You need no electronics background. If you have written a little code in any
language it helps, but it is not required; lesson 1 explains why hardware code
works differently from software anyway.

**What you will be able to do at the end:** describe combinational and
sequential circuits, state machines, memories and pipelines; write testbenches
that check them; move data safely between clock domains; and protect a design
against radiation with triple modular redundancy, error-correcting codes and
fault injection.

**The tools:** every example compiles without warnings in **GHDL** (VHDL-2008)
and **Icarus Verilog** (`-g2012`), the free simulators we use, and the waveforms
you see were produced by them.
