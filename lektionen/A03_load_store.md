# A03 – Load/Store: Arrays im Speicher

⏱ ca. 8 Minuten · Skript Kap. 1.1.3, 1.3.3 (Load/Store-Befehle)

## Die Idee

**RISC-Prinzip:** Rechenbefehle arbeiten *nur* mit Registern. Wer etwas aus dem Speicher braucht, muss es erst **laden**, und wer ein Ergebnis im Speicher haben will, muss es **speichern**.

🧠 *Warum so umständlich?* Weil dann jeder Befehl höchstens **einen** Speicherzugriff macht. Dadurch passt jeder Befehl in dieselbe Pipeline (IF–DC–EX–ME–WB). Ein CISC-Befehl wie `ADD #7,-(A2)` bräuchte 2 Speicherzugriffe und 2 Rechenschritte, und so etwas lässt sich nicht sauber pipelinen. (Das wird in Block B wichtig.)

## Die vier Befehle

| Befehl | Bedeutung | Adressierungsart |
|---|---|---|
| `ldd rc := (rb,disp)` | rc = Mem[rb + disp] | Register indirekt **mit Offset** |
| `ldr rc := (rb,ra)` | rc = Mem[rb + ra] | Register indirekt **mit Index** |
| `std (rb,disp) := rc` | Mem[rb + disp] = rc | mit Offset |
| `str (rb,ra) := rc` | Mem[rb + ra] = rc | mit Index |

`disp` ist eine 16-Bit-Konstante **mit Vorzeichen**, darf also auch negativ sein (`(r1,-2)`).
Achtung bei `std`: Das Ziel (die Speicherstelle) steht links, die Quelle rechts.

### Arrays
Weil der Speicher **wortweise** adressiert ist: **`A[i]` liegt an Adresse `A + i`.**

Typisches Muster zum Durchlaufen eines Arrays (r1 = Zeiger auf das aktuelle Element):
```
ldd  r5 := (r1,0)     ; r5 = aktuelles Element
...
addi r1 := r1,#1      ; Zeiger aufs nächste Element
```

### Beispiel
Speicher: `$100: 7`, `$101: -2`, `$102: 5`, `$103: 0`. Register: r1 = $100, r2 = 2.
```
ldd r5 := (r1,0)      ; r5 = Mem[$100] = 7
ldr r6 := (r1,r2)     ; r6 = Mem[$102] = 5
add r7 := r5,r6       ; r7 = 12
std (r1,3) := r7      ; Mem[$103] = 12
```

---

## Aufgaben

Ausgangslage für 1–3: `$100: 7`, `$101: -2`, `$102: 5`, `$103: 0`, r1 = $100, r2 = 1.

**1.** Was steht nach `ldd r5 := (r1,2)` in r5?

**2.** Was steht nach `ldr r6 := (r1,r2)` in r6?

**3.** Schreib Code, der `A[0]` und `A[1]` vertauscht (A beginnt bei r1).

**4.** 🧠 Es gibt keinen Befehl „lade von absoluter Adresse“. Wie lädt man trotzdem den Inhalt von Adresse $200 in r5, mit nur einem Befehl?

**5.** ⭐ **Echte Klausuraufgabe (F2026, Aufg. 2, Frage 4).** Das Unterprogramm berechnet die Fibonacci-Folge in ein Array. Es wird mit **r1 = $100** (Adresse des Arrays) und **r2 = 8** (Anzahl) aufgerufen.
```
 0 fib:  add  r2 := r1, r2
 1       addi r5 := r0, #1
 2       std  (r1, 0) := r5
 3       std  (r1, 1) := r5
 4       addi r1 := r1, #2
 5 loop: cmpu r3 := r2, r1
 6       ble  r3, end
 7       ldd  r5 := (r1, -2)
 8       ldd  r6 := (r1, -1)
 9       add  r5 := r5, r6
10       std  (r1, 0) := r5
11       addi r1 := r1, #1
12       bra  loop
13 end:  jmp  r31
```
Gib die **Adressen der ersten 11 Datenspeicherzugriffe** in Reihenfolge an. Markiere Lesezugriffe mit R und Schreibzugriffe mit W. (Beispiel-Format: `W $100`)

🧠 Bonus: Was steht nach Zeile 0 in r2, und wofür wird das benutzt?

---

<details>
<summary>Lösungen</summary>

**1.** Mem[$100 + 2] = Mem[$102] = **5**

**2.** Mem[$100 + 1] = **−2**

**3.**
```
ldd r5 := (r1,0)
ldd r6 := (r1,1)
std (r1,0) := r6
std (r1,1) := r5
```
(Man braucht zwei Register als Zwischenspeicher. Speicher-zu-Speicher geht bei Load/Store-Architektur nicht.)

**4.** `ldd r5 := (r0,$200)`, denn r0 = 0, also Adresse = 0 + $200. Funktioniert für Adressen bis $7FFF (16 Bit mit Vorzeichen).

**5.**
```
W $100, W $101,                 ← Zeilen 2, 3
R $100, R $101, W $102,         ← 1. Iteration (r1 = $102)
R $101, R $102, W $103,         ← 2. Iteration (r1 = $103)
R $102, R $103, W $104          ← 3. Iteration (r1 = $104)
```
Bonus: r2 = $100 + 8 = **$108** = die Adresse direkt hinter dem Array-Ende. Die Schleife vergleicht in Zeile 5 den laufenden Zeiger r1 mit dieser Endadresse (`cmpu`, weil Adressen vorzeichenlos sind!) und bricht ab, sobald r1 ≥ $108 ist. Statt einen Zähler mitzuführen, spart man sich so einen Befehl pro Iteration.

🧠 Fällt dir auf, dass Zeile 8 genau die Adresse liest, die Zeile 10 in der *vorherigen* Iteration geschrieben hat (und Zeile 7 die von vor zwei Iterationen)? Diese **Speicherabhängigkeit** wird später bei Caches und bei Tomasulo (Load-Buffer) zum Problem. Diese Aufgabe kommt in der Klausur also noch einmal vor.
</details>

➡ Weiter: [A04 – Vergleiche, Sprünge, Schleifen](A04_spruenge_schleifen.md)
