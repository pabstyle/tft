// Save the current game data as a patch the sim can always go back to:
//   node tools/freeze_patch.mjs 19.2b [--rules set19] [--data ../game-data/data]
import { AUGMENTS } from '../src/content/augments.js';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2), patch = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; };
if (!patch || patch.startsWith('--')) { console.error('Usage: node tools/freeze_patch.mjs <patch>'); process.exit(1); }
const data = path.resolve(here, '..', opt('--data', '../game-data/data')), out = path.join(here, '..', 'patches');
const read = f => JSON.parse(fs.readFileSync(path.join(data, f + '.json'), 'utf8'));
const keep = (o, ks) => Object.fromEntries(ks.map(k => [k, o[k]]));
const report = read('report'), built = report.patch;
if (built && !String(built).startsWith(patch) && !args.includes('--force')) { console.error(`The game data says it is for ${built}, not ${patch}. Add --force if that is right.`); process.exit(1); }
const o = {
  patch, rules: opt('--rules', 'set19'), frozen_from: read('champions')[0].sources.base,
  champions: read('champions').map(c => ({ ...keep(c, ['id', 'name', 'cost', 'traits', 'role', 'stats', 'values']), ...(c.unlock ? { unlock: true } : {}), ability: keep(c.ability, ['name', 'text']) })),
  traits: read('traits').map(t => keep(t, ['id', 'name', 'type', 'tiers', 'values'])),
  items: read('items').map(t => keep(t, ['id', 'name', 'group', 'stats', 'text', 'values'])),
  augments: read('augments').filter(a => AUGMENTS[a.id]).map(a => keep(a, ['id', 'name', 'tier', 'text', 'values'])),
  stage_damage: read('rules').calculator_values.stage_damage,
};
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, patch + '.json'), JSON.stringify(o));
console.log(`Saved patches/${patch}.json: ${o.champions.length} champions, ${o.traits.length} traits, ${o.items.length} items`);
