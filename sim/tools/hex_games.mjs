// The recordings Codex read hex by hex (games 15 and 16, December 26), for mechanics.mjs --games. Not a tool of its own.
//
// A unit is known by its starting hex, as in research/requests/0005: A25 is agrim's row 2, column 5, and E25 the same for the enemy, each from its own view.
// vod-fights/<folder>/readings.json holds what was read: `units` as first handed in (0017 and 0021), and in `corrected` what 0022 changed later. What gets a row
// is decided by the reading alone, before any score: a unit that couldn't be read has none, and one that could be either of two is counted apart.
import { readFileSync, readdirSync, existsSync } from 'node:fs'; import path from 'node:path';

export const HEX_FOLDERS = ['blind_2026-12-26', 'blind_2026-12-26b'];
const ZERO = 0.1; // these recordings' clock starts this much before the sim's too
const WALKED = [1, 2.5, 4.5, 7, 10], TIMES = [0.4, ...WALKED];
// What a unit brought from earlier rounds and nobody knows: his Health from kills, his swords.
const CARRIED = { 'blind_2026-12-26': { 'Dr. Mundo': ['dies', 'lives', 'health'], Viego: ['damage'] } };
export const hexName = h => { const own = h < 28, q = own ? h : 55 - h; return `${own ? 'A' : 'E'}${4 - Math.floor(q / 7)}${q % 7 + 1}`; };
export const hexNumber = s => { const q = (4 - s[1]) * 7 + +s[2] - 1; return s[0] === 'A' ? q : 55 - q; };
const middle = l => l.length ? l.slice().sort((a, b) => a - b)[l.length >> 1] : null;

/** The first reading with the later corrections put over it, unless `first` asks for what was handed in blind. */
export function readingOf(round, first = false) {
  return Object.fromEntries(Object.entries(round.units).map(([s, u]) => {
    const c = first ? {} : round.corrected?.[s] ?? {}, places = { ...u.places, ...c.places }; for (const t in places) if (!places[t]) delete places[t];
    return [s, { ...u, ...c, places }];
  }));
}
export function readHexGames(fights, { first = false, follow = false } = {}) {
  return HEX_FOLDERS.flatMap(folder => {
    const file = path.join(fights, folder, 'readings.json'); if (!existsSync(file)) return [];
    const rounds = JSON.parse(readFileSync(file));
    return readdirSync(path.join(fights, folder)).map(f => /^(\d-\d)\.json$/.exec(f)?.[1]).filter(r => rounds[r] && (!follow || rounds[r].winner)).sort()
      .map(round => ({ folder, round, hexes: true, follow, real: { winner: rounds[round].winner, length: rounds[round].length, units: readingOf(rounds[round], first) } }));
  });
}

/** Has every cast and death come when it did in the recording, and puts every unit where it was at 4.5s. What the sim still decides is whom units go for and how they move. */
function followRecording(S, start, units, mover) {
  const cast = S.aboutToCast.bind(S), tryCast = S.tryCast.bind(S), kill = S.kill.bind(S), known = new Map();
  start.forEach((s, i) => {
    const u = S.units[i], r = units[s]; if (!r) return;
    const k = { casts: r.casts && !r.castsUnsure && u.usesMana && u.ability ? r.casts.map(c => c + ZERO - (u.ability.barEmpties ?? 0)) : null, dies: r.dies ?? null, held: r.dies != null || !!r.lives }; known.set(u, k);
    if (k.dies != null) S.after(k.dies + ZERO, () => {
      if (u.dead || S.over) return; const by = k.by && !k.by.dead ? k.by : S.units.find(e => e.team !== u.team && !e.dead && e.target === u);
      if (u.hooks.beforeDeath) u.hooks.beforeDeath = []; k.held = false; u.hp = 0; kill(u, by);
    });
  });
  const due = u => {
    const l = known.get(u)?.casts; if (!l) return true; if (!(l[0] <= S.time + 1e-6)) return false;
    u.mana = Math.max(u.mana, S.maxMana(u)); u.abilityBusyUntil = Math.min(u.abilityBusyUntil, S.time); return true;
  };
  S.aboutToCast = u => due(u) && cast(u);
  S.tryCast = u => { if (!due(u)) return false; const done = tryCast(u); if (done) known.get(u)?.casts?.shift(); return done; };
  S.kill = (u, by) => { const k = known.get(u); if (k) k.by = by ?? k.by; if (k?.held) { u.hp = 1; return; } kill(u, by); };
  S.after(4.5 + ZERO + 0.02, () => {
    const l = start.map((s, i) => [S.units[i], units[s]?.places['4.5']]).filter(([u, p]) => Array.isArray(p) && !u.dead).map(([u, p]) => [u, hexNumber(p[0])]);
    for (const [u] of l) for (const h of [u.hex, u.move?.from]) if (h != null && S.grid[h] === u.i) S.grid[h] = -1;
    for (const [u, want] of l) {
      const h = S.grid[want] === -1 ? want : S.freeHexNear(want), to = h < 0 ? u.hex : h; S.grid[to] = u.i; if (to === u.hex) continue;
      u.hex = to; u.x = mover.X[to]; u.y = mover.Y[to]; u.move = null; u.plan = -1; if (u.target && !S.canHit(u, u.target)) { u.attack = null; u.target = null; }
    }
  });
}

/** Plays one round and notes for every starting hex what each run did. */
export function playHexGame({ prepare, build, addExtras, patch, rulesFile, X, Y }, { folder, round, real, follow }, spec, { runs, firstSeed, rules }) {
  const P = prepare(addExtras(spec, folder, round), patch, rulesFile, rules), seen = {}, lengths = []; let wins = 0;
  const nearest = ([x, y]) => { let b = 0, d = 9; for (let h = 0; h < X.length; h++) { const k = Math.hypot(X[h] - x, Y[h] - y); if (k < d - 1e-6) { d = k; b = h; } } return hexName(b); };
  for (let seed = firstSeed; seed < firstSeed + runs; seed++) {
    const S = build(P, seed, true), start = S.units.map(u => hexName(u.hex)), n = start.length, launch = S.launch, target = {}, lands = {}, first = {}, mark = { 5: [], 10: [], 15: [] };
    if (follow) followRecording(S, start, real.units, { X, Y });
    S.launch = function (u, t) { target[u.i] ??= start[t.i] ?? t.name; return launch.call(this, u, t); };
    for (const team of [0, 1]) S.onTeam(team, 'dealt', i => { if (i.src && i.kind === 'attack') lands[i.src.i] ??= S.time; });
    const damage = u => u.stats.damage + (u.stats.overkill ?? 0); // with overkill, as the panel counts it
    for (const t in mark) S.after(+t + ZERO, () => S.units.slice(0, n).forEach((u, i) => { mark[t][i] = { damage: damage(u), health: u.dead ? 0 : 100 * u.hp / u.maxHp }; }));
    S.run(); lengths.push(S.over.time); wins += S.over.winner === 'ab'.indexOf(real.winner);
    for (const e of S.log) if (e.type === 'move' && e.t < 1) first[e.u] ??= hexName(e.to);
    const frames = TIMES.map(t => S.frames.find(f => f[0] >= t + ZERO - 0.001));
    start.forEach((s, i) => {
      const u = S.units[i], o = seen[s] ??= { name: u.name.replace(/ \(.*/, '').replace('Infernal ', ''), role: u.role, target: [], lands: [], step: [], places: {}, casts: [], died: [], total: [], damage: { 5: [], 10: [] }, health: { 5: [], 10: [], 15: [] } };
      o.target.push(target[i]); o.lands.push(lands[i] ?? null); o.step.push(first[i]); o.casts.push(S.log.filter(e => e.type === 'cast' && e.u === i).map(e => e.t)); o.died.push(u.stats.diedAt ?? null); o.total.push(damage(u));
      TIMES.forEach((t, k) => (o.places[t] ??= []).push(frames[k] ? frames[k][1][i] ? nearest(frames[k][1][i]) : 'dead' : u.dead ? 'dead' : null));
      for (const t in mark) { o.health[t].push(mark[t][i]?.health ?? null); if (+t < 15) o.damage[t].push(mark[t][i]?.damage ?? null); }
    });
  }
  return measureHexGame(real, seen, { folder, runs, lengths, wins: wins / runs, follow });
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
    if (r.target?.length) add(2, r.target.length === 1 ? 'first target' : 'first target, one of two', `${u} attacks ${r.target.join(' or ')} first`, r.hits ?? 1, share(o.target, h => r.target.includes(h)));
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
