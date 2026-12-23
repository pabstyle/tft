// The same maths as roll_odds.py, for the page. test_page.py checks that they agree.
// unit: {id, cost, pool, unlockable}. s: the inputs, named as in roll_odds.py.
function rollOdds(data, s) {
  const FADED = 0.2, MAX = 300, tier = c => Math.min(c, 5);
  const unit = data.champions.find(c => c.id === s.id), cost = unit.cost;
  const odds = data.odds[s.level][tier(cost) - 1] / 100;
  let count = 0, weight = 0, squares = 0;
  for (const c of data.champions) {
    const state = s.unlocks[c.id];
    if (c === unit || tier(c.cost) !== tier(cost) || (c.unlockable && !state)) continue;
    const rate = c.unlockable && state === 'faded' ? FADED : 1;
    count += c.pool; weight += c.pool * rate; squares += c.pool * rate * rate;
  }
  const step = weight ? squares / weight : 1;
  const others = count ? weight * (1 - Math.min(s.tierTaken, count) / count) : 0;
  const left = unit.pool - s.taken, fadedTarget = s.faded && s.owned === 0;

  const memo = {};
  function hits(have, sure) {
    const key = have + (sure ? 's' : '');
    if (memo[key]) return memo[key];
    const rate = fadedTarget && have === 0 ? FADED : 1, target = left - have;
    const start = sure && target > 0 ? 1 : 0;
    let p = Array.from({length: 6}, () => Array(6).fill(0));
    p[start][0] = 1;
    for (let slot = start; slot < 5; slot++) {
      const q = Array.from({length: 6}, () => Array(6).fill(0));
      for (let h = 0; h < 6; h++) for (let o = 0; o < 6; o++) {
        if (!p[h][o]) continue;
        const t = Math.max(target - h, 0) * rate, r = Math.max(others - o * step, 0);
        const ph = t ? odds * t / (t + r) : 0, po = r ? odds * r / (t + r) : 0;
        if (ph) q[h + 1][o] += p[h][o] * ph;
        if (po) q[h][o + 1] += p[h][o] * po;
        q[h][o] += p[h][o] * (1 - ph - po);
      }
      p = q;
    }
    return memo[key] = p.map(row => row.reduce((a, b) => a + b, 0));
  }

  const budget = Math.max(s.gold - s.keepGold, 0), seen = new Map();
  // Chance of each final number of copies from here, as an array indexed by copies
  function finish(free, g, have, sure) {
    const roll = free ? g : g - data.rerollGold;
    if (have >= s.want || roll < cost) { const a = Array(s.want + 1).fill(0); a[Math.min(have, s.want)] = 1; return a; }
    const key = free + '|' + g + '|' + have + '|' + sure;
    if (seen.has(key)) return seen.get(key);
    const out = Array(s.want + 1).fill(0);
    hits(have, sure).forEach((q, k) => {
      if (!q) return;
      const buy = Math.min(k, s.want - have, Math.floor(roll / cost));
      finish(Math.max(free - 1, 0), roll - buy * cost, have + buy, false).forEach((v, i) => out[i] += q * v);
    });
    seen.set(key, out);
    return out;
  }
  const curve = [];
  for (let g = 0; g <= MAX; g++) curve.push(finish(s.freeRolls, g, s.owned, s.justUnlocked)[s.want]);
  const final = finish(s.freeRolls, budget, s.owned, s.justUnlocked);
  return {
    chance: final[s.want], final, curve, budget, odds, left: left - s.owned, others: Math.max(count - s.tierTaken, 0),
    perShop: 1 - hits(s.owned, false)[0], goldFor: t => { const g = curve.findIndex(c => c >= t); return g < 0 ? null : g; },
  };
}
if (typeof module !== 'undefined') module.exports = {rollOdds};
