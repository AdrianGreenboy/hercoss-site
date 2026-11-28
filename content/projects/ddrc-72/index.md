---
title: "DDRC_72: the self-healing memory controller, DDR4 today and DDR5 next"
layout: article
weight: 7
estado: "DDR4 verified in simulation · 240 / 240 runs, 0 JEDEC timing violations · DDR5 on the roadmap"
hidecover: true
seotitle: "DDRC_72: self-healing radiation-tolerant DDR4 / DDR5 memory controller for space — Hercoss"
summary: "Hercoss's own memory controller for the HERCOSS Exxo A1: 64 data bits plus 8 ECC bits for up to 128 GiB, in a COTS build and a radiation-hardened build from one code base, the hardened one able to keep running and repair itself after a latch-up or the permanent loss of part of its own logic. DDR4 today, being extended to DDR5, so the same chip can use the memory that exists for space now and the memory the industry is moving to."
datos:
  - "64 + 8 bit, up to 128 GiB"
  - "Survives a dead memory device"
  - "Heals its own logic (rad-hard)"
  - "240 / 240 runs, 0 timing violations"
  - "DDR4 today · DDR5 next"
---

{{< stats >}}
{{< stat "240 / 240" "randomised simulation runs pass, each one killing a memory device and planting a stuck row" >}}
{{< stat "0" "JEDEC timing violations, checked by an independent protocol monitor" >}}
{{< stat "1 device" "can fail completely and the data still comes back correct" >}}
{{< stat "DDR4 + DDR5" "one reliability engine for both memory generations: DDR4 today, DDR5 on the roadmap" >}}
{{< /stats >}}

{{< aviso "Patent applications in preparation" >}}
Several innovations of DDRC_72 are being prepared for patent applications.
This page says what each feature achieves, never how it works.
{{< /aviso >}}

## What it is

DDRC_72 is **Hercoss's own memory controller IP for the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/)** chip: a controller for **64 data
bits plus 8 error-correction bits and up to 128 GiB**, written from scratch in
VHDL-2008. It comes in **two builds from one code base**: a COTS build, and a
radiation-hardened build that **keeps running, and repairs itself, after a
latch-up or the permanent loss of part of its own logic.**

**It is DDR4 today and is being extended to DDR5**, so the same chip can use
the memory that exists for space now and the memory the industry is moving to.

{{< fig "ddr-block.svg" "DDRC_72 at box level: from the chip's network on chip to the DRAM, with error correction and the reliability engine beside the data path. The analogue PHY is not part of this IP." >}}

## Why memory is the weak point in orbit

**Every processor is only as trustworthy as its memory.** In orbit, particles
flip bits, lock up whole memory chips, and can destroy transistors. Commercial
controllers assume the memory is mostly healthy and that the controller itself
never fails. **DDRC_72 assumes neither.**

For investors: the memory controller and its error handling are among the
parts of a system on chip that are hardest to buy for space. Owning this IP
removes **a licence dependency and an export-control dependency** from the A1.

## Three layers of protection

### Error correction

- **Survives the complete failure of one memory device** (chipkill) with x4
  parts, and then corrects a further error once the failed device is known.
- A classic single-error-correct, double-error-detect mode for x8 parts.
- **Data that cannot be corrected is marked**, so it can never be mistaken for
  good data later. In every simulated double-fault case the controller
  reported an error to the bus rather than returning wrong data silently.
- A bit-exact reference model cross-checks the hardware decoder.

{{< fig "ddr-chipkill.svg" "One memory device of the word fails completely; the controller keeps delivering correct data. Concept." >}}

### Self-managing reliability, no software in the loop

- **Background scrubbing that speeds up by itself** when the error rate rises,
  for example during a solar particle event, and extra scrubbing around the
  spot where an error was just found.
- **Fault diagnosis on chip:** the controller tells a passing particle from a
  failing row from a failing device and reacts on its own. Transient upsets are
  repaired, **a failing row is replaced by a spare row while traffic
  continues**, a failing device is taken out of the data path.
- Recovery from functional interrupts of a memory device, soft post-package
  repair, error log and interrupts.

{{< fig "ddr-scrub.svg" "Behaviour illustration: scrubbing effort follows the radiation environment. Not to scale; no flight data." >}}

### A controller that heals itself (radiation-hardened build)

- After a **latch-up**, the affected part of the controller is powered down,
  cooled, tested and brought back into step with the others **without stopping
  memory traffic and without violating the DRAM timing.**
- A part that is **permanently destroyed** is detected, retired and replaced
  by a spare.
- The DRAM pins are held in a safe state if no healthy part is available.

{{< fig "ddr-islands.svg" "The radiation-hardened build at box level: redundant islands, a cold spare and voted outputs. Patent applications in preparation." >}}

## What is new

1. **A controller that heals itself.** Redundant logic is common. Bringing a
   repaired copy back into a running DRAM controller, in step, without breaking
   the memory's timing rules, is the hard part, and it is done here in hardware.
2. **Verify, then trust.** A part that was switched off is tested before it is
   allowed to vote again, and retired for good if it keeps failing.
3. **Scrubbing that follows the space weather.** The controller estimates the
   particle flux from its own error statistics and adapts.
4. **Fault diagnosis on chip.** It tells a passing particle from a dying row
   from a dying device, and chooses the cheapest repair for each.
5. **Row repair while running.** A failing row is moved to a spare while the
   system keeps working.
6. **Data known to be lost stays recognisable as lost.** Errors cannot turn a
   lost word back into something that looks valid.

## DDR4 today, DDR5 next

{{< fig "ddr-gen.svg" "One controller, two memory generations. DDR4 exists today; DDR5 is on the roadmap. The reliability engine is shared by both." >}}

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

**Planned for DDR5:** two 40-bit sub-channel controllers behind one AXI front
end, DDR4 or DDR5 selectable at build time and by register, the same error
correction code shortened to the sub-channel width, DDR5 refresh management
and the module management bus. The architecture is decided; implementation has
not started.

## Verified the hard way

{{< fig "ddr-matrix.svg" "The constrained-random campaign of the COTS build: 6 configuration modes × 40 seeds, all passing, in simulation." >}}

- **240 randomised runs, all passing:** 6 configuration modes (open or closed
  page policy, both error-correction modes, two address maps, bank hashing on
  or off) × 40 seeds.
- **Zero JEDEC timing violations,** reported by an independent protocol
  monitor in the memory model.
- **Every run is hostile:** it injects single upsets, kills a whole memory
  device, plants a stuck row, and checks every byte read back.
- **The campaign found real bugs before any customer could:** a scheduling
  livelock, a queue overflow that lost a request, and two weaknesses in fault
  classification. All four are fixed.
- **Radiation-hardened build:** the full regression (upset, latch-up,
  destroyed island) passed on an earlier revision; the seed sweep on the
  current revision is in progress.
- **FPGA synthesis** on AMD Versal VE2302, out of context: about 78,500 LUTs at
  125.5 MHz, from an earlier revision, to be re-measured. Target 150 MHz.

{{< detalle "For chip enthusiasts" >}}
Plain VHDL-2008, no vendor IP, simulated with the open-source GHDL simulator,
the same source for FPGA and ASIC. A two-stage scheduler and an 11-stage
pipelined Reed-Solomon decoder. Towards the chip it is an AXI4 slave with
512-bit data, one cache line per beat, plus a separate AXI4 register
interface; towards the PHY a DFI-style interface. Designed against the JEDEC
DDR4 command and timing rules, checked by a protocol monitor in simulation.
{{< /detalle >}}

## Status, plainly

| | |
|---|---|
| DDR4 controller, COTS build | **Verified in simulation:** 240 / 240 runs, 0 JEDEC timing violations |
| Radiation-hardened build | Full regression passed on an earlier revision; current seed sweep in progress |
| FPGA synthesis | About 78,500 LUTs at 125.5 MHz (earlier revision, to be re-measured) |
| Board self-test, COTS build, Trenz TE0950 | Design exists; not run on hardware yet |
| DDR5 | Architecture decided; implementation not started |
| Analogue PHY | Not part of this IP |

*Simulation-verified only: no real DRAM, no silicon, no radiation test yet.
The hardened build does not fit the current FPGA, so it is verified in
simulation only. JEDEC standards are paywalled; timing values in the default
configuration are to be checked against the official documents before any
tape-out.*

## Roadmap

1. **DDR5:** two 40-bit sub-channels behind one AXI front end, DDR4 or DDR5
   selectable at build time and by register.
2. **Timing and area:** 150 MHz on the current FPGA; DDR5 needs a considerably
   faster controller clock.
3. **Hardware run** of the COTS build on the Trenz TE0950 (AMD Versal VE2302).
4. **Longer campaigns** for the hardened build; directed tests for larger rank
   counts and faster speed grades.
5. **PHY:** not part of this IP. For DDR5 it needs a more advanced process than
   the open 130 nm node used for early A1 work; this is an open item.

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
[All About Circuits, 16 GB radiation-hardened DDR4](https://www.allaboutcircuits.com/news/teledyne-e2v-adds-16-gb-variant-rad-hard-ddr4-memory-portfolio/)
