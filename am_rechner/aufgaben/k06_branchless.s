; K06: ungerade Zahlen zaehlen ohne datenabhaengigen Sprung: das unterste Bit einfach aufaddieren
.reg r1 = $100, r2 = 8
.mem $100: 3, 4, 6, 8, 5, 2, 2, 7
; @test  => r10=3

loop:    beq   r2,ende
         ldd   r5 := (r1,0)
         addi  r1 := r1,#1
         and0i r6 := r5,#1
         add   r10 := r10,r6
         addi  r2 := r2,#-1
         bra   loop
ende:    jmp   r31
