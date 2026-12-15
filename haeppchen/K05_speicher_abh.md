# K05 · Klausurtraining: Abhängigkeiten über den Speicher

12 min · zurück: [K04](K04_renaming_komplett.md) · weiter: [K06](K06_branchless_komplett.md)

## Ziel
Zugriffsfolgen aufstellen und erklären, wo der Store-Buffer weiterleiten muss.

## Erklärung
Aufgabe im Stil von **F26 A2** (eigene Aufgabe, ähnliches Thema). Das Unterprogramm schreibt die Fibonacci-Zahlen in den Speicher:
```ikr
1  fib:   addi r5 := r0,#1
2         std  (r1,0) := r5
3         std  (r1,1) := r5
4         addi r2 := r2,#-2
5  loop:  ldd  r5 := (r1,0)
6         ldd  r6 := (r1,1)
7         add  r5 := r5,r6
8         std  (r1,2) := r5
9         addi r1 := r1,#1
10        addi r2 := r2,#-1
11        bne  r2,loop
12        jmp  r31
```

## Aufgabe
1. Gib die ersten 11 Datenspeicherzugriffe für `r1 = $100`, `r2 = 8` an (R/W und Adresse).
2. Takte pro Iteration auf der klassischen Pipeline ohne Sprungvorhersage?
3. Auf einem Out-of-Order-Prozessor mit Store-Buffer: Bei welchen Loads muss aus dem Store-Buffer weitergeleitet werden?
4. Warum ist das für typische Programme selten, und wie optimiert man `fib`?

<details><summary>Lösung</summary>

1. W $100, W $101, R $100, R $101, W $102, R $101, R $102, W $103, R $102, R $103, W $104.
2. 7 Befehle + 1 Bubble (`ldd r6` → `add`) + 2 (`bne`) = **10 Takte** (Simulator: `k05_fib.s`).
3. Jeder Load liest ein Wort, das gerade erst eine bzw. zwei Iterationen vorher gespeichert wurde. Ist dieser Store noch nicht im Speicher angekommen (noch im Store-Buffer), muss der Wert **aus dem Store-Buffer** kommen: in jeder Iteration beim Load aus Zeile 6 (Wort aus der vorherigen Iteration), oft auch aus Zeile 5.
4. Meist liest ein Programm keine Werte, die es gerade selbst geschrieben hat: Die stehen ja schon in Registern. Optimierung: die letzten beiden Werte in Registern halten, dann braucht die Schleife **gar keine Loads** mehr:
```ikr
loop:  add  r7 := r5,r6
       std  (r1,2) := r7
       add  r5 := r6,r0
       add  r6 := r7,r0
       ...
```
</details>

## Klausur
Stil von **F26 A2 F4, F13, F14** und **F24 F10, F18** (Programm so umschreiben, dass es weniger Speicherzugriffe braucht).
