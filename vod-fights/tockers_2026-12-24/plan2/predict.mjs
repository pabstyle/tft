// The first step of every unit on the planned boards, under each idea.   node predict.mjs > predictions.md
// PLAN.md was made by the sim of pull request 26, so the 'Sim today' column comes out differently now.
// Boards are in boards.json by run and round (the last hex of 1-4 is the one to leave out with four units). Run 5 mirrors 4, run 7 mirrors 6.
import { readFileSync } from 'node:fs';
import { NEIGHBOURS, X, Y } from '../../../sim/src/hex.js';
import { loadPatch, loadRules } from '../../../sim/src/load.js';
import { build, prepare } from '../../../sim/src/setup.js';
const boards = JSON.parse(readFileSync(new URL('boards.json', import.meta.url))), names = ['Kayn', 'Olaf', 'Taric', 'Elise', 'Sett'], patch = loadPatch('19.2b'), rules = loadRules();
const name = h => { const r = 4 - Math.round(Y[h] / (Math.sqrt(3) / 2)); return `${r}.${Math.round(r % 2 ? X[h] + 1 : X[h] + 0.5)}`; };
for (const run in boards) for (const round in boards[run]) {
  const spec = JSON.parse(readFileSync(new URL(`../${round}.json`, import.meta.url)));
  spec.arena = 'tockers'; spec.a = { level: 5, units: boards[run][round].map((h, i) => ({ champion: names[i], star: 1, items: [], row: +h[0], col: +h[2] })) };
  const S = build(prepare(spec, patch, rules), 1, true), order = S.turnOrder.bind(S), rows = [];
  S.turnOrder = () => {
    const o = order(), home = new Map(S.units.map(u => [u, u.hex])), ways = new Map();
    for (const u of S.units) { S.chooseTarget(u); const e = u.target; if (!e || S.inRange(u, e)) continue; const back = S._back(u, S.hexesInReach(u, e), false), free = NEIGHBOURS[u.hex].filter(n => S.grid[n] === -1 && back[n] >= 0), least = Math.min(...free.map(n => back[n])); ways.set(u, { e, on: e.hex, list: free.filter(n => back[n] === least), steps: least + 1 }); }
    for (const [u, w] of ways) {
      const far = h => Math.hypot(X[h] - X[w.e.hex], Y[h] - Y[w.e.hex]), near = w.list.length > 1 && Math.abs(far(w.list[0]) - far(w.list[1])) > 1e-6 ? w.list.toSorted((a, b) => far(a) - far(b))[0] : null;
      const mates = S.units.filter(v => v.team === u.team && v !== u && ways.has(v)); for (const v of mates) S.grid[v.hex] = -1; // the hexes teammates walk off
      const b = S._back(u, S.hexesInReach(u, w.e), false), n = NEIGHBOURS[u.hex].filter(h => S.grid[h] === -1 && b[h] >= 0), m = Math.min(...n.map(h => b[h])), left = n.filter(h => b[h] === m && mates.some(v => v.hex === h));
      for (const v of mates) S.grid[v.hex] = v.i; rows.push({ u, home: home.get(u), ...w, near, wait: m + 1 < w.steps ? left : [] });
    }
    for (const u of S.units) { u.target = u.prevTarget = null; u.goal = -1; } return o;
  };
  const tick = S._overtime.bind(S); S._overtime = () => { tick(); if (S.time > 0.5) S.over ??= { winner: -1, time: 1 }; }; S.run();
  console.log(`\n## Run ${run}, round ${round}\n\n| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |\n|---|---|---|---|---|---|`);
  for (const r of rows.sort((a, b) => a.u.team - b.u.team)) {
    const first = S.log.find(e => ['move', 'dash'].includes(e.type) && e.u === r.u.i && e.t < 0.2);
    console.log(`| ${r.u.team ? 'enemy ' + r.u.name + ' ' : 'agrim\'s '}${name(r.home)} | ${r.e.team ? r.e.name + ' ' : ''}${name(r.on)} | ${r.list.map(name).sort().join(' or ')} | ${first ? name(first.to) : 'stays'} | ${r.list.length > 1 ? r.near === null ? 'no difference' : name(r.near) : ''} | ${r.wait.map(name).join(' or ')} |`);
  }
}
