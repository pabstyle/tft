// Who gets a hex that two units both need for their first step?
//   node tools/contested.mjs [-v] [FOLDER ...]      (default: the last four recordings)
// Goes through the recorded paths of the last four recordings. A case counts when the loser had only one shortest first step towards
// its target, the hex was empty, and the recording shows another unit taking it. -v lists every case.
// Compares the sim's order (rows nearest the middle, then right to left on the own screen) with a player's claim: Fighters and Assassins first, then higher Attack Speed
// (reddit.com/r/CompetitiveTFT/comments/1w6lliu, from Set 18).
import { readFileSync } from 'node:fs';
import { X, Y, NEIGHBOURS } from '../src/hex.js';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';

const root = new URL('../../vod-fights/', import.meta.url), patch = loadPatch('19.2b'), rules = loadRules(), MIDDLE = (Y[0] + Y[55]) / 2, cases = [];
const hexAt = (x, up) => X.findIndex((_, h) => Math.hypot(X[h] - x, Y[h] - (4 * Math.sqrt(3) / 2 - up)) < 0.3);
const label = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`;

function readPaths(folder) {
  const rounds = {};
  for (const line of readFileSync(new URL(`${folder}/routes_first_5s.csv`, root), 'utf8').trim().split(/\r?\n/).slice(1)) {
    const [round, time, unit, x, up, , , how, , fit] = line.split(',');
    if (how === 'seen' && fit !== '' && +fit <= 0.12) ((rounds[round] ??= {})[unit] ??= []).push([+time, +x, +up]);
  }
  return rounds;
}
const named = process.argv.slice(2).filter(a => a !== '-v');
for (const folder of named.length ? named : ['blind_2026-12-23b', 'blind_2026-12-23c', 'blind_2026-12-23d', 'blind_2026-12-24']) for (const [round, paths] of Object.entries(readPaths(folder))) {
  const S = build(prepare(JSON.parse(readFileSync(new URL(`${folder}/${round}.json`, root))), patch, rules), 1), turnOrder = S.turnOrder.bind(S); let units;
  S.turnOrder = () => { // the board as it stands just before anyone moves
    const order = turnOrder(); units = S.units.map(u => {
      S.chooseTarget(u); const e = u.target, info = { u, hex: u.hex, speed: S.attackSpeed(u), first: u.role === 'Fighter' || u.role === 'Assassin' ? 1 : 0, ways: [] }; u.target = null;
      if (e && !S.inRange(u, e)) { const D = S._back(u, S.hexesInReach(u, e), false), free = NEIGHBOURS[u.hex].filter(n => S.grid[n] === -1 && D[n] >= 0), least = Math.min(...free.map(n => D[n])); info.ways = free.filter(n => D[n] === least); }
      return info;
    });
    return order;
  };
  S.run();
  for (const k of units) {
    const path = paths[label(k.u)]; if (!path || path[0][0] > 0.15 || units.filter(o => label(o.u) === label(k.u)).length > 1) continue; // two of the same champion can't be told apart
    k.went = path.filter(p => p[0] <= 1.2).map(p => hexAt(p[1], p[2])).find(h => h >= 0 && h !== k.hex) ?? -1;
  }
  for (const loser of units) if (loser.ways.length === 1 && loser.went !== undefined && loser.went !== loser.ways[0])
    for (const winner of units) if (winner !== loser && winner.ways.length && winner.went === loser.ways[0]) cases.push({ where: `${folder.slice(6)} ${round}`, winner, loser });
}
const off = k => Math.abs(Y[k.hex] - MIDDLE), row = c => { const d = off(c.loser) - off(c.winner); return Math.abs(d) > 0.3 ? d : 0; }, right = c => (c.winner.u.team ? -1 : 1) * (X[c.winner.hex] - X[c.loser.hex]); // on the winner's own screen
const role = c => c.winner.first - c.loser.first, speed = c => c.winner.speed - c.loser.speed;
const same = cases.filter(c => !row(c) && c.winner.u.team === c.loser.u.team);
for (const [name, list] of [['All cases', cases], ['Teammates in the same row, as in the claim', same]]) {
  console.log(`${name}: ${list.length}`);
  for (const [rule, f] of [['row nearest the middle', row], ['further right on their own screen', right], ['Fighters and Assassins', role], ['higher Attack Speed', speed], ['Fighters and Assassins, then higher Attack Speed', c => role(c) || speed(c)]]) {
    const s = list.map(f); console.log(`  ${rule}: right ${s.filter(x => x > 1e-6).length}, wrong ${s.filter(x => x < -1e-6).length}, no say ${s.filter(x => Math.abs(x) <= 1e-6).length}`);
  }
}
if (process.argv.includes('-v')) for (const c of cases) console.log(`${c.where}: ${label(c.winner.u)} ${c.winner.u.role} ${c.winner.speed.toFixed(2)} beat ${label(c.loser.u)} ${c.loser.u.role} ${c.loser.speed.toFixed(2)}${row(c) ? ', nearer the middle' : right(c) > 0 ? ', further right' : ', further left'}`);
