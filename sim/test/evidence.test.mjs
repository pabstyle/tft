// The labels on the readings and the table of rules (agrim, December 28, 2026): nothing may count as evidence without saying who read it.
import test from 'node:test'; import assert from 'node:assert/strict'; import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { FIGHTS, NAMES, PANELS, SOURCES, counts, filesOf, readBy } from '../tools/sources.mjs'; import { INDEPENDENT, SOURCE, render } from '../tools/rules_table.mjs';
import { CHECKS, RIOT_CHECKS, builtOn, check, codeOf, engineRules, fingerprint, restsOn, codeToReread, toReread, traces, unfollowed, usesOf, verdicts } from '../tools/evidence.mjs'; import { Fight } from '../src/engine.js'; import { CHANGED, RIVALS, exactTies, judged, openings, score } from '../tools/rival_targets.mjs';
import { changes, compare, kinds, readRecordings, withoutTies } from '../tools/mechanics.mjs'; import { hexNumber, readHexGames } from '../tools/hex_games.mjs';

const read = f => readFileSync(fileURLToPath(new URL(f, import.meta.url)), 'utf8'), evidence = JSON.parse(read('../rules/evidence.json')), rules = JSON.parse(read('../rules/set19.json')).rules;

test('every file with readings says who read it', () => {
  const pattern = p => new RegExp(`^${p.replace(/[.+]/g, '\\$&').replace('YYYY-MM-DD', '\\d{4}-\\d\\d-\\d\\d').replace('round', '\\d-\\d+').replace('**', '.@').replaceAll('*', '[^/]*').replace('@', '*')}$`), l = SOURCES.files.map(f => ({ ...f, is: pattern(f.files) })), used = new Set();
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '.'], { cwd: FIGHTS, encoding: 'utf8' }).trim().split('\n').filter(f => f !== 'sources.json');
  for (const f of files) { const s = l.find(x => x.is.test(f)); assert.ok(s, `${f} isn't in vod-fights/sources.json`); used.add(s); for (const by of Object.values(s.read)) assert.ok(NAMES[by], `${f}: ${by}`); }
  assert.deepEqual(l.filter(x => !used.has(x)).map(x => x.files), [], 'labels without a file');
});
test('every kind of measurement says who read it, and only agrim counts until a script is checked', () => {
  for (const k of kinds) { const m = SOURCES.measurements[k]; assert.ok(m, k); for (const g of ['older', 'games']) assert.ok(!m[g] || NAMES[m[g]], k); for (const a of m.assumes ?? []) assert.ok(rules[a], `${k}: ${a}`); }
  assert.deepEqual(Object.keys(SOURCES.measurements).filter(k => !kinds.includes(k)), []); assert.throws(() => readBy('first target', false));
  assert.equal(counts('first target', true), false); assert.equal(counts('first target, judged by agrim', true), true); for (const g of [true, false]) assert.equal(counts('damage total', g), false); // on the screen, but a script or an AI copied it
  assert.equal(counts('damage at 5s', true), false); assert.equal(counts('winner', false), false);
  assert.equal(counts('hit size', false), false); // the rise between two printed totals isn't printed itself
  const folder = 'blind_2026-12-24', file = 'attack_gaps.csv', data = { [file]: createHash('sha256').update(readFileSync(`${FIGHTS}/${file}`)).digest('hex').slice(0, 12) }, ok = { kind: 'first attack', folders: [folder], right: 59, of: 59, data }, was = SOURCES.checked.slice();
  const now = (c, kind = 'first attack', f = folder) => { SOURCES.checked.splice(0, 99, ...[c].flat()); try { return counts(kind, false, f); } finally { SOURCES.checked.splice(0, 99, ...was); } };
  assert.equal(now([]), false); assert.equal(now(ok), true); assert.equal(now(ok, 'time between attacks'), false); assert.equal(now(ok, 'first attack', 'blind_2026-12-23'), false); // no other kind, no other recording
  assert.equal(now({ ...ok, right: 58 }), false); assert.equal(now({ ...ok, right: 20, of: 20 }), false); assert.equal(now({ ...ok, data: { [file]: 'read again' } }), false); assert.equal(now({ ...ok, data: {} }), false);
  for (const x of ['first cast', 'time between casts', 'time of death', 'order of deaths', 'target at 2.5s', 'lives or dies', 'winner']) assert.equal(now(kinds.map(kind => ({ ...ok, kind })), x), false, x); // a mixed kind stays out however much agrim checks: an AI's corrections are in it
});
test('a check of a script has to name the files its measurement comes from, and no others', () => {
  const folder = 'blind_2026-12-23b', script = kinds.filter(k => SOURCES.measurements[k].older === 'script'), hash = f => createHash('sha256').update(readFileSync(`${FIGHTS}/${f}`)).digest('hex').slice(0, 12), was = SOURCES.checked.slice();
  const now = (kind, files, folders = [folder]) => { SOURCES.checked.splice(0, 99, { kind, folders, right: 59, of: 59, data: Object.fromEntries(files.map(f => [f, hash(f)])) }); try { return counts(kind, false, folder); } finally { SOURCES.checked.splice(0, 99, ...was); } };
  for (const k of script) {
    const own = filesOf(k, [folder]); assert.ok(own.length, k); assert.equal(now(k, own), true, k); assert.equal(now(k, ['cast_gaps.csv']), false, k); assert.equal(now(k, [...own, 'cast_gaps.csv']), false, k); // cast_gaps.csv is Codex's own example: it was accepted for every kind
    if (own.length > 1) assert.equal(now(k, own.slice(1)), false, k);
  }
  for (const k of kinds) assert.equal(!!SOURCES.measurements[k].from, script.includes(k), k);
  assert.equal(now('first step', filesOf('first step', [folder]), [folder, 'blind_2026-12-24']), false); // two recordings, one of them without its file
});
test('each kind really comes from the files that sources.json names for it', () => {
  const folder = 'blind_2026-12-23b', has = { 'attack_gaps.csv': 'gaps', [`${folder}/routes_first_5s.csv`]: 'places', panels: 'hits' }, filled = (jobs, k) => jobs.filter(j => j.folder === folder && Object.keys(j.real[k]).length).length, all = readRecordings();
  for (const [file, kind] of [['attack_gaps.csv', 'first attack'], [`${folder}/routes_first_5s.csv`, 'first step'], ['panels', 'hit size']]) {
    const own = filesOf(kind, [folder]).map(f => `${FIGHTS}/${f}`), without = readRecordings(f => { const t = readFileSync(f, 'utf8'); return own.some(o => f.replaceAll('\\', '/').endsWith(o.replaceAll('\\', '/').split('/vod-fights/').at(-1))) ? t.split('\n')[0] : t; });
    for (const k of Object.values(has)) assert.equal(filled(without, k), k === has[file] ? 0 : filled(all, k), `${kind}: ${k}`); assert.ok(filled(all, has[file]), kind);
  }
  assert.ok(Object.keys(PANELS).includes(folder));
});
test('exact ties are shown apart from the targets that a rule can decide', () => {
  const jobs = [{ folder: 'a', round: '2-1' }], row = (key, ok) => ({ kind: 'first target, judged by agrim', key, ok }), side = [[row('A11 X attacks E11 first', 1), row('A12 Y attacks E11 first', 0), { ...row('A12 Y', 1), kind: 'first step' }]];
  assert.equal(withoutTies([side], jobs, ['Now'], new Set(['a 2-1 A12'])), 'First targets without exact ties, which no known rule decides: Now 1 of 1. The exact ties: Now 0 of 1.');
  assert.deepEqual([...exactTies()].filter(x => judged().some(j => !j.part && x === `${{ 15: 'blind_2026-12-26', 16: 'blind_2026-12-26b' }[j.game]} ${j.round} ${j.hex}`)).length, 3);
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
    assert.ok(Array.isArray(r.readings) && r.readings.every(s => evidence.sources[s]), `${k}: readings`); assert.ok(r.readings.length || r.rests_on === 'none', `${k} says somebody read it, and not where`);
  }
  assert.equal(read('../RULES.md'), render(), 'run node tools/rules_table.mjs');
});
test('every source says who made it and whether it was checked, and stands on something that exists', () => {
  for (const [k, s] of Object.entries(evidence.sources)) { assert.ok(s.what && (SOURCE[s.by] || s.by === 'mixed') && (s.checked === false || s.checked.length > 10), k); for (const x of s.on ?? []) assert.ok(evidence.sources[x] || rules[x], `${k}: ${x}`); }
});
test('no proven rule has lapsed, and none is called proven without a check', () => {
  const v = verdicts(evidence.rules); assert.deepEqual(Object.entries(v).filter(([, x]) => x.lapsed).map(([k, x]) => `${k}: ${x.missing.join(', ')}`), [], 'read the rule again, then node tools/evidence.mjs --confirm RULE');
  for (const k in v) if (!v[k].missing.length) assert.ok(CHECKS[k], k);
});
/** A rule with every question answered, to see what each answer does. Riot's sentence on Assassins, as if the sim added nothing to it. */
const K = 'assassin_reduction', whole = (() => { const { adds, ...r } = evidence.rules[K]; return { ...r, verified: { ...r.verified, fingerprint: fingerprint(K, r, { value: engineRules()[K] }) } }; })();
test('a proven rule lapses when any one step under it stops being sure', () => {
  const of = (o = {}, x = {}, more = {}) => verdicts({ ...evidence.rules, [K]: { ...whole, ...o }, ...more }, x)[K]; assert.deepEqual(of(), { missing: [], lapsed: false });
  const off = of({}, { R: { ...engineRules(), [K]: 0.1 } }); assert.ok(off.lapsed && off.missing.some(m => m.startsWith('the check fails')) && off.missing.includes('its code changed'));
  assert.deepEqual(of({}, { code: ref => codeOf(ref) + 'x' }).missing, ['its code changed']);
  assert.deepEqual(of({ verified: { ...whole.verified, cases: { agrim: 'something else' } } }).missing, ['its cases changed']);
  for (const [o, missing] of [[{ assumes: ['tick_rate'] }, 'assumptions'], [{ independent: 'held out' }, 'independence'], [{ settles: false }, 'settles'], [{ precision: { error: 0.03, needs: 0.03, unit: 's' } }, 'precision'],
    [{ adds: 'something of ours' }, 'adds'], [{ exceptions: 'one miss' }, 'exceptions'], [{ readings: ['old_patch_notes'] }, 'unchecked'], [{ readings: [] }, 'unchecked'], [{ readings: ['boards'] }, 'unchecked']]) assert.deepEqual(of(o), { missing: [missing], lapsed: true }); // the last: nobody has checked stars and items. agrim trusts the starting hexes, so agrim's targets no longer fail here
  assert.ok(of({ rests_on: 'script' }).missing.includes('reading')); assert.ok(of({ rests_on: 'agrim' }).missing.includes('independence')); // what agrim remembers is a lead, what agrim judged on new games is proof
  const { game_text: g, ...rest } = evidence.sources; assert.ok(of({}, { sources: { ...rest, game_text: { ...g, on: ['tick_rate'] } } }).missing.includes('assumptions')); // a guess under a source
});
test('what falls with a rule or a reading is found however far up it is', () => {
  const l = builtOn('mana_per_attack', evidence.rules); for (const x of ['mana_bars', 'fighter_attack_speed_by_stage', 'cast_resets_attack']) assert.ok(l.includes(x), x); assert.ok(!evidence.rules.cast_resets_attack.readings.includes('mana_bars'));
  assert.ok(restsOn('targeting', evidence.rules).has('boards')); assert.ok(!l.includes('mana_per_attack')); assert.deepEqual(builtOn('overtime_length', evidence.rules), []);
});
test('nobody has changed a rule, its readings or its code without reading it again', () => {
  assert.deepEqual(codeToReread(evidence.rules), [], "general code that no rule's trace holds: read it, decide which rules it touches, then node tools/evidence.mjs --reread code");
  assert.deepEqual(Object.entries(toReread(evidence.rules)).map(([k, x]) => `${k} (${x.changed.join(', ')}), under ${x.above.join(', ') || 'nothing'}`), [], 'read these again, and what is built on them, then node tools/evidence.mjs --reread RULE...');
});
test('a change to an entry, a value, a file or the code is noticed, for proven and unproven rules alike', () => {
  const E = evidence.rules, was = traces(E), of = (o, r = E) => toReread(r, was, o), src = f => read(`../${f}`);
  for (const k in E) assert.ok(usesOf(k).length, `no code uses ${k}`);
  assert.deepEqual(of({ values: { ...rules, tick_rate: { value: 60 } } }), { tick_rate: { changed: ['sim'], above: [] } });
  const walk = of({}, { ...E, path_direction_order: { ...E.path_direction_order, cases: 'other' } }); assert.deepEqual(Object.keys(walk), ['path_direction_order']); assert.ok(walk.path_direction_order.above.includes('first_target_before_moving'));
  const code = of({ source: f => src(f).replace('shotSpeed ? {', 'shotSpeed ? { odd: 1,') }); assert.ok(code.mana_per_attack.changed.includes('sim') && !code.targeting);
  const file = of({ file: f => f.endsWith('attack_gaps.csv') ? 'read again' : readFileSync(fileURLToPath(new URL(`../../${f}`, import.meta.url))) }); assert.deepEqual(file.fighter_attack_speed_by_stage.changed, ['readings']); assert.ok(!file.mana_per_attack);
});
test('a change to what a rule really does is noticed where its name does not appear, and no general code changes unseen', () => {
  const E = evidence.rules, was = traces(E), code = unfollowed(E), src = f => read(`../${f}`), edit = (file, a, b) => { assert.ok(src(file).includes(a), a); const source = f => f === file ? src(f).replace(a, () => b) : src(f); return [Object.keys(toReread(E, was, { source })), codeToReread(E, code, source)]; };
  const above = builtOn('targeting', E).filter(k => E[k]); assert.ok(above.length >= 16);
  for (const [a, b] of [['const health = c => c.e.hp;', 'const health = c => -c.e.hp;'], ['const PRIORITY = { Tank: 0', 'const PRIORITY = { Tank: 3']]) assert.ok(edit('src/targeting.js', a, b)[0].includes('targeting'), a); // the first is Codex's own example
  assert.deepEqual(edit('src/engine.js', 'if (s < Infinity) c.push({ e, steps: s });', 'if (s < 9) c.push({ e, steps: s });'), [['targeting'], []]); // the engine calls the rule this.pick
  assert.deepEqual(edit('src/engine.js', 'if (D[h] >= 0 && D[h] < best) best = D[h]; return best;', 'if (D[h] >= 0 && D[h] < best) best = D[h]; return best + 1;'), [[], ['src/engine.js#stepsTo']]); // code of no rule
  assert.deepEqual(edit('src/hex.js', 'export const COLS = 7', 'export const COLS = 8')[1], ['src/hex.js']); assert.deepEqual(edit('src/engine.js', '  chooseTarget(u, trial = false) {', '  // why\n  chooseTarget(u, trial = false) {'), [[], []]);
});
test("Riot's sentences are word for word in the game's text", () => {
  const f = readFileSync(fileURLToPath(new URL('../../game-data/snapshots/metatft/19.2.0.6144448_2026-12-15_4cadea27.json', import.meta.url)), 'utf8'), text = JSON.parse(f), l = evidence.foundation.filter(x => x.source === 'game_text'); assert.ok(l.length >= 7);
  for (const x of l) for (const [at, words] of Object.entries(x.text)) assert.ok((at === 'items' ? text.items.map(i => i.desc) : [text.roleData[at].desc]).some(d => d?.includes(words)), `${at}: ${words}`);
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
  const v = verdicts(evidence.rules); for (const f of evidence.foundation) { assert.ok(f.patch && f.link && f.riot && f.sim && f.ours && evidence.sources[f.source] && f.rules.every(k => rules[k]), f.patch); if (f.ours !== 'Nothing') for (const k of f.rules) assert.ok(v[k].missing.length, k); }
  RIOT_CHECKS.role_order(engineRules()); assert.throws(() => { for (let i = 0; i < 9; i++) RIOT_CHECKS.role_order({ ...engineRules(), targeting: 'steps_then_distance' }); });
});
test("the targeting rule stays open as long as another rule allows all of agrim's targets too", () => {
  const s = score(openings({ 15: 'blind_2026-12-26', 16: 'blind_2026-12-26b' }), judged()); assert.ok(s.cases >= 15); if (Object.keys(RIVALS).some(k => s[k] >= s.sim)) assert.equal(evidence.rules.targeting.settles, false);
});
test('the list of what changed names no winner and no survivor', () => {
  const row = (kind, ok) => ({ level: kind === 'winner' || kind === 'lives or dies' ? 5 : 4, kind, what: kind, key: kind, t: 99, ok, off: null, still: false }), side = ok => [['winner', 'lives or dies', 'damage total'].map(k => row(k, ok))];
  assert.equal(compare(side(0), side(1), 'winner')[0].length, 1); assert.deepEqual(changes([side(0), side(1)], () => 'x'), ['better: x damage total, right in 0% of runs, now 100%']);
});
test('the chosen targets are scored against the rules, without Sona and without the main score', () => {
  const run = Fight.prototype.run; Fight.prototype.run = () => assert.fail('a fight was run'); let all; try { all = openings(); } finally { Fight.prototype.run = run; } // no rule of the sim may have a say in this test (agrim, December 29, 2026)
  const s = score(all, judged()); assert.equal(s.cases, 169); assert.equal(s.sim, 169); assert.equal(s['the same, without Assassins last'], 167);
  const rule = 'straight line only, Tanks up to half a hex further', other = CHANGED.map(([, how]) => score(openings(undefined, how), judged())); assert.deepEqual(other.map(o => [o.cases, o[rule]]), [[160, 160], [164, 163], [169, 169], [169, 169]]); assert.equal(s['fewest hexes, then Tanks up to half a hex further'], 169); assert.ok(!all.some(o => o.unit === 'Sona')); assert.ok(judged().every(j => j.target));
  assert.equal(RIVALS['fewest hexes, then Tanks up to half a hex further']([{ hex: 'a', role: 'Fighter', hexes: 4, line: 3.46 }, { hex: 'b', role: 'Tank', hexes: 4, line: 3.85 }])[0].hex, 'b');
  assert.equal(RIVALS['fewest hexes, then Tanks up to half a hex further']([{ hex: 'a', role: 'Fighter', hexes: 4, line: 3.46 }, { hex: 'b', role: 'Tank', hexes: 4, line: 4 }])[0].hex, 'a');
  assert.equal(readHexGames(FIGHTS).reduce((n, j) => n + Object.keys(j.real.judged).length, 0), 26);
});
