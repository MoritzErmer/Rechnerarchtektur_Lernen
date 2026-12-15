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

## Block D – Pipelining
| | Häppchen | Dauer |
|---|---|---|
| D01 | [Pipelining: Latenz und Durchsatz](haeppchen/D01_latenz_durchsatz.md) | 5 min |
| D02 | [Die 5 Stufen IF, DC, EX, ME, WB](haeppchen/D02_fuenf_stufen.md) | 6 min |
| D03 | [Gesetz von Amdahl](haeppchen/D03_amdahl.md) | 5 min |
| D04 | [Warum RISC so aussieht, wie es aussieht](haeppchen/D04_risc_prinzipien.md) | 5 min |
| D05 | [Ein Pipeline-Diagramm zeichnen](haeppchen/D05_pipeline_diagramm.md) | 6 min |

## Block E – Hazards und Takte zählen
| | Häppchen | Dauer |
|---|---|---|
| E01 | [Forwarding: woher kommt der Wert?](haeppchen/E01_forwarding.md) | 7 min |
| E02 | [Read after Load und Store after Load](haeppchen/E02_read_after_load.md) | 6 min |
| E03 | [Straftakte von Sprüngen](haeppchen/E03_straftakte.md) | 5 min |
| E04 | [Rezept: Takte pro Iteration](haeppchen/E04_takte_pro_iteration.md) | 8 min |
| E05 | [Umsortieren versteckt die Bubble](haeppchen/E05_umsortieren.md) | 7 min |
| E06 | [Kopf- oder fußgesteuert: was ist schneller?](haeppchen/E06_kopf_fuss_takte.md) | 7 min |
| E07 | [Control Flow Graph und Basic Blocks](haeppchen/E07_cfg.md) | 7 min |
| E08 | [Best case, worst case und Gesamtzeit](haeppchen/E08_best_worst_case.md) | 8 min |

## Block F – Sprungvorhersage
| | Häppchen | Dauer |
|---|---|---|
| F01 | [Statische Sprungvorhersage](haeppchen/F01_statisch.md) | 5 min |
| F02 | [1-Bit Branch Prediction Buffer](haeppchen/F02_bpb_1bit.md) | 8 min |
| F03 | [2-Bit-Predictor](haeppchen/F03_bpb_2bit.md) | 8 min |
| F04 | [Correlating Branch Predictor](haeppchen/F04_correlating.md) | 7 min |
| F05 | [Branch Target Cache](haeppchen/F05_btc.md) | 7 min |
| F06 | [Return Address Stack](haeppchen/F06_ras.md) | 5 min |

## Block G – Caches
| | Häppchen | Dauer |
|---|---|---|
| G01 | [Speicherhierarchie und Lokalität](haeppchen/G01_lokalitaet.md) | 5 min |
| G02 | [Tag, Index, Offset ausrechnen](haeppchen/G02_tag_index_offset.md) | 8 min |
| G03 | [Hit oder Miss: eine Zugriffsfolge durchspielen](haeppchen/G03_hit_miss_folge.md) | 10 min |
| G04 | [Mengenassoziativ, vollassoziativ und LRU](haeppchen/G04_assoziativ.md) | 7 min |
| G05 | [Schreiben: Write Through, Copy Back, Write Allocate](haeppchen/G05_schreibstrategien.md) | 7 min |
| G06 | [Die drei Cs: warum ein Miss passiert](haeppchen/G06_drei_cs.md) | 6 min |
| G07 | [Ausführungszeit mit Cache-Misses](haeppchen/G07_cache_leistung.md) | 7 min |
| G08 | [Cache-Inhalt von Hand verfolgen ⭐](haeppchen/G08_cache_von_hand.md) | 15 min |

## Block H – Virtueller Speicher
| | Häppchen | Dauer |
|---|---|---|
| H01 | [Seiten, Rahmen und Adressumsetzung](haeppchen/H01_seiten.md) | 7 min |
| H02 | [Große Seitentabellen: Baum oder invertiert](haeppchen/H02_seitentabellen.md) | 6 min |
| H03 | [TLB: der Cache für Adressumsetzungen](haeppchen/H03_tlb.md) | 6 min |
| H04 | [Cache und TLB parallel nutzen](haeppchen/H04_cache_tlb_parallel.md) | 6 min |

## Block I – Superskalare Prozessoren
| | Häppchen | Dauer |
|---|---|---|
| I01 | [RAW, WAR, WAW und der Abhängigkeitsgraph](haeppchen/I01_abhaengigkeiten.md) | 10 min |
| I02 | [Statischer Schedule](haeppchen/I02_statischer_schedule.md) | 10 min |
| I03 | [Loop Unrolling](haeppchen/I03_loop_unrolling.md) | 8 min |
| I04 | [Statisches Register Renaming](haeppchen/I04_renaming_statisch.md) | 8 min |
| I05 | [Bedingte Befehle (Predication)](haeppchen/I05_predication.md) | 8 min |
| I06 | [Dynamisches Scheduling und Register Renaming nach Tomasulo](haeppchen/I06_tomasulo.md) | 10 min |
| I07 | [Reorder Buffer und Spekulation](haeppchen/I07_reorder_buffer.md) | 9 min |
| I08 | [Store-Buffer und Abhängigkeiten über den Speicher](haeppchen/I08_store_buffer.md) | 10 min |
| I09 | [VLIW und SIMD](haeppchen/I09_vliw_simd.md) | 8 min |
| I10 | [Value Prediction und Trace Cache](haeppchen/I10_value_prediction_trace.md) | 8 min |

## Block J – Laufzeitsysteme
| | Häppchen | Dauer |
|---|---|---|
| J01 | [Die JVM als Stackmaschine](haeppchen/J01_jvm_stack.md) | 7 min |
| J02 | [Statisch, Stapel, Heap](haeppchen/J02_speicherverwaltung.md) | 6 min |
| J03 | [Mark-Sweep mit Mark-Stack](haeppchen/J03_mark_sweep.md) | 10 min |
| J04 | [Tri-Color-Marking und Barrieren](haeppchen/J04_tricolor.md) | 8 min |
| J05 | [Referenzzählung](haeppchen/J05_referenzzaehlung.md) | 8 min |

## Block K – Klausurtraining
Eigene Aufgaben im Stil der Altklausuren, jeweils mehrere Fragen wie in der Prüfung. Taktzahlen mit dem Simulator geprüft.

| | Häppchen | Dauer |
|---|---|---|
| K01 | [Klausurtraining: Suchen in einem Array](haeppchen/K01_suche_takte.md) | 15 min |
| K02 | [Klausurtraining: Sprungvorhersage durchgerechnet](haeppchen/K02_vorhersage_komplett.md) | 15 min |
| K03 | [Klausurtraining: Befehls- und Datencache](haeppchen/K03_cache_komplett.md) | 15 min |
| K04 | [Klausurtraining: Abhängigkeiten, Renaming, dynamischer Schedule](haeppchen/K04_renaming_komplett.md) | 15 min |
| K05 | [Klausurtraining: Abhängigkeiten über den Speicher](haeppchen/K05_speicher_abh.md) | 12 min |
| K06 | [Klausurtraining: Sprünge loswerden](haeppchen/K06_branchless_komplett.md) | 12 min |
| K07 | [Klausurtraining: Garbage Collection](haeppchen/K07_gc_komplett.md) | 15 min |

## Block U – Übungen nachgebaut
Übung 0 (Stapel, Konventionen, streq), Praktische Übung 0 (Game of Life), Übung 1 (Pipeline, LRU),
Praktische Übung 1 (2048), alles auf dem IKR RISC II.

| | Häppchen | Dauer |
|---|---|---|
| U01 | [Warum Unterprogramme einen Stapel brauchen](haeppchen/U01_stapel_warum.md) | 5 min |
| U02 | [Wer sichert die Register?](haeppchen/U02_caller_callee.md) | 5 min |
| U03 | [streq: zwei Strings vergleichen](haeppchen/U03_streq.md) | 10 min |
| U04 | [Unterprogramm ruft Unterprogramm](haeppchen/U04_stapel_risc.md) | 12 min |
| U05 | [Game of Life: eine Zelle](haeppchen/U05_gol_zelle.md) | 12 min |
| U06 | [Game of Life: ganze Runden](haeppchen/U06_gol_runde.md) | 15 min |
| U07 | [Datenabhängigkeiten im FIR-Filter](haeppchen/U07_pipeline_abh.md) | 10 min |
| U08 | [Superpipeline: schneller getaktet, mehr Wartezeit](haeppchen/U08_superpipeline.md) | 12 min |
| U09 | [LRU-Liste von Hand](haeppchen/U09_lru_hand.md) | 6 min |
| U10 | [LRU in Assembler](haeppchen/U10_lru_asm.md) | 15 min |
| U11 | [init und test_lru](haeppchen/U11_lru_test.md) | 12 min |
| U12 | [2048: Spielfeld zeichnen](haeppchen/U12_2048_draw.md) | 12 min |
| U13 | [2048: Zufall ohne Sprünge](haeppchen/U13_2048_lfsr.md) | 10 min |
| U14 | [2048: Steine aufrücken](haeppchen/U14_2048_compact.md) | 12 min |
| U15 | [2048: Vereinigen und ganzer Zug](haeppchen/U15_2048_zug.md) | 18 min |
| U16 | [2048: neuen Stein setzen](haeppchen/U16_2048_spawn.md) | 15 min |

## Block W – Werkstatt: komplett selbst programmieren
Nur Schnittstelle und Beschreibung, das Programm schreibst du ganz selbst.

| | Häppchen | Dauer |
|---|---|---|
| W01 | [Werkstatt: Programme komplett selbst schreiben](haeppchen/W01_werkstatt_start.md) | 5 min |
| W02 | [Maximum eines Arrays](haeppchen/W02_maximum.md) | 8 min |
| W03 | [Länge eines Strings](haeppchen/W03_strlen.md) | 6 min |
| W04 | [Zeichen in einem String zählen](haeppchen/W04_zaehle.md) | 7 min |
| W05 | [Array umdrehen](haeppchen/W05_umdrehen.md) | 10 min |
| W06 | [Multiplizieren ohne Multiplizierbefehl](haeppchen/W06_mulu.md) | 10 min |
| W07 | [Division mit Rest](haeppchen/W07_divu.md) | 14 min |
| W08 | [Bits zählen und Parität](haeppchen/W08_popcount.md) | 7 min |
| W09 | [Bubble Sort](haeppchen/W09_bubblesort.md) | 15 min |
| W10 | [Binäre Suche](haeppchen/W10_binsuche.md) | 12 min |
| W11 | [Rekursion: Fibonacci](haeppchen/W11_fib_rekursiv.md) | 15 min |
| W12 | [kgV aus drei Unterprogrammen](haeppchen/W12_kgv.md) | 18 min |
| W13 | [64-Bit-Addition](haeppchen/W13_add64.md) | 6 min |
| W14 | [Text in Zahl umwandeln](haeppchen/W14_atoi.md) | 12 min |
| W15 | [Sieb des Eratosthenes](haeppchen/W15_sieb.md) | 15 min |
| W16 | [Matrixmultiplikation](haeppchen/W16_matmul.md) | 25 min |

---

💻 **Am Rechner üben:** siehe [am_rechner/](am_rechner/README.md) –
IKR-RISC-II-Simulator mit Takt-Zählung und Beispielprogrammen aus den Klausuren.
Deine eigenen Programme kommen nach `meine_dateien/`.
Nachschlagen: [Spickzettel IKR RISC II](spickzettel/ikr-risc-ii.md)
