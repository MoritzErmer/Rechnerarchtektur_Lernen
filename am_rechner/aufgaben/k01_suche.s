; K01: suche(r1 = Adresse, r2 = Laenge, r3 = Schluessel) -> r1 = Index des ersten Treffers oder -1
.mem $100: 9, 4, 7, 4, 1
; @test r1=$100, r2=5, r3=7 => r1=2
; @test r1=$100, r2=5, r3=4 => r1=1
; @test r1=$100, r2=5, r3=8 => r1=-1

suche:    add  r4 := r0,r0         ;  1 Index
loop:     sub  r5 := r4,r2         ;  2
          bge  r5,nicht            ;  3
          ldr  r6 := (r1,r4)       ;  4
          sub  r7 := r6,r3         ;  5
          beq  r7,gefunden         ;  6
          addi r4 := r4,#1         ;  7
          bra  loop                ;  8
nicht:    addi r1 := r0,#-1        ;  9
          jmp  r31                 ; 10
gefunden: add  r1 := r4,r0         ; 11
          jmp  r31                 ; 12
