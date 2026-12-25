// The time from a cast to the next attack, recorded and in the sim. A cast empties the Mana bar and the next attack fills it by one step.
//   node tools/cast_gaps.mjs read OUT.csv FOLDER=BARS [...]   reads it from the bars, given as in attack_gaps.mjs
//   node tools/cast_gaps.mjs                                  compares vod-fights/cast_gaps.csv with the sim, with and without each champion's own wind-up
// The gap is the cast's length plus the next attack's wind-up. It says when the two together are wrong, not which one is.
// Tanks are left out, because hits fill their Mana too, and so are champions a team has two of.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js'; import { addExtras } from '../predictions/extras.mjs';

const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights'), WIDTH = 84; // the bar's width in pixels
const LAST = 14, LONGEST = 3.5, RUNS = 8; // seconds, seconds, runs. A longer gap means an attack was missed or the unit had nobody in reach
const name = u => `${u.name} (${'ab'[u.team]})`, middle = l => l.slice().sort((a, b) => a - b)[l.length >> 1];
const fight = (folder, round, rules = {}) => prepare(addExtras(JSON.parse(readFileSync(path.join(FIGHTS, folder, `${round}.json`))), folder, round), loadPatch('19.2b'), loadRules(), rules);

function read(out, sources) {
  const lines = ['folder,round,unit,cast,gap'];
  for (const s of sources) {
    const [folder, bars] = s.split('=');
    for (const dir of readdirSync(bars).sort()) {
      const round = dir.replace(/^n(\d)(\d)$/, '$1-$2'), file = path.join(bars, dir, 'bars.json'); if (!existsSync(file) || !existsSync(path.join(FIGHTS, folder, `${round}.json`))) continue;
      const S = build(fight(folder, round), 1), units = JSON.parse(readFileSync(file)).units, names = S.units.map(name);
      for (const u of S.units) {
        const step = S.R.mana_per_attack[u.role] / S.maxMana(u) * WIDTH, rows = units[name(u)]?.rows?.filter(r => r[11] === 'seen' && r[6] - r[5] < 3 && r[0] < LAST);
        if (!rows || u.role === 'Tank' || !(step >= 6) || names.filter(n => n === name(u)).length > 1) continue;
        let cast = null;
        for (let i = 3; i < rows.length; i++) {
          const a = rows[i - 3], b = rows[i], up = (b[5] + b[6] - a[5] - a[6]) / 2; if (b[0] - a[0] > 0.16) { cast = null; continue; }
          if (up < -25) cast = b[0];
          else if (cast != null && b[0] - cast > 0.15 && up > step * 0.75 && up < step * 1.45) { if (b[0] - cast < LONGEST) lines.push([folder, round, name(u), cast.toFixed(2), (b[0] - cast).toFixed(2)].join(',')); cast = null; }
        }
      }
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

function compare() {
  const fights = {}, all = {};
  for (const l of readFileSync(path.join(FIGHTS, 'cast_gaps.csv'), 'utf8').trim().split('\n').slice(1)) { const [folder, round, unit, , gap] = l.split(','); ((fights[`${folder} ${round}`] ??= {})[unit] ??= []).push(+gap); }
  for (const [key, units] of Object.entries(fights)) {
    const same = simulated(...key.split(' '), { attack_windup_by_champion: {} }), own = simulated(...key.split(' '), {});
    for (const [u, l] of Object.entries(units)) if (same[u] && own[u]) for (const g of l) (all[u.slice(0, -4)] ??= []).push([g, middle(same[u]), middle(own[u])]);
  }
  const has = fight(...Object.keys(fights)[0].split(' ')).rules.values.attack_windup_by_champion, n2 = x => x.toFixed(2);
  console.log('| Champion | Casts | Recorded | Sim, 27% | Sim, own wind-up |\n|---|---|---|---|---|');
  for (const [n, l] of Object.entries(all).sort()) if (l.length >= 3) console.log(`| ${n} | ${l.length} | ${n2(middle(l.map(x => x[0])))} | ${n2(middle(l.map(x => x[1])))} | ${has[n] ? n2(middle(l.map(x => x[2]))) : ''} |`);
  const off = (l, i) => middle(l.map(x => x[i] - x[0])), often = Object.entries(all).filter(([, l]) => l.length >= 5);
  const with27 = often.map(([n, l]) => [n, off(l, 1)]);
  console.log(`\nOf ${often.length} champions with 5 casts or more, at 27%: ${with27.filter(x => x[1] >= 0.095).length} attack at least 0.1s too late after a cast, ${with27.filter(x => x[1] <= -0.095).length} at least 0.1s too early.`);
  const mine = often.filter(([n]) => has[n]), closer = mine.filter(([, l]) => Math.abs(off(l, 2)) < Math.abs(off(l, 1)) - 0.02), further = mine.filter(([, l]) => Math.abs(off(l, 2)) > Math.abs(off(l, 1)) + 0.02);
  console.log(`Own wind-ups: closer for ${closer.map(x => x[0]).join(', ') || 'none'}; further off for ${further.map(x => x[0]).join(', ') || 'none'}.`);
}

const [what, out, ...sources] = process.argv.slice(2);
if (what === 'read') read(out, sources); else compare();
