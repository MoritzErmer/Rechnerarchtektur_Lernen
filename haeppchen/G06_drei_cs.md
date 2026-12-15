# G06 · Die drei Cs: warum ein Miss passiert

6 min · zurück: [G05](G05_schreibstrategien.md) · weiter: [G07](G07_cache_leistung.md)

## Ziel
Jeden Miss einer der drei Ursachen zuordnen.

## Erklärung
- **Compulsory** (Erstzugriff): Die Zeile war noch nie im Cache. Unvermeidbar (außer durch Vorabladen).
- **Capacity** (Kapazität): Die Daten passen insgesamt nicht in den Cache. Auch ein vollassoziativer Cache gleicher Größe hätte den Miss.
- **Conflict** (Adresskonflikt): Die Daten würden passen, aber mehrere Adressen konkurrieren um dieselbe Zeile oder Menge. Ein vollassoziativer Cache hätte keinen Miss.

Gegenmittel: größere Zeilen (weniger Compulsory, solange räumliche Lokalität da ist), größerer Cache (Capacity), mehr Assoziativität (Conflict).

## Aufgabe
Ordne zu (Cache aus G03, 64 Wörter, Direct-Mapped):
1. der allererste Zugriff R $1000,
2. R $1001 im Fall „B ab $1040“,
3. ein Programm durchläuft ein Array mit 1000 Wörtern zweimal hintereinander; die Misses im zweiten Durchlauf.

<details><summary>Lösung</summary>

1. **Compulsory**.
2. **Conflict**: Die Zeile war da, wurde aber von B mit demselben Index verdrängt. Ein vollassoziativer Cache hätte beide gehalten.
3. **Capacity**: 1000 Wörter passen in keinen 64-Wort-Cache, egal wie assoziativ.
</details>

## Klausur
**F25 F10, F26 A2 F7:** „Erstzugriff, Kapazität oder Adresskonflikt?“
