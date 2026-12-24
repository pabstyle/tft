// How fast does a unit react when the board changes? Two measurements over the recorded first 5 seconds.
//   node tools/reaction.mjs [-v] [FOLDER ...]      (folders in vod-fights/ with routes_first_5s.csv; default: all five normal recordings)
// 1. Walking units: each later step is compared with the shortest ways on the board as it stood 0 to 0.5s before the step began.
//    If units react late, the older board explains more steps. Only steps where the age of the board matters are counted.
// 2. Standing units: the time from the moment the last enemy in reach walks off or dies until the unit sets off.
import { existsSync, readFileSync } from 'node:fs';
import { DIST, NEIGHBOURS, X, Y } from '../src/hex.js';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';

const args = process.argv.slice(2), verbose = args.includes('-v'), named = args.filter(a => a !== '-v');
const folders = named.length ? named : ['blind_2026-12-23', 'blind_2026-12-23b', 'blind_2026-12-23c', 'blind_2026-12-23d', 'blind_2026-12-24'];
const root = new URL('../../vod-fights/', import.meta.url), patch = loadPatch('19.2b'), rules = loadRules(), UP = 4 * Math.sqrt(3) / 2;
const AGES = [-0.1, 0, 0.03, 0.07, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5], steps = [], delays = [];
const label = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`, median = l => l.toSorted((a, b) => a - b)[l.length >> 1];
const hexAt = (x, y, near) => { let best = -1; for (let h = 0; h < 56; h++) { const d = Math.hypot(X[h] - x, Y[h] - y); if (d < near) { near = d; best = h; } } return best; };

/** The steps a unit took: from, to, when it set off and when it arrived. Null where the path has a jump or a gap. */
function stepsOf(home, rows, speed) {
  const out = [], stops = [[home, 0]];
  rows.forEach(([, x, y], i) => { const h = hexAt(x, y, 0.3); if (h >= 0 && h !== stops.at(-1)[0]) stops.push([h, i]); });
  for (let k = 1; k < stops.length; k++) {
    const [a, i] = stops[k - 1], [b, j] = stops[k]; if (DIST[a][b] !== 1) return out;
    const starts = rows.slice(i, j + 1).map(([t, x, y]) => [Math.hypot(x - X[a], y - Y[a]), t]).filter(([d]) => d > 0.12 && d < 0.9).map(([d, t]) => t - d / speed);
    if (!starts.length) return out;
    const start = Math.max(0, median(starts)); out.push({ from: a, to: b, start, end: start + 1 / speed });
  }
  return out;
}
/** When units died, from the folder's RESULTS.md. */
function deaths(folder) {
  const out = {}; let round, f = new URL(`${folder}/RESULTS.md`, root); if (!existsSync(f)) return out;
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    round = line.match(/^## (\d-\d+)/)?.[1] ?? round; const m = line.match(/^\| ([ab]) (.+?) \| ([\d.]+)/);
    if (m) (out[round] ??= {})[`${m[2].replace('Infernal ', '')} (${m[1]})`] = +m[3];
  }
  return out;
}

function measure(where, seen, S, died) {
  const home = new Map(S.units.map(u => [u, u.hex])), walk = new Map(), once = u => S.units.filter(v => label(v) === label(u)).length === 1;
  for (const u of S.units) { const rows = seen[label(u)]; if (once(u) && rows?.length > 5 && rows[0][0] < 0.15) walk.set(u, stepsOf(u.hex, rows, (S._speed + u.s.moveSpeed) / S.R.hex_size)); }
  const holds = (u, t) => walk.get(u)?.findLast(s => s.start <= t + 1e-6)?.to ?? home.get(u); // a walking unit holds the hex it walks to
  const lives = (u, t) => !(died[label(u)] <= t);
  const reach = (u, a, e, t) => { u.hex = a; e.hex = holds(e, t); for (const k of [u, e]) { k.x = X[k.hex]; k.y = Y[k.hex]; } return S.inRange(u, e); };
  const ways = (u, a, b, t) => {
    S.grid.fill(-1); const gone = [];
    for (const q of S.units) { q.hex = q === u ? a : holds(q, t); q.x = X[q.hex]; q.y = Y[q.hex]; if (lives(q, t)) { if (q.hex !== b || q.team !== u.team) S.grid[q.hex] = q.i; } else { gone.push(q); q.dead = true; } }
    S.grid[a] = u.i; u.target = u.prevTarget = null; S.chooseTarget(u); const e = u.target; for (const q of gone) q.dead = false;
    if (!e || S.inRange(u, e)) return null;
    const back = S._back(u, S.hexesInReach(u, e), false), free = NEIGHBOURS[a].filter(n => S.grid[n] === -1 && back[n] >= 0), least = Math.min(...free.map(n => back[n])); return free.filter(n => back[n] === least);
  };
  for (const [u, list] of walk) list.forEach((s, k) => {
    const came = k ? list[k - 1].end : 0;
    if (k && s.start - came < 0.12) steps.push(AGES.map(age => ways(u, s.from, s.to, s.start - age)?.includes(s.to) ?? false));
    if (s.start - came < 0.12) return;
    const foes = S.units.filter(e => e.team !== u.team), near = t => foes.filter(e => lives(e, t) && reach(u, s.from, e, t));
    if (near(s.start - 0.01).length) return;
    const lost = Math.max(...foes.flatMap(e => [...(walk.get(e) ?? []).map(w => w.start), died[label(e)] ?? 99]).filter(t => t > came && t < s.start && near(t - 0.01).length && !near(t + 0.001).length));
    if (lost > 0) { const dead = foes.some(e => died[label(e)] === lost); delays.push({ d: s.start - lost, dead }); if (verbose) console.log(`${where} ${label(u)}: ${dead ? 'last enemy in reach died' : 'last enemy in reach left'} at ${lost.toFixed(2)}, set off at ${s.start.toFixed(2)}`); }
  });
}

for (const folder of folders) {
  const seen = {}, died = deaths(folder);
  for (const line of readFileSync(new URL(`${folder}/routes_first_5s.csv`, root), 'utf8').trim().split(/\r?\n/).slice(1)) {
    const [round, t, unit, x, up, , , how, , fit] = line.split(','); if (how === 'seen' && (fit === '' || +fit <= 0.12)) ((seen[round] ??= {})[unit] ??= []).push([+t, +x, UP - up]);
  }
  for (const round in seen) {
    const file = new URL(`${folder}/${round}.json`, root); if (!existsSync(file)) continue;
    const S = build(prepare(JSON.parse(readFileSync(file)), patch, rules), 1), order = S.turnOrder.bind(S);
    S.turnOrder = () => { order(); measure(`${folder} ${round}`, seen[round], S, died[round] ?? {}); S.over = { winner: -1 }; return []; }; S.run(); // only the board at the start is needed
  }
}
const telling = steps.filter(s => s.some(x => x !== s[0]));
console.log(`Later steps: ${steps.length}. Right when the board is this many seconds old:`);
AGES.forEach((age, i) => console.log(`  ${age.toFixed(2)}: ${steps.filter(s => s[i]).length} of ${steps.length}, of the ${telling.length} where it matters ${telling.filter(s => s[i]).length}`));
for (const [name, l] of [['left', delays.filter(d => !d.dead)], ['died', delays.filter(d => d.dead)]]) if (l.length) console.log(`Standing units whose last enemy in reach ${name}: ${l.length}, set off ${median(l.map(d => d.d)).toFixed(2)}s later (middle value). All: ${l.map(d => d.d.toFixed(2)).sort().join(' ')}`);
