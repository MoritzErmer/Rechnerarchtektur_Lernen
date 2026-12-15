; K05: fib(r1 = Adresse, r2 = Anzahl >= 2) schreibt die Fibonacci-Zahlen 1, 1, 2, 3, ... in den Speicher
.mem $100: 0, 0, 0, 0, 0, 0, 0, 0
; @test r1=$100, r2=8 => m[$100]=1, m[$101]=1, m[$102]=2, m[$103]=3, m[$104]=5, m[$105]=8, m[$106]=13, m[$107]=21

fib:     addi r5 := r0,#1          ;  1
         std  (r1,0) := r5         ;  2
         std  (r1,1) := r5         ;  3
         addi r2 := r2,#-2         ;  4
loop:    ldd  r5 := (r1,0)         ;  5
         ldd  r6 := (r1,1)         ;  6
         add  r5 := r5,r6          ;  7
         std  (r1,2) := r5         ;  8
         addi r1 := r1,#1          ;  9
         addi r2 := r2,#-1         ; 10
         bne  r2,loop              ; 11
         jmp  r31                  ; 12
