// Draws the boards of the melee tie run.   node draw.cjs OUT.png
const { chromium } = require('playwright'); const R = 32, W = R * Math.sqrt(3);
const L = [['2-1 and 2-2', '3A 4B 5B 6A', [3, 5]], ['2-6', '4A 5B 6B 7A', [2, 4, 6]], ['2-7 and 2-8', '3B 4A 5A 6B', [3, 5]], ['2-9 and 2-10', '4B 5A 6A 7B', [2, 4, 6]]];
const board = ([round, own, foe]) => {
  const at = Object.fromEntries(own.split(' ').map(x => [x[0], x[1]])); let s = '';
  for (let r = 0; r <= 4; r++) for (let c = 1; c <= 7; c++) {
    const x = 20 + (c - 1 + (r % 2 ? 0 : 0.5)) * W + W / 2, y = 38 + r * R * 1.5 + (r ? 8 : 0), t = r === 1 ? at[c] : null, e = r === 0 && foe.includes(c);
    if (r === 0 && !e) continue;
    const p = [0, 1, 2, 3, 4, 5].map(i => `${(x + (R - 2) * Math.sin(i * Math.PI / 3)).toFixed(1)},${(y - (R - 2) * Math.cos(i * Math.PI / 3)).toFixed(1)}`).join(' ');
    s += `<polygon points="${p}" fill="${e ? '#fee2e2' : t === 'A' ? '#1d4ed8' : t === 'B' ? '#c2410c' : '#f1f5f9'}" stroke="${e ? '#dc2626' : '#cbd5e1'}" stroke-width="${t ? 0 : 1.5}"/>`;
    if (t || e) s += `<text x="${x}" y="${y + (t ? 7 : 4)}" text-anchor="middle" font-size="${t ? 22 : 11}" font-weight="700" fill="${t ? '#fff' : '#b91c1c'}">${t || 'enemy'}</text>`;
  }
  return `<section><h2>Round ${round}</h2><svg width="${40 + 7.6 * W}" height="${38 + 4 * R * 1.5 + 8 + R + 6}">${s}</svg></section>`;
};
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 1000, height: 100 } });
  await p.setContent(`<style>body{margin:0;padding:24px 28px;font-family:Arial,sans-serif;background:#fff;color:#0f172a;width:900px}h1{margin:0 0 8px;font-size:28px}h2{font-size:19px;margin:14px 0 0}li{font-size:16px;margin:5px 0}main{display:grid;grid-template-columns:1fr 1fr}ul{margin:0;padding-left:20px}</style>
  <h1>Melee tie run, Tocker's Trials</h1><ul><li><b style="color:#1d4ed8">A</b> and <b style="color:#c2410c">B</b> are two different Tanks, two copies of each. All four stay 1-star with no items.</li><li>Pick both from Elise, Kennen, Lillia, Sett and Taric (same Health).</li><li>Nobody else in your front row. Anything goes in rows 2 to 4.</li><li>Record from the start of stage 1.</li></ul><main>${L.map(board).join('')}</main>`);
  await (await p.$('body')).screenshot({ path: process.argv[2] }); await b.close();
})();
