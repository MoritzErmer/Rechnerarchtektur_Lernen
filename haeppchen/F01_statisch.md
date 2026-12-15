# F01 · Statische Sprungvorhersage

5 min · zurück: [E07](E07_cfg.md) · weiter: [F02](F02_bpb_1bit.md)

## Ziel
Die vier statischen Verfahren kennen und sagen, wann sie wie gut sind.

## Erklärung
Statische Verfahren entscheiden zur **Übersetzungszeit**, unabhängig davon, was der Sprung zur Laufzeit tut:
1. **Always predict not taken**: das Standardverhalten der klassischen Pipeline mit Canceling Branches.
2. **Always predict taken**: Auch bei richtiger Vorhersage geht ein Takt verloren, weil das Ziel erst in DC feststeht.
3. **Implizit**: Rückwärtssprünge (Schleifenende) „taken“, Vorwärtssprünge „not taken“. Die Richtung steht im Vorzeichen des Displacements.
4. **Explizit**: eigene Befehlsvarianten „branch likely“ / „branch unlikely“, der Compiler wählt per Heuristik.

Grenze: Der Compiler kennt die Daten nicht. Datenabhängige Sprünge (z.B. „ist die Zahl gerade?“) kann er nicht sinnvoll vorhersagen.

## Aufgabe
Welche Vorhersage liefert die implizite statische Vorhersage für
1. `bne r2,loop` am Ende einer fußgesteuerten Schleife,
2. `beq r2,ende` am Kopf einer kopfgesteuerten Schleife?
Ist sie jeweils meistens richtig?

<details><summary>Lösung</summary>

1. Rückwärtssprung → **taken**. Richtig in allen Iterationen außer der letzten.
2. Vorwärtssprung → **not taken**. Richtig, außer beim Verlassen der Schleife.

Beide Schleifensprünge werden also gut vorhergesagt. Schwierig sind nur datenabhängige Sprünge im Schleifenrumpf.
</details>

## Klausur
Skript Kap. 3.1.1. Gut zu kombinieren mit F23 F4 („welche Sprünge lassen sich gut vorhersagen?“).
