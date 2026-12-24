// Targeting rules, by name. A rules file picks one, so a patch that changes targeting gets a new
// entry here and older patches keep theirs. Each gets the reachable enemies as { e, steps }.
import { DIST, X, Y } from './hex.js';

const PRIORITY = { Tank: 0, Assassin: 2 };
const keep = (list, f, tol = 0) => { if (list.length < 2) return list; let m = Infinity; for (const c of list) { const v = f(c); if (v < m) m = v; } return list.filter(c => f(c) <= m + tol + 1e-9); };
// Between the hexes the two units hold, not where they stand: a walking unit already holds the hex it is going to, and
// Karthus in 2-5 saw Lillia and Gragas as equally far.
const between = (u, e) => Math.hypot(X[u.hex] - X[e.hex], Y[u.hex] - Y[e.hex]);
const role = c => PRIORITY[c.e.role] ?? 1;
const pickAny = (S, l) => l[l.length === 1 ? 0 : (S.rand() * l.length) | 0];

export const TARGETING = {
  // Patch 15.1 onwards. Closest by steps to a place it can attack from, then hexes, then straight
  // line, then role, then the previous target, then the enemy with less Health left. Then enemies
  // next to that pick get a second look, with role ahead of straight line.
  // The last step is inferred from two full ties, both 1-star Gragas over 2-star Lillia (Karthus in
  // round 2-5, Badger's Lillia in 2-6). TFTips says "in front" there instead, which can't explain 2-6,
  // where they stood in the same row. Fewer stars or a fixed order would fit too. Illaoi stayed on Annie
  // in 2-5 after Lillia stepped up level with her, so the previous target has to come before it.
  steps_then_distance_then_role(S, u, cands) {
    const tol = S.R.targeting_distance_tolerance, steps = c => c.steps, hexes = c => DIST[u.hex][c.e.hex];
    const line = c => between(u, c.e), prev = c => c.e === u.prevTarget ? 0 : 1;
    const health = c => c.e.hp, share = S.R.targeting_health_share ? c => c.e.hp / c.e.maxHp : () => 0;
    let l = keep(keep(cands, steps), hexes);
    let p = pickAny(S, keep(keep(keep(keep(keep(l, line, tol), role), prev), share), health));
    const near = cands.filter(c => c === p || DIST[c.e.hex][p.e.hex] === 1);
    p = pickAny(S, keep(keep(keep(keep(keep(keep(keep(near, steps), hexes), role), line, tol), prev), share), health));
    u.prevTarget = p.e; return p;
  },
  // Before patch 15.1: the same, with a coin flip on ties.
  steps_then_distance(S, u, cands) {
    const tol = S.R.targeting_distance_tolerance;
    return pickAny(S, keep(keep(keep(cands, c => c.steps), c => DIST[u.hex][c.e.hex]), c => between(u, c.e), tol));
  },
};
