---
build:
  publishResources: false
title: "PQ_LSL: the post-quantum security node of the HERCOSS Exxo A1"
layout: article
weight: 9
estado: "PQ_LSL v0.17.4 · on silicon at 250 MHz · NIST ACVP vectors 35/35 · processor with lattice instructions on silicon · patent analysis in progress · last update 11 December 2026"
hidecover: true
seotitle: "PQ_LSL: post-quantum security node for space hardware, ML-KEM-1024 on silicon — Hercoss"
summary: "A core that keeps the chip's secret keys, checks every step it takes, and repairs itself when radiation hits. Version 0.17.4 runs on silicon in our own lab at 250 MHz: a full protected ML-KEM-1024 decapsulation in 2.86 ms, 35 of 35 NIST ACVP vectors matched, and one hour with 1.57 million injected faults repaired and none missed."
datos:
  - "Processor with lattice instructions on silicon: ML-KEM 16× in four days"
  - "ML-KEM-1024 decapsulation on silicon, 250 MHz"
  - "35 / 35 NIST ACVP vectors matched"
  - "2.86 ms per protected decapsulation"
  - "1.57 M injected faults repaired in one hour, 0 missed"
  - "Nine days from idea to NIST vectors"
  - "Patent analysis in progress"
---

{{< stats >}}
{{< stat "16×" "faster ML-KEM-1024 on our own processor in four days, with new lattice instructions running on silicon (153.4 → 9.35 ms)" >}}
{{< stat "35 / 35" "NIST ACVP decapsulation vectors matched on silicon, 5 of them with tampered ciphertexts" >}}
{{< stat "2.86 ms" "per protected ML-KEM-1024 decapsulation, the same time for valid and tampered inputs" >}}
{{< stat "1.57 M" "faults injected on purpose and repaired in one hour, none missed by the checks" >}}
{{< /stats >}}

{{< aviso "Patent analysis in progress" >}}
This page reports what PQ_LSL achieves, never how it does it. The structure
behind its protection is under patent analysis; its novelty is a candidate,
with the prior-art search still pending.
{{< /aviso >}}

*A core that keeps the chip's secret keys, checks every step it takes, and
repairs itself when radiation hits. Running on silicon, checked against NIST's
test vectors.*

## What it is

Every chip that talks to the outside world needs a place where its secret keys
live. Quantum computers will break the cryptography used today (RSA, elliptic
curves), so the keys of a chip launched this decade must already be protected
by the new NIST standards: **ML-KEM (FIPS 203)** for key exchange and **ML-DSA
(FIPS 204)** for signatures.

PQ_LSL is that place in the HERCOSS Exxo A1. It is a hardware core, **written
from scratch by Hercoss,** with three jobs that normally need three separate
techniques:

- **Keep the secret hidden while it is used.** The secret key is never present
  in the clear in any register of the core.
- **Catch faults.** Every step of a computation is checked before its result is
  used; a step that fails its check is repeated.
- **Survive radiation.** A bit flipped by a particle is found and repaired in
  place while the core keeps working. A monitor tells an occasional upset from
  a pattern that looks like an attack.

**In PQ_LSL one structure does all three.** That is the idea under patent
analysis, and the reason the core exists: a space-grade chip needs all three at
once, and stacking three separate protections costs area, speed and power.

## Where it stands: version 0.17.4 on silicon

**Version 0.17.4 runs on silicon in our own lab, with our own methods, at
250 MHz.**

{{< fig "pq-score.svg" "PQ_LSL v0.17.4 on silicon at 250 MHz, 8 December 2026. Faults injected on purpose by the test logic." >}}

| | |
|---|---|
| Algorithm | **ML-KEM-1024 decapsulation**, the highest security level of FIPS 203, complete on the core |
| Check against NIST | **35 of 35 ACVP decapsulation vectors give NIST's key**, including 5 with tampered ciphertexts |
| Speed | **2.86 ms per protected decapsulation**, the same for valid and tampered inputs |
| Endurance | One hour of continuous operation with faults injected on purpose: **5.78 million commands** on the two cores, every result read back and checked |
| Self-repair | **1.57 million injected faults repaired** during that hour; **none missed** by the checks |
| Random numbers | On-chip random source with health tests: about **44 million seeds per core** in the hour, no alarm |
| Second algorithm | The ML-DSA arithmetic core runs beside it on the same board; signing is on the roadmap |
| Verification | **19 of 19 regression suites**: mathematical models, unit test benches, full-core simulation |

## Nine days from idea to NIST vectors

The first model of the idea was written on **30 November 2026**. The same day
the first version ran on the board. On **6 December** the core completed a full
protected decapsulation and matched NIST's vectors; on **8 December** version
0.17.4 passed the whole suite again with every public computation moved inside
the core.

{{< fig "pq-timeline.svg" "PQ_LSL milestones from 30 November to 8 December 2026." >}}

Each version is closed the same way before the next one starts: **simulation
regression, a 250 MHz build, the NIST vectors on the board, a self-test and a
one-hour soak.** Nothing is reported here that has not passed on silicon,
unless it says "simulation".

## How it fits in the chip

The processor cluster handles everything public. **The security node handles
everything that touches a secret key.** In the production node the processor
sends a ciphertext and receives a "done"; the session key goes straight into the
cipher that uses it and **never passes through software.**

{{< fig "pq-node.svg" "The security node of the HERCOSS Exxo A1 at public level: what goes in, what comes out, and what never leaves." >}}

## A production core, designed for low power

PQ_LSL is written as **a core for a chip that will be manufactured,** not as a
laboratory demonstrator:

- **Every version is closed like a release:** simulation regression, a 250 MHz
  build, NIST's vectors on the board, a self-test and a one-hour soak with faults
  injected on purpose. Nothing moves on until all of it passes.
- **The production netlist is on the roadmap,** without test access and with the
  full bus interface of the HERCOSS Exxo A1 (versions 0.18 to 0.21).
- **Low power by design.** One structure does the work that normally takes three
  separate protections, and stacking three protections costs area, speed and
  power. The processor's new instructions add about 3 % of its logic and cost no
  clock speed. Area and power on a silicon process come with the synthesis on the
  roadmap.
- **Constant time where it matters:** a protected decapsulation takes the same
  2.86 ms for valid and tampered inputs, and every new processor instruction
  takes the same time whatever its data.

## The processor learns post-quantum too

The A1's own processor, the [RV128IMAC](/projects/rv128imac/), does the public
half of the work: encapsulation towards other parties, signature verification
in the boot chain, protocol handling. **In four days of measurement on the
board its ML-KEM-1024 decapsulation went from 153.4 ms to 9.35 ms: sixteen times faster.**

{{< fig "pq-rvprog.svg" "ML-KEM-1024 decapsulation time on the RV128IMAC, seven measurements on silicon: from 153.4 ms to 9.35 ms in four days." >}}

- Reference-level software: 69.9 ms.
- Hashing moved to the chip's Keccak node, called from a Linux process with one
  instruction: 28.4 ms.
- Arithmetic without divisions: 25.8 ms.
- A 75 MHz build of the processor: 20.7 ms.
- New instructions for lattice arithmetic: 15.1 ms.
- **Software rebuilt around those instructions: 9.35 ms.**

Three additions to the processor came out of this work, **all three running on
silicon:**

- **New instructions for lattice arithmetic.** They process several
  coefficients of a polynomial in one register. Validated on silicon on
  10 December 2026: the three core loops of ML-KEM run **5.1, 5.4 and 4.9 times faster,** and a whole decapsulation **2.2 times faster,** with results equal to the standard code and to the FIPS 203 test
  vector. They cost about 3 % of the logic and no clock speed, and every one
  takes the same time whatever its data.
- **A data-independent timing mode** for multiplication and division, so that
  the time an operation takes says nothing about its operands. Validated on
  silicon on 9 December 2026.
- **Hashing as a service of the chip:** the Keccak engine is a station any core
  can call, without a driver.

{{< fig "pq-rvinstr.svg" "The three core loops of ML-KEM on the RV128IMAC at 75 MHz, standard against new instructions, measured in the same run on silicon." >}}

**Per clock cycle, our processor now does more post-quantum work than a
conventional application core.** With these instructions it needs 0.70 million clock cycles for an ML-KEM-1024 decapsulation; an ARM Cortex-A72 running the
same plain C code needs 1.21 million. The A72 still finishes sooner on the
prototype board, because its clock is thirteen times faster there; the figure
that carries over to the A1's silicon is the cycle count.

{{< fig "pq-cycles.svg" "Clock cycles per ML-KEM-1024 decapsulation, same plain C code: 0.70 million on the RV128IMAC with lattice instructions, 1.21 million on an ARM Cortex-A72." >}}

**Next for the processor.** A second set of instructions covers the rest of
ML-KEM: the byte formats in which keys and ciphertexts travel, compression and
decompression, and the noise sampling. With it, **a polynomial stays in the
processor's registers from the bytes it arrives in to the bytes it leaves in.**
It is verified in simulation against the definitions of FIPS 203 for every
format and every value, with the same execution time for every input, and
passes NIST's test vectors through the new path; the board measurement comes
next. After that, the same approach for ML-DSA, so that the A1 checks
post-quantum signatures in its boot chain on its own processor: that step is
designed and not yet built.

{{< fig "pq-steps.svg" "The processor's post-quantum instructions: four steps on silicon, three verified in simulation, three for ML-DSA designed." >}}

## Where this is going: post-quantum as a service of the chip

The post-quantum work moves the two expensive halves of the new NIST standards
into hardware: **hashing, and the polynomial arithmetic of lattice
cryptography.** The transforms that the new processor instructions target took
63 % of a key decapsulation in software, measured on the board.

{{< fig "pq-system.svg" "Next stage: a dedicated post-quantum core serving Linux over the HERCOSS ring, isolated from the applications it protects. In design." >}}

| Building block | Status |
|---|---|
| SHA-3 / SHAKE engine on the ring | **On silicon:** 123 to 150 times software on the same CPU, from a Linux process |
| Lattice arithmetic instructions and data-independent timing | **On silicon:** ML-KEM-1024 decapsulation 9.35 ms on the processor |
| Byte formats, compression, noise sampling | Verified in simulation; board run next |
| Dedicated post-quantum core serving Linux over the ring | In design; the full key exchange will be measured end to end on silicon |
| Both threads of the post-quantum core computing at once | In design; aims at about twice the throughput per core for little extra area |

**Why it matters.** NIST published the first post-quantum standards, ML-KEM
(FIPS 203) and ML-DSA (FIPS 204), in August 2024. Data recorded today can be
decrypted once quantum computers mature, so the migration starts now. The new
algorithms are heavier than RSA and elliptic curves; **a core that runs them
fast, in constant time and isolated from the applications it protects** is what
satellites, networks and edge devices will need. Our target is the fastest
RISC-V core for post-quantum cryptography.

## Why the A1 needs post-quantum security

{{< fig "pq-threats.svg" "The three threats a space chip with a ten-year mission has to survive, and the single security node that addresses them together." >}}

**Data recorded today can be decrypted years later,** once the mathematics
behind RSA and elliptic curves gives way to quantum computers. For a spacecraft
with a ten-year mission, that future falls inside the lifetime of the
hardware. Classical attacks are moving too: in 2026 the public factoring record
went from 862 to 896 bits within weeks. RSA-2048 has not been publicly broken,
and the A1 does not depend on when that changes: **it does not rely on RSA or
elliptic curves alone anywhere.**

In orbit, radiation flips bits in stored secrets. On the ground, anyone holding
the hardware can measure its power supply and electromagnetic emissions to
learn what it computes. A security node for space has to handle all three at
once.

## Standards, not a private cipher

**The A1 does not invent an encryption algorithm.** A cipher is trusted because
many people tried to break it in public for years and failed, and because it
can be certified. The A1 uses the published NIST standards at their highest
security level:

{{< fig "pq-suite.svg" "The algorithm suite of the A1 security node. All of it is public and standardized." >}}

- **ML-KEM-1024 (FIPS 203)** for key agreement.
- **ML-DSA-87 (FIPS 204)** for signatures in operation.
- **SLH-DSA (FIPS 205) at the root of the boot chain.** An image must carry
  valid signatures from both families, so a break of one family does not open
  the chip.
- **AES-256-GCM and SHA-3** for data and hashing.

**The HERCOSS contribution is in how these algorithms are built into silicon.**

## What comes next

{{< fig "pq-road.svg" "Versions 0.18 to 0.22: the road to the production node." >}}

| Version | Content |
|---|---|
| 0.18 | One command per operation: the whole schedule runs inside the node |
| 0.19 | Key life cycle: keys generated and kept inside the node; encapsulation |
| 0.20 | Key port and a protected cipher: the session key never reaches software |
| 0.21 | Production netlist without test access; full bus interface |
| 0.22 | Higher protection order, selectable per product variant (commercial, radiation-tolerant) |

In parallel: an independent evaluation of the protection (gate-level analysis
and measured traces), synthesis for a silicon process to obtain area and power,
and the prior-art search for the patent.

## Honest status

- **The version on the board is a test version:** a host processor drives it
  step by step and can inject faults. The production node removes that access
  (versions 0.18 to 0.21).
- **Faults in the endurance runs are injected by the test logic.** The core has
  not been in a radiation beam yet.
- **The protection against physical attacks is a design property checked in
  simulation.** It has not been measured in a laboratory or evaluated by a third
  party.
- **Matching NIST's vectors is a correctness check done by Hercoss.** It is not
  a certification.
- **The processor's second set of instructions** (byte formats, compression,
  sampling) is verified in simulation only; it has not run on the board yet.
  ML-DSA support on the processor is a design, not hardware.

## Intellectual property

The idea that lets one structure hide, check and repair at once is **under
patent analysis**. Its novelty is a candidate; the prior-art search is pending.
This page describes results and purpose, never the mechanism.

Interested in the HERCOSS Exxo A1 or its security node?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
