// How often each unit stands on each hex early in a fight, over many runs. Used by openings.py.
// node tools/openings.mjs <out.json> [rule overrides as JSON] [runs]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { loadPatch, loadRules } from '../src/load.js';
import { build, prepare } from '../src/setup.js';

const [, , out, overrides = '{}', runs = '300'] = process.argv;
const folder = new URL('../../vod-fights/blind_2026-12-23b/', import.meta.url);
const label = u => `${u.name.replace('Infernal ', '')} (${'ab'[u.team]})`;
const result = {};

for (const file of readdirSync(folder).filter(f => /^\d-\d\.json$/.test(f))) {
  const fight = JSON.parse(readFileSync(new URL(file, folder)));
  const P = prepare(fight, loadPatch('19.2b'), loadRules(), JSON.parse(overrides));
  const units = result[file.replace('.json', '')] = {};
  for (let seed = 1; seed <= +runs; seed++) {
    const S = build(P, seed, false);
    // Two units with the same name on one team can't be told apart in the tracks, so they are left out.
    if (seed === 1) for (const u of S.units) units[label(u)] = units[label(u)] ? { twice: true } : { start: [u.x, u.y], hex: u.hex, at: {} };
    for (const t of [0.5, 1, 1.5, 2, 2.5]) S.after(t + 0.1, () => {
      for (const u of S.units) {
        const seen = units[label(u)]; if (!seen || seen.twice || u.dead) continue;
        const hexes = seen.at[t] ??= {}; hexes[u.hex] = (hexes[u.hex] ?? 0) + 1;
      }
    });
    S.after(2.8, () => { S.over = { winner: -1, time: 2.8 }; });
    S.run();
  }
}
writeFileSync(out, JSON.stringify(result));
