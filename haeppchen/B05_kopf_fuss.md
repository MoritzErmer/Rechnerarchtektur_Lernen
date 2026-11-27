# B05 · Kopf- oder fußgesteuert? ⭐

⏱️ 4 min · zurück: [B04](B04_sprungarten.md) · weiter: [B06](B06_erste_schleife.md)

## 🎯 Ziel
Den Schleifentyp erkennen, begründen und wissen, warum er für die Performance zählt.

## 📖 Erklärung
**Kopfgesteuert** (while): Bedingung **am Anfang**, eventuell 0 Durchläufe.
```
loop: beq  r2,ende        ; Abbruch prüfen
      ...                 ; Rumpf
      addi r2 := r2,#-1
      bra  loop           ; unbedingt zurück
ende:
```
**Fußgesteuert** (do-while): Bedingung **am Ende**, mindestens 1 Durchlauf.
```
loop: ...                 ; Rumpf
      addi r2 := r2,#-1
      bne  r2,loop        ; bedingt zurück
```
Erkennungsmerkmal: Wo steht der **bedingte** Sprung, der die Schleife verlässt bzw. wiederholt?

🧠 Die fußgesteuerte Variante spart pro Durchlauf einen Sprungbefehl (das `bra`). In der Pipeline sind das 1–2 Takte pro Iteration.

## ✍️ Aufgabe
a) Ist die Schleife in [B04](B04_sprungarten.md) (`up1`) kopf- oder fußgesteuert? Begründe.
b) Wie oft wird ihr Rumpf ausgeführt, wenn r2 = 0 ist?

<details><summary>✅ Lösung</summary>

a) **Kopfgesteuert**: Die Abbruchbedingung wird am Anfang der Schleife geprüft (Zeile 2, `beq r2,ret`).
b) **0-mal.** `beq` springt sofort zu `ret`.

Musterlösungs-Formulierung (F26): *„Kopfgesteuerte Schleife; die Abbruchbedingung wird am Anfang der Schleife in Zeile 2 geprüft.“* Ein Satz genügt.
</details>

## 🎓 Klausur
Kam in **sechs** Klausuren: H20, F22, F23, F24, F25 und F26 (A1 F1d), oft zusammen mit *„Wie oft wird die Schleife ausgeführt?“*
