# H03 · TLB: der Cache für Adressumsetzungen

6 min · zurück: [H02](H02_seitentabellen.md) · weiter: [H04](H04_cache_tlb_parallel.md)

## Ziel
Erklären, was ein TLB speichert und warum er klein sein darf.

## Erklärung
Jede Adressumsetzung über die Seitentabelle kostet Speicherzugriffe. Programme greifen aber in kurzer Zeit nur auf wenige Seiten zu (Lokalität, G01).

**Translation Lookaside Buffer** (TLB, auch Address Translation Cache): ein kleiner Cache Seitennummer → Rahmennummer.
- Ein Eintrag deckt eine ganze Seite ab → wenige Einträge (z.B. 64) reichen.
- Weil er klein ist, wird er meist **vollassoziativ** oder hoch assoziativ gebaut.
- Bei einem **Kontextwechsel** (anderer Prozess, anderer Adressraum) muss er gelöscht werden (oder die Einträge tragen eine Prozesskennung).

## Aufgabe
1. Ein Programm durchläuft ein Array mit 8192 Wörtern, Seiten haben 1024 Wörter. Wie viele TLB-Misses gibt es mindestens?
2. Warum muss der TLB bei einem Kontextwechsel gelöscht werden?

<details><summary>Lösung</summary>

1. 8192 / 1024 = 8 Seiten → mindestens **8 Misses**, danach treffen alle Zugriffe innerhalb einer Seite.
2. Dieselbe virtuelle Seitennummer gehört im neuen Prozess zu einem **anderen** Rahmen. Alte Einträge würden auf fremden Speicher zeigen.
</details>

## Klausur
Skript Kap. 2.3.4.
