# G03 · Hit oder Miss: eine Zugriffsfolge durchspielen

10 min · zurück: [G02](G02_tag_index_offset.md) · weiter: [G04](G04_assoziativ.md)

## Ziel
Für eine Folge von Zugriffen Hit, Miss und Konflikte bestimmen und einen Konflikt beheben.

## Erklärung
Vorgehen:
1. Folge der Datenspeicherzugriffe aufschreiben (R/W mit Adresse, B02).
2. Für jede Adresse Index und Tag bestimmen.
3. Zeile mit diesem Index ansehen: gleicher Tag und gültig → **Hit**, sonst **Miss** (Zeile wird geladen, alte Zeile verdrängt).

Beispiel: Direct-Mapped, 16 Zeilen à 4 Wörter (Offset 2 Bit, Index 4 Bit), Write Allocate. Ein Programm kopiert 8 Wörter:
```ikr
loop: ldd  r5 := (r1,0)    ; A[i]
      std  (r2,0) := r5    ; B[i]
      addi r1 := r1,#1
      addi r2 := r2,#1
      addi r3 := r3,#-1
      bne  r3,loop
```

## Aufgabe
1. A liegt ab $1000, B ab $1040. Wie viele der 16 Zugriffe sind Misses? Warum?
2. Wie viele Misses sind es, wenn B ab $1044 liegt?

<details><summary>Lösung</summary>

1. $1000 und $1040 haben denselben Index 0 ($1040 − $1000 = 64 Wörter = genau die Cachegröße). A und B verdrängen sich bei jedem Zugriff gegenseitig: **alle 16 Zugriffe sind Misses** (Konfliktmisses, „Ping-Pong“).
2. B ab $1044 liegt in der nächsten Zeile (Index 1). R $1000 Miss, W $1044 Miss, dann 6 Hits; R $1004 Miss (Index 1, verdrängt B), W $1048 Miss (Index 2), dann 6 Hits. **4 Misses**, alles Erstzugriffe, bis auf das eine Verdrängen von B durch A[4].

Abhilfe in der Praxis: Arrays nicht im Abstand eines Vielfachen der Cachegröße anlegen (Padding) oder assoziativen Cache verwenden (G04).
</details>

## Klausur
**F24 F6, F25 F7–F10, F26 A2 F7:** Zugriffsfolgen auf Hit/Miss untersuchen.
