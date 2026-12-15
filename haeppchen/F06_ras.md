# F06 · Return Address Stack

5 min · zurück: [F05](F05_btc.md) · weiter: [G01](G01_lokalitaet.md)

## Ziel
Verstehen, warum Rücksprünge eine eigene Vorhersage brauchen.

## Erklärung
`jmp r31` (Rücksprung) hat ein **dynamisches** Ziel: Es hängt davon ab, wer das Unterprogramm aufgerufen hat. Ein BTC speichert pro Sprungbefehl nur **ein** Ziel. Wird ein Unterprogramm von verschiedenen Stellen aufgerufen, liegt er oft falsch.

**Return Address Stack** (RAS): Ein kleiner Stapel in Hardware.
- Bei `bsr`/`jsr`: Rücksprungadresse auf den RAS legen.
- Bei einem Rücksprung: Ziel = oberstes Element, herunternehmen.

Weil Aufrufe und Rücksprünge immer sauber verschachtelt sind, liegt er fast immer richtig, solange der Stapel nicht überläuft (sehr tiefe Rekursion).

## Aufgabe
Das Unterprogramm `abs` wird aus einer Schleife an zwei Stellen abwechselnd aufgerufen (Rücksprungadressen $210 und $230).
1. Wie oft sagt ein BTC den Rücksprung `jmp r31` von `abs` richtig vorher?
2. Und ein Return Address Stack?

<details><summary>Lösung</summary>

1. Der BTC speichert das Ziel vom letzten Mal. Bei abwechselnden Aufrufern ist das immer das **falsche**: praktisch **nie** richtig.
2. Der RAS hat beim Aufruf genau die passende Adresse abgelegt: **immer** richtig.
</details>

## Klausur
Skript Kap. 3.1.4. Passt zu Fragen nach dynamischen Sprungzielen (F26 A1 F4).

## Kurzfragen
<details><summary>Warum sagt ein Branch Target Cache Rücksprünge aus Unterprogrammen schlecht voraus?</summary>

Ein Unterprogramm wird von verschiedenen Stellen aufgerufen, das Ziel von `jmp r31` wechselt. Der BTC kennt nur das Ziel der letzten Ausführung.
</details>

<details><summary>Wie arbeitet ein Return Address Stack?</summary>

Bei jedem `bsr`/`jsr` wird die Rücksprungadresse auf einen kleinen internen Stapel gelegt; ein Rücksprung (`rts`) wird mit dem obersten Eintrag vorhergesagt, der dann entfernt wird.
</details>

<details><summary>Warum braucht man für Return Address Prediction einen eigenen Opcode rts?</summary>

Damit der Prozessor Rücksprünge von anderen dynamischen Sprüngen (`jmp rb`) unterscheiden und anders vorhersagen kann.
</details>
