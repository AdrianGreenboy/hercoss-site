---
title: "PQ_LSL: post-quantum security for the HERCOSS Exxo A1"
layout: article
weight: 9
estado: "Version 0.13.1 runs on an AMD Versal FPGA at 250 MHz · the arithmetic of an ML-KEM-1024 decryption, up to the message, on protected data · on-chip random source for the masks · one-hour soaks passed (3 Dec 2026) · implementation techniques under patent analysis"
hidecover: true
seotitle: "PQ_LSL: post-quantum security node for space hardware, ML-KEM and ML-DSA — Hercoss"
summary: "The post-quantum arithmetic core of the HERCOSS Exxo A1 security node, built on the NIST standards ML-KEM and ML-DSA. Each secret value is held in four separate lanes with an error-correcting code, so one structure serves two purposes: protecting secrets and tolerating radiation upsets. On an AMD Versal FPGA at 250 MHz it now carries the arithmetic of an ML-KEM-1024 decryption from a protected secret all the way to the 256-bit message, and draws its masks from its own on-chip random source. In every completed one-hour soak on the board, not a single wrong value was read back."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "Runs on AMD Versal FPGA, 250 MHz"
  - "Decryption arithmetic up to the message, on the board"
  - "256 / 256 message bits matched"
  - "On-chip random source: 0.82 – 0.91 bit/sample measured"
  - "No first-order leakage found in simulation"
  - "4 lanes instead of 6 datapaths"
  - "Under patent analysis"
---

{{< stats >}}
{{< stat "256 / 256" "message bits recovered on the board from protected data: the arithmetic of an ML-KEM-1024 decryption, up to the message" >}}
{{< stat "0" "wrong data read back, in every completed one-hour soak on the board since 30 November" >}}
{{< stat "0.82–0.91" "bit of min-entropy per raw bit from the on-chip random source, measured with the NIST SP 800-90B tool after a cold start and after an hour of load (the design assumes 0.5)" >}}
{{< stat "4 days" "from the first run on the FPGA to decryption arithmetic and an on-chip random source, each version soaked for an hour on the board" >}}
{{< /stats >}}

{{< aviso "Under patent analysis" >}}
Several implementation techniques of the A1 security node are under patent
analysis and are not described on this page. The diagrams show the idea, never
the mechanism. Details will follow once that analysis is complete.
{{< /aviso >}}

## New on 3 December: from a protected secret to the message

**PQ_LSL now carries the arithmetic of an ML-KEM-1024 decryption from a
protected secret all the way to the message, on the board.** The secret is never
assembled: it stays split over four lanes from the first product to the last
message bit. Faults on the way are caught: a damaged lane is rebuilt, a
disturbed decoding is detected and repeated.

{{< fig "pq-chain.svg" "On the AMD Versal FPGA at 250 MHz: the arithmetic of an ML-KEM-1024 decryption, up to the message, on protected data. Clock cycles per step, constant." >}}

- **Eight protected polynomials side by side, with sums and products between
  them** (version 0.10). A product takes 5,516 clock cycles (ML-KEM) and 3,340
  (ML-DSA), a sum 1,036 and 1,292, **always the same number.**
- **On the board, the ML-KEM core computed v − sᵀu for a protected secret
  vector s of four polynomials,** which is the secret part of an ML-KEM-1024
  decryption before the message is decoded, and matched a long-hand reference.
- **The first non-linear operation: decoding the message on protected data,**
  with a built-in consistency check (version 0.11.1). **The 256 message bits it
  produced, still in protected form, matched the message chosen by the test.**
- **The message leaves the decoding in two protected forms** (version 0.12): the
  one used for arithmetic, and the one a hash function needs for the steps that
  follow.
- **Each protected share is processed in its own clock cycle** (version
  0.12.1). A decoding takes 49,164 clock cycles, 0.2 ms at 250 MHz, constant.
  Version 0.13.1 gives the decoding more timing margin: +0.157 ns at 250 MHz.

**One-hour soak passed (version 0.13.1):** 2.73 million commands on the ML-KEM
core, 76,250 decodings, 17,244 of them disturbed on purpose, detected by the
check and repeated; **no wrong data read back.**

This is the arithmetic of the decryption, up to the message, not a complete
ML-KEM decapsulation: the secret is not yet sampled as the standard prescribes,
ciphertexts are not compressed, and hashing and re-encryption are not
implemented.

## New on 3 December: an on-chip random source for the masks

Masking is only as good as its random numbers. **Version 0.13 brings its own
random source onto the chip,** built from ring oscillators, with the continuous
health tests of NIST SP 800-90B on every raw bit and a fast generator seeded
from it. **The cores do not operate while the source is unhealthy.**

{{< fig "pq-trng.svg" "Versions 0.13 and 0.13.1 on the AMD Versal FPGA: on-chip random source with SP 800-90B health tests; 0.82 to 0.91 bit/sample measured with the NIST tool on the FPGA prototype, after a cold start and after an hour of load." >}}

- **0.82 to 0.91 bit of min-entropy per raw bit,** measured on the TE0950 with
  the NIST SP 800-90B entropy assessment tool: 0.87 after a cold start, and 0.91
  (ML-KEM core) and 0.82 (ML-DSA core) right after an hour of full load. The
  design assumes 0.5, so even the lowest value leaves a wide margin.
- **One-hour soak passed with every mask taken from this source** (version
  0.13.1): **the source reseeded the generators about 44 million times per core
  without a single health alarm,** and **no wrong data was read back.**
- **Size (version 0.13.1, with the random source):** 12,150 LUTs for the ML-KEM
  core, 13,996 for the ML-DSA core. Timing met at 250 MHz with +0.157 ns setup
  margin.

Only the health tests follow SP 800-90B. The source has not been validated or
certified, the temperature during the measurements was neither controlled nor
measured, and it is meant for masks, not for keys.

## Leakage tests in simulation

Before any measurement on hardware, the design is checked in simulation: the
register activity of the whole core is recorded
for a fixed secret and for random secrets, and compared with a t-test, as
evaluation labs do with measured traces.

{{< fig "pq-leak.svg" "Fixed-against-random test on the register activity of the design in simulation, 1,000 traces per half. Not a measurement on hardware." >}}

- **Arithmetic (version 0.9):** largest first-order t value 3.68 on the ML-KEM
  core and 3.91 on the ML-DSA core, below the usual limit of 4.5. The control,
  with the protection switched off, reaches 9 to 16: the test does find leakage
  where there is some.
- **Message decoding (version 0.12.1), with each share processed in its own
  clock cycle:** largest first-order t value 2.98.

**No first-order leakage found in simulation of register activity; not a
measurement on hardware.**

## Four days on the board

{{< fig "pq-progress.svg" "Every version from 30 November to 3 December, built at 250 MHz and run on the AMD Versal FPGA with a one-hour soak." >}}

From the first run on the FPGA on 30 November to the decryption arithmetic and
the on-chip random source on 3 December, **every version shown here was built
at 250 MHz, run on the board and soaked for an hour,** with every command read back and
checked against a reference.

## 1 December: version 0.7 multiplies a protected secret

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

## 30 November: running on the FPGA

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
the board.** Since version 0.5, with a stronger check for the ML-KEM modulus,
the ML-KEM scrub takes 569 cycles, again whatever the data.

### Build

- **Timing met at 250 MHz:** +0.119 ns setup margin, +0.018 ns hold margin.
- **Size (version 0.4):** 7,900 LUTs for the ML-KEM core, 16,882 LUTs for the ML-DSA core.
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

{{< fig "pq-status.svg" "Every part of PQ_LSL and its state on 3 December 2026." >}}

## What is not shown yet

HERCOSS reports what is measured.

- **The faults were injected by the test program.** This is not a radiation
  test; no beam test has been done.
- **Resistance to side-channel analysis (power, electromagnetic) is a design
  goal.** No first-order leakage was found in simulation of register activity;
  nothing has been measured on hardware yet, and nothing is proven.
- **The random source is a first version:** only its health tests follow SP
  800-90B, it is neither validated nor certified, the temperature during its
  measurements was neither controlled nor measured, and it supplies masks, not
  keys.
- **Complete ML-KEM and ML-DSA operations are not implemented yet.** The core
  carries the arithmetic of an ML-KEM decryption up to the message; sampling of
  the secret as the standard prescribes, ciphertext compression, hashing,
  re-encryption, key generation, encapsulation and signing are still to come.
- **This is an FPGA prototype.** The A1 chip itself does not exist in silicon.
- **A first soak run was stopped by the test program after 47 minutes** on an
  event that could not be identified afterwards. Its likely cause was a wrong
  expectation in the test program, later reproduced on purpose on the board;
  the full one-hour run then passed.

## What comes next

1. **The rest of ML-KEM-1024 decapsulation:** sampling, compression, and
   protected hashing (Keccak) with re-encryption, on top of the protected
   arithmetic now running on the board.
2. **ML-DSA signing** on the same protected arithmetic.
3. **Formal verification of the protection claims** on the synthesized netlist.
4. **Side-channel measurements on real hardware.**
5. **Integration into the A1 network on chip** as its security node, with the
   RV128IMAC cores as its control plane.

## Intellectual property

Several implementation techniques of the A1 security node are **under patent
analysis** and are not described on this page. Details will follow once that
analysis is complete.

Interested in the HERCOSS Exxo A1 or its security node?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
