// Do units decide one after another, or all at once? Measures when each unit sets off on its first step.
//   node tools/setting_off.mjs [FOLDER ...]      (folders in vod-fights/ with routes_first_5s.csv; default: all five)
// A unit's start is worked back from its distance walked and its Move Speed, and compared with the usual start in that fight.
// "Kept its plan" means its first step is on a shortest way to its target over the board as it stood before anyone moved.
// If units decided one after another in one go, a unit stepping into a hex someone just left would set off with everyone else.
import { existsSync, readFileSync } from 'node:fs';
import { DIST, NEIGHBOURS, X, Y } from '../src/hex.js';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';

const LATE = 0.03, folders = process.argv.length > 2 ? process.argv.slice(2) : ['blind_2026-12-23', 'blind_2026-12-23b', 'blind_2026-12-23c', 'blind_2026-12-23d', 'blind_2026-12-24'];
const root = new URL('../../vod-fights/', import.meta.url), patch = loadPatch('19.2b'), rules = loadRules(), UP = 4 * Math.sqrt(3) / 2;
const label = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`, median = l => l.toSorted((a, b) => a - b)[l.length >> 1];
const groups = {};

function firstSteps(S, seen) {
  const home = new Set(S.units.map(u => u.hex)), found = [];
  for (const u of S.units) {
    const rows = seen[label(u)]; if (!rows || rows[0][0] > 0.15 || S.units.filter(v => label(v) === label(u)).length > 1) continue;
    const to = rows.filter(([t]) => t <= 1.2).map(([, x, y]) => X.findIndex((_, h) => Math.hypot(X[h] - x, Y[h] - y) < 0.3)).find(h => h >= 0 && h !== u.hex); if (to === undefined) continue;
    S.chooseTarget(u); const e = u.target; u.target = u.prevTarget = null; if (!e || S.inRange(u, e)) continue;
    const goals = S.hexesInReach(u, e), back = S._back(u, goals, false), free = NEIGHBOURS[u.hex].filter(n => S.grid[n] === -1 && back[n] >= 0), steps = Math.min(...free.map(n => back[n]));
    const direct = Math.min(...goals.map(h => DIST[u.hex][h])), speed = (S._speed + u.s.moveSpeed) / S.R.hex_size, walked = [];
    for (const [t, x, y] of rows) { const d = Math.hypot(x - X[u.hex], y - Y[u.hex]); if (d >= 0.9) break; if (d > 0.12) walked.push(t - d / speed); }
    if (walked.length) found.push({ start: median(walked), kept: free.some(n => back[n] === steps && n === to), left: home.has(to), detour: steps + 1 > direct });
  }
  return found;
}

for (const folder of folders) {
  const seen = {};
  for (const line of readFileSync(new URL(`${folder}/routes_first_5s.csv`, root), 'utf8').trim().split(/\r?\n/).slice(1)) {
    const [round, t, unit, x, up, , , how, , fit] = line.split(',');
    if (how === 'seen' && fit !== '' && +fit <= 0.12) ((seen[round] ??= {})[unit] ??= []).push([+t, +x, UP - up]);
  }
  for (const round in seen) {
    const file = new URL(`${folder}/${round}.json`, root); if (!existsSync(file)) continue;
    const S = build(prepare(JSON.parse(readFileSync(file)), patch, rules), 1), order = S.turnOrder.bind(S); let list = [];
    S.turnOrder = () => { order(); list = firstSteps(S, seen[round]); S.over = { winner: -1 }; return []; }; S.run(); // only the board at the start is needed
    const usual = list.filter(m => m.kept).map(m => m.start); if (list.length < 4 || !usual.length) continue;
    for (const m of list) for (const k of [m.kept ? 'kept its plan' : m.left ? 'changed: into a hex someone just left' : 'changed: another way', ...(m.kept && m.detour ? ['  of those, had to go round someone'] : [])]) (groups[k] ??= []).push(m.start - median(usual));
  }
}
for (const k of Object.keys(groups).sort().reverse()) console.log(`${k}: ${groups[k].length} units, usually ${median(groups[k]).toFixed(2)}s after the rest, ${groups[k].filter(d => d >= LATE).length} of them ${LATE}s or more`);
