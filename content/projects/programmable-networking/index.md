---
build:
  publishResources: false
title: "Programmable Networking in Orbit"
layout: article
weight: 10
estado: "17 Dec 2026: six automated verification campaigns · one packet per clock cycle in and out, measured in simulation · forwarding tables changed live without disturbing traffic · full-system simulation, not yet silicon"
hidecover: true
seotitle: "Programmable Networking in Orbit – HERCOSS Exxo A1 | Hercoss"
summary: "Hercoss is building a reprogrammable P4 packet-processing engine into its European space chip, so satellites and constellations can change routing, security and priorities with a software upload."
keywords: ["space networking", "satellite constellation routing", "P4", "SDN in space", "inter-satellite links", "European space chip", "radiation-tolerant SoC"]
datos:
  - "Six automated verification campaigns, every packet and counter checked"
  - "1 packet per clock in and out, sustained (measured in simulation)"
  - "Tables changed while traffic flows (measured in simulation)"
  - "A blocked output does not stop the others (measured in simulation)"
  - "Hundreds of Gb/s per processing pipe (design target)"
---

{{< stats >}}
{{< stat "1 / clock" "packet in and out, sustained, with no pause between packets (measured in simulation)" >}}
{{< stat "< 200" "clock cycles from the first bit in to the first bit out (measured in simulation)" >}}
{{< stat "6" "automated verification campaigns: every output packet and every counter compared with an exact reference model" >}}
{{< stat "0" "packets lost on the unaffected outputs when one output is blocked (measured in simulation)" >}}
{{< stat "100s Gb/s" "per processing pipe on the chip's process node, scalable towards terabit throughput (design target)" >}}
{{< /stats >}}

{{< aviso "Status: full-system simulation" >}}
This engine is verified in full-system simulation, where every output packet
and every statistic is compared with an exact reference model. It has not run
in silicon. Every figure on this page is labelled **measured in simulation**
or **design target**. The engine is completed and hardened in simulation
first; silicon validation follows with its integration into the chip.
{{< /aviso >}}

**The network inside the satellite becomes software.** A hard, reprogrammable
packet-processing engine built into the HERCOSS Exxo A1, so satellites and
constellations can change how they route, protect and prioritise data with a
software upload instead of new hardware.

{{< fig "sdn-hero.svg" "A constellation is a network: every satellite forwards traffic to its neighbours and to the ground. With the HERCOSS Exxo A1 on board, the forwarding behaviour becomes software." >}}

## New: from written to systematically tested

**Since the first version of this page, the engine has moved from "written" to
"systematically tested", and the testing has already made it smaller, faster
and more robust.**

{{< fig "sdn-camp.svg" "Six automated verification campaigns. Five pass; the operating-modes campaign is running now." >}}

Every function of the engine has to pass an automated campaign before it
counts as done. A campaign sends thousands of packets, valid and malformed,
changes the configuration while they flow, blocks outputs, and compares every
result with an exact reference model. **A single wrong bit fails the run.** We
add a campaign for each function that has never been exercised, and we publish
what we find.

### Full packet rate

With a continuous burst of short packets, **the engine accepts one packet per
clock cycle and delivers one packet per clock cycle, with no pause between
packets.** The first bit of a packet leaves less than 200 clock cycles after it
arrives. Both figures are measured in simulation.

{{< fig "sdn-rate.svg" "One packet in and one packet out on every clock cycle, measured in simulation." >}}

### Changes its mind without dropping a packet

Operators can add, change and remove forwarding rules while the satellite is
carrying traffic. **Flows that do not use the changed entries are delivered
exactly as if nothing had happened; flows that do use them follow the new rules
immediately.** Measured in simulation.

{{< fig "sdn-reconf.svg" "A forwarding rule changed while traffic flows: flows A and B do not notice, flow C follows the new rule at once. Measured in simulation." >}}

### One bad link does not take down the node

If one output stops accepting data, **only the traffic for that output waits,**
and when its buffer is full it is discarded in a controlled way, with every
discarded packet counted. **Every other output keeps forwarding at full speed,
with 0 packets lost,** and the blocked one recovers cleanly when it is
released. Measured in simulation.

{{< fig "sdn-congest.svg" "One output blocked: the others keep full speed, the excess for the blocked output is dropped and counted, and it recovers cleanly. Measured in simulation." >}}

More results of this round:

- **Traffic policing verified:** rate limits per traffic class behave as
  configured, for bursts, sustained rates and the upper limit of the allowance
  (measured in simulation).
- **Full accounting of every lost packet:** each reason a packet can be
  discarded has its own counter, checked against the reference model in every
  run.
- **About a quarter less logic in the main processing element,** with the same
  functions, after a dedicated size-reduction pass (engineering result,
  pre-silicon).

### We test to break it

New campaigns are written to exercise functions that had never been run, and
several of them found real defects on their first run. The most important: the
congestion campaign showed that **a single stalled output could stop all
forwarding.** That is exactly the kind of fault that passes a normal functional
test and fails in a real network. It was found in simulation, corrected, and
the same campaign now passes.

**A defect found in simulation costs a day. The same defect found in orbit
costs a mission.**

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
- **Line rate, packet by packet.** One packet per clock cycle in and out,
  sustained (measured in simulation); design target of hundreds of gigabits per
  second per processing pipe on the chip's process node, scalable towards
  terabit throughput.
- **Changes its mind without dropping a packet.** Operators add, change and
  remove forwarding rules while the satellite carries traffic. Flows that are
  not affected do not notice.
- **One bad link does not take down the node.** If a link stops accepting data,
  the engine holds and then discards only the traffic for that link, counts
  every discarded packet, and keeps every other link running at full speed.
- **Energy where it is needed.** The engine spends energy only on the work a
  packet really needs. A new energy-saving technique, developed in house, serves
  traffic that keeps repeating, which is what most satellite data is. It powers
  itself down when traffic stops and wakes instantly when traffic returns.
- **Optional by design.** Each chip variant can include the engine, leave it out
  or switch it off. A mission that does not need it pays no power for it.
- **Reliable by construction (next phase).** The next phase gives the engine
  the protection a space chip needs: it will detect and correct errors in its
  own memories, check itself while it runs, and repair itself without stopping
  traffic. This phase has not started yet; a radiation-tolerant, self-healing
  variant is on the roadmap, in line with the rest of the HERCOSS Exxo A1
  family.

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

## Key figures

{{< fig "sdn-figs2.svg" "Key figures of the engine. Every number carries its label: measured in simulation, engineering result or design target." >}}

The packet rate is given per clock cycle on purpose: the figure in Gb/s depends
on the clock of the final chip and stays a design target. The 25 % figure
refers to the main processing element, not to the whole engine.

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

| Area | Status |
|---|---|
| Architecture | **Complete** |
| Hardware description of the full engine | **Complete,** under continuous improvement |
| Software toolchain (compiler from P4, configuration runtime, exact reference model) | Working; now supports changing tables while the engine runs |
| Routing and filtering campaign | **Passing** |
| Traffic policing campaign | **Passing** |
| Live reconfiguration campaign | **Passing** |
| Congestion and recovery campaign | **Passing** |
| Throughput measurement | **One packet per clock cycle** (in simulation) |
| Operating modes: pass-through, power off and on, automatic power saving | Campaign written, running now |
| Protection against radiation effects | Not started (next major phase) |
| Integration with the on-chip network of the A1 | Not started |
| Silicon | Not yet. Simulation only at this stage |

## From prototype to production

{{< fig "sdn-road2.svg" "Eight phases from the executable reference to tape-out readiness. Phases 1 and 2 done in simulation, phase 3 in progress." >}}

| Phase | Goal | Status |
|---|---|---|
| 1. Architecture and executable reference | Define the engine and its exact behaviour | **Done** |
| 2. Functional verification | Routing, policing, live reconfiguration, congestion, throughput | **Done in simulation** |
| 3. Operating modes and remaining functions | Pass-through, power sequencing, automatic power saving, packet re-injection, event reporting under load, several inputs at full rate | In progress |
| 4. Reliability for space | Error protection of all internal memories, continuous self-checking, automatic repair, spare processing elements, fault-injection campaigns | Next |
| 5. Lowest possible power | Measure activity block by block, switch off what a given traffic pattern does not use | Planned |
| 6. Chip integration | Connected to the on-chip network and to every communication interface of the A1 | Planned |
| 7. Silicon validation | Engine running in silicon, long stress runs with zero lost or corrupted packets | Planned |
| 8. Tape-out readiness | Formal verification, sign-off, documentation, customer software kit | Planned |

**Not a lab demo: a production networking engine for Europe's space
infrastructure.**

Interested in programmable networking for your mission or constellation?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Investor Hub →](/invest/)
