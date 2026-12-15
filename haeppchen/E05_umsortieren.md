# E05 · Umsortieren versteckt die Bubble

7 min · zurück: [E04](E04_takte_pro_iteration.md) · weiter: [E06](E06_kopf_fuss_takte.md)

## Ziel
Befehle so umstellen, dass Read-after-Load-Bubbles verschwinden, ohne das Ergebnis zu ändern.

## Erklärung
Eine Bubble entsteht nur, wenn der Ladewert **direkt** im nächsten Befehl gebraucht wird. Schiebt man einen **unabhängigen** Befehl dazwischen, ist der Wert rechtzeitig da (Forwarding hinter ME).

Bedingungen für das Verschieben:
- Der verschobene Befehl darf nichts lesen, was dazwischen erst entsteht (RAW),
- nichts überschreiben, was ein übersprungener Befehl noch lesen muss (WAR),
- und nicht dasselbe Register schreiben (WAW).
- Achtung bei Adressen: Wird der Zeiger verändert, ändert sich der Offset in später verschobenen Loads.

## Aufgabe
Sortiere die Schleife aus E04 so um, dass die Bubble verschwindet. Wie viele Takte braucht eine Iteration danach?

<details><summary>Lösung</summary>

`addi r1 := r1,#1` zwischen `ldd` und `add` schieben (`add r3` liest `r1` nicht, `ldd` hat `r1` schon benutzt):
```ikr
loop:    beq  r2,ende
         ldd  r5 := (r1,0)
         addi r1 := r1,#1
         add  r3 := r3,r5
         addi r2 := r2,#-1
         bra  loop
```
6 Befehle + 0 Bubbles + 1 Straftakt = **7 Takte** pro Iteration (Simulator: `e05_umsortiert.s`).
</details>

## Klausur
**F25 A2 F6** („Wie kann eine Read-after-Load-Latenz verborgen werden?“), **F26 A1 F3**, F19 F7.
