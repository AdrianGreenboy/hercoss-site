---
build:
  publishResources: false
title: "DDRC_72 — the memory controller of the HERCOSS Exxo A1"
layout: article
weight: 7
estado: "v0.9.6 released (17 Dec 2026) · low power in DDR4 and DDR5: idle memory asleep 91–93 % of the time while error scrubbing stays complete · full regression, 0 timing violations · 139 MHz in FPGA synthesis · validated in simulation, not yet in silicon"
hidecover: true
seotitle: "DDRC_72: self-healing DDR4 and DDR5 memory controller IP for space — Hercoss"
summary: "One controller, DDR4 and DDR5, built to survive space. Hercoss's own memory controller for the HERCOSS Exxo A1 drives both memory standards from one core, up to 128 GiB with 64 data bits plus 8 bits of error correction, in a commercial build and a radiation-tolerant build that keeps working after a particle destroys part of it. Between November and December 2026 it went from a first draft at 40 MHz filling 97 % of an FPGA to a dual-standard, self-repairing controller at 139.3 MHz using 59 % of the same FPGA, gaining DDR5, mirroring and in-field repair on the way. Validated in simulation and FPGA synthesis with zero JEDEC timing violations; not yet in silicon."
datos:
  - "v0.9.6 released: idle memory 91–93 % asleep, scrubbing still complete"
  - "v0.8.2: 256 → 14 reads per upset (18× fewer)"
  - "DDR4 and DDR5 in one core"
  - "Up to 128 GiB · 64 + 8 ECC bits"
  - "139.3 MHz, 3.5× the first version (FPGA proxy)"
  - "59 % of the FPGA, down from 97 %"
  - "0 JEDEC timing violations"
  - "10 invention candidates"
---

{{< stats >}}
{{< stat "139 MHz" "controller clock in FPGA synthesis, 3.5× the first version, while the core shrank from 97 % to 59 % of the device" >}}
{{< stat "91 %" "of an idle period spent asleep in self-refresh (91–93 %), with background error scrubbing still at full coverage: low power in DDR4 and DDR5, v0.9.6" >}}
{{< stat "18×" "fewer memory reads to clean up a particle strike in v0.8.2, released 10 December with every injected fault repaired" >}}
{{< stat "0" "JEDEC timing violations across the full DDR4 and DDR5 regressions" >}}
{{< stat "10" "invention candidates, patent process in progress; one was measured and dropped, one is held back until the prior-art search" >}}
{{< /stats >}}

{{< aviso "Patent process in progress" >}}
Ten inventions of DDRC_72 are candidates for patents; none is filed yet.
This page says what each one achieves, never how it works. The controller is
validated in simulation and FPGA synthesis, **not yet in silicon**.
{{< /aviso >}}

## New on 17 December: v0.9.6, memory that sleeps when it is not needed {#lowpower}

**DDRC_72 v0.9.6 is released and validated: low-power operation in DDR4 and
DDR5, without giving up any of its protection.** Every rank of memory drops into
a low-power state when it has nothing to do and wakes in time for the next
request. In the test, **idle ranks spent 91 to 93 % of the time asleep in
self-refresh, and the background error scrubber still visited every line on
schedule.**

{{< fig "ddr-v096.svg" "DDRC_72 v0.9.6, released 17 December 2026. Validated in simulation; the clock comes from FPGA synthesis used as a proxy for the chip." >}}

- **Power-down and self-refresh, automatically.** In DDR4 and in DDR5. Software
  sets the policy once; the controller handles every entry and exit.
- **It learns when sleeping pays off.** Instead of one fixed timer, each rank
  learns from its own recent idle periods how long to wait before it sleeps,
  and does not sleep at all when the traffic would make every nap a loss.
- **Sleep without dropping the guard.** Background error scrubbing keeps its
  full coverage while memory sleeps (patent process in progress).
- **Wakes before it is asked.** A rank starts to wake while the request is still
  on its way through the controller, which hides most of the wake-up time.
- **Measured, not estimated.** Built-in counters report how long every rank
  spent in each low-power state, so the real saving can be measured on any
  memory part.

{{< fig "ddr-sleep.svg" "Low power in DDR4 and DDR5: share of an idle period spent asleep, and the wake-up hidden behind the request. Results only, measured in simulation." >}}

**Validated hard.** The memory models check every low-power timing rule of the
JEDEC standards: **0 violations** across the full DDR4 regression (16 runs,
standard and radiation-tolerant builds) and every DDR5 test, including the
radiation-tolerant island repair with sleeping memory. Even in the full DDR5
regression, a test dominated by traffic and injected faults, the memory spent
almost half of its time in a low-power state.

## New on 10 December: v0.8.2 released, with a smarter response to particle strikes

**DDRC_72 v0.8.2 is released and passed its full regression: DDR4 and DDR5,
standard and radiation-tolerant builds, zero JEDEC timing violations.** It
brings a new response to particle strikes. A particle can damage several
neighbouring memory cells at once; the controller now finds and repairs that
damage with a fraction of the work. *Patent process in progress, not filed yet:
this page shows the result, never the method.*

{{< fig "ddr-v08.svg" "v0.8.2, released 10 December 2026: the new response to particle strikes, measured in simulation with a full regression green." >}}

- **A single upset now costs 14 memory reads instead of 256** in the DDR5 test:
  **18× fewer.** Less background work means more bandwidth for the application
  and less energy.
- **Every injected fault is found and repaired** in the DDR4 stress test, which
  injects errors without pause, and the controller's own background reads fell
  by about a quarter.
- **Strike or failing chip?** The same response tells a one-time particle strike
  from a chip that is starting to fail, and counts multi-cell strikes as a live
  measure of the radiation environment.
- **Nothing missed under stress.** Strikes that arrive while another is being
  handled wait in a queue instead of being skipped.

### Also released: v0.7.1 (9 December)

- **Faster path into the controller.** Requests are prepared one step ahead, at
  no cost in latency.
- **Safe reconfiguration.** A change of the memory layout settings can no longer
  take effect while requests are in flight; the controller applies it only when
  it is idle. **A whole class of software-timing mistakes is closed by design.**
- Full regression: DDR4 12 of 12 in the commercial build and 12 of 12 in the
  rad-tolerant build, DDR5 single and dual sub-channel 4 of 4 each, the DDR5
  rad-tolerant run, **all with 0 timing violations;** 139 MHz in FPGA synthesis on
  89,100 logic cells (59 % of the device).

## One controller. DDR4 and DDR5. Built to survive space.

DDRC_72 sits between the chip's processors and its main memory and **decides
every command the memory receives, several times per controller clock.** It is
written from scratch in VHDL-2008 for the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/), and built for two worlds from
the same source code: a **commercial (COTS) chip**, and a **radiation-tolerant
chip for space that keeps working after a particle destroys part of it.**

| What | Number |
|---|---|
| Memory standards | **DDR4 and DDR5 in one core**, chosen by a pin or a build option |
| Capacity | **Up to 128 GiB** (64 data bits + 8 ECC bits) |
| Clock (FPGA proxy) | **139.3 MHz**, up from 40 MHz in the first version (**3.5×**) |
| Size | **89,100 logic cells (59 % of the device)**, down from 97 % while adding DDR5 |
| Survives | A dead memory chip, a dead DDR5 sub-channel, a destroyed logic island (rad-tolerant build) |
| DDR5 structure | **2 independent sub-channels**, each with its own scheduler |
| Timing errors in all tests | **0 JEDEC violations** across the full DDR4 and DDR5 regressions |
| Scheduler efficiency | **Fewer than 2 %** of chosen commands need a retry at issue |
| Low-power states | **Power-down and self-refresh for every rank,** DDR4 and DDR5, entered and left automatically |
| Idle memory asleep | **91 to 93 %** of an idle period in self-refresh, with background error scrubbing still at full coverage |
| Patent pipeline | 12 invention ideas documented; **10 shown as candidates,** 1 measured and dropped, 1 held back until the prior-art search |

## What it does

{{< fig "ddr-dual.svg" "DDRC_72 at block level: one 512-bit AXI4 port, two independent DDR5 lanes, optional mirroring. DDR4 or DDR5 chosen by a pin or a build option. The analogue PHY is not part of this IP." >}}

- **Two standards, one core.** DDR4 (JESD79-4) and DDR5 (JESD79-5) from the
  same IP; a dual top selects either one with a pin, **so one chip design can
  ship with either memory.**
- **Capacity.** Up to 128 GiB: up to 8 logical ranks, 3D-stacked memory,
  server-style registered DIMMs.
- **DDR5 done properly.** The two DDR5 sub-channels run as **two independent
  lanes**, each with its own command queue, scheduler, refresh engine and error
  decoder, behind one 512-bit AXI4 port.
- **Chip-level error correction.** Symbol-based ECC that **corrects the failure
  of a complete DRAM chip**, not just single bits; partial writes handled
  automatically.
- **Self-maintenance.** Background scrubbing, automatic marking of failed
  chips, row sparing, **post-package repair of bad DRAM rows in the field**,
  and rowhammer protection with refresh management.
- **Low power.** Power-down and self-refresh for every rank in DDR4 and DDR5,
  a sleep policy that learns from the traffic, scrubbing that keeps its coverage
  while memory sleeps, and residency counters to measure the saving.
- **Mirroring (DDR5).** Optionally every line is stored in both sub-channels:
  if one copy fails, the other answers and repairs it; **if a whole
  sub-channel dies, the system keeps running.**
- **Two builds.** COTS for commercial chips; rad-tolerant for space, with **four
  power islands that vote on every output and heal after a latch-up or the
  destruction of an island.**

## The journey: 3.5× faster while getting smaller

{{< fig "ddr-journey.svg" "From the first draft to v0.7.0 in FPGA synthesis on an FPGA, used as a speed and size proxy for the chip." >}}

In five weeks the core went **from 40 MHz to 139.3 MHz (3.5×) while shrinking
from 97 % to 59 % of the FPGA**, and gained DDR5 on the way. The two dips on
that road were deliberate trades: the first DDR5 version with two full lanes,
and then mirroring, rebuild and in-field repair. **The new three-stage
scheduler recovered the speed for only 1,000 more logic cells (+1.2 %)**, and
150 MHz is a goal, not a promise.

## What it survives

The controller is designed to keep data correct when parts of the memory
system, or of the chip itself, fail. **Each case is exercised in the
regression tests.**

{{< fig "ddr-survive.svg" "What DDRC_72 survives, and in which builds each case is tested. Simulation." >}}

**Measured results:**

- **2,995 errors corrected, 0 wrong answers** in one DDR5 rad-tolerant test run,
  both sub-channels, all failure phases.
- **40 % fewer DRAM reads and 63 % fewer writes** in a dead-chip scenario after
  v0.6.1, by stopping redundant repair sweeps: **that bandwidth goes back to the
  application.**
- **11 to 16 % fewer row activations** in closed-page mode with the v0.7.0
  scheduler: **less energy per access.**

{{< fig "ddr-islands.svg" "The radiation-tolerant build at block level: four voting islands, one being healed. Patent process in progress." >}}

## Innovation: ten candidates, and one we dropped

{{< fig "ddr-patents11.svg" "Ten invention candidates, each shown by what it achieves, plus the idea we dropped and one held back. Patent process in progress; none is filed yet." >}}

| Code | What it achieves | Area |
|---|---|---|
| D1 | A memory controller that heals its own logic after radiation damage, without stopping the memory or losing data | Space |
| D2 | Tells a dying memory chip apart from random radiation hits by the pattern of errors over time, and reacts on its own | Reliability |
| D3 | Background scrubbing that adapts its speed to the radiation environment | Space |
| D4 | After a particle hit, finds and repairs every cell that hit damaged with a fraction of the memory reads, and tells a particle strike from a failing chip (v0.8.2) | Space |
| D5 | Moves data off a failing memory row while the system keeps running | Reliability |
| D6 | Marks data known to be lost so it can never be mistaken for valid data | Safety |
| D7 | Refreshes DDR5 memory bank by bank without pausing the rest, and turns rowhammer protection into an attack sensor | Performance, security |
| D8 | Keeps a DDR5 system running on half of its memory channel when the other half fails | Availability |
| D10 | Repairs a bad DRAM row in the field and refills it automatically from the mirror copy | Availability |
| D11 | Lets memory sleep without giving up its background error scrubbing: the protection level stays guaranteed while the energy goes down (v0.9) | Low power, reliability |

**Honesty as a feature.** Idea D9, a smarter choice of which mirror copy to
read, was measured in 18 benchmark runs. **It gave no repeatable benefit, so we
dropped it** as a patent candidate and made the simpler policy the default.
Only ideas the data supports go forward.

**Engineering highlight, v0.7.0.** The new three-stage scheduler checks every
command against the live state of the memory one last time before it leaves
the chip. All memory timing rules live in one auditable place, which also makes
the design a strong target for mathematical (formal) proof. This is
engineering quality, not an invention claim.

**Engineering highlight, v0.9.** The learned sleep policy weighs the energy a
nap saves against what waking costs, using each rank's own history, in a few
small hardware steps. Adaptive sleep timers are known in the literature, so
this is engineering quality, not an invention claim.

## Tested, not promised

{{< fig "ddr-tests96.svg" "The full regression of v0.9.6, 17 December 2026: every suite passes with 0 JEDEC timing violations." >}}

Every version runs against memory models that **check each command against the
JEDEC timing rules; a single violation fails the run. All runs to date end with
0 violations.**

| Test suite | What it covers | Latest result |
|---|---|---|
| DDR4 sweep, commercial build | 8 operating modes × 2 random seeds: open and closed page, simple and chip-level ECC, address maps, dead chip, scrubbing, row sparing, low power (also switched on from the first cycle) | **16 of 16 pass** (v0.9.6) |
| DDR4 sweep, radiation-tolerant build | The same plus island upsets, latch-up and a destroyed island | **16 of 16 pass** (v0.9.4), confirmed on v0.9.6 |
| DDR5 single sub-channel | Refresh, same-bank refresh, rowhammer management, power-up | **4 of 4 pass** (v0.9.6) |
| DDR5 dual sub-channel | Both lanes, ECC, scrubbing, automatic chip marking, mirroring, rebuild, post-package repair, low power | **4 of 4 pass** (v0.9.6) |
| DDR5 radiation-tolerant | All of the above on four voting islands | **Pass** (v0.9.6), with sleeping memory during island repair |
| ECC unit test | Every correctable error pattern | **3,776 of 3,776** |
| Read latency bench | Three read policies, 4,000 reads each | v0.7.0: mean **61 controller cycles**, 0 violations |

FPGA synthesis on an FPGA is used as a speed and size proxy for
the chip; the final numbers come from ASIC synthesis.

## Why it matters

**Every processor is only as trustworthy as its memory.** In orbit, particles
flip bits, lock up whole memory chips, and can destroy transistors. Commercial
controllers assume the memory is mostly healthy and that the controller itself
never fails. **DDRC_72 assumes neither.**

For investors: the memory controller and its error handling are among the
parts of a system on chip that are hardest to buy for space. Owning this IP
removes **a licence dependency and an export-control dependency** from the A1.

### Why DDR5

- **The industry has moved.** The three large DRAM makers have announced the
  end of mainstream DDR4, shifting capacity to DDR5 and HBM. The phase-out
  dates slipped as prices rose, and smaller suppliers continue, but a chip that
  will be sold for ten years or more cannot depend on DDR4 alone.
- **More memory per device and more speed.** DDR5 raises the maximum die
  density from 16 Gbit to 64 Gbit. It launched at up to 6.4 Gb/s per pin,
  twice DDR4's 3.2, and JEDEC extended it to 8.8 Gb/s in 2024.
- **An architecture that helps reliability.** One module carries two
  independent 40-bit sub-channels (32 data + 8 ECC each), 32 banks instead of
  16, bursts twice as long, finer-grained refresh, error correction inside
  every memory chip, and power regulation on the module.
- **AI and on-board processing.** Payload processing in orbit wants the memory
  bandwidth and capacity that, going forward, only DDR5 offers.

### Why both, in one controller

- **Space-grade memory today is DDR4.** Radiation-tolerant, space-qualified
  DDR4 with exactly this 64 + 8 bit organisation is on the market in 4, 8 and
  16 GB parts. A space computer built now uses DDR4.
- **Commercial memory tomorrow is DDR5.** The COTS variant of the A1, and any
  New Space mission using commercial parts, will find DDR5 easier to source
  every year.
- **Different missions, one chip.** DDR4 for missions that need heritage and
  qualified parts; DDR5 for missions that need capacity and bandwidth. **The
  customer chooses the memory, not the chip.**
- **Supply-chain insurance.** If one generation becomes scarce or expensive,
  the same design moves to the other. The DDR4 price surge of 2025 and 2026
  shows this is not theoretical.
- **One reliability engine for both.** Error correction, fault diagnosis,
  repair and self-healing are shared; only the protocol layer differs.

## Status and roadmap

**DDRC_72 v0.9.6 is released, feature-complete for DDR4 and DDR5 including low power, and validated in
simulation.** The next milestones turn it from a validated design into a
silicon-proven one.

| Done | |
|---|---|
| DDR4 and DDR5 controller | Chip-level ECC, scrubbing, sparing, post-package repair, mirroring and rebuild |
| Rad-tolerant build | Four voting islands, for both standards |
| Three-stage scheduler | 139.3 MHz on the FPGA proxy |
| Full regression, v0.7.1 | 0 timing violations |
| Safe reconfiguration (v0.7.1) | Layout changes applied only when the controller is idle |
| New strike response (v0.8.2) | 18× fewer reads per upset, every injected fault repaired; full regression green |
| Low power (v0.9.6) | Power-down, self-refresh, learned sleep policy, scrubbing that keeps its coverage; full regression, 0 violations |

**Next:**

{{< fig "ddr-road96.svg" "The five next steps, from a validated design to a silicon-proven one." >}}

1. **Even lower idle power and every common device type (v0.9.7, v0.10):**
   traffic steered so whole ranks can stay asleep, support for every common
   DDR4 and DDR5 device and module type, and bus-integrity protection on the
   command and data paths.
2. **Formal (mathematical) proof** of the scheduler's final timing check.
3. **Every DDR5 command encoding checked against the JEDEC DDR5 standard,**
   then a run against a memory vendor's model.
4. **DDR5 physical interface (PHY):** the analogue I/O layer, sourced or
   developed separately.
5. **Silicon validation.** The current Hercoss board has no DDR
   memory on the programmable side, so the first hardware proof needs a board
   with that memory or the A1 test chip.

*What we do not claim: that DDRC_72 runs in silicon or on real DDR5 memory yet;
final chip clock speeds (the FPGA numbers are a proxy); or that any patent is
filed or granted. Nothing has been radiation-tested.*

## Part of the Hercoss IP family

DDRC_72 joins the [Hercoss IP cores](/projects/ip-core-family/) that make up the
Exxo A1: the [RV128IMAC](/projects/rv128imac/) processor, the
[NOC_512](/projects/noc-512/) network on chip, the
[1.6 Tb/s Ethernet](/projects/eth-1t6/) core and the [PCIE_G5](/projects/pcie-g5/)
PCI Express controller. Like them, it is designed in Europe, in-house: a memory
subsystem for space that does not depend on export-controlled parts.

Interested in the HERCOSS Exxo A1 or DDRC_72?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)

Sources for the DDR4 and DDR5 market facts:
[TrendForce, DDR4 exit timeline](https://www.trendforce.com/news/2025/07/09/news-ddr4-exit-timeline-unfolds-for-top-memory-makers-plans-for-samsung-sk-hynix-and-micron) ·
[Tom's Hardware, DDR4 production into 2026](https://www.tomshardware.com/pc-components/ddr4/ddr4-production-expected-to-continue-until-2026-samsung-sk-hynix-and-micron-will-continue-serving-industry-clients-for-longer) ·
[AnandTech, DDR5 specification](https://www.anandtech.com/show/15912) ·
[AnandTech, DDR5 extended to 8800 MT/s](https://www.anandtech.com/show/21363) ·
[Semiconductor Engineering, five key changes with DDR5 DIMMs](https://semiengineering.com/five-key-changes-coming-with-ddr5-dimms) ·
[All About Circuits, 16 GB radiation-tolerant DDR4](https://www.allaboutcircuits.com/news/teledyne-e2v-adds-16-gb-variant-rad-tolerant-ddr4-memory-portfolio/)
