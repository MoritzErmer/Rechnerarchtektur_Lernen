; I03: fussgesteuerte Summe, zweimal abgerollt (Laenge gerade)
.reg r1 = $100, r2 = 4
.mem $100: 5, 7, 1, 3
; @test  => r3=16

loop:    ldd  r5 := (r1,0)
         ldd  r6 := (r1,1)
         addi r1 := r1,#2
         add  r3 := r3,r5
         add  r3 := r3,r6
         addi r2 := r2,#-2
         bne  r2,loop
         jmp  r31
