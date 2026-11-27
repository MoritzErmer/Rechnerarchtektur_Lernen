# Rechnerarchitektur lernen – in 5-Minuten-Häppchen

Für die Master-Klausur **Rechnerarchitektur und Rechnerorganisation** (Uni Stuttgart, IKR).
Alle Programme im Stil des Skripts für den **IKR RISC II** (`add r3 := r1,r2`, Ziel links,
wortadressierter Speicher, Parameter in `r1`, `r2`, …, Rückgabe in `r1`, Rücksprung `jmp r31`).

## So funktioniert's
Jedes Häppchen dauert **4–6 Minuten** und passt auf den Handy-Bildschirm:

1. 🎯 **Ziel** – was du danach kannst
2. 📖 **Erklärung** – kurz, mit Beispielcode
3. ✍️ **Aufgabe** – im Kopf, auf Papier oder im Simulator lösen
4. ✅ **Lösung** – erst aufklappen, wenn du eine eigene Antwort hast!
5. 🎓 **Klausur** – wo genau das schon abgefragt wurde

Klausur-Kürzel: **F26** = Frühjahr 2026, **H20** = Herbst 2020, usw. · **A1 F4** = Aufgabe 1, Frage 4.
⭐ = Aufgabentyp, der fast jedes Jahr drankommt.
Tipp: Mach die Aufgabe eines Häppchens am nächsten Tag **nochmal ohne
Erklärung** – Wiederholung ist der eigentliche Lerneffekt.

---

## 🧩 Block A – Den IKR RISC II kennenlernen
| | Häppchen | Inhalt |
|---|---|---|
| A01 | [ISA vs. Mikroarchitektur](haeppchen/A01_isa_vs_mikroarchitektur.md) | Vertrag zwischen Hard- und Software |
| A02 | [Register und r0](haeppchen/A02_register_r0.md) | Dreiadressbefehle, move/neg/clear über r0 |
| A03 | [Speicher und Befehlswort](haeppchen/A03_speicher_befehlswort.md) | wortadressiert, 16-Bit-Konstanten |
| A04 | [Hex und Zweierkomplement](haeppchen/A04_zweierkomplement.md) | negative Zahlen lesen |
| A05 | [Konstanten erweitern](haeppchen/A05_konstanten.md) | `addi` / `addli` / `addhi` |
| A06 | [Vergleichen und Schieben](haeppchen/A06_vergleichen_schieben.md) | `cmps`/`cmpu`, `asr`/`lsr` |

## 🔁 Block B – Speicher und Kontrollfluss
| | Häppchen | Inhalt |
|---|---|---|
| B01 | [Load/Store](haeppchen/B01_load_store.md) | `ldd`, `ldr`, `std`, `str` |
| B02 | [Speicherzugriffe auflisten](haeppchen/B02_speicherzugriffe.md) | ⭐ R/W-Folge, Basis für Caches |
| B03 | [Bedingte Sprünge](haeppchen/B03_bedingte_spruenge.md) | keine Flags: cmp + bcc |
| B04 | [Drei Arten von Sprüngen](haeppchen/B04_sprungarten.md) | ⭐ statisch/dynamisch, Straftakte |
| B05 | [Kopf- oder fußgesteuert?](haeppchen/B05_kopf_fuss.md) | ⭐ Schleifentyp begründen |
| B06 | [Erste eigene Schleife](haeppchen/B06_erste_schleife.md) | Code schreiben, dynamische Häufigkeit |

## 🔍 Block C – Unterprogramme und Tracen
| | Häppchen | Inhalt |
|---|---|---|
| C01 | [bsr, jsr und r31](haeppchen/C01_bsr_jsr_r31.md) | Link-Register, verschachtelte Aufrufe |
| C02 | [Calling Convention](haeppchen/C02_calling_convention.md) | ⭐ Caller- vs. Callee-Save |
| C03 | [Registertabelle tracen](haeppchen/C03_registertabelle.md) | ⭐ Werte pro Iteration |
| C04 | [Branchless Programming](haeppchen/C04_branchless.md) | ⭐ Masken statt Sprünge |

## 🔜 Als Nächstes geplant
- **D – Pipelining:** Latenz/Durchsatz/CPI, die 5 Stufen IF–DC–EX–ME–WB, Amdahl, RISC-Designprinzipien
- **E – Hazards und Takte zählen:** Forwarding, Read-after-Load-Bubble, Canceling Branches,
  ⭐ Rezept „Takte pro Iteration“, Umsortieren
- **F – Sprungvorhersage:** Branch Target Cache, ⭐ 2-Bit-Zähler-Zustandsfolgen, Return Address Stack, Predication
- **G – Caches:** Lokalität, ⭐ Tag/Index/Offset, Assoziativität & LRU, Write-Back/-Allocate & Dirty-Bit,
  ⭐ die 3Cs, Ausführungszeit mit Misses
- **H – Virtueller Speicher:** Seiten, Seitentabelle, TLB
- **I – Superskalar:** RAW/WAR/WAW, ⭐ Abhängigkeitsgraph, Loop Unrolling, VLIW, Register Renaming,
  Tomasulo, Reorder Buffer, Spekulation, Store-/Load-Buffer
- **J – Laufzeitsysteme:** JVM als Stackmaschine, Referenzzählung, Garbage Collection
- **K – Klausur-Training:** komplette Klausuraufgaben in Häppchen zerlegt

---

💻 **Am Rechner üben:** siehe [am_rechner/](am_rechner/README.md) –
IKR-RISC-II-Simulator mit Takt-Zählung und Beispielprogrammen aus den Klausuren.
Deine eigenen Programme kommen nach `meine_dateien/`.
Nachschlagen: [Spickzettel IKR RISC II](spickzettel/ikr-risc-ii.md)
