// Run one fight many times, describe the spread, and place a real fight within it.
import { build, simplified } from './setup.js';

export function runMany(P, { runs = 1000, seed = 1 } = {}) {
  const res = [];
  for (let k = 0; k < runs; k++) {
    const S = build(P, seed + k), o = S.run();
    res.push({ seed: seed + k, winner: o.winner, time: o.time, units: S.units.map(u => ({ team: u.team, name: u.name, star: u.star, panel: S.panel(u), late: u.late, dead: u.dead, hp: u.dead ? 0 : u.hp / u.maxHp, ...u.stats })) });
  }
  return res;
}
export const quantile = (sorted, q) => { const i = (sorted.length - 1) * q, a = Math.floor(i); return sorted[a] + (sorted[Math.min(a + 1, sorted.length - 1)] - sorted[a]) * (i - a); };
const spread = l => { const s = l.slice().sort((a, b) => a - b); return { low: quantile(s, .05), typical: quantile(s, .5), high: quantile(s, .95) }; };
/** 95% range for a share (Wilson). */
export function shareRange(k, n) { const z = 1.96, p = k / n, d = 1 + z * z / n, m = (p + z * z / (2 * n)) / d, w = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return [Math.max(0, m - w), Math.min(1, m + w)]; }

export function summarise(P, res) {
  const n = res.length, wins = [0, 1].map(t => res.filter(r => r.winner === t).length), draws = n - wins[0] - wins[1];
  const all = P.teams.flatMap((T, team) => T.units.map(() => ({ team }))); // the champions placed on the board, for counting survivors
  const left = t => { const h = {}; for (const r of res) if (r.winner === t) { const k = r.units.filter((u, i) => all[i] && all[i].team === t && !u.dead).length; h[k] = (h[k] ?? 0) + 1; } return h; };
  // The most ordinary run: usual winner, with length and survivors nearest the middle.
  const usual = wins[0] >= wins[1] ? 0 : 1, pool = res.filter(r => r.winner === usual), src = pool.length ? pool : res;
  const alive = r => r.units.filter(u => !u.dead).length, mt = quantile(src.map(r => r.time).sort((a, b) => a - b), .5), ma = quantile(src.map(alive).sort((a, b) => a - b), .5);
  const typical = src.reduce((b, r) => { const d = Math.abs(r.time - mt) / 3 + Math.abs(alive(r) - ma); return d < b.d ? { d, seed: r.seed } : b; }, { d: Infinity }).seed;
  // Units that joined during the fight, such as Pentakill's ghouls, differ from run to run. All of one kind on a team share a row, as in the game's panels.
  const fixed = res[0].units.filter(u => !u.late).length, kinds = new Map(); for (const r of res) for (const u of r.units.slice(fixed)) kinds.set(u.team + u.name, { team: u.team, name: u.name, star: u.star });
  const row = (u, own, extra) => { const l = res.map(own), sum = f => l.map(k => k.reduce((a, x) => a + f(x), 0)); return { team: 'ab'[u.team], name: u.name, star: u.star, ...extra, survives: l.filter(k => k.some(x => !x.dead)).length / n, damage: spread(sum(x => x.panel.damage)), blocked: spread(sum(x => x.panel.blocked)), healing: spread(sum(x => x.panel.healed + x.panel.shielded)), casts: spread(sum(x => x.casts)) }; };
  return {
    patch: P.patch.patch, rules: P.rules.id, runs: n, win_share: { a: wins[0] / n, b: wins[1] / n, draw: draws / n }, a_win_range_95: shareRange(wins[0], n),
    seconds: spread(res.map(r => r.time)), survivors_when_winning: { a: left(0), b: left(1) }, typical_run_seed: typical,
    // Every unit that fought, so also the Infernal Idol, clones, dummies and ghouls, which come after the champions.
    units: [...res[0].units.slice(0, fixed).map((u, i) => row(u, r => [r.units[i]])), ...[...kinds.values()].sort((a, b) => a.team - b.team).map(u => row(u, r => r.units.slice(fixed).filter(x => x.team === u.team && x.name === u.name), { late: true }))],
    simplified: simplified(P),
  };
}

/** Compare one real fight with the spread. A fact is only flagged when under 5% of runs look like it. */
export function compare(P, res, seen) {
  const all = P.teams.flatMap((T, team) => T.units.map(p => ({ team, name: p.c.name }))), out = [];
  // If the recording shows who someone attacked first, compare only with runs that opened that way.
  const opening = ['a', 'b'].flatMap((side, team) => Object.entries(seen.first_attack?.[side] ?? {}).map(([name, on]) => { const i = all.findIndex(u => u.team === team && u.name === name); if (i < 0) throw new Error(`${name} is not on team ${side}`); return { i, on }; }));
  if (opening.length) {
    const same = res.filter(r => opening.every(o => r.units[o.i].first === o.on)), share = same.length / res.length;
    out.push({ what: 'opening: ' + opening.map(o => `${all[o.i].name} on ${o.on} first`).join(', '), vod: true, share_of_runs: share, verdict: share < 0.05 ? 'unlikely to be fight randomness' : share < 0.15 ? 'unusual but possible' : 'normal' });
    if (same.length >= 20) res = same;
  }
  const n = res.length;
  const add = (what, vod, share, typical) => out.push({ what, vod, share_of_runs: share, typical, verdict: share < 0.05 ? 'unlikely to be fight randomness' : share < 0.15 ? 'unusual but possible' : 'normal' });
  if (seen.winner) { const t = seen.winner === 'draw' ? -1 : 'ab'.indexOf(seen.winner); if (t < 0 && seen.winner !== 'draw') throw new Error('winner must be a, b or draw'); add('winner', seen.winner, res.filter(r => r.winner === t).length / n); }
  const tail = (list, x) => { const lo = list.filter(v => v <= x + 1e-9).length / n, hi = list.filter(v => v >= x - 1e-9).length / n; return Math.min(1, 2 * Math.min(lo, hi)); };
  if (seen.seconds != null) { const l = res.map(r => r.time); add('fight length in seconds', seen.seconds, tail(l, seen.seconds), spread(l).typical); }
  if (seen.survivors) for (const side of ['a', 'b']) {
    const names = seen.survivors[side]; if (!names) continue; const t = 'ab'.indexOf(side), idx = all.map((u, i) => i).filter(i => all[i].team === t);
    const l = res.map(r => idx.filter(i => !r.units[i].dead).length); add(`team ${side} units left`, names.length, tail(l, names.length), spread(l).typical);
    const pool = names.slice();
    for (const i of idx) { const k = pool.indexOf(all[i].name), lived = k >= 0; if (lived) pool.splice(k, 1); add(`${side}: ${all[i].name} ${lived ? 'lived' : 'died'}`, lived, res.filter(r => !r.units[i].dead === lived).length / n); }
    if (pool.length) throw new Error(`Survivors not on team ${side}: ${pool.join(', ')}`);
  }
  for (const [key, stat] of [['damage', 'damage'], ['casts', 'casts']]) for (const side of ['a', 'b']) for (const [name, x] of Object.entries(seen[key]?.[side] ?? {})) {
    const i = all.findIndex(u => u.team === 'ab'.indexOf(side) && u.name === name); if (i < 0) throw new Error(`${name} is not on team ${side}`);
    const l = res.map(r => (stat === 'damage' ? r.units[i].panel.damage : r.units[i][stat])); add(`${side}: ${name} ${key}`, x, tail(l, x), spread(l).typical);
  }
  return out;
}
