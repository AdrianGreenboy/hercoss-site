---
build:
  publishResources: false
title: "PCIE_G5: a complete PCI Express Gen4/Gen5 controller, one hour with zero errors on silicon"
layout: article
weight: 8
estado: "24 Dec 2026: every test passed on silicon, 0 errors, 0 retransmissions · link up, no traffic: three of four stages need their clock in under 1 % of cycles, two never · 21 Dec: standard-conformant by default · 16 Dec: complete transaction layer, link sleep down to L1.2 · 1.5 trillion words in one hour, zero errors · 2.8 GB/s at 16 GT/s on four lanes · Gen5 designed and simulated · COTS and radiation-tolerant"
hidecover: true
seotitle: "PCIE_G5: European PCI Express Gen4/Gen5 controller IP, COTS and radiation-tolerant — Hercoss"
summary: "A complete PCI Express Gen4/Gen5 controller, all three layers Hercoss's own: 1.5 trillion words in one hour on silicon with zero errors, zero retransmissions and zero link recoveries. PCIE_G5 is Hercoss's own PCI Express core for the HERCOSS Exxo A1, written from an empty file, with no third-party IP. On silicon at 16 GT/s on four lanes it moves 2.8 GB/s of data checked word by word, sleeps down to L1.2 when idle (84 % of the time) and wakes in about 21 µs, and its universal receiver accepts any compliant packet stream with zero packets lost. Gen5 (32 GT/s) is designed and simulated. COTS and radiation-tolerant variants from the same source, built for series production."
datos:
  - "Complete PCI Express controller: all three layers our own"
  - "1.5 trillion words in one hour on silicon, 0 errors"
  - "Link sleep down to L1.2 on silicon: 84 % of idle time"
  - "2.8 GB/s on silicon, every word checked"
  - "Universal receiver: 0 packets lost on silicon"
  - "Standard-conformant link behaviour at every speed (20 Dec)"
  - "Standard-conformant by default, no cost in throughput or power (21 Dec)"
  - "Every layer our own: no third-party protocol blocks"
  - "Quiet when the link is: 3 of 4 stages under 1 % clock need, on silicon (24 Dec)"
  - "295 automated regression runs before each release"
  - "COTS and radiation-tolerant from one source"
---

{{< stats >}}
{{< stat "1.5 T" "words moved in a one-hour run on silicon with zero errors, zero retransmissions and zero link recoveries (bit error rate below 7.8 × 10⁻¹⁴)" >}}
{{< stat "84 %" "of idle time in the deepest sleep state of the standard (L1.2), on silicon; back at full operation in about 21 µs" >}}
{{< stat "< 1 %" "of clock cycles needed by three of the four monitored stages with the link up and no traffic, two of them never; measured on silicon (24 Dec)" >}}
{{< stat "2.8 GB/s" "of user data on silicon at 16 GT/s on four lanes, every word written, read back and checked" >}}
{{< stat "1.28 µs" "from a packet leaving to its acknowledgement coming back, across the whole stack and the physical link, on silicon" >}}
{{< stat "295" "automated regression runs before each release, including independent monitors that watch every packet boundary on the wire" >}}
{{< /stats >}}

## New on 24 December: a receive path that goes quiet when the link does {#quiet}

**The latest release of PCIE_G5 passed every test on silicon in our own lab with
zero errors and zero retransmissions,** at 16 GT/s on four lanes, while moving
**more than 2.8 GB/s** of verified data.

{{< fig "pcie-hero24.svg" "The latest release on silicon in our own lab, with our own core at both ends of the link." >}}

### Measured, not assumed

The core now carries a **built-in activity monitor** that reports, stage by
stage, how often each part of the data path really needs its clock. With the
link up but carrying no traffic, **three of the four monitored stages need their
clock in under 1 % of cycles; two of them never.**

{{< fig "pcie-quiet24.svg" "Clock need of the four monitored stages with the link up and no traffic, measured on silicon. Stages are sorted by clock need, not by their place in the core." >}}

In a chip, every one of those idle cycles is a clock that can be switched off,
**without leaving the active link state and without any wake-up delay.** That is
the rest between two packets that the standard's sleep states are too slow to
use.

### Deep sleep that wakes fast

When the pause is longer, the link sleeps. Its lowest-power state is held for
**84 % of the time** under the test's wake cycle and returns to full operation in
**about 21 µs;** the lighter sleep state wakes in **1.3 µs.**

{{< fig "pcie-rest24.svg" "Three ways to rest: quiet with the link active, planned for the chip, and the two sleep states of the standard, measured on silicon." >}}

### More timing headroom

A redesign of the receiver's control logic shortened its longest path by **about
a third in our estimates** and restored comfortable margin in the full design.
**The receiver is no longer what limits the clock speed.**

{{< fig "pcie-path24.svg" "The receiver's longest control path, before and after the redesign. Design estimate." >}}

### Built to the standard, and clear about what is still ahead

The core follows the specification's framing rules **by default at every speed,**
validated by **295 automated regression runs** before each release.

{{< fig "pcie-proof24.svg" "What is measured on silicon, what is a design estimate and what is still a design goal." >}}

Power figures are design estimates until measured on our own chip.
Interoperability with third-party devices is a design goal; current validation
links two instances of our own core.

## New on 21 December: standard-conformant by default, every packet accounted for {#dec21}

**Every layer of PCIE_G5 is our own design, written from scratch for the
HERCOSS chip family:** the physical layer, link training, data link layer,
transaction layer, power management and the test tooling around them. There
are no third-party protocol blocks inside.

{{< fig "pcie-hero21.svg" "PCIE_G5 on silicon in our own lab, 21 December 2026: every layer Hercoss's own, and the newest results." >}}

**Validated on silicon in our own lab** (4 lanes, 16 GT/s per lane, every word
checked):

- **Zero errors:** **61.8 million packets sent and 61.8 million received in
  order,** with nothing lost and nothing resent.
- **51.5 million packets per second** through the data link layer.
- **1.28 µs** from a packet leaving to its acknowledgement coming back, across
  the whole stack and the physical link.
- **2.8 GB/s** of sustained, fully verified read and write traffic with large
  transfers; 1.66 GB/s with a mix of small transfers.
- **Deep sleep on demand:** about **84 % of idle time in the deepest
  low-power state,** back at full speed in about 20 µs; the shallow sleep state
  wakes in **1.25 µs.**
- **Standard-conformant by default, at no cost in throughput or power:** link
  maintenance happens only between packets, exactly as the specification
  requires, as a link to equipment beyond our own chips will need.

{{< fig "pcie-rtt21.svg" "A packet out and its acknowledgement back in 1.28 µs, on silicon; 61.8 million packets sent and received in order, none lost, none resent. Illustration of the result, not of the method." >}}

**Engineered for reliability:**

- **Lossless retraining:** when the link retrains or changes speed, the packet
  in flight is completed first, so nothing is cut and nothing is resent.
  Validated on silicon at the higher speeds and in simulation at the lower ones.
- **Clock differences four times larger than the standard allows** are
  tolerated, even with the longest packets the core sends (verified in
  simulation).
- **292 automated checks** run on every release, including independent monitors
  that watch every packet boundary on the wire.

{{< fig "pcie-clock21.svg" "Top: clock tolerance, four times the standard's limit, verified in simulation. Bottom: the standard-conformant mode is the default on silicon, at the same throughput and power." >}}

**One core, every speed:** 2.5 to 32 GT/s and 1 to 16 lanes from a single
design, for a commercial and a radiation-tolerant (by design) version of the
HERCOSS chip. Silicon results so far are at 16 GT/s on four lanes; the other
speeds, including Gen5, are verified in simulation.

## New on 20 December: a link that behaves exactly as the standard expects {#dec20}

**PCIE_G5 is moving from a working link to a link that behaves exactly as the
PCI Express standard expects,** so it can talk to our own chips and to
equipment from other makers.

{{< fig "pcie-conf20.svg" "Standard-conformant link behaviour: maintenance and clock-compensation sequences only between packets, never inside one, watched by an independent checker. Illustration of the result, not of the method." >}}

- **Standard-conformant link behaviour at every speed.** Maintenance and
  clock-compensation sequences are now placed only between packets, never
  inside one, at the lower and the higher speeds, as the specification
  requires. That is what a device from another maker expects to see on the
  wire.
- **Lossless retraining.** When the link retrains, the packet in progress is
  finished first: **no packet is cut, and none has to be sent again.**
- **One link layer for every speed.** The same data link layer now carries
  traffic at 2.5, 5, 8, 16 and 32 GT/s, from 1 to 16 lanes. Silicon results
  are at 16 GT/s on four lanes; the other speeds run in simulation.
- **No cost in speed or power.** The standard-conformant mode runs at the same
  throughput and with the same low-power behaviour as before.

{{< fig "pcie-retrain20.svg" "Lossless retraining: the packet in progress is finished before the link retrains, then traffic resumes." >}}

{{< fig "pcie-speeds20.svg" "One data link layer for every PCI Express speed from 2.5 to 32 GT/s. Green: validated on silicon in our own lab; blue: verified in simulation." >}}

**Validated on silicon in our own lab (4 lanes):** every transferred word
checked, **zero errors, zero packets resent;** about **2.8 GB/s** of sustained,
fully checked read and write traffic with large transfers and about 1.66 GB/s
with mixed small transfers; link power management with **84 % of idle time in
the deepest sleep state** and wake-up in about 20 µs, with latency-tolerance
negotiation working end to end. **Both the earlier mode and the new
standard-conformant mode pass the full on-chip test suite.**

**Verification:** **287 automated simulation checks** pass on every release,
including a new independent checker that watches every packet boundary on the
wire and fails the moment a sequence lands inside a packet.

**Next:** the standard-conformant behaviour becomes the default, the same
lossless retraining at the lower speeds, and more margin for long transfers
from external devices.

## New on 17 December: a complete PCI Express controller that sleeps and wakes on silicon {#dec16}

**PCIE_G5 is now a complete PCI Express controller.** All three layers of the
standard (physical, data link and transaction) are Hercoss's own work, with no
third-party IP, for PCIe Gen4 (16 GT/s per lane) and Gen5 (32 GT/s per lane),
1 to 16 lanes, in a commercial and a radiation-tolerant version. It is built for
series production, not as a lab demo. All results below were obtained with our
own methods in our own lab, on 4 lanes at 16 GT/s each.

{{< fig "pcie-hero16.svg" "PCIE_G5 on silicon in our own lab, 16 December 2026: the three layers of the standard, all Hercoss's own work, and the headline results." >}}

### One hour, zero errors

In a one-hour endurance run the link moved **1.5 trillion words with zero
errors** (bit error rate below 7.8 × 10⁻¹⁴), **zero retransmissions and zero
link recoveries.** The data link layer carried **51.5 million link-layer packets
per second, all delivered in order.** User data reaches **2.8 GB/s** written and
read back with every word checked, and 1.66 GB/s with mixed small and large
transfers.

{{< fig "pcie-soak16.svg" "The one-hour endurance run on silicon, 4 lanes at 16 GT/s each." >}}

### The link sleeps by itself and wakes on demand

The link now goes to sleep on its own when idle and wakes up when it is needed,
**down to the deepest sleep states of the standard (L1.1 and L1.2).**
Latency-tolerance reporting lets the host decide how deep the link may sleep.
**On silicon, the idle link spent 84 % of its time in the deepest sleep state,
woke in 20 µs from deep sleep and in 1.3 µs from light sleep, and served 32.4
million reads with power management active, all correct.**

{{< fig "pcie-pm16.svg" "Link power management on silicon: share of idle time in the deepest sleep state, and the wake-up times." >}}

### A universal receiver

The core now accepts **any packet stream a standard-compliant device may
send:** packets anywhere in the data word, several packets per word, and
cancelled packets. That means it can talk to equipment from other vendors, not
only to itself. **It passed the same silicon tests with zero packets lost.**

{{< fig "pcie-rx16.svg" "The universal receiver accepts every packet arrangement the standard allows. Illustration of the result, not of the method." >}}

### Also new

- **Complete transaction layer:** configuration space with the full capability
  list, requester and completer with tags, end-to-end CRC protection,
  interrupts (MSI), the ordering rules of the standard, and configuration
  registers that repair themselves after an upset, which matters in space.
- **Today: the low-speed link (2.5 and 5 GT/s).** Every PCIe link starts at the
  lowest speed and raises it afterwards. The same link logic now serves every
  speed, from 1 to 16 lanes (simulation stage; silicon next).
- **270 automated verification tests** run in every release (287 since 20 December).

### What makes it different

- **A lane can fail during operation** in the radiation-tolerant mode without
  losing a single packet and without a retransmission.
- **Self-repairing internals:** flow-control bookkeeping and configuration
  registers check and correct themselves while running.
- **Built-in instruments:** the controller measures its own latency stage by
  stage and profiles its own pipeline in real time, so every buffer is sized
  from measurements, not guesses, which saves silicon area and power.
- **Low power as a design goal at every step,** not an afterthought.

{{< fig "pcie-status16.svg" "Honest status: what runs on silicon, what is verified in simulation, and what comes next." >}}

**Honest status.** Validated on silicon up to 16 GT/s per lane, the limit of our
current test platform. The 32 GT/s (Gen5) path is designed and simulated. Next:
the low-speed link in silicon with the automatic speed change, then tests
against equipment from other vendors, the remaining link states and test modes
of the standard, and the radiation-tolerant build.

## New on 9 December: small packets +47 %, 253 billion words, zero wrong

**Thirteen days after the first line of code, PCIE_G5 runs on silicon at
16 GT/s on four lanes and moves 2802.2 MB/s of data that is written, read back
and checked word by word.** In two days the hard case, a stress mix of small
packets, went **from 1147.6 to 1689.1 MB/s (+47 %)**, and the longest clean run
so far checked **253 billion words without a single wrong one.** Designed for
PCI Express Gen4 and Gen5; compliance testing is planned.

{{< fig "pcie-prog10.svg" "Throughput on silicon from 4 to 9 December 2026: 512-byte payloads reach 2802.2 MB/s, the small-packet mix 1689.1 MB/s. Every word written, read back and checked." >}}

| Date | What changed | 512-byte payloads | Small-packet mix |
|---|---|---|---|
| 4 Dec | First full PCIe function | – | 656.6 |
| 6 Dec | Receive side redesigned after profiling | – | 918.9 |
| 6 Dec | Faster write path in the completer | – | 969.8 |
| 7 Dec | Payloads of 512 bytes | 2037.5 | 1057.5 |
| 7 Dec | COTS variant, four lanes of data | 2295.4 | 1151.1 |
| 8 Dec | Buffers at their measured size | 2782.6 | 1147.6 |
| 8 Dec | Packets back to back on the receive side | 2773.6 | 1264.2 |
| 9 Dec | **Buffers sized for small packets; credit accounting corrected** | **2802.2** | **1689.1** |

- **Large payloads: from 656.6 to 2802.2 MB/s, a factor of 4.3 in five days.**
- **Small packets: +47 % in two days;** a factor of 2.6 since the first full
  function.
- **No packet waits for flow-control credits** in the COTS variant, in either
  kind of traffic. The small-packet mix is writes of 4 to 128 bytes, read back
  in groups; the 512-byte traffic is what a DMA engine produces.

### One core, two variants

{{< fig "pcie-variants.svg" "One core, two variants from the same source: radiation-tolerant and COTS, both measured on silicon on 9 December 2026." >}}

| | Radiation-tolerant | COTS |
|---|---|---|
| Lanes carrying data | 3 of 4 | **4 of 4** |
| Fourth lane | Parity: rebuilds a bad lane at once, nothing sent again | Data |
| Throughput, 512-byte payloads | **2145.0 MB/s** | **2802.2 MB/s** |
| Throughput, small-packet mix | 1461.1 MB/s (+38 %) | **1689.1 MB/s** |

- **Radiation-tolerant:** when one lane goes bad (an upset in space, a marginal
  connector), its data is rebuilt from the other lanes at once. **The link does
  not stop and nothing is sent again.** On 9 December its buffers were sized by the same measurement: **+23 % with
  small packets and +6 % with large payloads in one step, with no more memory
  blocks.** Giving one lane in four to parity, it still moves **77 % (large
  payloads) and 87 % (small packets)** of what the COTS variant moves, and no
  packet waits for credits in either variant.
- **COTS:** all four lanes carry data, **a third more room for payload.**
- **Why it matters:** one design serves a commercial market and a space
  market. **One word in the build selects the variant; the verification, the
  software and the test results are shared.**

### What is new this week

- **Packets back to back.** The receive side now hands the next packet on in
  the very clock cycle after the last word of the one before, and the completer
  takes write data without a pause between packets. Small packets: 1147.6 →
  1264.2 MB/s, proven by a ten-minute run with 190.6 billion words and none
  wrong.
- **Buffers sized for small packets.** The on-silicon buffer sweep was repeated
  with small packets: one buffer had half of what that traffic needs. Sizing it
  by the measurement gave **+34 % on the spot**, and the memory blocks did not
  grow.
- **Flow-control updates sent by need.** The receiver tells the sender sooner
  when it is close to running out of credits, and stays quiet otherwise:
  **+13 % with very small buffers**, and not one update more on the link when
  the buffers are large. At the product's buffer sizes it changes nothing; its
  value is for small, low-area configurations.
- **The core measures how full its own clock cycles are.** That measurement stopped a large redesign, see below.

### A fault found by review, before any customer saw it

When the payload size went from 128 to 512 bytes, one value in the credit
accounting stayed behind. **With a certain mix of packet lengths the core could
have sent more than the other end had offered.** Our own traffic never hit that
mix, so the board never showed it; a device of another vendor could have.

It was found in a code review, **reproduced in a test bench** (1,493 packets
beyond the offer), fixed, and the fix measured on silicon: **full speed, and 0
packets beyond the offer in 214,569 credit audits.** We fix what the tests
cannot see yet, and then we make the tests see it.

### A measurement that saved weeks

{{< fig "pcie-fill10.svg" "How full the clock cycles sent by the core are, measured on silicon. The measurement showed that a planned redesign would not pay off." >}}

The core now counts the words of every packet against the clock cycles that
carried them: **79.8 % full with small packets and 89.1 % with large payloads**
in the COTS variant, 86.6 % and 98.2 % in the radiation-tolerant one. The
planned next step, several packets per clock cycle, would have meant rebuilding
the whole data path for 9 to 13 points of a link that is not full. **The
measurement stopped it.** Engineering time goes where a measurement says it
pays.

## Built like a production core

Every function below ships only after the same gate: **full regression, timing
at 250 MHz, build, self-test and measurement on the board.**

- **Buffers sized on silicon, not on paper.** A sweep on the board measured the
  throughput at every receive-buffer size and found the knee. **The product
  carries exactly that much memory and no more,** and still delivers within
  1.5 % of a build with every buffer at its largest (2782.6 against
  2824.9 MB/s). Memory is silicon area and leakage power.
- **Large payloads end to end.** Max_Payload_Size of **512 bytes** (128 before)
  and read completions of up to 512 bytes (64 before). A 512-byte packet fills
  **84 to 93 % of its clock cycles with payload**, against about 45 % before.
  This one change **doubled the throughput** (969.8 → 2037.5 MB/s).
- **Our benches look for rule violations, not only for wrong data.** A new
  monitor checks the PCI Express ordering rules. It found that the core could
  break one of them under credit pressure (76 and 28 cases in two test runs),
  **before it ever reached a customer.** After the fix: zero.
- **Low power as a design rule.** Wide data paths hold still when they carry
  nothing, ready for clock gating in a chip flow; protected configuration
  storage is rewritten only when something changed. **Every build records a
  power report,** and a lean build removes the measurement logic from the
  product. Tool estimate: **about a quarter of a watt on an FPGA** for the
  core with its test logic; a chip figure does not exist yet.
- **237 simulation runs in the regression, all passing,** among them the
  complete board design in both variants. **Mutation checks:** a deliberate
  error is put into the design and the benches must catch it, for every new
  function.

## Why we build our own

**PCIe is how a chip talks to storage, accelerators, network cards and other
processors.** A Gen5 x16 port carries about **504 Gb/s of payload in each
direction.**

- **No licence fee per chip.** Every Exxo A1 carries three of these ports
  without paying for them again.
- **Full control of the radiation-tolerant variant.** A bought controller is a
  black box; ours can be hardened where space needs it.
- **A European source** for a block that is normally bought from a handful of
  IP vendors.
- **The pace is itself evidence:** eight days from the first line to a full
  PCIe function on silicon, with every step measured on the board.

## What it is

**PCIE_G5 is Hercoss's own PCI Express controller core** for the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/) FPGA SoC, written from scratch in
VHDL-2008. One core covers **all five rates, from 2.5 GT/s (Gen1) to 32 GT/s
(Gen5), on 1 to 16 lanes**, and it is built in two variants from the same
source, both on silicon: a commercial (COTS) one and a radiation-tolerant one for space. The
Exxo A1 plan has **three PCIe Gen5 x16 ports.**

Development started on 27 November 2026. **On day one the physical layer ran
error-free for an hour on real transceivers. By day five the data link layer
was complete on silicon. On day eight the whole stack ran on the board as a
working PCI Express function. By day ten it had profiled its own pipeline on
silicon, and throughput rose by 40 %. By day twelve it moved 2782.6 MB/s.** The climb from 2.5 GT/s to 32 GT/s, with speed
negotiation and equalization, is proven in simulation.

{{< fig "pcie-a1.svg" "Where PCIE_G5 sits in the HERCOSS Exxo A1: three Gen5 x16 ports between the chip's 512-bit network and the outside world. Plan." >}}

## From an empty file to 2.8 GB/s in thirteen days

{{< fig "pcie-timeline.svg" "Every step measured on the board, from the physical layer on 27 November to a working PCI Express function on 4 December, profiled and redesigned on 6 December." >}}

Every step on this timeline was **measured on real silicon,** on the same
board, before the next one started: **27 Nov** physical layer → **1 Dec** data
link layer → **2 Dec** flow control → **3 Dec** transaction layer → **4 Dec**
full PCIe function → **6 Dec** profiled and redesigned, 918.9 MB/s → **7–8 Dec**
512-byte payloads, two variants, buffers sized on silicon, **2782.6 MB/s.**

## A chip that measures itself

{{< fig "pcie-profile.svg" "The engineering method, on silicon: find the real limit, measure what does not help, remove the limit and measure again. Test-design figures." >}}

1. **A PCIe core that measures itself.** The test design has a built-in
   profiler for the transaction pipeline. For every hand-over between the
   blocks of the pipeline it counts, in silicon, how often data moved, waited
   or did not come, and it measures how long a read is under way. **It runs at
   full speed while every data word is still checked.** The limits of the
   design are measured on the chip, not guessed in simulation: **the first
   profile overturned two plausible assumptions, that more buffer and a faster
   completer would help, and pointed to the real limit.** *On silicon,
   5 December 2026.*
2. **Receive side redesigned from the measurement: +40 %.** The receive side
   now serves the requests and the answers of the device side by side, keeping
   every ordering rule of PCI Express. *On silicon, same board, same test:*
   **throughput rose from 656.6 to 918.9 MB/s; the average read time became
   41 % shorter (566 → 336 clock cycles); in ten minutes, 137.9 billion words
   were checked with 0 wrong.** *6 December 2026.*
3. **Silicon area decided by measurement.** Every buffer of the transaction
   layer was doubled and the throughput measured on silicon against each
   buffer, one at a time: **38 measurement points, every data word checked.
   Doubling bought nothing (639 against 656.6 MB/s), so the smaller buffers
   stay.** The decision saves block memory on the chip, and so area and power.
   The same measurement shows the one buffer that may still be worth growing,
   and that is being measured next. *On silicon, 5 December 2026.*

**We doubled every buffer, measured it on silicon, found it bought nothing, and
took it out. Area is decided by data.**

## Built for upsets

In space, a particle hit can flip a bit anywhere: on the line, in a buffer, in
a counter, in a configuration register. A standard PCIe device covers the line
well. For the rest it relies on software noticing a timeout or a vanished
device and resetting it, which takes milliseconds to seconds. **PCIE_G5 is
designed so that each of these upsets is repaired or contained inside the core,
usually within a few clocks, and the link keeps running.**

{{< fig "pcie-survive.svg" "Six reliability functions, each with its result on silicon." >}}

4. **Configuration that heals itself.** Everything software writes into the
   device's configuration, its address on the bus, its command bits, its
   interrupt settings and its error status, is protected and checked
   continuously. **One flipped bit is corrected in the next clock and never
   becomes visible outside.** With two flipped bits the device does not answer
   at a wrong address: it goes to a safe state that software recognises.
   *On silicon: 2 of 2 injected single upsets healed; a double upset put the
   device in its safe state.*
5. **A device that is set up again without a reboot.** When the configuration
   could not be healed, the test host saw "unsupported request", let the
   requests in flight finish, enumerated the device again and resumed traffic.
   *On silicon: traffic came back with 0 wrong words (52.4 million words
   checked after the event in one run).* This is what a well-written driver
   should do; **Hercoss makes the device side of it safe: the device is never
   found at a wrong address.**
6. **A completer that answers for a hung application.** Normally a read that
   the application behind the port never answers becomes a timeout at the far
   end after tens of milliseconds, and then a matter for software. **PCIE_G5
   answers it itself with a clean error after a set time and discards the late
   data.** *On silicon: exactly one error completion sent and seen per injected
   hang.*
7. **Poison instead of silence.** When the device's own memory detects a bad
   byte while answering a read, the answer is sent marked "poisoned", so the
   receiver knows the data is bad. **Wrong data is never delivered as good.**
   *On silicon: 1 injected memory error, 1 poisoned answer, sent and
   recognised.*
8. **Flow-control counters that repair themselves.** The counters are checked
   against each other while the link runs, and now the check also repairs them.
   *On silicon, with the worst-case bit upset in a counter:* **with the repair,
   one check failed, one repair was made and traffic went on; without it, that
   class of traffic stopped for good and nothing in the standard reported it.**
   In 600 seconds of full traffic, 214,575 checks passed.
9. **Completions that never wait.** Before it sends a read request, the
   requester makes sure the answer will have room, so the answers never have to
   wait for permission from the other end and can never be left without room.
   *On silicon:* **the clocks in which answers waited for credits fell from
   219 million to 43,092 in the same test.** Throughput went up, and in ten
   minutes not one answer was lost, dropped or late.

Each reliability function was also checked the other way round: **the tests
were run against a deliberately broken copy of the function and had to fail.**
And **a deadlock found in simulation never reached silicon.**

## Ten minutes, 253.3 billion words, zero wrong

{{< fig "pcie-soak10.svg" "The ten-minute run of the COTS variant on silicon, 9 December 2026: 253.3 billion words, none wrong." >}}

**Ten-minute run, COTS variant, small-packet mix, 9 December 2026. All figures on
silicon:**

- **253,316,197,948 words written, read back and checked: 0 wrong.**
- **967,269 interrupt round trips, 0 wrong;** 0 replays, 0 link recoveries, 0
  errors on the four lanes.
- **214,569 credit audits passed, 0 failed.**
- **Bit error ratio below 7.8 × 10⁻¹⁴** (95 % confidence).
- The clean runs grow with the speed: 137.9 → 172.7 → 190.6 → **253.3 billion
  words** in ten minutes, never a wrong word.

{{< fig "pcie-enum.svg" "On silicon: a test host inside the FPGA finds, configures and uses the PCIE_G5 function over the real x4 link, as a computer's driver would." >}}

Board: our lab's FPGA prototype. Four lanes at 16.0000 Gb/s,
the transceivers in internal loopback, so the core talks to itself. A test host
inside the FPGA does what a computer's driver does: **it finds the device, sizes
and places its memory window, walks the capability list, checks the reported
link speed and width (x4, 16 GT/s) against the real link, programs the MSI
interrupt, and then writes and reads the device's memory without end, checking
every word.**

{{< fig "pcie-soak9.svg" "Earlier: the ten-minute soak of the radiation-tolerant variant on silicon, 8 December 2026." >}}

**Earlier, radiation-tolerant variant, 8 December 2026. All figures on
silicon:**

- **158,717,181,066 words written, read back and checked: 0 wrong.**
- **606,049 interrupt round trips, 0 wrong.**
- **0 replays:** nothing had to be sent again.
- **Bit error ratio below 7.8 × 10⁻¹⁴** (95 % confidence).

Earlier versions of the same run: 98.5 billion words on 4 December and 137.9
billion on 6 December, also with 0 wrong. 

**Board self-test, 35 steps with injected faults:** upsets in the
configuration space are healed, poisoned and refused requests are answered as
the standard asks, and a double upset is recovered by enumerating the function
again.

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

10. **Zero words lost on a single-lane upset.** Between two PCIE_G5 ports the
    link can spend one lane's capacity on redundancy. Damage on one lane is then
    repaired at the receiver: nothing is sent again and the link does not
    retrain. *On silicon, 21 runs each: a descrambler upset that otherwise
    damages about 600 words, 0 bad and 0 lost words; one flipped bit, 0 bad and
    0 lost words.* The cost, also measured: payload at four lanes falls from
    55.4 to 41.5 Gb/s. This is a Hercoss mode between Hercoss ports, outside the
    standard.
11. **Two layers of protection, measured against each other.** The standard's
    retransmission works on silicon. With the Hercoss repair below it, the same
    faults cause no retransmission at all.
12. **A lane that repairs itself.** Two kinds of receiver upset that normally
    force the whole link to retrain are repaired by the lane itself. *On
    silicon: about 4 and 7 µs of outage on that lane only, and the link never
    left data mode.*
13. **A link that survives a dead lane.** One of four lanes switched off under
    traffic: the link came back on two lanes after 25 ms without restarting
    link training. *On silicon.*
14. **One clock from 2.5 to 32 GT/s; equalization that fits any transceiver;
    lanes that fall back into line by themselves.** *In simulation.*
15. **COTS and radiation-tolerant from one source.** The hardening functions
    are switches in the same code, not a second design.

*Planned, not written yet:* retiring a damaged lane without any interruption,
per-lane health monitoring, and reads that the core repeats by itself when an
answer is lost.

{{< fig "pcie-upset.svg" "The intention, side by side. Left: a standard link stops on every lane. Right: PCIE_G5 repairs the hit lane locally while the others keep going, as measured on silicon. Concept, not to scale." >}}

### First silicon, 27 November: one hour, zero errors

On 27 November 2026, the day development started, PCIE_G5 ran on our lab's FPGA prototype: **four lanes at 16.0000 Gb/s each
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

{{< fig "pcie-t16.svg" "The whole physical layer with link training and equalization at 16 lanes on the FPGA, out of context." >}}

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

| Item | Status on 24 December 2026 |
|---|---|
| Line rate | **16 GT/s (Gen4) on 4 lanes, on silicon** |
| Physical, data link and transaction layers | **On silicon** |
| Requester and completer, configuration space, MSI | **On silicon** |
| Link power management down to L1.1 / L1.2 | **On silicon:** 84 % of idle time in L1.2, wake-up in about 21 µs (deep) and 1.3 µs (light) |
| Clock need with the link up and no traffic | **Measured on silicon:** under 1 % of cycles in three of four monitored stages, zero in two of them; switching those clocks off comes with the chip |
| Receiver control logic | Longest path about a third shorter (estimate); comfortable timing margin restored in the full design |
| Third-party devices | Design goal: current validation links two instances of our own core |
| Universal receiver (any compliant packet stream) | **On silicon:** 0 packets lost |
| Standard-conformant link behaviour | **On silicon, now the default:** same throughput and power |
| Lossless retraining and speed change | **On silicon** at the higher speeds; simulation at the lower ones |
| Packets through the data link layer | **On silicon:** 61.8 million sent and received in order, 0 lost, 0 resent; 51.5 million per second; 1.28 µs round trip |
| Clock difference between the two ends | Four times what the standard allows, with the longest packets: simulation |
| One data link layer for 2.5 to 32 GT/s, 1 to 16 lanes | Silicon at 16 GT/s × 4; other speeds in simulation |
| Low-speed link 2.5 / 5 GT/s, 1 to 16 lanes | Simulation |
| Max_Payload_Size | 512 bytes |
| COTS variant, 512-byte payloads | **On silicon: 2802.2 MB/s** |
| COTS variant, small-packet mix | **On silicon: 1689.1 MB/s** |
| Radiation-tolerant variant, 512-byte payloads | **On silicon: 2145.0 MB/s** |
| Radiation-tolerant variant, small-packet mix | **On silicon: 1461.1 MB/s** |
| Longest clean run | **3,600 s, 1.5 trillion words, 0 errors,** 0 retransmissions, 0 link recoveries |
| Regression | **295 automated regression runs** before each release, with independent packet-boundary monitors |
| Timing | Every block closes at 250 MHz on its own |
| Power | About a quarter of a watt on an FPGA (tool estimate) |
| Gen5 (32 GT/s) | Designed for, not yet on silicon |
| Compliance testing | Planned |

**Engineering pace:** thirteen days from an empty file to 2.8 GB/s on silicon;
six versions in the last two days. One version did not make it: it was correct
but 2 % slower. The cause was found the same day from the board's own
measurement, and the next version had the speed back.
Every version in the throughput table went through the same steps: full
regression, timing at 250 MHz, build, self-test and measurement on the board.

## Timing

{{< fig "pcie-timing.svg" "FPGA timing of the physical layer on the FPGA, out of context. In this architecture Gen5 needs about 246 MHz and Gen4 about 123 MHz." >}}

On the FPGA; **Gen5 needs about 246 MHz in this
architecture.**

- **Physical layer:** 4 lanes at 265 MHz, **16 lanes at 250 MHz.**
- **Data link layer:** 4 lanes at 261 MHz, **16 lanes at 255 MHz.**
- **Transaction layer,** send and receive with end-to-end checksum: both above
  250 MHz.
- **Requester with its answer reservation:** 250.5 MHz.
- **Receive side after the redesign,** with end-to-end checksum and the
  product's buffers: **250.9 MHz.**

## Honest limits

- **The measurements are on an FPGA prototype, with our own core at both ends
  of the link.** Interoperability with third-party devices is a design goal; the
  core has not yet been linked to a device of another vendor.
- **PCI Express compliance is not claimed;** designed for PCI Express Gen4 and
  Gen5, compliance testing is planned.
- **Gen5 speed (32 GT/s) is designed for and not yet shown on silicon.**
- **Lossless retraining at the lower speeds and the fourfold clock tolerance are verified in simulation,** not yet on silicon.
- **The radiation-tolerant variant is tolerant by design** (lane parity, error
  correction, self-healing configuration); **it has not been tested under
  radiation.**
- **Power figures are design estimates** until measured on our own chip. The
  clock activity of 24 December is measured, but it is not a power figure.
- **The longest clean run lasts one hour.** Runs of days are still to do; the
  earlier runs of ten minutes each remain on this page.
- In these measurements **the link is busy in 66 % (small packets) and 83 %
  (large payloads) of its clock cycles;** the rest is the test traffic itself,
  not the link.

## Roadmap

1. **Done, 27–30 Nov 2026:** physical layer on silicon, complete in simulation
   (all five rates), timing closed at 16 lanes.
2. **Done, 30 Nov – 2 Dec 2026:** data link layer on silicon: single-lane
   repair, retransmission, flow control, counter check.
3. **Done, 2–4 Dec 2026:** transaction layer on silicon, a working PCIe
   function.
4. **Done, 5–6 Dec 2026:** the pipeline profiled on silicon, the receive side
   redesigned: +40 %.
5. **Done, 6–8 Dec 2026:** 512-byte payloads, two variants from one source,
   buffers sized on silicon: **2782.6 MB/s.**
6. **Done, 8–9 Dec 2026:** packets back to back, buffers sized for small
   packets, credit accounting corrected: **small packets +47 %, 253.3 billion
   words checked, zero wrong.**
7. **Done, 9 Dec 2026:** the radiation-tolerant variant with buffers sized by
   measurement, as the COTS variant has them: **2145.0 and 1461.1 MB/s.**
8. **Done, 10–16 Dec 2026:** complete transaction layer, link power management
   down to L1.2 on silicon (84 % of idle time asleep), universal receiver on
   silicon, **one hour with 1.5 trillion words and zero errors.**
9. **Done, 17–21 Dec 2026:** one data link layer for every speed, lossless retraining, and the standard-conformant behaviour as the default on silicon at no cost in throughput or power.
10. **Done in simulation, 21 Dec 2026:** lossless retraining at the lower speeds, and clock differences four times the standard's limit tolerated with the longest packets.
11. **Done, 24 Dec 2026:** built-in activity monitor on silicon, and a receiver that no longer limits the clock speed.
12. **The low-speed link in silicon with the automatic speed change.**
13. **Interoperation with equipment from other vendors.**
14. **The remaining link states and test modes of the standard.**
15. **The radiation-tolerant build of the new functions.**
16. **Gen5 (32 GT/s) on silicon.**
17. **AXI4 interface to the rest of the
    [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/).**
18. **Compliance testing.**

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
