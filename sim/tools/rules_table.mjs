// Writes RULES.md: every rule in rules/set19.json with what it rests on, from rules/evidence.json. The verdict comes from tools/evidence.mjs, so nobody can grade a rule by hand.
import { readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { SIM, builtOn, enough, independent, reliable, verdicts } from './evidence.mjs';

const json = f => JSON.parse(readFileSync(path.join(SIM, f), 'utf8'));
export const SOURCE = { agrim: 'agrim', riot: 'Riot', printed: 'number on screen', script: 'script', ai: 'AI', guide: 'website', none: 'nothing' };
export const INDEPENDENT = { stated: 'stated', told: 'agrim knows it, no case judged', 'new games': 'yes, on new games', 'held out': 'only in used recordings', 'same cases': 'no', none: 'no cases' };
const cell = x => String(x ?? '').replaceAll('|', '/'), tick = b => b ? 'yes' : '**no**';
const precise = r => !r.precision ? '' : enough(r.precision) == null ? '**not known**' : `${enough(r.precision) ? 'yes' : '**no**'}: ±${r.precision.error}${r.precision.unit}, has to show ${r.precision.needs}${r.precision.unit}`;
export function render({ rules, sources, foundation, others } = json('rules/evidence.json'), values = json('rules/set19.json').rules) {
  const v = verdicts(rules, { sources }), all = Object.entries(rules), of = f => all.filter(([k, r]) => f(r, v[k])), n = f => of(f).length;
  const groups = [
    ['Proven', (r, x) => !x.missing.length, "Every question below is answered, and the sim's code passes a check on the rule's own cases."],
    ['Lapsed', (r, x) => x.missing.length && x.lapsed, 'Proven once. Then the cases, the code or something they rest on changed. Read both again before confirming.'],
    ["Riot states part of it", (r, x) => x.missing.length && !x.lapsed && r.rests_on === 'riot', "The sim does more than Riot's sentence says, the sentence is from an older set or engine, or a later note makes it doubtful."],
    ['agrim said or judged it', (r, x) => x.missing.length && !x.lapsed && r.rests_on === 'agrim', 'Leads from agrim, or cases agrim judged that leave another rule open.'],
    ['Measured by a script', (r, x) => !x.lapsed && !reliable(r) && r.rests_on === 'script', "Nobody has checked a random sample of the script's readings yet. A script measures pixels, but it can follow the wrong unit."],
    ['Seen only by an AI', (r, x) => !x.lapsed && r.rests_on === 'ai', 'Nothing but an AI looking at the picture supports it.'],
    ['Copied from a website', (r, x) => !x.lapsed && r.rests_on === 'guide', 'Nobody has looked for it in a recording.'],
    ['Guessed', (r, x) => !x.lapsed && r.rests_on === 'none', 'No reading at all.'],
  ].filter(([, f]) => n(f));
  const value = k => Array.isArray(values[k].value) || typeof values[k].value === 'object' ? '' : ` (${values[k].value})`;
  const head = '| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |\n|---|---|---|---|---|---|---|---|---|---|';
  const line = (name, r, x) => `| ${name} | ${cell(r.says)} | ${cell(r.cases)}${r.flag ? `. **${cell(r.flag)}**` : ''}${r.adds ? `. **Ours: ${cell(r.adds)}**` : ''}${r.exceptions ? `. **Unexplained: ${cell(r.exceptions)}**` : ''} | ${SOURCE[r.rests_on]} | ${r.readings.map(s => `\`${s}\``).join(', ')} | ${INDEPENDENT[r.independent]}: ${cell(r.tested)} | ${tick(r.settles)}: ${cell(r.why)} | ${precise(r)} | ${(r.assumes ?? []).map(a => `\`${a}\`${v[a].missing.length ? '' : ' (proven)'}`).join(', ')} | ${x?.lapsed ? `**${cell(x.missing.join(', '))}**. ` : ''}${cell(r.check)} |`;
  return `# What every rule rests on

Written by \`node tools/rules_table.mjs\` from [rules/evidence.json](rules/evidence.json). Change it there. Nothing here changes what the sim does.

**${n((r, x) => !x.missing.length)} of ${all.length} general rules are proven.** Unproven doesn't mean wrong, and a correct board or a correct reading doesn't clear a rule: nearly every rule was tuned on these same fights with the others switched on, so one can hide the error of another. How the rest get tested is in [RETEST.md](RETEST.md).

**Who did what.** agrim called for this overhaul on December 28, 2026, because the sim might hold a lot of data that reinforces bad rules. agrim also asked for random samples of the AI reads to judge, chose fewer consistent cases over many doubtful ones, set the bar below, and judged the first targets. Claude traced the rules, wrote the tools and tables and worked the targeting rule out of agrim's answers. Codex reviewed the first versions and found that a trusted reading alone doesn't settle a rule.

agrim's bar (December 29, 2026): "proof needs to be something not taken lightly. it should be close to irrefutable", because "if something even has a chance of being shaky, then that can spread into an error that reveals itself too late and is immensely difficult to trace back". So a rule with any unchecked step isn't proven. The questions below are Claude's and the coordinator's proposal for that bar, which agrim hasn't confirmed ([RETEST.md](RETEST.md)). A good answer to one says nothing about the next:

| Question | Yes for |
|---|---|
| Does Riot state it, or did agrim judge the cases? | ${n(reliable)} |
| Is every reading under it checked, down to the boards? | ${n((r, x) => !x.missing.includes('unchecked'))} |
| Does Riot state the rule itself, or was it tested on games recorded after it was written down? | ${n(independent)} |
| Does the sim do only what the source says, with nothing of ours added? Asked of ${n(r => r.rests_on === 'riot')} rules from Riot | ${n(r => r.rests_on === 'riot' && !r.adds)} |
| Do the cases rule out every other rule we know of? | ${n(r => r.settles)} |
| Is there no miss that nobody has explained? Known misses are listed, but most rules were never searched for them | ${n(r => !r.exceptions)} |
| Is the measurement fine enough for the difference it has to show? Asked of ${n(r => r.precision)} rules that rest on a measured size | ${n(r => r.precision && enough(r.precision))} |
| Are the sim's own rules that were used to get there proven too? Asked of ${n(r => r.assumes)} | ${n((r, x) => r.assumes && !x.missing.includes('assumptions'))} |

A proven rule also needs a check in [tools/evidence.mjs](tools/evidence.mjs) that runs the sim's code on its cases.

Every case also stands on the board it was read from: who stood where, with which stars and items. Those boards were read by AIs, and agrim corrected the names nobody was sure of.

## What falls with what

\`node tools/evidence.mjs --impact NAME\` lists everything built on a rule or a source. When a rule's entry, value or code changes, or a file it was read from, a test fails and names that rule and the ones above it until someone has read them again. The list holds the links we know of. Which rules were switched on while another was tuned was never written down: that is what \`whole_sim\` stands for.

| Reading | Made by | Checked | Rules that use it (with those outside set19.json) | General rules above it, however far |
|---|---|---|---|---|
${Object.entries(sources).map(([k, s]) => [k, s, builtOn(k, rules, sources).filter(x => rules[x]).length]).sort((a, b) => b[2] - a[2]).map(([k, s, m]) => `| \`${k}\`: ${cell(s.what)} | ${{ mixed: 'script and AI' }[s.by] ?? SOURCE[s.by]} | ${s.checked ? cell(s.checked) : '**no**'} | ${n(r => r.readings.includes(k)) + others.filter(r => r.readings.includes(k)).length} | ${m} |`).join('\n')}

The rules that carry the most others: ${all.map(([k]) => [k, builtOn(k, rules, sources).filter(x => rules[x]).length]).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, m]) => `\`${k}\` (${m})`).join(', ')}.

## What Riot states

The foundation (agrim, December 28, 2026: "we have the basic few rules that are basically confirmed by riot as a foundation to build on"). Only the sentences marked as checked count as that: the game's own current text, compared word for word, and notes for the current engine. Every patch note was read on Riot's page. The ones from before the engine changed in 18.1 are strong leads until a recording agrim has judged backs them. What the sim adds to a sentence stays unproven.

| From | What Riot says | Checked | Does the sim do it? | What we added, unproven | Rule |
|---|---|---|---|---|---|
${foundation.map(f => `| [${f.patch}](${f.link})${+f.patch < 18 ? ', old engine' : ''} | ${cell(f.riot)} | ${sources[f.source].checked ? 'yes' : '**no**, a lead'} | ${f.sim} | ${cell(f.ours)} | ${f.rules.map(k => `\`${k}\`${v[k].missing.length ? '' : ' (proven)'}`).join(', ')} |`).join('\n')}
${groups.map(([name, f, text]) => `\n## ${name}: ${n(f)}\n\n${text}\n\n${head}\n${of(f).map(([k, r]) => line(`\`${k}\`${value(k)}`, r, v[k])).join('\n')}\n`).join('')}
## Rules outside set19.json: ${others.length}

Who breaks ties, what happens after a kill, and where single champions go. None counts as proven: they have no check of their own yet. The ability numbers themselves come from the game's data. What is still guessed for each champion is in [ABILITIES.md](ABILITIES.md).

${head}
${others.map(r => line(r.name, r)).join('\n')}
`;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(path.join(SIM, 'RULES.md'), render());
