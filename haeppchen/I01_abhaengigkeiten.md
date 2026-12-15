# I01 · RAW, WAR, WAW und der Abhängigkeitsgraph

10 min · zurück: [H04](H04_cache_tlb_parallel.md) · weiter: [I02](I02_statischer_schedule.md)

## Ziel
Alle Datenabhängigkeiten einer Befehlsfolge finden und als Graph zeichnen.

## Erklärung
Zwischen zwei Befehlen i (früher) und j (später) über ein Register r:
- **RAW** (read after write, echte Datenabhängigkeit): i schreibt r, j liest r. j braucht das Ergebnis.
- **WAR** (write after read, Antiabhängigkeit): i liest r, j schreibt r. j darf r nicht überschreiben, bevor i gelesen hat.
- **WAW** (write after write, Ausgangsabhängigkeit): beide schreiben r. Am Ende muss der Wert von j stehen.

WAR und WAW heißen **Namensabhängigkeiten**: Sie entstehen nur, weil dasselbe Register wiederverwendet wird. Mit Register Renaming verschwinden sie (I04).

Im **Datenabhängigkeitsgraph** ist jeder Befehl ein Knoten (Zeilennummer), jede Abhängigkeit eine Kante, typisch in drei Farben für RAW, WAR, WAW. Gezählt werden nur **direkte** Abhängigkeiten: zum letzten Schreiber vor dem Lesen.

## Aufgabe
Gib alle Abhängigkeiten (Typ, Register, von → nach) an:
```ikr
1  ldd  r5 := (r1,0)
2  ldd  r6 := (r1,1)
3  add  r7 := r5,r6
4  addi r1 := r1,#2
5  std  (r2,0) := r7
6  addi r5 := r7,#1
7  add  r2 := r2,r5
```

<details><summary>Lösung</summary>

- **RAW**: 1 → 3 (r5), 2 → 3 (r6), 3 → 5 (r7), 3 → 6 (r7), 6 → 7 (r5).
- **WAR**: 1 → 4 (r1), 2 → 4 (r1), 3 → 6 (r5), 5 → 7 (r2).
- **WAW**: 1 → 6 (r5).

Achtung bei 7: `r5` kommt von 6, nicht von 1. Gezählt wird nur der letzte Schreiber davor.
</details>

## Klausur
In fast jeder Klausur: **F19 F6, F22 F4/F5, F23 A2 F7, F24 A2 F7, F25 F12, H18 F6/F7**.

## Kurzfragen
<details><summary>Was ist eine Antiabhängigkeit?</summary>

WAR: Ein späterer Befehl schreibt ein Register, das ein früherer Befehl noch lesen muss.
</details>

<details><summary>Was ist eine Ausgangsabhängigkeit?</summary>

WAW: Zwei Befehle schreiben dasselbe Register, die Reihenfolge der Schreibvorgänge muss erhalten bleiben.
</details>

<details><summary>Welche Abhängigkeiten lassen sich durch Register Renaming entfernen?</summary>

Nur WAR und WAW (Namensabhängigkeiten). RAW ist echt, der Wert fließt tatsächlich.
</details>

<details><summary>Dürfen zwei Befehle, die nur über WAR verbunden sind, im selben Takt ausgeführt werden? (F21 A1 F6a)</summary>

Ja. Der frühere Befehl liest seine Operanden zu Beginn, der spätere schreibt erst am Ende.
</details>

<details><summary>Warum darf ein Befehl, der über RAW von einem anderen abhängt, nicht in dieselbe Gruppe? (F21 A1 F6b)</summary>

Er braucht das Ergebnis, das der andere erst im selben Takt berechnet.
</details>

<details><summary>Was ist der kritische Pfad im Abhängigkeitsgraphen?</summary>

Der längste Pfad über RAW-Kanten (mit Latenzen). Er bestimmt die minimale Ausführungszeit bei unendlich vielen Ausführungseinheiten.
</details>
