# I07 · Reorder Buffer und Spekulation

9 min · zurück: [I06](I06_tomasulo.md) · weiter: [I08](I08_store_buffer.md)

## Ziel
Erklären, wie der Reorder Buffer trotz Out-of-Order-Ausführung einen korrekten Zustand garantiert.

## Erklärung
Out-of-Order-Ausführung darf den **architekturellen Zustand** (Register, Speicher) nicht durcheinanderbringen, besonders wenn ein Sprung falsch vorhergesagt wurde.

**Reorder Buffer** (ROB): ein Ringpuffer in Programmreihenfolge.
- Beim Dekodieren bekommt jeder Befehl einen Eintrag (sein Name aus I06).
- Ist er fertig („completed“, Write Result), steht das Ergebnis im ROB.
- **Commit**: Nur der älteste Eintrag darf sein Ergebnis ins Registerfile schreiben, und nur wenn er fertig ist. Commit also **in order**.
- Falsch vorhergesagter Sprung: Alle jüngeren Einträge werden verworfen. Nichts davon hat den architekturellen Zustand verändert.

Das ermöglicht **Spekulation**: Befehle hinter einem noch unentschiedenen Sprung werden schon ausgeführt.

## Aufgabe
Fünf Befehle (in Programmreihenfolge) werden in diesen Takten fertig: Befehl 1 in Takt 3, 2 in Takt 2, 3 in Takt 5, 4 in Takt 4, 5 in Takt 5. Commit ist frühestens einen Takt nach dem Fertigwerden möglich, beliebig viele pro Takt.
1. In welchem Takt wird jeder Befehl committed?
2. Welche Befehle werden gleichzeitig committed?

<details><summary>Lösung</summary>

1. Befehl 1: Takt 4. Befehl 2: ist in Takt 2 fertig, muss aber auf 1 warten: Takt 4. Befehl 3: Takt 6. Befehl 4: fertig in 4, wartet auf 3: Takt 6. Befehl 5: Takt 6.
2. **1 und 2** in Takt 4, **3, 4 und 5** in Takt 6.
</details>

## Klausur
**F19 F11, F20 F9/F10, F25 A2 F10/F13** (ROB-Einträge, gleichzeitiges Commit, ROB-Größe).

## Kurzfragen
<details><summary>Warum verwendet man Spekulation? (F25 A1 F15a)</summary>

Befehle mit Sprungabhängigkeit können schon ausgeführt werden, bevor feststeht, ob der Sprung verzweigt. Basic Blocks werden dynamisch größer, mehr Befehle laufen parallel.
</details>

<details><summary>Wie stellt der Reorder-Buffer sicher, dass falsch vorhergesagte Werte korrigiert werden? (F25 A1 F16)</summary>

Befehle ändern den architekturellen Zustand erst vorne im ROB. Kommt dort ein falsch vorhergesagter Befehl an, werden alle nachfolgenden Befehle gelöscht und neu ausgeführt.
</details>

<details><summary>Warum ist ein Reorder-Buffer ohne Sprungvorhersage nicht sinnvoll? (H20 A2 F11)</summary>

Er hält spekulative Ergebnisse zurück, bis sie den Zustand ändern dürfen. Grundlage der Spekulation ist die Sprungvorhersage.
</details>

<details><summary>Was muss bei einer Fehlspekulation gelöscht werden? (F26 A2 F11a)</summary>

Alle jüngeren Befehle in Pipeline-Registern, Reservation Stations, Reorder-Buffer und Load-Buffer sowie die noch nicht committeten Einträge im Store-Buffer.
</details>

<details><summary>Warum darf der Store-Buffer nicht komplett gelöscht werden? (F26 A2 F11b)</summary>

Er kann schon committete Stores enthalten. Die gehören zum architekturellen Zustand und müssen noch in den Speicher.
</details>
