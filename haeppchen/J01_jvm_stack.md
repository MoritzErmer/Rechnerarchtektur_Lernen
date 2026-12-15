# J01 · Die JVM als Stackmaschine

7 min · zurück: [I10](I10_value_prediction_trace.md) · weiter: [J02](J02_speicherverwaltung.md)

## Ziel
Einen Ausdruck in Befehle für eine Stackmaschine übersetzen und von Hand ausführen.

## Erklärung
Die **Java Virtual Machine** ist eine **Stackmaschine** (Nulladressmaschine): Rechenbefehle haben keine Operanden, sie nehmen ihre Werte vom **Operandenstapel** und legen das Ergebnis wieder darauf.

Wichtige Befehle (Auswahl):
- `iload n` / `istore n`: lokale Variable n auf den Stapel legen / vom Stapel speichern
- `iconst k` (bzw. `bipush k`): Konstante k auflegen
- `iadd`, `isub`, `imul`: die beiden obersten Werte verknüpfen

Übersetzungsregel für Ausdrücke: **Postfix-Reihenfolge**, erst die Operanden, dann der Operator.

Vorteile: kompakter, plattformunabhängiger Code. Ein JIT-Compiler übersetzt ihn zur Laufzeit in Registercode.

## Aufgabe
Lokale Variablen: a in 1, b in 2, c in 3, x in 4.
1. Übersetze `x = a * (b + c) - 2`.
2. Wie hoch wird der Operandenstapel höchstens?

<details><summary>Lösung</summary>

1. ```
iload 1      ; a
iload 2      ; a, b
iload 3      ; a, b, c
iadd         ; a, b+c
imul         ; a*(b+c)
iconst 2     ; a*(b+c), 2
isub         ; a*(b+c)-2
istore 4
```
2. Höchstens **3** Werte (nach `iload 3`).
</details>

## Klausur
Skript Kap. 4.2, F20 A2 (Code für eine Nulladressmaschine erzeugen).

## Kurzfragen
<details><summary>Warum nennt man die JVM eine Nulladressmaschine?</summary>

Arithmetische Befehle haben keine Operandenadressen, sie beziehen sich implizit auf den Operandenstapel.
</details>

<details><summary>Warum braucht die JVM Garbage Collection?</summary>

Es gibt Befehle zum Erzeugen von Objekten und Arrays, aber keine zum Löschen.
</details>

<details><summary>Was steht im Constant Pool?</summary>

Konstanten (Zahlen, Strings), Klassennamen, Feld- und Methodenreferenzen. Befehle verweisen per Index darauf.
</details>

<details><summary>Welche Prüfungen macht die JVM zur Laufzeit?</summary>

Arraygrenzen, Dereferenzieren von Null-Zeigern, Typkompatibilität (wenn erst zur Laufzeit möglich).
</details>

<details><summary>Was bedeutet „abstrakter Prozessor“?</summary>

Die Spezifikation legt nur die Schnittstelle (Befehlssatz, Verhalten) fest, nicht wie sie implementiert wird.
</details>
