# D01 · Pipelining: Latenz und Durchsatz

5 min · zurück: [C04](C04_branchless.md) · weiter: [D02](D02_fuenf_stufen.md)

## Ziel
Ausrechnen, wie viel schneller eine Pipeline ist und warum ein einzelner Befehl dadurch nicht schneller wird.

## Erklärung
Ohne Pipeline läuft ein Befehl komplett durch, erst dann beginnt der nächste. Mit einer **k-stufigen Pipeline** arbeiten k Befehle gleichzeitig, jeder in einer anderen Stufe (wie ein Fließband).

- **Latenz** eines Befehls: bleibt k Takte (eher etwas länger wegen der Pipeline-Register).
- **Durchsatz**: im Idealfall **1 Befehl pro Takt**.
- n Befehle brauchen **k + n − 1** Takte: k Takte, bis der erste fertig ist, danach jeden Takt einer.
- Beschleunigung gegenüber ohne Pipeline (gleicher Takt pro Stufe): n · k / (k + n − 1), für große n fast **k**.

Warum nicht unendlich viele Stufen? Jede Stufe braucht ein Pipeline-Register (Zeit und Fläche), die Stufen sind nie perfekt gleich lang, und Abhängigkeiten zwischen Befehlen kosten bei langen Pipelines mehr Wartetakte (Block E, U08).

## Aufgabe
Eine 5-stufige Pipeline arbeitet 100 Befehle ab.
1. Wie viele Takte dauert das (ohne Wartetakte)?
2. Wie viele Takte bräuchte eine Maschine ohne Pipeline, die pro Befehl 5 Takte braucht?
3. Wie groß ist die Beschleunigung?

<details><summary>Lösung</summary>

1. 5 + 100 − 1 = **104 Takte**.
2. 100 · 5 = **500 Takte**.
3. 500 / 104 ≈ **4,8**, also fast die Stufenzahl 5.
</details>

## Klausur
Takte für ein Programmstück ausrechnen ist Teil fast jeder Aufgabe 1. Der Simulator zählt die 4 Takte „Pipeline-Auslauf“ am Ende genau so mit.
