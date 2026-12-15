# I04 · Statisches Register Renaming

8 min · zurück: [I03](I03_loop_unrolling.md) · weiter: [I05](I05_predication.md)

## Ziel
Namensabhängigkeiten durch neue Registernamen entfernen.

## Erklärung
Beim **statischen Register Renaming** benennt der Compiler (oder du) die Zielregister so um, dass kein Register zweimal beschrieben wird, solange der alte Wert noch gebraucht wird. Dann gibt es keine WAR- und WAW-Abhängigkeiten mehr, nur noch echte RAW.

Regeln:
- Jedes neue Ziel bekommt ein freies Register.
- Alle **folgenden** Leser dieses Werts werden auf den neuen Namen umgestellt.
- Werte, die nach dem Block noch gebraucht werden (z.B. Schleifenzähler, Ergebnis), müssen am Ende im erwarteten Register stehen.

## Aufgabe
```ikr
1  ldd  r5 := (r1,0)
2  add  r3 := r3,r5
3  ldd  r5 := (r1,1)
4  add  r4 := r4,r5
```
1. Welche Abhängigkeiten gibt es? Wie viele Takte braucht ein idealer Schedule ohne Renaming?
2. Entferne die Namensabhängigkeiten. Wie viele Takte jetzt?

<details><summary>Lösung</summary>

1. RAW 1 → 2, 3 → 4 (r5). WAR 2 → 3 (r5). WAW 1 → 3 (r5).
   Schedule: Takt 1: 1 · Takt 2: 2, 3 (WAR erlaubt denselben Takt) · Takt 3: 4 → **3 Takte**.
2. Den zweiten Load nach `r6` umbenennen:
```ikr
1  ldd  r5 := (r1,0)
2  add  r3 := r3,r5
3  ldd  r6 := (r1,1)
4  add  r4 := r4,r6
```
   Takt 1: 1, 3 · Takt 2: 2, 4 → **2 Takte**.
</details>

## Klausur
**F19 F8, F23 A2 F8** (statisches Register Renaming), F21 F9 (wann es nichts bringt).

## Kurzfragen
<details><summary>Warum bringt statisches Register Renaming bei einer reinen RAW-Kette keinen Vorteil? (F21 A1 F9)</summary>

Renaming entfernt nur Namensabhängigkeiten (WAR, WAW). Wird das Scheduling von RAW begrenzt, bleibt alles gleich.
</details>
