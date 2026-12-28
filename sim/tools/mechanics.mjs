// Compares the sim with the recordings from the mechanics down, and winners last. This is the tool to accept or drop a rule with (agrim, December 25).
//   node tools/mechanics.mjs                                      how the code in this folder does now
//   node tools/mechanics.mjs --before '{"mana_while_stunned":false}'     that rule setting against the code as it is
//   node tools/mechanics.mjs --before origin/main                 another commit or branch against the code as it is (from December 25, 2026 on)
//   node tools/mechanics.mjs --before origin/main --after '{"cast_time":1}'
//   node tools/mechanics.mjs --first                              the earliest difference in every fight, which is where to look next
//   node tools/mechanics.mjs --noise                              the same code with other luck: how much moves without any change. Read better / worse against it
//   node tools/mechanics.mjs --games                              the games Codex read hex by hex (15 and 16) instead of the older ones. Goes with everything above
//   node tools/mechanics.mjs --trusted                            the main score alone: only what agrim judged, from all games. The others print it first too
//     --reading first                                             as handed in blind, without the corrections made later
//     --follow                                                    casts, deaths and the places at 4.5s as recorded. Whom units go for, how they move and what stuns or moves them is still the sim's
// --runs 40   --only 23d/5-3,24b/6-5   --changed: list each measurement that moved, what counts apart from what doesn't. Never who lives or wins, and with --trusted only what counts
//
// Who read what is in vod-fights/sources.json (agrim, December 28, 2026). Only what agrim judged and what the screen prints counts, and a script's readings once agrim has checked a random sample.
// It also says which kinds were read with the help of the sim's own rules (`assumes`), and how precise one reading is.
//
// The five levels are Astra's, passed on by agrim. The further down, the more unrelated errors can produce or hide the same number:
// 1 direct observations, 2 single decisions, 3 sequences, 4 totals, 5 outcomes. Don't argue for or against a rule from level 5.
import { readFileSync, readdirSync, existsSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism, tmpdir } from 'node:os';
import { playHexGame, readHexGames } from './hex_games.mjs'; import { NAMES, PANELS, SOURCES, counts, readBy } from './sources.mjs'; import { exactTies } from './rival_targets.mjs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';

const SIM = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), FIGHTS = path.join(SIM, '../vod-fights');
const FOLDERS = Object.keys(PANELS);
const ZERO = 0.1; // the recording's clock starts this much before the sim's
const PLACES = [0.4, 1, 2.5, 4.5];
const short = name => name.replace(/ \(.*/, '').replace('Infernal ', ''); // "Akali (True Damage)" is "Akali" in the results
const middle = l => l.length ? l.slice().sort((a, b) => a - b)[l.length >> 1] : null;

// ---- what the recording shows ----------------------------------------------------------------
function readResults(folder, read) {
  const rounds = {};
  for (const part of read(path.join(FIGHTS, folder, 'RESULTS.md')).split(/\n## /).slice(1)) {
    const m = /^(\d-\d), ([ab]) wins, ~?([\d.]+)s/.exec(part); if (!m) continue;
    const units = {}, twice = new Set();
    let heads = null; // the first table with these columns. Older results have more tables below it
    for (const line of part.split('\n')) {
      const c = line.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
      if (c[0] === 'Unit') { if (heads) break; heads = c.map(x => x.toLowerCase()); continue; }
      const name = /^([ab])[ :]\s*(.+)$/.exec(c[0]); if (!heads || !name || c.length < 4) continue;
      const u = `${name[1]} ${short(name[2])}`, at = k => c[heads.indexOf(k)] ?? '';
      if (units[u]) twice.add(u);
      const dies = at('dies'), casts = at('casts');
      units[u] = {
        lives: dies === 'alive', dies: /^~?[\d.]+$/.test(dies) ? +dies.replace('~', '') + ZERO : null,
        casts: casts.includes('?') ? [] : (casts.match(/\d+\.\d/g) ?? []).map(x => +x + ZERO),
        damage: /^\d+$/.test(at('damage')) ? +at('damage') : null, blocked: /^\d+$/.test(at('blocked')) ? +at('blocked') : null, healed: /^\d+$/.test(at('shields and healing')) ? +at('shields and healing') : null,
      };
    }
    for (const u of twice) delete units[u]; // two of the same champion on a team can't be told apart
    rounds[m[1]] = { winner: m[2], length: +m[3] + ZERO, units, places: {}, hits: {}, gaps: {} };
  }
  return rounds;
}
const csv = text => { const [head, ...l] = text.trim().split(/\r?\n/), names = head.split(','); return l.map(x => Object.fromEntries(x.split(',').map((v, i) => [names[i], v]))); };
const unitKey = s => { const m = /^(.+) \(([ab])\)$/.exec(s); return m ? `${m[2]} ${short(m[1])}` : null; };

/** `read`: for the test that each kind really comes from the files sources.json names. */
export function readRecordings(read = f => readFileSync(f, 'utf8')) {
  const jobs = [], gaps = csv(read(path.join(FIGHTS, 'attack_gaps.csv'))); // from attack_gaps.mjs
  FOLDERS.forEach(folder => {
    const rounds = readResults(folder, read);
    for (const c of csv(read(path.join(FIGHTS, folder, 'routes_first_5s.csv')))) {
      const u = unitKey(c.unit); if (!rounds[c.round] || !u || c.how !== 'seen' || c.fit > 0.12) continue; // a path that doesn't fit the hexes was misread
      ((rounds[c.round].places[u]) ??= {})[(+c.time).toFixed(1)] = [+c.hx, 4 * Math.sqrt(3) / 2 - c.hy];
    }
    for (const f of readdirSync(path.join(FIGHTS, 'panels'))) {
      const m = new RegExp(`_${PANELS[folder]}_(\\d-\\d)\\.csv$`).exec(f); if (!m || !rounds[m[1]]) continue;
      // A unit's first row holds everything before the panel was opened, and a jump after an unread stretch can hold several hits.
      const seen = new Set();
      for (const c of csv(read(path.join(FIGHTS, 'panels', f)))) { const u = unitKey(c.unit); if (seen.has(u) && !(+c.unread > 0.1) && +c.jump >= 15) (rounds[m[1]].hits[u] ??= []).push([+c.seconds + ZERO, +c.jump]); seen.add(u); }
    }
    for (const c of gaps) if (c.folder === folder && rounds[c.round]) (rounds[c.round].gaps[unitKey(c.unit)] ??= []).push([+c.time, +c.gap]);
    for (const r in rounds) if (existsSync(path.join(FIGHTS, folder, `${r}.json`))) jobs.push({ folder, round: r, real: rounds[r] });
  });
  return jobs;
}

// ---- what the sim does ------------------------------------------------------------------------
/** Plays the jobs with the code in `root` and calls back with each fight's measurements. */
export async function simulate({ root = SIM, rules = {}, runs, firstSeed = 1, jobs }, done) {
  const load = f => import(pathToFileURL(path.join(root, f)).href);
  const [{ prepare, build }, { loadPatch, loadRules }, { X, Y, DIST }, { addExtras, LATE_ITEMS, TRUE_DAMAGE }] = await Promise.all(['src/setup.js', 'src/load.js', 'src/hex.js', 'predictions/extras.mjs'].map(load));
  const nearestHex = p => { let b = 0, d = 9; for (let h = 0; h < X.length; h++) { const k = Math.hypot(X[h] - p[0], Y[h] - p[1]); if (k < d) { d = k; b = h; } } return b; };
  for (const { id, folder, round, real, hexes, follow } of jobs) {
    if (hexes) { done({ id, rows: playHexGame({ prepare, build, addExtras, patch: loadPatch('19.2b'), rulesFile: loadRules(), X, Y }, { folder, round, real, follow }, JSON.parse(readFileSync(path.join(FIGHTS, folder, `${round}.json`))), { runs, firstSeed, rules }) }); continue; }
    if (LATE_ITEMS?.[folder]?.[round]) { done({ id, rows: [] }); continue; } // agrim leaves these rounds out
    const spec = addExtras(JSON.parse(readFileSync(path.join(FIGHTS, folder, `${round}.json`))), folder, round), side = TRUE_DAMAGE?.[folder]?.[round];
    if (side) spec.b.options = { ...(spec.b.options ?? {}), trueDamageSide: side };
    const P = prepare(spec, loadPatch('19.2b'), loadRules(), rules), seen = {}, speeds = {}, lengths = []; let wins = 0, roster = [];
    for (let seed = firstSeed; seed < firstSeed + runs; seed++) {
      const S = build(P, seed, true), keys = S.units.map(u => `${'ab'[u.team]} ${short(u.name)}`), hits = new Map(), targets = {}, launches = keys.map(() => []), launch = S.launch;
      S.launch = function (u, tgt) { launches[u.i]?.push(this.time); return launch.call(this, u, tgt); }; // when an attack really leaves, wind-up and all
      const count = (u, x) => { if (u) { const k = keys[u.i], t = S.tick; if (!hits.has(k)) hits.set(k, new Map()); hits.get(k).set(t, (hits.get(k).get(t) ?? 0) + x); } };
      for (const team of [0, 1]) { S.onTeam(team, 'dealt', i => count(i.src, i.dealt + i.over)); S.onTeam(team, 'credit', i => count(i.src, i.amount)); } // with overkill, as the panel counts it
      S.after(2.5 + ZERO, () => S.units.forEach((u, i) => { targets[keys[i]] = u.target ? keys[u.target.i] : null; }));
      for (let k = 0; k < 24; k++) S.after(k / 2 + ZERO, () => keys.forEach((n, i) => { const u = S.units[i]; if (!u.dead) ((speeds[n] ??= [])[k] ??= []).push(S.attackSpeed(u)); }));
      roster = keys; S.run(); lengths.push(S.over.time); wins += S.over.winner === 'ab'.indexOf(real.winner);
      S.units.slice(0, keys.length).forEach((u, i) => {
        const o = seen[keys[i]] ??= { melee: S.range(u) < 2, start: [X[u.startHex], Y[u.startHex]], died: [], casts: [], damage: [], blocked: [], healed: [], places: PLACES.map(() => []), target: [], hits: [], launches: [] };
        o.died.push(u.stats.diedAt); o.casts.push(S.log.filter(e => e.type === 'cast' && e.u === i).map(e => e.t));
        o.damage.push(u.stats.damage + (u.stats.overkill ?? 0)); o.blocked.push(u.stats.blocked); o.healed.push(u.stats.healed + u.stats.shielded); o.target.push(targets[keys[i]]); o.launches.push(launches[i]);
        o.hits.push([...(hits.get(keys[i]) ?? [])].map(([t, x]) => [t * S.dt, x]));
        PLACES.forEach((t, k) => { const f = S.frames.find(f => f[0] >= t + ZERO - 0.001); if (f?.[1][i]) o.places[k].push(f[1][i]); });
      });
    }
    done({ id, rows: measure(real, seen, { roster, speeds, lengths, wins: wins / runs, runs, nearestHex, DIST }) });
  }
}

const ATTACK = 0.05, NEAR = 0.6; // seconds an attack may be off (bars are read to 1/30 s), and how much of a gap away an attack still counts as the same one

/** For each recorded hit, whether one run has it: the same size within 2 seconds. A sim hit answers for one recorded hit only. */
export function matchHits(real, sim) {
  const left = sim.slice().sort((a, b) => a[0] - b[0]), out = real.map(() => false);
  for (const [i, [t, x]] of [...real.entries()].sort((a, b) => a[1][0] - b[1][0])) {
    const k = left.findIndex(([q, y]) => Math.abs(q - t) <= 2 && Math.abs(y - x) <= Math.max(1, x * 0.01)); if (k >= 0) { left.splice(k, 1); out[i] = true; }
  }
  return out;
}

/** One row per measurement: { level, kind, what, key, t: when, ok: 0 to 1, off: how far or null, still: nobody moved here }.
 *  What gets a row is decided by the recording alone, so two versions of the sim are scored on the same rows. If the sim never does it, the row is wrong. */
export function measure(real, seen, { roster, speeds, lengths, wins, runs, nearestHex, DIST }) {
  const rows = [], nth = new Map();
  const add = (level, kind, what, t, ok, off = null, still = false) => { const id = `${kind}|${what}`, n = (nth.get(id) ?? 0) + 1; nth.set(id, n); rows.push({ level, kind, what, key: `${what}|${n}`, t, ok, off, still }); }; // the same hit can come twice
  const within = (level, kind, what, t, off, limit) => add(level, kind, what, t, off != null && off <= limit ? 1 : 0, off);
  const share = (l, f) => l.length ? l.filter(f).length / l.length : 0;
  for (const [u, r] of Object.entries(real.units)) {
    const s = seen[u]; if (!s) continue;
    const hits = real.hits[u] ?? [], found = s.hits.map(l => matchHits(hits, l));
    hits.forEach(([t, x], i) => add(1, 'hit size', `${u} hits for ${x}`, t, share(found, l => l[i]) >= 0.1 ? 1 : 0)); // in at least one run in ten
    const first = s.casts.map(c => c[0]).filter(x => x != null);
    if (r.casts.length) { const m = first.length > runs / 2 ? middle(first) : null; within(2, 'first cast', `${u} first cast`, m == null ? r.casts[0] : Math.min(m, r.casts[0]), m == null ? null : Math.abs(m - r.casts[0]), 0.35); }
    for (let k = 1; k < r.casts.length; k++) { const g = s.casts.filter(c => c.length > k).map(c => c[k] - c[k - 1]); within(3, 'time between casts', `${u} cast ${k + 1}`, r.casts[k], g.length > runs / 5 ? Math.abs(middle(g) - (r.casts[k] - r.casts[k - 1])) : null, 0.35); }
    if (r.dies != null || r.lives) {
      const died = s.died.filter(x => x != null);
      add(5, 'lives or dies', u, 99, (died.length < runs / 2) === r.lives ? 1 : 0);
      if (r.dies != null) { const m = died.length >= runs / 2 ? middle(died) : null; within(4, 'time of death', `${u} dies`, m == null ? r.dies : Math.min(m, r.dies), m == null ? null : Math.abs(m - r.dies), 1); }
    }
    for (const [k, name] of [['damage', 'damage total'], ['blocked', 'blocked total'], ['healed', 'healing and shields total']]) if (r[k] >= 150) within(4, name, `${u} ${name}`, 99, Math.abs(middle(s[k]) - r[k]) / r[k], 0.1);
  }
  for (const [u, all] of Object.entries(real.gaps)) {
    const s = seen[u], usual = middle(all.map(g => g[1])), l = all.filter(g => g[1] < 1.6 * usual && g[1] > 0.5 * usual); if (!s || l.length < 3) continue; // longer: it walked, was stunned, or an attack wasn't read
    // When attacks really leave in the sim. The first recorded one is the unit's first if it comes sooner than one whole gap.
    const start = all[0][0] + ZERO; if (start < usual) { const f = s.launches.filter(x => x.length).map(x => x[0]); within(1, 'first attack', `${u} first attack`, start, f.length > runs / 2 ? Math.abs(middle(f) - start) : null, ATTACK); }
    for (const [t, gap] of l) {
      const sim = [];
      s.launches.forEach((x, run) => {
        let k = -1; x.forEach((q, i) => { if (Math.abs(q - t - ZERO) <= NEAR * gap && (k < 0 || Math.abs(q - t - ZERO) < Math.abs(x[k] - t - ZERO))) k = i; });
        if (k >= 0 && x[k + 1] != null && !s.casts[run].some(c => c > x[k] && c < x[k + 1])) sim.push(x[k + 1] - x[k]);
      });
      within(1, 'time between attacks', `${u} attack after ${t.toFixed(1)}s`, t, sim.length > runs / 5 ? Math.abs(middle(sim) - gap) : null, ATTACK);
    }
    // Attack Speed by itself, whatever the wind-ups do: the average gap against 1 / Attack Speed at that time.
    const pairs = l.map(([t, gap]) => [gap, 1 / middle(speeds[u]?.[Math.round(t * 2)] ?? [])]).filter(p => p[1] > 0), sum = k => pairs.reduce((a, p) => a + p[k], 0);
    within(1, 'attack speed', `${u} attack speed`, l[0][0], pairs.length >= 3 ? Math.abs(sum(1) / sum(0) - 1) : null, 0.03);
  }
  for (const [u, at] of Object.entries(real.places)) {
    const s = seen[u]; if (!s || !at['0.0'] || Object.keys(real.units).length && !(u in real.units)) continue;
    PLACES.forEach((t, k) => {
      const p = at[t.toFixed(1)]; if (!p || !s.places[k].length) return;
      const walked = Math.hypot(p[0] - s.start[0], p[1] - s.start[1]) > 0.4 || share(s.places[k], q => Math.hypot(q[0] - s.start[0], q[1] - s.start[1]) > 0.4) >= 0.5;
      add(t <= 1 ? 2 : 3, t === 0.4 ? 'first step' : `place at ${t}s`, `${u} ${t === 0.4 ? 'first step' : `place at ${t}s`}`, t, share(s.places[k], q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.5), null, !walked);
    });
    // Whom a melee unit opened on can be told when it stood still from 2 to 3s with a single enemy next to it.
    const still = ['2.0', '2.5', '3.0'].map(t => at[t] && nearestHex(at[t])); if (still.some(h => h == null) || new Set(still).size > 1) continue;
    const near = Object.entries(real.places).filter(([e, q]) => e[0] !== u[0] && ['2.0', '2.5', '3.0'].some(t => q[t] && DIST[nearestHex(q[t])][still[0]] === 1)).map(([e]) => e);
    // Every enemy on the board has to be seen or known to be dead. One nobody saw could have been the target. That includes training dummies, which the sim leaves out. Two of the same champion can't be told apart.
    const foe = e => e[0] !== u[0], enemies = [...roster.filter(foe), ...Object.keys(real.places).filter(e => foe(e) && !roster.includes(e))], everyone = new Set(enemies).size === enemies.length && enemies.every(e => real.places[e]?.['2.5'] || real.units[e]?.dies != null && real.units[e].dies < 2.6);
    if (s.melee && near.length === 1 && everyone) add(2, 'target at 2.5s', `${u} on ${near[0]}`, 2.5, share(s.target, e => e === near[0]));
  }
  // Order of deaths: pairs that really died at least a second apart.
  const dead = Object.entries(real.units).filter(([u, r]) => r.dies != null && seen[u]);
  for (let i = 0; i < dead.length; i++) for (let j = 0; j < dead.length; j++) if (dead[i][1].dies + 1 <= dead[j][1].dies) {
    const a = seen[dead[i][0]].died, b = seen[dead[j][0]].died; add(3, 'order of deaths', `${dead[i][0]} before ${dead[j][0]}`, 99, a.filter((x, k) => (x ?? 1e9) < (b[k] ?? 1e9)).length / runs);
  }
  const off = Math.abs(middle(lengths) - real.length); add(4, 'length', 'length', 99, off <= 1 ? 1 : 0, off);
  add(5, 'winner', 'real winner favoured', 99, wins > 0.5 ? 1 : 0); return rows;
}

// ---- running both sides and printing ----------------------------------------------------------
export async function runSide(side, jobs, runs) {
  const n = Math.max(1, availableParallelism()), todo = jobs.map((j, id) => ({ id, ...j })), out = [];
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((done, fail) => {
    const mine = todo.filter((_, i) => i % n === k); if (!mine.length) return done(); let left = mine.length;
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: { mechanics: true, ...side, runs, jobs: mine } });
    w.on('message', ({ id, rows }) => { out[id] = rows; if (!--left) done(); }); w.on('error', fail);
  })));
  return out;
}
const KINDS = [[0, 'recorded cast'], [0, 'recorded death'], [0, 'still seen alive'], [0, 'recorded place at 4.5s'], [1, 'first attack'], [1, 'first attack lands'], [1, 'time between attacks'], [1, 'attack speed'], [1, 'hit size'], [2, 'first target, judged by agrim'], [2, 'first target'], [2, 'first target, one of two'], [2, 'target at 2.5s'], [2, 'first step'], [2, 'place at 1s'], [2, 'first cast'], [2, 'first cast, Tanks'], [2, 'first cast, others'],
  [3, 'still on its first hex'], [3, 'place at 2.5s'], [3, 'place at 4.5s'], [3, 'place at 7s'], [3, 'place at 10s'], [3, 'time between casts'], [3, 'order of deaths'],
  [4, 'time of death'], [4, 'Health at 5s'], [4, 'Health at 10s'], [4, 'Health at 15s'], [4, 'damage at 5s'], [4, 'damage at 10s'], [4, 'damage total'], [4, 'blocked total'], [4, 'healing and shields total'], [4, 'length'], [5, 'lives or dies'], [5, 'winner']];
const LEVELS = ['Taken from the recording (has to be 100%)', '1. Direct observations', '2. Single decisions', '3. Sequences', '4. Totals', '5. Outcomes (never a reason for a rule)'];
const UNIT = { 'first attack': 's', 'first attack lands': 's', 'time between attacks': 's', 'first cast': 's', 'first cast, Tanks': 's', 'first cast, others': 's', 'time between casts': 's', 'time of death': 's', length: 's' };
const tidy = (kind, x) => x == null ? '' : UNIT[kind] ? `${x.toFixed(2)}s` : `${(100 * x).toFixed(0)}%`;

function table(sides, names, games) {
  console.log(`| | ${games == null ? '' : 'Read by | '}${names.map(n => `${n}: right | usual error`).join(' | ')} |${sides.length > 1 ? ' better / worse |' : ''}\n|---|${games == null ? '' : '---|'}${names.map(() => '---|---|').join('')}${sides.length > 1 ? '---|' : ''}`);
  let level = -1;
  for (const [l, kind] of KINDS) {
    const lists = shared(sides, kind).map(s => s.flat()); if (!lists.some(x => x.length)) continue;
    if (l !== level) { level = l; console.log(`| **${LEVELS[l]}** |${games == null ? '' : ' |'}${names.map(() => ' | |').join('')}${sides.length > 1 ? ' |' : ''}`); }
    const cells = lists.map(x => { const n = x.reduce((a, r) => a + r.ok, 0), off = x.filter(r => r.off != null).map(r => r.off); return `${n.toFixed(0)} of ${x.length} (${(100 * n / Math.max(1, x.length)).toFixed(1)}%) | ${tidy(kind, middle(off))}`; });
    let moved = '';
    if (sides.length > 1) { const [b, w] = compare(...sides, kind); moved = ` ${b.length} / ${w.length} |`; }
    console.log(`| ${kind[0].toUpperCase() + kind.slice(1)} | ${games == null ? '' : `${NAMES[readBy(kind, games)]} | `}${cells.join(' | ')} |${moved}`);
  }
}
/** One kind of measurement, fight by fight, without units that stand still in the recording and in every version compared. */
function shared(sides, kind) {
  return sides.map(s => s.map((rows, i) => { const walks = new Set(sides.flatMap(x => (x[i] ?? []).filter(r => r.kind === kind && !r.still).map(r => r.key))); return rows.filter(r => r.kind === kind && walks.has(r.key)); }));
}
const ENOUGH = { 'first attack': 0.03, 'first attack lands': 0.03, 'time between attacks': 0.03 }; // seconds: about one reading step. Casts and deaths need 0.15
/** Measurements of one kind that moved clearly closer to the recording, and further away. */
export function compare(before, after, kind) {
  const better = [], worse = [], [old, now] = shared([before, after], kind);
  now.forEach((rows, i) => {
    const was = new Map(old[i].map(r => [r.key, r])); if (was.size !== old[i].length || was.size !== rows.length) throw new Error(`${kind}: the two versions aren't scored on the same measurements`);
    for (const r of rows) {
      const b = was.get(r.key); if (!b) throw new Error(`${kind}: ${r.what} is only measured in one version`);
      const both = b.off != null && r.off != null, d = both ? b.off - r.off : (r.ok - b.ok) / 2, enough = both ? ENOUGH[kind] ?? (UNIT[kind] ? 0.15 : 0.03) : 0.1;
      if (Math.abs(d) >= enough - 1e-9) (d > 0 ? better : worse).push({ i, was: b, now: r });
    }
  });
  return [better, worse];
}
/** One line for each measurement that moved. Who lives and who wins are left out: a list of those is an invitation to pick rules by them (agrim). */
export function changes(sides, name) {
  return KINDS.filter(([level]) => level < 5).flatMap(([, kind]) => { const [b, w] = compare(...sides, kind); return [['better', b], ['worse', w]].flatMap(([word, l]) => l.map(({ i, was, now: r }) => `${word}: ${name(i)} ${r.what}, ${was.off != null ? `off by ${tidy(kind, was.off)}, now ${tidy(kind, r.off)}` : `right in ${(100 * was.ok).toFixed(0)}% of runs, now ${(100 * r.ok).toFixed(0)}%`}`)); });
}
/** The first decision, cast, gap or death in a fight that isn't as recorded. What comes after it may only follow from it. */
export const earliest = rows => rows.filter(r => r.t < 99 && r.level > 1 && !r.still && r.ok < 0.5).sort((a, b) => a.t - b.t || a.level - b.level);
/** The first attack in a fight that is off and comes before that. A small error in time, but it can be where the rest starts. */
export const earlierAttack = rows => { const t = earliest(rows)[0]?.t ?? 99; return rows.filter(r => /attack/.test(r.kind) && r.level === 1 && r.off != null && UNIT[r.kind] === 's' && r.ok < 0.5 && r.t < t).sort((a, b) => a.t - b.t)[0]; };

/** The judged targets apart from exact ties. No rule for ties holds (agrim's 91), so what the sim gets right there is luck and says nothing about its targeting. */
export function withoutTies(sides, jobs, names, ties = exactTies()) {
  const tied = (i, r) => ties.has(`${jobs[i].folder} ${jobs[i].round} ${r.key.split(' ')[0]}`), of = (s, f) => { const l = s.flatMap((rows, i) => rows.filter(r => r.kind === 'first target, judged by agrim' && f(i, r))); return `${l.reduce((a, r) => a + r.ok, 0).toFixed(0)} of ${l.length}`; };
  return `First targets without exact ties, which no known rule decides: ${sides.map((s, k) => `${names[k]} ${of(s, (i, r) => !tied(i, r))}`).join(', ')}. The exact ties: ${sides.map((s, k) => `${names[k]} ${of(s, tied)}`).join(', ')}.`;
}

async function main() {
  const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; }, runs = +opt('--runs', 40), only = opt('--only')?.split(',');
  const games = args.includes('--games'), trusted = args.includes('--trusted'), follow = args.includes('--follow'), blind = opt('--reading') === 'first';
  if (trusted && (follow || blind || args.includes('--first'))) throw new Error('--trusted is a score of its own and goes with none of --follow, --reading and --first');
  const split = !follow && !blind && !args.includes('--first'); // the main score takes what counts from every game, whichever of them the rest of the report is about
  const all = split ? [...readRecordings(), ...readHexGames(FIGHTS)] : games ? readHexGames(FIGHTS, { first: blind, follow }) : readRecordings();
  const jobs = all.filter(j => !only || only.includes(`${j.folder.slice(14)}/${j.round}`)), temps = [];
  const side = x => {
    if (x == null) return { root: SIM, rules: {} }; if (x.startsWith('{')) return { root: SIM, rules: JSON.parse(x) };
    const dir = mkdtempSync(path.join(tmpdir(), 'sim-')); temps.push(dir); execFileSync('sh', ['-c', 'git -C "$1" archive "$2" sim | tar x -C "$3"', '-', path.join(SIM, '..'), x, dir]); symlinkSync(FIGHTS, path.join(dir, 'vod-fights'));
    return { root: path.join(dir, 'sim'), rules: {} };
  };
  try {
    const sides = []; if (args.includes('--before')) sides.push(await runSide(side(opt('--before')), jobs, runs)); else if (args.includes('--noise')) sides.push(await runSide({ ...side(opt('--after')), firstSeed: 1001 }, jobs, runs)); sides.push(await runSide(side(opt('--after')), jobs, runs));
    const now = sides.at(-1), name = i => `${jobs[i].folder.slice(14)} ${jobs[i].round}`;
    if (args.includes('--first')) {
      console.log(`${games ? 'Read by an AI' : "Read by a script, with an AI's corrections"}: a place to look, not evidence for a rule.\n`); console.log('| Fight | From | First difference | Next | An attack off before that |\n|---|---|---|---|---|');
      for (const [i, l] of now.map((rows, i) => [i, earliest(rows)]).filter(([, l]) => l.length).sort((a, b) => a[1][0].t - b[1][0].t)) console.log(`| ${name(i)} | ${l[0].t.toFixed(1)}s | ${l[0].what} | ${l.slice(1, 4).map(r => `${r.what} (${r.t.toFixed(1)}s)`).join(', ')} | ${(a => a ? `${a.what} at ${a.t.toFixed(1)}s, by ${a.off.toFixed(2)}s` : '')(earlierAttack(now[i]))} |`);
      console.log(`\nNothing different: ${now.map((rows, i) => rows.length && !earliest(rows).length ? name(i) : null).filter(Boolean).join(', ') || 'no fight'}`); return;
    }
    const names = args.includes('--noise') ? ['Other seeds', 'Now'] : sides.length > 1 ? ['Before', 'After'] : ['Now'], about = games ? 'Read blind, but rules have been changed because of them since' : 'All of them have been used for tuning';
    let rest, judged;
    if (split) {
      rest = sides.map(s => s.map((rows, i) => rows.filter(r => !!jobs[i].hexes === games && !counts(r.kind, games, jobs[i].folder)))); judged = sides.map(s => s.map((rows, i) => rows.filter(r => counts(r.kind, !!jobs[i].hexes, jobs[i].folder))));
      console.log(`## Main score: judged by agrim${SOURCES.checked.length ? `, or by a script that agrim checked (${SOURCES.checked.map(c => `${c.kind}, ${c.right} of ${c.of}`).join('; ')})` : ''}\n\n${judged.at(-1).filter(r => r.length).length} fights, ${runs} runs each. Not a blind result. The boards the sim plays from were read by an AI, so a miss can also be a wrong board.\n`); table(judged, names); console.log(`\n${withoutTies(judged, jobs, names)}`);
      if (!trusted && rest.at(-1).some(r => r.length)) { console.log(`\n## Not checked by agrim yet: doesn't count for or against a rule\n\n${rest.at(-1).filter(r => r.length).length} fights. ${about}.\n`); table(rest, names, games); }
    } else { console.log(`${now.filter(r => r.length).length} fights, ${runs} runs each. ${about}, so this is no blind result.\n`); table(sides, names, games); }
    if (args.includes('--changed') && sides.length > 1) for (const [title, part] of split ? [['Changed in the main score', judged], ...trusted ? [] : [["Changed in what agrim hasn't checked: doesn't count for or against a rule", rest]]] : [['Changed', sides]]) {
      console.log(`\n## ${title}\n`); for (const l of changes(part, name)) console.log(l);
    }
  } finally { for (const d of temps) rmSync(d, { recursive: true, force: true }); }
}
export const kinds = KINDS.map(k => k[1]);
if (!isMainThread && workerData?.mechanics) await simulate(workerData, x => parentPort.postMessage(x)); else if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
