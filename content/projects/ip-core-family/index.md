---
title: "IP core family"
layout: article
weight: 13
estado: "Most cores validated on FPGA silicon · Becoming the Exxo A1"
summary: "Hercoss's own library of hardware blocks, written in VHDL-2008: a 128-bit RISC-V processor, a self-healing network on chip, a 1.6 Tb/s Ethernet core, a self-healing DDR4 / DDR5 memory controller, a PCI Express controller, AI, RF, space buses and post-quantum cryptography. Most are already validated on FPGA silicon; together they become the HERCOSS Exxo A1."
datos:
  - "VHDL-2008"
  - "Simulation + real hardware"
  - "Full AXI4 interfaces"
  - "47 of the A1's 67 controllers"
seotitle: "Space IP cores: SpaceWire, MIL-STD-1553, CAN, Ethernet, PQC — Hercoss"
---

## The headline cores, November 2026

{{< stats >}}
{{< stat "129 MB/s" "RV128IMAC: hardware SHA-3 from Linux with no driver, ~140× software" >}}
{{< stat "≈ 289 bn" "NOC_512: AXI4 bursts in one hour on silicon with every protection on, while a node was killed 405,476 times: zero errors, 0 words lost" >}}
{{< stat "0" "ETH_1T6: frames mistimed, the timing of all 312.8 billion frames per hour verified in hardware on silicon, timestamps exact with FEC" >}}
{{< stat "139 MHz" "DDRC_72: one controller for DDR4 and DDR5, 3.5× faster than its first version while shrinking from 97 % to 59 % of the FPGA (synthesis)" >}}
{{< /stats >}}

| Core | What it does | Latest result | Status | Page |
|---|---|---|---|---|
| **RV128IMAC** | 128-bit RISC-V processor, the A1's 16 cores | 128-bit RISC-V processor: runs as RV128, RV64 or two RV64 CPUs; Linux 6.6 SMP, IEEE-754 single and double precision on silicon (140/140 programs, 66 M+ vectors bit-exact); prototype clock raised from 60 to 75 MHz on 9 Dec, about 17 % more performance; core-to-core calls in 1.35 µs; hardware SHA-3 up to 129 MB/s from Linux; post-quantum lattice instructions on silicon: ML-KEM-1024 decapsulation 153.4 → 9.35 ms in four days (16×). | Validated on FPGA | [View](/projects/rv128imac/) |
| **Core fabric (ring)** | Cores and accelerators call each other directly | 17-station ring on silicon at full load: ~9 M messages per run, 0 errors; software sets service priority at run time, critical job 36 % sooner; since 2 Dec 1.9× the traffic, with a guaranteed share set by software the critical job is still 17 to 20 % faster | Validated on FPGA (17 stations) | [View](/projects/rv128imac/#priority) |
| **NOC_512** | Self-healing 512-bit AXI4 network on chip | Self-repairing 512-bit AXI4 network on chip with packet and stream planes. Never hang proven on silicon (9 Dec): 36 of 36 hung-slave cases fenced off in about 1 ms, no master left waiting. One hour with every protection on: ≈ 289 billion AXI4 bursts, 0 errors, 405,476 node kills healed in 150–157 clocks. Router control formally proven. | Validated on FPGA (2 × 2) | [View](/projects/noc-512/) |
| **P4 Networking Engine** | Reprogrammable P4 packet-processing engine for satellites and constellations: routing, security and priorities changed by software upload | Full-system simulation; every packet and statistic compared with an exact reference model | In development; silicon validation next | [View](/projects/programmable-networking/) |
| **ETH_1T6** | 1.6 Tb/s Ethernet: MAC, PCS, FEC, lane alignment | 1.6 Tb/s Ethernet core: MAC, PCS, Reed–Solomon FEC and IEEE 1588 precision time in one design for 200G to 1.6T ports. On silicon in our lab: 312.8 billion frames per hour with zero bad frames, one-step transparent clock and grandmaster Sync at line rate, time of day locked to a 15 fs hardware clock to the last bit; full 1.6 Tb/s width verified in simulation. | Validated on FPGA (scaled + 16-lane structure) | [View](/projects/eth-1t6/) |
| **DDRC_72** | DDR4 and DDR5 memory controller, up to 128 GiB, self-healing rad-hard build | One DDR4 and DDR5 memory controller, up to 128 GiB (64 + 8 ECC bits), COTS and rad-hard builds from one source. v0.8.2 released 10 Dec: 18× fewer reads to clean up a particle strike, every injected fault repaired, full regression with 0 JEDEC timing violations; 139 MHz in FPGA synthesis on 59 % of the device. | Simulation and FPGA synthesis; v0.8.2 released | [View](/projects/ddrc-72/) |
| **PCIE_G5** | PCI Express Gen4/Gen5 core, COTS and radiation-tolerant variants from one source; whole stack written from scratch | Own PCI Express Gen4/Gen5 core in a COTS and a radiation-tolerant variant from one source. Thirteen days after the first line: 2802.2 MB/s on silicon at 16 GT/s on four lanes, small packets +47 % in two days, 253.3 billion words checked in ten minutes with none wrong. Designed for Gen4 and Gen5; compliance testing planned. | Validated on FPGA | [View](/projects/pcie-g5/) |
| **PQ_LSL** | Post-quantum security node: keeps the chip's keys hidden, checks every step and repairs radiation upsets in one structure (ML-KEM-1024, ML-DSA-87, SLH-DSA) | Post-quantum security node: keeps the chip's keys hidden, checks every step and repairs radiation upsets in one structure. v0.17.4 on silicon at 250 MHz: protected ML-KEM-1024 decapsulation in 2.86 ms, 35/35 NIST ACVP vectors matched, 1.57 M injected faults repaired in one hour, none missed. Patent analysis in progress. | On silicon (FPGA prototype) | [View](/projects/pq-lsl/) |
| **NPU + AOCS accelerator** | Onboard AI and attitude control | 0.333 ms per image; MPC 70 × 70 bit-identical from simulation to silicon | Validated on FPGA | [View](/projects/onboard-ai/) |
| **RF front-end + ADC chain** | Software-defined radio and high-resolution ADC | DDC/DUC bit-exact in six domains; ~16.4–18.9 effective bits | Validated on FPGA | [View](/projects/rf/) |
| **SerDes, 25G/40G Ethernet, PTP** | High-speed links | 103 Gb/s link, 0 errors in 1 h; 40GbE against a commercial NIC | Validated on FPGA | [View](/projects/high-speed-links/) |
| **Own eFPGA fabric** | The A1's reconfigurable logic | Runs inside an FPGA; 130 nm layout passes IHP's tape-out precheck | Validated on FPGA · GDS ready | [View](/projects/efpga-fabric/) |

## What an IP core is

Chips are not designed from a blank page each time. They are assembled from
**IP cores**: self-contained, reusable hardware blocks, each doing one job,
such as an Ethernet port or a processor. Hercoss builds and maintains its own
family, so the Exxo A1 is assembled from blocks the company fully understands
and controls.

## The catalogue

Filter by category. Each core shows its status and the role it plays in the
Exxo A1. "Validated on FPGA" means it has passed on real hardware; "In the IP
family" means it is part of the library and planned for the chip.

{{< cores >}}

## From IP core to chip

In the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/), these cores become
**47 of the chip's 67 hard peripheral controllers**: 10 SpaceWire, 5
MIL-STD-1553, 10 CAN, 5 UART, 5 I²C, 5 I³C, 5 SPI and 2 SD, all built from
IP already validated on FPGA. The [RV128IMAC](/projects/rv128imac/) becomes the chip's sixteen
processors, linked by their own core fabric; the SerDes, PCS, MAC and PTP
cores and [ETH_1T6](/projects/eth-1t6/) are its Ethernet up to 1.6 Tb/s;
[NOC_512](/projects/noc-512/) is the self-healing network that connects them
all; [DDRC_72](/projects/ddrc-72/) is its self-healing memory controller for DDR4 and DDR5, feature-complete and validated in simulation, with silicon validation next; and [PCIE_G5](/projects/pcie-g5/), the newest member, started on 27 November 2026, becomes its three PCIe Gen5 x16 ports.

Every core is now being reviewed for chip readiness, with a common register
convention and full AXI4 interfaces, and with flight features such as
post-quantum key zeroisation.

## How a core is validated

1. **Simulation against reference models.** A layered regression runs each
   core next to software models written in Python and compares every result
   automatically. Processors are checked instruction by instruction.
2. **Synthesis and timing** on the target FPGA.
3. **Real hardware.** The core is built into an FPGA in our lab and the same
   checks run on the board, each reporting its own pass or fail. Where a
   standard exists, the core is also tested against commercial equipment,
   such as the 40G Ethernet MAC against a commercial network card.

"Validated on FPGA" on this site means the third step passed.

{{< detalle "Did hardware testing find bugs that simulation missed?" >}}
Yes, and that is the point of doing it. Examples: a synthesis-tool behaviour
that silently changed a lookup table on the FPGA, a lane that occasionally
failed to lock after a transceiver reset, and a reset during a memory
transfer that could hang the board. Each one now has a test that catches it.
{{< /detalle >}}

## Source code

The source code is available to partners and customers on request:
[adrian@hercoss.com](mailto:adrian@hercoss.com).
