# A05 · Konstanten: addi, addli, addhi

⏱️ 5 min · zurück: [A04](A04_zweierkomplement.md) · weiter: [A06](A06_vergleichen_schieben.md)

## 🎯 Ziel
Wissen, wie eine 16-Bit-Konstante auf 32 Bit erweitert wird, und 32-Bit-Konstanten laden können.

## 📖 Erklärung
Im Befehl stehen nur 16 Bit (A03). Vor dem Rechnen wird die Konstante auf 32 Bit **erweitert**:

| Befehl | Erweiterung | aus `#$FFFF` wird |
|---|---|---|
| `addi` | **vorzeichenrichtig** (oberstes Bit wird kopiert) | `$FFFFFFFF` = −1 |
| `addli` | **vorzeichenlos** (mit Nullen auffüllen) | `$0000FFFF` = 65535 |
| `addhi` | ins **obere** Halbwort (× $10000) | `$FFFF0000` |

**32-Bit-Konstante laden = zwei Befehle:**
```ikr
addli r1 := r0,#$5678     ; r1 = $00005678
addhi r1 := r1,#$1234     ; r1 = $12345678
```
Übrigens: `subi` gibt es nicht, weil `addi` mit negativer Konstante dasselbe tut (`addi r2 := r2,#-1`).

## ✍️ Aufgabe
a) Lade `$1234ABCD` mit zwei Befehlen in r4.
b) 🧠 Was kommt heraus, wenn man im ersten Befehl aus Versehen `addi` statt `addli` nimmt? Warum?

<details><summary>✅ Lösung</summary>

a)
```ikr
addli r4 := r0,#$ABCD     ; r4 = $0000ABCD
addhi r4 := r4,#$1234     ; r4 = $1234ABCD
```
b) `$ABCD` hat das oberste Bit 1 (A = 1010). `addi` erweitert also mit Einsen → `$FFFFABCD`.
Dann + `$12340000` = `$1233ABCD` (Übertrag fällt raus). Das ist **um 1 im oberen Halbwort falsch**.

Bei `$5678` wäre es egal gewesen, weil das oberste Bit 0 ist. Der Fehler tritt also nur manchmal auf, und gerade deshalb ist er gefährlich.

Im Simulator: Beispiel `konstanten.s` zeigt beide Varianten.
</details>

## 🎓 Klausur
Wenn du in der Klausur selbst Code schreiben musst und eine Konstante > 32767 brauchst, ist das der Weg. Vorzeichenrichtig/vorzeichenlos taucht außerdem bei `cmpsi`/`cmpui` wieder auf.
