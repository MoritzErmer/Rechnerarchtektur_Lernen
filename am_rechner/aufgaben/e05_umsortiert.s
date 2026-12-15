; E05: dieselbe Schleife umsortiert - die Bubble verschwindet
.reg r1 = $100, r2 = 4
.mem $100: 5, 7, 1, 3
; @test  => r3=16

         add  r3 := r0,r0
loop:    beq  r2,ende
         ldd  r5 := (r1,0)
         addi r1 := r1,#1
         add  r3 := r3,r5
         addi r2 := r2,#-1
         bra  loop
ende:    jmp  r31
