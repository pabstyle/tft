// Turns a fight file and a patch file into a ready Fight, and lists everything that was simplified.
import { Fight } from './engine.js';
import { DIST, fromSeat } from './hex.js';
import { CHAMPIONS } from './content/champions.js';
import { standinCast } from './content/standin.js';
import { ITEMS, ITEM_NOTES, BOOSTS, EMBLEMS_MISSING, STATS_ONLY, plainId, statLine } from './content/items.js';
import { TRAITS, TRAIT_NOTES, TRAIT_STEPS } from './content/traits.js';
import { AUGMENTS, DUMMY, TOWER } from './content/augments.js';
import { AUGMENT_NEEDS, AUGMENT_NOTES, STORED } from './content/augments_more.js';
import { GIFT_NOTES, NO_FIGHT_EFFECT } from './content/augments_none.js';
import { HEROES, strongest } from './content/heroes.js';
import { atStar, atTier, forPatch } from './content/util.js';

/** Join a rules file with whatever it extends, then apply overrides such as { cast_time: 0.4 }. */
export function resolveRules(files, id, overrides = {}) {
  const f = files[id]; if (!f) throw new Error(`No rules called "${id}". There are: ${Object.keys(files).join(', ')}`);
  const base = f.extends ? resolveRules(files, f.extends).detail : {}, detail = { ...base, ...f.rules };
  for (const [k, value] of Object.entries(overrides)) { if (!(k in detail)) throw new Error(`No rule called "${k}"`); detail[k] = { ...detail[k], value, status: 'override' }; }
  return { id, detail, values: Object.fromEntries(Object.entries(detail).map(([k, r]) => [k, r.value])) };
}

export const HERO_NAMES = { DA_Renekton19_HeroAugment: 'Lifeguard on Duty', DA_Olaf19_HeroAugment: 'Axe Crescendo', DA_Elise19_HeroAugment: 'Bite Marks', DA_Lillia19_HeroAugment: "Dancin' n' Prancin'", DA_Kennen19_HeroAugment: "He's Electric", DA_Sett19_HeroAugment: 'Punch Line', DA_Annie19_HeroAugment: "Tibbers! I Can't See the Stage" };
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
function finder(list, what) {
  const by = new Map(); for (const x of list) { by.set(norm(x.id), x); if (!by.has(norm(x.name))) by.set(norm(x.name), x); }
  return name => { const x = by.get(norm(name)); if (x) return x; const near = list.filter(k => norm(k.name).includes(norm(name))).map(k => k.name); throw new Error(`No ${what} called "${name}"${near.length ? `. Did you mean ${near.slice(0, 4).join(', ')}?` : ''}`); };
}

/** A champion's own traits plus any from emblems. */
export function unitTraits(c, items, patch) {
  const traits = [...c.traits];
  for (const it of items) if (/ Emblem$/.test(it.name)) { const t = patch.traits.find(k => norm(k.name) === norm(it.name.replace(/ Emblem$/, ''))); if (t && !traits.includes(t.name)) traits.push(t.name); }
  return traits;
}
/** The same, with the trait of the band a Sona features (Producer). */
export function boardTraits(c, items, patch, sonaBand) {
  const traits = unitTraits(c, items, patch); if (c.name !== 'Sona' || !sonaBand) return traits;
  const t = patch.traits.find(k => k.type === 'band' && norm(k.name) === norm(sonaBand)); if (!t) throw new Error(`No band called "${sonaBand}"`);
  return traits.includes(t.name) ? traits : [...traits, t.name];
}
/** Every trait on a team with its count, the steps it has, and the tier reached (0 = not active). */
export function teamTraits(units, patch) {
  const count = new Map(), seen = new Set();
  for (const u of units) for (const t of u.traits) { const k = u.name + '|' + t; if (!seen.has(k)) { seen.add(k); count.set(t, (count.get(t) ?? 0) + 1); } }
  return [...count].flatMap(([name, n]) => {
    const t = patch.traits.find(k => k.name === name); if (!t) return [];
    const steps = TRAIT_STEPS[t.id] ?? [...new Set(t.tiers.map(x => x.units))].filter(x => x > 0);
    // K/DA counts star levels instead of champions.
    const total = name === 'K/DA' ? units.filter(u => u.traits.includes(name)).reduce((a, u) => a + u.star, 0) : n;
    return [{ t, steps, count: total, tier: steps.filter(x => x <= total).length }];
  });
}
/** How complete a champion is in the sim: 'built', 'partial', 'simple' or 'attacks'. */
export function buildStatus(c, patch) {
  const own = forPatch(CHAMPIONS[c.id], patch.patch); if (own) return own.status;
  return standinCast(c.ability.text, c.id) && c.stats.max_mana > 0 && !c.role.endsWith('Specialist') ? 'simple' : 'attacks';
}

/** What a team's fight leaves out about one of its augments, or what it would need to say. */
function augmentNote(name, a, T) {
  if (GIFT_NOTES[name]) return T.others?.length && / Dummy /.test(GIFT_NOTES[name]) ? '' : GIFT_NOTES[name];
  const need = AUGMENT_NEEDS[a?.id]?.(T), counts = STORED[a?.id];
  return [AUGMENT_NOTES[a?.id], need === true ? '' : need, counts && T.options?.stored?.[name] === undefined ? `Counts as 0 ${counts}, since the fight gives no number (options.stored)` : ''].filter(Boolean).join('. ');
}
/** Where the Manager spotlight always is, from its player's own view: the back row's right corner (agrim, December 26, 2026, and all 11 recorded boards that note one). */
export const SPOTLIGHT = { row: 4, col: 7 };
/** Where the things a team's traits summon before a fight stand: Beach Pop's instruments (one from its first step, two from its second) and
 *  Rock's Infernal Idol. They come with the trait and only with it (agrim, December 26, 2026). `given` holds hexes the player chose, as
 *  { instruments, idol }. Anything without a free one gets a place here: an instrument next to as many champions it isn't helping yet as
 *  possible, Beach Pop's first, and the Idol in front near the middle. Players put them in all sorts of places, so that is only a start.
 *  units: [{ row, col, traits }]. tiers: trait name to tier. taken: other hexes that aren't free. */
export function traitSummons(units, tiers, given = {}, taken = []) {
  const at = p => fromSeat(0, p.row, p.col), used = new Set([...units, ...taken].map(at)), spots = [], out = { instruments: [], idol: null };
  for (const c of [4, 3, 5, 2, 6, 1, 7]) for (const row of [1, 2, 3, 4]) spots.push({ row, col: c });
  const put = p => { used.add(at(p)); return { ...p }; }, open = p => p && !used.has(at(p)), n = Math.min(2, tiers['Beach Pop'] ?? 0);
  const held = (given.instruments ?? []).slice(0, n).map(p => (open(p) ? put(p) : null)); while (held.length < n) held.push(null); // the chosen hexes first
  const idol = tiers.Rock && open(given.idol) ? put(given.idol) : null;
  const beside = p => units.filter(u => DIST[at(u)][at(p)] <= 1), helped = new Set(held.filter(Boolean).flatMap(beside));
  out.instruments = held.map(p => {
    if (p) return p; let best = null, most = -1;
    for (const q of spots) if (open(q)) { const l = beside(q).filter(u => !helped.has(u)), k = l.length + 10 * l.filter(u => u.traits.includes('Beach Pop')).length; if (k > most) { most = k; best = q; } }
    if (!best) return null; beside(best).forEach(u => helped.add(u)); return put(best);
  }).filter(Boolean);
  if (tiers.Rock) out.idol = idol ?? (p => p && put(p))(spots.slice().sort((a, b) => a.row - b.row).find(open)) ?? null;
  return out;
}
/** Everything about a fight that doesn't change between runs. */
export function prepare(spec, patch, ruleFiles, overrides = {}) {
  const rules = resolveRules(ruleFiles, spec.rules ?? patch.rules, { ...(spec.rule_overrides ?? {}), ...overrides });
  const champ = finder(patch.champions, 'champion'), item = finder(patch.items, 'item');
  const notes = { standin: new Map(), partial: new Map(), items: new Set(), itemNotes: new Map(), traits: new Map(), augments: [], augmentNotes: new Map() };
  const teams = ['a', 'b'].map((side, team) => {
    const T = spec[side]; if (!T?.units?.length) throw new Error(`Team ${side} has no units`);
    const heroOf = new Map(); // hero augments change one unit
    for (const n of T.augments ?? []) { const a = Object.keys(HEROES).find(id => HERO_NAMES[id] === n), h = a && HEROES[a]; if (!h) continue;
      const s = strongest(T.units.map(o => ({ o, id: champ(o.champion).id, star: o.star ?? 1, items: o.items?.length ?? 0 })), h.champion); if (s) heroOf.set(s.o, h); }
    const units = T.units.map(o => {
      const hero = heroOf.get(o), base = champ(o.champion), c = hero ? { ...base, role: hero.role, stats: hero.stats, values: hero.values, ability: hero.ability } : base, star = o.star ?? 1; if (![1, 2, 3].includes(star)) throw new Error(`${c.name}: star must be 1, 2 or 3`);
      const items = (o.items ?? []).map(item); if (items.length > 3) throw new Error(`${c.name} has more than 3 items`);
      const traits = boardTraits(c, items, patch, T.options?.sonaBand);
      const own = hero ?? forPatch(CHAMPIONS[c.id], patch.patch); let ability = null;
      if (own) { if (own.cast) ability = { name: c.ability.name, ...own.cast }; if (own.status === 'partial') notes.partial.set(c.name, own.notes); }
      else {
        const s = standinCast(c.ability.text, c.id); if (s && c.stats.max_mana > 0) ability = { name: c.ability.name, ...s };
        notes.standin.set(c.name, !ability || c.role.endsWith('Specialist') ? 'attacks only' : 'simple version of its ability');
      }
      const v = key => { const p = c.values[key]; if (!p) throw new Error(`${c.name} has no value "${key}" in patch ${patch.patch}`); return atStar(p, star); };
      const run = ability && own?.cast ? { ...ability, run: (S, u, t) => own.cast.run(S, u, t, v) } : ability;
      const effectOf = it => {
        const id = plainId(it.id), f = forPatch(ITEMS[id], patch.patch);
        const line = statLine(it.stats); if (STATS_ONLY.has(id)) return { line };
        if (!f) { if (EMBLEMS_MISSING[id] || !/ Emblem$/.test(it.name)) notes.items.add(it.name); return { line }; }
        const iv = (...ks) => { for (const k of ks) if (it.values[k]) return it.values[k][0][1]; throw new Error(`${it.name} has no value "${ks[0]}"`); };
        iv.stage = (k, stage) => atStar(it.values[k], stage);
        // A radiant version can hold different numbers. If one is missing, keep just the stats.
        if (id !== it.id) { try { dryRun(f, iv); } catch { notes.items.add(it.name); return { line }; } }
        return { line, f, iv };
      };
      const effects = items.map(effectOf); for (const it of items) if (ITEM_NOTES[plainId(it.id)]) notes.itemNotes.set(it.name, ITEM_NOTES[plainId(it.id)]);
      for (const it of (o.consumables ?? []).map(item)) { // used on this champion in an earlier round, so they take no item slot
        if (!BOOSTS[it.id]) throw new Error(`${it.name} doesn't raise a champion's stats`);
        effects.push({ line: BOOSTS[it.id].map(([stat, k, off = 0]) => [stat, it.values[k][0][1] - off]) });
      }
      return { c, star, traits, effects, items, own, v, ability: run, hex: fromSeat(team, o.row, o.col) };
    });
    const active = [];
    for (const { t, steps, tier, count } of teamTraits(units.map(u => ({ name: u.c.name, star: u.star, traits: u.traits })), patch)) {
      if (t.type === 'unique' && !TRAITS[t.id]) { if (!units.some(u => u.own?.ownTrait && u.traits.includes(t.name))) notes.traits.set(t.name, 'unique trait, not included'); continue; }
      if (!tier && steps.length) continue;
      const f = forPatch(TRAITS[t.id], patch.patch);
      active.push({ t, tier, count, f });
      if (!f) notes.traits.set(t.name, 'not included'); else if (TRAIT_NOTES[t.id]) notes.traits.set(t.name, TRAIT_NOTES[t.id]);
    }
    // What the traits summon. A fight's own hexes for them only count while the trait is active.
    const tiers = Object.fromEntries(active.map(x => [x.t.name, x.tier])), given = { instruments: (T.options?.instruments ?? []).slice(0, Math.min(2, tiers['Beach Pop'] ?? 0)), idol: tiers.Rock ? T.options?.idol : null }, busy = new Map(units.map(u => [u.hex, u.c.name]));
    for (const [p, what] of [...given.instruments.map(p => [p, 'an instrument']), ...(given.idol ? [[given.idol, 'the Infernal Idol']] : [])]) { const h = fromSeat(team, p.row, p.col); if (busy.has(h)) throw new Error(`${busy.get(h)} and ${what} are on the same hex`); busy.set(h, what); }
    const summons = traitSummons(units.map((u, i) => ({ row: T.units[i].row, col: T.units[i].col, traits: u.traits })), tiers, given, [...(T.others ?? []), ...(T.options?.clones ?? [])]);
    const taken = new Set(summons.instruments.map(p => fromSeat(team, p.row, p.col))); // an instrument fills its hex before the fight, then it is gone before anyone moves (agrim)
    const idolHex = summons.idol ? fromSeat(team, summons.idol.row, summons.idol.col) : undefined;
    const augments = [];
    for (const n of T.augments ?? []) {
      const a = (patch.augments ?? []).find(k => k.name === n), f = a && forPatch(AUGMENTS[a.id], patch.patch); if (f) augments.push({ a, f });
      else if (!NO_FIGHT_EFFECT.has(n) && !Object.values(HERO_NAMES).includes(n)) notes.augments.push(n);
      const why = augmentNote(n, a, T); if (why) notes.augmentNotes.set(n, why);
    }
    const spotlight = T.options?.spotlight ?? (active.some(x => x.t.id === 'DA_Manager19') ? SPOTLIGHT : null);
    const spotlit = [spotlight, ...(T.options?.moreSpotlights ?? [])].filter(Boolean).map(p => fromSeat(team, p.row, p.col));
    const others = (T.others ?? []).map(o => { const base = [DUMMY, TOWER].find(k => k.name === o.name); if (!base) throw new Error(`Unknown unit "${o.name}"`); return { base, health: o.health, star: o.star ?? 1, hex: fromSeat(team, o.row, o.col), items: (o.items ?? []).map(item) }; });
    if (augments.some(x => x.a.id === 'DA_TheTower') && !others.some(o => o.base === TOWER)) { // the back row, as near its middle as there is room
      const col = [4, 3, 5, 2, 6, 1, 7].find(c => { const h = fromSeat(team, 4, c); return h !== idolHex && !taken.has(h) && !units.some(u => u.hex === h) && !others.some(o => o.hex === h); });
      if (col) others.push({ base: TOWER, star: 1, hex: fromSeat(team, 4, col), items: [] });
    }
    return { units, others, active, augments, spotlit, opt: { level: T.level ?? T.units.length, ...(T.options ?? {}), instruments: summons.instruments, idolHex } };
  });
  return { spec, patch, rules, teams, notes, stage: spec.stage ?? 4 };
}
// Calls an item's code against a stand-in fight, only to see whether every number it wants exists.
function dryRun(f, iv) {
  const any = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : any), apply: () => any });
  f({ mod() {}, on() {}, onTeam() {}, every() {}, unstoppable() {}, after() {} }, { adMult: 1, apMult: 1, usesMana: true, mana: 0, role: 'Tank' }, iv);
  f({ mod() {}, on() {}, onTeam() {}, every() {}, unstoppable() {}, after() {} }, { adMult: 1, apMult: 1, usesMana: true, mana: 0, role: 'Caster' }, iv);
}

export function build(P, seed = 1, record = false, luck = null) {
  const S = new Fight({ rules: P.rules.values, seed, stage: P.stage, record, arena: P.spec.arena }); S.luck = luck; // luck: see src/lineup.js
  S.teamOpt = P.teams.map(T => T.opt);
  P.teams.forEach((T, team) => {
    for (const p of T.units) {
      const { c, star } = p, s = c.stats, role = c.role.split(' ').pop();
      const u = p.u = S.addUnit({ team, name: c.name, star, cost: c.cost, role, traits: p.traits, items: p.items.map(i => i.name), hex: p.hex, hp: s.hp[star - 1], ad: s.ad[star - 1],
        attackSpeed: s.attack_speed, armor: s.armor, mr: s.mr, crit: s.crit_chance, critDmg: s.crit_damage, range: s.range, startingMana: s.starting_mana, maxMana: s.max_mana, ability: p.ability, canAttack: s.ad[star - 1] > 0,
        flatHp: star >= 3 ? P.rules.values.flat_health_3_star[c.cost] ?? 0 : 0 });
      if (star >= 3 && c.cost >= 5) { const b = P.rules.values.three_star_5_cost_bonus; u.s.manaRegen += b.manaRegen; if (b.unstoppable) S.unstoppable(u, 999); }
      u.spotlit = T.spotlit.includes(p.hex); u.magic = c.role.startsWith('Magic'); u.make = p; u.bias = (T.opt.biases ?? []).includes(c.name); u.shotSpeed = p.own?.shotSpeed ?? P.rules.values.projectile_speed_by_champion?.[c.name]; u.windups = p.own?.windups ?? P.rules.values.attack_windup_by_champion?.[c.name]; p.own?.init?.(S, u, p.v);
    }
  });
  // Copies of a champion join once everyone is on the board. They hold his items, but don't count for traits.
  const copies = P.teams.map(T => T.units.flatMap(p => (p.own?.copies ? p.own.copies(S, p.u, p.v, T.opt, T.team) : []).map(u => ({ ...p, u, effects: p.effects.filter((_, i) => p.items[i]?.group) }))));
  P.teams.forEach((T, team) => { for (const o of T.others) { // Training Dummies: hit like anyone else, but they aren't champions. `health`: the size of a Dummify dummy
    const k = 1.8 ** (o.star - 1), u = S.addUnit({ ...o.base, team, star: o.star, hex: o.hex, hp: o.health ?? o.base.hp * k, ad: o.base.ad * 1.5 ** (o.star - 1), items: o.items.map(i => i.name) });
    copies[team].push({ u, effects: o.items.map(i => ({ line: statLine(i.stats) })) });
  } });
  // Items first, then traits, since some traits look at items or at the whole team.
  for (const [k, T] of P.teams.entries()) for (const p of [...T.units, ...copies[k]]) { const before = p.u.mana; for (const e of p.effects) {
    for (const [k, x] of e.line) { if (k === 'dura') S.durability(p.u, x); else if (k === 'mana') { if (p.u.usesMana) p.u.mana += x; } else S.mod(p.u, k, x); }
    e.f?.(S, p.u, e.iv);
  }
  // Adaptive Helm raises Mana from every source, starting Mana from items too: Renekton's bar opens at 83, not 80 (2-5 and 3-1).
  p.u.itemMana = p.u.mana - before; p.u.mana = before + p.u.itemMana * (1 + p.u.s.manaMult); }
  P.teams.forEach((T, team) => {
    const units = [...T.units, ...copies[team]].map(p => p.u);
    for (const { a, f } of T.augments) f(S, { units, a, opt: T.opt, stored: T.opt.stored?.[a.name] ?? 0, active: T.active, foes: P.teams[1 - team].active, spotlit: T.spotlit, v: n => { if (!a.values[n]) throw new Error(`${a.name} has no value "${n}"`); return atStar(a.values[n], 1); } });
    for (const u of units) if ((T.opt.contracts ?? []).includes(u.name)) S.mod(u, 'amp', 0.05); // Dr. Mundo's Record Contracts
    for (const u of units) if (u.name === 'Dr. Mundo' && T.opt.contractKills > 0) S.mod(u, 'flatHp', 25 * T.opt.contractKills); // permanent Health from their kills in earlier rounds
    for (const a of T.active) a.f?.(S, { team, units, members: units.filter(u => u.traits.has(a.t.name)), tier: a.tier, count: a.count, opt: T.opt, spotlit: T.spotlit, activeTraits: T.active.length,
      v: k => { const p = a.t.values[k]; if (!p) throw new Error(`${a.t.name} has no value "${k}"`); return atTier(p, a.tier); } });
  });
  return S;
}

/** Plain-language list of what this fight leaves out. */
export function simplified(P) {
  const n = P.notes;
  return {
    standin_champions: Object.fromEntries(n.standin), partly_built_champions: Object.fromEntries(n.partial),
    items_with_stats_only: [...n.items], items_unconfirmed: Object.fromEntries(n.itemNotes), traits: Object.fromEntries(n.traits), augments_ignored: n.augments, augments_partial: Object.fromEntries(n.augmentNotes),
    guessed_rules: Object.entries(P.rules.detail).filter(([, r]) => r.status === 'guess').map(([k]) => k),
  };
}
