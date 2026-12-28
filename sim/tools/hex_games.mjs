// The recordings Codex read hex by hex (games 15 and 16, December 26), for mechanics.mjs --games. Not a tool of its own.
//
// A unit is known by its starting hex, as in research/requests/0005: A25 is agrim's row 2, column 5, and E25 the same for the enemy, each from its own view.
// vod-fights/<folder>/readings.json holds what was read: `units` as first handed in (0017 and 0021), and in `corrected` what 0022, agrim and measured frames changed later. What gets a row
// is decided by the reading alone, before any score: a unit that couldn't be read has none, and one that could be either of two is counted apart.
import { readFileSync, readdirSync, existsSync } from 'node:fs'; import path from 'node:path'; import { X, Y } from '../src/hex.js';

export const HEX_FOLDERS = ['blind_2026-12-26', 'blind_2026-12-26b'];
const ZERO = 0.1; // these recordings' clock starts this much before the sim's too
const WALKED = [1, 2.5, 4.5, 7, 10], TIMES = [0.4, ...WALKED];
// What a unit brought from earlier rounds and nobody knows: his Health from kills, his swords.
const CARRIED = { 'blind_2026-12-26': { 'Dr. Mundo': ['dies', 'lives', 'health'], Viego: ['damage'] } };
export const hexName = h => { const own = h < 28, q = own ? h : 55 - h; return `${own ? 'A' : 'E'}${4 - Math.floor(q / 7)}${q % 7 + 1}`; };
export const hexNumber = s => { const q = (4 - s[1]) * 7 + +s[2] - 1; return s[0] === 'A' ? q : 55 - q; };
const middle = l => l.length ? l.slice().sort((a, b) => a - b)[l.length >> 1] : null;

const spot = h => { const n = hexNumber(h); return [X[n], Y[n]]; }, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const nearest = p => { let b = 0, d = 9; for (let h = 0; h < X.length; h++) { const k = far(spotOf(h), p); if (k < d - 1e-6) { d = k; b = h; } } return hexName(b); }, spotOf = h => [X[h], Y[h]];
/** The hexes a moving unit can have been on at `t`: those nearest to it at any moment within the reading error (0022: 0.1s for a clean move, 0.2s for an unclear one).
 *  A leg is [when, hex] from leaving to arriving. Between two times that were read it goes at an even speed, which also gives a hex it passed without a time. */
export function placesOnTheWay(legs, t) {
  const at = q => {
    const l = legs.findLast(l => l.at[0][0] <= q + 1e-9); if (!l) return legs[0].at[0][1].split('/'); const p = l.at, end = p.at(-1); if (q >= end[0] - 1e-9) return end[1].split('/');
    if (l.how === 'blink' || l.how === 'portal') return [p[0][1]]; // gone from one hex and back on the other, with nothing in between
    const k = p.findLastIndex(([w]) => w != null && w <= q + 1e-9), n = p.findIndex(([w], i) => i > k && w != null), way = p.slice(k, n + 1).map(([, h]) => spot(h.split('/')[0])), long = way.map((w, i) => i ? far(w, way[i - 1]) : 0);
    let left = (q - p[k][0]) / (p[n][0] - p[k][0]) * long.reduce((a, x) => a + x), i = 1; while (i < way.length - 1 && left > long[i]) left -= long[i++];
    const f = long[i] ? left / long[i] : 0; return [nearest(way[i].map((v, c) => way[i - 1][c] + (v - way[i - 1][c]) * f))];
  };
  const error = Math.max(0.1, ...legs.filter(l => !l.sure && l.at[0][0] <= t + 0.2 + 1e-9 && l.at.at(-1)[0] >= t - 0.2 - 1e-9).map(() => 0.2)), out = new Set();
  for (let k = Math.round(-error * 100); k <= Math.round(error * 100); k++) for (const h of at(t + k / 100)) out.add(h);
  const now = at(t); return [...now, ...[...out].filter(h => !now.includes(h))]; // the likeliest first
}
/** The first reading with the later corrections put over it, unless `first` asks for what was handed in blind. */
export function readingOf(round, first = false) {
  return Object.fromEntries(Object.entries(round.units).map(([s, u]) => {
    const c = first ? {} : round.corrected?.[s] ?? {}, places = { ...u.places, ...c.places };
    for (const t in places) if (!places[t]) delete places[t]; else if (c.legs && +t >= 4.5 && Array.isArray(places[t])) places[t] = placesOnTheWay(c.legs, +t);
    return [s, { ...u, ...c, places }];
  }));
}
export function readHexGames(fights, { first = false, follow = false } = {}) {
  const judged = first ? [] : JSON.parse(readFileSync(path.join(fights, 'first_targets_by_agrim.json'))); // agrim's answers go before any other reading
  return HEX_FOLDERS.flatMap((folder, k) => {
    const file = path.join(fights, folder, 'readings.json'); if (!existsSync(file)) return [];
    const rounds = JSON.parse(readFileSync(file));
    return readdirSync(path.join(fights, folder)).map(f => /^(\d-\d)\.json$/.exec(f)?.[1]).filter(r => rounds[r] && (!follow || rounds[r].winner)).sort()
      .map(round => ({ folder, round, hexes: true, follow, real: { winner: rounds[round].winner, length: rounds[round].length, units: readingOf(rounds[round], first), judged: Object.fromEntries(judged.filter(j => j.game === 15 + k && j.round === round).map(j => [j.hex, j.target])) } }));
  });
}

/** Has every cast and death that was read come when it did in the recording, and puts every unit where it was at 4.5s. The sim still decides whom units go for, how they move, what stuns
 *  and moves them, and how much damage they take, though a unit that was still seen alive can't die of it. Returns what has to hold, for held() to check afterwards. */
function followRecording(S, start, units, mover) {
  const cast = S.aboutToCast, tryCast = S.tryCast, kill = S.kill, known = new Map(), at45 = [];
  start.forEach((s, i) => {
    const u = S.units[i], r = units[s]; if (!r) return;
    const casts = r.casts && !r.castsUnsure && u.usesMana && u.ability ? r.casts : null, seen = Object.entries(r.places ?? {}).filter(([, p]) => Array.isArray(p)).map(([t]) => +t);
    // Someone whose end wasn't read lives at least until last seen: on a hex, casting, or with Health left.
    const k = { casts, dies: r.dies ?? null, until: r.lives || r.dies != null ? Infinity : Math.max(0, ...seen, ...casts ?? [], ...Object.entries(r.health ?? {}).filter(([, h]) => h > 0).map(([t]) => +t)) + ZERO }; known.set(u, k);
    for (const c of casts ?? []) if (k.dies == null || c <= k.dies) S.after(c + ZERO - (u.ability.barEmpties ?? 0), () => { // it did cast, so nothing in the sim may stop it: no stun, swing, step or missing Mana
      if (u.dead || S.over) return; u.stunUntil = Math.min(u.stunUntil, S.time); u.attack = null; u.mana = Math.max(u.mana, S.maxMana(u)); if (!u.target || !S.targetable(u.target)) S.chooseTarget(u);
      u.target ??= S.nearest(u, S.enemies(u))[0] ?? null; S.cast(u);
    });
    if (k.dies != null) S.after(k.dies + ZERO, () => {
      if (u.dead || S.over) return; const by = k.by && !k.by.dead ? k.by : S.units.find(e => e.team !== u.team && !e.dead && e.target === u);
      if (u.hooks.beforeDeath) u.hooks.beforeDeath = []; k.until = 0; u.hp = 0; kill.call(S, u, by);
    });
  });
  S.aboutToCast = u => !known.get(u)?.casts && cast.call(S, u); S.tryCast = u => !known.get(u)?.casts && tryCast.call(S, u);
  S.kill = (u, by) => { const k = known.get(u); if (k) k.by = by ?? k.by; if (k && S.time < k.until) { u.hp = 1; return; } kill.call(S, u, by); };
  S.after(4.5 + ZERO + 0.02, () => {
    const l = start.map((s, i) => ({ u: S.units[i], p: units[s]?.places['4.5'] })).filter(({ u, p }) => Array.isArray(p) && !u.dead).map(({ u, p }) => ({ u, p: p.map(hexNumber) })), taken = new Set();
    const put = (u, h) => {
      for (const g of [u.hex, u.move?.from]) if (g != null && S.grid[g] === u.i) S.grid[g] = -1; if (!u.ghost) S.grid[h] = u.i; if (h === u.hex && !u.move && u.hover === undefined) return;
      u.hex = h; u.x = mover.X[h]; u.y = mover.Y[h]; u.move = null; u.hover = undefined; u.plan = -1; if (u.target && !S.canHit(u, u.target)) { u.attack = null; u.target = null; }
    };
    for (const { u } of l) for (const g of [u.hex, u.move?.from]) if (g != null && S.grid[g] === u.i) S.grid[g] = -1;
    for (const o of l.sort((a, b) => !!a.u.ghost - !!b.u.ghost || a.p.length - b.p.length)) { o.to = o.p.find(h => o.u.ghost || !taken.has(h)); if (o.to != null && !o.u.ghost) taken.add(o.to); } // units with one possible hex first
    for (const u of S.units) if (!u.dead && !u.ghost && !l.some(o => o.u === u) && [u.hex, u.move?.from].some(g => taken.has(g))) { // nobody read where this one was, and it can't be here
      const free = [...S.grid.keys()].filter(h => !taken.has(h) && (S.grid[h] === -1 || S.grid[h] === u.i)).sort((a, b) => far(spotOf(a), spotOf(u.hex)) - far(spotOf(b), spotOf(u.hex))); if (free.length) put(u, free[0]);
    }
    for (const { u, to } of l) if (to != null) put(u, to);
    for (const { u, p, to } of l) { if (to == null) put(u, S.freeHexNear(p[0])); at45.push({ u, s: hexName(u.startHex), ok: p.includes(u.hex) && nearest([u.x, u.y]) === hexName(u.hex) }); }
  });
  return { known, at45 };
}
/** Whether a run with --follow really had what was read: [kind, what, when, as recorded] for every cast, death, unit still seen alive and place at 4.5s. */
function held(S, { known, at45 }) {
  const out = at45.map(({ u, s, ok }) => ['recorded place at 4.5s', `${s} ${u.name}`, 4.5, ok]);
  for (const [u, k] of known) {
    const own = S.log.filter(e => e.type === 'cast' && e.u === u.i).map(e => e.t), n = `${hexName(u.startHex)} ${u.name}`, l = k.casts ?? [], died = u.stats.diedAt;
    l.forEach((c, i) => out.push(['recorded cast', `${n} cast ${i + 1}`, c, own.length === l.length && Math.abs(own[i] - c - ZERO) <= 0.05]));
    if (k.dies != null) out.push(['recorded death', `${n} dies`, k.dies, Math.abs((died ?? 99) - k.dies - ZERO) <= 0.05]); else out.push(['still seen alive', n, k.until, died == null || died >= k.until - 0.05]);
  }
  return out;
}

/** Plays one round and notes for every starting hex what each run did. */
export function playHexGame({ prepare, build, addExtras, patch, rulesFile, X, Y }, { folder, round, real, follow }, spec, { runs, firstSeed, rules }) {
  const P = prepare(addExtras(spec, folder, round), patch, rulesFile, rules), seen = {}, lengths = [], kept = new Map(); let wins = 0;
  for (let seed = firstSeed; seed < firstSeed + runs; seed++) {
    const S = build(P, seed, true), start = S.units.map(u => hexName(u.hex)), n = start.length, launch = S.launch, target = {}, lands = {}, first = {}, mark = { 5: [], 10: [], 15: [] };
    const recorded = follow && followRecording(S, start, real.units, { X, Y });
    S.launch = function (u, t) { target[u.i] ??= start[t.i] ?? t.name; return launch.call(this, u, t); };
    for (const team of [0, 1]) S.onTeam(team, 'dealt', i => { if (i.src && i.kind === 'attack') lands[i.src.i] ??= S.time; });
    const damage = u => u.stats.damage + (u.stats.overkill ?? 0); // with overkill, as the panel counts it
    for (const t in mark) S.after(+t + ZERO, () => S.units.slice(0, n).forEach((u, i) => { mark[t][i] = { damage: damage(u), health: u.dead ? 0 : 100 * u.hp / u.maxHp }; }));
    S.run(); if (recorded) for (const [kind, what, t, ok] of held(S, recorded)) { const k = `${kind}|${what}`, o = kept.get(k) ?? { kind, what, t, ok: 0 }; kept.set(k, o); o.ok += ok / runs; } lengths.push(S.over.time); wins += S.over.winner === 'ab'.indexOf(real.winner);
    for (const e of S.log) if (e.type === 'move' && e.t < 1) first[e.u] ??= hexName(e.to);
    const frames = TIMES.map(t => S.frames.find(f => f[0] >= t + ZERO - 0.001));
    start.forEach((s, i) => {
      const u = S.units[i], o = seen[s] ??= { name: u.name.replace(/ \(.*/, '').replace('Infernal ', ''), role: u.role, target: [], lands: [], step: [], places: {}, casts: [], died: [], total: [], damage: { 5: [], 10: [] }, health: { 5: [], 10: [], 15: [] } };
      o.target.push(target[i]); o.lands.push(lands[i] ?? null); o.step.push(first[i]); o.casts.push(S.log.filter(e => e.type === 'cast' && e.u === i).map(e => e.t)); o.died.push(u.stats.diedAt ?? null); o.total.push(damage(u));
      TIMES.forEach((t, k) => (o.places[t] ??= []).push(frames[k] ? frames[k][1][i] ? nearest(frames[k][1][i]) : 'dead' : u.dead ? 'dead' : null));
      for (const t in mark) { o.health[t].push(mark[t][i]?.health ?? null); if (+t < 15) o.damage[t].push(mark[t][i]?.damage ?? null); }
    });
  }
  return [...[...kept.values()].map(o => ({ level: 0, key: o.what, off: null, still: false, ...o })), ...measureHexGame(real, seen, { folder, runs, lengths, wins: wins / runs, follow })];
}

/** The same rows as measure() in mechanics.mjs gives. */
export function measureHexGame(real, seen, { folder, runs, lengths, wins, follow }) {
  const rows = [], share = (l, f) => l.filter(f).length / Math.max(1, l.length);
  const add = (level, kind, what, t, ok, off = null) => rows.push({ level, kind, what, key: what, t, ok, off, still: false }), within = (level, kind, what, t, off, limit) => add(level, kind, what, t, off != null && off <= limit ? 1 : 0, off);
  for (const [s, r] of Object.entries(real.units)) {
    const o = seen[s]; if (!o) throw new Error(`${folder}: no unit on ${s} (${r.unit})`);
    if (o.name !== r.unit.replace(/ (\(.*|clone)/, '').replace('Infernal ', '')) throw new Error(`${folder}: ${s} is ${o.name} on the board and ${r.unit} in the reading`);
    const u = `${s} ${r.unit}`, not = CARRIED[folder]?.[r.unit] ?? [], number = l => { const x = l.filter(v => v != null); return x.length > runs / 2 ? middle(x) : null; }, far = (l, v) => { const m = number(l); return m == null ? null : Math.abs(m - v); };
    for (const t of TIMES) {
      const p = r.places?.[t]; if (!Array.isArray(p) || follow && t <= 4.5) continue;
      const ok = share(o.places[t], h => p.includes(h)); // on the way from one hex to the next, either is right
      if (p.includes(s)) { if (p.length === 1) add(t < 2.5 ? 2 : 3, 'still on its first hex', `${u} still there at ${t}s`, t, ok); } else if (t > 0.4) add(t < 2.5 ? 2 : 3, `place at ${t}s`, `${u} place at ${t}s`, t, ok);
    }
    if (follow) continue;
    if (r.step) add(2, 'first step', `${u} first step`, 0.4, share(o.step, h => h === r.step));
    const judged = real.judged?.[s];
    if (judged) add(2, 'first target, judged by agrim', `${u} attacks ${judged} first`, r.hits ?? 1, share(o.target, h => h === judged));
    else if (r.target?.length) add(2, r.target.length === 1 ? 'first target' : 'first target, one of two', `${u} attacks ${r.target.join(' or ')} first`, r.hits ?? 1, share(o.target, h => r.target.includes(h)));
    if (r.hits != null) within(1, 'first attack lands', `${u} first attack lands`, r.hits, far(o.lands, r.hits + ZERO), 0.1);
    const casts = (r.casts ?? []).map(c => c + ZERO), sim = o.casts.filter(c => c.length).map(c => c[0]);
    if (casts.length) { const m = sim.length > runs / 2 ? middle(sim) : null; within(2, o.role === 'Tank' ? 'first cast, Tanks' : 'first cast, others', `${u} first cast`, m == null ? casts[0] : Math.min(m, casts[0]), m == null ? null : Math.abs(m - casts[0]), 0.35); }
    for (let k = 1; k < casts.length; k++) { const g = o.casts.filter(c => c.length > k).map(c => c[k] - c[k - 1]); within(3, 'time between casts', `${u} cast ${k + 1}`, casts[k], g.length > runs / 5 ? Math.abs(middle(g) - (casts[k] - casts[k - 1])) : null, 0.35); }
    if (r.dies != null && !not.includes('dies')) { const m = number(o.died), real = r.dies + ZERO; within(4, 'time of death', `${u} dies`, m == null ? real : Math.min(m, real), m == null ? null : Math.abs(m - real), 1); }
    if ((r.dies != null || r.lives) && !not.includes('lives')) add(5, 'lives or dies', u, 99, share(o.died, d => d == null) > 0.5 === !!r.lives ? 1 : 0);
    if (!not.includes('health')) for (const [t, h] of Object.entries(r.health ?? {})) { const m = middle(o.health[t].map(x => x ?? 0)); within(4, `Health at ${t}s`, `${u} Health at ${t}s`, +t, Math.abs(m - h) / 100, 0.1); }
    if (!not.includes('damage')) for (const [t, d] of Object.entries(r.damage ?? {})) {
      const end = t === 'end'; if (d < (end ? 150 : 100)) continue; const m = middle((end ? o.total : o.damage[t]).map(x => x ?? 0)); within(4, end ? 'damage total' : `damage at ${t}s`, `${u} ${end ? 'damage total' : `damage at ${t}s`}`, end ? 99 : +t, Math.abs(m - d) / d, 0.1);
    }
  }
  if (follow || !real.winner) return rows;
  if (real.length) { const off = Math.abs(middle(lengths) - real.length - ZERO); within(4, 'length', 'length', 99, off, 1); }
  add(5, 'winner', 'real winner favoured', 99, wins > 0.5 ? 1 : 0); return rows;
}
