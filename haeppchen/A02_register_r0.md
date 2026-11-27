# A02 · Register und der Trick mit r0

⏱️ 5 min · zurück: [A01](A01_isa_vs_mikroarchitektur.md) · weiter: [A03](A03_speicher_befehlswort.md)

## 🎯 Ziel
IKR-RISC-II-Befehle lesen können und verstehen, warum `r0` so nützlich ist.

## 📖 Erklärung
Der IKR RISC II (der Prozessor aus fast jeder Klausuraufgabe) hat **32 Register** `r0`–`r31` à 32 Bit.

- **`r0` ist immer 0.** Schreiben auf r0 ist wirkungslos.
- **`r31`** ist das Link-Register (Rücksprungadresse, kommt in C01).
- **Dreiadressbefehle**, das **Ziel steht links**:

```ikr
addi r1 := r0,#5      ; r1 = 0 + 5 = 5
addi r2 := r0,#7      ; r2 = 7
add  r3 := r1,r2      ; r3 = 12
sub  r4 := r1,r2      ; r4 = 5 - 7 = -2
add  r5 := r3,r0      ; r5 = r3   ← ein "move"!
```

Es gibt **keinen** `move`-, `clear`- oder `neg`-Befehl. Das erledigt alles r0:

| gewünscht | geschrieben als |
|---|---|
| move | `add rc := rb,r0` |
| Konstante laden | `addi rc := r0,#k` |
| Register nullen | `add rc := r0,r0` |
| negieren | `sub rc := r0,rb` |

Weniger Befehle bedeuten einen einfacheren Decoder, und genau das ist die RISC-Idee.

## ✍️ Aufgabe
Was steht danach in r1, r2 und r3?
```ikr
addi r1 := r0,#10
addi r2 := r1,#-3
sub  r3 := r0,r2
add  r0 := r1,r2
add  r1 := r1,r0
```

<details><summary>✅ Lösung</summary>

**r1 = 10, r2 = 7, r3 = −7.**

Die Falle ist Zeile 4: `add r0 := r1,r2` hat keine Wirkung, r0 bleibt 0. Deshalb ist Zeile 5 nur r1 = 10 + 0.

Probier's im Simulator aus. Dort steht bei Zeile 4 ausdrücklich „r0 bleibt 0“.
</details>

## 🎓 Klausur
Jedes Klausurprogramm beginnt mit Zeilen wie `add r3 := r0,r0` (Summe nullen) oder endet mit `add r1 := r0,r3` (Ergebnis nach r1 kopieren). Das musst du flüssig lesen können.
