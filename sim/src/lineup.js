// One real fight against sim runs that had the same luck. The luck read off the recording (who got a
// contested hex, which basic attacks crit) is forced, everything unread stays random, and each event
// is lined up by time. The first one that parts is the useful clue: later ones may only follow from it.
import { build } from './setup.js';
import { quantile } from './batch.js';
import { fromSeat } from './hex.js';

const med = l => quantile(l.slice().sort((a, b) => a - b), .5), rangeOf = l => { const s = l.slice().sort((a, b) => a - b); return [quantile(s, .05), quantile(s, .95)]; };
const roster = P => P.teams.flatMap((T, team) => T.units.map(p => 'ab'[team] + ':' + p.c.name));
const find = (all, key) => { const i = all.indexOf(key); if (i < 0) throw new Error(`${key} is not in this fight`); return i; };

/** vod.luck: { first_to_hex: [[winner, loser]], attack_crits: { unit: "0100" }, teleports: { unit: "b r2c3" } }, units
 *  written as "a:Swain". A teleport only picks between hexes the sim could land on, so a wrong rule still shows. */
export function readLuck(P, luck = {}) {
  const all = roster(P), crits = {};
  for (const [k, s] of Object.entries(luck.attack_crits ?? {})) crits[find(all, k)] = [...s].map(x => (x === '?' ? undefined : x === '1'));
  const teleports = {};
  for (const [k, h] of Object.entries(luck.teleports ?? {})) { const m = /^([ab]) r([1-4])c([1-7])$/.exec(h); if (!m) throw new Error(`Write a landing hex like "b r2c3", not "${h}"`); teleports[find(all, k)] = fromSeat('ab'.indexOf(m[1]), +m[2], +m[3]); }
  return { teleports, first: (luck.first_to_hex ?? []).map(p => p.map(k => find(all, k))), crits };
}
/** How often the sim has this luck by itself. Something it almost never does still counts against it. */
export function luckOdds(P, luck = {}) {
  const all = roster(P), out = [], L = readLuck(P, luck);
  if (L.first.length) { // chance that a random order has every pair the right way round
    const S = build(P, 1); let ok = 0; const n = 20000, o = all.map(() => 0);
    for (let k = 0; k < n; k++) { for (let i = 0; i < o.length; i++) o[i] = S.rand(); if (L.first.every(([a, b]) => o[a] < o[b])) ok++; }
    out.push({ what: 'contested hexes going this way', share: ok / n });
  }
  for (const [i, h] of Object.entries(L.teleports)) {
    let ok = 0; const n = 200; for (let s = 1; s <= n; s++) { const S = build(P, s, true, { first: L.first, crits: L.crits }); S.run(); if (S.log.find(e => e.type === 'dash' && e.u === +i)?.to === h) ok++; }
    out.push({ what: `${all[i]} teleporting to ${luck.teleports[all[i]]}`, share: ok / n });
  }
  const S = build(P, 1);
  for (const [i, l] of Object.entries(L.crits)) {
    const read = l.filter(x => x !== undefined), n = read.length, hits = read.filter(Boolean).length, p = Math.min(1, S.units[i].s.crit), pmf = []; let c = 1;
    for (let k = 0; k <= n; k++) { pmf.push(c * p ** k * (1 - p) ** (n - k)); c = c * (n - k) / (k + 1); }
    const lo = pmf.slice(0, hits + 1).reduce((a, b) => a + b, 0), hi = pmf.slice(hits).reduce((a, b) => a + b, 0);
    out.push({ what: `${all[i]} ${hits} crits in ${n} attacks (usually ${(n * p).toFixed(1)})`, share: Math.min(1, 2 * Math.min(lo, hi)) });
  }
  return out;
}
/** What happened, in the shape of vod.events: [unit, kind, target, seconds, amount]. Kinds: attack, hit (ability), cast, death. */
export function eventsOf(S) {
  const id = i => 'ab'[S.units[i].team] + ':' + S.units[i].name, out = [];
  for (const e of S.log) {
    if (e.type === 'damage' && e.u >= 0 && (e.kind === 'attack' || e.kind === 'ability')) out.push([id(e.u), e.kind === 'attack' ? 'attack' : 'hit', S.units[e.v].name, e.t, e.amt]);
    else if (e.type === 'cast') out.push([id(e.u), 'cast', null, e.t]);
    else if (e.type === 'death') out.push([id(e.v), 'death', null, e.t]);
  }
  return out;
}
/** Damage pop-ups count past zero Health, so the amount of a killing blow is not compared. */
export function lineUp(P, seen, { runs = 200, seed = 1, slack = 0.3 } = {}) {
  const all = roster(P), luck = readLuck(P, seen.luck), sims = [];
  for (let k = 0; k < runs; k++) { const S = build(P, seed + k, true, luck); S.run(); const by = {}; for (const e of eventsOf(S)) { const q = e[1] === 'hit' ? e[0] + e[1] + e[2] : e[0] + e[1]; (by[q] ??= []).push(e); } sims.push({ seed: seed + k, by }); }
  const count = {}, rows = (seen.events ?? []).slice().sort((a, b) => a[3] - b[3]).map(([who, kind, on, clock, amt]) => {
    const t = clock - (seen.clock_start ?? 0); // where the fight starts on the clock the events were read with: about 0.1s before the round timer flips to 30
   
    find(all, who); const q = kind === 'hit' ? who + kind + on : who + kind, n = count[q] = (count[q] ?? -1) + 1;
    const got = sims.map(s => s.by[q]?.[n]), have = got.filter(Boolean), same = have.filter(e => !on || e[2] === on);
    const r = { who, kind, on, n: n + 1, t, amt, happens: have.length / runs, sameTarget: have.length ? same.length / have.length : 0 };
    if (same.length) {
      const ts = same.map(e => e[3]), as = same.map(e => e[4]).filter(x => x != null); r.simT = med(ts); r.rangeT = rangeOf(ts);
      if (as.length) { r.simAmt = med(as); r.rangeAmt = rangeOf(as); }
    }
    r.parts = r.happens < 0.05 ? 'never happens' : r.sameTarget < 0.05 ? `other target (${have[0][2]})` : t < r.rangeT[0] - slack || t > r.rangeT[1] + slack ? 'time' : amt != null && r.simAmt != null && (amt < r.rangeAmt[0] * 0.93 - 1 || amt > r.rangeAmt[1] * 1.07 + 1) ? 'amount' : null;
    return r;
  });
  // The run whose times sit closest to the recording, for watching.
  const cost = s => { const c = {}; return rows.reduce((sum, r) => { const q = r.kind === 'hit' ? r.who + r.kind + r.on : r.who + r.kind, e = s.by[q]?.[r.n - 1]; return sum + (e && (!r.on || e[2] === r.on) ? Math.min(3, Math.abs(e[3] - r.t)) : 3); }, 0); };
  const closest = sims.reduce((b, s) => { const c = cost(s); return c < b.c ? { c, seed: s.seed } : b; }, { c: Infinity }).seed;
  return { runs, odds: luckOdds(P, seen.luck), rows, first: rows.find(r => r.parts) ?? null, closest, luck };
}
