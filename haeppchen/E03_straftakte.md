# E03 · Straftakte von Sprüngen

5 min · zurück: [E02](E02_read_after_load.md) · weiter: [E04](E04_takte_pro_iteration.md)

## Ziel
Die Straftakte jeder Sprungart ohne Sprungvorhersage auswendig wissen und begründen.

## Erklärung
Ohne Sprungvorhersage arbeitet die klassische Pipeline mit **Canceling Branches**: Sie holt einfach die folgenden Befehle. Verzweigt der Sprung, werden die zu früh geholten Befehle gelöscht.

| Sprung | Ziel bekannt in | Straftakte, wenn er verzweigt |
|---|---|---|
| `bra`, `bsr` | DC | **1** |
| `beq`, `bne`, `blt`, … | EX | **2** |
| `jmp`, `jsr` | EX (Ziel steht in einem Register) | **2** |

Verzweigt ein bedingter Sprung **nicht**, kostet er nichts. Das ist „Always predict not taken“.

Mit Sprungvorhersage (Block F): richtig vorhergesagt 0, falsch 2 Straftakte.

## Aufgabe
Eine Schleife hat am Kopf `beq r2,ende` (verzweigt nur beim Verlassen) und am Ende `bra loop`. Wie viele Straftakte kostet eine Iteration? Wie viele kostet das Verlassen?

<details><summary>Lösung</summary>

Pro Iteration: `beq` verzweigt nicht (0), `bra` verzweigt (1) → **1 Straftakt**.
Beim Verlassen verzweigt `beq`: **2 Straftakte**.

Deshalb sind fußgesteuerte Schleifen oft schneller: Dort verzweigt nur der eine bedingte Sprung am Ende (2 Straftakte), dafür entfällt `bra`. Ob sich das lohnt, zeigt E06.
</details>

## Check
? Schleife aus 5 Befehlen ohne Wartetakte, letzter Befehl bne verzweigt (klassische Pipeline). Takte pro Iteration?
= 7 ±0
> 5 Befehle + 2 Straftakte für den verzweigenden bedingten Sprung

? Wie viele Straftakte kostet ein bra?
= 1 ±0
> Ziel steht schon in DC fest.

? Ein bedingter Sprung verzweigt nicht. Straftakte?
- [x] 0
- [ ] 1
- [ ] 2
> Always predict not taken: nicht verzweigen ist gratis.

## Klausur
**F26 A2 F3** (Straftakte jedes Sprungs), **F26 A1 F4** (Sprungarten), B04.
