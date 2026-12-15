# G01 · Speicherhierarchie und Lokalität

5 min · zurück: [F06](F06_ras.md) · weiter: [G02](G02_tag_index_offset.md)

## Ziel
Begründen, warum Caches funktionieren, und zeitliche von räumlicher Lokalität unterscheiden.

## Erklärung
Schneller Speicher ist teuer und klein, großer Speicher langsam. Deshalb eine **Hierarchie**: Register, Caches (L1, L2, …), Hauptspeicher, Massenspeicher.

Das klappt, weil Programme **lokal** zugreifen:
- **Zeitliche Lokalität**: Auf dasselbe Wort wird bald wieder zugegriffen (Schleifenvariablen, Schleifencode, ein gerade geschriebenes Wort wird wieder gelesen).
- **Räumliche Lokalität**: Auf benachbarte Wörter wird bald zugegriffen (Arrays durchlaufen, Befehle nacheinander holen).

Ein Cache nutzt beides: Er behält kürzlich benutzte Daten (zeitlich) und lädt immer eine ganze **Zeile** mit mehreren Wörtern (räumlich).

## Aufgabe
Ist der Hit jeweils auf zeitliche oder räumliche Lokalität zurückzuführen? (Zeilen mit 8 Wörtern, alles in einer Zeile)
1. `ldd r5 := (r1,1)` direkt nach `ldd r4 := (r1,0)` (Miss)
2. `std (r1,0) := r5` direkt nach `ldd r4 := (r1,0)`
3. Das zweite Holen des Befehls am Schleifenanfang

<details><summary>Lösung</summary>

1. **Räumlich**: Nachbarwort, mit der Zeile geladen.
2. **Zeitlich**: dasselbe Wort noch einmal.
3. **Zeitlich**: derselbe Befehl wird wiederholt geholt.
</details>

## Klausur
**F24 F6, F25 F10:** „Ist der Hit auf zeitliche oder räumliche Lokalität zurückzuführen?“
