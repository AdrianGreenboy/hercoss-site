---
build:
  publishResources: false
title: "NOC_512 — the self-healing network on chip of the Exxo A1"
layout: article
weight: 3
estado: "22 Dec 2026, v0.71: quality of service on silicon at the full 250 MHz, zero failing paths, one-hour soak with one master urgent and 0 errors; +3.2 % logic, no clock given up · 21 Dec 2026, v0.69.1: on silicon at 250 MHz with zero failing paths, one-hour soak with 255.0 billion AXI4 bursts and 0 errors; router control formally proven again with the new protection; packet format ready for P2 · 16 Dec 2026, v0.67: timing closed at 250 MHz with zero failing paths; one-hour silicon soak, 255 billion AXI4 bursts, 0 errors, firewall armed; router ECC on silicon · Never hang, proven on silicon: 36 of 36 hung-slave cases fenced off in about 1 ms, no master left waiting · one hour with every protection on: ≈ 289 billion AXI4 bursts, 0 errors (255 MHz)"
hidecover: true
seotitle: "NOC_512 — self-healing 512-bit AXI4 network-on-chip for space, validated in silicon — Hercoss"
summary: "The network on chip of the HERCOSS Exxo A1: 512-bit data, full AXI4 on every port, a 5 × 5 mesh with a packet plane and a plane of fixed-latency stream lanes, built to keep working when parts of the chip fail. On silicon, with every protection on, it carried about 289 billion AXI4 bursts and 161 billion stream packets in one hour with zero errors, while one of its nodes was killed and revived 405,476 times. Each time the network found its own detour in 150–157 clocks and lost no word. Its router control is formally proven, and the logic that gives every AXI4 request an answer, whatever goes wrong, is now proven on silicon: every slave hung on purpose under full traffic was fenced off in about 1 ms, and no master was ever left waiting."
datos:
  - "v0.71: quality of service on silicon at 250 MHz, zero failing paths (22 Dec)"
  - "v0.69.1: 250 MHz, zero failing paths (21 Dec)"
  - "Router control re-proven with the new protection"
  - "255 bn AXI4 bursts in 1 hour, 0 errors (v0.67)"
  - "≈ 289 bn AXI4 bursts in 1 hour, 0 errors"
  - "405,476 node kills in that hour"
  - "Heals in 150–157 clocks, 0 words lost"
  - "Router control: 4 properties formally proven"
  - "Never hang proven on silicon: 36 / 36 cases"
  - "Timing closed at 255 MHz"
---

{{< stats >}}
{{< stat "0" "failing timing paths at 250 MHz for v0.71 with quality of service on, one hour on silicon, 255 billion AXI4 bursts and zero errors with one master running as urgent (22 Dec)" >}}
{{< stat "−38 %" "mean wait of an urgent packet at a contended router output, 6.3 to 3.9 clocks, in simulation, at no cost in clock frequency (22 Dec)" >}}
{{< stat "180.7 M" "clocks survived with one corrupted copy of the control state, 0 errors" >}}
{{< stat "36 / 36" "slaves hung on purpose on silicon, each fenced off in about 1 ms while every master kept running" >}}
{{< stat "≈ 289 bn" "AXI4 bursts in one hour on silicon with every protection on, zero errors" >}}
{{< stat "405,476" "times a node was killed and revived in that same hour" >}}
{{< stat "0" "words lost while healing: every heal in 150–157 clocks, found by the network itself" >}}
{{< stat "4 / 4" "router control properties formally proven, with no depth limit" >}}
{{< /stats >}}

{{< aviso "Patent analysis in progress" >}}
This page reports what NOC_512 achieves. How its protection, route search and
self-healing mechanisms work is not published while a patent analysis is in
progress.
{{< /aviso >}}

## The short version

Every large chip is a city of blocks: processor clusters, Ethernet, PCIe, AI
engines, radio converters, memory. The network on chip is its road system.
**If a road closes, the city stops.**

**NOC_512** is the network on chip of the
[HERCOSS Exxo A1](/projects/hercoss-exxo-a1/): **512-bit data, full AXI4 on
every port**, and a 5 × 5 mesh that connects CPU clusters, FPGA fabric, PCIe
Gen5, terabit Ethernet, AI arrays, converters and memory. It has two planes:
a **packet plane** for AXI4 transactions and a **circuit plane** of
fixed-latency stream lanes. Every layer is built to keep working when parts of
the chip fail: **end-to-end ECC, triplicated control state, streams sent over
disjoint paths, automatic re-routing, and a route search done by the network
itself in hardware, with no table and no software.**

It runs on real silicon today and has passed hours of fault-injection tests
with zero errors. Since 22 December it also gives urgent traffic priority in every router, on silicon, at the full clock.

## Update, 22 December: quality of service on silicon {#qos}

**NOC_512 v0.71 puts the first system service, quality of service, on silicon
at the full 250 MHz clock:** zero failing paths, the whole test battery passed,
and a one-hour soak with one master running as urgent ended with **zero
errors.**

Quality of service lets software mark the traffic of any master as urgent at
run time. **Urgent packets pass ahead of normal ones in every router, and normal
traffic keeps a guaranteed share, so bulk transfers cannot be starved.** For the
Exxo A1 this is what lets converters, Ethernet and PCIe keep their timing while
bulk transfers run at full rate.

{{< fig "noc-qos22.svg" "Quality of service in every router: urgent traffic passes first, normal traffic keeps a guaranteed share. Below: urgent packets wait 38 % less at a contended router output (simulation), at no cost in clock frequency. Illustration of the result, not of the method." >}}

| Measured | Result |
|---|---|
| Timing at 250 MHz | Closed with **zero failing paths**, worst slack +0.004 ns (+0.006 ns before the service): **no clock frequency given up** |
| Area | **+3.2 % logic** and +1.5 % flip-flops on the whole test design |
| One-hour soak with one master urgent | **21.25 billion batches, 255.0 billion AXI4 bursts,** 158.3 billion and 118.7 billion stream packets, **0 errors,** firewall armed on every port, router memory error counter at zero |
| Earlier tests repeated | Firewall, triple redundancy, ECC, circuit protection, never hang and re-route **all pass again** |
| Wait of an urgent packet at a contended router output (simulation) | Mean **6.3 → 3.9 clocks**, worst case **11 → 6 clocks** |
| Priority on the silicon test mesh | The urgent master finished 0.4–0.5 % sooner and the others 0.2 % later, zero errors |

**Why the silicon priority figure is small:** the 2 × 2 test mesh has almost no
contention, so there is little for priority to win. It shows that the service
works and disturbs nothing. Measuring the latency gain under heavy contention on
silicon is the next step.

{{< fig "noc-qoscost22.svg" "What quality of service cost, why the chosen variant keeps the full clock, and what the small silicon test mesh shows." >}}

**Two variants of the service were built and measured.** The stricter one saved
less than one clock per hop for urgent packets but missed 250 MHz by 0.5 ns,
about 11 % of the clock of the whole network. The variant chosen costs no
frequency at all; the stricter one stays available as a build option.

{{< fig "noc-v071.svg" "Four releases at the same 250 MHz clock with the same traffic and zero errors each time, on FPGA silicon in our own lab." >}}

**Four releases, same clock, same traffic to the last digit shown, zero errors
each time:** every protection, every preparation for P2 and now the first
system service have cost no throughput.

## Update, 21 December: v0.69.1 on silicon, proofs renewed {#v0691}

**NOC_512 v0.69.1 closes timing at 250 MHz with zero failing paths, passes a
full one-hour soak on FPGA silicon with zero errors, and its router control is
formally proven again with the new protection in place.** The release carries
the packet format for the coming system services, and it moved exactly the same
traffic as the two releases before it.

{{< fig "noc-v0691.svg" "Three releases at the same 250 MHz clock with the same traffic and zero errors each time, on FPGA silicon in our own lab. Below: one structural change took the wider packet from 352 failing paths to zero." >}}

| Step | Result |
|---|---|
| Router proofs renewed | The four control properties of the router (credits, credit return, packet form, no flit from nothing) are **proven again with no bound on the number of clocks**, now on the router with error-corrected routing state, background scrubbing and route prefetch. A bounded check of 16 clocks from reset passed as well, after 55 hours of solver time |
| Packet format ready for P2 | The header grew by **14 bits** for the coming system services, inside the existing header error correction: **no new check bits, no change in any old field.** The flit is now 808 bits |
| v0.69.1 on silicon at 250 MHz | Timing closed with **zero failing paths** (worst slack +0.006 ns). Full board battery passed; one-hour soak: **21.25 billion batches, 255.0 billion AXI4 bursts, zero errors,** firewall armed on every port, router memory error counter at zero |

{{< fig "noc-flit21.svg" "The packet grew by 14 bits for the P2 system services, inside the existing header error correction." >}}

The wider packet first cost timing: 352 failing paths. The path map pointed at
one chain inside the ordering logic of the network interfaces; **one structural
change removed it and all 352 failing paths with it,** with identical behaviour
clock for clock.

| Release | Flit | Worst slack at 250 MHz | Failing paths | One-hour soak |
|---|---|---|---|---|
| v0.62.2 | 794 bits | −0.010 ns | 45 | 21.25 billion batches, 0 errors |
| v0.67 | 794 bits | 0.000 ns | 0 | 21.25 billion batches, 0 errors |
| **v0.69.1** | **808 bits** | **+0.006 ns** | **0** | **21.25 billion batches, 0 errors** |

**Three releases, same clock, same traffic to the last digit shown, zero errors
each time:** every protection and every preparation for P2 so far has cost no
throughput.

{{< fig "noc-proof21.svg" "The four control properties of the router, formally proven again with no bound on the number of clocks, on the protected router." >}}

## New on 16 December: v0.67, every router now protects its own memory {#v067}

**NOC_512 v0.67 closes timing at 250 MHz with zero failing paths and passes a
full one-hour silicon soak with zero errors.** The release adds
error-correcting storage inside every router, with background scrubbing, an
optional full triple-redundancy mode and a faster decision path in every
network interface. It costs **about 1 % more logic and not a single cycle of
throughput:** the soak moved the same traffic as the previous release at the
same clock. The hardware firewall was armed on every port throughout.

{{< fig "noc-v067.svg" "NOC_512 v0.67 on FPGA silicon in our own lab: a 2 × 2 self-test mesh with four AXI4 masters, four memories, three streams and the firewall armed." >}}

Every board test of the release passed:

{{< fig "noc-tests67.svg" "The nine board tests of v0.67, all passed on FPGA silicon." >}}

| Test | What it does | Result |
|---|---|---|
| One-hour soak | All masters and streams at full load for 3,600 s | **255.0 billion AXI4 bursts,** 158.3 and 118.7 billion stream packets, **0 errors** |
| Triple redundancy | One copy of the control state corrupted on every clock | **180.7 million clocks with a wrong copy, 0 errors** |
| ECC | Single- and double-bit faults injected into flits | **10.5 million flits corrected,** every double fault detected |
| Never hang | Slaves hung three ways, reads silently lost | 12 hang cases and 4 lost reads: **every request answered, no master ever waited** |
| Re-route | A path cut under traffic, then repaired | Traffic moved to a spare route and back, **no word lost** |
| Firewall | Access control under random traffic | **Validated in silicon:** 200,000 random requests answered as configured, no denied write reached memory |
| Router memory | Error counter of the new router ECC after the soak | **0** |

### Timing closure driven by data

The new protection first cost timing: the design missed 250 MHz by up to
0.207 ns. Instead of guessing, every build was mapped path by path with an
in-house tool, which showed exactly where each change had moved the
bottleneck. **Two releases later, 1,417 failing paths became zero.**

{{< fig "noc-endpoints67.svg" "From 1,417 failing paths to zero in two releases, at 250 MHz." >}}

Three structural changes did it, and each was checked clock for clock against
the previous release in simulation, with identical results in every
regression, before it went to silicon. The unprotected packet plane has run on
the same silicon at up to 375 MHz; the fully hardened network runs at 250 MHz
on this low-power FPGA speed grade.

### 25 blocks, one network

Every block of the A1 talks through NOC_512: the 16 RV128IMAC cores, the FPGA
fabric, three PCIe Gen5 x16 ports, 1.6 Tb/s and 400 Gb/s Ethernet, the AI
array, the converters and RF, external memory and the boot and crypto node.

{{< fig "noc-floor67.svg" "25 blocks, one network: the Exxo A1 floor plan on NOC_512. The full 5 × 5 mesh runs in simulation." >}}

Two planes run side by side on the same mesh. The **packet plane** carries full
AXI4 transactions between any master and any slave, with end-to-end ECC on
every flit; at 250 MHz one 512-bit link moves **128 Gb/s in each direction.**
The **stream plane** carries line-rate lanes for Ethernet, PCIe, converters
and AI, reconfigurable while the chip runs and protected over disjoint paths:
**57 lanes, 7.73 Tb/s of payload** in the A1 plan.

### Production feature set today

| Feature | What it gives the chip | Status |
|---|---|---|
| Full AXI4, 512-bit data, 64-bit addresses | Any master to any slave, bursts up to 256 beats | Silicon |
| Per-ID ordering in every network interface | Transactions with one ID never overtake each other | Silicon |
| End-to-end ECC on header and data | Single-bit errors corrected, double-bit errors detected | Silicon |
| ECC on the routing state of every router, with scrubbing | Upsets in stored routes found and corrected in the background | **Silicon (v0.67)** |
| Triple-redundant control state | Keeps working with one corrupted copy | Silicon |
| Full triple-redundancy option per block family | Voters and logic triplicated too, selectable per family | Simulation |
| Never hang | Missing nodes, timeouts, quarantine, hung slaves fenced off | Silicon |
| Hardware firewall | Access control between security domains, closed start-up | **Validated in silicon** |
| Quality of service | Urgent traffic passes first in every router, normal traffic never starves, priority per master set by software at run time | **Silicon (v0.71)** |
| Circuit-switched stream plane, protected over disjoint paths | Line-rate lanes; a dead path or flipped bits cost no data word | Silicon |
| Automatic re-route and hardware route search | A new route in about 150 clocks when a node dies, no software | Silicon |
| Router control properties | Credits, credit return, packet form, no flit from nothing | **Formally proven (unbounded)** |
| Full 5 × 5 A1 mesh | All 25 blocks, node-kill campaigns | Simulation: one dead node, no word lost |

### Next: P2, the system services

With transport, protection and security in place, phase P2 adds the services
that make NOC_512 the nervous system of the chip rather than its wiring.

{{< fig "noc-p2.svg" "Phase P2: the four system services that come next." >}}

Each service is built to the same standard as the rest of the network:
switchable at build time, verified clock for clock against the release before
it, and validated on silicon. The first service, **quality of service, is on silicon since v0.71** with its priority classes, and its bandwidth regulation comes next; the packet format already carries the fields the other three need, and since 21 December the router proofs cover the new routing-state protection.

## New on 9 December: a master is never left waiting, proven on silicon

A production interconnect has to answer **every request, whatever goes
wrong.** On 9 December NOC_512 proved it on the board. The memory behind each
of the four nodes was hung on purpose in three different ways, one after the
other, while four AXI4 masters and three streams ran at full rate, and then
brought back. **36 cases, 36 passes.**

{{< fig "noc-hang36.svg" "Every slave hung three ways on silicon at 255 MHz under full traffic: fenced off in about 1 ms, no master left waiting, no error after recovery." >}}

| Run | Cases | Fenced off after | Masters left waiting | Errors after recovery | Stream words lost |
|---|---|---|---|---|---|
| Traffic seed 1 | 12 | 0.97–1.02 ms | **0** | **0** | **0** of 378 M packets |
| Traffic seed 77 | 12 | 0.97–1.03 ms | **0** | **0** | **0** of 378 M packets |
| No pauses in the traffic | 12 | 0.99–1.02 ms | **0** | **0** | **0** of 496 M packets |

The time limit of the slave unit is 1.03 ms in this build; the chip
integrator chooses it. The same build closes timing at **255 MHz with
+0.044 ns to spare**, and it passes every earlier board test as well.

### The way back to normal

The hard part of a fault-tolerant design is not the fault, it is **the way
back.** The board test was written first as a simulation. On its first run
the network did exactly what it should while the slave was hung, and then
showed hundreds of errors after the slave returned: the fence was lifted in the
middle of a packet. The release was redesigned so that it waits for a packet
boundary and empties the network's side of the port first. The simulation
passed with four different settings, and **the board then passed 36 of 36
cases on the first attempt.**

## One hour, every protection on, zero errors (8 December)

The latest build carries **every protection at once, plus AXI4 ordering, the
hardware route search and the new never-hang logic**, and still closes timing
at **255 MHz**, the same clock as before the never-hang logic existed. On the board it ran
for one hour under full traffic while one of its stream switches was killed
and revived at random, from back-to-back to 20 ms apart.

{{< fig "noc-soak6.svg" "One hour on silicon with every protection on, 255 MHz, our lab board. The latest build." >}}

| In that hour, on silicon | |
|---|---|
| AXI4 bursts | **≈ 289 billion, zero errors** (24.08 billion test batches × 12 bursts; the same hour before the never-hang logic gave ≈ 294 billion) |
| Stream packets | **161 billion, zero errors** |
| Node killed and revived | **405,476 times** |
| Time to heal, every time | **150–157 clocks (0.59–0.62 µs)**, mean 150.8 clocks, the detour found by the network itself |
| Words lost while healing | **0**: the guard rebuilds every word meanwhile |

### The latest build, test by test

Board: our lab's FPGA prototype. The self-test is a
2 × 2 network with four AXI4 masters, three stream circuits and a guarded
stream over two disjoint paths, driven by a Linux tool on the board.

| What is done to the chip | Result on silicon |
|---|---|
| A request to a node that does not exist; then every slave hung three ways under full traffic and brought back | **DECERR for the missing node; 36 of 36 hang cases pass** |
| Full AXI4 traffic on four masters and three streams | **96 million bursts, 0 errors** |
| Single-bit faults on the data units, then double-bit faults | **10.5 million corrected; every double fault detected** |
| One of three copies of the control state wrong on every clock | **163 million cycles with a wrong copy, 48 million bursts, 0 errors**; repeated with a second traffic seed |
| One path dead, then flipped bits, then words damaged inside the receiver | **191 million words rebuilt, 0 lost.** With a dead path *and* flipped bits words are lost, and **every one is counted** |
| A stream switch killed under traffic | Lane back after 150 clocks, found by the network, everything given back afterwards, **0 words lost** |
| The switch killed and revived at random for one hour | **405,476 kills, every heal 150–157 clocks, 0 words lost, 0 AXI4 errors** |

## A master is never left waiting

A production interconnect must give **every request an answer, whatever goes
wrong.** NOC_512 does, in both of its bridges, and keeps the AXI4 order per ID
while doing it.

{{< fig "noc-neverhang.svg" "Every AXI4 request gets exactly one answer, in AXI4 order, even when a node, a slave or an address is wrong. Proven on silicon at 255 MHz; the per-transaction time limit in simulation." >}}

| Situation | What NOC_512 does | Measured |
|---|---|---|
| Address without a node | The master unit answers DECERR itself, with the right number of beats | **Silicon:** DECERR on a read and on a write |
| Same AXI4 ID to two different nodes | The second waits for the first: AXI4 order is kept | Simulation: **16 ordering errors without it, 0 with it** |
| A slave stops taking requests | Its slave unit fences it off and answers every request with an error | **Silicon:** fenced off after 0.97–1.03 ms |
| A slave stops in the middle of a read burst | Its slave unit closes the packet; the master unit completes the burst with error beats | **Silicon:** fenced off after 0.97–1.02 ms |
| A slave takes requests and never answers | The node goes into quarantine: open requests answered with an error, late answers dropped, new requests answered at once | **Silicon:** quarantine in every such case; next request answered in **7 clocks** (simulation) |
| A slave loses one transaction and keeps answering the others | Every transaction has a time limit of its own; the lost one gets its error | Simulation: error after **259 clocks**, limit 256; board build running |
| The slave is repaired | Its owner resets it and asks for it back; the network lets it in at a packet boundary | **Silicon:** zero errors after each of 36 recoveries |

**What is proven on silicon, and what is not yet:** the error answers, the
fence and the quarantine are proven on silicon at 255 MHz. The time limit per
transaction is proven in simulation, and its board build is running.

## Formally proven, not only tested

A test shows what happens in the cases you try. **A formal proof covers every
case.** We say *formally proven* only where the proof has no depth limit, and
*formally verified to N clocks* everywhere else.

| Block | Property | Result |
|---|---|---|
| Packet router | Never sends without credit; never returns more credit than flits taken; packets leave whole and never interleaved; never sends more flits than it holds | **Formally proven, no depth limit.** All four re-proven together in **77 seconds**. Re-proven on 21 December on the router with error-corrected routing state, background scrubbing and route prefetch; a bounded check of 16 clocks from reset passed after 55 hours of solver time |
| 2 × 2 stream mesh | No circuit loops, no delivery to the wrong circuit, every lane returns home | Formally verified to 20 and 44 clocks |
| Hardware route search | Correct behaviour of one node's search logic | Formally verified to 32 clocks |
| Its triplicated version | One whole slice broken arbitrarily: still correct | Formally verified to 16 clocks |

{{< detalle "Scope of the router proof" >}}
One router, with neighbours that follow the credit protocol. The payload is
reduced to 4 bits in the proof; this covers the full 512 bits because the
router never reads the payload. That last step is a design argument, not a
tool result.
{{< /detalle >}}

## Every protection level, measured on silicon

Each protection was added on its own, taken to the board and **run for one
hour at full load** before the next one was added. **Every level: zero
errors.**

{{< fig "noc-protclock.svg" "Clock proven on silicon for each protection level, from 375 MHz unprotected to 255 MHz with every protection on. One hour each, zero errors." >}}

| Configuration | Clock | AXI4 bursts in the hour |
|---|---|---|
| Unprotected | 375 MHz | 491,570 million |
| + end-to-end ECC | 375 MHz | 437,630 million |
| + triplicated router and link state | 300 MHz | 350,107 million |
| + triplicated bridges and stream configuration | 285 MHz | 332,598 million |
| + circuit guard over disjoint paths | 275 MHz | 320,931 million |
| + protected FIFOs, triple bridge memories | 275 MHz | 320,928 million |
| + automatic re-route with trial return | 265 MHz | 309,260 million |
| 794-bit data unit for the 5 × 5 chip | 265 MHz | 309,261 million |
| + hardware route search, AXI4 ordering | 255 MHz | ≈ 294,000 million, with 405,478 node kills |
| **+ never hang: error answers, timeouts, quarantine** | **255 MHz** | **≈ 289,000 million, with 405,476 node kills** |

**Protection costs clock on an FPGA. Every step was measured, not estimated,
and none of them cost a single error.** In the A1 chip this logic is dedicated
silicon, not FPGA fabric.

{{< detalle "What do the FPGA clock figures mean for the chip?" >}}
They are measured on an FPGA, not on the Exxo A1. The chip's clock depends
on the production node; the A1 targets about 1.5 GHz for the network. On the
FPGA, 1.6 Tb/s on a single 512-bit link would need 3.1 GHz, which is why bulk
traffic is spread over several stream circuits in parallel.
{{< /detalle >}}

{{< fig "noc-why.svg" "Clock needed for 1.6 Tb/s on one 512-bit link, against the ceilings measured on the FPGA." >}}

## The engineering story of this week: from −2.6 ns to +0.066 ns

Adding AXI4 ordering made the 255 MHz build **fail timing by 2.6 ns.** Five
builds later it closes with margin to spare: the ordering decision moved into
registers, the lookup was pipelined, the receiver counters were pipelined, and
finally the 544-bit integrity check of the stream receiver was taken out of
its critical loop by an algebraic precomputation, **checked against the full
computation for every case.**

{{< fig "noc-closure.svg" "Worst slack of five consecutive builds at 255 MHz on an FPGA. The last one meets timing." >}}

**Same behaviour, bit for bit:** the one-hour soak results did not change, and
the design meets 255 MHz. The clock was not lowered to get there.

### The board caught what simulation had missed (7 December)

This is how every protection is treated: **attacked on real hardware, not only
simulated.** When the hardware disagrees with the simulation, the simulation is
fixed first.

{{< fig "noc-nhtiming.svg" "Six builds while the never-hang logic was brought back to 255 MHz. The 245 MHz build passed every simulation but failed one board test; the newest build, with the board test for hung slaves, closes at +0.044 ns." >}}

1. **The first never-hang build passed every simulation** and met timing at
   245 MHz. On the board, the triple-redundancy test, which makes one of three
   copies of the control state wrong on every clock, **reported errors.** Every
   other test passed, including a one-hour soak.
2. **The cause was found the same day:** in the new logic, a wrong copy could
   stay wrong one clock longer, so two of three copies could be wrong at once
   and the vote lost. The simulation had never run that test on this path.
3. **The simulation was extended until it reproduced the board,** then the
   design was fixed: all three copies now follow the voted result. The same
   simulation passes with five different traffic seeds.
4. **The fix cost timing,** and the next build gave it back and more:
   **+0.036 ns at 255 MHz**, the same clock as before the never-hang logic
   existed.
5. **On the board at 255 MHz every test passes:** the triple-redundancy test
   with 0 errors in 48 million bursts, and the one-hour soak with 405,476 node
   kills and no word lost.
6. **On 9 December the newest build closed at +0.044 ns** and passed the new
   board test for hung slaves: 36 of 36 cases.

## The full A1 network, in simulation (5 × 5)

The chip's network is a 5 × 5 mesh of 25 nodes with **8 stream lanes per link
and 92 guarded lanes in 35 groups.** Data units are 794 bits wide: 512 bits of
data plus header and checks.

| Scenario | Result |
|---|---|
| Clean traffic, 35 guarded stream groups at once | No word rebuilt, none lost |
| Six transit nodes switched off one at a time | 227,768 words, 14,039 rebuilt, **0 lost** |
| Same with ECC and all triplication | 231,216 words, 14,279 rebuilt, **0 lost** |
| Two nodes dead at the same time, all 25 worst pairs | **54 / 54 runs pass.** Words lost only where no path is left, **every one counted, none wrong**; with search priority **68 % fewer words lost** |

{{< fig "noc-a1plan.svg" "Traffic plan of the Exxo A1 on the 5 × 5 mesh, run in simulation with the complete network." >}}

On the 25-node A1 plan, in RTL simulation:

- **19 stream circuits at once**, 57 data lanes, **7.73 Tb/s** of guaranteed
  bandwidth at 265 MHz, alongside the packet plane.
- **One dead switch at a time** (six different switches, each dead for 800
  cycles): **65 of 66 affected lanes back in service** while the switch is
  still dead. The remaining one has no free path anywhere in the mesh.
  **Zero words lost**, and every circuit returns home once the switch
  recovers.
- With the self-healing logic hardened and its internal state corrupted on
  **every clock cycle in all 25 switches**, the results are **identical word
  for word** to the run without corruption.

{{< fig "noc-chipfail.svg" "Failures rehearsed on the full 5 × 5 mesh in simulation." >}}

## Roadmap to a production NoC

| Step | What | Status |
|---|---|---|
| P1a | AXI4 order per ID | **Done, on silicon** |
| P1b | Never hang: DECERR, timeouts, quarantine, fenced slaves | **Done, proven on silicon at 255 MHz** (36 of 36 hang cases); time limit per transaction proven in simulation, board build running |
| P1c | Firewall: access control between security domains | **Validated in silicon** (v0.67) |
| P2 | Quality of service, interrupts and doorbells as messages, atomic operations, multicast writes | **In progress:** quality of service on silicon with priority classes (v0.71, 22 December), bandwidth regulation next; packet format ready for the other three |
| P3 | Management in band: every counter readable through the network, topology discovery, commands at a global time | Planned |
| P4 | Packet routes around dead routers | Planned |

Also ahead: checks for any length of time where today they are bounded, a
larger device to take the full 25-node network to hardware, and a radiation
test campaign.

## Why a network on chip matters

In a modern system-on-chip, raw compute is rarely the bottleneck. **Moving
data is.** A 1.6 Tb/s Ethernet port, a PCIe Gen5 x16 link, an AI array and an
RF front end all need to exchange data at the same time, without one slowing
the others down, and without the whole chip failing when one part
misbehaves.

For a chip meant for long space missions, that last point is decisive. Over
ten years in orbit or in deep space, parts of a chip will be hit by energetic
particles. A bit flips; a switch locks up. On Earth, the same reliability
matters for data centres, telecom and any system that cannot be stopped for
repair. **A network that keeps its data intact and works around its own
failures is what lets the rest of the chip keep running.**

## What NOC_512 is

Two networks in one, sharing the same mesh of nodes:

| | Packet plane | Stream plane |
|---|---|---|
| Carries | Memory reads and writes between any two blocks (AXI4) | Continuous high-bandwidth streams: Ethernet, PCIe, AI, RF, converters |
| How | Packets find their way hop by hop | Lanes reserved end to end: guaranteed bandwidth, constant latency |
| Width | 512-bit data, with protection | 512-bit lanes, 8 lanes per link in the A1 |

{{< fig "noc-planes.svg" "One mesh, two planes. Conceptual." >}}

**Built for the A1 chip:** a 5 × 5 mesh of 25 nodes connecting four processor
clusters (16 [RV128IMAC](/projects/rv128imac/) cores), six FPGA fabric ports,
three PCIe and three Ethernet ports (including
[1.6 Tb/s](/projects/eth-1t6/)), three AI array ports, the ADC and RF
converters, two external memory ports ([DDRC_72](/projects/ddrc-72/)), and
the boot, crypto and slow-peripheral node.

**Protected at every level:**

- **End-to-end error correction** on every packet: single-bit errors
  corrected, double-bit errors detected.
- **Fault-tolerant control state** in routers, links, bridges and
  configuration: internal state corrupted on every clock gives exactly the
  same result as a run with no faults.
- **Protected memories** inside the bridges.
- **Protected streams:** a cut path or flipped bits cost no data.
- **Automatic re-routing** onto prepared backup routes, with automatic return
  when the original path works again.
- **Self-healing with a hardware route search.** The mesh finds its own way
  around a switch that has failed: no table, no software.
- **New: AXI4 order per ID,** and **a master is never left waiting:** every
  request gets exactly one answer, whatever goes wrong.
- **It tells the truth when it cannot cope:** every lost word is counted and
  none is ever delivered wrong.

### Faults on purpose, on silicon

{{< fig "noc-faults.svg" "Earlier fault-injection runs on the FPGA board while the network carried traffic." >}}

## How self-healing reached silicon (26–29 November)

The first chapter of the NOC_512 silicon story, kept here in full.

### 29 November: a second build, and self-healing that protects itself

**The self-healing logic has been restructured, rebuilt and taken back to the
board. It behaves exactly like the first build:** same repair time, same
statistics, zero loss. Two independent one-hour runs on two different builds
now add up to **more than 810,000 switch failures in silicon without losing a
single data word.**

{{< fig "noc-builds.svg" "Two one-hour silicon runs at 255 MHz on two different builds of the self-healing logic. In silicon." >}}

Repair times in the second build: 311,836 repairs in 0–150 clock cycles,
12,846 in 151–200, **none above 200.** No long tail: the repair time is
practically deterministic.

#### Self-healing logic that is itself triple-redundant

Until now only the stored state of the self-healing logic was kept in three
voted copies. **The new version triplicates everything:** decision logic,
internal registers, voters and outputs. A fault anywhere inside one copy,
transient or permanent, is outvoted. It is verified in simulation on the full
25-node chip, synthesised, and formally checked to behave exactly like the
single-copy version (16 clock cycles deep, with faults injected at will into
its stored state). In the full-chip simulation, **with one copy corrupted on
every clock cycle in all 25 switches, the results were identical word for
word.**

{{< fig "noc-tmrcost.svg" "FPGA cost and speed of one 8-lane switch for each version of the self-healing logic. Synthesis. In the A1 this is dedicated silicon." >}}

| Version of the self-healing logic | LUTs | Max. clock |
|---|---|---|
| Single copy | 16,400 | 301 MHz |
| Stored state in three voted copies, half-rate control | 28,000 | 314 MHz |
| **Fully triple-redundant, half-rate control** | **75,500** | **344 MHz** |

- **Half-rate control:** the self-healing logic decides every other clock while
  the data keeps moving at full speed. It costs a few clock cycles of repair
  time and buys timing margin.
- **About 4.6 times the logic of the single copy, and no loss of speed.** It is
  intended for the radiation-tolerant variant of the A1; the commercial variant
  can use the single copy. One design, selectable per variant.
- **The data path is untouched in every version:** data words never pass
  through the self-healing logic.
- The triple-redundant versions do not fit our small evaluation FPGA together
  with everything else, so **the silicon runs use the single copy.**

#### Three lines of evidence that agree

1. **Simulation predicted 149 clock cycles.**
2. **Silicon measured 149 clock cycles**, then 148–156 over more than 810,000
   repairs on two builds.
3. **Formal checking found no violation:** one switch (nine safety rules, 32
   clock cycles deep with every waiting time reachable, 24 with the real ones),
   and a whole 2 × 2 network (no loop in 20 cycles, 44 in the long run; full
   return home in 44 cycles, after 27 h 41 min of solver time). Reachability of
   every behaviour was shown separately, so the checks are not empty.

### 28 November: the whole network, formally verified

Testing shows what happens in the cases you try. **A formal check covers
every case, up to its depth.** On 28 November the checker finished the whole network: a 2 × 2
network of four switches, with **every configuration and every pattern of
failed switches** left open to it.

{{< stats >}}
{{< stat "0" "ways for the switches to form a loop, in any configuration and any failure pattern" >}}
{{< stat "0" "ways to deliver one circuit's data to another circuit's destination" >}}
{{< stat "20–44" "clock cycles deep, the bounded checks, with a complete return home verified once failures stop" >}}
{{< stat "27 h" "for the longest of these checks" >}}
{{< /stats >}}

{{< fig "noc-formal-net.svg" "Formal verification of the whole 2 × 2 network, completed 28 November 2026. Bounded checks of 20 to 44 clock cycles." >}}

The network was formally verified **never to form a loop**, **never to deliver one
circuit's data to another circuit's destination**, and, once failures stop,
**to return completely to its original configuration.** These are bounded
checks of 20 to 44 clock cycles; checks for any length of time are the next
step.

### What changed on 26 November 2026

**In one day, the self-healing network went from simulation to silicon to
formal verification.**

{{< fig "noc-day.svg" "One day: simulation predicted 149 cycles, silicon measured 149 cycles, a one-hour soak confirmed it 405,522 times, and a model checker found no way to break it." >}}

- **First silicon run.** A switch was disabled under full traffic on the test
  board. The network restored the affected lane by itself in **149 clock
  cycles (0.58 µs)**, exactly the figure predicted by simulation, and returned
  to its original configuration when the switch came back. No data lost.
- **One-hour endurance test in silicon.** **405,522 switch failures** with
  random timing, every repair in **148 to 156 clock cycles**. More than **160
  billion data words, none lost or damaged.**
- **Formal verification.** A mathematical model checker explored *every
  possible input sequence* to one switch and found **no way to break any of
  its nine safety rules** within the checked depth.
- **Full-chip regression.** The 25-node A1 network in simulation gives the same
  results as before: zero words lost with one failed switch.
- **Honest limits.** The hardened version of the self-healing logic does not
  fit the small test FPGA together with everything else, so silicon ran the
  basic version. The hardened version is verified in simulation and formally.

### The headline result: self-healing, in silicon

#### The test

A 2 × 2 version of NOC_512 runs on an FPGA in our lab at **255 MHz**, with memory traffic on the packet plane and two
stream circuits on the stream plane, one of them protected. A test hook
**kills the stream switch of one node**: it stops sending anything, exactly
like a switch that has failed.

Nobody tells the network which switch failed. No software reacts. No backup
route is prepared.

{{< fig "noc-heal-concept.svg" "Self-healing in three steps: normal route, detour found by the mesh itself, automatic return. Conceptual drawing." >}}

#### What happens

{{< fig "noc-heal-withwithout.svg" "Without self-healing, the stream survives but runs without a safety net. With it, the safety net is back in under a microsecond." >}}

| | Without self-healing | With self-healing |
|---|---|---|
| The lane through the failed switch | Stays dead for as long as the switch is dead | **Alive again after 148–156 clock cycles (≈ 0.6 µs)** |
| Data words the protection has to rebuild | **191 million per second** | **None** once the lane is back |
| Words lost | 0 (protection covers it) | **0** |
| When the switch comes back | – | The network returns to its original configuration by itself |

Without self-healing, the stream survives only because its protection
rebuilds every word. That works, but the stream is running without a safety
net: one more fault and data is lost. **With self-healing, the safety net is
restored in under a microsecond.**

#### One hour, 405,522 failures (first build)

A single success proves the idea works. To show it is reliable, the switch
was killed and revived again and again for one hour, with random timing,
from microseconds to tens of milliseconds, including failures that strike
while the network is still repairing the previous one.

{{< fig "noc-heal-soak.svg" "The one-hour silicon soak at 255 MHz, every counter checked at the end." >}}

| One-hour silicon soak | |
|---|---|
| Switch failures | **405,522** |
| Repairs measured | 324,687, **all between 148 and 156 clock cycles** (mean 148.8) |
| Failures that struck while the repair was still in place | 80,835: the lane never even went down |
| Return to the original configuration checked | 6,336 times, 6,336 correct |
| Stream data words | More than **160 billion**, **none lost, none damaged** |
| Memory traffic alongside | **24.8 billion** transaction batches, **zero errors** |

#### Practically deterministic

{{< fig "noc-heal-time.svg" "How long a lane stays down after its switch dies. Self-healing measured in silicon; prepared backup routes from full-chip simulation." >}}

| Repair time (clock cycles) | Repairs |
|---|---|
| 0 – 150 | 311,774 |
| 151 – 200 | 12,913 |
| More than 200 | **0** |

A spread of eight clock cycles over hundreds of thousands of events, and no
long tail. The same 149 cycles were measured in RTL simulation before the
first silicon run: **the hardware does exactly what the model predicted.**

#### Why this is different

Most fault-tolerant networks repair themselves with help: software that
notices the failure, tables prepared in advance, a controller that decides.
**NOC_512 needs none of them.**

{{< fig "noc-ideas.svg" "Four things the network does not need in order to heal itself." >}}

- **No software in the loop.** The repair is over before a processor would
  even have noticed an interrupt.
- **No route tables.** Nothing has to be prepared in advance for each
  possible failure.
- **No central controller.** There is no single block whose failure would
  stop the repair itself.
- **No knowledge of what failed.** The network does not need to be told
  which switch is gone.

#### Formally verified, not only tested

Tests show what happens in the cases you try. **Formal verification checks
every possible case, up to a stated depth.** A model checker explored every possible input
sequence to the self-healing logic of one switch (any traffic, any neighbour
behaviour, any configuration) and found no way to break any of its nine
safety rules within that depth.

{{< fig "noc-formal.svg" "Formal verification of the self-healing logic of one switch, by model checking within the stated depths." >}}

- **Nine safety rules, all holding** for every input sequence: 32 clock cycles
  deep with every waiting time reachable, 24 with the real ones.
- **The hardened version behaves exactly like the basic one**, with faults
  injected at will, checked 16 clock cycles deep.
- **The whole network, done on 28 November:** in a 2 × 2 network, with every
  configuration and every pattern of failed switches open to the checker, the
  switches never form a loop, never deliver a circuit's data to the wrong
  destination, and always return home (bounded checks of 20 to 44 cycles).

{{< detalle "Clock cycles, not microseconds: what does this mean for the chip?" >}}
The repair takes about 149 clock cycles whatever the clock. At 255 MHz on
the FPGA that is 0.58 µs; at the gigahertz-class clocks of a dedicated chip
it would be a fraction of that. In the 2 × 2 test system the self-healing
logic of all four nodes takes about 10,300 LUTs, roughly 9 % of the test
system. Its hardened version is verified in simulation; it does not fit this
small device together with everything else, and waits for a larger one.
{{< /detalle >}}

## How we got here

| Stage | Result |
|---|---|
| Packet router, 512-bit | ~409 MHz out-of-context on the prototype FPGA |
| Stream plane | ~583 MHz ceiling out-of-context |
| First silicon, 2 × 2 | Passed at **250 MHz**, then **350** and **375 MHz**; one-hour soaks with zero errors |
| End-to-end error correction | Silicon at **375 MHz**: self-test, injected errors corrected, one-hour soak, zero errors |
| Fault-tolerant control state | Silicon at **285–300 MHz**, with internal state corrupted on every clock: zero errors |
| Protected stream circuits | Silicon at **275 MHz**: a dead path or flipped bits cost no data |
| Protected bridge memories | Silicon at **275 MHz** |
| Automatic re-route with return | Silicon at **265 MHz**: no word lost while moving to the backup route and back |
| Wider data units for the 25-node chip | Silicon at **265 MHz**, one-hour soak, zero errors |
| 25-node A1 plan | Full circuit plan in simulation, 7.73 Tb/s guaranteed |
| **Self-healing** | Simulation on the full chip, then **silicon at 255 MHz on two builds: more than 810,000 failures repaired in ≈ 0.6 µs, no data lost** |
| **Formal verification** | Self-healing logic of one switch: nine safety rules hold for every input sequence within the checked depth; hardened version equivalent under fault injection; **whole 2 × 2 network: no loops, no wrong delivery, complete return home** |
| **Fully triple-redundant self-healing logic** | Simulation on the full 25-node chip, synthesis at **344 MHz**, formal equivalence with the single copy |
| **Every protection plus hardware route search and AXI4 ordering** | Silicon at **255 MHz** after five builds of timing work: **≈ 289 billion AXI4 bursts and 161 billion stream packets in one hour, 405,476 node kills, zero errors** |
| **Router control formally proven** | Four properties, no depth limit, re-proven in 77 s |
| **Never hang** | DECERR, timeouts, quarantine and fenced slaves **proven on silicon**: 36 of 36 hung-slave cases fenced off in about 1 ms, no master left waiting, zero errors after recovery |

Every step followed the same rule: **simulate it, put it on silicon, run it
for an hour, publish the number.** What does not fit our board yet is
labelled as simulation, not as a result.

## What this is, and what it is not yet

| | Status |
|---|---|
| Every protection together with hardware route search and AXI4 ordering, 2 × 2, 255 MHz | **Measured in silicon** (one hour, zero errors) |
| Packet router control (four properties) | **Formally proven, no depth limit** |
| Never-hang protections (DECERR, fence, quarantine) | **Proven on silicon** (36 of 36 hang cases); per-transaction time limit in simulation, board build running |
| Packet plane with all its protections, stream protection, automatic re-routing | **Measured in silicon** |
| Self-healing of the stream plane, 2 × 2 network with one possible detour | **Measured in silicon** |
| Self-healing logic of one switch, basic and hardened | **Formally verified** within the checked depth (32 / 24 cycles; hardened version 16 cycles under arbitrary fault injection) |
| 25-node A1 network, two simultaneous failures, hardened self-healing logic | Simulation and synthesis |
| Whole network (2 × 2): no loops, no data to the wrong destination, complete return home after failures | **Formally verified** (bounded checks of 20 to 44 clock cycles) |
| Fully triple-redundant self-healing logic | Simulation on the full chip, synthesis (344 MHz), **formally checked** equivalent to the single copy (16 cycles) |
| v0.67: router ECC, firewall, faster interfaces, 2 × 2, 250 MHz | **Measured in silicon** (one hour, zero errors, zero failing timing paths) |
| v0.69.1: 808-bit packet ready for P2, 2 × 2, 250 MHz | **Measured in silicon** (one hour, zero errors, zero failing timing paths, router memory error counter at zero) |
| v0.71: quality of service, 2 × 2, 250 MHz | **Measured in silicon** (one hour with one master urgent, zero errors, zero failing timing paths, every earlier test passed again); latency gain under heavy contention measured in simulation |
| Full triple-redundancy option per block family | Simulation |
| Radiation testing | Not done yet. Fault injection shows tolerance to the faults we inject, nothing more. **No radiation qualification is claimed** |
| ASIC implementation | Part of the HERCOSS Exxo A1 chip programme |

## In the Exxo A1

NOC_512 is the backbone of the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/):
it links the sixteen RV128IMAC cores, the FPGA fabric, the AI and
attitude-control engines, memory and all I/O. The commercial A1 can run the
network with lighter protection; the radiation-tolerant A1 uses all of it.

*All figures come from our own runs. Silicon figures are from an FPGA
prototype, not from the final
chip.*

Interested in the HERCOSS Exxo A1 or in NOC_512?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
