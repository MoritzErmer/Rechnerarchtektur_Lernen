# J05 · Referenzzählung

8 min · zurück: [J04](J04_tricolor.md) · weiter: [K01](K01_suche_takte.md)

## Ziel
Referenzzähler von Hand aktualisieren und die Grenze des Verfahrens kennen.

## Erklärung
**Reference Counting**: Jedes Objekt hat einen Zähler, wie viele Zeiger auf es zeigen (auch aus der Wurzelmenge). Wird ein Zeiger umgesetzt:
1. Zähler des **neuen** Ziels +1,
2. Zähler des **alten** Ziels −1; erreicht er 0, wird das Objekt gelöscht und die Zähler aller seiner Ziele werden −1 (rekursiv).

Vorteile: Speicher wird sofort frei, keine langen Pausen.
Nachteile: Aufwand bei **jeder** Zeigerzuweisung, Zähler brauchen Platz, und **zyklische Strukturen** werden nie frei (die Objekte zählen sich gegenseitig).

Optimierung (Deferred Reference Counting): Zeiger in Registern und auf dem Stapel nicht mitzählen. Dann darf ein Objekt mit Zähler 0 erst gelöscht werden, wenn auch Stapel und Register keine Referenz mehr enthalten.

## Aufgabe
Objekte und Zeiger aus J03 (R → A, B · A → C · B → C, D · D → A · E → F · F → E), die Wurzel zeigt auf R.
1. Gib alle Referenzzähler an (Wurzelzeiger mitzählen).
2. Die Wurzel gibt R auf. Was wird gelöscht? Was bleibt übrig?

<details><summary>Lösung</summary>

1. R: 1, A: 2 (von R und D), B: 1, C: 2 (von A und B), D: 1, E: 1, F: 1.
2. R → 0, gelöscht. Dann A: 1, B: 0 → B gelöscht. Dann C: 1, D: 0 → D gelöscht → A: 0 → A gelöscht → C: 0 → C gelöscht. **Alles außer E und F** wird gelöscht. E und F behalten Zähler 1, obwohl sie unerreichbar sind: das **Zyklus-Problem**.
</details>

## Klausur
**F22 A2 F8–F12** (Zähler angeben, Löschen, Code zum Anpassen der Zähler).

## Kurzfragen
<details><summary>Welches Problem hat Reference Counting? (F22 A2 F9c)</summary>

Speicher von zyklischen Strukturen wird nie zurückgegeben, weil die Zähler nicht auf 0 fallen.
</details>

<details><summary>Was muss Code beim Kopieren eines Zeigers tun?</summary>

Zähler des neuen Ziels erhöhen (wenn nicht Null-Zeiger), Zähler des alten Ziels erniedrigen und bei 0 das Objekt löschen.
</details>

<details><summary>Was muss man bei Deferred Reference Counting beachten, wenn ein Zähler 0 wird? (F22 A2 F12b)</summary>

Das Objekt darf erst gelöscht werden, wenn auch Stapel und Registersatz keine Referenz mehr darauf enthalten.
</details>

<details><summary>Vorteil und Nachteil von Copying Collection?</summary>

Vorteil: Heap danach kompakt, Aufwand nur für lebende Objekte. Nachteil: Nur die halbe Kapazität nutzbar, Objekte werden verschoben.
</details>

<details><summary>Warum lohnt sich Generational Garbage Collection?</summary>

Die meisten Objekte sterben jung. Häufiges Sammeln der kleinen jungen Generation gibt viel Speicher mit wenig Aufwand frei.
</details>
