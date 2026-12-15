# F03 · 2-Bit-Predictor

8 min · zurück: [F02](F02_bpb_1bit.md) · weiter: [F04](F04_correlating.md)

## Ziel
Den Zustandsautomaten des 2-Bit-Predictors kennen und eine Tabelle durchrechnen.

## Erklärung
Ein 2-Bit-Predictor ändert seine Vorhersage erst nach **zwei** Fehlern hintereinander. Zustände (wie in der Vorlesung):

| Zustand | Vorhersage | verzweigt → | verzweigt nicht → |
|---|---|---|---|
| 11 | taken | 11 | 10 |
| 10 | taken | 11 | 00 |
| 01 | not taken | 11 | 00 |
| 00 | not taken | 01 | 00 |

Das vordere Bit ist die Vorhersage. 00 und 11 sind stabile Zustände, 01 und 10 Übergangszustände. Ein BPB mit 4096 Einträgen erreicht so typischerweise über 90 % Treffer. Mehr als 2 Bit bringen praktisch nichts.

## Aufgabe
Rechne den Sprung aus F02 (Verhalten N T T T N T T N, Startzustand 00) mit dem 2-Bit-Predictor.
1. Zustand nach jeder Iteration?
2. Wie oft falsch?
3. Ein innerer Schleifensprung hat das Muster T T N T T N T T N (Start 00). Wie oft liegen 1-Bit- und 2-Bit-Predictor falsch?

<details><summary>Lösung</summary>

1. **00 01 11 11 10 11 11 10**.
2. Falsch bei: Element 4 (00 sagt N, T), 6 (01 sagt N, T), 5 (11 sagt T, N), 7 (11 sagt T, N) → **4-mal**. Hier hilft der 2-Bit-Predictor nicht, das Muster ist zu unregelmäßig.
3. 1-Bit: **6-mal** (jede Ausnahme kostet zwei Fehler, plus der Anfang). 2-Bit: **5-mal** (Zustände 01 11 10 11 11 10 11 11 10): Nach dem Einschwingen nur noch einer pro Ausnahme.
</details>

## Check
? 2-Bit-Predictor im Zustand 01, der Sprung verzweigt. Neuer Zustand?
- [ ] 10
- [x] 11
- [ ] 00
> Laut Tabelle: 01 → verzweigt → 11.

? Zustand 11, der Sprung verzweigt einmal nicht. Was wird beim nächsten Mal vorhergesagt?
- [x] taken
- [ ] not taken
> 11 → 10, vorderes Bit bleibt 1.

## Klausur
**F23 F7/F8** (2-Bit-Tabelle, Vorteil gegenüber 1 Bit), F26 F6.

## Kurzfragen
<details><summary>Welchen Vorteil hat ein 2-Bit-Predictor gegenüber einem 1-Bit-Predictor? (F23 A1 F7)</summary>

Eine einmalige Abweichung vom Regelfall ändert die Vorhersage nicht. Pro Abweichung gibt es nur eine Fehlvorhersage statt zwei.
</details>

<details><summary>Ein Eintrag steht auf 01. Der Sprung verzweigt. Neuer Zustand?</summary>

**11** (nicht 10): Aus dem Übergangszustand 01 geht es bei *taken* direkt in den stabilen Zustand 11.
</details>

<details><summary>Ein Eintrag steht auf 10. Der Sprung verzweigt nicht. Neuer Zustand?</summary>

**00**: Aus dem Übergangszustand 10 geht es bei *not taken* direkt in den stabilen Zustand 00.
</details>

<details><summary>Welche Zustände sagen „taken“ voraus?</summary>

11 und 10 (das obere Bit).
</details>

<details><summary>Lohnt sich ein 3- oder 4-Bit-Predictor?</summary>

Nein, laut Skript keine Vorteile gegenüber 2 Bit.
</details>
