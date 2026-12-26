// Traits, by game id. f(S, { team, tier, units, members, v, opt, others }): v('Key') reads the
// patch file at this tier. Traits not listed here are reported as missing from the run.
import { DIST, fromSeat } from '../hex.js';
import { atTier } from './util.js';
const each = (l, f) => l.forEach(f);
const both = (S, u, x) => { S.mod(u, 'ad', x); S.mod(u, 'ap', x); };
const frontRows = u => { const r = (u.startHex / 7) | 0; return u.team === 0 ? r >= 2 : r <= 5; };

/** Ionic Spark (10), "Fans rush the stage!": groups of fans run over the board from about 1.6s and hurt every enemy they pass, three hits 0.1s
 *  apart per pass. Read from rounds 3-6 to 3-9 of agrim's Tocker's Trials run. Each hit is 23,333 / (75 + Magic Resist), so 233 with 25 of the
 *  Magic Resist ignored. Their paths aren't read, so every enemy gets passes of its own at random moments, about one a second (guess). */
const FANS = { damage: 233.3, ignored: 25, from: 1.6, spread: 2, gap: 0.6, hits: 3, every: 0.1 };
function rushTheStage(S, team) {
  const pass = u => { if (u.dead) return; for (let k = 0; k < FANS.hits; k++) S.after(k * FANS.every, () => S.damage(null, u, FANS.damage, 'magic', 'item', { by: 'Fans', ignoreFlat: FANS.ignored })); S.after(FANS.gap * (0.5 + S.rand()), () => pass(u)); };
  for (const u of S.units) if (u.team !== team) S.after(FANS.from + FANS.spread * S.rand(), () => pass(u));
}

export const TRAITS = {
  DA_Arcanist19: (S, { units, members, v }) => each(units, u => S.mod(u, 'ap', v(members.includes(u) ? 'ArcanistAP' : 'NonArcanistAP'))),
  DA_Bodyguard19: (S, { team, units, members, v }) => {
    const all = v('NonBodyguardDefenses'), own = v('BodyguardDefensees');
    each(units, u => { const k = members.includes(u) ? own : all; S.mod(u, 'armor', k); S.mod(u, 'mr', k); });
    let on = true; // the team's share lasts while a Bodyguard lives
    S.onTeam(team, 'allyDeath', () => { if (on && members.every(m => m.dead)) { on = false; each(units, u => { S.mod(u, 'armor', -all); S.mod(u, 'mr', -all); }); } });
  },
  DA_Choreographer19: (S, { units, members, v }) => each(units, u => {
    const m = members.includes(u) ? v('ChoreographerPercentMult') : 1;
    if (frontRows(u)) S.on(u, 'start', () => S.shield(u, u, m * v('Shield'))); else S.mod(u, 'amp', m * v('DamageAmp'));
  }),
  DA_Virtuosos19: (S, { team, members, v }) => {
    S.captivateWeak[team] = v('CaptivateDamageReduction'); each(members, u => S.mod(u, 'amp', v('VirtuosoDA')));
    let held = 0; const step = v('DATickCheckRate'), per = v('SecondsPerDA'), gain = v('DAFromCaptivating');
    const tick = () => { if (S.over) return; for (const e of S.units) if (e.team !== team && !e.dead && e.captivatedUntil > S.time) { held += step; if (held >= per) { held -= per; each(members, u => S.mod(u, 'amp', gain)); } } S.after(step, tick); };
    S.after(step, tick);
    const heal = v('VirtuosoHeal'), n = v('NumVirtuososToHeal');
    if (heal > 0) S.onTeam(team, 'enemyDeath', e => { if (e.captivatedUntil > S.time) each(members.filter(u => !u.dead).sort((a, b) => S.frac(a) - S.frac(b)).slice(0, n), u => S.heal(u, u, heal * u.maxHp)); });
  },
  DA_Collab19: (S, { members, v }) => each(members, u => {
    let n = 0; const need = v('CollabDamageInstancesToTrigger'), k = v('CollabInspiredADAP');
    const go = () => { if (++n === need) both(S, u, k); }; S.on(u, 'dealt', go); S.on(u, 'taken', go);
  }),
  DA_EDM19: (S, { members }) => each(members, u => { u.edm = true; }),
  DA_Encore19: (S, { members, v }) => each(members, u => { u.encore = v('RecastEffectiveness'); }),
  // The bigger bonus counts before the first ability lands: Renekton's first spins (251 in 2-5, 178 in 3-1) only fit his Health with it.
  DA_Frontman19: (S, { units, members, v }) => {
    each(units, u => S.mod(u, 'flatHp', v('AllyMaxHealth')));
    each(members, u => { S.mod(u, 'pctHp', v('TitanPreCast')); let done = false; S.on(u, 'castStart', () => { if (!done) { done = true; S.mod(u, 'pctHp', v('TitanPostCast') - v('TitanPreCast')); } }); });
  },
  DA_Heavenscale19: (S, { members, v, opt }) => each(members, u => { const k = v('HeavenscaleStats') * opt.level; both(S, u, k / 100); S.mod(u, 'armor', k); S.mod(u, 'mr', k); S.mod(u, 'pctHp', v('HeavenscaleHPPercent') * opt.level); }),
  DA_Heartsteel19: (S, { units, members, v, count }) => {
    const more = 1 + (count >= 7 ? v('StanPercentIncrease') : 0), has = n => members.some(u => u.name === n);
    each(units, u => {
      const m = (members.includes(u) ? more : 1) * (1 + (u.heartsteelMore ?? 0));
      if (has('Kayn')) S.mod(u, 'ad', m * v('KaynAD')); if (has('Alune')) S.mod(u, 'ap', m * v('AluneAP')); if (has('Sett')) S.mod(u, 'flatHp', m * v('SettHealth'));
      if (has("K'Sante")) { S.mod(u, 'armor', m * v('KSanteArmorMR')); S.mod(u, 'mr', m * v('KSanteArmorMR')); }
      if (has('Yone')) S.mod(u, 'omnivamp', m * v('YoneOmnivamp')); if (has('Aphelios')) S.mod(u, 'as', m * v('ApheliosAS')); if (has('Ezreal')) S.mod(u, 'crit', m * v('EzrealCritChance')); if (has('Sona')) S.mod(u, 'healMult', m * v('SonaHealShieldPower'));
    });
  },
  DA_Hitmaker19: (S, { members, v }) => {
    const top = members.slice().sort((a, b) => b.itemCount - a.itemCount || b.star - a.star).slice(0, Math.round(v('NumHitmakers')) || 1);
    each(members, u => S.mod(u, 'ad', v('BaseAD') + (top.includes(u) || u.items.includes('Hitmaker Emblem') ? v('BonusAD') : 0)));
  },
  // The data also has Attack Speed and Health per Hype level, but the text doesn't mention them and nine recorded fights rule them out: without them
  // the casts of Ziggs, Lulu and Tristana land within 0.1s or so, and the damage that beat a Hyperpop team is too little to get through the extra Health.
  DA_GlitterBomb19: (S, { members, v }) => each(members, u => { S.mod(u, 'flatHp', v('BaseHealth')); S.mod(u, 'as', v('BaseAttackSpeed')); }),
  // Read from agrim's Ionic Spark game (14 fights). Letters go to every member at 5.8s and then every 4s. From tier 5 the fans also send one
  // personal gift every 4s from 2.8s, each time to a member who hasn't had one: most items first, and AD for Attack champions.
  DA_IonicSpark19: (S, { members, tier, v }) => {
    const gap = v('LetterFrequency'), repeat = (at, f) => S.after(at, () => { f(); repeat(gap, f); });
    each(members, u => S.mod(u, 'flatHp', v('BonusHealth')));
    repeat(5.8, () => each(members, u => { if (!u.dead) { S.heal(u, u, v('LetterHealPercent') * u.maxHp); S.mod(u, 'as', v('LetterASGain')); } }));
    if (tier >= 4) rushTheStage(S, members[0].team);
    if (tier < 2) return;
    const waiting = members.map(u => ({ u, rank: 10 * u.itemCount + (u.role === 'Tank' ? 0 : 1) + S.rand() / 2 })).sort((a, b) => b.rank - a.rank).map(x => x.u);
    repeat(2.8, () => { const k = waiting.findIndex(u => !u.dead); if (k < 0) return; const [u] = waiting.splice(k, 1); S.mod(u, u.magic ? 'ap' : 'ad', v(u.magic ? 'PersonalGiftAP' : 'PersonalGiftAD')); });
  },
  DA_Jazz19: (S, { units, members, v, tier, activeTraits }) => each(units, u => { const m = activeTraits * (tier >= 3 && members.includes(u) ? 1 + v('JazzChampionBonus') : 1) * (1 + (u.jazzMore ?? 0)); S.mod(u, 'pctHp', m * v('JazzHealthPercent')); S.mod(u, 'amp', m * v('JazzDamageAmp')); }),
  DA_Juggernaut19: (S, { members, v }) => { const lo = v('MinFrontmanDurability'), hi = v('MaxFrontmanDurability'); each(members, u => S.on(u, 'reduce', () => lo + (hi - lo) * (1 - S.frac(u)))); },
  DA_RnB19: (S, { units, members, tier, v }) => {
    const p = v('AbilityDamageBlocked'); each(units, u => S.on(u, 'reduce', (src, kind) => kind === 'ability' ? p : 0)); if (tier < 2) return;
    const best = n => members.filter(u => u.name === n).sort((a, b) => b.star - a.star || b.itemCount - a.itemCount)[0], mel = best('Mel'), rell = best('Rell'); if (!mel || !rell) return;
    mel.soulLink = { to: rell, share: v('DamageRedirection') }; const h = v('MelGunblade'); S.on(mel, 'dealt', i => S.heal(mel, rell, h * i.lost));
  },
  DA_Pentakill19: (S, { team, members, tier, v }) => {
    each(members, u => both(S, u, v('ADAP'))); let left = Math.round(v('NumGhouls')); const at = v('ExecuteThreshold');
    let first = true;
    S.onTeam(1 - team, 'taken', i => {
      const e = i.tgt; if (left <= 0 || e.dead || !(e.hp > 0) || S.frac(e) >= at) return;
      left--; const { hex } = e; S.execute(members.find(m => !m.dead) ?? null, e); S.fireTeam(team, 'pentakillExecute');
      if (S.over || !e.dead) return; const maiden = tier >= 3 && first; first = false; (maiden ? ironMaiden : ghoul)(S, team, hex);
    });
  },
  // The game files also list an effect for each instrument (Bongos, Rainstick and so on). agrim has
  // never seen them in game, so only the trait text counts.
  DA_OceanSong19: (S, { team, units, members, v, opt }) => {
    const spots = (opt.instruments ?? []).map(i => ({ ...i, hex: fromSeat(team, i.row, i.col) }));
    const beside = i => units.filter(u => DIST[u.startHex][i.hex] <= 1), empowered = [...new Set(spots.flatMap(beside))];
    each(empowered, u => {
      const own = members.includes(u); if (own) S.mod(u, 'as', v('AttackSpeed'));
      S.after(S.R.trait_clock_start, () => S.every(u, v('RegenEveryXSeconds'), () => { S.heal(u, u, v('HPRegen') * u.maxHp); if (own) S.gainMana(u, v('ManaRegen'), { grant: true }); }));
    });
    if (v('OceanBreezeHealing') > 0) each(members, u => S.every(u, v('OceanBreezeAfterXSeconds'), () => { S.heal(u, u, v('OceanBreezeHealing') * u.maxHp); S.gainMana(u, v('OceanBreezeMana'), { grant: true }); }));
  },
  // Prodigies get the team's Mana as well as their own. Inferred from Neeko's five casts in 3-1 of the December 23 game (3.7, 7.8, 12.0, 15.8, 20.5s).
  DA_Prodigy19: (S, { units, members, v }) => {
    each(units, u => S.mod(u, 'manaRegen', v('AllyBonusManaRegen') + (members.includes(u) ? v('ProdigyBonusManaRegen') : 0)));
    const h = v('PercentDamageAllyHeal'); // tier 5. The panel gives the healing to the Prodigy who dealt the damage
    if (h > 0) each(members, u => S.on(u, 'dealt', i => { if (i.kind !== 'ability') return; const a = S.allies(u).sort((x, y) => S.frac(x) - S.frac(y))[0]; if (a) S.heal(u, a, h * i.lost); }));
  },
  DA_Renegade19: (S, { members, v }) => each(members, u => { S.mod(u, 'precision', 1); S.mod(u, 'crit', v('CritChance')); S.mod(u, 'critDmg', v('CritDamage')); if (v('Durability') > 0) S.durability(u, v('Durability')); }),
  DA_KDA19: (S, { members, v, tier }) => {
    const m = tier >= 4 ? v('PreviousTraitBoost') : 1, half = v('MidCombatTrigger');
    const drop = () => {
      if (S.over) return; const on = members.filter(u => !u.dead);
      if (tier >= 1) each(on, u => { u.maxManaMult *= 1 - m * v('ManaReduction'); });
      if (tier >= 2) each(on, u => S.shield(u, u, m * v('MaxHealthShield') * u.maxHp, v('ShieldDuration')));
      if (tier >= 3) each(on, u => S.decaying(u, 'as', m * v('DecayingAS'), v('ASDuration')));
      const foes = members.length ? S.units.filter(e => e.team !== members[0].team && !e.dead) : [];
      if (tier >= 5) each(foes, e => S.stun(on[0], e, v('StunDuration')));
      if (tier >= 6) each(foes, e => S.every(e, 1, () => S.damage(on[0] ?? null, e, v('PercentMaxHealthDamage') * e.maxHp / v('DamageOverSeconds'), 'magic', 'trait'), v('DamageOverSeconds')));
    };
    // Seen in agrim's round 2-5: the shields came at 0 and again at 8.0 seconds. The cheaper casts come again too: Evelynn
    // needs 4, 4, 3, 3 and 4 attacks for her five casts, which one 8% cut can't give and a second one at 8s does.
    S.onTeam(members[0].team, 'start', drop); S.after(S.R.trait_clock_start + half, drop);
  },
  DA_Mosher19: (S, { members, v }) => each(members, u => {
    let k = 1; S.mod(u, 'as', v('AttackSpeed')); S.mod(u, 'omnivamp', v('Omnivamp'));
    S.on(u, 'start', () => S.every(u, 0.25, () => { const n = 1 + v('IncreaseMaxBasedOnMissingHealth') * (1 - S.frac(u)); S.mod(u, 'as', (n - k) * v('AttackSpeed')); S.mod(u, 'omnivamp', (n - k) * v('Omnivamp')); k = n; }));
  }),
  DA_Swiftstriker19: (S, { units, members, v }) => { each(units, u => S.mod(u, 'as', v('TeamAS'))); each(members, u => S.every(u, v('Period'), () => S.mod(u, 'as', v('SwiftieAS')), v('Stacks'))); },
  DA_Trickshot19: (S, { members, v }) => {
    const n = Math.round(v('NumRichochets')), p = v('RichochetDamage');
    each(members, u => S.on(u, 'dealt', i => {
      if ((i.kind !== 'attack' && i.kind !== 'ability') || i.opt.ricochet || !(i.raw > 0)) return;
      const hop = (from, dmg, left, seen) => { const e = S.nearest(from, S.enemies(u).filter(k => S.targetable(k) && !seen.includes(k)))[0]; if (!e || left <= 0) return; S.projectile(from, e, k => { S.damage(u, k, dmg, i.type, 'ability', { ricochet: true, noCrit: true, noAmp: true, by: 'Trickshot' }); hop(k, dmg * p, left - 1, [...seen, k]); }, { look: 'small' }); };
      hop(i.tgt, i.raw * p, n, [i.tgt]);
    }));
  },
  // options.mysticalInstruments: how many Mystical Instruments the player holds.
  DA_Malzahar19_UniqueTrait: (S, { team, v, opt }) => { const k = v('UniqueTrait_APPerInstrument') * (opt.mysticalInstruments ?? 0); for (const u of S.units) if (u.team === team) S.mod(u, 'ap', k * (u.name === 'Malzahar' ? 1 + v('UniqueTrait_MalzaharBonusAPPercent') : 1)); },
  // The Infernal Idol's star level is the trait's step. His Health grows 35% with each star level among the Rock champions, on top
  // of each other: in 3-6 of the third recording Zoe's 551 takes him from 100% to 52%, which fits 1,163 (4 stars). Enemies pick him
  // like a Tank: with that, everyone's Health in 3-6 follows the recording for its first 20 seconds.
  DA_DemonVision19: (S, { team, members, tier, v, opt }) => {
    const star = Math.min(4, tier), stars = members.reduce((n, m) => n + m.star, 0);
    const u = S.addUnit({ ...IDOL, team, star, hex: opt.idolHex, hp: IDOL.hp * (1 + IDOL.hpPerStarLevel) ** stars, ad: IDOL.ad[star - 1], summoned: true, ...(tier >= 3 ? { startingMana: 10, maxMana: 70, ability: hellraiser(star) } : {}) });
    u.ignoreResist = 1; // 32, 33 and 40 a hit in 3-6, which is 40 and 50 less only the enemy's 18 to 20% damage reduction; 23 fights agree
    S.on(u, 'attack', a => { if (u.attackCount % 3) return; a.hits = t => {
      const line = S.onLine(u, t, 2); if (!line.includes(t)) line.push(t);
      for (const e of line) S.damage(u, e, S.ad(u, IDOL.slam[star - 1]), 'physical', 'ability'); S.heal(u, u, S.ap(u, IDOL.slamHeal[star - 1]));
    }; });
    if (tier >= 2) each(members, m => S.on(m, 'dealt', i => { if (!u.dead) S.heal(u, u, v('HealPercent') * i.dealt); }));
    if (tier >= 4) { // the bolts repeat what Rock champions dealt since the last ones
      let dealt = 0; each(members, m => S.on(m, 'dealt', i => { dealt += i.dealt; }));
      S.after(S.R.trait_clock_start, () => S.every(u, v('DamageRepeatDuration'), () => { const x = v('DamageRepeatPercent') * dealt; dealt = 0; for (const e of S.nearest(u, S.enemies(u).filter(k => S.targetable(k)), v('DamageRepeatNumTargets'))) S.damage(u, e, x, 'magic', 'trait', { by: 'Rock', ignoreResist: 0 }); }));
    }
  },
  // Unspent Decibels fill Health first, then Attack Damage, then Ability Power. A fight can give its own mix as options.mixer.
  DA_Illbeats19: (S, { units, members, v, opt }) => {
    let left = v('Remix'); const fill = {}; for (const k of ['health', 'ad', 'ap']) { fill[k] = opt.mixer ? opt.mixer[k] ?? 0 : Math.min(left, v('MaxRemixPerChannel')); left -= fill[k]; }
    each(units, u => { for (const [k, stat] of [['health', 'pctHp'], ['ad', 'ad'], ['ap', 'ap']]) S.mod(u, stat, MIXER[k][fill[k]] / 100 * v('StatMult') * (members.includes(u) ? 1 : v('SelflessStatMult'))); });
  },
  // The spotlight is in the back right corner (SPOTLIGHT in setup.js). options.spotlight moves it. options.moreSpotlights: the two that Stakeholder Management adds.
  DA_Manager19: (S, { units, v, spotlit }) => {
    for (const u of units) if (spotlit.includes(u.startHex)) { const m = 1 + (u.managerMore ?? 0), go = () => { both(S, u, m * v('ADAP')); S.gainMana(u, m * v('Mana')); }; S.on(u, 'start', () => { go(); S.every(u, v('Interval'), go); }); }
  },
  DA_TrueDamage19: (S, { members, v, opt }) => { if ((opt.trueDamageSide ?? 'A') === 'A') each(members, u => S.on(u, 'dealt', i => { if ((i.kind === 'attack' || i.kind === 'ability') && i.type !== 'true') S.damage(u, i.tgt, i.dealt * v('SideB_BonusTDPercent') / S.otGrowth, 'true', 'trait', { by: 'True Damage' }); })); },
};
/** The Infernal Idol. Source: game-data/data/other_units.json. */
const IDOL = { name: 'Infernal Idol', role: 'Tank', hp: 350, hpPerStarLevel: 0.35, ad: [40, 60, 110, 175], slam: [50, 75, 115, 175], slamHeal: [30, 50, 85, 120], attackSpeed: 0.7, armor: 60, mr: 60, crit: 0.25, critDmg: 1.4, range: 1 };
/** His ability from Rock (5): a line of fire through as many enemies as he can hit, each taking 40% less than the one before, and a heal. */
const BLAST = { damage: [0, 0, 450, 650], heal: [0, 0, 200, 275], lessPerEnemy: 0.4 };
const hellraiser = star => ({ name: 'Hellraiser', run(S, u) {
  let line = []; for (const e of S.enemies(u)) { const l = S.onLine(u, e); if (l.length > line.length) line = l; }
  line.forEach((e, k) => S.damage(u, e, S.ap(u, BLAST.damage[star - 1]) * (1 - BLAST.lessPerEnemy) ** k, 'magic', 'ability', { ignoreResist: 0 })); S.heal(u, u, S.ap(u, BLAST.heal[star - 1]));
} });
/** What Pentakill summons where it executes an enemy. Health is by stage. Source: game-data/data/other_units.json. */
const GHOUL = { name: 'Pentakill Ghoul', role: 'Summon', star: 1, ad: 25, attackSpeed: 0.8, armor: 30, mr: 30, crit: 0.25, critDmg: 1.4, range: 1, summoned: true }, GHOUL_HEALTH = [[1, 300], [2, 300], [4, 500], [6, 800]], GHOUL_FRENZY = { as: 2, time: 4 };
const MAIDEN = { name: 'The Iron Maiden', role: 'Summon', star: 1, ad: 140, attackSpeed: 0.8, armor: 80, mr: 80, crit: 0.25, critDmg: 1.4, range: 2, summoned: true }, MAIDEN_HEALTH = [[1, 1000], [2, 1200], [3, 1300], [4, 1750], [5, 2500], [6, 3000]], SCREAM = { kills: 5, as: 0.3 };
/** Puts a unit on a hex during the fight, or on the nearest free one. */
const join = (S, team, hex, o, health) => { const h = S.freeHexNear(hex); if (h < 0) return null; const u = S.addUnit({ ...o, team, hex: h, hp: atTier(health, Math.min(S.stage, 6)) }); S.ev('summon', { v: u.i, hex: h }); return u; };
function ghoul(S, team, hex) { const u = join(S, team, hex, GHOUL, GHOUL_HEALTH); if (u) S.decaying(u, 'as', GHOUL_FRENZY.as, GHOUL_FRENZY.time); }
/** Her scream comes once, after her team's fifth kill since she joined (guess: the text says she can be dead by then, so they can't all be her own). */
function ironMaiden(S, team, hex) {
  const u = join(S, team, hex, MAIDEN, MAIDEN_HEALTH); if (!u) return; let kills = 0;
  S.onTeam(team, 'enemyDeath', () => { if (++kills !== SCREAM.kills) return; S.after(0, () => { if (S.over) return; if (u.dead) S.revive(u); else S.heal(u, u, u.maxHp - u.hp); for (const a of S.allies(u)) S.mod(a, 'as', SCREAM.as); }); });
}
/** Illbeats: percent of each stat for 0 to 10 Decibels. Source: game-data/data/traits.json, reward_tables. */
const MIXER = {
  health: [0, 1.8, 3.6, 5.2, 6.8, 8.4, 10, 11.6, 13.2, 14.6, 16],
  ad: [0, 3.5, 7, 10.2, 13.4, 16.2, 19, 21.5, 24, 26, 28],
  ap: [0, 3.2, 6.4, 9.4, 12.4, 14.9, 17.4, 19.7, 22, 24, 26],
};
/** Traits whose steps are missing from the data. Source: game-data/reference. */
export const TRAIT_STEPS = { DA_OceanSong19: [3, 5, 7] };
export const TRAIT_NOTES = {
  DA_KDA19: 'The 21-star upgrade is not included', DA_OceanSong19: 'The instruments have no effects of their own, only the trait\'s',
  DA_IonicSpark19: 'Personal gifts (5): AP for Magic champions, and the order among members with equally many items, are guesses. At 10, which enemies the fans run over and when is a guess: each gets about one pass a second', DA_Pentakill19: 'Ghouls join at once, on the hex of the enemy they replace, and always hit like a 1-star (guesses). The Iron Maiden (7) screams after her team\'s fifth kill since she joined (guess)',
  DA_Virtuosos19: 'Bench rewards are ignored',
  DA_Malzahar19_UniqueTrait: 'Only works if the fight says how many Mystical Instruments the player holds (options.mysticalInstruments)',
  DA_DemonVision19: 'His blast at Rock (5) and bolts at Rock (7) are from the texts only. That the blast is magic damage and loses 40% again with every enemy, and that each bolt carries the full 18%, are guesses',
  DA_Illbeats19: 'Decibels go to Health first unless the fight gives a mix (options.mixer)',
  DA_TrueDamage19: 'A-Side is assumed unless the fight says otherwise. Bonus is based on damage after defences (guess)', DA_Heartsteel19: 'A Bias upgrade only works if the fight names the Bias',
  DA_Heavenscale19: 'Scroll of The Beast works as an item. Scroll of Heavenly Prayer gives a random item each round, so the fight has to list that item',
};
