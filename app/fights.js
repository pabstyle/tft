// The Recorded fights tab. build.mjs puts FIGHTS in front of this: [{ title, fights: [{ round, a, b, result, lateItem, spec }] }].
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const crew = (team, name) => { const d = el('div', 'crew'); d.append(el('span', 'name', name), ...team.units.map(u => { const i = app.sim.icon('champions', app.sim.champOf(u.champion)); i.title = `${u.champion}, ${u.star} star`; return i; })); return d; };
/** Who won, in words, or nothing if the result isn't in yet. */
const outcome = f => f.result && `${f.result.winner === 'a' ? f.a : f.b} won`;
function row(f) {
  const li = el('li'), b = el('button'), res = el('div', 'res'), won = outcome(f); b.type = 'button';
  if (won) res.append(el('b', '', won), el('span', '', `${f.result.seconds} seconds`)); else res.append(el('span', '', 'No result yet'));
  if (f.lateItem) res.append(el('div', 'soft', 'Item added mid-fight, not scored'));
  b.append(el('span', 'round', f.round), crew(f.spec.a, f.a), crew(f.spec.b, f.b), res);
  b.onclick = () => { const problem = app.sim.open(f.spec, `Round ${f.round} loaded. ${won ? `In the real fight, ${won === 'You won' ? 'you won' : won} after ${f.result.seconds} seconds.` : 'The real result isn\'t in yet.'}${f.lateItem ? ` ${f.lateItem} was added during the real fight. The sim has it from the start, so this round isn't scored.` : ''} Undo brings your last board back.`); $msg.textContent = problem ?? ''; if (!problem) location.hash = 'sim'; };
  li.append(b); return li;
}
app.recorded = FIGHTS; // the simulator looks up the real numbers of a board here
const $msg = document.getElementById('fightMsg');
document.getElementById('fightList').replaceChildren(...FIGHTS.flatMap(g => { const ul = el('ul'); ul.append(...g.fights.map(row)); return [el('h2', '', g.title), el('p', 'soft', `${g.fights.length} fights`), ul]; }));
