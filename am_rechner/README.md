# 💻 Am Rechner üben

Die Häppchen kannst du komplett am Handy lernen. Zum **Abtippen und Ausprobieren** gibt es einen
Simulator für den IKR RISC II. Er führt dein Programm aus und zeigt:

- jeden ausgeführten Befehl mit seiner Wirkung (`r3 = 8`, `Mem[$102] ← 2`, `springt → loop`)
- **Takte** in der klassischen 5-Stufen-Pipeline inkl. Read-after-Load-Bubbles und Straftakten
- **Takte zwischen zwei Durchläufen** jeder Schleife – genau die Zahl, die in der Klausur gefragt ist
- die Folge der **Datenspeicherzugriffe** (R/W mit Adresse)

## Variante 1: auf der Lern-Website
Reiter **Simulator** im Bereich Rechnerarchitektur. Funktioniert auch am Handy.
Bei jedem Codebeispiel in den Häppchen gibt es außerdem einen Knopf **„Im Simulator öffnen“**.

## Variante 2: lokal mit Node.js
Node.js installieren (<https://nodejs.org>), dann im Repo-Ordner:
```bash
./sim.sh am_rechner/beispiele/betragssumme.s --ideal
```
- `--ideal` = perfekte Sprungvorhersage (0 Straftakte). Ohne: Canceling Branches
  (verzweigender `bcc`/`jmp`/`jsr` = 2 Straftakte, `bra`/`bsr` = 1).
- `--kurz` = nur Ergebnis, ohne Befehls-Trace.

## Programm-Format
```
; Kommentar
.reg r1 = $100, r2 = 12           ; Startwerte der Register
.mem $100: 1, 2, -5, 3            ; Speicher ab $100 (wortweise)

up1:  add r3 := r0,r0             ; ganz normaler IKR-RISC-II-Code
      ...
      jmp r31                     ; beendet das Programm (r31 zeigt anfangs auf "Ende")
```
Zahlen: `42`, `-7`, `$1F`, `0x1F`. Zeilennummern wie im Skript (`3  ldd r5 := …`) dürfen
stehen bleiben – so kannst du Klausurcode direkt abtippen.

## So übst du am besten
1. Programm aus einer Klausur **selbst abtippen** in `meine_dateien/` (nicht kopieren!).
2. **Vorher** auf Papier vorhersagen: Registerwerte, Takte pro Iteration, Speicherzugriffe.
3. Simulieren und vergleichen. Wo du danebenlagst, ist genau das, was du lernen musst.

| Beispiel | passt zu Häppchen | Klausur |
|---|---|---|
| `konstanten.s` | A05 | – |
| `summe.s` | B06 | – |
| `fibonacci.s` | A03, B02 | F26 A2 (10 Takte/Iteration ohne Sprungvorhersage) |
| `betragssumme.s` | B04, C02, C03 | F26 A1 (8 bzw. 9 Takte/Iteration, Ergebnis 42) |
| `branchless.s` | C04 | F26 A1 Bild 3 (13 Takte/Iteration) |

## Pipeline-Modell des Simulators
Wie im Skript, Kap. 1.4 (klassische 5-Stufen-Pipeline IF–DC–EX–ME–WB):
- Read-after-Write → Forwarding, **kein** Verlust
- Read-after-Load (geladener Wert im direkt folgenden Befehl in EX gebraucht) → **1 Bubble**
- Store-after-Load (geladener Wert wird nur gespeichert) → Forwarding in ME, kein Verlust
- Caches idealisiert: jeder Speicherzugriff 1 Takt

Nicht modelliert (kommt in späteren Blöcken): Cache Misses, 2-Bit-Sprungvorhersage, Superskalarität.

## Aufgaben mit Testfällen
In [`aufgaben/`](aufgaben/) liegen die Musterlösungen der Programmier- und Taktaufgaben aus den Blöcken E, I, K, U und W.
Jede Datei enthält Testfälle als Kommentar (`; @test r1=$100, r2=3 => r1=5, m[$200]=7`).
Alle auf einmal prüfen:
```bash
node am_rechner/aufgaben/alle_testen.js
```
