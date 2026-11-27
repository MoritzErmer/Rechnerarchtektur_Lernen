; Häppchen B06: Summe der Array-Elemente (kopfgesteuerte Schleife)
.reg r1 = $100, r2 = 3
.mem $100: 7, -2, 5

sum:     add  r3 := r0,r0      ; Summe = 0
loop:    beq  r2,ret           ; Länge 0 → fertig
         ldd  r5 := (r1,0)     ; Element laden
         add  r3 := r3,r5      ; aufaddieren
         addi r1 := r1,#1      ; Zeiger weiter
         addi r2 := r2,#-1     ; Zähler runter
         bra  loop
ret:     add  r1 := r0,r3      ; Rückgabe in r1
         jmp  r31
