# E02 · Read after Load und Store after Load

6 min · zurück: [E01](E01_forwarding.md) · weiter: [E03](E03_straftakte.md)

## Ziel
Erkennen, wann ein Load einen Wartetakt kostet und wann nicht.

## Erklärung
Ein `ldd`/`ldr` hat sein Ergebnis erst **nach ME**. Braucht der **direkt folgende** Befehl den Wert in **EX**, ginge Forwarding „in die Vergangenheit“. Die Pipeline erkennt das in DC, hält IF und DC einen Takt an und schiebt ein `nop` ein: **1 Bubble**.

Kein Wartetakt, wenn
- mindestens ein anderer Befehl dazwischen steht,
- der Folgebefehl ein `std`/`str` ist, das den Wert nur **speichert** (Store after Load: Forwarding in ME),

aber Achtung: Dient der geladene Wert dem Store als **Adresse** (Basisregister), wird er in EX gebraucht → Bubble.

Bedingte Sprünge prüfen ihr Register in EX. `ldd r5 := …` direkt gefolgt von `beq r5,…` kostet also auch eine Bubble.

## Aufgabe
Wo entstehen Bubbles?
```ikr
1  ldd  r5 := (r1,0)
2  std  (r2,0) := r5
3  ldd  r6 := (r1,1)
4  beq  r6,weiter
5  ldd  r7 := (r1,2)
6  std  (r7,0) := r0
```

<details><summary>Lösung</summary>

- 1 → 2: Store after Load, `r5` ist nur das Datum: **keine** Bubble.
- 3 → 4: `beq` prüft `r6` in EX: **1 Bubble**.
- 5 → 6: `r7` ist die **Adresse** des Stores, wird in EX gebraucht: **1 Bubble**.

Zusammen 2 Bubbles.
</details>

## Klausur
**F20 F4, F21 F2, F25 A2 F4:** „Welcher Befehl muss einen Takt auf seinen Operanden warten?“

## Kurzfragen
<details><summary>Wann entsteht eine Read-after-Load-Bubble?</summary>

Wenn der Befehl **direkt nach** einem Load das geladene Register in EX braucht. Der Wert ist erst nach ME verfügbar: 1 Takt Wartezeit.
</details>

<details><summary>Kostet ldd r5 := (r1,0) direkt gefolgt von std (r2,0) := r5 einen Takt?</summary>

Nein (Store after Load): `std` braucht den Wert erst in ME, er wird dorthin geforwardet.
</details>

<details><summary>Wie kann man eine Read-after-Load-Latenz durch Optimierung des Programmcodes verbergen? (F25 A2 F6)</summary>

Durch Umsortieren (statisches Scheduling): einen unabhängigen Befehl zwischen Load und Verbraucher schieben.
</details>

<details><summary>Was darf ein Befehl beim Umsortieren nicht überspringen?</summary>

Befehle, mit denen er über ein Register abhängig ist (RAW, WAR, WAW), und Sprünge, wenn sich dadurch ändert, wann er ausgeführt wird.
</details>
