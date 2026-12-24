// How sure should the odds be? Plays every scored fight of the last four recordings with different spreads in unit strength
// (varyStrength in src/setup.js) and compares the odds with who really won.
//   node tools/spread.mjs ['{"unit":0.2}' ...]     RUNS=200
// "Log" is the usual score for odds: 0 is perfect, 0.69 is a coin flip every time, and being sure and wrong costs most. Lower is better.
import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { promisify } from 'node:util';

const RUNS = +(process.env.RUNS ?? 200), run = promisify(execFile), root = new URL('../', import.meta.url);
const SIDE = { '4-2': 'A', '6-1': 'B', '6-5': 'B' }; // the third recording's True Damage opponent, as in predictions/score.py
const spreads = process.argv.slice(2).map(s => JSON.parse(s)); if (!spreads.length) spreads.push({ unit: 0 }, { unit: 0.1 }, { unit: 0.2 }, { unit: 0.3 });
const fights = ['blind_2026-12-23b', 'blind_2026-12-23c', 'blind_2026-12-23d', 'blind_2026-12-24'].flatMap(folder =>
  [...readFileSync(new URL(`../vod-fights/${folder}/RESULTS.md`, root), 'utf8').matchAll(/^## (\d-\d), ([ab]) wins/gm)].map(m => ({ folder, round: m[1], winner: m[2] })));

for (const spread of spreads) {
  const todo = [...fights], done = [];
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let f; (f = todo.shift());) {
      const env = { ...process.env, RUNS, BRIEF: '1', SPREAD: JSON.stringify(spread) }, side = f.folder.endsWith('b') && SIDE[f.round];
      const { stdout } = await run('node', ['predictions/predict.mjs', f.round, side || 'none', f.folder], { cwd: root, env }), a = (+stdout * RUNS + 0.5) / (RUNS + 1); // never quite 0 or 1
      done.push({ ...f, a, p: f.winner === 'a' ? a : 1 - a });
    }
  }));
  const mean = (l, fn) => l.reduce((t, x) => t + fn(x), 0) / l.length, log = l => mean(l, x => -Math.log(x.p)).toFixed(3);
  const bands = [[.5, .7], [.7, .9], [.9, 1.01]].map(([lo, hi]) => { const l = done.filter(x => Math.max(x.p, 1 - x.p) >= lo && Math.max(x.p, 1 - x.p) < hi); return `given ${100 * lo} to ${Math.min(100, Math.round(100 * hi))}%: right ${l.filter(x => x.p > .5).length} of ${l.length}`; });
  console.log(`${JSON.stringify(spread)}  right ${done.filter(x => x.p > .5).length} of ${done.length}, log ${log(done)} (${[...new Set(fights.map(f => f.folder))].map(k => log(done.filter(x => x.folder === k))).join(', ')}), squared ${mean(done, x => (1 - x.p) ** 2).toFixed(3)}. ${bands.join(', ')}. 3-6 of the third: a ${(100 * done.find(x => x.round === '3-6' && x.folder.endsWith('b')).a).toFixed(0)}%`);
}
