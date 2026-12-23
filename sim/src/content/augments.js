// Augments that change a fight, by id. Each one is called once per team before the fight starts.
// Only the ones listed here do anything. A fight's other augments are reported as ignored.
import { N, row } from '../hex.js';
const rowOf = u => 4 - row(u.team ? N - 1 - u.hex : u.hex); // 1 is the front
const omnivampShield = (omnivamp, cap) => (S, { units, v }) => {
  for (const u of units) {
    S.mod(u, 'omnivamp', v(omnivamp)); let s = null;
    S.on(u, 'overheal', x => { // the shield doesn't run out, and healing tops it up again after it takes damage (rounds 4-1 and 4-5 of December 23)
      if (!s || !u.shields.includes(s)) u.shields.push(s = { value: 0, until: Infinity, own: false });
      const add = Math.min(x, v(cap) - s.value); if (add <= 0) return;
      s.value += add; u.stats.shielded += add; S.fire(u, 'healed', add);
    });
  }
};
/** Back row: from `share` of full Health, with extra Damage Amp. */
const glassCannon = (amp, share) => (S, { units, v }) => { for (const u of units) if (rowOf(u) === 4) { S.mod(u, 'amp', v(amp)); S.on(u, 'start', () => { u.hp = v(share) * u.maxHp; }); } };
const drop = (S, { units, v }) => S.after(v('Delay'), () => {
  if (S.over || !units.length) return; for (const u of units) if (!u.dead) S.heal(null, u, v('HealPercent') * u.maxHp);
  for (const e of S.units.filter(k => k.team !== units[0].team)) if (!e.dead) S.damage(null, e, v('DamagePercent') * e.maxHp, 'true', 'augment', { by: 'The Drop' });
});
export const AUGMENTS = {
  DA_GlassCannon_Silver: glassCannon('DamageAmp', 'StartingHP'),
  DA_GlassCannon_Gold: glassCannon('DamageAmp_Gold', 'StartingHP_Gold'),
  DA_TheDrop: drop,
  DA_TheDropGold: drop,
  // The first gain is assumed to come right at 8s.
  DA_BaronsLair(S, { units, v }) { const go = () => { if (S.over) return; for (const u of units) if (!u.dead) { S.mod(u, 'ad', v('Stats')); S.mod(u, 'ap', v('Stats')); } S.after(v('IntervalSeconds'), go); }; S.after(v('StartSeconds'), go); },
  DA_Flexible(S, { units, v }) { const n = units.reduce((k, u) => k + u.items.filter(i => / Emblem$/.test(i)).length, 0); for (const u of units) S.mod(u, 'flatHp', v('Health') * n); },
  DA_GildedSteel(S, { units, v }) { if (units.some(u => u.cost === 5)) for (const u of units) if (u.cost <= 4) S.durability(u, v('Durability')); },
  // options.bling: the Bling the player has collected. Whole steps only (guess).
  DA_TrueDamage19_PainIntoPassion(S, { units, v, opt }) { if ((opt.trueDamageSide ?? 'A') !== 'A') return; const k = Math.floor((opt.bling ?? 0) / v('BlingPerStep')); for (const u of units) if (u.traits.has('True Damage')) { S.mod(u, 'as', k * v('AttackSpeedPerStep') / 100); S.mod(u, 'flatHp', k * v('HealthPerStep')); } },
  DA_CelestialBlessingI: omnivampShield('OmnivampI', 'ShieldMaxI'),
  DA_CelestialBlessingII: omnivampShield('OmnivampII', 'ShieldMaxII'),
  DA_CelestialBlessingIII: omnivampShield('OmnivampIII', 'ShieldMaxIII'),
};
