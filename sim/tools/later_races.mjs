// Who gets a hex that two walking units both need, after their first step?
//   node tools/later_races.mjs [-v] [FOLDER ...]      (folders in vod-fights/ with routes_first_5s.csv; default: the last four recordings)
// A case counts when both units reach the end of a step within 0.15s of each other, the winner walks on to a free hex next to both, and that
// hex was the loser's only shortest way to its target (picked again on the real board) with no enemy in its reach. -v lists every case.
// tools/contested.mjs does the same for the first step, where the unit further right usually wins.
import { readFileSync, readdirSync } from 'node:fs';
import { DIST, NEIGHBOURS, X, Y } from '../src/hex.js';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';

const args = process.argv.slice(2), verbose = args.includes('-v'), named = args.filter(a => a !== '-v');
const folders = named.length ? named : ['blind_2026-12-23b', 'blind_2026-12-23c', 'blind_2026-12-23d', 'blind_2026-12-24'];
const root = new URL('../../vod-fights/', import.meta.url), patch = loadPatch('19.2b'), rules = loadRules(), MIDDLE = (Y[0] + Y[55]) / 2, UP = 4 * Math.sqrt(3) / 2;
const label = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`, fromMiddle = h => Math.abs(Y[h] - MIDDLE);
const hexAt = (x, up) => { let best = -1, far = 0.3; for (let h = 0; h < 56; h++) { const d = Math.hypot(X[h] - x, Y[h] - (UP - up)); if (d < far) { far = d; best = h; } } return best; };
const cases = [];

/** Round -> unit -> [time, hex] for every hex it passes. */
function readSteps(folder) {
  const rounds = {};
  for (const line of readFileSync(new URL(`${folder}/routes_first_5s.csv`, root), 'utf8').trim().split(/\r?\n/).slice(1)) {
    const [round, time, unit, x, up, , , how, , fit] = line.split(',');
    if (how === 'seen' && (fit === '' || +fit <= 0.12)) ((rounds[round] ??= {})[unit] ??= []).push([+time, hexAt(+x, +up)]);
  }
  return rounds;
}

function races(folder, round, seen, S) {
  const home = new Map(S.units.map(u => [u, u.hex])), steps = new Map();
  for (const u of S.units) {
    const rows = seen[label(u)]; if (!(rows?.length > 5) || rows[0][0] >= 0.15 || S.units.filter(v => label(v) === label(u)).length > 1) continue;
    const s = [[0, u.hex]]; for (const [t, h] of rows) if (h >= 0 && h !== s.at(-1)[1]) s.push([t, h]); steps.set(u, s);
  }
  const holds = (u, t) => steps.get(u)?.findLast(([at]) => at <= t + 0.3)?.[1] ?? home.get(u); // a walking unit holds the hex it walks to
  for (const [winner, w] of steps) for (let k = 2; k < w.length; k++) {
    const [t, from] = w[k - 1], hex = w[k][1]; if (t > 3 || DIST[from][hex] !== 1) continue;
    for (const [loser, l] of steps) {
      const j = l.findIndex(([at], i) => i > 0 && Math.abs(at - t) <= 0.15); if (loser === winner || j < 1 || DIST[l[j][1]][hex] !== 1 || l[j + 1]?.[1] === hex) continue;
      S.grid.fill(-1); for (const u of S.units) { u.hex = u === loser ? l[j][1] : u === winner ? from : holds(u, t); u.x = X[u.hex]; u.y = Y[u.hex]; S.grid[u.hex] = u.i; }
      S.grid[from] = winner.i; S.grid[loser.hex] = loser.i; loser.target = loser.prevTarget = null;
      if (S.units.some(e => e.team !== loser.team && S.inRange(loser, e))) continue;
      S.chooseTarget(loser); if (!loser.target) continue;
      const back = S._back(loser, S.hexesInReach(loser, loser.target), false), free = NEIGHBOURS[loser.hex].filter(n => S.grid[n] === -1 && back[n] >= 0), ways = free.filter(n => back[n] === Math.min(...free.map(m => back[m])));
      if (ways.length === 1 && ways[0] === hex) cases.push({ folder, round, winner: label(winner), loser: label(loser), row: fromMiddle(loser.hex) - fromMiddle(from), left: X[loser.hex] - X[from] });
    }
  }
}

for (const folder of folders) {
  const seen = readSteps(folder), boards = new Set(readdirSync(new URL(folder, root)));
  for (const round in seen) if (boards.has(`${round}.json`)) {
    const S = build(prepare(JSON.parse(readFileSync(new URL(`${folder}/${round}.json`, root))), patch, rules), 1), order = S.turnOrder.bind(S);
    S.turnOrder = () => { order(); races(folder, round, seen[round], S); S.over = { winner: -1 }; return []; }; S.run(); // only the board at the start is needed
  }
}
if (verbose) for (const c of cases) console.log(`${c.folder} ${c.round}: ${c.winner} beat ${c.loser}, ${Math.abs(c.row) < 0.1 ? 'same row' : c.row > 0 ? 'nearer the middle' : 'further from the middle'}, further ${c.left > 0.1 ? 'left' : c.left < -0.1 ? 'right' : 'neither'}`);
const count = (name, list) => console.log(`${name}: ${list.length} cases, the unit further left won ${list.filter(c => c.left > 0.1).length}, further right ${list.filter(c => c.left < -0.1).length}; nearer the middle won ${list.filter(c => c.row > 0.1).length}, further from it ${list.filter(c => c.row < -0.1).length}`);
count('All', cases); count('Same row', cases.filter(c => Math.abs(c.row) < 0.1));
