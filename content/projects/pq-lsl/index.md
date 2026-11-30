---
title: "PQ_LSL: post-quantum security for the HERCOSS Exxo A1"
layout: article
weight: 9
estado: "In development · RTL verified in simulation (30 Nov 2026) · implementation techniques under patent analysis"
hidecover: true
seotitle: "PQ_LSL: post-quantum security node for space hardware, ML-KEM and ML-DSA — Hercoss"
summary: "A chip that flies for ten years must keep its keys secret when quantum computers arrive, while radiation flips its bits and, on the ground, while someone measures its power supply. The HERCOSS Exxo A1 security node addresses the three problems together: NIST post-quantum standards at their highest security level, in a hardware architecture where one redundancy protects against both radiation and side-channel analysis. Four lanes do the work of six."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "AES-256-GCM · SHA-3"
  - "4 lanes instead of 6 datapaths"
  - "77,098 test words, every single-lane error repaired"
  - "Simulation only so far"
  - "Under patent analysis"
---

{{< stats >}}
{{< stat "3 threats" "quantum computers, radiation in orbit, power and EM analysis on the ground: one answer for all three" >}}
{{< stat "4 vs 6" "datapaths for side-channel masking plus radiation correction: four lanes do the work of six" >}}
{{< stat "77,098" "test words compared one by one against a reference model, in simulation" >}}
{{< stat "34,679" "single-lane errors, every one located and repaired, including values pushed out of range" >}}
{{< /stats >}}

{{< aviso "Under patent analysis" >}}
Several implementation techniques of the A1 security node are under patent
analysis and are not described on this page. The diagrams show the idea, never
the mechanism. Details will follow once that analysis is complete.
{{< /aviso >}}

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

## One redundancy for two threats

Secure chips usually pay twice. To hide secrets from power and electromagnetic
analysis, they split every secret value into random shares. To survive
radiation, they triplicate the logic. Doing both multiplies the hardware by
six.

{{< fig "pq-cost.svg" "Datapaths needed for side-channel masking plus radiation correction. Design count; area and frequency are not known yet." >}}

**The A1 security node keeps each secret lattice value as four related random
values, each in its own physically separate lane.** Any single lane on its own
looks like noise. Together the four form an error-correcting code, so a lane
hit by radiation is found and rebuilt from the others, **without the secret
ever being assembled. Four lanes do the work of six.**

{{< fig "pq-lanes.svg" "The idea: one secret value held as four lanes, a lane hit by radiation rebuilt from the others. How the lanes are checked and rebuilt is under patent analysis and not shown." >}}

The mathematical basis, coded masking with Reed-Solomon codes, comes from
published academic work on protecting ML-KEM in software. **HERCOSS is building
it as a hardware architecture for a radiation environment**, in VHDL, as part of
its own [IP core family](/projects/ip-core-family/). The
[RV128IMAC](/projects/rv128imac/) cores of the A1 act as its control plane.

## Where it stands

The core is called **PQ_LSL**. As of 30 November 2026 it exists as RTL and has
been **verified in simulation only.**

{{< fig "pq-status.svg" "Every part of PQ_LSL and its state on 30 November 2026." >}}

- **The lane code is implemented for both standard moduli,** 3329 (ML-KEM) and
  8380417 (ML-DSA).
- **More than 77,000 test words were compared one by one against a reference
  model** (77,098 in total). Every single-lane error was located and repaired,
  including bit flips that push a stored value out of range.
- **A complete polynomial of 256 coefficients is checked and repaired as a
  whole,** with the secret intact afterwards.
- **Errors in two lanes at once are detected and reported** instead of being
  repaired wrongly.
- **An upset in the control logic of the checker is outvoted and reported.**
- The regression passes 6 of 6 tests; the largest case, q = 8380417, simulates
  in 33 seconds.

## What is not done yet

HERCOSS reports what is measured.

- **Resistance to side-channel analysis is a design goal** of PQ_LSL; it has
  not been proven or measured.
- **The core has not been synthesized,** so its area and clock frequency are
  unknown.
- **It has not run on the TE0950 board.** Correction of single-lane upsets is
  shown in simulation, not in silicon or a beam test.
- **The complete ML-KEM and ML-DSA operations are not implemented yet;** the
  present core covers storage, checking and repair of secret values.

## What comes next

1. **Synthesis for the AMD Versal VE2302,** to obtain area and frequency.
2. **The number-theoretic transform inside each lane,** and from it the first
   complete ML-KEM operation.
3. **A self-test on TE0950 silicon:** inject faults, watch them heal, run for
   hours.
4. **Formal verification of the protection claims** on the synthesized netlist.
5. **Integration into the A1 network on chip** ([NOC_512](/projects/noc-512/))
   as its security node, with the RV128IMAC cores as its control plane.

## Intellectual property

Several implementation techniques of the A1 security node are **under patent
analysis** and are not described on this page. Details will follow once that
analysis is complete.

Interested in the HERCOSS Exxo A1 or its security node?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
