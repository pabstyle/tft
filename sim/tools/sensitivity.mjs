// Which guessed rules matter? Changes one at a time and reports how far results move.
//   node tools/sensitivity.mjs [--runs 400] [fight.json ...]
import fs from 'node:fs'; import os from 'node:os'; import { Worker, isMainThread, parentPort } from 'node:worker_threads'; import { fileURLToPath } from 'node:url'; import path from 'node:path'; import { loadFight, ROOT } from '../src/load.js'; import { runMany, summarise } from '../src/batch.js';
const a = process.argv.slice(2), i = a.indexOf('--runs'), runs = i < 0 ? 400 : +a.splice(i, 2)[1];
const fights = a.length ? a : fs.readdirSync(path.join(ROOT, 'fights', 'close')).filter(f => f.endsWith('.json')).map(f => path.join(ROOT, 'fights', 'close', f));
const TRY = { tick_rate: [20, 60], hex_size: [180, 240], move_speed_bonus_fighter_assassin: [50, 200], leave_hex_when_moving: [false], target_leash: [0, 0.5], attack_windup: [0.2, 0.5], attack_windup_tank: [0.25, 0.6], projectile_speed: [6, 20], mana_lock: [0.5, 1.5], tank_mana_cap: [30, 100], cast_time: [0.25, 1], stun_interrupts_cast: [false], ability_crit_roll: ['per_cast'], durability_stacking: ['add'], fighter_attack_speed_by_stage: [[.05, .05, .05, .05, .1, .2, .3], [.05, .1, .2, .25, .3, .3, .3]], retarget_after_cc: [true] };
const go = o => fights.map(f => { const P = loadFight(f, { overrides: o }), s = summarise(P, runMany(P, { runs })); return { a: s.win_share.a, sec: s.seconds.typical }; });
if (!isMainThread) { parentPort.on('message', o => parentPort.postMessage(go(o))); } else {
const jobs = [[null, null], ...Object.entries(TRY).flatMap(([k, vs]) => vs.map(v => [k, v]))], done = [];
await Promise.all(Array.from({ length: Math.min(jobs.length, os.availableParallelism()) }, async () => {
  const w = new Worker(fileURLToPath(import.meta.url), { argv: process.argv.slice(2) }); 
  while (jobs.length) { const [k, v] = jobs.shift(); w.postMessage(k ? { [k]: v } : {}); done.push([k, v, await new Promise((ok, no) => { w.once('message', ok); w.once('error', no); })]); }
  await w.terminate();
}));
const base = done.find(d => !d[0])[2], mean = f => base.reduce((t, _, j) => t + f(j), 0) / base.length;
const rows = done.filter(d => d[0]).map(([k, v, r]) => { const d = j => Math.abs(r[j].a - base[j].a); return [k, JSON.stringify(v), Math.max(...base.map((_, j) => d(j))), mean(d), mean(j => r[j].sec - base[j].sec)]; });
console.log('base: ' + base.map((s, j) => `${path.basename(fights[j])} A wins ${Math.round(100 * s.a)}%`).join(', '));
for (const r of rows.sort((x, y) => y[3] - x[3])) console.log(`${r[0].padEnd(36)} ${r[1].padEnd(28)} win odds move ${(100 * r[3]).toFixed(0).padStart(3)} points on average (most ${(100 * r[2]).toFixed(0)}), length ${r[4] >= 0 ? '+' : ''}${r[4].toFixed(1)}s`);
console.log(`Moves of about ${(100 * 0.8 * Math.sqrt(0.5 / runs)).toFixed(0)} points on average are just noise at ${runs} runs.`);
}
