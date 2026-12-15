# I02 · Statischer Schedule

10 min · zurück: [I01](I01_abhaengigkeiten.md) · weiter: [I03](I03_loop_unrolling.md)

## Ziel
Einen Schedule aufstellen, in dem jeder Befehl so früh wie möglich ausgeführt wird.

## Erklärung
Annahmen (wie in den Klausuren meist angegeben): idealer Prozessor, jede Operation dauert einen Takt, das Ergebnis ist im nächsten Takt nutzbar.

Regeln:
- **RAW**: j frühestens einen Takt nach i.
- **WAR**: j darf **im selben Takt** wie i laufen (i liest zu Beginn noch den alten Wert).
- **WAW**: j frühestens einen Takt nach i.
- Begrenzte Ausführungseinheiten: höchstens so viele Befehle pro Zeile; dann zuerst die Befehle auf dem **längsten Weg** (kritischen Pfad) einplanen.

Schreibweise: Pro Zeile ein Takt, darin die Zeilennummern der parallel ausgeführten Befehle.

```ikr
1  ldd  r5 := (r1,0)
2  ldd  r6 := (r1,1)
3  add  r7 := r5,r6
4  addi r1 := r1,#2
5  std  (r2,0) := r7
6  addi r5 := r7,#1
7  add  r2 := r2,r5
```

## Aufgabe
1. Schedule mit unendlich vielen Einheiten.
2. Schedule mit nur 2 Einheiten. Wie viele Takte jetzt?

<details><summary>Lösung</summary>

1. Mit allen Abhängigkeiten aus I01:

| Takt | Befehle |
|---|---|
| 1 | 1, 2, 4 |
| 2 | 3 |
| 3 | 5, 6 |
| 4 | 7 |

4 darf in Takt 1 laufen: Mit 1 und 2 verbindet ihn nur WAR. 7 muss nach 6 (RAW), die WAR-Abhängigkeit zu 5 erlaubt denselben Takt wie 5. Also **4 Takte**, das ist die Länge des kritischen Pfads 1 → 3 → 6 → 7.

2. Zwei Einheiten: Takt 1: 1, 2 · Takt 2: 3, 4 · Takt 3: 5, 6 · Takt 4: 7. Wieder **4 Takte**, `addi r1` passt in die Lücke neben 3.
</details>

## Klausur
**F21 F6/F7, F22 F6, F23 A2 F9, F24 A2 F9/F12** (Schedule mit minimaler Ausführungszeit).

## Kurzfragen
<details><summary>Was ist statisches Scheduling?</summary>

Der Compiler legt fest, welche Befehle parallel ausgeführt werden. Die Hardware prüft keine Abhängigkeiten.
</details>

<details><summary>Warum können ein bedingter Sprung und ein nachfolgender Befehl parallel ausgeführt werden? Was braucht der Prozessor dafür? (F21 A1 F6c)</summary>

Beide sind gleichzeitig in ihren Execute-Stufen. Verzweigt der Sprung, darf der nachfolgende Befehl den architekturellen Zustand nicht ändern (kein Register, kein Speicher schreiben).
</details>

<details><summary>Kann Umsortieren eine klassische 5-Stufen-Pipeline beschleunigen, wenn es keine Load-Befehle gibt? (F21 A1 F4c)</summary>

Nein. Ohne Loads gibt es keine Latenzen (RAL), die man durch Umsortieren verbergen könnte, Forwarding löst alles andere.
</details>

<details><summary>Wie viele Takte braucht ein Schedule mit unendlich vielen Einheiten mindestens?</summary>

So viele, wie der kritische Pfad im Abhängigkeitsgraphen lang ist (Latenzen aufsummiert).
</details>
