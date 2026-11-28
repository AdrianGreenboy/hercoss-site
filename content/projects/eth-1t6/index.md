---
title: "1.6T Ethernet: 120 million codewords, zero silent errors"
layout: article
weight: 6
estado: "16-lane structure in silicon · complete 1.6T correcting receiver verified end to end in emulation · patent process in progress"
hidecover: true
seotitle: "1.6 Tb/s Ethernet MAC, PCS and FEC IP core, European and in-house — Hercoss"
summary: "Hercoss's own 1.6 Tb/s Ethernet link layer for the HERCOSS Exxo A1. The complete two-flow 1.6T error-correcting receiver is now verified end to end: in more than 120 million codewords and 10 billion data blocks it never delivered corrupted data as good. A new receiver architecture cut the codewords it could not serve in time by a factor of 1,660 in three days, with the same number of decoders. The 16-lane structure has run in silicon at 326.4 Gb/s for over a trillion words with zero differences."
datos:
  - "120 M+ codewords, 0 silent errors"
  - "×1,660 in three days, same decoders"
  - "16 lanes in silicon: 326.4 Gb/s"
  - "312 billion frames, 0 errors (silicon)"
  - "Bit-exact to IEEE 802.3 vectors"
---

{{< stats >}}
{{< stat "120 M+" "codewords through the complete 1.6T link in emulation; never a corrupted block passed on as good" >}}
{{< stat "×1,660" "fewer codewords the receiver could not serve in time, in three days, with the same number of decoders (emulation)" >}}
{{< stat "326.4 Gb/s" "checked through the full 16-lane structure on silicon, 1.08 trillion words, 0 differences" >}}
{{< stat "312 bn" "frames with error correction active on silicon, zero errors" >}}
{{< /stats >}}

{{< aviso "Patent process in progress" >}}
The architecture of the error-correction receiver is new, and its patent
process is in progress. This page shows what the core achieves; technology
details are withheld until that process allows it.
{{< /aviso >}}

## New on 29 November: 120 million codewords, zero silent errors

{{< fig "eth-evidence.svg" "Two kinds of evidence, kept apart: what ran in silicon, and what was established in simulation and compiled emulation of the real design." >}}

### The full 16-lane structure, in silicon

The earlier results on this page came from a scaled 8-lane configuration. The
**16-lane transmit structure with lane alignment** has since run on the same
AMD Versal FPGA at 300 MHz. **Measured in silicon:**

| Result | Measured in silicon |
|---|---|
| Data checked through the 16-lane structure | **326.4 Gb/s** |
| Endurance run | **1.08 trillion words compared, zero differences** |
| Lane handling | All 16 lanes locked, deskewed and put back in order automatically |

### The complete 1.6T receiver, verified end to end

This is the full 1.6T receive structure: two error-correction flows, 16 lanes,
four codewords at a time, with error correction. **All of this is simulation
or emulation, not silicon:**

| Result | How it was established |
|---|---|
| Every correction path agrees with an independent reference decoder | 55,000 random codewords, written separately from the design, every count identical |
| 30 stress configurations pass | Random errors, bursts, destroyed words, cable pulls and re-lock, three datapath widths, one and two flows |
| **More than 120 million codewords through the complete link** | Compiled emulation of the real design, transmit to receive |
| **About 10 billion data blocks delivered; none wrong without a flag** | Every block is either the one sent, or marked as an error. Zero exceptions |

The last line is the property that matters most in a link: **the receiver may
give up on data that is beyond repair, but it never hands over corrupted data
as good.** It held in every run, including runs deliberately overloaded far
beyond the design point.

### A new receiver architecture, measured rather than estimated

At 1.6T a receiver must repair a continuous stream of damaged codewords. The
conventional answer is to add more full decoders, which costs area and power.
**Our receiver takes a different route (patent process in progress), and we
measured what it buys.**

{{< fig "eth-rx.svg" "Codewords the receiver could not serve in time, at the worst-case error rate the link is designed for. Emulation." >}}

| Measured by emulation | Codewords the receiver could not serve in time |
|---|---|
| Starting point, three days earlier | 1 in 4,800 |
| After the architecture work, **same number of decoders** | **1 in 8,000,000** |
| Recommended configuration | **None in 48 million**, with and without error bursts |

- **A 1,660-fold improvement in three days, without adding a single decoder.**
- The test condition is the **worst case the link is designed for:** random
  line errors at a bit error rate of 2.4 × 10⁻⁴ before correction.
- **The improvement was predicted by our own model before each measurement,
  and the measurements landed on the predictions, three times in a row.** The
  design is steered by numbers, not by trial and error.
- With long error bursts added on top of the worst-case error rate, the
  recommended configuration still lost nothing.
- In our own analysis, a conventional receiver would need several times as many
  full decoders to reach the same result.
- **Small and fast:** the complete correction engine, placed and routed on the
  evaluation FPGA, **meets 300 MHz in roughly half of a mid-range device.**

### A verification method built for this problem

Rare events cannot be studied with ordinary simulation: at a few link cycles
per second, a one-in-a-million event would take months to see once. So we built
a **compiled emulation of the real design**, the same source that goes to
silicon, not a model of it, that runs **about 2,400 times faster** than
simulation: 8,400 link cycles per second per processor core. Many independent
links run in parallel on an ordinary workstation: **32 million codewords in
about an hour.** That is what turned "we estimate" into "we measured".

## Earlier: the scaled link in silicon (26 November)

## What it is

The HERCOSS 1.6T Ethernet core is our own implementation of the fastest
Ethernet rate being standardised today: **1.6 terabits per second**. It is a
complete link layer, designed in-house from a blank page for the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/) chip.

{{< fig "eth-stack.svg" "Everything between the chip's internal network and the 16 line lanes is Hercoss's own design." >}}

- **MAC:** frame generation and checking.
- **PCS:** line coding, scrambling and lane distribution.
- **FEC:** Reed-Solomon RS(544,514) forward error correction: encoder, error
  detection and full error correction.
- **Lane alignment:** automatic lock, deskew and reordering of the lanes.
- **Software interface:** a register bank with counters, events and
  interrupts.

**It is not a wrapper around third-party IP. Every block is ours**, and the
architecture of its error-correction receiver is new.

## Why it matters

AI clusters and data centres are moving from 400G and 800G to 1.6T links.
At that speed, the logic that frames, protects and aligns the data is one
of the hardest digital blocks in a chip, and today it is available from only
a handful of vendors. A European, independently developed 1.6T core gives
the HERCOSS Exxo A1 its own high-speed networking, **with no licence
dependency**.

At 1.6 Tb/s a controller can no longer handle one frame at a time: every
clock cycle carries 4,096 bits, enough for several complete frames to start
and end inside the same cycle. The core is built for that from the start,
and its width matches eight lanes of the [NOC_512](/projects/noc-512/)
network, so data moves between the port and the rest of the chip without
conversion.

{{< fig "eth-cycle.svg" "One clock cycle at 1.6 Tb/s: 4,096 bits, eight network lanes, several frames. Conceptual." >}}

## Measured, not promised

The core runs today on real silicon, an AMD Versal FPGA, in a scaled
configuration that fits the device (one FEC flow, 8 lanes), at a 300 MHz
system clock with measured timing margin. The complete chain runs at once:
MAC, PCS, FEC and lane alignment.

{{< fig "eth-hour.svg" "One hour at full load on the FPGA board, with independent counters at both ends of the link." >}}

| Result | Measured in silicon |
|---|---|
| Sustained payload | **129 Gb/s** through MAC + PCS + FEC + lane alignment |
| One-hour endurance run | **312 billion frames, zero errors** |
| Codewords checked in that hour | **108 billion, zero bad** |
| Error correction | **1 to 15 symbol errors per codeword: all corrected, no frame lost** |
| Beyond the code's limit | 16 symbol errors: detected and flagged, never delivered as good data |
| Several damaged codewords at once | **Repaired together, at full speed** |
| Lane handling | Lanes shuffled, shifted and skewed on purpose: locked and reordered automatically |
| Timing | Closes at 300 MHz with measured margin |

### It corrects errors, in hardware, at speed

We inject errors into the running link on purpose, from software, with full
control over how many symbols are hit and where. With correction active,
damage that would destroy frames is repaired on the fly: the receiver
reports the repaired codewords and the application loses nothing.
Throughput does not change.

### It knows its own limit

{{< fig "eth-fec.svg" "Symbol errors injected per codeword on the running link. 1 to 15: repaired. 16: declared uncorrectable, never passed on." >}}

The code can repair up to 15 symbol errors per codeword. We tested every
case, 1, 2, 3 … 15: all repaired. At 16 the core does exactly what it must: it declares
the codeword uncorrectable and marks the data as invalid. **In every test,
corrupted data was never passed on as valid.**

### It keeps up when errors come in bursts

Real links do not fail one codeword at a time. On silicon we hit two
codewords at the same instant, then repeated it ten times in a row: **every
codeword was repaired, with no frame lost.** A compact receiver that keeps
up with bursts tolerates far more errors than its size suggests.

{{< fig "eth-burst.svg" "Two codewords damaged at the same instant, ten rounds in a row, on the running link in silicon." >}}

### It follows the standard bit for bit

{{< fig "eth-vectors.svg" "The transmit path reproduces the official reference test vectors exactly." >}}

The transmit path reproduces the official IEEE 802.3 reference test vectors
for 200G, 400G and 800G, and the published example vectors of the 1.6T draft
standard (P802.3dj), exactly.

## How we got here

| Step | Milestone |
|---|---|
| MAC | Frame controller complete and verified in simulation at four datapath widths, including the full 1.6 Tb/s width; from first line to timing-clean design in a single working session |
| MAC + PCS on silicon | At a quarter of the final width: 258.3 Gb/s of payload, exactly the theoretical figure; 625 billion frames in one hour, zero errors |
| Full link layer on silicon | Error correction and lane alignment added: 129 Gb/s through the complete chain, 312 billion frames in one hour, zero errors |
| Error bursts on silicon | Two codewords hit at once, ten times in a row: all repaired at full speed, no frame lost |
| 16-lane structure on silicon | 326.4 Gb/s through the full 16-lane transmit structure with lane alignment; 1.08 trillion words compared, zero differences |
| Complete 1.6T receiver (emulation) | More than 120 million codewords, about 10 billion data blocks, none wrong without a flag |
| New receiver architecture (emulation) | Codewords not served in time: from 1 in 4,800 to 1 in 8,000,000 with the same decoders, none in 48 million in the recommended configuration |

{{< detalle "Why is the latest throughput lower than the earlier one?" >}}
The earlier 258.3 Gb/s run carried the frame controller and the first PCS
stages. The latest run carries the complete link layer, including the
Reed-Solomon decoder and lane alignment, in a configuration scaled to fit
the same FPGA. Both are measured at 300 MHz on the same board. The rate
of the full 1.6 Tb/s datapath will be established on the A1 chip itself.
{{< /detalle >}}

## What is still ahead

We believe in saying what is not done yet.

- **The new receiver results are emulation and simulation, not silicon.** The
  complete 1.6T correcting receiver is larger than our evaluation FPGA. It will
  be proven in silicon on a larger device or on the A1 chip, which is also where
  its full speed is established.
- **In silicon today:** the scaled correcting link (one error-correction flow,
  8 lanes) and the full 16-lane structure.
- **"None in 48 million" is a bound, not zero:** it shows the loss is below
  roughly 1 in 10 million. A run of several hundred million codewords is in
  progress to tighten it.
- **The error bursts used are our own stress profile.** The measurement will be
  repeated with the error profile of the real transceiver when it is available.
- **The test channel is internal** to the device or to the emulation.
  Connection to optical or electrical transceivers is the next integration
  step.

## The method

Every result on this page follows the same rule: **simulate it, synthesise
it, then prove it on the board.** Nothing is reported as working until it
has run in silicon with independent counters on both ends of the link, and
every change runs for at least an hour of continuous traffic before it counts. Where silicon cannot show a rare event, the compiled emulation of the same source does, and the page says which is which.

## Built on proven Ethernet

The 1.6T core builds on the Hercoss Ethernet family that already runs on
FPGA silicon: a 40G MAC and PCS that interoperate with a commercial network
card through a one-hour soak with zero errors, 25G Ethernet, and a 103 Gb/s
SerDes link. See [High-speed links](/projects/high-speed-links/).

## In the Exxo A1

In the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/), this core drives the
1.6TbE port on eight 224 Gb/s PAM4 lanes, part of up to ~2 Tbps of Ethernet
the chip can carry at once.

For technical or investment enquiries:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
