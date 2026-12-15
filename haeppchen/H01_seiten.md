# H01 · Seiten, Rahmen und Adressumsetzung

7 min · zurück: [G08](G08_cache_von_hand.md) · weiter: [H02](H02_seitentabellen.md)

## Ziel
Eine virtuelle Adresse in eine physikalische umrechnen.

## Erklärung
Jedes Programm sieht einen eigenen **virtuellen Adressraum**. Er ist in **Seiten** gleicher Größe aufgeteilt, der physikalische Speicher in gleich große **Rahmen**.

- Virtuelle Adresse = **Seitennummer** | **Offset**.
- Die **Seitentabelle** bildet Seitennummer → Rahmennummer ab (plus Attribute: gültig, beschreibbar, …).
- Physikalische Adresse = **Rahmennummer** | **Offset** (der Offset bleibt gleich).
- Ist die Seite nicht im Speicher: **Page Fault**, das Betriebssystem lädt sie nach.

Vorteile: Programme sind voneinander geschützt, jedes darf bei Adresse 0 beginnen, und es kann mehr virtueller als physikalischer Speicher genutzt werden.

## Aufgabe
Seiten haben 1024 Wörter, virtuelle Adressen 32 Bit. Die Seitentabelle enthält: Seite 0 → Rahmen 7, Seite 1 → Rahmen 2, Seite 2 → nicht im Speicher.
1. Wie viele Bits haben Offset und Seitennummer?
2. Übersetze die virtuellen Adressen $000004A0 und $00000123.
3. Was passiert bei $00000900?

<details><summary>Lösung</summary>

1. Offset **10 Bit**, Seitennummer **22 Bit**.
2. $4A0 = Seite 1, Offset $0A0 → Rahmen 2 → **$8A0**. $123 = Seite 0, Offset $123 → Rahmen 7 → 7 · $400 + $123 = **$1D23**.
3. $900 = Seite 2 → nicht im Speicher → **Page Fault**.
</details>

## Check
? 32-Bit-virtuelle Adressen, Seiten mit 2¹² Wörtern. Wie viele Bits hat die Seitennummer?
= 20 ±0
> 32 − 12 Offset-Bits

? Was bleibt bei der Adressumsetzung gleich?
- [x] der Offset
- [ ] die Seitennummer
- [ ] die Rahmennummer

## Klausur
Skript Kap. 2.3.1–2.3.2. Rechnen mit Seiten ist das Gegenstück zu Tag/Index/Offset (G02).
