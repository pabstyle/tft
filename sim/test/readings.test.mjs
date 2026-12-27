// The numbers in vod-fights/<folder>/readings.json, read again from Codex's findings by other code than wrote them.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const ROOT = fileURLToPath(new URL('../..', import.meta.url)), FOLDER = { 15: 'blind_2026-12-26', 16: 'blind_2026-12-26b' }, HEX = /[AE][1-4][1-7]/g, hexes = s => s.match(HEX), numbers = s => (s.match(/\d+\.\d+/g) ?? []).map(Number), mean = l => l.reduce((a, x) => a + x, 0) / l.length;
const json = Object.fromEntries(Object.entries(FOLDER).map(([g, f]) => [g, JSON.parse(readFileSync(`${ROOT}/vod-fights/${f}/readings.json`))]));
const near = (a, b, what) => assert.ok(a != null && Math.abs(a - b) < 0.011, `${what}: ${a}, in the finding ${b}`);
/** Every row of the finding's tables, with the game and round it is under and its column names. */
function* rows(finding) {
  let game, round, head;
  for (const line of readFileSync(`${ROOT}/research/findings/${finding}.md`, 'utf8').split('\n')) {
    const m = /^### (?:Game (\d\d) · )?(\d-\d) · /.exec(line); if (m) { [game, round, head] = [m[1] ?? '15', m[2], null]; continue; } if (line.startsWith('#')) { round = null; continue; } if (!round) continue;
    if (!line.startsWith('|')) { head = null; yield { game, round, text: line }; continue; } const cells = line.replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim());
    if (!head) head = cells; else if (!cells[0].startsWith('---')) yield { game, round, cells: Object.fromEntries(head.map((h, i) => [h, cells[i]])), first: cells[0] };
  }
}
test('the openings in readings.json are the ones in finding 0017', () => {
  let n = 0, steps = 0;
  for (const { game, round, cells, first, text } of rows('0017-openings-of-two-new-games')) {
    const units = json[game][round]?.units;
    if (cells?.Unit) {
      const s = hexes(first).at(-1), u = units[s], what = `${game} ${round} ${first}`, home = cells.Positions.startsWith('Home'), at = cells.Positions.split(' / '), hit = Number(cells['Hit (s)']); n++;
      assert.equal(u.unit, first.slice(0, -4), what); assert.deepEqual(u.target ?? [], hexes(cells['First target']) ?? [], what); assert.equal(u.sure, cells.Confidence, what); assert.equal(u.hits ?? NaN, hit, what);
      ['0.4', '1', '2.5', '4.5'].forEach((t, i) => assert.deepEqual(u.places?.[t] ?? null, home ? [s] : /^dead/i.test(at[i]) ? 'dead' : hexes(at[i]), `${what} at ${t}s`));
      const route = cells['First frame and route (s)']; if (route != null) assert.equal(u.step, /^walk \+\d+ → (\S+)/.exec(route)?.[1], what);
    } else if (cells?.Walker) { steps++; assert.equal(units[hexes(first)[0]].step, hexes(cells['Closest approaches (s)'])[0], `${round} ${first}`); // 4-5 of game 15
    } else if (game === '15' && ['4-1', '4-2', '4-3', '4-6'].includes(round) && / walks /.test(text)) { // the first fights read have their routes in the text
      const name = /^(?:- )?([\w']+)/.exec(text)[1], own = Object.entries(units).filter(([s, u]) => u.unit === name && u.step), way = hexes(text).filter(h => h !== own[0]?.[0]); steps++; assert.equal(own.length, 1, `${round} ${text}`); assert.equal(own[0][1].step, way[0], text);
    }
  }
  assert.equal(n, 594); assert.equal(steps, 12);
});
test('the results in readings.json are the ones in finding 0021', () => {
  let n = 0;
  for (const { game, round, cells, first } of rows('0021-results-of-two-new-games')) {
    if (!cells?.Exit) continue; const s = hexes(first)[0], { units, length } = json[game][round], u = units[s], what = `${game} ${round} ${first}`, casts = cells['Mana (s)'].match(/\d+\.\d+(–\d+\.\d+)?/g) ?? [], health = cells['Health %'].split(' '), places = cells['Hex 7 · 10'].split('·'), damage = cells.D.split(',').map(Number); n++;
    if (/^up/.test(cells.Exit)) assert.equal(u.lives, true, what); else if (/^end/.test(cells.Exit)) near(u.dies, length, `${what} at the end`); else if (/^\d/.test(cells.Exit)) near(u.dies, mean(numbers(cells.Exit)), what); else assert.ok(u.dies == null && !u.lives, what);
    assert.equal(u.casts.length, casts.length, what); casts.forEach((c, i) => near(u.casts[i], mean(numbers(c)), `${what} cast ${i + 1}`));
    ['5', '10', '15'].forEach((t, i) => assert.equal(u.health?.[t], /^\d+s?$/.test(health[i] ?? '') ? parseInt(health[i]) : undefined, `${what} Health at ${t}s`));
    ['7', '10'].forEach((t, i) => assert.deepEqual(u.places?.[t] ?? null, /out/.test(places[i]) ? 'dead' : hexes(places[i] ?? ''), `${what} at ${t}s`));
    (damage.length === 1 ? [['end', 0]] : [['5', 0], ['10', 1], ['end', 2]]).forEach(([t, i]) => assert.equal(u.damage?.[t], Number.isFinite(damage[i]) ? damage[i] : undefined, `${what} damage ${t}`));
  }
  assert.equal(n, 505);
});
