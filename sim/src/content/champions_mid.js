// The 2- and 3-costs that aren't in champions.js, with the same layout. Built from the ability text and data on December 23.
// No `time` on a cast means its length hasn't been read from a recording, so the usual 1.1s applies.
import { DIST, N, NEIGHBOURS, X, Y } from '../hex.js';
import { adjacent, live, volley, repeat, later, split, sidestep, empower, freshAttackSpeed } from './kit.js';

export const MID = {
  DA_Amumu19: {
    status: 'built', notes: [], // December 23: heal at 0.1s, bandages at 0.2 to 0.3s, next attack at 1.2 to 1.5s
    // Emo, his own trait: extra Armor and Magic Resist if no ally stands next to him when the fight starts.
    ownTrait: true,
    init(S, u, v) { S.on(u, 'start', () => { if (S.within(u.hex, 1, u.team).length > 1) return; S.mod(u, 'armor', v('BonusArmorMR')); S.mod(u, 'mr', v('BonusArmorMR')); }); },
    cast: { noTarget: true, time: 0.9, at: 0.11, run(S, u, _t, v) {
      S.heal(u, u, S.ap(u, v('HealAP')));
      for (const e of S.nearest(u, S.enemies(u).filter(e => S.targetable(e)), v('NumTargets'))) S.projectile(u, e, k => { S.stun(u, k, v('StunDuration')); S.damage(u, k, S.ap(u, v('SpellDamageAP')), 'magic'); });
    } },
  },
  DA_Ashe19: {
    status: 'built', notes: [],
    cast: { noTarget: true, time: 0, at: 0, run(S, u, _t, v) { // no cast time (agrim)
      empower(S, u, v('NumFlurryAttacks'), v('SpellASBase') + S.ap(u, v('SpellASAP')), e => { for (let k = 0; k < v('ArrowsPerFlurry'); k++) S.damage(u, e, S.ad(u, v('ArrowDamageAD')), 'physical'); return v('ArrowsPerFlurry'); }, { noMana: true, share: v('OnHitEffectivenessPerFlurryArrow') }); // her casts come 7s apart in 3-6, 4-6 and 5-5 of the third recording, which only fits no Mana from flurries
    } },
  },
  DA_Bard19: {
    // His Horn is an item: with it he pays 130 more Mana and gains some per attack (src/content/items.js).
    status: 'built', notes: ['The wave goes through the most enemies (inferred: 19 recorded fights fit that better than aiming at his target)'], // the meeps fly 2.5 hexes wide, all the way across the board (read 2.3 to 2.7 in the third recording)
    cast: { time: 0.6, at: 0.27 / 0.6, run(S, u, t, v) { // his next attack leaves 1.03s after the bar empties (11 casts, cast_gaps.csv), less its wind-up. Meeps appear at 0.27
      // The wave goes through the most enemies, at about 4.5 hexes a second. Each enemy takes three hits 0.1s apart, and every
      // enemy costs it 30% of what is left (103 three times, 30 three times, then 56 and 38 three times each in 5-6 of the third recording).
      const count = e => S.onLine(u, e, 99, 1.25).length, aim = S.enemies(u).filter(e => S.targetable(e)).reduce((a, e) => (count(e) > count(a) ? e : a), t);
      const from = { team: u.team, x: u.x, y: u.y }, to = { x: aim.x, y: aim.y }, seen = new Set(), born = S.time;
      const go = () => {
        for (const e of S.onLine(from, to, 4.5 * (S.time - born) - 0.25, 1.25)) {
          if (seen.has(e)) continue; const hit = S.ap(u, v('Meeps Damage')) / 3 * Math.max(v('MinimumDamagePercent'), (1 - v('FalloffPerUnit')) ** seen.size); seen.add(e);
          for (let n = 0; n < 3; n++) S.after(0.1 * n, () => { if (!e.dead) S.damage(u, e, hit, 'magic'); });
        }
        if (S.time - born < 2.5) S.after(1 / 30, go);
      };
      go();
    } },
  },
  DA_Braum19: {
    status: 'built', notes: [], // his slam lands 0.37s after his Mana empties and his next attack at 1.13, less its wind-up (two casts, research 0008)
    cast: { noTarget: true, time: 0.73, at: 0, run(S, u, _t, v) {
      S.shield(u, u, S.ap(u, v('ShieldAP')) + v('ShieldHPPercent') * u.maxHp, v('ShieldDuration'));
      later(S, u, 0.37, () => { for (const e of adjacent(S, u)) { S.stun(u, e, v('StunDuration')); S.damage(u, e, S.ap(u, v('DamageAP')), 'magic'); } });
    } },
  },
  DA_Draven19: {
    // Rounds 4-3 and 4-6 of December 23: the record and the vortex's first hit land together 0.90 to 0.97s after his Mana empties, then the vortex hits every 0.5s, six times in all.
    status: 'built', notes: [],
    cast: { time: 1.43, at: 0.65 / 1.43, run(S, u, t, v) {
      volley(S, u, 1, 0.15, m => { const e = live(S, u, t); if (!e) return; S.projectile(u, e, k => {
        const at = k.hex; S.damage(u, k, m * S.ad(u, v('BladeDamage')), 'physical');
        const spin = () => { if (!S.over) split(S, u, S.enemiesNear(u, 1, at), 0.5 * m * (S.ad(u, v('BladeRiftPerSecondAD')) + S.ap(u, v('BladeRiftPerSecondAP'))), 'physical'); };
        spin(); for (let j = 1; j < 2 * v('Duration'); j++) S.after(j / 2, spin);
      }); });
    } },
  },
  DA_Ekko19: {
    status: 'built', notes: ['Rewinding is a heal, so Wound reduces it', 'Damage a Shield takes is not rewound'],
    init(S, u, v) {
      u.rewind = []; const gap = v('RewindTickRate'), n = Math.round(v('RewindOverTime') / gap);
      S.on(u, 'taken', i => { if (i.lost > 0 && !u.dead) u.rewind.push({ each: i.lost * v('RewindPercent') / n, left: n }); });
      S.every(u, gap, () => { let x = 0; for (const r of u.rewind) { x += r.each; r.left--; } u.rewind = u.rewind.filter(r => r.left > 0); S.heal(u, u, x); });
    },
    // December 23: healed 0.1s after his Mana empties, whack at 0.2 to 0.25s, Mana back from about 0.9s.
    cast: { time: 0.9, at: 0.11, run(S, u, t, v) {
      const x = u.rewind.reduce((a, r) => a + r.each * r.left, 0); u.rewind = []; S.heal(u, u, x + S.ap(u, v('BaseHealAP')));
      later(S, u, 0.13, () => { const e = live(S, u, t); if (e) S.damage(u, e, S.ap(u, v('BaseDamageAP')), 'magic'); });
    } },
  },
  DA_Ezreal19: {
    status: 'built', notes: ['Which of his missiles Encore repeats is a guess: the blast that detonates'],
    // The first missile leaves at 0.12s, the one that detonates at 0.63, and his Mana is back at 0.93 (six casts, research 0008).
    cast: { time: 0.93, at: 0.63 / 0.93, run(S, u, t, v) {
      const wide = u.bias && u.stats.casts % 3 === 0 ? 2 : 1, more = u.bias ? 1 + v('HeartsteelStan_PercentIncreasedAbilityDamage') : 1;
      volley(S, u, 1, 0.2, m => { const e = live(S, u, t); if (!e) return; S.projectile(u, e, k => {
        const x = m * more * (S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage'))), rest = S.enemiesNear(u, wide, k.hex).filter(o => o !== k);
        S.damage(u, k, x, 'physical'); for (const o of rest) S.damage(u, o, x * v('AoEPercentDamage'), 'physical');
      }); });
    } },
  },
  DA_Galio19: {
    status: 'built', notes: [],
    // Three casts, read December 24: he lets go at 0.8, a far enemy is hit at 1.35 (3.2 hexes away), and his next attack is 1.3s late.
    cast: { noTarget: true, time: 1.3, at: 0, run(S, u, _t, v) {
      S.shield(u, u, S.ap(u, v('ShieldAP')) + v('ShieldHPPercent') * u.maxHp, v('ShieldDuration'));
      later(S, u, 0.8, () => { const e = S.enemies(u).filter(k => S.targetable(k)).sort((a, b) => b.stats.damage - a.stats.damage)[0]; if (e) S.projectile(u, e, k => { S.stun(u, k, v('StunDuration')); S.damage(u, k, S.ap(u, v('Damage')), 'magic'); }, { speed: 6 }); });
    } },
  },
  DA_KSante19: {
    // Eight casts from December 22 and 23: he reaches his target 0.38s after his Mana empties, slams between 0.75 and 1.2s and gets no Mana while his shield is up. In five of them he
    // pushed the target one hex straight back and took its hex. In three nobody changed hex, once with the hex behind clearly taken.
    // The slam only hurts his target: one large number each time (three casts, read December 24).
    status: 'partial', notes: ['If the hex behind his target is taken, nobody moves (guess)', 'Enemies within 0.9 hexes of his charge line are Stunned too (guess)', 'How long his taunt after the charge lasts (1.5s) is a guess'],
    init(S, u, v) { if (u.bias) { S.mod(u, 'armor', v('HeartsteelStan_ArmorMR')); S.mod(u, 'mr', v('HeartsteelStan_ArmorMR')); S.on(u, 'hit', e => S.damage(u, e, v('HeartsteelStan_ArmorMRPercentDamageOnAttack') * (u.s.armor + u.s.mr), 'physical', 'ability', { by: 'Heartsteel' })); } },
    cast: { at: 0, run(S, u, t, v) {
      S.shield(u, u, S.ap(u, v('APShield')), v('ShieldDuration'));
      later(S, u, 0.38, () => {
        const e = live(S, u, t); if (!e || S.dist(u, e) > 1) return; const hit = S.onLine(u, e, 2, 0.9); if (!hit.includes(e)) hit.push(e);
        for (const k of hit) S.stun(u, k, v('StunDuration'));
        const dx = X[e.hex] - X[u.hex], dy = Y[e.hex] - Y[u.hex], back = NEIGHBOURS[e.hex].find(h => Math.hypot(X[h] - X[e.hex] - dx, Y[h] - Y[e.hex] - dy) < 0.1), was = e.hex;
        if (back !== undefined && S.grid[back] === -1 && !S.ccImmune(e) && S.dash(e, back, 0.5)) S.dash(u, was, 0.1);
        later(S, u, 0.5, () => { const k = live(S, u, e); if (k) S.damage(u, k, S.ad(u, v('ADDamage')), 'physical'); for (const k of S.enemies(u)) if (S.inRange(k, u)) S.taunt(u, k, 1.5); }); // three of his taunts read: like Olaf's, it gets who can already hit him
      });
    } },
  },
  DA_Lucian19: {
    status: 'built', notes: ['He goes forward 2 hexes when no enemy is within 3 and no ally is in front of him (guess: seen only late, with his front line gone or enemies far off)'],
    cast: { time: 0.81, at: 0, run(S, u, t, v) {
      // About 18 casts, read December 24: sideways along his own row, 2 to 4 hexes, or 1.7 to 1.8 forward. From row 3 he goes back to row 4 (two of two). The dash is over by 0.07s, shots at 0.20 and 0.33s (December 22).
      const far = (h, e) => Math.hypot(X[h] - X[e.hex], Y[h] - Y[e.hex]), ok = h => S.grid[h] === -1 && far(h, t) <= S.reach(u), side = [], front = [];
      for (let h = 0; h < N; h++) { if (!ok(h)) continue; const d = DIST[u.hex][h]; if ((Y[h] - Y[u.hex]) * (u.team ? 1 : -1) >= 0 && d >= 2 && d <= 4) side.push(h); if (d === 2 && far(h, t) < far(u.hex, t) - 1.4) front.push(h); }
      const way = front.length && S.enemies(u).every(e => S.dist(u, e) > 3) && !S.allies(u).some(k => k !== u && S.dist(k, t) < S.dist(u, t)) ? front : side;
      // Away from the enemies (agrim): of the hexes he can dash to, the one with the most distance to all of them together. 43 of 48 casts.
      const away = k => S.enemies(u).reduce((sum, e) => sum + Math.hypot(X[k] - e.x, Y[k] - e.y), 0), h = way.length ? way.reduce((a, b) => (away(b) > away(a) ? b : a)) : sidestep(S, u, t); if (h >= 0) S.dash(u, h, 0.07);
      later(S, u, 0.2, () => volley(S, u, 2, 0.13, m => { const e = live(S, u, t); if (e) S.projectile(u, e, k => S.damage(u, k, m * (S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage'))), 'physical')); }));
    } },
  },
  DA_Lulu19: {
    status: 'built', notes: ['Whimsy goes to the ally who has dealt the most damage. It fits all 10 casts read, but so does the damage dealer with the most items', 'Wild Growth goes to the Tank with the most items. It fits all 6 casts read, but other rules might too. It is not the ally with the lowest share of Health'], // own casts, vod-fights/own_casts_2026-12-24.md
    cast: { noTarget: true, time: 0.77, at: 0.45 / 0.77, run(S, u, _t, v) { // fourth recording: it lands at 0.45, Mana is back at 0.77
      const allies = S.allies(u).filter(a => a !== u); if (!allies.length) allies.push(u);
      if (u.stats.casts % 2) {
        const a = allies.sort((x, y) => y.stats.damage - x.stats.damage)[0], until = S.time + v('WhimsyDuration'), dmg = S.ap(u, v('WhimsyMagicDamageBonus'));
        S.decaying(a, 'as', v('WhimsyASFlat') + S.ap(u, v('WhimsyAS_AP')), v('WhimsyDuration')); S.on(a, 'hit', (e, k) => { if (S.time <= until) S.damage(a, e, dmg * (k?.share ?? 1), 'magic', 'ability', { by: 'Whimsy' }); });
      } else {
        const tank = k => k.role.includes('Tank'), a = allies.sort((x, y) => tank(y) - tank(x) || y.itemCount - x.itemCount || y.maxHp - x.maxHp)[0], gap = v('WildGrowthTickInterval'); S.mod(a, 'flatHp', S.ap(u, v('WildGrowthHealth')), v('WildGrowthDuration'));
        S.every(a, gap, () => { for (const e of S.enemiesNear(a, 1)) S.damage(u, e, S.ap(u, v('WildGrowthPerTickDamage')), 'magic'); }, Math.round(v('WildGrowthDuration') / gap));
      }
    } },
  },
  DA_Lux19: {
    status: 'built', notes: ['The second beam goes to the enemy nearest her target'],
    cast: { time: 1.34, at: 0.9 / 1.34, run(S, u, t, v) { // Mana is back at 1.33 (16 casts, cast_gaps.csv)
      const other = S.nearest(t, S.enemies(u).filter(e => e !== t && S.targetable(e)), v('NumSecondaryTargets')), hit = (e, x) => { S.damage(u, e, S.ap(u, x), 'magic'); if (e.dead) S.gainMana(u, v('ManaRefundOnKill'), { grant: true }); };
      if (!t.dead) hit(t, v('PrimaryDamageAP')); for (const o of other) if (!o.dead) hit(o, v('SecondaryDamageAP')); // both beams hit together at about 0.9s (December 23)
    } },
  },
  DA_Malzahar19: {
    status: 'built', notes: [], // Composer, his own trait, is in traits.js
    cast: { time: 2.22, at: 0.12 / 2.22, run(S, u, t, v) { // Mana is back at 2.23 (8 casts, cast_gaps.csv)
      const gap = v('PrimaryTickRate'), sec = v('DamageOverSecondsDONTCHANGE'), n = Math.round(sec / gap);
      for (let k = 1; k <= n; k++) later(S, u, k * gap, () => {
        const e = live(S, u, t); if (!e) return; S.damage(u, e, S.ap(u, v('DamageAP')) / n, 'magic');
        if (k % Math.round(n / 4) === 0) for (const o of S.enemiesNear(u, v('AOEHexRange'), e.hex)) { S.applyDebuff(u, o, 'shred', v('ShredPercent') / 100, v('ShredDuration')); S.damage(u, o, S.ap(u, v('SecondaryDamageAP')), 'magic'); }
      });
    } },
  },
  DA_Qiyana19: {
    status: 'built', notes: ['Her ring color when she casts is random', 'The width of her wave, 2 hexes, is by eye'],
    // The wave starts at her target, is about 2 hexes wide and hits the target at 0.2 and the ones behind up to 0.5 (four casts, read December 24).
    cast: { time: 0.84, lock: 0.63, at: 0.2 / 0.84, run(S, u, t, v) { // her Mana is back at 0.63, and she stands until 0.84 before she swings (9 casts, research 0002)
      const pick = () => ['red', 'green', 'blue'][(S.rand() * 3) | 0], ring = pick(), x = S.ad(u, v('DamageAD')) + S.ap(u, v('DamageAP')), m = ring === 'red' ? 1 + v('RedBonusDamagePercent') : 1;
      const far = e => Math.hypot(e.x - u.x, e.y - u.y), ahead = e => ((e.x - u.x) * (t.x - u.x) + (e.y - u.y) * (t.y - u.y)) / (far(t) || 1), hit = (e, y) => { if (e.dead) return; const dealt = S.damage(u, e, y, 'physical'); if (ring === 'green') S.heal(u, u, dealt * v('GreenHealPercent')); };
      const line = S.onLine(u, t, far(t) + v('WaveNumHexesBehindTarget'), 1).filter(e => e !== t && ahead(e) > far(t) - 0.25); hit(t, x * m);
      for (const e of line) later(S, u, Math.max(0, ahead(e) - far(t)) / 6, () => hit(e, x * m * v('SecondaryDamagePercent'))); if (ring === 'blue') S.gainMana(u, v('BlueManaRefund'), { grant: true });
    } },
  },
  DA_Samira19: {
    status: 'built', notes: ['Her bullets are 0.1s apart (guess)'],
    init(S, u, v) { S.on(u, 'dealt', i => { if (i.crit) S.captivate(u, i.tgt, v('CaptivateDuration')); }); },
    cast: { time: 1.1, at: 0.1, run(S, u, t, v) { volley(S, u, v('NumBullets'), 0.1, m => { const e = live(S, u, t); if (e) S.projectile(u, e, k => S.damage(u, k, m * (S.ad(u, v('DamageAD')) + S.ap(u, v('DamageAP'))), 'physical')); }); } },
  },
  DA_Senna19: {
    status: 'built', notes: [],
    init(S, u, v) { u.marks = new Map(); u.detonated = () => S.mod(u, 'amp', v('BonusDA')); S.onTeam(u.team, 'enemyDeath', (e, src) => { if (src === u && !u.dead && u.marks.get(e) > S.time) { u.marks.delete(e); u.detonated(); } }); },
    cast: { time: 1, run(S, u, t, v) {
      S.projectile(u, t, k => {
        if (k.dead) return; const marked = u.marks.get(k) > S.time, x = S.ad(u, v('SpellAD')) + S.ap(u, v('SpellAP'));
        if (marked) { u.marks.delete(k); u.detonated(); } else u.marks.set(k, S.time + v('Duration'));
        S.damage(u, k, x * (marked ? v('MarkerPercentOfSpellAD') : 1), 'physical');
      });
    } },
  },
  DA_Tibbers19: {
    // agrim is checking whether becoming enraged drops aggro. Until then it doesn't.
    status: 'built', notes: ['Becoming enraged does not make enemies drop him (guess, agrim is checking)'],
    init(S, u, v) {
      const rage = () => { if (u.enraged || u.dead) return; u.enraged = true; S.mod(u, 'flatHp', v('EnrageHealth')); S.mod(u, 'ad', v('EnrageAD')); freshAttackSpeed(S, u, v('EnrageAS'), v('DecayOverSeconds')); S.ev('form', { v: u.i, name: 'Enraged' }); };
      S.on(u, 'taken', () => { if (u.hp > 0 && S.frac(u) <= v('EnrageThreshold')) rage(); });
      S.onTeam(u.team, 'allyDeath', a => { if (a.name === 'Annie' && !S.units.some(k => k !== a && k.team === u.team && k.name === 'Annie' && (k.star > a.star || (k.star === a.star && !k.dead)))) rage(); });
    },
    cast: { noTarget: true, run(S, u, _t, v) { S.shield(u, u, S.ap(u, v('ShieldAP')), v('ShieldDuration')); if (u.enraged) freshAttackSpeed(S, u, v('EnrageAS'), v('DecayOverSeconds')); } },
  },
  DA_Tristana19: {
    status: 'built', notes: ['The nearest enemy gets the final blast, together with the second (guess)'],
    cast: { time: 1.98, at: 0.73 / 1.98, run(S, u, _t, v) { // fourth recording: the first bomb goes off at 0.73, the others at about 1.1, Mana is back at 2.1 and her next attack leaves at 2.33 (cast_gaps.csv)
      const l = S.nearest(u, S.enemies(u).filter(e => S.targetable(e)), 3).reverse();
      const go = k => S.damage(u, l[k], (k === l.length - 1 ? v('FinalShotPercentOfNormalShot') : 1) * (S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage'))), 'physical');
      l.forEach((_, k) => (k ? later(S, u, 0.37, () => go(k)) : go(k)));
    } },
  },
};
