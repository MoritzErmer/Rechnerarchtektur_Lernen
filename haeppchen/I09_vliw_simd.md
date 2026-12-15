# I09 · VLIW und SIMD

8 min · zurück: [I08](I08_store_buffer.md) · weiter: [I10](I10_value_prediction_trace.md)

## Ziel
Zwei weitere Wege zu Parallelität kennen: viele Operationen pro Befehlswort und eine Operation auf vielen Daten.

## Erklärung
**VLIW** (Very Long Instruction Word): Ein Befehlswort enthält mehrere Operationen für verschiedene Einheiten. Der **Compiler** plant statisch, was parallel läuft (I02), und füllt leere Plätze mit `nop`. Die Hardware bleibt einfach (kein dynamisches Scheduling), aber der Code wird länger und ist an die Anzahl der Einheiten gebunden.

**SIMD** (Single Instruction, Multiple Data): Eine Operation wirkt gleichzeitig auf mehrere Teilwerte in einem Register, z.B. vier 8-Bit-Werte in einem 32-Bit-Wort. Gut für gleichförmige Daten (Bilder, Audio, Zählen). Nicht geeignet, wenn jedes Element anders behandelt wird (datenabhängige Sprünge pro Element).

## Aufgabe
1. Packe den Schedule aus I02 (Takte: 1,2,4 / 3 / 5,6 / 7) in VLIW-Wörter mit je 3 Plätzen. Wie viele `nop` werden gebraucht?
2. Wie viele Additionen spart SIMD, wenn 64 Byte-Werte paarweise addiert werden, mit 4 Bytes pro 32-Bit-Register?

<details><summary>Lösung</summary>

1. 4 Wörter à 3 Plätze = 12 Plätze, 7 Befehle → **5 nop**. Ein Großteil des Codes ist leer: der typische Nachteil von VLIW.
2. Statt 64 Additionen nur 64 / 4 = **16**, also 48 gespart (Laden und Speichern ebenfalls ein Viertel).
</details>

## Klausur
**F26 A1 F12–F15** (SIMD-Erweiterung des IKR RISC II), F21 F6 (Befehlsgruppen).
