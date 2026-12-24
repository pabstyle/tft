// Predicts every fight in a folder and freezes the code that did it, before any result is read:
//   node predictions/predict_all.mjs FOLDER OUT.md "Title" [--only 2-1,2-2] [--runs 600] [--trial]      (--trial: don't keep a copy of the code)
import { execFile, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
const [folder, out, title] = process.argv.slice(2), opt = (k, d) => { const i = process.argv.indexOf(k); return i < 0 ? d : process.argv[i + 1]; };
const sim = fileURLToPath(new URL('..', import.meta.url)), runs = opt('--runs', '600'), only = opt('--only', '').split(',').filter(Boolean);
const files = d => readdirSync(sim + d, { withFileTypes: true, recursive: true }).filter(e => e.isFile()).map(e => `${e.parentPath}/${e.name}`).sort(), hash = createHash('sha256');
for (const f of ['src', 'rules', 'patches'].flatMap(files)) hash.update(readFileSync(f));
const sum = hash.digest('hex').slice(0, 8), rounds = readdirSync(`${sim}../vod-fights/${folder}`).filter(f => /^\d-\d+\.json$/.test(f)).map(f => f.slice(0, -5)).filter(r => !only.length || only.includes(r)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const text = {}, todo = rounds.slice();
await Promise.all(cpus().map(async () => { for (let r; (r = todo.shift());) text[r] = await new Promise((ok, no) => execFile('node', ['predictions/predict.mjs', r, 'x', folder], { cwd: sim, env: { ...process.env, RUNS: runs }, maxBuffer: 1e8 }, (e, o) => e ? no(e) : ok(o))); }));
const frozen = `frozen/${rounds.length}_fights_${sum}.tgz`, commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: sim }).toString().trim();
if (!process.argv.includes('--trial')) execFileSync('tar', ['czf', `predictions/${frozen}`, 'src', 'rules', 'patches', 'tools', 'predictions/predict.mjs', 'predictions/extras.mjs', 'predictions/evelynn.mjs'], { cwd: sim });
const row = r => { const m = text[r].match(/a (\S+), b .*?Length (.*?)s\.\n/s); return `| ${r} | ${m[1]} | ${m[2]} |`; };
const eve = execFileSync('node', ['predictions/evelynn.mjs', folder, rounds.join()], { cwd: sim }).toString();
writeFileSync(out, `# ${title}

Saved before any result, path or cast time was read. ${runs} runs per fight. Commit ${commit}, code checksum ${sum}, copy in \`${frozen}\`. Run one with \`RUNS=${runs} node predictions/predict.mjs <round> x ${folder}\`.

| Round | agrim wins | Length, s |
|---|---|---|
${rounds.map(row).join('\n')}

${eve.trim().split('\n').length > 4 ? `## Where Evelynn lands\n\n${eve}\n` : ''}${rounds.map(r => `## ${r}\n\n${text[r].trim()}`).join('\n\n')}
`);
console.log(sum, rounds.length, 'fights');
