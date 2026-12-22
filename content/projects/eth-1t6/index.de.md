---
build:
  publishResources: false
title: "ETH_1T6 — 1,6-Tb/s-Ethernet: mehr als eine Billion Frames ohne einen einzigen Fehler"
layout: article
weight: 6
estado: "22. Dez. 2026: der Leitungscodierer ruht auf Silizium mit dem Link, 0 Registerladungen in je 60 Millionen Leerlauftakten pro Richtung und 27 % weniger Ladungen unter Volllast, 0 Fehler · 71 automatische Testläufe · 21. Dez. 2026 (b): Energy-Efficient-Ethernet-Signalisierung des sparsamen Leerlaufs auf Silizium validiert, 0 Codierfehler, 43,4 Millionen Frames danach mit 0 falsch, 50 von 50 Eintritten · 21. Dez. 2026: zehn Minuten mit den kürzesten Abständen auf Silizium, 23 von 24 Frames direkt hinter dem vorigen, 54,8 Milliarden Frames, 0 falsch: insgesamt mehr als eine Billion fehlerfreie Frames auf Silizium · beide Richtungen gegen unabhängige Referenzen in der Simulation geprüft · 20. Dez. 2026: empfängt die kürzesten Abstände, die eine Leitung tragen kann, auf Silizium (27,3 Millionen Frames, 0 falsch) · 18. Dez.: zwei weitere Stundentests auf Silizium, je 317,3 Milliarden Frames, 0 schlecht: mehr als 940 Milliarden Frames ohne Fehler · der Standard-Abstand von 12 Bytes zwischen Frames auf Silizium, 44,1 Millionen Frames, 0 falsch, 1,45 % mehr Frames · 16. Dez.: VLAN-Tag-Entfernung, eine Verbindung, die sich selbst prüft, und automatisches Auffüllen (81,5 Millionen getaggte Frames, 0 falsch; 15 von 15 Zählern gleich über 43,4 Millionen Frames; 28,6 Millionen kurze Frames, 0 falsch) · 15. Dez.: sparsame Selbstprüfung, 16.000 Logikzellen weniger · 312,8 Milliarden Frames pro Stunde, keiner schlecht · Hardware-Uhr mit 15 fs · 1,6-Tb/s-Breite in der Simulation verifiziert"
hidecover: true
seotitle: "ETH_1T6: 1,6-Tb/s-Ethernet-IP-Core mit MAC, PCS, RS-FEC und IEEE-1588-Präzisionszeit — Hercoss"
summary: "Ein 1,6-Tb/s-Ethernet-Core, der schon mehr als eine Billion Frames auf Silizium ohne einen einzigen Fehler gefahren hat. ETH_1T6 ist die eigene Ethernet-Engine von Hercoss für den HERCOSS Exxo A1: MAC, PCS und Vorwärtsfehlerkorrektur eines 1,6-Terabit-Ports, von einem leeren Blatt entworfen. Im eigenen Labor bestand er Stundentests unter Volllast ohne schlechten Frame, zusammen mit IEEE-1588-Zeitsynchronisation vollständig in Hardware, und seine Logik schaltet nur, wenn Verkehr fließt."
datos:
  - "Mehr als 1 Billion Frames auf Silizium in vier Läufen (drei Stundentests und ein Zehn-Minuten-Lauf mit kürzesten Abständen), 0 schlecht"
  - "Hardware-Uhr mit 15 fs Auflösung, Tageszeit bis aufs letzte Bit gekoppelt"
  - "One-Step-Zeitstempel und Grandmaster-Sync mit Leitungsrate"
  - "Abgangszeit vor dem Bau des Frames bekannt: 0 verfehlt"
  - "Ein Design: 200G, 400G, 800G, 1.6T"
  - "Selbstprüfung der eigenen Ausgabe auf Silizium: 0 schlecht, 16.000 Logikzellen weniger"
  - "Selbstprüfende Verbindung auf Silizium: 15 von 15 Zählern gleich über 43,4 Mio. Frames"
  - "VLAN-Tags beim Empfang entfernt, auf Silizium: 81,5 Mio. Frames, 0 falsch"
  - "Standard-Abstand von 12 Bytes auf Silizium: 44,1 Mio. Frames, 0 falsch"
  - "Empfängt die kürzesten Abstände der Leitung, auf Silizium (20. Dez.)"
  - "Zehn Minuten mit 23 von 24 Frames direkt hintereinander, auf Silizium: 54,8 Mrd. Frames, 0 falsch (21. Dez.)"
  - "Beide Richtungen gegen unabhängige Referenzen geprüft (Simulation)"
  - "Energy-Efficient-Ethernet-Signalisierung auf Silizium: 0 Codierfehler, 50 / 50 Eintritte (21. Dez.)"
  - "Leitungscodierung, die mit dem Link ruht, auf Silizium: 0 Registerladungen im Leerlauf (22. Dez.)"
  - "71 automatische Testläufe"
---

{{< stats >}}
{{< stat "1 Bio.+" "Frames ohne einen einzigen Fehler auf Silizium unter Volllast, insgesamt: 312,8 Milliarden am 12. Dezember, zweimal 317,3 Milliarden am 18. Dezember und 54,8 Milliarden in zehn Minuten mit den kürzesten Abständen am 21. Dezember" >}}
{{< stat "0" "schlechte Frames in jedem Stundentest, mit und ohne Vorwärtsfehlerkorrektur" >}}
{{< stat "15 fs" "Auflösung der Hardware-Uhr; die Tageszeit ist bis aufs letzte Bit an sie gekoppelt" >}}
{{< stat "23 / 24" "Frames, die zehn Minuten lang direkt hinter dem vorigen ankommen, auf Silizium: 54,8 Milliarden Frames, jedes Byte geprüft, 0 falsch (21. Dez.)" >}}
{{< stat "50 / 50" "Eintritte in den sparsamen Leerlauf auf Silizium gesendet und erkannt, mit 0 Codierfehlern und 43,4 Millionen Frames aus dem Leerlauf heraus, 0 falsch: Energy-Efficient-Ethernet-Signalisierung (21. Dez.)" >}}
{{< stat "0" "Registerladungen im Leitungscodierer in 60 Millionen Takten Leerlauf und sparsamem Leerlauf, in beiden Richtungen, auf Silizium; 27 % weniger Ladungen unter Volllast, mit 0 Fehlern (22. Dez.)" >}}
{{< stat "15 / 15" "Sendezähler gleich ihren Empfangszwillingen über 43,4 Millionen Frames: eine Verbindung, die sich selbst prüft, auf Silizium (16. Dez.)" >}}
{{< stat "16.000" "Logikzellen weniger für die neue Selbstprüfung bei doppelter Breite; die Prüfung lief am 15. Dezember auf Silizium mit 0 schlechten Frames" >}}
{{< /stats >}}

{{< aviso "Patentverfahren läuft" >}}
Die Architektur des Fehlerkorrektur-Empfängers ist neu, und ihr Patentverfahren
läuft. Diese Seite zeigt, was der Core leistet; technische Details werden
zurückgehalten, bis das Verfahren es erlaubt. Die Ergebnisse der Präzisionszeit werden veröffentlicht, die Methoden dahinter nicht.
{{< /aviso >}}

**ETH_1T6 ist die eigene Ethernet-Engine von Hercoss für den HERCOSS Exxo A1:
MAC, PCS und Vorwärtsfehlerkorrektur eines 1,6-Terabit-Ports, von einem leeren
Blatt entworfen.** Im eigenen Labor, mit eigenen Methoden, bestand er
Stundentests unter Volllast, **312,8 Milliarden Frames und kein schlechter,**
zusammen mit IEEE-1588-Zeitsynchronisation im Nanosekundenbereich, vollständig
in Hardware. Seine Logik schaltet nur, wenn Verkehr fließt, also kostet ein
ruhender oder wenig genutzter Link kaum dynamische Leistung.

{{< fig "eth-hero21.de.svg" "ETH_1T6 auf Silizium im eigenen Labor gemessen, Dezember 2026: mehr als eine Billion Frames ohne Fehler in vier Läufen unter Volllast." >}}

{{< fig "eth-blocks.de.svg" "Blockdiagramm des ETH_1T6-Cores: Client, MAC, Flusskontrolle, PCS, RS-FEC, Lanes, Präzisionszeit-Einheit, Registerbank, Aktivitäts-Gating." >}}

## Neu am 22. Dezember: Leitungscodierung, die mit dem Link ruht {#coder}

**Der Leitungscodierer von ETH_1T6 ruht jetzt immer dann, wenn der Link ruht,
auf Silizium im eigenen Labor validiert.** Im Leerlauf des Links und erneut im
sparsamen Leerlauf wurde **in jeweils über 60 Millionen Takten keine einzige
Registerstufe des Codierers geladen, in keiner Richtung.** Unter Volllast
entfallen außerdem **27 % seiner Ladungen.**

{{< fig "eth-coder22.de.svg" "Leitungscodierung, die mit dem Link ruht, auf Silizium: keine Registerladungen im Leerlauf und im sparsamen Leerlauf, 27 % weniger unter Volllast, und die Daten auf der Leitung Bit für Bit unverändert. Darstellung des Ergebnisses, nicht der Methode." >}}

- **Die Daten auf der Leitung bleiben Bit für Bit gleich:** jeder Verkehrs-,
  Zeitstempel- und Leerlauftest besteht mit **0 Fehlern.**
- **In der Simulation** wurde der ruhende Codierer bei drei Breiten Takt für
  Takt mit einem stets aktiven Codierer verglichen: **identisch.**
- **Der Verkehr läuft innerhalb der Aufwachzeit des Standards wieder an**,
  nach dem sparsamen Leerlauf, wie ein unabhängiger Leser in der Simulation auf
  der Leitung gemessen hat.

**Was das bedeutet, und was nicht:** gemessen werden Registerladungen, nicht
Watt. Auf dem Prototyp läuft das Taktnetz ohnehin, deshalb **behaupten wir
keine Leistungszahl.** Im Chip hat jede dieser Stufen ihr eigenes Clock-Gate,
sodass die Register des Leitungscodierers mit dem Link stoppen; Scrambler und
Fehlerkorrektur laufen weiter, wie der Standard es verlangt. Zusammen mit dem
Aktivitäts-Gating des MAC und der Leerlauf-Signalisierung vom 21. Dezember ist
damit der Energieschritt der Roadmap erledigt, der sich vor der Verbindung mit
dem Transceiver zeigen lässt.

{{< fig "eth-prod22.de.svg" "Serienstand von ETH_1T6 am 22. Dezember 2026: entworfen, in der Simulation verifiziert, auf Silizium validiert." >}}

Die Verifikationssuite umfasst jetzt **71 automatische Testläufe.** Mit diesem
Release kommt auch eine ehrliche Korrektur: die Konfiguration doppelter Breite
muss nach einer späteren Timing-Änderung neu getimt werden; bis dieser Lauf
erledigt ist, sagen wir nicht mehr, dass sie das Timing beim Prototyp-Takt
schließt. Ihre Funktionen bleiben in der Simulation verifiziert.

## Neu am 21. Dezember: Energy Efficient Ethernet auf Silizium {#eee}

**ETH_1T6 spricht jetzt die Energy-Efficient-Ethernet-Sprache der optischen
Ports seiner Klasse, auf Silizium im eigenen Labor validiert.** Hat der Link
nichts zu senden, meldet der Core der Gegenseite und dem optischen Modul den
sparsamen Leerlauf, damit sie Strom sparen können; kommt der Verkehr zurück,
wacht die Leitung auf und jeder Frame kommt unversehrt an.

{{< fig "eth-eee21.de.svg" "Energy-Efficient-Ethernet-Signalisierung auf Silizium: die Leitung ruht, wacht auf und trägt wieder Verkehr, in beiden Richtungen, mit null Fehlern. Darstellung des Ergebnisses, nicht der Methode." >}}

- **Eine halbe Sekunde durchgehender sparsamer Leerlauf** durch die
  Leitungscodierung, in beiden Richtungen: **0 Codierfehler.**
- **Verkehr aus dem Leerlauf heraus und zurück:** **43,4 Millionen Frames**
  unter Volllast, jedes Byte geprüft, **0 falsch.**
- **50 Bursts mit Pausen:** 50 Eintritte in den sparsamen Leerlauf gesendet,
  **50 erkannt.**
- **Präzisionszeit unbeeinträchtigt:** One-Step-Zeitstempel bei aktivem Modus,
  **434,4 Millionen Frames pro Testphase, 0 verfehlte Abfahrtsvorhersagen.**

Das ist der Fast-Wake-Modus, den optische Ports dieser Klasse verwenden. Es ist
das Standardsignal, mit dem der Rest des Links Strom sparen kann; im Core stoppt
das Aktivitäts-Gating die Logik schon zwischen den Frames. **Wir behaupten
keine Leistungszahl dafür: es wurde keine gemessen.** Als Nächstes auf dieser
Linie: Energieeinsparung in der Leitungscodierung, solange der Link ruht, und
der Tiefschlafmodus, sobald der Core mit seinem Transceiver verbunden ist.

## Neu am 21. Dezember: zehn Minuten, fast jeder Frame direkt hinter dem vorigen {#b2b}

**Zehn Minuten lang kamen unter Volllast 23 von 24 Frames direkt hinter dem
vorigen an, und ETH_1T6 hat jeden davon angenommen, auf Silizium im eigenen
Labor validiert.** Das sind **54,8 Milliarden Frames: 52,5 Milliarden ganz ohne
Abstand davor und 16,0 Milliarden mit nur 1 bis 3 Bytes dazwischen. Jeder Frame
korrekt, jedes Byte geprüft, 0 falsch.** Dasselbe gilt mit Flussstopps,
VLAN-Tag-Entfernung und One-Step-Zeitstempeln.

{{< fig "eth-b2b21.de.svg" "Von 8 aus 24 auf 23 aus 24: am 21. Dezember kam fast jeder Frame zehn Minuten lang direkt hinter dem vorigen an, auf Silizium. Darstellung des Ergebnisses, nicht der Methode." >}}

Am 20. Dezember kam etwa jeder dritte Frame so dicht an; jetzt ist es fast
jeder, der härteste Dauerstrom, den eine konforme Leitung liefern kann. Mit
diesem Lauf hat ETH_1T6 **mehr als eine Billion Frames auf Silizium ohne einen
einzigen Fehler** durchlaufen, gezählt über die drei Stundentests und diesen
Zehn-Minuten-Lauf.

**Beide Richtungen werden jetzt gegen Referenzen geprüft, die nichts mit dem
Core teilen** (in der Simulation verifiziert). Beim Senden entspricht jeder
Abstand, den ETH_1T6 auf die Leitung legt, bytegenau dem, was ein separat aus
dem Standard geschriebener Encoder berechnet, mit und ohne die
12-Byte-Mittelwert-Regel. Beim Empfang schickte ein nur aus dem Text des
Standards gebauter Leitungsschreiber jeden Frame direkt hintereinander: 2.000
von 2.000 korrekt bei allen vier Breiten. Das ist ein starker Beleg, dass der
Core dem Standard in beiden Richtungen folgt. Ein Test gegen Geräte anderer
Hersteller ist es noch nicht; der folgt als Nächstes.

{{< fig "eth-indep21.de.svg" "Senden und Empfangen, jeweils gegen eine separat aus dem Standard geschriebene Referenz verglichen. In der Simulation verifiziert." >}}

## Neu am 20. Dezember: er empfängt die kürzesten Abstände, die eine Leitung tragen kann {#rxgap}

**ETH_1T6 nimmt jetzt Frames an, die mit nur einem Byte Abstand ankommen, dem
Mindesten, was eine Ethernet-Leitung dieser Klasse tragen kann, auf Silizium im
eigenen Labor validiert.** Unter Volllast nahm der Empfänger **27,3 Millionen
Frames, 9,1 Millionen davon direkt hinter dem vorigen Frame und 2,3 Millionen
mit Abständen von 1 bis 3 Bytes, jedes Byte geprüft, 0 falsch.** Dasselbe
gelang mit Flussunterbrechungen, kurzen Frames, VLAN-Entfernung und
One-Step-Zeitstempeln, wobei **455,7 Millionen Frames pro Testphase** jede
Abgangszeit exakt vorhergesagt behielten.

{{< fig "eth-rxgap20.de.svg" "Frames, die direkt hintereinander oder mit nur 1 bis 3 Bytes Abstand ankommen, am 20. Dezember 2026 auf Silizium empfangen, jedes Byte geprüft. Darstellung des Ergebnisses, nicht der Methode." >}}

Ein Empfänger, der nur bei höflich verteilten Frames funktioniert, ist eine
Labordemo; ein Serienport muss alles annehmen, was eine konforme Leitung sendet.
In der Simulation wurde der Empfänger außerdem von einem unabhängig gebauten
Leitungsschreiber gespeist, nur aus dem Text des Standards, jeder Frame
lückenlos: **2.000 von 2.000 gut in allen vier Breiten.** Das belegt, dass der
Empfänger dem Standard folgt; Tests mit Geräten anderer Hersteller folgen.

{{< fig "eth-prod20.de.svg" "Serienstand von ETH_1T6 am 20. Dezember 2026: entworfen, in der Simulation verifiziert und auf Silizium validiert, Teil für Teil." >}}

Die Verifikationssuite umfasst jetzt **56 automatische Testläufe,** bei jeder
Änderung.

## Neu am 18. Dezember: der Standard-Abstand zwischen Frames {#gap}

**ETH_1T6 hält den Abstand zwischen Frames jetzt im Mittel bei den 12 Bytes,
die der Ethernet-Standard verlangt, auf Silizium im eigenen Labor validiert.**
Vorher schwankte der Abstand zwischen 12 und 19 Bytes. Unter Volllast sendete
der Core **44,1 Millionen Frames mit dem Standard-Abstand, 17,4 Millionen davon
enger als vorher, jedes Byte geprüft, 0 falsch,** auch mit
Flussunterbrechungen, kurzen Frames und VLAN-Tag-Entfernung. **Dieselbe
Verbindung trägt jetzt 1,45 % mehr Frames in derselben Zeit.**

{{< fig "eth-gap18.de.svg" "Vorher und nachher: der Abstand zwischen Frames liegt jetzt im Mittel bei den 12 Bytes des Ethernet-Standards, auf Silizium am 18. Dezember 2026. Darstellung des Ergebnisses, nicht der Methode." >}}

**Zwei weitere Stundentests auf Silizium, beide mit dem Standard-Abstand.** Der
erste lief **317,3 Milliarden Frames unter Volllast, 0 schlecht, jede
Abgangszeit exakt vorhergesagt.** Der zweite kam mit One-Step-Zeitstempeln in
beiden Richtungen hinzu: **317,3 Milliarden Frames, 0 schlecht, 158,7
Milliarden PTP-Event-Nachrichten je Richtung editiert und 105,8 Milliarden
UDP-Prüfsummen je Richtung aktualisiert, alle korrekt.** Zusammen mit dem
ersten Stundentest vom 12. Dezember hat ETH_1T6 jetzt **mehr als 940 Milliarden
Frames auf Silizium ohne einen einzigen Fehler** gefahren.

{{< fig "eth-soak18.de.svg" "Drei Stundentests auf Silizium unter Volllast: mehr als 940 Milliarden Frames, kein schlechter." >}}

Die Präzisionszeit hält mit dem dichteren Strom Schritt: **440,7 Millionen
Frames pro Testphase, jede Abgangszeit weiter exakt vorhergesagt (0 verfehlt),
jeder Frame mit Zeitstempel rechtzeitig bearbeitet, jede UDP-Prüfsumme
korrekt.**

Mit dieser Version ist der erste Roadmap-Schritt, die Serien-MAC-Grundlagen,
erledigt und auf Silizium validiert. Die Konfiguration doppelter Breite wurde am
selben Tag neu getimt und **schloss das Timing wieder mit allen bis dahin
validierten Funktionen** (eine erneute Prüfung nach späteren Timing-Arbeiten steht aus, siehe 22. Dezember). Die Verifikationssuite wuchs auf **44 automatische
Testläufe.**

## Neu am 16. Dezember: eine Verbindung, die sich selbst prüft {#audit}

**Jeder Sendezähler von ETH_1T6 hat jetzt einen Empfangszwilling, und auf einer
gesunden Verbindung müssen beide exakt übereinstimmen.** Auf Silizium im
eigenen Labor taten sie das: **alle 15 Zähler** (Frames, Bytes, Adressklassen,
getaggte Frames und neun Größenklassen) **gleich ihren Zwillingen bis zur
letzten Zählung über 43,4 Millionen Frames.**

{{< fig "eth-audit16.de.svg" "Sendezähler und ihre Empfangszwillinge, 15 von 15 gleich über 43,4 Millionen Frames, auf Silizium am 16. Dezember 2026." >}}

Geht eine Richtung je schief, zeigt die Abweichung sie sofort an, **ohne
Messgerät.** Für einen Betreiber heißt das: Fehler allein aus den Zählern
finden; für einen Satelliten: eine Verbindung, die ihren Zustand aus dem Orbit
selbst meldet.

**Am selben Tag bestand das automatische Auffüllen kurzer Frames auf
Silizium.** Frames von 1 bis 59 Bytes füllt der Core selbst bis zum
Ethernet-Minimum auf: **28,6 Millionen kurze Frames unter Volllast, mit und
ohne Flussunterbrechungen, jedes Byte in ihnen und ihren Nachbarn geprüft, 0
falsch.**

{{< fig "eth-pad16.de.svg" "Kurze Frames unter Volllast auf das Ethernet-Minimum aufgefüllt, auf Silizium am 16. Dezember 2026." >}}

**Später am selben Tag bestand auch die VLAN-Tag-Entfernung beim Empfang auf
Silizium.** Der Core hebt den VLAN-Tag aus jedem getaggten Frame und übergibt
seinen Wert neben dem Frame an den Host, sodass die Software ihn nie parsen
muss: **81,5 Millionen getaggte Frames unter Volllast, mit und ohne
Flussunterbrechungen, jedes übrige Byte geprüft, 0 falsch, und jeder Tag-Wert
richtig gelesen.**

{{< fig "eth-vlan16.de.svg" "VLAN-Tags beim Empfang herausgehoben und neben ihren Frames an den Host übergeben, auf Silizium am 16. Dezember 2026. Darstellung des Ergebnisses, nicht der Methode." >}}

Alle drei gehören zum ersten Schritt der Roadmap, dem, was jeder kommerzielle
MAC haben muss. **Drei Serienfunktionen, an einem Tag geliefert und auf
Silizium validiert.**

## Neu am 15. Dezember: eine Selbstprüfung, die weniger Silizium kostet

Ein Chip, der den Verkehr eines Raumfahrzeugs oder eines Rechenzentrums trägt,
muss seine eigenen Fehler bemerken, bevor sie das Netz erreichen. ETH_1T6 hat
seine eigene Ausgabe schon immer mit einem Sendewächter geprüft. **Der neue
Stichprobenwächter erledigt dieselbe Aufgabe mit einem Bruchteil des
Siliziums:** statt eines zweiten vollen Empfängers wacht ein kleiner Prüfer für
jeweils einen Frame auf.

**Am 15. Dezember lief er auf Silizium im eigenen Labor unter voller
Leitungslast: 18,8 Millionen gesendete Frames pro Testphase verifiziert, einer
von 24, mit 0 schlechten.** Bei doppelter Breite spart er **16.000
Logikzellen**, und das Timing war damals erfüllt (eine erneute Prüfung nach späteren Timing-Arbeiten steht aus). In der Simulation beurteilt
er jeden guten und jeden beschädigten Frame bei 8, 16 und 32 Blöcken pro Takt
richtig.

{{< fig "eth-guard15.de.svg" "Die Stichproben-Selbstprüfung im 1.6T-Sendepfad: einer von 24 Frames unter Volllast verifiziert, 0 schlecht. Darstellung des Ergebnisses, nicht der Methode." >}}

Weniger Logik heißt weniger Fläche und weniger Leistung auf dem Serienchip. Der
strahlungstolerante A1 behält den vollen Wächter; Produkte, die ihn nicht
brauchen, können den kleinen nutzen.

## Warum präzise Zeit zählt

Schnelles Ethernet ist nicht mehr nur Geschwindigkeit. **5G- und 6G-Funk,
Rechenzentrumsnetze, Industriesteuerung und Satelliten brauchen alle Knoten auf
derselben Zeit, auf die Nanosekunde,** über dieselben Links, die die Daten
tragen. Das ist genau dort schwer, wo Links am schnellsten sind:
Vorwärtsfehlerkorrektur (FEC), die jeder Hochgeschwindigkeitslink braucht,
stört das Timing der Frames, die sie schützt.

**ETH_1T6 ist um dieses Problem herum gebaut.** Seine Zeitstempel bewegen sich
nicht, wenn FEC aktiv ist. Und er verlangt nicht, dass man das glaubt: **der Core
prüft sein eigenes Timing bei jedem Frame, in Hardware, im laufenden Betrieb.**

## Was er tut

ETH_1T6 macht aus einem Paketstrom eine 1,6-Tb/s-Ethernet-Leitung und zurück,
prüft jeden Frame und stempelt die Zeit auf die Frames, die Uhren tragen.

- **MAC:** Frame-Kodierung und -Dekodierung, FCS-Erzeugung und -Prüfung, automatisches Auffüllen kurzer Frames, VLAN-Tag-Entfernung beim Empfang, der Standard-Abstand von im Mittel 12 Bytes zwischen Frames, Energy-Efficient-Ethernet-Signalisierung des sparsamen Leerlaufs, Sende- und Empfangsstatistik, Adressfilter, maximale Länge, Flusskontrolle (PAUSE und PFC pro
  Priorität), Link-Fehlersignalisierung.
- **PCS und FEC:** Leitungskodierung, Verwürfelung und
  Reed–Solomon-Vorwärtsfehlerkorrektur, für die Fehlerraten von Optiken mit
  200G pro Lane.
- **IEEE-1588-/802.1AS-Präzisionszeit:** eine Hardware-Uhr, eine
  Hardware-Tageszeituhr, Zeitstempel beim Senden und Empfangen und
  One-Step-Betrieb: der Core schreibt die Zeit beim Senden in den Frame selbst,
  mit Leitungsrate, für Transparent Clocks und Grandmaster-Sync-Nachrichten,
  über Ethernet, UDP/IPv4 und UDP/IPv6.
- **Selbstprüfung:** ein Sendewächter verifiziert die eigene Ausgabe des Cores,
  sodass ein Fehler im Chip erkannt wird, bevor er das Netz erreicht.
- **Skalierbare Breite:** ein Design für Ports mit 200G, 400G, 800G und 1.6T.

## Im eigenen Labor bewiesen

Jedes Ergebnis unten wurde auf Silizium im eigenen Labor gemessen, mit eigenen
Methoden, unter voller Leitungslast, mit null Fehlern, sofern keine Zahl etwas
anderes sagt.

{{< fig "eth-sil22.de.svg" "Auf Silizium validierte Meilensteine, neueste zuerst. Jeder Lauf unter Volllast: kein schlechter Frame." >}}

| Datum (2026) | Meilenstein | Gemessenes Ergebnis |
|---|---|---|
| 22. Dez. | **Leitungscodierung, die mit dem Link ruht** | Im Leerlauf und erneut im sparsamen Leerlauf, jeweils über 60 Millionen Takte: **keine einzige Registerstufe des Codierers geladen,** in keiner Richtung. Unter Volllast entfallen außerdem **27 %** seiner Ladungen. Die Daten auf der Leitung bleiben Bit für Bit gleich: jeder Verkehrs-, Zeitstempel- und Leerlauftest besteht mit **0 Fehlern** |
| 21. Dez. | **Energy Efficient Ethernet: Signalisierung des sparsamen Leerlaufs** | Eine halbe Sekunde durchgehende Leerlauf-Signalisierung durch die Leitungscodierung in beiden Richtungen mit **0 Codierfehlern.** Verkehr aus dem Leerlauf heraus und zurück: **43,4 Millionen Frames** unter Volllast, jedes Byte geprüft, **0 falsch;** 50 Bursts mit Pausen, 50 Eintritte gesendet und 50 erkannt. One-Step-Zeitstempel unbeeinträchtigt: 434,4 Millionen Frames pro Testphase, 0 verfehlte Vorhersagen |
| 21. Dez. | **Zehn Minuten mit den kürzesten Abständen, fast jeder Frame** | **54,8 Milliarden Frames** unter Volllast, **23 von 24** direkt hinter dem vorigen und **16,0 Milliarden** davon mit nur 1 bis 3 Bytes dazwischen: jeder Frame korrekt, jedes Byte geprüft, **0 falsch.** Auch mit Flussstopps, VLAN-Tag-Entfernung und One-Step-Zeitstempeln |
| 20. Dez. | **Empfang mit den kürzesten Abständen der Leitung** | Frames mit nur einem Byte Abstand: **27,3 Millionen Frames** unter Volllast, **9,1 Millionen** direkt hinter dem vorigen Frame und **2,3 Millionen** mit Abständen von 1 bis 3 Bytes, jedes Byte geprüft, **0 falsch.** Auch mit Flussunterbrechungen, kurzen Frames, VLAN-Entfernung und One-Step-Zeitstempeln |
| 18. Dez. | **Stundentests mit dem Standard-Abstand** | **317,3 Milliarden Frames** unter Volllast, **0 schlecht,** jede Abgangszeit exakt vorhergesagt. Eine zweite Stunde mit One-Step-Zeitstempeln in beiden Richtungen: **317,3 Milliarden Frames, 0 schlecht,** 158,7 Milliarden PTP-Event-Nachrichten je Richtung editiert, 105,8 Milliarden UDP-Prüfsummen je Richtung aktualisiert, alle korrekt |
| 18. Dez. | **Standard-Abstand zwischen Frames (12 Bytes im Mittel)** | **44,1 Millionen Frames** unter Volllast mit Abständen von im Mittel 12 Bytes, wie der Ethernet-Standard verlangt, 17,4 Millionen davon enger als vorher gesendet; jedes Byte geprüft, **0 falsch.** Auch mit Flussunterbrechungen, kurzen Frames und VLAN-Entfernung. **1,45 % mehr Frames** in derselben Zeit |
| 18. Dez. | **Zeitstempel mit dem Standard-Abstand** | **440,7 Millionen Frames** pro Testphase: jede Abgangszeit weiter exakt vorhergesagt (0 verfehlt), jeder Frame mit Zeitstempel rechtzeitig bearbeitet, jede UDP-Prüfsumme korrekt |
| 16. Dez. | **VLAN-Tag-Entfernung beim Empfang** | **81,5 Millionen getaggte Frames** unter Volllast, mit und ohne Flussunterbrechungen: jeder Tag entfernt und neben seinem Frame an den Host übergeben, jedes übrige Byte geprüft, **0 falsch;** alle Tag-Werte richtig gelesen |
| 16. Dez. | **Automatisches Auffüllen kurzer Frames** | **28,6 Millionen Frames** von 1 bis 59 Bytes unter Volllast auf das Ethernet-Minimum aufgefüllt, mit und ohne Flussunterbrechungen; jedes Byte in ihnen und ihren Nachbarn geprüft, **0 falsch** |
| 16. Dez. | **Eine Verbindung, die sich selbst prüft** | Über **43,4 Millionen Frames** alle **15 Sendezähler** (Frames, Bytes, Adressklassen, getaggte Frames, neun Größenklassen) gleich ihren Empfangszwillingen bis zur letzten Zählung |
| 15. Dez. | **Sparsamer selbstprüfender Sendepfad** | **18,8 Millionen Frames** pro Testphase unter Volllast verifiziert (1 von 24), **0 schlecht,** mit 16.000 Logikzellen weniger bei doppelter Breite |
| 13. Dez. | **Hardware-Tageszeituhr** | An die Hardware-Uhr bis aufs letzte Bit gekoppelt (15 fs) in **2.000 von 2.000 Proben,** über Sekundenwechsel, Ratenänderungen und Zeitsprünge hinweg |
| 13. Dez. | **One-Step Sync (Grandmaster)** | **21,7 Millionen Sync-Nachrichten** im Flug gestempelt; jede UDP-Prüfsumme weiterhin korrekt |
| 12. Dez. | Stundentest, One-Step Transparent Clock | **312,8 Milliarden Frames, 0 schlecht;** 156,4 Milliarden PTP-Ereignisnachrichten je Richtung editiert; 104,3 Milliarden UDP-Prüfsummen aktualisiert, alle korrekt |
| 12. Dez. | **Vorhersage der Abgangszeit** | 312,8 Milliarden Frames vor der Kodierung vorhergesagt und beim Senden geprüft: **0 verfehlt** |
| 11. Dez. | Volllast-Selbsttest | 451,8 Millionen Frames pro Phase, 0 schlecht; ein eingespeister Leitungsfehler genau einmal erkannt; Statistik, Filter, PAUSE, PFC und Link-Fehler bestehen |
| Dez. | Stundentest mit Reed–Solomon-FEC | **312,7 Milliarden Frames, 0 schlechte Codewörter** |
| Dez. | Leistung proportional zur Aktivität | In über 60 Millionen Leerlauftakten **keine Registerstufe geschaltet** |

## Präzisionszeit, mit Leitungsrate in den Frame geschrieben

{{< fig "eth-onestep.de.svg" "One-Step-Zeitstempel: die exakte Zeit wird beim Senden in jeden PTP-Frame geschrieben, die UDP-Prüfsumme bleibt gültig. Darstellung des Ergebnisses, nicht der Methode." >}}

- **One-Step-Zeitstempel in jeder Breite:** mehrere Frames pro Takt, in beiden
  Richtungen, jeder im Flug korrigiert mit gültiger UDP-Prüfsumme, mit voller
  Leitungsrate.
- **Grandmaster-Zeit in Hardware:** die Tageszeit wird beim Senden in
  Sync-Nachrichten geschrieben, von einer Uhr, die bis aufs letzte Bit an die
  Hardware-Uhr gekoppelt ist. **Die 15 fs sind die Auflösung der Hardware-Uhr**
  und die Genauigkeit dieser Kopplung.
- **Exakt mit FEC:** mit aktiver Fehlerkorrektur beträgt die gemessene
  Schleifenverzögerung von PTP-Frames 120,000 ns für jeden Frame, Minimum
  gleich Maximum (6,667 ns Streuung ohne Kompensation).

{{< fig "eth-ts.de.svg" "Schleifenverzögerung von PTP-Frames mit aktivem RS-FEC: 120,000 bis 126,667 ns ohne Kompensation, 120,000 ns für jeden Frame mit ihr. Auf Silizium gemessen." >}}

## In Verifikation, noch nicht auf Silizium

Diese Ergebnisse stammen aus unserer Suite von **71 automatischen Testläufen,**
die jedes vom Core erzeugte Byte mit einem unabhängigen Referenzmodell
vergleichen.

{{< fig "eth-simv22.de.svg" "In der Simulation verifizierte Ergebnisse, getrennt von den Silizium-Ergebnissen." >}}

- **Volle 1,6-Tb/s-Breite:** die breiteste Konfiguration, mit mehreren Frames
  pro Takt, besteht jeden One-Step-Test Byte für Byte mit **null
  Abweichungen.**
- **Doppelte Breite** (das Doppelte der auf Silizium validierten Konfiguration): alle bisher validierten Funktionen sind in der Simulation verifiziert; ihr Timing beim Prototyp-Takt wird nach einer späteren Timing-Änderung neu bestätigt, und wir nennen es erst wieder, wenn dieser Lauf erledigt ist.
- **Stichproben-Sendewächter in jeder Breite:** bei 8, 16 und 32 Blöcken pro Takt wurde jeder gute und jeder beschädigte Testframe richtig beurteilt (auf Silizium bei 8 Blöcken pro Takt am 15. Dezember validiert).
- **Empfänger gegen einen unabhängigen Leitungsschreiber (20. Dezember):** ein nur aus dem Text des Standards gebauter Schreiber speiste den Empfänger lückenlos, in allen vier Breiten: je 2.000 von 2.000 gut. Ein Beleg, dass der Empfänger dem Standard folgt; noch kein Test gegen Geräte anderer Hersteller.
- **Sender gegen einen unabhängigen Encoder (21. Dezember):** jeder Abstand der gesendeten Leitung entspricht bytegenau dem, was ein separat aus dem Standard geschriebener Encoder berechnet, mit und ohne die 12-Byte-Mittelwert-Regel. Zusammen mit dem Leitungsschreiber auf der Empfangsseite werden jetzt beide Richtungen gegen Referenzen verglichen, die nichts mit dem Core teilen; noch kein Test gegen Geräte anderer Hersteller.
- **Ruhender Codierer und Aufwachen (22. Dezember):** der ruhende Leitungscodierer stimmt bei drei Breiten Takt für Takt mit einem stets aktiven Codierer überein, und der Verkehr läuft nach dem sparsamen Leerlauf innerhalb der Aufwachzeit des Standards wieder an.

Die Silizium-Validierung der breiteren Konfigurationen folgt im A1-Testchip und
in größeren Prototypen.

## Was neu ist

- **Weiß, wann ein Frame geht, bevor er gebaut ist.** Die exakte Abgangszeit
  jedes Frames ist am Eingang des Cores bekannt; auf Silizium 312,8 Milliarden
  davon, **0 verfehlt.** Das macht One-Step-Zeitstempel bei 1,6 Tb/s ohne
  zusätzliche Puffer möglich.
- **One-Step-Zeitstempel in jeder Breite,** in beiden Richtungen, mit voller
  Leitungsrate.
- **Grandmaster-Zeit in Hardware,** bis aufs letzte Bit an die Hardware-Uhr
  gekoppelt.
- **Leistung, die dem Verkehr folgt.** Registerstufen schalten nur, während
  Frames durchlaufen; ein ruhender Link braucht kaum dynamische Leistung.
- **Ein Chip, der sich selbst prüft.** Ein Sendewächter verifiziert die eigene
  Ausgabe; der neue Stichprobenwächter tut es mit einem Bruchteil der Fläche.
- **Ein Design, vier Portgeschwindigkeiten:** 200G bis 1.6T aus derselben
  verifizierten Quelle.

## Wie weit es geht

{{< fig "eth-scale.de.svg" "Eine verifizierte Quelle für vier Portgeschwindigkeiten, als Nächstes Kanalisierung. 1,6 Tb/s ist das Ziel der Architektur, in voller Breite in der Simulation verifiziert." >}}

Derselbe Core bedient **einen 200G-Link in einem Satelliten, einen 400G- oder
800G-Link in einer Bodenstation und einen 1.6T-Port in einem
Rechenzentrums-Switch,** überall mit derselben Präzisionszeit: dem Takt, den
5G- und 6G-Funk, Rechenzentrumsnetze, Industriesteuerung und
Satellitenkonstellationen brauchen. Der nächste Schritt, die Kanalisierung,
lässt einen Core **einen 1.6T-Port oder bis zu acht 200G-Ports** betreiben.

## Gebaut für die Serie

ETH_1T6 ist für einen Serienchip geschrieben, nicht als Labordemonstrator.

- **Wenig Leistung durch Konstruktion:** Aktivitäts-Gating stoppt
  Registerstufen zwischen Frames (60 Millionen Leerlauftakte, kein Schalten auf
  Silizium); der Stichprobenwächter ersetzt einen zweiten vollen Empfänger durch
  einen kleinen Prüfer, der für jeweils einen Frame aufwacht. Seit dem 22. Dezember ruhen auch die Register des Leitungscodierers mit dem Link: 0 Ladungen im Leerlauf, auf Silizium.
- **Portable Quelle:** einfache, herstellerneutrale Hardwarebeschreibung,
  dieselbe Quelle für FPGA-Prototypen und für einen ASIC-Prozess, mit Clock-Gating eins zu eins auf das Enable jeder Stufe abgebildet.
- **Eingebauter Selbsttest:** Verkehrsgenerator, Prüfer und Zähler im Design,
  sodass jedes gefertigte Teil in der Produktion mit voller Geschwindigkeit
  getestet werden kann.
- **Konfigurierbarer Umfang:** Funktionen wie Grandmaster-Zeitstempel oder der
  volle Sendewächter können weggelassen werden, wo ein Produkt sie nicht
  braucht; die strahlungstolerante A1-Variante behält den vollen Wächter.
- **Verifikationsdisziplin:** 71 automatische Testläufe gegen unabhängige
  Referenzmodelle, bei jeder Änderung, plus Stundentests auf Silizium. Die Energy-Efficient-Ethernet-Signalisierung des sparsamen Leerlaufs, am 21. Dezember auf Silizium validiert, lässt Gegenseite und optisches Modul Strom sparen, solange der Link ruht.

## Wo das Risiko steht

Die Frage, die ein Investor zu einem solchen Core stellt, ist einfach: Was ist
noch zu beweisen? **Das meiste ist bereits erledigt.** Die Ethernet-Logik, die
Präzisionszeit, die Leistung, die dem Verkehr folgt, die Selbstprüfung, die selbstprüfenden Zähler, das automatische Auffüllen, die VLAN-Tag-Entfernung, der Standard-Abstand zwischen Frames und der Serien-Selbsttest laufen auf Silizium im eigenen Labor. Die volle 1,6-Tb/s-Breite und die Selbstprüfung in jeder Breite bestehen in der Simulation, und die doppelte Breite hat alle Funktionen verifiziert, ihr Timing wird nach späteren Timing-Arbeiten neu bestätigt.

Seit dem 21. Dezember läuft auch die Energy-Efficient-Ethernet-Signalisierung des sparsamen Leerlaufs fehlerfrei auf Silizium.

Seit dem 21. Dezember hat der Empfänger auf Silizium auch zehn Minuten nahezu lückenlosen Verkehr direkt hintereinander verarbeitet, und beide Richtungen stimmen in der Simulation mit unabhängigen Referenzen überein.

{{< fig "eth-risk22.de.svg" "Was auf Silizium erledigt ist, was in der Simulation erledigt ist und was vor dem Chip bleibt." >}}

Was bleibt, ist kurz und bekannt: die volle Breite auf dem A1-Testchip, der
Serientakt im Prozess des Chips, der 224G-PAM4-SerDes, den Hercoss entwirft
oder lizenziert, und der kommerzielle Funktionsumfang unten. Jeder Punkt hat
ein messbares Ergebnis, das sagt, wann er erledigt ist. **Der Plan ist, ETH_1T6
mit dem A1-Testchip auf Silizium zu bringen; dafür ist die aktuelle
Finanzierungsrunde da.**

## Als Nächstes

{{< fig "eth-road22.de.svg" "Die nächsten Releases in Reihenfolge: die ersten beiden auf Silizium erledigt, bis zur vollen Breite auf dem A1-Testchip." >}}

1. **Serien-MAC-Grundlagen.** Erledigt und auf Silizium validiert: automatisches Auffüllen, Sende-Größenstatistik und VLAN-Tag-Entfernung beim Empfang (16. Dezember) sowie der Standard-Abstand von im Mittel 12 Bytes zwischen Frames (18. Dezember) sowie der Empfang mit den kürzesten Abständen der Leitung (20. Dezember), zehn Minuten mit 23 von 24 Frames direkt hintereinander (21. Dezember); beide Richtungen stimmen in der Simulation mit unabhängigen Referenzen überein (21. Dezember). Als Nächstes: Nachweis der Interoperabilität mit Geräten anderer Hersteller, Frame für Frame gegen unabhängige Referenzen.
2. **Energy Efficient Ethernet.** Erledigt und auf Silizium validiert: Signalisierung des sparsamen Leerlaufs im Fast-Wake-Modus optischer Ports dieser Klasse (21. Dezember) und Leitungscodierung, die mit dem Link ruht (22. Dezember). Als Nächstes: der Tiefschlafmodus, sobald der Core mit seinem Transceiver verbunden ist.
3. **Time-Sensitive Networking:** Frame Preemption (IEEE 802.3br) und
   zeitgesteuerte Planung (IEEE 802.1Qbv) auf der Hardware-Uhr.
4. **Prüfsummen-Offload für IPv4, TCP und UDP.**
5. **Kanalisierung:** ein 1.6T-Port oder bis zu acht 200G-Ports aus demselben
   Core.
6. **MACsec (IEEE 802.1AE):** Verschlüsselung mit Leitungsrate.
7. **Silizium-Validierung der vollen Breite** auf dem A1-Testchip.

## Wo wir ehrlich sind

Die Silizium-Werte stammen von einer schmaleren Konfiguration desselben
Designs im eigenen Labor. **1,6 Tb/s ist das Ziel der Architektur: in voller
Breite in der Simulation verifiziert, noch nicht auf Silizium gemessen.** Die
fehlerfreien Zählungen stammen aus Stundenläufen mit dem eigenen Verkehr des
Cores unter Volllast. Die 15 fs sind die Auflösung der Hardware-Uhr, nicht die
Ende-zu-Ende-Zeitgenauigkeit im Netz. Der Stichprobenwächter ist in der schmaleren Konfiguration auf Silizium validiert; die breiteren Konfigurationen sind in der Simulation verifiziert.

Die Zahl von mehr als einer Billion Frames ist die Summe von vier Läufen auf Silizium mit null schlechten Frames: drei Stundentests und ein Zehn-Minuten-Lauf. Die Vergleiche mit unabhängigen Referenzen sind Simulationen; Geräte anderer Hersteller wurden noch nicht angeschlossen.

Energy Efficient Ethernet ist als Signalisierung validiert, auf der eigenen Schleife des Cores und noch nicht gegen den Port eines anderen Herstellers; eine Leistungszahl wurde dafür nicht gemessen.

Der ruhende Codierer wird in Registerladungen gemessen, nicht in Watt; eine Leistungszahl dafür gibt es nicht. Die Timing-Aussage zur doppelten Breite ist zurückgezogen, bis die Konfiguration neu getimt ist.

## Die Methode

Jedes Ergebnis auf dieser Seite folgt derselben Regel: **simulieren,
synthetisieren, dann auf dem Board beweisen.** Nichts gilt als funktionierend,
bevor es auf Silizium mit unabhängigen Zählern an beiden Enden der Verbindung
gelaufen ist, und jede Änderung läuft mindestens eine Stunde mit ununterbrochenem Verkehr, bevor sie zählt. Wo Silizium ein seltenes Ereignis nicht zeigen kann, zeigt es die kompilierte Emulation derselben Quelle, und die Seite sagt, was was ist.

## Aufgebaut auf bewährtem Ethernet

Der 1.6T-Core baut auf der Hercoss-Ethernet-Familie auf, die bereits auf
FPGA-Silizium läuft: ein 40G-MAC und -PCS, die mit einer kommerziellen
Netzwerkkarte in einem einstündigen Dauertest mit null Fehlern zusammenarbeiten,
25G-Ethernet, eine 103-Gbit/s-SerDes-Verbindung und ein Core für präzise Zeit (PTP). Siehe
[Hochgeschwindigkeitsverbindungen](/de/projects/high-speed-links/).

## Im Exxo A1

Im [HERCOSS Exxo A1](/de/projects/hercoss-exxo-a1/) steuert dieser Core den
1.6TbE-Port auf acht PAM4-Lanes mit 224 Gbit/s, Teil der bis zu ~2 Tbit/s
Ethernet, die der Chip gleichzeitig tragen kann.

*Technische Details werden zurückgehalten, solange das Patentverfahren läuft.*
Für technische Anfragen oder Investitionsanfragen:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[In Hercoss investieren →](/de/invest/)
