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

## Kurzfragen
<details><summary>Welche fünf Stufen hat die Pipeline des IKR RISC II?</summary>

IF (Fetch), DC (Decode), EX (Execute), ME (Memory), WB (Write Back).
</details>

<details><summary>Verkürzt Pipelining die Bearbeitungszeit (Latenz) eines einzelnen Befehls?</summary>

Nein. Ein Befehl braucht weiterhin 5 Takte. Pipelining erhöht den **Durchsatz**: ideal wird in jedem Takt ein Befehl fertig (CPI = 1).
</details>

<details><summary>In welcher Stufe wird ein bedingter Sprung entschieden, in welcher ein bra?</summary>

`beq`/`bne`/… und `jmp`/`jsr` in **EX**, `bra`/`bsr` schon in **DC** (das Ziel steht im Befehl).
</details>

<details><summary>Welche Eigenschaften eines RISC-Befehlssatzes machen Pipelining einfach?</summary>

Feste Befehlslänge (1 Wort), wenige einheitliche Befehlsformate, Load/Store-Architektur (Speicherzugriff nur in ME), viele Register, einfache Adressierungsarten.
</details>
