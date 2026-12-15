# D05 · Ein Pipeline-Diagramm zeichnen

6 min · zurück: [D04](D04_risc_prinzipien.md) · weiter: [E01](E01_forwarding.md)

## Ziel
Ein Takt-Stufen-Diagramm aufstellen und daraus Wartetakte ablesen.

## Erklärung
Im Pipeline-Diagramm steht pro Zeile ein Takt und pro Spalte eine Stufe (oder umgekehrt). Jeder Befehl wandert diagonal durch:

| Takt | IF | DC | EX | ME | WB |
|---|---|---|---|---|---|
| 1 | add | | | | |
| 2 | sub | add | | | |
| 3 | or | sub | add | | |
| 4 | | or | sub | add | |

Eine **Bubble** (eingefügtes `nop`) erscheint als leere Stufe, die weiterwandert. Blockiert die Pipeline, bleiben IF und DC einen Takt lang beim selben Befehl.

## Aufgabe
Zeichne das Diagramm für
```ikr
ldd  r1 := (r8,0)
asr  r2 := r1
add  r3 := r1,r2
```
In welchem Takt ist `asr` in EX, in welchem `add`?

<details><summary>Lösung</summary>

| Takt | IF | DC | EX | ME | WB |
|---|---|---|---|---|---|
| 1 | ldd | | | | |
| 2 | asr | ldd | | | |
| 3 | add | asr | ldd | | |
| 4 | add | asr | nop | ldd | |
| 5 | | add | asr | nop | ldd |
| 6 | | | add | asr | nop |

`asr` muss auf den geladenen Wert warten (Read after Load, E02): Bubble in Takt 4, `asr` ist in **Takt 5** in EX und bekommt `r1` per Forwarding aus dem Register hinter ME. `add` ist in **Takt 6** in EX: `r2` kommt aus dem Register hinter EX, `r1` liest es in Takt 5 schon aus dem Registerfile (geschrieben in der ersten Hälfte von Takt 5).
</details>

## Klausur
Genau so ein Diagramm (mit Werten) steht im Skript zu den Pipeline Hazards. In der Klausur werden solche Tabellen gegeben und ergänzt (z.B. F20 Frage 14).
