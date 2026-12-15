# D02 · Die 5 Stufen IF, DC, EX, ME, WB

6 min · zurück: [D01](D01_latenz_durchsatz.md) · weiter: [D03](D03_amdahl.md)

## Ziel
Für jeden Befehlstyp sagen, was in welcher Stufe der klassischen Pipeline passiert.

## Erklärung
Die klassische 5-Stufen-Pipeline des IKR RISC II:

| Stufe | Name | Aufgabe |
|---|---|---|
| IF | Instruction Fetch | Befehl aus dem Befehlsspeicher holen, PC erhöhen |
| DC | Decode | Befehl dekodieren, Register lesen, Abhängigkeiten erkennen |
| EX | Execute | ALU rechnet: Ergebnis oder Adresse, Sprungbedingung prüfen |
| ME | Memory | Datenspeicher lesen (Load) oder schreiben (Store) |
| WB | Write Back | Ergebnis ins Register schreiben |

- Das Registerfile wird in der **ersten** Takthälfte von WB geschrieben und in der **zweiten** Hälfte von DC gelesen.
- `bra`/`bsr` (statisches Ziel) stehen schon in **DC** fest, bedingte Sprünge und `jmp`/`jsr` erst in **EX**. Das bestimmt die Straftakte (E03).

## Aufgabe
In welcher Stufe passiert jeweils:
1. die Adressrechnung `r1 + 3` bei `ldd r5 := (r1,3)`?
2. der Lesezugriff auf den Datenspeicher dabei?
3. die Prüfung `r5 = 0` bei `beq r5,ziel`?
4. das Schreiben von `r5`?
5. Was tut ein `add`-Befehl in der ME-Stufe?

<details><summary>Lösung</summary>

1. EX (die ALU dient als Adressrechner).
2. ME.
3. EX.
4. WB.
5. Nichts. Er reicht sein Ergebnis nur durch, damit alle Befehle gleich lang durch die Pipeline laufen.
</details>

## Klausur
Grundlage für alle Fragen nach Forwarding und Straftakten.
