# G05 · Schreiben: Write Through, Copy Back, Write Allocate

7 min · zurück: [G04](G04_assoziativ.md) · weiter: [G06](G06_drei_cs.md)

## Ziel
Die Schreibstrategien unterscheiden und sagen, wann ein Dirty-Bit nötig ist.

## Erklärung
Was passiert bei einem Store?
- **Write Through**: Der Cache **und** der Hauptspeicher werden geschrieben. Einfach, Speicher immer aktuell, aber viel Speicherverkehr (meist mit Schreibpuffer).
- **Copy Back** (Write Back): Nur der Cache wird geschrieben, die Zeile wird als **dirty** markiert. Erst beim Verdrängen wird sie zurückgeschrieben. Weniger Verkehr, braucht ein **Dirty-Bit** pro Zeile.

Bei einem **Write Miss**:
- **Write Allocate**: Zeile laden, dann wie ein Hit schreiben (passt zu Copy Back).
- **No Write Allocate**: Direkt in den Speicher schreiben, Zeile nicht laden (passt zu Write Through).

Ein reiner Befehlscache wird nie beschrieben: Er braucht kein Dirty-Bit.

## Aufgabe
1. Ein Cache-Bild zeigt pro Zeile die Felder valid, dirty, tag. Welche Strategie verwendet er?
2. Braucht ein Write-Through-Cache Dirty-Bits?
3. Beim Kopieren aus G03 (Fall 1, alle Misses) mit Copy Back: Warum entstehen zusätzlich Schreibzugriffe auf den Hauptspeicher?

<details><summary>Lösung</summary>

1. **Copy Back**: Das Dirty-Bit ist nur dafür nötig.
2. **Nein**, der Speicher ist immer aktuell, eine Zeile kann ohne Zurückschreiben verdrängt werden.
3. Jede B-Zeile wird durch `std` dirty und gleich danach von A verdrängt: Sie muss **zurückgeschrieben** werden, bevor A geladen wird. Der Konflikt kostet also doppelt.
</details>

## Klausur
**F25 F6** (Write Through oder Copy Back? Begründung), **F26 A2 F6** (braucht der Cache Dirty-Bits?).

## Kurzfragen
<details><summary>Woran erkennt man an einem Cache-Bild, dass Copy Back verwendet wird? (F25 A1 F6b)</summary>

Der Cache hat Dirty-Bits. Sie kennzeichnen Worte, die aktueller sind als im Hauptspeicher.
</details>

<details><summary>Welchen Vorteil haben vier Dirty-Bits pro Zeile gegenüber einem? (F25 A1 F6d)</summary>

Beim Ersetzen muss nicht immer die ganze Zeile zurückgeschrieben werden, sondern nur die geänderten Worte.
</details>

<details><summary>Benötigt ein Write-Back-Cache Dirty-Bits? (F26 A2 F6)</summary>

Ja. Sonst wüsste man beim Verdrängen nicht, ob die Zeile in den Hauptspeicher zurückgeschrieben werden muss.
</details>

<details><summary>Was macht Write Allocate bei einem Store-Miss?</summary>

Die Zeile wird zuerst in den Cache geladen und dann im Cache beschrieben.
</details>

<details><summary>Nachteil von Write Through?</summary>

Jeder Store erzeugt einen Hauptspeicherzugriff, viel Busverkehr. Abhilfe: Schreibpuffer.
</details>
