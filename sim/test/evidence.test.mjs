// The labels on the readings and the table of rules (agrim, December 28, 2026): nothing may count as evidence without saying who read it.
import test from 'node:test'; import assert from 'node:assert/strict'; import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { FIGHTS, NAMES, SOURCES, counts, readBy } from '../tools/sources.mjs'; import { GROUPS, SOURCE, render } from '../tools/rules_table.mjs';
import { kinds } from '../tools/mechanics.mjs'; import { hexNumber, readHexGames } from '../tools/hex_games.mjs';

const read = f => readFileSync(fileURLToPath(new URL(f, import.meta.url)), 'utf8'), evidence = JSON.parse(read('../rules/evidence.json')), rules = JSON.parse(read('../rules/set19.json')).rules;

test('every file with readings says who read it', () => {
  const pattern = p => new RegExp(`^${p.replace(/[.+]/g, '\\$&').replace('YYYY-MM-DD', '\\d{4}-\\d\\d-\\d\\d').replace('round', '\\d-\\d+').replace('**', '.@').replaceAll('*', '[^/]*').replace('@', '*')}$`), l = SOURCES.files.map(f => ({ ...f, is: pattern(f.files) })), used = new Set();
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '.'], { cwd: FIGHTS, encoding: 'utf8' }).trim().split('\n').filter(f => f !== 'sources.json');
  for (const f of files) { const s = l.find(x => x.is.test(f)); assert.ok(s, `${f} isn't in vod-fights/sources.json`); used.add(s); for (const by of Object.values(s.read)) assert.ok(NAMES[by], `${f}: ${by}`); }
  assert.deepEqual(l.filter(x => !used.has(x)).map(x => x.files), [], 'labels without a file');
});
test('every kind of measurement says who read it, and only agrim and the screen count until a script is checked', () => {
  for (const k of kinds) { const m = SOURCES.measurements[k]; assert.ok(m, k); for (const g in m) assert.ok(NAMES[m[g]], k); }
  assert.deepEqual(Object.keys(SOURCES.measurements).filter(k => !kinds.includes(k)), []); assert.throws(() => readBy('first target', false));
  assert.equal(counts('first target', true), false); assert.equal(counts('first target, judged by agrim', true), true); assert.equal(counts('damage total', true), true); assert.equal(counts('winner', false), false);
  const k = 'first attack', was = SOURCES.checked.slice(); assert.equal(counts(k, false), was.includes(k)); SOURCES.checked.push(k); assert.equal(counts(k, false), true); SOURCES.checked.splice(0, 9, ...was);
});
test("agrim's targets stand on the boards, and replace the AI's reading only where agrim judged", () => {
  const l = JSON.parse(readFileSync(`${FIGHTS}/first_targets_by_agrim.json`)), jobs = readHexGames(FIGHTS), blind = readHexGames(FIGHTS, { first: true });
  assert.equal(new Set(l.map(j => `${j.game} ${j.round} ${j.hex}`)).size, l.length);
  for (const j of l) {
    const job = jobs.find(x => x.folder === (j.game === 15 ? 'blind_2026-12-26' : 'blind_2026-12-26b') && x.round === j.round), board = JSON.parse(readFileSync(`${FIGHTS}/${job.folder}/${j.round}.json`));
    const at = h => board[h[0] === 'A' ? 'a' : 'b'].units.some(u => `${u.row}${u.col}` === h.slice(1)); assert.ok(at(j.hex) && at(j.target), `${j.round} ${j.unit}`); assert.notEqual(hexNumber(j.hex) < 28, hexNumber(j.target) < 28);
    assert.equal(job.real.units[j.hex].unit, j.unit); assert.equal(job.real.judged[j.hex], j.target);
  }
  assert.equal(jobs.reduce((n, j) => n + Object.keys(j.real.judged).length, 0), l.length); assert.ok(blind.every(j => !Object.keys(j.real.judged).length));
});
test('every rule says what it rests on, and RULES.md is up to date', () => {
  assert.deepEqual(Object.keys(evidence.rules).sort(), Object.keys(rules).sort());
  for (const [k, r] of [...Object.entries(evidence.rules), ...evidence.others.map(r => [r.name, r])]) { assert.ok(r.says && r.cases && r.tested, k); assert.ok(SOURCE[r.rests_on] && GROUPS.filter(g => g.from.includes(r.rests_on)).length === 1, k); }
  assert.equal(read('../RULES.md'), render(), 'run node tools/rules_table.mjs');
});
