---
title: "PQ_LSL: post-quantum security for the HERCOSS Exxo A1"
layout: article
weight: 9
estado: "Version 0.7 runs on an AMD Versal FPGA at 250 MHz · protected secret × public polynomial on the board · one-hour soaks passed (1 Dec 2026) · implementation techniques under patent analysis"
hidecover: true
seotitle: "PQ_LSL: post-quantum security node for space hardware, ML-KEM and ML-DSA — Hercoss"
summary: "The post-quantum arithmetic core of the HERCOSS Exxo A1 security node, built on the NIST standards ML-KEM and ML-DSA. Each secret value is held in four separate lanes with an error-correcting code, so one structure serves two purposes: protecting secrets and tolerating radiation upsets. It now runs on an AMD Versal FPGA at 250 MHz: in a one-hour soak per core, more than 1.7 million damaged lanes were found and rebuilt and not a single wrong value was read back."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "Runs on AMD Versal FPGA, 250 MHz"
  - "5.3 M commands, 0 wrong data"
  - "Constant time: scrub 567 cycles"
  - "Secret × public polynomial on the board"
  - "4 lanes instead of 6 datapaths"
  - "Under patent analysis"
---

{{< stats >}}
{{< stat "250 MHz" "two cores in one bitstream on an AMD Versal FPGA, one for ML-KEM and one for ML-DSA" >}}
{{< stat "0" "wrong data read back in 5.3 million commands, one hour on each core" >}}
{{< stat "47,000" "products of a protected secret and a public polynomial per core in one hour (version 0.7), no wrong data read back" >}}
{{< stat "567" "clock cycles for a scrub, always: clean, repaired or refused, on the board as in simulation" >}}
{{< /stats >}}

{{< aviso "Under patent analysis" >}}
Several implementation techniques of the A1 security node are under patent
analysis and are not described on this page. The diagrams show the idea, never
the mechanism. Details will follow once that analysis is complete.
{{< /aviso >}}

## New on 1 December: version 0.7 multiplies a protected secret

**Version 0.7 adds the multiplication of a protected secret polynomial by a
public polynomial,** the operation that ML-KEM decapsulation and ML-DSA signing
need. **On the board, the core computed the product s·u of a protected secret s
and a public u, and it matched a long-hand reference.**

{{< fig "pq-product.svg" "Version 0.7 on the AMD Versal FPGA at 250 MHz: cycles per product, build size and timing margin against version 0.6." >}}

- **A product takes 5,260 clock cycles (ML-KEM) and 3,084 (ML-DSA), constant.**
- **Timing met at 250 MHz with +0.209 ns setup margin,** more than version 0.6
  (+0.119 ns).
- **Size:** 10,453 LUTs for the ML-KEM core, 18,253 for the ML-DSA core.

{{< fig "pq-v07soak.svg" "One-hour soak of version 0.7 per core on the FPGA. Faults injected by the test program." >}}

**One-hour soak passed on both cores:** 2.70 million commands per core, 933,000
damaged lanes found and rebuilt per core, 47,000 products per core, **no wrong
data read back.** Complete ML-KEM and ML-DSA operations are still not
implemented.

## New on 30 November: running on the FPGA

**PQ_LSL now runs on hardware.** One bitstream on an AMD Versal VE2302 (Trenz
TE0950 board) holds two cores, one for the ML-KEM modulus (q = 3329) and one
for the ML-DSA modulus (q = 8380417), **both at 250 MHz.** A test program on the
board's processor loads a secret polynomial, runs commands, damages stored
values on purpose, and after every command reads all four lanes back and checks
them against the FIPS 203 / FIPS 204 reference computed in software.

{{< fig "pq-board.svg" "How the board test works: the test program drives both cores and checks every result against the FIPS reference. On the FPGA." >}}

The core has three commands: **scrub** (check the whole polynomial and repair a
damaged lane), **forward number-theoretic transform (NTT)** and **inverse NTT.**

### One hour per core, every command checked

{{< fig "pq-soak.svg" "One-hour soak per core on the AMD Versal FPGA at 250 MHz. Every command read back and checked. Faults injected by the test program." >}}

| One-hour soak, on the FPGA | ML-KEM core | ML-DSA core |
|---|---|---|
| Commands | 2,658,170 | 2,658,031 |
| Scrubs | 1,786,995 | 1,787,519 |
| Damaged lanes found and rebuilt | 894,561 | 893,531 |
| Transforms checked against FIPS 203 / 204 | 871,141 | 870,478 |
| Lanes that fell behind, reported | 141,831 | 141,440 |
| Faults in the control state, noticed | 282,232 | 282,367 |
| **Wrong data read back** | **0** | **0** |

**Result: pass.** The faults exercised:

- **One lane damaged:** the core names the lane and rebuilds it.
- **Two lanes damaged:** the core reports it and writes nothing.
- **A lane damaged before a transform,** so the damage spreads over the whole
  lane: repaired by the next scrub.
- **One copy of the control state made wrong:** no effect on the result,
  counted. The control state is kept in three voted copies.
- **One lane delayed during a transform:** reported, repaired by the next scrub.

### Constant time, on the board as in simulation

{{< fig "pq-consttime.svg" "Clock cycles per command. The figures are identical in simulation and on the board." >}}

A scrub takes **567 clock cycles, the same whether the data is clean, a lane
is repaired, or the repair is refused.** The transforms also run in a fixed
number of cycles: ML-KEM forward NTT 11,660 and inverse 14,220; ML-DSA forward
NTT 13,324 and inverse 15,884. **The figures are identical in simulation and on
the board.**

### Build

- **Timing met at 250 MHz:** +0.119 ns setup margin, +0.018 ns hold margin.
- **Size (version 0.6):** 7,900 LUTs for the ML-KEM core, 16,882 LUTs for the ML-DSA core.
- **11 of 11 simulation tests** passed before the build. Earlier, more than
  77,000 test words were compared one by one against a reference model in
  simulation, with every single-lane error located and repaired.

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

{{< fig "pq-cost.svg" "Datapaths needed for side-channel masking plus radiation correction. Design count; the FPGA sizes of both cores are given in the footnote." >}}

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

{{< fig "pq-status.svg" "Every part of PQ_LSL and its state on 1 December 2026." >}}

## What is not shown yet

HERCOSS reports what is measured.

- **The faults were injected by the test program.** This is not a radiation
  test; no beam test has been done.
- **Resistance to side-channel analysis (power, electromagnetic) is a design
  goal.** It has not been measured or proven.
- **The random numbers in this test bitstream come from a simple test
  generator,** not from a secure source.
- **The core covers storage, checking, repair and the transform of secret
  polynomials.** Complete ML-KEM and ML-DSA operations (key generation,
  encapsulation, signing) are not implemented yet.
- **This is an FPGA prototype.** The A1 chip itself does not exist in silicon.
- **A first soak run was stopped by the test program after 47 minutes** on an
  event that could not be identified afterwards. Its likely cause was a wrong
  expectation in the test program, later reproduced on purpose on the board;
  the full one-hour run then passed.

## What comes next

1. **A stronger check for the ML-KEM modulus** and more timing margin.
2. **Done, 1 December: multiplication of a protected secret by a public
   polynomial** (version 0.7). Next: the complete ML-KEM decapsulation and
   ML-DSA signing built on it.
3. **Protected hashing (Keccak) and a protected random source.**
4. **Side-channel measurements on the board.**

## Intellectual property

Several implementation techniques of the A1 security node are **under patent
analysis** and are not described on this page. Details will follow once that
analysis is complete.

Interested in the HERCOSS Exxo A1 or its security node?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
