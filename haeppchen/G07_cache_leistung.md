# G07 · Ausführungszeit mit Cache-Misses

7 min · zurück: [G06](G06_drei_cs.md) · weiter: [G08](G08_cache_von_hand.md)

## Ziel
Die Laufzeit eines Programms mit Misses ausrechnen.

## Erklärung
Ohne Misses gilt das Takte-Rezept aus E04. Jeder Miss hält die Pipeline zusätzlich für die **Miss-Latenz** an:

**Takte = Takte ohne Misses + Anzahl Misses · Miss-Latenz**

Mittlere Zugriffszeit: t = t_Hit + Miss-Rate · Miss-Strafe.

Hit-Rate = Hits / Zugriffe. Bei Befehlscaches zählt jeder geholte Befehl als Zugriff.

## Aufgabe
1. Ein Programm braucht ohne Misses 120 Takte und hat 6 Daten-Misses mit je 11 Takten Latenz. Wie lange läuft es?
2. Ein Befehlscache hat beim Ausführen eines Unterprogramms 4 Misses. Das Unterprogramm führt 16 + 9 · (L − 2) Befehle aus. Wie hoch ist die Hit-Rate in Abhängigkeit von L?

<details><summary>Lösung</summary>

1. 120 + 6 · 11 = **186 Takte**.
2. Hits = Zugriffe − Misses = 12 + 9 · (L − 2). Hit-Rate = (12 + 9 (L − 2)) / (16 + 9 (L − 2)) = **(9L − 6) / (9L − 2)**. Für großes L nahe 100 %: Die Schleife ist nach dem ersten Durchlauf im Cache.
</details>

## Check
? 100 Iterationen à 8 Takte ohne Misses, insgesamt 25 Misses mit je 10 Takten Latenz. Gesamttakte?
= 1050 ±0
> 800 + 25 · 10

? t_Hit = 1 Takt, Miss-Rate 5 %, Miss-Strafe 20 Takte. Mittlere Zugriffszeit in Takten?
= 2 ±1 %
> 1 + 0,05 · 20

## Klausur
**F24 F4** (Hit-Rate in Abhängigkeit von L), **F26 A2 F8** (Ausführungszeit mit 11 Takten Miss-Latenz).
