#!/usr/bin/env node
// Kommandozeile: node am_rechner/sim.js datei.s [--ideal] [--kurz]
const fs = require('fs');
const IKR = require('./ikr_sim.js');
const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--'));
if (!file) {
  console.log('Nutzung: ./sim.sh datei.s [--ideal] [--kurz]\n  --ideal  perfekte Sprungvorhersage (0 Straftakte)\n  --kurz   ohne Befehls-Trace');
  process.exit(1);
}
const p = IKR.parse(fs.readFileSync(file, 'utf8'));
if (p.errors.length) {
  p.errors.forEach(e => console.log(`Fehler in Zeile ${e.line}: ${e.message}`));
  process.exit(1);
}
const res = IKR.run(p, { branch: args.includes('--ideal') ? 'ideal' : 'none' });
if (!args.includes('--kurz')) {
  console.log('Takt  Zeile  Befehl                          Wirkung');
  for (const t of res.trace) {
    for (const n of t.notes.filter(n => n.kind === 'bubble')) console.log(`      ${''.padEnd(6)} ${'(nop)'.padEnd(31)} ${n.text}`);
    const notes = t.notes.filter(n => n.kind !== 'bubble').map(n => '  [' + n.text + ']').join('');
    console.log(`${String(t.cycle).padStart(4)}  ${String(t.line).padStart(5)}  ${t.src.replace(/\s+/g, ' ').slice(0, 31).padEnd(31)} ${t.effects.join(', ')}${notes}`);
  }
  console.log();
}
if (res.error) console.log('FEHLER: ' + res.error);
else console.log('Ende: ' + res.endReason);
res.warnings.forEach(w => console.log('Warnung: ' + w));
const s = res.stats;
console.log(`\nBefehle: ${s.instructions}   RAL-Bubbles: ${s.bubbles}   Straftakte: ${s.penalty}   Takte gesamt: ${s.cycles} (inkl. 4 Takte Pipeline-Auslauf)`);
for (const [l, d] of Object.entries(res.loops)) console.log(`Takte zwischen zwei Durchläufen von "${l}": ${d.join(', ')}`);
console.log('\nRegister (≠ 0):');
res.regs.forEach((v, i) => { if (v && !(i === 31 && (v >>> 0) === IKR.HALT)) console.log(`  r${i}`.padEnd(6) + `= ${String(v).padStart(11)}   ${IKR.hex(v)}`); });
if (res.accesses.length) console.log('\nDatenspeicherzugriffe: ' + res.accesses.map(a => a.rw + ' ' + IKR.adr(a.addr)).join(', '));
