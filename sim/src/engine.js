// The fight engine. It knows the board, movement, targeting, attacks, mana, damage and status
// effects. It knows nothing about particular champions, items or traits: those attach hooks.
import { N, X, Y, DIST, row as ROW, col as COL, NEIGHBOURS, WITHIN, inReach, direction } from './hex.js';
import { rng } from './rng.js';
import { TARGETING } from './targeting.js';

const EPS = 1e-9;
const STATS = ['ad', 'ap', 'as', 'armor', 'mr', 'crit', 'critDmg', 'amp', 'omnivamp', 'manaRegen', 'manaMult',
  'flatHp', 'pctHp', 'healMult', 'moveSpeed', 'precision', 'attackReduction', 'manaPerAttack', 'range'];

export class Fight {
  constructor({ rules, seed = 1, stage = 4, record = false, arena }) {
    this.R = rules; this.rand = rng(seed); this.stage = stage; this.record = record;
    this.dt = 1 / rules.tick_rate; this.tick = 0; this.time = 0;
    this.units = []; this.grid = new Int16Array(N).fill(-1);
    this.queue = new Map(); this.log = []; this.frames = [];
    this.alive = [0, 0]; this.over = null; this.teamHooks = [[], []]; this.captivateWeak = [0, 0];
    this.pick = TARGETING[rules.targeting];
    if (!this.pick) throw new Error(`Unknown targeting rule "${rules.targeting}"`);
    this._dist = new Int16Array(N); this._q = new Int16Array(N);
    // The visitor sees the board turned by 180 degrees, so the board's own left is agrim's right there. Unknown: a coin flip per fight.
    this.tockers = arena === 'tockers'; if (this.tockers) arena = 'home';
    this.turned = arena === 'visitor' || (arena !== 'home' && this.rand() < 0.5);
  }

  // ---- setup ---------------------------------------------------------------------------------
  addUnit(o) {
    const u = {
      i: this.units.length, team: o.team, name: o.name, star: o.star ?? 1, cost: o.cost ?? 0, role: o.role,
      traits: new Set(o.traits ?? []), items: o.items ?? [], itemCount: o.itemCount ?? (o.items ?? []).length,
      hex: o.hex, startHex: o.hex, x: X[o.hex], y: Y[o.hex],
      base: { hp: o.hp, ad: o.ad, as: o.attackSpeed, range: o.range, maxMana: o.maxMana },
      hpBonusMult: 1, hpMult: 1, dmgMult: 1, // hpMult and dmgMult: a copy weaker than the original, like Rakan's clones
      adMult: 1, apMult: 1, maxManaMult: 1,
      s: Object.fromEntries(STATS.map(k => [k, 0])),
      mana: o.startingMana ?? 0, usesMana: (o.maxMana ?? 0) > 0 && o.role !== 'Specialist', manaLockUntil: -1,
      maxHp: 0, hp: 0, shields: [], dura: [], duraMul: 1,
      debuffs: {}, // sunder, shred, wound, slow, weaken, vulnerable, burn: [{ value, until, src }]
      stunUntil: -1, untargetableUntil: -1, unstoppableUntil: -1, taunt: null, captivatedUntil: -1,
      target: null, move: null, attack: null, cast: null, ready: 1, swing: 0, abilityBusyUntil: -1, castFrom: -1,
      dead: false, canAttack: o.canAttack ?? true, summoned: !!o.summoned, late: this.tick > 0, // late: joined during the fight
      ability: o.ability ?? null, hooks: {},
      stats: { damage: 0, overkill: 0, physical: 0, magic: 0, true: 0, taken: 0, blocked: 0, blockedMagic: 0, healed: 0, shielded: 0, casts: 0, attacks: 0, kills: 0, diedAt: null },
    };
    u.s.armor = o.armor ?? 0; u.s.mr = o.mr ?? 0; u.s.crit = o.crit ?? 0.25; u.s.critDmg = o.critDmg ?? 1.4;
    u.s.flatHp = o.flatHp ?? 0;
    if (u.role === 'Caster') u.s.manaRegen += this.R.caster_mana_regen;
    if (u.role === 'Fighter' || u.role === 'Assassin') u.s.moveSpeed += this.R.move_speed_bonus_fighter_assassin;
    if (u.role === 'Fighter') u.s.as += this.R.fighter_attack_speed_by_stage[Math.min(6, Math.max(0, this.stage - 1))];
    if (this.grid[u.hex] !== -1) throw new Error(`${u.name} and ${this.units[this.grid[u.hex]].name} are on the same hex`);
    this.grid[u.hex] = u.i; this.units.push(u); this.alive[u.team]++;
    this.refreshHp(u); u.hp = u.maxHp;
    return u;
  }

  on(u, name, fn) { (u.hooks[name] ??= []).push(fn); }
  fire(u, name, a, b, c) { const h = u.hooks[name]; if (h) for (let k = 0; k < h.length; k++) h[k](a, b, c); }
  onTeam(team, name, fn) { this.teamHooks[team].push([name, fn]); }
  fireTeam(team, name, a, b) { for (const [n, fn] of this.teamHooks[team]) if (n === name) fn(a, b); }

  // ---- stats ---------------------------------------------------------------------------------
  /** Change a stat, for `dur` seconds or for the rest of the fight. */
  mod(u, stat, value, dur = Infinity) {
    if (!(stat in u.s)) throw new Error(`No stat called ${stat}`);
    u.s[stat] += value;
    if (stat === 'flatHp' || stat === 'pctHp') this.refreshHp(u, value > 0);
    if (dur !== Infinity) this.after(dur, () => { u.s[stat] -= value; if (stat === 'flatHp' || stat === 'pctHp') this.refreshHp(u, false); });
  }
  /** A bonus that shrinks evenly to nothing over `dur` seconds. */
  decaying(u, stat, value, dur, steps = 10) {
    for (let k = 0; k < steps; k++) this.mod(u, stat, value / steps, dur * (k + 1) / steps);
  }
  refreshHp(u, gain = true) {
    // The Health formula worked out from in-game Sett screenshots (game-data/combat_rules.json).
    const bonus = (u.base.hp + u.s.flatHp) * (1 + u.s.pctHp) - u.base.hp;
    const max = Math.ceil((u.base.hp + bonus * u.hpBonusMult) * u.hpMult - 1e-6), diff = max - u.maxHp;
    u.maxHp = max;
    if (!u.dead) u.hp = Math.min(max, diff > 0 && gain ? u.hp + diff : u.hp);
  }
  durability(u, value, dur = Infinity) {
    const d = { value }; u.dura.push(d); this._dura(u);
    if (dur !== Infinity) this.after(dur, () => { u.dura.splice(u.dura.indexOf(d), 1); this._dura(u); });
  }
  _dura(u) {
    u.duraMul = this.R.durability_stacking === 'add'
      ? Math.max(0, 1 - u.dura.reduce((a, d) => a + d.value, 0)) : u.dura.reduce((a, d) => a * (1 - d.value), 1);
  }
  // asToAd: Jhin turns bonus Attack Speed into Attack Damage. toAp: Sona turns both into Ability Power.
  adBonus(u) { return u.toAp ? 0 : u.s.ad * u.adMult + (u.asToAd ? u.asToAd * u.s.as : 0); }
  apBonus(u) { return u.s.ap * u.apMult + (u.toAp ? u.s.ad + u.s.as : 0); }
  /** Scale a number the tooltip marks (AD) or (AP). */
  ad(u, v) { return v * (1 + this.adBonus(u)); }
  ap(u, v) { return v * (1 + this.apBonus(u)); }
  attackDamage(u) { return u.base.ad * (1 + this.adBonus(u)); }
  attackSpeed(u) {
    if (u.lockedAs) return u.lockedAs; // Silvermere Dawn
    const raw = u.base.as * Math.max(0.1, 1 + (u.asToAd ? 0 : u.s.as)) * (1 - this.debuff(u, 'slow')) * this.otGrowth;
    return Math.min(this.R.attack_speed_cap, raw);
  }
  range(u) { return u.base.range + u.s.range; }
  /** How far a unit can hit in a straight line, in hexes. A bit more than its range. */
  reach(u) { return this.range(u) * this.R.range_multiplier; }
  inRange(u, e) { return Math.hypot(X[u.hex] - X[e.hex], Y[u.hex] - Y[e.hex]) <= this.reach(u) + 1e-9; }
  maxMana(u) { return u.base.maxMana * u.maxManaMult; }
  frac(u) { return u.hp / u.maxHp; }
  shieldTotal(u) { let t = 0; for (const s of u.shields) t += s.value; return t; }

  // ---- time ----------------------------------------------------------------------------------
  after(sec, fn) {
    const t = this.tick + Math.max(1, Math.round(sec * this.R.tick_rate));
    const q = this.queue.get(t); if (q) q.push(fn); else this.queue.set(t, [fn]);
  }
  /** Repeat every `sec` seconds while the unit lives, `times` times at most. */
  every(u, sec, fn, times = Infinity) {
    let n = 0; const go = () => { if (u.dead || this.over) return; fn(++n); if (n < times) this.after(sec, go); };
    this.after(sec, go);
  }
  get otGrowth() { return this._ot; }
  _overtime() {
    const R = this.R, into = this.time - R.overtime_start - R.overtime_first_step;
    const steps = into < -EPS ? 0 : Math.floor(into + EPS) + 1;
    this._ot = R.overtime_growth ** steps;
    this._heal = Math.max(R.overtime_heal_floor, 1 - R.overtime_heal_step * steps);
    this._ccImmune = this.time >= R.overtime_start + R.overtime_cc_immune - EPS;
    this._speed = this.time >= R.overtime_start - EPS ? R.overtime_move_speed : R.move_speed;
  }

  // ---- log -----------------------------------------------------------------------------------
  ev(type, o) { if (!this.record) return null; const e = { t: +this.time.toFixed(3), type, ...o }; this.log.push(e); return e; }

  // ---- who is where --------------------------------------------------------------------------
  enemies(u) { return this.units.filter(e => e.team !== u.team && !e.dead); }
  allies(u) { return this.units.filter(e => e.team === u.team && !e.dead); }
  targetable(e) { return !e.dead && this.time >= e.untargetableUntil - EPS; }
  dist(a, b) { return DIST[a.hex][b.hex]; }
  /** Units in an area. Untargetable ones count, since they can still be hurt. */
  within(hex, r, team) { return this.units.filter(e => e.team === team && !e.dead && DIST[hex][e.hex] <= r); }
  enemiesNear(u, r, hex = u.hex) { return this.within(hex, r, 1 - u.team); }
  nearest(from, list, n = 1) {
    return list.map(e => [DIST[from.hex][e.hex], Math.hypot(from.x - e.x, from.y - e.y), this.rand(), e])
      .sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).slice(0, n).map(a => a[3]);
  }
  /** The free hex beside a unit that is closest to `u`. */
  freeHexBeside(u, e) { let best = -1, d = Infinity; for (const h of NEIGHBOURS[e.hex]) if (this.grid[h] === -1 || h === u.hex) { const q = Math.hypot(X[h] - u.x, Y[h] - u.y); if (q < d) { d = q; best = h; } } return best; }
  /** The free hex beside an enemy that is furthest from `u`, so behind them. */
  freeHexBehind(u, e) { let best = -1, d = -1; for (const h of NEIGHBOURS[e.hex]) if (this.grid[h] === -1 || h === u.hex) { const q = Math.hypot(X[h] - u.x, Y[h] - u.y); if (q > d + 1e-9) { d = q; best = h; } } return best; }
  farthest(from, list) { return this.nearest(from, list, list.length).pop(); }
  /** Enemies along a straight line from `u` towards a unit, nearest first. */
  onLine(u, to, length = 99, halfWidth = 0.5) {
    const dx = to.x - u.x, dy = to.y - u.y, L = Math.hypot(dx, dy) || 1;
    return this.enemies(u).map(e => {
      const ex = e.x - u.x, ey = e.y - u.y, along = (ex * dx + ey * dy) / L, off = Math.abs(ex * dy - ey * dx) / L;
      return { e, along, off };
    }).filter(o => o.along > 0 && o.along <= length + 0.25 && o.off <= halfWidth + 1e-6).sort((a, b) => a.along - b.along).map(o => o.e);
  }
  /** Enemies in a cone from `u` towards a unit. `spread` is degrees either side of the middle. */
  cone(u, to, length, spread) {
    const mid = Math.atan2(to.y - u.y, to.x - u.x);
    return this.enemies(u).filter(e => { if (e === to) return true; let a = Math.abs(Math.atan2(e.y - u.y, e.x - u.x) - mid); if (a > Math.PI) a = 2 * Math.PI - a; return Math.hypot(e.x - u.x, e.y - u.y) <= length + 0.25 && a <= spread * Math.PI / 180 + 1e-6; });
  }
  freeHexNear(hex, maxR = 7) {
    for (let r = 0; r <= maxR; r++) { const f = WITHIN[hex][r].filter(h => this.grid[h] === -1); if (f.length) return f[(this.rand() * f.length) | 0]; }
    return -1;
  }
  /** Move a unit straight to a hex (dash or blink). */
  dash(u, hex, dur = 0.2) {
    if (u.ghost && !u.dead && hex >= 0) { u.hex = hex; u.x = X[hex]; u.y = Y[hex]; return true; } // rolls through others, so it holds no hex (Nunu)
    if (u.dead || hex < 0 || (this.grid[hex] !== -1 && this.grid[hex] !== u.i)) return false;
    this.grid[u.hex] = -1; if (u.move) { if (this.grid[u.move.from] === u.i) this.grid[u.move.from] = -1; u.move = null; }
    this.ev('dash', { u: u.i, from: u.hover ?? u.hex, to: hex, dur }); u.hover = undefined;
    u.hex = hex; this.grid[hex] = u.i; u.x = X[hex]; u.y = Y[hex]; return true;
  }

  /** A unit leaves its hex for a moment and keeps it: a jump onto an enemy, or a blink that comes back. The hex it is over may be taken. */
  hover(u, hex, dur = 0.2) { this.ev('dash', { u: u.i, from: u.hover ?? u.hex, to: hex, dur }); u.hover = hex === u.hex ? undefined : hex; }

  // ---- damage, healing, shields --------------------------------------------------------------
  /** kind: attack | ability | item | trait | burn. Only attacks and abilities use amp and crits. */
  damage(src, tgt, amount, type = 'physical', kind = 'ability', opt = {}) {
    if (this.over || tgt.dead || !(amount > 0)) return 0;
    if (tgt.redirect && !tgt.redirect.dead) tgt = tgt.redirect; // Sacrificial Dummy
    if (tgt.invulnerableUntil > this.time + EPS) return 0; // Zhonya's Paradox
    const link = !opt.linked && tgt.soulLink; // Mel's damage goes to Rell, before their own resistances (guess)
    if (link && !link.to.dead) { this.damage(src, link.to, amount * link.share, type, kind, { ...opt, linked: true }); amount *= 1 - link.share; if (this.over || tgt.dead) return 0; }
    if (src) amount *= src.dmgMult;
    if (!this.targetable(tgt) && (this.R.untargetable_blocks_damage || (kind === 'attack' && !this.R.attacks_in_flight_hit_untargetable))) return 0;
    const R = this.R, hit = kind === 'attack' || kind === 'ability';
    let crit = false, amt = amount;
    if (src && hit) {
      if (opt.crit !== undefined) crit = opt.crit;
      else if (!opt.noCrit && (kind === 'attack' || src.s.precision > 0)) {
        crit = this.rand() < src.s.crit;
        const known = kind === 'attack' && this.luck?.crits?.[src.i]; // read off a recording
        if (known) { const k = src.critCount = (src.critCount ?? -1) + 1; if (known[k] !== undefined) crit = known[k]; }
      }
      if (crit) amt *= this.critDamage(src) + (src.bigCrit && this.rand() < src.bigCrit.chance ? src.bigCrit.bonus : 0);
      if (!opt.noAmp) amt *= Math.max(0, 1 + src.s.amp + this._sum(src, 'ampAgainst', tgt) - this.debuff(src, 'weaken'));
    }
    amt *= this._ot;
    const pre = amt;
    if (type !== 'true') {
      const res = type === 'physical'
        ? tgt.s.armor * (1 - this.debuff(tgt, 'sunder')) * (1 - (opt.ignoreResist ?? src?.ignoreResist ?? 0))
        : tgt.s.mr * (1 - this.debuff(tgt, 'shred')) * (1 - (opt.ignoreResist ?? src?.ignoreResist ?? 0)) - (opt.ignoreFlat ?? 0);
      amt *= res >= 0 ? 100 / (100 + res) : 2 - 100 / (100 - res);
      let dr = tgt.duraMul * (1 - this._sum(tgt, 'reduce', src, kind));
      if (kind === 'attack') dr *= 1 - tgt.s.attackReduction;
      if (tgt.role === 'Assassin' && src && tgt.target !== src) dr *= 1 - R.assassin_reduction;
      if (src?.captivatedUntil > this.time) dr *= 1 - this.captivateWeak[1 - src.team];
      amt = Math.max(0, amt * Math.max(0, dr + this.debuff(tgt, 'vulnerable')) - this._sum(tgt, 'flatReduce', src, kind));
    } else amt *= 1 + this.debuff(tgt, 'vulnerable');

    const stopped = Math.max(0, pre - amt); // the panel's Blocked: what resistances and damage reduction stopped, without shields
    if (tgt.defers) { const d = amt * tgt.defers.share; amt -= d; this.defer(src, tgt, d, tgt.defers.time); }
    let left = amt;
    if (tgt.shields.length) {
      tgt.shields.sort((a, b) => a.until - b.until);
      for (const s of tgt.shields) { const k = Math.min(s.value, left); s.value -= k; left -= k; if (left <= 0) break; }
      tgt.shields = tgt.shields.filter(s => s.value > EPS);
    }
    const lost = Math.min(tgt.hp, left), over = left - lost;
    tgt.hp -= lost; tgt.stats.taken += amt - over;
    tgt.stats.blocked += stopped; if (type === 'magic') tgt.stats.blockedMagic += stopped;
    if (src) { src.stats.overkill += over; src.stats.damage += amt - over; src.stats[type] += amt - over; }
    this.ev('damage', { u: src ? src.i : -1, v: tgt.i, amt: +(amt - over).toFixed(1), dtype: type, kind, crit: crit || undefined, by: opt.by });

    if (tgt.role === 'Tank' && tgt.usesMana && !tgt.dead && (R.tank_mana_from_damage_over_time || !(opt.overTime || kind === 'burn'))) this.gainMana(tgt, Math.min(R.tank_mana_cap, this.manaPart(pre * R.tank_mana_pre) + this.manaPart(amt * R.tank_mana_post)));
    if (src && !src.dead && src.s.omnivamp > 0 && lost > 0 && kind !== 'burn') this.heal(src, src, lost * src.s.omnivamp);
    const info = { src, tgt, dealt: amt - over, lost, over, raw: pre / this._ot, type, kind, crit, opt };
    if (src) { this.fire(src, 'dealt', info); this.fireTeam(src.team, 'dealt', info); }
    this.fire(tgt, 'taken', info); this.fireTeam(tgt.team, 'taken', info);
    if (tgt.hp <= EPS && !tgt.dead) this.kill(tgt, src);
    return amt;
  }
  /** Death's Defiance: this damage comes over time instead, four times a second, and can't kill. It sets nothing off, and counts for whoever dealt it. */
  defer(src, tgt, amount, time) {
    const n = Math.round(time * 4), l = tgt.deferred ??= []; l.push({ src, one: amount / n, left: n }); if (l.length > 1) return; let next = this.time;
    const tick = () => {
      if (this.over || tgt.dead) return; const by = new Map();
      for (const d of l) { by.set(d.src, (by.get(d.src) ?? 0) + d.one); d.left--; }
      for (const [from, sum] of by) {
        const x = Math.min(sum, tgt.hp - 1); if (!(x > 0)) continue;
        tgt.hp -= x; tgt.stats.taken += x; this.credit(from, x, "Death's Defiance");
        this.ev('damage', { u: from ? from.i : -1, v: tgt.i, amt: +x.toFixed(1), dtype: 'true', kind: 'item', by: "Death's Defiance" });
      }
      l.splice(0, l.length, ...l.filter(d => d.left > 0)); if (l.length) this.after((next += 0.25) - this.time, tick);
    };
    this.after((next += 0.25) - this.time, tick);
  }
  _sum(u, name, a, b) { const h = u.hooks[name]; let t = 0; if (h) for (const fn of h) t += fn(a, b); return t; }
  critDamage(u) {
    return u.s.critDmg + Math.max(0, u.s.crit - 1) * this.R.crit_overflow + Math.max(0, u.s.precision - 1) * this.R.extra_precision_crit_damage;
  }
  heal(src, tgt, amount) {
    if (this.over || tgt.dead || !(amount > 0)) return 0;
    const v = amount * (1 + tgt.s.healMult) * (1 - this.debuff(tgt, 'wound')) * this._heal, got = Math.min(v, tgt.maxHp - tgt.hp);
    tgt.hp += got; if (src) src.stats.healed += got;
    this.fire(tgt, 'healed', v); if (v > got) this.fire(tgt, 'overheal', v - got);
    if (got > 0.5) this.ev('heal', { u: src ? src.i : -1, v: tgt.i, amt: +got.toFixed(1) });
    return got;
  }
  shield(src, tgt, amount, dur = Infinity, { decays = false } = {}) {
    if (this.over || tgt.dead || !(amount > 0)) return null;
    let value = amount * (1 + tgt.s.healMult) * this._heal;
    if (tgt.shieldToHealth) { const k = value * tgt.shieldToHealth; value -= k; this.mod(tgt, 'flatHp', k / (1 + tgt.s.pctHp) / tgt.hpBonusMult / tgt.hpMult); } // Forbidden Idol
    const s = { value, until: this.time + dur, own: src === tgt && this._running === tgt };
    tgt.shields.push(s); if (src) src.stats.shielded += value;
    this.fire(tgt, 'healed', value);
    this.ev('shield', { u: src ? src.i : -1, v: tgt.i, amt: +value.toFixed(1), dur: dur === Infinity ? null : dur });
    if (dur !== Infinity) {
      this.after(dur, () => { tgt.shields = tgt.shields.filter(k => k !== s); });
      if (decays) this.every(tgt, dur / 10, () => { s.value = Math.max(0, s.value - value / 10); }, 9);
    }
    return s;
  }
  /** Health taken outside damage(): it counts as true damage for `src`, and only the tools listen for it. */
  credit(src, amount, by) { if (src) { src.stats.damage += amount; src.stats.true += amount; this.fireTeam(src.team, 'credit', { src, amount, by }); } }
  execute(src, tgt) { if (!tgt.dead) { this.credit(src, tgt.hp, 'execute'); this.ev('execute', { u: src?.i ?? -1, v: tgt.i }); tgt.hp = 0; this.kill(tgt, src); } }
  kill(u, src) {
    let saved = false; const h = u.hooks.beforeDeath; if (h) for (const fn of h) if (fn(src)) { saved = true; break; }
    if (saved) return;
    u.dead = true; u.hp = 0; u.stats.diedAt = +this.time.toFixed(2); this.alive[u.team]--;
    if (this.grid[u.hex] === u.i) this.grid[u.hex] = -1;
    if (u.move && this.grid[u.move.from] === u.i) this.grid[u.move.from] = -1;
    if (src) { src.stats.kills++; this.fire(src, 'kill', u); }
    this.ev('death', { v: u.i, u: src ? src.i : -1 });
    this.fire(u, 'death', src); this.fireTeam(1 - u.team, 'enemyDeath', u, src); this.fireTeam(u.team, 'allyDeath', u, src);
    if (this.alive[u.team] <= 0) this.finish(1 - u.team);
  }
  /** Brings a dead unit back with full Health, on its own hex or the nearest free one. */
  revive(u) {
    const h = this.over || !u.dead ? -1 : this.freeHexNear(u.hex); if (h < 0) return false;
    Object.assign(u, { dead: false, hex: h, x: X[h], y: Y[h], hp: u.maxHp, move: null, attack: null, cast: null, target: null, taunt: null, plan: -1, ready: 1, shields: [], debuffs: u.burning ? { burn: [] } : {}, stunUntil: -1, captivatedUntil: -1 });
    u.stats.diedAt = null; this.grid[h] = u.i; this.alive[u.team]++; this.ev('revive', { v: u.i }); return true;
  }
  finish(winner) { if (!this.over) { this.over = { winner, time: +this.time.toFixed(2) }; this.ev('end', { winner }); } }

  // ---- status effects ------------------------------------------------------------------------
  /** Same-type debuffs don't stack: the strongest one running counts. */
  debuff(u, kind) {
    const l = u.debuffs[kind]; if (!l) return 0;
    let v = 0; for (const d of l) if (d.until > this.time + EPS && d.value > v) v = d.value; return v;
  }
  applyDebuff(src, tgt, kind, value, dur) {
    if (tgt.dead || this.over || value <= 0) return;
    const l = (tgt.debuffs[kind] ??= []), same = l.find(d => d.value === value), until = this.time + dur;
    const fresh = !same || same.until <= this.time;
    if (same) { if (until > same.until) same.until = until; same.src = src; } else l.push({ value, until, src });
    if (kind === 'burn' && !tgt.burning) {
      tgt.burning = true;
      const tick = () => {
        if (tgt.dead || this.over) return;
        const b = tgt.debuffs.burn.filter(d => d.until >= this.time - this.dt / 2).sort((x, y) => y.value - x.value)[0];
        if (!b) { tgt.burning = false; return; }
        this.damage(b.src, tgt, tgt.maxHp * b.value, 'true', 'burn');
        this.after(1, tick);
      };
      this.after(1, tick);
    }
    if (fresh) this.ev('debuff', { u: src ? src.i : -1, v: tgt.i, kind, value, dur });
  }
  ccImmune(u) { return this._ccImmune || u.unstoppableUntil > this.time; }
  stun(src, tgt, dur, label = 'stun') {
    if (tgt.dead || this.over || tgt.stunImmune || this.ccImmune(tgt)) return false;
    dur *= this._heal; const until = this.time + dur;
    if (until > tgt.stunUntil) tgt.stunUntil = until;
    tgt.attack = null; tgt.wasStunned = true;
    if (tgt.cast && this.R.stun_interrupts_cast && !tgt.cast.done) { tgt.mana = tgt.cast.manaBefore; tgt.manaLockUntil = -1; tgt.stats.casts--; tgt.cast.stopped = true; if (tgt.cast.event) tgt.cast.event.type = 'interrupted'; else this.ev('interrupted', { u: tgt.i, v: tgt.target ? tgt.target.i : -1, name: tgt.ability.name }); tgt.cast = null; }
    this.ev('cc', { u: src ? src.i : -1, v: tgt.i, kind: label, dur: +dur.toFixed(2) });
    if (src) this.fire(src, 'stunned', tgt);
    return true;
  }
  unstoppable(u, dur) { u.unstoppableUntil = Math.max(u.unstoppableUntil, this.time + dur); }
  untargetable(u, dur) { u.untargetableUntil = Math.max(u.untargetableUntil, this.time + dur); this.ev('untargetable', { v: u.i, dur }); }
  taunt(src, tgt, dur) { if (!this.ccImmune(tgt) && !tgt.dead) { tgt.taunt = { by: src, until: this.time + dur * this._heal }; tgt.target = src; } }
  cleanse(u) { u.debuffs = u.burning ? { burn: [] } : {}; u.stunUntil = -1; u.captivatedUntil = -1; }
  captivate(src, tgt, dur) {
    if (tgt.dead) return;
    tgt.captivatedUntil = Math.max(tgt.captivatedUntil, this.time + dur);
    this.ev('debuff', { u: src.i, v: tgt.i, kind: 'captivated', value: 1, dur });
  }

  // ---- mana ----------------------------------------------------------------------------------
  /** The two parts of a Tank's Mana from a hit are each rounded to a whole number, exact halves down (rule tank_mana_rounded). */
  manaPart(x) { return this.R.tank_mana_rounded ? Math.round(x - 1e-6) : x; }
  /** grant: Mana handed out by a trait, which arrives even during a cast (rule mana_grants_ignore_lock). always: Manazane, which fills the bar during a cast. */
  gainMana(u, amount, { grant, always } = {}) {
    if (!u.usesMana || u.dead || amount <= 0) return;
    if (!always && this.time < u.manaLockUntil - EPS) { // a grant waits for the lock to end, anything else is lost
      if (grant && this.R.mana_grants_ignore_lock) this.after(u.manaLockUntil - this.time, () => this.gainMana(u, amount, { grant }));
      return;
    }
    if (this.R.shield_blocks_mana && u.shields.some(s => s.own)) return; // his own cast's shield is still up
    if (!this.R.mana_while_stunned && this.time < u.stunUntil - EPS) return;
    const max = this.maxMana(u), was = u.mana;
    u.mana = Math.min(u.mana + amount * (1 + u.s.manaMult), 2 * max);
    if (was < max - 1e-6 && u.mana >= max - 1e-6) u.castFrom = Math.max(u.castFrom, this.time + (u.ability?.wait ?? this.R.cast_after_full));
  }

  // ---- projectiles ---------------------------------------------------------------------------
  projectile(u, tgt, fn, { speed = this.R.projectile_speed, look } = {}) {
    const d = Math.hypot(u.x - tgt.x, u.y - tgt.y), t = d / speed;
    this.ev('shot', { u: u.i, v: tgt.i, dur: +t.toFixed(2), look });
    this.after(t, () => { if (!this.over) fn(tgt); });
  }

  /**
   * A shot that flies across the board and hits the first enemy it touches, wherever they are by then.
   * It steers towards `to` while they live, then keeps going straight. `back` is how many hexes it is
   * thrown the other way first, at `backTime` seconds; it hits nobody on that part. Enemies in `skip` are passed through.
   */
  ball(u, from, to, fn, { speed = this.R.projectile_speed, half = this.R.ball_half_width, back = 0, backTime = 0, skip = [] } = {}) {
    let { x, y } = from, dx = to.x - x, dy = to.y - y, L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    const path = [[this.time, x, y]]; this.ev('ball', { u: u.i, path });
    const fly = () => {
      if (this.over) return; let d = speed * this.dt;
      if (this.targetable(to)) { L = Math.hypot(to.x - x, to.y - y); if (L > 1e-6) { dx = (to.x - x) / L; dy = (to.y - y) / L; } }
      let hit = null, best = Infinity;
      for (const e of this.enemies(u)) {
        if (skip.includes(e)) continue; const ex = e.x - x, ey = e.y - y, along = Math.min(d, Math.max(0, ex * dx + ey * dy)), off = Math.hypot(ex - dx * along, ey - dy * along);
        if (off <= half + 1e-6 && along < best) { best = along; hit = e; }
      }
      if (hit) d = best; x += dx * d; y += dy * d; path.push([this.time, x, y]);
      if (hit) fn(hit); else if (x > -6 && x < 13 && y > -6 && y < 12) this.after(this.dt, fly);
    };
    if (back > 0) { x -= dx * back; y -= dy * back; path.push([this.time + backTime, x, y]); this.after(backTime, fly); } else this.after(this.dt, fly);
  }

  // ---- movement ------------------------------------------------------------------------------
  /** Steps from a unit's hex to every free hex it can reach (-1 = can't). */
  flood(u, ignoreUnits = false) {
    const D = this._dist, q = this._q; D.fill(-1); D[u.hex] = 0; q[0] = u.hex; let a = 0, b = 1;
    while (a < b) { const h = q[a++]; for (const n of NEIGHBOURS[h]) if (D[n] === -1 && (ignoreUnits || this.grid[n] === -1)) { D[n] = D[h] + 1; q[b++] = n; } }
    return D;
  }
  /** Hexes a unit could hit `e` from. */
  hexesInReach(u, e) { return inReach(e.hex, this.reach(u)); }
  stepsTo(D, e, r) { let best = Infinity; for (const h of inReach(e.hex, r)) if (D[h] >= 0 && D[h] < best) best = D[h]; return best; }
  /** Puts a unit's target in the event log if it isn't the one listed last. Run on everyone after each tick, because taunts and jumps set a target directly. */
  noteTarget(u) { if (this.record && u.target && u.target !== u.notedTarget) { u.notedTarget = u.target; this.ev('target', { u: u.i, v: u.target.i }); } }
  /** `trial`: the caller may still turn the new target down, so it notes the target itself once it keeps it. */
  chooseTarget(u, trial = false) {
    if (u.taunt) { if (u.taunt.until > this.time && this.targetable(u.taunt.by)) { u.target = u.taunt.by; return this.inRange(u, u.target) ? 0 : 1; } u.taunt = null; }
    const D = this.flood(u), r = this.reach(u), c = [];
    for (const e of this.units) if (e.team !== u.team && this.targetable(e)) { const s = this.stepsTo(D, e, r); if (s < Infinity) c.push({ e, steps: s }); }
    const p = c.length ? this.pick(this, u, c) : null;
    u.target = p ? p.e : null; u.goal = -1;
    if (!trial) this.noteTarget(u);
    return p ? p.steps : Infinity;
  }
  /** Still on its way into range: its hex counts already, but it isn't standing there yet. */
  walking(u, e) { return !!e.move && Math.hypot(u.x - e.x, u.y - e.y) > (this.range(u) > 1 ? this.reach(u) : 1) + this.R.target_leash; }
  canHit(u, e) {
    if (!e || !this.targetable(e)) return false;
    if (this.inRange(u, e)) return true;
    // A target already being attacked may step a little out of range.
    return u.lastHit === e && Math.hypot(u.x - e.x, u.y - e.y) <= this.reach(u) + this.R.target_leash;
  }
  /** One step towards the target. `plan`: only say which hex it would be. */
  step(u, plan = false) {
    const r = this.reach(u);
    if (u.target) {
      // A spot a teammate is already walking to is left alone while there is another one.
      const spots = inReach(u.target.hex, r), taken = this.R.reserve_end_hex ? this.units.filter(k => k !== u && !k.dead && k.team === u.team && k.goal >= 0).map(k => k.goal) : [];
      const way = this.route(u, spots.filter(h => !taken.includes(h)), u.target.hex) ?? this.route(u, spots, u.target.hex);
      if (plan) { u.planSteps = way ? way.steps : Infinity; return way ? way.step : -1; }
      if (way) { u.goal = way.end; this.stepTo(u, way.step); }
      return;
    }
    // Nobody can be reached: close the gap as far as the crowd allows.
    const e = this.nearest(u, this.enemies(u).filter(k => this.targetable(k)))[0]; if (!e) return;
    const goalD = this._back(u, inReach(e.hex, r), true), here = goalD[u.hex] < 0 ? 999 : goalD[u.hex]; let best = -1, bs = Infinity;
    for (const n of this.hexesNextTo(u)[u.hex]) if (this.grid[n] === -1 && goalD[n] >= 0 && goalD[n] < here && goalD[n] < bs) { bs = goalD[n]; best = n; }
    if (plan) return best;
    if (best >= 0) this.stepTo(u, best);
  }
  /** Before a row takes its first steps: whoever now has another enemy in fewer steps than its own way was long goes for that one instead. */
  switchFirstTargets(units) {
    for (const u of units) {
      if (!(u.plan >= 0) || this.grid[u.plan] !== -1 || !u.target) continue; // a unit whose hex is taken waits a tick anyway
      const { target, prevTarget } = u, steps = this.chooseTarget(u, true);
      if (u.target !== target && steps < u.planSteps && steps > 0) { this.noteTarget(u); u.plan = this.step(u, true); u.switched = true; } else { u.target = target; u.prevTarget = prevTarget; }
    }
  }
  /** Runs `fn` on the board as it was before the units that switched set off. */
  beforeSwitches(fn) {
    const moved = this.units.filter(u => u.switched && u.move && this.grid[u.move.from] === -1).map(u => [u, u.hex]);
    for (const [u, to] of moved) { this.grid[to] = -1; u.hex = u.move.from; this.grid[u.hex] = u.i; }
    fn();
    for (const [u] of moved) this.grid[u.hex] = -1;
    for (const [u, to] of moved) { u.hex = to; this.grid[to] = u.i; }
  }
  /** Whether units that already set off this tick made `to` a detour. */
  shorterWayOpened(u, to) {
    const D = this._back(u, this.hexesInReach(u, u.target), false);
    return D[to] < 0 || this.hexesNextTo(u)[u.hex].some(n => this.grid[n] === -1 && D[n] >= 0 && D[n] < D[to]);
  }
  /** The hexes next to each hex, in the order a unit tries them. */
  hexesNextTo(u) {
    const turn = this.turned || (this.tockers && u.team === 1); // Tocker's own units take the way further right on agrim's screen
    const order = this.R.path_direction_order, at = (a, n) => order.indexOf(turn ? direction(n, a) : direction(a, n)); // for a visitor each direction is the opposite one
    return (this._next ??= [])[u.team] ??= NEIGHBOURS.map((ns, a) => ns.slice().sort((p, q) => at(a, p) - at(a, q)));
  }
  /** Shortest way to a free hex among `goals`: its first step and where it ends. Null if there is none.
   *  The step is the first hex in path_direction_order that lies on any of the shortest ways. */
  route(u, goals, to) {
    const next = this.hexesNextTo(u);
    const from = this._dist, steps = this._q, open = []; from.fill(-1); from[u.hex] = u.hex; steps[u.hex] = 0; open.push(u.hex);
    while (open.length) {
      let k = 0; for (let j = 1; j < open.length; j++) if (steps[open[j]] + DIST[open[j]][to] < steps[open[k]] + DIST[open[k]][to]) k = j;
      const h = open.splice(k, 1)[0];
      if (h !== u.hex && goals.includes(h)) { const n = steps[h], D = this._back(u, goals, false); return { step: next[u.hex].find(k => this.grid[k] === -1 && D[k] === n - 1), end: h, steps: n }; }
      for (const n of next[h]) if (from[n] === -1 && this.grid[n] === -1) { from[n] = h; steps[n] = steps[h] + 1; open.push(n); }
    }
    return null;
  }
  /** Start walking to the free hex next door. */
  stepTo(u, best) {
    const dur = Math.hypot(X[best] - u.x, Y[best] - u.y) * this.R.hex_size / (this._speed + u.s.moveSpeed);
    u.move = { from: u.hex, to: best, x: u.x, y: u.y, start: this.time - (u.carry ?? 0), dur }; u.carry = 0;
    if (this.R.leave_hex_when_moving) this.grid[u.hex] = -1;
    u.hex = best; this.grid[best] = u.i; this.ev('move', { u: u.i, from: u.move.from, to: best, dur: +dur.toFixed(3) });
  }
  _back(u, goals, ignoreUnits) {
    const D = this._dist, q = this._q; D.fill(-1); let a = 0, b = 0;
    for (const h of goals) if (this.grid[h] === -1 || h === u.hex) { D[h] = 0; q[b++] = h; }
    while (a < b) { const h = q[a++]; for (const n of NEIGHBOURS[h]) if (D[n] === -1 && (ignoreUnits || this.grid[n] === -1 || n === u.hex)) { D[n] = D[h] + 1; q[b++] = n; } }
    return D;
  }

  /** Seconds from the start of a swing until it lands or fires. A swing takes the same time at any Attack Speed, up to the speed where it has to go faster. */
  windup(u, swing = 0, as = this.attackSpeed(u)) { const l = u.windups ?? [u.role === 'Tank' ? this.R.attack_windup_tank : this.R.attack_windup]; return l[swing % l.length] * Math.min(1, this.R.attack_windup_full_speed / as); }

  // ---- one unit, one tick --------------------------------------------------------------------
  act(u) {
    const t = this.time, dt = this.dt, R = this.R;
    const as = this.attackSpeed(u);
    u.ready = u.ready >= 1 - EPS ? 1 : u.ready + as * dt; // only the part of a tick just passed carries over, not time spent waiting
    if (u.s.manaRegen > 0) this.gainMana(u, u.s.manaRegen * dt);
    if (t < u.stunUntil - EPS) { if (u.move) u.move.start += dt; return; }
    if (u.wasStunned) { u.wasStunned = false; if (R.retarget_after_cc) u.target = null; }

    if (u.move) {
      const m = u.move, k = (t - m.start) / m.dur;
      if (k < 1 - EPS) { u.x = m.x + (X[m.to] - m.x) * k; u.y = m.y + (Y[m.to] - m.y) * k; return; }
      u.x = X[m.to]; u.y = Y[m.to]; u.carry = Math.min(dt, t - m.start - m.dur);
      u.move = null;
      if (!R.leave_hex_when_moving && this.grid[m.from] === u.i) this.grid[m.from] = -1;
      if (!(R.keep_target_reached && this.canHit(u, u.target))) u.target = null; // otherwise re-picked after every hex
    }
    if (u.cast) { if (t >= u.cast.end - EPS) u.cast = null; else return; }
    if (u.hover !== undefined) return; // not back on its hex yet
    if (u.attack) {
      if (R.full_mana_stops_attack && this.aboutToCast(u)) { u.attack = null; u.ready = Math.min(1, u.ready + 1); return; }
      if (!this.canHit(u, u.attack.tgt)) { u.attack = null; u.ready = 1; }
      else if (t >= u.attack.land - EPS) { const a = u.attack; u.attack = null; this.launch(u, a.tgt); if (u.dead || this.over) return; }
      else return;
    }
    if (u.roll) { this.tryCast(u); u.roll(); return; } // never stops to attack (Nunu)
    if (u.taunt && u.taunt.until > t && this.targetable(u.taunt.by)) u.target = u.taunt.by;
    if (u.plan >= 0 && this.aboutToJump(u)) u.plan = -1;
    if (u.plan >= 0) { // the first step, planned before anyone moved. If another unit has the hex, try again a tick later on the new board
      const to = u.plan;
      if (!this.units.some(e => e.team !== u.team && this.targetable(e) && this.inRange(u, e))) { if (this.grid[to] === -1 && !(R.first_step_waits_for_shorter_way && this.shorterWayOpened(u, to))) { this.stepTo(u, to); u.plan = -1; } return; }
      u.plan = -1;
    }
    if (!this.canHit(u, u.target)) { u.lastHit = null; if (this.chooseTarget(u) > 0 || !u.target) { if (this.aboutToJump(u)) { this.tryCast(u); return; } if (u.canAttack || u.canMove) { u.ready = Math.min(1, u.ready); this.step(u); } if (!(u.usesMana && u.castAnywhere)) return; } }
    if (this.tryCast(u)) return;
    if (u.canAttack && u.target && u.ready >= 1 - EPS && t >= R.first_swing_start - EPS && !(t < u.castFrom - EPS && this.aboutToCast(u)) && !(R.attack_waits_for_walker && this.walking(u, u.target))) {
      u.ready = Math.max(0, u.ready - 1);
      const pool = u.randomAttacks && !(u.taunt?.until > t) ? this.units.filter(e => e.team !== u.team && this.targetable(e) && this.inRange(u, e)) : []; // Fishbones: a new target for every attack, and the ability goes to the latest one (agrim)
      if (pool.length) u.target = pool[(this.rand() * pool.length) | 0];
      u.attack = { tgt: u.target, land: t + this.windup(u, u.swing++, as) }; u.lastHit = u.target;
    }
  }
  /** Full Mana, only waiting for the short delay before a cast. */
  aboutToCast(u) { return !!u.ability && u.usesMana && u.mana >= this.maxMana(u) - 1e-6 && this.time >= u.abilityBusyUntil - EPS && !(u.ability.ready && !u.ability.ready(this, u)); }
  /** Full Mana and an ability that jumps to the target (Jax): it stays where it is until the cast instead of walking there. */
  aboutToJump(u) { return !!u.ability?.jumps && !!u.target && this.dist(u, u.target) > 1 && this.aboutToCast(u); }
  tryCast(u) {
    if (!u.ability || !u.usesMana || u.mana < this.maxMana(u) - 1e-6 || this.time < u.abilityBusyUntil - EPS) return false;
    if (this.time < u.castFrom - EPS) return false;
    if (u.ability.ready && !u.ability.ready(this, u)) return false;
    this.cast(u); return true;
  }
  cast(u) {
    const max = this.maxMana(u), spent = max, manaBefore = u.mana, a = u.ability;
    const dur = a.time ?? this.R.cast_time, hitAt = dur * (a.at ?? 0.5);
    u.mana = this.R.mana_overflow ? Math.min(max, u.mana - max) : 0;
    u.manaLockUntil = this.time + (a.lock ?? Math.max(this.R.mana_lock, dur));
    const start = this.time, c = u.cast = { end: start + dur, manaBefore, done: false, stopped: false, event: null };
    u.swing = 0; u.stats.casts++; if (this.R.cast_resets_attack && dur > 0) u.ready = 1; // an ability with no cast time doesn't interrupt the unit's attacks
    const show = () => { if (!c.stopped) c.event = this.ev('cast', { u: u.i, v: u.target ? u.target.i : -1, name: a.name }); };
    if (a.barEmpties) this.after(a.barEmpties, show); else show(); // on screen a Mana bar can empty after the ability has started
    this.fire(u, 'castStart');
    const land = () => {
      if (u.dead || this.over || u.cast !== c) return;
      c.done = true; if (a.busy) u.abilityBusyUntil = start + a.busy; // not before: an interrupted cast is tried again
      if (!u.target || !this.targetable(u.target)) this.chooseTarget(u);
      u.critNow = this.R.ability_crit_roll === 'per_cast' ? this.rand() < u.s.crit : undefined;
      if (u.target || a.noTarget) { this._running = u; a.run(this, u, u.target); this._running = null; }
      this.fire(u, 'cast', spent); this.fireTeam(u.team, 'cast', u, spent); this.fireTeam(1 - u.team, 'enemyCast', u, spent);
    };
    if (hitAt > 0) this.after(hitAt, land); else land(); // an instant ability lands in the frame the cast starts
  }
  /** A cast that goes on longer: no attacks, no moving and no Mana until it ends. */
  keepCasting(u, seconds) {
    u.cast = { end: this.time + seconds, manaBefore: 0, done: true };
    u.manaLockUntil = Math.max(u.manaLockUntil, this.time + seconds);
  }
  launch(u, tgt) {
    u.stats.attacks++; u.stats.first ??= tgt.name; u.attackCount = (u.attackCount ?? 0) + 1;
    const atk = { tgt, amount: this.attackDamage(u), type: 'physical', kind: 'attack', hits: null, skip: false };
    u.castFrom = this.time + (u.ability?.wait ?? this.R.cast_after_attack); // the attack animation finishes first
    this.fire(u, 'attack', atk); // mana, on-attack effects, and replaced attacks
    if (!atk.noMana) this.gainMana(u, this.R.mana_per_attack[u.role] + u.s.manaPerAttack);
    if (atk.skip) return;
    const land = v => {
      if (atk.hits) { atk.hits(v, atk); return; }
      const dealt = this.damage(u, v, atk.amount, atk.type, atk.kind, { by: 'attack' });
      if (dealt > 0 && !u.dead) this.fire(u, 'hit', v, atk);
    };
    if (this.range(u) > 1) this.projectile(u, tgt, land, u.shotSpeed ? { speed: u.shotSpeed } : {}); else land(tgt);
  }

  /** Some abilities count every few hits as one attack for effects that go off on attacks (Flickerblades, Kraken's Fury). It deals no damage of its own (Vi's slams in 5-6 of the third recording: 80 each, every one alike) and gives no Mana. */
  simulateAttack(u, tgt) {
    const atk = { tgt, amount: this.attackDamage(u), type: 'physical', kind: 'attack', hits: null, skip: false, simulated: true };
    this.fire(u, 'attack', atk);
    if (!u.dead && !tgt.dead) this.fire(u, 'hit', tgt, atk);
  }

  /** A unit's numbers as the in-game panels show them. `magic` is the purple part of Blocked. */
  panel(u) { const s = u.stats; return { damage: s.damage + (this.R.panel_counts_overkill ? s.overkill : 0), blocked: s.blocked, magic: s.blockedMagic, healed: s.healed, shielded: s.shielded }; }

  // ---- run -----------------------------------------------------------------------------------
  frame() {
    this.frames.push([+this.time.toFixed(2), this.units.map(u => u.dead ? 0 : [+(X[u.hover] ?? u.x).toFixed(2), +(Y[u.hover] ?? u.y).toFixed(2), Math.round(u.hp), u.maxHp,
      Math.round(this.shieldTotal(u)), u.usesMana ? Math.round(100 * Math.min(1, u.mana / this.maxMana(u))) : -1,
      (this.time < u.stunUntil ? 1 : 0) | (this.targetable(u) ? 0 : 2), u.target ? u.target.i : -1]), this.units.map(u => { const p = this.panel(u); return [p.damage, p.blocked, p.magic, p.healed, p.shielded].map(Math.round); })]);
  }
  /** Which unit acts before which within a tick. What the rule leaves open is part of fight randomness. */
  turnOrder() {
    const order = this.units.slice(); for (let k = order.length - 1; k > 0; k--) { const j = (this.rand() * (k + 1)) | 0; [order[k], order[j]] = [order[j], order[k]]; }
    if (this.R.move_order === 'front_row_first') { const row = u => { const r = (u.hex / 7) | 0; return u.team ? r : 7 - r; }, front = [0, 1].map(t => Math.min(...order.filter(u => u.team === t).map(row))); order.sort((a, b) => row(a) - front[a.team] - row(b) + front[b.team]); }
    // Rows nearest the middle of the board first, both teams alike, and within a row from right to left on each player's own screen.
    if (this.R.move_order === 'middle_first') { const row = u => u.team ? ROW(u.hex) : 7 - ROW(u.hex), right = u => u.team ? -X[u.hex] : X[u.hex] - 6.5; order.sort((a, b) => row(a) - row(b) || right(b) - right(a)); }
    return order;
  }
  run() {
    this._overtime();
    for (const u of this.units) this.fire(u, 'start');
    for (const team of [0, 1]) this.fireTeam(team, 'start');
    for (const u of this.units) u.hp = u.maxHp;
    const order = this.turnOrder();
    // A recording can show who won a contested hex: that unit acts before the other one.
    const pairs = this.luck?.first ?? [], wrong = () => pairs.find(([a, b]) => order.findIndex(u => u.i === a) > order.findIndex(u => u.i === b));
    for (let p, k = 0; (p = wrong()); k++) { if (k > 50) throw new Error('first_to_hex contradicts itself'); const i = order.findIndex(u => u.i === p[0]), j = order.findIndex(u => u.i === p[1]); [order[i], order[j]] = [order[j], order[i]]; }
    const end = Math.round((this.R.overtime_start + this.R.overtime_length) * this.R.tick_rate), every = Math.round(this.R.tick_rate / 10);
    if (this.R.first_target_before_moving) for (const u of order) this.chooseTarget(u);
    for (const u of order) u.plan = u.target && (u.canAttack || u.canMove) && !this.inRange(u, u.target) ? this.step(u, true) : -1; // everyone plans on the same board
    const fromMiddle = new Map(order.map(u => [u, Math.abs(ROW(u.hex) - 3.5)]));
    if (this.record) this.frame();
    while (!this.over && this.tick < end) {
      this.tick++; this.time = this.tick * this.dt; this._overtime();
      const q = this.queue.get(this.tick);
      if (q) { this.queue.delete(this.tick); for (const fn of q) { fn(); if (this.over) break; } }
      // Units that couldn't start plan again, all on the board as this tick begins.
      const again = () => { for (const u of order) if (u.plan >= 0) { if (u.dead || u.move) { u.plan = -1; continue; } this.chooseTarget(u); u.plan = u.target && !this.inRange(u, u.target) ? this.step(u, true) : -1; } };
      if (this.tick > 1 && this.R.first_step_waits_for_shorter_way) { if (this.tick === 2) this.beforeSwitches(again); else again(); }
      for (let k = 0; k < this.units.length && !this.over; k++) {
        const u = order[k] ?? this.units[k];
        if (this.tick === 1 && this.R.first_step_switches && k < order.length && (k === 0 || fromMiddle.get(u) !== fromMiddle.get(order[k - 1]))) this.switchFirstTargets(order.filter(v => fromMiddle.get(v) === fromMiddle.get(u)));
        if (!u.dead) this.act(u);
      }
      if (this.record) for (const u of this.units) if (!u.dead) this.noteTarget(u);
      if (this.record && (this.tick % every === 0 || this.over)) this.frame();
    }
    if (!this.over) this.finish(-1);
    return this.over;
  }
}
