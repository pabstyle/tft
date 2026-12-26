// node --test app/test.mjs   The browser side is checked by hand; this covers what a data or file change can break.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { build } from '../sim/src/setup.js'; import { bundle, editorPage, fights, oddsData, panels } from './build.mjs'; import { loadFight, loadPatch, loadRules } from '../sim/src/load.js'; import { version } from './version.mjs';

test('every recorded fight loads in the simulator', () => {
  for (const g of fights()) { assert.ok(g.fights.length, g.title); for (const f of g.fights) assert.doesNotThrow(() => loadFight(f.spec), `${g.title}, ${f.round}`); }
});
test('the board editor opens every recorded fight and leaves nothing out', () => { // what a click on the Recorded fights tab does. Whose board it was isn't known for two fights, and the editor takes yours
  const src = fs.readFileSync(new URL('./sim.js', import.meta.url), 'utf8'), cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return src.slice(i, j); };
  const { fromSpec, toSpec } = new Function('D', bundle() + '\nconst { N } = m_hex;' + cut('const patch = D.patch', 'const STATUS') + cut('const seat =', 'const KEY =') + 'return { fromSpec, toSpec };')({ patch: loadPatch('19.2b') });
  for (const g of fights()) for (const f of g.fights) { const spec = { arena: 'home', ...f.spec }, [x, y] = [spec, toSpec(fromSpec(spec))].map(s => { const S = build(loadFight(s), 7, true); S.run(); return [S.over, S.log.length]; }); assert.deepEqual(y, x, `${g.title}, ${f.round}`); }
});
test('recorded fights include what was read after the board was saved', () => { // sim/predictions/extras.mjs
  const of = (title, r) => fights().find(g => g.title.includes(title)).fights.find(f => f.round === r).spec, used = r => of('fourth', r).a.units.flatMap(u => (u.consumables ?? []).map(c => `${u.champion}: ${c}`));
  assert.deepEqual(used('4-5'), []); assert.deepEqual(used('4-6'), ['Jinx: Fearless Charm']); assert.equal(used('6-2').length, 5);
  assert.deepEqual(of('third', '6-2').a.options.contracts, ['Zeri', 'Vi']); assert.equal(of('third', '6-5').b.options.trueDamageSide, 'B'); assert.equal(of('fifth', '6-3').a.options.mysticalInstruments, 5);
});
test('real results are picked up from both places they are kept', () => {
  const [second, first] = fights().slice(-2), of = (g, r) => g.fights.find(f => f.round === r).result;
  assert.deepEqual(of(second, '3-6'), { winner: 'a', seconds: 17.5 }); assert.deepEqual(of(first, '2-5'), { winner: 'a', seconds: 24.5 });
  assert.ok(second.fights.every(f => f.result));
});
test('the page is complete and its scripts parse', () => {
  const html = editorPage(loadPatch('19.2b'), loadRules(), JSON.parse(fs.readFileSync(new URL('../sim/fights/example.json', import.meta.url)))), ids = [...html.split('<script id="engine">')[0].matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'two elements share an id');
  for (const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new Function(m[1]));
  assert.ok(oddsData().champions.length > 50);
});
test('the packed engine plays every recorded fight like the real one', () => { // the page's copy of the engine, not the files it is made from
  const packed = new Function(bundle() + '\nreturn m_setup;')();
  for (const f of fights().flatMap(g => g.fights)) { const [x, y] = [packed.build, build].map(b => { const S = b(loadFight(f.spec), 7, true); S.run(); return [S.over, S.log.length]; }); assert.deepEqual(x, y, f.round); }
});
test('the page says which version it is', () => {
  const v = version(), html = editorPage(loadPatch('19.2b'), loadRules(), JSON.parse(fs.readFileSync(new URL('../sim/fights/example.json', import.meta.url))));
  if (v.commit) { assert.match(v.name, /^(v\d+|[0-9a-f]{7,})\+?$/); assert.ok(v.changes.length); } else assert.equal(v.name, 'unknown version'); // no git, as in a downloaded zip
  assert.ok(html.includes(`const VERSION = {"name":"${v.name}"`));
});
test('the replay shows every bit of damage, auto attacks apart from the rest', () => {
  const src = fs.readFileSync(new URL('./sim.js', import.meta.url), 'utf8'), makeLabels = new Function(src.slice(src.indexOf('const LABEL_TIME'), src.indexOf('const relabel')) + 'return makeLabels;')();
  const S = build(loadFight(fights()[0].fights.find(f => f.round === '3-6').spec), 3, true); S.run();
  const labels = makeLabels(S.log), total = (l, on) => Math.round(l.filter(on).reduce((n, e) => n + e.amt, 0));
  assert.equal(total(labels, l => l.lane === 'attack'), total(S.log, e => e.type === 'damage' && e.kind === 'attack'));
  assert.equal(total(labels, l => l.lane === 'ability'), total(S.log, e => e.type === 'damage' && e.kind !== 'attack'));
  const big = makeLabels(S.log, 60).filter(l => l.lane !== 'cast'); assert.ok(big.length && big.every(l => l.amt >= 60)); // the small numbers switched off
});
test('real panel numbers are read from tables and from sentences', () => {
  const real = r => fights().find(g => g.title.includes('third')).fights.find(f => f.round === r).real;
  assert.deepEqual(real('3-6').a.Sett, { damage: '3075', blocked: '4639', healing: '2957' }); assert.equal(real('3-6').a['Infernal Idol'].blocked, '986'); assert.equal(real('3-6').b.Syndra.healing, '0');
  const second = fights().find(g => g.title.includes('second')).fights.find(f => f.round === '3-6').real; assert.equal(second.a.Illaoi.blocked, '1353'); assert.equal(second.b.Yorick.healing, '925');
  const p = panels('## 5-1, a wins, 20s\n\n| Unit | Dies | Casts | Damage | Blocked | Shields and healing |\n|---|---|---|---|---|---|\n| a Sett | 3.0 | - | 10 | ≤20 |  |\n| b Zoe | 3.0 | - | 1 |  |  |\n| b Zoe 2 | 3.0 | - | 2 |  |  |\n')['5-1'];
  assert.deepEqual(p.a, { Sett: { damage: '10', blocked: '≤20' } }); assert.equal(p.b.Zoe, undefined, 'two of one champion can\'t be told apart');
});
test('every real panel number belongs to a unit on its board', () => {
  for (const g of fights()) for (const f of g.fights) if (f.real) { const P = loadFight(f.spec), names = build(P, 1).units.map(u => 'ab'[u.team] + u.name); for (const t of ['a', 'b']) for (const n of Object.keys(f.real[t])) if (!/^Ionic Spark|Pentakill Ghoul|flame| 2$|^Infernal Idol/.test(n)) assert.ok(names.includes(t + n), `${g.title}, ${f.round}: ${t} ${n}`); }
});

test('a round with an item added mid-fight is labelled', () => assert.deepEqual(fights().flatMap(g => g.fights.filter(f => f.lateItem).map(f => `${g.title}, ${f.round}`)), ['December 23, second recording, 5-1']));
