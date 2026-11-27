# B03 · Bedingte Sprünge ohne Flags

⏱️ 4 min · zurück: [B02](B02_speicherzugriffe.md) · weiter: [B04](B04_sprungarten.md)

## 🎯 Ziel
Beliebige Bedingungen mit `cmp` + Sprung ausdrücken.

## 📖 Erklärung
Der IKR RISC II hat **keine Flags**. Ein bedingter Sprung vergleicht **ein Register mit 0**:

| Befehl | springt, wenn rc … |
|---|---|
| `beq rc,ziel` | = 0 |
| `bne rc,ziel` | ≠ 0 |
| `blt rc,ziel` | < 0 |
| `bgt rc,ziel` | > 0 |
| `ble rc,ziel` | ≤ 0 |
| `bge rc,ziel` | ≥ 0 |

Zwei Werte vergleichen = **cmp, dann Sprung**:
```
cmps r3 := r1,r2      ; r3 = +1 / 0 / -1
blt  r3,kleiner       ; springe, falls r1 < r2
```
Oft braucht man gar kein `cmp`: `beq r2,fertig` prüft direkt, ob ein Zähler 0 ist, und `bge r5,positiv` prüft ein Vorzeichen.

🧠 *Warum keine Flags?* Flags sind ein versteckter Zustand, den fast jeder Befehl ändert. In einer Pipeline oder bei Out-of-Order-Ausführung erzeugt das Abhängigkeiten zwischen Befehlen, die eigentlich nichts miteinander zu tun haben. Ein Register ist dagegen eine sichtbare, saubere Abhängigkeit.

## ✍️ Aufgabe
a) Springe zu `ziel`, wenn r4 ≥ 10 ist (vorzeichenbehaftet).
b) Springe zu `gleich`, wenn r1 = r2 ist.

<details><summary>✅ Lösung</summary>

a)
```
cmpsi r5 := r4,#10
bge   r5,ziel
```
b) `cmps` und `beq` (oder kürzer: Differenz bilden, denn r1 − r2 = 0 ⇔ r1 = r2):
```
sub r5 := r1,r2
beq r5,gleich
```
</details>

## 🎓 Klausur
Kommt in jedem Klausurprogramm vor, z.B. `bge r5,greater` (F26) oder `cmpu r3 := r2,r1` + `ble r3,end` (F26 A2).
