# Rechnerarchitektur lernen – in Häppchen

Lernpfad für **Rechnerarchitektur und Rechnerorganisation** (Uni Stuttgart, IKR), gebaut aus dem Skript (WS 2026/27) und den Altklausuren 2018–2026.

## So funktioniert's

- Jede Lektion dauert **5–10 Minuten** (Klo, Bahn, Warteschlange).
- Aufbau immer gleich: **Idee → Beispiel → Mini-Aufgaben → Lösungen (eingeklappt)**.
- Antworten am besten **im Chat eintippen** – dann bekommst du Feedback, Rückfragen und eine passende nächste Aufgabe. Die Lösungen hier sind zum Selbstkontrollieren unterwegs.
- ⭐ = Aufgabentyp, der so oder sehr ähnlich in Altklausuren vorkommt.
- 🧠 = Verständnisfrage („warum?“) – die sind das eigentliche Ziel.

Nachschlagen: [Spickzettel IKR RISC II](spickzettel/ikr-risc-ii.md)

## Was in der Klausur wirklich drankommt

Fast jede Klausur besteht aus **2 großen Aufgaben**, die beide gleich starten:
*„Gegeben sei das Unterprogramm … für den IKR RISC II“* – und dann wird daran abgefragt:

| Thema | Häufigkeit in Altklausuren |
|---|---|
| Assembler lesen / tracen / schreiben (IKR RISC II) | in **jeder** Klausur |
| Pipeline: Takte pro Iteration, Hazards, Forwarding, Bubbles | fast jede |
| Sprungvorhersage (2-Bit-Zähler, BTC, Return Address Stack) | sehr häufig |
| Caches (Tag/Index/Offset, Direct Mapped, assoziativ, LRU, Write-Back, 3Cs) | sehr häufig |
| Statisches Scheduling (Umsortieren, Loop Unrolling, VLIW) | häufig |
| Dynamisches Scheduling (Tomasulo, Reorder Buffer, Spekulation, Load/Store) | häufig |
| Laufzeitsysteme (JVM, Garbage Collection) | selten |
| Virtueller Speicher / TLB | selten |

→ Deshalb starten wir mit **Assembler lesen**. Ohne das geht in der Klausur nichts.

## Lernpfad

### Block A – Grundlagen: Den IKR RISC II verstehen (Skript Kap. 0, 1.3)
- [x] [A01 – Das große Bild: ISA, Register, Speicher](lektionen/A01_das_grosse_bild.md)
- [x] [A02 – Zahlen im Register: Hex, Zweierkomplement, Vorzeichenerweiterung](lektionen/A02_zahlen_im_register.md)
- [x] [A03 – Load/Store: Arrays im Speicher](lektionen/A03_load_store.md)
- [x] [A04 – Vergleiche, Sprünge, Schleifen](lektionen/A04_spruenge_schleifen.md)
- [x] [A05 – Unterprogramme und Calling Convention](lektionen/A05_unterprogramme.md)
- [ ] A06 – Programme tracen wie in der Klausur (Registertabelle)
- [ ] A07 – Bit-Tricks: Masken, `asr`, `and`/`not`, Branchless Programming

### Block B – Pipelining (Kap. 1.1, 1.2, 1.4, 1.5)
- [ ] B01 – Warum Pipelining? Latenz, Durchsatz, CPI/IPC
- [ ] B02 – Die klassische 5-Stufen-Pipeline (IF DC EX ME WB)
- [ ] B03 – Gesetz von Amdahl & RISC-Designprinzipien
- [ ] B04 – Datenhazards: Read-after-Write & Forwarding
- [ ] B05 – Read-after-Load: die unvermeidbare Bubble
- [ ] B06 – Sprunghazards: Canceling Branches & Straftakte
- [ ] B07 – ⭐ Rezept: Takte pro Schleifeniteration zählen
- [ ] B08 – Umsortieren, um Takte zu sparen

### Block C – Sprungvorhersage (Kap. 3.1)
- [ ] C01 – Branch Target Cache & 1-Bit-Vorhersage
- [ ] C02 – ⭐ 2-Bit-Zähler: Zustandsfolgen durchspielen
- [ ] C03 – Return Address Stack, Korrelation, Predication

### Block D – Caches (Kap. 2.1, 2.2)
- [ ] D01 – Speicherhierarchie & Lokalität
- [ ] D02 – ⭐ Direct Mapped: Tag, Index, Offset
- [ ] D03 – Assoziative Caches & LRU
- [ ] D04 – Schreibstrategien: Write-Through/Back, (No-)Write-Allocate, Dirty-Bit
- [ ] D05 – ⭐ Die 3Cs: compulsory, conflict, capacity
- [ ] D06 – ⭐ Ausführungszeit mit Cache Misses

### Block E – Virtueller Speicher (Kap. 2.3)
- [ ] E01 – Seiten, Seitentabelle, TLB

### Block F – Superskalare Prozessoren (Kap. 3.2–3.5)
- [ ] F01 – Abhängigkeiten: RAW, WAR, WAW, Kontrollabhängigkeit
- [ ] F02 – ⭐ Datenabhängigkeitsgraph zeichnen
- [ ] F03 – Statisches Scheduling & Loop Unrolling
- [ ] F04 – VLIW
- [ ] F05 – Register Renaming
- [ ] F06 – Tomasulo: Reservation Stations, CDB
- [ ] F07 – Reorder Buffer & In-Order-Commit
- [ ] F08 – Spekulation, Store Buffer, Load Buffer

### Block G – Laufzeitsysteme (Kap. 4)
- [ ] G01 – JVM als Stackmaschine
- [ ] G02 – Stack vs. Heap, Referenzzählung, Garbage Collection

### Block X – Klausurtraining
- [ ] Altklausuren Stück für Stück (je eine Frage = ein Häppchen)
