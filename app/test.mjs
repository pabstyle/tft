// node --test app/test.mjs   The browser side is checked by hand; this covers what a data or file change can break.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { editorPage, fights, oddsData } from './build.mjs'; import { loadFight, loadPatch, loadRules } from '../sim/src/load.js';

test('every recorded fight loads in the simulator', () => {
  for (const g of fights()) { assert.ok(g.fights.length, g.title); for (const f of g.fights) assert.doesNotThrow(() => loadFight(f.spec), `${g.title}, ${f.round}`); }
});
test('real results are picked up from both places they are kept', () => {
  const [, second, first] = fights(), of = (g, r) => g.fights.find(f => f.round === r).result;
  assert.deepEqual(of(second, '3-6'), { winner: 'a', seconds: 17.5 }); assert.deepEqual(of(first, '2-5'), { winner: 'a', seconds: 24.5 });
  assert.ok(second.fights.every(f => f.result));
});
test('the page is complete and its scripts parse', () => {
  const html = editorPage(loadPatch('19.2b'), loadRules(), JSON.parse(fs.readFileSync(new URL('../sim/fights/example.json', import.meta.url)))), ids = [...html.split('<script id="engine">')[0].matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'two elements share an id');
  for (const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new Function(m[1]));
  assert.ok(oddsData().champions.length > 50);
});
