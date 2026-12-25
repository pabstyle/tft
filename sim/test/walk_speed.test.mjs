import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { middle, readHalfway, readSpeed } from '../tools/walk_speed.mjs'; import { panelHit } from '../tools/windups.mjs'; import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js';

// The sim's own walks, sampled every 0.1s as the recordings are. The sim says how fast each unit went and when it set off
function walks(folder, round, rules = {}) {
  const S = build(prepare(JSON.parse(readFileSync(new URL(`../../vod-fights/${folder}/${round}.json`, import.meta.url))), loadPatch('19.2b'), loadRules(), rules), 1, true), rows = S.units.map(() => []);
  for (let k = 0; k <= 50; k++) S.after(k / 10 + 0.1, () => S.units.forEach((u, i) => { if (rows[i] && !u.dead) rows[i].push([k / 10, u.x, u.y]); }));
  S.run(); return rows.map((r, i) => ({ role: S.units[i].role, speeds: readSpeed(r), half: readHalfway(r) }));
}
test("reads Move Speed off the sim's own walks", () => {
  const all = [['blind_2026-12-24', '5-6'], ['blind_2026-12-24b', '5-2'], ['blind_2026-12-23b', '3-6']];
  for (const bonus of [50, 180]) {
    const l = all.flatMap(a => walks(...a, { move_speed_bonus_fighter_assassin: bonus })), of = roles => middle(l.filter(u => roles.includes(u.role)).flatMap(u => u.speeds));
    assert.ok(Math.abs(of(['Tank']) - 500) < 15, of(['Tank'])); assert.ok(Math.abs(of(['Fighter', 'Assassin']) - 500 - bonus) < 25, `${bonus}: ${of(['Fighter', 'Assassin'])}`);
  }
});
test('a turn, a stop and a misread frame give no speed', () => {
  assert.equal(readSpeed([[0, 0, 0], [0.1, 0.3, 0], [0.2, 0.3, 0.3]]).length, 0); assert.equal(readSpeed([[0, 0, 0], [0.1, 0.3, 0], [0.2, 0.3, 0]]).length, 0); assert.equal(readSpeed([[0, 0, 0], [0.1, 0.3, 0], [0.3, 0.9, 0]]).length, 0);
  assert.ok(Math.abs(readHalfway([[0, 0, 0], [0.1, 0.25, 0], [0.2, 0.75, 0]]) - 0.15) < 1e-9);
});
test("a Tank's first hit is a later one less whole attacks", () => {
  const first = { t: 0.5, as: 0.5 }; assert.ok(Math.abs(panelHit([[4.7, 40]], first) - 0.7) < 1e-9); assert.equal(panelHit([[12.7, 40]], first), null); assert.equal(panelHit(undefined, first), null);
});
