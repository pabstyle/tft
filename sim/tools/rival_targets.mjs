// Which targeting rules do agrim's judged targets tell apart? (Codex's review of pull request 124, December 28, 2026)
// Reads the targets drawn at random and the ones chosen for the judging session, so its shares compare rules and don't say how good the sim is.
//   node tools/rival_targets.mjs [OUT.json]
// No fight is run: the sim only sets out the board (agrim, December 29, 2026: in this phase the sim isn't for testing rules).
// For every unit on the recorded boards that starts with an enemy in reach: whom each rule names before anyone moves. Several names mean the rule calls them equal, so ties stay out of it.
// A case only says something about a rule where another rule names someone else. OUT.json gets every opening, to draw cases from.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { DIST, X, Y } from '../src/hex.js'; import { loadPatch, loadRules } from '../src/load.js'; import { build, prepare } from '../src/setup.js'; import { TARGETING } from '../src/targeting.js';
import { addExtras, LATE_ITEMS } from '../predictions/extras.mjs'; import { hexName } from './hex_games.mjs'; import { FIGHTS } from './sources.mjs';

export const GAMES = { 2: 'blind_2026-12-23', 3: 'blind_2026-12-23b', 4: 'blind_2026-12-23c', 5: 'blind_2026-12-23d', 6: 'blind_2026-12-24', 14: 'blind_2026-12-24b', 15: 'blind_2026-12-26', 16: 'blind_2026-12-26b' };
const keep = (l, f, tol = 0) => { const m = Math.min(...l.map(f)); return l.filter(x => f(x) <= m + tol + 1e-9); }, role = x => x.role === 'Tank' ? 0 : x.role === 'Assassin' ? 2 : 1, line = l => keep(l, x => x.line, 0.05), hexes = l => keep(l, x => x.hexes), near = l => keep(l, x => x.line, 0.5);
/** Each takes the enemies in reach and returns those it calls equal. */
export const RIVALS = {
  'nearest Tank in reach': l => { const tanks = l.filter(x => x.role === 'Tank'); return line(hexes(tanks.length ? tanks : l)); },
  'fewest hexes, then Tanks': l => line(keep(hexes(l), role)),
  'closest, whatever the role': l => line(hexes(l)),
  // The next two were read off agrim's 74 openings: a Tank wins up to 0.39 hexes further away than the closest, and loses from 0.54 on. Nothing between was seen.
  'fewest hexes, then Tanks up to half a hex further': l => line(keep(near(hexes(l)), role)),
  'straight line only, Tanks up to half a hex further': l => line(keep(near(l), role)),
  'the same, without Assassins last': l => line(keep(near(l), x => x.role === 'Tank' ? 0 : 1)), // that step rests on one player's Briar
};
/** Whom the sim's own code picks, over many coin flips, with everyone's Health level: every enemy it can name. Only shown beside the others. */
const DRAWS = 24;
/** Sona has no attack of her own: her notes hit for her, so she has no first target (agrim, December 29, 2026). */
const NO_ATTACK = ['Sona'];
/** No fight is run, so no rule about walking, targeting, Mana or damage has a say (agrim, December 29, 2026). Two unproven things are left, and both can be changed here to see whether an answer hangs on them:
 *  `reach`, how many times its range a unit reaches, and `vanished`, whether an enemy that the sim hides at the start (Evelynn, Gwen) can still be picked. */
export function openings(games = GAMES, { reach, vanished = false } = {}) {
  const own = TARGETING[loadRules().set19.rules.targeting.value], out = [];
  for (const [g, folder] of Object.entries(games)) for (const f of readdirSync(path.join(FIGHTS, folder)).filter(f => /^\d-\d\.json$/.test(f)).sort()) {
    const round = f.slice(0, 3); if (LATE_ITEMS?.[folder]?.[round]) continue;
    const S = build(prepare(addExtras(JSON.parse(readFileSync(path.join(FIGHTS, folder, f))), folder, round), loadPatch('19.2b'), loadRules(), reach ? { range_multiplier: reach } : {}), 1), names = Object.fromEntries(S.units.map(u => [hexName(u.startHex), u.name]));
    for (const u of S.units) S.fire(u, 'start'); for (const team of [0, 1]) S.fireTeam(team, 'start'); // some items and traits change a unit's range here
    for (const u of S.units) {
      if (NO_ATTACK.includes(u.name)) continue; const near = S.units.filter(e => e.team !== u.team && (vanished || S.targetable(e)) && S.inRange(u, e)); if (!near.length) continue;
      const picks = new Set(), cands = near.map(e => ({ steps: 0, e: { hex: e.hex, startHex: e.startHex, role: e.role, hp: 1 } }));
      for (let k = 0; k < DRAWS; k++) picks.add(hexName(own({ R: S.R, rand: () => (k + 0.5) / DRAWS }, { hex: u.hex }, cands).e.startHex));
      const o = { inReach: near.map(e => ({ hex: hexName(e.startHex), role: e.role, hexes: DIST[u.hex][e.hex], line: Math.hypot(X[u.hex] - X[e.hex], Y[u.hex] - Y[e.hex]) })), sim: [...picks] };
      out.push({ game: +g, round, hex: hexName(u.startHex), unit: u.name, names, ...o, ...Object.fromEntries(Object.entries(RIVALS).map(([k, r]) => [k, r(o.inReach).map(x => x.hex)])) });
    }
  }
  return out;
}
/** What an answer mustn't hang on: how far a unit reaches (the sim says 1.18 times its range, from a script) and whether Evelynn and Gwen can be picked before they vanish. */
export const CHANGED = [['reach 1', { reach: 1 }], ['reach 1.1', { reach: 1.1 }], ['reach 1.25', { reach: 1.25 }], ['vanished enemies count', { vanished: true }]];
/** Units whose first pick is an exact tie, in the two games agrim's random targets come from. Nobody knows what decides those. */
export const exactTies = () => new Set(openings({ 15: GAMES[15], 16: GAMES[16] }).filter(o => o.sim.length > 1).map(o => `${GAMES[o.game]} ${o.round} ${o.hex}`));
export const apart = (o, k) => !o.sim.some(h => o[k].includes(h));
/** For each rule, how many of the judged openings it allows. */
export function score(all, judged) {
  const l = judged.map(j => [j, all.find(o => o.game === j.game && o.round === j.round && o.hex === j.hex)]).filter(([, o]) => o), of = k => l.filter(([j, o]) => o[k].includes(j.target)).length;
  return { cases: l.length, onlyOne: l.filter(([, o]) => o.inReach.length === 1).length, sim: of('sim'), ...Object.fromEntries(Object.keys(RIVALS).map(k => [k, of(k)])) };
}
export const judged = () => ['first_targets_by_agrim.json', 'first_targets_chosen.json'].flatMap(f => JSON.parse(readFileSync(path.join(FIGHTS, f)))).filter(j => j.target);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = openings(), l = judged(), s = score(all, l), mine = all.filter(o => l.some(j => o.game === j.game && o.round === j.round && o.hex === j.hex)); if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(all));
  const one = k => mine.filter(o => o[k].length === 1 && o.inReach.length > 1).length, name = k => k[0].toUpperCase() + k.slice(1);
  console.log(`${s.cases} judged openings with an enemy in reach. ${s.onlyOne} of them had only one. No fight is run.\n\n| Rule | Allows what agrim saw | Had to choose and names a single enemy | Names someone else than the sim, of ${all.length} openings |\n|---|---|---|---|\n| The sim's | ${s.sim} | ${one('sim')} | |`);
  for (const k in RIVALS) console.log(`| ${name(k)} | ${s[k]} | ${one(k)} | ${all.filter(o => apart(o, k)).length} |`);
  console.log(`\nThe same with the two unproven things that are left changed (allows, of the judged openings):\n\n| Rule | ${CHANGED.map(c => c[0]).join(' | ')} |\n|---|${CHANGED.map(() => '---|').join('')}`);
  const other = CHANGED.map(([, how]) => score(openings(GAMES, how), l)); for (const k in RIVALS) console.log(`| ${name(k)} | ${other.map(o => `${o[k]} of ${o.cases}`).join(' | ')} |`);
}
