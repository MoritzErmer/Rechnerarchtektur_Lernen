# K07 · Klausurtraining: Garbage Collection

15 min · zurück: [K06](K06_branchless_komplett.md) · weiter: [U01](U01_stapel_warum.md)

## Ziel
Mark-Sweep, Farben, Barrieren und Referenzzählung an einem Objektgraphen komplett durchrechnen.

## Erklärung
Aufgabe im Stil von **F22 A2** (eigene Aufgabe). Wurzelmenge: R1 → X, R2 → Y. Zeiger (von links nach rechts):

- X → Z, W
- Y → W
- W → V
- V → X
- Z: keine Zeiger
- Q → P, P → U, U → Q (ein Kreis, auf den keine Wurzel zeigt)

## Aufgabe
1. Mark-Phase mit Mark-Stack (Konvention wie J03): Schritte, neu markierte Objekte, Stapel.
2. Welche Objekte gibt die Sweep-Phase frei?
3. Nach Schritt 3: welche Objekte sind schwarz, grau, weiß?
4. Jetzt schreibt der Mutator einen Zeiger auf Z in Y. Ist die Invariante verletzt? Kann der GC trotzdem korrekt fertig werden?
5. Referenzzähler aller Objekte (Wurzeln mitzählen)? Was passiert, wenn erst R2 und dann R1 auf null gesetzt wird?

<details><summary>Lösung</summary>

1. | Schritt | neu markiert | Mark-Stack |
|---|---|---|
| 1 | X, Y | X, Y |
| 2 | W | X, W |
| 3 | V | X, V |
| 4 | – | X |
| 5 | Z | Z |
| 6 | – | – |
2. **Q, P, U**.
3. Schwarz: **Y, W**. Grau: **X, V**. Weiß: **Z, Q, P, U**.
4. Ja: Y ist schwarz und zeigt jetzt auf das weiße Z. Trotzdem geht hier nichts verloren, weil Z weiterhin über das **graue X** erreichbar ist (wie F22 F7). Gefährlich wird es erst, wenn der Mutator zusätzlich den Zeiger X → Z löscht.
5. X: 2 (R1, V), Y: 1, Z: 1, W: 2 (X, Y), V: 1, Q: 1, P: 1, U: 1.
   R2 = null: Y → 0, gelöscht, dadurch W → 1. R1 = null: X → 1 (V zeigt noch darauf). **Nichts weiter wird gelöscht**: X → W → V → X ist ein Kreis, genau wie Q → P → U → Q. Referenzzählung findet zyklischen Müll nicht.
</details>

## Klausur
Stil von **F22 A2 F4–F9** (Mark-Stack, Farben, Barrieren, Referenzzähler, Zyklen).
