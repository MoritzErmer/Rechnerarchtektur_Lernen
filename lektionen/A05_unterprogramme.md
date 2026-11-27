# A05 – Unterprogramme und Calling Convention

⏱ ca. 8 Minuten · Skript Kap. 1.3.3, 4.3.2 („Calling Convention“)

## Die Idee

Ein Unterprogramm-Aufruf muss sich merken, **wohin es danach zurückgeht**. Der 68000 legt die Rücksprungadresse auf den Stack (Speicherzugriff!). Der IKR RISC II legt sie einfach **in r31** ab:

| Befehl | Wirkung |
|---|---|
| `bsr up` | r31 = Adresse des nächsten Befehls; springe zu `up` (relativ, statisch) |
| `jsr rb` | r31 = Adresse des nächsten Befehls; springe zur Adresse in rb (dynamisch) |
| `jmp r31` | springe zurück |

🧠 *Warum ein Register statt Stack?* Die meisten Unterprogramme rufen selbst nichts mehr auf (sogenannte „Blatt-Funktionen“). Für die ist ein Register-Zugriff gratis, ein Stack-Zugriff kostet einen Speicherzugriff. Make the common case fast!
**Aber:** Ruft ein Unterprogramm selbst ein weiteres auf, wird r31 überschrieben. Dann muss es r31 vorher selbst sichern.

## Calling Convention

Eine Abmachung (kein Hardware-Zwang!), damit Aufrufer und Unterprogramm zusammenpassen:

- **Parameter** in festen Registern. In den Klausuren: **r1, r2, r3, …**
- **Rückgabewert** in **r1**
- Register werden aufgeteilt in:

| | **Caller-Save** | **Callee-Save** |
|---|---|---|
| Wer sichert? | der **Aufrufer**, *falls* er den Wert danach noch braucht | das **aufgerufene** UP, *bevor* es das Register benutzt |
| Das UP darf … | das Register einfach überschreiben | das Register nur benutzen, wenn es den alten Wert vorher sichert und am Ende wiederherstellt |
| Typisch für | Parameter, Zwischenwerte | Werte, die über Aufrufe hinweg leben |

🧠 *Warum zwei Sorten?* Um **unnötiges Sichern** zu vermeiden: Viele Werte braucht der Aufrufer nach dem Aufruf gar nicht mehr. Die muss niemand sichern.

**Woran erkennt man im Code, dass ein Register als Caller-Save behandelt wird?** ⭐
→ Das UP **überschreibt** es, **ohne** es vorher zu sichern und am Ende wiederherzustellen.

---

## Aufgaben

**1.** ⭐ Gegeben ist das Unterprogramm `up1` aus A04, Aufgabe 6.
  a) In welchem Register kommt der Zeiger auf das Array an, in welchem die Länge?
  b) In welchem Register wird das Ergebnis zurückgegeben?
  c) Welche Register behandelt `up1` als Caller-Save? Woran erkennst du das?

**2.** Was passiert hier? r31 enthält beim Einsprung in `a` die korrekte Rücksprungadresse ins Hauptprogramm.
```
a:  addi r1 := r1,#1
    bsr  b
    jmp  r31
b:  add  r1 := r1,r1
    jmp  r31
```

**3.** Repariere `a` aus Aufgabe 2. r30 sei ein Stackpointer, der auf das oberste belegte Wort zeigt; der Stack wächst zu kleineren Adressen.

**4.** 🧠 Ein Unterprogramm benutzt intern r20 und behandelt r20 als **Callee-Save**. Was muss im Code des Unterprogramms stehen?

**5.** 🧠 Ein Hauptprogramm hat in r5 einen wichtigen Wert und ruft ein UP auf, das r5 als **Caller-Save** behandelt. Wer muss handeln, und wann?

---

<details>
<summary>Lösungen</summary>

**1.** (Musterlösung F2026, Frage 1)
a) Zeiger in **r1**, Länge in **r2** (r1 wird per `ldd (r1,0)` als Adresse benutzt, r2 wird runtergezählt und auf 0 geprüft).
b) In **r1** (`add r1 := r0,r3` direkt vor `jmp r31`).
c) **r1, r2, r3, r5**: Sie werden im UP überschrieben, ohne vorher gesichert und am Ende wiederhergestellt zu werden.

**2.** `bsr b` überschreibt r31 mit der Adresse des `jmp r31` in `a`. `b` springt korrekt dorthin zurück. Dann führt `a` sein `jmp r31` aus, aber r31 zeigt immer noch auf genau diesen `jmp`-Befehl → **Endlosschleife**. Die Rücksprungadresse ins Hauptprogramm ist verloren.

**3.**
```
a:  addi r30 := r30,#-1     ; Platz auf dem Stack
    std  (r30,0) := r31     ; r31 sichern
    addi r1 := r1,#1
    bsr  b
    ldd  r31 := (r30,0)     ; r31 wiederherstellen
    addi r30 := r30,#1      ; Stack aufräumen
    jmp  r31
```
(Wortadressiert → Stackpointer um 1, nicht um 4 verschieben!)

**4.** Am Anfang r20 sichern (z.B. auf den Stack), am Ende vor `jmp r31` zurückladen. Dazwischen darf es r20 frei benutzen.

**5.** Der **Aufrufer** (das Hauptprogramm): Er muss r5 **vor** dem Aufruf sichern (oder den Wert in ein Callee-Save-Register legen) und nach dem Aufruf zurückholen. Wenn er r5 danach nicht mehr braucht, spart er sich das. Genau das ist der Sinn von Caller-Save.
</details>

➡ Weiter: A06 – Programme tracen (folgt)
