# H04 · Cache und TLB parallel nutzen

6 min · zurück: [H03](H03_tlb.md) · weiter: [I01](I01_abhaengigkeiten.md)

## Ziel
Erklären, wie Cachezugriff und Adressumsetzung gleichzeitig ablaufen können.

## Erklärung
Hintereinander (erst TLB, dann Cache) würde die ME-Stufe zu lang. Trick: **virtuell indiziert, physikalisch getaggt**.

- Der **Index** und der Zeilen-Offset des Caches stammen nur aus dem **Seitenoffset**. Der ist virtuell und physikalisch gleich.
- Also kann der Cache mit dem Index schon gelesen werden, während der TLB die Seitennummer in die Rahmennummer umsetzt.
- Am Ende wird der gelesene physikalische Tag mit der Rahmennummer aus dem TLB verglichen.

Bedingung: Index-Bits + Offset-Bits ≤ Bits des Seitenoffsets. Größere Caches bei gleicher Seitengröße gehen nur über mehr Assoziativität.

## Aufgabe
Seiten haben 1024 Wörter (10 Bit Offset), Cachezeilen 8 Wörter.
1. Wie viele Zeilen darf ein Direct-Mapped Cache höchstens haben, damit Zugriff und Umsetzung parallel laufen können? Wie groß ist er dann?
2. Wie groß darf ein 4-fach mengenassoziativer Cache unter derselben Bedingung werden?

<details><summary>Lösung</summary>

1. Offset 3 Bit, für den Index bleiben 10 − 3 = **7 Bit → 128 Zeilen = 1024 Wörter** (eine Seite).
2. Der Index wählt eine Menge von 4 Zeilen: 128 Mengen · 4 Wege · 8 Wörter = **4096 Wörter**.
</details>

## Klausur
Skript Kap. 2.3.4 (Bild mit Tag_v, Index, CLO).
