# J03 · Mark-Sweep mit Mark-Stack

10 min · zurück: [J02](J02_speicherverwaltung.md) · weiter: [J04](J04_tricolor.md)

## Ziel
Die Mark-Phase von Hand mit einem Mark-Stack durchführen.

## Erklärung
**Mark-Sweep** findet alle **erreichbaren** Objekte, ausgehend von der **Wurzelmenge** (Register, Stapel, statische Variablen), und gibt den Rest frei.

Mark-Phase mit Mark-Stack (so wie in der Musterlösung F22 gezählt):
1. Schritt 1: Die Wurzelobjekte markieren und auf den Stapel legen.
2. Jeder weitere Schritt: das **oberste** Objekt vom Stapel nehmen, alle seine noch **unmarkierten** Kinder (von links nach rechts) markieren und auf den Stapel legen.
3. Wiederholen, bis der Stapel leer ist.

Sweep-Phase: Alle unmarkierten Objekte freigeben, Markierungen löschen.

## Aufgabe
Wurzelmenge: R. Zeiger (jeweils von links nach rechts bearbeiten): R → A, B · A → C · B → C, D · C → (keine) · D → A · E → F · F → E.
1. Führe die Mark-Phase aus. Gib pro Schritt die neu markierten Objekte und den Stapel an.
2. Welche Objekte werden freigegeben?

<details><summary>Lösung</summary>

1. | Schritt | neu markiert | Mark-Stack |
|---|---|---|
| 1 | R | R |
| 2 | A, B | A, B |
| 3 | C, D | A, C, D |
| 4 | – | A, C |
| 5 | – | A |
| 6 | – | – |

   Schritt 4: D zeigt auf A, das ist schon markiert. Schritt 6: A zeigt auf C, ebenfalls schon markiert.
2. **E und F**: Sie zeigen aufeinander, sind aber von R aus nicht erreichbar.
</details>

## Klausur
**F22 A2 F4** (Mark-Phase Schritt für Schritt), F22 A2 F1/F2 (Begriffe).

## Kurzfragen
<details><summary>Was ist ein totes Objekt, was ein unerreichbares? (F22 A2 F1a)</summary>

Tot: wird vom Programm sicher nicht mehr verwendet. Unerreichbar: von der Wurzelmenge aus über keinen Pfad mehr erreichbar.
</details>

<details><summary>Warum wäre es wünschenswert, tote Objekte zu erkennen, und warum geht es nicht? (F22 A2 F1b/c)</summary>

Objekte sterben meist, bevor sie unerreichbar werden, und können sogar erreichbar bleiben: Man könnte Speicher früher freigeben. Dafür müsste man aber das zukünftige Programmverhalten kennen.
</details>

<details><summary>Welche Informationen über Objekte braucht jeder Garbage Collector? (F22 A2 F2)</summary>

Die Größe jedes Objekts und an welchen Stellen im Objekt Zeiger stehen.
</details>

<details><summary>Warum ist ein GC für C schwierig bis unmöglich? (F22 A2 F3)</summary>

Worte lassen sich nicht eindeutig als Zeiger erkennen, und Zeiger können auf beliebige Stellen in einem Objekt zeigen. Man müsste jeder Adresse den Objektanfang zuordnen können.
</details>

<details><summary>Was gehört zur Wurzelmenge?</summary>

Zeiger in Registern, auf dem Stapel und in globalen Variablen.
</details>
