// Where Evelynn lands at the start of a fight, by today's sim and by an idea to test:   node predictions/evelynn.mjs FOLDER [2-1,2-2]
// The idea (sim/STATUS.md, December 24): behind a target that stands still, but in front of one that has just set off, in the
// direction it walks. If that hex is taken she takes the nearest free one next to the target, her own included.
import { readdirSync, readFileSync } from 'node:fs';
import { NEIGHBOURS, X, Y } from '../src/hex.js';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';
import { fillGaps } from './extras.mjs';
const dir = new URL(`../../vod-fights/${process.argv[2]}/`, import.meta.url), patch = loadPatch('19.2b'), rules = loadRules();
const name = h => { const r = 4 - Math.round(Y[h] / (Math.sqrt(3) / 2)); return `${r}.${Math.round(r % 2 ? X[h] + 1 : X[h] + 0.5)}`; };
const apart = (x, y, h) => Math.hypot(X[h] - x, Y[h] - y);
console.log('Hexes are row.column on the shared grid: agrim\'s rows 1 (front) to 4, the enemy\'s 0 (front) to -3, columns from agrim\'s left.\n\n| Round | Side | Starts | Target at the start | Target walks | Sim lands | The idea |\n|---|---|---|---|---|---|---|');
for (const file of readdirSync(dir).filter(f => /^\d-\d+\.json$/.test(f) && (!process.argv[3] || process.argv[3].split(',').includes(f.slice(0, -5)))).sort()) {
  const S = build(prepare(fillGaps(JSON.parse(readFileSync(new URL(file, dir)))), patch, rules), 1, true);
  const eves = S.units.filter(u => u.name === 'Evelynn'), start = S.units.map(u => u.hex), dash = S.dash.bind(S), rows = [];
  S.dash = (u, h, ...rest) => {
    const row = rows.find(r => r.u === u);
    if (eves.includes(u) && !row) {
      const t = S.units[S.log.find(e => e.type === 'target' && e.u === u.i).v], m = t.move; let idea = 'behind, as the sim';
      if (m) { const x = 2 * X[m.to] - X[m.from], y = 2 * Y[m.to] - Y[m.from], free = NEIGHBOURS[m.to].filter(k => S.grid[k] === -1 || k === u.hex).sort((a, b) => apart(x, y, a) - apart(x, y, b)); idea = free.filter(k => apart(x, y, k) < apart(x, y, free[0]) + 1e-6).map(name).join(' or ') || 'stays'; }
      rows.push({ u, text: `| ${file.slice(0, -5)} | ${'ab'[u.team]} | ${name(start[u.i])} | ${t.name} ${name(start[t.i])} | ${m ? name(m.from) + ' to ' + name(m.to) : 'no'} | ${h >= 0 ? name(h) : 'stays'} | ${idea} |` });
    }
    return dash(u, h, ...rest);
  };
  const tick = S._overtime.bind(S); S._overtime = () => { tick(); if (S.time > 0.6) S.over ??= { winner: -1, time: 0.6 }; };
  if (eves.length) { S.run(); for (const r of rows) console.log(r.text); }
}
