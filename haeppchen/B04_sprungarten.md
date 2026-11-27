# B04 · Drei Arten von Sprüngen ⭐

⏱️ 4 min · zurück: [B03](B03_bedingte_spruenge.md) · weiter: [B05](B05_kopf_fuss.md)

## 🎯 Ziel
Jeden Sprungbefehl einer der drei Klassen zuordnen. Das ist später die Basis für Straftakte und Sprungvorhersage.

## 📖 Erklärung
| Klasse | Befehle | Was ist unbekannt? |
|---|---|---|
| **unbedingt, statisches Ziel** | `bra`, `bsr` | nichts |
| **bedingt, statisches Ziel** | `beq bne blt bgt ble bge` | *ob* gesprungen wird |
| **unbedingt, dynamisches Ziel** | `jmp rb`, `jsr rb` | *wohin* gesprungen wird |

- **statisch** = das Ziel steht im Befehl (als Abstand), ist also schon beim Übersetzen bekannt
- **dynamisch** = das Ziel steht erst zur Laufzeit in einem Register

🧠 Je mehr unbekannt ist, desto später weiß die Pipeline, wo es weitergeht, und desto mehr Takte gehen verloren:

| Klasse | entschieden in Stufe | Straftakte (ohne Vorhersage) |
|---|---|---|
| `bra`, `bsr` | DC | 1 |
| `bcc` (wenn er springt) | EX | 2 |
| `jmp`, `jsr` | EX | 2 |

## ✍️ Aufgabe
Ordne jeden Sprungbefehl zu (Zeilennummern genügen):
```ikr
1  up1:     add  r3 := r0,r0
2  loop:    beq  r2,ret
3           ldd  r5 := (r1,0)
4           bge  r5,greater
5           sub  r3 := r3,r5
6           bra  end_if
7  greater: add  r3 := r3,r5
8  end_if:  addi r1 := r1,#1
9           addi r2 := r2,#-1
10          bra  loop
11 ret:     add  r1 := r0,r3
12          jmp  r31
```

<details><summary>✅ Lösung</summary>

- unbedingt, statisch: **6, 10**
- bedingt, statisch: **2, 4**
- unbedingt, dynamisch: **12**

(Musterlösung F26.) 🧠 Vorgriff auf die Sprungvorhersage: 6 und 10 sind trivial vorhersagbar, 2 springt fast nie, 4 hängt von den **Daten** ab und ist deshalb schlecht vorhersagbar, 12 ist mit einem *Return Address Stack* gut vorhersagbar.
</details>

## 🎓 Klausur
Wörtlich **F26 A1 F4a**. Die Straftakt-Tabelle ist **F26 A2 F3a** (ble 2, bra 1, jmp 2).
