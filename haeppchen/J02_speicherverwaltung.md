# J02 · Statisch, Stapel, Heap

6 min · zurück: [J01](J01_jvm_stack.md) · weiter: [J03](J03_mark_sweep.md)

## Ziel
Die drei Arten der Speicherallokation unterscheiden und die Probleme manueller Freigabe benennen.

## Erklärung
- **Statisch**: zur Übersetzungszeit fest (globale Variablen, `static`). Lebt das ganze Programm lang (U13).
- **Stapel**: lokale Variablen und Parameter, angelegt beim Aufruf, frei bei der Rückkehr (LIFO, U01).
- **Heap**: dynamisch, beliebige Lebensdauer (`malloc`/`new`).

Probleme **manueller** Freigabe (`free`):
- **Dangling Pointer**: Objekt freigegeben, aber noch ein Zeiger darauf → Zugriff auf fremde Daten.
- **Memory Leak**: kein Zeiger mehr da, aber nie freigegeben → Speicher geht verloren.
- **Fragmentierung**: viele kleine Lücken, großer Block passt nicht mehr.

Abhilfe: **automatische** Speicherverwaltung (Garbage Collection, J03–J05).

## Aufgabe
1. Wo liegt jeweils der Speicher: der Zustand `r` eines LFSR, der zwischen Aufrufen erhalten bleiben muss? Ein Puffer, dessen Größe erst zur Laufzeit feststeht und der die Funktion überlebt? Die Rücksprungadresse bei Rekursion?
2. Warum ist es schwer, für C einen Garbage Collector zu bauen?

<details><summary>Lösung</summary>

1. **Statisch**, **Heap**, **Stapel**.
2. In C kann jede Zahl ein Zeiger sein (Zeigerarithmetik, Casts zwischen int und Zeiger). Der GC kann nicht sicher erkennen, was ein Zeiger ist, und Objekte nicht verschieben.
</details>

## Klausur
**F22 A2 F3** (GC für C), Skript Kap. 4.3.
