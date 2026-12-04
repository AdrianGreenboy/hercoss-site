---
title: "PCIE_G5: PCIe Gen5 for space, a link that repairs itself, a device that heals itself"
layout: article
weight: 8
estado: "In development — complete PCIe function on silicon at 4 × 16 Gb/s: 98.5 billion words checked, 0 wrong (4 Dec 2026)"
hidecover: true
seotitle: "PCIE_G5: European PCI Express Gen1–Gen5 controller IP for space — Hercoss"
summary: "Hercoss's own PCI Express controller for the HERCOSS Exxo A1, written from scratch in VHDL-2008: all five rates from 2.5 to 32 GT/s, 1 to 16 lanes, COTS and radiation-hardened from one source. Eight days after the first line of code, the whole stack runs on real silicon as a working PCI Express function: a host finds it, configures it, walks its capability list, writes and reads its memory and takes its interrupts. In ten minutes it checked 98.5 billion data words without one wrong, with six reliability functions that standard PCIe does not have, every one measured on the board."
datos:
  - "Designed for PCIe Gen1 to Gen5 · 2.5 to 32 GT/s"
  - "1 to 16 lanes · COTS and rad-hard"
  - "Working PCIe function on silicon, 4 × 16 Gb/s"
  - "98.5 billion words checked, 0 wrong"
  - "1,508,975 MSI interrupts, 0 wrong"
  - "6 reliability functions, measured on silicon"
  - "206 / 206 simulation runs pass"
  - "8 days from first line to working device"
---

{{< stats >}}
{{< stat "8 days" "from the first line of code to a working PCI Express function on real silicon" >}}
{{< stat "98.5 bn" "32-bit words written, read back and checked in ten minutes: zero wrong" >}}
{{< stat "1,508,975" "MSI interrupts sent and checked in the same ten minutes: zero wrong" >}}
{{< stat "6" "reliability functions that standard PCIe does not have, every one measured on the board" >}}
{{< /stats >}}

{{< aviso "Patent analysis in progress" >}}
The reliability functions of PCIE_G5 are under patent analysis. This page says
what they do and what was measured, never how they work.
{{< /aviso >}}

## New on 4 December: a working PCI Express function

**Eight days after the first line of code, the whole PCIE_G5 stack runs on the
board as a working PCI Express function.**

- **A host side found it, configured it and walked its capability list.**
- **It wrote and read its memory and took its interrupts.**
- **In ten minutes it checked 98.5 billion data words without one wrong.**

Along the way the core gained reliability functions that standard PCIe does
not have: **configuration registers that heal their own bit flips, a device
that is set up again by itself when its configuration is lost, flow-control
counters that a lost bit cannot freeze, and completions that never wait for
credits.**

{{< fig "pcie-enum.svg" "On silicon, 4 December 2026: a test host inside the FPGA finds, configures and uses the PCIE_G5 function over the real x4 link, as a computer's driver would." >}}

A test host inside the FPGA does what a computer's driver does: **it finds the
device, sizes and places its memory window, walks the capability list (power
management, MSI, PCI Express), checks the reported link speed and width (x4,
16 GT/s) against the real link, programs the MSI interrupt, and then writes and
reads the device's memory without end, checking every word.**

## From first line to working device in eight days

{{< fig "pcie-timeline.svg" "Every step measured on the board, from the physical layer on 27 November to a working PCI Express function on 4 December." >}}

Every step on this timeline was **measured on real silicon,** on the same
board, before the next one started. **Eight days from the first line of code
to a working PCI Express device, with six reliability functions that standard
PCIe does not have.**

## Built for upsets

In space, a particle hit can flip a bit anywhere: on the line, in a buffer, in
a counter, in a configuration register. A standard PCIe device covers the line
well. For the rest it relies on software noticing a timeout or a vanished
device and resetting it, which takes milliseconds to seconds. **PCIE_G5 is
designed so that each of these upsets is repaired or contained inside the core,
usually within a few clocks, and the link keeps running.**

{{< fig "pcie-survive.svg" "Six reliability functions, each with its result on silicon. Patent analysis in progress." >}}

1. **Configuration that heals itself.** Everything software writes into the
   device's configuration, its address on the bus, its command bits, its
   interrupt settings and its error status, is protected and checked
   continuously. **One flipped bit is corrected in the next clock and never
   becomes visible outside.** With two flipped bits the device does not answer
   at a wrong address: it goes to a safe state that software recognises.
   *On silicon: 2 of 2 injected single upsets healed; a double upset put the
   device in its safe state.* Patent analysis in progress.
2. **A device that is set up again without a reboot.** When the configuration
   could not be healed, the test host saw "unsupported request", let the
   requests in flight finish, enumerated the device again and resumed traffic.
   *On silicon: traffic came back with 0 wrong words (52.4 million words
   checked after the event in one run).* This is what a well-written driver
   should do; **Hercoss makes the device side of it safe: the device is never
   found at a wrong address.** Patent analysis in progress.
3. **A completer that answers for a hung application.** Normally a read that
   the application behind the port never answers becomes a timeout at the far
   end after tens of milliseconds, and then a matter for software. **PCIE_G5
   answers it itself with a clean error after a set time and discards the late
   data.** *On silicon: exactly one error completion sent and seen per injected
   hang.* Patent analysis in progress.
4. **Poison instead of silence.** When the device's own memory detects a bad
   byte while answering a read, the answer is sent marked "poisoned", so the
   receiver knows the data is bad. **Wrong data is never delivered as good.**
   *On silicon: 1 injected memory error, 1 poisoned answer, sent and
   recognised.* Patent analysis in progress.
5. **Flow-control counters that repair themselves.** The counters are checked
   against each other while the link runs, and now the check also repairs them.
   *On silicon, with the worst-case bit upset in a counter:* **with the repair,
   one check failed, one repair was made and traffic went on; without it, that
   class of traffic stopped for good and nothing in the standard reported it.**
   In 600 seconds of full traffic, 214,575 checks passed. Patent analysis in
   progress.
6. **Completions that never wait.** Before it sends a read request, the
   requester makes sure the answer will have room, so the answers never have to
   wait for permission from the other end and can never be left without room.
   *On silicon:* **the clocks in which answers waited for credits fell from
   219 million to 43,092 in the same test.** Throughput went up, and in ten
   minutes not one answer was lost, dropped or late. Patent analysis in
   progress.

Each reliability function was also checked the other way round: **the tests
were run against a deliberately broken copy of the function and had to fail.**
And **a deadlock found in simulation never reached silicon.**

## Ten minutes, 98.5 billion words, zero wrong

{{< fig "pcie-endure.svg" "The ten-minute run of the full PCIe function on silicon: Trenz TE0950 board, AMD Versal xcve2302, four lanes at 16.0000 Gb/s, transceivers in internal loopback." >}}

Board: Trenz TE0950 with an AMD Versal xcve2302. Four lanes at 16.0000 Gb/s,
the transceivers in internal loopback, so the core talks to itself. **All
figures on silicon:**

- **98,505,917,612 words of 32 bits written, read back and checked: 0 wrong.**
- 5,985,123,457 writes and 1,505,334,326 reads, **every read answered right.**
- **1,508,975 MSI interrupts sent and checked, 0 wrong.**
- No error answer, no timeout, no answer lost.
- 214,575 flow-control counter checks passed.
- **Bit error rate below 7.81 × 10⁻¹⁴** (95 % confidence).

**Self-test with injected faults, each seen exactly once:** 1 bad memory byte →
1 poisoned answer; 1 hung read → 1 clean error answer from the watchdog;
2 single configuration upsets → 2 healed; 1 double configuration upset → safe
state → the host set the device up again → traffic on with 0 wrong words.

## Throughput, and the next limit

{{< fig "pcie-thru.svg" "Data written, read back and checked by the test host on silicon, 4 December 2026. A test-design figure, not the link rate: see the text." >}}

**Full PCIe function on silicon, every word checked; throughput 2.5× in one
day, next limit measured and being removed.** The data written, read back and
checked by the test host went from **262 MB/s** in the first version on
4 December to **624 MB/s** the same day and **656.6 MB/s** in the latest one.

This is **not the link rate of the core.** The figure counts each word once,
although it crosses the link twice (written, then read back), and every word is
also checked. The test design is built at Gen4 speed and four lanes with
deliberately small buffers. **On the same board the link itself carried
55.4 Gb/s of checked payload.**

**The board also told us what limits the rate.** The send path is busy in 36 %
of the clock cycles; the rest of the time requests wait for buffer room at the
other end. The next step measures how much buffer buys how much rate, on
silicon. **For a chip that is an area decision, and Hercoss makes it from
measurements.**

## Why we build our own

**PCIe is how a chip talks to storage, accelerators, network cards and other
processors.** A Gen5 x16 port carries about **504 Gb/s of payload in each
direction.**

- **No licence fee per chip.** Every Exxo A1 carries three of these ports
  without paying for them again.
- **Full control of the radiation-hardened version.** A bought controller is a
  black box; ours can be hardened where space needs it.
- **A European source** for a block that is normally bought from a handful of
  IP vendors.
- **The pace is itself evidence:** eight days from the first line to a full
  PCIe function on silicon, with every step measured on the board.

## What it is

**PCIE_G5 is Hercoss's own PCI Express controller core** for the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/) FPGA SoC, written from scratch in
VHDL-2008. One core covers **all five rates, from 2.5 GT/s (Gen1) to 32 GT/s
(Gen5), on 1 to 16 lanes**, and it is being built in two versions from the same
source: a commercial (COTS) one and a radiation-hardened one for space. The
Exxo A1 plan has **three PCIe Gen5 x16 ports.**

Development started on 27 November 2026. **On day one the physical layer ran
error-free for an hour on real transceivers. By day five the data link layer
was complete on silicon. On day eight the whole stack ran on the board as a
working PCI Express function.** The climb from 2.5 GT/s to 32 GT/s, with speed
negotiation and equalization, is proven in simulation.

{{< fig "pcie-a1.svg" "Where PCIE_G5 sits in the HERCOSS Exxo A1: three Gen5 x16 ports between the chip's 512-bit network and the outside world. Plan." >}}

## Earlier silicon and the physical-layer innovations

All of this still holds for the current code.

- **Physical layer, 27 and 30 November:** two one-hour runs, about 390 billion
  words each, zero errors, bit error rate below 1.3 × 10⁻¹⁴.
- **Data link layer:** 170,227,843,570 packets in one hour, none lost, repeated
  or out of order.
- **Flow control:** 41,770,552,938 packets in one hour.
- **Transaction layer with real headers, 3 December:** 9,267,403,958 packets in
  600 s, all in order. With the end-to-end checksum: 9,232,883,646 packets,
  none wrong. One deliberately damaged packet: exactly 1 flagged.

### What is new in the physical and data link layers

7. **Zero words lost on a single-lane upset.** Between two PCIE_G5 ports the
   link can spend one lane's capacity on redundancy. Damage on one lane is then
   repaired at the receiver: nothing is sent again and the link does not
   retrain. *On silicon, 21 runs each: a descrambler upset that otherwise
   damages about 600 words, 0 bad and 0 lost words; one flipped bit, 0 bad and
   0 lost words.* The cost, also measured: payload at four lanes falls from
   55.4 to 41.5 Gb/s. This is a Hercoss mode between Hercoss ports, outside the
   standard. Patent analysis in progress.
8. **Two layers of protection, measured against each other.** The standard's
   retransmission works on silicon. With the Hercoss repair below it, the same
   faults cause no retransmission at all. Patent analysis in progress.
9. **A lane that repairs itself.** Two kinds of receiver upset that normally
   force the whole link to retrain are repaired by the lane itself. *On
   silicon: about 4 and 7 µs of outage on that lane only, and the link never
   left data mode.* Patent analysis in progress.
10. **A link that survives a dead lane.** One of four lanes switched off under
    traffic: the link came back on two lanes after 25 ms without restarting
    link training. *On silicon.* Patent analysis in progress.
11. **One clock from 2.5 to 32 GT/s; equalization that fits any transceiver;
    lanes that fall back into line by themselves.** *In simulation.* Patent
    analysis in progress.
12. **COTS and radiation-hardened from one source.** The hardening functions
    are switches in the same code, not a second design.

*Planned, not written yet:* retiring a damaged lane without any interruption,
per-lane health monitoring, and reads that the core repeats by itself when an
answer is lost.

{{< fig "pcie-upset.svg" "The intention, side by side. Left: a standard link stops on every lane. Right: PCIE_G5 repairs the hit lane locally while the others keep going, as measured on silicon. Concept, not to scale." >}}

### First silicon, 27 November: one hour, zero errors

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

#### Then we hit it on purpose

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

### 30 November: same board, same tests, three days later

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

### From 2.5 to 32 GT/s, in simulation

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
| Physical layer 8 / 16 / 32 GT/s, 1–16 lanes | Written | **On silicon** at 4 × 16 Gb/s; all rates and widths in simulation |
| Physical layer 2.5 / 5 GT/s; speed negotiation; equalization | Written | In simulation |
| Link training (comes up by itself, width, recovery) | Written | **On silicon** |
| Data link layer: framing, checksum, acknowledge, retransmission, flow control | Written | **On silicon**: one hour, 170 billion packets, none lost or repeated |
| Single-lane repair without retransmission (Hercoss mode) | Written | **On silicon** |
| Transaction layer: real packet headers, receive buffers per traffic class, ordering rules, end-to-end checksum (ECRC) | Written | **On silicon**: 9.27 billion packets in 600 s, all in order; 9.23 billion with end-to-end checksum, none wrong |
| Self-repairing flow-control counters (Hercoss) | Written | **On silicon** |
| Configuration space with capability list (power management, MSI, PCI Express) and self-healing registers | Written | **On silicon** |
| Completer (answers reads and writes for the application, watchdog, poison) | Written | **On silicon** |
| Requester (sends reads and writes, checks every answer, never waits for completion credits) | Written | **On silicon** |
| MSI interrupts | Written | **On silicon**: 1,508,975 round trips in 600 s, none wrong |
| Verification | 206 automated simulation runs | All passing |
| More functions, 64-bit address space, extended error reporting, MSI-X | Not started | |
| Test against a commercial PCIe device | Later milestone | Needs a different board |

**Size and pace:** started on 27 November 2026. On 4 December: about 11,300
lines of VHDL-2008 in 47 design files, about 9,100 lines of testbenches, and
about 2,800 lines of on-board test design. **206 automated simulation runs, all
passing.** They cover 1 to 16 lanes and all five rates, and inject faults into
every layer: bit errors and dropped words on the line; upsets in counters,
ledgers and configuration registers; a hung application; bad memory.

## Timing

{{< fig "pcie-timing.svg" "FPGA timing of the physical layer on the AMD Versal xcve2302-1LP, out of context. In this architecture Gen5 needs about 246 MHz and Gen4 about 123 MHz." >}}

On the AMD Versal xcve2302-1LP; **Gen5 needs about 246 MHz in this
architecture.**

- **Physical layer:** 4 lanes at 265 MHz, **16 lanes at 250 MHz.**
- **Data link layer:** 4 lanes at 261 MHz, **16 lanes at 255 MHz.**
- **Transaction layer,** send and receive with end-to-end checksum: both above
  250 MHz.
- **Requester with its answer reservation:** 250.5 MHz.

## Honest limits

- **On silicon so far: 4 lanes at 16 Gb/s, the core against itself** through
  the transceivers' internal loopback. No connector, no cable, no device from
  another vendor. Both ends of every test are PCIE_G5.
- **Designed for PCI Express Gen1 to Gen5; compatibility testing against
  commercial devices is a later milestone.** Between two PCIE_G5 ports it is
  proven.
- **One function, one memory window of 32-bit addresses, one MSI vector,** no
  MSI-X and no extended error reporting yet.
- **The throughput on the board is that of a test design,** not the product
  rate. **Gen5 and 16 lanes are proven in simulation and in timing only.** The
  board available today is limited to four lanes at Gen4 speed.
- **On silicon, all faults were injected by the test design;** no radiation
  test has been done.
- **Start-up at 2.5 GT/s, speed change and equalization: simulation only.**
- **The Hercoss-only functions** (single-lane repair, the counter check) work
  between Hercoss ports and are off towards other devices.
- **Retimers** in the path are not supported yet.

## Roadmap

1. **Done, 27–30 Nov 2026:** physical layer on silicon, complete in simulation
   (all five rates), timing closed at 16 lanes.
2. **Done, 30 Nov – 2 Dec 2026:** data link layer on silicon: single-lane
   repair, retransmission, flow control, counter check.
3. **Done, 2–4 Dec 2026:** transaction layer on silicon: real packets,
   ordering, end-to-end checksum, self-repairing counters, configuration space
   with capability list and self-healing registers, requester, completer, MSI.
   **A working PCIe function, 98.5 billion words checked without error.**
4. **Next:** throughput measured against buffer size on silicon, and the limit
   removed; reads repeated by the core when an answer is lost.
5. **Transaction layer on the chip's 512-bit network
   ([NOC_512](/projects/noc-512/));** Root Complex and Endpoint in one core;
   64-bit addressing, MSI-X, extended error reporting.
6. **More radiation functions:** retiring a damaged lane without dropping the
   link, per-lane health monitoring, fast re-link after an upset.
7. **PCI-SIG membership and specification;** test against commercial devices
   on a board with a PCIe connector.
8. **Gen5 and 16 lanes on a larger FPGA board,** then
   [Exxo A1](/projects/hercoss-exxo-a1/) silicon.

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
