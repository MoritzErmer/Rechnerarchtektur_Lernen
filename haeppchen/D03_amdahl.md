# D03 · Gesetz von Amdahl

5 min · zurück: [D02](D02_fuenf_stufen.md) · weiter: [D04](D04_risc_prinzipien.md)

## Ziel
Abschätzen, wie viel eine Verbesserung an einem Teil des Programms insgesamt bringt.

## Erklärung
Wird ein Anteil f der Laufzeit um den Faktor s beschleunigt, gilt für das ganze Programm:

S = 1 / ((1 − f) + f / s)

Der nicht beschleunigte Teil (1 − f) begrenzt alles: Selbst mit s → ∞ wird S höchstens 1 / (1 − f).

Folgerung für den Entwurf: **Den häufigen Fall schnell machen.** Genau darum geht es beim Befehlssatz-Entwurf (D04): Einfache, häufige Befehle müssen schnell sein, seltene komplexe Befehle dürfen langsam sein.

## Aufgabe
1. Ein Programm verbringt 40 % seiner Zeit mit Speicherzugriffen. Ein neuer Cache macht diese 4-mal schneller. Gesamtbeschleunigung?
2. Wie groß ist die Beschleunigung höchstens, egal wie schnell der Speicher wird?

<details><summary>Lösung</summary>

1. S = 1 / (0,6 + 0,4 / 4) = 1 / 0,7 ≈ **1,43**.
2. 1 / 0,6 ≈ **1,67**.
</details>

## Check
? 80 % der Laufzeit werden um den Faktor 4 beschleunigt. Gesamtbeschleunigung S?
= 2,5 ±1 %
> S = 1 / (0,2 + 0,8/4) = 1 / 0,4

? Gleiches f = 0,8. Maximal mögliche Beschleunigung (s → ∞)?
= 5 ±1 %
> S_max = 1 / (1 − f)

## Klausur
Rechenaufgaben zu Amdahl tauchen als kurze Teilfragen auf.
