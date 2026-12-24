// Hero augments: the team's strongest copy of one champion becomes a different version of it, by augment id.
// Numbers: MetaTFT 19.2 snapshot (game-data/snapshots/metatft), `extraAbilities`. They are not in patches/, so check them when the patch changes.
import { X, Y, NEIGHBOURS, WITHIN } from '../hex.js';
import { empower, later, live, stacks } from './kit.js';

/** The free hex beside an ally that is closest to the enemies, or the nearest free one. */
function diveHex(S, u, ally) {
  const foe = S.nearest(ally, S.enemies(u))[0], free = NEIGHBOURS[ally.hex].filter(h => S.grid[h] === -1 || h === u.hex);
  if (!foe || !free.length) return S.freeHexNear(ally.hex); const d = h => Math.hypot(X[h] - foe.x, Y[h] - foe.y);
  return free.reduce((a, b) => (d(b) < d(a) ? b : a));
}
/** 1-star Health and Attack Damage grow by 1.8 and 1.5 with each star, as in the data for the others. */
const grow = (hp, ad) => ({ hp: [hp, hp * 1.8, hp * 3.24], ad: [ad, ad * 1.5, ad * 2.25], crit_chance: 0.25, crit_damage: 1.4 });
const UNSEEN = 'No recorded game has this one, so how long the cast takes is a guess';
export const HEROES = {
  DA_Renekton19_HeroAugment: {
    champion: 'DA_Renekton19', role: 'Attack Fighter',
    stats: { hp: [950, 1710, 3078], ad: [60, 90, 135], attack_speed: 0.75, armor: 40, mr: 40, range: 1, starting_mana: 40, max_mana: 40, crit_chance: 0.25, crit_damage: 1.4 },
    values: { ADPerSecond: [[1, 0.09]], HealthThreshold: [[1, 0.6]], ShieldDuration: [[1, 6]], AOEHexRange: [[1, 3]], NumSmacks: [[1, 6]], NumSmacksPerSimAuto: [[1, 3]], ShieldAP: [[1, 200], [2, 300], [3, 600]], SplashDamageAD: [[1, 120], [2, 180], [3, 270]], SmackDamageAD: [[1, 50], [2, 75], [3, 130]] },
    ability: { name: 'Lifeguard on Duty', text: '' },
    status: 'partial', notes: ['Lifeguard on Duty: he can be hit while sunbathing, dives for himself too, and lands beside the ally he saves (all guesses)', 'Lifeguard on Duty: his six smacks take the time of two attacks (from the game data)'],
    init(S, u, v) {
      const attacks = u.canAttack; u.sunbathing = true; u.canAttack = false;
      S.every(u, 1, () => { if (u.sunbathing) S.mod(u, 'ad', v('ADPerSecond')); });
      const dive = ally => {
        u.sunbathing = false; u.canAttack = attacks; u.target = null; u.opening = false; S.shield(u, ally, S.ap(u, v('ShieldAP')), v('ShieldDuration'));
        if (ally !== u) S.dash(u, diveHex(S, u, ally), 0.3);
        later(S, u, 0.3, () => { for (const e of S.enemiesNear(u, v('AOEHexRange'))) S.damage(u, e, S.ad(u, v('SplashDamageAD')), 'physical'); });
      };
      S.onTeam(u.team, 'taken', i => { if (u.sunbathing && !u.dead && i.tgt.hp > 0 && S.frac(i.tgt) < v('HealthThreshold')) dive(i.tgt); });
    },
    cast: { time: 0.1, at: 0, ready: (S, u) => !u.sunbathing, run(S, u, t, v) {
      const n = v('NumSmacks'), gap = 1 / (S.attackSpeed(u) * v('NumSmacksPerSimAuto')); S.keepCasting(u, n * gap);
      for (let k = 0; k < n; k++) later(S, u, (k + 0.5) * gap, () => { if (u.stunUntil > S.time) return; const e = live(S, u, t); if (e && S.inRange(u, e)) S.damage(u, e, S.ad(u, v('SmackDamageAD')), 'physical'); });
    } },
  },
  DA_Olaf19_HeroAugment: {
    champion: 'DA_Olaf19', role: 'Attack Marksman', stats: { ...grow(500, 45), attack_speed: 0.75, armor: 25, mr: 25, range: 4, starting_mana: 0, max_mana: 50 },
    values: { NumAttacks: [[1, 3]], ExtraAttacksPerCast: [[1, 1]], ADDamage: [[1, 165], [2, 250], [3, 400]], APDamage: [[1, 15], [2, 20], [3, 30]] },
    ability: { name: 'Axe Crescendo', text: '' }, status: 'partial', notes: [`Axe Crescendo: ${UNSEEN} (none). He no longer revives`],
    cast: { noTarget: true, time: 0, at: 0, run(S, u, _t, v) {
      const n = v('NumAttacks') + v('ExtraAttacksPerCast') * (u.crescendo ?? 0); u.crescendo = (u.crescendo ?? 0) + 1;
      empower(S, u, n, 0, e => { S.damage(u, e, S.ad(u, v('ADDamage')) + S.ap(u, v('APDamage')), 'physical'); });
    } },
  },
  DA_Elise19_HeroAugment: {
    champion: 'DA_Elise19', role: 'Magic Assassin', stats: { ...grow(700, 40), attack_speed: 0.7, armor: 40, mr: 40, range: 1, starting_mana: 0, max_mana: 30 },
    values: { TankDamageMultiplier: [[1, 1.4]], FirstBiteDamage: [[1, 250], [2, 375], [3, 600]], BiteDamageFalloff: [[1, 0.7]], HexRange: [[1, 4]] },
    ability: { name: 'Bite Marks', text: '' }, status: 'partial', notes: [`Bite Marks: ${UNSEEN}, and so is the 0.5s she hangs above the board. Each bite in a row deals 70% of the one before (guess)`],
    cast: { time: 0.5, run(S, u, t, v) {
      const bite = (e, share) => {
        S.damage(u, e, share * S.ap(u, v('FirstBiteDamage')) * (e.role === 'Tank' ? v('TankDamageMultiplier') : 1), 'magic'); if (!e.dead || S.over) return;
        S.untargetable(u, 0.5); S.keepCasting(u, 1);
        later(S, u, 0.5, () => { const next = S.enemiesNear(u, v('HexRange')).filter(k => S.targetable(k)).sort((a, b) => a.hp - b.hp)[0]; if (!next) return;
          const h = S.freeHexBeside(u, next); if (h >= 0) S.dash(u, h, 0.1); u.target = u.prevTarget = next; bite(next, share * v('BiteDamageFalloff')); });
      };
      bite(t, 1);
    } },
  },
  DA_Lillia19_HeroAugment: {
    champion: 'DA_Lillia19', role: 'Magic Fighter', stats: { ...grow(700, 20), attack_speed: 0.7, armor: 40, mr: 40, range: 1, starting_mana: 0, max_mana: 30 },
    values: { Duration: [[1, 16]], Damage: [[1, 215], [2, 325], [3, 500]], Omnivamp: [[1, 0.18]], TickRate: [[1, 0.25]], MaxHopDistance: [[1, 3]], AoEHexRange: [[1, 1]], InitialDamage: [[1, 20], [2, 30], [3, 45]] },
    ability: { name: "Dancin' n' Prancin'", text: '' }, status: 'partial', notes: [`Dancin' n' Prancin': ${UNSEEN}. She lands where the least dusted enemy is, and next to as many enemies as she can (guess)`],
    init(S, u, v) { S.mod(u, 'omnivamp', v('Omnivamp')); u.dust = new Map(); },
    cast: { time: 0.7, at: 0.5, run(S, u, _t, v) {
      const r = v('AoEHexRange'), dust = e => u.dust.get(e) ?? 0; let best = null;
      for (const h of WITHIN[u.hex][v('MaxHopDistance')]) if (S.grid[h] === -1 || h === u.hex) { const l = S.enemiesNear(u, r, h); if (!l.length) continue; const k = [Math.min(...l.map(dust)), -l.length, S.rand(), h]; if (!best || k[0] < best[0] || (k[0] === best[0] && (k[1] < best[1] || (k[1] === best[1] && k[2] < best[2])))) best = k; }
      if (!best) return; if (best[3] !== u.hex) { S.dash(u, best[3], 0.2); u.target = null; }
      const n = Math.round(v('Duration') / v('TickRate'));
      for (const e of S.enemiesNear(u, r)) {
        u.dust.set(e, dust(e) + 1); S.damage(u, e, S.ap(u, v('InitialDamage')), 'magic');
        S.every(e, v('TickRate'), k => { S.damage(u, e, S.ap(u, v('Damage')) / n, 'magic', 'ability', { overTime: true }); if (k === n) u.dust.set(e, dust(e) - 1); }, n);
      }
    } },
  },
  DA_Kennen19_HeroAugment: {
    champion: 'DA_Kennen19', role: 'Magic Assassin', stats: { ...grow(550, 30), attack_speed: 0.7, armor: 40, mr: 40, range: 1, starting_mana: 0, max_mana: 30 },
    values: { LightningDamage: [[1, 90], [2, 135], [3, 215]], DashDamage: [[1, 25], [2, 35], [3, 60]], TrueDamageMultiplier: [[1, 2]], HexDistance: [[1, 3]] },
    ability: { name: "He's Electric", text: '' }, status: 'partial', notes: [`He's Electric: ${UNSEEN}, and so is the storm's width (1 hex either side of his path). His kills in earlier rounds only count if the fight gives them (options.stacks: { Kennen: 12 })`],
    init(S, u) { u.zaps = stacks(S, u); S.on(u, 'kill', () => u.zaps++); },
    cast: { time: 0.6, at: 0.3, run(S, u, t, v) {
      const far = S.farthest(u, S.enemiesNear(u, v('HexDistance')).filter(e => S.targetable(e))) ?? t, hit = new Set([far, ...S.onLine(u, far, Math.hypot(far.x - u.x, far.y - u.y), 1), ...S.enemiesNear(u, 1)]);
      const h = S.freeHexBeside(u, far); if (S.dist(u, far) > 1 && h >= 0) S.dash(u, h, 0.25); if (S.dist(u, far) <= 1) u.target = u.prevTarget = far;
      for (const e of S.enemiesNear(u, 1)) hit.add(e); for (const e of hit) S.damage(u, e, S.ap(u, v('DashDamage')), 'magic');
      later(S, u, 0.25, () => { for (const e of hit) if (!e.dead) { const extra = v('TrueDamageMultiplier') * u.zaps; S.damage(u, e, S.ap(u, v('LightningDamage')), 'magic'); if (extra > 0) S.damage(u, e, extra, 'true'); } });
    } },
  },
  DA_Sett19_HeroAugment: {
    champion: 'DA_Sett19', role: 'Attack Fighter', stats: { ...grow(700, 50), attack_speed: 0.6, armor: 40, mr: 40, range: 1, starting_mana: 0, max_mana: 35 },
    values: { PunchDamageAP: [[1, 50], [2, 75], [3, 115]], PunchDamageAD: [[1, 305], [2, 460], [3, 735]], ExecuteThreshold: [[1, 0.14]], KnockbackDamage: [[1, 100], [2, 150], [3, 240]], BiasAD: [[1, 0.45]] },
    ability: { name: 'Punch Line', text: '' }, status: 'partial', notes: [`Punch Line: ${UNSEEN}. An enemy the punch kills outright flies away too, to the edge of the board (guess)`],
    init(S, u, v) { if (!u.bias) return; let on = false; S.on(u, 'start', () => S.every(u, 0.1, () => { const k = u.target?.role === 'Tank'; if (k !== on) { on = k; S.mod(u, 'ad', (k ? 1 : -1) * v('BiasAD')); } })); },
    cast: { time: 0.7, run(S, u, t, v) {
      const line = S.onLine(u, t).filter(e => e !== t && S.dist(u, e) > S.dist(u, t)), weak = e => e.dead || S.frac(e) < v('ExecuteThreshold');
      S.damage(u, t, S.ad(u, v('PunchDamageAD')) + S.ap(u, v('PunchDamageAP')), 'physical');
      for (const [k, flying] of [t, ...line].entries()) { // whoever flies hits everyone behind them, who may fly in turn
        if (!weak(flying)) continue; S.execute(u, flying); if (S.over) return;
        for (const e of line.slice(k)) if (!e.dead) S.damage(u, e, S.ad(u, v('KnockbackDamage')), 'physical');
      }
    } },
  },
  DA_Annie19_HeroAugment: {
    champion: 'DA_Annie19', role: 'Magic Caster', stats: { ...grow(900, 30), attack_speed: 0.7, armor: 45, mr: 45, range: 8, starting_mana: 0, max_mana: 30 },
    values: { DamageAP: [[1, 60], [2, 90], [3, 145]], APPerSecond: [[1, 0.04]], NumEnemies: [[1, 2]], TargetDamageAP: [[1, 190], [2, 285], [3, 475]], SearchHexRange: [[1, 2]] },
    ability: { name: "Tibbers! I Can't See the Stage", text: '' }, status: 'partial', notes: [`Tibbers! I Can't See the Stage: ${UNSEEN}. Enemies can't target her while she rides, and she leaps to the free hex within 3 that is farthest from them (guesses)`],
    init(S, u, v) {
      S.on(u, 'start', () => {
        const bear = S.units.filter(k => k.team === u.team && k.name === 'Tibbers').sort((a, b) => b.star - a.star || b.itemCount - a.itemCount)[0]; if (!bear) return;
        const sit = () => { u.hex = bear.hex; u.x = bear.x; u.y = bear.y; };
        S.grid[u.hex] = -1; u.riding = true; u.untargetableUntil = u.invulnerableUntil = Infinity; S.mod(u, 'range', 20); sit(); // she reaches everyone from his back, so she never walks
        S.every(u, 1, () => { if (u.riding) S.mod(u, 'ap', v('APPerSecond')); }); const follow = () => { if (u.riding && !S.over) { sit(); S.after(S.dt, follow); } }; follow();
        S.on(bear, 'death', () => {
          if (!u.riding) return; u.riding = false; u.untargetableUntil = u.invulnerableUntil = S.time; S.mod(u, 'range', -20); u.target = null;
          const foes = S.enemies(u), away = h => Math.min(...foes.map(e => Math.hypot(X[h] - e.x, Y[h] - e.y))), free = WITHIN[bear.hex][3].filter(h => S.grid[h] === -1);
          S.dash(u, foes.length && free.length ? free.reduce((a, b) => (away(b) > away(a) ? b : a)) : S.freeHexNear(bear.hex), 0.3);
        });
      });
    },
    cast: { time: 0.5, run(S, u, t, v) { const l = S.nearest(t, S.enemiesNear(u, v('SearchHexRange'), t.hex).filter(e => e !== t), v('NumEnemies')); S.damage(u, t, S.ap(u, v('TargetDamageAP')), 'magic'); for (const e of l) S.damage(u, e, S.ap(u, v('DamageAP')), 'magic'); } },
  },
};
/** The unit a hero augment changes: most stars, then most items, then the first. */
export const strongest = (units, id) => units.filter(u => u.id === id).sort((a, b) => b.star - a.star || b.items - a.items)[0];
