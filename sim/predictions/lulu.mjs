// What Lulu casts and on whom, over 300 runs a fight:   node predictions/lulu.mjs FOLDER 1-9,1-10
import { readFileSync } from 'node:fs';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';
const [folder, rounds] = process.argv.slice(2), patch = loadPatch('19.2b'), rules = loadRules();
console.log('| Round | Cast | When, s | Effect | Who gets it |\n|---|---|---|---|---|');
for (const round of rounds.split(',')) {
  const P = prepare(JSON.parse(readFileSync(new URL(`../../vod-fights/${folder}/${round}.json`, import.meta.url))), patch, rules), casts = [];
  for (let seed = 1; seed <= 300; seed++) {
    const S = build(P, seed, true), lulu = S.units.find(u => u.name === 'Lulu' && u.team === 0), run = lulu.ability.run, decaying = S.decaying.bind(S), mod = S.mod.bind(S); let n = 0, on = false;
    const note = (effect, u) => { const c = casts[n - 1] ??= { t: [], who: {} }; c.t.push(S.time); const k = `${effect}|${u.name}`; c.who[k] = (c.who[k] ?? 0) + 1; on = false; };
    S.decaying = (u, ...a) => { if (on) note('Whimsy', u); return decaying(u, ...a); }; S.mod = (u, k, ...a) => { if (on && k === 'flatHp') note('Wild Growth', u); return mod(u, k, ...a); };
    lulu.ability = { ...lulu.ability, run(s, u, ...a) { if (u !== lulu) return run(s, u, ...a); n++; on = true; run(s, u, ...a); on = false; } }; S.run();
  }
  casts.forEach((c, i) => { if (c.t.length < 60) return; const top = Object.entries(c.who).sort((a, b) => b[1] - a[1]); console.log(`| ${round} | ${i + 1} | ${c.t.sort((a, b) => a - b)[c.t.length >> 1].toFixed(1)} | ${top[0][0].split('|')[0]} | ${top.slice(0, 3).map(([k, x]) => `${k.split('|')[1]} ${Math.round(100 * x / c.t.length)}%`).join(', ')} |`); });
}
