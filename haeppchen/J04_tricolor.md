# J04 · Tri-Color-Marking und Barrieren

8 min · zurück: [J03](J03_mark_sweep.md) · weiter: [J05](J05_referenzzaehlung.md)

## Ziel
Den Zustand eines inkrementellen Garbage Collectors in Farben beschreiben und die Rolle von Read- und Write-Barrier erklären.

## Erklärung
Ein **inkrementeller** GC arbeitet in kleinen Schritten, dazwischen läuft das Programm (der **Mutator**) weiter. Zustand als Farben:
- **Weiß**: noch nicht erreicht (am Ende: Müll).
- **Grau**: erreicht, aber Zeiger noch nicht untersucht (liegt auf dem Mark-Stack).
- **Schwarz**: erreicht und alle Zeiger untersucht.

**Invariante**: Kein schwarzes Objekt zeigt auf ein weißes. Sonst würde der GC das weiße Objekt nie mehr finden.

Der Mutator kann das verletzen, z.B. einen Zeiger auf ein weißes Objekt in ein schwarzes schreiben. Abhilfe:
- **Read Barrier**: Liest der Mutator einen Zeiger auf ein weißes Objekt, wird es zuerst grau gefärbt.
- **Write Barrier**: Schreibt der Mutator einen Zeiger auf ein weißes Objekt in ein schwarzes, wird **entweder das weiße Ziel grau** (konservativ: das Objekt überlebt diesen Zyklus sicher) **oder das schwarze Objekt wieder grau** (der GC muss es erneut besuchen, das Ziel kann noch sterben).

## Aufgabe
Im Beispiel aus J03 nach Schritt 3 (Stapel A, C, D):
1. Welche Objekte sind schwarz, grau, weiß?
2. Der Mutator schreibt jetzt einen Zeiger auf E in das Objekt R. Was macht eine Write Barrier?

<details><summary>Lösung</summary>

1. Schwarz (vom Stapel genommen und untersucht): **R, B**. Grau (auf dem Stapel): **A, C, D**. Weiß: **E, F**.
2. R ist schwarz, E weiß: Die Invariante wäre verletzt. Die Write Barrier färbt entweder **E grau** (konservativ, E überlebt diesen Zyklus sicher) oder **R wieder grau** (der GC untersucht R erneut). Ohne Barriere würde E in der Sweep-Phase gelöscht, obwohl R darauf zeigt.
</details>

## Klausur
**F22 A2 F5–F7** (Farben, Read- und Write-Barrier, Varianten).

## Kurzfragen
<details><summary>Was bedeutet grau beim Tri-Color-Marking?</summary>

Das Objekt ist erreicht, seine Zeiger wurden aber noch nicht bearbeitet (liegt auf dem Mark-Stack).
</details>

<details><summary>Welche Invariante muss beim Tri-Color-Marking gelten?</summary>

Kein schwarzes Objekt darf auf ein weißes Objekt zeigen.
</details>

<details><summary>Wie hilft eine Read Barrier? (F22 A2 F6a)</summary>

Liest der Mutator eine Referenz auf ein weißes Objekt, färbt sie es grau, bevor der Mutator die Referenz sieht.
</details>

<details><summary>Welche zwei Varianten der Write Barrier gibt es, Vor- und Nachteile? (F22 A2 F6b)</summary>

Ziel grau färben (konservativ, hilft dem GC, Objekt kann in diesem Zyklus nicht sterben) oder Quelle grau färben (GC muss Quelle erneut besuchen, Objekt kann im selben Zyklus noch freigegeben werden).
</details>

<details><summary>Kann der GC trotz Verletzung der Invariante korrekt abschließen? (F22 A2 F7)</summary>

Ja, wenn das weiße Objekt noch über einen anderen Pfad von einem grauen Objekt aus erreichbar ist. Problematisch erst, wenn der Mutator diesen Pfad zerstört.
</details>
