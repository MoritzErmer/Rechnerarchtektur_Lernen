; Klausur F26, Aufgabe 1, Bild 1: Unterprogramm up1
; r1 = Zeiger auf Array A, r2 = Länge  →  Rückgabe in r1
.reg r1 = $100, r2 = 12
.mem $100: 1, 2, -5, 3, -3, 2, 5, -4, -2, 8, 0, -7

up1:     add  r3 := r0,r0
loop:    beq  r2,ret
         ldd  r5 := (r1,0)
         bge  r5,greater
         sub  r3 := r3,r5
         bra  end_if
greater: add  r3 := r3,r5
end_if:  addi r1 := r1,#1
         addi r2 := r2,#-1
         bra  loop
ret:     add  r1 := r0,r3
         jmp  r31
