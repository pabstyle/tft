// The augments of augments_more.js and the hero augments. No recording has them, so these check the code against the augment texts.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare, simplified, HERO_NAMES } from '../src/setup.js';
import { AUGMENTS } from '../src/content/augments.js';
import { NO_FIGHT_EFFECT, GIFT_NOTES } from '../src/content/augments_none.js';
import { STORED, AUGMENT_NEEDS, AUGMENT_NOTES } from '../src/content/augments_more.js';

const files = loadRules(), patch = loadPatch('19.2b'), near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} should be ${b}`);
const at = (champion, row, col, x = {}) => ({ champion, row, col, star: 1, ...x });
const wall = [at('Illaoi', 1, 4, { star: 3 })];
const plan = (augments, units, x = {}, foes = wall) => prepare({ patch: '19.2b', stage: x.stage ?? 4, a: { augments, units, ...x }, b: { units: foes } }, patch, files, {});
/** The fight, ready to run, with the start-of-fight effects done and nobody able to die. */
const start = S => { S._overtime(); for (const u of S.units) S.fire(u, 'start'); for (const t of [0, 1]) S.fireTeam(t, 'start'); return S; };
const make = (...a) => build(plan(...a), 1, true);
/** How much an augment changes a stat of the first unit (or unit `k`), once the fight has started. */
const gain = (augment, stat, units, x = {}, k = 0, foes = wall) => { const [on, off] = [[augment], []].map(l => { const u = start(make(l, units, x, foes)).units[k]; return stat === 'hp' ? u.maxHp : stat === 'mana' ? u.mana : u.s[stat]; }); return on - off; };
/** The same, after `sec` seconds in which nobody attacks. */
const later = (augment, stat, sec, units, x = {}, k = 0) => { const [on, off] = [[augment], []].map(l => { const S = make(l, units, x); for (const u of S.units) { u.canAttack = false; u.usesMana = false; } let got; S.after(sec, () => { const u = S.units[k]; got = stat === 'hp' ? u.maxHp : u.s[stat]; }); S.run(); return got; }); return on - off; };
const jax = [at('Jax', 1, 4)], stored = (name, n) => ({ options: { stored: { [name]: n } } });

test('every augment in the game data is built, a hero augment, or listed as having no effect in a fight, and only one of them', () => {
  const all = JSON.parse(readFileSync(new URL('../../game-data/data/augments.json', import.meta.url))), names = new Set(all.map(a => a.name)), ids = new Set(all.map(a => a.id));
  for (const a of all) assert.equal([AUGMENTS[a.id], HERO_NAMES[a.id], NO_FIGHT_EFFECT.has(a.name)].filter(Boolean).length, 1, a.name);
  for (const n of [...NO_FIGHT_EFFECT, ...Object.keys(GIFT_NOTES), ...Object.values(HERO_NAMES)]) assert.ok(names.has(n), n);
  for (const l of [AUGMENTS, STORED, AUGMENT_NEEDS, AUGMENT_NOTES]) for (const id of Object.keys(l)) assert.ok(ids.has(id), id);
  for (const id of Object.keys(AUGMENTS)) assert.ok(patch.augments.some(a => a.id === id), `${id} is not in the patch file: run tools/freeze_patch.mjs`);
});
test('every built augment runs on a full board without breaking a number', () => {
  const units = [at("Kai'Sa", 4, 1, { items: ["Guinsoo's Rageblade", "Archangel's Staff", "Rabadon's Deathcap"] }), at('Evelynn', 4, 2, { items: ['Hextech Gunblade', 'Hand Of Justice'] }), at('Annie', 4, 4), at('Tibbers', 1, 4, { items: ["Protector's Vow", "Mogul's Mail"] }), at('Olaf', 2, 5),
    at('Elise', 1, 2, { items: ['Steadfast Heart'] }), at('Lillia', 2, 3), at('Kennen', 1, 6), at('Sett', 1, 5, { items: ['Rock Emblem'] }), at('Varus', 3, 7, { items: ['Deathblade', 'Infinity Force'] }), at('Lucian', 4, 6, { items: ['Chalice of Power', "Zeke's Herald", "Randuin's Omen"] })];
  const foes = [at('Illaoi', 1, 4, { star: 2 }), at('Leona', 1, 5, { star: 2 }), at('Swain', 2, 2, { star: 2 }), at('Syndra', 4, 4, { star: 2 }), at('Draven', 4, 7, { star: 2 })];
  for (const n of new Set([...patch.augments.map(a => a.name), ...Object.values(HERO_NAMES)])) {
    const P = plan([n], units, { level: 8, options: { idol: { row: 3, col: 4 }, spotlight: { row: 4, col: 1 }, stickTogether: 'K/DA', stored: { [n]: 5 } }, others: [{ name: 'The Tower', row: 4, col: 7 }] }, foes); assert.deepEqual(P.notes.augments, [], n);
    for (const seed of [1, 2, 3]) { const S = build(P, seed); S.run(); for (const u of S.units) for (const x of [u.hp, u.maxHp, u.mana, u.x, u.y, u.stats.damage, ...Object.values(u.s)]) assert.ok(Number.isFinite(x), `${n}: ${u.name}`); }
  }
});
test('plain team bonuses give what their texts say', () => {
  for (const [name, stat, want] of [['Tons of Stats!', 'ad', 0.04], ['Tons of Stats!', 'as', 0.04], ['Tons of Stats!', 'armor', 4], ['TONS of Stats!', 'ap', 0.08], ['TONS of Stats!', 'mr', 8], ['TONS of Stats!', 'mana', 8], ['TONS of Stats!', 'hp', 88], ['Crit Rune', 'crit', 0.01], ['Crit Rune+', 'crit', 0.01],
    ['Focused Fire', 'ad', 0.1], ['Espresso', 'as', 0.1], ['Cry Me A River', 'manaRegen', 1], ['Jeweled Lotus', 'crit', 0.15], ['Jeweled Lotus', 'precision', 1], ['Boxing Lessons', 'hp', 30], ['Makeshift Armor', 'armor', 30], ['Makeshift Armor II', 'mr', 55], ["Challenger's Grace", 'as', 0.3]]) near(gain(name, stat, jax), want, 1e-6);
  near(gain('Bodyguard Training', 'armor', jax, { level: 8 }), 31); assert.equal(gain('Makeshift Armor', 'armor', [at('Jax', 1, 4, { items: ["Titan's Resolve"] })]), 0);
  near(gain('Early Learnings', 'ad', [at('Elise', 1, 4)], stored('Early Learnings', 4)), 0.14); near(gain('Early Learnings', 'ap', [at('Syndra', 1, 4)]), 0.03);
  near(gain('Late Game Scaling', 'as', [at('Dr. Mundo', 1, 4)]), patch.champions.find(c => c.name === 'Dr. Mundo').cost === 5 ? 0.12 : 0); near(gain('Rare Collection', 'as', [at('Ashe', 4, 4), at('Jax', 1, 4)]), 0.03);
  near(gain('FOURcing', 'hp', [at('Jax', 1, 4), at('Alistar', 1, 5, { items: ["Titan's Resolve", 'Deathblade'] })]), 240);
});
test('timed bonuses come at their time', () => {
  near(later('Ascension', 'amp', 11.9, jax), 0); near(later('Ascension', 'amp', 12.1, jax), 0.35); near(later('Partial Ascension', 'amp', 12.1, jax), 0.2); near(later('Clockwork Accelerator', 'as', 9.5, jax), 0.36); near(later('Focused Fire', 'ad', 10.5, jax), 0.18);
  near(later('Espresso', 'as', 12.5, jax), 0.3); near(later('Cry Me A River', 'manaRegen', 12.5, jax), 3); near(later('Soul Awakening', 'ap', 5.5, jax), 0.075); near(later('Soul Awakening', 'ad', 20, jax), 0.15);
  near(later('Corrosion', 'armor', 4.5, jax, {}, 1), -6); near(later("Challenger's Grace", 'as', 4.2, jax), 0);
});
test('Corrosion spares enemies who start in the back rows and never takes resistances below 0', () => {
  const S = make(['Corrosion'], jax, {}, [at('Illaoi', 1, 4), at('Zoe', 4, 1)]), [, i, z] = S.units, was = z.s.armor; for (const u of S.units) { u.canAttack = u.usesMana = false; } i.s.armor = 4; let got; S.after(9, () => { got = [i.s.armor, z.s.armor]; }); S.run(); assert.deepEqual(got, [0, was]);
});
test('places count: Hold the Line, Group Hug, Strange Duet, Submit to the Pit', () => {
  const l = [at('Zoe', 3, 4), at('Jax', 1, 1), at('Sett', 1, 7), at('Olaf', 2, 4)]; near(gain('Hold the Line', 'ap', l), 0.22); near(gain('Hold the Line', 'ap', l, {}, 3), 0);
  near(gain('Group Hug', 'armor', l), 7); near(gain('Group Hug II', 'mr', l), 10); near(gain('Group Hug II', 'mr', l, {}, 1), 0); near(gain('Strange Duet', 'amp', l), 0.05); near(gain('Strange Duet III', 'amp', l), 0.14); near(gain('Strange Duet III', 'amp', l, {}, 1), 0);
  near(later('Submit to the Pit', 'ad', 4.5, [at('Zoe', 4, 4), at('Jax', 1, 4)], {}, 1), 0.1); near(later('Submit to the Pit', 'ad', 4.5, [at('Zoe', 4, 4), at('Jax', 1, 4)]), 0);
});
test('traits count: Bronze For Life, Stand United, Battle of the Bands, Know Your Enemy, Verticality', () => {
  const pair = (t, not = []) => { const l = patch.champions.filter(c => c.traits.includes(t) && !not.includes(c.name) && c.name !== 'Tibbers').slice(0, 2); return l.map((c, k) => at(c.name, 1, k + 1)); };
  const l = pair('Frontman'), n = plan([], l).teams[0].active.filter(x => x.t.type !== 'unique').length; assert.ok(n >= 1); near(gain('Bronze For Life', 'amp', l), 0.025 * n); near(gain('Bronze For Life II', 'armor', l), 2.5 * n); near(gain('Stand United', 'ad', l), 0.015 * n);
  near(gain('Know Your Enemy', 'amp', l, {}, 0, pair('Frontman')), 0.15); near(gain('Know Your Enemy', 'amp', l), 0.08); assert.equal(gain('Battle of the Bands', 'ad', jax), 0); near(gain('Verticality', 'armor', l), 1.5); near(gain('Verticality II', 'ap', l), 0.02);
  const edm = pair('EDM'); assert.ok(!plan([], edm).teams[0].active.some(x => x.t.name !== 'EDM' && x.t.type !== 'unique') ? gain('Bronze For Life', 'amp', edm) === 0 : true);
});
test('items count: Heart of Steel, Deadlier Blades and Caps, Retribution, Golden Dragon, Legion Of Threes, Cybernetic Uplink', () => {
  const held = item => [at('Jax', 1, 4, { items: [item] })];
  near(gain('Heart of Steel', 'hp', held('Steadfast Heart'), stored('Heart of Steel', 6)), 108, 1.01); near(later('Heart of Steel', 'hp', 20.5, held('Steadfast Heart')), 36, 1.01); assert.equal(gain('Heart of Steel', 'hp', jax, stored('Heart of Steel', 6)), 0);
  near(gain('Deadlier Blades', 'ad', held('Deathblade'), stored('Deadlier Blades', 12)), 0.12); near(gain('Deadlier Caps', 'ap', held("Rabadon's Deathcap"), stored('Deadlier Caps', 3)), 0.03); near(gain('Deadlier Caps', 'manaRegen', held("Rabadon's Deathcap")), 1);
  near(gain('Retribution', 'crit', held('Hand Of Justice')), 0.15); near(gain('The Golden Dragon', 'hp', held("Mogul's Mail")), 600, 1.01); near(gain('Legion Of Threes', 'as', held('Slayer Emblem')), 0.12); near(gain('Cybernetic Uplink', 'manaRegen', held('Deathblade')), 2); assert.equal(gain('Cybernetic Uplink', 'manaRegen', jax), 0);
  const S = start(make(['Deadlier Blades'], held('Deathblade'), {}, [at('Zoe', 1, 4), at('Annie', 4, 4)])), [u, z] = S.units, ad = u.s.ad; S.damage(u, z, 10); S.kill(z, null); near(u.s.ad - ad, 0.01);
});
test("Promised Protection raises Mana from the Vow itself too, and Seraphim's Staff waits for 110% Ability Power", () => {
  const vow = [at('Illaoi', 1, 4, { items: ["Protector's Vow"] })]; near(gain('Promised Protection', 'mana', vow), 3, 1e-6); near(gain('Promised Protection', 'manaMult', vow), 0.15); near(gain('Promised Protection', 'hp', vow), 175, 1.01);
  const staff = [at('Zoe', 4, 4, { items: ["Archangel's Staff"] })]; near(later("Seraphim's Staff", 'manaRegen', 15.5, staff), 0); near(later("Seraphim's Staff", 'manaRegen', 20.5, staff), 2);
});
test("support items reach the right allies: Chalice of Power, Zeke's Herald, Randuin's Omen", () => {
  const on = (item, stat) => { const [a, b] = [[item], []].map(items => make([], [at('Zoe', 4, 4, { items }), at('Annie', 4, 2), at('Lux', 4, 7), at('Jax', 3, 4), at('Sett', 1, 4)]).units.slice(0, 5).map(u => u.s[stat])); return a.map((x, k) => +(x - b[k]).toFixed(4)); };
  assert.deepEqual(on('Chalice of Power', 'ap'), [0.25, 0.25, 0, 0, 0]); assert.deepEqual(on("Zeke's Herald", 'as'), [0.33, 0.33, 0, 0, 0]); assert.deepEqual(on("Randuin's Omen", 'armor'), [40, 0, 0, 40, 0]);
});
test('Armed and Generous heals a second ally at 75%, and Infinity Protection shields the row', () => {
  const S = start(make(['Armed and Generous'], [at('Jax', 1, 4, { items: ['Hextech Gunblade'] }), at('Zoe', 4, 1), at('Annie', 4, 7)])), [u, z, a] = S.units; u.s.omnivamp = 0; z.hp = 100; a.hp = 200; S.damage(u, S.units[3], 200, 'true', 'ability', { noCrit: true }); near((a.hp - 200) / (z.hp - 100), 0.75, 1e-6);
  const I = start(make(['Infinity Protection'], [at('Jax', 1, 4, { items: ['Infinity Force'] }), at('Sett', 1, 7), at('Zoe', 4, 1)])); near(I.shieldTotal(I.units[1]), 0.15 * I.units[1].maxHp, 0.01); assert.equal(I.shieldTotal(I.units[2]), 0);
});
test('Electrocharge answers every fourth attack, at most once a second, by stage', () => {
  for (const [stage, dmg] of [[2, 40], [3, 60], [4, 80], [6, 80]]) { const P = prepare({ patch: '19.2b', stage, a: { augments: ['Electrocharge'], units: jax }, b: { units: wall } }, patch, files, {}), S = start(build(P, 1, true)), [j, e] = S.units, got = []; e.hex = j.hex + 7; S.on(j, 'dealt', i => got.push(i.raw)); for (let k = 0; k < 8; k++) S.damage(e, j, 1, 'true', 'attack'); assert.deepEqual(got.map(Math.round), [dmg]); }
});
test('The Tower zaps the three nearest enemies every 4 seconds, and a Dummify dummy takes the Health it is given', () => {
  const S = make(['The Tower'], jax, { others: [{ name: 'The Tower', row: 4, col: 4 }, { name: 'Training Dummy', row: 4, col: 1, health: 9000 }] }, [at('Illaoi', 1, 1, { star: 3 }), at('Leona', 1, 4, { star: 3 }), at('Braum', 1, 7, { star: 3 }), at('Zoe', 4, 7, { star: 3 })]); assert.equal(S.units.find(u => u.name === 'Training Dummy').maxHp, 9000);
  for (const u of S.units) u.canAttack = u.usesMana = false; S.after(9, () => S.finish(-1)); S.run(); const l = S.log.filter(e => e.by === 'The Tower').map(e => [Math.round(e.t), e.amt / S.units[e.v].maxHp]); assert.deepEqual(l.map(x => x[0]), [4, 4, 4, 8, 8, 8]); for (const x of l) near(x[1], 0.05, 1e-3);
});
test('a fight says what an augment is missing', () => {
  const s = simplified(plan(['Heart of Steel', 'We Stick Together', 'The Tower', 'Call To Chaos', 'Piñata'], jax)).augments_partial; assert.deepEqual(Object.keys(s), ['Heart of Steel', 'We Stick Together', 'The Tower', 'Call To Chaos', 'Piñata']); assert.deepEqual(simplified(plan(['Heart of Steel', 'Piñata'], jax, { ...stored('Heart of Steel', 0), others: [{ name: 'Training Dummy', row: 4, col: 4 }] })).augments_partial, {});
});
const tough = S => { for (const u of S.units) if (u.team) { u.base.hp = u.hp = u.maxHp = 60000; u.canAttack = u.usesMana = false; } return S; };
test('Axe Crescendo: Olaf attacks from range, throws 3 axes, then one more each cast, and dies for good', () => {
  const S = tough(make(['Axe Crescendo'], [at('Olaf', 4, 4)])), o = S.units[0]; assert.equal(o.base.range, 4); assert.equal(o.role, 'Marksman'); S.run(); const casts = S.log.filter(e => e.type === 'cast' && e.u === 0).map(e => e.t), axes = S.log.filter(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability').map(e => e.t);
  assert.ok(casts.length >= 3); assert.equal(axes.filter(t => t < casts[1]).length, 3); assert.equal(axes.filter(t => t > casts[1] + 0.6 && t < casts[2] + 0.6).length, 4); const D = make(['Axe Crescendo'], [at('Olaf', 4, 4), at('Jax', 1, 4)]); D.kill(D.units[0], null); assert.ok(D.units[0].dead);
});
test('Bite Marks: Elise bites again after a kill, for 70%, near the enemy with the least Health', () => {
  const S = start(make(['Bite Marks'], [at('Elise', 1, 4)], {}, [at('Zoe', 1, 4), at('Annie', 2, 4), at('Lux', 3, 4)])), [u, z, a, l] = S.units; for (const [k, hp] of [[z, 10], [a, 30000], [l, 20000]]) k.hp = k.maxHp = k.base.hp = hp; for (const k of S.units) { k.canAttack = false; if (k !== u) k.usesMana = false; } u.mana = 30; u.target = z; const got = []; S.on(u, 'dealt', i => got.push([i.tgt.name, Math.round(i.raw)])); S.run();
  assert.deepEqual(got.slice(0, 2).map(x => x[0]), ['Zoe', 'Lux']); assert.equal(got[1][1], Math.round(0.7 * got[0][1]));
});
test("Dancin' n' Prancin', He's Electric and Punch Line hit for the numbers in their texts", () => {
  const first = (aug, champion, x = {}, foes = wall) => { const S = tough(make([aug], [at(champion, 1, 4)], x, foes)), got = []; S.on(S.units[0], 'dealt', i => { if (i.kind === 'ability') got.push([+i.raw.toFixed(2), i.type]); }); S.run(); return got; };
  const l = first("Dancin' n' Prancin'", 'Lillia'); assert.equal(l[0][0], 20); near(l[1][0], 215 / 64, 0.01); const k = first("He's Electric", 'Kennen', { options: { stacks: { Kennen: 7 } } }); assert.deepEqual(k.slice(0, 3), [[25, 'magic'], [90, 'magic'], [14, 'true']]); assert.equal(first('Punch Line', 'Sett')[0][0], 355);
  const S = start(make(['Punch Line'], [at('Sett', 1, 4)], {}, [at('Zoe', 1, 4), at('Annie', 3, 4), at('Lux', 4, 1)])), [u, z, a] = S.units; z.hp = 0.1 * z.maxHp; const was = a.hp; a.x = z.x + (z.x - u.x); a.y = z.y + (z.y - u.y); a.hex = z.hex + 14; u.make.ability.run(S, u, z); assert.ok(z.dead); assert.ok(a.hp < was);
});
test("Tibbers! I Can't See the Stage: Annie can't be hurt while Tibbers lives, then leaps off", () => {
  const S = make(["Tibbers! I Can't See the Stage"], [at('Annie', 4, 4), at('Tibbers', 1, 4)], {}, [at('Illaoi', 1, 4, { star: 3 }), at('Draven', 4, 4, { star: 3 })]), [a, t] = S.units; S.run();
  assert.ok(t.stats.diedAt); const hits = S.log.filter(e => e.type === 'damage' && e.v === 0); assert.ok(hits.length && hits.every(e => e.t >= t.stats.diedAt)); assert.ok(a.stats.diedAt > t.stats.diedAt); assert.ok(a.stats.casts > 1); near(a.s.ap, 0.04 * Math.floor(t.stats.diedAt), 0.0401);
  assert.ok(S.log.some(e => e.type === 'dash' && e.u === 0)); const lone = make(["Tibbers! I Can't See the Stage"], [at('Annie', 4, 4), at('Jax', 1, 4)]); lone.run(); assert.equal(lone.units[0].riding, undefined);
});
