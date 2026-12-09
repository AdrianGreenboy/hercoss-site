---
build:
  publishResources: false
title: "PQ_LSL: the post-quantum security node of the HERCOSS Exxo A1"
layout: article
weight: 9
estado: "PQ_LSL v0.17.4 · on silicon at 250 MHz · NIST ACVP vectors 35/35 · patent analysis in progress · last update 9 December 2026"
hidecover: true
seotitle: "PQ_LSL: post-quantum security node for space hardware, ML-KEM-1024 on silicon — Hercoss"
summary: "A core that keeps the chip's secret keys, checks every step it takes, and repairs itself when radiation hits. Version 0.17.4 runs on silicon in our own lab at 250 MHz: a full protected ML-KEM-1024 decapsulation in 2.86 ms, 35 of 35 NIST ACVP vectors matched, and one hour with 1.57 million injected faults repaired and none missed."
datos:
  - "ML-KEM-1024 decapsulation on silicon, 250 MHz"
  - "35 / 35 NIST ACVP vectors matched"
  - "2.86 ms per protected decapsulation"
  - "1.57 M injected faults repaired in one hour, 0 missed"
  - "Nine days from idea to NIST vectors"
  - "Patent analysis in progress"
---

{{< stats >}}
{{< stat "35 / 35" "NIST ACVP decapsulation vectors matched on silicon, 5 of them with tampered ciphertexts" >}}
{{< stat "2.86 ms" "per protected ML-KEM-1024 decapsulation, the same time for valid and tampered inputs" >}}
{{< stat "1.57 M" "faults injected on purpose and repaired in one hour, none missed by the checks" >}}
{{< stat "9 days" "from the first model of the idea to a core that matches NIST's vectors on silicon" >}}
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

## The processor learns post-quantum too

The A1's own processor, the [RV128IMAC](/projects/rv128imac/), does the public
half of the work: encapsulation towards other parties, signature verification
in the boot chain, protocol handling. **In three days of measurement on the
board its ML-KEM-1024 decapsulation went from 153.4 ms to 20.7 ms, 7.4 times
less time.**

{{< fig "pq-rvprog.svg" "ML-KEM-1024 decapsulation time on the RV128IMAC, five measurements on silicon." >}}

- Reference-level software: 69.9 ms.
- Hashing moved to the chip's Keccak node, called from a Linux process with one
  instruction: 28.4 ms.
- Arithmetic without divisions: 25.8 ms.
- A 75 MHz build of the processor: **20.7 ms.**

Two additions to the processor came out of this work:

- **A data-independent timing mode** for multiplication and division, so that
  the time an operation takes says nothing about its operands. **Validated on
  silicon on 9 December 2026.**
- **New instructions for lattice arithmetic** that process several coefficients
  of a polynomial in one register. In simulation today; on the board next.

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

## Intellectual property

The idea that lets one structure hide, check and repair at once is **under
patent analysis**. Its novelty is a candidate; the prior-art search is pending.
This page describes results and purpose, never the mechanism.

Interested in the HERCOSS Exxo A1 or its security node?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
