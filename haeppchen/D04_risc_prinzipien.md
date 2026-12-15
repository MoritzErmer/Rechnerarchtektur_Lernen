# D04 · Warum RISC so aussieht, wie es aussieht

5 min · zurück: [D03](D03_amdahl.md) · weiter: [D05](D05_pipeline_diagramm.md)

## Ziel
Die Merkmale eines RISC-Befehlssatzes mit der Pipeline begründen.

## Erklärung
Merkmale des IKR RISC II und ihre Begründung:
- **Alle Befehle ein Wort lang**: ein Speicherzugriff pro Befehl in IF, einfaches Dekodieren.
- **Load/Store-Architektur**: Nur `ldd/ldr/std/str` greifen auf den Speicher zu. Jeder Befehl braucht höchstens einen Datenspeicherzugriff, und der liegt immer in ME.
- **Dreiadressbefehle mit vielen Registern** (32): Zwischenergebnisse bleiben in Registern, weniger Speicherverkehr.
- **Wenige, einfache Adressierungsarten** (Register + Offset, Register + Register): Adressrechnung passt in die EX-Stufe.
- **Feste Felder** für Registernummern: Register lassen sich schon lesen, während der Befehl noch dekodiert wird.
- **Keine Flags**: Sprünge testen ein Register. So gibt es keine versteckte Abhängigkeit über ein Flag-Register.

Grundgedanke (Amdahl, D03): Statistiken zeigen, dass einfache Befehle und Adressierungsarten den Großteil ausmachen. Die macht man schnell.

## Aufgabe
Ein CISC-Befehl `add (A0)+, (A1)` liest aus dem Speicher, rechnet und schreibt in den Speicher. Warum passt so ein Befehl schlecht in die 5-Stufen-Pipeline?

<details><summary>Lösung</summary>

Er braucht **mehrere** Speicherzugriffe (zwei lesen, einen schreiben), die Pipeline hat aber nur eine ME-Stufe. Außerdem hängt seine Länge und Laufzeit von der Adressierungsart ab: Er würde die Pipeline mehrere Takte blockieren. Ein RISC zerlegt ihn in `ldd`, `ldd`, `add`, `std`, die einzeln im Takt durchlaufen.
</details>

## Klausur
Begründungsfragen zu RISC-Merkmalen (siehe auch A01, A03).
