// Draws one picture per run from boards.json.   node draw.cjs OUT_FOLDER
const { chromium } = require('playwright'), { readFileSync } = require('fs'), path = require('path');
const boards = JSON.parse(readFileSync(path.join(__dirname, 'boards.json'))), out = process.argv[2], R = 34, W = R * Math.sqrt(3);
const board = (round, hexes) => {
  let s = '';
  for (let r = 1; r <= 4; r++) {
    for (let c = 1; c <= 7; c++) {
      const x = 58 + (c - 1 + (r % 2 ? 0 : 0.5)) * W + W / 2, y = 40 + (r - 1) * R * 1.5, k = hexes.indexOf(`${r}.${c}`), spare = round === '1-4' && k === 4;
      const points = [0, 1, 2, 3, 4, 5].map(i => `${(x + (R - 2) * Math.sin(i * Math.PI / 3)).toFixed(1)},${(y - (R - 2) * Math.cos(i * Math.PI / 3)).toFixed(1)}`).join(' ');
      s += `<polygon points="${points}" fill="${spare ? '#c2410c' : k >= 0 ? '#1d4ed8' : '#f1f5f9'}" stroke="${k >= 0 ? 'none' : '#cbd5e1'}" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${k >= 0 ? 14 : 12}" font-weight="${k >= 0 ? 700 : 400}" fill="${k >= 0 ? '#fff' : '#64748b'}">${k >= 0 ? 'Melee' : c}</text>`;
    }
    s += `<text x="50" y="${40 + (r - 1) * R * 1.5 + 5}" text-anchor="end" font-size="13" fill="#475569">Row ${r}</text>`;
  }
  return `<section><h2>Round ${round}</h2><p>${round === '1-4' ? 'Enemy side is up. Only four melee units? Leave the orange one out and sell your bench first.' : 'Enemy side is up'}</p><svg width="${70 + 7.6 * W}" height="${80 + 4.5 * R}">${s}</svg></section>`;
};
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 1100, height: 100 } });
  for (const run in boards) {
    await p.setContent(`<style>body{margin:0;padding:22px 26px;font-family:Arial,sans-serif;background:#fff;color:#0f172a;width:max-content}h1{margin:0 0 6px;font-size:32px}h2{font-size:20px;margin:10px 0 0}p{margin:3px 0;color:#475569;font-size:14px}ul{margin:0 0 6px;padding-left:20px;font-size:15px;line-height:1.5}main{display:grid;grid-template-columns:auto auto;gap:4px 28px}</style>
      <h1>RUN ${run}</h1><ul><li><b>Start recording before round 1-4</b> and stop after 1-7.</li><li>Any five different melee units. It doesn't matter which one stands where.<br>Good ones: Elise, Kayn, Kennen, Lillia, Olaf, Sett, Taric, Annie, Camille, Gragas, Illaoi, Jax, Nasus, Renekton.</li><li>No items on them. Stay at level 5 through 1-7. If you do reach level 6, sell your bench before each fight.</li></ul><main>${Object.entries(boards[run]).map(e => board(...e)).join('')}</main>`);
    await (await p.$('body')).screenshot({ path: path.join(out, `run_${run}.png`) });
  }
  await b.close();
})();
