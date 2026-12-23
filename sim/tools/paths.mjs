// Compares where units walk in the first seconds with the paths read from a recording.
//   node tools/paths.mjs [folder in vod-fights ...] [-v]     RUNS=30 ROUNDS=2-2,2-3 RULES='{"move_order":"random"}'
// Prints how often the sim has a unit within half a hex of its real place at 0.4s (its first step), 1.0s and 2.5s, and how far off it is on average.
// The real places come from vod-fights/reader/routes.py.
// -v lists the units that are most often in the wrong place at 1.0s.
import { readFileSync } from 'node:fs';
import { prepare, build } from '../src/setup.js';
import { loadPatch, loadRules } from '../src/load.js';

const args = process.argv.slice(2), verbose = args.includes('-v'), folders = args.filter(a => a !== '-v');
if (!folders.length) folders.push('blind_2026-12-23b', 'blind_2026-12-23c');
const RUNS = +(process.env.RUNS ?? 30), rules = JSON.parse(process.env.RULES ?? '{}'), ZERO = 0.1; // the sim starts this much before the recording's clock
const root = new URL('../../vod-fights/', import.meta.url), label = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`;

function readPaths(folder) {
  const [head, ...lines] = readFileSync(new URL(`${folder}/routes_first_5s.csv`, root), 'utf8').trim().split(/\r?\n/), names = head.split(','), rounds = {};
  for (const line of lines) {
    const c = Object.fromEntries(line.split(',').map((v, i) => [names[i], v]));
    if (c.how !== 'seen' || c.fit > 0.12) continue; // a path that doesn't fit the grid was misread
    ((rounds[c.round] ??= {})[c.unit] ??= []).push([+c.time, +c.hx, 4 * Math.sqrt(3) / 2 - c.hy]);
  }
  return rounds;
}

const misses = [];
for (const folder of folders) {
  const total = {};
  for (const [round, real] of Object.entries(readPaths(folder))) {
    if (process.env.ROUNDS && !process.env.ROUNDS.split(',').includes(round)) continue;
    const P = prepare(JSON.parse(readFileSync(new URL(`${folder}/${round}.json`, root))), loadPatch('19.2b'), loadRules(), rules), wrong = {};
    for (let seed = 1; seed <= RUNS; seed++) {
      const S = build(P, seed, true); S.run();
      for (const at of [0.4, 1, 2.5]) {
        const frame = S.frames.find(f => f[0] >= at + ZERO - 0.001); if (!frame) continue;
        S.units.forEach((u, i) => {
          const name = label(u), here = real[name]?.find(p => Math.abs(p[0] - at) < 0.051);
          if (!here || !frame[1][i] || S.units.filter(x => label(x) === name).length > 1) return; // two of the same champion can't be told apart
          const off = Math.hypot(frame[1][i][0] - here[1], frame[1][i][1] - here[2]), t = total[at] ??= [0, 0, 0];
          t[0]++; t[1] += off < 0.5; t[2] += off;
          if (at === 1 && off >= 0.5) wrong[name] = (wrong[name] ?? 0) + 1 / RUNS;
        });
      }
    }
    for (const [name, share] of Object.entries(wrong)) misses.push([share, `${folder.slice(-1)} ${round} ${name}`]);
  }
  console.log(folder, Object.entries(total).map(([at, t]) => `${(+at).toFixed(1)}s: ${(100 * t[1] / t[0]).toFixed(1)}% within half a hex, ${(t[2] / t[0]).toFixed(2)} hexes off on average`).join('; '));
}
if (verbose) for (const [share, name] of misses.sort((a, b) => b[0] - a[0])) if (share >= 0.5) console.log(`${(100 * share).toFixed(0)}%`, name);
