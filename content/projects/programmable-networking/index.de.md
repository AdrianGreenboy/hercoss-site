---
build:
  publishResources: false
title: "Programmierbare Netze im Orbit"
layout: article
weight: 10
estado: "In der Simulation des Gesamtsystems · jedes Paket und jede Statistik gegen ein exaktes Referenzmodell geprüft · nächster Meilenstein: Silizium-Validierung im eigenen Labor"
hidecover: true
seotitle: "Programmierbare Netze im Orbit – HERCOSS Exxo A1 | Hercoss"
summary: "Hercoss baut eine umprogrammierbare P4-Paketverarbeitungs-Engine in seinen europäischen Raumfahrtchip, damit Satelliten und Konstellationen Routing, Sicherheit und Prioritäten per Software-Upload ändern können."
keywords: ["Raumfahrtnetze", "Routing in Satellitenkonstellationen", "P4", "SDN im All", "Inter-Satelliten-Links", "europäischer Raumfahrtchip", "strahlungstolerantes SoC"]
datos:
  - "Im Orbit umprogrammierbar mit P4, per Software-Upload"
  - "Jede Schnittstelle des Chips rein, jede raus"
  - "Ziel: ein Paket pro Takt, Ende zu Ende"
  - "Ziel: Hunderte Gb/s pro Verarbeitungspfad, skalierbar Richtung Tb/s"
  - "Heute Simulation des Gesamtsystems; als Nächstes Silizium-Validierung"
---

{{< stats >}}
{{< stat "1 / Takt" "Paket pro Takt, Ende zu Ende (Entwurfsziel)" >}}
{{< stat "100e Gb/s" "pro Verarbeitungspfad, skalierbar Richtung Terabit (Entwurfsziel)" >}}
{{< stat "Im Orbit" "neue Routing-, Sicherheits- und Prioritätsregeln per Software-Upload, ohne Hardwareänderung" >}}
{{< stat "0" "Laborabkürzungen: die ganze Engine ist für die Serie geschrieben, mit kompletter Software-Werkzeugkette" >}}
{{< /stats >}}

{{< aviso "Stand: Simulation des Gesamtsystems" >}}
Diese Engine läuft heute in der Simulation des Gesamtsystems, in der jedes
ausgegebene Paket und jede Statistik mit einem exakten Referenzmodell verglichen
wird. Auf Silizium lief sie noch nicht: die Silizium-Validierung im eigenen
Labor ist der nächste Meilenstein. Alle Zahlen auf dieser Seite sind
Entwurfsziele, keine Ergebnisse.
{{< /aviso >}}

**Das Netz im Satelliten wird Software.** Eine feste, umprogrammierbare
Paketverarbeitungs-Engine im HERCOSS Exxo A1, damit Satelliten und
Konstellationen per Software-Upload statt neuer Hardware ändern können, wie sie
Daten leiten, schützen und priorisieren.

{{< fig "sdn-hero.de.svg" "Eine Konstellation ist ein Netz: jeder Satellit leitet Verkehr an seine Nachbarn und zum Boden weiter. Mit dem HERCOSS Exxo A1 an Bord wird das Weiterleitungsverhalten Software." >}}

## Warum wir sie bauen

- **Konstellationen sind Netze.** Moderne Konstellationen leiten Daten über
  Laser- und Funkverbindungen von Satellit zu Satellit, bevor sie den Boden
  erreichen. **Jeder Satellit ist ein Router im All.**
- **Missionen ändern sich, Hardware nicht.** Bordnetze sind heute meist fest in
  Hardware oder in Software auf Prozessoren umgesetzt. Feste Hardware passt sich
  nach dem Start nicht an; Software-Routing kostet Leistung und hält mit den
  Datenraten moderner Instrumente und optischer Links nicht Schritt.
- **Leistung ist die härteste Währung im Orbit.** Jedes Watt für das Bewegen von
  Paketen fehlt Instrumenten, Antrieb oder Kommunikation.
- **Souveränität.** Europa braucht eigenes High-End-Netzwerksilizium für seine
  Raumfahrtinfrastruktur: sichere Konnektivitätsprogramme, Erdbeobachtung,
  Navigation und Wissenschaftsmissionen.

## Was sie tut

{{< fig "sdn-chip.de.svg" "Die Engine sitzt in der Mitte des HERCOSS Exxo A1: jede schnelle Schnittstelle des Chips kann Eingang oder Ausgang sein." >}}

- **Im Orbit umprogrammierbar.** Betreiber beschreiben das
  Weiterleitungsverhalten in **P4, der offenen Industriesprache für
  programmierbare Netze.** Unsere Werkzeugkette übersetzt es, und der Satellit
  übernimmt das neue Verhalten per Software-Upload: neue Protokolle, neue
  Routing-Regeln, neue Sicherheitsregeln, keine Hardwareänderung.
- **Verbindet alles auf dem Chip.** Ethernet der Terabit-Klasse, schnelle
  serielle Links, PCIe Gen5, die Post-Quanten-Sicherheits-Engine des Chips, die
  FPGA-Fabric und der Prozessor-Cluster können jeweils Eingang oder Ausgang sein.
  **Die Engine entscheidet, wohin jedes Paket geht.**
- **Voller Netzwerk-Funktionsumfang.** Paketklassifizierung, Routing mit
  Longest-Prefix-Match, Zugriffskontrolle und Filterung, Adressübersetzung,
  Tunnel und Tag-Behandlung, Multicast und Spiegelung, Statistik pro Fluss,
  Verkehrsmessung und -begrenzung, Prioritätswarteschlangen und Shaping sowie
  Lernereignisse an die Steuersoftware.
- **Leitungsrate, Paket für Paket.** Ausgelegt auf ein Paket pro Takt;
  Entwurfsziel Hunderte Gigabit pro Sekunde pro Verarbeitungspfad im
  Prozessknoten des Chips, skalierbar Richtung Terabit.
- **Energie, wo sie gebraucht wird.** Die Engine verbraucht Energie nur für die
  Arbeit, die ein Paket wirklich braucht. Eine neue, im Haus entwickelte
  Spartechnik bedient sich wiederholenden Verkehr, und das ist der größte Teil
  der Satellitendaten. Sie schaltet sich ab, wenn der Verkehr stoppt, und wacht
  sofort auf, wenn er zurückkommt.
- **Optional als Entwurfsprinzip.** Jede Chipvariante kann die Engine enthalten,
  weglassen oder abschalten. Eine Mission, die sie nicht braucht, zahlt keine
  Leistung dafür.
- **Für das All gebaut.** Eine strahlungstolerante Variante ist Teil des Plans,
  wie bei der übrigen HERCOSS-Exxo-A1-Familie (GEO- und interplanetare
  Missionen, 10 Jahre, −55 °C bis +125 °C).

## Programm hochladen, Netz ändern

{{< fig "sdn-upload.de.svg" "Ein P4-Programm geht vom Boden hoch; die Konstellation umgeht einen ausgefallenen Link und lässt kritischen Verkehr zuerst. Darstellung des beabsichtigten Verhaltens." >}}

Dieselben Satelliten, dieselbe Hardware, ein neues Verhalten: ein Link fällt
aus, der Betreiber lädt ein neues Programm hoch, und die Konstellation leitet
um ihn herum, während Telemetrie und Telekommando ihre Priorität behalten.
**Was früher einen neuen Satelliten brauchte, wird ein Software-Release.**

## Was das für Satelliten und Konstellationen bedeutet

| Einsatz | Was er ermöglicht |
|---|---|
| **Routing zwischen Satelliten** | Jeder Satellit leitet Verkehr durch die Konstellation, umgeht einen ausgefallenen Link oder Satelliten und priorisiert kritischen Verkehr: Telemetrie, Telekommando, Notfallkommunikation |
| **Nutzlastdaten** | Instrumentendaten werden an Bord klassifiziert, gefiltert und priorisiert, sodass nur wertvolle Daten den knappen Downlink nutzen |
| **Sichere Links** | Verkehr läuft durch die eigene Post-Quanten-Sicherheits-Engine des Chips, für geschützte Tunnel zwischen Satelliten und zum Boden, ohne externe Krypto-Hardware |
| **Upgrade nach dem Start** | Neue Standards und Kundendienste Jahre nach Missionsbeginn per Programm-Upload |
| **Satelliten für mehrere Kunden** | Ein Satellit bedient mehrere Kunden mit isolierten, begrenzten Verkehrsklassen und exakter Abrechnung pro Kunde |
| **Beobachtbarkeit** | Exakte Zähler pro Fluss und Ereignisberichte geben Betreibern ein Live-Bild des Netzes im Orbit |
| **Bodensegment** | Derselbe Chip bedient Bodenstationen und Gateways, sodass All und Boden ein Netzverhalten teilen |

## Kennzahlen: Entwurfsziele

{{< fig "sdn-targets.de.svg" "Kennzahlen der Engine. Alles Entwurfsziele." >}}

## Warum Hercoss das liefern kann

- **Sie ist Teil einer vollständigen, im Haus entworfenen Chipfamilie:** ein
  Prozessor-Cluster, ein Network-on-Chip, Ethernet der Terabit-Klasse,
  PCIe Gen4/5, ein DDR4-/DDR5-Speichercontroller und Post-Quanten-Sicherheit.
  Siehe den [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/).
- **Mehrere dieser Cores haben die Silizium-Validierung mit eigenen Methoden im
  eigenen Labor bereits bestanden:** das [Network-on-Chip](/de/projects/noc-512/),
  [Ethernet der Terabit-Klasse](/de/projects/eth-1t6/),
  [PCIe Gen4/5](/de/projects/pcie-g5/) und der
  [Post-Quanten-Sicherheits-Core](/de/projects/pq-lsl/), einschließlich
  einstündiger Stresstests mit null Fehlern.
- **Die Engine wurde zusammen mit ihrer kompletten Software-Werkzeugkette
  entworfen:** Compiler, Konfigurations-Laufzeit und ein exaktes Referenzmodell.
  Kunden bekommen eine vollständige Lösung, nicht nur Hardware.

## Stand heute

| Teil | Stand |
|---|---|
| Architektur | **Fertig** |
| Hardwarebeschreibung der ganzen Engine | **Fertig,** für die Serie geschrieben: voller Funktionsumfang, keine Laborabkürzungen |
| Software-Werkzeugkette | Compiler aus P4, Konfigurations-Laufzeit und exaktes Referenzmodell funktionieren; sie verarbeiten bereits ein vollständiges Referenzprogramm aus Router und Firewall |
| Verifikation | Regression der Gesamtsystem-Simulation läuft: jedes ausgegebene Paket und jede Statistik gegen das Referenzmodell |
| Nächster Meilenstein | **Silizium-Validierung im eigenen Labor** |

## Vom Prototyp zur Serie

{{< fig "sdn-road.de.svg" "Sieben Phasen von der ausführbaren Referenz bis zur Tape-out-Reife. Phase 1 fertig, Phase 2 läuft." >}}

| Phase | Ziel | Was „fertig" bedeutet |
|---|---|---|
| 1. Architektur und ausführbare Referenz | Die Engine und ihr exaktes Verhalten definieren | **Fertig** |
| 2. Simulation des Gesamtsystems | Zufallsverkehr, Stress, Rückstau, viele Seeds | Jedes Paket und jede Statistik stimmt mit der Referenz überein (**läuft**) |
| 3. Chip-Integration | Am Network-on-Chip und an jeder Kommunikationsschnittstelle des A1 | Ende-zu-Ende-Verkehr zwischen echten Schnittstellen in der Simulation |
| 4. Silizium-Validierung im eigenen Labor | Die Engine läuft auf Silizium | Selbsttest bestanden und lange Stresstests ohne verlorene oder beschädigte Pakete |
| 5. Härtung für die Serie | Schutz aller internen Speicher gegen Fehler, laufende Selbstprüfung, strahlungstolerante Variante | Fehlereinspeisungskampagnen: jeder Fehler erkannt oder korrigiert |
| 6. Flugfunktionen | Programm-Upgrades ohne Verkehrsunterbrechung, In-Band-Netztelemetrie, Mehrpfad-Terabit, Lastverteilung | Funktionsumfang eines kommerziellen programmierbaren Switches |
| 7. Tape-out-Reife | Formale Verifikation, Sign-off, Dokumentation, Kunden-SDK | Bereit für die Fertigung im HERCOSS Exxo A1 |

**Keine Labordemo: eine Serien-Netzwerk-Engine für Europas
Raumfahrtinfrastruktur.**

Interesse an programmierbaren Netzen für Ihre Mission oder Konstellation?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Investor Hub →](/de/invest/)
