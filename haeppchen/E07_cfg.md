# E07 · Control Flow Graph und Basic Blocks

7 min · zurück: [E06](E06_kopf_fuss_takte.md) · weiter: [E08](E08_best_worst_case.md)

## Ziel
Ein Programm in Basic Blocks zerlegen und den Control Flow Graph zeichnen.

## Erklärung
Ein **Basic Block** ist eine Befehlsfolge ohne Sprung hinein (außer am Anfang) und ohne Sprung hinaus (außer am Ende). Er wird also immer ganz oder gar nicht ausgeführt.

Rezept:
1. **Anführer** markieren: der erste Befehl, jedes Sprungziel, jeder Befehl direkt nach einem Sprung.
2. Jeder Anführer beginnt einen Block, der bis vor den nächsten Anführer geht.
3. Kanten: vom Blockende zum Sprungziel und, bei bedingten Sprüngen, auch zum nächsten Block (Durchfallen). Nach `bra`/`jmp` gibt es kein Durchfallen.

Basic Blocks sind wichtig, weil ein Compiler (oder ein In-Order-Prozessor) Befehle nur innerhalb eines Blocks frei umsortieren kann (Block I).

## Aufgabe
Zerlege das Programm aus E04 in Basic Blocks und gib die Kanten an.
```ikr
1        add  r3 := r0,r0
2 loop:  beq  r2,ende
3        ldd  r5 := (r1,0)
4        add  r3 := r3,r5
5        addi r1 := r1,#1
6        addi r2 := r2,#-1
7        bra  loop
8 ende:  jmp  r31
```

<details><summary>Lösung</summary>

Anführer: 1 (erster Befehl), 2 (Ziel von `bra`), 3 (nach `beq`), 8 (Ziel von `beq`, nach `bra`).

Blöcke: **{1}**, **{2}**, **{3–7}**, **{8}**.

Kanten: {1} → {2}; {2} → {3–7} (nicht verzweigt) und {2} → {8} (verzweigt); {3–7} → {2} (`bra`). {8} endet mit `jmp r31` (Rücksprung zum Aufrufer).
</details>

## Klausur
**F19 F5, F20 F2, F21 F2, F23 A2 F5, F25 A2 F2, H18 F5:** CFG zeichnen kommt in fast jeder Klausur.

## Kurzfragen
<details><summary>Was ist ein Basic Block?</summary>

Eine Befehlsfolge mit genau einem Eingang (erster Befehl) und einem Ausgang (letzter Befehl): kein Sprungziel mitten drin, kein Sprung vor dem Ende.
</details>

<details><summary>Wo beginnt ein neuer Basic Block?</summary>

Am Programmanfang, an jedem Sprungziel und beim Befehl direkt nach einem Sprungbefehl.
</details>

<details><summary>Warum sind große Basic Blocks gut für das Scheduling?</summary>

Innerhalb eines Basic Blocks dürfen Befehle frei (nur durch Datenabhängigkeiten beschränkt) umsortiert und parallel ausgeführt werden. Mehr Befehle pro Block = mehr Parallelität.
</details>
