# K02 · Klausurtraining: Sprungvorhersage durchgerechnet

15 min · zurück: [K01](K01_suche_takte.md) · weiter: [K03](K03_cache_komplett.md)

## Ziel
Takte, Sprungverhalten und Vorhersagetabellen für ein Programm komplett bestimmen.

## Erklärung
Aufgabe im Stil von **F23 A1 „Sprungvorhersage“** (eigene Aufgabe). Ungerade Zahlen zählen, Array 3, 4, 6, 8, 5, 2, 2, 7 (`r2` = 8). Das Programm beginnt bei Adresse $200 (Zeile 1 = $200).

```ikr
1 loop:   beq   r2,ende
2         ldd   r5 := (r1,0)
3         and0i r6 := r5,#1
4         beq   r6,gerade
5         addi  r10 := r10,#1
6 gerade: addi  r1 := r1,#1
7         addi  r2 := r2,#-1
8         bra   loop
9 ende:   jmp   r31
```

## Aufgabe
1. Takte einer Iteration bei ungerader und bei gerader Zahl (ohne Sprungvorhersage)?
2. Takte für das ganze Array (4 Takte Auslauf)?
3. Wie oft verzweigen die Sprünge in Zeile 1, 4 und 8?
4. Welche Sprünge lassen sich gut vorhersagen?
5. Wie oft liegt ein 1-Bit- bzw. 2-Bit-BPB beim Sprung in Zeile 4 falsch (Start 0 bzw. 00)?
6. Wie viele Einträge braucht ein BPB mindestens, damit Zeile 1 und 4 kollisionsfrei liegen?

<details><summary>Lösung</summary>

1. Ungerade: 8 Befehle + 1 Bubble (`ldd` → `and0i`) + 1 (`bra`) = **10**. Gerade: 7 Befehle + 1 Bubble + 2 (`beq` in 4) + 1 (`bra`) = **11**.
2. 3 · 10 + 5 · 11 = 85, dann letztes `beq` (1 + 2) und `jmp` (1 + 2) und 4 Auslauf: **95 Takte**.
3. Zeile 1: **1-mal** (beim Verlassen). Zeile 4: **5-mal** (gerade Zahlen). Zeile 8: **8-mal**.
4. Zeile 1 (fast nie verzweigt) und Zeile 8 (unbedingt) gut. Zeile 4 ist **datenabhängig**: schlecht.
5. 1-Bit: Einträge 0 1 1 1 0 1 1 0 → **4-mal** falsch. 2-Bit: 00 01 11 11 10 11 11 10 → ebenfalls **4-mal** (F02, F03).
6. Zeile 1 = $200 (…0), Zeile 4 = $203 (…1): Mit **1 Index-Bit (2 Einträgen)** liegen sie schon getrennt.
</details>

## Klausur
Stil von **F23 A1**, Zahlen mit Simulator (`k03_ungerade.s`) und Skript geprüft. Die branchless Variante folgt in K06.
