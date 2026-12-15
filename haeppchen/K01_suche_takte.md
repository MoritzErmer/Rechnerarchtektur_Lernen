# K01 · Klausurtraining: Suchen in einem Array

15 min · zurück: [J05](J05_referenzzaehlung.md) · weiter: [K02](K02_vorhersage_komplett.md)

## Ziel
Eine typische Aufgabe 1 komplett lösen: Code verstehen, Konvention, CFG, Takte, Umsortieren.

## Erklärung
Aufgabe im Stil von **F19 A1 „Suchen“** (eigene Aufgabe). Ein Unterprogramm sucht einen Schlüssel in einem Array und gibt den Index des ersten Treffers zurück, sonst −1.

```ikr
1  suche:    add  r4 := r0,r0
2  loop:     sub  r5 := r4,r2
3            bge  r5,nicht
4            ldr  r6 := (r1,r4)
5            sub  r7 := r6,r3
6            beq  r7,gefunden
7            addi r4 := r4,#1
8            bra  loop
9  nicht:    addi r1 := r0,#-1
10           jmp  r31
11 gefunden: add  r1 := r4,r0
12           jmp  r31
```

Pipeline: klassische 5 Stufen ohne Sprungvorhersage (E03, E04).

## Aufgabe
1. In welchen Registern stehen Adresse, Länge, Schlüssel? Wo steht das Ergebnis?
2. Warum sichert `suche` keine Register?
3. Wie viele Worte belegt `suche` im Programmspeicher?
4. Zerlege in Basic Blocks.
5. Wie viele Takte braucht eine Iteration ohne Treffer?
6. Wie viele Takte braucht ein Aufruf mit Array 9, 4, 7, 4, 1 und Schlüssel 7 (mit 4 Takten Auslauf)?
7. Verstecke die Read-after-Load-Bubble durch Umsortieren. Was muss sich dann außerdem ändern?

<details><summary>Lösung</summary>

1. `r1` Adresse, `r2` Länge, `r3` Schlüssel. Ergebnis in `r1`.
2. Es benutzt nur **caller-save** Register (`r1`–`r7`) und ruft nichts auf.
3. **12 Worte** (12 Befehle).
4. {1}, {2, 3}, {4, 5, 6}, {7, 8}, {9, 10}, {11, 12}.
5. 7 Befehle (2–8) + 1 Bubble (`ldr` → `sub`) + 1 (`bra`) = **9 Takte**.
6. Befehl 1; zwei volle Iterationen (2 × 9 = 18); dritte Iteration bis zum Treffer: Befehle 2–6 = 5 + 1 Bubble + 2 (`beq` verzweigt) = 8; dann 11, 12 = 2 Befehle + 2 (`jmp`). Zusammen 1 + 18 + 8 + 4 + 4 = **35 Takte**.
7. `addi r4 := r4,#1` zwischen `ldr` und `sub` ziehen. Dann ist `r4` beim Treffer schon um eins zu groß: Bei `gefunden` muss es `addi r1 := r4,#-1` heißen. Eine Iteration braucht dann **8 Takte** (Simulator: `k01_suche.s` und `k01_umsortiert.s`, 35 bzw. 33 Takte gesamt).
</details>

## Klausur
Stil von **F19 A1, F20 A1, F21 A1, H18 A1**. Alle Zahlen mit dem Simulator geprüft.
