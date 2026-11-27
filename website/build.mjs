// Baut die Lern-Website aus den Häppchen beider Repos.
//
//   node build.mjs [--vhdl <pfad zum vhdl_lernen-Repo>] [--out dist/index.html]
//
// Standard für --vhdl: ../../vhdl_lernen (beide Repos nebeneinander geklont).
// Fehlt das VHDL-Repo, wird die Seite nur mit Rechnerarchitektur gebaut.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def; };
const raRoot = path.resolve(here, '..');
const vhdlRoot = path.resolve(arg('--vhdl', path.join(here, '..', '..', 'vhdl_lernen')));
const outFile = path.resolve(here, arg('--out', 'dist/index.html'));

const TOPICS = [
  {
    id: 'vhdl', root: vhdlRoot, name: 'VHDL', long: 'Entwurf digitaler Systeme',
    pages: [{ id: 'rechner', title: 'Am Rechner üben', file: 'am_rechner/README.md', icon: '💻', sub: 'Beispiele mit Testbenches zum Abtippen und Simulieren' }],
  },
  {
    id: 'ra', root: raRoot, name: 'Rechnerarchitektur', long: 'Rechnerarchitektur und Rechnerorganisation',
    sim: true, breaks: true, // Zeilenumbrüche in den Häppchen sind gewollt (a/b/c-Aufgaben)
    pages: [
      { id: 'spickzettel', title: 'Spickzettel IKR RISC II', file: 'spickzettel/ikr-risc-ii.md', icon: '📋', sub: 'Alle Befehle auf einer Seite' },
      { id: 'rechner', title: 'Am Rechner üben', file: 'am_rechner/README.md', icon: '💻', sub: 'Simulator lokal nutzen, Beispielprogramme' },
    ],
  },
];

function slugRoute(topic, rel, map) {
  return map.get(path.normalize(rel));
}

function makeMarked(topic, fileRel, map) {
  const m = new Marked({ gfm: true, breaks: !!topic.breaks });
  m.use({
    renderer: {
      link(href, title, text) {
        if (/^(https?:|mailto:)/.test(href)) return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
        const target = path.normalize(path.join(path.dirname(fileRel), href.split('#')[0]));
        const route = slugRoute(topic, target, map);
        if (route !== undefined) return `<a href="#${route}">${text}</a>`;
        return `<span class="deadlink">${text}</span>`;
      },
    },
  });
  return m;
}

function parseReadme(topic) {
  const src = fs.readFileSync(path.join(topic.root, 'README.md'), 'utf8');
  const sections = src.split(/^## /m);
  const title = sections[0].match(/^# (.*)$/m)[1].trim();
  const lead = sections[0].replace(/^# .*$/m, '').trim();
  const blocks = [], extra = [];
  for (const sec of sections.slice(1)) {
    const head = sec.split('\n')[0].trim();
    const body = sec.slice(sec.indexOf('\n') + 1).split(/^---\s*$/m)[0].trim();
    const rows = [...body.matchAll(/^\|\s*([A-Z]\d{2})\s*\|\s*\[([^\]]+)\]\(([^)]+)\)\s*\|\s*(.*?)\s*\|\s*$/gm)];
    if (rows.length) {
      const hm = head.match(/^(\S+)\s+(.*)$/);
      blocks.push({
        icon: hm[1], title: hm[2],
        lessons: rows.map(r => ({ code: r[1], title: r[2].trim(), file: r[3], sub: r[4].replace(/⭐\s*/g, '').trim(), star: r[4].includes('⭐') || r[2].includes('⭐') })),
      });
    } else {
      extra.push({ head, body });
    }
  }
  return { title, lead, blocks, extra };
}

function lessonHtml(topic, lesson, map) {
  let md = fs.readFileSync(path.join(topic.root, lesson.file), 'utf8');
  const minutes = (md.match(/⏱️\s*(\d+)\s*min/) || [])[1];
  md = md.replace(/^# .*\n/, '').replace(/^⏱️.*\n/m, '');
  const html = makeMarked(topic, lesson.file, map).parse(md);
  return { minutes: minutes ? +minutes : null, html };
}

const data = { topics: [], examples: [] };
for (const t of TOPICS) {
  if (!fs.existsSync(path.join(t.root, 'README.md'))) { console.warn(`⚠ ${t.name}: ${t.root} nicht gefunden – übersprungen`); continue; }
  const rd = parseReadme(t);
  const map = new Map();
  map.set('README.md', t.id);
  rd.blocks.forEach(b => b.lessons.forEach(l => map.set(path.normalize(l.file), `${t.id}-${l.code}`)));
  t.pages.forEach(p => map.set(path.normalize(p.file), `${t.id}-${p.id}`));
  if (t.sim) map.set('am_rechner/beispiele', `${t.id}-sim`);
  const md = makeMarked(t, 'README.md', map);
  const intro = rd.extra.find(e => /funktioniert/i.test(e.head));
  const planned = rd.extra.find(e => /geplant/i.test(e.head));
  const topic = {
    id: t.id, name: t.name, long: t.long, sim: !!t.sim,
    lead: md.parse(rd.lead),
    intro: intro ? md.parse(intro.body) : '',
    planned: planned ? md.parse(planned.body) : '',
    blocks: rd.blocks.map(b => ({
      icon: b.icon, title: b.title,
      lessons: b.lessons.map(l => ({ id: `${t.id}-${l.code}`, code: l.code, title: l.title, sub: md.parseInline(l.sub), star: l.star, ...lessonHtml(t, l, map) })),
    })),
    pages: t.pages.filter(p => fs.existsSync(path.join(t.root, p.file))).map(p => ({
      id: `${t.id}-${p.id}`, title: p.title, icon: p.icon, sub: p.sub,
      html: makeMarked(t, p.file, map).parse(fs.readFileSync(path.join(t.root, p.file), 'utf8').replace(/^# .*\n/, '')),
    })),
  };
  data.topics.push(topic);
  const n = topic.blocks.reduce((s, b) => s + b.lessons.length, 0);
  console.log(`✓ ${t.name}: ${topic.blocks.length} Blöcke, ${n} Häppchen, ${topic.pages.length} Zusatzseiten`);
}

const exDir = path.join(raRoot, 'am_rechner', 'beispiele');
for (const f of fs.readdirSync(exDir).filter(f => f.endsWith('.s')).sort()) {
  const src = fs.readFileSync(path.join(exDir, f), 'utf8');
  const label = (src.match(/^;\s*(.*)$/m) || [, f])[1];
  data.examples.push({ file: f, label, src });
}

const tpl = fs.readFileSync(path.join(here, 'template.html'), 'utf8');
const sim = fs.readFileSync(path.join(raRoot, 'am_rechner', 'ikr_sim.js'), 'utf8');
const json = JSON.stringify(data).replace(/<\//g, '<\\/').replace(/[\u2028\u2029]/g, ' ');
const out = tpl.replace('/*__DATA__*/', () => json).replace('/*__SIM__*/', () => sim.replace(/<\/script/gi, '<\\/script'));
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, out);
console.log(`→ ${path.relative(process.cwd(), outFile)} (${Math.round(out.length / 1024)} KB)`);
