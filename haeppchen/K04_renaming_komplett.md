# K04 · Klausurtraining: Abhängigkeiten, Renaming, dynamischer Schedule

15 min · zurück: [K03](K03_cache_komplett.md) · weiter: [K05](K05_speicher_abh.md)

## Ziel
Für eine Schleife Abhängigkeitsgraph, dynamisches Renaming über zwei Iterationen und den Schedule angeben.

## Erklärung
Aufgabe im Stil von **F22 A1**, **F23 A2** (eigene Aufgabe). Betrachtet wird der Schleifenrumpf aus K01 (Zeilen 2–8), wenn nichts gefunden wird:
```ikr
2  loop:  sub  r5 := r4,r2
3         bge  r5,nicht
4         ldr  r6 := (r1,r4)
5         sub  r7 := r6,r3
6         beq  r7,gefunden
7         addi r4 := r4,#1
8         bra  loop
```
Idealer superskalarer Prozessor: unendlich viele Einheiten, alle Latenzen 1 Takt, Sprünge richtig vorhergesagt, Spekulation.

## Aufgabe
1. Alle direkten Abhängigkeiten innerhalb einer Iteration (RAW, WAR, WAW).
2. Dynamisches Register Renaming für zwei Iterationen (Namen x0, x1, …; auch Sprünge bekommen einen Namen).
3. Schedule, in dem jeder Befehl so früh wie möglich läuft.
4. Takte pro Iteration im eingeschwungenen Zustand?

<details><summary>Lösung</summary>

1. RAW: 2 → 3 (r5), 4 → 5 (r6), 5 → 6 (r7). WAR: 2 → 7 und 4 → 7 (r4). Keine WAW.
2. ```ikr
x0   sub  x0 := r4,r2
(x1) bge  x0,nicht
x2   ldr  x2 := (r1,r4)
x3   sub  x3 := x2,r3
(x4) beq  x3,gefunden
x5   addi x5 := r4,#1
(x6) bra  loop
x7   sub  x7 := x5,r2
(x8) bge  x7,nicht
x9   ldr  x9 := (r1,x5)
x10  sub  x10 := x9,r3
(x11) beq x10,gefunden
x12  addi x12 := x5,#1
(x13) bra loop
```
3. Takt 1: x0, x2, x5, x6 · Takt 2: x1, x3, x7, x9, x12, x13 · Takt 3: x4, x8, x10 · Takt 4: x11.
4. Die einzige Abhängigkeit zwischen den Iterationen ist der Index `r4` (eine Addition pro Iteration): **1 Takt pro Iteration**. Jede Iteration selbst dauert 3 Takte, aber sie überlappen sich.
</details>

## Klausur
Stil von **F19 F9/F10, F22 F7/F8, F23 A2 F10, F25 F13**.

## Kurzfragen
<details><summary>Was bestimmt die Takte pro Iteration im eingeschwungenen Zustand?</summary>

Die längste RAW-Kette von einer Iteration zur nächsten (schleifenübergreifende Abhängigkeit), nicht die Länge des Körpers.
</details>

<details><summary>Warum verbessert Spekulation die Leistung bei einer Schleife? (F25 A1 F15b)</summary>

Befehle mehrerer Iterationen können gleichzeitig bearbeitet werden, ohne auf das Ergebnis des Schleifensprungs zu warten.
</details>

<details><summary>Warum hilft Register Renaming nicht, wenn nur RAW das Scheduling begrenzt? (F25 A1 F14b)</summary>

Renaming entfernt nur Namensabhängigkeiten. (Die Reservation Stations erlauben aber out-of-order-Ausführung, das kann trotzdem helfen.)
</details>

<details><summary>Wie bestimmt man, wie viele Einheiten eines Typs eine reale Implementierung mindestens braucht? (F21 A2 F8)</summary>

Im idealen Schedule die maximale Anzahl dieser Befehle in einem Takt zählen (z. B. Loads und Stores, Sprünge, Befehle pro Takt dekodieren).
</details>
