# B02 · Datenspeicherzugriffe auflisten

⏱️ 6 min · zurück: [B01](B01_load_store.md) · weiter: [B03](B03_bedingte_spruenge.md)

## 🎯 Ziel
Für ein gegebenes Programm die Folge der Speicherzugriffe angeben. Das ist die Grundlage für alle Cache-Aufgaben.

## 📖 Erklärung
Rezept:
1. Startwerte der Register notieren.
2. Befehl für Befehl durchgehen, aber **nur Registerwerte mitschreiben, die in Adressen eingehen**.
3. Bei jedem `ldd/ldr` → **R Adresse**, bei jedem `std/str` → **W Adresse**.

Ein Zwischenschritt spart Fehler: Notiere bei jedem Schleifendurchlauf zuerst den Zeigerwert (hier r1).

## ✍️ Aufgabe
Das Unterprogramm `fib` wird mit **r1 = $100** und **r2 = 8** aufgerufen. Gib die **ersten 11 Datenspeicherzugriffe** an (z.B. `W $100`).
```ikr
.reg r1 = $100, r2 = 8
fib:  add  r2 := r1, r2
      addi r5 := r0, #1
      std  (r1, 0) := r5
      std  (r1, 1) := r5
      addi r1 := r1, #2
loop: cmpu r3 := r2, r1
      ble  r3, end
      ldd  r5 := (r1, -2)
      ldd  r6 := (r1, -1)
      add  r5 := r5, r6
      std  (r1, 0) := r5
      addi r1 := r1, #1
      bra  loop
end:  jmp  r31
```
🧠 Bonus: Wozu dient `add r2 := r1,r2` in der ersten Zeile?

<details><summary>✅ Lösung</summary>

```
W $100, W $101,              ← vor der Schleife
R $100, R $101, W $102,      ← 1. Durchlauf (r1 = $102)
R $101, R $102, W $103,      ← 2. Durchlauf (r1 = $103)
R $102, R $103, W $104       ← 3. Durchlauf (r1 = $104)
```
Bonus: r2 = $108 ist die Adresse **direkt hinter dem Array**. Die Schleife vergleicht den laufenden Zeiger mit dieser Endadresse und braucht so keinen eigenen Zähler. Weil Adressen vorzeichenlos sind, steht dort `cmpu` (A06).

🧠 Zeile `ldd r6 := (r1,-1)` liest genau das Wort, das `std` im **vorherigen** Durchlauf geschrieben hat. Diese Speicherabhängigkeit kommt bei Caches und Tomasulo wieder.
</details>

## 🎓 Klausur
Wörtlich **F26 A2 F4**. Aufgaben mit Speicherzugriffsfolgen stehen auch in F21, F23, F24 und F25, meist als Einstieg in eine Cache-Aufgabe.
