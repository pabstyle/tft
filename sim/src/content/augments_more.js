// More augments, most of them in none of agrim's recorded games, so they come from their texts alone and no real fight has checked them.
// Same form as augments.js, which says what f(S, ctx) gets. ctx.stored is the number a fight gives for what an augment has collected
// in earlier rounds: options.stored = { "Heart of Steel": 6 }. STORED below says what each of those numbers counts.
import { DIST, N, col, row } from '../hex.js';
import { atTier } from './util.js';
const rowOf = u => 4 - row(u.team ? N - 1 - u.startHex : u.startHex); // where a unit started: 1 is the front
const inFront = units => units.filter(u => rowOf(u) === 1).length;
const both = (S, u, x) => { S.mod(u, 'ad', x); S.mod(u, 'ap', x); };
const resists = (S, u, x) => { S.mod(u, 'armor', x); S.mod(u, 'mr', x); };
const count = (u, item) => u.items.filter(i => i.replace(/^Radiant /, '') === item).length;
const emblem = i => / Emblem$/.test(i);
/** Repeat for as long as the fight lasts, first after `gap` seconds. */
const repeat = (S, gap, fn, times = Infinity) => { let n = 0; const go = () => { if (S.over) return; fn(++n); if (n < times) S.after(gap, go); }; S.after(gap, go); };
const strongest = (units, name) => units.filter(u => u.name === name && !u.summoned).sort((a, b) => b.star - a.star || b.itemCount - a.itemCount)[0];
/** A takedown is the death of any enemy the unit has damaged, as for Seeker's Armguard. */
function onTakedown(S, u, fn) { const hurt = new Set(); S.on(u, 'dealt', i => hurt.add(i.tgt)); S.onTeam(u.team, 'enemyDeath', e => { if (!u.dead && hurt.has(e)) fn(e); }); }
/** Active traits that aren't tied to one champion. The data calls R&B unique, but it has a Bronze and a Prismatic step. */
const shared = active => active.filter(x => x.tier > 0 && (x.t.type !== 'unique' || x.t.id === 'DA_RnB19'));

const late = (S, { units, v }) => S.after(v('ActivationDelay'), () => { for (const u of units) S.mod(u, 'amp', v('DamageAmp')); });
// A trait's first step is Bronze, except EDM's only step. Source: `style` in the MetaTFT snapshot. Beach Pop's isn't in there (guess).
const bronze = (S, { units, v, active }, tough) => {
  const n = shared(active).filter(x => x.tier === 1 && x.t.id !== 'DA_EDM19').length;
  for (const u of units) { S.mod(u, 'amp', n * v('DamageAmp')); if (tough) { S.mod(u, 'armor', n * v('Armor')); S.mod(u, 'mr', n * v('MR')); } }
};
const crit = (S, { units, v }) => { for (const u of units) S.mod(u, 'crit', v('Chance')); };
// "Nearby" is read as next to the unit that was hit, and stages between the listed ones as evenly spaced (guesses).
const electrocharge = key => (S, { units, a }) => {
  const at = k => atTier(a.values[k], S.stage), dmg = at(key), need = at('ProcAttackCount'), gap = at('Cooldown');
  for (const u of units) { let n = 0, next = 0; S.on(u, 'taken', i => {
    if (i.kind !== 'attack' || u.dead || u.hp <= 0) return; if (++n < need || S.time < next) return;
    n = 0; next = S.time + gap; for (const e of S.enemiesNear(u, 1)) S.damage(u, e, dmg, 'magic', 'augment', { by: 'Electrocharge' });
  }); }
};
const fighterFlight = (S, { units, v }) => {
  for (const u of units) if (u.role === 'Fighter' || u.role === 'Assassin') {
    let k = 0; const set = n => { if (n === k) return; S.mod(u, 'as', (n - k) * v('AttackSpeed')); S.mod(u, 'moveSpeed', (n - k) * v('MovementSpeed')); k = n; };
    set(1); S.on(u, 'start', () => S.every(u, 0.25, () => set(S.frac(u) < v('EmpowerHealthThreshold') ? 1 + v('EmpoweredAmp') : 1)));
  }
};
const groupHug = key => (S, { units, v }) => S.onTeam(units[0].team, 'start', () => {
  const l = S.units.filter(u => u.team === units[0].team); for (const u of l) { const n = l.filter(k => k !== u && DIST[k.startHex][u.startHex] === 1).length; S.mod(u, 'armor', n * v('Armor_' + key)); S.mod(u, 'mr', n * v('MR_' + key)); }
});
const interest = (S, { units, v, stored }) => { for (const u of units) S.mod(u, 'flatHp', stored * v('MaxHealthPerInterest')); };
const makeshift = key => (S, { units, v }) => { for (const u of units) if (!u.items.length && !u.summoned) { S.mod(u, 'armor', v('Armor_' + key)); S.mod(u, 'mr', v('MR_' + key)); } };
const tonsOfStats = (S, { units, v }) => { for (const u of units) { S.mod(u, 'flatHp', v('Health')); both(S, u, v('ADAP')); resists(S, u, v('Resists')); S.mod(u, 'as', v('AttackSpeed') - 1); if (u.usesMana) u.mana += v('Mana'); } };
const hugeify = (S, { units, v, stored }) => { for (const u of units) S.mod(u, 'flatHp', stored * v('RewardHP')); };
// Managers standing on one of the lit hexes. The two extra hexes are options.moreSpotlights. src/content/traits.js reads managerMore.
const stakeholders = (S, { units, v, spotlit }) => { for (const u of units) if (u.traits.has('Manager') && spotlit.includes(u.startHex)) { S.mod(u, 'pctHp', v('HealthPercent') - 1); u.managerMore = v('HexPercentIncrease') - 1; } };

export const MORE = {
  DA_19_HundredPercentChanceOfSlay(S, { units, v }) {
    const kai = strongest(units, "Kai'Sa"), eve = strongest(units, 'Evelynn'); if (kai) S.on(kai, 'attack', () => { for (const u of [kai, eve]) if (u && !u.dead) S.mod(u, 'crit', v('CritPerAttack')); });
    if (eve) S.on(eve, 'dealt', i => { if (eve.s.crit >= 1 - 1e-9 && !i.tgt.dead && i.tgt.hp > 0 && S.frac(i.tgt) < v('ExecuteThreshold')) S.execute(eve, i.tgt); });
  },
  DA_ArmedAndGenerous(S, { units, v }) { for (const u of units) u.gunbladeSecond = v('EffectivenessMultiplier'); }, // read by Hextech Gunblade in items.js
  DA_Ascension: late,
  DA_PartialAscension: late,
  // Ionic Spark's trait is called an origin in the data, not a band. It counts here, since Sona can feature it like the others (guess).
  DA_BattleOfTheBands(S, { units, v, active }) { if (active.filter(x => x.tier > 0 && (x.t.type === 'band' || x.t.id === 'DA_IonicSpark19')).length >= v('RequiredOrigins')) for (const u of units) both(S, u, v('AttackDamageAndAbilityPower')); },
  DA_Augment19_Heartsteel_BigSolo(S, { units, v }) { for (const u of units) if (u.bias) u.heartsteelMore = v('ActiveBonusPercentIncrease'); }, // read by the Heartsteel trait, on top of its own (7) bonus
  DA_Augment19_Heartsteel_SmallSquad(S, { units, v }) { const l = units.filter(u => u.traits.has('Heartsteel')); if (new Set(l.map(u => u.name)).size <= v('MaxHeartsteelChamps')) for (const u of l) u.heartsteelMore = v('BonusPercentIncrease'); },
  DA_Jazz19_DigOnThis(S, { units, v }) { for (const u of units) if (u.traits.has('Jazz')) u.jazzMore = v('BonusPercent'); }, // read by the Jazz trait
  DA_BodyguardTraining(S, { units, v, opt }) { for (const u of units) resists(S, u, v('ArmorBonus') + v('PlayerLevelBonus') * opt.level); },
  DA_BoxingLessons(S, { units, v }) { const n = inFront(units); for (const u of units) S.mod(u, 'flatHp', n * v('HealthIncreasePerFrontLiner')); },
  DA_BronzeForLifeI: (S, x) => bronze(S, x, false),
  DA_BronzeForLifeII: (S, x) => bronze(S, x, true),
  // Another takedown while the Attack Speed is up starts its 4 seconds again. The dash ends at the nearest place the new target can be hit from (guesses).
  DA_ChallengersGrace(S, { units, v }) {
    for (const u of units) {
      const as = v('AttackSpeedMultiplier') - 1, d = v('BuffDuration'); let until = -1, on = false;
      const gain = () => { until = S.time + d; if (!on) { on = true; S.mod(u, 'as', as); } S.after(d, () => { if (on && S.time >= until - 1e-6) { on = false; S.mod(u, 'as', -as); } }); };
      S.on(u, 'start', gain);
      onTakedown(S, u, () => { gain(); S.after(S.dt, () => {
        if (u.dead || S.over || u.cast || u.ghost || !u.canAttack || S.time < u.stunUntil || S.canHit(u, u.target) || !(S.chooseTarget(u) > 0) || !u.target) return;
        const way = S.route(u, S.hexesInReach(u, u.target), u.target.hex); if (way && S.dash(u, way.end, 0.3)) u.attack = null;
      }); });
    }
  },
  DA_ClockworkAccelerator(S, { units, v }) { repeat(S, v('FrequencySeconds'), () => { for (const u of units) S.mod(u, 'as', v('AttackSpeed') - 1); }); },
  DA_ComebackStory(S, { units, v, stored }) { for (const u of units) { S.mod(u, 'flatHp', stored * v('HPPerMissingHP')); S.mod(u, 'as', stored * v('ASMultiplyPerMissingHP')); } },
  // Taken as if everyone had stood where they stand now in all those rounds (guess).
  DA_CookingPot(S, { units, v, stored }) {
    for (const h of units) if (h.items.some(i => emblem(i) || i === 'Spatula' || i === 'Frying Pan')) { const l = units.filter(u => u !== h && !u.summoned).sort((x, y) => Math.hypot(x.x - h.x, x.y - h.y) - Math.hypot(y.x - h.x, y.y - h.y)); if (l[0]) S.mod(l[0], 'flatHp', stored * v('HealthIncrease')); }
  },
  // Enemies who started in their front two rows, wherever they walk, and never below 0 (guesses).
  DA_Corrosion(S, { units, v }) {
    const team = units[0].team, k = v('ResistLoss');
    repeat(S, v('Time'), () => { for (const e of S.units) if (e.team !== team && !e.dead && rowOf(e) <= 2) for (const s of ['armor', 'mr']) S.mod(e, s, -Math.min(k, Math.max(0, e.s[s]))); });
  },
  DA_CritQuintessence: crit,
  DA_CryMeARiver(S, { units, v }) { for (const u of units) S.mod(u, 'manaRegen', v('RegenBonus')); S.after(v('UpgradeDelay'), () => { for (const u of units) S.mod(u, 'manaRegen', v('UpgradedRegenBonus') - v('RegenBonus')); }); },
  DA_CyberneticUplink_Gold(S, { units, v }) { for (const u of units) if (u.items.length) { S.mod(u, 'flatHp', v('HPFromGold')); S.mod(u, 'manaRegen', v('ManaRegenFromGold')); } },
  // Every Deathblade (or Rabadon's) is given the same number of stored takedowns.
  DA_DeadlierBlades(S, { units, v, stored }) { for (const u of units) { const n = count(u, 'Deathblade'), k = n * v('AttackDamagePercent'); if (n) { S.mod(u, 'ad', k * stored); onTakedown(S, u, () => S.mod(u, 'ad', k)); } } },
  DA_DeadlierCaps(S, { units, v, stored }) { for (const u of units) { const n = count(u, "Rabadon's Deathcap"), k = n * v('AbilityPowerPercent'); if (n) { S.mod(u, 'manaRegen', n * v('ManaGen')); S.mod(u, 'ap', k * stored); onTakedown(S, u, () => S.mod(u, 'ap', k)); } } },
  DA_DemonVision19_Deathbringer(S, { units, v, stored }) {
    const team = units[0].team, hurt = new Set(); let n = 0;
    S.onTeam(team, 'start', () => { // the Idol joins after the augments
      const idol = S.units.find(u => u.team === team && u.name === 'Infernal Idol'); if (!idol) return;
      const gain = k => { S.mod(idol, 'flatHp', k * v('HealthPerStack')); both(S, idol, k * v('AttackDamagePerStack') / 100); }; if (stored) gain(stored);
      for (const u of [idol, ...units.filter(k => k.traits.has('Rock'))]) S.on(u, 'dealt', i => hurt.add(i.tgt));
      S.onTeam(team, 'enemyDeath', e => { if (hurt.has(e) && ++n % v('TakedownsPerStack') === 0 && !idol.dead) gain(1); });
    });
  },
  DA_DoubleTrouble(S, { units, v }) { for (const u of units) if (!u.summoned && units.filter(k => k.name === u.name && !k.summoned && k.cost === u.cost).length === 2) { both(S, u, v('DamageStatAdd')); resists(S, u, v('DefenseStatAdd')); } },
  DA_EarlyLearnings(S, { units, v, stored }) { const k = v('Buff') * (v('InitialStacks') + v('StacksPerCombat') * stored); for (const u of units) both(S, u, k * (u.cost === 1 ? v('1CostMultiplier') : 1)); },
  DA_ElectrochargeI: electrocharge('DamageI'),
  DA_ElectrochargeII: electrocharge('DamageII'),
  DA_ThatsThatEspresso(S, { units, v }) { for (const u of units) S.mod(u, 'as', v('InitialAttackSpeed') - 1); S.after(v('Delay'), () => { for (const u of units) S.mod(u, 'as', v('FinalAttackSpeed') - v('InitialAttackSpeed')); }); },
  // options.fourcing names the champion it gave. Without it, the 4-cost with the most items is taken (guess).
  DA_18_FOURcing(S, { units, v, opt }) { const l = units.filter(u => u.cost === 4 && (!opt.fourcing || u.name === opt.fourcing)).sort((a, b) => b.itemCount - a.itemCount), n = l[0]?.itemCount ?? 0; for (const u of units) S.mod(u, 'flatHp', n * v('Health')); },
  DA_FighterFlight: fighterFlight,
  DA_FighterFlightII: fighterFlight,
  DA_FocusedFire(S, { units, v }) { for (const u of units) S.mod(u, 'ad', v('AD')); repeat(S, v('Timer'), () => { for (const u of units) S.mod(u, 'ad', v('StackAD')); }); },
  DA_Pentakill19_GatheringStorm(S, { units, v, stored }) { const l = units.filter(u => u.traits.has('Pentakill')), gain = k => { for (const u of l) if (!u.dead) S.mod(u, 'flatHp', k * v('HealthPerSummon')); }; if (stored) gain(stored); S.onTeam(units[0].team, 'pentakillExecute', () => gain(1)); },
  DA_GroupHugI: groupHug('Silver'),
  DA_GroupHugII: groupHug('Gold'),
  DA_HeartOfSteel(S, { units, v, stored }) { for (const u of units) { const n = count(u, 'Steadfast Heart') * v('MaxHealthGain'); if (n) { if (stored) S.mod(u, 'flatHp', n * stored); S.every(u, v('SurvivePeriodInSeconds'), () => S.mod(u, 'flatHp', n)); } } },
  DA_HoldTheLine(S, { units, v }) { const n = inFront(units); for (const u of units) if (rowOf(u) >= 3) { S.mod(u, 'ad', n * v('AttackDamagePcntPerFrontLiner')); S.mod(u, 'ap', n * v('AbilityPowerPcntPerFrontLiner')); } },
  // How much Health a statue has isn't in the data, so it falls the moment it forms.
  DA_Classical19_CombatAugment(S, { units, v }) { const team = units[0].team; let left = v('NumAlliesToStatue'); S.onTeam(team, 'allyDeath', a => { if (left <= 0 || a.summoned) return; left--; for (const e of S.within(a.hex, 1, 1 - team)) S.captivate(a, e, v('CaptivateDuration')); }); },
  // The shield is sized by each ally's own max Health and lasts until it is broken (guesses).
  DA_InfinityProtection(S, { units, v }) { for (const h of units) if (count(h, 'Infinity Force')) for (const u of units) if (rowOf(u) === rowOf(h)) S.on(u, 'start', () => S.shield(h, u, v('HealthPercent') * u.maxHp)); },
  DA_InvestmentStrategyI: interest,
  DA_InvestmentStrategy: interest,
  DA_JeweledLotus_I(S, { units, v }) { for (const u of units) { S.mod(u, 'crit', v('CritChance_I') / 100); S.mod(u, 'precision', 1); } },
  // The same trait counts at any step on each side (guess).
  DA_KnowYourEnemy(S, { units, v, active, foes }) { const theirs = shared(foes).map(x => x.t.id), k = shared(active).some(x => theirs.includes(x.t.id)) ? v('SharedTraitDamageAmp') : v('DefaultDamageAmp'); for (const u of units) S.mod(u, 'amp', k); },
  DA_LateGameScaling(S, { units, v }) { for (const u of units) if (u.cost === v('ChampShopTier')) { S.mod(u, 'pctHp', v('ChampBuff') - 1); S.mod(u, 'as', v('ChampBuff') - 1); } },
  DA_LegionOfThrees(S, { units, v }) { for (const u of units) if (u.cost === 3 || u.items.some(emblem)) { S.mod(u, 'flatHp', v('HealthMaxAdd')); S.mod(u, 'as', v('AttackSpeedPercent') - 1); } },
  // options.huge lists the huge champions, and the rest are tiny. Without it, each run flips a coin for everyone.
  DA_MadScience(S, { units, v, opt }) { for (const u of units) if (opt.huge ? opt.huge.includes(u.name) : S.rand() < 0.5) { S.mod(u, 'pctHp', v('HugeMaxHP') - 1); both(S, u, v('HugeADAP')); } else { S.durability(u, 1 - v('TinyDurability')); S.mod(u, 'as', v('TinyAS') - 1); } },
  DA_MagicRoll: hugeify,
  DA_SlightlyMagicRoll: hugeify,
  DA_ExpectedUnexpectedness: hugeify,
  DA_MakeshiftArmorI: makeshift('Silver'),
  DA_MakeshiftArmorII: makeshift('Gold'),
  DA_NoScoutNoPivot(S, { units, v, stored }) { for (const u of units) { S.mod(u, 'pctHp', stored * v('PostCombatHealthBoost')); S.mod(u, 'ad', stored * v('PostCombatAdBoost')); S.mod(u, 'ap', stored * v('PostCombatApBoost')); } },
  DA_IonicSpark19_OurHeartsAligned(S, { units, v }) {
    const l = units.filter(u => u.traits.has('Ionic Spark')), need = v('ManaPerShield'); let spent = 0;
    for (const u of l) S.on(u, 'cast', x => { for (spent += x; spent >= need; spent -= need) for (const a of l) if (!a.dead) S.shield(null, a, v('ShieldPercentMaxHealth') * a.maxHp, v('Duration')); });
  },
  // Mana from all sources includes what the items give at the start, as Adaptive Helm showed.
  DA_PromisedProtection(S, { units, v }) { for (const u of units) if (count(u, "Protector's Vow")) { const k = v('IncomingManaIncreasePercentage'); S.mod(u, 'manaMult', k); S.mod(u, 'flatHp', v('FlatHP')); if (u.usesMana) u.mana += k * u.itemMana; } },
  DA_19_RareCollection(S, { units, v }) { const n = new Set(units.filter(u => u.make?.c.unlock).map(u => u.name)).size; for (const u of units) { S.mod(u, 'flatHp', n * v('Health')); S.mod(u, 'as', n * v('AttackSpeed')); } },
  DA_Retribution(S, { units, v }) { for (const u of units) if (count(u, 'Hand Of Justice') || count(u, 'Hand of Justice')) { S.mod(u, 'crit', v('CriticalStrikeChance')); S.mod(u, 'precision', 1); } },
  DA_DemonVision19_RockAllNite(S, { units, v }) {
    const team = units[0].team, l = units.filter(u => u.traits.has('Rock')); for (const u of l) { S.mod(u, 'ad', v('ArrivalAttackDamage') / 100); S.mod(u, 'ap', v('ArrivalAbilityPower') / 100); }
    S.onTeam(team, 'start', () => { const idol = S.units.find(u => u.team === team && u.name === 'Infernal Idol'); if (idol) S.every(idol, v('RampIntervalSeconds'), () => { for (const u of l) both(S, u, v('RampPercent') / 100); }); });
  },
  // Only the Health. The temporary item has to be on the champion in the fight file, so a champion with 3 items is taken only if there aren't two others (guess).
  DA_KDA19_RunningWild(S, { units, v }) {
    const full = u => (u.itemCount >= v('ItemThreshold') ? 1 : 0), l = units.filter(u => u.traits.has('K/DA') && !u.summoned).sort((a, b) => full(a) - full(b) || b.star - a.star || b.itemCount - a.itemCount || b.cost - a.cost);
    for (const u of l.slice(0, v('NumChampions'))) S.mod(u, 'flatHp', v('BonusHealth'));
  },
  // The data has 2.1 for "110% or more Ability Power", so it is read as 110% on top of the starting 100.
  DA_SeraphimsStaff(S, { units, v }) {
    for (const u of units) { const n = count(u, "Archangel's Staff"); if (!n) continue; let on = false; const go = () => { const k = S.apBonus(u) >= v('APThreshold') - 1 - 1e-9; if (k !== on) { on = k; S.mod(u, 'manaRegen', (k ? n : -n) * v('ManaPerSecond')); } }; S.on(u, 'start', () => { go(); S.every(u, 0.25, go); }); }
  },
  // The text only says "massively increased stats". These numbers are the ones listed with it in the data.
  DA_SoloLeveling(S, { units, v }) {
    const l = units.filter(u => !u.summoned), u = l[0]; if (l.length !== v('MaxTeamSize')) return;
    S.mod(u, 'flatHp', v('HealthBonus')); S.mod(u, 'ad', v('ADBonus') / 100); S.mod(u, 'ap', v('APBonus') / 100); S.mod(u, 'as', v('ASBonus') - 1); S.mod(u, 'amp', v('DamageAmpBonus')); S.mod(u, 'omnivamp', v('OmniVampBonus') / 100); S.mod(u, 'crit', v('Critbonus')); S.durability(u, 1 - v('DurabilityBonus'));
  },
  // The true damage is a share of what got through, like True Damage's own bonus (guess).
  DA_SoulAwakening(S, { units, v }) {
    const max = v('MaxStacksNum'); let full = false;
    repeat(S, v('IntervalLengthSeconds'), n => { for (const u of units) { S.mod(u, 'ad', v('CombatStartAdBoost')); S.mod(u, 'ap', v('CombatStartApBoost')); } full = n >= max; }, max);
    for (const u of units) S.on(u, 'dealt', i => { if (full && (i.kind === 'attack' || i.kind === 'ability')) S.damage(u, i.tgt, i.dealt * v('TrueDamage') / S.otGrowth, 'true', 'augment', { by: 'Soul Awakening' }); });
  },
  DA_Augment19_Manager_StakeholderMeeting: stakeholders,
  DA_Augment19_Manager_StakeholderMeetingLate: stakeholders,
  DA_StandUnited(S, { units, v, active }) { const n = shared(active).length; for (const u of units) { S.mod(u, 'ad', n * v('AttackDamagePercentagePerTrait')); S.mod(u, 'ap', n * v('AbilityPowerPerTrait')); } },
  // Rows 3 to 6 of the whole board. A second counts if the unit is in there when it ends (guess).
  DA_SubmitToThePit(S, { units, v }) { repeat(S, v('IntervalSeconds'), () => { for (const u of units) if (!u.dead && row(u.hex) >= 2 && row(u.hex) <= 5) both(S, u, v('AttackDamageAndAbilityPowerPerSecond')); }); },
  DA_TonsOfStatsI: tonsOfStats,
  DA_TonsOfStatsII: tonsOfStats,
  DA_TheGoldenDragon(S, { units, v }) { for (const u of units) if (count(u, "Mogul's Mail")) { S.mod(u, 'flatHp', v('BonusHealth')); S.durability(u, v('BonusDurability')); } },
  // The Tower stands where the fight's `others` puts it: { "name": "The Tower", "star": 1, "row": 4, "col": 4 }. Without that, setup.js puts it in the back row.
  DA_TheTower(S, { units, v }) { for (const t of units) if (t.name === 'The Tower') S.every(t, v('TowerAttackInterval'), () => { for (const e of S.nearest(t, S.enemies(t), v('TowerNumTargets'))) S.damage(t, e, v('MaxHealthDamageMultiplier') * e.maxHp, 'true', 'augment', { by: 'The Tower' }); }); },
  // options.stickTogether: the trait of the emblem it gave.
  DA_WeStickTogether(S, { units, v, opt }) { for (const u of units) if (u.traits.has(opt.stickTogether)) S.mod(u, 'as', v('Attackspeed') - 1); },
};

/** What the number in options.stored counts, for augments that grow from round to round. */
export const STORED = {
  DA_ComebackStory: 'player Health missing', DA_CookingPot: 'rounds since it was picked', DA_DeadlierBlades: 'takedowns stored on each Deathblade', DA_DeadlierCaps: "takedowns stored on each Rabadon's",
  DA_DemonVision19_Deathbringer: 'times the Idol has grown', DA_EarlyLearnings: 'player combats since it was picked', DA_Pentakill19_GatheringStorm: 'Pentakill executes so far', DA_HeartOfSteel: 'times each Steadfast Heart has grown (18 Health each)',
  DA_InvestmentStrategyI: 'interest earned since it was picked', DA_InvestmentStrategy: 'interest earned since it was picked', DA_NoScoutNoPivot: 'player combats since it was picked',
  DA_MagicRoll: 'times the dice gave Hugeify', DA_SlightlyMagicRoll: 'times the die gave Hugeify', DA_ExpectedUnexpectedness: 'times the dice gave Hugeify',
};
/** What is left out or has to be given, shown with a fight's other simplifications. */
export const AUGMENT_NOTES = {
  DA_Classical19_CombatAugment: 'The statues fall at once, because their Health is not in the data',
  DA_KDA19_RunningWild: 'The temporary items only count if they are on the champions in the fight',
};
export const AUGMENT_NEEDS = {
  DA_TheTower: T => (T.others ?? []).some(o => o.name === 'The Tower') || 'The Tower is put in the back row, because the fight does not say where it stands (others)',
  DA_WeStickTogether: T => !!T.options?.stickTogether || 'The fight has to say which trait it is (options.stickTogether)',
  DA_Augment19_Manager_StakeholderMeeting: T => !!(T.options?.moreSpotlights ?? T.options?.spotlight) || 'The fight has to say where the two extra lit hexes are (options.moreSpotlights)',
  DA_Augment19_Manager_StakeholderMeetingLate: T => !!(T.options?.moreSpotlights ?? T.options?.spotlight) || 'The fight has to say where the two extra lit hexes are (options.moreSpotlights)',
  DA_MadScience: T => !!T.options?.huge || 'Who is huge and who is tiny is random in each run (options.huge)',
};
