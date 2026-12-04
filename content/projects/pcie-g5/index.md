---
title: "PCIE_G5: PCIe Gen4/Gen5 for space, a link that repairs itself"
layout: article
weight: 8
estado: "Complete PCIe stack on silicon · x4 at 16 GT/s (Gen4 rate) · enumerates itself over its own link, MSI interrupts · 94 billion words, 0 errors · 627 MB/s checked (4 Dec 2026)"
hidecover: true
seotitle: "PCIE_G5: European PCI Express Gen4/Gen5 controller IP for space — Hercoss"
summary: "Hercoss's own PCI Express controller for the HERCOSS Exxo A1, written from scratch in VHDL-2008 without vendor PCIe hard blocks or licensed IP. Eight days after the first line of code, the whole stack runs on real silicon: a x4 link at 16 GT/s per lane, reliable delivery with retries, reads, writes and completions, a configuration space that is enumerated over the link like an operating system would, and MSI interrupts. 94 billion data words written, read back and checked with zero errors, and a configuration that repairs itself every clock cycle."
datos:
  - "Gen4 on silicon · Gen5 (32 GT/s) designed"
  - "Whole stack: physical, data link, transaction, configuration"
  - "Silicon: x4 at 16 GT/s, 94 bn words, 0 errors"
  - "BER < 7.8 × 10⁻¹⁴ on all four lanes"
  - "Enumerated over its own link · MSI"
  - "Self-healing configuration, on silicon"
  - "~200 simulation runs per release"
  - "No licensed IP, no vendor PCIe block"
---

{{< stats >}}
{{< stat "94 bn" "data words written, read back and checked over the real link in 10 minutes: zero wrong, no retries, no timeouts" >}}
{{< stat "< 10⁻¹³" "bit error rate on all four lanes at 16 GT/s per lane: below 7.8 × 10⁻¹⁴" >}}
{{< stat "627 MB/s" "of checked, read-back traffic, 2.4× the previous release" >}}
{{< stat "8 days" "from the first line of code to a PCIe device that enumerates itself over the real link, with interrupts" >}}
{{< /stats >}}

{{< aviso "Patent process in progress" >}}
The reliability functions of PCIE_G5 are part of a patent process in progress.
This page says what they do and what was measured, never how they work.
{{< /aviso >}}

## New on 4 December: a complete PCIe device, on silicon

**PCIE_G5 is no longer only a physical layer. The whole stack now runs on real
silicon:** link training and lane alignment, a data link layer that delivers
reliably with retries, a transaction layer with reads, writes, completions and
flow control, and a configuration space that a host operating system
enumerates. All of it is written from scratch, **without vendor PCIe hard
blocks or licensed IP**, and every release passes a regression of about 200
simulation runs before it goes to the board.

### It finds itself, as an operating system would

{{< fig "pcie-enum.svg" "Version 0.3.7.5 on the AMD Versal FPGA: the core's requester enumerates the core's own completer over the real x4 link at 16 GT/s per lane." >}}

One function talks to itself over the real link. **The core's requester
enumerates the core's own completer, step by step, as an operating system
would:** it reads the device IDs, sizes and places its memory window, walks its
capability list (power management, MSI interrupts, the PCI Express capability)
and checks the link speed and width the device reports. Then the traffic
starts.

### Ten minutes, 94 billion words, zero wrong

{{< fig "pcie-endure.svg" "The endurance run on silicon: continuous writes and reads over the x4 link at 16 GT/s per lane, every word read back and checked." >}}

- **94 billion data words written, read back and checked: zero wrong.** No
  retries, no timeouts.
- **Bit error rate below 7.8 × 10⁻¹⁴ on all four lanes.**
- **MSI interrupts proven end to end:** about 12,000 interrupt round trips with
  zero errors, while the data traffic kept running.
- **x4 link at 16 GT/s per lane (Gen4 rate),** trained by the core and stable.

### 2.4× faster, found by the chip itself

{{< fig "pcie-thru.svg" "Throughput of checked, read-back traffic on silicon: 627 MB/s, 2.4× the previous release." >}}

**627 MB/s of checked, read-back traffic, 2.4× the previous release.** The gain
was found with the core's own hardware counters, which show where the data
path waits. **The next release targets the next bottleneck, which those
counters have already identified,** and measures the real ceiling of the x4
link.

## Built to survive

Most PCIe controllers assume the silicon never flips a bit. **PCIE_G5 is built
for chips that must keep working in space and in harsh environments.** The core
can deliberately inject the faults it is designed to survive, and then proves
on real hardware that each one is detected and handled exactly once, every
run.

{{< fig "pcie-survive.svg" "Faults the core injects into itself on silicon, and the outcome of each." >}}

- **Self-healing configuration.** Everything the operating system programs into
  the device, the address window, the enables, the interrupt settings, is
  checked and corrected every clock cycle. **A single radiation upset is gone in
  the next clock and never visible outside.** A double upset puts the device
  into a defined safe state; the driver side re-enumerates it automatically and
  carries on. **On the board: an injected double upset, automatic recovery, zero
  corrupted data.**
- **A watchdog that answers for a stuck application.** If the logic behind the
  PCIe link hangs, the host gets a clean, standard error at once instead of a
  long timeout.
- **Poison instead of silence.** Data that cannot be trusted is marked as such,
  never delivered as if it were good.
- **Self-checking flow control.** The credit bookkeeping between the two ends of
  the link is audited in operation and repaired if an upset corrupts it.
- **A deadlock caught before it reached hardware.** A rare protocol-level
  deadlock was found by the verification environment and removed from the
  design before it could appear on the board.

## Eight days, from the first line to an enumerated device

{{< fig "pcie-timeline.svg" "From the first line of code on 27 November to a device that enumerates itself on 4 December. Every step on silicon, except the Gen1-to-Gen5 speed negotiation, which is in simulation." >}}

Each version goes **simulation → synthesis → board → published result.** That
is how PCIE_G5 went from a link that trained itself on 27 November to a
complete PCIe device on 4 December: **weeks, not years.**

## 30 November: it holds, and it scales to 16 lanes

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
FPGA timing at 16 lanes at 250 MHz with no failing path.** Gen5 needs about 246 MHz in this architecture.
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

{{< fig "pcie-status.svg" "Every part of PCIE_G5 and its state on 4 December 2026, with the kind of evidence for each." >}}

| Part | State on 4 Dec 2026 | Evidence |
|---|---|---|
| Physical layer, 128b/130b, link training, lane alignment | Written | **On silicon** at x4, 16 GT/s per lane; all rates and 1–16 lanes in simulation |
| Data link layer: reliable delivery with retries, flow control | Written | **On silicon**: 94 billion words, no retries needed, zero errors |
| Transaction layer: reads, writes, completions | Written | **On silicon** |
| Configuration space, enumerated over the link | Written | **On silicon**: IDs, memory window, capability list, link status |
| MSI interrupts | Written | **On silicon**: about 12,000 round trips, zero errors, with traffic |
| Self-healing configuration, watchdog, poison, credit audit | Written | **On silicon**, with faults the core injects into itself |
| Gen1 to Gen5 speed negotiation, equalization | Written | In simulation |
| Gen5 rate (32 GT/s), x8 and x16 links, MSI-X, 64-bit BARs, advanced error reporting | Planned | |
| Against a real host PC or a third-party device; PCI-SIG compliance | Later milestone | Needs a different board |

**Pace:** started on 27 November 2026; eight days later the whole stack runs on
silicon. Every release is first checked by a regression of about 200
simulation runs.

## Timing

{{< fig "pcie-timing.svg" "FPGA timing on the AMD Versal xcve2302-1LP, out of context. Gen5 needs about 246 MHz in this architecture, Gen4 about 123 MHz." >}}

- **128b/130b layer, 4 lanes:** 286 MHz. The first version reached 138 MHz;
  one redesign round later, 286 MHz.
- **8b/10b layer:** 270 MHz at 16 lanes, after three rounds of work.
- **Whole physical layer with link training and equalization:** 4 lanes close
  at 265 MHz; **16 lanes close at 250 MHz with no failing path.**

## Honest limits

- **Validated so far in a loopback on one board:** the core talks to itself
  over the physical link. Not yet against a third-party host or device.
- **32 GT/s (Gen5) is the design target. The rate demonstrated today is 16 GT/s
  (Gen4),** on four lanes: the board available today is limited to four lanes
  and Gen4 speed.
- **Start-up at 2.5 GT/s, speed change and equalization are proven in
  simulation only.**
- **Several protocol details are implemented from the specification** and are
  scheduled for formal verification against the official PCI-SIG documents
  before tape-out.
- **627 MB/s is not yet the ceiling of the link.** It is the checked,
  read-back traffic today; the next release works on the next bottleneck.
- **Retimers** in the path are not supported yet.

## Roadmap

1. **Done, 27 Nov 2026:** first silicon, x4 at 16 Gb/s, link trained by the
   core, one hour with zero errors, self-repair measured.
2. **Done, 28–30 Nov 2026:** complete physical layer, Gen1 to Gen5 speed
   negotiation and equalization in simulation; 16 lanes close timing.
3. **Done, 3–4 Dec 2026, on silicon:** data link layer, transaction layer,
   configuration space, enumeration over the link, MSI interrupts,
   self-healing configuration; throughput × 2.4.
4. **Next, in progress:** the next throughput step, 64-bit hardware statistics
   for long endurance runs, and measuring the real ceiling of the x4 link.
5. **Then:** Gen5 rate (32 GT/s per lane), x8 and x16 links for the A1, MSI-X
   and 64-bit BARs, advanced error reporting.
6. **Operation against a real host PC,** and formal compliance checking against
   the PCI-SIG specification.
7. **Integration into the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/)**
   alongside the [NOC_512](/projects/noc-512/) network on chip, the
   [RV128IMAC](/projects/rv128imac/) processor fabric, the
   [DDRC_72](/projects/ddrc-72/) memory controller and the
   [PQ_LSL](/projects/pq-lsl/) post-quantum security core.

## Part of the Hercoss IP family

PCIE_G5 joins the [Hercoss IP cores](/projects/ip-core-family/) that make up the
Exxo A1: the [RV128IMAC](/projects/rv128imac/) processor, the self-healing
[NOC_512](/projects/noc-512/) network on chip, the [1.6 Tb/s Ethernet](/projects/eth-1t6/)
core, the self-healing [DDRC_72](/projects/ddrc-72/) memory controller and the
[PQ_LSL](/projects/pq-lsl/) post-quantum security core. The
same idea runs through all of them: **a chip for space that keeps working when
a particle hits it**, designed in Europe, in-house.

Interested in the HERCOSS Exxo A1 or PCIE_G5?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
