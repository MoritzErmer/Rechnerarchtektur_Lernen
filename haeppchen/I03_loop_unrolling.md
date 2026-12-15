# I03 · Loop Unrolling

8 min · zurück: [I02](I02_statischer_schedule.md) · weiter: [I04](I04_renaming_statisch.md)

## Ziel
Eine Schleife abrollen und den Gewinn abschätzen.

## Erklärung
**Loop Unrolling**: Der Schleifenrumpf wird k-mal hintereinander kopiert, die Schleife läuft k-mal seltener.
- Weniger Schleifen-Overhead (Zählerupdate, Sprung) pro Element.
- **Größere Basic Blocks**: mehr unabhängige Befehle, die der Compiler umsortieren kann.

Voraussetzung: Die Anzahl der Iterationen ist durch k teilbar (sonst braucht man eine Restschleife). Zeiger-Inkremente fasst man zusammen und gleicht über Offsets aus.

Grenzen: Der Code wird länger (Befehlscache!), man braucht mehr Register, und bei datenabhängigen Sprüngen im Rumpf bleiben diese Sprünge erhalten.

## Aufgabe
Rolle die fußgesteuerte Summenschleife zweimal ab (Länge gerade). Wie viele Takte braucht ein Durchlauf (2 Elemente) ohne Sprungvorhersage, wie viele pro Element?
```ikr
loop:    ldd  r5 := (r1,0)
         addi r1 := r1,#1
         add  r3 := r3,r5
         addi r2 := r2,#-1
         bne  r2,loop
```
(Original: 5 Befehle + 2 Straftakte = 7 Takte pro Element.)

<details><summary>Lösung</summary>

```ikr
loop:    ldd  r5 := (r1,0)
         ldd  r6 := (r1,1)
         addi r1 := r1,#2
         add  r3 := r3,r5
         add  r3 := r3,r6
         addi r2 := r2,#-2
         bne  r2,loop
```
Keine Bubble: Zwischen jedem Load und seiner Verwendung steht ein anderer Befehl. 7 Befehle + 2 Straftakte = **9 Takte pro Durchlauf**, also **4,5 pro Element** statt 7.
</details>

## Klausur
**F21 F8** (Loop Unrolling anwenden und bewerten).

## Kurzfragen
<details><summary>Warum eignet sich eine Schleife mit konstant 32 Iterationen gut für Loop Unrolling? (F21 A1 F8a)</summary>

Die Anzahl der Iterationen ist konstant und gerade (auch durch 4, 8, 16 teilbar), es braucht keine Restschleife.
</details>

<details><summary>Warum bringt Loop Unrolling manchmal kaum etwas? (F21 A1 F8e)</summary>

Wenn echte Datenabhängigkeiten (RAW) zwischen den Iterationen die Parallelität begrenzen.
</details>

<details><summary>Was sind die Vorteile von Loop Unrolling?</summary>

Weniger Schleifen-Overhead (Zähler, Sprünge, Straftakte), größerer Basic Block mit mehr Befehlen zum Parallelisieren.
</details>

<details><summary>Was kostet Loop Unrolling?</summary>

Mehr Programmspeicher, mehr Register (für Renaming), eine Restschleife, wenn die Iterationszahl nicht durch k teilbar ist.
</details>
