// Reads the time between two attacks off Mana bars: a unit gets 5, 7 or 10 Mana with every attack, so its bar goes up by the same step each time.
//   node tools/attack_gaps.mjs OUT.csv FOLDER=BARS [FOLDER=BARS ...]
// FOLDER is a folder of vod-fights, and BARS holds that recording's <round>/bars.json, which reader/kit/read_all.sh writes. They are too big for git.
// Tanks are left out, because hits fill their Mana too, and so are champions a team has two of. Two steps with a cast between them don't count.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { build, prepare } from '../src/setup.js'; import { loadPatch, loadRules } from '../src/load.js'; import { addExtras } from '../predictions/extras.mjs';

const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights'), WIDTH = 84; // the bar's width in pixels
const LAST = 12; // seconds. Later on, units stand too close together to tell bars apart
const [out, ...sources] = process.argv.slice(2), lines = ['folder,round,unit,time,gap'];
for (const s of sources) {
  const [folder, bars] = s.split('=');
  for (const dir of readdirSync(bars).sort()) {
    const round = dir.replace(/^n(\d)(\d)$/, '$1-$2'), file = path.join(bars, dir, 'bars.json'), board = path.join(FIGHTS, folder, `${round}.json`); if (!existsSync(file) || !existsSync(board)) continue;
    const S = build(prepare(addExtras(JSON.parse(readFileSync(board)), folder, round), loadPatch('19.2b'), loadRules(), {}), 1), read = JSON.parse(readFileSync(file)).units;
    const name = u => `${u.name} (${'ab'[u.team]})`, names = S.units.map(name);
    for (const u of S.units) {
      const step = S.R.mana_per_attack[u.role] / S.maxMana(u) * WIDTH, rows = read[name(u)]?.rows?.filter(r => r[11] === 'seen' && r[6] - r[5] < 3 && r[0] <= LAST);
      if (!rows || u.role === 'Tank' || !(step >= 6) || names.filter(n => n === name(u)).length > 1) continue;
      let last = null;
      for (let i = 3; i < rows.length; i++) {
        const a = rows[i - 3], b = rows[i], up = (b[5] + b[6] - a[5] - a[6]) / 2; if (b[0] - a[0] > 0.16) continue;
        if (up < -10) last = null; // cast
        else if (up > step * 0.75 && up < step * 1.45 && (last == null || b[0] - last > 0.25)) { if (last != null) lines.push([folder, round, name(u), last.toFixed(2), (b[0] - last).toFixed(3)].join(',')); last = b[0]; }
      }
    }
  }
}
writeFileSync(out, lines.join('\n') + '\n'); console.log(`${lines.length - 1} gaps between attacks`);
