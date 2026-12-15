# F04 · Correlating Branch Predictor

7 min · zurück: [F03](F03_bpb_2bit.md) · weiter: [F05](F05_btc.md)

## Ziel
Erklären, wie die Global Branch History Korrelationen zwischen Sprüngen ausnutzt.

## Erklärung
Manche Sprünge hängen vom Verhalten **vorheriger** Sprünge ab:
```c
if (x % 4 == 0) ...     // Sprung A
if (x % 2 == 0) ...     // Sprung B
```
Ist x durch 4 teilbar, ist es auch gerade: A sagt etwas über B.

**Correlating Predictor**: Ein n Bit breites Schieberegister, die **Global Branch History**, speichert das Verhalten der letzten n Sprünge (irgendwelcher Sprünge). Es wählt einen von 2ⁿ BPBs aus, die mit der Befehlsadresse indiziert werden. Jeder Sprung hat damit je nach Vorgeschichte einen eigenen Eintrag.

Mit n = 1 gibt es zwei BPBs: BPB0 (letzter Sprung nicht verzweigt) und BPB1 (letzter Sprung verzweigt). Das senkt die Fehlerrate in vielen Fällen deutlich (bis etwa 50 % weniger Fehler).

## Aufgabe
```c
if (a == 0) a = 1;    // Sprung 1
if (b == 0) b = 1;    // Sprung 2
if (a != b) ...       // Sprung 3
```
In Assembler springt Sprung 1 **über** die Zuweisung, wenn a ≠ 0 (entsprechend Sprung 2).
1. Wie hängt Sprung 3 von Sprung 1 und 2 ab?
2. Wie viele Bit Global History braucht man mindestens, um das voll auszunutzen?

<details><summary>Lösung</summary>

1. Verzweigen Sprung 1 und 2 beide **nicht**, wurde a = 1 und b = 1 gesetzt. Dann ist a = b, und das Verhalten von Sprung 3 steht fest.
2. **2 Bit**: Für Sprung 3 muss das Verhalten der **beiden** vorherigen Sprünge bekannt sein.
</details>

## Klausur
**F23 F9–F12** (genau dieser Typ: Korrelation erklären, Bits der History bestimmen).

## Kurzfragen
<details><summary>Was speichert die Global Branch History?</summary>

Das Verhalten (verzweigt/nicht verzweigt) der letzten n ausgeführten bedingten Sprünge, egal welche Sprünge das waren, als n-Bit-Schieberegister.
</details>

<details><summary>Wozu dient die Global Branch History beim Correlating Predictor?</summary>

Sie wählt einen von 2ⁿ Prediction-Buffern (bzw. Einträgen) aus. So bekommt ein Sprung je nach Verhalten der vorherigen Sprünge eine eigene Vorhersage.
</details>

<details><summary>Wie viel besser sind Correlating Predictors typischerweise?</summary>

Laut Skript bis zu 50 % weniger Fehlvorhersagen als ein Predictor ohne Korrelation.
</details>
