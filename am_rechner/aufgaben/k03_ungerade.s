; K03: ungerade Zahlen zaehlen - Sprungvorhersage durchrechnen
.reg r1 = $100, r2 = 8
.mem $100: 3, 4, 6, 8, 5, 2, 2, 7
; @test  => r10=3

loop:    beq   r2,ende           ; 1
         ldd   r5 := (r1,0)      ; 2
         and0i r6 := r5,#1       ; 3
         beq   r6,gerade         ; 4  verzweigt bei gerader Zahl
         addi  r10 := r10,#1     ; 5
gerade:  addi  r1 := r1,#1       ; 6
         addi  r2 := r2,#-1      ; 7
         bra   loop              ; 8
ende:    jmp   r31               ; 9
