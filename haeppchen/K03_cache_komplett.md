# K03 · Klausurtraining: Befehls- und Datencache

15 min · zurück: [K02](K02_vorhersage_komplett.md) · weiter: [K04](K04_renaming_komplett.md)

## Ziel
Für ein Programm Cachezeilen, Misses, Hit-Rate und die Laufzeit mit Misses bestimmen.

## Erklärung
Aufgabe im Stil von **F24 A1** (eigene Aufgabe). Das Summenprogramm aus E04 (8 Befehle) beginnt bei Adresse **$00010FFC**, das Array mit N Wörtern bei **$00002006**.

```ikr
         add  r3 := r0,r0
loop:    beq  r2,ende
         ldd  r5 := (r1,0)
         add  r3 := r3,r5
         addi r1 := r1,#1
         addi r2 := r2,#-1
         bra  loop
ende:    jmp  r31
```
Befehls- und Datencache: je direct-mapped, wortadressiert, 16 Zeilen à 4 Wörter, anfangs leer. 32-Bit-Adressen.

## Aufgabe
1. Breite von Tag, Index, Offset?
2. Index und Tag der Zeilen, die das Programm enthalten. Wie viele Misses im Befehlscache?
3. Hit-Rate des Befehlscaches in Abhängigkeit von N?
4. Für N = 8: Welche Datenzugriffe sind Misses, welche Hits (und warum)?
5. Ohne Misses braucht das Programm für N = 8 genau 75 Takte (E04: 8N + 11). Wie lange läuft es mit 11 Takten pro Miss (Befehle und Daten)?

<details><summary>Lösung</summary>

1. Offset **2 Bit**, Index **4 Bit**, Tag **26 Bit**.
2. $10FFC–$10FFF: Index **$F**, Tag **$43F** (nur die ersten 4 Befehle). $11000–$11003: Index **$0**, Tag **$440**. **2 Misses**.
3. Geholte Befehle: 1 + 6N + 2 = 6N + 3. Hits = 6N + 1. Hit-Rate = **(6N + 1) / (6N + 3)**.
4. Array $2006–$200D: R $2006 **Miss** (Zeile $2004–$2007, Index 1), R $2007 Hit (räumlich), R $2008 **Miss** (Index 2), $2009–$200B Hits (räumlich), R $200C **Miss** (Index 3), $200D Hit (räumlich). **3 Misses**, alles Erstzugriffe. Weil das Array nicht am Zeilenanfang beginnt, braucht es 3 statt 2 Zeilen.
5. 75 + (2 + 3) · 11 = **130 Takte**.
</details>

## Klausur
Stil von **F24 A1 F2–F6**, **F26 A2 F5–F8**. Feldbreiten und Hit-Rate-Formel wie in den Musterlösungen.

## Kurzfragen
<details><summary>Ein Unterprogramm beginnt bei $000188FF, Cache 128 Zeilen à 8 Worte. Was ist an der ersten Zeile besonders? (F24 A1 F3)</summary>

Die Adresse hat Offset 7: Nur das letzte Wort der Zeile (Index $1F, Tag $62) gehört zum Unterprogramm.
</details>

<details><summary>Wie viele Befehlsspeicherzugriffe macht eine Schleife mit 9 Befehlen bei L − 2 Durchläufen?</summary>

9 · (L − 2), jeder ausgeführte Befehl wird einmal geholt.
</details>

<details><summary>Wie viele Worte belegt ein Programmfragment im Programmspeicher?</summary>

So viele Worte wie Befehle (jeder IKR-RISC-II-Befehl ist ein Wort). Daten und Pseudobefehle, die zu mehreren Befehlen werden, gesondert zählen.
</details>

<details><summary>Warum ist die Trefferquote eines Befehls-Caches bei Schleifen sehr hoch?</summary>

Die Schleifenbefehle werden immer wieder geholt (zeitliche Lokalität), nur der erste Durchlauf verursacht Misses.
</details>
