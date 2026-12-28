// Writes RULES.md: every rule in rules/set19.json with what it rests on, from rules/evidence.json. The verdict follows from the source, so nobody can grade a rule by hand.
import { readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

const SIM = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), json = f => JSON.parse(readFileSync(path.join(SIM, f), 'utf8'));
export const GROUPS = [
  { name: 'Proven', from: ['agrim', 'riot', 'printed'], text: 'agrim said or judged it, Riot wrote it, or a number on the screen shows it.' },
  { name: 'Measured by a script', from: ['script'], text: "Unproven until agrim has checked a random sample of the script's readings. A script measures pixels, but it can follow the wrong unit." },
  { name: 'Seen only by an AI', from: ['ai'], text: 'Unproven. Nothing but an AI looking at the picture supports it.' },
  { name: 'Copied from a website', from: ['guide'], text: 'Unproven. Nobody has looked for it in a recording.' },
  { name: 'Guessed', from: ['none'], text: 'Unproven. No reading at all.' },
];
export const SOURCE = { agrim: 'agrim', riot: 'Riot', printed: 'number on screen', script: 'script', ai: 'AI', guide: 'website', none: 'nothing' };
const cell = x => String(x ?? '').replaceAll('|', '/'), line = (name, r) => `| ${name} | ${cell(r.says)} | ${SOURCE[r.rests_on]} | ${cell(r.cases)}${r.flag ? `. **${cell(r.flag)}**` : ''} | ${cell(r.tested)} | ${cell(r.check)} |`;
export function render({ rules, others } = json('rules/evidence.json'), values = json('rules/set19.json').rules) {
  const all = Object.entries(rules), of = g => all.filter(([, r]) => g.from.includes(r.rests_on)), head = '| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |\n|---|---|---|---|---|---|', proven = of(GROUPS[0]).length;
  return `# What every rule rests on

Written by \`node tools/rules_table.mjs\` from [rules/evidence.json](rules/evidence.json). Change it there. Nothing here changes what the sim does.

agrim's standard (December 28, 2026): only what agrim judged, what Riot says and what the screen prints counts. A rule without such a case is unproven, however well it scores. **${proven} of ${all.length} general rules are proven and ${all.length - proven} are not.** Unproven doesn't mean wrong. How they get tested is in [RETEST.md](RETEST.md).

| | Rules |
|---|---|
${GROUPS.map(g => `| ${g.name} | ${of(g).length} |`).join('\n')}

Every case also stands on the board it was read from: who stood where, with which stars and items. Those boards were read by AIs, and agrim corrected the names nobody was sure of.
${GROUPS.map(g => `\n## ${g.name}: ${of(g).length}\n\n${g.text}\n\n${head}\n${of(g).map(([k, r]) => line(`\`${k}\`${Array.isArray(values[k].value) || typeof values[k].value === 'object' ? '' : ` (${values[k].value})`}`, r)).join('\n')}\n`).join('')}
## Rules outside set19.json: ${others.length}

Who breaks ties, what happens after a kill, and where single champions go. The ability numbers themselves come from the game's data. What is still guessed for each champion is in [ABILITIES.md](ABILITIES.md).

${head}
${others.map(r => line(r.name, r)).join('\n')}
`;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(path.join(SIM, 'RULES.md'), render());
