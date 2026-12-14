---
build:
  publishResources: false
title: "Programmable Networking in Orbit"
layout: article
weight: 10
estado: "In full-system simulation · every packet and statistic compared with an exact reference model · next milestone: silicon validation in our own lab"
hidecover: true
seotitle: "Programmable Networking in Orbit – HERCOSS Exxo A1 | Hercoss"
summary: "Hercoss is building a reprogrammable P4 packet-processing engine into its European space chip, so satellites and constellations can change routing, security and priorities with a software upload."
keywords: ["space networking", "satellite constellation routing", "P4", "SDN in space", "inter-satellite links", "European space chip", "radiation-tolerant SoC"]
datos:
  - "Reprogrammable in orbit with P4, by software upload"
  - "Any interface of the chip in, any interface out"
  - "Target: one packet per clock cycle, end to end"
  - "Target: hundreds of Gb/s per processing pipe, scalable towards Tb/s"
  - "Full-system simulation today; silicon validation next"
---

{{< stats >}}
{{< stat "1 / clock" "packet per clock cycle, end to end (design target)" >}}
{{< stat "100s Gb/s" "per processing pipe, scalable towards terabit throughput (design target)" >}}
{{< stat "In orbit" "new routing, security and priority rules by software upload, no hardware change" >}}
{{< stat "0" "lab shortcuts: the full engine is written for production, with its complete software toolchain" >}}
{{< /stats >}}

{{< aviso "Status: full-system simulation" >}}
This engine runs today in full-system simulation, where every output packet and
every statistic is compared with an exact reference model. It has not run in
silicon yet: silicon validation in our own lab is the next milestone. All
figures on this page are design targets, not results.
{{< /aviso >}}

**The network inside the satellite becomes software.** A hard, reprogrammable
packet-processing engine built into the HERCOSS Exxo A1, so satellites and
constellations can change how they route, protect and prioritise data with a
software upload instead of new hardware.

{{< fig "sdn-hero.svg" "A constellation is a network: every satellite forwards traffic to its neighbours and to the ground. With the HERCOSS Exxo A1 on board, the forwarding behaviour becomes software." >}}

## Why we are building it

- **Constellations are networks.** Modern constellations relay data between
  satellites over laser and radio links before it reaches the ground. **Every
  satellite is a router in space.**
- **Missions change, hardware does not.** Onboard networking today is usually
  fixed in hardware or done in software on processors. Fixed hardware cannot
  adapt after launch; software routing costs power and cannot keep up with the
  data rates of modern instruments and optical links.
- **Power is the hardest currency in orbit.** Every watt spent moving packets is
  a watt taken from instruments, propulsion or communications.
- **Sovereignty.** Europe needs its own high-end networking silicon for its
  space infrastructure: secure connectivity programmes, Earth observation,
  navigation and science missions.

## What it does

{{< fig "sdn-chip.svg" "The engine sits in the centre of the HERCOSS Exxo A1: any high-speed interface of the chip can be an input or an output." >}}

- **Reprogrammable in orbit.** Operators describe the forwarding behaviour in
  **P4, the open industry language for programmable networks.** Our toolchain
  compiles it, and the satellite takes the new behaviour with a software upload:
  new protocols, new routing policies, new security rules, no hardware change.
- **Connects everything on the chip.** Terabit-class Ethernet, high-speed serial
  links, PCIe Gen5, the on-chip post-quantum security engine, the FPGA fabric and
  the processor cluster can each be an input or an output. **The engine decides
  where each packet goes.**
- **Full networking feature set.** Packet classification, routing with
  longest-prefix match, access control and filtering, address translation,
  tunnelling and tag handling, multicast and mirroring, per-flow statistics,
  traffic metering and policing, priority queues and shaping, and learning
  events reported to the control software.
- **Line rate, packet by packet.** Designed to handle one packet per clock
  cycle; design target of hundreds of gigabits per second per processing pipe
  on the chip's process node, scalable towards terabit throughput.
- **Energy where it is needed.** The engine spends energy only on the work a
  packet really needs. A new energy-saving technique, developed in house, serves
  traffic that keeps repeating, which is what most satellite data is. It powers
  itself down when traffic stops and wakes instantly when traffic returns.
- **Optional by design.** Each chip variant can include the engine, leave it out
  or switch it off. A mission that does not need it pays no power for it.
- **Built for space.** A radiation-tolerant variant is part of the plan, in line
  with the rest of the HERCOSS Exxo A1 family (GEO and interplanetary missions,
  10 years, −55 °C to +125 °C).

## Upload a program, change the network

{{< fig "sdn-upload.svg" "A P4 program goes up from the ground; the constellation reroutes around a failed link and puts critical traffic first. Illustration of the intended behaviour." >}}

The same satellites, the same hardware, a new behaviour: a link fails, the
operator uploads a new program, and the constellation routes around it while
telemetry and telecommand keep their priority. **What used to need a new
satellite becomes a software release.**

## What it means for satellites and constellations

| Use | What it enables |
|---|---|
| **Inter-satellite routing** | Each satellite forwards traffic across the constellation, reroutes around a failed link or satellite, and gives priority to critical traffic: telemetry, telecommand, emergency communications |
| **Payload data handling** | Instrument data is classified, filtered and prioritised on board, so only valuable data uses the scarce downlink |
| **Secure links** | Traffic is steered through the chip's own post-quantum security engine for protected tunnels between satellites and to the ground, with no external crypto hardware |
| **Upgrade after launch** | New standards and new customer services added years into a mission with a program upload |
| **Multi-tenant satellites** | One satellite serves several customers with isolated, policed traffic classes and exact per-customer accounting |
| **Observability** | Exact per-flow counters and event reports give operators a live picture of the network in orbit |
| **Ground segment** | The same chip serves ground stations and gateways, so space and ground share one network behaviour |

## Key figures: design targets

{{< fig "sdn-targets.svg" "Key figures of the engine. All are design targets." >}}

## Why Hercoss can deliver it

- **It is part of a complete chip family designed in house:** a processor
  cluster, an on-chip network, terabit-class Ethernet, PCIe Gen4/5, a DDR4/DDR5
  memory controller and post-quantum security. See the
  [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/).
- **Several of these cores have already passed silicon validation with our own
  methods in our own lab:** the [on-chip network](/projects/noc-512/),
  [terabit-class Ethernet](/projects/eth-1t6/), [PCIe Gen4/5](/projects/pcie-g5/)
  and the [post-quantum security core](/projects/pq-lsl/), including hour-long
  stress runs with zero errors.
- **The engine was designed together with its full software toolchain:**
  compiler, configuration runtime and an exact reference model. Customers get a
  complete solution, not just hardware.

## Status today

| Part | Status |
|---|---|
| Architecture | **Complete** |
| Hardware description of the full engine | **Complete,** written for production: full feature set, no lab shortcuts |
| Software toolchain | Compiler from P4, configuration runtime and exact reference model working; they already process a complete router-plus-firewall reference program |
| Verification | Full-system simulation regression running now: every output packet and every statistic compared with the reference model |
| Next milestone | **Silicon validation in our own lab** |

## From prototype to production

{{< fig "sdn-road.svg" "Seven phases from the executable reference to tape-out readiness. Phase 1 done, phase 2 in progress." >}}

| Phase | Goal | What "done" means |
|---|---|---|
| 1. Architecture and executable reference | Define the engine and its exact behaviour | **Done** |
| 2. Full-system simulation | Randomised traffic, stress, back-pressure, many seeds | Every packet and statistic matches the reference (**in progress**) |
| 3. Chip integration | Connected to the on-chip network and every communication interface of the A1 | End-to-end traffic between real interfaces in simulation |
| 4. Silicon validation in our lab | The engine running in silicon | Self-test passed and long stress runs with zero lost or corrupted packets |
| 5. Production hardening | Protection of all internal memories against errors, continuous self-checking, radiation-tolerant variant | Fault-injection campaigns: every error detected or corrected |
| 6. Flight features | Program upgrades without interrupting traffic, in-band network telemetry, multi-pipe terabit throughput, load balancing | Feature set of a commercial-grade programmable switch |
| 7. Tape-out readiness | Formal verification, sign-off, documentation, customer SDK | Ready for fabrication in the HERCOSS Exxo A1 |

**Not a lab demo: a production networking engine for Europe's space
infrastructure.**

Interested in programmable networking for your mission or constellation?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Investor Hub →](/invest/)
