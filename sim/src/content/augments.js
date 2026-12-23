// Augments that change a fight, by id. Each one is called once per team before the fight starts.
// f(S, { units, v, opt, stored, active, foes, spotlit, a }): the team, v('Key') from the patch file, the side's options, its number from
// options.stored, the active traits of both sides, the hexes a Manager spotlight lights, and the augment itself.
// Augments that change nothing in a fight are listed in augments_none.js. augments_more.js has the ones only built from their texts.
import { N, row, DIST, fromSeat } from '../hex.js';
import { MORE } from './augments_more.js';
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
const duet = (dura, amp) => (S, { units }) => { S.onTeam(units[0].team, 'start', () => { const l = S.units.filter(u => u.team === units[0].team), near = u => l.filter(k => k !== u && DIST[k.startHex][u.startHex] === 1); for (const u of l) { const n = near(u); if (n.length === 1 && near(n[0]).length === 1) { S.durability(u, dura); S.mod(u, 'amp', amp); } } }); };
// One count per ally, however many traits they share. Every trait counts, active or not (guess).
const verticality = (S, { units, v }) => {
  for (const u of units) { const n = units.filter(k => k !== u && [...k.traits].some(t => u.traits.has(t))).length; for (const s of ['ad', 'ap']) S.mod(u, s, n * v('ADAP')); for (const s of ['armor', 'mr']) S.mod(u, s, n * v('Resists')); }
};
const holds = (u, item) => u.items.some(i => i.replace(/^Radiant /, '') === item);
/** Which ally gets the orb is a guess: the nearest one to the body that is missing Health. */
const healingOrbs = amount => (S, { units, v }) => S.onTeam(units[0].team, 'enemyDeath', e => { const a = S.nearest(e, S.within(e.hex, v('HexRange'), units[0].team).filter(k => k.hp < k.maxHp))[0]; if (a) S.heal(null, a, v(amount)); });
/** Training Dummies, and The Tower. Source: game-data/data/other_units.json. They can't move or attack, and their team hasn't lost while one stands (guess). */
export const DUMMY = { name: 'Training Dummy', role: 'Summon', hp: 650, ad: 50, attackSpeed: 0.4, armor: 30, mr: 30, range: 1, canAttack: false, summoned: true };
export const TOWER = { ...DUMMY, name: 'The Tower', hp: 600 };
export const AUGMENTS = {
  ...MORE,
  DA_ArcaneViktory(S, { units, v }) { const team = units[0].team, go = () => { if (!S.over) for (const e of S.units) if (e.team !== team && !e.dead) S.stun(null, e, v('StunDuration')); }; S.after(v('InitialStunDelayInSeconds'), go); S.after(v('RepeatStunDelayInSeconds'), go); },
  DA_PlotArmor(S, { units, v }) { for (const u of units) { const a = v('ArmorInstant'), b = v('ThresholdArmorBoostCombined'); let low = false; for (const k of ['armor', 'mr']) S.mod(u, k, a); S.on(u, 'taken', () => { if (low || u.hp <= 0 || S.frac(u) >= v('HealthDropThreshold')) return; low = true; for (const k of ['armor', 'mr']) S.mod(u, k, b - a); }); } },
  DA_GiantAndMighty(S, { units, v }) { for (const u of units) { S.mod(u, 'flatHp', v('FlatHealth')); S.mod(u, 'pctHp', v('HealthMultiplier') - 1); } }, // their bigger size is left out
  DA_ItsMeBaby(S, { units, v }) { const u = units.find(k => k.startHex === fromSeat(k.team, 4, 7)); if (u) { S.mod(u, 'amp', v('DamageAmpPercent')); S.mod(u, 'as', v('AttackSpeed') - 1); } },
  // The data lists other numbers for these, so theirs are from their texts. Summons count as allies (guess).
  DA_DangerousDuet: duet(0.03, 0.05),
  DA_DangerousDuetII: duet(0.05, 0.08),
  DA_DangerousDuetIII: duet(0.08, 0.14),
  // Damage is sent over before resistances, so the dummy's own count (guess).
  DA_Omelas(S, { units, v }) { const d = units.find(u => u.name === 'Training Dummy'); if (!d) return; S.durability(d, 1 - v('IncomingDamageMultiplier')); for (const u of units) if (u !== d) u.redirect = d; },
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
  DA_IonicSpark19_LightUpTheSky(S, { units, v }) {
    const team = units[0].team, gap = v('IntervalSeconds'), n = v('TargetCount'), p = v('DamagePercentBase') + v('DamagePercentPerChampion') * new Set(units.filter(u => u.traits.has('Ionic Spark')).map(u => u.name)).size;
    const go = () => { if (S.over) return; for (const e of S.units.filter(k => k.team !== team && !k.dead).sort((x, y) => y.hp - x.hp).slice(0, n)) S.damage(null, e, p * e.maxHp, 'magic', 'augment', { by: 'Light up the Sky' }); S.after(gap, go); }; S.after(gap, go);
  },
  DA_HealingOrbsI: healingOrbs('HealthFromHealingOrbSilver'),
  DA_HealingOrbsII: healingOrbs('HealthFromHealingOrbGold'),
  DA_JeweledLotus_II(S, { units, v }) { for (const u of units) { S.mod(u, 'crit', v('CritChance_II') / 100); S.mod(u, 'critDmg', v('CritDamage_II') / 100); S.mod(u, 'precision', 1); } },
  DA_SoloPlate(S, { units, v }) { for (const u of units) if (holds(u, 'Gargoyle Stoneplate') && units.filter(k => rowOf(k) === rowOf(u)).length === 1) S.mod(u, 'pctHp', v('MaxHealthPercent') - 1); }, // counted once per holder (guess)
  // The holder is healed too (guess).
  DA_SpiritOfRedemption(S, { units, v }) { for (const u of units) if (holds(u, 'Spirit Visage')) S.every(u, v('TimeIntervalSeconds'), () => { for (const a of S.within(u.hex, v('HexRange'), u.team)) S.heal(u, a, v('PercentMissingHealth') * (a.maxHp - a.hp)); }); },
  DA_TwinGuardians(S, { units, v }) { const l = units.filter(u => rowOf(u) === 1); if (l.length === v('NumMultiples')) for (const u of l) { S.mod(u, 'flatHp', v('BonusHealth')); S.mod(u, 'armor', v('ArmorInstant')); S.mod(u, 'mr', v('MagicResistInstant')); } },
  DA_FindYourCenter(S, { units, v }) { const u = units.find(k => k.startHex === fromSeat(k.team, 1, 4)); if (u) { S.mod(u, 'amp', v('DamageAmpPercent')); S.mod(u, 'pctHp', v('MaxHealthMultiplier') - 1); } },
  // Counts every item on the team, components included.
  DA_SweetTreats(S, { units, v }) { const n = units.reduce((k, u) => k + u.items.length, 0); for (const u of units) S.mod(u, 'flatHp', v('BonusHealth') * n); },
  DA_CyberneticImplants_Gold(S, { units, v }) { for (const u of units) if (u.items.length) { S.mod(u, 'flatHp', v('HPfromGold')); S.mod(u, 'ad', v('ADFromGold')); } },
  // Only belts that aren't built into anything (guess), and the same for Wand Overflow's rods.
  DA_BeltOverflow(S, { units, v }) { for (const u of units) S.mod(u, 'flatHp', v('BonusHealthPerBelt') * u.items.filter(i => i === "Giant's Belt").length); },
  DA_SwordOverflow(S, { units, v }) { for (const u of units) S.mod(u, 'as', v('AttackSpeedPerSword') * u.items.filter(i => i === 'B.F. Sword').length); },
  DA_VerticalityI: verticality,
  DA_VerticalityII: verticality,
  DA_VerticalityIII: verticality,
  DA_WandOverflow(S, { units, v }) { for (const u of units) S.mod(u, 'as', v('AttackSpeedPerRod') * u.items.filter(i => i === 'Needlessly Large Rod').length); },
  // options.fanGifts: how many gifts the fans have given so far.
  DA_IonicSpark19_ForeverBurningBrighter(S, { units, v, opt }) { const k = (v('BaseBonusPercent') + v('BonusPercentPerStep') * Math.floor((opt.fanGifts ?? 0) / v('GiftsPerStep'))) / 100; for (const u of units) if (u.traits.has('Ionic Spark')) { S.mod(u, 'ad', k); S.mod(u, 'ap', k); } },
  // Every emblem is built from a Spatula or a Frying Pan. Tactician's items aren't counted.
  DA_URF(S, { units, v }) { for (const u of units) { const n = u.items.filter(i => / Emblem$/.test(i)).length; S.mod(u, 'as', n * v('AS')); S.mod(u, 'manaRegen', n * v('ManaRegen')); } },
};
