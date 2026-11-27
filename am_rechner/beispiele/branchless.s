; Klausur F26, Aufgabe 1, Bild 3: Unterprogramm up2 (Branchless-Variante von up1)
.reg r1 = $100, r2 = 12
.mem $100: 1, 2, -5, 3, -3, 2, 5, -4, -2, 8, 0, -7

up2:     add  r3 := r0,r0
loop:    beq  r2,ret
         ldd  r5 := (r1,0)
         cmps r6 := r5,r0      ; -1 / 0 / +1
         asr  r6 := r6         ; -1 falls negativ, sonst 0  → Maske
         and  r9 := r6,r5      ; r5 falls negativ, sonst 0
         not  r7 := r6         ; inverse Maske
         and  r8 := r7,r5      ; r5 falls nicht negativ, sonst 0
         add  r3 := r3,r8
         sub  r3 := r3,r9
         addi r1 := r1,#1
         addi r2 := r2,#-1
         bra  loop
ret:     add  r1 := r0,r3
         jmp  r31
