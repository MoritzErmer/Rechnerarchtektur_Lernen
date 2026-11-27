/*
 * IKR RISC II – Simulator mit Takt-Zählung für die klassische 5-Stufen-Pipeline
 *
 * Läuft im Browser (globales Objekt IKR) und in Node (require('./ikr_sim.js')).
 *
 * Pipeline-Modell (wie im Skript, Kap. 1.4):
 *   - IF DC EX ME WB, ein Befehl pro Takt
 *   - Read-after-Write: Forwarding, kein Verlust
 *   - Read-after-Load (Load-Ergebnis wird im direkt folgenden Befehl in EX gebraucht): 1 Bubble
 *   - Store-after-Load (geladener Wert wird nur als Store-Datum gebraucht): Forwarding in ME, kein Verlust
 *   - Sprünge, Modus "keine" (Canceling Branches): verzweigender bcc/jmp/jsr = 2 Straftakte, bra/bsr = 1
 *   - Sprünge, Modus "ideal": perfekte Sprungvorhersage, 0 Straftakte
 *
 * Direktiven im Quelltext:
 *   .reg r1 = $100, r2 = 12          Startwerte für Register
 *   .mem $100: 1, 2, -5, 3           Speicherinhalt ab Adresse $100 (wortweise)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.IKR = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var HALT = 0xFFFFFFFF; // Startwert von r31: "jmp r31" auf oberster Ebene beendet das Programm

  var R3 = ['add', 'addx', 'sub', 'subx', 'cmpu', 'cmps', 'and', 'or', 'xor'];
  var I = ['addi', 'addli', 'addhi', 'cmpui', 'cmpsi', 'and0i', 'and1i', 'ori', 'xori'];
  var R1 = ['lsl', 'lsr', 'asl', 'asr', 'rol', 'ror', 'extb', 'exth', 'swapb', 'swaph', 'not'];
  var BCC = ['beq', 'bne', 'blt', 'bgt', 'ble', 'bge'];
  var ALL = R3.concat(I, R1, BCC, ['ldd', 'ldr', 'std', 'str', 'bra', 'bsr', 'jmp', 'jsr', 'nop']);

  function ParseError(line, msg) { this.line = line; this.message = msg; }

  function parseNum(s, line) {
    var t = s.trim().replace(/[–−]/g, '-');
    var neg = false;
    if (t[0] === '-') { neg = true; t = t.slice(1).trim(); }
    else if (t[0] === '+') { t = t.slice(1).trim(); }
    var v;
    if (/^\$[0-9a-f]+$/i.test(t)) v = parseInt(t.slice(1), 16);
    else if (/^0x[0-9a-f]+$/i.test(t)) v = parseInt(t.slice(2), 16);
    else if (/^%[01]+$/.test(t)) v = parseInt(t.slice(1), 2);
    else if (/^[0-9]+$/.test(t)) v = parseInt(t, 10);
    else throw new ParseError(line, '"' + s.trim() + '" ist keine Zahl (erlaubt: 42, -7, $1F, 0x1F)');
    return neg ? -v : v;
  }

  function parseReg(s, line) {
    var m = /^r([0-9]{1,2})$/i.exec(s.trim());
    if (!m || +m[1] > 31) throw new ParseError(line, '"' + s.trim() + '" ist kein Register (r0 … r31)');
    return +m[1];
  }

  function parseImm(s, line) {
    var t = s.trim();
    if (t[0] !== '#') throw new ParseError(line, 'Konstante braucht ein #, z.B. #5 oder #$FF (gefunden: "' + t + '")');
    var v = parseNum(t.slice(1), line);
    if (v < -32768 || v > 65535) throw new ParseError(line, 'Konstante ' + t + ' passt nicht in 16 Bit');
    return v;
  }

  function parseDisp(s, line) {
    var v = parseNum(s.replace(/^#/, ''), line);
    if (v < -32768 || v > 32767) throw new ParseError(line, 'Offset ' + s.trim() + ' passt nicht in 16 Bit mit Vorzeichen');
    return v;
  }

  function splitArgs(s) { return s.split(',').map(function (x) { return x.trim(); }).filter(function (x) { return x.length; }); }

  function parseMemOperand(s, line) {
    var m = /^\((.*)\)$/.exec(s.trim());
    if (!m) throw new ParseError(line, 'Speicheroperand in Klammern erwartet, z.B. (r1,0)');
    var p = splitArgs(m[1]);
    if (p.length !== 2) throw new ParseError(line, 'Speicheroperand braucht zwei Teile, z.B. (r1,0) oder (r1,r2)');
    var base = parseReg(p[0], line);
    if (/^r[0-9]+$/i.test(p[1])) return { base: base, index: parseReg(p[1], line) };
    return { base: base, disp: parseDisp(p[1], line) };
  }

  function parse(src) {
    var lines = src.replace(/\r/g, '').split('\n');
    var prog = [], labels = {}, regs = {}, mem = {}, errors = [], pendingLabels = [];
    lines.forEach(function (raw, i) {
      var ln = i + 1;
      var text = raw.replace(/[–−]/g, '-').replace(/(;|\/\/).*$/, '').trim();
      try {
        // Zeilennummern wie im Skript ("1    up1:  add …") ignorieren
        text = text.replace(/^[0-9]+\s+(?=[A-Za-z_.])/, '');
        if (!text) return;
        var clean = text.replace(/\s+/g, ' ');
        if (text[0] === '.') {
          var dm = /^\.(\w+)\s*(.*)$/.exec(text);
          if (dm[1] === 'reg') {
            splitArgs(dm[2]).forEach(function (a) {
              var kv = a.split('=');
              if (kv.length !== 2) throw new ParseError(ln, '.reg erwartet z.B.: .reg r1 = $100, r2 = 5');
              var r = parseReg(kv[0], ln);
              regs[r] = parseNum(kv[1], ln) | 0;
            });
          } else if (dm[1] === 'mem') {
            var mm = /^(.+?):(.*)$/.exec(dm[2]);
            if (!mm) throw new ParseError(ln, '.mem erwartet z.B.: .mem $100: 1, 2, 3');
            var addr = parseNum(mm[1], ln) >>> 0;
            splitArgs(mm[2]).forEach(function (v, k) { mem[(addr + k) >>> 0] = parseNum(v, ln) | 0; });
          } else throw new ParseError(ln, 'Unbekannte Direktive .' + dm[1] + ' (es gibt .reg und .mem)');
          return;
        }
        var lm;
        while ((lm = /^([A-Za-z_][\w]*)\s*:(?!=)\s*/.exec(text))) {
          if (labels.hasOwnProperty(lm[1])) throw new ParseError(ln, 'Label "' + lm[1] + '" ist doppelt');
          labels[lm[1]] = prog.length;
          pendingLabels.push(lm[1]);
          text = text.slice(lm[0].length);
        }
        if (!text) return;
        if (/^(\.\.\.|…)$/.test(text)) return; // Platzhalter "..." in Code-Ausschnitten
        var om = /^([A-Za-z0-9]+)\s*(.*)$/.exec(text);
        if (!om) throw new ParseError(ln, 'Zeile nicht verstanden: "' + text + '"');
        var op = om[1].toLowerCase(), rest = om[2];
        if (ALL.indexOf(op) < 0) throw new ParseError(ln, 'Unbekannter Befehl "' + om[1] + '"');
        var ins = { op: op, line: ln, src: clean, labels: pendingLabels };
        pendingLabels = [];
        var lhs = null, rhs = rest;
        if (rest.indexOf(':=') >= 0) { var sp = rest.split(':='); lhs = sp[0].trim(); rhs = sp[1].trim(); }
        if (R3.indexOf(op) >= 0) {
          var a3 = splitArgs(rhs); if (!lhs || a3.length !== 2) throw new ParseError(ln, op + ' rc := rb,ra erwartet');
          ins.rc = parseReg(lhs, ln); ins.rb = parseReg(a3[0], ln); ins.ra = parseReg(a3[1], ln);
        } else if (I.indexOf(op) >= 0) {
          var ai = splitArgs(rhs); if (!lhs || ai.length !== 2) throw new ParseError(ln, op + ' rc := rb,#imm erwartet');
          ins.rc = parseReg(lhs, ln); ins.rb = parseReg(ai[0], ln); ins.imm = parseImm(ai[1], ln);
        } else if (R1.indexOf(op) >= 0) {
          if (!lhs) throw new ParseError(ln, op + ' rc := rb erwartet');
          ins.rc = parseReg(lhs, ln); ins.rb = parseReg(rhs, ln);
        } else if (op === 'ldd' || op === 'ldr') {
          if (!lhs) throw new ParseError(ln, op + ' rc := (rb,…) erwartet');
          ins.rc = parseReg(lhs, ln); var mo = parseMemOperand(rhs, ln);
          ins.rb = mo.base; if ('index' in mo) ins.ra = mo.index; else ins.disp = mo.disp;
          if ((op === 'ldd') !== ('disp' in ins)) throw new ParseError(ln, op === 'ldd' ? 'ldd braucht einen Offset: (rb,disp). Für (rb,ra) heißt der Befehl ldr.' : 'ldr braucht ein Indexregister: (rb,ra). Für (rb,disp) heißt der Befehl ldd.');
        } else if (op === 'std' || op === 'str') {
          if (!lhs) throw new ParseError(ln, op + ' (rb,…) := rc erwartet');
          ins.rc = parseReg(rhs, ln); var ms = parseMemOperand(lhs, ln);
          ins.rb = ms.base; if ('index' in ms) ins.ra = ms.index; else ins.disp = ms.disp;
          if ((op === 'std') !== ('disp' in ins)) throw new ParseError(ln, op === 'std' ? 'std braucht einen Offset: (rb,disp). Für (rb,ra) heißt der Befehl str.' : 'str braucht ein Indexregister: (rb,ra). Für (rb,disp) heißt der Befehl std.');
        } else if (BCC.indexOf(op) >= 0) {
          var ab = splitArgs(rest); if (ab.length !== 2) throw new ParseError(ln, op + ' rc,ziel erwartet');
          ins.rc = parseReg(ab[0], ln); ins.target = ab[1];
        } else if (op === 'bra' || op === 'bsr') {
          if (!rest.trim()) throw new ParseError(ln, op + ' ziel erwartet'); ins.target = rest.trim();
        } else if (op === 'jmp' || op === 'jsr') {
          ins.rb = parseReg(rest, ln);
        }
        prog.push(ins);
      } catch (e) {
        if (e instanceof ParseError) errors.push(e); else throw e;
      }
    });
    prog.forEach(function (ins) {
      if (ins.target !== undefined) {
        if (labels.hasOwnProperty(ins.target)) ins.targetPc = labels[ins.target];
        else errors.push(new ParseError(ins.line, 'Sprungziel "' + ins.target + '" gibt es nicht'));
      }
    });
    // Schleifenköpfe: Labels, auf die ein Sprung von weiter unten zurückspringt
    var loopHeads = {};
    prog.forEach(function (ins, k) {
      if (ins.targetPc !== undefined && ins.targetPc <= k) loopHeads[ins.target] = true;
    });
    return { prog: prog, labels: labels, regs: regs, mem: mem, errors: errors, loopHeads: loopHeads };
  }

  function sext16(v) { return (v & 0xFFFF) << 16 >> 16; }
  function zext16(v) { return v & 0xFFFF; }
  function cmp(a, b) { return a > b ? 1 : a < b ? -1 : 0; }
  function hex(v) { return '$' + ('00000000' + (v >>> 0).toString(16).toUpperCase()).slice(-8); }
  function adr(v) { return '$' + (v >>> 0).toString(16).toUpperCase(); }

  // Register, die ein Befehl in der EX-Stufe braucht (für Read-after-Load)
  function exSources(ins) {
    var o = ins.op;
    if (R3.indexOf(o) >= 0) return [ins.rb, ins.ra];
    if (I.indexOf(o) >= 0 || R1.indexOf(o) >= 0) return [ins.rb];
    if (o === 'ldd' || o === 'std') return [ins.rb];
    if (o === 'ldr' || o === 'str') return [ins.rb, ins.ra];
    if (BCC.indexOf(o) >= 0) return [ins.rc];
    if (o === 'jmp' || o === 'jsr') return [ins.rb];
    return [];
  }

  function run(parsed, opts) {
    opts = opts || {};
    var mode = opts.branch || 'none';
    var maxSteps = opts.maxSteps || 20000;
    var prog = parsed.prog;
    var r = new Int32Array(32);
    r[31] = HALT | 0;
    Object.keys(parsed.regs).forEach(function (k) { r[k] = parsed.regs[k]; });
    r[0] = 0;
    var mem = {};
    Object.keys(parsed.mem).forEach(function (k) { mem[k] = parsed.mem[k]; });
    var memInit = Object.assign({}, mem);
    var trace = [], accesses = [], warnings = [];
    var pc = 0, cycle = 1, steps = 0, bubbles = 0, penalty = 0, prevLoadReg = -1, error = null, endReason = '';
    var labelHits = {};

    function rd(a) {
      a = a >>> 0;
      if (!(a in mem)) { if (warnings.length < 5) warnings.push('Lesen von ' + adr(a) + ': dort steht nichts (.mem fehlt?) – Wert 0 angenommen.'); return 0; }
      return mem[a];
    }

    while (true) {
      if ((pc >>> 0) === HALT) { endReason = 'jmp r31 → Programmende'; break; }
      if (pc < 0 || pc >= prog.length) { endReason = pc === prog.length ? 'Ende des Programmtexts erreicht' : 'Sprung an Adresse ' + adr(pc) + ' (außerhalb des Programms)'; if (pc !== prog.length) error = endReason; break; }
      if (steps >= maxSteps) { error = 'Nach ' + maxSteps + ' Befehlen abgebrochen – Endlosschleife?'; break; }
      var ins = prog[pc];
      var t = { pc: pc, line: ins.line, src: ins.src, labels: ins.labels, effects: [], notes: [] };

      // Read after Load
      if (prevLoadReg > 0 && exSources(ins).indexOf(prevLoadReg) >= 0) {
        bubbles++; cycle++; t.notes.push({ kind: 'bubble', text: 'RAL-Bubble (r' + prevLoadReg + ' wird gerade geladen)' });
      }
      t.cycle = cycle;
      ins.labels.forEach(function (l) { (labelHits[l] = labelHits[l] || []).push(cycle); });

      var b = r[ins.rb] | 0, a = r[ins.ra] | 0, res, next = pc + 1, taken = false, kind = '';
      var o = ins.op, wr = null;
      switch (o) {
        case 'add': wr = (b + a) | 0; break;
        case 'addi': wr = (b + sext16(ins.imm)) | 0; break;
        case 'addli': wr = (b + zext16(ins.imm)) | 0; break;
        case 'addhi': wr = (b + (zext16(ins.imm) << 16)) | 0; break;
        case 'addx': wr = ((b >>> 0) + (a >>> 0)) > 0xFFFFFFFF ? 1 : 0; break;
        case 'sub': wr = (b - a) | 0; break;
        case 'subx': wr = (b >>> 0) < (a >>> 0) ? 1 : 0; break;
        case 'cmps': wr = cmp(b, a); break;
        case 'cmpu': wr = cmp(b >>> 0, a >>> 0); break;
        case 'cmpsi': wr = cmp(b, sext16(ins.imm)); break;
        case 'cmpui': wr = cmp(b >>> 0, zext16(ins.imm)); break;
        case 'and': wr = b & a; break;
        case 'or': wr = b | a; break;
        case 'xor': wr = b ^ a; break;
        case 'and0i': wr = b & zext16(ins.imm); break;
        case 'and1i': wr = b & (0xFFFF0000 | zext16(ins.imm)); break;
        case 'ori': wr = b | zext16(ins.imm); break;
        case 'xori': wr = b ^ zext16(ins.imm); break;
        case 'lsl': case 'asl': wr = b << 1; break;
        case 'lsr': wr = b >>> 1 | 0; break;
        case 'asr': wr = b >> 1; break;
        case 'rol': wr = (b << 1) | (b >>> 31); break;
        case 'ror': wr = (b >>> 1) | (b << 31); break;
        case 'extb': wr = b << 24 >> 24; break;
        case 'exth': wr = b << 16 >> 16; break;
        case 'swapb': wr = ((b & 0xFF00FF00) >>> 8) | ((b & 0x00FF00FF) << 8); break;
        case 'swaph': wr = (b >>> 16) | (b << 16); break;
        case 'not': wr = ~b; break;
        case 'ldd': case 'ldr': {
          var la = (b + (o === 'ldd' ? ins.disp : a)) >>> 0;
          wr = rd(la); accesses.push({ rw: 'R', addr: la, value: wr, line: ins.line });
          t.effects.push('liest Mem[' + adr(la) + '] = ' + wr);
          break;
        }
        case 'std': case 'str': {
          var sa = (b + (o === 'std' ? ins.disp : a)) >>> 0;
          mem[sa] = r[ins.rc]; accesses.push({ rw: 'W', addr: sa, value: r[ins.rc], line: ins.line });
          t.effects.push('Mem[' + adr(sa) + '] ← ' + r[ins.rc]);
          break;
        }
        case 'beq': taken = r[ins.rc] === 0; kind = 'bcc'; break;
        case 'bne': taken = r[ins.rc] !== 0; kind = 'bcc'; break;
        case 'blt': taken = r[ins.rc] < 0; kind = 'bcc'; break;
        case 'bgt': taken = r[ins.rc] > 0; kind = 'bcc'; break;
        case 'ble': taken = r[ins.rc] <= 0; kind = 'bcc'; break;
        case 'bge': taken = r[ins.rc] >= 0; kind = 'bcc'; break;
        case 'bra': taken = true; kind = 'b'; break;
        case 'bsr': taken = true; kind = 'b'; r[31] = pc + 1; t.effects.push('r31 = ' + (pc + 1) + ' (Rücksprung)'); break;
        case 'jmp': taken = true; kind = 'j'; break;
        case 'jsr': taken = true; kind = 'j'; r[31] = pc + 1; t.effects.push('r31 = ' + (pc + 1) + ' (Rücksprung)'); break;
        case 'nop': break;
      }
      if (wr !== null) {
        if (ins.rc === 0) t.effects.push('r0 bleibt 0 (Schreiben wirkungslos)');
        else { r[ins.rc] = wr; t.effects.push('r' + ins.rc + ' = ' + wr + (wr < 0 || wr > 255 ? ' (' + hex(wr) + ')' : '')); }
      }
      if (kind) {
        if (taken) {
          next = kind === 'j' ? (b >>> 0 === HALT ? HALT : b) : ins.targetPc;
          if (kind === 'j' && (b >>> 0) === HALT) t.effects.push('springt zurück → Programmende');
          else t.effects.push('springt → ' + (ins.target || ('Adresse ' + next)));
          var p = mode === 'ideal' ? 0 : (kind === 'b' ? 1 : 2);
          if (p) { penalty += p; t.notes.push({ kind: 'penalty', text: p + ' Straftakt' + (p > 1 ? 'e' : '') + (kind === 'b' ? ' (bra/bsr in DC)' : ' (Sprung in EX)') }); }
          t.penaltyAfter = p;
        } else t.effects.push('springt nicht');
      }
      trace.push(t);
      prevLoadReg = (o === 'ldd' || o === 'ldr') ? ins.rc : -1;
      cycle += 1 + (t.penaltyAfter || 0);
      steps++;
      pc = next;
    }

    var loops = {};
    Object.keys(labelHits).forEach(function (l) {
      var h = labelHits[l]; if (h.length < 2 || !(parsed.loopHeads || {})[l]) return;
      loops[l] = h.slice(1).map(function (c, k) { return c - h[k]; });
    });
    var touched = {};
    Object.keys(memInit).concat(Object.keys(mem)).forEach(function (k) { touched[k] = true; });
    var memList = Object.keys(touched).map(Number).sort(function (x, y) { return x - y; })
      .map(function (k) { return { addr: k, before: memInit[k], after: mem[k] }; });
    return {
      trace: trace, regs: Array.prototype.slice.call(r), mem: memList, accesses: accesses, warnings: warnings,
      error: error, endReason: endReason, loops: loops,
      stats: { instructions: steps, bubbles: bubbles, penalty: penalty, cycles: steps ? steps + bubbles + penalty + 4 : 0 }
    };
  }

  return { parse: parse, run: run, hex: hex, adr: adr, HALT: HALT, OPS: ALL };
});
