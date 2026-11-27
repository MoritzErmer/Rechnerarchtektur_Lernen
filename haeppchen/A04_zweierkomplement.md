# A04 · Hex und Zweierkomplement

⏱️ 5 min · zurück: [A03](A03_speicher_befehlswort.md) · weiter: [A05](A05_konstanten.md)

## 🎯 Ziel
Negative Zahlen in Hex sofort erkennen und selbst bilden.

## 📖 Erklärung
Im Skript steht `$` für Hex. 1 Hex-Ziffer = 4 Bit, 32 Bit = 8 Hex-Ziffern.

**Zweierkomplement:** −x = alle Bits von x invertieren, dann +1.

| dezimal | 32 Bit Hex | als Byte |
|---|---|---|
| −1 | `$FFFFFFFF` | `$FF` |
| −2 | `$FFFFFFFE` | `$FE` |
| −5 | `$FFFFFFFB` | `$FB` |
| −16 | `$FFFFFFF0` | `$F0` |

- Oberstes Bit = 1 → **negativ** (wenn vorzeichenbehaftet gelesen)
- Probe: x + (−x) = `$1_00000000`, die 1 fällt links raus → 0 ✓

🧠 Ein Register enthält **nur Bits**. Ob `$FFFFFFFF` die Zahl −1 oder 4 294 967 295 ist, entscheidet **der Befehl**, der es benutzt (A06).

## ✍️ Aufgabe
a) Schreib −3 und −8 als 32-Bit-Hex.
b) Welche Dezimalzahl ist `$FFFFFFF9` (mit Vorzeichen)?
c) In einer Klausur liegt ein Array „gepackt“ im Speicher: vier 8-Bit-Elemente pro Wort, z.B. `$0102FB03`. Welche vier Zahlen stehen darin?

<details><summary>✅ Lösung</summary>

a) −3 = `$FFFFFFFD`, −8 = `$FFFFFFF8`

b) `$FFFFFFF9`: invertieren → `$00000006`, +1 → 7, also **−7**.

c) `$01` `$02` `$FB` `$03` → **1, 2, −5, 3** (`$FB` = −5, siehe Tabelle).
</details>

## 🎓 Klausur
c) stammt aus **F26 A1** (SIMD-Teil): Dort steht A = {1, 2, −5, 3, …} gepackt als `{0102FB03, FD0205FC, FE0800F9}`. Ohne flüssiges Zweierkomplement kann man da nichts tracen.
