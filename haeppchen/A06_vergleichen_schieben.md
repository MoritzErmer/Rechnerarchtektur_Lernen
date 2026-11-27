# A06 · Vergleichen und Schieben

⏱️ 5 min · zurück: [A05](A05_konstanten.md) · weiter: [B01](B01_load_store.md)

## 🎯 Ziel
`cmps`/`cmpu` und `asr`/`lsr` unterscheiden: gleiche Bits, andere Interpretation.

## 📖 Erklärung
**Vergleichen:** `cmps rc := rb,ra` schreibt **+1**, **0** oder **−1** nach rc (rb >, =, < ra).

| | interpretiert die Bits | typisch für |
|---|---|---|
| `cmps`, `cmpsi` | **mit** Vorzeichen | Zahlen |
| `cmpu`, `cmpui` | **ohne** Vorzeichen | **Adressen**, Zähler |

**Schieben um 1 Stelle nach rechts:**
- `lsr` (logisch): links kommt eine **0** rein → vorzeichenlos ÷ 2
- `asr` (arithmetisch): links wird das **Vorzeichenbit kopiert** → vorzeichenbehaftet ÷ 2

Nach links (`lsl`/`asl`): rechts kommt 0 rein → × 2.

## ✍️ Aufgabe
a) r1 = `$FFFFFFFF`, r2 = 1. Was liefern `cmps r3 := r1,r2` und `cmpu r4 := r1,r2`?
b) r5 = −6 = `$FFFFFFFA`. Was liefern `asr r6 := r5` und `lsr r7 := r5`?
c) 🧠 Warum benutzt das Fibonacci-Programm aus A03 `cmpu` und nicht `cmps`, um zwei Adressen zu vergleichen?

<details><summary>✅ Lösung</summary>

a) `cmps`: −1 < 1 → r3 = **−1**. `cmpu`: 4 294 967 295 > 1 → r4 = **+1**. Dieselben Bits, aber ein anderes Ergebnis.

b) `asr` → `$FFFFFFFD` = **−3** ✓. `lsr` → `$7FFFFFFD`, eine riesige positive Zahl.

c) Adressen sind nie negativ. Eine Adresse ≥ `$80000000` hätte das oberste Bit 1, und `cmps` würde sie fälschlich für kleiner als `$100` halten.
</details>

## 🎓 Klausur
`cmps` + `asr` zusammen ergeben einen berühmten Trick aus **F26 A1 F9**, kommt in [C04](C04_branchless.md).
