# C01 · Unterprogramme: bsr, jsr und r31

⏱️ 5 min · zurück: [B06](B06_erste_schleife.md) · weiter: [C02](C02_calling_convention.md)

## 🎯 Ziel
Verstehen, wo die Rücksprungadresse landet und wann man sie sichern muss.

## 📖 Erklärung
| Befehl | Wirkung |
|---|---|
| `bsr up` | r31 = Adresse des nächsten Befehls, springe zu `up` (statisch) |
| `jsr rb` | r31 = Adresse des nächsten Befehls, springe zur Adresse in rb (dynamisch) |
| `jmp r31` | zurück zum Aufrufer |

Der 68000 legt die Rücksprungadresse auf den **Stack** (ein Speicherzugriff), der IKR RISC II legt sie ins **Register r31** (kostet nichts).

🧠 *Warum?* Die meisten Unterprogramme rufen selbst nichts auf („Blatt-Funktionen“). Für die ist ein Register gratis: **Make the common case fast.**
**Aber:** Ruft ein Unterprogramm selbst ein anderes auf, wird r31 überschrieben, und es muss r31 vorher sichern.

## ✍️ Aufgabe
r31 zeigt beim Einsprung in `a` korrekt ins Hauptprogramm.
```ikr
a:  addi r1 := r1,#1
    bsr  b
    jmp  r31
b:  add  r1 := r1,r1
    jmp  r31
```
a) Was passiert?
b) Repariere `a`. Nimm an, r30 ist ein Stackpointer auf das oberste belegte Wort und der Stack wächst nach unten.

<details><summary>✅ Lösung</summary>

a) `bsr b` überschreibt r31 mit der Adresse des `jmp r31` in `a`. `b` kehrt korrekt dorthin zurück. Dann springt `a`s `jmp r31` aber wieder auf sich selbst → **Endlosschleife**. Die Adresse ins Hauptprogramm ist verloren.

(Im Simulator siehst du nach 20 000 Befehlen „Endlosschleife?“.)

b)
```ikr
a:  addi r30 := r30,#-1     ; Platz auf dem Stack
    std  (r30,0) := r31     ; r31 sichern
    addi r1 := r1,#1
    bsr  b
    ldd  r31 := (r30,0)     ; r31 zurückholen
    addi r30 := r30,#1      ; Stack aufräumen
    jmp  r31
b:  add  r1 := r1,r1
    jmp  r31
```
Wortadressiert: Der Stackpointer wird um 1 verschoben, nicht um 4!
</details>

## 🎓 Klausur
Rücksprung mit `jmp r31` steht am Ende jedes Klausurprogramms. Bei der Sprungvorhersage heißt es später: *„jmp r31 ist mit einem Return Address Stack gut vorhersagbar“* (F26 A1 F4b).
