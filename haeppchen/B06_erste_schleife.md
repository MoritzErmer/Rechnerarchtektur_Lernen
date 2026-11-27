# B06 · Deine erste Schleife schreiben

⏱️ 6 min · zurück: [B05](B05_kopf_fuss.md) · weiter: [C01](C01_bsr_jsr_r31.md)

## 🎯 Ziel
Selbst ein kleines Unterprogramm mit Schleife schreiben und statische von dynamischer Befehlshäufigkeit unterscheiden.

## 📖 Erklärung
Das Grundmuster fast aller Klausurprogramme:
```
init:   Ergebnis nullen
loop:   fertig?  → raus
        Element laden
        verarbeiten
        Zeiger +1, Zähler −1
        zurück zu loop
ret:    Ergebnis nach r1, jmp r31
```
**Statische Häufigkeit** = wie oft ein Befehl im Code *steht*.
**Dynamische Häufigkeit** = wie oft er *ausgeführt* wird. Nur die zählt für die Laufzeit.

## ✍️ Aufgabe
a) Schreib das Unterprogramm `sum`: **r1** = Zeiger auf ein Array, **r2** = Länge (darf 0 sein). Rückgabe der Summe in **r1**, Rücksprung mit `jmp r31`.
b) Wie viele Befehle werden bei Länge 3 insgesamt ausgeführt?

Teste deine Lösung im **Simulator**. Setz oben ein:
```ikr
.reg r1 = $100, r2 = 3
.mem $100: 7, -2, 5
```

<details><summary>✅ Lösung</summary>

a)
```ikr
.reg r1 = $100, r2 = 3
.mem $100: 7, -2, 5
sum:  add  r3 := r0,r0      ; Summe = 0
loop: beq  r2,ret           ; Länge 0 → fertig
      ldd  r5 := (r1,0)     ; Element laden
      add  r3 := r3,r5      ; aufaddieren
      addi r1 := r1,#1      ; Zeiger weiter
      addi r2 := r2,#-1     ; Zähler runter
      bra  loop
ret:  add  r1 := r0,r3      ; Rückgabe
      jmp  r31
```
Warum nicht direkt in r1 summieren? r1 wird als Zeiger gebraucht.

b) 1 (init) + 3 × 6 (Durchläufe) + 1 (letztes `beq`) + 2 (`add`, `jmp`) = **22 Befehle**. Der Simulator zeigt „Befehle: 22“.
</details>

## 🎓 Klausur
Selbst Code schreiben kommt in fast jeder Klausur als letzte Frage einer Aufgabe, z.B. **F26 A1 F15** (`count` mit SIMD-Befehlen). Das Gerüst ist immer dieses.
