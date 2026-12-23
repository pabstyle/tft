// node deaths.mjs <fight.json> [runs]: typical death time and damage by source for every unit, to set beside deaths_seen.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../sim/src/');
const { loadFight } = await import(src + 'load.js'), { build } = await import(src + 'setup.js');
const file = process.argv[2], N = +(process.argv[3] ?? 300), P = loadFight(file, {}), seen = JSON.parse(fs.readFileSync(file)).deaths_seen ?? {}, death = {}, dmg = {}, heal = {};
for (let k = 1; k <= N; k++) {
  const S = build(P, k, true); S.run(); const nm = i => 'AB'[S.units[i].team] + ' ' + S.units[i].name;
  for (const e of S.log) {
    if (e.type === 'death') (death[nm(e.v)] ??= []).push(e.t);
    if (e.type === 'damage' && e.u >= 0) { const q = dmg[nm(e.u)] ??= {}; (q[e.kind] ??= [0, 0])[0] += e.amt / N; q[e.kind][1] += 1 / N; }
    if (e.type === 'heal') heal[nm(e.v)] = (heal[nm(e.v)] ?? 0) + e.amt / N;
  }
}
const q = (a, p) => { a.sort((x, y) => x - y); return a[Math.floor((a.length - 1) * p)].toFixed(1); };
console.log('seen:', JSON.stringify(seen));
for (const [k, a] of Object.entries(death)) console.log(`${k.padEnd(16)} dies in ${(100 * a.length / N).toFixed(0)}% of runs, typically ${q(a, .5)}s (${q(a, .05)}-${q(a, .95)})`);
for (const [k, o] of Object.entries(dmg)) console.log(`${k.padEnd(16)} ` + Object.entries(o).map(([s, [d, n]]) => `${s} ${d.toFixed(0)} in ${n.toFixed(1)} hits`).join(', ') + (heal[k] ? `; healed ${heal[k].toFixed(0)}` : ''));
