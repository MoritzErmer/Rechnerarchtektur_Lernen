# C03 · Registertabelle tracen ⭐

⏱️ 6 min · zurück: [C02](C02_calling_convention.md) · weiter: [C04](C04_branchless.md)

## 🎯 Ziel
Ein Klausurprogramm Iteration für Iteration nachspielen und erkennen, was es berechnet.

## 📖 Erklärung
Rezept für „Geben Sie am Ende jeder Iteration den Wert der Register … an“:
1. Tabelle anlegen: eine Zeile pro Iteration, eine Spalte pro gefragtem Register.
2. **Nur den Weg gehen, den die Sprünge wirklich nehmen.** Bei `if/else` (wie in `up1`) wird pro Iteration nur *ein* Zweig ausgeführt.
3. Nach 2–3 Zeilen fragen: *Was passiert hier eigentlich?* Wer das Muster erkennt, rechnet schneller weiter und kann Fehler entdecken.

## ✍️ Aufgabe
`up1` aus [B04](B04_sprungarten.md) wird mit A = {1, 2, −5, 3} aufgerufen (r1 = $100, r2 = 4).
a) Gib am Ende jeder Iteration r2, r5 und r3 an.
b) Was berechnet `up1`? Gib einen mathematischen Ausdruck an.

```ikr
.reg r1 = $100, r2 = 4
.mem $100: 1, 2, -5, 3
up1:     add  r3 := r0,r0
loop:    beq  r2,ret
         ldd  r5 := (r1,0)
         bge  r5,greater
         sub  r3 := r3,r5
         bra  end_if
greater: add  r3 := r3,r5
end_if:  addi r1 := r1,#1
         addi r2 := r2,#-1
         bra  loop
ret:     add  r1 := r0,r3
         jmp  r31
```

<details><summary>✅ Lösung</summary>

a)
| Iteration | r2 | r5 | r3 |
|---|---|---|---|
| 0 | 3 | 1 | 1 |
| 1 | 2 | 2 | 3 |
| 2 | 1 | −5 | 8 |
| 3 | 0 | 3 | 11 |

In Iteration 2 ist r5 negativ → `sub`: 3 − (−5) = 8.

b) Die **Summe der Beträge**: Σ |A[i]| über i = 0 … len(A)−1. Rückgabe hier: 11.
</details>

## 🎓 Klausur
**F26 A1 F2** mit 12 Elementen (Ergebnis 42). Probier die volle Version im Simulator: Beispiel `betragssumme.s`.
