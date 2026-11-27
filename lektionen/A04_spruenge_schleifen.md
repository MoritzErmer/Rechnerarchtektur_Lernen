# A04 – Vergleiche, Sprünge, Schleifen

⏱ ca. 10 Minuten · Skript Kap. 1.3.3 (Verzweigungs- und Sprungbefehle)

## Die Idee

Der IKR RISC II hat **keine Flags** (kein Zero-, Carry-, Negative-Flag wie x86/68000). Ein bedingter Sprung schaut sich stattdessen **ein Register an und vergleicht es mit 0**:

| Befehl | springt, wenn rc … |
|---|---|
| `beq rc,ziel` | = 0 |
| `bne rc,ziel` | ≠ 0 |
| `blt rc,ziel` | < 0 |
| `bgt rc,ziel` | > 0 |
| `ble rc,ziel` | ≤ 0 |
| `bge rc,ziel` | ≥ 0 |

Um zwei Werte zu vergleichen, kombiniert man also **cmp + Sprung**:
```
cmps r3 := r1,r2      ; r3 = +1 / 0 / -1
blt  r3,kleiner       ; springe, falls r1 < r2
```
🧠 *Warum keine Flags?* Flags sind ein versteckter, globaler Zustand, den fast jeder Befehl verändert. In einer Pipeline (oder bei Out-of-Order-Ausführung) erzeugt das ständig Abhängigkeiten zwischen Befehlen, die eigentlich nichts miteinander zu tun haben. Ein normales Register ist eine saubere, sichtbare Abhängigkeit.

## Drei Arten von Sprüngen ⭐

Das wird in fast jeder Klausur abgefragt:

| Art | Befehle | 🧠 Was ist „schwierig“ daran? |
|---|---|---|
| **unbedingt, statisches Ziel** | `bra`, `bsr` | Nichts. Ziel steht im Befehl, gesprungen wird immer. |
| **bedingt, statisches Ziel** | `beq`, `bne`, `blt`, `bgt`, `ble`, `bge` | *Ob* gesprungen wird, weiß man erst nach dem Auswerten. |
| **unbedingt, dynamisches Ziel** | `jmp rb`, `jsr rb` | *Wohin* gesprungen wird, steht erst im Register. |

„Statisch“ = das Ziel ist zur Übersetzungszeit bekannt (steht als Offset im Befehl).
„Dynamisch“ = das Ziel steht erst zur Laufzeit in einem Register.

## Schleifen: kopf- vs. fußgesteuert ⭐

**Kopfgesteuert** (while): Bedingung am Anfang, also eventuell 0 Durchläufe.
```
loop: beq  r2,ende        ; fertig?
      ...                 ; Rumpf
      addi r2 := r2,#-1
      bra  loop           ; zurück zum Test
ende:
```
**Fußgesteuert** (do-while): Bedingung am Ende, also mindestens 1 Durchlauf.
```
loop: ...                 ; Rumpf
      addi r2 := r2,#-1
      bne  r2,loop        ; noch mal?
```
🧠 Die fußgesteuerte Variante braucht **einen Sprungbefehl weniger pro Iteration**. Das ist in Block B (Pipeline) bares Geld wert.

---

## Aufgaben

**1.** Schreib Code, der zu `ziel` springt, wenn r4 ≥ 10 ist (vorzeichenbehaftet).

**2.** ⭐ Ordne jeden Sprungbefehl einer der drei Arten zu: `jmp r31` · `bra loop` · `beq r2,ret` · `bge r5,greater` · `bsr up`

**3.** ⭐ Schreib das Unterprogramm `sum`. Es bekommt in **r1** einen Zeiger auf ein Array und in **r2** dessen Länge (darf 0 sein). Es gibt die Summe der Elemente in **r1** zurück. Rücksprung mit `jmp r31`.

**4.** Wie viele Befehle führt dein `sum` **insgesamt** aus, wenn das Array 3 Elemente hat? (Zähl auch die letzte Prüfung und den Rücksprung mit.)

**5.** 🧠 Du willst `sum` auf eine fußgesteuerte Schleife umbauen. Was musst du beachten, damit es auch bei Länge 0 noch korrekt ist?

**6.** ⭐ (aus F2026) Kopf- oder fußgesteuert? Begründe.
```
1 up1:     add  r3 := r0,r0
2 loop:    beq  r2,ret
3          ldd  r5 := (r1,0)
4          bge  r5,greater
5          sub  r3 := r3,r5
6          bra  end_if
7 greater: add  r3 := r3,r5
8 end_if:  addi r1 := r1,#1
9          addi r2 := r2,#-1
10         bra  loop
11 ret:    add  r1 := r0,r3
12         jmp  r31
```
🧠 Bonus: Was berechnet `up1`? (Probier's mit A = {3, −2, 5} aus.)

---

<details>
<summary>Lösungen</summary>

**1.**
```
cmpsi r5 := r4,#10
bge   r5,ziel
```

**2.**
- unbedingt, statisch: `bra loop`, `bsr up`
- bedingt, statisch: `beq r2,ret`, `bge r5,greater`
- unbedingt, dynamisch: `jmp r31`

**3.** (Eine mögliche Lösung, im Stil der Klausuren)
```
sum:  add  r3 := r0,r0      ; Summe = 0
loop: beq  r2,ret           ; Länge 0 → fertig
      ldd  r5 := (r1,0)     ; Element laden
      add  r3 := r3,r5      ; aufaddieren
      addi r1 := r1,#1      ; Zeiger weiter
      addi r2 := r2,#-1     ; Zähler runter
      bra  loop
ret:  add  r1 := r0,r3      ; Rückgabe in r1
      jmp  r31
```
Warum nicht direkt in r1 summieren? r1 wird als Zeiger noch gebraucht.

**4.** 1 (Init) + 3 × 6 (Iterationen) + 1 (letztes `beq`, das springt) + 2 (`add`, `jmp`) = **22 Befehle**.
🧠 Das `add r3 := r0,r0` steht 1× im Code und wird 1× ausgeführt. Das `ldd` steht auch 1× im Code, wird aber 3× ausgeführt. Das ist der Unterschied zwischen **statischer und dynamischer Häufigkeit** (Skript 1.2.2). Für die Performance zählt nur die dynamische.

**5.** Eine fußgesteuerte Schleife läuft mindestens einmal. Man braucht also **vor** der Schleife einen Test `beq r2,ret`, sonst würde bei Länge 0 ein Element gelesen und r2 auf −1 gezählt (→ Endlosschleife bis zum Überlauf!). Dafür spart man pro Iteration das `bra`:
```
sum:  add  r3 := r0,r0
      beq  r2,ret
loop: ldd  r5 := (r1,0)
      add  r3 := r3,r5
      addi r1 := r1,#1
      addi r2 := r2,#-1
      bne  r2,loop
ret:  add  r1 := r0,r3
      jmp  r31
```

**6.** **Kopfgesteuert**: Die Abbruchbedingung wird am Anfang der Schleife geprüft (Zeile 2).
Bonus: Für positive (bzw. 0) Elemente wird addiert, für negative subtrahiert. Also **Summe der Beträge** Σ|A[i]|. Für {3, −2, 5}: 3 + 2 + 5 = 10.
(Das ist exakt die Musterlösung von F2026 Frage 2b.)
</details>

➡ Weiter: [A05 – Unterprogramme](A05_unterprogramme.md)
