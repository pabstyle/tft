import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { Fight } from '../src/engine.js';
import { fromSeat, DIST, X, Y, N, NEIGHBOURS, direction } from '../src/hex.js';
import { loadFight, loadPatch, loadRules } from '../src/load.js';
import { resolveRules, build, prepare, simplified, traitSummons } from '../src/setup.js';
import { statLine } from '../src/content/items.js'; import { DUMMY, TOWER } from '../src/content/augments.js';
import { parseAbility, READING_IDS } from '../src/content/standin.js';
import { lineUp, readLuck } from '../src/lineup.js';
import { runMany, summarise, compare } from '../src/batch.js';
import { fillGaps } from '../predictions/extras.mjs';

const files = loadRules(), patch = loadPatch('19.2b');
const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} should be ${b}`);
const fight = (o = {}, id = 'set19') => new Fight({ rules: resolveRules(files, id, o).values, seed: 1, stage: 4, record: true });
const unit = (S, team, r, c, o = {}) => S.addUnit({ team, name: 'Dummy', role: 'Marksman', hp: 1000, ad: 50, attackSpeed: 1, range: 1, armor: 0, mr: 0, crit: 0, maxMana: 0, hex: fromSeat(team, r, c), ...o });
const ready = S => { S._overtime(); return S; };
const one = (champion, x = {}) => ({ champion, star: 2, row: 1, col: 4, ...x });
const spec = (a, b, x = {}) => ({ patch: '19.2b', stage: 4, a: { units: a }, b: { units: b }, ...x });

test('board: the two halves are the same, turned around', () => {
  for (let r = 1; r <= 4; r++) for (let c = 1; c <= 7; c++) { const a = fromSeat(0, r, c), b = fromSeat(1, r, c); near(X[a] + X[b], 6.5); near(Y[a] + Y[b], 7 * Math.sqrt(3) / 2); }
  assert.equal(DIST[fromSeat(0, 1, 1)][fromSeat(0, 1, 7)], 6);
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) assert.ok(Math.hypot(X[a] - X[b], Y[a] - Y[b]) <= DIST[a][b] + 1e-9);
});

test('damage: armor, crit, amp, durability and vulnerable, worked by hand', () => {
  const S = ready(fight()), a = unit(S, 0, 1, 4), b = unit(S, 1, 1, 4, { armor: 100, mr: 50, hp: 1e6 });
  near(S.damage(a, b, 200, 'physical', 'ability'), 100);
  near(S.damage(a, b, 150, 'magic', 'ability'), 100);
  near(S.damage(a, b, 100, 'true', 'ability'), 100);
  S.mod(a, 'amp', 0.2); near(S.damage(a, b, 200, 'physical', 'ability'), 120); near(S.damage(a, b, 200, 'physical', 'item'), 100);
  near(S.damage(a, b, 200, 'physical', 'attack', { crit: true }), 168);
  S.durability(b, 0.2); S.applyDebuff(a, b, 'vulnerable', 0.1, 5); near(S.damage(a, b, 200, 'physical', 'item'), 90); // 0.8 + 0.1
  S.applyDebuff(a, b, 'sunder', 0.3, 5); S.applyDebuff(a, b, 'sunder', 0.2, 9); near(S.damage(a, b, 170, 'physical', 'item'), 90); // 70 armor
});

test('crits: chance over 100% becomes crit damage, extra Precision adds 10%', () => {
  const S = ready(fight()), a = unit(S, 0, 1, 4, { crit: 1.1 }); near(S.critDamage(a), 1.45); S.mod(a, 'precision', 2); near(S.critDamage(a), 1.55);
});

test('health: matches the three Sett screenshots', () => {
  for (const [base, flat, pct, shown] of [[700, 75, 0, 798], [1260, 175, 0.15, 1768], [1260, 265, 0.15, 1902]]) {
    const S = ready(fight()), u = unit(S, 0, 1, 4, { hp: base }); u.hpBonusMult = 1.3; S.mod(u, 'flatHp', flat); S.mod(u, 'pctHp', pct); assert.equal(u.maxHp, shown);
  }
});

test('health: an in-game Sett board gives the number on screen', () => {
  const S = build(loadFight(spec([one('Sett', { star: 1 })], [one('Lillia')]))); assert.equal(S.units[0].maxHp, 798);
});

test('shields: the one ending soonest goes first, and omnivamp ignores them', () => {
  const S = ready(fight()), a = unit(S, 0, 1, 4), b = unit(S, 1, 1, 4); S.shield(b, b, 100, 8); const s = S.shield(b, b, 100, 2);
  a.hp = 500; S.mod(a, 'omnivamp', 0.5); S.damage(a, b, 150, 'true', 'item'); near(S.shieldTotal(b), 50); near(s.value, 0); near(a.hp, 500);
  S.damage(a, b, 150, 'true', 'item'); near(a.hp, 550);
});

test('attacks: attack speed gives the right number of attacks, up to the cap', () => {
  for (const [as, want] of [[0.7, 15], [1.13, 23], [9, 100]]) {
    const S = fight(); const a = unit(S, 0, 1, 4, { attackSpeed: as }); unit(S, 1, 1, 4, { hp: 1e7, canAttack: false, hex: S.units[0].hex + 7 });
    S._overtime(); for (let k = 1; k <= 20 * 30; k++) { S.tick = k; S.time = k / 30; const q = S.queue.get(k); if (q) q.forEach(f => f()); S.units.forEach(u => S.act(u)); }
    assert.ok(Math.abs(a.stats.attacks - want) <= 1, `${as}: ${a.stats.attacks} attacks, expected about ${want}`);
  }
});

test('mana: a cast waits 0.25s after filling, and trait grants arrive during a cast', () => {
  for (const on of [true, false]) {
    const S = ready(fight({ mana_grants_ignore_lock: on })), t = unit(S, 0, 1, 4, { maxMana: 100 }); t.manaLockUntil = 1;
    S.gainMana(t, 5); near(t.mana, 0); S.gainMana(t, 5, { grant: true }); near(t.mana, 0); t.manaLockUntil = -1; S.queue.forEach(q => q.forEach(f => f())); near(t.mana, on ? 5 : 0);
  }
  const S = ready(fight()), u = unit(S, 0, 1, 4, { maxMana: 10, ability: { name: 'x', run() {} } }); u.target = unit(S, 1, 1, 4);
  S.gainMana(u, 10); near(u.castFrom, S.R.cast_after_full); assert.equal(S.tryCast(u), false);
  u.castFrom = S.time; assert.equal(S.tryCast(u), true);
});

test('mana: role amounts, tank mana from damage, lock, and a stunned unit gains Mana', () => {
  const S = ready(fight()), t = unit(S, 0, 1, 4, { role: 'Tank', maxMana: 100, armor: 100 }), e = unit(S, 1, 1, 4);
  S.damage(e, t, 200, 'physical', 'item'); near(t.mana, 200 * 0.01 + 100 * 0.03);
  t.mana = 0; S.stun(e, t, 1); S.gainMana(t, 10); near(t.mana, 10);
  t.mana = 0; t.stunUntil = -1; t.manaLockUntil = 1; S.gainMana(t, 10); near(t.mana, 0);
  const T = fight(), a = unit(T, 0, 1, 4, { maxMana: 1000 }); unit(T, 1, 1, 4, { hp: 1e7, canAttack: false }); T.R.overtime_start = 5; T.R.overtime_length = 0; T.run(); near(a.mana, a.stats.attacks * 10);
});

test('casting: overflow carries over, and a stun does not stop an ability that has started', () => {
  const S = ready(fight()); let ran = 0; const u = unit(S, 0, 1, 4, { maxMana: 60, ability: { name: 'x', run: () => ran++ } }), e = unit(S, 1, 1, 4); u.target = e; u.mana = 70;
  S.cast(u); near(u.mana, 10); S.stun(e, u, 1); near(u.mana, 10); assert.equal(u.stats.casts, 1); S.queue.forEach(q => q.forEach(f => f())); assert.equal(ran, 1);
});

test('overtime: growth matches the TFTips chart', () => {
  const S = fight(); for (const [t, g] of [[29.9, 1], [35, 1.8], [40, 2.9], [44, 4.2]]) { S.time = t; S._overtime(); near(S.otGrowth, g, 0.06); }
  S.time = 36; S._overtime(); near(S._heal, 0.3); S.time = 38; S._overtime(); assert.equal(S.stun(null, unit(S, 0, 1, 1), 1), false);
});

test('burn: 1% max Health a second, once, whoever applies it', () => {
  const S = fight(), a = unit(S, 0, 4, 1, { canAttack: false }), b = unit(S, 1, 4, 1, { canAttack: false, hp: 1000 });
  S.on(a, 'start', () => { S.applyDebuff(a, b, 'burn', 0.01, 5); S.applyDebuff(a, b, 'burn', 0.01, 5); }); S.R.overtime_start = 20; S.R.overtime_length = 0; S.run(); near(b.stats.taken, 50);
});

test('targeting: closest first, tanks win ties, and before 15.1 ties were a coin flip', () => {
  // The two enemies are the same distance from A.
  const pick = (id, seed) => { const S = new Fight({ rules: resolveRules(files, id).values, seed }); const a = unit(S, 0, 1, 4, { range: 4 }); const [x, y] = [a.hex + 7, a.hex + 7].map((h, k) => h - k);
    unit(S, 1, 4, 1, { name: 'M', hex: x }); unit(S, 1, 4, 2, { name: 'T', role: 'Tank', hex: y }); S._overtime(); S.chooseTarget(a); return a.target.name; };
  const count = id => Array.from({ length: 200 }, (_, k) => pick(id, k)).filter(n => n === 'T').length;
  assert.equal(count('set19'), 200); const c = count('pre-15'); assert.ok(c > 70 && c < 130, `coin flip gave ${c} of 200`);
  const S = ready(fight()), a = unit(S, 0, 4, 4, { range: 4 }); unit(S, 1, 1, 4, { name: 'Tank', role: 'Tank' }); unit(S, 0, 1, 1); const m = unit(S, 1, 4, 4, { name: 'close', hex: a.hex + 14 }); S.chooseTarget(a); assert.equal(a.target, m);
});

test('targeting: a walled-off enemy is skipped', () => {
  const S = ready(fight()), a = unit(S, 0, 1, 4), walled = unit(S, 1, 4, 4, { name: 'walled', hex: 0 }); unit(S, 0, 4, 2, { hex: 1 }); unit(S, 0, 3, 1, { hex: 7 }); unit(S, 0, 3, 2, { hex: 8 });
  const far = unit(S, 1, 4, 1, { name: 'far' }); S.chooseTarget(a); assert.equal(a.target, far); assert.notEqual(a.target, walled);
});

test('targeting: after a stun, only the older rules pick again', () => {
  for (const [id, want] of [['set19', 'first'], ['pre-18', 'tank']]) {
    const S = ready(fight({}, id)), a = unit(S, 0, 1, 4, { range: 4 }), x = unit(S, 1, 1, 1, { name: 'first', hex: a.hex + 7 }); a.target = x; unit(S, 1, 1, 2, { name: 'tank', role: 'Tank', hex: a.hex + 6 });
    a.wasStunned = true; S.time = 1; S.act(a); assert.equal(a.target.name, want);
  }
});

test('untargetable: loses aggro but still takes area damage', () => {
  const S = ready(fight()), a = unit(S, 0, 1, 4, { range: 4 }), b = unit(S, 1, 1, 4, { hex: a.hex + 7 }); S.untargetable(b, 1); S.chooseTarget(a); assert.equal(a.target, null);
  assert.deepEqual(S.enemiesNear(a, 1), [b]); near(S.damage(a, b, 100, 'magic', 'ability'), 100); near(b.hp, 900);
});

test("Olaf's taunt gets every enemy who can hit him, and none who would have to walk (3-6 of the third recording)", () => {
  const S = build(prepare(spec([one('Olaf'), one('Leona', { row: 1, col: 1 })], [one('Syndra', { row: 1 }), one('Renekton', { row: 1, col: 2 }), one('Swain', { row: 1, col: 3 })]), patch, files), 1, true), o = S.units[0], [far, melee, beside] = S.units.slice(2);
  const at = (u, hex) => { S.grid[u.hex] = -1; u.hex = hex; S.grid[hex] = u.i; }; at(o, 38); at(far, 17); at(melee, 40); at(beside, 39); // 3, 2 and 1 hexes away
  const caught = []; S.taunt = (s, e) => caught.push(e); for (const u of S.units) u.canMove = u.canAttack = false; const act = S.act.bind(S); let hit = false;
  S.act = u => { if (!hit) { hit = true; S.damage(null, o, 1e6, 'true', 'item'); } act(u); }; S.run();
  assert.deepEqual(caught.map(e => e.name), ['Syndra', 'Swain']); assert.ok(!melee.dead);
});

test('Olaf: drops aggro and survives while reviving, then taunts', () => {
  const S = build(prepare(spec([one('Olaf')], [one('Leona', { row: 1 }), one('Neeko', { row: 4 })]), patch, files), 1, true), o = S.units[0]; let sawDrop = false, hits = 0;
  const act = S.act.bind(S), taunts = []; const t0 = S.taunt.bind(S); S.taunt = (s, e, d) => { taunts.push([S.time, o.reviving]); t0(s, e, d); };
  S.act = u => { act(u); if (o.reviving) { sawDrop ||= S.units.slice(1).every(e => e.target !== o || !S.canHit(e, o)); if (!hits++) S.damage(null, o, 1e6, 'true', 'item'); assert.equal(o.dead, false); } }; S.run();
  const back = S.log.find(e => e.type === 'revive'); assert.ok(back && sawDrop && taunts.length > 0); near(taunts[0][0], back.t + 0.8, 0.05); assert.equal(taunts[0][1], false);
});

test('Kennen: his reduction comes off each hit, after armor, and never heals him', () => {
  const S = build(prepare(spec([one('Kennen')], [one('Sett')]), patch, files), 1), k = S.units[0], e = S.units[1]; ready(S); k.s.armor = k.s.mr = 0;
  near(S.damage(e, k, 100, 'physical', 'item'), 84); near(S.damage(e, k, 10, 'physical', 'item'), 0);
});

test('casting: waits for the attack animation to finish', () => {
  const S = ready(fight()), u = unit(S, 0, 1, 4, { maxMana: 10, ability: { name: 'x', run() {} } }), e = unit(S, 1, 1, 4, { canAttack: false }); u.target = e;
  S.launch(u, e); assert.equal(S.tryCast(u), false); S.time += 0.28; assert.equal(S.tryCast(u), true);
});

test('Viego lands his swords as one hit, Nasus heals himself for the whole field', () => {
  const S = build(prepare(spec([one('Viego')], [one('Leona', { star: 3 })]), patch, files), 1, true); S.run();
  const casts = S.log.filter(e => e.type === 'cast' && e.u === 0).length, swords = S.log.filter(e => e.by === 'swords').length; assert.ok(casts >= 1); assert.equal(swords, casts);
  const T = ready(build(prepare(spec([one('Nasus')], [one('Leona')]), patch, files), 1, true)), n = T.units[0]; n.mana = 75; T.on(n, 'castStart', () => { n.hp = 100; }); T.units[1].canAttack = false; T.units[1].usesMana = false; T.run();
  assert.equal(T.log.filter(e => e.type === 'heal' && e.v === 0 && e.t < 7).length, 10);
});

test('simple abilities: corrected readings point at real champions and real hits', () => {
  const by = new Map(patch.champions.map(c => [c.id, c])), read = n => { const c = patch.champions.find(k => k.name === n); return parseAbility(c.ability.text, c.id); };
  for (const id of READING_IDS) { const c = by.get(id); assert.ok(c, id); for (const d of parseAbility(c.ability.text, id).damage) assert.ok(d.parts && d.hits && d.n, `${id} lost a hit`); }
  assert.equal(read('Zeri').damage[0].n, 6); assert.equal(read('Ashe').attacks.next, 6); assert.equal(read('Vi').damage[1].hits, 'others'); assert.equal(read('Janna').damage[1].once, 4);
});

test('first real fight (round 2-2): casts and deaths land close to the recording', () => {
  const P = loadFight('fights/real/2026-12-22_2-2.json'), mid = l => l.sort((a, b) => a - b)[l.length >> 1], casts = [[], [], [], []], deaths = { Kennen: [], Nasus: [], Lillia: [], Seraphine: [] };
  for (let k = 1; k <= 80; k++) {
    const S = build(P, k, true); S.run(); if (S.units[2].stats.first !== 'Nasus') continue; // she did in the recording
    S.log.filter(e => e.type === 'cast' && e.u === 2).slice(0, 4).forEach((e, n) => casts[n].push(e.t)); for (const n in deaths) deaths[n].push(S.units.find(u => u.name === n).stats.diedAt);
  }
  [4.2, 9.0, 13.8, 18.6].forEach((t, n) => near(mid(casts[n]), t, 0.3)); for (const [n, t] of Object.entries({ Kennen: 11.1, Nasus: 14.5, Lillia: 19.6, Seraphine: 23.8 })) near(mid(deaths[n]), t, 1.5);
});

test('Briar gets no Mana from her fast attacks, Karthus recasts on a kill, Evelynn starts untargetable', () => {
  const S = build(prepare(spec([one('Briar', { star: 3 })], [one('Leona', { star: 3 })]), patch, files), 1, true), b = S.units[0]; let seen = 0;
  const launch = S.launch.bind(S); S.launch = (u, t) => { const f = u.frenzy, m = u.mana; launch(u, t); if (u === b && f) { seen++; assert.ok(u.mana <= m); } }; S.run(); assert.ok(seen >= 3);
  const T = ready(build(prepare(spec([one('Karthus', { row: 4 })], [one('Neeko', { col: 3 }), one('Zoe', { col: 5 })]), patch, files), 1)), k = T.units[0]; T.units[1].hp = T.units[2].hp = 1; k.target = T.units[1];
  k.ability.run(T, k, k.target); for (let n = 0; n < 90; n++) { T.tick++; T.time = T.tick * T.dt; const q = T.queue.get(T.tick) ?? []; T.queue.delete(T.tick); q.forEach(f => f()); } assert.ok(T.units[1].dead && T.units[2].dead);
  const E = build(prepare(spec([one('Evelynn')], [one('Leona')]), patch, files), 1, true); E.run(); assert.ok(E.log.some(e => e.type === 'dash' && e.u === 0)); assert.ok(!E.log.some(e => e.type === 'damage' && e.v === 0 && e.kind === 'attack' && e.t < 15));
});

test('K/DA: shields come at the start and again at 8 seconds', () => {
  const S = build(prepare(spec([one('Lillia', { star: 3 }), one('Gragas', { col: 3 })], [one('Leona'), one('Braum', { col: 3 })]), patch, files), 1, true); S.run();
  const t = S.log.filter(e => e.type === 'shield' && e.v === 0 && e.dur === 8).map(e => e.t); assert.equal(t.length, 2); near(t[0], 0, 0.05); near(t[1], 8.1, 0.05);
});

test('Beach Pop: the instrument empowers those beside it, and does nothing else', () => {
  const go = instruments => build(prepare(spec([], [one('Leona'), one('Sett', { col: 3 })], { a: { options: { instruments }, units: [one('Taric', { col: 3 }), one('Zoe', { row: 4, col: 1 }), one('Renekton', { col: 5 })] } }), patch, files), 1, true);
  const S = go([{ row: 1, col: 4 }]), [t, z, r] = S.units; near(t.s.as, 0.25); near(r.s.as, 0.25); near(z.s.as, 0); near(t.s.armor, go([]).units[0].s.armor);
  const heals = []; S.heal = (a, b) => { heals.push([S.time, b.name]); }; S.run(); assert.ok(heals.some(([w, n]) => n === 'Taric' && Math.abs(w - 3.1) < 0.05)); assert.ok(!S.log.some(e => e.kind === 'knock up')); assert.throws(() => go([{ row: 9, col: 4 }]), /row 9/); assert.throws(() => go([{ row: 1, col: 3 }]), /Taric/);
});

test('Beach Pop and Rock put their summons on the board themselves, and only while they are active (agrim)', () => {
  const team = (units, options) => prepare(spec([], [one('Leona')], { a: { units, options } }), patch, files).teams[0].opt;
  const beach = [one('Taric', { col: 3 }), one('Zoe', { row: 4, col: 1 }), one('Renekton', { col: 5 })];
  assert.deepEqual(team(beach).instruments, [{ row: 1, col: 4 }], 'between the two it can help'); assert.deepEqual(team(beach, { instruments: [{ row: 3, col: 2 }, { row: 4, col: 7 }] }).instruments, [{ row: 3, col: 2 }], 'a chosen hex stays, and there is one at (3)');
  assert.deepEqual(team(beach.slice(1), { instruments: [{ row: 1, col: 5 }] }).instruments, [], 'none without the trait, wherever the board says one is');
  const five = team([...beach, one('Ashe', { row: 4, col: 3 }), one('Syndra', { row: 4, col: 5 })]).instruments; assert.equal(five.length, 2); assert.notDeepEqual(five[0], five[1]);
  const rock = [one('Swain', { col: 4 }), one('Olaf', { col: 3 }), one('Camille', { col: 5 })], on = (units, options) => build(prepare(spec([], [one('Leona')], { a: { units, options } }), patch, files)).units.filter(u => u.name === 'Infernal Idol');
  assert.equal(on(rock)[0].hex, fromSeat(0, 1, 2)); assert.equal(on(rock, { idol: { row: 4, col: 7 } })[0].hex, fromSeat(0, 4, 7)); assert.equal(on(rock.slice(1), { idol: { row: 4, col: 7 } }).length, 0); assert.throws(() => on(rock, { idol: { row: 1, col: 4 } }), /Swain/);
  assert.deepEqual(traitSummons([{ row: 2, col: 2, traits: [] }], { Rock: 1 }, { idol: { row: 2, col: 2 } }).idol, { row: 1, col: 4 }, 'the board editor moves him when a champion takes his hex');
});
test('the Infernal Idol: a blast through a line at Rock (5), and two bolts every 3s at Rock (7)', () => {
  const names = ['Swain', 'Olaf', 'Camille', 'Varus', 'Locke', 'Vayne', 'Pyke'], go = n => { const S = ready(board({ options: { idol: { row: 1, col: 4 } }, units: names.slice(0, n).map((champion, i) => ({ champion, star: 1, row: 4, col: i + 1 })) }, { units: [{ champion: 'Sett', star: 1, row: 1, col: 4 }, { champion: 'Braum', star: 1, row: 1, col: 5 }, { champion: 'Leona', star: 1, row: 4, col: 1 }] })); return { S, idol: S.units.find(u => u.name === 'Infernal Idol') }; };
  assert.ok(!go(4).idol.usesMana); const { S, idol } = go(5); assert.equal(idol.star, 3); assert.equal(idol.mana, 10); assert.equal(idol.base.maxMana, 70);
  const foes = S.units.filter(u => u.team === 1); for (const u of foes) { u.s.mr = 0; u.hooks = {}; u.hp = u.maxHp = u.base.hp = 9000; } idol.hp = 1; idol.ability.run(S, idol, foes[0]);
  const hits = S.log.filter(e => e.type === 'damage' && e.u === idol.i); assert.ok(hits.length >= 1); near(hits[0].amt, 450, 1); if (hits[1]) near(hits[1].amt, 270, 1); near(idol.hp, 201, 1);
  const B = go(7); assert.equal(B.idol.star, 4); for (const u of B.S.units) { u.canAttack = false; u.usesMana = false; u.base.hp = u.hp = u.maxHp = 90000; u.s.mr = 0; } const swain = B.S.units[0], sett = B.S.units.find(u => u.name === 'Sett');
  B.S.after(1, () => B.S.damage(swain, sett, 1000, 'true', 'item')); B.S.after(8, () => { B.S.over = { winner: -1, time: 8 }; }); B.S.run();
  const bolts = B.S.log.filter(e => e.by === 'Rock'); assert.equal(bolts.length, 2, 'one volley: nothing to repeat after it'); near(bolts[0].t, 3.1, 0.05); near(bolts.find(e => e.v === sett.i).amt / (1 - 0), 180, 40);
});
test('Pentakill: a ghoul joins where an enemy is executed, as many as the trait allows', () => {
  const go = n => { const S = ready(board({ units: ['Gnar', 'Olaf', 'Karthus', 'Viego', 'Kayle', 'Yorick', 'Mordekaiser'].slice(0, n).map((champion, i) => ({ champion, star: 1, row: 4, col: i + 1 })) }, { units: ['Sett', 'Braum', 'Leona', 'Taric', 'Gragas', 'Annie'].map((champion, i) => ({ champion, star: 1, row: 1, col: i + 1 })) })), foes = S.units.filter(u => u.team === 1), low = e => { e.hooks = {}; e.hp = e.maxHp * 0.12; S.damage(S.units[0], e, e.maxHp * 0.05, 'true', 'item'); }; S.tick = 1; S.time = S.dt; return { S, foes, low, joined: () => S.units.filter(u => u.late) }; };
  const { S, foes, low, joined } = go(3), alive = S.alive[0]; for (const e of foes.slice(0, 3)) low(e);
  assert.deepEqual(joined().map(u => [u.name, u.hex, u.team]), foes.slice(0, 2).map(e => ['Pentakill Ghoul', e.hex, 0])); assert.equal(S.alive[0], alive + 2); assert.ok(foes[0].dead && foes[1].dead && !foes[2].dead);
  const [g] = joined(); assert.equal(g.maxHp, 500, 'stage 4'); near(S.attackSpeed(g), 2.4, 0.01); near(S.attackDamage(g), 25, 0.01);
  const last = go(3); for (const e of last.foes.slice(1)) { e.hooks = {}; last.S.kill(e, null); } last.low(last.foes[0]); assert.equal(last.S.over.winner, 0); assert.equal(last.joined().length, 0, 'nobody left to fight');
  // Seven: the first is the Iron Maiden. Her team's fifth kill brings her back and speeds everyone up.
  const q = go(7), [gnar] = q.S.units, as = gnar.s.as; q.low(q.foes[0]); q.low(q.foes[1]); const [m, second] = q.joined(); assert.equal(m.name, 'The Iron Maiden'); assert.equal(m.maxHp, 1750); assert.equal(second.name, 'Pentakill Ghoul');
  const extra = q.S.addUnit({ team: 1, name: 'x', role: 'Fighter', hex: 55, hp: 1e5, ad: 1, attackSpeed: 1, range: 1 }); q.S.kill(m, null); for (const e of q.foes.slice(2)) if (!e.dead) { e.hooks = {}; q.S.kill(e, null); }
  for (const l of [...q.S.queue.values()]) for (const f of l) if (!q.S.over) f(); assert.ok(!m.dead && m.hp === m.maxHp && !extra.dead); near(gnar.s.as - as, 0.3, 0.01);
});
test('ghouls get one row a team in the summary, however many joined', () => {
  const P = loadFight(new URL('../../vod-fights/blind_2026-12-24b/4-1.json', import.meta.url).pathname), res = runMany(P, { runs: 12 }), s = summarise(P, res), rows = s.units.filter(u => u.late);
  assert.deepEqual(rows.map(u => u.team + u.name), ['aPentakill Ghoul']); assert.ok(rows[0].damage.typical > 0); assert.ok(res.some(r => r.units.filter(u => u.late).length > 1)); assert.equal(s.units.length, P.teams[0].units.length + P.teams[1].units.length + 1);
});

test('Kayn: his Heartsteel form drops aggro at 70% Health, only with the bias', () => {
  for (const biases of [[], ['Kayn']]) { const x = spec([one('Kayn')], [one('Leona')]); x.a.options = { biases }; const S = build(prepare(x, patch, files), 1, true); S.run(); assert.equal(S.log.some(e => e.type === 'untargetable'), biases.length > 0); }
});

test('same seed, same fight; units never share a hex', () => {
  const P = loadFight(new URL('../fights/example.json', import.meta.url).pathname.replace(/^/, '')), a = build(P, 7, true), b = build(P, 7, true); a.run(); b.run(); assert.deepEqual(a.log, b.log);
  const S = build(P, 3); const act = S.act.bind(S); S.act = u => { act(u); const h = S.units.filter(k => !k.dead).map(k => k.hex); assert.equal(new Set(h).size, h.length); for (const k of S.units) if (!k.dead) assert.equal(S.grid[k.hex], k.i); assert.equal(S.grid.filter(g => g >= 0).length, h.length); }; S.run();
});

test('a mirror match is close to 50/50', () => {
  const t = loadFight(new URL('../fights/example.json', import.meta.url).pathname).spec.a, P = prepare({ patch: '19.2b', stage: 3, a: t, b: t }, patch, files), n = 1200, s = summarise(P, runMany(P, { runs: n }));
  assert.ok(Math.abs(s.win_share.a - s.win_share.b) < 0.09, JSON.stringify(s.win_share));
});

test('every champion runs at every star level', () => {
  for (const c of patch.champions) for (const star of [1, 2, 3]) {
    const P = prepare(spec([one(c.id, { star })], [one('Leona', { star: 3 }), one('Neeko', { row: 4 })]), patch, files), S = build(P, 1), o = S.run();
    assert.ok(Number.isFinite(o.time)); for (const u of S.units) for (const k of ['hp', 'mana', 'x', 'maxHp']) assert.ok(Number.isFinite(u[k]), `${c.name} ${star}: ${u.name} ${k} is ${u[k]}`); for (const u of S.units) assert.ok(u.hp <= u.maxHp && Number.isFinite(u.stats.damage));
  }
});

test('every item runs, and stats are read from the tooltip', () => {
  assert.deepEqual(statLine('300 20 Armor 20% Crit Chance'), [['flatHp', 300], ['armor', 20], ['crit', 0.2]]);
  for (const it of patch.items) { const P = prepare(spec([one('Kayn', { items: [it.id] })], [one('Lillia'), one('Neeko', { row: 4 })]), patch, files), S = build(P, 2); S.run(); for (const u of S.units) assert.ok(Number.isFinite(u.stats.damage) && Number.isFinite(u.hp), it.name); }
  for (const it of patch.items.filter(i => i.group === 'Completed items')) { const P = prepare(spec([one('Kayn', { items: [it.id] })], [one('Lillia')]), patch, files); assert.equal(P.notes.items.size, 0, it.name); }
});

test('every trait runs at every tier, on real boards', () => {
  for (const t of patch.traits.filter(t => t.type !== 'unique')) {
    const who = patch.champions.filter(c => c.traits.includes(t.name)), S0 = 10; if (!who.length) continue;
    for (let n = 1; n <= Math.min(S0, who.length); n++) { const P = prepare(spec(who.slice(0, n).map((c, k) => ({ champion: c.id, star: 2, row: 1 + (k / 7 | 0), col: 1 + k % 7 })), [one('Leona'), one('Neeko', { row: 4 })]), patch, files), S = build(P, 1); S.run(); for (const u of S.units) assert.ok(Number.isFinite(u.hp) && Number.isFinite(u.stats.damage), t.name); }
  }
});

test('tooltip numbers: Bodyguard (2), Arcanist (2), Swiftstriker (3)', () => {
  let S = build(prepare(spec([one('Lillia', { col: 1 }), one('Kennen', { col: 2 }), one('Kayn', { col: 3 })], [one('Leona')]), patch, files)); 
  const base = n => patch.champions.find(c => c.name === n).stats; near(S.units[0].s.armor, base('Lillia').armor + 15 + 22); near(S.units[2].s.armor, base('Kayn').armor + 15);
  S = build(prepare(spec([one('Ziggs', { col: 1 }), one('Zoe', { col: 2 }), one('Kayn', { col: 3 })], [one('Leona')]), patch, files)); near(S.units[0].s.ap, 0.25); near(S.units[2].s.ap, 0.12);
});

test('compare: an ordinary run is normal, a freak result is flagged', () => {
  const P = loadFight(new URL('../fights/example.json', import.meta.url).pathname), res = runMany(P, { runs: 300 }), s = summarise(P, res);
  const usual = s.win_share.a > s.win_share.b ? 'a' : 'b', seen = compare(P, res, { winner: usual, seconds: s.seconds.typical }); assert.ok(seen.every(c => c.verdict === 'normal'));
  assert.equal(compare(P, res, { seconds: 5 })[0].verdict, 'unlikely to be fight randomness');
});

test('first targets are picked before anyone moves', () => {
  // agrim's round 2-5: the casters opened on Annie, though Lillia stepped closer to them right away.
  const P = loadFight(new URL('../fights/real/2026-12-22_2-5.json', import.meta.url).pathname);
  for (let seed = 1; seed <= 20; seed++) { const S = build(P, seed); S.run(); for (const n of ['Syndra', 'Zoe', 'Karthus']) assert.equal(S.units.find(u => u.team === 0 && u.name === n).stats.first, 'Annie'); }
});

test('emblems: extra effects, and the missing ones are listed', () => {
  const go = item => { const P = prepare(spec([one('Lucian', { row: 3, items: [item] })], [one('Sett'), one('Nasus', { col: 3 })]), patch, files), S = build(P, 1, true); S.run(); return { P, S, u: S.units[0], hits: S.log.filter(e => e.type === 'damage' && e.u === 0 && e.by === item) }; };
  let r = go('Swiftstriker Emblem'); assert.ok(r.hits.length > 3); near(r.hits[0].amt, 33, 0.05); // stage 4
  r = go('Frontman Emblem'); assert.ok(r.hits.length >= 1 && r.hits[0].t >= 5); for (let k = 1; k < r.hits.length; k++) assert.ok(r.hits[k].t - r.hits[k - 1].t >= 5 - 1e-6);
  assert.deepEqual(simplified(go('Heartsteel Emblem').P).items_with_stats_only, ['Heartsteel Emblem']); assert.deepEqual(simplified(r.P).items_with_stats_only, []);
});

test("Evelynn's openings land where they did in agrim's recording", () => {
  // [her row, col] [target row, col] [hexes she may land on]; seats are each side's own view
  for (const [e, t, ok] of [[[2, 3], [1, 5], [[2, 4], [2, 5]]], [[3, 4], [1, 5], [[2, 5]]], [[3, 4], [1, 4], [[2, 3]]]]) for (let seed = 1; seed <= 6; seed++) {
    const S = build(prepare(spec([one('Leona', { row: t[0], col: t[1] })], [one('Evelynn', { row: e[0], col: e[1] })]), patch, files), seed, true); S.run();
    const d = S.log.find(x => x.type === 'dash' && x.u === 1); assert.ok(d && ok.some(([r, c]) => fromSeat(0, r, c) === d.to));
  }
  // Round 2-5: Illaoi steps up to her, Renekton is on the hex behind him, so she stays put and hits Illaoi.
  let stayed = 0; const P = loadFight(new URL('../fights/real/2026-12-22_2-5.json', import.meta.url).pathname);
  for (let seed = 1; seed <= 40; seed++) {
    const S = build(P, seed, true), at = n => S.units.find(u => u.name === n).i, E = at('Evelynn'), I = at('Illaoi'); S.run();
    if (S.log.find(x => x.type === 'move' && x.u === I && x.t < 0.1)?.to !== fromSeat(0, 1, 6) || S.log.some(x => x.type === 'move' && x.u === at('Renekton') && x.t < 0.1)) continue;
    stayed++; assert.ok(!S.log.some(x => x.type === 'dash' && x.u === E && x.t < 1)); assert.equal(S.log.find(x => x.type === 'damage' && x.u === E).v, I);
  }
  assert.ok(stayed > 0);
});

test('of equally short ways, a unit takes the first direction in the order that lies on any of them', () => {
  const rules = resolveRules(files, 'set19').values; let several = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const S = fight(), rand = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(seed), u = unit(S, 0, 4, 1 + (rand() * 7 | 0)), e = unit(S, 1, 2, 1 + (rand() * 7 | 0));
    for (let k = 0; k < 10; k++) { const h = 7 + (rand() * 42 | 0); if (S.grid[h] === -1) unit(S, h % 2, 1, 1, { hex: h }); }
    const free = h => S.grid[h] === -1, by = (a, b) => DIST[a][b] === 1, D = new Array(N).fill(Infinity), all = [...Array(N).keys()];
    for (const h of all) if (free(h) && by(h, e.hex)) D[h] = 0;
    for (let k = 0; k < N; k++) for (const h of all) if (free(h)) for (const n of all) if (by(h, n) && D[n] + 1 < D[h]) D[h] = D[n] + 1;
    const next = all.filter(h => by(u.hex, h) && free(h)), least = Math.min(...next.map(h => D[h])); if (least === Infinity || by(u.hex, e.hex)) continue;
    const good = next.filter(h => D[h] === least), at = h => rules.path_direction_order.indexOf(direction(u.hex, h)); if (good.length > 1) several++;
    assert.equal(S.route(u, all.filter(h => by(h, e.hex))).step, good.sort((a, b) => at(a) - at(b))[0], `board ${seed}`);
  }
  assert.ok(several > 10);
});

test('Gwen dashes to her first target, onto the hex a teammate just left, and stays put when it is in range', () => {
  const first = (g, ...mates) => { const S = build(prepare(spec([one('Gwen', { row: g[0], col: g[1] }), ...mates], [one('Leona', { row: 1, col: 4 })]), patch, files), 1, true); S.run(); return S.log.find(e => ['dash', 'move'].includes(e.type) && e.u === 0 && e.t < 0.2); };
  const d = first([3, 4], one("K'Sante", { row: 2, col: 4 })); assert.equal(d.type, 'dash'); // K'Sante sets off from the hex she lands on
  assert.ok(Math.abs(d.to - d.from) <= 7, 'one row forward'); assert.equal(first([2, 4]), undefined);
});

test("round 2-5: Karthus goes Annie, Gragas, Evelynn when it opens as agrim's did", () => {
  const [P, luck] = recorded25(); let n = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const S = build(P, seed, true, luck), by = x => S.units.find(u => u.name === x); S.run();
    if (by('Renekton').stats.first !== 'Lillia' || by('Illaoi').stats.first !== 'Annie') continue;
    n++; assert.deepEqual(S.log.filter(e => e.type === 'target' && e.u === by('Karthus').i).slice(0, 3).map(e => S.units[e.v].name), ['Annie', 'Gragas', 'Evelynn']);
  }
  assert.ok(n > 0);
});

test("Zoe's ball: hits whoever is in its path when it gets there, and flies on after she dies", () => {
  const go = (walk, dies) => { const S = build(prepare(spec([one('Zoe', { row: 4, col: 4 })], [one('Leona', { row: 1, col: 1 }), one('Neeko', { row: 4, col: 4 })]), patch, files), 1), [z, l, n] = S.units, hits = [];
    S.damage = (u, e) => { hits.push(e.name); return 1; }; z.ability.run(S, z, n);
    for (let k = 1; k < 60 && !hits.length; k++) { S.tick = k; S.time = k * S.dt; if (k === 18) { if (walk) { l.x = (z.x + n.x) / 2; l.y = (z.y + n.y) / 2; } if (dies) z.dead = true; } const q = S.queue.get(k) ?? []; S.queue.delete(k); q.forEach(f => f()); } return hits; };
  assert.deepEqual(go(false, false), ['Neeko']); assert.deepEqual(go(true, false), ['Leona']); assert.deepEqual(go(false, true), ['Neeko']);
});

test("round 2-5: Zoe's second ball passes Evelynn and hits Neeko", () => {
  const [P, luck] = recorded25(); let n = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const S = build(P, seed, true, luck), by = x => S.units.find(u => u.name === x), Z = by('Zoe').i; S.run(); if (by('Renekton').stats.first !== 'Lillia' || by('Illaoi').stats.first !== 'Annie') continue;
    const casts = S.log.filter(e => e.type === 'cast' && e.u === Z); if (!casts[1]) continue;
    const hit = S.log.find(e => e.type === 'damage' && e.kind === 'ability' && e.u === Z && e.t > casts[1].t); if (!hit) continue; n++; assert.equal(hit.v, by('Neeko').i);
  }
  assert.ok(n > 0);
});

test('4 range reaches 4.58 hexes in a straight line but not 5.29, and 1 range only reaches neighbours', () => {
  const first = (n, row, col, to) => { const S = build(prepare(spec([one('Leona', { row: to[0], col: to[1] })], [one(n, { row, col })]), patch, files), 1), [e, u] = S.units; return S.inRange(u, e); };
  assert.equal(first('Neeko', 4, 1, [2, 5]), true); assert.equal(first('Seraphine', 4, 7, [1, 5]), false);
  assert.equal(first('Sett', 1, 4, [1, 4]), true); assert.equal(first('Sett', 1, 4, [2, 4]), false);
});

test('bad input says what is wrong', () => {
  assert.throws(() => prepare(spec([one('Lilia')], [one('Leona')]), patch, files), /No champion called/);
  assert.throws(() => prepare(spec([one('Kayn', { row: 5 })], [one('Leona')]), patch, files), /off the board/);
  assert.throws(() => prepare(spec([one('Kayn')], [one('Leona')]), patch, files, { cast_tme: 1 }), /No rule called/);
});

test("round 3-1: Swain sets out for Katarina and stays on her with Lillia beside him, as in agrim's fight", () => {
  // Who gets the contested hexes is forced to match: by itself the sim lets Katarina act before Swain, which this fight contradicts.
  const P = loadFight('fights/real/2026-12-22_3-1.json'), luck = readLuck(P, { first_to_hex: P.spec.vod.luck.first_to_hex }); let seen = 0;
  for (let s = 1; s <= 60; s++) {
    const S = build(P, s, true, luck), U = S.units, at = (n, t) => U.find(u => u.team === t && u.name === n); S.run();
    const moved = u => S.log.some(e => e.type === 'move' && e.u === u.i && e.t < 1);
    if (!moved(at('Lillia', 1)) || moved(at('Katarina', 1)) || !moved(at('Swain', 0)) || moved(at('Renekton', 0))) continue;
    seen++; assert.equal(at('Swain', 0).stats.first, 'Katarina');
  }
  assert.ok(seen > 5, `${seen} runs opened that way`);
});

test('matched runs: forced luck is obeyed, the rest stays random, and 3-1 lines up with the recording', () => {
  const P = loadFight('fights/real/2026-12-22_3-1.json'), L = readLuck(P, P.spec.vod.luck);
  for (let s = 1; s <= 20; s++) {
    const S = build(P, s, true, L); S.run();
    const swain = S.log.filter(e => e.type === 'damage' && e.kind === 'attack' && e.u === 1).slice(0, 8).map(e => (e.crit ? '1' : '0')).join('');
    assert.equal(swain, '00000010'.slice(0, swain.length)); assert.ok(!S.log.some(e => e.type === 'move' && e.u === 0 && e.t < 1), 'Renekton lost his hex');
  }
  const m = lineUp(P, P.spec.vod, { runs: 60 }), at = (who, kind, n = 1) => m.rows.find(r => r.who === who && r.kind === kind && r.n === n);
  assert.equal(m.odds[0].share, 0); // the sim's turn order never opens this way, so this fight counts against that rule
  for (const who of ['b:Katarina', 'b:Lillia', 'b:Jax']) assert.ok(Math.abs(at(who, 'death').simT - at(who, 'death').t) < 0.4, who);
  for (const n of [1, 2, 3, 4]) assert.ok(Math.abs(at('a:Syndra', 'cast', n).simT - at('a:Syndra', 'cast', n).t) < 0.4, `Syndra cast ${n}`);
  assert.throws(() => readLuck(P, { first_to_hex: [['a:Annie', 'b:Jax']] }), /not in this fight/);
});
test("Renata's Toxin takes two unpoisoned enemies first, and Syndra's ball bounces to the farthest", () => {
  const P = loadFight('fights/real/2026-12-22_3-1.json'), S = build(P, 1, true, readLuck(P, P.spec.vod.luck)); S.run();
  const first = S.log.filter(e => e.type === 'debuff' && e.kind === 'captivated' && S.units[e.u].name === 'Renata Glasc').slice(0, 6).map(e => S.units[e.v].name);
  // Karthus and Zoe are equally far from Renekton, so either may come first; nobody gets it twice while another has none.
  assert.deepEqual([first[0], first[3]], ['Renekton', 'Renekton']); assert.deepEqual(first.filter(n => n !== 'Renekton').sort(), ['Karthus', 'Swain', 'Syndra', 'Zoe']);
  assert.ok(!S.log.some(e => e.type === 'damage' && e.kind === 'ability' && e.u === 4 && S.units[e.v].name === 'Katarina'));
});

test("Evelynn has the hex behind a standing target before another unit can walk there (K/DA Tocker's run, 2-3)", () => {
  const S = build(prepare(JSON.parse(readFileSync(new URL('../../vod-fights/tockers_2026-12-24b/2-3.json', import.meta.url))), patch, files), 1, true), at = (n, team) => S.units.find(u => u.name === n && u.team === team).i, eve = at('Evelynn', 0); S.run();
  const place = (i, t) => { const [x, y] = S.frames.find(f => f[0] >= t + 0.099)[1][i]; let best = 0; for (let h = 0; h < 56; h++) if (Math.hypot(X[h] - x, Y[h] - y) < Math.hypot(X[best] - x, Y[best] - y)) best = h; const r = 4 - Math.round(Y[best] / (Math.sqrt(3) / 2)); return `${r}.${Math.round(r % 2 ? X[best] + 1 : X[best] + 0.5)}`; };
  assert.equal(place(eve, 0.4), '-1.2');
});

test('round 2-6: Evelynn lands on b r2c3 when Katarina stands beside her target', () => {
  const S = build(prepare(spec([{ champion: 'Evelynn', row: 1, col: 2 }], [{ champion: 'Lillia', row: 1, col: 4 }, { champion: 'Katarina', row: 1, col: 3 }]), patch, files), 1, true); S.run();
  assert.equal(S.log.find(e => e.type === 'dash').to, fromSeat(1, 2, 3));
});

test("K/DA's cheaper casts come again at 8s, so Evelynn needs 4, 4, 3, 3 and 4 attacks for her casts in 2-5", () => {
  const P = loadFight('fights/real/2026-12-22_2-5.json'), S = build(P, 1, true, readLuck(P, P.spec.vod.luck)), eve = S.units.find(u => u.name === 'Evelynn'), casts = [], base = eve.base.maxMana;
  S.on(eve, 'cast', () => casts.push(eve.stats.attacks)); S.after(7, () => near(S.maxMana(eve), base * 0.92)); S.after(9, () => near(S.maxMana(eve), base * 0.92 ** 2)); S.run();
  assert.deepEqual(casts.slice(0, 5).map((n, i) => n - (casts[i - 1] ?? 0)), [4, 4, 3, 3, 4]);
});

test("Syndra's launches in 3-1 come long, short, and start over after a cast, as read from agrim's game", () => {
  const P = loadFight('fights/real/2026-12-22_3-1.json'), S = build(P, 1, true, readLuck(P, P.spec.vod.luck)), u = S.units.find(x => x.team === 0 && x.name === 'Syndra'), at = [];
  S.on(u, 'attack', () => at.push(S.time)); S.run();
  [0.20, 1.27, 2.07, 5.17, 6.20, 9.13, 10.20, 11.03].forEach((t, i) => near(at[i], t, 0.25));
});
test('matched runs: a landing hex the sim could not pick is not forced', () => {
  const P = loadFight('fights/real/2026-12-22_2-6.json'), land = h => { const S = build(P, 1, true, readLuck(P, { teleports: { 'a:Evelynn': h } })); S.run(); return S.log.find(e => e.type === 'dash').to; };
  assert.equal(land('b r2c3'), fromSeat(1, 2, 3)); assert.equal(land('b r2c4'), fromSeat(1, 2, 3)); assert.throws(() => land('r2c3'), /landing hex/);
});

test("Mana from a hit is rounded in two parts, so Annie's first 7.7s in 2-6 are only her own attacks", () => {
  const burns = { tank_mana_from_damage_over_time: true }; // Toxin's small ticks are what the rounding shows on
  for (const [over, want] of [[{}, 45], [burns, 45], [{ ...burns, tank_mana_rounded: false }, null]]) {
    const S = build(loadFight('fights/real/2026-12-22_2-6.json', { overrides: over }), 1), u = S.units.find(x => x.name === 'Annie'); let m; S.after(7.8, () => { m = u.mana; }); S.run();
    if (want) near(m, want); else assert.ok(m > 45.5);
  }
  const S = build(loadFight('fights/real/2026-12-22_2-5.json'), 1);
  assert.deepEqual([0.5, 0.75, 1.5, 1.61, 3.52].map(x => S.manaPart(x)), [0, 1, 1, 2, 4]);
});

test('a burn gives a Tank no Mana, the same damage from an attack does', () => {
  const S = build(loadFight('fights/real/2026-12-22_2-5.json'), 1), tank = S.units.find(u => u.role === 'Tank' && u.usesMana), foe = S.units.find(u => u.team !== tank.team);
  let burn, attack;
  S.after(0.3, () => { const gain = kind => { const m = tank.mana; S.damage(foe, tank, 100, 'magic', kind); return tank.mana - m; }; burn = gain('burn'); attack = gain('attack'); }); S.run();
  near(burn, 0); assert.ok(attack > 0);
});

const recorded25 = () => { const f = 'fights/real/2026-12-22_2-5.json', P = loadFight(f); return [P, readLuck(P, JSON.parse(readFileSync(f)).vod.luck)]; };

test("round 2-5: Renekton's first spin does 251 to Lillia, and Evelynn's first burst reaches him behind Illaoi", () => {
  const [P, luck] = recorded25(), S = build(P, 2, true, luck), by = x => S.units.find(u => u.name === x).i; S.run();
  const hits = (u, v) => S.log.filter(e => e.type === 'damage' && e.kind === 'ability' && e.u === by(u) && e.v === by(v));
  near(Math.floor(hits('Renekton', 'Lillia')[0].amt), 251); assert.ok(Math.abs(hits('Evelynn', 'Renekton')[0].t - 4.9) < 0.1);
});

test("round 2-5: with the recording's luck, the enemy Lillia casts within 0.3s of the real 7.7s and Illaoi within 0.7s of 8.3s", () => {
  const [P, luck] = recorded25();
  let near83 = 0; // a rare lucky crit can bring Illaoi's cast forward
  for (let seed = 1; seed <= 20; seed++) { const S = build(P, seed, true, luck), first = n => S.log.find(e => e.type === 'cast' && S.units[e.u].name === n).t; S.run(); assert.ok(Math.abs(first('Lillia') - 7.7) < 0.3); near83 += Math.abs(first('Illaoi') - 8.3) < 0.7; }
  assert.ok(near83 >= 18, `${near83} of 20`);
});

test("Adaptive Helm also raises the starting Mana other items give: agrim's Renekton opens at 83", () => {
  for (const r of ['2-5', '3-1']) near(build(loadFight(`fights/real/2026-12-22_${r}.json`), 1).units.find(x => x.name === 'Renekton' && x.team === 0).mana, 83);
});

test('Illbeats: 10 Decibels go to Health, in full for Illbeats champions and half for the rest', () => {
  const go = options => build(prepare(spec([one('Illaoi'), one('Draven', { row: 4, col: 1 }), one('Gnar', { row: 4, col: 5 })], [one('Leona')], options ? { a: { options, units: [one('Illaoi'), one('Draven', { row: 4, col: 1 }), one('Gnar', { row: 4, col: 5 })] } } : {}), patch, files), 1).units;
  const [i, d, g] = go(); near(i.s.pctHp, 0.16); near(d.s.pctHp, 0.16); near(g.s.pctHp, 0.08); near(d.s.ad, 0);
  const [, d2, g2] = go({ mixer: { ad: 10 } }); near(d2.s.pctHp, 0); near(d2.s.ad, 0.28); near(g2.s.ad, 0.14);
});

// One cast at 1 star, no bonuses, against four enemies who have no resistances and don't act.
function oneCast(name, { hp = 20000, tweak } = {}) {
  const patch = loadPatch('19.2b'), melee = patch.champions.find(c => c.name === name).stats.range === 1;
  const P = prepare({ patch: '19.2b', stage: 1, a: { level: 3, units: [{ champion: name, star: 1, row: melee ? 1 : 2, col: 4 }] }, b: { level: 3, units: ['Yunara', 'Varus', 'Ziggs', 'Karthus'].map((n, i) => ({ champion: n, star: 1, row: i < 3 ? 1 : 2, col: 3 + i % 3 })) } }, patch, loadRules(), {});
  const S = build(P, 3, true), u = S.units[0]; u.s.crit = u.s.ad = u.s.ap = u.s.amp = 0; u.base.hp = hp; S.refreshHp(u);
  for (const e of S.units.slice(1)) { e.base.hp = 100000; S.refreshHp(e); e.s.armor = e.s.mr = 0; e.canAttack = e.canMove = e.usesMana = false; e.ability = null; e.hooks = {}; }
  u.mana = S.maxMana(u); S.R = { ...S.R, overtime_start: 6, overtime_length: 0 }; tweak?.(S, u); S.run();
  const end = S.log.filter(e => e.type === 'cast' && e.u === 0)[1]?.t ?? 99, hits = S.log.filter(e => e.type === 'damage' && e.u === 0 && e.t < end && e.kind === 'ability' && !e.by);
  const sum = l => Math.round(l.reduce((a, e) => a + e.amt, 0)); return { S, u, total: sum(hits), on: n => sum(hits.filter(e => S.units[e.v].name === n)), healed: sum(S.log.filter(e => e.type === 'heal' && e.v === 0 && e.t < end)) };
}
test('every champion has its own code and survives a fight with finite numbers at 1, 2 and 3 stars', () => {
  const patch = loadPatch('19.2b'), rules = loadRules(), foes = ['Sett', 'Illaoi', 'Lillia', 'Neeko', 'Zoe', 'Gnar'];
  for (const c of patch.champions) for (const star of [1, 2, 3]) {
    const P = prepare({ patch: '19.2b', stage: 4, a: { units: [{ champion: c.name, star, row: c.stats.range > 1 ? 4 : 1, col: 4 }, ...['Taric', 'Annie'].filter(n => n !== c.name).map((n, i) => ({ champion: n, star: 2, row: 1, col: 3 + 2 * i }))], options: { biases: [c.name] } }, b: { units: foes.filter(n => n !== c.name).map((n, i) => ({ champion: n, star: 2, row: i < 3 ? 1 : 4, col: i + 1 })) } }, patch, rules, {});
    assert.equal(P.notes.standin.size, 0, `${c.name} still uses a simple version`);
    const S = build(P, star); S.run(); for (const u of S.units) for (const x of [u.hp, u.maxHp, u.mana, u.stats.damage]) assert.ok(Number.isFinite(x), `${c.name} ${star}-star gave ${u.name} a broken number`);
  }
});
test('one cast does what the ability text says', () => {
  const near = (x, y, what) => assert.ok(Math.abs(x - y) <= 3, `${what}: ${x}, the text says ${y}`);
  near(oneCast('Ezreal').on('Varus'), 230, 'Ezreal'); near(oneCast('Ezreal').on('Ziggs'), 76, 'Ezreal beside');
  const d = oneCast('Draven'); near(d.total, 155 + 3 * 140, 'Draven'); near(d.on('Ziggs'), 105, 'Draven vortex');
  const mf = oneCast('Miss Fortune', { tweak: S => { S.R.overtime_start = 20; } }), ball = mf.S.log.filter(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability').slice(0, 12).map(e => Math.round(e.amt)); assert.ok(ball.length >= 3, 'Miss Fortune hits several times'); assert.deepEqual(ball.slice(0, 7), [165, 116, 81, 57, 40, 33, 33].slice(0, ball.length), 'Miss Fortune');
  near(oneCast('Akali (True Damage)').total, 550 + 560, 'Akali'); near(oneCast('Yone').total, 10 * 42 + 235, 'Yone'); near(oneCast('Xayah').total, 780, 'Xayah');
  near(oneCast('Lee Sin').on('Varus'), 215 + 290, 'Lee Sin'); near(oneCast('Vi').on('Varus'), 650, 'Vi'); near(oneCast('Alune').total, 315 + 340, 'Alune');
  const low = { tweak: (S, u) => S.after(0.02, () => { u.hp = 1000; }) }; near(oneCast('Zac', low).healed, 475 + 0.12 * 20000, 'Zac heal'); near(oneCast('Yorick', low).healed, 475 + 0.08 * 20000, 'Yorick heal');
});
test("Rakan's clones have half his Health, deal 30% and copy finished items; Sona gains the trait of her band", () => {
  const P = prepare({ patch: '19.2b', stage: 5, a: { units: [{ champion: 'Rakan', star: 1, row: 1, col: 4, items: ["Warmog's Armor", "Giant's Belt"] }] }, b: { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] } }, patch, files, {}), S = build(P, 1);
  const me = S.units.filter(u => u.name === 'Rakan'); assert.equal(me.length, 3); assert.equal(new Set(me.map(u => u.hex)).size, 3);
  const belt = build(prepare({ patch: '19.2b', stage: 5, a: { units: [{ champion: 'Rakan', star: 1, row: 1, col: 4, items: ["Warmog's Armor"] }] }, b: { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] } }, patch, files, {}), 1).units[0].maxHp;
  for (const c of me.slice(1)) { near(c.maxHp, belt / 2, 1); assert.equal(c.dmgMult, 0.3); }
  S.run(); assert.ok(S.over);
  const T = prepare({ patch: '19.2b', a: { units: [{ champion: 'Sona', row: 4, col: 4 }, { champion: 'Kayn', row: 1, col: 4 }], options: { sonaBand: 'Heartsteel' } }, b: { units: [{ champion: 'Sett', row: 1, col: 4 }] } }, patch, files, {}).teams[0]; assert.equal(T.active.find(a => a.t.name === 'Heartsteel').count, 2);
});

test("Nunu keeps rolling and never attacks, and the ball hits each enemy at most once a second (agrim)", () => {
  const S = build(prepare({ patch: '19.2b', stage: 5, a: { units: [{ champion: 'Nunu & Willump', star: 2, row: 1, col: 4 }] }, b: { units: [{ champion: 'Sett', star: 2, row: 1, col: 4 }, { champion: 'Illaoi', star: 2, row: 2, col: 2 }, { champion: 'Zoe', star: 2, row: 4, col: 6 }] } }, patch, files, {}), 2, true); S.run();
  const hits = S.log.filter(e => e.type === 'damage' && e.u === 0 && e.by === 'disco ball'), at = S.frames.map(f => f[1][0]).filter(Boolean);
  assert.equal(S.units[0].stats.attacks, 0); assert.ok(at.slice(1).filter((p, k) => Math.hypot(p[0] - at[k][0], p[1] - at[k][1]) > 0.05).length > 0.8 * at.length, 'he keeps moving'); assert.ok(!S.grid.includes(0), 'he blocks no hex'); assert.ok(new Set(hits.map(e => e.v)).size >= 2, 'he hits more than one enemy');
  for (const v of [1, 2, 3]) { const l = hits.filter(e => e.v === v).map(e => e.t); for (let k = 1; k < l.length; k++) assert.ok(l[k] - l[k - 1] > 0.98); }
});

test("Taric gets no Mana from hits while his own cast's shield is up, and gets it again once it is gone", () => {
  const spec = { patch: '19.2b', stage: 3, a: { units: [{ champion: 'Taric', star: 2, row: 1, col: 4 }] }, b: { units: [{ champion: 'Sett', star: 2, row: 1, col: 4 }] } };
  const S = build(prepare(spec, patch, files, {}), 3, true), u = S.units[0]; u.shields.push({ value: 1e6, until: 99, own: true });
  const was = u.mana; S.gainMana(u, 10); assert.equal(u.mana, was);
  u.shields = [{ value: 1e6, until: 99, own: false }]; S.gainMana(u, 10); assert.equal(u.mana, was + 10); // a shield from an item or an ally doesn't count
});

test("Yunara, Ashe and Kayle have no cast time (agrim)", () => {
  for (const c of ['Ashe', 'Kayle', 'Yunara']) {
    const S = build(prepare({ patch: '19.2b', stage: 4, a: { units: [{ champion: c, star: 2, row: 3, col: 4 }] }, b: { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] } }, patch, files, {}), 3, true); S.units[1].hp = S.units[1].maxHp = 30000; let seen = 0; S.on(S.units[0], 'cast', () => { seen++; assert.ok(S.units[0].cast.end <= S.time + 1e-6, c); }); S.run(); assert.ok(seen > 0, c);
  }
});

test("Yunara has no cast time: her attacks keep their rhythm through a cast (agrim)", () => {
  const S = build(prepare({ patch: '19.2b', stage: 3, a: { units: [{ champion: 'Yunara', star: 2, row: 3, col: 4 }] }, b: { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] } }, patch, files, {}), 3, true); S.units[1].hp = S.units[1].maxHp = 30000; S.run();
  const casts = S.log.filter(e => e.type === 'cast' && e.u === 0), l = S.log.filter(e => e.type === 'damage' && e.u === 0 && e.by === 'attack' && e.t < 25).map(e => e.t), gaps = l.slice(1).map((t, k) => t - l[k]).slice(2);
  assert.ok(casts.length >= 1); assert.ok(Math.max(...gaps) - Math.min(...gaps) < 0.12, gaps.join(' '));
});

test("Kayle stops attacking 4.25s after her Mana empties and starts again at about 5.5s, while her swords still fall (agrim)", () => {
  const S = build(prepare({ patch: '19.2b', stage: 4, a: { units: [{ champion: 'Kayle', star: 2, row: 3, col: 4, items: ["Guinsoo's Rageblade", "Guinsoo's Rageblade"] }] }, b: { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] } }, patch, files, {}), 3, true), u = S.units[0]; S.units[1].hp = S.units[1].maxHp = 60000;
  S.units[1].canAttack = S.units[1].usesMana = false; S.units[1].base.hp = 60000; // so that she lives through the whole ability
  const casts = [], attacks = []; S.on(u, 'cast', () => casts.push(S.time)); S.on(u, 'attack', () => attacks.push(S.time)); S.run();
  assert.ok(casts.length >= 1); for (const c of casts) assert.ok(!attacks.some(t => t > c + 4.27 && t < c + 5.2), `cast ${c}`);
  const c = casts[0], swords = S.log.filter(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability' && e.by !== 'passive' && e.t > c && e.t < c + 8).map(e => e.t); assert.ok(attacks.some(t => t > c + 5.2 && t < swords.at(-1)));
});

test('a stun does not stop an ability that has started: Mordekaiser still transforms, on one cast', () => {
  for (const stunned of [false, true]) {
    const S = board({ units: [{ champion: 'Mordekaiser', star: 2, row: 1, col: 4 }] }, wall), [u, sett] = S.units; u.mana = S.maxMana(u); sett.hp = sett.maxHp = u.hp = u.maxHp = 60000; sett.usesMana = false;
    let once = stunned; S.on(u, 'castStart', () => { if (once) { once = false; S.after(0.3, () => S.stun(null, u, 1)); } }); S.after(8, () => { S.over ??= { winner: -1, time: S.time }; }); S.run();
    const n = type => S.log.filter(e => e.u === u.i && e.type === type).length;
    assert.equal(u.stats.casts, 1); assert.equal(n('cast'), 1); assert.equal(n('interrupted'), 0); assert.equal(S.range(u), 2);
  }
});

test('Seraphine stunned during her notes sends all of them (2-5 of the Gu Feng game)', () => {
  const notes = [false, true].map(stunned => {
    const S = board({ units: [{ champion: 'Seraphine', star: 2, row: 4, col: 4 }] }, wall), [u, sett] = S.units; u.mana = S.maxMana(u); sett.hp = sett.maxHp = 60000; sett.usesMana = false;
    let once = stunned; S.on(u, 'castStart', () => { if (once) { once = false; S.after(1.1, () => S.stun(null, u, 1.2)); } }); S.after(3.5, () => { S.over ??= { winner: -1, time: S.time }; }); S.run();
    return S.log.filter(e => e.type === 'damage' && e.u === u.i && e.kind === 'ability').length;
  });
  assert.ok(notes[0] >= 30); assert.equal(notes[1], notes[0]);
});

test('Shyvana stops attacking for her cast, but not once she is a dragon', () => {
  const S = board({ units: [{ champion: 'Shyvana', star: 2, row: 1, col: 4 }] }, wall), [u, sett] = S.units, casts = [], attacks = []; sett.hp = sett.maxHp = 60000; sett.base.hp = 60000; sett.usesMana = false;
  S.on(u, 'cast', () => { casts.push([S.time, !!u.dragon]); u.hp = u.maxHp * (u.dragon ? 1 : 0.71); }); S.on(u, 'attack', () => attacks.push(S.time)); S.run();
  const wait = casts.map(([t, dragon]) => [dragon, attacks.find(a => a > t) - t]).filter(([, w]) => w); assert.ok(wait.some(([d]) => d) && wait.some(([d]) => !d));
  for (const [dragon, w] of wait) assert.ok(dragon ? w < 0.75 : w > 1.25, `${dragon} ${w}`);
});

test('Celestial Blessing III gives 25% Omnivamp, and healing past full Health becomes a shield of at most 1,000 (rounds 4-1, 4-5 and 5-2 of December 23)', () => {
  const S = build(prepare({ patch: '19.2b', stage: 4, a: { augments: ['Celestial Blessing III', 'Shopping Spree'], units: [{ champion: 'Sett', star: 2, row: 1, col: 4 }] }, b: { units: [{ champion: 'Illaoi', star: 2, row: 1, col: 4 }] } }, patch, files, {}), 1, true), u = S.units[0];
  assert.equal(u.s.omnivamp, 0.25); assert.equal(S.units[1].s.omnivamp, 0);
  S._heal = 1; u.hp = u.maxHp - 100; S.heal(u, u, 400); assert.equal(Math.round(u.hp), Math.round(u.maxHp)); assert.equal(Math.round(S.shieldTotal(u)), 300);
  S.heal(u, u, 5000); assert.equal(Math.round(S.shieldTotal(u)), 1000);
});

test("Kai'Sa has no cast time (read from her casts in 4-1, 4-2 and 5-1 of December 23)", () => {
  const S = build(prepare({ patch: '19.2b', stage: 4, a: { units: [{ champion: "Kai'Sa", star: 2, row: 4, col: 4 }] }, b: { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] } }, patch, files, {}), 3, true), u = S.units[0]; S.units[1].hp = S.units[1].maxHp = 60000;
  let seen = 0; S.on(u, 'cast', () => { seen++; assert.ok(u.cast.end <= S.time + 1e-6); }); S.run(); assert.ok(seen > 0);
});

test('Glass Cannon II starts the back row at 80% Health with 25% Damage Amp, and nobody else', () => {
  const S = build(prepare({ patch: '19.2b', stage: 4, a: { augments: ['Glass Cannon II'], units: [{ champion: 'Draven', star: 2, row: 4, col: 6 }, { champion: 'Illaoi', star: 2, row: 1, col: 4 }] }, b: { units: [{ champion: 'Sett', star: 2, row: 1, col: 4 }] } }, patch, files, {}), 1, true);
  assert.equal(S.units[0].s.amp, 0.25); assert.equal(S.units[1].s.amp, 0); S.fire(S.units[0], 'start'); assert.equal(Math.round(S.units[0].hp), Math.round(0.8 * S.units[0].maxHp));
});

const board = (a, b, stage = 4, seed = 1) => build(prepare({ patch: '19.2b', stage, a, b }, patch, files, {}), seed, true);
const wall = { units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] };

test('artifacts built from their texts: Aegis of Dusk, Hellfire Hatchet, Hullcrusher, Luden\'s Tempest, Sniper\'s Focus, Statikk Shiv, Titanic Hydra', () => {
  const foes = { units: [[1, 4], [1, 5], [4, 1]].map(([row, col]) => ({ champion: 'Sett', star: 3, row, col })) }; // seen from team A, B's row 1 column 4 touches A's row 1 columns 4 and 5 or 3 and 4
  const go = (items, o = {}, stage = 4) => { const S = board({ units: [{ champion: 'Yone', star: 2, row: 1, col: 4, items, ...o }] }, foes, stage); S._ot = S._heal = 1; const u = S.units[0]; u.s.crit = 0; S.log.length = 0; return { S, u, e: S.units[1], by: n => S.log.filter(x => x.type === 'damage' && x.by === n) }; };
  const swing = (S, u, e) => { const a = {}; S.fire(u, 'attack', a); S.fire(u, 'hit', e, a); };
  let r = go(['Titanic Hydra']); swing(r.S, r.u, r.e); assert.equal(r.by('Titanic Hydra').length, 2); // the target and its neighbour, not the one at the back
  near(r.by('Titanic Hydra')[0].amt, (0.02 * r.u.maxHp + 0.04 * r.S.attackDamage(r.u)) * 100 / (100 + r.e.s.armor), 0.1);
  r = go(['Statikk Shiv']); for (let k = 0; k < 5; k++) swing(r.S, r.u, r.e); assert.equal(r.by('Statikk Shiv').length, 3); near(r.by('Statikk Shiv')[0].amt, (15 + r.S.ap(r.u, 35)) * 100 / (100 + r.e.s.mr), 0.1);
  r = go(['Hellfire Hatchet']); swing(r.S, r.u, r.e); near(r.by('Hellfire Hatchet')[0].amt, 0.03 * r.u.maxHp * 100 / (100 + r.e.s.armor), 0.1);
  r = go(["Luden's Tempest"]); r.e.hp = 10; r.S.damage(r.u, r.e, 100, 'true', 'ability', { noAmp: true, noCrit: true }); let l = r.by("Luden's Tempest"); assert.ok(r.e.dead); assert.deepEqual(l.map(x => x.v), [2, 3]); near(l[0].amt, 220 * 100 / (100 + r.S.units[2].s.mr), 0.1);
  r = go(["Luden's Tempest"]); r.e.hp = r.S.units[2].hp = 10; r.S.damage(r.u, r.e, 100, 'true', 'ability', { noAmp: true, noCrit: true }); l = r.by("Luden's Tempest"); assert.deepEqual(l.map(x => x.v), [2, 3, 3]); assert.ok(r.S.units[2].dead); // the first bolt kills, so another goes out
  near(l[2].amt, (220 * 100 / (100 + r.S.units[2].s.mr) - 10 + 130) * 100 / (100 + r.S.units[3].s.mr), 0.1);
  r = go(["Luden's Tempest"]); for (const e of r.S.units.slice(1)) e.hp = 10; r.S.damage(r.u, r.e, 100, 'true', 'ability', { noAmp: true, noCrit: true }); assert.equal(r.by("Luden's Tempest").length, 2); // nobody left
  r = go(["Luden's Tempest"]); r.S.damage(r.u, r.e, 100, 'true', 'ability'); assert.equal(r.by("Luden's Tempest").length, 0); // no kill
  r = go(["Sniper's Focus"], { row: 4 }); const amp = t => r.S._sum(r.u, 'ampAgainst', t); assert.ok(r.S.dist(r.u, r.e) >= 4); assert.equal(amp(r.e), 0.4); assert.equal(go(["Sniper's Focus"]).S._sum(r.u, 'ampAgainst', r.u), 0);
  const crush = other => { const S = board({ units: [{ champion: 'Yone', star: 2, row: 1, col: 4, items: ['Hullcrusher'] }, { champion: 'Zoe', row: other[0], col: other[1] }] }, wall), u = S.units[0], was = [u.maxHp, u.s.ad]; S.fire(u, 'start'); return [Math.round(u.maxHp - was[0]), +(u.s.ad - was[1]).toFixed(4)]; };
  assert.deepEqual(crush([4, 1]), [500, 0.15]); assert.deepEqual(crush([1, 5]), [0, 0]);
  r = go(['Aegis of Dusk']); const mr = r.u.s.mr, his = r.e.s.mr, close = r.S.enemiesNear(r.u, 1).length; for (const f of [...r.S.queue.get(75)]) f(); assert.ok(close > 0); near(r.u.s.mr, mr + 3 * close, 1e-9); near(r.e.s.mr, his - 3, 1e-9); near(r.by('Aegis of Dusk')[0].amt, 0.18 * 1.45 * r.u.s.mr * 100 / (100 + r.e.s.mr), 0.1);
  const h = go(['Hellfire Hatchet']); h.S.fire(h.u, 'start'); h.u.hp = h.u.maxHp * 0.5; const as = h.u.s.as; for (const q of [...h.S.queue.values()].slice(0, 4)) for (const f of [...q]) f(); near(h.u.s.as - as, 0.75, 1e-9);
});

test('Fishbones gives 2 more range, and each attack goes to a random enemy in range', () => {
  const foes = { units: [2, 3, 4, 5].map(col => ({ champion: 'Sett', star: 3, row: 1, col })) }, go = (items, seed) => {
    const S = board({ units: [{ champion: 'Ashe', star: 1, row: 3, col: 4, items }] }, foes, 4, seed), u = S.units[0], hit = new Map(), launch = S.launch; u.maxHp = u.hp = 1e6; u.usesMana = false; let far = 0; const order = [];
    S.launch = function (x, t) { if (x === u) { order.push(t.i); hit.set(t.i, (hit.get(t.i) ?? 0) + 1); far = Math.max(far, this.dist(u, t)); } return launch.call(this, x, t); }; S.run(); return { u, hit, far, order, n: [...hit.values()].reduce((a, b) => a + b, 0) };
  };
  const plain = go([], 1), fish = go(['Fishbones'], 1); assert.equal(fish.u.s.range - plain.u.s.range, 2); assert.equal(new Set(plain.order.slice(0, 8)).size, 1); assert.ok(new Set(fish.order.slice(0, 8)).size >= 3); // one target until it dies, against a new one each time
  assert.equal(fish.hit.size, 4); for (const k of fish.hit.values()) assert.ok(k > 0.1 * fish.n && k < 0.45 * fish.n); assert.ok(fish.far <= 7);
  const S = board({ units: [{ champion: 'Draven', star: 1, row: 3, col: 4, items: ['Fishbones'] }] }, foes), u = S.units[0], launch = S.launch, cast = S.cast; let last, casts = 0; u.maxHp = u.hp = 1e6;
  S.launch = function (x, t) { if (x === u) last = t; return launch.call(this, x, t); }; S.cast = function (x) { if (x === u && !last.dead) { casts++; assert.equal(x.target, last); } return cast.call(this, x); }; S.run(); assert.ok(casts >= 3); // the ability goes to whoever was attacked last
});

test('a taunt overrides Fishbones: every attack goes to the taunter until the taunt ends (agrim, unconfirmed), and the app says so', () => {
  const P = prepare({ patch: '19.2b', stage: 4, a: { units: [{ champion: 'Ashe', star: 1, row: 3, col: 4, items: ['Fishbones'] }] }, b: { units: [2, 3, 4, 5].map(col => ({ champion: 'Sett', star: 3, row: 1, col })) } }, patch, files, {});
  const S = build(P, 1, true), u = S.units[0], by = S.units[3], launch = S.launch, during = [], after = []; for (const x of S.units) { x.maxHp = x.hp = 1e6; x.usesMana = false; }
  S.launch = function (x, t) { if (x === u) (this.time < 5 ? during : after).push(t.i); return launch.call(this, x, t); }; S.after(0.01, () => S.taunt(by, u, 5 / S._heal)); S.after(15, () => { S.over = { winner: -1, time: 15 }; }); S.run();
  assert.ok(during.length >= 2 && during.slice(1).every(i => i === by.i)); assert.ok(new Set(after.slice(1)).size >= 3); // the first shot may have been in the air already
  assert.match(simplified(P).items_unconfirmed.Fishbones, /^Unconfirmed: a taunt/);
});

test('Lightshield Crest shields the ally with the lowest share of Health every 3 seconds, and everyone when the holder dies', () => {
  const S = board({ units: [{ champion: 'Illaoi', star: 2, row: 1, col: 4, items: ['Lightshield Crest'] }, { champion: 'Zoe', star: 1, row: 4, col: 1 }] }, wall); S._ot = S._heal = 1;
  const [u, z] = S.units, size = 0.7 * (u.s.armor + u.s.mr); z.hp = 100; for (const f of [...S.queue.get(90)]) f(); // a copy, since each one books its next round near(S.shieldTotal(z), size, 0.1); S.kill(u, null); near(S.shieldTotal(z), 2 * size, 0.1);
});
test('Horizon Focus hits a stunned enemy for 30% of max Health, and Lich Bane adds to one attack after a cast', () => {
  const S = board({ units: [{ champion: 'Illaoi', star: 2, row: 1, col: 4, items: ['Horizon Focus', 'Lich Bane'] }] }, wall); S._ot = S._heal = 1; const [u, e] = S.units, got = []; S.on(u, 'dealt', i => got.push([i.opt.by, Math.round(i.raw)]));
  S.stun(u, e, 1); S.fire(u, 'cast', 50); S.fire(u, 'hit', e); S.fire(u, 'hit', e); assert.deepEqual(got, [['Horizon Focus', Math.round(0.3 * e.maxHp)], ['Lich Bane', 375]]);
});
test('Arcane Viktor-y stuns the enemy team at 8 and 18 seconds, and Plot Armor goes from 10 to 40 below half Health', () => {
  const S = board({ augments: ['Arcane Viktor-y', 'Plot Armor'], units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }] }, wall), u = S.units[0], was = board(wall, wall).units[0].s.armor; assert.equal(u.s.armor, was + 10);
  S.run(); assert.equal(u.s.armor, was + 40); assert.deepEqual(S.log.filter(e => e.type === 'cc' && e.u === -1).map(e => [Math.round(e.t), e.v]), [[8, 1], [18, 1]]);
});
test('Giant and Mighty adds 225 Health and 10%, It\'s Me, Baby and the Manager spotlight work on their hex only', () => {
  const plain = board(wall, wall).units[0], S = board({ augments: ['Giant and Mighty', "It's Me, Baby"], units: [{ champion: 'Sett', star: 3, row: 1, col: 4 }, { champion: 'Zoe', row: 4, col: 7 }] }, wall);
  assert.ok(S.units[0].maxHp > plain.maxHp * 1.1 + 225); assert.equal(S.units[0].s.amp, 0); near(S.units[1].s.amp, 0.15, 1e-9);
  const M = board({ options: { spotlight: { row: 4, col: 7 } }, units: [{ champion: 'Leona', row: 1, col: 4 }, { champion: 'Dr. Mundo', row: 1, col: 5 }, { champion: 'Zeri', row: 4, col: 7 }] }, wall), z = M.units[2], ad = z.s.ad; M.fire(z, 'start'); near(z.s.ad - ad, 0.06, 1e-9);
});
test('the Manager spotlight is in the back right corner unless the fight says otherwise, and only with 2 Managers', () => {
  const gain = (first, col, options) => { const M = board({ options, units: [{ champion: first, row: 1, col: 4 }, { champion: 'Dr. Mundo', row: 1, col: 5 }, { champion: 'Zeri', row: 4, col }] }, wall), z = M.units[2], ad = z.s.ad; M.fire(z, 'start'); return +(z.s.ad - ad).toFixed(6); };
  assert.equal(gain('Leona', 7), 0.06); assert.equal(gain('Leona', 6), 0); assert.equal(gain('Sett', 7), 0); assert.equal(gain('Leona', 6, { spotlight: { row: 4, col: 6 } }), 0.06);
});
test('the Manager Emblem gives 2 Mana a second, and 20% of the Mana spent to whoever stands in the spotlight', () => {
  const hold = (items, col = 7) => { const S = board({ units: [{ champion: 'Leona', row: 1, col: 4 }, { champion: 'Yone', row: 4, col, items }, { champion: 'Dr. Mundo', row: 4, col: col === 7 ? 1 : 7 }] }, wall); return { S, u: S.units[1], hex: S.units[col === 7 ? 1 : 2] }; };
  assert.equal(hold([]).u.s.manaRegen, 0); const own = hold(['Manager Emblem']); assert.equal(own.u.s.manaRegen, 2); assert.equal(own.u.mana, 0); // none of it at the start
  const got = ({ S, u, hex }) => { const was = hex.mana; S.fire(u, 'cast', 30); return hex.mana - was; };
  near(got(own), 6, 1e-9); near(got(hold(['Manager Emblem'], 1)), 6, 1e-9); assert.equal(got(hold([])), 0);
});
test('Strange Duet II counts only allies who stand in pairs with nobody else beside them', () => {
  const S = board({ augments: ['Strange Duet II'], units: [[1, 1], [1, 2], [1, 4], [1, 5], [1, 6], [4, 7]].map(([row, col], k) => ({ champion: ['Sett', 'Jax', 'Olaf', 'Braum', 'Illaoi', 'Zoe'][k], row, col })) }, wall), was = S.units.map(u => u.s.amp); S.fireTeam(0, 'start');
  assert.deepEqual(S.units.slice(0, 6).map((u, k) => +(u.s.amp - was[k]).toFixed(2)), [0.08, 0.08, 0, 0, 0, 0]);
});
test("A Training Dummy and The Tower are Tanks, as in the game's data (agrim's judged openings in evidence.test.mjs need it)", () => {
  assert.equal(DUMMY.role, 'Tank'); assert.equal(TOWER.role, 'Tank');
});
test('A Training Dummy stands still, and with Sacrificial Dummy it takes its team\'s damage at 60% Durability', () => {
  const S = board(wall, { augments: ['Sacrificial Dummy'], others: [{ name: 'Training Dummy', star: 2, row: 4, col: 4, items: ["Giant's Belt"] }], units: [{ champion: 'Jax', star: 2, row: 1, col: 4 }] }), d = S.units.find(u => u.name === 'Training Dummy'), j = S.units[1]; assert.equal(d.maxHp, 650 * 1.8 + 150);
  S._ot = S._heal = 1; S.damage(S.units[0], j, 100, 'true'); assert.equal(j.hp, j.maxHp); assert.ok(d.hp < d.maxHp); const hex = d.hex; S.run(); assert.equal(d.hex, hex); assert.equal(d.stats.attacks, 0); assert.ok(j.stats.diedAt === null || j.stats.diedAt > d.stats.diedAt);
});
test('Lifeguard on Duty: Renekton waits, then dives when an ally falls below 60% Health, and casts', () => {
  const S = board({ augments: ['Lifeguard on Duty'], units: [{ champion: 'Renekton', star: 2, row: 4, col: 1 }, { champion: 'Renekton', star: 1, row: 4, col: 7 }, { champion: 'Illaoi', star: 1, row: 1, col: 4 }] }, wall), [r, other] = S.units; assert.equal(r.role, 'Fighter'); assert.equal(other.role, 'Tank'); S.run();
  const dive = S.log.find(e => e.type === 'dash' && e.u === 0), own = S.log.filter(e => (e.type === 'move' || e.type === 'cast') && e.u === 0); assert.ok(dive && own.every(e => e.t >= dive.t)); assert.ok(r.stats.casts > 0); assert.ok(r.s.ad > 0.09);
});
test('Sona featuring Heartsteel gives the team 5% healing and shielding and no Mana Regen (agrim; bar read in 6-2, 6-3 and 6-5)', () => {
  const S = board({ options: { sonaBand: 'Heartsteel' }, units: [{ champion: 'Sona', row: 4, col: 4 }, { champion: 'Jax', row: 1, col: 4 }] }, wall), [sona, jax] = S.units; assert.equal(sona.s.manaRegen, 0); assert.equal(sona.s.healMult, 0.05); assert.equal(jax.s.healMult, 0.05);
});
test('Sona gains 2 Mana Regen only as the Heartsteel Bias with Heartsteel (3), and featuring K/DA makes her ticks give 22 Mana', () => {
  const regen = (biases, names) => { const S = board({ options: { sonaBand: 'Heartsteel', biases }, units: [{ champion: 'Sona', row: 4, col: 4 }, ...names.map((champion, k) => ({ champion, row: 1, col: k + 1 }))] }, wall); S.fire(S.units[0], 'start'); return S.units[0].s.manaRegen; };
  assert.equal(regen(['Sona'], ['Sett', 'Kayn']), 2); assert.equal(regen([], ['Sett', 'Kayn']), 0); assert.equal(regen(['Sona'], ['Sett']), 0);
  const S = board({ options: { sonaBand: 'K/DA' }, units: [{ champion: 'Sona', row: 4, col: 4 }] }, wall), got = []; S.gainMana = (u, x) => { if (u.name === 'Sona') got.push(x); }; S.run(); assert.ok(got.length && got.every(x => x === 22));
});
test('Ashe gets no Mana from her flurries (third recording: casts 7s apart in 3-6, 4-6 and 5-5)', () => {
  const S = board({ units: [{ champion: 'Ashe', star: 1, row: 4, col: 4 }] }, wall), a = S.units[0]; for (const u of S.units) u.base.hp = u.hp = u.maxHp = 30000; const casts = []; S.on(a, 'cast', () => casts.push(a.stats.attacks)); S.run(); assert.ok(casts.length >= 2); assert.equal(casts[1] - casts[0], 12);
});
test('Smeech: the 4 seconds to his next cast start once his own shield is gone (third recording, 6-2: 4.1 and 11.2)', () => {
  const S = board({ units: [{ champion: 'Smeech', star: 1, row: 1, col: 4 }] }, wall), u = S.units[0]; for (const k of S.units) { k.base.hp = k.hp = k.maxHp = 90000; if (k !== u) k.stunUntil = 999; } S.run();
  const t = S.log.filter(e => e.type === 'cast' && e.u === u.i).map(e => e.t); assert.ok(Math.abs(t[0] - 4) < 0.2, `${t}`); assert.ok(t[1] - t[0] > 6.8 && t[1] - t[0] < 7.3, `${t}`);
});
test('Dr. Mundo: Health from contract kills can make him Pumped Up', () => {
  const at = n => { const S = board({ options: { contractKills: n }, units: [{ champion: 'Dr. Mundo', star: 2, row: 1, col: 4, items: ['Lightshield Crest', "Protector's Vow", 'Spirit Visage'] }] }, wall), hp = S.units[0].maxHp; S.run(); return [hp, !!S.units[0].pumped]; };
  const [a, no] = at(0), [b] = at(4), [, yes] = at(40); assert.equal(Math.round(b - a), 100); assert.equal(no, false); assert.equal(yes, true);
});
test("Yunara's leftover orbs go to her next target when hers dies (agrim)", () => {
  const S = board({ units: [{ champion: 'Yunara', star: 2, row: 4, col: 4 }] }, { units: [{ champion: 'Sett', star: 1, row: 1, col: 4 }, { champion: 'Braum', star: 1, row: 1, col: 5 }] }), [y, ...foes] = S.units; y.orbs = 6; y.base.hp = y.hp = y.maxHp = 90000;
  let first = null; S.on(y, 'attack', a => { if (!first) { first = a.tgt; a.tgt.hp = 90; for (const f of foes) f.stunUntil = 999; } }); S.run();
  const next = foes.find(f => f !== first), orbs = S.log.filter(e => e.type === 'damage' && e.u === y.i && e.by === 'orb'), died = first.stats.diedAt, attack2 = S.log.find(e => e.type === 'damage' && e.v === next.i && e.by === 'attack' && e.u === y.i).t;
  assert.ok(orbs.filter(e => e.v === next.i && e.t > died && e.t < attack2).length >= 3); assert.equal(orbs.filter(e => e.t < attack2).length, 6);
});
test('The Infernal Idol: 35% more Health for each Rock star level, and enemies pick him like a Tank (third recording, 3-6)', () => {
  const S = board({ options: { idol: { row: 3, col: 4 } }, units: [{ champion: 'Swain', star: 1, row: 2, col: 7 }, { champion: 'Olaf', star: 2, row: 3, col: 5 }, { champion: 'Camille', star: 1, row: 3, col: 3 }] }, wall);
  const idol = S.units.find(u => u.name === 'Infernal Idol'); assert.equal(Math.round(idol.maxHp), Math.round(350 * 1.35 ** 4)); assert.equal(idol.role, 'Tank');
});
test('Ionic Spark (5): one gift every 4s, most items first and never twice, and letters for everyone from 5.8s (read from a recording)', () => {
  const units = ['Elise', 'Yunara', 'Annie', 'Lux', 'Tibbers'].map((champion, i) => ({ champion, star: 1, row: 4, col: i + 1, items: champion === 'Lux' ? ['Infinity Edge', 'Deathblade'] : champion === 'Yunara' ? ['Infinity Edge'] : [] }));
  const S = board({ units }, wall), team = S.units.filter(u => u.team === 0), sum = u => u.s.ad + u.s.ap, was = team.map(sum), as = team.map(u => u.s.as), seen = {};
  for (const u of S.units) { u.base.hp = u.hp = u.maxHp = 90000; u.stunUntil = 999; }
  for (const t of [2.7, 2.9, 5.7, 5.9, 6.9, 30]) S.after(t, () => { seen[t] = team.map((u, i) => [Math.round(100 * (sum(u) - was[i])), Math.round(100 * (u.s.as - as[i]))]); if (t === 30) S.over = { winner: -1, time: t }; }); S.run();
  const gifts = t => Object.fromEntries(team.map((u, i) => [u.name, seen[t][i][0]]).filter(x => x[1])), letters = t => seen[t].map(x => x[1]);
  assert.deepEqual(gifts(2.7), {}); assert.deepEqual(gifts(2.9), { Lux: 25 }); assert.deepEqual(gifts(6.9), { Yunara: 25, Lux: 25 }); assert.deepEqual(Object.values(gifts(30)), [25, 25, 25, 25, 25]);
  assert.deepEqual(letters(5.7), [0, 0, 0, 0, 0]); assert.deepEqual(letters(5.9), [7, 7, 7, 7, 7]);
});
test("Ionic Spark (10): the fans hurt every enemy from about 1.6s, for 23,333 / (75 + Magic Resist) a hit (read from a Tocker's Trials run)", () => {
  const units = ['Elise', 'Yunara', 'Annie', 'Lux', 'Briar', 'Tibbers', 'Aurora', 'Jinx', 'Shyvana', 'Gwen'].map((champion, i) => ({ champion, star: 1, row: i < 5 ? 4 : 3, col: (i % 5) + 1 }));
  const run = team => { const S = board({ units: team }, wall), hits = []; for (const u of S.units) { u.base.hp = u.hp = u.maxHp = 90000; u.stunUntil = 999; } for (const t of [0, 1]) S.onTeam(t, 'taken', i => { if (i.opt?.by === 'Fans') hits.push({ t: S.time, u: i.tgt, dealt: i.dealt }); }); S.after(8, () => { S.over = { winner: -1, time: 8 }; }); S.run(); return { S, hits }; };
  const { S, hits } = run(units), foes = S.units.filter(u => u.team === 1);
  assert.ok(hits.every(h => h.u.team === 1 && h.t >= 1.59)); assert.equal(new Set(hits.map(h => h.u)).size, foes.length);
  for (const h of hits.slice(0, 20)) if (!h.u.hooks.reduce) assert.ok(Math.abs(h.dealt - 23330 / (75 + h.u.s.mr)) < 1);
  assert.equal(run(units.slice(0, 9)).hits.length, 0);
});

const duel = (a, b, stage = 4) => { const S = build(prepare({ patch: '19.2b', stage, a: { units: a }, b: { units: b } }, patch, files, {}), 3); S._overtime(); return S; };
const at = (champion, row, col, o = {}) => ({ champion, row, col, ...o });
test('artifacts: Zhonya, Forbidden Idol, Void Gauntlet, Dawncore, Rapid Firecannon, Flickerblades', () => {
  let S = duel([at('Sett', 1, 4, { items: ["Zhonya's Paradox"] })], [at('Illaoi', 1, 4)]), u = S.units[0], e = S.units[1];
  S.damage(e, u, u.hp * 0.7, 'true', 'item'); assert.ok(!S.targetable(u)); let hp = u.hp; assert.equal(S.damage(e, u, 100, 'true', 'item'), 0); assert.equal(u.hp, hp);
  S = duel([at('Sett', 1, 4, { items: ['Forbidden Idol'] })], [at('Illaoi', 1, 4)]); u = S.units[0]; hp = u.maxHp;
  assert.equal(S.shield(u, u, 200).value, 100); assert.ok(Math.abs(u.maxHp - hp - 100) <= 1);
  S = duel([at('Sett', 1, 4, { items: ['Void Gauntlet'] })], [at('Illaoi', 1, 4), at('Zoe', 4, 1)]); [u, e] = S.units; S.execute(e, u); assert.ok(e.stats.taken > 0); assert.equal(S.units[2].stats.taken, 0); // more than 4 hexes away
  S = duel([at('Zoe', 4, 4, { items: ['Dawncore'] })], [at('Illaoi', 1, 4)]); u = S.units[0]; const max = u.base.maxMana; S.fire(u, 'cast', 0); assert.ok(Math.abs(u.base.maxMana - max * 0.95) < 1e-9);
  S = duel([at('Ashe', 4, 4, { items: ['Rapid Firecannon', 'Flickerblades'] })], [at('Illaoi', 1, 4), at('Sett', 1, 5)]); [u, e] = S.units; const r = S.range(u), as = u.s.as; S.kill(e, u); assert.equal(S.range(u), r + 1);
  for (let k = 0; k < 3; k++) S.fire(u, 'attack', {}); assert.ok(Math.abs(u.s.as - as - 0.12) < 1e-9);
});
test("Bard's Horn costs him 130 more Mana, only while he holds it", () => {
  const m = items => { const S = duel([at('Bard', 4, 4, { items })], [at('Illaoi', 1, 4)]); return S.maxMana(S.units[0]); };
  assert.equal(m(["Bard's Horn of the Traveler"]), m([]) + 130);
});
test('R&B: 6% less damage from Abilities, and Rell takes 70% for Mel', () => {
  const S = duel([at('Mel', 4, 4), at('Rell', 1, 4)], [at('Illaoi', 1, 4)]), [mel, rell, e] = S.units;
  S.damage(e, mel, 100, 'true', 'item'); assert.ok(Math.abs(mel.stats.taken - 30) < 1e-6); assert.ok(Math.abs(rell.stats.taken - 70) < 1e-6);
});
test('augments: Light up the Sky, Twin Guardians, Solo Plate, Jeweled Lotus, Find Your Center', () => {
  const team = (augments, units) => { const S = build(prepare({ patch: '19.2b', stage: 4, a: { augments, units }, b: { units: [at('Illaoi', 1, 4)] } }, patch, files, {}), 3); return S; };
  const two = [at('Sett', 1, 1, { items: ['Gargoyle Stoneplate'] }), at('Jax', 1, 4)], a = team([], two), b = team(['Twin Guardians', 'Find Your Center', 'Jeweled Lotus II'], two);
  assert.equal(b.units[0].s.armor, a.units[0].s.armor + 35); assert.ok(b.units[1].maxHp > a.units[1].maxHp * 1.25); assert.equal(b.units[0].s.precision, 1);
  const alone = [two[0]]; assert.ok(team(['Solo Plate'], alone).units[0].maxHp > team([], alone).units[0].maxHp * 1.15); assert.equal(team(['Solo Plate'], two).units[0].maxHp, a.units[0].maxHp);
  const S = team(['Light up the Sky'], [at('Elise', 4, 1)]); S.record = true; S.run(); const hit = S.log.filter(e => e.by === 'Light up the Sky'); assert.equal(hit[0].t, 3);
  const P = prepare({ patch: '19.2b', stage: 4, a: { augments: ['Booster Pack', 'Not An Augment'], units: alone }, b: { units: alone } }, patch, files, {}); assert.deepEqual(P.notes.augments, ['Not An Augment']);
});

test('walking: a unit stops on the middle of a hex', () => {
  for (let seed = 1; seed <= 10; seed++) {
    const S = build(prepare(spec([one('Leona', { row: 1, col: 4 })], [one('Sett', { row: 3, col: 4 })]), patch, files), seed, true); S.run();
    for (const u of S.units) if (!u.move) assert.ok(Math.hypot(u.x - X[u.hex], u.y - Y[u.hex]) < 1e-9);
  }
});

test('walking: rows nearest the middle go first, both teams alike, and right to left on the own screen within a row', () => {
  const P = prepare(spec([one('Braum', { row: 1, col: 4 }), one('Sett', { row: 1, col: 5 })], [one('Zac', { row: 2, col: 3 }), one('Nidalee', { row: 2, col: 1 })]), patch, files);
  for (let seed = 1; seed <= 10; seed++) assert.deepEqual(build(P, seed).turnOrder().map(u => u.name), ['Sett', 'Braum', 'Zac', 'Nidalee']);
});

// agrim's Tocker's Trials test runs, December 24: who got the hex two neighbours both needed, and when the other one set off.
const race = (left, right, arena) => { const S = build(prepare({ ...spec([one(left, { row: 3, col: 5 }), one(right, { row: 3, col: 6 }), one('Elise', { row: 2, col: 4 })], [one('Kobuko', { row: 1, col: 4 })]), arena }, patch, files), 1, true); S.run(); return S.log.filter(e => e.type === 'move' && e.u < 2 && e.t < 0.2).map(e => [S.units[e.u].name, e.to, Math.round(e.t * 30)]); };
test('walking: two neighbours want one hex: the one further right gets it, whoever it is, and the other sets off a tick later', () => {
  for (const [left, right] of [['Kayn', 'Olaf'], ['Olaf', 'Kayn']]) {
    const [first, second] = race(left, right, 'home');
    assert.deepEqual(first, [right, fromSeat(0, 2, 5), 1]); assert.equal(second[0], left); assert.equal(second[2], 2);
  }
});
test('walking: of two equally short ways a unit takes the one further left at home and the one further right as a visitor', () => {
  const step = arena => { const S = build(prepare({ ...spec([one('Leona', { row: 3, col: 4 })], [one('Lux', { row: 2, col: 4 })]), arena }, patch, files), 1, true); S.run(); return S.log.find(e => e.type === 'move' && e.u === 0).to; };
  assert.equal(step('home'), fromSeat(0, 2, 3)); assert.equal(step('visitor'), fromSeat(0, 2, 4));
});

// Test run 7, round 1-6 (Taric for Lillia): both hexes ahead of the unit on 4.5 are taken, by teammates who set off at once.
test('walking: a unit behind its teammates waits a tick and takes a hex one of them left, instead of stepping aside', () => {
  const enemy = [one('Kobuko', { row: 1, col: 4 })], S = build(prepare({ ...spec([one('Sett', { row: 4, col: 5 }), one('Olaf', { row: 3, col: 5 }), one('Kayn', { row: 3, col: 6 }), one('Taric', { row: 4, col: 4 })], enemy), arena: 'tockers' }, patch, files), 1, true); S.run();
  const first = i => S.log.find(e => e.type === 'move' && e.u === i), left = [1, 2, 3].map(i => first(i));
  assert.ok(left.every(e => Math.round(e.t * 30) === 1)); assert.equal(Math.round(first(0).t * 30), 2); assert.ok(left.some(e => e.from === first(0).to));
});
test('a route is as short as it can be, and its end can be reached from its first step in the steps it says', () => {
  let ways = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const S = fight(), rand = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(seed), u = unit(S, 0, 4, 1 + (rand() * 7 | 0)), e = unit(S, 1, 3, 1 + (rand() * 7 | 0));
    for (let k = 0; k < 22; k++) { const h = rand() * N | 0; if (S.grid[h] === -1) unit(S, h % 2, 1, 1, { hex: h }); }
    const steps = from => { const D = new Map([[from, 0]]); for (const h of D.keys()) for (const n of NEIGHBOURS[h]) if (S.grid[n] === -1 && !D.has(n)) D.set(n, D.get(h) + 1); return D; };
    const goals = [...Array(N).keys()].filter(h => S.grid[h] === -1 && DIST[h][e.hex] <= 1 + seed % 3), all = steps(u.hex), least = Math.min(...goals.map(h => all.get(h) ?? Infinity)), way = S.route(u, goals);
    if (least === Infinity) { assert.equal(way, null); continue; }
    ways++; assert.equal(way.steps, least, `board ${seed}`); assert.ok(goals.includes(way.end)); assert.equal(steps(way.step).get(way.end), least - 1, `board ${seed}`);
  }
  assert.ok(ways > 100);
});
test('walking: the enemies in Tocker\'s Trials take the other one of two equally short ways', () => {
  const step = arena => { const S = build(prepare({ ...spec([one('Lux', { row: 4, col: 4 })], [one('Leona', { row: 3, col: 4 })]), arena }, patch, files), 1, true); S.run(); return S.log.find(e => e.type === 'move' && e.u === 1).to; };
  assert.notEqual(step('home'), step('tockers'));
});

test('walking: the front row takes a contested hex before the row behind it, and equal paths follow the set order', () => {
  const P = prepare(spec([one('Leona', { row: 1, col: 3 }), one('Sett', { row: 2, col: 3 })], [one('Yunara', { row: 4, col: 4 })]), patch, files);
  for (let seed = 1; seed <= 20; seed++) { const S = build(P, seed, true); S.run(); const first = S.log.filter(e => e.type === 'move' && e.t < 0.1).map(e => S.units[e.u].name); assert.ok(first.indexOf('Leona') < first.indexOf('Sett') || !first.includes('Sett'), first.join()); }
  const S = build(P, 1), u = S.units[0], from = u.hex, order = S.hexesNextTo(u)[from].map(n => direction(from, n));
  assert.deepEqual(order, S.R.path_direction_order.filter(d => order.includes(d)));
  assert.equal(S.route(u, []), null);
});

test('consumables: charms and boosters raise stats without taking an item slot', () => {
  const make = consumables => build(prepare({ patch: '19.2b', stage: 4, a: { units: [at('Jinx', 4, 1, { items: ['Last Whisper', 'Giant Slayer', "Guinsoo's Rageblade"], consumables })] }, b: { units: [at('Illaoi', 1, 4)] } }, patch, files, {}), 1).units[0];
  const plain = make([]), u = make(['Joyous Charm', 'Fearless Charm', 'Passion Charm', 'Energetic Charm', 'Lucky Charm', 'Armor and Magic Resist Booster', 'Mana Regen Booster']);
  near(u.s.ad - plain.s.ad, 0.15); near(u.s.ap - plain.s.ap, 0.15); near(u.s.as - plain.s.as, 0.12); near(u.s.crit - plain.s.crit, 0.1); near(u.s.pctHp - plain.s.pctHp, 0.15);
  near(u.s.armor - plain.s.armor, 10); near(u.s.manaRegen - plain.s.manaRegen, 1); assert.ok(u.maxHp > plain.maxHp); assert.equal(u.itemCount, plain.itemCount);
  assert.throws(() => make(['Reforger']), /doesn't raise/);
});

test('five Prodigies heal the ally with the least Health for 10% of their ability damage, and get the credit', () => {
  const five = [['Neeko', 5], ['Lux', 4], ['Malzahar', 7], ['Alune', 6], ['Ekko', 3]].map(([champion, col]) => ({ champion, star: 2, row: champion === 'Ekko' ? 1 : 4, col, items: [] }));
  const healed = units => { const S = board({ units }, { units: [{ champion: 'Olaf', star: 2, row: 1, col: 4, items: [] }, { champion: 'Leona', star: 2, row: 1, col: 5, items: [] }] }); S.run(); return S.log.filter(e => e.type === 'heal' && S.units[e.u]?.name === 'Malzahar').map(e => S.units[e.v].name); };
  const five5 = healed(five); assert.ok(five5.length > 0 && five5.every(n => n !== 'Malzahar') && five5.includes('Ekko'), five5.join());
  assert.equal(healed(five.filter(u => u.champion !== 'Neeko')).length, 0);
});

test('Gu Feng gives 2% AD, AP and Health and 2 Armor and Magic Resist per level, and Scroll of The Beast adds its stats', () => {
  const side = items => ({ level: 8, units: [{ champion: 'Xayah', star: 1, row: 4, col: 7, items }, { champion: 'Wukong', star: 1, row: 1, col: 4 }, { champion: 'Lee Sin', star: 1, row: 1, col: 3 }] });
  const xayah = items => board(side(items), { units: [{ champion: 'Leona', star: 1, row: 1, col: 4 }] }).units[0].s, plain = xayah([]), beast = xayah(['Scroll of The Beast']);
  near(plain.ad, 0.16); near(plain.pctHp, 0.16);
  near(beast.ad - plain.ad, 0.2); near(beast.ap - plain.ap, 0.2); near(beast.omnivamp - plain.omnivamp, 0.15); near(beast.manaRegen - plain.manaRegen, 3);
});

test("Gambler's Blade counts the bank up to 30 gold, and Mogul's Mail stacks 35 times", () => {
  const as = gold => board({ units: [{ champion: 'Jinx', star: 1, row: 4, col: 4, items: ["Gambler's Blade"] }], options: { gold } }, { units: [{ champion: 'Leona', star: 1, row: 1, col: 4 }] }).units[0].s.as;
  near(as(13) - as(0), 0.13); near(as(90) - as(0), 0.3);
  const S = board({ units: [{ champion: 'Leona', star: 2, row: 1, col: 4, items: ["Mogul's Mail"] }] }, { units: [{ champion: 'Jinx', star: 2, row: 4, col: 4 }] }), u = S.units[0], was = [u.s.armor, u.s.flatHp];
  for (let i = 0; i < 40; i++) S.damage(S.units[1], u, 1, 'true', 'attack');
  near(u.s.armor - was[0], 35); near(u.s.flatHp - was[1], 105);
});

test("Janna's opening tornado: 3 hexes wide, up her own column, and it reaches the back row at about 1.3s", () => {
  const S = board({ units: [{ champion: 'Janna', star: 1, row: 3, col: 4 }] }, { units: [{ champion: 'Ziggs', star: 1, row: 4, col: 4 }, { champion: 'Teemo', star: 1, row: 4, col: 5 }, { champion: 'Lux', star: 1, row: 4, col: 7 }] }), stunned = {};
  for (const e of S.units.slice(1)) { e.canMove = false; S.every(S.units[0], S.dt, () => { if (e.stunUntil > S.time) stunned[e.name] ??= S.time; }); } S.run();
  for (const n of ['Ziggs', 'Teemo']) assert.ok(stunned[n] > 1.2 && stunned[n] < 1.4, `${n} ${stunned[n]}`); assert.ok(!(stunned.Lux < 2));
});
test('Verticality III counts allies that share a trait, and only the strongest Janna sends the tornado', () => {
  const S = board({ augments: ['Verticality III'], units: [{ champion: 'Lulu', star: 1, row: 4, col: 1 }, { champion: 'Ziggs', star: 1, row: 4, col: 2 }, { champion: 'Leona', star: 1, row: 1, col: 4 }] }, { units: [{ champion: 'Olaf', star: 1, row: 1, col: 4 }] });
  const plain = board({ units: [{ champion: 'Lulu', star: 1, row: 4, col: 1 }, { champion: 'Ziggs', star: 1, row: 4, col: 2 }, { champion: 'Leona', star: 1, row: 1, col: 4 }] }, { units: [{ champion: 'Olaf', star: 1, row: 1, col: 4 }] });
  near(S.units[0].s.ap - plain.units[0].s.ap, 0.035); near(S.units[2].s.ap - plain.units[2].s.ap, 0);
  const J = board({ units: [{ champion: 'Janna', star: 1, row: 4, col: 2 }, { champion: 'Janna', star: 2, row: 4, col: 6 }] }, { units: [2, 6].map(col => ({ champion: 'Leona', star: 1, row: 4, col: 8 - col })) });
  J.run(); assert.equal(J.log.filter(e => e.type === 'stun' && e.t < 1.2 && J.units[e.u]?.name === 'Janna' && J.units[e.u].star === 1).length, 0);
});

test('ABILITIES.md matches the notes in the code and the recorded boards', async () => {
  const { execFileSync } = await import('node:child_process'); execFileSync(process.execPath, [new URL('../tools/abilities.mjs', import.meta.url).pathname, '--check']);
});

test("on-hit effects work at 45% for each of Ashe's three arrows and at 40% for each of Graves's five bullets (reference)", () => {
  for (const [champion, share] of [['Ashe', 3 * 0.45], ['Graves', 5 * 0.4]]) {
    const S = board({ units: [{ champion, star: 1, row: 1, col: 4, items: ["Wit's End"] }] }, wall), [u, e] = S.units; e.base.hp = 1e6; S.refreshHp(e); e.s.mr = 0; e.ability = null; e.canAttack = false; u.s.crit = u.s.amp = 0; S.run();
    const cast = S.log.filter(x => x.type === 'cast' && x.u === 0).map(x => x.t), hit = S.log.filter(x => x.type === 'damage' && x.by === "Wit's End" && x.t < 25), full = hit.find(x => x.t < cast[0]).amt, first = hit.find(x => x.t > cast[0] + 0.3).amt;
    near(first / full, share, 0.02);
  }
});

test("Olaf's revive is a heal, so Wound cuts it (4-6 and 5-5 of the fourth recording)", () => {
  const go = wound => { const S = board({ units: [{ champion: 'Olaf', star: 1, row: 1, col: 4 }] }, wall), [u, e] = S.units; e.canAttack = false; e.ability = null; if (wound) S.applyDebuff(e, u, 'wound', 0.33, 99); S.after(1, () => S.damage(e, u, 1e6, 'true', 'item')); let top = 0; S.after(1.9, () => { top = u.hp / u.maxHp; }); S.run(); return top; };
  assert.ok(go(false) > 0.95); const w = go(true); assert.ok(w > 0.6 && w < 0.72, `${w}`);
});

test('What a champion collected in earlier rounds counts if the fight gives it: Viego, Neeko, Illaoi', () => {
  const go = (champion, n) => board({ units: [{ champion, star: 1, row: 1, col: 4 }], options: { stacks: { [champion]: n } } }, wall);
  near(go('Neeko', 5).units[0].s.ap - go('Neeko', 0).units[0].s.ap, 0.05);
  near(go('Illaoi', 1).units[0].duraMul / go('Illaoi', 0).units[0].duraMul, 0.85);
  const swords = n => { const S = go('Viego', n), [u, e] = S.units; e.base.hp = 1e6; S.refreshHp(e); e.s.armor = 0; u.s.crit = 0; S.run(); return S.log.find(x => x.type === 'damage' && x.by === 'swords').amt; };
  near(swords(2) / swords(0), 1.2, 0.01);
});

// Timings read from the recordings on December 24 (vod-fights/ability_readings_2026-12-24.md).
const timed = (champion, x = {}, foes = [['Sett', 1, 4]], opt = {}) => {
  const S = board({ units: [{ champion, star: 1, row: 1, col: 4, ...x }], ...opt }, { units: foes.map(([c, row, col]) => ({ champion: c, star: 1, row, col })) }), u = S.units[0]; u.s.crit = u.s.amp = 0;
  for (const e of S.units.slice(1)) { e.base.hp = 1e6; S.refreshHp(e); e.canAttack = e.canMove = e.usesMana = false; e.ability = null; e.hooks = {}; e.s.armor = e.s.mr = 0; } u.base.hp = 1e6; S.refreshHp(u);
  return { S, u, run() { S.run(); const c = S.log.filter(e => e.type === 'cast' && e.u === 0).map(e => e.t); return { c, hits: n => S.log.filter(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability' && e.t > c[n] - 0.01 && e.t < (c[n + 1] ?? 99)).map(e => ({ v: e.v, t: e.t - c[n], amt: e.amt })) }; } };
};
test('Jax jumps to a target more than 1 hex away once his Mana is full, and only then', () => {
  const go = (mana, foe) => { const { S, u } = timed('Jax', {}, [foe]); u.mana = mana; S.on(u, 'start', () => { u.mana = mana; }); S.run(); return { S, of: type => S.log.filter(e => e.type === type && e.u === 0), hit: S.log.find(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability') }; };
  const far = go(30, ['Sett', 4, 4]), [cast] = far.of('cast'), [jump] = far.of('dash');
  assert.equal(far.of('move').length, 0); near(jump.t, cast.t); assert.equal(far.of('dash').length, 1); assert.equal(DIST[jump.to][far.S.units[1].hex], 1); assert.ok(DIST[jump.from][jump.to] > 1);
  near(far.hit.t - cast.t, 0.2, 0.04); assert.ok(far.of('damage').some(e => e.by === 'attack' && e.t > cast.t)); // he goes on attacking from there
  const near1 = go(30, ['Sett', 1, 4]); assert.equal(near1.of('dash').length, 0); assert.ok(near1.of('cast').length); near(near1.hit.t - near1.of('cast')[0].t, 0.2, 0.04);
  const empty = go(0, ['Sett', 4, 4]); assert.ok(empty.of('move').length > 1); assert.equal(empty.of('dash').length, 0);
});
test('Pyke hits at 0.3s and costs little attack time; an execute is another cast that costs no Mana', () => {
  const a = timed('Pyke'), r = a.run(); near(r.hits(0)[0].t, 0.3, 0.05);
  const b = timed('Pyke'); let mana; b.S.after(1, () => { const e = b.S.units[1]; mana = b.u.mana; e.hp = 0.09 * e.maxHp; b.S.damage(b.u, e, 1, 'true', 'item'); b.S.after(0.2, () => { assert.ok(!e.dead); assert.equal(b.u.mana, mana); }); b.S.after(0.45, () => assert.ok(e.dead)); }); b.S.run();
});
test("Taliyah's rocks land about 0.4s apart, and her third cast is a wave from behind the enemy's back row", () => {
  const foes = [['Sett', 1, 4], ['Zoe', 4, 4]], r = timed('Taliyah', { row: 3 }, foes).run(), rocks = r.hits(0).slice(0, 3); near(rocks[1].t - rocks[0].t, 0.415, 0.05);
  const wave = r.hits(2), front = wave.find(h => h.v === 1), back = wave.find(h => h.v === 2); assert.ok(back.t > 1.9 && back.t < 2.35, `${back.t}`); assert.ok(front.t > 2.3 && front.t < 2.7, `${front.t}`);
});
test('Zac lands on his target, hurts everyone around it and springs back', () => {
  const { S, run } = timed('Zac', {}, [['Sett', 1, 4], ['Zoe', 2, 4]]), [home, sett, zoe] = S.units.map(u => u.hex), r = run(), d = S.log.filter(e => e.type === 'dash' && e.u === 0).slice(0, 2); assert.equal(DIST[home][zoe], 2);
  assert.deepEqual([d[0].from, d[0].to, d[1].from, d[1].to], [home, sett, sett, home]); assert.deepEqual(r.hits(0).map(h => h.v).sort(), [1, 2]);
});
test('Aurora blinks away 0.27s into her cast and is back at 1.5, on her own hex', () => {
  const { S, u, run } = timed('Aurora', { row: 3 }, [['Sett', 1, 4], ['Zoe', 1, 5], ['Neeko', 1, 6]]), home = u.hex, r = run(), d = S.log.filter(e => e.type === 'dash' && e.u === 0).slice(0, 2);
  near(d[0].t - r.c[0], 0.27, 0.04); near(d[1].t - r.c[0], 1.5, 0.04); assert.equal(d[1].to, home); assert.equal(u.hex, home); assert.equal(r.hits(0).length, 3); near(r.hits(0)[0].t, 0.87, 0.04);
  const seen = S.frames.find(f => f[0] > d[0].t + 0.5)[1][0]; near(seen[0], X[d[0].to], 0.01); near(seen[1], Y[d[0].to], 0.01); // and the replay shows her there
});
test('Rakan lands on the free hex with the most enemies beside it', () => {
  const { S, run } = timed('Rakan', { row: 1 }, [['Sett', 1, 4], ['Zoe', 3, 2], ['Neeko', 3, 3], ['Lux', 4, 2]]), foes = S.units.slice(1, 5).map(e => e.hex), beside = h => foes.filter(f => DIST[h][f] === 1).length; run();
  const d = S.log.find(e => e.type === 'dash' && e.u === 0), free = [...Array(N).keys()].filter(h => !foes.includes(h)); assert.equal(beside(d.to), Math.max(...free.map(beside)));
});
test('Mounted, Rell lands on the hex of a target that has just died', () => {
  const { S, u, run } = timed('Rell', {}, [['Sett', 1, 4], ['Zoe', 1, 3]]); let at; S.after(3, () => S.damage(S.units[2], u, 0.6 * u.hp, 'true')); S.on(u, 'cast', () => { if (u.mounted && at === undefined) { at = u.target.hex; const e = u.target; S.after(0.3, () => { e.hp = 1; S.damage(u, e, 1e5, 'true'); }); } });
  run(); const d = S.log.find(e => e.type === 'dash' && e.u === 0); assert.equal(d.to, at);
});
test('Nidalee pounces on her target, then the closest new enemies near it, then her target again, and lands back on her own hex', () => {
  const l = timed('Nidalee', { row: 3 }, [['Sett', 1, 4], ['Zoe', 1, 3], ['Neeko', 2, 4]]).run().hits(0).slice(0, 4); assert.equal(l.length, 4);
  near(l[3].t, 1.66, 0.08); assert.equal(l[3].v, l[0].v); assert.equal(new Set(l.map(e => e.v)).size, 3);
  // Two hexes from her target she lands beside it in the end. Beside it she comes back to where she was.
  for (const far of [true, false]) {
    const { S, run } = timed('Nidalee', { row: far ? 2 : 1 }, [['Sett', 1, 4], ['Zoe', 1, 3], ['Neeko', 2, 4]]), foes = S.units.slice(1).map(e => e.hex), home = S.units[0].hex; run();
    const d = S.log.filter(e => e.type === 'dash' && e.u === 0).slice(0, 5); assert.equal(d[0].from, home); assert.deepEqual([d[0].to, d[3].to], [foes[0], foes[0]]); assert.equal(DIST[d[4].to][foes[0]], 1); if (!far) assert.equal(d[4].to, home);
  }
});
test('Nidalee comes down again when nobody is left for her last pounce, and goes on fighting once there is', () => {
  const { S, u, run } = timed('Nidalee', { row: 1 }, [['Sett', 1, 4], ['Zoe', 1, 3], ['Neeko', 2, 4]]); let cast;
  S.on(u, 'cast', () => { cast ??= S.time; if (cast === S.time) S.after(1.5, () => S.units.slice(1).forEach(e => S.untargetable(e, 1))); }); run();
  const down = S.log.find(e => e.type === 'dash' && e.u === 0 && e.t > cast + 1.6); assert.ok(down.t < cast + 2, `down after ${down.t - cast}s`);
  assert.ok(S.log.some(e => e.type === 'damage' && e.u === 0 && e.t > cast + 2.5 && e.t < cast + 5));
});
test("Rell's speakers blast four times, but only at enemies next to her", () => {
  const h = timed('Rell', {}, [['Sett', 1, 4], ['Zoe', 3, 4]]).run().hits(0); assert.equal(h.length, 4); assert.ok(h.every(x => x.v === 1)); near(h[0].t, 0.3, 0.05); near(h[3].t, 3.4, 0.08);
});
test('Rell neither attacks nor gains Mana for 1.5s while she mounts', () => {
  const { S, u } = timed('Rell'); let then; S.after(6, () => { S.damage(S.units[1], u, 0.6 * u.hp, 'true'); then = u.mana; }); S.after(7.4, () => assert.equal(u.mana, then)); S.run();
  const at = S.log.find(e => e.type === 'form' && e.name === 'Mounted').t, next = S.log.find(e => e.u === 0 && (e.type === 'cast' || e.type === 'damage' && e.kind === 'attack') && e.t > at).t - at; assert.ok(next > 1.49 && next < 2.6, `${next}`);
});
test('Every fifth missile of Jinx, second slam of Vi and second laser of Zeri counts as an attack for items, without damage of its own', () => {
  for (const [champion, count] of [['Jinx', 3], ['Vi', 2], ['Zeri', 3]]) {
    const { S, u } = timed(champion, { items: ['Flickerblades'] }); let casts = 0, seen = 0; S.on(u, 'cast', () => casts++); S.on(u, 'attack', a => { if (a.simulated && casts === 1) seen++; }); S.run();
    assert.equal(seen, count, champion); const hits = S.log.filter(e => e.type === 'damage' && e.u === 0 && e.kind === 'attack').length; assert.ok(hits <= u.stats.attacks, champion);
  }
});
test('Dr. Mundo and Taric have no cast time', () => {
  for (const c of ['Dr. Mundo', 'Taric']) { const { S, u } = timed(c); let seen = 0; S.on(u, 'cast', () => { seen++; assert.ok(u.cast.end <= S.time + 1e-6); }); S.run(); assert.ok(seen > 0, c); }
});
test("Garen's wave is almost 3 hexes wide and reaches the back row; Qiyana's is 2 wide and only goes past her target", () => {
  const foes = [['Sett', 1, 4], ['Zoe', 4, 2], ['Ziggs', 4, 3], ['Lux', 4, 4], ['Syndra', 4, 5], ['Ashe', 4, 6]], g = timed('Garen', {}, foes).run().hits(0), front = g.find(e => e.v === 1), back = g.filter(e => e.v > 1);
  assert.ok(back.length >= 2); assert.ok(back.every(e => e.t > front.t + 0.3)); near(front.t, 1.03, 0.05);
  const q = timed('Qiyana', {}, [...foes, ['Jax', 2, 3], ['Kayn', 2, 4], ['Vi', 2, 5]]).run().hits(0); near(q[0].t, 0.2, 0.05); assert.ok(q.length >= 2); assert.ok(q.every(e => e.v === 1 || e.v > 6));
});
test("Garen's wave hits units up to 1.5 hexes to the side and right beside him, not from 2 on", () => {
  const foes = [['Sett', 1, 4], ['Jax', 1, 5], ['Kayn', 1, 2], ['Vi', 1, 7]], { S, u, run } = timed('Garen', {}, foes); const g = run().hits(0).map(e => S.units[e.v].name).sort();
  assert.ok(g.includes('Sett') && g.includes('Jax') && !g.includes('Vi'), g.join());
});
test("Each of Zeri's 6 lasers crosses the whole board through her target, from 2.1s to 2.55s", () => {
  const l = timed('Zeri', { row: 4 }).run().hits(0); assert.equal(l.length, 6); near(l[0].t, 2.1, 0.06); near(l[5].t, 2.55, 0.08);
});
test("K'Sante's taunt gets who can already hit him, not everyone near him", () => {
  const caught = [], P = prepare(spec([one("K'Sante", { row: 1, col: 4 })], [one('Leona', { row: 1, col: 4, star: 3 }), one('Neeko', { row: 3, col: 4 }), one('Sett', { row: 2, col: 1 })]), patch, files);
  for (let seed = 1; seed <= 10; seed++) { const S = build(P, seed, true), taunt = S.taunt.bind(S); S.taunt = (s, e, d) => { caught.push([e.name, S.inRange(e, s)]); taunt(s, e, d); }; S.run(); } // he doesn't live long enough in every run
  assert.ok(caught.length > 0); assert.ok(caught.every(([, reach]) => reach)); assert.ok(caught.some(([n]) => n === 'Neeko'));
});

test("K'Sante's slam only hurts his target", () => {
  const { run } = timed("K'Sante", {}, [['Sett', 1, 4], ['Zoe', 1, 3], ['Neeko', 1, 5]]), r = run(); assert.equal(r.hits(0).length, 1);
});
test('Olaf lands his next attack about 1.1s after he is back at full Health', () => {
  const { S, u } = timed('Olaf'); S.after(3, () => S.damage(S.units[1], u, 1e9, 'true', 'item')); S.run();
  const at = S.log.find(e => e.type === 'revive').t, hit = S.log.find(e => e.type === 'damage' && e.u === 0 && e.t > at); near(hit.t - at, 1.9, 0.1);
});
test('With one enemy to hit, Kayn moves to the nearest other hex beside it; Lucian dashes 2 to 4 hexes along his row or further back', () => {
  const dashes = (c, x, foes) => { const { S, run } = timed(c, x, foes); run(); return S.log.filter(e => e.type === 'dash' && e.u === 0); };
  const k = dashes('Kayn')[0]; near(Math.hypot(X[k.to] - X[k.from], Y[k.to] - Y[k.from]), 1, 0.01);
  for (const d of dashes('Lucian', { row: 2 }).slice(0, 1)) { assert.ok((d.to / 7 | 0) <= (d.from / 7 | 0)); assert.ok(DIST[d.from][d.to] >= 2 && DIST[d.from][d.to] <= 4); }
});
test('Kayn moves to where his swipe hits the most enemies, and stays if he already stands there', () => {
  let seen = 0; const lineUp = (from, a, b) => Math.abs((X[a] - X[from]) * (Y[b] - Y[from]) - (Y[a] - Y[from]) * (X[b] - X[from])) < 0.3 && DIST[from][b] === 2;
  for (const second of [[2, 3], [2, 4], [1, 5], [1, 3]]) {
    const { S, run } = timed('Kayn', {}, [['Sett', 1, 4], ['Lux', ...second]]), foes = S.units.slice(1).map(u => u.hex), from = S.units[0].hex, there = lineUp(from, ...foes), r = run(), d = S.log.filter(e => e.type === 'dash' && e.u === 0);
    assert.equal(d.length, there ? 0 : 1); if (there) seen++; // once there, he stays for every later cast
    if (!there) { near(d[0].t, r.c[0], 0.05); assert.equal(DIST[d[0].to][foes[0]], 1); assert.ok(DIST[from][d[0].to] <= 2); assert.ok(lineUp(d[0].to, ...foes)); }
    assert.deepEqual([...new Set(r.hits(0).map(e => e.v))].sort(), [1, 2]);
  }
  assert.equal(seen, 1);
});
test('Briar picks either of two enemies equally far away', () => {
  const picks = new Set();
  for (let seed = 1; seed <= 20; seed++) {
    const S = build(prepare(spec([one('Briar', { row: 1, col: 4 })], [one('Sett', { row: 1, col: 4 }), one('Lux', { row: 3, col: 3 }), one('Zoe', { row: 3, col: 6 })]), patch, files), seed, true), u = S.units[0];
    for (const e of S.units) { e.base.hp = 1e6; S.refreshHp(e); if (e !== u) e.canAttack = e.canMove = e.usesMana = false; } S.run();
    const d = S.log.find(e => e.type === 'dash' && e.u === 0), at = [2, 3].map(i => DIST[d.from][S.units[i].hex]); assert.equal(at[0], at[1]); picks.add(S.log.find(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability' && e.t >= d.t).v);
  }
  assert.deepEqual([...picks].sort(), [2, 3]);
});
test('Briar flies over her target and ends on the free hex behind it', () => {
  const { S, run } = timed('Briar', {}, [['Sett', 1, 4], ['Lux', 3, 4]]); run(); const d = S.log.find(e => e.type === 'dash' && e.u === 0), lux = S.units[2].hex;
  assert.equal(DIST[d.to][lux], 1); assert.equal(DIST[d.from][d.to], DIST[d.from][lux] + 1);
});
test("Gwen's snip covers three rows; Kayle's area hit lands 5s after her Mana empties; Jhin starts with one violin", () => {
  const g = timed('Gwen', {}, [['Sett', 1, 4], ['Zoe', 2, 1], ['Lux', 4, 7]]), h = g.run().hits(0).filter(e => Math.abs(e.t - 1.3) < 0.06); assert.deepEqual([...new Set(h.map(e => e.v))].sort(), [1, 2]);
  assert.ok(timed('Kayle', { row: 3 }).run().hits(0).some(e => Math.abs(e.t - 5) < 0.06));
  const j = timed('Jhin', { row: 4 }); j.S.run(); const shots = j.S.log.filter(e => e.type === 'damage' && e.u === 0), n = []; for (const e of shots) if (e.by === 'violin') n[Math.round(e.t * 10)] = (n[Math.round(e.t * 10)] ?? 0) + 1;
  assert.deepEqual(n.filter(Boolean).slice(0, 5), [1, 2, 3, 4, 1]);
});

test("the replay's running panel totals end at the fight's own, and only the magic part of Blocked is purple", () => {
  const S = build(loadFight(new URL('../../vod-fights/blind_2026-12-23b/3-6.json', import.meta.url).pathname), 3, true); S.run();
  const last = S.frames.at(-1)[2]; S.units.forEach((u, i) => { const p = S.panel(u); assert.deepEqual(last[i], [p.damage, p.blocked, p.magic, p.healed, p.shielded].map(Math.round), u.name); assert.ok(p.magic <= p.blocked + 1e-6); });
  assert.ok(S.units.some(u => S.panel(u).magic > 0) && S.units.some(u => S.panel(u).blocked > S.panel(u).magic + 1));
  for (let k = 1; k < S.frames.length; k++) S.frames[k][2].forEach((x, i) => x.forEach((v, j) => assert.ok(v >= S.frames[k - 1][2][i][j], 'totals only grow')));
});

test('the summary covers the Infernal Idol too, with Blocked and healing for every unit', () => {
  const P = loadFight(new URL('../../vod-fights/blind_2026-12-23b/3-6.json', import.meta.url).pathname), s = summarise(P, runMany(P, { runs: 10 }));
  assert.ok(s.units.some(u => u.team === 'a' && u.name === 'Infernal Idol')); assert.ok(s.units.every(u => u.blocked.low <= u.blocked.typical && u.healing.typical <= u.healing.high));
  assert.ok(Object.keys(s.survivors_when_winning.a).every(k => +k <= 7), 'the Idol is no survivor');
});

// Read from all six of his casts in the fifth recording.
test("Baron Nashor's musicians: the 4 enemies nearest to him, and they play on after he dies", () => {
  const enemies = [1, 2, 3, 4].map(col => one('Leona', { row: 1, col, star: 3 })).concat([one('Jinx', { row: 4, col: 1 }), one('Aurora', { row: 4, col: 7 })]);
  const S = build(prepare(spec([one('Baron Nashor', { row: 1, col: 4 }), one('Taric', { row: 4, col: 7, star: 3 })], enemies), patch, files), 1, true), u = S.units[0], hit = new Map(); let died = 0;
  for (const e of S.units.slice(1)) e.canAttack = e.canMove = false; u.canMove = u.canAttack = false; u.mana = S.maxMana(u);
  S.after(3, () => { S.damage(S.units[1], u, 1e6, 'true'); died = u.dead ? S.time : 0; }); const o = S._overtime.bind(S); S._overtime = () => { o(); if (S.time > 7) S.over ??= { winner: -1, time: 7 }; };
  S.run();
  const hits = S.log.filter(e => e.type === 'damage' && e.by === 'orchestra'); for (const e of hits) hit.set(e.v, (hit.get(e.v) ?? 0) + 1);
  assert.deepEqual([...hit.keys()].map(i => S.units[i].name), Array(4).fill('Leona')); assert.ok(died && hits.some(e => e.t > died + 0.5)); assert.deepEqual([...hit.values()].sort((a, b) => b - a), [12, 8, 8, 8]);
});

test("agrim's own casts in the Tocker's runs: Vladimir, Thresh, Smeech, K/DA Akali and Lulu (vod-fights/own_casts_2026-12-24.md)", () => {
  // One champion against a wall that can't die or act. Returns the damage it deals, timed from its nth cast.
  const after = (name, nth, more = {}) => {
    const S = board({ units: [{ champion: name, star: 2, row: 1, col: 4, ...more }] }, wall), u = S.units[0]; for (const k of S.units) { k.base.hp = k.hp = k.maxHp = 90000; if (k !== u) k.stunUntil = 999; } S.run();
    const t = S.log.filter(e => e.type === 'cast' && e.u === 0)[nth - 1].t; return S.log.filter(e => e.type === 'damage' && e.u === 0 && e.kind === 'ability' && e.t > t - 1e-6).map(e => ({ ...e, t: e.t - t }));
  };
  const near = (a, b) => assert.ok(Math.abs(a - b) < 0.07, `${a} is not ${b}`);
  near(after('Vladimir', 5).filter(e => e.t > 0.5)[0].t, 1.54);
  // With one enemy near, all three drains go to it: 12 ticks and 3 x 75 Health in all (with his Ability Power).
  const drain = after('Thresh', 1).filter(e => e.dtype === 'true' && e.t < 3.2), ticks = [...new Set(drain.map(e => e.t.toFixed(2)))]; near(+ticks[0], 0.25); assert.equal(ticks.length, 12); near(+ticks.at(-1), 3); assert.equal(drain.length, 36); assert.ok(Math.abs(drain.reduce((a, e) => a + e.amt, 0) - 225) < 25);
  const strikes = after('Smeech', 1).filter(e => e.t > 1 && e.t < 3); assert.deepEqual(strikes.length, 4); [1.42, 1.92, 2.42, 2.92].forEach((t, k) => near(strikes[k].t, t));
  const burn = after('Akali (K/DA)', 3).filter(e => e.t > 1.2 && e.t < 2.2); assert.ok(burn.length && burn[0].t > 1.25 && burn.at(-1).t < 2.1);
  // Lulu: Whimsy to the damage dealer, then Wild Growth to the Tank who holds items, though Annie has less Health left.
  const S = build(prepare(JSON.parse(readFileSync(new URL('../../vod-fights/tockers_2026-12-24c/2-3.json', import.meta.url))), patch, files), 1, true), got = [], decaying = S.decaying.bind(S), mod = S.mod.bind(S);
  S.decaying = (u, k, x, d) => { if (S._running?.name === 'Lulu' && S._running.team === 0) got.push(u.name); return decaying(u, k, x, d); }; S.mod = (u, k, ...a) => { if (k === 'flatHp' && S._running?.name === 'Lulu' && S._running.team === 0) got.push(u.name); return mod(u, k, ...a); }; S.run();
  assert.deepEqual(got.slice(0, 2), ['Ziggs', 'Ekko']);
});

test("walking: the enemy Taric turns to Braum, who has just stepped up (agrim's 3-6, third recording)", () => {
  const run = on => { const S = build(prepare(JSON.parse(readFileSync(new URL('../../vod-fights/blind_2026-12-23b/3-6.json', import.meta.url))), patch, files, { first_step_switches: on }), 1, true); S.run(); const i = S.units.findIndex(u => u.name === 'Taric'); return S.log.find(e => e.type === 'move' && e.u === i).to; };
  assert.equal(run(true), fromSeat(1, 2, 3)); assert.notEqual(run(false), run(true));
});

test('a target a unit turns down on its first step is not in the log (3-6, third recording)', () => {
  const S = build(prepare(JSON.parse(readFileSync(new URL('../../vod-fights/blind_2026-12-23b/3-6.json', import.meta.url))), patch, files), 1, true), first = S.switchFirstTargets.bind(S);
  let checked = 0;
  S.switchFirstTargets = units => { first(units); for (const u of units) if (u.target && !u.taunt) { checked++; assert.equal(S.log.findLast(e => e.type === 'target' && e.u === u.i).v, u.target.i, u.name); } };
  S.run(); assert.ok(checked > 0);
});

test("the Infernal Idol's hits ignore Armor (32, 33 and 40 in the damage panel of 3-6, third recording)", () => {
  const S = board({ options: { idol: { row: 1, col: 4 } }, units: [{ champion: 'Swain', star: 1, row: 4, col: 7 }, { champion: 'Olaf', star: 1, row: 4, col: 6 }, { champion: 'Camille', star: 1, row: 4, col: 5 }] }, { units: [{ champion: 'Sett', star: 3, row: 1, col: 4, items: ['Bramble Vest'] }] });
  const idol = S.units.find(u => u.name === 'Infernal Idol'), sett = S.units.find(u => u.name === 'Sett'); assert.ok(sett.s.armor > 50);
  ready(S); const by = src => S.damage(src, sett, 40, 'physical', 'item'), camille = S.units.find(u => u.name === 'Camille'); near(by(idol) / by(camille), (100 + sett.s.armor) / 100, 0.01);
});

test("Bard's wave: three hits an enemy, 0.1s apart, 30% less of what is left for each one it passes, and through the most enemies", () => {
  const S = board({ units: [{ champion: 'Bard', star: 1, row: 4, col: 4 }] }, { units: [[1, 2], [2, 2], [3, 2], [4, 2]].map(([row, col]) => ({ champion: 'Lux', star: 3, row, col })) }), bard = S.units[0], lux = S.units.slice(1);
  for (const u of S.units) { u.canMove = false; u.canAttack = false; u.usesMana = false; } const hits = new Map(), hit = S.damage.bind(S);
  S.damage = (a, b, x, ...o) => { if (a === bard) hits.set(b, [...(hits.get(b) ?? []), [S.time, x]]); return hit(a, b, x, ...o); };
  S.after(0.1, () => bard.ability.run(S, bard, lux[0])); S.run();
  const by = [...hits.values()]; assert.equal(by.length, 4); by.forEach((l, k) => { assert.equal(l.length, 3); near(l[2][0] - l[0][0], 0.2, 0.04); near(l[0][1] / by[0][0][1], 0.7 ** k, 1e-6); });
});

test('no item on a recorded board only gives its stats', () => { // four artifacts of the Kayle game did, and that hid why player 5 was too weak
  for (const d of ['23', '23b', '23c', '23d', '24', '24b']) { const dir = new URL(`../../vod-fights/blind_2026-12-${d}/`, import.meta.url);
    for (const f of readdirSync(dir).filter(f => /^\d-\d\.json$/.test(f))) assert.deepEqual([...loadFight(new URL(f, dir).pathname).notes.items], [], `${d} ${f}`); }
});
test("Gold Collector executes under 12%, and Blighting Jewel takes 2 Magic Resist, then gives 2 Mana", () => {
  const g = timed('Lucian', { items: ['Gold Collector'] }); g.S.after(1, () => { const e = g.S.units[1]; e.hp = 0.13 * e.maxHp; g.S.damage(g.u, e, 1, 'physical', 'ability'); assert.ok(!e.dead); e.hp = 0.119 * e.maxHp; g.S.damage(g.u, e, 1, 'physical', 'ability'); assert.ok(e.dead); }); g.S.run();
  const m = timed('Mel', { items: ['Blighting Jewel'] }), e = m.S.units[1]; e.s.mr = 3; const hit = () => m.S.damage(m.u, e, 1, 'magic', 'ability'); m.u.mana = 0; hit(); assert.equal(e.s.mr, 1); hit(); assert.equal(e.s.mr, 0); assert.equal(m.u.mana, 0); hit(); assert.ok(m.u.mana > 1.9);
});
test("Death's Defiance puts half of a hit off over 4 seconds and can't kill; Silvermere Dawn stuns with attacks twice every 4 seconds and can't be stunned", () => {
  const d = timed('Sett', { items: ["Death's Defiance"] }), foe = d.S.units[1]; d.u.canAttack = d.u.usesMana = false; d.u.ability = null; d.u.s.armor = d.u.s.mr = 0; d.S.after(0.5, () => { d.u.hp = 5000; d.S.damage(foe, d.u, 1000, 'magic', 'item'); assert.equal(Math.round(d.u.hp), 4500); });
  d.S.after(4.6, () => { assert.equal(Math.round(d.u.hp), 4000); assert.equal(Math.round(foe.stats.damage), 1000); d.S.damage(foe, d.u, 1000, 'magic', 'item'); d.u.hp = 100; d.S.after(4.1, () => assert.ok(!d.u.dead && d.u.hp >= 1 && d.u.hp < 2)); }); d.S.run();
  const w = timed('Sett', { items: ['Silvermere Dawn'] }); assert.equal(w.S.attackSpeed(w.u), 0.5); assert.equal(w.S.stun(w.S.units[1], w.u, 1), false); let n = 0; w.S.on(w.u, 'stunned', () => n++); w.S.after(9, () => assert.ok(n >= 4 && n <= 5, n)); w.S.run();
});
test("Encore repeats each of Lucian's shots, and Jhin's violins but not his own shot, at its strength", () => { // 6-1 of the Kayle game: 53, 53, 13, 13
  const l = timed('Lucian'); l.u.encore = 0.25; const h = l.run().hits(0).slice(0, 4).map(e => e.amt); assert.equal(h.length, 4); near(h[0], h[1], 0.2); near(h[2], h[0] / 4, 0.2); near(h[3], h[0] / 4, 0.2);
  const j = timed('Jhin'); j.u.encore = 0.25; j.S.run(); const e = j.S.log.filter(e => e.type === 'damage' && e.u === 0), v = e.filter(x => x.by === 'violin'); near(v[1].amt, v[0].amt / 4, 0.2); near(v[1].t - v[0].t, 0.45, 0.07); assert.equal(e.filter(x => x.by !== 'violin' && x.t < v[1].t + 0.3).length, 1);
});
test("a champion can have wind-ups of its own, taking turns where there are two, and Fighters attack 30% faster in stage 5", () => { // vod-fights/recheck_2026-12-25.md
  const starts = (champion, stage) => { const S = build(prepare({ ...spec([one(champion, { star: 1, row: 1 })], [one('Leona', { row: 1 })]), stage }, patch, files, {}), 1, true), u = S.units[0], l = []; u.usesMana = false; const launch = S.launch; S.launch = function (x, t) { if (x === u) l.push(S.time); return launch.call(this, x, t); }; S.run(); return { u, l }; };
  const x = starts('Xayah', 3), gap = 1.25; near(x.l[1] - x.l[0], gap + 0.16, 0.05); near(x.l[2] - x.l[1], gap - 0.16, 0.05); // she really alternates 1.43 and 1.07s
  assert.deepEqual(x.u.windups, [0.25, 0.41]); assert.deepEqual(starts('Malzahar', 3).u.windups, [0.59]); assert.deepEqual(starts('Neeko', 3).u.windups, [0.44]); assert.equal(starts('Taliyah', 3).u.windups, undefined);
  const g = starts('Gwen', 5); near(g.l[1] - g.l[0], 0.967, 0.02); // as in five recorded fights
});
test('a swing takes the same time at any Attack Speed up to 1.2 and less above it, and the first one starts a tick after units may set off', () => { // vod-fights/windups_in_seconds_2026-12-25.md
  const { S, u } = timed('Jax'); assert.equal(S.windup(u, 0, 0.7), 0.33); assert.equal(S.windup(u, 0, 1.2), 0.33); near(S.windup(u, 0, 2.4), 0.165, 1e-9); assert.equal(S.windup(timed('Sett').u, 0, 0.7), 0.4);
  const l = timed('Lux'); let first; const launch = l.S.launch; l.S.launch = function (x, t) { if (x === l.u) first ??= this.time; return launch.call(this, x, t); }; l.S.run(); near(first, 2 / 30 + 0.35, 0.034);
});
test("a champion's attacks fly at its own speed, and at 10 hexes a second without one", () => { // research finding 0007
  const flight = (champion, o = {}) => { const S = build(prepare(spec([one(champion, { row: 3 })], [one('Leona', { row: 1 })]), patch, files, o), 1, true), u = S.units[0]; u.usesMana = false; let shot; const launch = S.launch; S.launch = function (x, t) { const n = this.log.length, r = launch.call(this, x, t), e = this.log.slice(n).find(k => k.type === 'shot' && k.u === 0); if (x === u) shot ??= e && Math.hypot(x.x - t.x, x.y - t.y) / e.dur; return r; }; S.run(); return shot; };
  near(flight('Senna'), 19, 1); near(flight('Draven'), 7.1, 0.2); near(flight('Senna', { projectile_speed_by_champion: {} }), 10, 0.3);
});
test('Locke lands on the free hex behind the farthest enemy within 4 hexes, not on the near side', () => { // 12 of 14 recorded jumps, vod-fights/locke_landing_2026-12-26.md
  const S = build(prepare(spec([one('Locke', { row: 1, col: 4 })], [one('Leona', { row: 1, col: 4 }), one('Lux', { row: 3, col: 4 })]), patch, files, {}), 1, true), u = S.units.find(x => x.name === 'Locke'); let jump, lux;
  const dash = S.dash; S.dash = function (x, h, d) { if (x === u && !jump) { lux = this.units.find(e => e.name === 'Lux'); jump = { h, from: [u.x, u.y], to: lux.hex, free: Array.from(this.grid, (g, k) => g === -1 && DIST[k][lux.hex] === 1 ? k : -1).filter(k => k >= 0) }; } return dash.call(this, x, h, d); };
  S.run(); const far = h => Math.hypot(X[h] - jump.from[0], Y[h] - jump.from[1]); assert.ok(jump, 'he jumped'); assert.equal(DIST[jump.h][jump.to], 1); assert.ok(jump.free.length > 2); near(far(jump.h), Math.max(...jump.free.map(far))); assert.ok(far(jump.h) > far(jump.to));
});
test('the event log, the counters and the board agree after every tick of every recorded fight', () => { // each time one of them differed, it hid a bug or looked like a wrong rule
  for (const d of ['23', '23b', '23c', '23d', '24', '24b']) { const dir = new URL(`../../vod-fights/blind_2026-12-${d}/`, import.meta.url);
    for (const f of readdirSync(dir).filter(f => /^\d-\d\.json$/.test(f))) for (const seed of [1, 2]) {
      const S = build(loadFight(new URL(f, dir).pathname), seed, true), target = new Map(), casts = new Map(), tick = S._overtime.bind(S); let read = 0;
      const check = () => {
        for (; read < S.log.length; read++) { const e = S.log[read]; if (e.type === 'target') { assert.notEqual(target.get(e.u), e.v, 'a target is listed once'); target.set(e.u, e.v); } }
        casts.clear(); for (const e of S.log) if (e.type === 'cast') casts.set(e.u, (casts.get(e.u) ?? 0) + 1);
        for (const u of S.units) {
          const where = `${d} ${f}, seed ${seed}, ${S.time.toFixed(2)}s, ${u.name}`, unseen = u.cast && u.cast.event === null ? 1 : 0; // Lillia's bar empties a little after she starts
          assert.equal((casts.get(u.i) ?? 0) + unseen, u.stats.casts, `casts: ${where}`); if (u.dead) continue;
          if (u.target) assert.equal(target.get(u.i), u.target.i, `target: ${where}`);
          if (!u.ghost && !u.riding) assert.equal(S.grid[u.hex], u.i, `hex: ${where}`);
        }
        S.grid.forEach((i, h) => { if (i >= 0) assert.ok(!S.units[i].dead && (S.units[i].hex === h || S.units[i].name === 'Evelynn'), `hex ${h} is held by ${S.units[i].name}, who isn't on it: ${d} ${f}`); }); // Evelynn keeps her landing hex for the 0.1s before she jumps
      };
      S._overtime = () => { if (S.tick > 1) check(); tick(); }; S.run(); check();
    } }
});

test('a board with units whose name could not be read still plays: a Training Dummy stands in for each, and the Idol joins once', () => {
  const read = (f, unread = []) => { const spec = JSON.parse(readFileSync(new URL(`../../vod-fights/${f}.json`, import.meta.url))); for (const u of spec.b.units) if (unread.includes(u.champion)) u.champion = null; return fillGaps(spec); }, names = spec => build(prepare(spec, patch, files), 1).units.map(u => u.name);
  const board = read('blind_2026-12-26/4-1', ['Twisted Fate', 'Ezreal', 'Locke']), dummies = board.b.others.filter(o => o.name === 'Training Dummy');
  assert.deepEqual(dummies.map(o => [o.row, o.col, o.health]), [[4, 2, 1000], [4, 7, 1000], [3, 3, 1000]]);
  assert.equal(names(board).filter(n => n === 'Training Dummy').length, 3);
  assert.equal(names(read('blind_2026-12-26b/4-5')).filter(n => n === 'Infernal Idol').length, 1);
});

test('every recorded board with Heartsteel (3) names its Bias, and with (5) both', () => {
  const root = new URL('../../vod-fights/', import.meta.url), members = new Set(JSON.parse(readFileSync(new URL('../../game-data/data/champions.json', import.meta.url))).filter(c => c.traits.includes('Heartsteel')).map(c => c.name)); let seen = 0;
  for (const folder of readdirSync(root).filter(f => /^(blind|tockers)_/.test(f))) for (const file of readdirSync(new URL(`${folder}/`, root)).filter(f => /^\d-\d+\.json$/.test(f))) {
    const board = JSON.parse(readFileSync(new URL(`${folder}/${file}`, root)));
    for (const side of ['a', 'b']) {
      const T = board[side], n = new Set(T.units.filter(u => members.has(u.champion) && (u.champion !== 'Sona' || T.options?.sonaBand === 'Heartsteel')).map(u => u.champion)), biases = T.options?.biases ?? [];
      assert.equal(biases.length, n.size >= 5 ? 2 : n.size >= 3 ? 1 : 0, `${folder} ${file} ${side} has ${n.size} Heartsteel champions and the Biases [${biases}]`);
      for (const b of biases) { assert.ok(n.has(b), `${folder} ${file}: ${b} isn't on the board`); seen++; }
    }
  }
  assert.ok(seen >= 20);
});
