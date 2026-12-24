// Writes ABILITIES.md: every champion whose ability isn't completely modelled, what is missing or guessed, and the
// recorded fights they are in. Made from the notes in src/content/ and the boards in vod-fights/. Run it after changing either.
//   node tools/abilities.mjs            --check only says whether the file is up to date (npm test does this)
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { CHAMPIONS } from '../src/content/champions.js';
import { loadPatch } from '../src/load.js';

const here = p => new URL(`../${p}`, import.meta.url), patch = loadPatch('19.2b');
const RECORDINGS = [['1st', 'fights/real'], ['2nd', '../vod-fights/blind_2026-12-23'], ['Sona', '../vod-fights/blind_2026-12-23b'], ['Ionic Spark', '../vod-fights/blind_2026-12-23c'], ['Baron Nashor', '../vod-fights/blind_2026-12-23d'], ['Gu Feng', '../vod-fights/blind_2026-12-24'], ['Kayle', '../vod-fights/blind_2026-12-24b'],
  // agrim's Tocker's runs are footage of agrim's own units only.
  ...['b', 'c', 'd'].map(x => ['Tocker\'s', `../vod-fights/tockers_2026-12-24${x}`, ['a']])];
// Seen in the first two recordings outside agrim's saved boards (vod-fights/cast_sweep_2026-12-23.md).
const SWEEP = { '1st': ['Ahri', 'Yuumi', 'Lucian', 'Garen', 'Galio', 'Graves', 'Smeech', 'Thresh', 'Vladimir', 'Jinx', 'Mel'], '2nd': ['Ziggs'] };
const seen = {};
for (const [name, dir, sides = ['a', 'b']] of RECORDINGS) for (const sub of ['', 'dropped/']) {
  const at = here(`${dir}/${sub}`); if (!existsSync(at)) continue;
  for (const f of readdirSync(at)) { const round = /(\d-\d+)\.json$/.exec(f)?.[1]; if (!round) continue; const j = JSON.parse(readFileSync(new URL(f, at)));
    for (const s of sides) for (const u of j[s].units) (((seen[u.champion] ??= {})[name] ??= { a: new Set(), b: new Set() })[s]).add(round); }
}
for (const [name, l] of Object.entries(SWEEP)) for (const c of l) (seen[c] ??= {})[name] ??= { a: new Set(), b: new Set() };
const where = c => Object.entries(seen[c] ?? {}).map(([name, s]) => `${name}${s.a.size + s.b.size ? `: ${[['agrim', s.a], ['enemy', s.b]].filter(([, x]) => x.size).map(([w, x]) => `${w} ${[...x].sort().slice(0, 4).join(', ')}${x.size > 4 ? ` and ${x.size - 4} more` : ''}`).join('; ')}` : ' (another player\'s board)'}`).join('<br>');

const rows = patch.champions.map(c => {
  const e = CHAMPIONS[c.id], gaps = [...e.notes]; if (e.cast && e.cast.time === undefined) gaps.unshift('How long the cast takes hasn\'t been read (1.1s is assumed)');
  return { c, gaps, partial: e.status === 'partial', unseen: !seen[c.name] };
}).sort((a, b) => a.c.cost - b.c.cost || a.c.name.localeCompare(b.c.name));
const table = l => l.length ? ['| Champion | Cost | Still a guess or missing | Recorded fights |', '|---|---|---|---|', ...l.map(r => `| ${r.c.name} | ${r.c.cost} | ${r.gaps.join('.<br>')} | ${where(r.c.name) || 'None'} |`)].join('\n') : 'None.';
const none = rows.filter(r => r.unseen && r.gaps.length), partial = rows.filter(r => r.partial && !r.unseen), guess = rows.filter(r => !r.partial && !r.unseen && r.gaps.length), done = rows.filter(r => !r.gaps.length);
const text = `# How complete each champion's ability is

Made by \`node tools/abilities.mjs\` from the notes in the code, so change those and not this file. Patch ${patch.patch}.

Every champion's ability runs in the sim with the numbers of the patch. This lists what the ability text and the recordings don't settle yet, or what is left out. "Built" doesn't mean checked against many fights: \`tools/score_all.py --champions\` shows how far off each one still is.

- **${done.length} of ${rows.length} have nothing open.**
- ${guess.length} are built, with at least one guess left.
- ${partial.length} are partly built.
- ${none.length} with something open are in no recording.

## In no recording, so play them or look out for them

${table(none)}

## Partly built

${table(partial)}

## Built, with something still guessed

${table(guess)}

## Nothing open

${done.map(r => r.c.name).join(', ')}.
`;
if (process.argv.includes('--check')) { if (readFileSync(here('ABILITIES.md'), 'utf8') !== text) { console.error('ABILITIES.md is out of date: run node tools/abilities.mjs'); process.exit(1); } } else writeFileSync(here('ABILITIES.md'), text);
console.log(`${done.length} complete, ${guess.length} with guesses, ${partial.length} partial, ${none.length} in no recording`);
