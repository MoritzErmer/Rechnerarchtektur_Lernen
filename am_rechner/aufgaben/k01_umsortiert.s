; K01: suche umsortiert - addi zwischen Load und Verwendung, Rueckgabe korrigiert
.mem $100: 9, 4, 7, 4, 1
; @test r1=$100, r2=5, r3=7 => r1=2
; @test r1=$100, r2=5, r3=4 => r1=1
; @test r1=$100, r2=5, r3=8 => r1=-1

suche:    add  r4 := r0,r0
loop:     sub  r5 := r4,r2
          bge  r5,nicht
          ldr  r6 := (r1,r4)
          addi r4 := r4,#1         ; vorgezogen: versteckt die Bubble
          sub  r7 := r6,r3
          beq  r7,gefunden
          bra  loop
nicht:    addi r1 := r0,#-1
          jmp  r31
gefunden: addi r1 := r4,#-1        ; r4 ist schon eins weiter
          jmp  r31
