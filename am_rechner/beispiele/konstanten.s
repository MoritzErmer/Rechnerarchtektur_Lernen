; Häppchen A05: 32-Bit-Konstanten laden – richtig und falsch
addli r4 := r0,#$ABCD      ; r4 = $0000ABCD
addhi r4 := r4,#$1234      ; r4 = $1234ABCD   ✓
addi  r5 := r0,#$ABCD      ; r5 = $FFFFABCD   (vorzeichenrichtig erweitert!)
addhi r5 := r5,#$1234      ; r5 = $1233ABCD   ✗
