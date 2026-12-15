# E06 · Kopf- oder fußgesteuert: was ist schneller?

7 min · zurück: [E05](E05_umsortieren.md) · weiter: [E07](E07_cfg.md)

## Ziel
Eine Schleife in die fußgesteuerte Form bringen und den Gewinn in Takten ausrechnen.

## Erklärung
Kopfgesteuert: Test am Anfang, `bra` am Ende → pro Iteration 1 Straftakt (`bra`).
Fußgesteuert: ein bedingter Sprung am Ende, der fast immer verzweigt → pro Iteration **2** Straftakte ohne Vorhersage, dafür ein Befehl weniger.

Ohne Sprungvorhersage ist das also kein Gewinn. **Mit** Sprungvorhersage verschwinden die Straftakte des gut vorhersagbaren Sprungs, und es zählt nur noch die Befehlszahl.

Fußgesteuerte Form mit Abfrage vorab (falls die Länge 0 sein kann):
```ikr
         add  r3 := r0,r0
         beq  r2,ende
loop:    ldd  r5 := (r1,0)
         addi r1 := r1,#1
         add  r3 := r3,r5
         addi r2 := r2,#-1
         bne  r2,loop
ende:    jmp  r31
```

## Aufgabe
Vergleiche die umsortierte kopfgesteuerte Schleife (E05) mit der fußgesteuerten oben:
1. ohne Sprungvorhersage,
2. mit idealer Sprungvorhersage (alle Sprünge richtig vorhergesagt, 0 Straftakte).

<details><summary>Lösung</summary>

1. Kopfgesteuert: 6 Befehle + 1 (`bra`) = 7 Takte. Fußgesteuert: 5 Befehle + 2 (`bne` verzweigt) = **7 Takte**, kein Unterschied.
2. Kopfgesteuert: 6 Takte. Fußgesteuert: **5 Takte**.

Simulator: `e05_umsortiert.s` und `e06_fuss.s`, jeweils mit und ohne `--ideal`.
</details>

## Klausur
**F22 F1, F23 A2 F2, F24 A2 F2, F25 F2:** „kopf- oder fußgesteuert? Begründen Sie!“ (B05).
