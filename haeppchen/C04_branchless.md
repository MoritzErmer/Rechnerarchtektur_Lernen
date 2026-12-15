# C04 · Branchless: Masken statt Sprünge ⭐

⏱️ 6 min · zurück: [C03](C03_registertabelle.md) · weiter: [D01](D01_latenz_durchsatz.md)

## 🎯 Ziel
Verstehen, wie man ein `if` ohne Sprungbefehl ausdrückt und warum das schneller *oder* langsamer sein kann.

## 📖 Erklärung
Der Sprung `bge r5,greater` in `up1` hängt von den **Daten** ab und ist deshalb schlecht vorhersagbar (B04). Idee: beide Zweige *immer* rechnen und das falsche Ergebnis mit einer **Maske** auf 0 setzen.

```ikr
cmps r6 := r5,r0      ; -1 / 0 / +1
asr  r6 := r6         ; Maske: -1 (alle Bits 1) falls r5 < 0, sonst 0
and  r9 := r6,r5      ; r5 falls negativ, sonst 0
not  r7 := r6         ; inverse Maske
and  r8 := r7,r5      ; r5 falls ≥ 0, sonst 0
add  r3 := r3,r8
sub  r3 := r3,r9
```
`x and $FFFFFFFF = x`, `x and 0 = 0`. Die Maske wirkt also wie ein Schalter, und r6 dient als **Prädikatregister**.

## ✍️ Aufgabe
a) Welchen Wert hat r6 nach `asr` für r5 < 0, r5 = 0 und r5 > 0?
b) Gib r6, r9, r7, r8 für r5 = −5 an. Um wie viel ändert sich r3?
c) 🧠 Die Branchless-Schleife braucht 13 Takte pro Iteration, `up1` nur 8–9. Warum ist sie trotzdem eine gute Idee?

<details><summary>✅ Lösung</summary>

a)
| r5 | nach cmps | nach asr |
|---|---|---|
| < 0 | `$FFFFFFFF` | `$FFFFFFFF` |
| = 0 | `$00000000` | `$00000000` |
| > 0 | `$00000001` | `$00000000` (die 1 fällt rechts raus) |

b) r6 = −1, r9 = −5, r7 = 0, r8 = 0. r3 wird um 0 erhöht und um −5 verringert, steigt also um **+5** = |−5| ✓

c) In der einfachen 5-Stufen-Pipeline kostet ein falsch vorhergesagter Sprung nur 2 Takte, und der Mehraufwand lohnt sich nicht. In einem **superskalaren Out-of-Order-Prozessor** kostet eine Fehlvorhersage aber oft viel mehr als 2 Takte. Dort ist die Branchless-Variante wahrscheinlich schneller. Außerdem entstehen **größere Basic Blocks**, und damit hat der Scheduler mehr Spielraum (Block I).
</details>

## 🎓 Klausur
**F26 A1 F7–F10**, die ganze zweite Hälfte von Aufgabe 1. Im Simulator: `branchless.s` (zeigt 13 Takte pro Durchlauf mit idealer Sprungvorhersage).
