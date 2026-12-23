// Item effects, by the plain item's id. The radiant version runs the same code with its own numbers.
// Flat stats (Health, AD and so on) come from the item's stat line and need nothing here.
// f(S, u, v): v('Key') reads the patch file, and v('A', 'B') takes whichever name exists.
// Some values are stored as 30 and some as 0.3, so pct() accepts both.
const pct = x => (x > 1 ? x / 100 : x), over1 = x => x - 1;
const below = (S, u, at, fn) => { let done = false; S.on(u, 'taken', () => { if (!done && !u.dead && u.hp > 0 && S.frac(u) <= at) { done = true; fn(); } }); };
const direct = i => i.kind === 'attack' || i.kind === 'ability';

export const ITEMS = {
  DA_AdaptiveHelm(S, u, v) {
    S.mod(u, 'manaMult', v('ManaMultiplierFromAllSources'));
    if (u.role === 'Tank' || u.role === 'Fighter') { S.mod(u, 'armor', v('ArmorForTanksandFighters', 'ArmorForTanksAndFighters')); S.mod(u, 'mr', v('MRForTanksandFighters', 'MRForTanksAndFighters')); }
    else { S.mod(u, 'ad', v('ADForOthers')); S.mod(u, 'ap', v('APForOthers')); }
  },
  DA_ArchangelsStaff(S, u, v) { const k = pct(v('APStack')); S.every(u, v('Period'), () => S.mod(u, 'ap', k)); },
  DA_Bloodthirster(S, u, v) { below(S, u, v('ThresholdMaxHealthRatio'), () => { S.shield(u, u, v('ShieldMaxHealthRatio') * u.maxHp, v('Duration')); S.mod(u, 'omnivamp', v('AdditionalOmnivamp')); }); },
  DA_BlueBuff(S, u, v) { if (u.usesMana) u.mana += v('StartingMana'); },
  DA_BrambleVest(S, u, v) {
    S.mod(u, 'pctHp', over1(v('MaxHealthMultiplier'))); S.mod(u, 'attackReduction', 1 - v('AADamageReduction'));
    const dmg = v('MagicDamageWhenHit'), r = v('HexRange'), cd = v('Cooldown'); let next = 0;
    S.on(u, 'taken', i => { if (i.kind !== 'attack' || S.time < next || u.dead) return; next = S.time + cd; for (const e of S.enemiesNear(u, r)) S.damage(u, e, dmg, 'magic', 'item', { by: 'Bramble Vest' }); });
  },
  DA_Crownguard(S, u, v) { S.mod(u, 'healMult', v('HealingShieldingMultiplier')); const p = pct(v('MaxHealthShieldPercent')), d = v('ShieldDuration'); S.on(u, 'start', () => S.shield(u, u, p * u.maxHp, d)); },
  DA_Deathblade(S, u, v) { u.adMult *= v('ADMultiplier'); },
  DA_DragonsClaw(S, u, v) { S.mod(u, 'pctHp', over1(v('MaxHealthMultiplier'))); const p = v('PercentHealthHeal'); S.every(u, 2, () => S.heal(u, u, p * u.maxHp)); },
  DA_EdgeOfNight(S, u, v) {
    const dur = v('UntargetableDuration'), h = v('MissingHPHeal');
    below(S, u, v('HPPercentageToProcAt'), () => { S.untargetable(u, dur); S.cleanse(u); S.heal(u, u, h * (u.maxHp - u.hp)); });
  },
  DA_Evenshroud(S, u, v) {
    const d = v('OnBattleStartEffectDuration'), p = pct(v('SunderPercent')), r = v('HexRange');
    S.mod(u, 'armor', v('ArmorOnBattleStart'), d); S.mod(u, 'mr', v('MagicResistOnBattleStart'), d); aura(S, u, r, 'sunder', p);
  },
  DA_GargoyleStoneplate(S, u, v) {
    const a = v('ArmorPerTargetingEnemy'), m = v('MRPerTargetingEnemy'); let n = 0;
    const go = () => { const k = S.units.filter(e => e.team !== u.team && !e.dead && e.target === u).length; if (k !== n) { S.mod(u, 'armor', a * (k - n)); S.mod(u, 'mr', m * (k - n)); n = k; } };
    S.on(u, 'start', () => S.every(u, 0.25, go));
  },
  DA_GiantSlayer(S, u, v) { const a = v('AmpRatioAgainstTanks'); S.on(u, 'ampAgainst', t => t.role === 'Tank' ? a : 0); },
  DA_GuinsoosRageblade(S, u, v) { const a = pct(v('ASCounter')); S.every(u, 1, () => S.mod(u, 'as', a)); },
  DA_HandOfJustice(S, u, v) {
    const ad = v('ADBase'), ap = v('APBase'), o = v('OmnivampBase'), at = v('HealthThreshold'); let high = true;
    S.mod(u, 'ad', 2 * ad); S.mod(u, 'ap', 2 * ap); S.mod(u, 'omnivamp', o);
    const go = () => { const h = S.frac(u) > at; if (h === high) return; const k = h ? 1 : -1; high = h; S.mod(u, 'ad', k * ad); S.mod(u, 'ap', k * ap); S.mod(u, 'omnivamp', -k * o); };
    S.on(u, 'start', () => S.every(u, 0.1, go));
  },
  // Every stun and knock-up the holder lands sets it off (whether knock-ups count is a guess).
  DA_Artifact_HorizonFocus(S, u, v) { const p = v('HealthPercentDamage'); S.on(u, 'stunned', e => S.damage(u, e, p * e.maxHp, 'magic', 'item', { by: 'Horizon Focus' })); },
  DA_HextechGunblade(S, u, v) { const r = v('DamageToHealRatio'); S.on(u, 'dealt', i => { if (!direct(i)) return; const a = S.allies(u).sort((x, y) => S.frac(x) - S.frac(y))[0]; if (a) S.heal(u, a, r * i.lost); }); },
  DA_InfinityEdge(S, u) { S.mod(u, 'precision', 1); },
  DA_IonicSpark(S, u, v) {
    const k = v('EnemyCastManaAsDamagePercent'), r = v('HexRange'); aura(S, u, r, 'shred', pct(v('ShredPercent')));
    S.onTeam(u.team, 'enemyCast', (e, spent) => { if (!u.dead) S.damage(u, e, k * spent, 'magic', 'item', { by: 'Ionic Spark' }); });
  },
  DA_JeweledGauntlet(S, u) { S.mod(u, 'precision', 1); },
  DA_KrakensFury(S, u, v) { const a = pct(v('ADCounter')), max = v('MaxStacks'), as = v('Bonus_AS'); let n = 0; S.on(u, 'attack', () => { if (n >= max) return; S.mod(u, 'ad', a); if (++n === max) S.mod(u, 'as', as); }); },
  DA_LastWhisper(S, u, v) { const p = pct(v('SunderPercent')), d = v('SunderDuration'); S.on(u, 'dealt', i => { if (direct(i)) S.applyDebuff(u, i.tgt, 'sunder', p, d); }); },
  DA_Artifact_LichBane(S, u, v) { const d = v.stage('ProcDamage', S.stage); let on = false; S.on(u, 'cast', () => { on = true; }); S.on(u, 'hit', e => { if (on) { on = false; S.damage(u, e, d, 'magic', 'item', { by: 'Lich Bane' }); } }); },
  DA_Artifact_LightshieldCrest(S, u, v) {
    const p = v('PercentHealthShield'), d = v('AllyShieldDuration'), size = () => p * (u.s.armor + u.s.mr);
    S.every(u, v('ShieldFrequency'), () => { const a = S.allies(u).sort((x, y) => S.frac(x) - S.frac(y))[0]; if (a) S.shield(u, a, size(), d); });
    S.on(u, 'death', () => { for (const a of S.allies(u)) S.shield(u, a, size(), d); });
  },
  DA_Morellonomicon(S, u, v) { burnOnHit(S, u, pct2(v('BurnPercent')), pct(v('WoundPercent')), v('BurnAndWoundDuration')); },
  DA_NashorsTooth(S, u, v) { const m = v('ManaPerAttack'), c = v('ManaPerAttack_BonusOnCrit', 'ManaPerAttack_BonusCritical'); S.on(u, 'dealt', i => { if (i.kind === 'attack') S.gainMana(u, m + (i.crit ? c : 0)); }); },
  DA_ProtectorsVow(S, u, v) {
    if (u.usesMana) u.mana += v('StartingMana'); const m = v('ProcGainMana'), s = v('ProcShield%MaxHealth');
    below(S, u, v('Proc%HealthThreshold'), () => { S.gainMana(u, m); S.shield(u, u, s * u.maxHp); });
  },
  DA_Quicksilver(S, u, v) { const a = over1(v('StacksToAtkSpd')), d = v('EffectDuration'); S.unstoppable(u, d); S.every(u, v('StackFrequency'), () => S.mod(u, 'as', a), d); },
  DA_RabadonsDeathcap(S, u, v) { u.apMult *= v('APMultiplier'); },
  DA_RedBuff(S, u, v) { burnOnHit(S, u, pct2(v('Burn')), pct(v('Wound')), v('Duration')); },
  DA_SpearOfShojin(S, u, v) { S.mod(u, 'manaPerAttack', v('ManaPerAttack')); },
  DA_SpiritVisage(S, u, v) { const p = v('MissingHealthRegen') / 100; S.every(u, v('RegenTickRate'), () => S.heal(u, u, p * (u.maxHp - u.hp))); },
  DA_SteadfastHeart(S, u, v) { const hi = pct(v('HighHealthIncomingDmgMod', 'HighHealthIncDmgMod')), lo = pct(v('LowHealthIncDmgMod')), at = v('MaxHealthThreshold'); S.on(u, 'reduce', () => S.frac(u) > at ? hi : lo); },
  DA_SteraksGage(S, u, v) { const p = v('ShieldMaxHealthRatio'), d = v('Duration'); below(S, u, v('MaxHealthProcThreshold'), () => S.shield(u, u, p * u.maxHp, d, { decays: true })); },
  DA_StrikersFlail(S, u, v) {
    const a = v('DABuff'), d = v('BuffDuration'), max = v('MaxStacks'); let n = 0;
    S.on(u, 'dealt', i => { if (!i.crit || n >= max) return; n++; S.mod(u, 'amp', a, d); S.after(d, () => n--); });
  },
  DA_SunfireCape(S, u, v) {
    S.mod(u, 'pctHp', over1(v('MaxHealthMultiplier'))); const b = pct2(v('BurnPercent')), w = pct(v('WoundPercent')), d = v('BurnWoundDuration'), r = v('BurnWoundRange');
    S.every(u, v('BurnWoundFrequency'), () => {
      const near = S.enemiesNear(u, r), fresh = near.filter(e => !S.debuff(e, 'burn')), l = fresh.length ? fresh : near; if (!l.length) return;
      const e = l[(S.rand() * l.length) | 0]; S.applyDebuff(u, e, 'burn', b, d); S.applyDebuff(u, e, 'wound', w, d);
    });
  },
  DA_TitansResolve(S, u, v) {
    const k = v('ADAPPerStack'), max = v('MaxStacks'), hp = over1(v('MaxHPFullStacks')); let n = 0;
    const add = () => { if (n >= max || u.dead) return; S.mod(u, 'ad', k); S.mod(u, 'ap', k); if (++n === max) { S.mod(u, 'pctHp', hp); S.unstoppable(u, 999); } };
    S.on(u, 'attack', add); S.on(u, 'taken', add);
  },
  DA_VoidStaff(S, u, v) { const p = pct(v('ShredPercent')), d = v('ShredDuration'); S.on(u, 'dealt', i => { if (direct(i)) S.applyDebuff(u, i.tgt, 'shred', p, d); }); },
  DA_WarmogsArmor(S, u, v) { S.mod(u, 'pctHp', over1(v('HealthMaxMultiplier'))); },

  // Emblems with something extra. The trait itself is added in setup.js.
  DA_Arcanist19_Emblem(S, u, v) { const m = v('ManaOnKill'); S.on(u, 'kill', () => S.gainMana(u, m)); },
  // Reads "20% of Armor" as 20 Armor giving 4% AD, the way every other item writes AD.
  DA_Bodyguard19_Emblem(S, u, v) {
    const k = v('ResistConversionRatio') / 100; let ad = 0, ap = 0;
    const go = () => { const a = k * u.s.armor, b = k * u.s.mr; if (a !== ad) { S.mod(u, 'ad', a - ad); ad = a; } if (b !== ap) { S.mod(u, 'ap', b - ap); ap = b; } };
    S.on(u, 'start', () => { go(); S.every(u, 0.25, go); });
  },
  DA_Choreographer19_Emblem(S, u, v) { const h = v('IncomingHealShieldBonus'), a = over1(v('BackAttackSpeedMultiplier')), m = v('BackMovementSpeedBonus'); if (frontRows(u)) S.mod(u, 'healMult', h); else { S.mod(u, 'as', a); S.mod(u, 'moveSpeed', m); } },
  DA_Virtuosos19_Emblem(S, u, v) { const d = v('CaptivateDuration'); S.on(u, 'dealt', i => { if (i.kind === 'ability') S.captivate(u, i.tgt, d); }); },
  DA_Frontman19_Emblem(S, u, v) { // the first one is ready 5 seconds in
    const gap = v('EmpoweredAttackCadence'), p = v('PercentHealthDamage'); let next = gap;
    S.on(u, 'hit', e => { if (S.time < next) return; next = S.time + gap; S.damage(u, e, p * u.maxHp, 'magic', 'item', { by: 'Frontman Emblem' }); });
  },
  DA_Juggernaut19_Emblem(S, u, v) { const a = v('DamageAmpPer1000Health') / 1000; S.unstoppable(u, v('UnstoppableDuration')); S.on(u, 'ampAgainst', () => a * u.maxHp); },
  TFT_Emblem_CHANGEME(S, u, v) { const x = v('PerXManaSpent'), p = v('HealthGainPercent'); S.on(u, 'cast', spent => S.mod(u, 'pctHp', p * spent / x)); }, // Prodigy
  DA_Renegade19_Emblem(S, u, v) { u.bigCrit = { chance: v('EmpoweredCritDamageChance'), bonus: v('EmpoweredAdditionalCritDamage') }; },
  DA_Mosher19_Emblem(S, u, v) { const a = v('EnemyHealthBasedDamageIncrease'); S.on(u, 'ampAgainst', t => a * (1 - S.frac(t))); }, // Slayer
  DA_Swiftstriker19_Emblem(S, u, v) { const d = v.stage('OnHitTrueDamage', S.stage); S.on(u, 'hit', e => S.damage(u, e, d, 'true', 'item', { by: 'Swiftstriker Emblem' })); },
};
const frontRows = u => { const r = (u.startHex / 7) | 0; return u.team === 0 ? r >= 2 : r <= 5; };
/** Emblems with an extra effect that isn't in yet. The other emblems only give stats and the trait. */
export const EMBLEMS_MISSING = { DA_Heartsteel19_Emblem: 'the Bias bonus', DA_Manager19_Emblem: 'the Spotlight Mana' };
// Burn is stored as 1 for 1%.
const pct2 = x => x / 100;
function aura(S, u, r, kind, p) { const go = () => { for (const e of S.enemiesNear(u, r)) S.applyDebuff(u, e, kind, p, 0.6); }; S.on(u, 'start', () => { go(); S.every(u, 0.25, go); }); }
function burnOnHit(S, u, b, w, d) { S.on(u, 'dealt', i => { if (!direct(i)) return; S.applyDebuff(u, i.tgt, 'burn', b, d); S.applyDebuff(u, i.tgt, 'wound', w, d); }); }

/** Items whose only effect outside their stats has nothing to do with fights. */
export const STATS_ONLY = new Set(['DA_TacticiansCape', 'DA_TacticiansCrown', 'DA_TacticiansShield', 'DA_ThiefsGloves', 'DA_Component_BFSword', 'DA_Component_ChainVest',
  'DA_Component_GiantsBelt', 'DA_Component_NeedlesslyLargeRod', 'DA_Component_NegatronCloak', 'DA_Component_RecurveBow', 'DA_Component_SparringGloves',
  'DA_Component_TearOfTheGoddess', 'DA_Component_Spatula', 'DA_Component_FryingPan']);
export const plainId = id => id.replace(/_?Radiant$/, '');

const LINE = { Health: ['flatHp', 1], AD: ['ad', .01], AP: ['ap', .01], 'Attack Speed': ['as', .01], Armor: ['armor', 1], MR: ['mr', 1], 'Mana Regen': ['manaRegen', 1],
  'Crit Chance': ['crit', .01], Omnivamp: ['omnivamp', .01], 'Damage Amp': ['amp', .01], Dura: ['dura', .01], Mana: ['mana', 1] };
/** "15% AD 20 MR" as [stat, amount] pairs. Steadfast Heart's Health has no label in the data. */
export function statLine(text) {
  const out = []; let rest = (text ?? '').trim();
  while (rest) {
    const m = /^([\d.]+)%?\s*([A-Za-z][A-Za-z ]*?)?\s*(?=[\d.]|$)/.exec(rest); if (!m) throw new Error(`Can't read item stats "${text}"`);
    const l = LINE[m[2] ?? 'Health']; if (!l) throw new Error(`Unknown item stat "${m[2]}" in "${text}"`);
    out.push([l[0], +m[1] * l[1]]); rest = rest.slice(m[0].length).trim();
  }
  return out;
}
