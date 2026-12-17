---
build:
  publishResources: false
title: "Programmierbare Netze im Orbit"
layout: article
weight: 10
estado: "17. Dez. 2026: sechs automatische Verifikationskampagnen · ein Paket pro Takt rein und raus, in der Simulation gemessen · Weiterleitungstabellen live geändert, ohne den Verkehr zu stören · Simulation des Gesamtsystems, noch kein Silizium"
hidecover: true
seotitle: "Programmierbare Netze im Orbit – HERCOSS Exxo A1 | Hercoss"
summary: "Hercoss baut eine umprogrammierbare P4-Paketverarbeitungs-Engine in seinen europäischen Raumfahrtchip, damit Satelliten und Konstellationen Routing, Sicherheit und Prioritäten per Software-Upload ändern können."
keywords: ["Raumfahrtnetze", "Routing in Satellitenkonstellationen", "P4", "SDN im All", "Inter-Satelliten-Links", "europäischer Raumfahrtchip", "strahlungstolerantes SoC"]
datos:
  - "Sechs automatische Verifikationskampagnen, jedes Paket und jeder Zähler geprüft"
  - "1 Paket pro Takt rein und raus, dauerhaft (in der Simulation gemessen)"
  - "Tabellen geändert, während Verkehr fließt (in der Simulation gemessen)"
  - "Ein blockierter Ausgang stoppt die anderen nicht (in der Simulation gemessen)"
  - "Hunderte Gb/s pro Verarbeitungspipe (Designziel)"
---

{{< stats >}}
{{< stat "1 / Takt" "Paket rein und raus, dauerhaft, ohne Pause zwischen den Paketen (in der Simulation gemessen)" >}}
{{< stat "< 200" "Takte vom ersten Bit rein bis zum ersten Bit raus (in der Simulation gemessen)" >}}
{{< stat "6" "automatische Verifikationskampagnen: jedes Ausgangspaket und jeder Zähler mit einem exakten Referenzmodell verglichen" >}}
{{< stat "0" "Pakete verloren an den unberührten Ausgängen, wenn ein Ausgang blockiert ist (in der Simulation gemessen)" >}}
{{< stat "100s Gb/s" "pro Verarbeitungspipe im Fertigungsknoten des Chips, skalierbar Richtung Terabit (Designziel)" >}}
{{< /stats >}}

{{< aviso "Stand: Simulation des Gesamtsystems" >}}
Diese Engine ist in der Simulation des Gesamtsystems verifiziert, wo jedes
Ausgangspaket und jede Statistik mit einem exakten Referenzmodell verglichen
wird. Sie ist noch nicht auf Silizium gelaufen. Jede Zahl auf dieser Seite
trägt das Etikett **in der Simulation gemessen** oder **Designziel**. Die
Engine wird zuerst in der Simulation vervollständigt und gehärtet; die
Silizium-Validierung folgt mit ihrer Integration in den Chip.
{{< /aviso >}}

**Das Netz im Satelliten wird Software.** Eine feste, umprogrammierbare
Paketverarbeitungs-Engine im HERCOSS Exxo A1, damit Satelliten und
Konstellationen per Software-Upload statt neuer Hardware ändern können, wie sie
Daten leiten, schützen und priorisieren.

{{< fig "sdn-hero.de.svg" "Eine Konstellation ist ein Netz: jeder Satellit leitet Verkehr an seine Nachbarn und zum Boden weiter. Mit dem HERCOSS Exxo A1 an Bord wird das Weiterleitungsverhalten Software." >}}

## Neu: von geschrieben zu systematisch getestet

**Seit der ersten Version dieser Seite ist die Engine von "geschrieben" zu
"systematisch getestet" gekommen, und die Tests haben sie bereits kleiner,
schneller und robuster gemacht.**

{{< fig "sdn-camp.de.svg" "Sechs automatische Verifikationskampagnen. Fünf bestehen; die Kampagne der Betriebsmodi läuft gerade." >}}

Jede Funktion der Engine muss eine automatische Kampagne bestehen, bevor sie
als erledigt gilt. Eine Kampagne schickt Tausende Pakete, gültige und
fehlerhafte, ändert die Konfiguration, während sie fließen, blockiert Ausgänge
und vergleicht jedes Ergebnis mit einem exakten Referenzmodell. **Ein einziges
falsches Bit lässt den Lauf scheitern.** Für jede Funktion, die noch nie
ausgeübt wurde, kommt eine Kampagne hinzu, und wir veröffentlichen, was wir
finden.

### Volle Paketrate

Bei einem dauerhaften Burst kurzer Pakete **nimmt die Engine ein Paket pro Takt
an und liefert ein Paket pro Takt aus, ohne Pause zwischen den Paketen.** Das
erste Bit eines Pakets verlässt die Engine weniger als 200 Takte nach seiner
Ankunft. Beide Zahlen sind in der Simulation gemessen.

{{< fig "sdn-rate.de.svg" "Ein Paket rein und ein Paket raus in jedem Takt, in der Simulation gemessen." >}}

### Ändert seine Meinung, ohne ein Paket zu verlieren

Betreiber können Weiterleitungsregeln hinzufügen, ändern und entfernen, während
der Satellit Verkehr trägt. **Flüsse, die die geänderten Einträge nicht nutzen,
werden genau so ausgeliefert, als wäre nichts geschehen; Flüsse, die sie
nutzen, folgen sofort den neuen Regeln.** In der Simulation gemessen.

{{< fig "sdn-reconf.de.svg" "Eine Weiterleitungsregel, geändert während Verkehr fließt: Flüsse A und B merken nichts, Fluss C folgt sofort der neuen Regel. In der Simulation gemessen." >}}

### Eine schlechte Verbindung legt den Knoten nicht lahm

Wenn ein Ausgang keine Daten mehr annimmt, **wartet nur der Verkehr für diesen
Ausgang,** und wenn sein Puffer voll ist, wird er kontrolliert verworfen, wobei
jedes verworfene Paket gezählt wird. **Alle anderen Ausgänge leiten mit voller
Geschwindigkeit weiter, mit 0 verlorenen Paketen,** und der blockierte erholt
sich sauber, sobald er freigegeben wird. In der Simulation gemessen.

{{< fig "sdn-congest.de.svg" "Ein Ausgang blockiert: die anderen behalten volle Geschwindigkeit, der Überschuss für den blockierten wird verworfen und gezählt, und er erholt sich sauber. In der Simulation gemessen." >}}

Weitere Ergebnisse dieser Runde:

- **Traffic Policing verifiziert:** Ratenlimits pro Verkehrsklasse verhalten
  sich wie konfiguriert, bei Bursts, Dauerraten und der Obergrenze des
  Kontingents (in der Simulation gemessen).
- **Volle Abrechnung jedes verlorenen Pakets:** jeder Grund, aus dem ein Paket
  verworfen werden kann, hat seinen eigenen Zähler, der in jedem Lauf gegen das
  Referenzmodell geprüft wird.
- **Etwa ein Viertel weniger Logik im Hauptverarbeitungselement,** mit denselben
  Funktionen, nach einem gezielten Verkleinerungsdurchgang (Ingenieursergebnis,
  vor Silizium).

### Wir testen, um sie zu brechen

Neue Kampagnen werden geschrieben, um Funktionen auszuüben, die nie gelaufen
waren, und mehrere fanden bei ihrem ersten Lauf echte Fehler. Der wichtigste:
die Stau-Kampagne zeigte, dass **ein einziger blockierter Ausgang die gesamte
Weiterleitung stoppen konnte.** Genau diese Art Fehler besteht einen normalen
Funktionstest und versagt in einem echten Netz. Er wurde in der Simulation
gefunden, korrigiert, und dieselbe Kampagne besteht jetzt.

**Ein Fehler, der in der Simulation gefunden wird, kostet einen Tag. Derselbe
Fehler im Orbit kostet eine Mission.**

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
- **Leitungsrate, Paket für Paket.** Ein Paket pro Takt rein und raus,
  dauerhaft (in der Simulation gemessen); Designziel von Hunderten Gigabit pro
  Sekunde pro Verarbeitungspipe im Fertigungsknoten des Chips, skalierbar
  Richtung Terabit.
- **Ändert seine Meinung, ohne ein Paket zu verlieren.** Betreiber fügen
  Weiterleitungsregeln hinzu, ändern und entfernen sie, während der Satellit
  Verkehr trägt. Unberührte Flüsse merken nichts.
- **Eine schlechte Verbindung legt den Knoten nicht lahm.** Nimmt eine
  Verbindung keine Daten mehr an, hält die Engine nur den Verkehr für diese
  Verbindung zurück und verwirft ihn dann, zählt jedes verworfene Paket und hält
  alle anderen Verbindungen auf voller Geschwindigkeit.
- **Energie, wo sie gebraucht wird.** Die Engine verbraucht Energie nur für die
  Arbeit, die ein Paket wirklich braucht. Eine neue, im Haus entwickelte
  Spartechnik bedient sich wiederholenden Verkehr, und das ist der größte Teil
  der Satellitendaten. Sie schaltet sich ab, wenn der Verkehr stoppt, und wacht
  sofort auf, wenn er zurückkommt.
- **Optional als Entwurfsprinzip.** Jede Chipvariante kann die Engine enthalten,
  weglassen oder abschalten. Eine Mission, die sie nicht braucht, zahlt keine
  Leistung dafür.
- **Zuverlässig durch Konstruktion (nächste Phase).** Die nächste Phase gibt der
  Engine den Schutz, den ein Raumfahrtchip braucht: sie wird Fehler in ihren
  eigenen Speichern erkennen und korrigieren, sich im Betrieb selbst prüfen und
  sich reparieren, ohne den Verkehr anzuhalten. Diese Phase hat noch nicht
  begonnen; eine strahlungstolerante, selbstheilende Variante steht auf der
  Roadmap, im Einklang mit dem Rest der HERCOSS-Exxo-A1-Familie.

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

## Kennzahlen

{{< fig "sdn-figs2.de.svg" "Kennzahlen der Engine. Jede Zahl trägt ihr Etikett: in der Simulation gemessen, Ingenieursergebnis oder Designziel." >}}

Die Paketrate wird bewusst pro Takt angegeben: die Zahl in Gb/s hängt vom Takt
des finalen Chips ab und bleibt ein Designziel. Die 25 % beziehen sich auf das
Hauptverarbeitungselement, nicht auf die ganze Engine.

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

| Bereich | Stand |
|---|---|
| Architektur | **Vollständig** |
| Hardwarebeschreibung der ganzen Engine | **Vollständig,** in ständiger Verbesserung |
| Software-Werkzeugkette (Compiler aus P4, Konfigurations-Runtime, exaktes Referenzmodell) | Funktioniert; unterstützt jetzt das Ändern von Tabellen im laufenden Betrieb |
| Kampagne Routing und Filterung | **Besteht** |
| Kampagne Traffic Policing | **Besteht** |
| Kampagne Live-Umkonfiguration | **Besteht** |
| Kampagne Stau und Erholung | **Besteht** |
| Durchsatzmessung | **Ein Paket pro Takt** (in der Simulation) |
| Betriebsmodi: Durchleitung, Aus und Ein, automatisches Stromsparen | Kampagne geschrieben, läuft gerade |
| Schutz gegen Strahlungseffekte | Nicht begonnen (nächste große Phase) |
| Integration in das On-Chip-Netz des A1 | Nicht begonnen |
| Silizium | Noch nicht. In diesem Stadium nur Simulation |

## Vom Prototyp zur Serie

{{< fig "sdn-road2.de.svg" "Acht Phasen von der ausführbaren Referenz bis zur Tape-out-Reife. Phasen 1 und 2 in der Simulation erledigt, Phase 3 läuft." >}}

| Phase | Ziel | Stand |
|---|---|---|
| 1. Architektur und ausführbare Referenz | Die Engine und ihr exaktes Verhalten festlegen | **Erledigt** |
| 2. Funktionale Verifikation | Routing, Policing, Live-Umkonfiguration, Stau, Durchsatz | **In der Simulation erledigt** |
| 3. Betriebsmodi und restliche Funktionen | Durchleitung, Einschaltsequenz, automatisches Stromsparen, Paket-Wiedereinspeisung, Ereignismeldung unter Last, mehrere Eingänge mit voller Rate | Läuft |
| 4. Zuverlässigkeit für den Raum | Fehlerschutz aller internen Speicher, ständige Selbstprüfung, automatische Reparatur, Reserve-Verarbeitungselemente, Fehlerinjektions-Kampagnen | Als Nächstes |
| 5. Geringstmögliche Leistung | Aktivität Block für Block messen, abschalten, was ein Verkehrsmuster nicht nutzt | Geplant |
| 6. Chip-Integration | Angebunden an das On-Chip-Netz und jede Kommunikationsschnittstelle des A1 | Geplant |
| 7. Silizium-Validierung | Engine läuft auf Silizium, lange Stresstests mit null verlorenen oder beschädigten Paketen | Geplant |
| 8. Tape-out-Reife | Formale Verifikation, Sign-off, Dokumentation, Software-Kit für Kunden | Geplant |

**Keine Labordemo: eine Serien-Netzwerk-Engine für Europas
Raumfahrtinfrastruktur.**

Interesse an programmierbaren Netzen für Ihre Mission oder Konstellation?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Investor Hub →](/de/invest/)
