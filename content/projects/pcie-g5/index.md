---
title: "PCIE_G5: PCIe Gen5 for space, a link that repairs itself"
layout: article
weight: 8
estado: "In development · physical layer complete · 4 × 16 Gb/s on silicon, one hour error-free, repeated with the current code · 16 lanes close timing at 250 MHz · Gen1 to Gen5 speed negotiation in simulation (30 Nov 2026)"
hidecover: true
seotitle: "PCIE_G5: European PCI Express Gen1–Gen5 controller IP for space — Hercoss"
summary: "Hercoss's own PCI Express controller for the HERCOSS Exxo A1, written from scratch in VHDL-2008. One core covers all five rates, from 2.5 GT/s to 32 GT/s, on 1 to 16 lanes, in a commercial and a radiation-hardened version from one source. Two days from the first line of code to a self-training link running error-free on real transceivers, with radiation self-repair measured in microseconds."
datos:
  - "Gen1 to Gen5 · 2.5 to 32 GT/s"
  - "1 to 16 lanes"
  - "Silicon: 4 × 16 Gb/s, 1 hour, 0 errors"
  - "Self-repair in µs, on silicon"
  - "82 / 82 simulation runs pass"
  - "16 lanes: timing closed at 250 MHz"
---

{{< stats >}}
{{< stat "2 days" "from the first line of code to a self-training link running error-free on real transceivers" >}}
{{< stat "0" "errors in two one-hour runs on silicon, three days apart: about 390 billion words each at 4 × 16.0 Gb/s" >}}
{{< stat "~4 µs" "to repair an upset in a receiver on silicon, without leaving data mode; a standard retrain takes milliseconds" >}}
{{< stat "250 MHz" "whole physical layer at 16 lanes closes FPGA timing, zero failing paths; Gen5 needs about 246" >}}
{{< /stats >}}

{{< aviso "Patent analysis in progress" >}}
The new functions of PCIE_G5 listed below are under patent analysis. This page
says what they do and what was measured, never how they work.
{{< /aviso >}}

## New on 30 November: it holds, and it scales to 16 lanes

**Day four of PCIE_G5 brought two results that matter more than a new
feature: the silicon figures hold for today's code, and the complete physical
layer closes FPGA timing at the full 16-lane width.**

### Same board, same tests, three days later: still zero errors

The silicon tests of the first day were run again on 30 November with the code
as it stands after three days, including two blocks of the receive path
reworked for 16 lanes. **All of this is on silicon:**

{{< fig "pcie-repeat.svg" "The first day's silicon tests repeated with the current code on the same board. On silicon, 4 × 16.0 Gb/s." >}}

- **Second one-hour run: 389,812,477,510 test words sent and the same number
  received correct. Zero errors of any kind, zero link recoveries.** Again a
  bit error rate below 1.3 × 10⁻¹⁴ (95 % confidence).
- **Both self-repair cases passed again without a link recovery** (374 and 516
  words affected this time; the figure depends on where the upset falls).
- **Dead lane:** back on two lanes after 25 ms with one recovery, four lanes
  again after restart.

So every silicon figure on this page holds for the current code, not only for
the first day's version.

### 16 lanes: from 13,456 failing paths to zero

{{< fig "pcie-t16.svg" "The whole physical layer with link training and equalization at 16 lanes on the AMD Versal xcve2302-1LP, out of context." >}}

The complete physical layer, with link training and equalization, now **closes
FPGA timing at 16 lanes at 250 MHz with no failing path**, using about 100,000
LUTs, two thirds of this FPGA. Gen5 needs about 246 MHz in this architecture.
The first 16-lane run reached 181 MHz with 13,456 failing paths; **three rounds
of work on 29 and 30 November brought it to zero.**

## What it is

**PCIE_G5 is Hercoss's own PCI Express controller core** for the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/) FPGA SoC, written from scratch in
VHDL-2008. One core covers **all five rates, from 2.5 GT/s (Gen1) to 32 GT/s
(Gen5), on 1 to 16 lanes**, and it is being built in two versions from the same
source: a commercial (COTS) one and a radiation-hardened one for space. The
Exxo A1 plan has **three PCIe Gen5 x16 ports.**

Development started on 27 November 2026. **On the first day the physical layer
ran on real transceivers:** four lanes at 16 Gb/s each on an AMD Versal board,
link trained by the core itself, one hour with zero errors. **Two days in, the
complete physical layer exists:** the link starts at 2.5 GT/s, negotiates width
and speed, equalizes and climbs to the highest rate both sides support, up to
32 GT/s. That climb is proven in simulation.

{{< fig "pcie-a1.svg" "Where PCIE_G5 sits in the HERCOSS Exxo A1: three Gen5 x16 ports between the chip's 512-bit network and the outside world. Plan." >}}

## Why we build our own

**PCIe is how a chip talks to the rest of the computer:** storage,
accelerators, network cards and other processors. A Gen5 x16 port carries
about **504 Gb/s of payload in each direction.**

- **No licence fee per chip.** Every Exxo A1 carries three of these ports
  without paying for them again.
- **Full control of the radiation-hardened version.** A bought controller is a
  black box; ours can be hardened where space needs it.
- **A European source** for a block that is normally bought from a handful of
  IP vendors.
- **Built for space.** A particle hit can knock a high-speed link out of step. A
  standard link then stops and retrains, which takes milliseconds. PCIE_G5 is
  designed so that the most common of these upsets are **repaired locally in
  microseconds**, while data keeps flowing on the other lanes.

## What is new in this core

1. **A lane that repairs itself.** Two kinds of receiver upset that normally
   force the whole link to retrain are repaired by the lane on its own.
   *On silicon:* about 4 and about 7 µs of outage, on the affected lane only,
   the link never left data mode. Repeated on the self-trained link: zero link
   recoveries.
2. **A link that survives a dead lane.** With one of four lanes switched off
   under traffic, the link came back on two lanes after 25 ms without starting
   link training from the beginning. *On silicon.*
3. **Lanes that fall back into line by themselves.** At the lower rates, when
   one lane loses a marker, the receiver re-aligns all lanes inside the running
   data stream. *In simulation, 1 to 16 lanes.*
4. **One clock from 2.5 to 32 GT/s.** Both line codings run on the same core
   clock, so a speed change does not switch clocks inside the core. *In
   simulation; timing closed on the FPGA.*
5. **Equalization that fits any transceiver.** The core runs the whole
   negotiation and only asks the receiver for one number: how good is it now.
   The same core can therefore sit on an FPGA transceiver or on Hercoss's own
   analogue front end in the chip. *In simulation.*
6. **COTS and radiation-hardened from one source.** The hardening functions are
   switches of the same code, not a second design.

*Planned, not written yet:* retiring a damaged lane without any interruption,
per-lane health monitoring, and a radiation-tolerant replay buffer in the data
link layer.

{{< fig "pcie-upset.svg" "The intention, side by side. Left: a standard link stops on every lane. Right: PCIE_G5 repairs the hit lane locally while the others keep going, as measured on silicon. Concept, not to scale." >}}

## First silicon: one hour, zero errors

On 27 November 2026, the day development started, PCIE_G5 ran on a Trenz
TE0950 board with an AMD Versal device: **four lanes at 16.0000 Gb/s each
(measured)**, the transceivers in internal loopback. All figures in this
section are **on silicon.**

{{< fig "pcie-hour.svg" "The one-hour run of the bare datapath: 389,812,475,855 test words sent and the same number received correct, on all four lanes." >}}

- **One-hour run on the link the core trained itself:** 389,812,506,472 test
  words sent and the same number received correct. **Zero errors of any kind on
  any lane, zero link recoveries.** 2.3 × 10¹⁴ bits on the line: a **bit error
  rate below 1.3 × 10⁻¹⁴** (95 % confidence). Payload checked at 55.4 Gb/s.
- An earlier one-hour run of the bare datapath the same day: 389,812,475,855
  words, same result.
- The FPGA build of the board test met timing with 1.4 ns of margin at 125 MHz.
- **Repeated on 30 November with the current code:** a second one-hour run,
  389,812,477,510 words, zero errors, zero link recoveries.

### Then we hit it on purpose

{{< fig "pcie-inject.svg" "Faults injected on silicon while the link carried data. In every injection only the affected lane reported anything; the other three stayed at zero." >}}

| Fault injected on silicon | Result |
|---|---|
| One flipped bit | Detected, attributed to the right lane, link stays up |
| Upset in a receiver's descrambler state | **Repaired by the receiver itself**; 438 words affected (about 4 µs); the link never left data mode |
| Bit slip in one lane's clock recovery | **Repaired by the receiver itself**; 724 words lost (about 7 µs); the link never left data mode |
| Retrain under traffic | 54 million words, none bad or lost |

{{< fig "pcie-train.svg" "A lane switched off under a running link: the link comes back on two lanes after 25 ms with one recovery, then returns to four lanes when the lane is switched on again. Which lane is drawn as switched off is illustrative." >}}

- **One lane switched off under a running link:** back on two lanes after
  25 ms, one recovery, no restart of link training. Traffic on two lanes: zero
  errors at 27.7 Gb/s.
- **Lane switched on again** and link restarted: four lanes, zero errors at
  55.4 Gb/s.

## From 2.5 to 32 GT/s

All results in this section are **in simulation**, 28 November 2026.

{{< fig "pcie-speed.svg" "Speed negotiation between two ports on independent clocks: the link ends at the highest rate both sides support. In simulation." >}}

- Two ports, each on its own clock, **start at 2.5 GT/s, tell each other which
  rates they support and change to the highest common one in a single speed
  change**, with no fall back to the start of link training.
- **Tested combinations:** both up to 32 GT/s → 32; 16 against 32 → 16; 32
  against 8 → 8; 5 against 32 → 5; 2.5 only against 32 → stays at 2.5.
- **At 8 GT/s and above the ports equalize first:** each side tries ten
  transmitter settings of the other, has its receiver score each one, and
  settles lane by lane on the best. In the test every lane wants a different
  setting, and every transmitter ends on the one asked for.
- **After the change:** data both ways with nothing bad or lost, a retrain
  without a second speed change, and link off and on again.

## Where it stands

{{< fig "pcie-status.svg" "Every part of PCIE_G5 and its state on 30 November 2026, with the kind of evidence for each." >}}

| Part | State on 30 Nov 2026 | Evidence |
|---|---|---|
| Physical layer for 8 / 16 / 32 GT/s (128b/130b), 1–16 lanes | Written | **On silicon** at 4 × 16 Gb/s; all rates and widths in simulation |
| Transceiver interface (bit alignment, clock crossing, lane deskew) | Written | **On silicon** |
| Link training, first part: link comes up by itself, width negotiation, recovery | Written | **On silicon**: self-test and one hour, zero errors, zero recoveries; repeated on 30 Nov with the current code |
| Physical layer for 2.5 / 5 GT/s (8b/10b), 1–16 lanes | Written | In simulation; FPGA timing closed at 4 and 16 lanes |
| Link training with all rates: start at 2.5 GT/s, speed negotiation, speed change | Written | In simulation: final rate 2.5, 5, 8, 16 or 32 GT/s depending on what both sides support |
| Equalization (the four phases) | Written | In simulation: every transmitter ends on the setting the receiver across asked for |
| Whole physical layer in one block, 4 and 16 lanes | Written | FPGA timing closed at 250 MHz at both widths (Gen5 needs 246) |
| Data link layer (replay, flow control) | Not started | |
| Transaction layer, configuration space, Root Complex / Endpoint roles | Not started | |
| Test against a commercial PCIe device | Later milestone | Needs a different board |

**Size and pace:** started 27 November 2026; two days later about 5,600 lines
of VHDL-2008 in 28 design files, plus about 3,450 lines of testbenches. **82
automated simulation runs, all passing:** 1, 2, 4, 8 and 16 lanes, all five
line rates, two ends on independent clocks with up to ±5000 ppm offset,
lane-to-lane skew, injected bit errors, damaged ordered sets, links that narrow
and widen again, and the test design that runs on the board.

## Timing

{{< fig "pcie-timing.svg" "FPGA timing on the AMD Versal xcve2302-1LP, out of context. Gen5 needs about 246 MHz in this architecture, Gen4 about 123 MHz." >}}

- **128b/130b layer, 4 lanes:** 286 MHz. The first version reached 138 MHz; one
  redesign round later 286 MHz, with the logic shrinking from 10.7k to 8.3k
  LUTs.
- **8b/10b layer:** 270 MHz at 16 lanes. Three rounds took the 16-lane margin
  from 0.007 ns to 0.298 ns.
- **Whole physical layer with link training and equalization:** 4 lanes close
  at 265 MHz, about 26,000 LUTs; **16 lanes close at 250 MHz with no failing
  path**, about 100,000 LUTs, two thirds of this FPGA.

## Honest limits

- **Only the physical layer exists.** A complete PCIe controller needs the data
  link and transaction layers.
- **On silicon so far:** 4 lanes at 16 Gb/s, the core against itself through the
  transceivers' internal loopback. No connector, no cable, no device from
  another vendor.
- **Start-up at 2.5 GT/s, speed change and equalization are proven in
  simulation only.** The board available today cannot change its line rate
  while running, and it is limited to four lanes and Gen4 speed.
- **In the equalization test the receiver's score comes from a model,** not from
  a real transceiver.
- **The simulations pit the core against itself.** They prove it is consistent,
  not that it is compatible with other vendors' devices.
- **Designed for PCI Express Gen1 to Gen5; compatibility testing against
  commercial devices is a later milestone.**
- **Retimers** in the path are not supported yet.

## Roadmap

1. **Done, 27 Nov 2026, first silicon:** 4 lanes at 16 Gb/s, link trained by the
   core, one hour with zero errors, self-repair measured.
2. **Done in simulation, 28 Nov 2026, complete physical layer:** all five rates,
   speed negotiation, equalization.
3. **Done, 30 Nov 2026, timing of the whole physical layer closed at 16
   lanes.** Next: equalization at every step of the way up; the board test
   through an external cable.
4. **Data link layer with radiation-tolerant replay.**
5. **Transaction layer** on the chip's 512-bit network
   ([NOC_512](/projects/noc-512/)), Root Complex and Endpoint in one core.
6. **More radiation functions:** retiring a damaged lane without dropping the
   link, per-lane health monitoring, fast re-link after an upset.
7. **PCI-SIG membership and specification;** test against commercial devices on
   a board with a PCIe connector and a 100 MHz reference clock.
8. **Gen5 and 16 lanes on a larger FPGA board**, then the Exxo A1 silicon.

## Part of the Hercoss IP family

PCIE_G5 joins the [Hercoss IP cores](/projects/ip-core-family/) that make up the
Exxo A1: the [RV128IMAC](/projects/rv128imac/) processor, the self-healing
[NOC_512](/projects/noc-512/) network on chip, the [1.6 Tb/s Ethernet](/projects/eth-1t6/)
core and the self-healing [DDRC_72](/projects/ddrc-72/) memory controller. The
same idea runs through all of them: **a chip for space that keeps working when
a particle hits it**, designed in Europe, in-house.

Interested in the HERCOSS Exxo A1 or PCIE_G5?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
