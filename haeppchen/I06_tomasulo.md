# I06 · Dynamisches Scheduling und Register Renaming nach Tomasulo

10 min · zurück: [I05](I05_predication.md) · weiter: [I07](I07_reorder_buffer.md)

## Ziel
Dynamisches Register Renaming über mehrere Schleifeniterationen durchführen und den Schedule ablesen.

## Erklärung
Beim **dynamischen Scheduling** ordnet die Hardware die Befehle zur Laufzeit um:
- Der Dekoder gibt jedem Befehl einen neuen **Namen** (x0, x1, …) für sein Ergebnis, auch Sprüngen und Stores (sie belegen einen Platz im Reorder Buffer).
- Quelloperanden werden auf den Namen des **letzten** Erzeugers umgeschrieben.
- Befehle warten in **Reservation Stations**, bis ihre Operanden da sind, und starten dann, egal in welcher Reihenfolge.
- Ergebnisse gehen über den **Common Data Bus** an alle wartenden Befehle.

So gibt es nur noch RAW-Abhängigkeiten. Mit Sprungvorhersage überlappen sich sogar aufeinanderfolgende Schleifeniterationen.

```ikr
loop:    ldd  r5 := (r1,0)
         addi r1 := r1,#1
         add  r3 := r3,r5
         addi r2 := r2,#-1
         bne  r2,loop
```

## Aufgabe
1. Wende Register Renaming auf zwei Iterationen an (Namen x0, x1, …).
2. Gib einen Schedule an (unendlich viele Einheiten, alle Latenzen 1 Takt, Sprünge richtig vorhergesagt).
3. Wie viele Takte braucht eine Iteration im eingeschwungenen Zustand effektiv?

<details><summary>Lösung</summary>

1. ```ikr
x0  ldd  x0 := (r1,0)
x1  addi x1 := r1,#1
x2  add  x2 := r3,x0
x3  addi x3 := r2,#-1
x4  bne  x3,loop
x5  ldd  x5 := (x1,0)
x6  addi x6 := x1,#1
x7  add  x7 := x2,x5
x8  addi x8 := x3,#-1
x9  bne  x8,loop
```
2. Takt 1: x0, x1, x3 · Takt 2: x2, x4, x5, x6, x8 · Takt 3: x7, x9.
3. Jede Iteration hängt nur über drei kurze Ketten (r1, r2, r3) von der vorherigen ab, jede mit einem Befehl pro Iteration. Im eingeschwungenen Zustand also **1 Takt pro Iteration**.
</details>

## Klausur
**F19 F9/F10, F20 F7, F22 F7/F8, F23 A2 F10, F24 A2 F13, F25 F13, F25 A2 F8/F9**.

## Kurzfragen
<details><summary>Wie berücksichtigt eine out-of-order-Implementierung RAW, WAR und WAW über Register? (F24 A1 F7)</summary>

RAW über Register Renaming und Reservation Stations: Befehle warten, bis ihre Operanden verfügbar sind. WAR und WAW sind Namensabhängigkeiten und existieren nach dynamischem Renaming nicht mehr.
</details>

<details><summary>Warum brauchen auch Sprungbefehle einen Namen?</summary>

Der Name ist mit einer Ressource verbunden (Reservation Station, Reorder-Buffer-Eintrag), die auch Befehle ohne Zielregister brauchen.
</details>

<details><summary>Was ersetzt bei Tomasulo die Forwarding-Multiplexer der 5-Stufen-Pipeline? (H20 A2 F12a)</summary>

Multiplexer in den Reservation Stations: Stimmt der Name eines Operanden mit einem Ergebnis auf dem CDB überein, wird der Name durch den Wert ersetzt.
</details>

<details><summary>Warum lässt sich Tomasulo nicht auf Speicherabhängigkeiten anwenden? (F26 A2 F9b)</summary>

Die Speicheradresse ist beim Dekodieren unbekannt (im Gegensatz zur Registernummer), also kann man sie dort nicht umbenennen.
</details>

<details><summary>Wozu verwendet man Register Renaming? (F25 A1 F14a)</summary>

Um Namensabhängigkeiten (WAR, WAW) aufzulösen.
</details>
