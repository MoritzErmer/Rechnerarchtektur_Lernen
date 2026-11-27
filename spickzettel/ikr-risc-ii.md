# Spickzettel IKR RISC II

## Steckbrief
- 32-Bit-Wortbreite, **1-Wort-Befehle** (jeder Befehl = 32 Bit)
- **Dreiadressmaschine**: `op rc := rb, ra` → Ziel steht **links** (Achtung: beim IKR CISC/68000 umgekehrt!)
- **Load/Store-Architektur**: Rechnen nur mit Registern, Speicher nur über `ldd/ldr/std/str`
- Speicher **wortweise adressiert**: Adresse +1 = nächstes 32-Bit-Wort (nicht +4!)
- 32 Register `r0`–`r31`
  - `r0` = immer 0 (Schreiben wirkungslos)
  - `r31` = Link-Register (Rücksprungadresse bei `bsr`/`jsr`)
- **Keine Flags**: bedingte Sprünge testen ein Register gegen 0

## Klausur-Konvention für Unterprogramme
- Parameter in `r1`, `r2`, `r3`, …
- Rückgabewert in `r1`
- Rücksprung mit `jmp r31`

## Arithmetik
| Befehl | Bedeutung |
|---|---|
| `add rc := rb,ra` | rc = rb + ra |
| `addi rc := rb,#imm16` | rc = rb + imm (imm **vorzeichenrichtig** erweitert) |
| `addli rc := rb,#imm16` | rc = rb + imm (imm **mit Nullen** erweitert) |
| `addhi rc := rb,#imm16` | rc = rb + (imm << 16) |
| `sub rc := rb,ra` | rc = rb − ra |
| `addx`/`subx` | nur Übertrag (0/1) – für 64-Bit-Arithmetik |
| `cmps rc := rb,ra` | rc = +1 / 0 / −1 für rb > / = / < ra (**mit** Vorzeichen) |
| `cmpu rc := rb,ra` | dasselbe **ohne** Vorzeichen |
| `cmpsi`, `cmpui` | Vergleich mit Konstante |

Tricks: `move` = `add rc := rb,r0` · `neg` = `sub rc := r0,rb` · `subi` = `addi` mit negativer Konstante · Register nullen = `add rc := r0,r0`

## Logik & Schieben
| Befehl | Bedeutung |
|---|---|
| `and`, `or`, `xor` | bitweise, zwei Register |
| `and0i` / `and1i` | AND mit Konstante, obere 16 Bit mit 0 / mit 1 aufgefüllt |
| `ori`, `xori` | mit Konstante (obere 16 Bit = 0) |
| `not rc := rb` | bitweise invertieren |
| `lsl`/`lsr` | logisch schieben um **1** Stelle (rechts: 0 rein) |
| `asl`/`asr` | arithmetisch um 1 Stelle (`asr`: Vorzeichenbit wird kopiert) |
| `rol`/`ror` | rotieren um 1 Stelle |
| `extb`/`exth` | Byte 0 / Halbwort vorzeichenrichtig auf 32 Bit erweitern |
| `swapb` | Byte 3↔2 und Byte 1↔0 tauschen |
| `swaph` | oberes ↔ unteres Halbwort tauschen |

## Speicher
| Befehl | Bedeutung |
|---|---|
| `ldd rc := (rb,disp16)` | rc = Mem[rb + disp] |
| `ldr rc := (rb,ra)` | rc = Mem[rb + ra] |
| `std (rb,disp16) := rc` | Mem[rb + disp] = rc |
| `str (rb,ra) := rc` | Mem[rb + ra] = rc |

## Sprünge
| Befehl | Art | Ziel | Ausgeführt in | Straftakte ohne Vorhersage (wenn gesprungen) |
|---|---|---|---|---|
| `beq bne blt bgt ble bge rc,ziel` | bedingt | statisch | EX | 2 |
| `bra`, `bsr` | unbedingt | statisch | DC | 1 |
| `jmp rb`, `jsr rb` | unbedingt | **dynamisch** (Register) | EX | 2 |

`beq r5,x` heißt: springe, wenn **r5 = 0**. `blt r5,x`: wenn r5 < 0. usw.

## Pipeline-Merksätze (Details in Block B)
- 5 Stufen: **IF – DC – EX – ME – WB**, idealerweise 1 Befehl pro Takt
- RAW zwischen ALU-Befehlen → **Forwarding**, kein Takt Verlust
- Load, direkt danach Verwendung in EX (**Read after Load**) → **1 Bubble**
- Load → direkt danach Store desselben Werts (**Store after Load**) → Forwarding in ME, kein Verlust
- Mit Sprungvorhersage: richtig vorhergesagt = 0 Straftakte, falsch = 2
