# G04 · Mengenassoziativ, vollassoziativ und LRU

7 min · zurück: [G03](G03_hit_miss_folge.md) · weiter: [G05](G05_schreibstrategien.md)

## Ziel
Den Unterschied zwischen Direct-Mapped, n-fach mengenassoziativ und vollassoziativ erklären.

## Erklärung
- **Direct-Mapped**: Eine Adresse → genau eine Zeile. Billig, schnell, aber Konflikte.
- **n-fach mengenassoziativ** (set-associative): Der Index wählt eine **Menge** von n Zeilen, die Adresse darf in jede davon. n Tag-Vergleicher parallel. Weniger Konflikte.
- **Vollassoziativ**: Eine Adresse darf überall hin, kein Index. Teuer (ein Vergleicher pro Zeile), nur für kleine Caches (z.B. TLB).

Bei gleicher Kapazität: doppelte Assoziativität → halb so viele Mengen → ein Index-Bit weniger, ein Tag-Bit mehr.

Ist eine Menge voll, muss eine Zeile **verdrängt** werden. Üblich: **LRU** (Least Recently Used, U09) oder Pseudo-LRU.

## Aufgabe
Der Cache aus G03 (64 Wörter, 4 Wörter pro Zeile) wird 2-fach mengenassoziativ gebaut.
1. Wie viele Mengen hat er, wie breit sind Index und Offset?
2. Wie viele Misses gibt es jetzt beim Kopieren mit A ab $1000 und B ab $1040?

<details><summary>Lösung</summary>

1. 16 Zeilen / 2 = **8 Mengen**: Index **3 Bit**, Offset **2 Bit**.
2. A[0–3] und B[0–3] landen in derselben Menge 0, passen aber jetzt gleichzeitig hinein (2 Wege). Nur noch Erstzugriffe: pro 4 Elemente ein Miss für A und einer für B → **4 Misses**.
</details>

## Klausur
Skript Kap. 2.2.3/2.2.4, F23 A2 (Pseudo-LRU), Ü1 (LRU).

## Kurzfragen
<details><summary>Wie viele Bits braucht LRU pro Satz bei 2 Wegen?</summary>

Ein Bit: Es zeigt auf den Weg, der als nächstes ersetzt wird.
</details>

<details><summary>Wie viele Bits braucht Pseudo-LRU pro Satz bei 4 Wegen?</summary>

Drei Bits, als Binärbaum (eines für die Hälfte, je eines pro Hälfte).
</details>

<details><summary>Vorteil satzassoziativ gegenüber direct mapped?</summary>

Weniger adressbedingte Konflikte (Conflict Misses), weil ein Block in mehreren Wegen liegen kann.
</details>

<details><summary>Vorteil satzassoziativ gegenüber vollassoziativ?</summary>

Wesentlich effizienter implementierbar: nur m Tag-Vergleicher statt einer pro Zeile, LRU für kleine m billig.
</details>

<details><summary>Wie werden die PLRU-Bits bei einem Zugriff auf Weg 2 gesetzt?</summary>

b0 zeigt nach links (weg von der rechten Hälfte), b2 zeigt auf Weg 3. b1 bleibt.
</details>
