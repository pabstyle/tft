import { DIST, row } from '../hex.js';
// Item effects, by the plain item's id. The radiant version runs the same code with its own numbers.
// Flat stats (Health, AD and so on) come from the item's stat line and need nothing here.
// f(S, u, v): v('Key') reads the patch file, and v('A', 'B') takes whichever name exists.
// Some values are stored as 30 and some as 0.3, so pct() accepts both.
const pct = x => (x > 1 ? x / 100 : x), over1 = x => x - 1;
const below = (S, u, at, fn) => { let done = false; S.on(u, 'taken', () => { if (!done && !u.dead && u.hp > 0 && S.frac(u) <= at) { done = true; fn(); } }); };
/** The unit and its allies who start within `r` hexes, in the same row only if `line`. */
const beside = (S, u, r, line) => S.units.filter(a => a.team === u.team && DIST[a.startHex][u.startHex] <= r && (!line || row(a.startHex) === row(u.startHex)));
const direct = i => i.kind === 'attack' || i.kind === 'ability';

// Wit's End's damage at stages 1 to 6, from its text (the patch file only lists the first).
const WITS_END = [25, 25, 45, 65, 85, 100];

/** Parts of an item's effect that nobody has confirmed. The app shows them. The rest of the guesses are in sim/EVIDENCE.md. */
export const ITEM_NOTES = {
  DA_Artifact_Fishbones: 'Unconfirmed: a taunt overrides the random targets, so a taunted holder attacks only the unit that taunted it',
};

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
  DA_HextechGunblade(S, u, v) { const r = v('DamageToHealRatio'); S.on(u, 'dealt', i => { if (!direct(i)) return; S.allies(u).sort((x, y) => S.frac(x) - S.frac(y)).slice(0, u.gunbladeSecond ? 2 : 1).forEach((a, k) => S.heal(u, a, r * (k ? u.gunbladeSecond : 1) * i.lost)); }); }, // gunbladeSecond: Armed and Generous
  DA_InfinityEdge(S, u) { S.mod(u, 'precision', 1); },
  DA_IonicSpark(S, u, v) {
    const k = v('EnemyCastManaAsDamagePercent'), r = v('HexRange'); aura(S, u, r, 'shred', pct(v('ShredPercent')));
    S.onTeam(u.team, 'enemyCast', (e, spent) => { if (!u.dead) S.damage(u, e, k * spent, 'magic', 'item', { by: 'Ionic Spark' }); });
  },
  DA_JeweledGauntlet(S, u) { S.mod(u, 'precision', 1); },
  DA_KrakensFury(S, u, v) { const a = pct(v('ADCounter')), max = v('MaxStacks'), as = v('Bonus_AS'); let n = 0; S.on(u, 'attack', () => { if (n >= max) return; S.mod(u, 'ad', a); if (++n === max) S.mod(u, 'as', as); }); },
  DA_LastWhisper(S, u, v) { const p = pct(v('SunderPercent')), d = v('SunderDuration'); S.on(u, 'dealt', i => { if (direct(i)) S.applyDebuff(u, i.tgt, 'sunder', p, d); }); },
  DA_Artifact_LichBane(S, u, v) { const d = v.stage('ProcDamage', S.stage); let on = false; S.on(u, 'cast', () => { on = true; }); S.on(u, 'hit', (e, a) => { if (on) { on = false; S.damage(u, e, d * share(a), 'magic', 'item', { by: 'Lich Bane' }); } }); },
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

  DA_Bard19_UniqueItem(S, u, v) { if (u.name !== 'Bard') return; u.base.maxMana += v('BonusMaxManaWhileEquiiped'); S.mod(u, 'manaPerAttack', u.make.v('ManaPerAttack')); }, // Bard's Horn. The XP it earns isn't part of a fight

  // ---- Support items ----
  DA_ChaliceOfPower(S, u, v) { for (const a of beside(S, u, v('AllyHexes'), true)) { S.mod(a, 'ap', v('AllyAP')); S.mod(a, 'manaRegen', v('AllyMana')); } },
  DA_RanduinsOmen(S, u, v) { for (const a of beside(S, u, v('AllyHexes'))) { S.mod(a, 'armor', v('AllyResists')); S.mod(a, 'mr', v('AllyResists')); } },
  DA_ZekesHerald(S, u, v) { for (const a of beside(S, u, v('AllyHexes'), true)) S.mod(a, 'as', over1(v('AllyAS'))); },

  // ---- Artifacts ----
  // Reads StageScalingMultiplier as the share of Armor healed per stage (guess).
  DA_Artifact_AegisOfDawn(S, u, v) {
    const k = v('ArmorSteal'), h = v('StageScalingMultiplier') * S.stage;
    S.every(u, v(u.items.includes('Aegis of Dusk') ? 'DuskBonusFrequency' : 'AOEFrequency'), () => { for (const e of S.enemiesNear(u, 1)) { S.mod(e, 'armor', -k); S.mod(u, 'armor', k); } S.heal(u, u, h * u.s.armor); });
  },
  // Damage per stage (guess): 18% of Magic Resist at stage 1, and 15% more of that for each stage after it.
  DA_Artifact_AegisOfDusk(S, u, v) {
    const k = v('MRSteal'), p = v('MRDamagePercent') * (1 + v('StageScalingModifier') * (S.stage - 1));
    S.every(u, v(u.items.includes('Aegis of Dawn') ? 'DawnFrequency' : 'Frequency'), () => { const l = S.enemiesNear(u, 1); for (const e of l) { S.mod(e, 'mr', -k); S.mod(u, 'mr', k); } for (const e of l) S.damage(u, e, p * u.s.mr, 'magic', 'item', { by: 'Aegis of Dusk' }); });
  },
  DA_Artifact_Fishbones(S, u, v) { S.mod(u, 'range', v('BaseRangeIncrease')); u.randomAttacks = true; }, // each attack picks any enemy in range (agrim)
  DA_Artifact_HellfireHatchet(S, u, v) {
    const p = v('PercentHPDamage'), k = v('AttackSpeedPerMissingHealthPercent'), step = v('MissingHealthInterval'); let has = 0;
    S.on(u, 'hit', (e, a) => S.damage(u, e, p * u.maxHp * share(a), 'physical', 'item', { by: 'Hellfire Hatchet' }));
    S.on(u, 'start', () => S.every(u, 0.1, () => { const want = k * Math.floor((1 - S.frac(u)) / step + 1e-6); if (want !== has) { S.mod(u, 'as', want - has); has = want; } }));
  },
  DA_Artifact_Hullcrusher(S, u, v) { S.on(u, 'start', () => { if (S.allies(u).some(a => a !== u && S.dist(a, u) <= 1)) return; S.mod(u, 'flatHp', v('HealthBonus')); S.mod(u, 'ad', v('ADBonus')); S.mod(u, 'ap', v('APBonus')); }); },
  // Kills by its own bolts set it off again (agrim). All bolts of one kill land before those of the next.
  DA_Artifact_LudensTempest(S, u, v) {
    const k = v('OverkillDamageRatio'), flat = v('BonusFlatDamage'), n = v('NumProjectiles'), by = "Luden's Tempest", kills = []; let busy = false;
    S.on(u, 'dealt', i => {
      if (!(direct(i) || i.opt?.by === by) || i.tgt.hp > 1e-9 || i.tgt.dead) return;
      kills.push(i); if (busy) return; busy = true;
      while (kills.length) { const { tgt, over } = kills.shift(); for (const e of S.nearest(tgt, S.enemies(u).filter(x => x !== tgt && x.hp > 1e-9 && S.targetable(x)), n)) S.damage(u, e, k * over + flat, 'magic', 'item', { by }); }
      busy = false;
    });
  },
  DA_Artifact_SnipersFocus(S, u, v) { const a = v('DamageAmpIfFar'), far = v('HexesForBuff'); S.on(u, 'ampAgainst', t => S.dist(u, t) >= far ? a : 0); },
  // The six enemies nearest the target, the target first (guess).
  DA_Artifact_StatikkShiv(S, u, v) {
    const base = v('BaseDamage'), k = 100 * v('APScalar'), n = v('NumTargets'), third = new WeakSet(); let c = 0;
    S.on(u, 'attack', a => { if (++c % 3 === 0) third.add(a); });
    S.on(u, 'hit', (e, a) => { if (!third.delete(a)) return; for (const x of S.nearest(e, S.enemies(u).filter(q => S.targetable(q)), n)) S.damage(u, x, (base + S.ap(u, k)) * share(a), 'magic', 'item', { by: 'Statikk Shiv' }); });
  },
  DA_Artifact_TitanicHydra(S, u, v) { const h = v('PercentHealthBonusDamage'), p = v('PercentADBonusDamage'); S.on(u, 'hit', (e, a) => { for (const x of S.enemiesNear(u, 1, e.hex)) S.damage(u, x, (h * u.maxHp + p * S.attackDamage(u)) * share(a), 'physical', 'item', { by: 'Titanic Hydra' }); }); },
  // options.gold: the bank at the start of the fight. Gold it drops during the fight isn't added (guess).
  DA_Artifact_GamblersBlade(S, u, v) { S.mod(u, 'as', v('ScalingAttackSpeed') * Math.min(v('MaxCoinScaling'), S.teamOpt?.[u.team]?.gold ?? 0)); },
  DA_Artifact_MogulsMail(S, u, v) {
    const a = v('ArmorPerStack'), m = v('MRPerStack'), h = v('HealthPerStack'), max = v('MaxStacks'); let n = 0;
    S.on(u, 'taken', () => { if (n >= max || u.dead) return; n++; S.mod(u, 'armor', a); S.mod(u, 'mr', m); S.mod(u, 'flatHp', h); });
  },
  DA_Artifact_Dawncore(S, u, v) {
    const min = v('MinimumMana'), k = 1 - v('ReductionOnSpellcastPercent') / 100, set = x => { u.base.maxMana = Math.max(Math.min(min, u.base.maxMana), x); };
    if (!u.usesMana) return; set(u.base.maxMana - v('FlatMaxManaReduction')); S.on(u, 'cast', () => set(u.base.maxMana * k));
  },
  // Reads "200% of the holder's Ability Power" with 100 as the starting Ability Power, as the stats panel shows it.
  DA_Artifact_EternalPact(S, u, v) {
    const m = v('ManaOnAbilityUse'), r = v('ManaRegenOnDeath'), ap = v('APOnDeath'), size = 100 * v('ShieldPercentOfAP'), gap = v('Frequency');
    S.on(u, 'start', () => {
      const a = S.allies(u).filter(k => k !== u && !k.summoned).sort((x, y) => y.maxHp - x.maxHp)[0]; if (!a) return;
      S.on(a, 'cast', () => S.gainMana(u, m)); S.on(a, 'death', () => { if (!u.dead) { S.mod(u, 'manaRegen', r); S.mod(u, 'ap', ap); } });
      S.every(u, gap, () => S.shield(u, a, S.ap(u, size)));
    });
  },
  DA_Artifact_NavoriFlickerblade(S, u, v) {
    const as = over1(v('StackingAttackSpeed')), ad = v('StackingAttackDamage'), ap = v('StackingAbilityPower'), each = v('AttacksPerADAPBuff'); let n = 0;
    S.on(u, 'attack', () => { S.mod(u, 'as', as); if (++n % each === 0) { S.mod(u, 'ad', ad); S.mod(u, 'ap', ap); } });
  },
  // Damage over time takes Magic Resist from the same enemy at most every 0.5s.
  DA_Artifact_BlightingJewel(S, u, v) {
    const k = v('MagicResistShred'), m = v('ManaGain'), gap = v('DOTCooldown'), last = new Map();
    S.on(u, 'dealt', i => {
      if (i.type !== 'magic' || i.tgt.dead) return; if (i.opt.overTime) { if (S.time < (last.get(i.tgt) ?? -9) + gap - 1e-6) return; last.set(i.tgt, S.time); }
      if (i.tgt.s.mr > 0) S.mod(i.tgt, 'mr', -Math.min(k, i.tgt.s.mr)); else S.gainMana(u, m);
    });
  },
  DA_Artifact_DeathsDefiance(S, u, v) { u.defers = { share: v('DamageToDefer'), time: v('DamageOverTimeDuration') }; },
  // The Health it takes counts as the holder's damage: Jhin's panel jumps by it as Swain dies in 6-1 of the Kayle game.
  DA_Artifact_GoldCollector(S, u, v) { const at = v('ExecuteThreshold'); S.on(u, 'dealt', i => { if ((i.kind === 'attack' || i.kind === 'ability') && !i.tgt.dead && i.tgt.hp > 0 && S.frac(i.tgt) < at) S.execute(u, i.tgt); }); },
  DA_Artifact_SilvermereDawn(S, u, v) { const d = v('StunDuration'); u.lockedAs = v('AttackSpeedCap'); u.stunImmune = true; S.on(u, 'hit', e => S.stun(u, e, d)); },
  DA_Artifact_ForbiddenIdol(S, u, v) { u.shieldToHealth = v('ShieldConversionPercent'); },
  // Fills from the frame the first cast empties the bar, during casts too (Yunara, fourth recording).
  DA_Artifact_Manazane(S, u, v) {
    const gap = v('ManaGainPeriod'), n = Math.round(v('CastManaGainDuration') / gap), m = v('CastManaGain') / n; let done = false;
    S.on(u, 'castStart', () => { if (!done) { done = true; S.every(u, gap, () => S.gainMana(u, m, { always: true }), n); } });
  },
  DA_Artifact_RapidFireCannon(S, u, v) { const k = v('RangeIncreaseOnKill'); S.mod(u, 'range', v('BaseRangeIncrease')); S.on(u, 'kill', () => S.mod(u, 'range', k)); },
  // A takedown is the death of any enemy the holder has damaged.
  DA_Artifact_SeekersArmguard(S, u, v) {
    const a = v('TakedownArmor'), m = v('TakedownMagicResist'), p = v('TakedownAbilityPower'), hurt = new Set(); S.on(u, 'dealt', i => hurt.add(i.tgt));
    S.onTeam(u.team, 'enemyDeath', e => { if (!u.dead && hurt.has(e)) { S.mod(u, 'armor', a); S.mod(u, 'mr', m); S.mod(u, 'ap', p); } });
  },
  // The text also says it pulls the current target into melee range. No pull was seen in two rounds of the fourth recording, so it is left out.
  DA_Artifact_TheIndomitable(S, u, v) { S.mod(u, 'pctHp', over1(v('HealthMaxPercent'))); S.unstoppable(u, 999); S.mod(u, 'moveSpeed', (v('MovementSlow') - 1) * S.R.move_speed); },
  // The stored Health grows to 90% of max Health at 24 seconds.
  DA_Item_Artifact_TalismanOfAscension(S, u, v) { S.on(u, 'start', () => S.after(v('DelayBeforeBuff'), () => { if (!u.dead) { S.mod(u, 'pctHp', v('HealthMultiplierBuff')); S.mod(u, 'manaRegen', v('ManaGen')); S.mod(u, 'amp', v('DamageAmpBuff')); } })); },
  DA_Artifact_VoidGauntlet(S, u, v) {
    const a = v('HealthStoreInitial'), k = v('HealthStoreTickAmount'), max = v('MaxTime');
    S.on(u, 'death', () => { const l = S.enemiesNear(u, 4), d = (a + k * Math.min(max, Math.floor(S.time))) * u.maxHp / l.length; for (const e of l) S.damage(u, e, d, 'magic', 'item', { by: 'Void Gauntlet' }); });
  },
  DA_Artifact_WitsEnd(S, u, v) {
    const d = WITS_END[Math.min(WITS_END.length, S.stage) - 1], h = v('MagicVampPercent') / 100;
    S.on(u, 'hit', (e, a) => S.damage(u, e, d * share(a), 'magic', 'item', { by: "Wit's End" })); S.on(u, 'dealt', i => { if (i.type === 'magic') S.heal(u, u, h * i.lost); });
  },
  DA_Artifact_ZhonyasParadox(S, u, v) { const d = v('InvulnerableDuration'); below(S, u, v('HealthRatioThreshold'), () => { S.untargetable(u, d); S.unstoppable(u, d); u.invulnerableUntil = S.time + d; }); },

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
    S.on(u, 'hit', (e, a) => { if (S.time < next) return; next = S.time + gap; S.damage(u, e, p * u.maxHp * share(a), 'magic', 'item', { by: 'Frontman Emblem' }); });
  },
  DA_Juggernaut19_Emblem(S, u, v) { const a = v('DamageAmpPer1000Health') / 1000; S.unstoppable(u, v('UnstoppableDuration')); S.on(u, 'ampAgainst', () => a * u.maxHp); },
  // Whoever stands in the spotlight, the holder too (guess: the text says "the ally"). It is a grant, so it isn't lost during the cast.
  DA_Manager19_Emblem(S, u, v) { const p = v('EmblemMaxManaPercent'); S.on(u, 'cast', spent => { for (const a of S.units) if (a.team === u.team && a.spotlit) S.gainMana(a, p * spent, { grant: true }); }); },
  TFT_Emblem_CHANGEME(S, u, v) { const x = v('PerXManaSpent'), p = v('HealthGainPercent'); S.on(u, 'cast', spent => S.mod(u, 'pctHp', p * spent / x)); }, // Prodigy
  DA_Renegade19_Emblem(S, u, v) { u.bigCrit = { chance: v('EmpoweredCritDamageChance'), bonus: v('EmpoweredAdditionalCritDamage') }; },
  DA_Mosher19_Emblem(S, u, v) { const a = v('EnemyHealthBasedDamageIncrease'); S.on(u, 'ampAgainst', t => a * (1 - S.frac(t))); }, // Slayer
  DA_Swiftstriker19_Emblem(S, u, v) { const d = v.stage('OnHitTrueDamage', S.stage); S.on(u, 'hit', (e, a) => S.damage(u, e, d * share(a), 'true', 'item', { by: 'Swiftstriker Emblem' })); },
};
const frontRows = u => { const r = (u.startHex / 7) | 0; return u.team === 0 ? r >= 2 : r <= 5; };
/** Emblems with an extra effect that isn't in yet. The other emblems only give stats and the trait. */
export const EMBLEMS_MISSING = { DA_Heartsteel19_Emblem: 'the Bias bonus' };
// Burn is stored as 1 for 1%.
const pct2 = x => x / 100;
function aura(S, u, r, kind, p) { const go = () => { for (const e of S.enemiesNear(u, r)) S.applyDebuff(u, e, kind, p, 0.6); }; S.on(u, 'start', () => { go(); S.every(u, 0.25, go); }); }
/** Some abilities replace attacks and carry on-hit effects at a share of their strength (Ashe, Graves). */
const share = a => a?.share ?? 1;
function burnOnHit(S, u, b, w, d) { S.on(u, 'dealt', i => { if (!direct(i)) return; S.applyDebuff(u, i.tgt, 'burn', b, d); S.applyDebuff(u, i.tgt, 'wound', w, d); }); }

/** Items whose only effect outside their stats has nothing to do with fights. */
/** Consumables that raise a champion's stats for good, by id: the stat, the value that holds it, and what to take off (1.15 is +15%). */
export const BOOSTS = {
  DA_HealthBooster18: [['flatHp', 'MaxHealth']], DA_AttackBooster18: [['ad', 'AttackDamage']], DA_AbilityBooster18: [['ap', 'AbilityPower']], DA_SpeedBooster18: [['as', 'AttackSpeed', 1]],
  DA_ArmorMRBooster18: [['armor', 'Armor'], ['mr', 'MR']], DA_ManaRegenBooster18: [['manaRegen', 'ManaRegen']],
  DA_IonicSpark19_SmallHPConsumable: [['pctHp', 'SmallHPPlusOne', 1]], DA_IonicSpark19_LargeHPConsumable: [['pctHp', 'LargeHPPlusOne', 1]], DA_IonicSpark19_SmallADConsumable: [['ad', 'SmallAD']],
  DA_IonicSpark19_SmallAPConsumable: [['ap', 'SmallAP']], DA_IonicSpark19_LargeAPConsumable: [['ap', 'LargeAP']], DA_IonicSpark19_SmallASConsumable: [['as', 'SmallASPlusOne', 1]], DA_IonicSpark19_LargeASConsumable: [['as', 'LargeASPlusOne', 1]],
  DA_IonicSpark19_SmallCritConsumable: [['crit', 'SmallCrit']], DA_IonicSpark19_LargeCritConsumable: [['crit', 'LargeCrit']], DA_IonicSpark19_SonaConsumable: [['ad', 'SonaADAP'], ['ap', 'SonaADAP']],
};
export const STATS_ONLY = new Set(['DA_TacticiansCape', 'DA_TacticiansCrown', 'DA_TacticiansShield', 'DA_ThiefsGloves', 'DA_Component_BFSword', 'DA_Component_ChainVest',
  'DA_Component_GiantsBelt', 'DA_Component_NeedlesslyLargeRod', 'DA_Component_NegatronCloak', 'DA_Component_RecurveBow', 'DA_Component_SparringGloves',
  'DA_Component_TearOfTheGoddess', 'DA_Component_Spatula', 'DA_Component_FryingPan', 'DA_Heavenscale19_DangerousItem']);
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
