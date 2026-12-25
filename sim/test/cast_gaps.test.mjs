import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { readCasts } from '../tools/cast_gaps.mjs'; import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js';

// Draws the sim's own Mana as a bar, 30 frames a second, and reads it back. The sim says when each cast ended and each attack left
function played(folder, round, unit, rules = {}) {
  const S = build(prepare(JSON.parse(readFileSync(new URL(`../../vod-fights/${folder}/${round}.json`, import.meta.url))), loadPatch('19.2b'), loadRules(), rules), 1, true), u = S.units.find(x => `${x.name} (${'ab'[x.team]})` === unit);
  const rows = [], attacks = [], ends = [], launch = S.launch, max = S.maxMana(u); let speed;
  S.launch = function (x, t) { if (x === u) attacks.push(this.time); return launch.call(this, x, t); };
  for (let i = 0; i < 16 * 30; i++) S.after(i / 30 + 0.001, () => { if (u.dead) return; speed = S.attackSpeed(u); const busy = u.cast && S.time < u.cast.end; if (u.cast) ends.push(u.cast.end); rows.push([i / 30, busy ? 0 : Math.min(84, u.mana / max * 84)]); }); // nothing shows until the cast is over
  S.run(); const found = readCasts(rows, S.R.mana_per_attack[u.role] / max * 84, () => speed), casts = S.log.filter(e => e.type === 'cast' && S.units[e.u] === u).map(e => e.t);
  return found.map(c => { const at = casts.filter(t => t <= c.start + 0.01).at(-1); const next = attacks.filter(t => t > at + 0.02); if (Math.abs(next[1] - next[0] - 1 / speed) > 0.17 / speed) return null; // its target died: with no attack in step after it, the first one can't be told from other Mana
    return { ...c, off: c.attack - (attacks.find(t => t > at + 0.02) - at), endsOff: c.ends == null ? null : c.ends - (ends.find(t => t > at + 0.02) - at) }; }).filter(Boolean);
}
test("reads when a cast ended and when the next attack left off the sim's own bars", () => {
  let seen = 0, ended = 0;
  for (const [folder, round, unit] of [['blind_2026-12-24b', '6-5', 'Mel (a)'], ['blind_2026-12-23d', '5-3', 'Lux (a)'], ['blind_2026-12-23d', '5-3', 'Malzahar (a)'], ['blind_2026-12-23', '3-1', 'Draven (a)']]) for (const rules of [{}, { attack_windup: 0.5 }]) {
    for (const c of played(folder, round, unit, rules)) { seen++; assert.ok(Math.abs(c.off) <= 0.07, `${unit} attack ${c.off}`); if (c.endsOff != null) { ended++; assert.ok(Math.abs(c.endsOff) <= 0.07, `${unit} end ${c.endsOff}`); } }
  }
  assert.ok(seen >= 6 && ended >= 3, `${seen} ${ended}`);
});
test("Mana from elsewhere between two attacks doesn't hide the first one", () => { // Zoe in 4-6 of the third recording: attacks at 1.98 and 2.97, other Mana at 2.38 (research 0002)
  const rows = []; for (let i = 0; i < 180; i++) { const t = i / 30; rows.push([t, t < 0.5 ? 84 : t < 2.1 ? 0 : t < 2.48 ? 3 : t < 2.88 ? 10 : t < 3.47 ? 19 : t < 4.47 ? 26 : 33]); }
  const [c] = readCasts(rows, 7, () => 1.015); assert.ok(Math.abs(c.attack - 1.98) < 0.04, c.attack);
});
test('a step that comes back when the cast ends is not taken for the attack', () => {
  const rows = []; for (let i = 0; i < 150; i++) { const t = i / 30; rows.push([t, t < 0.5 ? 84 : t < 1.5 ? 0 : t < 1.9 ? 12 : t < 2.9 ? 24 : t < 3.9 ? 36 : 48]); }
  const [c] = readCasts(rows, 12, () => 1); assert.ok(Math.abs(c.ends - 1) < 0.04, c.ends); assert.ok(Math.abs(c.attack - 1.4) < 0.04, c.attack);
});
