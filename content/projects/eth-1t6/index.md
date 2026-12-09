---
build:
  publishResources: false
title: "ETH_1T6 — 1.6 Tb/s Ethernet, with time you can prove"
layout: article
weight: 6
estado: "IEEE 1588 precision time on silicon (9 Dec): timestamps exact with FEC, every frame's timing self-verified, 312.8 billion frames per hour with zero errors · one-step transparent clock in verification"
hidecover: true
seotitle: "ETH_1T6: 1.6 Tb/s Ethernet MAC, PCS, RS-FEC and IEEE 1588 precision time IP core — Hercoss"
summary: "The Ethernet interface of the HERCOSS Exxo A1: one core from the frame to the lane, with MAC, PCS, RS-FEC, flow control and IEEE 1588 precision time. Designed from a blank page and owned by Hercoss. On silicon its timestamps stay exact with FEC on, 120.000 ns for every frame, and the core checks the timing of every frame in hardware: 312.8 billion frames in one hour, none mistimed, zero errors."
datos:
  - "IEEE 1588 precision time on silicon"
  - "Timestamps exact with FEC: 120.000 ns, min = max"
  - "312.8 bn frames per hour, 0 errors, 0 mistimed"
  - "65 M timestamps cross-checked, all equal"
  - "129.2 Gb/s payload on the prototype"
  - "One-step transparent clock in verification"
---

{{< stats >}}
{{< stat "0" "frames mistimed: the core checked the timing of all 312.8 billion frames of a one-hour run in hardware" >}}
{{< stat "120.000 ns" "loop delay of every PTP frame with FEC on, minimum equal to maximum (6.667 ns spread without the compensation)" >}}
{{< stat "312.8 bn" "frames per one-hour run on silicon, zero errors, four releases in a row" >}}
{{< stat "65 M" "timestamps cross-checked against an independent path in the core, every one equal to the last bit" >}}
{{< /stats >}}

{{< aviso "Patent process in progress" >}}
The architecture of the error-correction receiver is new, and its patent
process is in progress. This page shows what the core achieves; technology
details are withheld until that process allows it. The precision-time results are published; the methods behind them are not.
{{< /aviso >}}

**The Ethernet interface of the HERCOSS Exxo A1. One core from the frame to the
lane: MAC, PCS, RS-FEC, flow control and IEEE 1588 precision time.** Designed
from a blank page, owned by Hercoss, built to be manufactured.

{{< fig "eth-blocks.svg" "Block diagram of the ETH_1T6 core: client, MAC, flow control, PCS, RS-FEC, lanes, precision time unit, register bank, activity gating." >}}

## Why precise time matters

Fast Ethernet is not only about speed any more. **5G and 6G radio, data-centre
fabrics, industrial control and satellites all need every node to agree on the
time, to nanoseconds,** over the same links that carry the data. That is hard
exactly where links are fastest: forward error correction, which every
high-speed link needs, disturbs the timing of the frames it protects.

**ETH_1T6 is built around that problem.** Its timestamps do not move when FEC
is on. And it does not ask you to trust that claim: **the core checks its own
timing on every frame, in hardware, while it runs.**

## New on 9 December: measured on silicon

{{< fig "eth-sil9.svg" "Six figures measured on silicon in our own lab, December 2026." >}}

- **312.8 billion frames in one hour, zero errors.** Repeated on four
  consecutive releases, with and without FEC. Not one bad frame, not one bad
  codeword, alignment never lost.
- **129.2 Gb/s of payload** on the FPGA prototype at a 300 MHz core clock.
- **Every function exercised on the wire:** error injection and recovery, link
  restarts, PAUSE and priority flow control, address filtering, maximum length,
  link fault signalling.
- **Low power by design:** stages with nothing to do stop toggling. **In sixty
  million idle clocks the gated stages loaded zero times.**

## Precision time

{{< fig "eth-ts.svg" "Loop delay of PTP frames with RS-FEC on: 120.000 to 126.667 ns without compensation, 120.000 ns for every frame with it. Measured on silicon." >}}

- **A hardware clock** with sub-nanosecond resolution and fine rate control,
  timestamps in both directions, a pulse-per-second output and input.
- **Exact with FEC.** With FEC on and compensation off, the measured loop delay
  of PTP frames spreads over 6.667 ns. **With ETH_1T6's compensation it is
  120.000 ns for every frame: minimum and maximum equal.**
- **Self-verified.** The core verifies the transmit time of every frame in
  hardware. **In a one-hour run it checked all 312.8 billion frames and
  disagreed with none.** Sixty-five million timestamps were cross-checked
  against an independent path in the same core: all equal, to the last bit.
- **One-step transparent clock (in verification).** The core writes the time
  into PTP frames as they pass, so a network of these ports distributes time
  without software in the path.

## Built for production

- **One core, one owner:** no licensed blocks inside.
- A register bank with status, counters and interrupt for every function.
- Portable RTL: the same design on FPGA today and in the A1 silicon.
- A regression suite and a hardware self-test that runs on the real device.
- **Every release is closed on silicon before the next one starts.**

## Roadmap

{{< fig "eth-road9.svg" "Seven steps: five proven on silicon, the one-step transparent clock in verification, 1.6 Tb/s on silicon next." >}}

| Step | Status |
|---|---|
| MAC, PCS, RS-FEC, lane alignment | **Silicon-proven** |
| Flow control, statistics, filters | **Silicon-proven** |
| IEEE 1588 clock and timestamps | **Silicon-proven** |
| Timestamps exact with FEC | **Silicon-proven** |
| Self-verified timing of every frame | **Silicon-proven** |
| One-step transparent clock | In verification |
| 1.6 Tb/s mode on silicon | Next: needs a full-rate platform |

## Where we are honest

The figures above come from an FPGA prototype in a 129 Gb/s configuration.
**The 1.6 Tb/s mode is the same design in its widest configuration; it runs in
simulation and will go to silicon on a platform that can carry it.** On the
prototype, FEC runs as error detection; the corrector is verified in
simulation. We publish what we have measured, and we say what we have not.

## 6 December: everything a production chip needs from an Ethernet MAC

A MAC that only moves frames is a demonstration. A MAC that ships in a chip
must also count, filter, police, pause and report. **On 6 December the core
gained that complete feature set, and all of it was proven on silicon in one
session.**

{{< fig "eth-mac.svg" "The production MAC feature set on the running link in silicon, followed by a one-hour run on an external wire. our lab board, 300 MHz." >}}

- **Complete traffic statistics:** frame counts, sizes and error classes, the
  numbers that network software and operators rely on.
- **Address filtering:** unicast, multicast and broadcast.
- **Maximum frame length enforcement.**
- **Flow control, classic PAUSE and per-priority PFC:** the link was paused and
  released **without losing or corrupting a single frame.** Per-priority flow
  control is what lossless data-centre and AI fabrics are built on.
- **Link fault signalling:** local and remote faults are detected and reported.

| Result | Measured in silicon, our lab board, 300 MHz |
|---|---|
| Feature checks | **Every check passed** |
| One-hour run on an external wire | **312.8 billion frames, zero errors** |
| Payload during that hour | **129 Gb/s** |

The silicon runs check exact frame-by-frame accounting: a result counts only
when the numbers at both ends add up.

## From data in to 1.6T lanes out

{{< fig "eth-path.svg" "Everything between the chip's data and the 16 line lanes is Hercoss's own design. Green: proven on silicon in the scaled configuration. Blue: emulation." >}}

The HERCOSS 1.6T Ethernet core is a **complete Ethernet link-layer IP core for
1.6 terabits per second**, the newest Ethernet generation, written from scratch
by Hercoss for the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/) chip. It covers
everything between the chip's data and the optical or electrical lanes:

- **MAC:** frame handling, with the production feature set above.
- **PCS:** line coding and distribution over the lanes, with automatic lane
  lock, deskew and reordering.
- **RS-FEC:** Reed-Solomon forward error correction. It repairs damaged
  codewords up to the limit of the standard code and reliably flags anything
  beyond it. Its engines have power-saving control.
- **Software register interface:** counters, events and full control from
  software.

**It is scalable by design:** the same source runs from a narrow test
configuration up to the full 1.6T width. **It is not a wrapper around
third-party IP. Every block is ours.**

## Why it matters

1.6T Ethernet is the link that **AI clusters and data centres are moving to
now.** At that speed, the logic that frames, protects and aligns the data is one
of the hardest digital blocks in a chip, and **very few companies have their own
implementation.** Owning the core means the A1 **does not depend on
third-party licences for its fastest interface.**

At 1.6 Tb/s a controller can no longer handle one frame at a time: every clock
cycle carries 4,096 bits, enough for several complete frames to start and end
inside the same cycle. The core is built for that from the start, and its width
matches eight lanes of the [NOC_512](/projects/noc-512/) network, so data moves
between the port and the rest of the chip without conversion.

{{< fig "eth-cycle.svg" "One clock cycle at 1.6 Tb/s: 4,096 bits, eight network lanes, several frames. Conceptual." >}}

## How it is validated

- **The development board cannot run 1.6T line rate.** Its FPGA is far smaller than the A1. So **every function is proven on real
  silicon in a scaled-down configuration, at the same 300 MHz clock.**
- **The full 1.6T width and lane structure are proven in simulation and
  emulation**, with the same source that goes to silicon.
- **Every release passes long automated test campaigns** before it reaches the
  board.

We keep the two kinds of evidence visibly apart: an emulation number is never
presented as a silicon number.

## Six milestones, November to 6 December

{{< fig "eth-milestones.svg" "From first silicon to a production MAC. Every one-hour run: zero errors." >}}

| When | Milestone | Result |
|---|---|---|
| Nov 2026 | **First silicon** | 236.8 Gb/s at first pass, then 258.3 Gb/s of payload checked at 300 MHz; one hour: about 626 billion frames, zero errors |
| Nov 2026 | **Complete software register interface on silicon** | Including an external wire loop, induced line errors and recovery; one hour: 626 billion frames, zero errors |
| Nov 2026 | **1.6T lane structure on silicon** | Two flows, 16 lanes: 326.4 Gb/s of line checked bit for bit; one hour: over 1 trillion lane words, none wrong |
| Dec 2026 | **Forward error correction on silicon** | Errors corrected up to the standard's limit, anything beyond reliably flagged; one hour: 313 billion frames and 108 billion codewords, zero errors |
| Dec 2026 | **Power-saving control** for the error-correction engines | Verified in emulation |
| 6 Dec 2026 | **Production MAC feature set on silicon** | Statistics, filtering, frame length, PAUSE and PFC, fault signalling: every check passed; one hour on an external wire: 312.8 billion frames, zero errors, 129 Gb/s payload |

## Engineering quality

- **Timing closed at 300 MHz on the board with zero failing paths**, after a
  dedicated clean-up round. The problems were found with Hercoss's own analysis
  tools and **fixed in the design, not hidden by lowering the clock.**
- **Each feature has its own automated test bench across all supported
  widths**, and the silicon runs check exact frame-by-frame accounting.

## Deep dive: the error-correcting receiver (2 December)

{{< fig "eth-evidence.svg" "Two kinds of evidence, kept apart: what ran in silicon, and what was established in simulation and compiled emulation of the real design." >}}

Everything below is measured. We keep two kinds of evidence visibly apart:
what ran **in silicon**, on an FPGA in our lab, and what was established in
**simulation or compiled emulation** of the real design. An emulation number is
never presented as a silicon number.

### In silicon: the reworked correction engine is back

The correction engine was rewritten during the receiver architecture work
described below. The scaled correcting link was rebuilt with it and run again
on the FPGA at 300 MHz. **Measured in silicon on 1 December:**

| Result | Measured in silicon |
|---|---|
| One-hour endurance run, correction active | **312.8 billion frames, 108 billion codewords, zero errors** |
| Damaged codewords | 1 to 15 damaged symbols: **all repaired**. 16: detected and flagged |
| Restart protection | After every loss and recovery of the lanes, the receiver marks its first words instead of trusting them: **seen in silicon on 4 of 4 forced restarts**, followed by 452 million clean frames |

The frame and codeword counts match the run of the earlier design to within a
rounding error, so **the rewrite cost nothing** in the scaled configuration.
This silicon build is the scaled one-flow link, not the full two-flow receiver.

### In silicon: the full 16-lane structure

The first results on this page came from a scaled 8-lane configuration. The
**16-lane transmit structure with lane alignment** has since run on the same
an FPGA in our lab at 300 MHz:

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
| **More than 780 million codewords through the complete link** | Compiled emulation of the real design, transmit to receive |
| **About 62 billion data blocks delivered; none wrong without a flag** | Every block is either the one sent, or marked as an error. Zero exceptions |

The last line is the property that matters most in a link: **the receiver may
give up on data that is beyond repair, but it never hands over corrupted data
as good.** It held in every run, including runs deliberately overloaded far
beyond the design point.

### A new receiver architecture, measured rather than estimated

At 1.6T a receiver must repair a continuous stream of damaged codewords. The
conventional answer is to add more full decoders, which costs area and power.
**Our receiver takes a different route (patent process in progress), and we
measured what it buys.**

The test condition is **the worst case the link is designed for**, not a
comfortable one: random line errors at a bit error rate of 2.4 × 10⁻⁴ before
correction, the level this class of FEC is specified to work at.

{{< fig "eth-rx.svg" "Codewords the receiver could not serve in time, at the worst-case error rate the link is designed for. Emulation." >}}

| Measured by emulation | Codewords the receiver could not serve in time |
|---|---|
| Starting point, three days earlier | 1 in 4,800 |
| After the architecture work, **same number of decoders** | **1 in 8,000,000** |
| Recommended configuration, at the design point | **None in 464 million**, across five different error channels |

- **A 1,660-fold improvement in three days, without adding a single decoder.**
- **Our own model gave the improvement before each measurement, and the
measurements matched it, three times in a row.** The
  design is steered by numbers, not by trial and error.
- With long error bursts added on top of the worst-case error rate, the
  recommended configuration still lost nothing.
- **New on 1 December: tested against the industry's own burst model.** Besides
  our own stress profile, we now inject the error-burst model that the IEEE 802.3
  working group uses for 200 Gb/s lanes (error propagation in the receiver
  equalizer, worst-case setting), with both ways of sharing a physical lane and
  with precoding. **The recommended configuration lost nothing in 96 million
  codewords.**
- **New on 2 December: beyond the design point, the margin is measured, not
  assumed.** We pushed the line error rate above what this FEC is specified for
  (emulation, 32 million codewords per row):

  | Line errors | Recommended configuration | A smaller, lower-area configuration |
  |---|---|---|
  | Design point, random | None lost | 1 in 8,000,000 |
  | 10 % above, random | **None lost** | Not run |
  | 22 % above, random plus IEEE bursts | **None lost** | 1 in 94,000 |
  | 22 % above, all random | 1 in 2,300,000 | 1 in 2,000 |

  The smaller configuration falls off a cliff just past the design point; the
  recommended one keeps working, and where it finally starts to give up, every
  affected block is flagged. **Nothing was delivered wrong in any row.**
- In our own analysis, a conventional receiver would need several times as many
  full decoders to reach the same result.

### It meets its speed on real FPGA fabric

The complete correction engine, in the recommended configuration, was placed
and routed on its own on the evaluation FPGA: this is a real implementation, not
an estimate. **It meets 300 MHz.** It occupies about three quarters of that small
device by itself, which is why the complete receiver needs a larger one (see
"What is still ahead").

### A verification method built for this problem

Rare events cannot be studied with ordinary simulation: at a few link cycles
per second, a one-in-a-million event would take months to see once. So we built
a **compiled emulation of the real design**, the same source that goes to
silicon, not a model of it, that runs **about 2,400 times faster** than
simulation: 8,400 link cycles per second per processor core. Many independent
links run in parallel on an ordinary workstation: **32 million codewords in
about an hour.** That is what turned "we estimate" into "we measured".

## Earlier in silicon: the scaled link (26 November)

The core runs today on real silicon, an FPGA in our lab, in a scaled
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
| MAC + PCS on silicon | 236.8 Gb/s at first pass, then, at a quarter of the final width, 258.3 Gb/s of payload, exactly the theoretical figure; about 626 billion frames in one hour, zero errors |
| Software register interface on silicon | Complete register interface, external wire loop, induced line errors and recovery; 626 billion frames in one hour, zero errors |
| Full link layer on silicon | Error correction and lane alignment added: 129 Gb/s through the complete chain, 312 billion frames in one hour, zero errors |
| Error bursts on silicon | Two codewords hit at once, ten times in a row: all repaired at full speed, no frame lost |
| 16-lane structure on silicon | 326.4 Gb/s through the full 16-lane transmit structure with lane alignment; 1.08 trillion words compared, zero differences |
| Complete 1.6T receiver (emulation) | More than 780 million codewords, about 62 billion data blocks, none wrong without a flag |
| New receiver architecture (emulation) | Codewords not served in time: from 1 in 4,800 to 1 in 8,000,000 with the same decoders; none in 464 million in the recommended configuration at the design point, including the IEEE burst model, and none with 10 % more line errors |
| Reworked correction engine on silicon | Rebuilt scaled link at 300 MHz: 312.8 billion frames and 108 billion codewords in one hour, zero errors; restart protection seen on 4 of 4 forced restarts |
| Power-saving control (emulation) | Power-saving control for the error-correction engines, verified in emulation |
| Production MAC feature set on silicon (6 Dec) | Statistics, address filtering, frame length, PAUSE and PFC, fault signalling: every check passed; one hour on an external wire: 312.8 billion frames, zero errors, 129 Gb/s payload |
| Timing clean-up | 300 MHz on the board with zero failing paths, fixed in the design, clock unchanged |

{{< detalle "Why is the latest throughput lower than the earlier one?" >}}
The earlier 258.3 Gb/s run carried the frame controller and the first PCS
stages. The latest run carries the complete link layer, including the
Reed-Solomon decoder and lane alignment, in a configuration scaled to fit
the same FPGA. Both are measured at 300 MHz on the same board. The rate
of the full 1.6 Tb/s datapath will be established on the A1 chip itself.
{{< /detalle >}}

## What is still ahead

We believe in saying what is not done yet.

- **Next: the remaining receive-side conformance items, and further area
  reduction for the chip.**
- **Full-rate 1.6T silicon requires a larger device or the A1 itself.** The
  design is ready for it in simulation and emulation.
- **The new receiver results are emulation and simulation, not silicon.** The
  complete 1.6T correcting receiver is larger than our evaluation FPGA. It will
  be proven in silicon on a larger device or on the A1 chip, which is also where
  its full speed is established.
- **In silicon today:** the production MAC feature set, the software register
  interface, the scaled correcting link with the reworked correction engine and
  the full 16-lane structure, all in scaled configurations at 300 MHz.
- **"None in 464 million" is a bound, not zero:** it shows the loss at the
  design point is below roughly 1 in 150 million (95 % confidence), summed over
  five error channels: random errors (32 million), our own long bursts
  (336 million) and three variants of the IEEE burst model (96 million). Per
  channel the bound is weaker; for random errors alone, 1 in 10 million.
- **Beyond the design point the recommended configuration does lose codewords
  eventually:** 14 of 32 million with 22 % more random errors. All were flagged.
- **The burst channels are our own stress profile and a published model.**
  Neither is a measurement of a real transceiver. The emulation is ready to
  replay a measured error profile as soon as one is available.
- **The cases beyond the design point are stress tests we chose**, not
  normative test conditions.
- **The test channel is internal** to the device, a short external wire on the
  board, or the emulation. Connection to optical or electrical transceivers is
  the next integration step.

## The method

Every result on this page follows the same rule: **simulate it, synthesise
it, then prove it on the board.** Nothing is reported as working until it
has run in silicon with independent counters on both ends of the link, and
every change runs for at least an hour of continuous traffic before it counts. Where silicon cannot show a rare event, the compiled emulation of the same source does, and the page says which is which.

## Built on proven Ethernet

The 1.6T core builds on the Hercoss Ethernet family that already runs on
FPGA silicon: a 40G MAC and PCS that interoperate with a commercial network
card through a one-hour soak with zero errors, 25G Ethernet, a 103 Gb/s
SerDes link, and a precision time (PTP) core. See [High-speed links](/projects/high-speed-links/).

## In the Exxo A1

In the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/), this core drives the
1.6TbE port on eight 224 Gb/s PAM4 lanes, part of up to ~2 Tbps of Ethernet
the chip can carry at once.

*Technology details are withheld while the patent process is in progress.*
For technical or investment enquiries:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
