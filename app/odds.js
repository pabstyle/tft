// The Roll odds tab. The maths is in odds-math.js; build.mjs puts DATA and rollOdds in front of this.
const $ = i => document.getElementById(i), pct = x => x > 0 && x < .001 ? '<0.1%' : x < 1 && x > .999 ? '>99.9%' : (x * 100).toFixed(x > .9995 ? 0 : 1) + '%';
const nums = {gold: 'gold', owned: 'owned', taken: 'taken', tier: 'tierTaken', keep: 'keepGold', free: 'freeRolls'};
const checks = {just: 'justUnlocked', faded: 'faded', four: 'four'};
const byId = Object.fromEntries(DATA.champions.map(c => [c.id, c]));
let s = {id: DATA.champions.find(c => c.name === 'Jhin')?.id || DATA.champions[0].id, level: 8, gold: 50, want: 3, owned: 1, taken: 2, tierTaken: 20, keepGold: 0, freeRolls: 0, justUnlocked: false, faded: false, four: false, unlocks: {}};
const KEY = 'tft-roll-odds';
const ok = v => v && byId[v.id] && DATA.odds[v.level] && [1, 3, 9].includes(v.want);
const same = (a, b) => Math.min(a, 5) === Math.min(b, 5);

$('champ').innerHTML = [1, 2, 3, 4, 5, 7].map(c => `<optgroup label="${c}-cost">` + DATA.champions.filter(x => x.cost === c).sort((a, b) => a.name.localeCompare(b.name)).map(x => `<option value="${x.id}">${x.name}</option>`).join('') + '</optgroup>').join('');
$('level').innerHTML = Object.keys(DATA.odds).map(l => `<option>${l}</option>`).join('');

function fill() {
  $('champ').value = s.id; $('level').value = s.level; $('goldr').value = s.gold;
  for (const k in nums) $(k).value = s[nums[k]];
  for (const k in checks) $(k).checked = s[checks[k]];
}
function rivals() { const u = byId[s.id]; return DATA.champions.filter(c => c.unlockable && c !== u && same(c.cost, u.cost)); }
function problem(u) {
  for (const k in nums) if (!Number.isInteger(s[nums[k]]) || s[nums[k]] < 0) return 'Use whole numbers, 0 or more.';
  if (s.gold > 300) return 'Gold goes up to 300 here.';
  if (s.freeRolls > 60) return 'Free rerolls go up to 60 here.';
  if (s.owned + s.taken > u.pool) return `${u.name} only has ${u.pool} copies in the pool.`;
  const n = DATA.champions.filter(c => c !== u && same(c.cost, u.cost) && (!c.unlockable || s.unlocks[c.id])).reduce((a, c) => a + c.pool, 0);
  if (s.tierTaken > n) return `Only ${n} other copies of that cost are in your pool.`;
}
const bars = (el, rows) => { $(el).innerHTML = rows.map(r => `<div class="lvl${r.on ? ' on' : ''}"><span>${r.name}</span><i style="width:${r.v * 100}%"></i><span>${pct(r.v)}</span></div>`).join(''); };
let last;
function draw() {
  const u = byId[s.id], bad = problem(u), cost = Math.min(u.cost, 5) + '-cost';
  document.querySelectorAll('#stars button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === s.want));
  $('lockopts').hidden = !u.unlockable;
  $('four').parentElement.hidden = !(u.cost >= 4 && s.want === 9);
  $('faded').parentElement.hidden = s.owned > 0;
  $('tierlab').textContent = `Other ${cost}s taken`;
  $('poolhead').textContent = `Other ${cost}s you've unlocked`;
  $('poolsec').hidden = !rivals().length;
  $('chips').innerHTML = rivals().map(c => { const v = s.unlocks[c.id]; return `<button data-id="${c.id}" data-s="${v || ''}" aria-label="${c.name}: ${v === 'open' ? 'unlocked' : v ? 'unlocked, never bought' : 'locked'}">${c.name}${v === 'faded' ? ' (20%)' : ''}</button>`; }).join('');
  $('error').hidden = !bad; $('error').textContent = bad || '';
  if (bad) { $('big').textContent = '–'; $('most').textContent = 'Check the inputs.'; return; }
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  const input = {...s, justUnlocked: u.unlockable && s.justUnlocked, faded: u.unlockable && s.faded};
  const r = last = rollOdds(DATA, input), star = {1: 1, 3: 2, 9: 3}[s.want];
  const ceiling = u.unlockable && u.cost >= 4 && s.want === 9 && !s.four;
  $('goal').textContent = `${star}-star ${u.name} at level ${s.level} with ${s.gold} gold`;
  $('big').textContent = pct(r.chance);
  $('most').textContent = s.owned >= s.want ? 'You already have it.' : ceiling ? 'At most. The real chance is lower.' : r.odds === 0 ? `No ${cost}s at level ${s.level}.` : s.want > s.owned + r.left ? 'Not enough copies left in the pool.' : `${s.want - s.owned} more to find, ${r.left} left in the pool`;
  const gold = t => { const g = r.goldFor(t); return g === null ? 'Over 300' : g + (s.keepGold || 0); };
  $('pershop').textContent = pct(r.perShop); $('g50').textContent = gold(.5); $('g90').textContent = gold(.9);
  bars('levels', Object.keys(DATA.odds).filter(l => DATA.odds[l][Math.min(u.cost, 5) - 1] > 0).map(l => ({name: 'Level ' + l, v: rollOdds(DATA, {...input, level: +l}).chance, on: +l === s.level})));
  bars('final', r.final.map((v, i) => ({name: i + (i === 1 ? ' copy' : ' copies'), v, on: i === s.want})).filter((x, i) => i >= Math.min(s.owned, s.want)));
  const notes = [`Numbers are for patch ${DATA.patch}. You buy every copy you see and stop when you hit, or when you can't afford a roll plus a copy.`,
    'Champions bought by other players while you roll aren\'t counted, and neither are duplicators.',
    `"Other ${cost}s taken" means copies held by anyone, you included. Leave out champions you haven't unlocked, since they aren't in your pool.`,
    'A new round\'s free shop counts as a free reroll.'];
  if (u.unlock) notes.unshift(`${u.name} has to be unlocked: ${u.unlock}`);
  if (ceiling) notes.unshift('Once you hold 3 copies, Riot cuts the odds of an unlockable 4- or 5-cost until 4 players have it unlocked. Riot hasn\'t said by how much, so this number is a ceiling.');
  if (u.cost === 7) notes.unshift('7-costs are assumed to share the 5-cost odds. Riot only says they count as Legendary, so treat this as an estimate.');
  $('oddsNotes').innerHTML = notes.map(n => `<li>${n}</li>`).join('');
  chart();
}
function chart() {
  if (!last) return;
  const w = $('curve').clientWidth, h = 280, L = 44, R = 14, T = 26, B = 30;
  if (!w) return;
  const need = last.goldFor(.9), max = Math.min(300, Math.max(60, Math.ceil(Math.max(last.budget * 1.3, need === null ? 200 : need * 1.1) / 20) * 20));
  const x = g => L + g / max * (w - L - R), y = p => T + (1 - p) * (h - T - B), step = max > 160 ? 50 : max > 80 ? 25 : 20;
  let o = '';
  for (const p of [0, .25, .5, .75, 1]) o += `<path d="M${L} ${y(p)}H${w - R}" stroke="var(--line)"/><text x="${L - 8}" y="${y(p) + 5}" text-anchor="end">${p * 100}%</text>`;
  for (let g = 0; g <= max; g += step) o += `<text x="${x(g)}" y="${h - 8}" text-anchor="middle">${g}</text>`;
  o += `<path d="M${last.curve.slice(0, max + 1).map((p, g) => x(g).toFixed(1) + ' ' + y(p).toFixed(1)).join('L')}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  const g = Math.min(last.budget, max), p = last.curve[g], right = x(g) > w - 140;
  o += `<path d="M${x(g)} ${y(p)}V${y(0)}" stroke="var(--hot)" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${x(g)}" cy="${y(p)}" r="7" fill="var(--hot)"/><text class="now" x="${x(g) + (right ? -12 : 12)}" y="${y(p) + (right ? -12 : p > .85 ? 24 : 20)}" text-anchor="${right ? 'end' : 'start'}">${pct(p)} for ${g} gold</text>`;
  $('curve').innerHTML = o;
}
$('champ').onchange = e => { s.id = e.target.value; s.owned = s.taken = s.tierTaken = 0; s.justUnlocked = s.faded = s.four = false; fill(); draw(); };
$('level').onchange = e => { s.level = +e.target.value; draw(); };
$('goldr').oninput = e => { s.gold = +e.target.value; $('gold').value = s.gold; draw(); };
for (const k in nums) $(k).oninput = e => { s[nums[k]] = e.target.value === '' ? 0 : +e.target.value; if (k === 'gold') $('goldr').value = s.gold; draw(); };
for (const k in checks) $(k).onchange = e => { s[checks[k]] = e.target.checked; draw(); };
$('stars').onclick = e => { const w = e.target.dataset.w; if (w) { s.want = +w; draw(); } };
$('chips').onclick = e => { const id = e.target.dataset.id; if (!id) return; const v = s.unlocks[id]; if (!v) s.unlocks[id] = 'open'; else if (v === 'open') s.unlocks[id] = 'faded'; else delete s.unlocks[id]; draw(); document.querySelector(`#chips [data-id="${id}"]`)?.focus(); };
const chartSize = new ResizeObserver(chart);
function start(d) {
  let saved = d?.s; if (!ok(saved)) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (ok(saved)) s = {...s, ...saved};
  fill(); draw(); chartSize.observe($('curve'));
}
app.odds = { start, keep: () => ({ s }) };
