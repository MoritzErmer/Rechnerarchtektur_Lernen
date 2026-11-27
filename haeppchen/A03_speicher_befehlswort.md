# A03 · Wortadressierter Speicher und 1-Wort-Befehle

⏱️ 5 min · zurück: [A02](A02_register_r0.md) · weiter: [A04](A04_zweierkomplement.md)

## 🎯 Ziel
Adressen richtig rechnen und verstehen, warum Konstanten nur 16 Bit haben.

## 📖 Erklärung
**Wortweise adressiert:** Jede Adresse bezeichnet ein ganzes 32-Bit-Wort. Auf `$100` folgt `$101`.
Ein Array-Element `A[i]` liegt also an **A + i**. (Bei x86/ARM wäre es A + 4·i. **Klassische Falle!**)

**Jeder Befehl ist genau 1 Wort (32 Bit) lang.** Ein Programm mit 14 Befehlen belegt also 14 Worte im Programmspeicher.

So ist ein Befehl mit Konstante aufgeteilt:

| Opcode | rc | rb | Konstante |
|---|---|---|---|
| 6 Bit | 5 Bit | 5 Bit | **16 Bit** |

5 Bit pro Registernummer, weil 2⁵ = 32 Register. Für die Konstante bleiben 32 − 6 − 5 − 5 = **16 Bit**.

🧠 *Warum nicht einfach längere Befehle?* Eine feste Länge von einem Wort heißt: ein Speicherzugriff pro Befehl, einfaches Holen, einfaches Dekodieren. Das ist die Voraussetzung für eine saubere Pipeline (Block D). Laut Statistik im Skript reichen 16 Bit für die allermeisten Konstanten.

## ✍️ Aufgabe
a) Ein Array A beginnt bei `$100`. An welcher Adresse liegt `A[3]`, an welcher `A[10]`?
b) Wie viele Worte belegt dieses Unterprogramm im Programmspeicher?
```ikr
fib:  add  r2 := r1, r2
      addi r5 := r0, #1
      std  (r1, 0) := r5
      std  (r1, 1) := r5
      addi r1 := r1, #2
loop: cmpu r3 := r2, r1
      ble  r3, end
      ldd  r5 := (r1, -2)
      ldd  r6 := (r1, -1)
      add  r5 := r5, r6
      std  (r1, 0) := r5
      addi r1 := r1, #1
      bra  loop
end:  jmp  r31
```

<details><summary>✅ Lösung</summary>

a) `A[3]` an **$103**, `A[10]` an **$10A** (10 = $A). Nicht $10C!

b) **14 Worte**, einfach Befehle zählen. Labels kosten keinen Platz.
</details>

## 🎓 Klausur
b) ist wörtlich **F26 A2 F1**. *„Wie viele Worte belegt das Unterprogramm im Programmspeicher?“* steht so ähnlich auch in F21, F24 und F25: geschenkte Punkte.
