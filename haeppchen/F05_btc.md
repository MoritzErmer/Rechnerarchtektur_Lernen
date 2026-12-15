# F05 · Branch Target Cache

7 min · zurück: [F04](F04_correlating.md) · weiter: [F06](F06_ras.md)

## Ziel
Erklären, warum ein BPB allein nicht reicht, und einen Branch Target Cache dimensionieren.

## Erklärung
Ein BPB sagt nur **ob** gesprungen wird. Das **Ziel** steht aber erst in DC fest, also kostet selbst ein richtig vorhergesagter Sprung einen Takt.

**Branch Target Cache** (BTC) in der IF-Stufe: Einträge mit Valid, Tag (Befehlsadresse) und vorhergesagtem Ziel-PC. Trifft der PC einen Eintrag, holt IF im nächsten Takt schon vom Ziel. Eingetragen werden nur Sprünge, die **verzweigen**.

Zusammenspiel: Der BPB enthält alle bedingten Sprünge (auch die nicht verzweigenden), der BTC nur verzweigende. Deshalb wählt man den BPB oft größer (er ist auch billiger, weil er keine Tags und Ziele speichert).

Kollisionsfrei heißt: Alle betroffenen Sprünge liegen an Adressen mit verschiedenen Indizes (untere Bits der Adresse).

## Aufgabe
Ein Schleifenrumpf enthält drei bedingte Sprünge an den Adressen $105, $107, $10A und ein `bra` bei $10C. Nur `bra` und der Sprung bei $107 verzweigen regelmäßig.
1. Wie viele Index-Bits braucht ein BPB mindestens, damit die drei bedingten Sprünge kollisionsfrei liegen?
2. Und ein BTC, in den nur die verzweigenden Sprünge ($107, $10C) kommen?

<details><summary>Lösung</summary>

1. Untere Bits: $105 = …0101, $107 = …0111, $10A = …1010. Mit **1 Bit**: 1, 1, 0 → Kollision. Mit **2 Bit**: 01, 11, 10 → kollisionsfrei. Also mindestens **2 Bit** (4 Einträge).
2. $107 = …0111, $10C = …1100. Mit **1 Bit**: 1 und 0 → kollisionsfrei. **1 Bit** (2 Einträge) reicht.
</details>

## Klausur
**F21 F4, F23 F5** (Größe N bzw. M bestimmen), F21 F9/F10 (BTC-Signale hit, index, target).
