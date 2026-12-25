// How long a cast takes, and how long after it the next attack leaves, recorded and in the sim. A cast empties the Mana bar.
//   node tools/cast_gaps.mjs read OUT.csv FOLDER=BARS [...]   reads it from the bars, given as in attack_gaps.mjs
//   node tools/cast_gaps.mjs                                  compares vod-fights/cast_gaps.csv with the sim
//   node tools/cast_gaps.mjs '{"attack_windup_by_champion":{"Mel":[0.4]}}'     and with the sim under that rule setting
// After a cast a bar can go up twice. Mana kept over from before the cast, and regeneration, come back when the cast ends ("ends"), and the first attack follows one
// wind-up later ("attack"). The two steps can be the same size, so a step only counts as the attack if the next one comes a whole attack after it. An earlier version
// took the first step for the attack, and made many casts look too long. The bars miss a first rise one pixel wide, so "ends" can be late by up to 0.15s (Lux, research 0002). test/cast_gaps.test.mjs reads the sim's own bars, where the answer is known.
// Tanks are left out, because hits fill their Mana too, and so are champions a team has two of.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js'; import { addExtras } from '../predictions/extras.mjs';

const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights'), WIDTH = 84; // the bar's width in pixels
const LAST = 14, LONGEST = 3.5, RUNS = 8; // seconds, seconds, runs. A longer gap means an attack was missed or the unit had nobody in reach
const name = u => `${u.name} (${'ab'[u.team]})`, middle = l => l.slice().sort((a, b) => a - b)[l.length >> 1];
const fight = (folder, round, rules = {}) => prepare(addExtras(JSON.parse(readFileSync(path.join(FIGHTS, folder, `${round}.json`))), folder, round), loadPatch('19.2b'), loadRules(), rules);

/** The casts in one bar's rows of [seconds, pixels filled]. `step` is one attack's Mana in pixels and `speed(t)` the Attack Speed. Times are from the first empty frame. */
export function readCasts(rows, step, speed) {
  const casts = [];
  for (let k = 1; k < rows.length; k++) {
    if (!(rows[k][1] < 3 && rows[k - 1][1] >= 20) || rows[k][0] - rows[k - 1][0] > 0.1) continue;
    const start = rows[k][0], steps = []; let ends = null;
    for (let j = k + 1; j < rows.length && rows[j][0] < start + LONGEST + 2; j++) {
      const from = rows[Math.max(k, j - 2)], [t, now] = rows[j], up = now - from[1]; if (t - rows[j - 1][0] > 0.1 || up < -10) break; // the bar was hidden, or it cast again
      if (ends == null && now >= 1.5) ends = up >= 1.5 && rows[j - 1][1] < 1.5 && (rows[j + 1]?.[1] ?? now) >= 3 ? t - start : -1; // -1: it crept up, so when it began can't be seen
      if (up > step * 0.7 && up < step * 1.6 && (!steps.length || t - start - steps.at(-1) > 0.15)) steps.push(t - start);
    }
    // The attack is the first step with another one a whole attack later. Other Mana can arrive between the two. If a second step soon after it fits better, the first was the cast ending
    const one = 1 / speed(start), miss = x => Math.min(...steps.filter(y => y > x).map(y => Math.abs(y - x - one))), fits = steps.filter(x => miss(x) < 0.17 * one);
    const attack = fits[1] - fits[0] < one / 2 && miss(fits[1]) < miss(fits[0]) ? fits[1] : fits[0]; if (attack == null || attack > LONGEST) continue;
    casts.push({ start, ends: ends > 0 && attack - ends > 0.08 ? ends : null, attack });
  }
  return casts;
}

function read(out, sources) {
  const lines = ['folder,round,unit,cast,ends,attack,attack_speed'];
  for (const s of sources) {
    const [folder, bars] = s.split('=');
    for (const dir of readdirSync(bars).sort()) {
      const round = dir.replace(/^n(\d)(\d)$/, '$1-$2'), file = path.join(bars, dir, 'bars.json'); if (!existsSync(file) || !existsSync(path.join(FIGHTS, folder, `${round}.json`))) continue;
      const S = build(fight(folder, round), 1), read = JSON.parse(readFileSync(file)).units, units = S.units.slice(), names = units.map(name), max = units.map(u => S.maxMana(u)), speeds = units.map(() => []);
      for (let t = 0; t < LAST + 4; t += 0.5) S.after(t + 0.01, () => units.forEach((u, i) => speeds[i].push(S.attackSpeed(u)))); // the sim's, checked against the time between attacks (attack_gaps.csv)
      S.run();
      units.forEach((u, i) => {
        const step = S.R.mana_per_attack[u.role] / max[i] * WIDTH, rows = read[names[i]]?.rows?.filter(r => r[11] === 'seen' && r[6] - r[5] < 3 && r[0] < LAST + 4).map(r => [r[0], (r[5] + r[6]) / 2]);
        if (!rows || u.role === 'Tank' || !(step >= 5) || names.filter(n => n === names[i]).length > 1) return;
        const speed = t => speeds[i][Math.min(speeds[i].length - 1, Math.round((t + 1.5) * 2))];
        for (const c of readCasts(rows, step, speed)) if (c.start < LAST) lines.push([folder, round, names[i], c.start.toFixed(2), c.ends?.toFixed(2) ?? '', c.attack.toFixed(2), speed(c.start).toFixed(3)].join(','));
      });
    }
  }
  writeFileSync(out, lines.join('\n') + '\n'); console.log(`${lines.length - 1} casts`);
}

/** Every gap from a cast to the caster's next attack, by unit. */
function simulated(folder, round, rules) {
  const P = fight(folder, round, rules), gaps = {};
  for (let seed = 1; seed <= RUNS; seed++) {
    const S = build(P, seed, true), launch = S.launch, units = S.units.slice(), attacks = units.map(() => []);
    S.launch = function (u, t) { attacks[u.i]?.push(this.time); return launch.call(this, u, t); };
    S.run();
    for (const c of S.log) if (c.type === 'cast' && units[c.u] && c.t < LAST) { const t = attacks[c.u].find(t => t > c.t + 0.02); if (t && t - c.t < LONGEST) (gaps[name(units[c.u])] ??= []).push(t - c.t); }
  }
  return gaps;
}

function compare(trial) {
  const fights = {}, all = {};
  for (const l of readFileSync(path.join(FIGHTS, 'cast_gaps.csv'), 'utf8').trim().split('\n').slice(1)) { const [folder, round, unit, , , gap] = l.split(','); ((fights[`${folder} ${round}`] ??= {})[unit] ??= []).push(+gap); }
  for (const [key, units] of Object.entries(fights)) {
    const now = simulated(...key.split(' '), {}), tried = trial ? simulated(...key.split(' '), trial) : now;
    for (const [u, l] of Object.entries(units)) if (now[u] && tried[u]) for (const g of l) (all[u.slice(0, -4)] ??= []).push([g, middle(now[u]), middle(tried[u])]);
  }
  const n2 = x => x.toFixed(2), off = (l, i) => middle(l.map(x => x[i] - x[0]));
  console.log(`| Champion | Casts | Recorded | Sim |${trial ? ' Sim, trial |' : ''} Too late by |\n|---|---|---|---|---|${trial ? '---|' : ''}`);
  for (const [n, l] of Object.entries(all).sort()) if (l.length >= 3) console.log(`| ${n} | ${l.length} | ${n2(middle(l.map(x => x[0])))} | ${n2(middle(l.map(x => x[1])))} |${trial ? ` ${n2(middle(l.map(x => x[2])))} |` : ''} ${n2(off(l, 1))}${trial ? `, trial ${n2(off(l, 2))}` : ''} |`);
  const often = Object.values(all).filter(l => l.length >= 5);
  for (const i of trial ? [1, 2] : [1]) console.log(`${i === 1 ? '\nNow' : 'Trial'}: of ${often.length} champions with 5 casts or more, ${often.filter(l => off(l, i) >= 0.095).length} attack at least 0.1s too late after a cast, ${often.filter(l => off(l, i) <= -0.095).length} at least 0.1s too early.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [what, out, ...sources] = process.argv.slice(2);
  if (what === 'read') read(out, sources); else compare(what && JSON.parse(what));
}
