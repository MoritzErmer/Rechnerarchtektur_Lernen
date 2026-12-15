# F02 · 1-Bit Branch Prediction Buffer

8 min · zurück: [F01](F01_statisch.md) · weiter: [F03](F03_bpb_2bit.md)

## Ziel
Einen 1-Bit-Vorhersagepuffer Iteration für Iteration durchrechnen.

## Erklärung
Der **Branch Prediction Buffer** (BPB) ist ein kleiner Speicher, indiziert mit den unteren k Bits der Befehlsadresse (wie ein Direct-Mapped Cache, aber **ohne Tag**). Beim 1-Bit-BPB merkt sich jeder Eintrag: Hat der Sprung beim letzten Mal verzweigt (1) oder nicht (0)?

- Vorhersage = gespeichertes Bit.
- Nach der Ausführung wird das Bit auf das tatsächliche Verhalten gesetzt.
- Schwäche: Ein Schleifensprung, der fast immer verzweigt, wird pro Ausnahme **zweimal** falsch vorhergesagt (bei der Ausnahme und beim nächsten Mal).

Beispielprogramm (ungerade Zahlen zählen), Array 3, 4, 6, 8, 5, 2, 2, 7:
```ikr
1 loop:   beq   r2,ende
2         ldd   r5 := (r1,0)
3         and0i r6 := r5,#1
4         beq   r6,gerade      ; verzweigt bei gerader Zahl
5         addi  r10 := r10,#1
6 gerade: addi  r1 := r1,#1
7         addi  r2 := r2,#-1
8         bra   loop
```

## Aufgabe
Der BPB-Eintrag des Sprungs in Zeile 4 ist anfangs 0.
1. Gib das Verhalten des Sprungs (T = verzweigt, N = nicht) für die 8 Elemente an.
2. Gib den Eintrag nach jeder Iteration an.
3. Wie oft wird falsch vorhergesagt?

<details><summary>Lösung</summary>

1. 3, 4, 6, 8, 5, 2, 2, 7 → **N T T T N T T N**.
2. Eintrag nach jeder Iteration: **0 1 1 1 0 1 1 0**.
3. Falsch bei Element 4 (Vorhersage 0, verzweigt), 5 (Vorhersage 1, verzweigt nicht), 2 (zweites Element nach der 5) und 7: **4-mal**.
</details>

## Klausur
**F23 F6** (Tabelle mit den Einträgen nach jeder Iteration), F21 F4.

## Kurzfragen
<details><summary>Warum hat ein Branch Prediction Buffer keine Tags?</summary>

Er ist bewusst billig: Er speichert nur 1 oder 2 Bit pro Eintrag. Ohne Tag weiß er nicht sicher, ob ein Eintrag zum aktuellen Sprung gehört. Eine Kollision liefert dann eben eine schlechtere Vorhersage, aber kein falsches Ergebnis.
</details>

<details><summary>Welches Problem hat ein 1-Bit-Predictor bei Schleifensprüngen?</summary>

Eine einmalige Abweichung (Schleifenende) ändert sofort das Bit: Beim Verlassen und beim nächsten Wiedereintritt in die Schleife wird je einmal falsch vorhergesagt, also zweimal pro Abweichung.
</details>

<details><summary>Nenne vier Verfahren der statischen Sprungvorhersage.</summary>

Always not taken, always taken, implizit (Rückwärtssprünge taken, Vorwärtssprünge not taken) und explizit (Befehlsvarianten „branch likely“/„branch unlikely“ vom Compiler gewählt).
</details>

<details><summary>Wie viele Straftakte kostet ein Sprung mit dynamischer Vorhersage?</summary>

Richtig vorhergesagt 0, falsch vorhergesagt 2 (die Entscheidung fällt erst in EX).
</details>
