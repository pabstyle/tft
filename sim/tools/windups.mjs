// Reads wind-ups: the share of an attack that passes before it lands or fires.
//   node tools/windups.mjs [--all] [--role Fighter]
// The Mana of a unit's first attack arrives when that attack leaves (attack_gaps.csv). The sim says when the attack could start. So the recording's first attack,
// minus the sim's, is how far the sim's wind-up is off. That only holds if the sim got the unit to the same place at the same time, so a run counts only when the
// unit and the enemy it attacks were where the recording has them, every 0.1s until the attack left. Champions who start in reach pass that by standing still.
// A late first attack isn't always a wind-up. If a champion is late only when it stood still from the start, and on time when it walked up first, it is a delay
// at the start of the fight. The last lines split the readings that way.
// --all also lists each reading. Values are tested on each recording in turn, set from the others only.
import { readFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { readRecordings } from './mechanics.mjs';
import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js';
import { addExtras, LATE_ITEMS, TRUE_DAMAGE } from '../predictions/extras.mjs';

const args = process.argv.slice(2), role = args.includes('--role') ? args[args.indexOf('--role') + 1] : null;
const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights'), ZERO = 0.1, RUNS = 20, CLOSE = 0.3;
const middle = l => l.slice().sort((a, b) => a - b)[l.length >> 1], short = n => n.replace(/ \(.*/, '').replace('Infernal ', '');
const readings = {};
for (const { folder, round, real } of readRecordings()) {
  if (LATE_ITEMS?.[folder]?.[round] || !Object.keys(real.gaps).length) continue;
  const spec = addExtras(JSON.parse(readFileSync(path.join(FIGHTS, folder, `${round}.json`))), folder, round), side = TRUE_DAMAGE?.[folder]?.[round]; if (side) spec.b.options = { ...(spec.b.options ?? {}), trueDamageSide: side };
  const P = prepare(spec, loadPatch('19.2b'), loadRules()), found = {};
  for (let seed = 1; seed <= RUNS; seed++) {
    const S = build(P, seed, true), launch = S.launch, first = new Map(), names = S.units.map(u => `${'ab'[u.team]} ${short(u.name)}`);
    S.launch = function (u, tgt) { if (!first.has(u.i)) first.set(u.i, { t: this.time, as: this.attackSpeed(u), tgt: tgt.i }); return launch.call(this, u, tgt); };
    S.run();
    const there = (i, until) => { // at every recorded place so far
      const at = real.places[names[i]]; let n = 0; if (!at) return false;
      for (const [t, p] of Object.entries(at)) { if (+t + ZERO > until) continue; const f = S.frames.find(f => f[0] >= +t + ZERO - 0.001)?.[1][i]; if (!f || Math.hypot(f[0] - p[0], f[1] - p[1]) > CLOSE) return false; n++; }
      return n >= Math.min(3, until * 5);
    };
    for (const [i, f] of first) {
      const gaps = real.gaps[names[i]]; if (!gaps || f.t > 4.5 || !there(i, f.t) || !there(f.tgt, f.t)) continue;
      const u = S.units[i], off = gaps[0][0] + ZERO - f.t; if (Math.abs(off) * f.as > 0.6) continue; // a whole attack away: the first one wasn't read, or it did something else
      (found[names[i]] ??= { role: u.role, now: u.windups?.[0] ?? S.R.attack_windup, walked: S.log.some(e => e.type === 'move' && e.u === i && e.t < f.t), melee: S.range(u) < 2, l: [] }).l.push([off, f.as]);
    }
  }
  for (const [n, { l, ...x }] of Object.entries(found)) { const off = middle(l.map(q => q[0])), as = l[0][1]; (readings[n.slice(2)] ??= []).push({ ...x, folder, round, team: n[0], runs: l.length, off, as, w: x.now + off * as }); }
}
if (args.includes('--json')) { console.log(JSON.stringify(readings)); process.exit(); }
console.log('| Champion | Role | Fights | Recordings | Now | Read | Middle half | Held out: off now, off with it | closer / further |\n|---|---|---|---|---|---|---|---|---|');
for (const [n, l] of Object.entries(readings).sort((a, b) => a[1][0].role.localeCompare(b[1][0].role) || b[1].length - a[1].length)) {
  if (role && l[0].role !== role) continue;
  const w = l.map(x => x.w).sort((a, b) => a - b), recordings = [...new Set(l.map(x => x.folder))], now = [], then = [];
  for (const r of recordings) { const others = l.filter(x => x.folder !== r); if (others.length) for (const x of l.filter(x => x.folder === r)) { now.push(Math.abs(x.off)); then.push(Math.abs(x.w - middle(others.map(y => y.w))) / x.as); } }
  const n2 = x => x.toFixed(2), better = then.filter((x, i) => x < now[i] - 0.02).length, worse = then.filter((x, i) => x > now[i] + 0.02).length;
  console.log(`| ${n} | ${l[0].role} | ${l.length} (${l.filter(x => x.walked).length} walked) | ${recordings.length} | ${n2(l[0].now)} | ${n2(middle(w))} | ${n2(w[w.length >> 2])} to ${n2(w[(3 * w.length) >> 2])} | ${now.length ? `${n2(middle(now))}s, ${n2(middle(then))}s` : ''} | ${now.length ? `${better} / ${worse}` : 'one recording'} |`);
  if (args.includes('--all')) console.log(l.map(x => `    ${x.folder.slice(14)} ${x.round} ${x.team} ${x.walked ? 'walked' : 'stood'} ${x.w.toFixed(2)} (${x.off.toFixed(2)}s, ${x.runs} runs)`).join('\n'));
}
const late = l => l.map(x => (x.w - 0.27) / x.as).sort((a, b) => a - b), every = Object.values(readings).flat().filter(x => !role || x.role === role);
console.log('\nFirst attack against a wind-up of 27%, in seconds late:');
for (const melee of [true, false]) for (const walked of [false, true]) {
  const l = late(every.filter(x => x.melee === melee && x.walked === walked)); if (l.length) console.log(`  ${melee ? 'melee' : 'ranged'}, ${walked ? 'walked first' : 'stood still'}: ${middle(l).toFixed(2)} (middle half ${l[l.length >> 2].toFixed(2)} to ${l[(3 * l.length) >> 2].toFixed(2)}, ${l.length} readings)`);
}
