# A01 · ISA vs. Mikroarchitektur

⏱️ 4 min · [Übersicht](../README.md) · weiter: [A02](A02_register_r0.md)

## 🎯 Ziel
Die wichtigste Unterscheidung des ganzen Kurses sicher treffen: *Was* kann ein Prozessor, und *wie* ist er gebaut?

## 📖 Erklärung
| | **ISA** (Instruction Set Architecture) | **Mikroarchitektur** |
|---|---|---|
| Frage | *Was* kann der Prozessor? | *Wie* ist er gebaut? |
| Beispiele | Register, Befehle, Adressierungsarten, Befehlscodierung, Speichermodell | Pipeline-Stufen, Caches, Sprungvorhersage, Anzahl ALUs |
| Sichtbar für | Programmierer & Compiler | niemanden – nur an der Geschwindigkeit |

Die ISA ist ein **Vertrag** zwischen Software und Hardware. Jedes Programm, das für eine ISA übersetzt wurde, läuft auf **jedem** Prozessor mit dieser ISA, egal wie er innen aussieht.

**Fast der ganze Kurs** (Pipelining, Caches, Sprungvorhersage, Tomasulo) dreht sich um eine Frage: Wie macht man die Mikroarchitektur schneller, **ohne den Vertrag zu brechen?**

Faustregel: Alles, was ein Assembler-Programmierer *wissen muss*, damit sein Programm **korrekt** läuft, gehört zur ISA.

## ✍️ Aufgabe
ISA oder Mikroarchitektur?
a) Anzahl der Register
b) Anzahl der Pipeline-Stufen
c) Bitmuster eines `add`-Befehls
d) Größe des Daten-Caches
e) dass `r0` immer 0 ist
f) 🧠 Ein neuer Prozessor hat einen doppelt so großen Cache. Müssen alte Programme neu übersetzt werden?

<details><summary>✅ Lösung</summary>

a) ISA · b) Mikroarchitektur · c) ISA · d) Mikroarchitektur · e) ISA

f) **Nein.** Die Cache-Größe ist Mikroarchitektur, der Vertrag bleibt gleich. Die Programme laufen unverändert, nur (hoffentlich) schneller.
</details>

## 🎓 Klausur
Steckt hinter vielen Begründungsfragen, z.B. **F26 A1 F11**: *„In welchen Einheiten sind Änderungen nötig, um neue Befehle zu implementieren?“* Neue Befehle ändern die ISA, und die Mikroarchitektur muss nachziehen (Decoder und ALU erweitern).
