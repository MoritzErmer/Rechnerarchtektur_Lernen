# B01 · Load/Store: Rechnen nur in Registern

⏱️ 5 min · zurück: [A06](A06_vergleichen_schieben.md) · weiter: [B02](B02_speicherzugriffe.md)

## 🎯 Ziel
Die vier Speicherbefehle lesen und schreiben können und verstehen, warum RISC sie vom Rechnen trennt.

## 📖 Erklärung
| Befehl | Bedeutung | Adressierungsart |
|---|---|---|
| `ldd rc := (rb,disp)` | rc = Mem[rb + disp] | Register indirekt **mit Offset** |
| `ldr rc := (rb,ra)` | rc = Mem[rb + ra] | Register indirekt **mit Index** |
| `std (rb,disp) := rc` | Mem[rb + disp] = rc | mit Offset |
| `str (rb,ra) := rc` | Mem[rb + ra] = rc | mit Index |

`disp` hat 16 Bit **mit Vorzeichen**, `(r1,-2)` ist also erlaubt. Bei `std` steht das Ziel (die Speicherstelle) links.

```ikr
.reg r1 = $100, r2 = 2
.mem $100: 7, -2, 5, 0
ldd r5 := (r1,0)      ; r5 = Mem[$100] = 7
ldr r6 := (r1,r2)     ; r6 = Mem[$102] = 5
add r7 := r5,r6       ; r7 = 12
std (r1,3) := r7      ; Mem[$103] = 12
```

🧠 *Warum so umständlich?* Weil dann jeder Befehl **höchstens einen** Speicherzugriff macht. Dadurch passt jeder Befehl in dieselbe 5-Stufen-Pipeline (Block D). Ein CISC-Befehl wie `ADD #7,-(A2)` bräuchte zwei Speicherzugriffe und zwei Rechenschritte, und so etwas lässt sich kaum pipelinen.

## ✍️ Aufgabe
Gleicher Speicher wie oben, r1 = `$100`.
a) Schreib Code, der `A[0]` und `A[1]` vertauscht.
b) 🧠 Wie lädt man den Inhalt der festen Adresse `$200` mit **einem** Befehl nach r5? (Es gibt keinen „absoluten“ Load.)

<details><summary>✅ Lösung</summary>

a) Man braucht zwei Register als Zwischenspeicher, denn Speicher-zu-Speicher geht nicht:
```ikr
.reg r1 = $100
.mem $100: 7, -2
ldd r5 := (r1,0)
ldd r6 := (r1,1)
std (r1,0) := r6
std (r1,1) := r5
```
b) `ldd r5 := (r0,$200)`, denn r0 = 0. Wieder r0! (Geht für Adressen bis `$7FFF`.)
</details>

## 🎓 Klausur
Jedes Klausurprogramm läuft mit `ldd`/`std` über Arrays. Die Syntax muss sitzen, wenn du in der Klausur selbst Code schreibst (z.B. F26 A1 F15).
