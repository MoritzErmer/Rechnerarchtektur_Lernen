# G02 · Tag, Index, Offset ausrechnen

8 min · zurück: [G01](G01_lokalitaet.md) · weiter: [G03](G03_hit_miss_folge.md)

## Ziel
Eine Adresse für einen Direct-Mapped Cache in Tag, Index und Offset zerlegen.

## Erklärung
**Direct-Mapped Cache**: Jede Adresse kann nur in **einer** Zeile liegen. Die Adresse wird zerlegt:

| Tag | Index | Offset |
|---|---|---|

- **Offset**: Wort in der Zeile. Bits = log₂(Wörter pro Zeile).
- **Index**: welche Zeile. Bits = log₂(Anzahl Zeilen), Zeilen = Kapazität / Zeilengröße.
- **Tag**: der Rest. Wird in der Zeile gespeichert und beim Zugriff verglichen.

Beim IKR RISC II ist der Speicher **wortadressiert**: Der Offset zählt Wörter, nicht Bytes (A03).

Beispiel aus F24 (sinngemäß): 1024 Wörter Kapazität, 8 Wörter pro Zeile, 32-Bit-Adressen → 128 Zeilen, Offset 3, Index 7, Tag 22 Bit.

## Aufgabe
Ein Cache hat 4096 Wörter Kapazität und 16 Wörter pro Zeile, Adressen sind 32 Bit breit (wortadressiert).
1. Wie viele Zeilen hat er? Wie breit sind Tag, Index und Offset?
2. Zerlege die Adresse $00012345.
3. Ein Programm liegt ab $000188F0 und ist 40 Befehle lang. In welchen Zeilen (Index) liegt es?

<details><summary>Lösung</summary>

1. 4096 / 16 = **256 Zeilen**. Offset **4**, Index **8**, Tag 32 − 12 = **20 Bit**.
2. $12345: Offset = $5, Index = $34, Tag = $00012 (einfach die Hex-Ziffern abteilen: die letzte Ziffer ist der Offset, die zwei davor der Index).
3. $188F0 … $18917: Index $8F (Offset 0–F), $90 (ganz), $91 (Offset 0–7). Also **3 Zeilen**: $8F, $90, $91, jeweils Tag $00018.
</details>

## Check
? Direct-Mapped, 2048 Wörter Kapazität, 4 Wörter pro Zeile, 32-Bit-Adressen (wortadressiert). Wie viele Index-Bits?
= 9 ±0
> 2048 / 4 = 512 Zeilen → log₂ 512 = 9

? Gleicher Cache. Wie viele Tag-Bits?
= 21 ±0
> 32 − 9 (Index) − 2 (Offset)

## Klausur
**F24 F2/F3/F5** (Zeilen, Feldbreiten, Index und Tag von Programm und Daten), **F26 A2 F5**, F25 F6.

## Kurzfragen
<details><summary>Cache mit 128 Zeilen à 8 Worten, direct mapped, 32-Bit-Wortadressen: Feldbreiten? (F24 A1 F2b)</summary>

Offset 3 Bit, Index 7 Bit, Tag 22 Bit.
</details>

<details><summary>Cache mit 4 Zeilen à 4 Worten, direct mapped: Feldbreiten? (F25 A1 F6c)</summary>

Tag 28 Bit, Index 2 Bit, Offset 2 Bit.
</details>

<details><summary>Cache mit 8 Zeilen à 4 Worten, direct mapped: Feldbreiten? (F26 A2 F5)</summary>

Tag 27 Bit, Index 3 Bit, Offset 2 Bit.
</details>

<details><summary>Was ändert sich an den Feldern, wenn derselbe Cache 2-fach satzassoziativ wird?</summary>

Halb so viele Sätze: Index 1 Bit schmaler, Tag 1 Bit breiter. Offset bleibt.
</details>

<details><summary>Warum braucht ein vollassoziativer Cache keinen Index?</summary>

Jede Zeile kann jeden Block aufnehmen. Es wird in allen Zeilen gleichzeitig das Tag verglichen.
</details>

<details><summary>Cache 128 Zeilen à 8 Worte: Adresse $000188FF. Index und Offset?</summary>

Zeilenadresse $311F, Index $1F, Tag $62, Offset 7 (letztes Wort der Zeile).
</details>
