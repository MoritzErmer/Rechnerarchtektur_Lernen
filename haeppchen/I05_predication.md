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

## Kurzfragen
<details><summary>Wofür verwendet man bedingte Befehle und welche Vorteile bringen sie? (F21 A1 F10a)</summary>

if/else ohne bedingte Sprünge (if-Conversion). Sprungabhängigkeiten werden Datenabhängigkeiten, Basic Blocks werden größer, schlecht vorhersagbare Sprünge fallen weg.
</details>

<details><summary>Welches Problem gibt es auf ISA-Ebene bei bedingten Befehlen? (F21 A1 F10b, F23 A2 F15)</summary>

Jeder Befehl braucht einen weiteren (meist vierten) Registeroperanden für das Prädikat, also z. B. 5 Bit mehr. Das passt nicht in 32-Bit-Befehlsworte mit 32 Registern.
</details>

<details><summary>Warum kann der Schleifensprung nicht durch bedingte Befehle ersetzt werden? (F23 A2 F12)</summary>

Er prüft die Schleifenbedingung und bestimmt die Anzahl der Durchläufe. Nur if-then-else-Sprünge lassen sich ersetzen.
</details>

<details><summary>Warum bringt ein bedingter Befehl manchmal nur die Straftakte als Vorteil? (F21 A1 F12)</summary>

Wenn Datenabhängigkeiten die Parallelität begrenzen, nützt der größere Basic Block nichts, es bleibt nur der Wegfall der Sprung-Straftakte.
</details>

<details><summary>Warum werden if-Sprünge oft falsch vorhergesagt?</summary>

Sie hängen von Daten ab und haben oft keine Vorzugsrichtung (anders als Schleifensprünge).
</details>
