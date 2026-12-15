# E01 · Forwarding: woher kommt der Wert?

7 min · zurück: [D05](D05_pipeline_diagramm.md) · weiter: [E02](E02_read_after_load.md)

## Ziel
Für jeden Operanden angeben, ob er per Forwarding (und von wo) oder aus dem Registerfile kommt.

## Erklärung
Ein Ergebnis wird erst in WB ins Registerfile geschrieben. Braucht ein folgender Befehl es früher in EX, wird es **weitergeleitet** (Forwarding):

| Abstand zum Erzeuger | Quelle des Werts |
|---|---|
| 1 (direkt davor) | Pipeline-Register **hinter EX** |
| 2 | Pipeline-Register **hinter ME** |
| 3 oder mehr | **Registerfile** (in WB in der ersten Takthälfte geschrieben, in DC in der zweiten gelesen) |

Sonderfälle:
- **Read after Load**: Der geladene Wert steht erst hinter ME bereit. Ein direkt folgender Befehl, der ihn in EX braucht, muss einen Takt warten (E02).
- **Store after Load**: `std` braucht das Datum erst in ME. Es kommt per Forwarding in die ME-Stufe, ohne Wartetakt.

## Aufgabe
Gib für jeden Quelloperanden an, woher er kommt.
```ikr
1  add  r2 := r1,r1
2  sub  r3 := r2,r1
3  asr  r4 := r2
4  or   r5 := r2,r3
5  xor  r6 := r4,r5
```

<details><summary>Lösung</summary>

- 2: `r2` aus dem Register **hinter EX** (Abstand 1), `r1` aus dem Registerfile.
- 3: `r2` aus dem Register **hinter ME** (Abstand 2).
- 4: `r2` aus dem **Registerfile** (Abstand 3), `r3` aus dem Register **hinter ME** (Abstand 2).
- 5: `r5` aus dem Register **hinter EX**, `r4` aus dem Register **hinter ME**.

Kein Befehl muss warten: Nur Ladeergebnisse verursachen Wartetakte.
</details>

## Klausur
**H18 F2, F20 F5, F21 F4:** „Welche Befehle forwarden einen Operanden aus dem Pipeline-Register hinter der Execute-Stufe?“

## Kurzfragen
<details><summary>Was ist Forwarding?</summary>

Ein Ergebnis wird aus einem Pipeline-Register (hinter EX oder ME) direkt an den Eingang der ALU geführt, bevor es in WB ins Register geschrieben ist. So müssen abhängige ALU-Befehle nicht warten.
</details>

<details><summary>Ein ALU-Befehl braucht das Ergebnis des direkt davor stehenden ALU-Befehls. Wie viele Takte Verlust?</summary>

Keinen. Der Wert kommt per Forwarding aus dem Pipeline-Register hinter EX.
</details>

<details><summary>Ab welchem Abstand braucht ein Befehl kein Forwarding mehr?</summary>

Ab drei Befehlen Abstand (zwei Befehle dazwischen): Dann ist der Erzeuger in WB, während der Verbraucher in DC den Registersatz liest, und der Wert ist rechtzeitig im Register.
</details>

<details><summary>Kann Umsortieren ein Programm ohne Load-Befehle auf der klassischen 5-Stufen-Pipeline schneller machen? (F21 A1 F4)</summary>

Nein. Ohne Loads gibt es keine Read-after-Load-Bubbles, alle anderen Abhängigkeiten löst Forwarding ohne Verlust. Es gibt keine Latenz, die man verbergen könnte.
</details>
