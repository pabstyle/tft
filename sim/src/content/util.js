// Values are stored as [star or tier, number] points.
export function atStar(points, star) { let v; for (const [s, x] of points) if (s <= star || v === undefined) v = x; return v; }
/** Trait tiers left out of the data sit evenly between their neighbours (this matches the tooltips). */
export function atTier(points, tier) {
  let lo = null; for (const p of points) { if (p[0] === tier) return p[1]; if (p[0] < tier) lo = p; else return lo ? lo[1] + (p[1] - lo[1]) * (tier - lo[0]) / (p[0] - lo[0]) : p[1]; }
  return lo[1];
}
const patchKey = p => { const m = /^(\d+)\.(\d+)([a-z]?)$/.exec(p); return m ? +m[1] * 1e4 + +m[2] * 10 + (m[3] ? m[3].charCodeAt(0) - 96 : 0) : 0; };
export const patchAtLeast = (a, b) => patchKey(a) >= patchKey(b);
/** Content can be one spec, or a list of { since, ...spec } when a patch changed how it works. */
export function forPatch(entry, patch) {
  if (!Array.isArray(entry)) return entry;
  return entry.filter(e => patchAtLeast(patch, e.since)).sort((a, b) => patchKey(b.since) - patchKey(a.since))[0];
}
