// The comparison tool's own tests (agrim's review, December 25): the tool decides about rules, so it has to be shown to measure what it says.
import test from 'node:test'; import assert from 'node:assert/strict';
import { compare, earlierAttack, earliest, kinds, matchHits, measure, simulate, readRecordings } from '../tools/mechanics.mjs';

const jobs = readRecordings(), pick = l => jobs.filter(j => l.includes(`${j.folder.slice(14)}/${j.round}`)), RUNS = 6;
const FIGHTS = pick(['24/3-6', '24/5-2', '23c/5-3', '23b/3-6', '24b/5-2']); // Xayah, Fighters, and many hits of the same size
const play = async (jobs, o = {}) => { const out = []; await simulate({ runs: RUNS, ...o, jobs: jobs.map((j, id) => ({ id, ...j })) }, x => { out[x.id] = x.rows; }); return out; };
const moved = (a, b) => Object.fromEntries(kinds.map(k => [k, compare(a, b, k).map(l => l.length)]).filter(([, [x, y]]) => x + y));

test('the same version against itself shows no change in anything', async () => {
  const [a, b] = [await play(FIGHTS), await play(FIGHTS)];
  assert.ok(a.flat().filter(r => r.kind === 'hit size').length > 200); assert.deepEqual(moved(a, b), {});
});
test('what is measured depends on the recording, not on the version', async () => {
  const [a, b] = [await play(FIGHTS), await play(FIGHTS, { rules: { attack_windup: 0.6, cast_time: 3, mana_while_stunned: false } })], keys = l => l.map(rows => rows.map(r => r.kind + r.key).sort());
  assert.deepEqual(keys(a), keys(b)); assert.ok(moved(a, b)['time between casts'][1] > 0);
});
test('hits of the same size are matched one to one', () => {
  assert.deepEqual(matchHits([[1, 50], [1.5, 50], [2, 50]], [[1.2, 50]]), [true, false, false]);
  assert.deepEqual(matchHits([[1, 50], [2, 50]], [[2.1, 50], [1.1, 50]]), [true, true]); assert.deepEqual(matchHits([[1, 50]], [[1, 53]]), [false]); assert.deepEqual(matchHits([[1, 50]], [[3.1, 50]]), [false]);
});

// A made-up recording and a made-up sim, both exactly known. `late` and so on put one error into the sim.
const T0 = 0.1, two = l => [l, l, l, l];
function made({ late = 0, slower = 1, swing = 0, bigger = 1, cast = 0, dies = 0, target = 'b Foe', unseen = false } = {}) {
  const gap = 1.2, launch = f => Array.from({ length: 8 }, (_, i) => f(i)); // attacks at 0.4, 1.6, 2.8 ...
  const real = { winner: 'a', length: 20, units: { 'a Hero': { lives: true, dies: null, casts: [3.55, 8.35], damage: 1000, blocked: null, healed: null }, 'b Foe': { lives: false, dies: 12, casts: [], damage: null, blocked: null, healed: null }, 'b Other': { lives: false, dies: null, casts: [], damage: null, blocked: null, healed: null } },
    places: { 'a Hero': {}, 'b Foe': {}, 'b Other': {} }, hits: { 'a Hero': [[1, 50], [2.2, 50], [3.4, 50]] }, gaps: { 'a Hero': [0, 1, 4, 5].map(i => [0.4 + i * gap - T0, gap]) } };
  for (const t of ['0.0', '0.4', '1.0', '2.0', '2.5', '3.0', '4.5']) { real.places['a Hero'][t] = [0, 0]; real.places['b Foe'][t] = [1, 0]; if (!unseen) real.places['b Other'][t] = [2, 0]; }
  const casts = [3.55 + cast, 8.35 + cast], hero = { melee: true, start: [0, 0], died: two(null), casts: two(casts), damage: two(1000 * bigger), blocked: two(0), healed: two(0), places: [0, 0, 0, 0].map(() => two([0, 0])), target: two(target), hits: two([[1, 50 * bigger], [2.2, 50 * bigger], [3.4, 50 * bigger]]), launches: two(launch(i => 0.4 + late + i * gap * slower + (i % 2 ? swing : 0))) };
  const foe = x => ({ ...hero, melee: false, start: [x, 0], died: two(12 + dies), casts: two([]), hits: two([]), launches: two([]), target: two('a Hero'), places: [0, 0, 0, 0].map(() => two([x, 0])) });
  const rows = measure(real, { 'a Hero': hero, 'b Foe': foe(1), 'b Other': foe(2) }, { roster: ['a Hero', 'b Foe', 'b Other'], speeds: { 'a Hero': Array.from({ length: 24 }, () => [1 / (gap * slower)]) }, lengths: two(20), wins: 1, runs: 4, nearestHex: p => [0, 1, 2][p[0]], DIST: [[0, 1, 2], [1, 0, 1], [2, 1, 0]] });
  const of = kind => rows.filter(r => r.kind === kind); return { rows, of, off: kind => of(kind).map(r => Math.round(r.off * 1000) / 1000), ok: kind => of(kind).map(r => r.ok) };
}
test('a sim that does exactly what was recorded is right in every measurement', () => {
  const m = made(); assert.ok(['first attack', 'time between attacks', 'attack speed', 'hit size', 'target at 2.5s', 'first cast', 'time between casts', 'time of death', 'damage total'].every(k => m.of(k).length)); assert.deepEqual(m.rows.filter(r => r.ok !== 1 && r.kind !== 'lives or dies'), []);
});
test('a timing error put in on purpose is measured as that error, and only where it belongs', () => {
  const late = made({ late: 0.2 }); assert.deepEqual(late.off('first attack'), [0.2]); assert.deepEqual(late.ok('first attack'), [0]); assert.deepEqual(late.off('time between attacks'), [0, 0, 0, 0]); assert.deepEqual(late.off('attack speed'), [0]);
  const slow = made({ slower: 1.1 }); assert.deepEqual(slow.off('time between attacks'), [0.12, 0.12, 0.12, 0.12]); assert.deepEqual(slow.off('attack speed'), [0.1]); assert.deepEqual(slow.off('first attack'), [0]);
  const swing = made({ swing: 0.15 }); assert.deepEqual(swing.off('time between attacks'), [0.15, 0.15, 0.15, 0.15]); assert.deepEqual(swing.off('attack speed'), [0]); // wind-ups that take turns leave the average as it was
  assert.deepEqual(made({ cast: 0.5 }).off('first cast'), [0.5]); assert.deepEqual(made({ cast: 0.5 }).off('time between casts'), [0]); assert.deepEqual(made({ dies: 2 }).off('time of death'), [2]);
  const big = made({ bigger: 1.05 }); assert.deepEqual(big.ok('hit size'), [0, 0, 0]); assert.deepEqual(big.off('damage total'), [0.05]);
  for (const [k, o] of [['first attack', { late: 0.2 }], ['time between attacks', { slower: 1.1 }], ['time between attacks', { swing: 0.15 }], ['first cast', { cast: 0.5 }], ['time of death', { dies: 2 }]]) { const n = made(o).of(k).length; assert.deepEqual(compare([made().rows], [made(o).rows], k).map(l => l.length), [0, n], k); assert.deepEqual(compare([made(o).rows], [made().rows], k).map(l => l.length), [n, 0], k); }
});
test("a wind-up error in the engine shows up in Xayah's attacks, and not in her Attack Speed", async () => { // 3-6 of the sixth recording: 1.43, 1.07, 1.47, 1.03s apart
  const job = pick(['24/3-6']), rows = async o => (await play(job, o))[0].filter(r => r.what.startsWith('a Xayah')), now = await rows({ rules: { attack_windup_by_champion: { Xayah: [0.25, 0.41] } } }), before = await rows({ rules: { attack_windup_by_champion: {} } });
  const l = r => r.filter(x => x.kind === 'time between attacks').slice(0, 4).map(x => x.off); assert.ok(Math.max(...l(now)) <= 0.05, l(now)); assert.ok(Math.min(...l(before)) >= 0.15, l(before));
  const speed = r => r.find(x => x.kind === 'attack speed').off; assert.equal(speed(now), speed(before));
});
test('the target at 2.5s only counts when every enemy was seen or is known to have died', () => {
  assert.deepEqual(made().ok('target at 2.5s'), [1]); assert.deepEqual(made({ target: 'b Other' }).ok('target at 2.5s'), [0]);
  assert.equal(made({ unseen: true }).of('target at 2.5s').length, 0); // no position and no time of death: it could have been the target
});
test('the report of the first difference also names an attack that was off before it, however small', () => {
  const { rows } = made({ late: 0.3, dies: 5 }), attack = earlierAttack(rows); // the first decision that is off comes much later than the first attack
  assert.equal(attack.kind, 'first attack'); assert.ok(attack.t < earliest(rows)[0].t); assert.ok(earliest(rows).every(r => r.level > 1));
  assert.equal(earlierAttack(made({ dies: 5 }).rows), undefined);
});
