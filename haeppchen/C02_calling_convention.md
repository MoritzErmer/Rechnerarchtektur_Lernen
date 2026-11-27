# C02 · Calling Convention: Caller- vs. Callee-Save ⭐

⏱️ 5 min · zurück: [C01](C01_bsr_jsr_r31.md) · weiter: [C03](C03_registertabelle.md)

## 🎯 Ziel
Aus Code ablesen, welche Register Parameter, Rückgabe und Caller-Save sind, und das begründen.

## 📖 Erklärung
Eine **Calling Convention** ist eine Abmachung (kein Hardware-Zwang), damit Aufrufer und Unterprogramm zusammenpassen:
- **Parameter** in festen Registern. In den Klausuren: **r1, r2, r3, …**
- **Rückgabewert** in **r1**
- Register in zwei Sorten:

| | **Caller-Save** | **Callee-Save** |
|---|---|---|
| Wer sichert? | der **Aufrufer**, *falls* er den Wert danach noch braucht | das **Unterprogramm**, *bevor* es das Register benutzt |
| das UP darf … | es einfach überschreiben | es nur benutzen, wenn es den Wert sichert und am Ende wiederherstellt |

🧠 *Warum zwei Sorten?* Um **unnötiges Sichern** zu vermeiden. Viele Werte braucht der Aufrufer nach dem Aufruf gar nicht mehr, und die muss dann niemand sichern.

**Erkennungsmerkmal Caller-Save:** Das UP **überschreibt** das Register, **ohne** es vorher zu sichern und am Ende wiederherzustellen.

## ✍️ Aufgabe
Für `up1` aus [B04](B04_sprungarten.md):
a) In welchem Register kommt der Zeiger auf das Array an, in welchem die Länge?
b) In welchem Register wird das Ergebnis zurückgegeben?
c) Welche Register behandelt `up1` als Caller-Save? Woran erkennst du das?

<details><summary>✅ Lösung</summary>

a) Zeiger in **r1** (wird in `ldd r5 := (r1,0)` als Adresse benutzt), Länge in **r2** (wird runtergezählt und auf 0 geprüft).
b) **r1** (`add r1 := r0,r3` direkt vor `jmp r31`).
c) **r1, r2, r3, r5**: Sie werden im Unterprogramm verwendet und überschrieben, ohne die alten Werte vorher zu sichern und vor dem Verlassen wiederherzustellen.

(Fast wörtlich die Musterlösung F26.)
</details>

## 🎓 Klausur
**F26 A1 F1a–c** und **F19**. Der Begründungssatz in c) ist der Punktebringer.
