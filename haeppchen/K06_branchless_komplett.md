# K06 · Klausurtraining: Sprünge loswerden

12 min · zurück: [K05](K05_speicher_abh.md) · weiter: [K07](K07_gc_komplett.md)

## Ziel
Einen datenabhängigen Sprung durch Rechnen ersetzen und den Gewinn mit und ohne Vorhersage bewerten.

## Erklärung
Aufgabe im Stil von **F26 A1 „Branchless Programming“** (eigene Aufgabe). Das Zählprogramm aus K02 hat einen schlecht vorhersagbaren Sprung. Idee: Die Anzahl der ungeraden Zahlen ist einfach die **Summe der untersten Bits**. Kein Sprung nötig:
```ikr
loop:    beq   r2,ende
         ldd   r5 := (r1,0)
         addi  r1 := r1,#1
         and0i r6 := r5,#1
         add   r10 := r10,r6
         addi  r2 := r2,#-1
         bra   loop
ende:    jmp   r31
```

## Aufgabe
1. Wie viele Takte braucht eine Iteration jetzt? Gibt es noch einen Unterschied zwischen gerade und ungerade?
2. Wie viele Takte braucht das ganze Array 3, 4, 6, 8, 5, 2, 2, 7 (vorher 95)?
3. Welche zwei Vorteile hat das Vermeiden des Sprungs außer der Taktersparnis?

<details><summary>Lösung</summary>

1. 7 Befehle + 0 Bubbles (`addi r1` steht zwischen Load und Verwendung) + 1 (`bra`) = **8 Takte**, immer gleich.
2. 8 · 8 = 64, dazu letztes `beq` (3), `jmp` (3) und 4 Auslauf: **74 Takte** statt 95 (Simulator: `k06_branchless.s`).
3. Es gibt keine **Fehlvorhersagen** mehr, die auf großen Out-of-Order-Prozessoren viel mehr als 2 Takte kosten. Und der Schleifenrumpf ist ein **großer Basic Block**, den Compiler und Hardware frei umsortieren können (I02). Außerdem ist die Laufzeit unabhängig von den Daten.
</details>

## Klausur
Stil von **F26 A1 F3, F7–F10**, **F21 F10–F12**. Siehe auch C04 und I05.
