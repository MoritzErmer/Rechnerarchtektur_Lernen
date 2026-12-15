# H02 · Große Seitentabellen: Baum oder invertiert

6 min · zurück: [H01](H01_seiten.md) · weiter: [H03](H03_tlb.md)

## Ziel
Verstehen, warum eine einfache Seitentabelle zu groß ist, und die beiden Lösungen vergleichen.

## Erklärung
Bei 32-Bit-Adressen und 1024-Wort-Seiten hat eine vollständige Seitentabelle 2²² Einträge, pro Prozess. Die meisten davon sind leer.

**Mehrstufige (hierarchische) Seitentabelle**: Die Seitennummer wird in Ebenen aufgeteilt (Ebene 1 | Ebene 2 | Ebene 3 | Offset). Nur benutzte Teilbäume werden angelegt → wenig Speicher. Nachteil: mehrere Speicherzugriffe pro Umsetzung, bei 64 Bit noch mehr Ebenen.

**Invertierte Seitentabelle**: ein Eintrag pro **physikalischem Rahmen** (Rahmen → Seite). Größe proportional zum echten Speicher. Die Suche läuft über eine Hash-Funktion und eine Hash-Anker-Tabelle, Kollisionen über verkettete Listen. Nachteil: Gemeinsam genutzte Rahmen sind schwierig, bei schlechter Hash-Funktion lange Listen.

## Aufgabe
1. Wie viele Speicherzugriffe braucht eine Adressumsetzung mit einer 3-stufigen Seitentabelle (ohne TLB), bevor das eigentliche Datum gelesen werden kann?
2. Warum wächst die invertierte Seitentabelle nicht mit der Größe des virtuellen Adressraums?

<details><summary>Lösung</summary>

1. **3** (eine pro Ebene), danach der eigentliche Zugriff.
2. Sie hat genau einen Eintrag pro physikalischem Rahmen. Wie groß der virtuelle Adressraum ist, spielt keine Rolle.
</details>

## Klausur
Skript Kap. 2.3.3.
