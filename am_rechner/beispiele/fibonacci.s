; Klausur F26, Aufgabe 2, Bild 1: Unterprogramm fib
; r1 = Adresse von Array A, r2 = n
.reg r1 = $100, r2 = 8

fib:     add  r2 := r1,r2
         addi r5 := r0,#1
         std  (r1,0) := r5
         std  (r1,1) := r5
         addi r1 := r1,#2
loop:    cmpu r3 := r2,r1
         ble  r3,end
         ldd  r5 := (r1,-2)
         ldd  r6 := (r1,-1)
         add  r5 := r5,r6
         std  (r1,0) := r5
         addi r1 := r1,#1
         bra  loop
end:     jmp  r31
