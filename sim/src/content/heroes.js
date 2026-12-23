// Hero augments: the team's strongest copy of one champion becomes a different version of it, by augment id.
// Numbers: MetaTFT 19.2 snapshot (game-data/snapshots/metatft), `extraAbilities`. They are not in patches/, so check them when the patch changes.
import { X, Y, NEIGHBOURS } from '../hex.js';
import { later, live } from './kit.js';

/** The free hex beside an ally that is closest to the enemies, or the nearest free one. */
function diveHex(S, u, ally) {
  const foe = S.nearest(ally, S.enemies(u))[0], free = NEIGHBOURS[ally.hex].filter(h => S.grid[h] === -1 || h === u.hex);
  if (!foe || !free.length) return S.freeHexNear(ally.hex); const d = h => Math.hypot(X[h] - foe.x, Y[h] - foe.y);
  return free.reduce((a, b) => (d(b) < d(a) ? b : a));
}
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
};
/** The unit a hero augment changes: most stars, then most items, then the first. */
export const strongest = (units, id) => units.filter(u => u.id === id).sort((a, b) => b.star - a.star || b.items - a.items)[0];
