---
build:
  publishResources: false
title: "RV128IMAC — the core of the Exxo A1: self-healing memory, floating point and isolation"
layout: rv128
weight: 2
estado: "23 Dec 2026: self-healing memory on both cores and 100 MHz, verified in simulation and timing closure, 48 / 48 planted design bugs caught, 0 cycles lost; silicon run next · On silicon since 15 Dec 2026: memory protection between threads and operating systems on silicon, 35 / 35 checks, Linux 20 / 20 · 13 Dec: one floating-point unit shared by both hardware threads · 75 MHz since 9 Dec · 128-bit RISC-V with IEEE-754 single and double precision, 140 / 140 programs · Processor core of the HERCOSS Exxo A1"
seotitle: "RV128IMAC — 128-bit RISC-V core with IEEE-754 floating point, running on silicon — Hercoss"
summary: "A 128-bit RISC-V processor that repairs its own memory: since 23 December 2026 caches, address translation and every register of both cores are protected against bit flips, verified in simulation, with the silicon run next. It runs Linux, talks across CPUs in one instruction, and computes in IEEE-754 floating point, all proven on silicon. The Hercoss RV128IMAC is the processor of the HERCOSS Exxo A1: 128-bit and 64-bit RISC-V on one core, Linux 6.6, a cross-CPU call in 1.35 µs and hardware SHA-3 at up to 129 MB/s from a Linux process with no driver. On 7 December 2026 its new single- and double-precision floating-point unit passed 140 of 140 test programs on the FPGA prototype, after more than 66 million IEEE-754 test vectors matched the reference bit for bit."
datos:
  - "Self-healing memory on both cores (23 Dec, simulation): 48 / 48 planted design bugs caught"
  - "100 MHz in timing closure with all protection (23 Dec); 75 MHz on silicon"
  - "Memory protection per thread on silicon (15 Dec): 35 / 35, Linux 20 / 20"
  - "One FPU for both hardware threads, on silicon (13 Dec)"
  - "75 MHz prototype clock since 9 Dec, ≈ +17 % performance"
  - "128-bit and 64-bit RISC-V in one core"
  - "IEEE-754 F + D on silicon: 140 / 140"
  - "66 M+ IEEE vectors bit-exact"
  - "1.35 µs CPU-to-CPU call"
  - "SHA-3 up to 129 MB/s, no driver"
  - "Linux 6.6 SMP"
  - "17-station ring, 36 hardware threads on silicon"
  - "1.89–1.92 CoreMark/MHz"
---

{{< stats >}}
{{< stat "48 / 48" "design bugs planted on purpose in the new memory protection, all caught by the tests (23 Dec, simulation)" >}}
{{< stat "100 MHz" "timing closed on the prototype with two cores, floating point and all protection, up from 75 MHz; silicon run next (23 Dec)" >}}
{{< stat "0" "clock cycles lost: programs take exactly the same number of cycles with the new protection on (23 Dec, simulation)" >}}
{{< stat "35 / 35" "memory-protection checks pass on silicon; Linux boots 20 / 20 with each thread walled into its own memory (15 Dec)" >}}
{{< stat "+25 %" "more clock in three days: the prototype went from 60 to 75 MHz on 9 December, floating point included, 140 / 140 programs" >}}
{{< stat "140 / 140" "test programs pass on silicon with the new single- and double-precision FPU (7 Dec 2026)" >}}
{{< stat "66 M+" "IEEE-754 test vectors, every result and every exception flag bit-exact against the reference" >}}
{{< stat "1.35 µs" "a Linux program calls a function on another CPU, about 5× faster than an empty system call" >}}
{{< stat "129 MB/s" "hardware SHA3-256 from an ordinary Linux process, no driver" >}}
{{< /stats >}}

{{< aviso "Results, not methods" >}}
This page shows what the core achieves and why it matters, not how it works
internally. Every result says where it was proven: in simulation, in timing
closure or on silicon.
{{< /aviso >}}

## New on 23 December: a processor that repairs its own memory, at 100 MHz {#selfheal}

**The HERCOSS processor now protects its own memory against bit flips, and got
faster while doing it.** Every memory structure inside the processor that holds
program state is now checked, and most errors are repaired on the fly without
the software noticing.

{{< fig "rv-heal23.svg" "Bit flips in the caches, the translation buffers and the registers, and what the processor does about each one. Verified in simulation. Illustration of the result, not of the method." >}}

| Structure | Protection | What happens on a bit flip |
|---|---|---|
| Instruction cache | Error detection | Fetched again, transparent |
| Data cache | Corrects single errors, detects double errors | Corrected in place, transparent; a background scrubber cleans errors before they accumulate |
| Address translation and memory-protection buffers | Error detection, including adjacent double flips | Bad entry dropped and rebuilt, transparent |
| Integer and floating-point registers, both cores, 64-bit and 128-bit modes | Corrects single errors, detects double errors | Register repaired, instruction repeated, transparent |

**Why it matters:** in orbit, in a car or in a data centre, a single flipped bit
can turn a correct program into a wrong answer that nobody sees. This processor
is built to repair it, or to stop and say so.

### Never used silently

{{< fig "rv-errpath23.svg" "Most errors are repaired on the fly; an uncorrectable one stops the instruction precisely, and every event is logged in the standard RISC-V format." >}}

- **Uncorrectable errors are never used silently.** The affected instruction
  stops with a precise hardware-error exception, so the operating system can
  contain the damage.
- **Every event is logged** in an error bank that follows the open RISC-V
  standard for error reporting (RERI), so standard system software can read it.
- **The chip can test itself:** a built-in fault injector lets it check its own
  protection in the field.

### A third more clock, zero cycles lost

{{< fig "rv-clock23.svg" "The prototype clock from 60 to 100 MHz, and the same programs in the same number of clock cycles with the new protection on. 100 MHz is a timing result; its silicon run is next." >}}

The processor, with two cores, caches, floating point and all the protection
above, now **closes timing at 100 MHz in our prototype implementation, up from
75 MHz.** And the protection costs no speed: the 20 reference programs, the
multi-core tests and the memory-protection tests take **exactly the same number
of clock cycles** before and after.

### 48 bugs planted, 48 caught

{{< fig "rv-bugs23.svg" "Forty-eight design bugs were planted on purpose in the protection logic; the tests caught all of them." >}}

Every protected structure is tested by flipping real bits while the processor
runs programs, instruction by instruction against a reference model, on both
cores, with and without floating point, in 64-bit and 128-bit modes.

### What is proven, and where

{{< fig "rv-status23.svg" "Status on 23 December 2026, and the next three steps." >}}

- **On silicon in our own lab, with our own methods:** the processor at 75 MHz,
  with memory protection (PMP) and floating point on both cores.
- **In simulation and in timing closure:** everything new in this section.
- **Not yet on silicon:** the new error protection and the 100 MHz step. **That
  lab run is the next milestone.** No radiation test is claimed.
- **What it costs today:** the register protection adds about **4 %** to the
  processor's logic; an optimisation that should bring this down is in
  validation. The translation-buffer step made the processor slightly smaller,
  not larger.

**Next:** the protected processor on silicon; then bus-error handling, watchdogs
and error handling in the firmware and Linux; then two Linux systems side by
side on one chip, isolated and fault-safe.

## New on 15 December: each thread walled into its own memory, on silicon {#memprot}

**Two operating systems can now share one RV128IMACFD core without being able
to touch each other's memory, on silicon.** Each hardware thread gets 16
protected memory regions of its own. All 35 protection checks pass, and Linux
boots 20 of 20 times on two threads with the protection on. The standard RISC-V
Linux firmware recognises it unchanged.

{{< fig "rv-memprot15.svg" "Memory protection between the two hardware threads of one core, on silicon on 15 December 2026. Illustration of the result, not of the method." >}}

- **Why it matters:** a satellite can run its flight software and a payload
  application, or a vehicle its safety functions and its infotainment, on one
  core, each walled into its own memory. A fault or an attack in one cannot
  reach the other.
- **Isolation without giving up speed:** the protection costs **2.5 % more
  area, and the clock stays at 75 MHz.**
- **Standard, not exotic:** the existing RISC-V Linux firmware uses it as it
  is; no special software is needed.
- **Started the same day: self-healing memories.** The first result came on
  [23 December](#selfheal), verified in simulation.

## The core at a glance {#glance}

{{< fig "rv-glance15.svg" "One RV128IMACFD core and the HERCOSS ring. Everything inside the shaded box runs on silicon today." >}}

The ring connects the core to accelerators and to other CPUs without any
software layer in between. All figures below come from the FPGA prototype of
the Exxo A1 in our own lab; they are **not the final chip's clock.**

{{< fig "rv-numbers15.svg" "Key numbers of the RV128IMACFD, measured on the FPGA prototype." >}}

| Area | Result | What it means |
|---|---|---|
| Memory protection | **16 regions per thread; 35 / 35 checks; Linux 20 / 20** | Each thread or operating system walled into its own memory |
| Cost of memory protection | **+2.5 % area, same 75 MHz** | Isolation without giving up clock speed |
| Floating point on both threads | **7 / 7 two-thread tests, 140 / 140 programs** | Both threads compute in floating point at once on one shared unit |
| Cost of sharing one FPU | **+0.7 % area, same 75 MHz** | A second thread gets floating point for almost no area |
| FPU size | 11,908 LUT, 8 DSP | A complete F + D unit |
| FPU speed, standalone | **113 MHz** | Ready for higher chip clocks than the prototype's |
| Divide and square root | 3 to 33 cycles, 0 DSP | Finishes early on exact results: faster and lower energy |
| Fused multiply-add | 7 cycles, one result per cycle | Full throughput for f32 and f64 |
| Clock headroom of the CPU | 91 → 113 MHz standalone | A deeper pipeline raised the CPU's own limit by about 24 % |
| Area saved by ring credit lending | 6,160 LUT | Same speed, about 5 % of the prototype |

## New on 13 December: one FPU, two threads, on silicon {#fpushare}

**Both hardware threads of an RV128IMACFD core now compute in floating point at
the same time, on a single shared unit, on silicon.** All 140 test programs and
7 of 7 dedicated two-thread tests pass at 75 MHz. The second thread gets full
IEEE-754 single and double precision for **1,085 more LUT, 0.7 % of the FPGA,**
and no loss of clock.

{{< fig "rv-fpushare.svg" "One floating-point unit serving both hardware threads of one core, measured on silicon on 13 December 2026." >}}

- **Why it matters:** multi-core Linux gets floating point on every thread for
  the area of one unit. Area is silicon cost and leakage power, in orbit and on
  the ground.
- **Every operation carries a tag,** so an interrupted operation can never be
  confused with the next one; the same tags are what let one unit serve two
  threads. Several operations in flight at once is the next step.
- **Floating point that costs nothing when unused:** the unit can be switched
  off whenever no program needs it, it wakes inside a step the operating system
  performs anyway, and integer-only programs never power it.

## Where this is going: a high-end processor system {#next}

**The next stage turns a proven core into a complete high-end processor
system:** two RV128IMACFD cores working at once, each able to split into two
64-bit threads, isolated from each other and protected against memory faults.

{{< fig "rv-system.svg" "The next stage: two RV128IMACFD cores, one running two isolated operating systems, the other serving post-quantum cryptography, joined only by the HERCOSS ring. In progress." >}}

| Part of the system | Role |
|---|---|
| Core 0, thread A | Linux, alone or together with thread B as one multi-core Linux |
| Core 0, thread B | A second Linux or a real-time program, walled off from thread A |
| Core 1 | Post-quantum engine: key exchange and signatures offered as a service |
| HERCOSS ring | **The only path between the cores:** no shared memory, messages only |

| Capability being added | Why it matters | Proven in |
|---|---|---|
| Memory protection between threads | Two operating systems on one core cannot touch each other's memory | **On silicon since 15 December** |
| Error-correcting memories (caches, register files, address translation) with error reporting | **A flipped bit is corrected or reported through the standard RISC-V error-reporting interface, never silently used:** the bar for space, automotive and servers | **Verified in simulation and timing closure since 23 December;** silicon run next |
| Linux with floating point on every thread; two Linux side by side | Mixed workloads on one chip, each in its own protected domain | Silicon |
| Post-quantum service between cores | A Linux program gets quantum-safe keys from the other core without leaving its own | Silicon, measured end to end |
| Debug port, formal proof of the instruction set, official compliance suite | What licensees check before they adopt a core | Simulation and formal tools |
| Bus-error handling, watchdogs, error handling in firmware and Linux | A fault anywhere in the system is contained and reported, not only inside the processor | Next, after the silicon run |

### Why these tests are so exhaustive

{{< fig "rv-verify.svg" "Every feature passes the same three proofs before it counts: the reference model, planted faults, and silicon." >}}

Every feature is checked in simulation against an independent reference model,
instruction by instruction, with randomized memory timing and deliberately
planted bugs. **A feature counts as verified only when every planted bug is
caught;** silicon then confirms it on the prototype board. Where the full system
is larger than the prototype FPGA (two complete cores with every protection), it
is proven in exhaustive simulation and shown on the board in parts; the full
system is sized for the HERCOSS Exxo A1 chip. The order of the roadmap is fixed,
and **dates are announced only when each step passes silicon.**

## Why HERCOSS builds cores this powerful {#why}

{{< fig "rv-why.svg" "Three needs that today come from separate chips, built into one core family." >}}

Satellites, data centres, vehicles and secure networks now need three things on
one chip at once: **many isolated software domains, tolerance of hardware
faults, and cryptography that survives quantum computers.** Today they come
from separate chips or add-on blocks, each with its own cost in area, power,
latency and attack surface.

HERCOSS builds all three into one core family, joined by a ring that keeps
cores apart by design. That is the intention behind the RV128IMACFD and the
PQ_LSL security node:

- **Performance where it decides a mission:** a processor that runs Linux,
  calls another CPU in one instruction, computes in IEEE-754 and executes
  post-quantum arithmetic in hardware, measured on silicon at every step.
- **Reliability as a design rule, not an add-on:** errors are corrected or
  reported, never silently used, from the memories to the ring.
- **Security that lasts the life of the hardware:** a satellite launched this
  decade must still protect its links when quantum computers arrive.
- **Sovereignty:** every core is written from an empty file and owned by
  Hercoss, with no licensed processor inside.

**This is not a conventional processor.** It is being built with one goal: to
be the fastest processor that can go from Earth to space, radiation-tolerant by
design, and our target for post-quantum work is the fastest RISC-V core for
post-quantum cryptography. Every figure on this page is measured; the goal is
what the measurements are working towards.

## New on 10 December: post-quantum instructions on silicon {#lattice}

**RV128IMAC now has its own instructions for lattice arithmetic, the maths
behind the new post-quantum standards, and they run on silicon.** They process
several coefficients of a polynomial in one register. On 10 December 2026 the
three core loops of ML-KEM ran **5.1, 5.4 and 4.9 times faster** than with standard instructions, and a whole decapsulation 2.2 times faster, with results equal to the standard code and to the
FIPS 203 test vector. They cost about 3 % of the logic and no clock speed, and
every one takes the same time whatever its data.

{{< fig "rv-lattice.svg" "The three core loops of ML-KEM at 75 MHz, standard against new instructions, measured in the same run on silicon." >}}

- **ML-KEM-1024 decapsulation: 153.4 ms → 9.35 ms in four days, sixteen times faster,** all measured on the board.
- **Per clock cycle it beats a conventional application core:** 0.70 million cycles per decapsulation, against 1.21 million for an ARM Cortex-A72 running
  the same plain C code. The A72 still finishes sooner on the prototype board,
  where its clock is thirteen times faster; the cycle count is what carries over
  to the A1's silicon.
- The full story is on the [PQ_LSL page](/projects/pq-lsl/).
- **Next:** a second set of instructions for the rest of ML-KEM (byte formats,
  compression, noise sampling) is verified in simulation, board run next; ML-DSA
  support is designed.

{{< fig "rv-pqsteps.svg" "The processor's post-quantum instructions: on silicon, in simulation, designed." >}}

## New on 9 December: a quarter more clock in three days {#clock}

**Two days after floating point reached silicon, the same system got a quarter
more clock.** A deeper pipeline raised the CPU's own limit by about 24 %, and on
9 December the whole prototype, FPU included, went **from 60 to 75 MHz**. Every
one of the **140 test programs** passes again, and programs run **about 17 %
faster** overall.

{{< fig "rv-clock.svg" "7 December against 9 December 2026: the same system, floating point included, on silicon in our own lab." >}}

| | 7 Dec 2026 | 9 Dec 2026 |
|---|---|---|
| Prototype clock | 60 MHz | **75 MHz** |
| Timing margin left | 0.02 ns | **0.50 ns** (plus a 1 ns guard band) |
| CPU alone, clock headroom | 91 MHz | **113 MHz** |
| Test programs passing on silicon | 140 / 140 | **140 / 140** |
| Net performance | baseline | **about 17 % higher** |
| Logic used | 116,489 LUT | 119,749 LUT (+2.8 %) |

A two-CPU configuration with the SHA-3 engine also closes timing at 75 MHz.

**What comes next on the core:** one floating-point unit serving both hardware
threads is in verification, so multi-core Linux gets floating point on every
CPU for the area of one unit. Instructions for post-quantum arithmetic are on silicon since 10 December, and a **data-independent timing mode** for multiplication and
division, so that the time of an operation says nothing about its operands,
was validated on silicon on 9 December. On the same board the core's ML-KEM-1024
decapsulation went from 153.4 ms to **9.35 ms** in four days; the full story is
on the [PQ_LSL page](/projects/pq-lsl/).

## New on 7 December: floating point, done properly {#fpu}

**RV128IMAC now computes in floating point: a 128-bit RISC-V core with a
production-grade IEEE-754 unit, running on silicon.** On 7 December 2026 the
new single (F) and double (D) precision unit passed **140 of 140 test programs
on the FPGA prototype**, after **more than 66 million IEEE-754 test vectors
matched the reference bit for bit.** Integer, multiply/divide, atomics,
compressed instructions and now F and D: in 64-bit mode that is the RV64GC
class, the base an operating system and real applications need.

{{< fig "rv-fpu.svg" "The floating-point unit on silicon, 7 December 2026. FPGA prototype of the Exxo A1 at 60 MHz; not the final chip's speed." >}}

| | Result | What it means |
|---|---|---|
| Floating point on silicon | **140 / 140** test programs pass | F and D work on real hardware, integer side untouched |
| IEEE-754 exactness | **66+ million** test vectors, bit-exact | Every result and every exception flag matches the reference |
| FPU size | **11,908 LUT, 8 DSP** | Full F + D unit, about 8 % of the prototype FPGA |
| FPU speed, standalone | **113 MHz** | Ready for higher chip clocks than the prototype's 75 MHz |
| Divide and square root | **3 to 33 cycles, 0 DSP** | Finishes early on exact results: faster and lower energy |
| Fused multiply-add | **7 cycles, one per cycle** | Full throughput for 32-bit and 64-bit floats |
| Prototype with FPU, 75 MHz | **119,749 LUT (79.7 %)** | Room left for more accelerators |

### What the FPU achieves

- **Floating point that costs nothing when unused.** The FPU can be switched
  off whenever no program uses it. It wakes during the operating system's
  normal first-use step, so the wake-up hides inside a step that happens
  anyway, and integer-only programs never power it.
- **Quiet when idle, fast when exact.** Nothing inside the FPU switches while
  it waits, and the divider stops as soon as the result is exact, for example
  when dividing by a power of two: fewer cycles and less energy.
- **Results tagged end to end.** Every FPU operation carries a tag, so an
  interrupted operation can never be confused with the next one. The same tags
  will let one FPU serve two hardware threads, or keep several operations in
  flight.

## Six weeks, every step proven on the prototype

{{< fig "rv-journey23.svg" "From first silicon to a self-healing core. Green: on silicon; blue: verified in simulation." >}}

| Date (2026) | Milestone | Proof |
|---|---|---|
| 23 Dec | **Self-healing memory on both cores, and 100 MHz** | **Verified in simulation and timing closure: 48 / 48 planted design bugs caught, identical cycle counts; silicon run next** |
| 15 Dec | **Memory protection between threads and operating systems, on silicon** | **All 35 protection checks pass; Linux boots 20 / 20 on two threads; 2.5 % more area, same 75 MHz** |
| 13 Dec | **One floating-point unit shared by both hardware threads, on silicon** | **140 / 140 programs and 7 / 7 two-thread tests at 75 MHz; 0.7 % more area** |
| 12 Dec | Constant-time multiply and divide, as cryptography requires | Verified in simulation; full regression green, every layer against the reference model |
| 11 Dec | Second post-quantum instruction set (byte formats, compression, sampling) | Verified in simulation against FIPS 203; board run next |
| 10 Dec | **Lattice arithmetic instructions on silicon** | **ML-KEM-1024 decapsulation 9.35 ms, 16× faster than the first measurement** |
| 9 Dec | **Prototype clock raised from 60 to 75 MHz** with a deeper pipeline, floating point included | **140 / 140 programs at 75 MHz; about 17 % more performance** |
| 7 Dec | **Single and double precision floating point on silicon** | **140 / 140 programs** |
| 6 Dec | Complete FPU: arithmetic, divide, square root, conversions, compares | 66+ million IEEE vectors bit-exact; 113 MHz standalone |
| 5 Dec | Deeper pipeline step on silicon | About 1 ns more timing margin for the whole chip |
| 3 Dec | Ring credit-lending state moved to memory | 6,160 LUT saved at the same speed, on silicon |
| 26 Nov | 17-station ring with 36 hardware threads on one FPGA | Fully loaded, zero errors |
| 23–25 Nov | SHA-3 engine from Linux: 97.7 MB/s, then 129 MB/s | 123 to 150 times software; Linux SMP stress test 20 / 20 |
| 20 Nov | XCALL from a stock Linux 6.6 program to another CPU | 10,000-call loop passes; about 1.35 µs per call |
| Nov | Dual 128/64-bit core; first bare-metal silicon run | 29 / 29 programs match the reference |

## Proof, not promises

**Every feature is proven three ways before it ships: against the official
reference, against deliberate faults, and on silicon.**

{{< fig "rv-proof.svg" "The three proofs behind the floating-point unit." >}}

| Evidence | Result |
|---|---|
| IEEE-754 fused multiply-add, industry test suite (TestFloat) | **62.7 million vectors, bit-exact** |
| IEEE-754 conversions, industry test suite | **2.7 million vectors, bit-exact** |
| Instruction-level comparison with the reference model | 1 million FPU instruction vectors, plus random programs run in lockstep |
| Deliberately injected design faults caught by the tests | **38 of 38** (four suites: 12/12, 8/8, 6/6, 12/12) |
| Design bugs planted in the new memory protection, caught by the tests | **48 of 48** (23 December, simulation) |
| Official RISC-V architecture tests, F and D | All pass, in simulation and on silicon |
| Silicon regression with FPU | **140 / 140 programs** |
| Linux SMP stress with the SHA-3 engine | 20 / 20 runs |
| Ring fabric under full load, 36 hardware threads | Zero errors |

The fault-injection score matters to buyers: it shows **the test suite catches
real bugs,** not just that the design passes its own tests.

## One core, two widths, many CPUs

- **RV128 for tomorrow's address spaces, RV64 for today's Linux, in the same
  silicon.** RV128 mode gives 128-bit integer registers and a 128-bit address
  space; RV64 mode runs standard RISC-V software (Linux 6.6, OpenSBI, RTOSes,
  standard compilers) unmodified. The RV128 base instruction set is still a
  draft in the RISC-V specification, **so a working RV128 core on silicon is
  rare.**
- **The HERCOSS ring**: CPUs and accelerators as
  peers. **17 stations and 36 hardware threads on one FPGA, zero errors under
  full load.** Stations lend unused capacity to each other, which **saved 6,160
  LUT at the same speed** and stayed fair under full load.
- **XCALL**: a normal Linux program calls a
  function on another CPU, even one of a different width with its own private
  memory, **in one instruction:** no system call, driver, shared memory or
  mailbox. Functions can be added on the remote CPU while Linux keeps running.
- **Accelerators that Linux programs use directly**: the SHA-3 / Keccak engine on the ring runs **123 to 150 times
  faster than software,** with no kernel driver in the data path. Keccak is the
  core building block of the NIST post-quantum standards ML-KEM and ML-DSA.
- **Core efficiency: 1.89 to 1.92 CoreMark/MHz**, and pipeline work raised the
  CPU's own clock limit by about 8 %, to 87–94 MHz standalone.

*Every silicon figure on this page comes from the FPGA prototype of the Exxo A1, at 60 MHz until 8 December and 75 MHz since. These clock rates are not the
final chip's speed.*

## 2 December: twice the traffic, and the critical core still gets there first {#guaranteed}

**Measured on silicon: the HERCOSS core fabric now carries almost twice the
traffic, and the critical core still finishes its job 17 to 20 % sooner. One
setting decides how much of the fabric that core is guaranteed.**

{{< stats >}}
{{< stat "1.9×" "messages per clock cycle on the same ring, every station sending as fast as it can" >}}
{{< stat "−17 %" "time for the processor's job under full load with a guaranteed share set by software; −20 % with a larger share" >}}
{{< stat "−36 %" "against three weeks ago on a saturated ring: 10.16 → 6.49 million cycles" >}}
{{< stat "0" "errors in 9 to 14 million messages per run, every one checked" >}}
{{< /stats >}}

A shared interconnect usually forces a choice. Tune it for throughput and the
one core that must not wait gets whatever is left. Tune it for that core and
everyone else slows down.

**This step removes most of that choice.** The fabric's capacity roughly
doubled, which helps every station. On top of that, system software can give a
station a **guaranteed share** of the fabric, at run time, and take it back. A
spacecraft computer could guarantee the attitude-control core its share during
a manoeuvre and release it afterwards, with no hardware change and no reboot,
while payload data keeps flowing at twice the old rate. It is an approach we
have not seen elsewhere.

### Capacity alone was not the win

{{< fig "rv-guarantee.svg" "The same 1 MiB SHA-3 job on the same 15-station ring under full load. Without a guaranteed share the extra capacity went to the busy stations; with it, the job is faster than before while the ring carries 1.9 times the traffic. Silicon, FPGA prototype at 60 MHz." >}}

| On silicon, 15-station ring, 60 MHz, full load | Job time | Traffic per cycle | Messages checked |
|---|---|---|---|
| Two days ago (30 November result) | 8.13 M cycles | 1.0× | 6.0 M, 0 errors |
| New capacity, no guaranteed share | 10.40 M (+28 %) | 1.9× | 14.4 M, 0 errors |
| New capacity, **guaranteed share** | **6.75 M (−17 %)** | **1.9×** | 9.4 M, 0 errors |
| New capacity, larger guaranteed share | **6.49 M (−20 %)** | 1.9× | 9.0 M, 0 errors |
| Idle ring, old and new | 5.36 M both | | |

- **We do not hide the middle row.** With double the capacity and no
  guarantee, the busy neighbours took all of it and the critical core got
  28 % slower. We measured that on the chip too. The result is the
  combination.
- **One setting, same chip image.** The guaranteed share is switched by a
  register on one and the same FPGA image, so the comparison has a single
  variable.
- **It costs nothing when idle.** On an idle ring the job takes 5,361,259
  cycles with the new capabilities and 5,361,230 without: 29 cycles apart in
  5.4 million.
- **Small.** About 200 logic cells per station, 2 % of the prototype.

**Three weeks in one line:** with none of the fabric's adaptive features the
same job took 10.16 million cycles on a saturated ring; with all of them it
takes 6.49 million (36 % less) while the ring carries 1.9 times the traffic.
Under full load the job is now within 21 % of its idle time; it used to be
52 % away.

### Simulation said 23 %, silicon says 17 %

Simulation predicted 23 % for the guaranteed-share setting; silicon gives 17 %.
Same direction, smaller size. The difference is not explained yet and is
recorded as an open item. **We publish the 17.**

{{< detalle "How it was verified, and what is still open" >}}
- Cycle-accurate simulation, checked instruction by instruction against a
  reference model, before any chip build.
- 18 deliberately injected faults in the flow-control logic, one at a time:
  all 18 caught.
- 18 stress configurations of the ring alone, including one where every
  station is given a guaranteed share at once, more than the ring can honour:
  it slows down, it never locks up.
- On silicon, 9 to 14 million messages per run, every one verified:
  sent = received, zero errors, in every run.
- **Not yet done:** a dedicated fairness test for the guaranteed-share logic.
  It is the next verification item.
{{< /detalle >}}

**Scope, honestly:** FPGA prototype with one real processor core, the SHA-3
accelerator and 13 self-checking traffic stations, not 16 real cores and not an
ASIC. The load is a deliberate worst case, every traffic station sending as fast
as it can; real workloads are lighter, and there the gain for the critical core
is smaller (nothing on an idle ring). "1.9×" is a ratio between runs measured
the same way. This build has the tightest timing margin of the series, still
met; the limit is in the processor core, not in the fabric, and no higher clock
speed is claimed.

## 30 November: predicted 19 %, measured 20 %, on silicon {#adaptive}

**Measured on silicon: the HERCOSS fabric gives capacity to whoever is
streaming, and a processor feeding an accelerator finishes its job 20 % sooner
on a saturated ring. The simulation had predicted 19 %.**

{{< stats >}}
{{< stat "−20 %" "job time under full load, measured on silicon; simulation predicted 19 %" >}}
{{< stat "2.3×" "faster slowest loop under full load: 26.1 → 11.4 cycles per 8 bytes" >}}
{{< stat "−34 %" "combined with last week's service priority: 10.16 → 6.67 million cycles" >}}
{{< stat "0" "errors in 6 to 8 million background messages per run, every one checked" >}}
{{< /stats >}}

On any shared interconnect, each sender is allowed a fixed amount of traffic in
flight towards each receiver. Set it low and a core that streams data to an
accelerator crawls, because distance on the ring turns into waiting. Set it
high and every station carries memory that sits empty almost all the time.

**The HERCOSS fabric no longer makes that choice at design time. Capacity
follows the traffic, automatically.** Software does nothing: no setup, no
tuning, no code change. It is an approach we have not seen elsewhere.

### One chip image, the feature switched off and on

An A/B test on a chip usually means two builds, two placements, and an argument
about which difference you are really measuring. **We put the switch in the
hardware: one FPGA image, one placement, a register bit.** The same 1 MiB SHA-3
job runs through the accelerator with the feature off and on, under the same
load. Nothing else changes.

{{< fig "rv-silicon-ab.svg" "The same job on the same chip image with adaptive capacity off and on, under three ring loads. Silicon, FPGA prototype at 60 MHz." >}}

| On silicon, 15-station ring, 60 MHz | Adaptive capacity | Whole job | Slowest loop (cycles per 8 bytes) |
|---|---|---|---|
| Saturated | off | 10.16 M cycles | 26.1 |
| Saturated | **on** | **8.13 M (−20 %)** | **11.4 (−57 %)** |
| Saturated, core marked critical | off | 8.07 M | 18.5 |
| Saturated, core marked critical | **on** | **6.67 M (−17 %)** | **7.95 (−57 %)** |
| Idle | off | 5.95 M | 10.5 |
| Idle | **on** | **5.36 M (−10 %)** | **6.9** |

- **20 % under full load, 10 % on an idle ring.** The gain is for a core
  streaming to an accelerator; the other loops stay the same or improve
  slightly.
- **Nobody else pays for it.** 6 to 8 million background messages per run,
  every one checked: sent = received, zero errors, in every run.
- **On the idle ring the slowest loop no longer waits for the fabric at all:**
  its waiting time fell from 479,000 cycles to 148.

### The simulation had the number right before the chip existed

{{< fig "rv-predict.svg" "Prediction against measurement on the saturated ring, and the idle-ring waiting time. Simulation and silicon." >}}

The feature was designed, simulated cycle by cycle against a reference model,
and attacked with 14 injected faults before it went near the chip. **The
simulation predicted the slowest loop would improve by 57 % and the job by
19 %; silicon gives 57 % and 20 %.** Two repeats of the same silicon run differ
by 0.07 %. This is how every step toward the Exxo A1 is being de-risked:
predict a number, then measure the same number on silicon.

### It stacks with last week's result

{{< fig "rv-stack.svg" "Adaptive capacity and software-defined service priority together, saturated ring. Silicon." >}}

Together with [software-defined service priority](#priority), the same job goes
from **10.16 to 6.67 million cycles (34 % less)**, and the slowest loop from
**26.1 to 7.95 cycles per 8 bytes (3.3 times faster).**

{{< detalle "For chip enthusiasts: the road to these numbers was not smooth" >}}
The first version of the feature sped up the main loop and slowed two other
loops; it was fixed after measurement, before anything was published. On the
chip side, two builds were too full to close: one missed timing, one would not
route. We cut the prototype ring from 17 to 15 stations to restore margin, and
the build that carries these results has the best timing margin of the series.
The 17-station results of 27 November remain true for that build. Two repeats
on silicon differ by 0.07 %, so the 20 % is not noise.
{{< /detalle >}}

**Scope, honestly:** FPGA prototype with one real processor core, the SHA-3
accelerator and 13 self-checking traffic stations, not 16 real cores and not an
ASIC. The gain is measured for a core streaming to an accelerator. No memory
saving is claimed.

## 27 November: software decides who goes first {#priority}

**The HERCOSS core fabric now runs on real silicon at full length and under full
load, and software decides who gets served first.**

{{< stats >}}
{{< stat "17" "stations on one ring, on silicon: a real core, the SHA-3 accelerator and 15 traffic stations" >}}
{{< stat "~9 M" "messages per run, every one checked: 0 errors, 0 lost, 0 duplicated" >}}
{{< stat "−36 %" "time for the same job when the core and its accelerator are marked critical, ring still saturated" >}}
{{< stat "0" "reboots or hardware changes: software sets the priority per station, at run time" >}}
{{< /stats >}}

{{< fig "ring17-silicon.svg" "A 17-station version of the HERCOSS core fabric on the FPGA board: one RV128IMAC core, the SHA-3 accelerator and fifteen self-checking traffic stations. It fills 95 % of the device." >}}

Every one of about nine million messages per run is checked for content,
sender, receiver and order, across repeated runs while the core hashes 1 MiB
through the accelerator. **Zero errors, zero lost, zero duplicated.**

### Why it matters

In a many-core chip a few cores do work that cannot wait: control loops,
safety monitors, the core that feeds an accelerator. Others do bulk work that
only cares about throughput. Most on-chip interconnects treat everyone the
same, or fix the priorities in hardware when the chip is designed.

The HERCOSS fabric lets **system software assign service priority per
station, at run time.** On a satellite, the attitude-control core can be
marked critical during a manoeuvre and returned to normal afterwards: no
hardware change, no reboot.

{{< fig "prio-mission.svg" "How a mission could use it. An illustration; it has not yet been demonstrated in flight software." >}}

### Measured on silicon, under a deliberate worst case

The test is the same job each time, 1 MiB of SHA-3 through the accelerator,
on a ring that fifteen neighbours keep saturated on purpose. Only the priority
setting changes.

{{< fig "prio-results.svg" "The same job on silicon at 60 MHz with three priority settings. With the core and the accelerator marked critical, the job finishes 36 % sooner and its main loop runs 42 % faster." >}}

| Service priority | Time for the job | Main loop | Traffic messages moved |
|---|---|---|---|
| Same for all stations | 13.35 M cycles | 9.19 cycles / 8 bytes | 8.9 M |
| **Core + accelerator critical** | **8.60 M cycles (−36 %)** | **5.29 (−42 %)** | 8.4 M |
| Critical, milder setting | 9.28 M cycles (−30 %) | 6.20 | 9.1 M |

The critical stations got their work done more than a third faster (up to
50 % on individual loops), and **the traffic of the rest of the ring did not
drop.** Every run: sent = received, 0 errors, nothing left pending. Simulation
agrees on the direction, with the critical station 23 % faster and 33 % more
traffic per cycle, and checks the same configurations instruction by
instruction against a reference model.

### Distance is nearly free

{{< fig "ring-distance.svg" "On an idle ring the main hashing loop runs exactly as fast with 17 stations as with 2." >}}

{{< detalle "For chip enthusiasts: fairness without the usual trade-off" >}}
On a shared interconnect, fairness is usually a design-time compromise.
Favour throughput and some station starves; favour fairness and everyone
slows down. We measured that trade-off on our own fabric first, then removed
it: when latency-critical stations and bulk stations are configured
differently, both win at once. Software chooses the classes, and the silicon
numbers are in the table above. We have not seen an on-chip ring expose
per-station service priority to software at run time in this way, although
we have not yet checked this against the literature.
{{< /detalle >}}

{{< detalle "What these numbers are, and what they are not" >}}
- **An FPGA prototype with one real core and fifteen traffic stations**, not
  sixteen real cores. Sixteen real cores need a larger device.
- **The load is a deliberate worst case:** every traffic station sends as fast
  as the fabric allows. Real workloads are lighter.
- **Traffic per run:** when the critical job finishes sooner the run is
  shorter, so fewer messages are counted in it; the rate of the rest of the
  ring does not drop. Per-cycle gains on silicon are inflated by a few
  milliseconds of measurement window, so we quote the per-cycle figure from
  simulation only (+33 %).
- **The satellite example** illustrates a use. It has not been demonstrated in
  flight software.
{{< /detalle >}}

## What it is

RV128IMAC is a RISC-V processor core designed and written from scratch in
VHDL by Hercoss. It is a **128-bit** processor, twice the word width of the
64-bit processors in today's computers and phones, and it is the processor
chosen for the **HERCOSS Exxo A1**: the chip's CPU cluster is sixteen of
these cores.

What makes it different is not only the width:

- **Cores call each other directly.** An ordinary Linux program runs a
  function on another processor and gets the answer in 1.35 µs, with no
  driver and no operating-system round trip.
- **Its own core fabric.** Cores and accelerators share a ring of their
  own, now scaled to address 64 hardware threads, and fair at full load.
- **Hardware accelerators without drivers.** The first one, a SHA-3 / SHAKE
  engine, serves a Linux process at 129 MB/s, about 140× the same algorithm
  in software on the same CPU.
- **One core, three personalities:** 128-bit CPU, 64-bit CPU, or two 64-bit
  CPUs.

Everything on this page runs on a working FPGA prototype: two CPUs on an FPGA board in our own lab, now at 75 MHz, running Linux. **From first Linux boot to a
driverless hardware SHA-3 running 140× faster than software: two weeks, all
on real silicon.**

## The HERCOSS core fabric: a ring built for calls

Most multicore chips connect their cores through shared memory: one core
writes, the other polls or takes an interrupt, and the operating system sits
in the middle. **The HERCOSS core fabric is different. Cores and hardware
accelerators talk to each other directly, in hardware, at instruction
speed**, over a ring of their own.

{{< fig "ring-vs-memory.svg" "Asking another core for work: the usual path through memory and the operating system, against the HERCOSS core fabric." >}}

{{< fig "ring-concept.svg" "The HERCOSS core fabric for the Exxo A1: sixteen cores and their accelerators on one ring; memory and I/O travel separately on NOC_512. Concept, not to scale." >}}

### Why a ring

Ring interconnects are simple, cheap in wires and easy to close at high clock
rates, exactly what a 16-core radiation-tolerant chip needs. Keeping
messages on their own ring, and memory traffic on the separate
[NOC_512](/projects/noc-512/) network, means a call between cores never
waits behind a memory transfer.

### Why it is new

What is new is not "a ring". **The novelty is what travels on it:**

- **Function calls, accelerator requests and their answers, all treated
  alike.** Software calls the SHA-3 engine the same way it calls another
  processor. Tomorrow's accelerators plug into the same fabric, and the
  software does not change.
- **Reachable from ordinary software with single instructions:** no driver,
  no mailbox in memory, no interrupt.
- **Robust against crashing programs:** an answer can never reach the wrong
  process.
- **Fair by construction at full load.** Our stress tests showed that a
  conventional ring can leave a station waiting indefinitely when its
  neighbours are busy. The HERCOSS fabric **guarantees every core and every
  accelerator its turn**, however busy the ring. Simulation confirms it, and
  it is now part of the A1 architecture.

{{< fig "ring-fair.svg" "Found in our own stress tests and fixed at the architecture level, before a single wafer." >}}

### Scaling to the A1: 64 threads, 16 stations

{{< stats >}}
{{< stat "64" "hardware threads addressable: four times the A1's 16 cores" >}}
{{< stat "16" "stations on a ring driven to saturation (simulation)" >}}
{{< stat "0" "messages lost, duplicated or reordered" >}}
{{< stat "5 / 5" "deliberately broken ring designs caught by our tests" >}}
{{< /stats >}}

- **Same silicon, more room.** The fabric was re-engineered to address up to
  64 hardware threads, and the new build came out about **2,900 logic cells
  smaller** than the one before, with timing still met with margin.
- **Every existing program runs unchanged.** No recompilation was needed for
  binaries that ran on the earlier 8-thread fabric.
- **A full-length 16-station ring at maximum load.** Two real processor cores
  run instruction by instruction against an independent reference model
  while 14 traffic stations saturate the ring around them. They complete a
  full SHA-3 test suite and a 64 KiB hashing benchmark with **zero
  divergences**, and not one message is lost, duplicated or reordered.
- **The checker is checked.** Five deliberately broken versions of the ring
  hardware were built: a lost acknowledgement, a dropped message, a wrong
  sender, a stale answer accepted, a single flipped bit. **The testbench
  catches all five, each for the right reason.**

{{< detalle "What does the ring cost under worst-case load?" >}}
On a ring saturated by every traffic station transmitting as fast as the
fabric allows, which no real workload does, the hashing loop is 2.1× slower
than on an idle ring (7.4 against 3.5 cycles per 8 bytes). Guaranteeing every
station its turn also costs some peak throughput at saturation. We publish
these worst-case numbers because they are the data that sizes the A1's
interconnect, and since 27 November we have measured it on silicon: see [software decides who goes first](#priority).

The 64-thread build has passed synthesis and timing closure (125.1 k logic
cells, 83 % of the device, +0.33 ns spare beyond a 1.0 ns safety guard). A 17-station ring has run on the board since 27 November.
{{< /detalle >}}

## One core, three personalities

The same core can be configured in three ways. Pick one to see it.

{{< modes >}}

## Calling another CPU at hardware speed

In a multi-core chip, getting work done on another processor normally means
going through the operating system: a system call, a driver, shared memory and
an interrupt. Each step costs time, and together they take microseconds to
tens of microseconds.

The RV128IMAC adds **XCALL**, a Hercoss extension to RISC-V. An ordinary Linux
program asks another CPU to run a function and gets the answer back, with no
driver in between. The operating system only decides which programs may do it.

{{< fig "xcall-latency.svg" "A complete call to another CPU and back, 1,352 ns, against an empty system call that does nothing, 6,590 ns." >}}

{{< detalle "What exactly is being compared?" >}}
Both numbers come from the same Linux process on the same CPU of the FPGA
prototype at 60 MHz. The system call is `getppid()`, one of the cheapest
calls Linux has; the XCALL is a full round trip that runs a function on the
second CPU and returns its result. In RTL simulation the hardware part of
the call takes 26 clock cycles. The comparison is between the two
mechanisms on this core, not a claim against other vendors' products.
{{< /detalle >}}

## Work in parallel without waiting

Calls can also be **asynchronous**: a program starts several calls, keeps
working, and collects the answers later in any order. Both CPUs compute at
the same time, and the total time approaches the ideal.

{{< fig "xcall-async.svg" "Two large factorials, one on each CPU. Run together, they finish in the time of the longer one." >}}

## Robust by design

A satellite cannot be rebooted every time a program misbehaves, so the calls
are built to survive faults:

- A program that crashes or hangs with calls still in flight is cleaned up by
  the operating system; the other CPU is not affected.
- An answer can never reach the wrong program. This is enforced by the
  hardware, not by software convention.
- Programs can wait with a timeout, cancel a call, or sleep while they wait
  so their CPU is free for other work.

## Accelerators without drivers: hardware SHA-3

SHA-3 and SHAKE are the foundation of the new post-quantum cryptography
standards, ML-KEM (FIPS 203) and ML-DSA (FIPS 204). For a space chip with a
ten-year life, having them in hardware and reachable from ordinary software
is a strong argument.

On most chips, using an accelerator means a kernel driver, memory-mapped
registers, DMA, interrupts and shared buffers: microseconds per request and
a lot of software. On the RV128IMAC, an ordinary Linux process uses the
SHA-3 engine **directly, with no driver**.

{{< stats >}}
{{< stat "129 MB/s" "SHA3-256 from a Linux process (1 MiB)" >}}
{{< stat "140 MB/s" "on bare metal" >}}
{{< stat "8.2 µs" "for a short 64-byte message, vs 143 µs in software (×17)" >}}
{{< stat "~8,000" "LUTs for the whole engine" >}}
{{< /stats >}}

The engine covers SHA3-224, -256, -384, -512 and SHAKE128 / 256, one
Keccak-f[1600] round per clock cycle.

### 33 to 129 MB/s in five days

Each step was validated on silicon before the next one started.

{{< fig "sha3-journey.svg" "SHA3-256 from a Linux process on the same board at the same 60 MHz. Every bar measured on silicon." >}}

| Date | What changed | Linux SHA3-256, 1 MiB | vs software |
|---|---|---|---|
| 21 Nov | SHA-3 engine running on silicon, used from Linux without a driver | 33 MB/s | ×54 |
| 22 Nov | Software only | 53–60 MB/s | – |
| 22 Nov | A new instruction in the core | 74.5 MB/s | ×94 |
| 23 Nov | The data cache learns to fetch the next line ahead | 97.7 MB/s | ×150 |
| 24 Nov | Timing redesign in instruction fetch: same speed, far more margin, fewer gates | 99.8 MB/s | ×153 |
| 25 Nov | Pipeline and instruction-fetch improvements | **129.0 MB/s** | ×143 |

The ratio dipped from ×153 to ×143 for a good reason: the same improvement
also made the *software* version 1.39× faster. That is why we track MB/s and
cycles for progress, not the ratio.

## Measured, not assumed

The core carries its own hardware performance counters, and every
optimisation starts from a measurement of where the cycles go, not from a
guess.

{{< fig "sha3-cycles.svg" "Cost of each 8-byte step of the hash on bare metal: from 7.31 to 3.44 clock cycles, all measured on silicon." >}}

- **The measurement redirected the work.** The counters showed that the path
  between the core and the engine costs almost nothing. That turned "a
  bigger queue", which would not have helped, into a new instruction
  (+25 %) and a data-cache prefetch (+30 %).
- **We correct ourselves in public.** An earlier measurement blamed about two
  cycles per step on the pipeline waiting for older instructions. Removing
  that wait gave less than predicted. Digging deeper showed most of those
  cycles came from somewhere else: the instruction-fetch queue ran dry on
  some code alignments. The very same loop took 5.15 or 3.28 cycles per step
  depending only on where it sat in memory. The fix makes alignment
  irrelevant and speeds up all compact code: on silicon, the software SHA-3
  in C ran 1.39× faster with it, and the hardware path 1.29× faster.
- **Faster without spending timing margin.** The prefetch step left almost no
  timing margin (+0.010 ns). The next step redesigned the critical path and
  won +0.556 ns with 1,300 fewer LUTs at identical performance. Margin today
  is what makes the next features possible.

{{< detalle "Where do the remaining cycles go?" >}}
The counters already show the next steps. Of the 3.44 cycles per 8-byte
step, about 1.9 are the instructions themselves, about 0.9 are waiting on
the data cache and about 0.66 are waiting to hand data to the engine. Two
further optimisations are identified; each will be measured on silicon
before it is reported.
{{< /detalle >}}

## A 128-bit coprocessor that pays off

Some workloads need numbers far larger than 64 bits: cryptography, exact
arithmetic, high-precision navigation maths. With 128-bit words, each step
handles twice as many bits.

{{< fig "bignum-128.svg" "Computing 1000! (a 2568-digit number): the same algorithm, 64-bit words against 128-bit words." >}}

The second CPU also runs a native 128-bit programming environment. New
services can be defined on it **while Linux keeps running**, and Linux can
call them immediately, with no rebuild and no reboot.

## Results on the FPGA prototype

| What | Result |
|---|---|
| SHA3-256 from a Linux process, no driver (1 MiB) | **129.0 MB/s** vs 0.90 MB/s in software on the same CPU: ×143 (×123–×153 across boots and bitstreams) |
| SHA3-256, bare metal | 140 MB/s (3.44 clock cycles per 8 bytes) |
| Short message (64-byte hash) | 8.2 µs in hardware vs 143 µs in software (×17) |
| Call to another CPU and back (XCALL) | **1.35 µs** (1,352 ns) |
| Empty Linux system call, for reference | 6.59 µs (6,590 ns) |
| 128-bit vs 64-bit big-number maths (1000!) | 1.63× faster |
| Two computations in parallel via asynchronous calls | 1.60× (ideal 1.61×) |
| Linux 6.6 SMP on two hardware threads of one core | 20 / 20 consecutive boots, plus 20 / 20 SMP stress runs on the latest bitstream |
| Board test suite | 214 / 214 self-checking programs (RV128, RV64, FreeRTOS, Zephyr, RTEMS, CoreMark, Forth) |
| CoreMark 1.0 (64-bit mode) | 1.89 to 1.92 CoreMark/MHz |
| Floating point, single and double precision (IEEE-754) | **140 / 140** programs on silicon; 66+ million vectors bit-exact; 11,908 LUT + 8 DSP; 113 MHz standalone |
| Latest design with FPU, 75 MHz | 119,749 LUT (79.7 % of the prototype FPGA) |
| Latest design: 2 CPUs + SHA-3 engine | 128.0 k LUTs (85 % of the prototype FPGA); timing met with a 1.0 ns safety guard plus +0.444 ns to spare |

{{< detalle "What are the limits of these numbers?" >}}
They come from an FPGA prototype in our own lab, measured at 60 MHz; the prototype runs at 75 MHz since 9 December. A fabricated chip will have a different clock, power and area; those
figures are not known yet, and absolute MB/s will change on the A1. The
×143 (×153 on an earlier bitstream) compares against the software algorithm
on the same 60 MHz in-order CPU, not against other vendors' products or
desktop processors. The
software reference varies by up to about 20 % between boots depending on
memory placement, so the speed-up is a range and every gain is compared
within one run.

The 128-bit instruction set is based on the RV128I draft from the RISC-V
specification, which is not a ratified standard. XCALL and the accelerator
interface are Hercoss extensions, not part of RISC-V. No C compiler exists
for 128-bit RISC-V anywhere, so 128-bit code is written with Hercoss's own
tools; Linux and the real-time operating systems run in the standard
64-bit mode. Under Linux the SHA-3 engine has one context, so the hashing
process is pinned to a core. The full 214-program suite was last run on an
earlier bitstream; later ones passed the SHA-3, call and SMP stress tests.
{{< /detalle >}}

## Verified like a product

Every hardware change is checked **instruction by instruction** against
independent reference models (128-bit, 64-bit, multi-core and accelerator
versions) across a regression of more than twenty layers. Any difference in a
result, a memory write or an exception stops the test. On top of that:

- **Linux 6.6 boots identically** in hardware and model, from the boot ROM
  to the first user program.
- **FreeRTOS, Zephyr and RTEMS** run in co-simulation.
- **Random memory delays** are injected to shake out timing bugs.
- **Three independent implementations agree:** the 1 MiB SHA-3 digest
  computed on the board is byte-for-byte identical to the one computed on a
  PC and to the official FIPS 202 vectors.
- **The tests are tested:** flipping one bit of one constant of the
  algorithm produces 570 errors.

Then the same programs run on the board, each with its own pass / fail
verdict.

{{< detalle "Did it find real bugs before silicon?" >}}
Yes. A flood test that pushes the engine as hard as it can go showed that
an internal input queue would have overflowed: it needed 47 entries and had
32. Earlier, the process caught a reset during a memory transfer that could
hang the board, an interrupt delivered to the wrong privilege level, and a
subtle specification violation that made Linux hang only occasionally. Each
one was fixed, and each one now has a test that would catch it again.
{{< /detalle >}}

## Architecture in short

| | |
|---|---|
| Instruction set | 128-bit RISC-V (based on the RV128I draft) and RV64IMAC + F/D (IEEE-754 single and double precision), chosen at reset; compressed instructions; Hercoss extensions for calls and accelerators; hardware performance counters |
| System | M/S/U privilege, Sv39 virtual memory with hardware page-table walker; OpenSBI + Linux 6.6 SMP; FreeRTOS, Zephyr, RTEMS |
| Pipeline | 5 stages, in order; branch prediction; fast multiplier; instruction and data caches with next-line data prefetch; 128-bit AXI4 |
| Caches | Prototype: 16 KiB + 16 KiB; Exxo A1 plan: 64 KiB instruction, 32 KiB data |
| Dual mode | Two 64-bit hardware threads on one 128-bit datapath |
| SHA-3 engine | Keccak-f[1600], one round per clock; all SHA-3 and SHAKE variants; ~8,000 LUTs |
| Floating point | Single and double precision, IEEE-754; fused multiply-add in 7 cycles, one per cycle; divide and square root in 3 to 33 cycles; switched off when unused |

## Progress, November and December 2026

| Date | Milestone |
|---|---|
| Early November | 128-bit core from scratch, first programs on the FPGA |
| 10 Nov | Linux boots on the core |
| 11 Nov | Faster core: branch prediction, fast multiplier, 60 MHz, CoreMark 1.85 / MHz |
| 19 Nov | Linux SMP on two hardware threads of one core |
| 20 Nov | Two CPUs; first XCALL from a Linux program; asynchronous calls |
| 21 Nov | Robust calls, live services, performance counters, safe bus reset |
| 21 Nov | **Hardware SHA-3 from Linux without a driver: 33 MB/s** |
| 22 Nov | New instruction: 74.5 MB/s |
| 23 Nov | Data-cache prefetch: 97.7 MB/s, ×150 |
| 24 Nov | Timing redesign: 99.8 MB/s, ×153, more margin with fewer gates |
| 25 Nov | Pipeline and instruction-fetch improvements: **129 MB/s**; compiled C up to 1.39× faster |
| 25 Nov | Core fabric re-engineered for 64 hardware threads: new build 2,900 logic cells smaller, timing met |
| 26 Nov | **16-station ring at full load in simulation**: real cores, zero divergences, every station guaranteed its turn |
| 27 Nov | **17-station ring on silicon at full load**: ~9 M messages per run, 0 errors; service priority set by software, critical job 36 % sooner |
| 30 Nov | Adaptive capacity on silicon: predicted 19 %, measured 20 % under full load |
| 2 Dec | **1.9× the traffic on the same ring**; a guaranteed share set by software: critical job 17 to 20 % sooner, 0 errors in up to 14 M messages per run |
| 3 Dec | Ring credit lending moved to memory: 6,160 LUT saved at the same speed |
| 5 Dec | Deeper pipeline step on silicon: about 1 ns more timing margin |
| 6 Dec | Complete FPU: 66+ million IEEE-754 vectors bit-exact, 113 MHz standalone |
| 7 Dec | **Single and double precision floating point on silicon: 140 / 140 programs** |

## Next: from 17 stations to the A1

**Next for the floating-point unit:** one FPU serving two hardware threads,
and several operations in flight, using the result tags it already carries.
Each step ships only after the same three proofs as the FPU: reference match,
fault injection and silicon.

**The destination: our target is the fastest RISC-V core for post-quantum
cryptography.**

The Exxo A1 places **sixteen RV128IMAC cores** with their accelerators on the
core fabric, around the [NOC_512](/projects/noc-512/) network that carries
memory and I/O. The full-length ring now runs on silicon; the next steps:

1. **Hours-long soak runs** of the 17-station ring, with every message
   checked.
2. **A dedicated fairness test for the guaranteed share**, the next
   verification item, and an explanation for the gap between the simulated
   23 % and the measured 17 %.
3. **Priority settings under real software workloads**, not only the
   deliberate worst case.
4. **More real cores on the ring**, on a larger device than today's board,
   which the 17-station build already fills to 95 %.
5. **One ring or two for the A1**, decided from these silicon measurements
   before the chip architecture is frozen.

{{< fig "a1-cluster.svg" "Planned processor cluster of the HERCOSS Exxo A1. Conceptual diagram; not to scale." >}}

{{< detalle "What still has to happen before the A1 uses this core?" >}}
The prototype has two CPUs on silicon, and a 17-station ring with one real core and fifteen traffic stations runs at full load; sixteen real cores on one ring need a larger device. The radiation-tolerance features planned for the A1 and
the larger caches still have to be added. And the core has so far only been
built for FPGA: the chip flow (memory macros, test logic, timing and area in
silicon) comes next.
{{< /detalle >}}

*Prototype in our lab, 60 MHz until 8 December 2026, 75 MHz since. Figures measured on silicon unless
marked.*

Questions, collaboration or investment:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
