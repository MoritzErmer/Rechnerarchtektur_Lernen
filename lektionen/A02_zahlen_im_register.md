# A02 – Zahlen im Register: Hex, Zweierkomplement, Vorzeichenerweiterung

⏱ ca. 8 Minuten · Skript Kap. 1.3.3 (Arithmetische Befehle)

## Die Idee

Ein Register enthält **nur 32 Bits**. Ob das eine positive Zahl, eine negative Zahl oder eine Adresse ist, **entscheidet der Befehl**, nicht das Register. Genau das ist der Unterschied zwischen `cmps` und `cmpu` oder zwischen `asr` und `lsr`.

### Hex-Schreibweise
Im Skript steht `$` für Hex. 4 Bit = 1 Hex-Ziffer, also 32 Bit = 8 Hex-Ziffern.
`$0000000A` = 10 · `$000000FF` = 255

### Zweierkomplement (negative Zahlen)
−x = alle Bits von x invertieren, dann +1.

| Dezimal | 32-Bit-Hex |
|---|---|
| −1 | `$FFFFFFFF` |
| −2 | `$FFFFFFFE` |
| −5 | `$FFFFFFFB` |
| −16 | `$FFFFFFF0` |

Merkregel: **Oberstes Bit = 1 → negativ** (bei vorzeichenbehafteter Interpretation).

### Vorzeichenerweiterung: die 16-Bit-Konstante
Befehle haben nur 16 Bit Platz für eine Konstante (A01, Aufgabe 5). Bevor gerechnet wird, muss die auf 32 Bit **erweitert** werden. Dafür gibt es zwei Möglichkeiten:

| Befehl | Erweiterung | `#$FFFF` wird zu |
|---|---|---|
| `addi` | **vorzeichenrichtig** (oberstes Bit wird kopiert) | `$FFFFFFFF` (= −1) |
| `addli` | **vorzeichenlos** (mit Nullen auffüllen) | `$0000FFFF` (= 65535) |

### 32-Bit-Konstanten laden
`addhi rc := rb,#imm` addiert `imm × $10000`, also die Konstante ins **obere** Halbwort.
```
addli r1 := r0,#$5678     ; r1 = $00005678
addhi r1 := r1,#$1234     ; r1 = $12345678
```

### Vergleichen
`cmps rc := rb,ra` schreibt **+1**, **0** oder **−1** nach rc (für rb > ra, rb = ra, rb < ra).
`cmpu` macht dasselbe, interpretiert die Bits aber **ohne** Vorzeichen.

### Schieben um 1 Stelle
- `lsr`: nach rechts, links kommt eine **0** rein → vorzeichenlose Division durch 2
- `asr`: nach rechts, links wird das **Vorzeichenbit kopiert** → vorzeichenbehaftete Division durch 2
- `lsl`/`asl`: nach links, rechts kommt 0 rein → ×2

---

## Aufgaben

**1.** Schreib −3 und −8 als 32-Bit-Hex.

**2.** Was steht danach in r1 und r2 (in Hex)?
```
addi  r1 := r0,#$FFFF
addli r2 := r0,#$FFFF
```

**3.** r1 = `$FFFFFFFF`, r2 = `$00000001`. Was liefern
  a) `cmps r3 := r1,r2`
  b) `cmpu r4 := r1,r2`

**4.** r5 = −6 = `$FFFFFFFA`. Was liefern `asr r6 := r5` und `lsr r7 := r5`? (Hex, und für asr auch dezimal)

**5.** ⭐ Lade `$1234ABCD` mit zwei Befehlen in r4.
🧠 Bonus: Was käme raus, wenn man statt `addli` aus Versehen `addi` als ersten Befehl nimmt? Warum?

**6.** ⭐🧠 Dieser Trick stammt aus der Klausur F2026:
```
cmps r6 := r5,r0
asr  r6 := r6
```
Was steht danach in r6, wenn r5 < 0, r5 = 0 und r5 > 0 ist? Was „bedeutet“ r6 danach?

---

<details>
<summary>Lösungen</summary>

**1.** −3 = `$FFFFFFFD`, −8 = `$FFFFFFF8`.
(Kontrolle: −3 + 3 = $FFFFFFFD + 3 = $1_00000000, das oberste Bit fällt raus → 0 ✓)

**2.** r1 = `$FFFFFFFF` (= −1), r2 = `$0000FFFF` (= 65535). Gleiche Bits in der Konstante, aber unterschiedlich erweitert.

**3.** a) Mit Vorzeichen ist r1 = −1 < 1 → r3 = **−1** (`$FFFFFFFF`).
b) Ohne Vorzeichen ist r1 = 4 294 967 295 > 1 → r4 = **+1**.
🧠 Dieselben Bits, aber ein anderes Ergebnis. Der Befehl bestimmt die Interpretation.

**4.** `asr`: `$FFFFFFFD` = **−3** (−6 / 2 ✓, das Vorzeichen bleibt erhalten).
`lsr`: `$7FFFFFFD`, eine riesige positive Zahl, weil links eine 0 reinkommt.

**5.**
```
addli r4 := r0,#$ABCD     ; r4 = $0000ABCD
addhi r4 := r4,#$1234     ; r4 = $1234ABCD
```
Mit `addi` zuerst: `$ABCD` hat oberstes Bit 1 → r4 = `$FFFFABCD`. Dann + `$12340000` = `$1233ABCD` (Übertrag fällt raus). **Falsch, um genau 1 im oberen Halbwort.**

**6.**
| r5 | cmps → r6 | asr → r6 |
|---|---|---|
| < 0 | −1 = `$FFFFFFFF` | `$FFFFFFFF` |
| = 0 | 0 | 0 |
| > 0 | +1 = `$00000001` | `$00000000` (die 1 fällt rechts raus) |

r6 ist danach eine **Maske**: lauter Einsen, wenn r5 negativ ist, sonst lauter Nullen. Mit `and r9 := r6,r5` bekommt man „r5, falls negativ, sonst 0“, **ohne Sprungbefehl**. Das heißt *Branchless Programming* (kommt in A07 und bei der Sprungvorhersage wieder).
</details>

➡ Weiter: [A03 – Load/Store](A03_load_store.md)
