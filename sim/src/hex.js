// Board: 7 columns by 8 rows. Rows 0-3 are team A (0 = A's back row), rows 4-7 are team B
// (7 = B's back row). Team B's half is team A's half turned by 180 degrees.
// Distances are in hexes: neighbouring centres are exactly 1 apart.
export const COLS = 7, ROWS = 8, N = COLS * ROWS;
const ROW_H = Math.sqrt(3) / 2;
export const id = (c, r) => r * COLS + c;
export const col = h => h % COLS, row = h => (h / COLS) | 0;
// Even rows sit half a hex to the right.
export const X = new Float64Array(N), Y = new Float64Array(N);
for (let h = 0; h < N; h++) { X[h] = col(h) + (row(h) % 2 === 0 ? 0.5 : 0); Y[h] = row(h) * ROW_H; }

export const DIST = Array.from({ length: N }, () => new Uint8Array(N));
export const NEIGHBOURS = Array.from({ length: N }, () => []);
for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) {
  const d = Math.hypot(X[a] - X[b], Y[a] - Y[b]);
  if (a !== b && d < 1.01) NEIGHBOURS[a].push(b);
}
/** Which way a neighbour lies on the player's screen (team A at the bottom): R, UR, UL, L, DL or DR. */
export const direction = (a, b) => ['R', 'UR', 'UL', 'L', 'DL', 'DR'][Math.round((Math.atan2(Y[b] - Y[a], X[b] - X[a]) * 180 / Math.PI + 360) / 60) % 6];
// Hex distance by search, so it can't disagree with the layout above.
for (let a = 0; a < N; a++) {
  const seen = new Set([a]); let ring = [a], d = 0;
  while (ring.length) {
    const next = [];
    for (const h of ring) { DIST[a][h] = d; for (const n of NEIGHBOURS[h]) if (!seen.has(n)) { seen.add(n); next.push(n); } }
    ring = next; d++;
  }
}
const reaches = new Map();
/** Hexes from which a unit with this reach can hit a given hex, measured in a straight line between centres. */
export function inReach(hex, reach) {
  let t = reaches.get(reach); if (!t) reaches.set(reach, t = Array.from({ length: N }, (_, h) => Array.from({ length: N }, (_, k) => k).filter(k => Math.hypot(X[h] - X[k], Y[h] - Y[k]) <= reach + 1e-9)));
  return t[hex];
}
export const WITHIN = Array.from({ length: N }, (_, h) =>
  Array.from({ length: 11 }, (_, r) => Array.from({ length: N }, (_, k) => k).filter(k => DIST[h][k] <= r)));

// A player describes their own board from their own seat: row 1 is the front, row 4 the back,
// column 1 is the left.
export function fromSeat(team, r, c) {
  if (!(r >= 1 && r <= 4 && c >= 1 && c <= 7)) throw new Error(`Position row ${r}, column ${c} is off the board (rows 1-4 from the front, columns 1-7 from the left)`);
  const h = id(c - 1, 4 - r);
  return team === 0 ? h : N - 1 - h;
}
