// The 4-, 5- and 7-costs, with the same layout as champions.js. Built from the ability text and data on December 23.
// No `time` on a cast means its length hasn't been read from a recording, so the usual 1.1s applies.
// "Read December 24" points to vod-fights/ability_readings_2026-12-24.md, and "own casts" to vod-fights/own_casts_2026-12-24.md.
// ownTrait: the trait only this champion has is built in here too.
import { N, X, Y, DIST, NEIGHBOURS, fromSeat } from '../hex.js';
import { adjacent, live, volley, repeat, later, split, jumpTo, dashInRange, empower, healOver } from './kit.js';

const away = (h, u) => Math.hypot(X[h] - u.x, Y[h] - u.y);
const open = (S, u) => S.enemies(u).filter(e => S.targetable(e));
/** The straight line, from any of these hexes through an enemy, that hits the most enemies. */
function bestLine(S, u, hexes, length, count = () => 1, halfWidth = 0.5) {
  let best = null, top = 0;
  for (const h of hexes) { const from = typeof h === 'object' ? { team: u.team, ...h } : { team: u.team, x: X[h], y: Y[h] }; for (const e of S.enemies(u)) { const hit = S.onLine(from, e, length, halfWidth), n = hit.reduce((a, k) => a + count(k), 0) + S.rand() * 1e-3; if (hit.length && n > top) { top = n; best = { hex: h, from, to: e, hit }; } } }
  return best;
}
/** Knocks enemies up: they can't act, like a Stun. */
const knock = (S, u, e, dur) => S.stun(u, e, dur, 'knock up');

export const HIGH = {
  DA_19_Ahri: {
    status: 'built', notes: ['Her flow state starts once she has 14 fox-fires', 'How much faster she moves in it is not included'],
    init(S, u, v) { u.foxes = v('BaseFoxFires'); },
    cast: { time: 0.77, at: 0, run(S, u, t, v) { // December 22: her fox-fires leave 0.2 to 0.6s after her Mana empties. The flow cast hits from 0.5 to 1.0s and lasts about 1.75s
      const n = u.foxes, flow = n >= v('MaxFoxFires'), fire = () => S.ap(u, v('APDamage'));
      if (flow) {
        S.keepCasting(u, 1.75);
        later(S, u, 0.2, () => { const e = live(S, u, t); if (!e) return; S.projectile(u, e, k => {
          const at = k.hex; S.damage(u, k, S.ap(u, v('APDamage_Secondary')), 'magic');
          repeat(S, u, n, 0.4 / n, () => { const l = S.enemiesNear(u, v('HexRangeAroundTarget'), at); if (l.length) split(S, u, l, fire(), 'magic'); });
        }, { speed: 7.5 }); });
      } else later(S, u, 0.2, () => repeat(S, u, n, 0.4 / Math.max(1, n - 1), () => { const e = live(S, u, t); if (e) S.projectile(u, e, k => S.damage(u, k, fire(), 'magic'), { speed: 7.5 }); }));
      u.foxes = Math.min(v('MaxFoxFires'), n + v('FoxFiresPerCast'));
    } },
  },
  DA_AkaliKDA19: {
    status: 'partial', notes: ['The line can start only from where she stands', 'The burning paint goes from hex to hex in the order she painted them (guess)'],
    init(S, u, v) { // enemies standing in paint take more damage
      u.paint = new Set(); u.painted = new Set();
      S.every(u, 0.25, () => { for (const e of S.enemies(u)) if (u.painted.has(e) || u.paint.has(e.hex)) S.applyDebuff(u, e, 'vulnerable', v('VunerablePercent') / 100, 0.35); });
    },
    // Own casts: she sets off 0.1s after her Mana empties, rides 0.7s through everyone on the line and stops past the last of them. Mana is back at about 1.25s.
    // The paint of the 3rd cast burns from 1.3s on, one hex after another over 0.7s.
    cast: { time: 1.25, at: 0.1 / 1.25, run(S, u, _t, v) {
      const x = () => S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage')), b = bestLine(S, u, [u.hex], 9, e => (u.painted.has(e) ? 0.1 : 1)); if (!b) return;
      const last = b.hit.at(-1), dx = last.x - u.x, dy = last.y - u.y, L = Math.hypot(dx, dy) || 1;
      for (let h = 0; h < N; h++) { const ex = X[h] - u.x, ey = Y[h] - u.y, along = (ex * dx + ey * dy) / L; if (along >= -0.1 && along <= L + 1.1 && Math.abs(ex * dy - ey * dx) / L <= 0.5) u.paint.add(h); }
      const from = { x: u.x, y: u.y }, ride = 0.7, along = p => ((p.x - from.x) * dx + (p.y - from.y) * dy) / L, end = along(last);
      for (const e of b.hit) later(S, u, ride * along(e) / (end + 1), () => { if (e.dead) return; u.painted.add(e); S.applyDebuff(u, e, 'vulnerable', v('VunerablePercent') / 100, 0.35); S.damage(u, e, x(), 'physical'); });
      const past = NEIGHBOURS[last.hex].filter(h => S.grid[h] === -1).map(h => ({ h, k: along({ x: X[h], y: Y[h] }) })).filter(o => o.k > end + 0.1).sort((p, q) => q.k - p.k)[0];
      if (past) { S.dash(u, past.h, ride); u.target = u.prevTarget = last; } else jumpTo(S, u, last, ride);
      if (u.stats.casts % v('NumCastsForMegaCast') === 0) later(S, u, 1.2, () => {
        const order = [...u.paint], painted = new Set(u.painted); u.paint.clear(); u.painted.clear();
        for (const e of S.enemies(u)) { const k = order.indexOf(e.hex); if (k >= 0 || painted.has(e)) later(S, u, 0.7 * Math.max(k, 0) / Math.max(order.length - 1, 1), () => { if (!e.dead) S.damage(u, e, x() * v('MegaCastPercentDamage'), 'physical'); }); }
      });
    } },
  },
  DA_Akali_TrueDamage19: {
    // agrim: as her text says, so enemies can't attack her during the cast but area damage still lands.
    status: 'built', notes: ['If her target dies partway she goes on to the nearest enemy (unknown, agrim is unsure too: in 4-5 she went for Draven, not the nearest to the one who died)', 'The bomb lands 0.4s after she comes back. The recording puts it between 0.25 and 0.7s'],
    // Rounds 4-1 and 4-5 of December 23: hidden for 2.0 to 2.1s, first slash 0.6s in, then one about every 0.27s. She comes back on the far side of her target.
    ownTrait: true, // Freestyle only gives gold or player Health
    cast: { time: 2.4, at: 0, run(S, u, t, v) {
      const n = v('NumSlashes'), hide = v('ShroudDuration'); S.untargetable(u, hide); S.durability(u, v('ShroudDurability'), hide);
      later(S, u, 0.5, () => repeat(S, u, n, 0.25, () => { const e = live(S, u, t); if (e) S.damage(u, e, S.ap(u, v('SlashTotalDamage')) / n * (e.role === 'Tank' ? v('TankDamageIncrease') : 1), 'magic'); }));
      later(S, u, hide, () => {
        const e = live(S, u, t), at = e ? e.hex : t.hex, over = NEIGHBOURS[at].filter(h => S.grid[h] === -1).sort((a, b) => Math.hypot(X[b] - u.x, Y[b] - u.y) - Math.hypot(X[a] - u.x, Y[a] - u.y))[0]; if (over !== undefined) S.dash(u, over, 0.2);
        later(S, u, 0.4, () => { const l = S.enemiesNear(u, v('ShroudHexRadius'), at); if (l.length) split(S, u, l, S.ap(u, v('ExplosionDamage')), 'magic'); });
      });
    } },
  },
  DA_Alistar19: {
    status: 'built', notes: ['His cast times come from one cast in a crowd, and his next attack after it wasn\'t clear'], ownTrait: true,
    init(S, u, v) { S.on(u, 'start', () => { if (u.maxHp - u.base.hp > v('Country_HealthThreshold')) S.durability(u, v('Country_Durability')); }); },
    // 6-2 of agrim's Kayle game: he heals as his Mana fills, slams 0.4 to 0.45s after the bar empties, and gains Mana again at 1.33s.
    cast: { time: 1.33, at: 0, run(S, u, t, v) {
      S.heal(u, u, S.ap(u, v('HealAP')) * (1 + v('HealingIncreaseBasedOnMissingHealthMax') * (1 - S.frac(u))));
      later(S, u, 0.42, () => { for (const e of S.enemiesNear(u, v('HexRange'), t.hex)) { knock(S, u, e, v('StunDuration')); S.damage(u, e, S.ap(u, v('Damage')), 'magic'); } });
    } },
  },
  DA_Alune19: {
    status: 'built', notes: [],
    // Rounds 4-3 and 4-6 of December 23: everything lands 0.80 to 0.84s after her Mana empties, Mana comes back at 1.07s.
    cast: { time: 1.07, at: 0.766, run(S, u, t, v) {
      const hp = t.hp + S.shieldTotal(t), at = t.hex, x = S.ap(u, v('Damage')), dealt = S.damage(u, t, x, 'magic');
      if (t.dead && dealt > hp) { const l = S.nearest(t, open(S, u), v('OverkillNumTargets')); if (l.length) split(S, u, l, x * (dealt - hp) / dealt, 'magic'); }
      const near = S.enemiesNear(u, v('HexRadius'), at); if (near.length) split(S, u, near, S.ap(u, v('AOESplitDamage')), 'magic');
      if (u.bias) repeat(S, u, v('HeartsteelStan_NumMissiles'), 0.1, () => { const e = live(S, u, t); if (e) S.projectile(u, e, k => S.damage(u, k, S.ap(u, v('HeartsteelStan_APDamage')), 'magic')); });
    } },
  },
  DA_Aphelios19: {
    status: 'built', notes: ['A split bolt hits enemies up to 0.3 hexes from its path, and only one bolt of a split hits the same enemy (guesses)'],
    init(S, u, v) {
      const full = v('HeartsteelStan_MaxChakrams'); u.chakrams = u.bias ? v('HeartsteelStan_CombatStartChakrams') : 0;
      S.on(u, 'attack', a => {
        a.amount += u.chakrams * S.ad(u, v('HeartsteelStan_ADDamage'));
        if (u.attackCount % v('HeartsteelStan_NumAttacksForChakram') === 0 && u.chakrams < full && ++u.chakrams === full) { S.mod(u, 'ad', v('MaxChakramsExtraAD')); S.mod(u, 'range', 99); }
      });
    },
    // December 23: his bolts land 1.10, 1.17 and 1.30s after his Mana empties.
    cast: { time: 1.3, at: 0, run(S, u, _t, v) {
      const x = S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage'));
      S.nearest(u, open(S, u), v('NumEnemies')).forEach((k, j) => later(S, u, 1.1 + 0.1 * j, () => { S.damage(u, k, x, 'physical'); 
        // The bolts leave as an even ring, so a distant enemy can stand in a gap (read December 24).
        const n = v('NumBoltsToSplitTo'), turn = S.rand() * 2 * Math.PI, { x: kx, y: ky } = k;
        later(S, u, 0.2, () => { for (const o of S.enemies(u)) { if (o === k) continue; const d = Math.hypot(o.x - kx, o.y - ky), a = (Math.atan2(o.y - ky, o.x - kx) - turn) * n / (2 * Math.PI), off = Math.abs(a - Math.round(a)) * 2 * Math.PI / n; if (d * Math.sin(off) <= 0.3) S.damage(u, o, x * v('PercentSecondaryDamage'), 'physical'); } });
      }));
      S.mod(u, 'as', v('PostCaseAS'), v('PostCaseASDuration'));
    } },
  },
  DA_Aurora19: {
    status: 'built', notes: ['Her best line is the one that hits the most enemies from any free hex within 4', 'Enemies still go for the hex she blinks back to'],
    // Request 0022: she blinks 0.25 to 0.3s after her Mana empties and is back at 1.5. Fourth recording: the blast lands at 0.87, Mana is back at 1.8.
    cast: { time: 1.8, at: 0, run(S, u, _t, v) {
      later(S, u, 0.27, () => {
        const hexes = [u.hex]; for (let h = 0; h < N; h++) if (S.grid[h] === -1 && DIST[u.hex][h] <= v('MaximumHexMove')) hexes.push(h);
        const b = bestLine(S, u, hexes, 99); if (!b) return; if (b.hex !== u.hex) { S.hover(u, b.hex, 0.05); later(S, u, 1.23, () => S.hover(u, u.hex, 0.05)); }
        later(S, u, 0.6, () => {
          const hit = S.onLine(b.from, b.to, 99), big = hit.slice().sort((p, q) => q.hp - p.hp).slice(0, 2);
          for (const e of hit) S.damage(u, e, S.ap(u, v(big.includes(e) ? 'PrimaryDamageAP' : 'AOEDamageAP')), 'magic');
        });
      });
    } },
  },
  DA_Garen19: {
    status: 'built', notes: [], ownTrait: true,
    init(S, u, v) { // Synthwave, his own trait
      S.on(u, 'taken', () => { if (u.waved || !(u.hp > 0) || S.frac(u) > v('UniqueTrait_HealthThreshold')) return; u.waved = true; S.shield(u, u, v('UniqueTrait_PercentHealShieldRepeat') * (u.gotHealing ?? 0), v('UniqueTrait_ShieldDuration')); });
      S.on(u, 'healed', x => { u.gotHealing = (u.gotHealing ?? 0) + x; });
    },
    cast: { time: 1.5, at: 0, run(S, u, t, v) {
      healOver(S, u, S.ap(u, v('HealAP')) + v('HealPercentHealth') * u.maxHp, v('PercentHealUpFront'), v('HealOverSeconds'), 0.3);
      // The wave leaves at 0.87s, is 3 hexes wide all the way, flies 8.3 hexes a second off the board and also hits units right beside him.
      // Three casts, read December 24: 7 of 10, 6 of 10 and all 9 enemies hit, everyone up to 1.3 hexes to the side and nobody from 2.2 on.
      // The 0.25 on top of half its width is the size of the unit it touches, the same as for Kayn.
      later(S, u, 0.87, () => {
        const at = live(S, u, t); if (!at) return; const d = Math.hypot(at.x - u.x, at.y - u.y) || 1, back = 0.25 / d, from = { team: u.team, x: u.x - back * (at.x - u.x), y: u.y - back * (at.y - u.y) };
        for (const e of S.onLine(from, at, 99, 1.5 + 0.25)) later(S, u, Math.hypot(e.x - u.x, e.y - u.y) / 8.3, () => { if (e.dead) return; S.applyDebuff(u, e, 'weaken', v('WeakenPercent') / 100, v('WeakenDuration')); S.damage(u, e, S.ad(u, v('Damage')), 'physical'); });
      });
    } },
  },
  DA_Graves19: {
    status: 'built', notes: ['All 5 bullets hit his target when it is alone in the cone. Otherwise 3 hit it and the other 2 hit someone else in the cone (guess)'],
    // His cycle, read December 24 from seven casts: no Mana for 0.9s while he fires both, then normal attacks at 1.05 and 2.1 after his Mana empties, and the next cast at 3.0.
    cast: { noTarget: true, time: 0.1, at: 0, lock: 0.9, run(S, u, _t, v) {
      const fire = t => {
        if (S.dist(u, t) > S.range(u)) jumpTo(S, u, t); const rest = S.cone(u, t, S.range(u) + 1, 30).filter(e => e !== t), n = v('NumMissiles'), main = rest.length ? 3 : n, was = u.stats.kills;
        for (let k = 0; k < n; k++) S.damage(u, k < main ? t : rest[(k - main) % rest.length], S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage')), 'physical');
        if (u.stats.kills > was) { const left = u.empowered.left; empower(S, u, left + v('ExtraAttackPerKill'), v('AttackSpeed'), fire, { noMana: true, through: true }); }
        return main;
      };
      empower(S, u, v('NumAttacks'), v('AttackSpeed'), fire, { noMana: true, through: true, share: v('OnHitEffectivenessPerBullet') });
    } },
  },
  DA_Jhin19: {
    status: 'built', notes: ['That his violins pierce too, once they stay out, is read from the size of their repeats (Kayle game, 6-1)'], // from the 4th sequence all 4 violins stay out and fire (own casts); his first four attacks come with 1, 2, 3 and 4 violins, which fire with him, then it starts again from 1 (read December 24)
    init(S, u, v) {
      u.asToAd = v('ASToADRatio'); let shot = 0, ends = 0;
      S.on(u, 'attack', a => {
        const free = ends >= v('Num4thShotsToAscend'), fourth = shot === 3, violins = free ? 4 : shot + 1; if (fourth) { a.amount = S.ad(u, v('4thShotDamageAD')) + S.ap(u, v('4thShotDamageAP')); a.kind = 'ability'; }
        const less = k => Math.max(v('MinDamagePercent'), (1 - v('DamageReductionPerHit')) ** k); // never under 40%, so everyone behind the first takes 40%
        const through = t => { if (!free) return [t]; const l = S.onLine(u, t, 99); if (!l.includes(t)) l.unshift(t); return l; };
        const play = mult => { const to = live(S, u, a.tgt); if (to) for (let k = 0; k < violins; k++) S.projectile(u, to, t => through(t).forEach((e, j) => { S.captivate(u, e, v('CaptivateDuration')); S.damage(u, e, mult * S.ad(u, v('ViolinDamageAD')) * less(j), 'physical', 'ability', { by: 'violin' }); }), { look: 'small' }); };
        play(1); if (u.encore) later(S, u, 0.45, () => play(u.encore)); // Encore repeats the violins at a quarter, 0.4 to 0.55s later, but not his own shot
        if (free) { const amount = a.amount, kind = a.kind; a.hits = t => { through(t).forEach((e, k) => S.damage(u, e, amount * less(k), 'physical', kind)); if (!u.dead) S.fire(u, 'hit', t, a); }; }
        shot = fourth ? 0 : shot + 1; if (fourth && ++ends === v('Num4thShotsToAscend')) S.mod(u, 'range', 99);
      });
    },
  },
  DA_Jinx19: {
    status: 'built', notes: [],
    cast: { time: 1.98, at: 0, run(S, u, t, v) { // 19 casts, cast_gaps.csv
      const n = v('BaseMissiles') + Math.floor(Math.max(0, u.s.as) / v('BonusASPerBonusMissile') + 1e-6), main = v('PercentMissilesOnCurrentTarget'), close = main + v('PercentMissilesOnNHexWithinTarget');
      // Two casts frame by frame, read December 24: 18 or 19 missiles and then about 20 leave from 0.35s on, one every 0.067s, and land from 0.9 to 2.6s.
      // Every fifth one that leaves counts as an attack: the Flickerblades counter on her bar goes up by 3 to 4 during a cast.
      const each5 = v('NumMissilesPerSimulatedAuto'); for (let k = 1; k * each5 <= n; k++) later(S, u, 0.35 + 0.067 * (k * each5 - 1), () => { const e = live(S, u, t); if (e) S.simulateAttack(u, e); });
      later(S, u, 0.55, () => repeat(S, u, n, 1.7 / n, () => { // these times are the landings, less a normal shot's flight
        const e = live(S, u, t); if (!e) return; const r = S.rand(), l = r < main ? [] : (r < close ? S.enemiesNear(u, v('NHex'), e.hex) : S.enemies(u)).filter(k => k !== e && S.targetable(k)), k = l.length ? l[(S.rand() * l.length) | 0] : e;
        S.projectile(u, k, o => S.damage(u, o, S.ad(u, v('DamagePerMissileAD')) + S.ap(u, v('DamagePerMissileAP')), 'physical'));
      }));
    } },
  },
  DA_Kayle19: {
    status: 'built', notes: ['Swords left over when the target dies go to her next target. Really they go to someone else, but whom is a guess'],
    init(S, u, v) { S.on(u, 'attack', () => { if (u.swords !== undefined) u.swords++; }); S.on(u, 'hit', e => S.damage(u, e, S.ap(u, v('APDamage')), 'magic', 'ability', { by: 'passive' })); },
    // Afterwards comes a cast time (agrim). Her 4.5s run from the moment her Mana is full, about 0.25s before the bar empties, which is 0 here. In 24 casts of agrim's Kayle game
    // no attack leaves between 4.23 and 5.2, and the next one leaves at 5.55 to 5.8 (first cast) or 5.2 to 5.4 (second); why they differ isn't known, so this is the middle.
    // The area hit lands at 4.93 to 5.1, where the target stood, even if it has died. The swords fall one by one, about 0.1s apart, so she attacks while about half are still to land.
    // If the target dies, the rest go to someone else.
    cast: { noTarget: true, time: 0, at: 0, lock: 5.35, run(S, u, _t, v) {
      const d = v('Duration') - 0.25; u.swords = 0; S.mod(u, 'as', v('BonusAttackSpeed'), d); S.mod(u, 'range', 99, d);
      later(S, u, d, () => {
        if (u.attack) { u.attack = null; u.ready = 1; } S.keepCasting(u, 1.1);
        const n = u.swords, aim = u.target ?? u; u.swords = undefined; let e = null;
        later(S, u, 0.75, () => { e = live(S, u, aim); for (const k of S.enemiesNear(u, v('AOEHexRange'), aim.hex)) S.damage(u, k, S.ap(u, v('AOEDamageAP')), 'magic'); });
        if (n) later(S, u, 0.85, () => repeat(S, u, n, 0.1, () => { const k = live(S, u, e ?? aim); if (k) S.damage(u, k, S.ap(u, v('SwordAPDamage')), 'magic'); }));
      });
    } },
  },
  DA_Leona19: {
    // December 23: beams from 0.53s to 2.33s after her Mana empties, one about every 0.3s, and her next attack at 3.1s.
    status: 'built', notes: ['The beams take turns between enemies within 2 hexes, or the 3 nearest if nobody is'],
    cast: { noTarget: true, time: 2.6, at: 0, run(S, u, _t, v) {
      S.shield(u, u, S.ap(u, v('ShieldAP')), v('ShieldDuration'));
      later(S, u, 0.53, () => repeat(S, u, v('NumLasers'), 1.8 / (v('NumLasers') - 1), k => { let l = S.enemiesNear(u, v('LaserShowHexRange')); if (!l.length) l = S.nearest(u, open(S, u), v('LaserShowFallbackN')); if (!l.length) return; const e = l[k % l.length]; S.damage(u, e, S.ap(u, v('LaserDamageAP')), 'magic'); S.mod(e, 'mr', -v('MRShred')); }));
    } },
  },
  DA_Locke19: {
    status: 'built', notes: ['His nails hit everyone in line up to the farthest enemy, and he then lands behind that enemy'],
    init(S, u, v) {
      u.nails = new Map(); S.on(u, 'ampAgainst', e => v('BonusPercentPerNail') * (u.nails.get(e) ?? 0));
      S.on(u, 'hit', e => S.damage(u, e, S.ap(u, v('AP_DamageOnAttack')), 'magic', 'ability', { by: 'passive' }));
    },
    cast: { time: 1.63, at: 0.45 / 1.63, run(S, u, t, v) { // fourth recording: nails at 0.45, 0.78 and 1.12, beside the target at 1.13, his hit at 1.27
      const l = S.enemiesNear(u, v('SearchHexRange')).filter(e => S.targetable(e)), far = l.length ? S.farthest(u, l) : t, line = S.onLine(u, far, S.dist(u, far)); if (!line.includes(far)) line.push(far);
      repeat(S, u, 3, 0.335, () => { for (const e of line) if (!e.dead) { S.damage(u, e, S.ap(u, v('APDamage')), 'magic'); u.nails.set(e, (u.nails.get(e) ?? 0) + 1); } });
      later(S, u, 0.68, () => { const e = live(S, u, far); if (!e) return; let h = S.freeHexBehind(u, e); if (h < 0) h = S.freeHexNear(e.hex); if (h >= 0) S.dash(u, h, 0.1); later(S, u, 0.14, () => { if (!e.dead) S.damage(u, e, S.ap(u, v('FinalAPDamage')), 'magic'); }); });
    } },
  },
  DA_Mel19: {
    status: 'partial', notes: ['70% of the missiles go to her target and the rest to the other two enemies'],
    cast: { time: 1.85, at: 0, run(S, u, t, v) {
      const n = v('NumMissiles'), main = Math.round(n * v('PercentDamageOnCurrentTarget')), l = S.nearest(u, open(S, u).filter(e => e !== t), v('NumEnemies') - 1); u.blues ??= new Map();
      later(S, u, 0.3, () => repeat(S, u, n, 1.15 / n, k => { const pick = l[k % Math.max(1, l.length)], e = k * main % n >= main && pick && !pick.dead ? pick : live(S, u, t); if (!e) return; S.projectile(u, e, o => {
        const b = u.blues.get(o) ?? 0; S.damage(u, o, S.ap(u, v('APDamage')) * (1 + v('NegativeDRForRadianceBundle') * Math.floor(b / v('RadianceStacksForNegativeDR'))), 'magic'); u.blues.set(o, b + 1);
      }); })); // missiles from 0.3 to about 1.45s (December 22)
    } },
  },
  DA_Shyvana19: {
    // agrim is checking whether transforming drops aggro. Until then it doesn't.
    status: 'built', notes: ['Her 3rd attacks are counted from when she transforms'],
    init(S, u, v) {
      S.on(u, 'taken', () => { if (u.dragon || !(u.hp > 0) || S.frac(u) > v('TransformHealthThreshold')) return; u.dragon = true; u.dragonAttacks = 0; u.ability = { ...u.ability, time: 0 }; S.mod(u, 'flatHp', v('DragonHealth')); S.mod(u, 'as', v('DragonAttackSpeed')); S.ev('form', { v: u.i, name: 'Dragon Form' }); });
      S.on(u, 'hit', e => { if (u.dragon && ++u.dragonAttacks % v('NumAttacksDragon') === 0) for (const k of S.enemiesNear(u, 1, e.hex)) S.damage(u, k, S.ap(u, v('DamageAP')), 'magic', 'ability', { by: 'Dragon Form' }); });
    },
    cast: { noTarget: true, time: 1.25, at: 0, run(S, u, _t, v) { S.shield(u, u, S.ap(u, v('ShieldAP')) + v('ShieldHPPercent') * u.maxHp, v('ShieldDuration')); } }, // next attack at 1.6 to 1.8s (December 23). Her shield broke at 1.3s, the moment her Mana came back
    // As a dragon she keeps attacking: with the damage panel open (December 25) an attack lands within 0.8s of 9 of 11 casts and the 0.55 to 0.65s rhythm goes on. In the other two, one attack is missing.
  },
  DA_Thresh19: {
    status: 'built', notes: [],
    init(S, u, v) { S.every(u, v('CaptivateTimer'), () => { const l = open(S, u).filter(e => !(e.captivatedUntil > S.time)); if (l.length) S.captivate(u, S.farthest(u, l), v('CaptivateDuration')); }); },
    // Own casts: he stands still, heals as his Mana empties, drains every 0.25s from 0.25 to 3.0s, and Mana is back at 3.3 to 3.5s.
    // The 75 in his text is for the whole drain. With one enemy near, all three drains go to it: a tick showed 20 at 2 stars, three times 75 / 12.
    // Reading it as 75 a second made him deal 2 to 5 times too much in all five fights of the Kayle game.
    cast: { noTarget: true, time: 3.4, at: 0, run(S, u, _t, v) {
      S.heal(u, u, S.ap(u, v('APHeal'))); const d = v('DrainDuration'), gap = v('TickRate'), n = Math.round(d / gap), l = S.nearest(u, S.enemiesNear(u, 3), v('NumEnemiesToDrain')); S.durability(u, v('Durability'), d);
      for (let k = 1; k <= n; k++) later(S, u, k * gap, () => {
        const x = S.ap(u, v('APHealthToSteal')) / n, left = l.filter(e => !e.dead);
        if (left.length) for (let j = 0; j < v('NumEnemiesToDrain'); j++) { const e = left[j % left.length]; if (e.dead) continue; S.damage(u, e, x, 'true', 'ability', { noCrit: true }); S.mod(e, 'flatHp', -x); S.mod(u, 'flatHp', x); }
      });
    } },
  },
  DA_Vayne19: {
    // Round 4-2 of December 23: both tumbles went 3 hexes sideways along her row in 0.25s, starting as her Mana empties. Her next attack counts 0.8s after that.
    status: 'built', notes: ['Which way she tumbles is a coin flip if both ways are free (guess)'],
    init(S, u, v) {
      u.tumble = () => {
        if (u.dead || S.over || S.time < (u.tumbleAt ?? 0)) return; u.tumbleAt = S.time + v('TumbleCooldown');
        const k = v('TumbleDurability') * (1 + S.apBonus(u)); S.durability(u, k / (k + 1.4), v('DurabilityDuration')); // 40% gives the 22.22% in the tooltip this way
        const row = (u.hex / 7) | 0, col = u.hex % 7, side = way => { for (let k = v('MaxTumbleHexDistance'); k > 0; k--) { const c = col + way * k; if (c >= 0 && c < 7 && S.grid[row * 7 + c] === -1) return { h: row * 7 + c, k }; } return { h: -1, k: 0 }; };
        const l = [side(1), side(-1)].sort((p, q) => q.k - p.k), to = l[0].k === l[1].k && S.rand() < 0.5 ? l[1] : l[0]; if (to.h >= 0) S.dash(u, to.h, 0.25);
      };
      S.on(u, 'taken', i => { if (i.kind === 'attack' && u.hp > 0) S.after(S.dt, u.tumble); });
    },
    cast: { noTarget: true, time: 0.43, at: 0, run(S, u, _t, v) { u.tumble(); empower(S, u, v('NumAttacks'), 0, e => { S.damage(u, e, S.ad(u, v('DamageAD')), 'physical'); S.damage(u, e, v('PercentMaxHealthDamage') * e.maxHp, 'true'); }); } },
  },
  DA_Wukong19: {
    status: 'built', notes: ['Each enemy within 2 hexes is hit by one clone on the way out and one on the way back (guess)'],
    cast: { noTarget: true, time: 0.6, at: 0, run(S, u, _t, v) { // sixth recording: the clones are out at once and back by 0.65s, and his Mana moves again at 0.57s at the earliest
      healOver(S, u, S.ap(u, v('HealAP')) + v('HealPercentHealth') * u.maxHp, v('HealPercentInitial'), 1); let took = 0;
      const pass = () => { for (const e of S.enemiesNear(u, 2)) { const k = v('ResistStealPerHit'); S.mod(e, 'armor', -k); S.mod(e, 'mr', -k); took += k; S.damage(u, e, S.ad(u, v('DamageAD')), 'physical'); } };
      pass(); later(S, u, 0.5, () => { pass(); S.mod(u, 'armor', took); S.mod(u, 'mr', took); });
    } },
  },
  DA_Xayah19: {
    status: 'built', notes: [], // December 23: her feathers hit from 1.07 to 1.53s after her Mana empties
    cast: { time: 1.88, at: 1.07 / 1.88, run(S, u, t, v) { const n = v('NumFeathers'); repeat(S, u, n, 0.46 / n, () => { const e = live(S, u, t); if (!e) return; S.damage(u, e, S.ad(u, v('FeatherDamage')) + S.ap(u, v('FeatherDamageAP')), 'physical'); if (e.s.armor > 0) S.mod(e, 'armor', -Math.min(e.s.armor, v('ArmorReduction'))); }); } },
  },
  DA_Yasuo19: {
    // Round 4-1 of December 23: he thrusts from his own hex as his Mana empties. His 3rd cast replaces that: he jumps beside his target within 0.1s and slams at 1.25s.
    status: 'built', notes: ['The 400 damage of his 3rd cast lands as the target goes up'],
    cast: { time: 0.5, at: 0, run(S, u, t, v) {
      if (u.stats.casts % v('NumCastsToUlt')) { const l = S.onLine(u, t, v('SlashHexLength')); if (!l.includes(t)) l.push(t); for (const e of l) S.damage(u, e, S.ad(u, v('SlashDamageAD')), 'physical'); return; }
      S.keepCasting(u, 1.5); jumpTo(S, u, t, 0.1);
      later(S, u, 0.2, () => { const e = live(S, u, t); if (!e) return; knock(S, u, e, v('UltKnockupDuration')); S.damage(u, e, S.ad(u, v('UltDamageAD')), 'physical'); const at = e.hex; later(S, u, 1.05, () => { for (const k of S.enemiesNear(u, v('AOEHexRadius'), at)) S.damage(u, k, S.ad(u, v('UltDamageAOEAD')) + S.ap(u, v('UltDamageAOEAP')), 'physical'); }); });
    } },
  },
  DA_Yone19: {
    status: 'built', notes: ['60% of the strikes hit his target and the rest the 2 enemies near it'],
    init(S, u, v) { u.best = x => Math.max(S.ad(u, x), S.ap(u, x)); S.on(u, 'attack', a => { a.amount = Math.max(a.amount, S.ap(u, v('AutoAttackDamage'))); }); },
    // Round 4-6 of December 23: strikes land from 0.36 to 1.10s after his Mana empties, the slash at 1.36s, and his next attack at about 2.1s.
    cast: { time: 1.7, at: 0, run(S, u, t, v) {
      const n = v('NumSpirits') + (u.bias ? v('HeartsteelStan_ExtraClones') : 0), o = u.bias ? { ignoreResist: v('HeartsteelStan_ArmorIgnore') } : {}, main = Math.ceil(n * v('PercentStrikesOnTarget')), gap = 0.74 / (n - 1);
      const near = S.nearest(t, S.enemiesNear(u, v('AOERangeAroundCurrentTarget'), t.hex).filter(e => e !== t), v('NumBonusEnemies'));
      const order = Array.from({ length: n }, (_, k) => Math.floor((k + 1) * main / n) > Math.floor(k * main / n)); // his target's share is spread over the whole cast
      later(S, u, 0.36, () => repeat(S, u, n, gap, k => { const l = near.filter(e => !e.dead), e = order[k] || !l.length ? live(S, u, t) : l[k % l.length]; if (e) S.damage(u, e, u.best(v('PrimaryDamage')), 'physical', 'ability', o); }));
      later(S, u, 1.36, () => { const e = live(S, u, t); if (e) S.damage(u, e, u.best(v('SecondaryDamage')), 'physical', 'ability', o); });
    } },
  },
  DA_Yorick19: {
    // Rounds 3-6 and 4-2 of December 23: 40% of the heal at once, then 15% every 0.5s four times. No Mana for 2.57s.
    status: 'built', notes: ['The zone stays where he cast it, and the final note lands with the last heal, 2s in (guess)', 'He does not attack during the solo (guess)'],
    cast: { noTarget: true, time: 2.57, at: 0, run(S, u, _t, v) {
      const d = 2, gap = v('ZoneTickRate'), at = u.hex, r = v('HexRange'), n = Math.round(d / gap);
      healOver(S, u, S.ap(u, v('APHeal')) + v('HPHeal') * u.maxHp, v('UpfrontHealPercent'), d, 0.5);
      S.every(u, gap, k => { for (const e of S.enemiesNear(u, r, at)) S.damage(u, e, S.ap(u, v('APDamagePerSecondInZone')) * gap, 'magic'); if (k === n) for (const e of S.enemiesNear(u, r, at)) { S.applyDebuff(u, e, 'slow', v('ChillAmount') / 100, v('DebuffDuration')); S.damage(u, e, S.ap(u, v('DamageAmount')), 'magic'); } }, n);
    } },
  },
  DA_Yuumi19: {
    status: 'built', notes: ['A disc deals its damage at once. The stack topples on the 5th disc'],
    init(S, u) {
      u.discs = new Map(); // enemy -> the damage of each disc on their head
      u.addDiscs = (e, l) => { if (!u.discs.has(e)) S.every(e, 1, () => { if (u.discs.has(e) && e.s.mr > 0) S.mod(e, 'mr', -1); }); u.discs.set(e, [...(u.discs.get(e) ?? []), ...l]); };
      S.onTeam(u.team, 'enemyDeath', e => { const l = u.discs.get(e); u.discs.delete(e); if (l?.length && !S.over) { const n = S.nearest(e, open(S, u))[0]; if (n) u.addDiscs(n, l); } });
    },
    cast: { time: 1, at: 0.2, run(S, u, t, v) { // her disc leaves at 0.2s and takes 0.47s for about 4 hexes (December 22)
      volley(S, u, 1, 0.06, m => { const e = live(S, u, t); if (!e) return; S.projectile(u, e, k => {
        const x = m * S.ap(u, v('DoTDamageAP')); S.damage(u, k, x, 'magic'); if (k.dead) return; u.addDiscs(k, [x]);
        const l = u.discs.get(k); if (l.length <= v('NumDiscsToPop')) return; const sum = l.reduce((a, b) => a + b, 0); u.discs.set(k, []);
        const near = S.nearest(k, open(S, u).filter(o => o !== k), v('NumTargetsToDistributeDiscs')); S.damage(u, k, sum * v('PoppedDotPercentToMainTarget'), 'magic'); if (near.length) split(S, u, near, sum * v('PoppedDotPercentToOtherTargets'), 'magic');
      }, { speed: 8.5 }); });
    } },
  },
  DA_Zac19: {
    status: 'built', notes: [],
    // Request 0022, three casts: he lands on his target, hits everyone around it and springs back to his own hex, or beside the target if he came from further off.
    cast: { noTarget: true, time: 3, at: 0, run(S, u, _t, v) { // third recording: the landing hits at 2.45, Mana is back at 3.0
      const d = v('ChargeDuration'); S.durability(u, v('Durability'), d); healOver(S, u, S.ap(u, v('HealAP')) + v('HealHPPercent') * u.maxHp, v('HealPercentInitial'), d, v('HealTickRate'));
      later(S, u, d, () => { const e = live(S, u, u.target ?? u); if (!e) return; const at = e.hex; S.hover(u, at, 0.45); u.target = u.prevTarget = e;
        later(S, u, 0.45, () => { for (const k of S.enemiesNear(u, v('HexRangeAOE'), at)) { knock(S, u, k, v('KnockupDuration')); S.damage(u, k, S.ap(u, v('DamageAP')), 'magic'); } });
        later(S, u, 0.75, () => { if (e.dead || S.dist(u, e) <= 1) S.hover(u, u.hex, 0.25); else { u.hover = undefined; jumpTo(S, u, e, 0.25); } }); });
    } },
  },

  // ---- 5-costs -------------------------------------------------------------------------------
  DA_DrMundo19: {
    status: 'partial', notes: ['The permanent Health from his contracts only counts if the fight gives the number of kills (options.contractKills)', 'He stays Pumped Up once he gets there'],
    init(S, u, v) {
      const check = () => { if (!u.pumped && u.maxHp >= v('PumpedUp_MaxHealthReq')) { u.pumped = true; S.mod(u, 'flatHp', (v('PumpedUp_PercentHealthGain') - 1) * u.maxHp); S.ev('form', { v: u.i, name: 'Pumped Up' }); } };
      S.on(u, 'start', check); S.every(u, 0.5, check);
      S.on(u, 'hit', e => { if (u.pumped) S.damage(u, e, v('PumpedUp_DamagePercentHealth') * u.maxHp + v('PumpedUp_FlatDamage'), 'magic', 'ability', { by: 'Pumped Up' }); });
    },
    cast: { noTarget: true, time: 0, at: 0, lock: 5.45, run(S, u, _t, v) { // no Mana while he heals. His swings go on through the cast and the slower heals come once a second (read December 24)
      const d = v('Duration'), gap = v('TickRate'); healOver(S, u, v('PercentHealthHeal') * u.maxHp + S.ap(u, v('FlatHealing')), v('ActiveHealInitialPercent'), d, gap);
      S.every(u, gap, () => { for (const e of S.enemiesNear(u, v('AOEHexRadius'))) S.damage(u, e, (v('AOEDamageHealth') * u.maxHp + S.ap(u, v('AOEDamageAP'))) * gap, 'magic'); }, Math.floor(d / gap));
    } },
  },
  DA_Gwen19: {
    status: 'built', notes: ['The 3 rows her snip covers are by eye', 'Her cone is 60 degrees either side', 'Allies count as inside the Mist while they stand next to her'], ownTrait: true,
    init(S, u, v) {
      S.on(u, 'start', () => S.untargetable(u, v('UniqueTraitSeconds')));
      // "Dash to new targets" counts for her first one too: in the recordings she never walks to it. She aims at where it stands as the fight starts,
      // lands on a hex the first steps have left free (often a teammate's), and stays put when an enemy is in range from the start.
      S.on(u, 'start', () => {
        u.canMove = u.canAttack = false; let t, from;
        S.after(S.dt, () => { if (u.target && !S.inRange(u, u.target)) { t = u.target; from = t.hex; } }); // her pick from before anyone moved
        S.after(2 * S.dt, () => { u.canMove = u.canAttack = true; if (t && !u.dead) dashInRange(S, u, t, from); });
      });
      S.on(u, 'hit', t => { S.damage(u, t, S.ap(u, v('BonusAutoDamageAP')), 'magic', 'ability', { by: 'passive' }); for (const e of S.cone(u, t, S.range(u), 60)) if (e !== t) S.damage(u, e, S.ap(u, v('BonusConeDamageAP')), 'magic', 'ability', { by: 'passive' }); });
      S.on(u, 'start', () => { for (const a of S.allies(u)) if (a !== u) S.on(a, 'reduce', () => (!u.dead && S.time < v('UniqueTraitSeconds') && S.dist(a, u) <= v('UniqueTraitHexRange') ? v('UniqueTraitDR') : 0)); });
      S.onTeam(u.team, 'enemyDeath', e => { if (u.target === e) later(S, u, 0.1, () => { const n = S.nearest(u, open(S, u))[0]; if (n && S.dist(u, n) > S.range(u)) dashInRange(S, u, n); }); });
    },
    cast: { time: 1.64, at: 1.1 / 1.64, run(S, u, t, v) { // fourth recording: the scissors open at 1.1 and snip at 1.3, over the whole width of the board and 3 rows (four casts, read December 24), her next attack leaves at 2.0 (5 casts, cast_gaps.csv)
      later(S, u, 0.2, () => {
        const e = live(S, u, t); if (!e) return; const row = (e.hex / 7) | 0, l = S.enemies(u).filter(k => Math.abs(((k.hex / 7) | 0) - row) <= 1), few = l.length <= v('RefundManaNumEnemies');
        for (const k of l) S.damage(u, k, S.ap(u, v('RowDamageAP')) + S.ap(u, v('SplitDamageAP')) / l.length, 'magic'); if (few) S.gainMana(u, v('RefundManaAmount'), { grant: true });
      });
    } },
  },
  DA_Janna19: {
    status: 'built', notes: ['Her opening tornado catches enemies up to 1.25 hexes to the side: one a hex away is hit and one about 2 away is not (one fight)'], ownTrait: true,
    init(S, u, v) { S.on(u, 'start', () => { // only the strongest Janna sends the tornado
      if (S.units.filter(k => k.team === u.team && k.name === u.name).sort((a, b) => b.star - a.star || b.itemCount - a.itemCount)[0] !== u) return;
      // 5-3 of the sixth recording: it sets off up her column at 0.45s and reaches the enemy back row 0.85s later, 5.2 hexes away. Swain, Ziggs and Teemo were hit as it got to them.
      const { x, y } = u, up = Math.sign(S.enemies(u)[0]?.y - y), hit = new Set(); later(S, u, 0.45, () => S.every(u, S.dt, k => {
        for (const e of S.enemies(u)) if (!hit.has(e) && Math.abs(e.x - x) <= 1.25 && (e.y - y) * up >= 0 && (e.y - y) * up <= 6.1 * k * S.dt) { hit.add(e); knock(S, u, e, v('UniqueKnockupDuration')); }
      }, Math.ceil(1.3 / S.dt))); }); },
    // Sixth recording: the dragons leave at 0.15, 0.37 and 0.6s, and her Mana moves again from 1.25s.
    cast: { time: 1.25, at: 0.12, run(S, u, _t, v) {
      S.nearest(u, open(S, u), v('NumMissiles')).forEach((e, k) => { const go = () => S.projectile(u, e, x => S.damage(u, x, S.ap(u, v('MissileDamageAP')), 'magic')); if (k) later(S, u, 0.22 * k, go); else go(); });
      if (u.stats.casts >= v('NumCastsForStorm') && !u.storm) { u.storm = true; const gap = v('StormTickRate'), n = Math.round(v('StormDuration') / gap); S.every(u, gap, () => { for (const e of S.enemies(u)) S.damage(u, e, S.ap(u, v('StormDamageAP')) / n, 'magic'); }, n); }
    } },
  },
  DA_LeeSin19: {
    // Sixth recording: slam by 0.1s, spin hits at 0.65, 0.8 and 0.95s. The punch lands at 1.7s, and his next swing starts at about 1.35s after two moves and 2.45s after three (four casts, research 0008).
    status: 'built', notes: ['A combo longer than three moves starts over 2.5s after the last slam (guess)', 'The bonus true damage is 4 times the punch'],
    cast: { time: 0.5, at: 0.2, run(S, u, t, v) {
      const n = Math.min(12, v('BaseComboMoves') + v('ExtraMovesPerCast') * (u.stats.casts - 1)), base = () => S.ad(u, v('SlamDamageAD')) + S.ap(u, v('SlamDamageAP')); u.punched ??= new Set();
      const area = (e, x, r, share) => { for (const k of S.enemiesNear(u, r, e.hex)) if (k !== e) S.damage(u, k, x * share, 'physical'); S.damage(u, e, x, 'physical'); };
      const loop = 2.5, ends = [0.6, 1.25, 2.34]; S.keepCasting(u, loop * Math.floor((n - 1) / 3) + ends[(n - 1) % 3]);
      const reach = () => { const e = live(S, u, t); if (e && S.dist(u, e) > 1) jumpTo(S, u, e, 0.2); return e; };
      for (let k = 0; k < n; k++) { const from = loop * Math.floor(k / 3), at = (x, f) => (from + x > 0 ? later(S, u, from + x, f) : f());
        if (k % 3 === 0) at(0, () => { const e = reach(); if (e) area(e, base(), v('SlamHexRange'), v('SlamAOEPercent')); });
        else if (k % 3 === 1) { const hits = v('SpinDamageSplitOverNHits'); for (let h = 0; h < hits; h++) at(0.55 + 0.15 * h, () => { const e = reach(); if (!e) return; if (!h) knock(S, u, e, v('SpinKnockupDuration')); area(e, base() * v('SpinDamagePercent') / hits, v('SpinHexRange'), v('SpinAOEPercent')); }); }
        else at(1.6, () => { const e = reach(); if (!e) return; const x = base() * v('PunchDamagePercent'); S.damage(u, e, x, 'physical'); if (u.punched.has(e)) { u.punched.delete(e); S.damage(u, e, x * v('PunchBonusPercent'), 'true'); } else u.punched.add(e); });
      }
    } },
  },
  DA_MissFortune19: {
    // Round 4-5 of December 23: the pinball leaves at 0.07s, flies 7 to 8 hexes a second, turns at the edge of the arena and keeps going long after she attacks again.
    // The data turns it by up to 25 degrees at every bounce, and it then heads for an enemy if one is within 30 degrees of its way.
    status: 'built', notes: ['It bounces off enemies like a ball off a round post', 'The edges it turns at are half a hex outside the board, which fits the times of its first turns'], ownTrait: true, // 8-Bit only gives prizes
    cast: { time: 0.8, at: 0.09, run(S, u, t, v) {
      const x = S.ad(u, v('DamageAmountPhysical')) + S.ap(u, v('DamageAmountMagic')), max = v('ProjectileHitNumBeforeExpire'), turn = v('PinballBounceRandomAngleAmount') * Math.PI / 180, aim = v('PinballAimbotMaxAngleCheck') * Math.PI / 180;
      const x0 = -0.5, x1 = Math.max(...X) + 0.5, y0 = -0.5, y1 = Math.max(...Y) + 0.5, d = 7.5 * S.dt, until = S.time + 15; let bx = u.x, by = u.y, a = Math.atan2(t.y - by, t.x - bx), hits = 0, last = null;
      const path = [[S.time, bx, by]]; S.ev('ball', { u: u.i, path });
      const bounce = (dir, skip) => {
        a = dir + (S.rand() * 2 - 1) * turn; let best = aim, to = null;
        for (const e of S.enemies(u)) { if (e === skip) continue; const w = Math.atan2(e.y - by, e.x - bx), off = Math.abs(Math.atan2(Math.sin(w - a), Math.cos(w - a))); if (off <= best) { best = off; to = w; } }
        if (to !== null) a = to;
      };
      const fly = () => {
        if (S.over || S.time > until) return; bx += Math.cos(a) * d; by += Math.sin(a) * d;
        if (last && (last.dead || Math.hypot(last.x - bx, last.y - by) > 0.6)) last = null;
        const e = S.enemies(u).filter(k => k !== last && Math.hypot(k.x - bx, k.y - by) <= 0.5).sort((p, q) => Math.hypot(p.x - bx, p.y - by) - Math.hypot(q.x - bx, q.y - by))[0];
        if (e) {
          const n = Math.atan2(by - e.y, bx - e.x); last = e; S.damage(u, e, x * Math.max(v('MinimumDamagePercent'), (1 - v('DamageReductionPerHit')) ** hits), 'physical');
          if (++hits >= max || S.over) { path.push([S.time, bx, by]); return; } bounce(2 * n - a + Math.PI, e);
        } else if ((bx < x0 && Math.cos(a) < 0) || (bx > x1 && Math.cos(a) > 0)) bounce(Math.PI - a, null); else if ((by < y0 && Math.sin(a) < 0) || (by > y1 && Math.sin(a) > 0)) bounce(-a, null);
        path.push([S.time, bx, by]); S.after(S.dt, fly);
      };
      S.after(S.dt, fly);
    } },
  },
  DA_Mordekaiser19: {
    status: 'built', notes: ['He casts once, since his new attacks last for the rest of the fight', 'The claw line is 5 hexes wide (read as at least 5)', 'The 40% Durability lasts 1.5s (guess)'],
    cast: { time: 1.5, at: 0.78 / 1.5, busy: 999, run(S, u, t, v) {
      S.durability(u, v('Durability'), 1.5); const line = S.onLine(u, t, 99, 2.5), near = S.nearest(u, line, v('NumToYeet'));
      for (const e of line) { S.damage(u, e, S.ap(u, v('YeetDamage')) * (near.includes(e) ? 1 + v('ClawBonusDamageAmp') : 1), 'magic'); if (near.includes(e) && !e.dead) { knock(S, u, e, v('StunDuration')); if (S.dist(u, e) > 1) { const h = NEIGHBOURS[e.hex].filter(k => S.grid[k] === -1 && DIST[k][u.hex] < S.dist(u, e)).sort((p, q) => away(p, u) - away(q, u))[0]; if (h !== undefined) S.dash(e, h, 0.18); } } }
      S.mod(u, 'omnivamp', v('Omnivamp')); S.mod(u, 'range', v('RangeBonus'));
      S.on(u, 'attack', a => { a.kind = 'ability'; a.hits = k => { const at = k.hex; S.damage(u, k, S.ap(u, v('SlamDamage')), 'magic'); for (const e of S.enemiesNear(u, v('SlamRadius'), at)) if (e !== k) S.damage(u, e, S.ap(u, v('SlamAOE')), 'magic'); if (!u.dead) S.fire(u, 'hit', k, a); }; });
    } },
  },
  DA_Nidalee19: {
    // agrim: she doesn't drop aggro. She only gets out of reach by jumping away.
    status: 'built', notes: ['All 3 flowers hit everyone within 1 hex of her target (guess)'], ownTrait: true,
    init(S, u, v) {
      u.human = away => { if (!u.cougar) return; u.cougar = false; S.mod(u, 'range', 5); u.base.maxMana += v('CougarManaReduction'); if (away) { let best = -1, b = -1; for (let h = 0; h < N; h++) if (S.grid[h] === -1 && DIST[u.hex][h] <= 4) { const d = Math.min(...S.enemies(u).map(e => Math.hypot(X[h] - e.x, Y[h] - e.y))); if (d > b) { b = d; best = h; } } if (best >= 0) S.dash(u, best, 0.4); } S.ev('form', { v: u.i, name: 'Human Form' }); };
      S.on(u, 'taken', () => { if (u.cougar && u.hp > 0 && S.frac(u) < v('HealthThresholdHuman')) S.after(S.dt, () => { if (!u.dead) u.human(true); }); });
    },
    // Read December 24: Mana is back at 1.25. Request 0022: pounces land at 0.12, 0.59, 1.10 and 1.66. As a human her javelin leaves at 0.55, lands at 0.9 and the flowers go off 0.9 later.
    cast: { time: 1.25, at: 0, run(S, u, t, v) {
      if (S.frac(u) > v('HealthThresholdCougar')) {
        if (!u.cougar) { u.cougar = true; S.mod(u, 'range', -5); u.base.maxMana -= v('CougarManaReduction'); S.ev('form', { v: u.i, name: 'Cougar Form' }); }
        // Request 0022, 14 casts: first her target, then enemies within 2 hexes of it whom she hasn't hit, the closest to the last one first, and with the last pounce back to her
        // target if it lives. She lands on them, keeps her own hex and goes back there, or takes the hex of the last one if it has died.
        const n = Math.min(20, v('NumPounces')), hit = new Set(); let last = null; S.keepCasting(u, 0.5 * n - 0.75);
        later(S, u, 0.12, () => repeat(S, u, n, 0.515, k => {
          const first = S.targetable(t) ? t : null, from = last ?? u, l = S.enemiesNear(u, v('PounceSearchRadius'), t.hex).filter(e => e !== last && !hit.has(e) && S.targetable(e));
          const e = (k === 0 || k === n - 1) && first ? first : S.nearest(from, l)[0] ?? first ?? live(S, u, t);
          if (k === n - 1) later(S, u, 0.1, () => { // whether or not there was anyone left to pounce on
            if (last?.dead && S.grid[last.hex] === -1) S.dash(u, last.hex, 0.15); else if (last && S.dist(u, last) > 1) { u.hover = undefined; jumpTo(S, u, last, 0.15); } else if (u.hover !== undefined) S.hover(u, u.hex, 0.15);
          });
          if (!e) return;
          hit.add(e); last = e; S.hover(u, e.hex, 0.2); u.target = u.prevTarget = e; S.damage(u, e, S.ap(u, v('PounceDamageAP')) * (1 + v('ExtraDamagePercentPerPounce') * k), 'magic');
        }));
      } else {
        S.heal(u, u, S.ap(u, v('HealAP')));
        later(S, u, 0.55, () => { const e = live(S, u, t); if (e) S.projectile(u, e, k => { const at = k.hex; S.damage(u, k, S.ap(u, v('SpearDamageAP')), 'magic'); S.after(0.9, () => { if (!S.over) for (let j = 0; j < v('NumFlowers'); j++) for (const e of S.enemiesNear(u, v('AOEHexRange'), at)) S.damage(u, e, S.ap(u, v('FlowerDamageAP')), 'magic'); }); }, { speed: 14 }); });
      }
    } },
  },
  DA_Nunu19: {
    // agrim: he rolls around with the ball, kind of like Singed. So he never stops to attack.
    // His path in 6-1 and 6-2 of the third recording, read December 24: he goes through units and even off the board, turns in curves of about half a hex, and
    // covers 1.3 hexes a second, 1.5 after a cast. The ball is about 1.2 hexes across, half a hex to a hex in front of him, and hurts only what it touches.
    // Panel, 5-6 and 6-5 of the third recording: about 11 touches in 12.4s and 14 in 17s. With 0.3 hexes past the ball's edge the sim has 17 and 23, with none 11 and 15.
    status: 'partial', notes: ['He heads for a random enemy, rolls 1.5 hexes past it, then turns to another (guess from two paths)', 'The ball touches an enemy whose middle is within 0.1 hexes of its edge (guess that gives his number of hits in two recorded fights)', 'He sometimes lands a tiny attack of 7 to 16 damage, which is left out'], ownTrait: true,
    init(S, u, v) {
      u.usesMana = true; u.canAttack = false; u.ghost = true; u.ball = 1; u.crushed = new Map(); S.mod(u, 'manaRegen', v('ManaRegen')); S.mod(u, 'moveSpeed', v('MinMovementSpeed') - S.R.move_speed);
      let way = null, past = 0;
      const pick = () => { const l = open(S, u), other = l.filter(e => e !== u.target), from = other.length ? other : l; u.target = from.length ? from[(S.rand() * from.length) | 0] : null; past = 0; S.noteTarget(u); };
      u.roll = () => {
        if (S.grid[u.hex] === u.i) S.grid[u.hex] = -1;
        const step = (S._speed + u.s.moveSpeed) / S.R.hex_size * S.dt; if (past > 0 && (past -= step) <= 0 || !u.target || !past && !S.targetable(u.target)) pick(); if (!u.target) return;
        const to = Math.atan2(u.target.y - u.y, u.target.x - u.x); way ??= to;
        if (!past) { let turn = to - way; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); const most = step / 0.45; way += Math.max(-most, Math.min(most, turn)); }
        u.x += Math.cos(way) * step; u.y += Math.sin(way) * step;
        if (!past && Math.hypot(u.target.x - u.x, u.target.y - u.y) < 0.5) past = 1.5;
        let best = u.hex, d = Infinity; for (const h of [u.hex, ...NEIGHBOURS[u.hex]]) { const q = Math.hypot(X[h] - u.x, Y[h] - u.y); if (q < d) { d = q; best = h; } } u.hex = best;
        const bx = u.x + 0.75 * Math.cos(way), by = u.y + 0.75 * Math.sin(way);
        for (const e of S.enemies(u)) if (S.time - (u.crushed.get(e) ?? -9) >= v('DamageCooldown') - 1e-6 && Math.hypot(e.x - bx, e.y - by) <= 0.6 * u.ball + 0.1) { u.crushed.set(e, S.time); S.damage(u, e, S.ap(u, v('Damage')) * u.ball, 'magic', 'ability', { by: 'disco ball' }); }
      };
      S.on(u, 'start', () => { for (const a of S.allies(u)) S.every(a, 1, () => S.heal(null, a, 0.008 * a.maxHp)); }); // the damage panel credits nobody with this heal (4-5 of the sixth recording, 5-1 of the fourth). Disco, his own trait. 0.8% a second and 125% are in its text
    },
    cast: { noTarget: true, time: 0, at: 0, run(S, u, _t, v) { u.ball += v('SizeDamageIncrease'); S.mod(u, 'moveSpeed', Math.min(v('MoveSpeed'), v('MaxMovementSpeed') - S.R.move_speed - u.s.moveSpeed)); if (u.stats.casts === 5) for (const a of S.allies(u)) S.mod(a, 'as', 1.25); } },
  },
  DA_Pyke19: {
    // Four casts, read December 24: he jumps in at 0.2, the X hits everyone at 0.30 and he is back on his hex by 0.55. Its arms are about 1.3 hexes long.
    // Once a second X followed 0.6s after the first and cost no Mana, which fits an execute that starts when the first cast is over.
    status: 'built', notes: ['An execute is a whole extra cast that waits for the one before it (inferred from one)', 'He ends up back where he was after an execute'],
    init(S, u, v) {
      u.limit = () => v('ExecuteBase') + S.ap(u, v('ExecuteAP')); u.marked = new Set();
      u.cut = t => {
        const x0 = t.x, y0 = t.y; u.cutting = true; const inX = e => { const dx = e.x - x0, dy = e.y - y0; return Math.hypot(dx, dy) <= 1.5 && Math.min(Math.abs(dx - dy), Math.abs(dx + dy)) / Math.SQRT2 <= 0.5; };
        const l = S.enemies(u).filter(e => e !== t && inX(e)); S.damage(u, t, S.ad(u, v('BigBoomADDamage')), 'physical'); for (const e of l) S.damage(u, e, S.ad(u, v('DashADDamage')), 'physical');
        for (const e of [t, ...l]) if (!e.dead && S.frac(e) <= u.limit()) S.execute(u, e); u.cutting = false;
      };
      S.onTeam(1 - u.team, 'taken', i => { const e = i.tgt; if (!u.dead && !u.cutting && !S.over && !e.dead && e.hp > 0 && S.frac(e) < u.limit()) u.marked.add(e); });
      S.every(u, S.dt, () => {
        if (!u.marked.size || S.over || u.stunUntil > S.time || (u.cast && u.cast.end > S.time)) return; const [e] = u.marked; u.marked.delete(e); if (e.dead || S.frac(e) >= u.limit()) return;
        S.keepCasting(u, 0.55); later(S, u, 0.3, () => { if (!e.dead) u.cut(e); });
      });
    },
    cast: { time: 0.55, at: 0.3 / 0.55, run(S, u, t) { u.cut(t); } },
  },
  DA_Rell19: {
    // Round 4-2 of December 23: Rhythm Blaster comes first, on her own hex, with no Mana for 4.3s (her shield lasts 4s).
    status: 'built', notes: ['How long she pauses her attacks when she casts unmounted (1.1s) is a guess'], ownTrait: true,
    init(S, u, v) { // Beat Master, her own trait: she mounts up at half Health. No attacks or Mana for those 1.5s: with them, her casts came 1.4s closer together than in three recorded gaps, without them 0.4s further apart
      u.resist = () => u.s.armor + u.s.mr;
      S.on(u, 'taken', () => { if (u.mounted || !(u.hp > 0) || S.frac(u) > v('Trait_PercentHealthTransform')) return; u.mounted = true; u.rides = 0; u.base.maxMana -= v('Trait_MaxManaReduction'); healOver(S, u, u.maxHp - u.hp, 0, v('Trait_ReviveTime')); S.keepCasting(u, v('Trait_ReviveTime')); S.ev('form', { v: u.i, name: 'Mounted' }); });
      S.on(u, 'hit', t => { if (!u.mounted || ++u.rides % 3) return; const l = S.onLine(u, t, 3); if (!l.includes(t)) l.push(t); for (const e of l) S.damage(u, e, v(`Trait_LineDamagePercentArmorMR_Level${Math.min(3, u.star)}`) * u.resist(), 'magic', 'ability', { by: 'Beat Master' }); });
    },
    cast: { time: 1.1, at: 0, run(S, u, t, v) {
      const x = () => v('PercentArmorMRSpeakerDamage') * u.resist();
      if (u.mounted) { // slam at 0.78, Mana back at 1.23 (one cast, read December 24). If her target has just died she lands on its hex (15's 6-5 and 6-6, request 0022)
        S.keepCasting(u, 1.23); later(S, u, 0.65, () => { if (t.dead && S.grid[t.hex] === -1) S.dash(u, t.hex, 0.13); }); later(S, u, 0.78, () => { const c = live(S, u, t); if (!c) return; const at = c.hex; S.damage(u, c, x() * v('SlamSingleTargetDamageMultOfConeDamage'), 'magic'); const l = S.enemiesNear(u, 2, at); if (l.length) split(S, u, l, x() * v('SlamDamageMultOfConeDamage'), 'magic'); }); return;
      }
      // Four blasts, at 0.30 and then every 1.03s, all around her but only on enemies next to her (two casts, read December 24).
      S.shield(u, u, S.ap(u, v('ShieldAmount')), v('ShieldDuration')); later(S, u, 0.3, () => repeat(S, u, v('ShieldDuration'), 1.03, () => { for (const e of adjacent(S, u)) S.damage(u, e, x(), 'magic'); }));
    } },
  },
  DA_Taliyah19: {
    // Two normal casts and two waves, read December 24: rocks land at 0.32, 0.75 and 1.15, Mana is back at 1.7. For the wave she is gone from 1.1, it starts behind
    // the enemy's back row at 1.9, runs back over the whole board and is over by 3.1. She ends in her own back row.
    status: 'built', notes: ['Her wave is 3 hexes wide (by eye) and takes the line that hits the most enemies (guess)', 'She can still be attacked where she stood while she is away with the wave (guess)', 'She comes back to the free hex of her back row nearest to where the wave leaves the board (guess)'],
    cast: { time: 1.25, at: 0, lock: 1.7, run(S, u, t, v) {
      if (u.stats.casts % v('WaveEveryNthCast')) { volley(S, u, v('SmallSpellNumRocks'), 0.415, m => { const e = live(S, u, t); if (e) S.projectile(u, e, k => S.damage(u, k, m * S.ap(u, v('SmallSpellDamageAP')), 'magic')); }); return; }
      S.keepCasting(u, 3.1);
      later(S, u, 1.9, () => {
        const row = Array.from({ length: N }, (_, h) => h), far = (u.team === 0 ? Math.max : Math.min)(...Y), own = (u.team === 0 ? Math.min : Math.max)(...Y), y = far + (u.team === 0 ? 0.87 : -0.87);
        const b = bestLine(S, u, row.filter(h => Y[h] === far).map(h => ({ x: X[h], y })), 99, undefined, 1.5); if (!b) return;
        const dx = b.to.x - b.from.x, dy = b.to.y - y, L = Math.hypot(dx, dy);
        for (const e of b.hit) later(S, u, ((e.x - b.from.x) * dx + (e.y - y) * dy) / L / 6, () => { if (e.dead) return; knock(S, u, e, v('KnockupDuration')); S.damage(u, e, S.ap(u, v('SpellDamageAP')) + S.ap(u, v('PercentMaxHPDamageAP')) * e.maxHp, 'magic'); });
        const x = b.from.x + dx * (own - y) / dy, home = row.filter(h => Y[h] === own && S.grid[h] === -1).sort((p, q) => Math.abs(X[p] - x) - Math.abs(X[q] - x))[0]; if (home !== undefined) later(S, u, 1.2, () => S.dash(u, home, 0.1));
      });
    } },
  },
  DA_Teemo19: {
    status: 'built', notes: ['His mushroom lands where it deals the most in all (guess: it was seen to land between two lines of enemies, not on one)', 'Viral starts afresh when applied again and does not stack', 'Zombies run 2 hexes a second (guess), and can not be stopped or killed'],
    init(S, u, v) {
      u.viral = new Map(); const gap = v('DOTTickRate'), n = Math.round(v('ViralDuration') / gap), sick = e => (u.viral.get(e) ?? 0) > 0;
      u.infect = e => { if (e.dead) return; const fresh = !sick(e); u.viral.set(e, n); if (!fresh) return; const tick = () => { if (e.dead || S.over) return; S.damage(u, e, S.ap(u, v('ViralDamage')) / n, 'magic', 'ability', { overTime: true }); const left = u.viral.get(e) - 1; u.viral.set(e, left); if (left > 0) S.after(gap, tick); }; S.after(gap, tick); };
      S.on(u, 'hit', e => u.infect(e));
      S.onTeam(u.team, 'enemyDeath', e => { if (!sick(e)) return; const l = S.enemies(u), clean = l.filter(k => !sick(k)), k = S.nearest(e, clean.length ? clean : l)[0]; if (k) S.after(Math.max(0.2, Math.hypot(k.x - e.x, k.y - e.y) / 2), () => { if (!S.over) for (const o of S.enemiesNear(u, 1, k.hex)) { S.damage(u, o, S.ap(u, v('ZombieExplosionDamage')), 'magic'); u.infect(o); } }); });
    },
    // Two casts, read December 24: the mushroom goes up at 0.7 and lands at 1.65, and Mana is back at about 1.9.
    cast: { time: 1.9, at: 0.7 / 1.9, run(S, u, _t, v) {
      const share = d => (d > 3 ? 0 : 1 - v('PercentReductionFromCenter') * d), foes = open(S, u); let at = -1, top = 0; for (let h = 0; h < N; h++) { const x = foes.reduce((a, e) => a + share(DIST[h][e.hex]), 0) + S.rand() * 1e-3; if (x > top) { top = x; at = h; } }
      if (at >= 0) later(S, u, 0.95, () => { for (const e of S.enemiesNear(u, 3, at)) { u.infect(e); S.damage(u, e, S.ap(u, v('CastDamage')) * share(DIST[at][e.hex]), 'magic'); } });
    } },
  },
  DA_TwistedFate19: {
    status: 'built', notes: [], ownTrait: true,
    init(S, u, v) { // Tango, his own trait
      S.on(u, 'start', () => { const p = S.nearest(u, S.allies(u).filter(a => a !== u))[0]; for (const a of p ? [u, p] : [u]) { S.mod(a, 'as', v('TraitAttackSpeed')); S.on(a, 'dealt', i => { if (i.kind !== 'attack' && i.kind !== 'ability') return; S.applyDebuff(a, i.tgt, 'burn', v('BurnPercent') / 100, v('Duration')); S.applyDebuff(a, i.tgt, 'wound', v('WoundPercent') / 100, v('Duration')); }); } });
    },
    cast: { noTarget: true, time: 0.3, run(S, u, _t, v) { empower(S, u, 5, v('AttackSpeed'), t => { const l = S.nearest(t, open(S, u).filter(e => e !== t), 2); S.damage(u, t, S.ap(u, v('PrimaryTargetDamage')), 'magic'); for (const e of l) S.damage(u, e, S.ap(u, v('APDamage')), 'magic'); }, { noMana: true }); } }, // his Mana stays at 0 until the five cards are thrown (December 23)
  },
  DA_Vi19: {
    status: 'built', notes: ['The allies she shields are the 2 nearest'],
    // December 23: slams at about 0.7s after her Mana empties and every 0.45s after that. Her next attack comes at 3.5s.
    cast: { time: 3.1, at: 0, run(S, u, t, v) {
      S.shield(u, u, S.ap(u, v('ShieldAmountAP')), v('ShieldDuration')); for (const a of S.nearest(u, S.allies(u).filter(a => a !== u), v('NumBonusAlliesForShield'))) S.shield(u, a, S.ap(u, v('AllyShieldPercentAP')), v('ShieldDuration'));
      const n = v('BoardSlamsTotal') + (u.edm ? v('EDMExtraSlams') : 0), gap = Math.min(0.45, 2.3 / (n - 1)); let strikes = 0;
      later(S, u, 0.7, () => repeat(S, u, n, gap, () => { const e = live(S, u, t); if (!e) return; let d = 0; for (const k of S.enemiesNear(u, 2, e.hex)) d += S.damage(u, k, S.ad(u, v(k === e ? 'ADDamageOnTarget' : 'ADDamageOnOtherUnits')), 'physical'); if (++strikes % v('NumStrikesForSimulatedAuto') === 0) S.simulateAttack(u, e); if (u.edm) S.heal(u, u, d * v('EDMUpgradeHealPercent')); }));
    } },
  },
  DA_Vladimir19: {
    status: 'built', notes: ['The chandelier falls on the middle of the board. Which hex counts as the middle is read to within one'],
    init(S, u, v) {
      S.mod(u, 'omnivamp', v('PassiveOmnivamp')); const bad = ['burn', 'wound', 'shred', 'sunder', 'weaken', 'slow', 'vulnerable'];
      S.every(u, 0.25, () => { for (const e of S.enemies(u)) if (!(e.captivatedUntil > S.time + 0.3) && bad.some(k => S.debuff(e, k) > 0)) S.captivate(u, e, v('CaptivateDuration')); });
    },
    cast: { time: 0.75, lock: 0.75, at: 0.25 / 0.75, run(S, u, t, v) { // hits three enemies at 0.2 to 0.3 (two casts, read December 24). His Mana is back at 0.73, and his next swing starts then (12 casts, cast_gaps.csv)
      for (const e of S.nearest(u, open(S, u), v('NumEnemiesMainCast'))) { S.captivate(u, e, v('CaptivateSpellDuration')); S.damage(u, e, S.ap(u, v('APDamage')), 'magic'); }
      if (u.stats.casts % v('NumCastsForChandelier') === 0) later(S, u, 1.29, () => { // own casts: 1.51 to 1.57s after his Mana empties, always on the middle of the board
        const middle = [fromSeat(0, 1, 4), fromSeat(1, 1, 4)]; for (const e of S.enemies(u)) S.damage(u, e, S.ap(u, v('ChandelierDamage')) * Math.max(v('DamageMinimumPercent'), 1 - v('DamageReductionPerHexFromCenter') * Math.min(...middle.map(h => DIST[h][e.hex]))), 'magic');
      });
    } },
  },
  DA_Zeri19: {
    status: 'built', notes: ['Each laser comes from a random side of the arena (guess)'], ownTrait: true,
    init(S, u, v) { S.on(u, 'dealt', i => { if (!u.bitten) u.bitten = new Set(); if (i.kind !== 'attack' && i.kind !== 'ability' || u.bitten.has(i.tgt)) return; u.bitten.add(i.tgt); const k = v('UniqueTraitADSteal'); S.mod(i.tgt, 'ad', -k); S.mod(u, 'ad', k); }); },
    // Two casts, read December 24: she leaves at 0.8 and is back by 1.35, the lasers fire from 2.1 to 2.55 from points around the arena, each across the whole board through her target, and her next attack comes at 2.76.
    cast: { time: 2.6, at: 2.1 / 2.6, run(S, u, t, v) { let strikes = 0; repeat(S, u, v('NumLasers'), 0.09, () => { const e = live(S, u, t); if (!e) return; const a = S.rand() * 2 * Math.PI, l = S.onLine({ team: u.team, x: e.x + 20 * Math.cos(a), y: e.y + 20 * Math.sin(a) }, e, 99); if (!l.includes(e)) l.push(e); for (const k of l) S.damage(u, k, S.ap(u, v('LaserDamageAP')) + S.ad(u, v('LaserDamageAD')), 'physical', 'ability', { ignoreResist: v('ArmorPen') }); if (++strikes % v('SimulateAutoEveryXLasers') === 0) S.simulateAttack(u, e); }); } },
  },

  // ---- 7-costs -------------------------------------------------------------------------------
  DA_BaronNashor19: {
    status: 'built', notes: ['His 9 musicians are shared out evenly over the 4 nearest enemies (inferred: every enemy whose hits could be counted had 2)', 'A musician counts as standing where its first enemy stood, which only matters for whom it takes next'], ownTrait: true,
    init(S, u) { S.on(u, 'start', () => S.unstoppable(u, 999)); },
    // Read from round 6-3 of the fifth recording: the damage lands 1.2s into a 1.7s cast. Each musician hits at 1.9s or 2.2s and then every 1.25s.
    // From all six casts of that recording: they go for the 4 enemies nearest to him, take the one nearest to themselves when theirs dies, and play on after he dies. Nobody can target them.
    cast: { time: 1.7, at: 1.2 / 1.7, run(S, u, _t, v) {
      const l = S.enemies(u); if (!l.length) return; const first = S.nearest(u, l, v('NumEnemiesToTarget')); for (const e of l) knock(S, u, e, v('KnockupDuration')); split(S, u, l, S.ad(u, v('ADDamage')), 'physical'); split(S, u, S.enemies(u), S.ap(u, v('APDamage')), 'magic');
      if (!u.sang) { u.sang = true; const k = v('UniqueTrait_StatSteal'); for (const e of S.enemies(u)) for (const s of ['ad', 'ap', 'as', 'crit']) { S.mod(e, s, -k); S.mod(u, s, k); } }
      for (let j = 0; j < 9; j++) {
        let e = first[j % first.length]; const spot = { hex: e.hex, x: e.x, y: e.y };
        for (let n = 0; n < v('NumAttacksPerSummon'); n++) S.after((j % 2 ? 1 : 0.7) + 1.25 * n, () => { if (S.over) return; if (e?.dead) e = S.nearest(spot, S.enemies(u))[0]; if (e) S.damage(u, e, S.ad(u, v('ADDamagePerSummonAttack')), 'physical', 'ability', { by: 'orchestra' }); });
      }
    } },
  },
  DA_Rakan19: {
    status: 'partial', notes: ['His clones stand on the nearest free hexes unless the fight places them (options.clones)', 'The 8 feathers are shared out between the enemies in reach, one after another. That they are shared fits the damage in 6-2 and 6-5 of the third recording (8 for every enemy would be two to four times too much). Who gets which is a guess', 'A clone hits within 1 hex and knocks nobody up, as the text says. The recordings can\'t confirm it'], ownTrait: true,
    copies(S, u, v, opt) {
      const p = u.make, s = p.c.stats, near = Array.from({ length: N }, (_, h) => h).filter(h => (h < N / 2) === (u.team === 0)).sort((x, y) => DIST[u.hex][x] - DIST[u.hex][y] || x - y);
      return Array.from({ length: v('NumClones') }, (_, k) => {
        const at = opt.clones?.[k], h = at ? fromSeat(u.team, at.row, at.col) : near.find(q => S.grid[q] === -1);
        const c = S.addUnit({ team: u.team, name: u.name, star: u.star, cost: 0, role: u.role, traits: p.traits, items: u.items, hex: h, hp: s.hp[u.star - 1], ad: s.ad[u.star - 1], attackSpeed: s.attack_speed, armor: s.armor, mr: s.mr, crit: s.crit_chance, critDmg: s.crit_damage, range: s.range, startingMana: s.starting_mana, maxMana: s.max_mana, ability: p.ability, summoned: true });
        c.hpMult = v('CloneHealthMulitiplier'); c.dmgMult = v('CloneDamageMultiplier'); c.clone = true; c.swing = 0; S.refreshHp(c); return c;
      });
    },
    // Clones cast on their own Mana (own casts, 3-3).
    cast: { time: 0.9, at: 0, run(S, u, t, v) { // read December 24: he is there as the bar empties, feathers hit from 0.2 to 0.7, Mana back at 0.5 to 1.2
      // To the biggest clump (agrim): the free hex with the most enemies within 1, then within 2, then the nearest. Fits all six landings of request 0022, his clones' too.
      const at = h => { const l = S.enemies(u); return l.filter(e => DIST[h][e.hex] <= 1).length * 1e4 + l.filter(e => DIST[h][e.hex] <= 2).length * 100 - Math.hypot(X[h] - u.x, Y[h] - u.y); };
      let best = u.hex; for (let h = 0; h < N; h++) if (S.grid[h] === -1 && at(h) > at(best)) best = h; if (best !== u.hex) S.dash(u, best, 0.1);
      later(S, u, 0.2, () => { const l = S.enemiesNear(u, u.clone ? 1 : 2), n = v('NumFeathers'); if (!u.clone) for (const e of l) knock(S, u, e, v('KnockupDuration')); repeat(S, u, n, 0.5 / n, k => { const o = l.filter(e => !e.dead), e = o[k % Math.max(1, o.length)]; if (e) S.damage(u, e, S.ap(u, v('APDamage')), 'magic'); }); });
    } },
  },
  DA_Smeech19: {
    status: 'built', notes: ['A cast uses up his Beats'],
    init(S, u, v) {
      u.beats = 0; const lo = v('BeatGainMin'), hi = v('BeatGainMax'); S.on(u, 'attack', () => { u.beats += lo + ((S.rand() * (hi - lo + 1)) | 0); });
      // The 4 seconds don't count down while the shield from his own cast is up (rule shield_blocks_mana): third recording, 6-2, casts at 4.1 and 11.2.
      let ready = 0, own = null; S.every(u, 0.1, () => {
        if (!(S.R.shield_blocks_mana && u.shields.includes(own))) ready += 0.1;
        if (ready < v('PassiveDuration') - 1e-6 || u.stunUntil > S.time) return; const t = u.target && S.targetable(u.target) ? u.target : S.nearest(u, open(S, u))[0]; if (!t) return; ready = 0; u.stats.casts++; S.ev('cast', { u: u.i, v: t.i, name: 'Upswing' });
        const b = u.beats; u.beats = 0; own = S.shield(u, u, S.ap(u, v('ShieldAP')), v('ShieldDuration')); S.keepCasting(u, 3); later(S, u, 0.55, () => { for (const e of S.enemiesNear(u, 2)) S.damage(u, e, S.ad(u, v('AoEDamageAD')), 'physical'); });
        // Own casts (3-3): he jumps to a target out of reach at 1.0 to 1.2s and strikes at 1.42, 1.92, 2.42 and 2.92s, all for the same damage.
        later(S, u, 1.1, () => { const e = live(S, u, t); if (e) jumpTo(S, u, e, 0.2); });
        later(S, u, 1.42, () => repeat(S, u, v('MaxStrikes'), 0.5, () => { const e = live(S, u, t); if (e) S.damage(u, e, S.ad(u, v('BaseDamagePerStrike') + b * v('DamagePerBeat')), 'physical'); }));
      });
    },
  },
  DA_Sona19: {
    ownTrait: true, status: 'partial', notes: ['She gains the trait of the band she features if the fight names one (options.sonaBand). Only K/DA and Heartsteel change her own ability', 'The allies she shields are the ones with the lowest share of Health (guess)'],
    init(S, u, v) {
      u.usesMana = true; u.canMove = false; u.castAnywhere = true; u.toAp = true; S.on(u, 'start', () => S.unstoppable(u, 999));
      const tickMana = v('ManaPerPassiveTick') - (u.traits.has('K/DA') ? v('KDA_ManaPerPassiveTickReduction') : 0);
      // Heartsteel Upgrade: only with Heartsteel (3) and her as the Bias (her in-game text).
      S.on(u, 'start', () => { if (u.bias && u.traits.has('Heartsteel') && new Set(S.units.filter(k => k.team === u.team && k.traits.has('Heartsteel')).map(k => k.name)).size >= 3) S.mod(u, 'manaRegen', v('HeartsteelManaRegen')); });
      // Read from 6-2, 6-3 and 6-5 of the third recording: ticks at 0.3 and every 3s, the notes land 0.45 to 0.8s later.
      const fly = (to, fn) => later(S, u, 0.35 + 0.06 * S.dist(u, to), () => { if (!to.dead) fn(); });
      const tick = () => {
        if (u.dead || S.over) return; S.after(v('PassiveCadence'), tick);
        S.gainMana(u, tickMana + u.s.manaPerAttack); for (const e of S.nearest(u, open(S, u), v('PassiveNumEnemies'))) fly(e, () => S.damage(u, e, S.ap(u, v('PassiveDamage')), 'magic'));
        for (const a of S.allies(u).sort((p, q) => S.frac(p) - S.frac(q)).slice(0, v('PassiveNumAllies'))) fly(a, () => S.shield(u, a, S.ap(u, v('PassiveShield')), v('PassiveDuration')));
      };
      S.after(0.3, tick);
    },
    // The wave leaves 1.05s after her Mana empties and hits 1.2 to 1.5s after it, by distance.
    cast: { noTarget: true, wait: 0.23, time: 1.1, at: 1.05 / 1.1, run(S, u, _t, v) {
      const l = S.enemies(u), a = S.allies(u), wave = (k, fn) => later(S, u, 0.08 + 0.045 * S.dist(u, k), () => { if (!k.dead) fn(); });
      for (const e of l) wave(e, () => { S.stun(u, e, v('ActiveStunDuration')); S.damage(u, e, S.ap(u, v('ActiveDamage')) / l.length, 'magic'); }); for (const k of a) wave(k, () => S.shield(u, k, S.ap(u, v('ActiveShield')) / a.length, v('ActiveShieldDuration')));
    } },
  },
};
