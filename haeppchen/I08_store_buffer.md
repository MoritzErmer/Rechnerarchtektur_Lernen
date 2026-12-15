# I08 · Store-Buffer und Abhängigkeiten über den Speicher

10 min · zurück: [I07](I07_reorder_buffer.md) · weiter: [I09](I09_vliw_simd.md)

## Ziel
Verstehen, wie Loads und Stores trotz Out-of-Order-Ausführung korrekt bleiben.

## Erklärung
Für Register löst Renaming alles. Für Speicherwörter geht das nicht: Die „Namen“ (Adressen) stehen erst nach der Adressrechnung in EX fest, und es gibt viel zu viele Speicherwörter.

**Store-Buffer**: Stores schreiben zunächst nur hierhin. Felder eines Eintrags:
- Adresse, Datum, Name des Befehls (ROB-Eintrag), Valid-Bit (Einträge werden out of order gültig), ggf. Committed-Bit.

Regeln:
- **WAW über Speicher**: Committete Stores gehen **in Programmreihenfolge** in den Speicher.
- **RAW über Speicher**: Ein Load muss im Store-Buffer nachsehen. Berücksichtigt werden nur **ältere** Stores an **dieselbe Adresse**, davon der **jüngste**. Gibt es einen, wird sein Datum weitergeleitet (Forwarding aus dem Store-Buffer).
- **WAR über Speicher**: Dadurch, dass nur ältere Stores berücksichtigt werden, sieht ein Load nie den Wert eines jüngeren Stores.
- Problem: Ein älterer Store, dessen Adresse noch nicht berechnet ist, steht noch gar nicht im Buffer. Dann muss man warten oder **optimistisch** laden und später prüfen (Load-Fehlspekulation, Neustart).

## Aufgabe
In Programmreihenfolge, alle Adressen schon bekannt, `r1 = r2 = $100`:
```ikr
1  std  (r1,0) := r5      ; schreibt $100
2  std  (r1,1) := r6      ; schreibt $101
3  ldd  r7 := (r2,0)      ; liest $100
4  std  (r2,0) := r8      ; schreibt $100
5  ldd  r9 := (r1,0)      ; liest $100
```
1. Woher bekommt Befehl 3 seinen Wert, woher Befehl 5?
2. Welcher Wert landet am Ende in $100?

<details><summary>Lösung</summary>

1. Befehl 3: vom **jüngsten älteren** Store an $100, das ist Befehl 1 → Datum aus `r5`. (Befehl 4 ist jünger und darf nicht berücksichtigt werden: WAR.) Befehl 5: ältere Stores an $100 sind 1 und 4, der jüngste ist **4** → Datum aus `r8`.
2. Der Wert von **`r8`**: Die Stores gehen in Programmreihenfolge in den Speicher (WAW).
</details>

## Klausur
**F24 F7–F18, F26 A2 F11–F17** (Store-Buffer, Forwarding, WAR/WAW über Speicher).

## Kurzfragen
<details><summary>Warum müssen Loads auf den Store-Buffer zugreifen? (F24 A1 F10a)</summary>

Ältere Stores, die das zu ladende Wort überschreiben, können noch im Store-Buffer stehen und haben den Speicher (Cache) noch nicht aktualisiert.
</details>

<details><summary>Welche Store-Buffer-Einträge sind für einen Load relevant? (F24 A1 F10b)</summary>

Nur Stores auf dieselbe Adresse, die älter als der Load sind. Bei mehreren der jüngste. Das Alter folgt aus den Namen bzw. der ROB-Position.
</details>

<details><summary>Wodurch behandelt der Store-Buffer WAR über Speicherworte korrekt? (F24 A1 F11)</summary>

Beim Forwarding aus dem Store-Buffer werden nur ältere Stores berücksichtigt.
</details>

<details><summary>Warum reicht der Store-Buffer allein nicht? (F24 A1 F12)</summary>

Ein älterer Store kann noch in einer RS warten oder seine Adresse gerade berechnen und steht noch nicht im Store-Buffer.
</details>

<details><summary>Warum müssen fehlspekulierte Loads neu ausgeführt werden, falsch vorhergesagte Sprünge aber nicht? (F26 A2 F11c)</summary>

Der Sprung wurde korrekt ausgeführt, sein Ziel ist bekannt. Der Load hat einen falschen Wert geladen und muss wiederholt werden.
</details>
