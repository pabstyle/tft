// Writes RULES.md: every rule in rules/set19.json with what it rests on, from rules/evidence.json. The verdict comes from tools/evidence.mjs, so nobody can grade a rule by hand.
import { readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { SIM, enough, independent, reliable, verdicts } from './evidence.mjs';

const json = f => JSON.parse(readFileSync(path.join(SIM, f), 'utf8'));
export const SOURCE = { agrim: 'agrim', riot: 'Riot', printed: 'number on screen', script: 'script', ai: 'AI', guide: 'website', none: 'nothing' };
export const INDEPENDENT = { stated: 'stated', 'new games': 'yes, on new games', 'held out': 'only in used recordings', 'same cases': 'no', none: 'no cases' };
const cell = x => String(x ?? '').replaceAll('|', '/'), tick = b => b ? 'yes' : '**no**';
const precise = r => !r.precision ? '' : enough(r.precision) == null ? '**not known**' : `${enough(r.precision) ? 'yes' : '**no**'}: ±${r.precision.error}${r.precision.unit}, has to show ${r.precision.needs}${r.precision.unit}`;
export function render({ rules, foundation, others } = json('rules/evidence.json'), values = json('rules/set19.json').rules) {
  const v = verdicts(rules), all = Object.entries(rules), of = f => all.filter(([k, r]) => f(r, v[k])), n = f => of(f).length;
  const groups = [
    ['Proven', (r, x) => !x.missing.length, "Every question below is answered, and the sim's code passes a check on the rule's own cases."],
    ['Lapsed', (r, x) => x.missing.length && x.lapsed, 'Proven once. Then the cases, the code or something they rest on changed. Read both again before confirming.'],
    ["The reading can be trusted, the rule isn't settled", (r, x) => x.missing.length && !x.lapsed && reliable(r), 'agrim, Riot or the screen stands behind the cases, but they leave another rule open or came from an older set.'],
    ['Measured by a script', (r, x) => !x.lapsed && !reliable(r) && r.rests_on === 'script', "Nobody has checked a random sample of the script's readings yet. A script measures pixels, but it can follow the wrong unit."],
    ['Seen only by an AI', (r, x) => !x.lapsed && r.rests_on === 'ai', 'Nothing but an AI looking at the picture supports it.'],
    ['Copied from a website', (r, x) => !x.lapsed && r.rests_on === 'guide', 'Nobody has looked for it in a recording.'],
    ['Guessed', (r, x) => !x.lapsed && r.rests_on === 'none', 'No reading at all.'],
  ].filter(([, f]) => n(f));
  const value = k => Array.isArray(values[k].value) || typeof values[k].value === 'object' ? '' : ` (${values[k].value})`;
  const head = '| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |\n|---|---|---|---|---|---|---|---|---|';
  const line = (name, r, x) => `| ${name} | ${cell(r.says)} | ${cell(r.cases)}${r.flag ? `. **${cell(r.flag)}**` : ''} | ${SOURCE[r.rests_on]} | ${INDEPENDENT[r.independent]}: ${cell(r.tested)} | ${tick(r.settles)}: ${cell(r.why)} | ${precise(r)} | ${(r.assumes ?? []).map(a => `\`${a}\`${v[a].missing.length ? '' : ' (proven)'}`).join(', ')} | ${x?.lapsed ? `**${cell(x.missing.join(', '))}**. ` : ''}${cell(r.check)} |`;
  return `# What every rule rests on

Written by \`node tools/rules_table.mjs\` from [rules/evidence.json](rules/evidence.json). Change it there. Nothing here changes what the sim does.

**${n((r, x) => !x.missing.length)} of ${all.length} general rules are proven.** Unproven doesn't mean wrong, and a correct board or a correct reading doesn't clear a rule: nearly every rule was tuned on these same fights with the others switched on, so one can hide the error of another. How the rest get tested is in [RETEST.md](RETEST.md).

agrim's standard (December 28, 2026, sharpened the same day after two reviews by Codex) asks separate questions, and a good answer to one says nothing about the next:

| Question | Yes for |
|---|---|
| Can the reading be trusted? agrim judged it, Riot wrote it, the number is on the screen, or agrim checked a random sample of the script's readings | ${n(reliable)} |
| Was it tested on games recorded after it was written down? Or does agrim, Riot or the screen state the rule itself | ${n(independent)} |
| Do they rule out every simpler rule we know of? | ${n(r => r.settles)} |
| Is the measurement fine enough for the difference it has to show? Asked of ${n(r => r.precision)} rules that rest on a measured size | ${n(r => r.precision && enough(r.precision))} |
| Are the sim's own rules that were used to get there proven too? Asked of ${n(r => r.assumes)} | ${n((r, x) => r.assumes && !x.missing.includes('assumptions'))} |

A proven rule also has a check in [tools/evidence.mjs](tools/evidence.mjs) that runs the sim's code on its cases, and a fingerprint of the cases and of that code. When either changes, the rule drops to "Lapsed" by itself, and the tests fail until someone has read both again.

Every case also stands on the board it was read from: who stood where, with which stars and items. Those boards were read by AIs, and agrim corrected the names nobody was sure of.

## What Riot states about targeting and movement

The foundation (agrim, December 28, 2026: "we have the basic few rules that are basically confirmed by riot as a foundation to build on"). Riot's part holds until a later note or a recording contradicts it. What the sim adds stays unproven, so a rule isn't proven because Riot states a part of it. The game moved to a new engine in 18.1, so notes from before that are the first to doubt.

| Patch | What Riot says | Does the sim do it? | What we added, unproven | Rule |
|---|---|---|---|---|
${foundation.map(f => `| [${f.patch}](${f.link})${+f.patch < 18 ? ', old engine' : ''} | ${cell(f.riot)} | ${f.sim} | ${cell(f.ours)} | ${f.rules.map(k => `\`${k}\`${v[k].missing.length ? '' : ' (proven)'}`).join(', ')} |`).join('\n')}
${groups.map(([name, f, text]) => `\n## ${name}: ${n(f)}\n\n${text}\n\n${head}\n${of(f).map(([k, r]) => line(`\`${k}\`${value(k)}`, r, v[k])).join('\n')}\n`).join('')}
## Rules outside set19.json: ${others.length}

Who breaks ties, what happens after a kill, and where single champions go. None counts as proven: they have no check of their own yet. The ability numbers themselves come from the game's data. What is still guessed for each champion is in [ABILITIES.md](ABILITIES.md).

${head}
${others.map(r => line(r.name, r)).join('\n')}
`;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(path.join(SIM, 'RULES.md'), render());
