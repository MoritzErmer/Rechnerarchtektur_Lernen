# Lern-Website

Eine Seite für **beide** Fächer, sauber getrennt: Startseite mit Themenwahl, dann je ein eigener
Bereich (eigene Farbe, eigener Fortschritt, eigene Werkzeuge). Die Inhalte kommen direkt aus den
Häppchen-Dateien der beiden Repos – die Website ist nur eine andere Ansicht darauf.

- VHDL: `MoritzErmer/VHDL_lernen` → `README.md`, `haeppchen/`, `am_rechner/README.md`
- Rechnerarchitektur: dieses Repo → `README.md`, `haeppchen/`, `spickzettel/`, `am_rechner/`
  (inkl. Simulator `am_rechner/ikr_sim.js` und Beispielen `am_rechner/beispiele/*.s`)

Die Blöcke und die Reihenfolge der Häppchen liest der Build aus den Tabellen in der jeweiligen
`README.md` (`| A01 | [Titel](haeppchen/…md) | Inhalt |`). Ein neues Häppchen = Datei anlegen +
Zeile in der README-Tabelle.

## Bauen
Beide Repos nebeneinander klonen (`…/Rechnerarchtektur_Lernen` und `…/vhdl_lernen`), dann:
```bash
cd website && npm install && node build.mjs
```
Ergebnis: `website/dist/index.html` (eine einzige Datei, funktioniert auch offline im Browser).
Anderer Pfad zum VHDL-Repo: `node build.mjs --vhdl /pfad/zu/vhdl_lernen`.
