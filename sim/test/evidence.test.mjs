// The labels on the readings and the table of rules (agrim, December 28, 2026): nothing may count as evidence without saying who read it.
import test from 'node:test'; import assert from 'node:assert/strict'; import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { FIGHTS, NAMES, SOURCES, counts, readBy } from '../tools/sources.mjs'; import { INDEPENDENT, SOURCE, render } from '../tools/rules_table.mjs';
import { CHECKS, RIOT_CHECKS, check, codeOf, engineRules, verdicts } from '../tools/evidence.mjs'; import { RIVALS, judged, openings, score } from '../tools/rival_targets.mjs';
import { changes, compare, kinds } from '../tools/mechanics.mjs'; import { hexNumber, readHexGames } from '../tools/hex_games.mjs';

const read = f => readFileSync(fileURLToPath(new URL(f, import.meta.url)), 'utf8'), evidence = JSON.parse(read('../rules/evidence.json')), rules = JSON.parse(read('../rules/set19.json')).rules;

test('every file with readings says who read it', () => {
  const pattern = p => new RegExp(`^${p.replace(/[.+]/g, '\\$&').replace('YYYY-MM-DD', '\\d{4}-\\d\\d-\\d\\d').replace('round', '\\d-\\d+').replace('**', '.@').replaceAll('*', '[^/]*').replace('@', '*')}$`), l = SOURCES.files.map(f => ({ ...f, is: pattern(f.files) })), used = new Set();
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '.'], { cwd: FIGHTS, encoding: 'utf8' }).trim().split('\n').filter(f => f !== 'sources.json');
  for (const f of files) { const s = l.find(x => x.is.test(f)); assert.ok(s, `${f} isn't in vod-fights/sources.json`); used.add(s); for (const by of Object.values(s.read)) assert.ok(NAMES[by], `${f}: ${by}`); }
  assert.deepEqual(l.filter(x => !used.has(x)).map(x => x.files), [], 'labels without a file');
});
test('every kind of measurement says who read it, and only agrim and the screen count until a script is checked', () => {
  for (const k of kinds) { const m = SOURCES.measurements[k]; assert.ok(m, k); for (const g of ['older', 'games']) assert.ok(!m[g] || NAMES[m[g]], k); for (const a of m.assumes ?? []) assert.ok(rules[a], `${k}: ${a}`); }
  assert.deepEqual(Object.keys(SOURCES.measurements).filter(k => !kinds.includes(k)), []); assert.throws(() => readBy('first target', false));
  assert.equal(counts('first target', true), false); assert.equal(counts('first target, judged by agrim', true), true); assert.equal(counts('damage total', true), true); assert.equal(counts('damage at 5s', true), false); assert.equal(counts('winner', false), false);
  assert.equal(counts('hit size', false), false); // the rise between two printed totals isn't printed itself
  const folder = 'blind_2026-12-24', file = 'attack_gaps.csv', data = { [file]: createHash('sha256').update(readFileSync(`${FIGHTS}/${file}`)).digest('hex').slice(0, 12) }, ok = { kind: 'first attack', folders: [folder], right: 19, of: 20, data }, was = SOURCES.checked.slice();
  const now = (c, kind = 'first attack', f = folder) => { SOURCES.checked.splice(0, 99, ...[c].flat()); try { return counts(kind, false, f); } finally { SOURCES.checked.splice(0, 99, ...was); } };
  assert.equal(now([]), false); assert.equal(now(ok), true); assert.equal(now(ok, 'time between attacks'), false); assert.equal(now(ok, 'first attack', 'blind_2026-12-23'), false); // no other kind, no other recording
  assert.equal(now({ ...ok, right: 18 }), false); assert.equal(now({ ...ok, right: 5, of: 5 }), false); assert.equal(now({ ...ok, data: { [file]: 'read again' } }), false); assert.equal(now({ ...ok, data: {} }), false);
  for (const x of ['first cast', 'time between casts', 'time of death', 'order of deaths', 'target at 2.5s', 'lives or dies', 'winner']) assert.equal(now(kinds.map(kind => ({ ...ok, kind })), x), false, x); // a mixed kind stays out however much agrim checks: an AI's corrections are in it
});
test("agrim's targets stand on the boards, and replace the AI's reading only where agrim judged", () => {
  const l = JSON.parse(readFileSync(`${FIGHTS}/first_targets_by_agrim.json`)), jobs = readHexGames(FIGHTS), blind = readHexGames(FIGHTS, { first: true });
  assert.ok(l.length >= 26, 'judgments are missing'); assert.equal(new Set(l.map(j => `${j.game} ${j.round} ${j.hex}`)).size, l.length);
  for (const j of l) {
    const job = jobs.find(x => x.folder === (j.game === 15 ? 'blind_2026-12-26' : 'blind_2026-12-26b') && x.round === j.round), board = JSON.parse(readFileSync(`${FIGHTS}/${job.folder}/${j.round}.json`));
    const at = h => board[h[0] === 'A' ? 'a' : 'b'].units.some(u => `${u.row}${u.col}` === h.slice(1)); assert.ok(at(j.hex) && at(j.target), `${j.round} ${j.unit}`); assert.notEqual(hexNumber(j.hex) < 28, hexNumber(j.target) < 28);
    assert.equal(job.real.units[j.hex].unit, j.unit); assert.equal(job.real.judged[j.hex], j.target);
  }
  assert.equal(jobs.reduce((n, j) => n + Object.keys(j.real.judged).length, 0), l.length); assert.ok(blind.every(j => !Object.keys(j.real.judged).length));
});
test('every rule answers every question, and RULES.md is up to date', () => {
  assert.deepEqual(Object.keys(evidence.rules).sort(), Object.keys(rules).sort());
  for (const [k, r] of [...Object.entries(evidence.rules), ...evidence.others.map(r => [r.name, r])]) {
    assert.ok(r.says && r.cases && r.tested && r.why && SOURCE[r.rests_on] && INDEPENDENT[r.independent] && typeof r.settles === 'boolean', k); for (const a of r.assumes ?? []) assert.ok(rules[a] && a !== k, `${k}: ${a}`);
  }
  assert.equal(read('../RULES.md'), render(), 'run node tools/rules_table.mjs');
});
test('no proven rule has lapsed: its cases, its code and the check still agree', () => {
  const v = verdicts(evidence.rules); assert.deepEqual(Object.entries(v).filter(([, x]) => x.lapsed).map(([k, x]) => `${k}: ${x.missing.join(', ')}`), [], 'read the rule again, then node tools/evidence.mjs --confirm RULE');
  assert.deepEqual(Object.keys(v).filter(k => !v[k].missing.length).sort(), Object.keys(CHECKS).sort());
});
test('a proven rule lapses when its value, its code, its cases or a rule under it changes', () => {
  const k = 'shield_blocks_mana', of = (o = {}, x = {}) => verdicts({ ...evidence.rules, ...o }, x)[k], r = evidence.rules[k]; assert.deepEqual(of(), { missing: [], lapsed: false });
  const off = of({}, { R: { ...engineRules(), [k]: false } }); assert.ok(off.lapsed && off.missing.some(m => m.startsWith('the check fails')) && off.missing.includes('its code changed'));
  assert.deepEqual(of({}, { code: ref => codeOf(ref) + (ref.endsWith('gainMana') ? 'x' : '') }).missing, ['its code changed']);
  assert.deepEqual(of({ [k]: { ...r, verified: { ...r.verified, cases: { agrim: 'something else' } } } }).missing, ['its cases changed']);
  assert.deepEqual(of({ [k]: { ...r, assumes: ['tick_rate'] } }), { missing: ['assumptions'], lapsed: true }); // a guess under it
  assert.deepEqual(of({ [k]: { ...r, independent: 'held out' } }), { missing: ['independence'], lapsed: true }); // used recordings can't prove it
  assert.deepEqual(of({ [k]: { ...r, settles: false } }), { missing: ['settles'], lapsed: true }); assert.deepEqual(of({ [k]: { ...r, precision: { error: 0.03, needs: 0.03, unit: 's' } } }).missing, ['precision']);
});
test('two rules that rest on each other prove neither, and tidying code up changes nothing', () => {
  const [a, b] = ['mana_per_attack', 'caster_mana_regen'], E = { ...evidence.rules, [a]: { ...evidence.rules[a], assumes: [b] }, [b]: { ...evidence.rules[b], assumes: [a] } }, v = verdicts(E); assert.ok(v[a].missing.length && v[b].missing.length);
  const src = '  f(x) { // why\n    return x;\n  }\n  g() { return 1; }', ref = 'src/engine.js#f'; assert.equal(codeOf(ref, src), codeOf(ref, '  f(x) {\n      return x; // because\n  }\n')); assert.notEqual(codeOf(ref, src), codeOf(ref, src.replace('return x', 'return 2')));
});
test('every check can fail: with the rule changed, the engine no longer does what the cases say', () => {
  const wrong = { untargetable_blocks_damage: true, shield_blocks_mana: false, durability_stacking: 'add', mana_per_attack: { ...rules.mana_per_attack.value, Caster: 8 }, retarget_after_cc: true, caster_mana_regen: 3, assassin_reduction: 0.1, extra_precision_crit_damage: 0.2 };
  for (const k in CHECKS) { assert.equal(check(k), null, k); assert.ok(check(k, { ...engineRules(), [k]: wrong[k] }), k); }
});
test("Riot's part of the foundation holds in the engine, and what the sim adds to it isn't proven by it", () => {
  const v = verdicts(evidence.rules); for (const f of evidence.foundation) { assert.ok(f.patch && f.link && f.riot && f.sim && f.ours && f.rules.every(k => rules[k]), f.patch); if (f.ours !== 'Nothing') for (const k of f.rules) assert.ok(v[k].missing.length, k); }
  RIOT_CHECKS.role_order(engineRules()); assert.throws(() => { for (let i = 0; i < 9; i++) RIOT_CHECKS.role_order({ ...engineRules(), targeting: 'steps_then_distance' }); });
});
test("the targeting rule stays open as long as another rule allows all of agrim's targets too", () => {
  const s = score(openings({ 15: 'blind_2026-12-26', 16: 'blind_2026-12-26b' }), judged()); assert.ok(s.cases >= 15); if (Object.keys(RIVALS).some(k => s[k] >= s.sim)) assert.equal(evidence.rules.targeting.settles, false);
});
test('the list of what changed names no winner and no survivor', () => {
  const row = (kind, ok) => ({ level: kind === 'winner' || kind === 'lives or dies' ? 5 : 4, kind, what: kind, key: kind, t: 99, ok, off: null, still: false }), side = ok => [['winner', 'lives or dies', 'damage total'].map(k => row(k, ok))];
  assert.equal(compare(side(0), side(1), 'winner')[0].length, 1); assert.deepEqual(changes([side(0), side(1)], () => 'x'), ['better: x damage total, right in 0% of runs, now 100%']);
});
