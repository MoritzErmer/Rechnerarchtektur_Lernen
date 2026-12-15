# I05 · Bedingte Befehle (Predication)

8 min · zurück: [I04](I04_renaming_statisch.md) · weiter: [I06](I06_tomasulo.md)

## Ziel
Einen datenabhängigen Sprung durch bedingte Befehle ersetzen und Vor- und Nachteile nennen.

## Erklärung
Ein **bedingter Befehl** wird nur dann wirksam, wenn eine Bedingung erfüllt ist (z.B. ein Register = 0). Andernfalls wirkt er wie ein `nop`. Damit lassen sich kurze `if`-Zweige **ohne Sprung** schreiben.

Vorteile:
- keine falsch vorhergesagten Sprünge bei datenabhängigen Bedingungen,
- **größere Basic Blocks**: mehr Befehle zum Umsortieren (I02).

Nachteile:
- Beide Zweige kosten immer Zeit (bei ungleich langen Zweigen kann es langsamer werden).
- Auf ISA-Ebene: Die Bedingung (Register und Art des Tests) muss **zusätzlich** im Befehlswort codiert werden. Bei 32-Bit-Befehlen mit drei Registerfeldern ist dafür kaum Platz.
- Nur für Sprünge, die **vorwärts** über wenige Befehle springen. Schleifensprünge lassen sich so nicht ersetzen.

Ohne bedingte Befehle hilft der Masken-Trick (C04).

## Aufgabe
Angenommen, es gäbe `addeq rc := rb,ra,rd` (führt `add` nur aus, wenn rd = 0). Ersetze den Sprung:
```ikr
         and0i r6 := r5,#1
         bne   r6,weiter      ; ungerade: ueberspringen
         add   r10 := r10,r5  ; gerade Zahlen aufsummieren
weiter:  ...
```
Welcher Sprung in einer Schleife mit `beq r2,ende` am Kopf und diesem `bne` im Rumpf kann so ersetzt werden, welcher nicht?

<details><summary>Lösung</summary>

```ikr
         and0i r6 := r5,#1
         addeq r10 := r10,r5,r6
```
Ersetzt werden kann nur der **Vorwärtssprung `bne` über einen Befehl**. Der Schleifensprung `beq r2,ende` (bzw. `bra loop`) steuert, **wie oft** etwas passiert. Das lässt sich nicht durch „Befehl wirkt oder wirkt nicht“ ausdrücken.
</details>

## Klausur
**F21 F10–F12, F23 A2 F12–F15, F24 A2 F10/F11, F26 A1 F8** (Predication), C04.
