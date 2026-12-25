// Small helpers that champion code shares.
import { NEIGHBOURS, X, Y, inReach } from '../hex.js';
export const adjacent = (S, u, r = 1) => S.enemiesNear(u, r);
/** Hit `t`, or if it has died, whoever the unit is on now. */
export const live = (S, u, t) => (S.targetable(t) ? t : u.target && S.targetable(u.target) ? u.target : S.nearest(u, S.enemies(u).filter(e => S.targetable(e)))[0]);
/** An ability made of projectiles. Encore repeats each one at reduced strength, after the last (Lucian in 6-1 of the Kayle game: 53, 53, 13, 13). */
export function volley(S, u, n, gap, fire) {
  const extra = u.encore ? Array(n).fill(u.encore) : [];
  [...Array(n).fill(1), ...extra].forEach((mult, k) => k * gap < 1e-9 ? fire(mult, k) : S.after(k * gap, () => { if (!u.dead && !S.over) fire(mult, k); }));
}
/** Do something `n` times, `gap` seconds apart, for as long as the unit lives. The first one comes at once. */
export function repeat(S, u, n, gap, fn) {
  for (let k = 0; k < n; k++) { const go = () => { if (!u.dead && !S.over) fn(k); }; if (k === 0) go(); else S.after(k * gap, go); }
}
/** Later, unless the unit has died or the fight is over. */
export function later(S, u, sec, fn) { S.after(sec, () => { if (!u.dead && !S.over) fn(); }); }
/** Share damage evenly between a list of enemies. */
export function split(S, u, list, total, type, opt) { for (const e of list) S.damage(u, e, total / list.length, type, 'ability', opt); }
/** Jump beside an enemy and make it the target. */
export function jumpTo(S, u, e, dur = 0.3) {
  if (S.dist(u, e) > 1) { const h = S.freeHexBeside(u, e); if (h >= 0) S.dash(u, h, dur); }
  if (S.dist(u, e) <= 1) u.target = u.prevTarget = e;
}
/** Dash to the nearest free hex from which the unit reaches an enemy, and make that enemy the target. Of two equally near, the one nearer the enemy. `at`: the enemy's hex, if not where it is now. */
export function dashInRange(S, u, e, at = e.hex, dur = 0.3) {
  const off = (h, x, y) => Math.round(1e4 * Math.hypot(X[h] - x, Y[h] - y)), list = inReach(at, S.reach(u)).filter(h => S.grid[h] === -1);
  const best = list.sort((a, b) => off(a, u.x, u.y) - off(b, u.x, u.y) || off(a, X[at], Y[at]) - off(b, X[at], Y[at]))[0];
  if (best >= 0 && S.dash(u, best, dur)) u.target = u.prevTarget = e;
}
/** A free hex next to the unit from which it still reaches its target, as far from the nearest enemy as it can get, or -1. */
export function sidestep(S, u, t) {
  const far = h => Math.min(...S.enemies(u).map(e => Math.hypot(X[h] - e.x, Y[h] - e.y))), free = NEIGHBOURS[u.hex].filter(h => S.grid[h] === -1 && (!t || Math.hypot(X[h] - X[t.hex], Y[h] - Y[t.hex]) <= S.reach(u)));
  let best = -1, b = -1; for (const h of free) { const d = far(h) + S.rand() * 1e-3; if (d > b) { b = d; best = h; } }
  return best;
}
/** What a champion has collected in earlier rounds, which a fight can give as options.stacks, such as { Viego: 2 }. */
export const stacks = (S, u) => S.teamOpt?.[u.team]?.stacks?.[u.name] ?? 0;
/** Effects that work on hit, at a share of their strength. Items and allies' effects read `share` from the attack. */
export function onHit(S, u, e, a, share = 1) { if (u.dead || !e || e.dead) return; const was = a.share; a.share = share; S.fire(u, 'hit', e, a); a.share = was; }
/** The next `n` attacks are replaced by hits(target), which may give how many hits landed (`share` counts for each), with bonus Attack Speed until they are used up. Casting again tops them up. With `through`, the attack after the last one still comes at the higher speed. */
export function empower(S, u, n, as, hits, { noMana = false, share = 1, through = false } = {}) {
  if (!u.empowered) {
    u.empowered = { left: 0, as: 0, hits };
    S.on(u, 'attack', a => {
      const E = u.empowered; if (E.left <= 0) { if (E.as) { S.mod(u, 'as', -E.as); E.as = 0; } return; } const fn = E.hits;
      if (--E.left <= 0 && !through) { S.mod(u, 'as', -E.as); E.as = 0; }
      a.kind = 'ability'; if (noMana) a.noMana = true; a.hits = v => { const n = fn(v); onHit(S, u, v, a, share * (n ?? 1)); };
    });
  }
  const E = u.empowered; S.mod(u, 'as', as - E.as); E.as = as; E.left = n; E.hits = hits;
}
/** Heal part at once and the rest evenly over some seconds. */
export function healOver(S, u, total, upfront, seconds, gap = 0.25) {
  S.heal(u, u, total * upfront); const n = Math.max(1, Math.round(seconds / gap)); S.every(u, gap, () => S.heal(u, u, total * (1 - upfront) / n), n);
}
/** Attack Speed that shrinks to nothing over some seconds. Doing it again starts it afresh instead of adding up. */
export function freshAttackSpeed(S, u, value, seconds, steps = 10) {
  S.mod(u, 'as', value - (u.freshAs ?? 0)); u.freshAs = value; const id = u.freshId = (u.freshId ?? 0) + 1;
  for (let k = 1; k <= steps; k++) S.after(seconds * k / steps, () => { if (u.freshId === id && !u.dead) { S.mod(u, 'as', -value / steps); u.freshAs -= value / steps; } });
}
