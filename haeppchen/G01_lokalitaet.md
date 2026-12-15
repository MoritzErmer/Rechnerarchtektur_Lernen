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

## Kurzfragen
<details><summary>Was ist zeitliche Lokalität?</summary>

Auf ein Speicherwort, auf das zugegriffen wurde, wird mit hoher Wahrscheinlichkeit bald wieder zugegriffen.
</details>

<details><summary>Was ist räumliche Lokalität?</summary>

Nach einem Zugriff wird mit hoher Wahrscheinlichkeit bald auf benachbarte Speicherworte zugegriffen. Deshalb lädt ein Cache ganze Zeilen.
</details>

<details><summary>Welche Nutzkapazität hat ein Cache mit 4 Zeilen zu je 4 Worten? (F25 A1 F6a)</summary>

16 Worte bzw. 64 Byte.
</details>

<details><summary>Wie viele Zeilen hat ein Cache mit 1024 Worten Nutzkapazität und 8 Worten pro Zeile? (F24 A1 F2a)</summary>

1024 / 8 = 128 Zeilen.
</details>

<details><summary>Warum hat ein Befehl wie `add` keinen Zugriff auf den Daten-Cache, aber auf den Befehls-Cache?</summary>

Jeder Befehl muss aus dem Speicher geholt werden (Befehls-Cache). Auf Daten im Speicher greifen nur Load- und Store-Befehle zu.
</details>
