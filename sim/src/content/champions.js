// Champions with their own code, by game id. Most cast times are read from agrim's December 22 game: `time` is
// from the Mana emptying to when the next attack starts, `at` is when in that the ability goes off. Anyone missing here gets the stand-in (standin.js).
//   status: 'built', or 'partial' when something in the text is missing or its shape is a guess that matters.
//   notes: only what is still a guess or left out. Facts read from a recording go in a comment. ABILITIES.md is made from these (tools/abilities.mjs).
//   init(S, u, v): passives.  cast: { time, at, busy, run(S, u, target, v) }.
//   v('Key') reads a number from the patch file at the unit's star level.
// If a patch changes how an ability works, turn its entry into a list of { since: '19.3', ... }.

import { DIST, N, NEIGHBOURS, X, Y } from '../hex.js';
import { adjacent, later, live, repeat, stacks, volley } from './kit.js';
import { MID } from './champions_mid.js';
import { HIGH } from './champions_high.js';
/** Of the two hexes behind t, on t's own back-row side, the one most in line with u, or -1 if it is taken.
 *  Fits all six openings read from recordings. A hex t is walking to counts as where t is. */
function straightBehind(S, u, t) {
  const dx = X[t.hex] - X[u.hex], dy = Y[t.hex] - Y[u.hex], along = h => (X[h] - X[t.hex]) * dx + (Y[h] - Y[t.hex]) * dy, back = t.team === 0 ? -1 : 1;
  const behind = NEIGHBOURS[t.hex].filter(h => (Y[h] - Y[t.hex]) * back > 0.1), best = Math.max(...behind.map(along)), top = behind.filter(h => along(h) > best - 1e-6 && S.grid[h] === -1);
  const seen = S.luck?.teleports?.[u.i]; if (seen !== undefined && top.includes(seen)) return seen; // read off a recording
  return top.length ? top[(S.rand() * top.length) | 0] : -1;
}

/** Yunara's first orb lands 0.07 to 0.10s after her attack and the rest 0.017s apart (3-6 and 2-5 of the third recording). */
const ORB_DELAY = 0.085, ORB_GAP = 0.017;

// More champions are in champions_mid.js (2- and 3-costs) and champions_high.js (4-costs and up).
export const CHAMPIONS = {
  ...MID, ...HIGH,
  DA_Annie19: {
    status: 'built', notes: ['The width of her cone (45 degrees either side) is a guess. It reaches 2 hexes and hits next to her on both sides'],
    cast: { at: 0, run(S, u, t, v) {
      S.shield(u, u, S.ap(u, v('ShieldAP')), v('ShieldDuration'));
      later(S, u, 0.18, () => { const at = live(S, u, t); if (!at) return; for (const e of S.cone(u, at, 2, 45)) { S.applyDebuff(u, e, 'burn', v('BurnLevel') / 100, v('BurnDuration')); S.applyDebuff(u, e, 'wound', v('WoundLevel') / 100, v('BurnDuration')); S.damage(u, e, S.ap(u, v('TargetDamageAP')), 'magic'); } }); // 0.1 to 0.2s after her Mana empties (three casts, read December 24)
    } },
  },
  DA_Briar19: {
    // Her 3 fast attacks give no Mana: in agrim's round 2-1 she cast every 5.1s.
    status: 'built', notes: ['Of enemies equally many hexes away she takes either, with equal chance (agrim, from what the community says; ten recorded ties show no pattern)'],
    init(S, u, v) {
      S.on(u, 'attack', a => { if (!u.frenzy) return; a.noMana = true; a.kind = 'ability'; a.amount = S.ad(u, v('DamageFrenzyAD')); if (!--u.frenzy) S.mod(u, 'as', -v('FrenzyAS')); });
    },
    cast: { time: 1.1, at: 0.32, run(S, u, t, v) { // she lands about 0.65s after her Mana empties (three casts, 2-1)
      S.heal(u, u, S.ap(u, v('HealFrenzyAP')));
      const near = S.enemiesNear(u, v('HexRangeSnack')).filter(e => S.targetable(e)), far = Math.max(...near.map(k => S.dist(u, k))), ties = near.filter(k => S.dist(u, k) === far), e = ties.length ? ties[(S.rand() * ties.length) | 0] : t;
      // She flies onto that enemy and ends on the free hex behind it (13 of 20 later casts, research 0019; the nearest free hex, as before, in 2).
      if (S.dist(u, e) > 1) { const h = S.freeHexBehind(u, e); if (h >= 0) S.dash(u, h, 0.3); }
      if (S.dist(u, e) <= 1) u.target = u.prevTarget = e;
      for (const k of S.enemiesNear(u, v('HexRangeAOE'), e.hex)) S.damage(u, k, S.ad(u, v('DamageAOE_AD')), 'physical');
      if (!u.frenzy) S.mod(u, 'as', v('FrenzyAS')); u.frenzy = v('NumFrenzyAttacks'); u.ready = 1;
    } },
  },
  DA_Camille19: {
    status: 'built', notes: ['Her cone reaches 1 hex, 60 degrees either side. That is worked out from who it hit in a real fight', 'Her hookshot lands on the nearest enemy'],
    init(S, u, v) {
      S.onTeam(u.team, 'enemyDeath', e => { if (u.dead || S.over || u.target !== e) return; S.after(0.4, () => { // she lands 0.5 to 0.9s after the death (three jumps, read December 24)
        if (u.dead || S.over) return; const n = S.nearest(u, S.enemies(u).filter(k => S.targetable(k)))[0]; if (!n) return;
        if (S.dist(u, n) > 1) { const h = S.freeHexBeside(u, n); if (h >= 0) S.dash(u, h, 0.3); } if (S.dist(u, n) <= 1) u.target = n; S.damage(u, n, S.ad(u, v('PassiveDamage')), 'physical'); }); });
    },
    cast: { time: 0.7, at: 0.4 / 0.7, run(S, u, t, v) { for (const e of S.cone(u, t, 1, 60)) S.damage(u, e, S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage')), 'physical'); } },
  },
  DA_Elise19: {
    status: 'built', // Turning into a spider doesn't drop aggro (agrim). Her Bite Marks hero augment is not included.
    notes: ['Spider Form counts as extra max Health', 'How fast and how wide her web flies is a guess'],
    cast: { time: 1, at: 0.2, run(S, u, _t, v) { // webbed at about 0.25s and Mana back at 1.07s (one cast, 2-1)
      if (!u.spider) { u.spider = true; S.mod(u, 'flatHp', S.ap(u, v('BonusHealth'))); } else S.heal(u, u, S.ap(u, v('HealAmount')));
      const top = S.enemies(u).filter(e => S.targetable(e)).sort((a, b) => b.stats.damage - a.stats.damage)[0]; if (!top) return;
      S.ball(u, u, top, e => { S.stun(u, e, v('StunDuration')); S.damage(u, e, S.ap(u, v('Damage')), 'magic'); });
    } },
  },
  DA_Evelynn19: {
    // Her cast times in agrim's round 2-5 (4.9, 9.5, 12.9, 16.6, 21.3) need a late first attack and a Mana lock of about 0.5s.
    status: 'partial', notes: ['Where she lands at the start is only known when her target stands still. When it has just set off, the sim is usually wrong', 'Untargetable for 15s, but the 50% Durability needs 3 other allies alive. The text could also mean both need them'],
    init(S, u, v) {
      S.on(u, 'start', () => {
        S.untargetable(u, v('PassiveDuration')); u.canMove = u.canAttack = false; // she doesn't walk or attack until she reappears
        // Her pick is from before anyone moved. Behind a target that stands still she has the hex before anyone can walk onto it.
        let t, held = -1; S.after(S.dt, () => { t = u.target; if (S.R.opening_teleport_holds_hex && t && !(t.plan >= 0)) { held = straightBehind(S, u, t); if (held >= 0) S.grid[held] = u.i; } });
        S.after(S.R.opening_teleport_at, () => { if (held >= 0) S.grid[held] = -1; if (t && !u.dead) u.landed = S.dash(u, held >= 0 ? held : straightBehind(S, u, t), 0.3); });
        S.after(S.R.opening_teleport_at + 0.3, () => { u.canMove = u.canAttack = true; u.ready = u.landed ? 1 : 1 - 0.35 * S.attackSpeed(u); }); // first hit at 1.05s when she stayed put (2-5), 0.77s when she landed (2-6)
      });
      S.on(u, 'reduce', () => (S.time < v('PassiveDuration') && S.allies(u).length - 1 >= v('PassiveNumAllies') ? v('PassiveDurability') : 0));
    },
    // Her burst reaches a body two hexes away, like attacks do: in 2-5 it hit Renekton, straight behind Illaoi, at 4.90, 9.50 and 12.93.
    // Her Mana comes back and her next swing starts at about 0.4s (14 casts, cast_gaps.csv)
    cast: { time: 0.4, lock: 0.4, at: 0, run(S, u, t, v) { const o = { ignoreResist: v('MRPercentIgnore') }, side = S.cone(u, t, v('SemiCircleHex') + 0.5, 90); for (const e of side) S.damage(u, e, S.ap(u, v(e === t ? 'DamageTarget' : 'DamageNonTarget')), 'magic', 'ability', o); } },
  },
  DA_Gnar19: {
    status: 'built', notes: [],
    init(S, u, v) {
      S.on(u, 'attack', a => { if (u.attackCount % 3) return; a.amount = S.ad(u, v('ADDamage')); a.kind = 'ability'; S.mod(u, 'as', S.ap(u, v('AttackSpeedAP'))); S.after(0.35, () => { u.stats.casts++; S.ev('cast', { u: u.i, v: a.tgt.i, name: 'Hard Rock' }); }); }); // his bar empties 0.33 to 0.37s after the rock leaves
    },
  },
  DA_Jax19: {
    // With full Mana and his target more than 1 hex away he doesn't walk, he jumps to it (agrim). One jump is timed, onto Kai'Sa in 3-3 of the second recording: he kills Draven,
    // and the bash lands 0.47s after that attack. In 8 casts of that fight on an enemy next to him it is 0.46 to 0.50s, so jumping costs no extra time.
    status: 'built', notes: ['Each EDM beam goes 3 hexes past the enemy it is aimed at (guess)', 'He can jump any distance, onto the free hex beside his target nearest to him, and only to a target he could also walk to (guesses)'],
    init(S, u) { S.on(u, 'castStart', () => { if (u.target && S.dist(u, u.target) > 1) S.dash(u, S.freeHexBeside(u, u.target), 0.2); }); },
    cast: { jumps: true, time: 0.4, lock: 0.4, at: 0.5, run(S, u, t, v) { // his Mana is back and his next swing starts at 0.4 (42 casts, cast_gaps.csv)
      if (u.edm) for (const b of S.nearest(u, S.enemies(u).filter(e => S.targetable(e)), v('EDM_NumBeams'))) S.onLine(u, b, S.dist(u, b) + 3).forEach((e, k) => S.damage(u, e, S.ap(u, v('EDM_APDamage')) * (1 - v('EDM_DamageReductionPerEnemyHit')) ** k, 'magic', 'ability', { by: 'EDM' }));
      S.heal(u, u, v('PercentHeal') * S.damage(u, t, S.ap(u, v('APDamage')), 'magic')); S.mod(u, 'as', v('ASonCast')); } },
  },
  DA_Kaisa19: {
    status: 'partial', notes: ['Which enemies her missiles pick is a guess: half (rounded up) at her target, the rest at others within 2 hexes of it'],
    init(S, u, v) {
      S.on(u, 'attack', a => {
        if (u.attackCount % v('NumAttacksForMissiles')) return; const n = v('NumMissiles'), main = Math.ceil(n * v('PercentMissilesOnCurrentTarget'));
        const others = S.enemiesNear(u, v('HexSearchRangeAroundCurrentTarget'), a.tgt.hex).filter(e => e !== a.tgt && S.targetable(e)).slice(0, v('MaxSecondaryTargets'));
        volley(S, u, n, 0.05, m => { const k = u.missile = ((u.missile ?? -1) + 1) % n, e = k < main || !others.length ? live(S, u, a.tgt) : others[(k - main) % others.length]; if (e && !e.dead) S.projectile(u, e, x => S.damage(u, x, m * (S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage'))), 'physical')); });
      });
    },
    cast: { noTarget: true, time: 0, at: 0, run(S, u, t, v) { S.mod(u, 'as', S.ap(u, v('ASOnCast'))); } }, // no cast time: her first dozen casts in 4-1, 4-2 and 5-1 of December 23 then fit within about 0.3s
  },
  DA_Karthus19: {
    shotSpeed: 5, // his attacks land about 0.4s later than at the usual speed in round 3-1
    windups: [0.52], // first launch at 0.6s in 2-5, and 0.71 to 0.76s after his last beam lands
    // Round 2-5, frame by frame: a beam lands 0.88s after his Mana empties and a recast 1.41s after the kill (1.3 to 1.4 in 3-1). His Mana and attacks come back 0.2s after the last beam.
    status: 'built', notes: ['A recast goes to whoever he targets next'],
    cast: { time: 1.08, at: 0, run(S, u, t, v) {
      const beam = (e, m, wait) => S.after(wait, () => {
        if (u.dead || S.over) return; const k = live(S, u, e); if (!k) return;
        S.damage(u, k, m * S.ap(u, v('APDamage')), 'magic'); if (!k.dead || S.over) return;
        u.target = null; S.chooseTarget(u); const n = u.target; if (!n) return; // no range limit on a recast
        S.keepCasting(u, 1.61); beam(n, m * v('PercentDamageOfPreviousCast'), 1.41);
      });
      beam(t, 1, 0.88);
    } },
  },
  DA_Katarina19: {
    status: 'built', notes: [],
    // The spin lands as her Mana empties and the strike 0.85s later: read in rounds 2-3 and 2-6.
    cast: { time: 1.1, at: 0, run(S, u, t, v) {
      for (const e of adjacent(S, u, v('AoERadius'))) { S.captivate(u, e, v('CaptivateDuration')); S.damage(u, e, S.ap(u, v('AoEDamageAp')), 'magic'); }
      S.after(0.85, () => { if (u.dead || S.over) return; const e = live(S, u, t); if (e) { S.captivate(u, e, v('CaptivateDuration')); S.damage(u, e, S.ap(u, v('TargetDamageAP')), 'magic'); } });
    } },
  },
  DA_Gragas19: {
    status: 'built', notes: [], windups: [0.9], // his slow swing lands about 0.9s after it starts, read from two fights (2-5 and 2-6)
    init(S, u, v) {
      S.on(u, 'hit', e => { if (S.time < u.boisterous) S.damage(u, e, (v('PercentHPMagicDamage') * u.maxHp + S.ap(u, v('DamageAP'))) * u.fans(), 'magic', 'ability', { by: 'Fan Clubbing' }); });
      u.boisterous = -1; u.fans = () => 1 + v('KDAIncrease') * S.units.filter(k => k.team === u.team && k !== u && k.star >= 3 && k.traits.has('K/DA')).length;
    },
    cast: { noTarget: true, time: 0.35, lock: 4.8, run(S, u, _t, v) { const d = v('Duration'), gap = v('HealTickRate'); u.boisterous = S.time + d; const sip = () => S.heal(u, u, (v('MaxHealthRegen') * u.maxHp + S.ap(u, v('HealAP'))) * gap * u.fans()); sip(); S.every(u, gap, sip, Math.round(d / gap) - 1); } }, // the first heal shows 0.03s after his Mana empties (2-6)
  },
  DA_Illaoi19: {
    status: 'built', notes: ['She only has her Platinum Durability if the fight says so (options.stacks: { Illaoi: 1 })'],
    init(S, u, v) { if (stacks(S, u)) S.durability(u, v('BlingDurability')); },
    cast: { time: 1.05, at: 0, run(S, u, t, v) { S.heal(u, u, S.ap(u, v('APHeal'))); S.after(0.65, () => { const e = live(S, u, t); if (e && !u.dead) this.slam(S, u, e, v); }); }, slam(S, u, t, v) { const line = S.onLine(u, t, 2); if (!line.includes(t)) line.push(t); for (const e of line) S.damage(u, e, S.ap(u, v('APDamage')), 'magic'); } },
  },
  DA_Kayn19: {
    status: 'built', notes: ['Of two equally good hexes, equally near, he takes either (guess)', 'He uses his Heartsteel form only if he is picked as a Heartsteel Bias, and how long he is untargetable (0.5s) is a guess'],
    init(S, u, v) {
      if (!u.bias) return; const m = v('HeartsteelStan_MagicDamagePostTransform'); let on = false;
      S.on(u, 'taken', () => { if (!on && !u.dead && u.hp > 0 && S.frac(u) <= v('HeartsteelStan_PercentHealthTrigger')) { on = true; S.ev('form', { v: u.i, name: 'Shadow Assassin' }); S.untargetable(u, 0.5); } });
      S.on(u, 'dealt', i => { if (on && (i.kind === 'attack' || i.kind === 'ability') && i.raw > 0) S.damage(u, i.tgt, i.raw * m, 'magic', 'trait', { by: 'Shadow Assassin' }); });
    },
    // He moves to where his swipe hits the most enemies (agrim), then swipes: where two can be lined up he went there, or stayed if he already stood there, in 29 of 29 casts.
    // With only one to hit he still moves: to the nearest other hex beside his target in 7 of 9. He has moved by the time his Mana empties, and the damage shows 0.25 to 0.3s later (research 0019).
    cast: { time: 0.65, at: 0, run(S, u, t, v) {
      const reach = v('SpellHexLength'), wide = v('SpellWidth') / 2 / S.R.hex_size + 0.25, swipe = (from, e) => { const l = S.onLine(from, e, reach, wide); if (!e.dead && !l.includes(e)) l.push(e); return l; };
      const from = u.hex, most = S.range(u) + v('ExtraDashRangeAboveAttackRange'), spots = [], hits = h => swipe({ team: u.team, x: X[h], y: Y[h] }, t).length;
      for (let h = 0; h < N; h++) if (h !== from && S.grid[h] === -1 && DIST[from][h] <= most && DIST[h][t.hex] <= S.range(u)) spots.push({ h, n: hits(h), d: Math.hypot(X[h] - X[from], Y[h] - Y[from]) });
      const best = Math.max(...spots.map(o => o.n)), now = hits(from);
      if (spots.length && !(now > 1 && now >= best)) { const l = spots.filter(o => o.n === best), near = Math.min(...l.map(o => o.d)), ties = l.filter(o => o.d < near + 0.01); S.dash(u, ties[(S.rand() * ties.length) | 0].h, 0.1); }
      later(S, u, 0.28, () => { for (const k of swipe(u, t)) S.damage(u, k, S.ad(u, v('SpellPhysicalDamage')) + S.ap(u, v('SpellMagicDamage')), 'physical'); });
    } },
  },
  DA_Kennen19: {
    // 13 comes off every hit. Measured in agrim's round 2-2: 50 AD shows 14 on him, 55 AD shows 17.
    status: 'built', notes: ['His damage reduction is taken off each hit after Armor and MR, down to 0. Whether a very small hit keeps some damage is a guess'],
    init(S, u, v) {
      S.on(u, 'flatReduce', () => v('FlatDR') + S.ap(u, v('APDR')));
      S.every(u, v('RefreshDuration'), () => { for (const e of adjacent(S, u)) S.damage(u, e, S.ap(u, v('Damage')), 'magic'); });
    },
  },
  DA_Kobuko19: {
    status: 'partial', notes: ['Hyperpop Hype adds Health only if the fight gives a Hype number (options.hype)', 'How long he pauses his attacks when he casts (0.4s, while he grows) is a guess, not readable'],
    init(S, u, v) { S.onTeam(u.team, 'start', () => { const k = S.units.filter(x => x.team === u.team && x.name === u.name).sort((a, b) => b.star - a.star || b.itemCount - a.itemCount)[0]; if (k === u) S.mod(u, 'flatHp', v('HealthPerHype') * (S.teamOpt?.[u.team]?.hype ?? 0)); }); },
    cast: { noTarget: true, time: 0.4, at: 0, busy: 8, lock: 8.4, run(S, u, _t, v) { const heal = () => S.heal(u, u, S.ap(u, v('APHeal')) + v('MaxHealthHeal') * u.maxHp); heal(); S.every(u, 1, heal, v('Duration') - 1); } }, // the first heal comes at once, then one a second (three casts, read December 24)
  },
  DA_Lillia19: {
    // Her first hit comes 0.85 to 0.87s in when she walks up (2-5, 3-1) and 0.45s in when she stands still (2-6).
    status: 'built', notes: [], windups: [0.35],
    // Round 2-6: Mana full 5.87, heal 5.93, bar empty 6.17, strike 6.70, next attack 7.60. In 2-5 the heal also comes 0.2 to 0.27s before the bar empties.
    cast: { wait: 0.06, barEmpties: 0.24, time: 1.27, at: 0, run(S, u, t, v) {
      S.heal(u, u, S.ap(u, v('HealAmount')));
      S.after(0.77, () => {
        const k = !u.dead && !S.over && live(S, u, t); if (!k) return;
        for (const e of S.enemiesNear(u, 1, k.hex)) { S.applyDebuff(u, e, 'weaken', v('WeakenPercent') / 100, v('WeakenDuration')); S.damage(u, e, S.ap(u, v('Damage')), 'magic'); }
      });
    } },
  },
  DA_Nasus19: {
    status: 'built', notes: ['The field stays where he cast it. His heals showed 45 in a real fight, not the 50 the data gives'],
    cast: { noTarget: true, time: 0.7, at: 1, lock: 5.7, run(S, u, _t, v) {
      const at = u.hex, r = v('FieldHexRange'), gap = v('FieldTickRate');
      const tick = () => {
        S.heal(u, u, S.ap(u, v('SelfHPSAP')) * gap);
        for (const a of S.within(at, r, u.team)) if (a !== u) S.heal(u, a, S.ap(u, v('HealPerSecondAP')) * gap);
        for (const e of S.enemiesNear(u, r, at)) { if (e.maxHp < u.maxHp) S.captivate(u, e, v('CaptivateDuration')); S.damage(u, e, S.ap(u, v('DamagePerSecondAP')) * gap, 'magic'); }
      };
      repeat(S, u, Math.round(v('FieldDuration') / gap), gap, tick); // the first at 0.73s, then every 0.5s (6-1 of the Kayle game)
    } },
  },
  DA_Neeko19: {
    // From round 2-6: she launches 0.61s into the fight, then every 1.43 to 1.47s. Her streams hit 0.53, 0.74 and 0.94s after her Mana empties.
    status: 'built', notes: ['Ability Power from kills in earlier rounds only counts if the fight gives it (options.stacks: { Neeko: 5 })'], windups: [0.44],
    init(S, u, v) { if (stacks(S, u)) S.mod(u, 'ap', stacks(S, u) * v('APGain')); },
    cast: { time: 0.56, lock: 0.95, at: 0, run(S, u, t, v) { // no Mana until the last stream has hit
      volley(S, u, v('NumProjectiles'), 0.2, m => { const e = live(S, u, t); if (e) S.projectile(u, e, k => { S.damage(u, k, m * S.ap(u, v('DamageAP')), 'magic', 'ability', { by: 'Neeko' }); if (k.dead && k.neekoed !== u) { k.neekoed = u; S.mod(u, 'ap', v('APGain')); } }); });
    } },
  },
  DA_Olaf19: {
    status: 'partial', notes: ['Taunts every enemy who can hit him from where they stand. Only those who were already on him would fit the recordings as well', 'Assumed unable to die during the revive itself'],
    init(S, u, v) {
      S.on(u, 'attack', () => S.heal(u, u, S.ap(u, v('HealPerAutoAP')) + v('HealPerAutoHP') * u.maxHp));
      S.on(u, 'beforeDeath', () => {
        if (u.revived) { if (!u.reviving) return false; u.hp = 1; return true; }
        u.revived = u.reviving = true; u.hp = 1; S.untargetable(u, v('ReviveHealOverTimeDuration')); S.ev('revive', { v: u.i });
        const n = 8; for (let k = 1; k <= n; k++) S.after(v('ReviveHealOverTimeDuration') * k / n, () => { if (!u.dead) S.heal(u, u, u.maxHp / n); }); // a heal like any other: the panel counts it, and it falls short of his full Health when he is Wounded (4-6 and 5-5 of the fourth recording, 5-2 of the fifth)
        S.mod(u, 'as', v('BonusAS')); S.keepCasting(u, v('ReviveHealOverTimeDuration') + 1.1 - S.windup(u)); // his next attack lands 1.1s after he is full (2-5 and 3-6 of the third recording, read December 24)
        S.after(v('ReviveHealOverTimeDuration'), () => { u.reviving = false; for (const e of S.enemies(u)) if (S.inRange(e, u)) S.taunt(u, e, 0.67); }); // read in 12 revives (vod-fights/taunts_2026-12-24.md): the rings show from 0.5 to 1.5s after he falls, on enemies who can hit him. 3-6 of the third recording: Ashe, Syndra and Zoe turn to him, Swain (2 hexes away), Renekton and Zac don't (agrim). None of the 8 melee enemies two steps away in that game walked to him
        S.after(v('ReviveHealOverTimeDuration'), () => S.every(u, v('HealthDrainTickRate'), () => S.damage(null, u, u.maxHp * v('HealthDrainPercent') * v('HealthDrainTickRate'), 'true', 'item')));
        return true;
      });
    },
  },
  DA_RenataGlasc19: {
    // From four casts in agrim's round 3-1: no Mana for 1.2s, the bar lands after 0.5s and the extra stacks 0.1 and 0.25s later.
    status: 'built', notes: ['Each Toxin stack is assumed to run its own 15 seconds'],
    cast: { time: 1.2, at: 0, run(S, u, t, v) {
      const toxin = (e, stacks) => {
        const low = e.star < u.star, dur = v('ToxinDuration'), gap = v('TickRate'), n = Math.round(dur / gap);
        S.captivate(u, e, v(low ? 'CaptivateDurationLong' : 'CaptivateDurationShort')); e.toxinUntil = S.time + dur;
        for (let k = 1; k <= n; k++) S.after(k * gap, () => { if (!e.dead && !S.over) S.damage(u, e, stacks * S.ap(u, v('ToxinDamageAP')) / n, 'magic', 'ability', { overTime: true }); });
      };
      S.after(0.5, () => {
        if (u.dead || S.over) return; const k = live(S, u, t); if (!k) return; toxin(k, v('PrimaryTargetStacks'));
        const rest = S.nearest(k, S.enemies(u).filter(e => e !== k && S.targetable(e)), 99), clean = e => !(e.toxinUntil > S.time);
        [...rest.filter(clean), ...rest.filter(e => !clean(e))].slice(0, v('NumSecondaryTargets')).forEach((e, i) => S.after(0.1 + 0.15 * i, () => { if (!e.dead && !S.over) toxin(e, v('SecondaryTargetStacks')); }));
      });
    } },
  },
  DA_Renekton19: {
    // His first hit lands 0.1 to 0.15s later than the usual wind-up gives (2-5, 3-1), and in 2-3 he walks off about 0.6s after his spin lands.
    status: 'built', notes: [], windups: [0.48],
    // Three casts in agrim's round 2-5: the hit lands 1.0s after his Mana empties, his next attack lands 2.03 to 2.10s after (five casts in 2-5 and 3-1), and Mana comes back after 1.6s. In his second cast the bar empties 0.23s after the hit that fills it, like Evelynn's.
    cast: { noTarget: true, time: 1.6, at: 0.625, run(S, u, _t, v) { S.mod(u, 'flatHp', S.ap(u, v('MaxHealthAP'))); for (const e of adjacent(S, u, v('AOEHexRange'))) S.damage(u, e, S.ad(u, v('DamageAD')) + v('DamageHPPercent') * u.maxHp, 'physical'); } },
  },
  DA_Seraphine19_Indie: {
    status: 'partial', notes: ['Her form comes from options.seraphineForm (Rising Star or Superstar). Without it she has her first form', 'Whom her 6 bonus notes hit, and when, is a guess'],
    // Five casts in 3-1 of the third recording and 5-1 of the second: 30 notes 0.077s apart, the first hitting at 0.7s. High notes leave at 0.35s, one for each enemy.
    cast: { time: 2.5, at: 0, run(S, u, t, v) {
      const n = 30, from = 0.37, gap = 0.077; for (let k = 0; k < n; k++) S.after(from + k * gap, () => { if (u.dead || S.over) return; const e = live(S, u, t); if (e) S.projectile(u, e, x => S.damage(u, x, S.ap(u, v('DamageAP')) / n, 'magic')); });
      const form = ['Rising Star', 'Superstar'].indexOf(S.teamOpt?.[u.team]?.seraphineForm) + 1, more = v('RisingStarExtraNotes');
      if (form) for (let k = 0; k < more; k++) later(S, u, from + (k + 0.5) * n * gap / more, () => { const e = live(S, u, t); if (!e) return; const l = S.enemiesNear(u, 2, e.hex).filter(x => x !== e && S.targetable(x)), k2 = l.length ? l[k % l.length] : e; S.projectile(u, k2, x => S.damage(u, x, S.ap(u, v('ExtraNoteDamageAP')), 'magic')); });
      if (form === 2) later(S, u, 0.35, () => { for (const e of S.enemies(u)) if (S.targetable(e)) S.projectile(u, e, x => S.damage(u, x, S.ap(u, v('HighNoteDamageAP')), 'magic')); });
    } },
  },
  DA_Sett19: {
    status: 'built', notes: ['He gets his Heartsteel upgrade only if he is picked as a Heartsteel Bias'],
    init(S, u, v) {
      u.hpBonusMult = v('BonusMaxHealth'); S.refreshHp(u);
      if (u.bias) S.every(u, v('HeartsteelStan_RefreshDuration'), () => S.heal(u, u, v('HeartsteelStan_PercentHealth') * u.maxHp * (1 + v('HeartsteelStan_PercentIncreaseMaxBasedOnMissingHealth') * (1 - S.frac(u)))));
    },
    cast: { time: 0.7, run(S, u, t, v) {
      S.heal(u, u, S.ap(u, v('HealAmount')) + v('HealthScalePercent') * u.maxHp);
      const hit = () => { const e = live(S, u, t); if (e && !u.dead) S.damage(u, e, v('MaxHealthDamage') * u.maxHp, 'physical'); };
      hit(); S.after(0.25, hit);
    } },
  },
  DA_Swain19: {
    status: 'built', notes: [], // his ring deals the full tooltip damage every 0.5s, not every second: seen in agrim's round 3-1
    cast: { noTarget: true, time: 1.4, at: 0, run(S, u, _t, v) {
      if (u.demon) { S.heal(u, u, S.ap(u, v('HealAPForSubsequentCasts'))); u.demon += v('DamageIncreaseForSubsequentCasts'); return; }
      u.demon = v('DamagePassiveTransformed'); S.mod(u, 'flatHp', S.ap(u, v('MaxHealthGainAP'))); const gap = v('HealAndDamageTickRate');
      S.every(u, gap, () => { for (const e of adjacent(S, u)) S.damage(u, e, S.ap(u, u.demon), 'magic'); });
    } },
  },
  DA_Syndra19: {
    windups: [0.22, 0.33], // her two attack animations take turns, starting over after a cast: 17 launches in rounds 2-5, 2-6 and 3-1
    status: 'built', notes: ['How far the ball can bounce is a guess (any distance)'],
    // From agrim's rounds 2-5 and 3-1: she strikes the ball 1.0s after her Mana empties and next attacks at 2.0s. Mana comes back from about 1s.
    cast: { time: 1.69, at: 0.61, lock: 1.9, run(S, u, t, v) {
      volley(S, u, 1, 0.2, m => { const e = live(S, u, t); if (e) S.projectile(u, e, k => {
        S.damage(u, k, m * S.ap(u, v('PrimaryDamageAP')), 'magic');
        // The game looks behind the target first (120 degrees), then 30 degrees wider until it finds someone.
        const dx = k.x - u.x, dy = k.y - u.y, off = e2 => { const x = e2.x - k.x, y = e2.y - k.y, l = Math.hypot(dx, dy) * Math.hypot(x, y); return l ? Math.acos(Math.max(-1, Math.min(1, (dx * x + dy * y) / l))) * 180 / Math.PI : 0; };
        const rest = S.enemies(u).filter(n => n !== k && S.targetable(n)); if (!rest.length) return;
        let half = v('StartingBounceAngle') / 2, near = []; while (!near.length && half <= 195) { near = rest.filter(n => off(n) <= half + 1e-6); half += v('SearchAngleIncreasePerCheck') / 2; }
        const few = Math.min(...near.map(n => n.items?.length ?? 0)), b = S.farthest(k, near.filter(n => (n.items?.length ?? 0) === few)); // the farthest one: in rounds 2-5 and 3-1 all nine went to the unit at the back
        if (b) S.projectile(k, b, n => S.damage(u, n, m * S.ap(u, v('SecondaryDamageAP')), 'magic'));
      }); });
    } },
  },
  DA_Taric19: {
    status: 'built', notes: ['Who he shields is a guess: the damaged ally within 3 hexes with the lowest share of Health left. In three casts that ally was also the nearest'],
    cast: { noTarget: true, time: 0, at: 0, run(S, u, _t, v) { // no cast time, and both shields come at once (read December 24)
      const amt = S.ap(u, v('ShieldAmountAP')); S.shield(u, u, amt, v('Duration'));
      const a = S.allies(u).filter(k => k !== u && k.hp < k.maxHp && S.dist(u, k) <= 3).sort((x, y) => S.frac(x) - S.frac(y))[0];
      if (a) S.shield(u, a, amt, v('Duration'));
    } },
  },
  DA_Varus19: {
    status: 'built', notes: ['The hail lands all at once'],
    cast: { time: 0.75, run(S, u, t, v) {
      volley(S, u, 1, 0.2, m => { const e = live(S, u, t); if (e) S.projectile(u, e, k => {
        const d = m * (S.ad(u, v('DamageAD')) + S.ap(u, v('DamageAP')));
        for (const n of S.enemiesNear(u, v('AOEHexRange'), k.hex)) { S.applyDebuff(u, n, 'slow', v('SlowLevel') / 100, v('SlowDuration')); S.damage(u, n, n === k ? d : d * v('AOEDamagePercent'), 'physical'); }
      }); });
    } },
  },
  DA_Viego19: {
    status: 'built', notes: ['His permanent swords only count if the fight gives them (options.stacks: { Viego: 2 }). An enemy\'s can\'t be seen'], // all 10 land as one hit: seen in agrim's round 2-2
    cast: { time: 1.65, at: 0, run(S, u, t, v) { S.after(0.98, () => { const e = live(S, u, t); if (e && !u.dead) S.damage(u, e, (v('NumBaseSwords') + stacks(S, u)) * (S.ad(u, v('DamagePerSwordAD')) + S.ap(u, v('DamagePerSwordAP'))), 'physical', 'ability', { by: 'swords' }); }); } },
  },
  DA_Yunara19: {
    status: 'built', notes: [], // extra orbs stack with each cast. They hit the enemy she is attacking, and any left over when that enemy dies go to her next target (agrim)
    init(S, u, v) {
      const hit = e => S.damage(u, e, S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage')), 'physical', 'ability', { by: 'orb' });
      // An orb whose target is dead waits for the next enemy she picks and flies on to them.
      const orb = (t, tries = 60) => {
        if (S.over || u.dead) return; const e = t.dead ? u.target : t;
        if (!e || e.dead) { if (tries > 0) S.after(S.dt, () => orb(t, tries - 1)); return; }
        S.projectile(u, e, x => (x.dead ? orb(x) : hit(x)), { look: 'small' });
      };
      S.on(u, 'attack', a => { for (let k = 0, n = u.orbs ?? 0; k < n; k++) S.after(ORB_DELAY + k * ORB_GAP, () => orb(a.tgt)); });
    },
    cast: { noTarget: true, time: 0, at: 0, run(S, u, _t, v) { u.orbs = (u.orbs ?? 0) + v('NumOrbsToAdd'); } },
  },
  DA_Ziggs19: {
    status: 'built', notes: ['His bomb lands 0.43s after his Mana empties next to him (one cast), and flies 4 hexes in 0.51s (one cast)', 'Whether his bonus attack damage can crit on its own is a guess (it needs Precision here)'],
    init(S, u, v) { S.on(u, 'hit', e => S.damage(u, e, S.ap(u, v('AADamageAP')), 'magic', 'ability', { by: 'passive' })); },
    cast: { time: 0.29, at: 1, run(S, u, t, v) { S.projectile(u, t, k => { const near = S.enemiesNear(u, 1, k.hex).filter(e => e !== k); S.damage(u, k, S.ap(u, v('InitialDamage')), 'magic'); for (const e of near) S.damage(u, e, S.ap(u, v('SecondaryDamageAP')), 'magic'); }, { speed: 7.9 }); } },
  },
  DA_Zoe19: {
    status: 'built', notes: ['After a kill, the ball is assumed to go for the farthest enemy from the one who died'],
    cast: { time: 1.7, at: 0.03, run(S, u, _t, v) {
      const go = (from, dmg, skip, opt) => {
        const far = S.farthest(from, S.enemies(u).filter(e => S.targetable(e) && !skip.includes(e))); if (!far) return;
        S.ball(u, from, far, e => { const hp = e.hp + S.shieldTotal(e), dealt = S.damage(u, e, dmg, 'magic'); if (e.dead && dealt > hp + 1) go(e, dmg * (dealt - hp) / dealt, [...skip, e]); }, { ...opt, skip });
      };
      // From four casts in agrim's game: thrown at once, back over her 1.15s later, then about 11.5 hexes a second.
      // It hit Jax 0.55 hexes off its line and passed Evelynn 0.71 off it.
      volley(S, u, 1, 0.2, m => go(u, m * S.ap(u, v('SpellDamageAP')), [], { back: 3.5, backTime: 0.85, speed: 11.5, half: 0.6 })); // once thrown, it flies on even if she dies
    } },
  },
};
