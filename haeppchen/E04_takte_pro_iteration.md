# E04 · Rezept: Takte pro Iteration

8 min · zurück: [E03](E03_straftakte.md) · weiter: [E05](E05_umsortieren.md)

## Ziel
Die Takte einer Schleifeniteration sicher zusammenzählen.

## Erklärung
Rezept für die klassische 5-Stufen-Pipeline ohne Sprungvorhersage:

**Takte = ausgeführte Befehle + Bubbles (Read after Load) + Straftakte (verzweigende Sprünge)**

1. Welche Befehle laufen in diesem Durchgang wirklich? (Pfad durch die Schleife)
2. Bubbles: jeder Load, dessen Ergebnis der direkt folgende Befehl in EX braucht: +1.
3. Straftakte: jeder **verzweigende** Sprung: `bra/bsr` +1, `bcc/jmp/jsr` +2.

So sieht die Musterlösung aus: „8 Befehle + 1 RAW + 5 Branch Delay = 14 Takte“.

Beispiel (Summe eines Arrays):
```ikr
         add  r3 := r0,r0
loop:    beq  r2,ende
         ldd  r5 := (r1,0)
         add  r3 := r3,r5
         addi r1 := r1,#1
         addi r2 := r2,#-1
         bra  loop
ende:    jmp  r31
```

## Aufgabe
1. Wie viele Takte braucht eine Iteration (beq verzweigt nicht)?
2. Wie viele Takte braucht das ganze Programm für 4 Elemente? Zähle am Ende 4 Takte Pipeline-Auslauf dazu.

<details><summary>Lösung</summary>

1. 6 Befehle + 1 Bubble (`ldd` → `add`) + 1 Straftakt (`bra`) = **8 Takte**.
2. Ausgeführt: `add` (1) + 4 × 6 Schleifenbefehle + letztes `beq` (1) + `jmp` (1) = **27 Befehle**. Bubbles: 4. Straftakte: 4 × `bra` (4) + letztes `beq` verzweigt (2) + `jmp` (2) = 8. Zusammen 27 + 4 + 8 + 4 = **43 Takte**.

Der Simulator bestätigt das: `./sim.sh am_rechner/aufgaben/e04_takte.s` zeigt 8 Takte pro Durchlauf und 43 Takte gesamt.
</details>

## Klausur
In jeder Klausur: **H18, F19 F4, F20 F6, F21 F5, F23 F2, F24 A2 F5, F25 A2 F5, F26**. Das wichtigste Rezept des ganzen Fachs.

## Kurzfragen
<details><summary>Wie viele Straftakte kostet ein verzweigender bedingter Sprung ohne Sprungvorhersage?</summary>

2 Takte (Entscheidung in EX, zwei bereits geholte Befehle werden verworfen).
</details>

<details><summary>Wie viele Straftakte kosten bra und jmp ohne Sprungvorhersage?</summary>

`bra`/`bsr`: 1 Takt (Ziel in DC bekannt). `jmp`/`jsr`: 2 Takte (Ziel erst in EX bekannt).
</details>

<details><summary>Was bedeutet „Canceling Branches“?</summary>

Die Pipeline holt nach einem Sprung einfach die folgenden Befehle (predict not taken). Verzweigt der Sprung, werden diese Befehle annulliert. Das kostet die Straftakte.
</details>

<details><summary>Wie setzt sich die Taktzahl einer Iteration zusammen?</summary>

Anzahl ausgeführter Befehle auf dem Pfad + Read-after-Load-Bubbles + Straftakte der verzweigenden Sprünge.
</details>
