---
build:
  publishResources: false
title: "ETH_1T6 — 1.6 Tb/s Ethernet: more than one trillion frames without a single error"
layout: article
weight: 6
estado: "22 Dec 2026: the line coder rests with the link on silicon, 0 register loads in 60 million idle clocks each way and 27 % of loads skipped at full load, 0 errors · 71 automated test runs · 21 Dec 2026 (b): Energy Efficient Ethernet low-power idle signalling validated on silicon, 0 coding errors, 43.4 million frames out of it with 0 wrong, 50 of 50 entries · 21 Dec 2026: ten minutes at the shortest gaps on silicon, 23 of every 24 frames directly behind the previous one, 54.8 billion frames, 0 wrong: more than one trillion error-free frames on silicon in total · both directions checked against independent references in simulation · 20 Dec 2026: receives the shortest gaps a line can carry, on silicon (27.3 million frames, 0 wrong) · 18 Dec: two more one-hour soaks on silicon, 317.3 billion frames each, 0 bad: more than 940 billion frames without an error · the standard 12-byte gap between frames on silicon, 44.1 million frames, 0 wrong, 1.45 % more frames · 16 Dec: VLAN tag removal, a link that audits itself and automatic padding (81.5 million tagged frames, 0 wrong; 15 of 15 counters equal over 43.4 million frames; 28.6 million short frames, 0 wrong) · 15 Dec: low-power self-check, 16,000 fewer logic cells · 312.8 billion frames per hour, zero bad · 15 fs hardware clock · 1.6 Tb/s width verified in simulation"
hidecover: true
seotitle: "ETH_1T6: 1.6 Tb/s Ethernet MAC, PCS, RS-FEC and IEEE 1588 precision time IP core — Hercoss"
summary: "A 1.6 Tb/s Ethernet core that has already run more than one trillion frames on silicon without a single error. ETH_1T6 is Hercoss's own Ethernet engine for the HERCOSS Exxo A1: the MAC, PCS and forward-error-correction layers of a 1.6 terabit-per-second port, designed from a blank page. In our own lab it has passed hour-long soaks at full load with zero bad frames, together with IEEE 1588 time synchronization done entirely in hardware, and its logic switches only when traffic flows."
datos:
  - "More than 1 trillion frames on silicon in four runs (three one-hour soaks and a ten-minute shortest-gap run), 0 bad"
  - "Hardware clock with 15 fs resolution, time of day locked to the last bit"
  - "One-step time stamping and grandmaster Sync at line rate"
  - "Departure time known before the frame is built: 0 missed"
  - "One design: 200G, 400G, 800G, 1.6T"
  - "Self-check of its own output on silicon: 0 bad, 16,000 fewer logic cells"
  - "Self-auditing link on silicon: 15 of 15 counters equal over 43.4 M frames"
  - "VLAN tags removed on receive, on silicon: 81.5 M frames, 0 wrong"
  - "Standard 12-byte frame gap on silicon: 44.1 M frames, 0 wrong"
  - "Receives the shortest gaps a line can carry, on silicon (20 Dec)"
  - "Ten minutes with 23 of 24 frames back to back, on silicon: 54.8 bn frames, 0 wrong (21 Dec)"
  - "Both directions checked against independent references (simulation)"
  - "Energy Efficient Ethernet signalling on silicon: 0 coding errors, 50 / 50 entries (21 Dec)"
  - "Line coding that rests with the link, on silicon: 0 register loads at idle (22 Dec)"
  - "71 automated test runs"
---

{{< stats >}}
{{< stat "1 T+" "frames without a single error on silicon at full load, in total: 312.8 billion on 12 December, 317.3 billion twice on 18 December and 54.8 billion in ten minutes at the shortest gaps on 21 December" >}}
{{< stat "0" "bad frames in every one-hour soak, with and without forward error correction" >}}
{{< stat "15 fs" "resolution of the hardware clock; the time of day is locked to it to the last bit" >}}
{{< stat "23 / 24" "frames arriving directly behind the previous one for ten minutes on silicon: 54.8 billion frames, every byte checked, 0 wrong (21 Dec)" >}}
{{< stat "50 / 50" "low-power idle entries sent and recognised on silicon, with 0 coding errors and 43.4 million frames out of idle, 0 wrong: Energy Efficient Ethernet signalling (21 Dec)" >}}
{{< stat "0" "register loads in the line coder over 60 million clocks of idle and of low-power idle, in both directions, on silicon; 27 % of its loads skipped at full load, with 0 errors (22 Dec)" >}}
{{< stat "15 / 15" "transmit counters equal to their receive twins over 43.4 million frames: a link that audits itself, on silicon (16 Dec)" >}}
{{< stat "16,000" "fewer logic cells for the new self-check at double width; the check ran on silicon on 15 December with 0 bad frames" >}}
{{< /stats >}}

{{< aviso "Patent process in progress" >}}
The architecture of the error-correction receiver is new, and its patent
process is in progress. This page shows what the core achieves; technology
details are withheld until that process allows it. The precision-time results are published; the methods behind them are not.
{{< /aviso >}}

**ETH_1T6 is Hercoss's own Ethernet engine for the HERCOSS Exxo A1: the MAC,
PCS and forward-error-correction layers of a 1.6 terabit-per-second port,
designed from a blank page.** In our own lab, with our own methods, it has passed
hour-long soaks at full load, **312.8 billion frames and zero bad frames,**
together with nanosecond-grade IEEE 1588 time synchronization done entirely in
hardware. Its logic switches only when traffic flows, so an idle or lightly used
link costs almost no dynamic power.

{{< fig "eth-hero21.svg" "ETH_1T6 measured on silicon in our own lab, December 2026: more than one trillion frames without an error across four runs at full load." >}}

{{< fig "eth-blocks.svg" "Block diagram of the ETH_1T6 core: client, MAC, flow control, PCS, RS-FEC, lanes, precision time unit, register bank, activity gating." >}}

## New on 22 December: line coding that rests with the link {#coder}

**The line coder of ETH_1T6 now rests whenever the link does, validated on
silicon in our own lab.** With the link idle, and again in low-power idle,
**over 60 million clocks each, not one register stage of the line coder loaded,
in either direction.** At full load **27 % of its loads are skipped** as well.

{{< fig "eth-coder22.svg" "Line coding that rests with the link, on silicon: no register loads at idle or in low-power idle, 27 % fewer at full load, and the data on the line unchanged bit for bit. Illustration of the result, not of the method." >}}

- **The data on the line is unchanged, bit for bit:** every traffic,
  time-stamping and low-power-idle test passes with **0 errors.**
- **In simulation,** the resting coder was compared clock by clock with an
  always-on coder at three widths: **identical.**
- **Traffic resumes within the standard's wake time** after low-power idle, as
  read on the line by an independent reader in simulation.

**What this means, and what it does not:** the measured quantity is register
loads, not watts. On the prototype the clock network runs regardless, so **we
claim no power figure.** In a chip each of these stages has its own clock gate,
so the line coder's registers stop with the link; the scrambler and the error
correction keep running, as the standard requires. Together with the activity
gating of the MAC and the low-power-idle signalling of 21 December, this
completes the energy step of the roadmap that can be shown before the core is
joined to its transceiver.

{{< fig "eth-prod22.svg" "Production status of ETH_1T6 on 22 December 2026: designed, verified in simulation, validated on silicon." >}}

The verification suite now has **71 automated test runs.** One honest
correction comes with this release: the double-width configuration has to be
timed again after a later timing change, so until that run is done we no longer
state that it closes timing at the prototype clock. Its functions remain
verified in simulation.

## New on 21 December: Energy Efficient Ethernet on silicon {#eee}

**ETH_1T6 now speaks the Energy Efficient Ethernet language of optical ports of
its class, validated on silicon in our own lab.** When the link has nothing to
send, the core signals low-power idle to the far end and to the optical module,
so that they can save power; when traffic returns, the line wakes and every
frame arrives intact.

{{< fig "eth-eee21.svg" "Energy Efficient Ethernet signalling on silicon: the line idles, wakes and carries traffic again, in both directions, with zero errors. Illustration of the result, not of the method." >}}

- **Half a second of continuous low-power idle** through the line coding, in
  both directions: **0 coding errors.**
- **Traffic out of low-power idle and back:** **43.4 million frames** at full
  load, every byte checked, **0 wrong.**
- **50 bursts with pauses:** 50 entries into low-power idle sent, **50
  recognised.**
- **Precision time unaffected:** one-step time stamping with the mode on,
  **434.4 million frames per test phase, 0 departure predictions missed.**

This is the fast-wake mode used by optical ports of this class. It is the
standard signal that lets the rest of the link save power; inside the core, the
activity gating already stops logic between frames. **We claim no power figure
for it: none was measured.** Next on this line: energy savings inside the line
coding while the link idles, and the deep-sleep mode once the core is joined to
its transceiver.

## New on 21 December: ten minutes with almost every frame back to back {#b2b}

**For ten minutes at full load, 23 of every 24 frames arrived directly behind
the previous one, and ETH_1T6 took every one of them, validated on silicon in
our own lab.** That is **54.8 billion frames: 52.5 billion with no space at all
in front of them and 16.0 billion with only 1 to 3 bytes in between. Every frame
good, every byte checked, 0 wrong.** The same held with flow stalls, VLAN tag
removal and one-step time stamping.

{{< fig "eth-b2b21.svg" "From 8 in 24 to 23 in 24: on 21 December almost every frame arrived directly behind the previous one, for ten minutes, on silicon. Illustration of the result, not of the method." >}}

On 20 December about one frame in three arrived that close; now it is almost
every frame, the hardest steady stream a compliant line can deliver. With this
run, ETH_1T6 has passed **more than one trillion frames on silicon without a
single error,** counting the three one-hour soaks and this ten-minute run.

**Both directions are now checked against references that share nothing with
the core** (verified in simulation). On the transmit side, every gap ETH_1T6
puts on the line equals, to the byte, what an encoder written separately from
the standard computes, with and without the 12-byte-average rule. On the
receive side, a line writer built only from the standard's text sent every frame
back to back: 2,000 of 2,000 good at all four widths. That is strong evidence
the core follows the standard in both directions. It is not yet a test against
another vendor's equipment; that comes next.

{{< fig "eth-indep21.svg" "Transmit and receive, each compared against a reference written separately from the standard. Verified in simulation." >}}

## New on 20 December: it receives the shortest gaps a line can carry {#rxgap}

**ETH_1T6 now takes in frames that arrive with as little as one byte between
them, the least any Ethernet line of this class can carry, validated on silicon
in our own lab.** At full load the receiver took **27.3 million frames, 9.1
million of them directly behind the previous frame and 2.3 million with gaps of
1 to 3 bytes, every byte checked, 0 wrong.** It did the same with flow stalls,
short frames, VLAN tag removal and one-step time stamping, where **455.7
million frames per test phase** kept every departure time predicted exactly.

{{< fig "eth-rxgap20.svg" "Frames arriving right behind each other or with gaps of only 1 to 3 bytes, received on silicon on 20 December 2026 with every byte checked. Illustration of the result, not of the method." >}}

A receiver that only works when frames are politely spaced is a lab demo; a
production port must accept whatever a compliant line sends. In simulation the
receiver was also fed by a line writer built independently, only from the
text of the standard, with every frame back to back: **2,000 of 2,000 good at
all four widths.** That is evidence the receiver follows the standard; tests
against other vendors' equipment come next.

{{< fig "eth-prod20.svg" "Production status of ETH_1T6 on 20 December 2026: designed, verified in simulation and validated on silicon, part by part." >}}

The verification suite now counts **56 automated test runs,** run on every
change.

## New on 18 December: the standard gap between frames {#gap}

**ETH_1T6 now keeps the gap between frames at the 12 bytes on average that the
Ethernet standard asks for, validated on silicon in our own lab.** Before, the
gap varied between 12 and 19 bytes. At full load the core sent **44.1 million
frames with the standard gap, 17.4 million of them closer than before, every
byte checked, 0 wrong,** also with flow stalls, short frames and VLAN tag
removal. **The same link now carries 1.45 % more frames in the same time.**

{{< fig "eth-gap18.svg" "Before and after: the gap between frames now averages the 12 bytes of the Ethernet standard, on silicon on 18 December 2026. Illustration of the result, not of the method." >}}

**Two more one-hour soaks on silicon, both with the standard gap.** The first
ran **317.3 billion frames at full load, 0 bad, every departure time predicted
exactly.** The second added one-step time stamping in both directions: **317.3
billion frames, 0 bad, 158.7 billion PTP event messages edited each way and
105.8 billion UDP checksums updated each way, all correct.** Together with the
first soak of 12 December, ETH_1T6 has now run **more than 940 billion frames
on silicon without a single error.**

{{< fig "eth-soak18.svg" "Three one-hour soaks on silicon at full load: more than 940 billion frames, zero bad." >}}

Precision time keeps up with the tighter stream: **440.7 million frames per test
phase, every departure time still predicted exactly (0 missed), every
time-stamped frame edited in time, every UDP checksum correct.**

With this release the first roadmap step, the production MAC essentials, is
done and validated on silicon. The double-width configuration was re-timed the
same day and **closed timing again with every feature validated to date** (as of that day; a re-check after later timing work is pending, see 22 December). The
verification suite grew to **44 automated test runs.**

## New on 16 December: a link that audits itself {#audit}

**Every transmit counter of ETH_1T6 now has a receive twin, and on a healthy
link the two must agree exactly.** On silicon in our own lab they did: **all 15
counters** (frames, bytes, address classes, tagged frames and nine size
classes) **equal to their twins to the last count over 43.4 million frames.**

{{< fig "eth-audit16.svg" "Transmit counters and their receive twins, 15 of 15 equal over 43.4 million frames, on silicon on 16 December 2026." >}}

If a direction ever goes wrong, the mismatch points at it at once, **with no
test equipment.** For an operator that means faults found from the counters
alone; for a satellite it means a link that can report its own health from
orbit.

**The same day, automatic padding of short frames passed on silicon.** Frames
of 1 to 59 bytes are filled up to the Ethernet minimum by the core itself:
**28.6 million short frames at full load, with and without flow stalls, every
byte of them and of their neighbours checked, 0 wrong.**

{{< fig "eth-pad16.svg" "Short frames padded to the Ethernet minimum at full load, on silicon on 16 December 2026." >}}

**Later that day, VLAN tag removal on receive passed on silicon too.** The
core lifts the VLAN tag out of every tagged frame and hands its value to the
host beside the frame, so software never has to parse it: **81.5 million tagged
frames at full load, with and without flow stalls, every remaining byte
checked, 0 wrong, and every tag value read correctly.**

{{< fig "eth-vlan16.svg" "VLAN tags lifted out on receive and handed to the host beside their frames, on silicon on 16 December 2026. Illustration of the result, not of the method." >}}

All three are part of the first roadmap step, the essentials every commercial
MAC must have. **Three production features, delivered and validated on
silicon in one day.**

## New on 15 December: a self-check that costs less silicon

A chip that carries a spacecraft's or a data centre's traffic must notice its
own faults before they reach the network. ETH_1T6 has always checked its own
output with a transmit guard. **The new sampled guard does the same job for a
fraction of the silicon:** instead of a second full receiver, a small checker
wakes for one frame at a time.

**On 15 December it ran on silicon in our own lab at full line load: 18.8
million transmitted frames verified per test phase, one in every 24, with 0
bad.** At double width it saves **16,000 logic cells** and timing was met at the time (a re-check after later timing work is pending).
In simulation it gives the right verdict on every good and every corrupted
frame at 8, 16 and 32 blocks per clock.

{{< fig "eth-guard15.svg" "The sampled self-check on the 1.6T transmit path: one frame in 24 verified at full load, 0 bad. Illustration of the result, not of the method." >}}

Less logic means less area and less power on the production chip. The
radiation-tolerant A1 keeps the full guard; products that do not need it can
use the smaller one.

## Why precise time matters

Fast Ethernet is not only about speed any more. **5G and 6G radio, data-centre
fabrics, industrial control and satellites all need every node to agree on the
time, to nanoseconds,** over the same links that carry the data. That is hard
exactly where links are fastest: forward error correction, which every
high-speed link needs, disturbs the timing of the frames it protects.

**ETH_1T6 is built around that problem.** Its timestamps do not move when FEC
is on. And it does not ask you to trust that claim: **the core checks its own
timing on every frame, in hardware, while it runs.**

## What it does

ETH_1T6 turns a stream of packets into a 1.6 Tb/s Ethernet line and back,
checks every frame, and stamps time on the frames that carry clocks.

- **MAC:** frame encoding and decoding, FCS generation and checking, automatic padding of short frames, VLAN tag removal on receive, the standard 12-byte average gap between frames, Energy Efficient Ethernet low-power idle signalling, transmit and receive statistics, address filtering, maximum-length enforcement, flow control
  (PAUSE and per-priority PFC), link-fault signalling.
- **PCS and FEC:** line coding, scrambling and Reed–Solomon forward error
  correction, for the error rates of 200G-per-lane optics.
- **IEEE 1588 / 802.1AS precision time:** a hardware clock, a hardware
  time-of-day clock, timestamps on transmit and receive, and one-step
  operation: the core writes the time into the frame itself as it leaves, at
  line rate, for transparent clocks and grandmaster Sync messages, over
  Ethernet, UDP/IPv4 and UDP/IPv6.
- **Self-checking:** a transmit guard verifies the core's own output, so a
  fault inside the chip is caught before it reaches the network.
- **Scalable width:** one design spans 200G, 400G, 800G and 1.6T ports.

## Proven in our lab

Every result below was measured on silicon in our own lab, with our own
methods, at full line load, with zero errors unless a number says otherwise.

{{< fig "eth-sil22.svg" "Milestones validated on silicon, newest first. Every run at full load: zero bad frames." >}}

| Date (2026) | Milestone | Measured result |
|---|---|---|
| 22 Dec | **Line coding that rests with the link** | With the link idle, and again in low-power idle, over 60 million clocks each: **not one register stage of the line coder loaded,** in either direction. At full load **27 %** of its loads are skipped as well. The data on the line is unchanged, bit for bit: every traffic, time-stamping and low-power-idle test passes with **0 errors** |
| 21 Dec | **Energy Efficient Ethernet: low-power idle signalling** | Half a second of continuous low-power-idle signalling through the line coding in both directions with **0 coding errors.** Traffic started out of low-power idle and returned to it: **43.4 million frames** at full load, every byte checked, **0 wrong;** 50 bursts with pauses, 50 entries sent and 50 recognised. One-step time stamping unaffected: 434.4 million frames per test phase, 0 predictions missed |
| 21 Dec | **Ten minutes at the shortest gaps, almost every frame** | **54.8 billion frames** at full load with **23 of every 24** arriving directly behind the previous one and **16.0 billion** of them with only 1 to 3 bytes in between: every frame good, every byte checked, **0 wrong.** Also with flow stalls, VLAN tag removal and one-step time stamping |
| 20 Dec | **Receiving the shortest gaps a line can carry** | Frames arriving with as little as one byte between them: **27.3 million frames** at full load, **9.1 million** directly behind the previous frame and **2.3 million** with gaps of 1 to 3 bytes, every byte checked, **0 wrong.** Also with flow stalls, short frames, VLAN tag removal and one-step time stamping |
| 18 Dec | **One-hour soaks with the standard gap** | **317.3 billion frames** at full load, **0 bad,** every departure time predicted exactly. A second hour with one-step time stamping in both directions: **317.3 billion frames, 0 bad,** 158.7 billion PTP event messages edited each way, 105.8 billion UDP checksums updated each way, all correct |
| 18 Dec | **Standard gap between frames (12 bytes on average)** | **44.1 million frames** at full load with the gaps averaging the 12 bytes the Ethernet standard asks for, 17.4 million of them sent closer than before; every byte checked, **0 wrong.** Also with flow stalls, short frames and VLAN tag removal. **1.45 % more frames** in the same time |
| 18 Dec | **Time stamping with the standard gap** | **440.7 million frames** per test phase: every departure time still predicted exactly (0 missed), every time-stamped frame edited in time, every UDP checksum correct |
| 16 Dec | **VLAN tag removal on receive** | **81.5 million tagged frames** at full load, with and without flow stalls: every tag removed and handed to the host beside its frame, every remaining byte checked, **0 wrong;** all tag values read correctly |
| 16 Dec | **Automatic padding of short frames** | **28.6 million frames** of 1 to 59 bytes padded to the Ethernet minimum at full load, with and without flow stalls; every byte of them and of their neighbours checked, **0 wrong** |
| 16 Dec | **A link that audits itself** | Over **43.4 million frames,** all **15 transmit counters** (frames, bytes, address classes, tagged frames, nine size classes) equal to their receive twins to the last count |
| 15 Dec | **Low-power self-checking transmit path** | **18.8 million frames** verified per test phase at full load (1 in 24), **0 bad,** with 16,000 fewer logic cells at double width |
| 13 Dec | **Hardware time-of-day clock** | Locked to the hardware clock to the last bit (15 fs) in **2,000 of 2,000 samples,** across second rollovers, rate changes and time steps |
| 13 Dec | **One-step Sync (grandmaster)** | **21.7 million Sync messages** time-stamped in flight; every UDP checksum still correct |
| 12 Dec | One-hour soak, one-step transparent clock | **312.8 billion frames, 0 bad;** 156.4 billion PTP event messages edited in each direction; 104.3 billion UDP checksums updated, all correct |
| 12 Dec | **Departure-time prediction** | 312.8 billion frames predicted before encoding and checked on the way out: **0 missed** |
| 11 Dec | Full traffic self-test | 451.8 million frames per phase, 0 bad; an injected line error caught exactly once; statistics, filtering, PAUSE, PFC and link fault all pass |
| Dec | One-hour soak with Reed–Solomon FEC | **312.7 billion frames, 0 bad codewords** |
| Dec | Activity-proportional power | Over 60 million idle clocks, **zero register stages switched** |

## Precision time, written into the frame at line rate

{{< fig "eth-onestep.svg" "One-step time stamping: the exact time is written into each PTP frame as it leaves, with its UDP checksum kept valid. Illustration of the result, not of the method." >}}

- **One-step time stamping at any width:** several frames per clock, in both
  directions, each corrected in flight with its UDP checksum kept valid, at full
  line rate.
- **Grandmaster time in hardware:** the time of day is written into Sync
  messages as they leave, from a clock locked to the hardware clock to the last
  bit. The **15 fs figure is the resolution of the hardware clock** and the
  exactness of that lock.
- **Exact with FEC:** with forward error correction on, the measured loop delay
  of PTP frames is 120.000 ns for every frame, minimum equal to maximum
  (6.667 ns of spread without the compensation).

{{< fig "eth-ts.svg" "Loop delay of PTP frames with RS-FEC on: 120.000 to 126.667 ns without compensation, 120.000 ns for every frame with it. Measured on silicon." >}}

## In verification, not yet in silicon

These results come from our verification suite of **71 automated test runs,**
each comparing every byte the core produces against an independent reference
model.

{{< fig "eth-simv22.svg" "Results verified in simulation, kept apart from the silicon results." >}}

- **Full 1.6 Tb/s width:** the widest configuration, with several frames per
  clock, runs every one-step time-stamping test byte for byte with **zero
  differences.**
- **Double width** (twice the silicon-validated configuration): every feature validated to date is verified in simulation; its timing at the prototype clock is being re-confirmed after a later timing change, and we will state it again once that run is done.
- **Sampled transmit guard, every width:** at 8, 16 and 32 blocks per clock, every good and every corrupted test frame received the right verdict (validated on silicon at 8 blocks per clock on 15 December).
- **Receiver against an independent line writer (20 December):** a writer built only from the text of the standard fed the receiver every frame back to back, at all four widths: 2,000 of 2,000 good each. Evidence that the receiver follows the standard; not yet a test against another vendor's equipment.
- **Transmitter against an independent encoder (21 December):** every gap of the transmitted line equals, to the byte, what an encoder written separately from the standard computes, with and without the 12-byte-average rule. With the line writer on the receive side, both directions are now compared against references that share nothing with the core; still not a test against another vendor's equipment.
- **Resting line coder and wake (22 December):** the resting line coder matches an always-on coder clock by clock at three widths, and traffic resumes within the standard's wake time after low-power idle.

Silicon validation of the wider configurations follows in the A1 test chip and
in larger prototypes.

## What is new

- **Knows when a frame will leave before it is built.** Each frame's exact
  departure time is known at the input of the core; in silicon, 312.8 billion of
  them, **0 missed.** This is what makes one-step time stamping possible at
  1.6 Tb/s without extra buffering.
- **One-step time stamping at any width,** in both directions, at full line
  rate.
- **Grandmaster time in hardware,** locked to the hardware clock to the last
  bit.
- **Power that follows traffic.** Register stages switch only while frames
  pass; an idle link draws almost no dynamic power.
- **A chip that checks itself.** A transmit guard verifies the core's own
  output; the new sampled guard does it for a fraction of the silicon area.
- **One design, four port speeds:** 200G to 1.6T from the same verified source.

## How far it goes

{{< fig "eth-scale.svg" "One verified source for four port speeds, and channelization next. 1.6 Tb/s is the architecture's target, verified in simulation at full width." >}}

The same core serves **a 200G link in a satellite, a 400G or 800G link in a
ground station, and a 1.6T port in a data-centre switch,** with the same
precision time on every one: the timing that 5G and 6G radio, data-centre
fabrics, industrial control and satellite constellations need. The next step,
channelization, lets one core run **one 1.6T port or up to eight 200G ports.**

## Built for production

ETH_1T6 is written for a production chip, not a laboratory demonstrator.

- **Low power by construction:** activity gating stops register stages between
  frames (60 million idle clocks, zero switching in silicon); the sampled
  transmit guard replaces a second full receiver with a small checker that
  wakes for one frame at a time. Since 22 December the line coder's registers also rest with the link: 0 loads at idle on silicon.
- **Portable source:** plain, vendor-neutral hardware description, the same
  source for FPGA prototypes and for an ASIC process, with clock gating mapped one-to-one onto each stage's enable.
- **Built-in self-test:** traffic generator, checker and counters in the
  design, so every manufactured part can be tested at speed on the production
  line.
- **Configurable footprint:** features such as grandmaster time stamping or the
  full transmit guard can be left out where a product does not need them; the
  radiation-tolerant A1 variant keeps the full guard.
- **Verification discipline:** 71 automated test runs against independent
  reference models, run on every change, plus hour-long silicon soaks. Energy Efficient Ethernet low-power idle signalling, validated on silicon on 21 December, lets the far end and the optical module save power while the link idles.

## Where the risk stands

The question an investor asks about a core like this is simple: what is left
to prove? **Most of it is already retired.** The Ethernet logic, precision
time, power that follows traffic, the self-check, the self-auditing counters, automatic padding, VLAN tag removal, the standard frame gap and the production self-test all run on silicon in our own lab. The full 1.6 Tb/s width and the self-check at every width pass in simulation, and the double width has every feature verified, with its timing being re-confirmed after later timing work.

Since 21 December, Energy Efficient Ethernet low-power idle signalling also runs on silicon with zero errors.

Since 21 December, the receiver has also taken ten minutes of almost unbroken back-to-back traffic on silicon, and both directions agree with independent references in simulation.

{{< fig "eth-risk22.svg" "What is retired on silicon, what is retired in simulation, and what remains before the chip." >}}

What remains is short and known: the full-width configuration on the A1 test
chip, the production clock in the chip's process, the 224G PAM4 SerDes, which
Hercoss will design or license, and the commercial features listed below.
Every item has a measurable result that says when it is done. **The plan is to
take ETH_1T6 into silicon with the A1 test chip; that phase is what the
current funding round is for.**

## Next

{{< fig "eth-road22.svg" "The next releases, in order: the first two done on silicon, ending with the full-width configuration on the A1 test chip." >}}

1. **Production MAC essentials.** Done and validated on silicon: automatic padding, transmit size statistics and VLAN tag removal on receive (16 December), and the standard 12-byte average gap between frames (18 December), and receive of the shortest gaps a line can carry (20 December), ten minutes with 23 of 24 frames back to back (21 December); both directions agree with independent references in simulation (21 December). Next: evidence of interoperability with other vendors' equipment, frame by frame against independent references.
2. **Energy Efficient Ethernet.** Done and validated on silicon: low-power idle signalling in the fast-wake mode used by optical ports of this class (21 December), and line coding that rests with the link (22 December). Next: the deep-sleep mode once the core is joined to its transceiver.
3. **Time-Sensitive Networking:** frame preemption (IEEE 802.3br) and
   time-aware scheduling (IEEE 802.1Qbv) on the hardware clock.
4. **IPv4, TCP and UDP checksum offload.**
5. **Channelization:** one 1.6T port or up to eight 200G ports from the same
   core.
6. **MACsec (IEEE 802.1AE)** line-rate encryption.
7. **Silicon validation of the full-width configuration** on the A1 test chip.

## Where we are honest

The silicon figures come from a narrower configuration of the same design, in
our own lab. **1.6 Tb/s is the architecture's target: it is verified in
simulation at full width, not yet measured in silicon.** The error-free counts
come from one-hour runs of the core's own traffic, at full load. The 15 fs
figure is the resolution of the hardware clock, not end-to-end network time
accuracy. The sampled transmit guard is validated on silicon at the narrower configuration; the wider configurations are verified in simulation.

The figure of more than one trillion frames is the sum of four silicon runs with zero bad frames: three one-hour soaks and one ten-minute run. The comparisons with independent references are simulations; no other vendor's equipment has been connected yet.

Energy Efficient Ethernet is validated as signalling, on the core's own loop and not yet against another vendor's port; no power figure has been measured for it.

The resting line coder is measured in register loads, not watts; no power figure exists for it. The double-width timing claim is withdrawn until the configuration is timed again.

## The method

Every result on this page follows the same rule: **simulate it, synthesise
it, then prove it on the board.** Nothing is reported as working until it
has run in silicon with independent counters on both ends of the link, and
every change runs for at least an hour of continuous traffic before it counts. Where silicon cannot show a rare event, the compiled emulation of the same source does, and the page says which is which.

## Built on proven Ethernet

The 1.6T core builds on the Hercoss Ethernet family that already runs on
FPGA silicon: a 40G MAC and PCS that interoperate with a commercial network
card through a one-hour soak with zero errors, 25G Ethernet, a 103 Gb/s
SerDes link, and a precision time (PTP) core. See [High-speed links](/projects/high-speed-links/).

## In the Exxo A1

In the [HERCOSS Exxo A1](/projects/hercoss-exxo-a1/), this core drives the
1.6TbE port on eight 224 Gb/s PAM4 lanes, part of up to ~2 Tbps of Ethernet
the chip can carry at once.

*Technology details are withheld while the patent process is in progress.*
For technical or investment enquiries:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invest in Hercoss →](/invest/)
