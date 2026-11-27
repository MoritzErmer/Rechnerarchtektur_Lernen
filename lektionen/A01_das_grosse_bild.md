# A01 – Das große Bild: ISA, Register, Speicher

⏱ ca. 7 Minuten · Skript Kap. 0.1, 0.2, 1.3.1–1.3.2

## Die Idee

Ein Rechner besteht aus **Prozessor**, **Speicher** und **Peripherie**, verbunden über Adress-, Daten- und Steuerbus. Der Prozessor holt sich Befehle aus dem Speicher und führt sie aus. Das ist alles, was er tut.

Die wichtigste Unterscheidung des ganzen Kurses:

| | **ISA** (Instruction Set Architecture) | **Mikroarchitektur** |
|---|---|---|
| Frage | *Was* kann der Prozessor? | *Wie* ist er gebaut? |
| Beispiele | Registeranzahl, Befehle, Adressierungsarten, Befehlscodierung, Speichermodell | Pipeline-Stufen, Caches, Sprungvorhersage, Anzahl ALUs |
| Sichtbar für | Programmierer/Compiler | (eigentlich) niemanden – nur an der Geschwindigkeit |

> **Kernidee:** Die ISA ist ein **Vertrag** zwischen Software und Hardware. Solange die Hardware den Vertrag einhält, läuft jedes Programm – egal ob der Prozessor eine Pipeline hat, superskalar ist oder Caches besitzt. Der halbe Kurs (Pipelining, Caches, Tomasulo) handelt davon, wie man die Mikroarchitektur schneller macht, **ohne den Vertrag zu brechen**.

## Unser Prozessor: der IKR RISC II

Fast jede Klausuraufgabe benutzt ihn. Die wichtigsten Fakten:

- **32 Register** `r0`–`r31`, je 32 Bit
- **`r0` ist immer 0.** Schreiben auf r0 hat keine Wirkung.
- **`r31`** ist das Link-Register (dort landet die Rücksprungadresse bei Unterprogrammaufrufen)
- **Jeder Befehl ist genau 1 Wort (32 Bit) lang**
- **Dreiadressbefehle:** `add r3 := r1,r2` heißt r3 = r1 + r2. Das Ziel steht links vom `:=`.
- **Load/Store-Architektur:** Rechnen geht nur mit Registern. Für den Speicher gibt es eigene Befehle (Lektion A03).
- **Der Speicher ist wortweise adressiert:** An Adresse $100 steht ein 32-Bit-Wort, an $101 das nächste. (Bei x86/ARM wären das $100 und $104, weil dort jedes Byte eine eigene Adresse hat. **Klassische Falle!**)

### Beispiel

```
addi r1 := r0,#5      ; r1 = 0 + 5 = 5
addi r2 := r0,#7      ; r2 = 7
add  r3 := r1,r2      ; r3 = 12
sub  r4 := r1,r2      ; r4 = 5 - 7 = -2
add  r5 := r3,r0      ; r5 = r3  (das ist ein "move"!)
```

Fällt dir auf, dass es gar keinen „move“- oder „lade Konstante“-Befehl braucht? Das erledigt **r0**.

---

## Aufgaben

**1.** Gehört das zur ISA oder zur Mikroarchitektur?
  a) Anzahl der Register
  b) Anzahl der Pipeline-Stufen
  c) Wie ein `add`-Befehl als Bitmuster codiert ist
  d) Größe des Daten-Caches
  e) Dass `r0` immer 0 ist

**2.** Ein Array `A` mit 5 Elementen beginnt an Adresse $100. An welcher Adresse liegt `A[3]`?

**3.** Was steht nach diesem Code in r1, r2, r3?
```
addi r1 := r0,#10
addi r2 := r1,#-3
sub  r3 := r0,r2
add  r0 := r1,r2
add  r1 := r1,r0
```

**4.** 🧠 Warum ist ein Register, das immer 0 ist, so praktisch? Nenne mindestens zwei Befehle, die man sich dadurch spart.

**5.** 🧠 Ein Befehl ist 32 Bit lang. Bei `addi rc := rb,#imm16` braucht man 6 Bit für den Opcode. Wie viele Bit bleiben für die Konstante übrig, und warum genau so viele?

**6.** 🧠 Firma X baut einen neuen IKR-RISC-II-Prozessor mit doppelt so großem Cache. Muss man die alten Programme neu übersetzen? Begründe in einem Satz.

---

<details>
<summary>Lösungen</summary>

**1.** a) ISA · b) Mikroarchitektur · c) ISA · d) Mikroarchitektur · e) ISA
Faustregel: Alles, was ein Assembler-Programmierer *wissen muss*, damit sein Programm korrekt läuft, ist ISA.

**2.** **$103.** Wortadressiert: A[i] liegt an A + i. (Nicht $10C!)

**3.** r1 = 10, r2 = 7, r3 = −7.
`add r0 := r1,r2` wirkt nicht (r0 bleibt 0), also ist danach `add r1 := r1,r0` = 10 + 0 = 10.

**4.** Mit r0 bekommt man geschenkt:
- **move:** `add rc := rb,r0`
- **Konstante laden:** `addi rc := r0,#k`
- **Register nullen:** `add rc := r0,r0`
- **negieren:** `sub rc := r0,rb`
- **absolute Adressierung** (kleine Adressen): `ldd r5 := (r0,$100)`
- **Vergleich mit 0** (`cmps r6 := r5,r0`)
Weniger Befehle = einfacherer Decoder = passt zur RISC-Philosophie.

**5.** 32 − 6 (Opcode) − 5 (rc) − 5 (rb) = **16 Bit**. Je 5 Bit für die Registernummern, weil 2⁵ = 32 Register. Deshalb gibt es nur 16-Bit-Konstanten, und für 32-Bit-Konstanten braucht man zwei Befehle (→ A02).

**6.** Nein. Die Cache-Größe ist Mikroarchitektur, die ISA bleibt gleich. Die Programme laufen unverändert, nur (hoffentlich) schneller.
</details>

➡ Weiter: [A02 – Zahlen im Register](A02_zahlen_im_register.md)
