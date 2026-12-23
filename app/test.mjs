// node --test app/test.mjs   The browser side is checked by hand; this covers what a data or file change can break.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { build } from '../sim/src/setup.js'; import { bundle, editorPage, fights, oddsData } from './build.mjs'; import { loadFight, loadPatch, loadRules } from '../sim/src/load.js'; import { version } from './version.mjs';

test('every recorded fight loads in the simulator', () => {
  for (const g of fights()) { assert.ok(g.fights.length, g.title); for (const f of g.fights) assert.doesNotThrow(() => loadFight(f.spec), `${g.title}, ${f.round}`); }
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
