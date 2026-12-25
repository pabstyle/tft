// Reads how fast units walk, and when they set off, from the recorded places of the first 5 seconds (routes_first_5s.csv).
//   node tools/walk_speed.mjs [--champions]
// Speed: the distance over 0.2s, wherever a unit went straight on in both halves of it. Turns, stops and hexes gone back to are left out that way.
// Set off: when the unit was half a hex from where it started, less the time that takes at the speed read for its role.
// The sim's own frames go through the same reading in test/walk_speed.test.mjs, where the answer is known.
import { existsSync, readFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js'; import { addExtras } from '../predictions/extras.mjs';

const UP = 4 * Math.sqrt(3) / 2, HEX = loadRules().set19.rules.hex_size.value;
export const middle = l => l.slice().sort((a, b) => a - b)[l.length >> 1];
/** One unit's places as [seconds, x, y] in hexes, 0.1s apart. Units of speed per second, one value for each 0.2s it walked straight on. */
export function readSpeed(rows) {
  const out = [];
  for (let i = 0; i + 2 < rows.length; i++) {
    const [a, b, c] = [rows[i], rows[i + 1], rows[i + 2]]; if (Math.abs(c[0] - a[0] - 0.2) > 0.01) continue;
    const p = Math.hypot(b[1] - a[1], b[2] - a[2]), q = Math.hypot(c[1] - b[1], c[2] - b[2]), all = Math.hypot(c[1] - a[1], c[2] - a[2]);
    if (p > 0.15 && q > 0.15 && Math.min(p, q) > 0.6 * Math.max(p, q) && all > 0.97 * (p + q)) out.push(all / 0.2 * HEX);
  }
  return out;
}
/** When it was half a hex from its start, or null. */
export function readHalfway(rows) {
  if (rows[0]?.[0] > 0.05) return null;
  const d = rows.map(r => [r[0], Math.hypot(r[1] - rows[0][1], r[2] - rows[0][2])]);
  for (let i = 1; i < d.length && d[i][0] <= 1; i++) if (d[i][1] >= 0.5) return d[i][0] - d[i - 1][0] < 0.15 && d[i - 1][1] < 0.5 ? d[i - 1][0] + (0.5 - d[i - 1][1]) / (d[i][1] - d[i - 1][1]) * (d[i][0] - d[i - 1][0]) : null;
  return null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights'), patch = loadPatch('19.2b'), rules = loadRules(), units = [];
  for (const folder of ['blind_2026-12-23', 'blind_2026-12-23b', 'blind_2026-12-23c', 'blind_2026-12-23d', 'blind_2026-12-24', 'blind_2026-12-24b']) {
    const seen = {};
    for (const line of readFileSync(path.join(FIGHTS, folder, 'routes_first_5s.csv'), 'utf8').trim().split(/\r?\n/).slice(1)) {
      const [round, t, unit, x, up, , , how, , fit] = line.split(','); if (how === 'seen' && fit !== '' && +fit <= 0.12) ((seen[round] ??= {})[unit] ??= []).push([+t, +x, UP - up]);
    }
    for (const round in seen) {
      const file = path.join(FIGHTS, folder, `${round}.json`); if (!existsSync(file)) continue;
      const S = build(prepare(addExtras(JSON.parse(readFileSync(file)), folder, round), patch, rules), 1), name = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`;
      S.after(0.05, () => { for (const u of S.units) if (seen[round][name(u)] && S.units.filter(v => name(v) === name(u)).length === 1) {
        const rows = seen[round][name(u)]; units.push({ folder, round, name: u.name, role: u.role, melee: S.range(u) < 2, sim: S._speed + u.s.moveSpeed, plain: S._speed, speeds: readSpeed(rows), half: readHalfway(rows) }); } S.over = { winner: -1 }; });
      S.run();
    }
  }
  const table = (title, key, l) => {
    console.log(`| ${title} | Units | Readings | Speed read | Middle half | In the sim | Read per recording | Set off (s) |\n|---|---|---|---|---|---|---|---|`);
    const groups = {}; for (const u of l) (groups[key(u)] ??= []).push(u);
    for (const [k, g] of Object.entries(groups).sort()) {
      const walked = g.filter(u => u.speeds.length), each = walked.map(u => middle(u.speeds)).sort((a, b) => a - b); if (walked.length < 3) continue;
      const speed = middle(each), halves = g.filter(u => u.half !== null).map(u => u.half - 0.5 * HEX / speed);
      const per = Object.values(walked.reduce((o, u) => ((o[u.folder] ??= []).push(middle(u.speeds)), o), {})).map(x => Math.round(middle(x))).join(', ');
      console.log(`| ${k} | ${walked.length} | ${walked.reduce((n, u) => n + u.speeds.length, 0)} | ${Math.round(speed)} | ${Math.round(each[each.length >> 2])} to ${Math.round(each[(3 * each.length) >> 2])} | ${Math.round(middle(walked.map(u => u.sim)))} | ${per} | ${halves.length ? middle(halves).toFixed(2) : ''} |`);
    }
  };
  const plain = units.filter(u => u.sim === u.plain || u.sim === u.plain + rules.set19.rules.move_speed_bonus_fighter_assassin.value); // no item or trait changes it
  table('Role', u => u.role, plain);
  if (process.argv.includes('--champions')) { console.log(); table('Champion', u => `${u.role} ${u.name}`, plain); }
  const changed = units.filter(u => !plain.includes(u) && u.speeds.length); if (changed.length) console.log('\nChanged by an item or trait:', changed.map(u => `${u.name} ${u.folder.slice(8)} ${u.round} sim ${Math.round(u.sim)} read ${Math.round(middle(u.speeds))}`).join('; '));
}
