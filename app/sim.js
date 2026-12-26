// The Simulator tab: a board editor that hands over to a replay. The engine is already loaded as m_* scopes.
const view = document.getElementById('viewSim'), away = () => view.hidden; // keys and pastes meant for another tab are left alone
const { X, Y, N, NEIGHBOURS } = m_hex, $ = i => document.getElementById(i), el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const cv = $('c'), g = cv.getContext('2d'), COL = ['#86ccff', '#ff9b7d'], RH = Math.sqrt(3) / 2, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const patch = D.patch, champs = new Map(patch.champions.map(c => [c.name, c]));
/** Finds a champion or item by name or id. Capitals and punctuation don't matter, as in the engine (setup.js), so any fight file that runs there opens here. */
const finder = list => { const plain = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, ''), by = new Map(list.map(x => [plain(x.name), x])); return n => by.get(plain(n)) ?? list.find(x => x.id === n); };
const champOf = finder(patch.champions), itemOf = finder(patch.items);
const STATUS = { built: 'Fully built', partial: 'Partly built', simple: 'Simple version of its ability', attacks: 'Only attacks for now' };

// ---- icons ---------------------------------------------------------------------------------------
const sheets = {}; for (const k of ['champions', 'items']) { const im = new Image(); im.onload = () => draw(); im.src = ICONS[k].src; sheets[k] = im; ICONS[k].at = new Map(ICONS[k].ids.map((id, i) => [id, i])); }
{ const st = el('style'); st.textContent = `.k-champions{background-image:url(${ICONS.champions.src});background-size:${ICONS.champions.cols * 100}% auto}.k-items{background-image:url(${ICONS.items.src});background-size:${ICONS.items.cols * 100}% auto}`; document.head.append(st); }
function icon(kind, x) {
  const s = ICONS[kind], i = s.at.get(x.id), e = el('span', 'ic' + (kind === 'champions' ? ` c c${x.cost}` : '')); e.setAttribute('aria-hidden', 'true');
  if (i === undefined) e.textContent = x.name.slice(0, 2); else { e.classList.add('k-' + kind); e.style.backgroundPosition = `${100 * (i % s.cols) / (s.cols - 1)}% ${100 * Math.floor(i / s.cols) / Math.max(1, s.rows - 1)}%`; }
  return e;
}
function stamp(kind, x, px, py, size) { const s = ICONS[kind], i = s.at.get(x.id), im = sheets[kind]; if (i === undefined || !im.complete || !im.naturalWidth) return false; g.drawImage(im, i % s.cols * s.size, Math.floor(i / s.cols) * s.size, s.size, s.size, px, py, size, size); return true; }

// ---- the board being edited ----------------------------------------------------------------------
// board = { name, stage, arena ('home' or 'visitor': whether team A plays on its own board), a: { level, options }, b: { ... }, units: [{ champion, star, items, hex }] }
const seat = h => { const t = h < N / 2 ? 0 : 1, k = t ? N - 1 - h : h; return { t, row: 4 - Math.floor(k / 7), col: k % 7 + 1 }; };
const BANDS = patch.traits.filter(t => t.type === 'band').map(t => t.name).sort();
const AUGS = [...(patch.augments ?? []).map(a => a.name), ...Object.values(m_setup.HERO_NAMES)].sort(); // the augments the sim knows
const teamOf = u => (u.hex < N / 2 ? 0 : 1);
function toSpec(b = board) {
  const o = { ...(b.name ? { name: b.name } : {}), patch: patch.patch, stage: b.stage, arena: b.arena };
  for (const [i, k] of ['a', 'b'].entries()) o[k] = { ...(b[k].level ? { level: b[k].level } : {}), ...(b[k].augments?.length ? { augments: b[k].augments } : {}), ...(Object.keys(b[k].options).length ? { options: b[k].options } : {}), ...(b[k].others?.length ? { others: b[k].others } : {}), units: b.units.filter(u => teamOf(u) === i).map(u => { const s = seat(u.hex); return { champion: u.champion, star: u.star, ...(u.consumables?.length ? { consumables: u.consumables } : {}), row: s.row, col: s.col, items: u.items }; }) };
  return o;
}
function fromSpec(s) {
  const b = { name: typeof s.name === 'string' ? s.name.slice(0, 60) : '', stage: Math.min(7, Math.max(1, Math.round(+s.stage) || 4)), arena: s.arena === 'visitor' ? 'visitor' : 'home', units: [] }, used = new Set();
  if (!s.a && !s.b) throw new Error('That text isn\'t a board');
  for (const [i, k] of ['a', 'b'].entries()) {
    const T = s[k] ?? {}, op = T.options ?? {}; b[k] = { level: Math.min(11, Math.max(0, Math.round(+T.level) || 0)), options: {} }; const aug = Array.isArray(T.augments) ? [...new Set(T.augments)].filter(n => AUGS.includes(n)).slice(0, 3) : []; if (aug.length) b[k].augments = aug; if (['Rising Star', 'Superstar'].includes(op.seraphineForm)) b[k].options.seraphineForm = op.seraphineForm; if (+op.bling > 0) b[k].options.bling = Math.min(9999, Math.round(+op.bling));
    if (Array.isArray(op.biases)) b[k].options.biases = op.biases.filter(n => champs.has(n)); if (+op.hypeLevel > 0) b[k].options.hypeLevel = Math.min(50, +op.hypeLevel); if (op.trueDamageSide === 'B') b[k].options.trueDamageSide = 'B';
    const spot = x => x?.row >= 1 && x.row <= 4 && x.col >= 1 && x.col <= 7 ? { row: Math.round(x.row), col: Math.round(x.col) } : null; // things only a pasted board can bring
    for (const q of ['idol', 'spotlight']) if (spot(op[q])) b[k].options[q] = spot(op[q]); if (Array.isArray(op.clones)) { const l = op.clones.map(spot).filter(Boolean).slice(0, 2); if (l.length) b[k].options.clones = l; }
    const counts = (x, ok) => Object.fromEntries(Object.entries(x && typeof x === 'object' ? x : {}).filter(([n, v]) => ok(n) && +v > 0).map(([n, v]) => [n, Math.min(9999, Math.round(+v))]));
    for (const [q, ok] of [['stored', n => AUGS.includes(n)], ['stacks', n => champs.has(n)]]) { const l = counts(op[q], ok); if (Object.keys(l).length) b[k].options[q] = l; }
    if (patch.traits.some(t => t.name === op.stickTogether)) b[k].options.stickTogether = op.stickTogether; if (champs.has(op.fourcing)) b[k].options.fourcing = op.fourcing; if (Array.isArray(op.huge)) b[k].options.huge = op.huge.filter(n => champs.has(n)); if (Array.isArray(op.moreSpotlights)) { const l = op.moreSpotlights.map(spot).filter(Boolean).slice(0, 2); if (l.length) b[k].options.moreSpotlights = l; }
    if (Array.isArray(op.contracts)) b[k].options.contracts = op.contracts.filter(n => champs.has(n)); if (+op.contractKills > 0) b[k].options.contractKills = Math.min(999, Math.round(+op.contractKills)); if (op.bardHorn === false) b[k].options.bardHorn = false; if (+op.gold > 0) b[k].options.gold = Math.min(999, Math.round(+op.gold)); if (+op.hype > 0) b[k].options.hype = Math.min(9999, +op.hype); for (const q of ['mysticalInstruments', 'fanGifts']) if (+op[q] > 0) b[k].options[q] = Math.min(9999, Math.round(+op[q]));
    if (Array.isArray(T.others)) { const l = T.others.filter(x => ['Training Dummy', 'The Tower'].includes(x?.name) && spot(x)).slice(0, 4).map(x => ({ name: x.name, star: [1, 2, 3].includes(+x.star) ? +x.star : 1, ...spot(x), ...(+x.health > 0 ? { health: Math.min(99999, Math.round(+x.health)) } : {}), items: (Array.isArray(x.items) ? x.items : []).slice(0, 3).filter(n => itemOf(n)) })); if (l.length) b[k].others = l; }
    const ten = x => Math.min(10, Math.max(0, Math.round(+x) || 0));
    if (BANDS.includes(op.sonaBand)) b[k].options.sonaBand = op.sonaBand; if (op.mixer && typeof op.mixer === 'object') b[k].options.mixer = { health: ten(op.mixer.health), ad: ten(op.mixer.ad), ap: ten(op.mixer.ap) };
    if (Array.isArray(op.instruments)) { const l = op.instruments.filter(x => x?.row >= 1 && x.row <= 4 && x.col >= 1 && x.col <= 7).slice(0, 2).map(x => ({ row: Math.round(x.row), col: Math.round(x.col) })); if (l.length) b[k].options.instruments = l; }
    for (const u of T.units ?? []) {
      const c = champOf(u.champion); if (!c) throw new Error(`No champion called "${u.champion}" in patch ${patch.patch}`);
      const hex = m_hex.fromSeat(i, +u.row, +u.col); if (used.has(hex)) throw new Error(`Two units share a hex on team ${k.toUpperCase()}`); used.add(hex);
      b.units.push({ champion: c.name, star: [1, 2, 3].includes(+u.star) ? +u.star : 1, hex, items: (u.items ?? []).slice(0, 3).map(n => { const x = itemOf(n); if (!x) throw new Error(`No item called "${n}" in patch ${patch.patch}`); return x.name; }) });
      const boosts = (Array.isArray(u.consumables) ? u.consumables : []).map(itemOf).filter(x => x && m_items.BOOSTS[x.id]).map(x => x.name).slice(0, 20); if (boosts.length) b.units.at(-1).consumables = boosts; // charms and stat boosters used on it in earlier rounds
    }
  }
  return b;
}
const KEY = 'tftsim.board.' + (D.sum ? 'replay.' : '') + (D.spec.name ?? ''), SAVED = 'tftsim.saved';
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };
const SIDE = ['Blue', 'Red']; let side = 0; // the side a clicked champion joins: the one last worked on, or picked with the switch
let clip = store.get('tftsim.team'), board = fromSpec(D.spec), past = [], future = [], sel = -1, armed = null, cursor = -1, over = -1, drag = null, mode = 'edit';
const say = t => { $('msg').textContent = t; };
/** Every change goes through here, so it can be undone and is kept if the page reloads. */
function change(fn) { const before = JSON.stringify(board); fn(board); summon(); if (JSON.stringify(board) === before) return; past.push(before); if (past.length > 200) past.shift(); future = []; saved(); }
function saved() { store.set(KEY, toSpec()); if (sel >= board.units.length) sel = -1; refresh(); }
const travel = (from, to) => { if (!from.length || mode !== 'edit') return; to.push(JSON.stringify(board)); board = JSON.parse(from.pop()); sel = -1; saved(); };
/** Puts Beach Pop's instruments and the Infernal Idol on the board while their trait is active, and takes them away when it isn't. Nothing else adds or removes them (agrim).
 *  They keep their hex. If a champion lands on it, they go to another one. */
function summon() {
  for (const t of [0, 1]) {
    const T = board['ab'[t]], units = board.units.filter(u => teamOf(u) === t).map(u => { const s = seat(u.hex); return { row: s.row, col: s.col, traits: unitTraits(u) }; });
    const s = m_setup.traitSummons(units, Object.fromEntries(traitsOf(t).map(x => [x.t.name, x.tier])), T.options, [...(T.others ?? []), ...(T.options.clones ?? [])]);
    if (s.instruments.length) T.options.instruments = s.instruments; else delete T.options.instruments;
    if (s.idol) T.options.idol = s.idol; else delete T.options.idol;
  }
}
const unitAt = h => board.units.findIndex(u => u.hex === h);
/** What the traits put on the board: { team, slot, name, h }. Slot is the number of an instrument, or 'idol'. */
const summons = () => [0, 1].flatMap(team => { const o = board['ab'[team]].options, at = p => m_hex.fromSeat(team, p.row, p.col); return [...(o.instruments ?? []).map((p, slot) => ({ team, slot, name: 'Instrument', h: at(p) })), ...(o.idol ? [{ team, slot: 'idol', name: 'Infernal Idol', h: at(o.idol) }] : [])]; });
const summonAt = h => summons().find(s => s.h === h) ?? null, STAYS = s => `The ${s.name === 'Instrument' ? 'instrument comes and goes with Beach Pop' : 'Infernal Idol comes and goes with Rock'}. Drag it to another hex.`;
/** The hex something summoned stands on, in a board that is being changed. */
const putSummon = (b, { team, slot }, h) => { const s = seat(h), o = b['ab'[team]].options, p = { row: s.row, col: s.col }; if (slot === 'idol') o.idol = p; else o.instruments[slot] = p; };
/** Things a pasted board brought along that aren't champions: [hex, letter, name]. */
const fixtures = () => [0, 1].flatMap(t => { const T = board['ab'[t]], at = p => m_hex.fromSeat(t, p.row, p.col); return (T.others ?? []).map(o => [at(o), o.name === 'The Tower' ? 'T' : 'D', o.name]); });
function place(name, hex) { const fx = fixtures().find(f => f[0] === hex); if (fx) return say(`The ${fx[2]} is on that hex. Pick another one.`); const i = unitAt(hex); change(b => { const u = { champion: name, star: 2, items: [], hex }; if (i >= 0) b.units[i] = u; else b.units.push(u); }); sel = unitAt(hex); say(`${name} placed on team ${'AB'[teamOf(board.units[sel])]}.`); refresh(); }
/** Clicked in the list: goes on the side being filled, front row first for melee and back row first for ranged, from the middle out. */
function add(name) {
  const rows = champOf(name).stats.range > 2 ? [4, 3, 2, 1] : [1, 2, 3, 4];
  for (const r of rows) for (const c of [4, 3, 5, 2, 6, 1, 7]) { const h = m_hex.fromSeat(side, r, c); if (unitAt(h) < 0 && !summonAt(h) && !fixtures().some(f => f[0] === h)) return place(name, h); }
  say(`The ${SIDE[side].toLowerCase()} side is full.`);
}
/** Why a champion can't take an item, or nothing if they can. */
function refuse(name, i) {
  const u = board.units[i], glove = n => /Thief's Gloves/.test(n);
  if (u.items.length >= 3) return `${u.champion} already has 3 items.`;
  if ((glove(name) && u.items.length) || u.items.some(glove)) return "Thief's Gloves takes all 3 item slots.";
}
function give(name, i) { const no = refuse(name, i); if (no) return say(no); change(b => b.units[i].items.push(name)); sel = i; say(`${name} given to ${board.units[i].champion}.`); refresh(); }
function pass(i, j, to) { if (to === i) return; const n = board.units[i].items[j], no = refuse(n, to); if (no) return say(no); change(b => { b.units[i].items.splice(j, 1); b.units[to].items.push(n); }); sel = to; say(`${n} moved to ${board.units[to].champion}.`); refresh(); }
function takeItem(i, j) { const n = board.units[i].items[j]; change(b => b.units[i].items.splice(j, 1)); say(`${n} removed from ${board.units[i].champion}.`); }
function move(i, hex) { const fx = fixtures().find(f => f[0] === hex); if (fx) return say(`The ${fx[2]} is on that hex. Pick another one.`); const j = unitAt(hex), s = summonAt(hex); if (j === i) return; change(b => { const from = b.units[i].hex; if (j >= 0) b.units[j].hex = from; b.units[i].hex = hex; if (s && seat(from).t === s.team) putSummon(b, s, from); }); }
function remove(i) { const n = board.units[i].champion; sel = -1; change(b => b.units.splice(i, 1)); say(`${n} removed. Undo brings it back.`); }
/** Move something a trait summoned. Whatever stands on the new hex swaps with it. */
function moveSummon(s, h) {
  const from = summons().find(x => x.team === s.team && x.slot === s.slot)?.h; if (from === undefined || from === h) return true;
  if (seat(h).t !== s.team) return say(`It has to stay on team ${'AB'[s.team]}'s side.`); const fx = fixtures().find(f => f[0] === h); if (fx) return say(`The ${fx[2]} is on that hex. Pick another one.`);
  const i = unitAt(h), other = summonAt(h); change(b => { if (i >= 0) b.units[i].hex = from; if (other) putSummon(b, other, from); putSummon(b, s, h); });
  say(s.slot === 'idol' ? 'Infernal Idol moved.' : 'Instrument moved. Champions who start next to it are empowered.'); return true;
}
const disarm = () => { armed = null; marks(); };
/** A tap or click on the board, never the end of a drag: place what was picked from the lists, or select a champion and step its stars. */
function press(h) {
  if (h < 0) { sel = -1; disarm(); return refresh(); }
  const i = unitAt(h), a = armed, s = summonAt(h);
  if (a?.kind === 'items') { if (i < 0) return say('Pick a champion on the board to give it this item.'); disarm(); return give(a.name, i); }
  if (a?.kind === 'summon') { if (moveSummon(a, h)) disarm(); return; }
  if (a && (i < 0 || board.units[i].champion !== a.name)) { disarm(); return place(a.name, h); }
  if (s) { armed = { kind: 'summon', ...s }; return say(`Pick a hex to move the ${s.name === 'Instrument' ? 'instrument' : s.name} to.`); }
  disarm(); sel = i; if (i >= 0) { setStar(board.units[i].star % 3 + 1); say(`${board.units[i].champion} is now ${board.units[i].star} star.`); } refresh();
}

// ---- drawing the board ---------------------------------------------------------------------------
let W = 0, H = 0, k = 40;
const sx = x => (x + 0.55) * k, sy = y => H - (y + 0.72) * k;
/** The board takes whatever room is left, so the lists and the buttons are always on screen with it. */
function fit() {
  const main = view, total = main.clientWidth, st = $('stage'); if (innerWidth <= 560 || !total) { main.style.removeProperty('--bw'); return; }
  for (let i = 0; i < 2; i++) {
    const others = [...st.children].reduce((a, c) => a + (c === cv || c.hidden ? 0 : c.offsetHeight + 10), 24), tall = Math.max(280, innerHeight - $('nav').offsetHeight - others);
    main.style.setProperty('--bw', Math.floor(Math.min(total - 32 - Math.max(210, total * .36), tall * 7.6 / (7 * RH + 1.5))) + 'px');
  }
}
function size() { fit(); const w = cv.clientWidth; if (!w) return; W = w; k = W / 7.6; H = (7 * RH + 1.5) * k; const r = devicePixelRatio || 1; cv.width = W * r; cv.height = H * r; cv.style.height = H + 'px'; g.setTransform(r, 0, 0, r, 0, 0); draw(); }
function hexPath(cx, cy, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); }
function hexAt(e) { const b = cv.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top; let best = -1, d = k * 0.6; for (let h = 0; h < N; h++) { const q = Math.hypot(sx(X[h]) - px, sy(Y[h]) - py); if (q < d) { d = q; best = h; } } return best; }
/** Where an item sits under its champion. Used to draw it and to tell when the pointer is on it. */
function itemBox(u, j) { const s = k * .27; return [sx(X[u.hex]) + (j - u.items.length / 2) * s, sy(Y[u.hex]) + k * .19, s]; }
/** What the pointer is on: a hex, the unit there, and one of its items. */
function hit(e) {
  const b = cv.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top;
  for (const [i, u] of board.units.entries()) for (let j = 0; j < u.items.length; j++) { const [x, y, s] = itemBox(u, j); if (px >= x && px < x + s && py >= y && py < y + s) return { h: u.hex, i, j }; }
  const h = hexAt(e); return { h, i: unitAt(h), j: -1 };
}
function portrait(c, x, y, r, team) {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = COL[team]; g.fill(); g.clip();
  if (!stamp('champions', c, x - r, y - r, 2 * r)) { g.fillStyle = '#10272b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 14px Outfit,sans-serif'; g.fillText(c.name.replace(/^The /, '').slice(0, 3), x, y); }
  g.restore(); g.strokeStyle = COL[team]; g.lineWidth = Math.max(3, k * .05); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
}
function stars(n, x, y) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${Math.max(11, k * .19)}px sans-serif`; g.lineWidth = 3; g.strokeStyle = '#0a2429'; g.fillStyle = '#ffd76a'; const s = '★'.repeat(n); g.strokeText(s, x, y); g.fillText(s, x, y); }
function floor() { g.clearRect(0, 0, W, H); for (let h = 0; h < N; h++) { hexPath(sx(X[h]), sy(Y[h]), k * 0.545); g.fillStyle = mode === 'edit' ? (h < 28 ? '#1d5b74' : '#5a4a48') : (h < 28 ? '#1b5a66' : '#1d5058'); g.fill(); } }
function draw() { if (!W) return; if (mode === 'edit') drawEdit(); else drawFight(); }
function drawEdit() {
  floor();
  const ring = (h, c, w) => { hexPath(sx(X[h]), sy(Y[h]), k * 0.52); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  if (over >= 0) ring(over, '#ffd76a', 4); if (cursor >= 0 && document.activeElement === cv) ring(cursor, '#fff', 3);
  const things = [...summons().filter(s => !(drag?.on && drag.kind === 'summon' && drag.team === s.team && drag.slot === s.slot)).map(s => [s.h, ...FACE(s)]), ...fixtures().map(([h, letter]) => [h, letter, '#8a7f9c'])];
  for (const [h, letter, colour] of things) { const x = sx(X[h]), y = sy(Y[h]); hexPath(x, y, k * .4); g.fillStyle = colour; g.fill(); g.fillStyle = '#10272b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${Math.max(16, k * .4)}px sans-serif`; g.fillText(letter, x, y); }
  for (const t of [0, 1]) { const p = board['ab'[t]].options.spotlight ?? (traitsOf(t).some(x => x.t.name === 'Manager' && x.tier) ? m_setup.SPOTLIGHT : null); if (p) ring(m_hex.fromSeat(t, p.row, p.col), '#fff3b0', 3); }
  board.units.forEach((u, i) => {
    const x = sx(X[u.hex]), y = sy(Y[u.hex]), r = k * .36; g.globalAlpha = drag?.on && drag.unit === i && drag.kind === 'champions' ? .35 : 1;
    if (i === sel) ring(u.hex, '#ffd76a', 4);
    portrait(champOf(u.champion), x, y - k * .03, r, teamOf(u)); stars(u.star, x, y - k * .4);
    u.items.forEach((n, j) => { const [px, py, s] = itemBox(u, j); if (drag?.on && drag.unit === i && drag.item === j) return; g.fillStyle = '#0a2429'; g.fillRect(px, py, s, s); if (!stamp('items', itemOf(n), px + 1, py + 1, s - 2)) { g.fillStyle = '#fff'; g.font = '11px sans-serif'; g.fillText(n[0], px + s / 2, py + s / 2); } });
    g.globalAlpha = 1;
  });
  if (!board.units.length) { g.fillStyle = '#eaf6f5'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 18px Outfit,sans-serif'; g.fillText('Team B goes up here', W / 2, sy(5.5 * RH)); g.fillText('Team A goes down here', W / 2, sy(1.5 * RH)); }
}

// ---- pointer, touch and keyboard -----------------------------------------------------------------
// drag = { kind, name, x, y, id, on } plus unit (from the board), item (its slot) or team and slot (something a trait summoned).
// Uses pointer events and capture, not the browser's own drag and drop, which misbehaves inside embedded pages.
let dropped = false, lastPointer = 'mouse';
const FACE = s => (s.slot === 'idol' ? ['I', '#8a7f9c'] : ['♪', '#c98a2b']), summonIcon = s => { const [letter, colour] = FACE(s), o = el('span', 'ic drum', letter); o.style.background = colour; return o; };
function begin(e, d) {
  if (e.button || e.ctrlKey) return; stop(); dropped = false; drag = { ...d, x: e.clientX, y: e.clientY, id: e.pointerId, on: false };
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ }
}
const inside = e => { const b = $('stage').getBoundingClientRect(), c = cv.getBoundingClientRect(); return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= c.top - 10 && e.clientY <= c.bottom; };
function follow(e) {
  const h = hexAt(e), i = unitAt(h); drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px'; drag.ghost.classList.toggle('off', drag.placed && drag.kind !== 'summon' && !inside(e));
  over = h < 0 || (drag.kind === 'items' ? i < 0 : drag.kind === 'summon' && seat(h).t !== drag.team) ? -1 : h; draw();
}
function stop() { drag?.ghost?.remove(); drag = null; over = -1; document.body.classList.remove('dragging'); }
addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (e.pointerType === 'mouse' && !(e.buttons & 1)) { stop(); return draw(); } // let go somewhere we couldn't see
  if (!drag.on) {
    if (drag.kind === 'none' || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return; drag.on = true; armed = null; marks(); document.body.classList.add('dragging');
    const o = drag.kind === 'summon' ? summonIcon(drag) : icon(drag.kind, drag.kind === 'items' ? itemOf(drag.name) : champOf(drag.name)); o.id = 'ghost'; document.body.append(o); drag.ghost = o;
  }
  follow(e);
});
addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.id) return; const d = drag, h = hexAt(e), i = unitAt(h), away = !inside(e); stop();
  if (!d.on) { if (d.board) press(d.h); return; }
  dropped = true; setTimeout(() => { dropped = false; }); // only swallows the click that ends this drag
  if (d.kind === 'items') {
    if (d.placed) { if (i >= 0) pass(d.unit, d.item, i); else if (away) takeItem(d.unit, d.item); }
    else if (i >= 0) give(d.name, i); else if (!away) say('Drop items onto a champion.');
  } else if (d.kind === 'summon') { if (h >= 0) moveSummon(d, h); else if (away) say(STAYS(d)); }
  else if (d.placed) { if (h >= 0) { move(d.unit, h); sel = d.unit; } else if (away) remove(d.unit); }
  else if (h >= 0) place(d.name, h);
  refresh();
});
addEventListener('pointercancel', () => { stop(); draw(); }); addEventListener('blur', () => { if (drag) { stop(); draw(); } });
addEventListener('pointerdown', e => { lastPointer = e.pointerType; }, true); addEventListener('dragstart', e => e.preventDefault());
cv.addEventListener('pointerdown', e => {
  if (mode !== 'edit') return; const { h, i, j } = hit(e), s = summonAt(h); cursor = h;
  if (i >= 0 && j >= 0 && !armed) begin(e, { kind: 'items', name: board.units[i].items[j], unit: i, item: j, placed: true, board: true, h });
  else if (i >= 0) begin(e, { kind: 'champions', name: board.units[i].champion, unit: i, placed: true, board: true, h });
  else if (s) begin(e, { kind: 'summon', ...s, placed: true, board: true });
  else begin(e, { kind: 'none', board: true, h });
});
cv.addEventListener('pointermove', e => { if (!drag && mode === 'edit') { const { h, i, j } = hit(e); const s = summonAt(h); cv.classList.toggle('grab', i >= 0 || !!s); cv.title = j >= 0 ? board.units[i].items[j] : i >= 0 ? board.units[i].champion : s?.name ?? ''; } });
// Right click removes. A long press on a phone also sends this event, so it is ignored there.
cv.addEventListener('contextmenu', e => {
  if (mode !== 'edit') return; e.preventDefault(); if ((e.pointerType || lastPointer) === 'touch') return;
  if (drag?.on || armed) { stop(); disarm(); say(''); return draw(); }
  stop(); const { h, i, j } = hit(e), s = summonAt(h); if (j >= 0) takeItem(i, j); else if (i >= 0) remove(i); else if (s) say(STAYS(s));
});
$('editSide').addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') { e.preventDefault(); if (armed) { disarm(); say(''); } } });
// Dragging something on the board by finger shouldn't scroll the page. Touching an empty hex still does.
cv.addEventListener('touchstart', e => { if (mode !== 'edit') return; const { h, i } = hit(e.touches[0]); if (i >= 0 || summonAt(h)) e.preventDefault(); }, { passive: false });
cv.addEventListener('keydown', e => {
  if (mode !== 'edit') return; const go = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
  if (go) { e.preventDefault(); if (cursor < 0) cursor = 24; else { const c = cursor % 7 + go[0], r = Math.floor(cursor / 7) + go[1]; if (c >= 0 && c < 7 && r >= 0 && r < 8) cursor = r * 7 + c; } const u = board.units[unitAt(cursor)], s = seat(cursor); say(`Team ${'AB'[s.t]}, row ${s.row} from the front, column ${s.col}${u ? `: ${u.champion}, ${u.star} star` : summonAt(cursor) ? `: ${summonAt(cursor).name}` : ', empty'}`); draw(); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (cursor >= 0) press(cursor); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && (unitAt(cursor) >= 0 || summonAt(cursor))) { e.preventDefault(); if (summonAt(cursor)) say(STAYS(summonAt(cursor))); else remove(unitAt(cursor)); }
});
cv.addEventListener('focus', () => draw()); cv.addEventListener('blur', () => draw());
addEventListener('keydown', e => {
  if (away()) return;
  if (e.key === 'Escape') { stop(); disarm(); refresh(); return; }
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? travel(future, past) : travel(past, future); return; }
  if (mode === 'edit' && sel >= 0 && /^[123]$/.test(e.key)) return setStar(+e.key);
  if (mode === 'edit' || e.target.tagName === 'BUTTON') return;
  if (e.key === ' ') { e.preventDefault(); $('play').click(); }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); playing = false; t = Math.max(0, Math.min(S.over.time, t + (e.key === 'ArrowRight' ? .1 : -.1))); draw(); }
});

// ---- the two lists -------------------------------------------------------------------------------
const groupOf = i => (i.id.startsWith('DA_Component') ? 'Components' : i.group);
const canHold = i => (i.stats && i.name !== "Scroll of The Beast") || ['Completed items', 'Artifacts', 'Emblems'].includes(i.group) || i.id.startsWith('DA_Component');
const lists = { champions: [...patch.champions].sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name)), items: patch.items.filter(canHold) };
const FILTERS = { champions: [['', 'All costs'], ...[...new Set(lists.champions.map(c => c.cost))].map(c => [String(c), `${c}-cost`])], items: [['Completed items', 'Completed'], ['Components', 'Components'], ['Emblems', 'Emblems'], ['Radiant items', 'Radiant'], ['Artifacts', 'Artifacts'], ['', 'All items']] };
const LIST = { champions: ['gridC', 'costs', 'tabC', 'paneC'], items: ['gridI', 'kinds', 'tabI', 'paneI'] };
function picker() { for (const kind in LIST) { const s = $(LIST[kind][1]); s.replaceChildren(...FILTERS[kind].map(([v, n]) => { const o = el('option', '', n); o.value = v; return o; })); s.onchange = () => { $('find').value = ''; grid(); }; } grid(); }
/** A thing in a list. Drag it to the board, or pick it and then press where it goes. */
function tile(kind, name, face, title, what) {
  const b = el('button', 'tile'); b.type = 'button'; b.dataset.name = name; b.title = title; b.append(face, el('span', '', name));
  b.onpointerdown = e => { if (e.pointerType !== 'touch') begin(e, what); };
  b.onclick = e => { // fires on release, and only if the press also started here
    if (dropped) { dropped = false; return; }
    if (kind === 'champions' && e.detail && lastPointer !== 'touch') { disarm(); return add(name); } // by finger or keyboard, pick it and then pick a hex
    if (kind === 'items' && what.kind === 'items' && sel >= 0) return give(name, sel);
    armed = armed?.tile === name ? null : { ...what, tile: name }; marks();
    say(!armed ? '' : what.kind === 'items' ? `Now pick a champion to give it ${name}.` : `Now pick a hex to place ${name}.`);
    if (armed && cv.getBoundingClientRect().top < -40) cv.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); // on a phone the lists sit under the board
  };
  return b;
}
const itemNote = (n, gap = ' ') => { const t = m_items.ITEM_NOTES[itemOf(n).id]; return t ? `${gap}${t}.` : ''; }; // what nobody has confirmed about an item
function grid() {
  const q = $('find').value.trim().toLowerCase();
  for (const kind in LIST) {
    const f = $(LIST[kind][1]).value, champ = kind === 'champions', l = lists[kind].filter(x => q ? x.name.toLowerCase().includes(q) || (x.traits ?? []).some(t => t.toLowerCase().includes(q)) : !f || (champ ? String(x.cost) === f : groupOf(x) === f));
    const tiles = l.map(x => tile(kind, x.name, icon(kind, x), champ ? `${x.name}: ${x.traits.join(', ')}. ${STATUS[m_setup.buildStatus(x, patch)]}` : `${x.name}${x.stats ? ': ' + x.stats : ''}. ${x.text}${itemNote(x.name)}`, { kind, name: x.name }));
    $(LIST[kind][0]).replaceChildren(...(tiles.length ? tiles : [el('p', 'soft', `No ${kind} match.`)]));
  }
  marks();
}
function marks() { for (const b of document.querySelectorAll('.tile')) b.setAttribute('aria-pressed', armed?.tile === b.dataset.name); }
const showTab = kind => { for (const q in LIST) { $(LIST[q][2]).setAttribute('aria-selected', q === kind); $(LIST[q][3]).toggleAttribute('data-off', q !== kind); } disarm(); };
$('tabC').onclick = () => showTab('champions'); $('tabI').onclick = () => showTab('items'); $('find').oninput = grid;
$('how').textContent = matchMedia('(pointer:coarse)').matches ? 'Tap a champion or item, then tap where it goes. Drag champions on the board to move them, or tap one to change its stars.' : 'Click a champion to add it, or drag it where you want it. Click one on the board to change its stars. Right click to remove.';
const unitTraits = u => m_setup.boardTraits(champOf(u.champion), u.items.map(itemOf), patch, board['ab'[teamOf(u)]].options.sonaBand);
const traitsOf = i => m_setup.teamTraits(board.units.filter(u => teamOf(u) === i).map(u => ({ name: u.champion, star: u.star, traits: unitTraits(u) })), patch);

// ---- everything around the board -----------------------------------------------------------------
const setStar = n => { change(d => { d.units[sel].star = n; }); };
function refresh() {
  const u = board.units[sel]; $('unit').hidden = !u; $('intro').hidden = !!u;
  if (u) {
    const c = champOf(u.champion); $('uIcon').replaceChildren(icon('champions', c)); $('uName').textContent = c.name; $('uInfo').textContent = `Team ${'AB'[teamOf(u)]}. ${STATUS[m_setup.buildStatus(c, patch)]}`; if (u.consumables) $('uInfo').textContent = `Team ${'AB'[teamOf(u)]}. With ${u.consumables.join(', ')}`; $('uInfo').title = $('uInfo').textContent;
    $('uStars').replaceChildren(...[1, 2, 3].map(n => { const b = el('button', '', n + '★'); b.setAttribute('aria-pressed', n === u.star); b.setAttribute('aria-label', n + ' star'); b.onclick = () => setStar(n); return b; }));
    $('held').replaceChildren(...u.items.map((n, j) => { const b = el('button'); b.title = `Remove ${n}${itemNote(n, '. ')}`; b.setAttribute('aria-label', b.title); b.append(icon('items', itemOf(n))); b.onclick = () => takeItem(sel, j); b.oncontextmenu = e => { e.preventDefault(); if (lastPointer !== 'touch') takeItem(sel, j); }; return b; }), ...(u.items.length ? [] : [el('span', 'soft', 'No items yet')]));
    const T = 'ab'[teamOf(u)], can = ['Kayn', 'Sett', 'Ezreal', "K'Sante", 'Alune', 'Yone', 'Aphelios'].includes(c.name) || (c.name === 'Sona' && board[T].options.sonaBand === 'Heartsteel'); $('biasBox').hidden = !can; $('bias').checked = (board[T].options.biases ?? []).includes(c.name);
    $('bias').onchange = e => change(d => { const o = d[T].options, l = (o.biases ?? []).filter(n => n !== c.name); if (e.target.checked) l.push(c.name); if (l.length) o.biases = l; else delete o.biases; });
  }
  $('bandBox').hidden = u?.champion !== 'Sona';
  if (u?.champion === 'Sona') { const T = 'ab'[teamOf(u)]; $('band').replaceChildren(...['', ...BANDS].map(n => { const o = el('option', '', n || 'None'); o.value = n; return o; })); $('band').value = board[T].options.sonaBand ?? ''; $('band').onchange = e => change(d => { if (e.target.value) d[T].options.sonaBand = e.target.value; else delete d[T].options.sonaBand; }); }
  if (u) side = teamOf(u); $('toA').setAttribute('aria-pressed', side === 0); $('toB').setAttribute('aria-pressed', side === 1);
  $('undo').disabled = !past.length; $('redo').disabled = !future.length; const n = [0, 1].map(i => board.units.filter(x => teamOf(x) === i).length); $('run').disabled = $('watch').disabled = !!job || !n[0] || !n[1]; $('mirror').disabled = !n[0]; $('clear').disabled = !board.units.length;
  [0, 1].forEach(i => { $('copy' + 'AB'[i]).disabled = !n[i]; });
  const m = $('msg').textContent; if (mode === 'edit' && !job && (!n[0] || !n[1]) && (!m || /^Add at least/.test(m))) say(`Add at least one champion to team ${!n[0] && !n[1] ? 'A and team B' : n[0] ? 'B' : 'A'} to run a fight.`); else if (/^Add at least/.test(m)) say('');
  teams(); draw();
}
const num = (label, id, value, min, max, set, empty) => { const l = el('label', '', label), i = el('input'); i.type = 'number'; i.id = id; i.min = min; i.max = max; i.value = value || ''; if (empty) i.placeholder = empty; i.onchange = () => { const v = Math.round(+i.value); set(i.value === '' || !Number.isFinite(v) ? 0 : Math.min(max, Math.max(min, v))); }; l.append(i); return l; };
function teams() {
  if (document.activeElement?.closest?.('#teams') && document.activeElement.tagName === 'INPUT') document.activeElement.blur();
  $('teams').replaceChildren(...[0, 1].map(i => {
    const T = 'ab'[i], s = el('section'), us = board.units.filter(u => teamOf(u) === i); s.append(el('h2', 't' + T, `Team ${'AB'[i]}: ${us.length} ${us.length === 1 ? 'unit' : 'units'}`));
    const tr = traitsOf(i).filter(x => x.t.type !== 'unique').sort((a, b) => b.tier - a.tier || b.count - a.count);
    const ul = el('ul', 'traits'); for (const x of tr) { const next = x.steps.find(q => q > x.count), li = el('li', x.tier || !x.steps.length ? 'on' : '', `${x.t.name} ${x.count}${next ? '/' + next : ''}`); li.title = x.tier ? 'Active' : 'Not active yet'; ul.append(li); } s.append(ul);
    const row = el('div', 'row'), names = tr.filter(x => x.tier).map(x => x.t.name), o = board[T].options;
    if (i === 0) row.append(num('Stage', 'stageNo', board.stage, 1, 7, v => change(b => { b.stage = v || 4; })));
    if (i === 0) { // units walk the other way round equal paths for the visitor
      const g = el('div', 'seg two'); g.role = 'group'; g.setAttribute('aria-label', 'Team A\'s board'); g.title = 'Home board: the fight is on team A\'s board. Away board: team A was sent to team B\'s.';
      for (const [v, n] of [['home', 'Home board'], ['visitor', 'Away board']]) { const x = el('button', '', n); x.id = v; x.setAttribute('aria-pressed', board.arena === v); x.onclick = () => { change(b => { b.arena = v; }); $(v).focus(); }; g.append(x); }
      row.append(g);
    }
    row.append(num('Player level', 'level' + T, board[T].level, 1, 11, v => change(b => { b[T].level = v; }), String(us.length || 1)));
    if (names.includes('Hyperpop')) row.append(num('Hype', 'hype' + T, o.hype, 0, 9999, v => change(b => { if (v) b[T].options.hype = v; else delete b[T].options.hype; }), '0')); // only Kobuko uses it
    const mine = board[T].augments ?? [];
    for (let j = 0; j < Math.min(3, mine.length + 1) && AUGS.length; j++) { // one more box appears once the last one is filled
      const l = el('label', '', j ? `Augment ${j + 1}` : 'Augment'), q = el('select'); q.id = 'aug' + T + j; for (const n of ['', ...AUGS.filter(n => n === mine[j] || !mine.includes(n))]) { const x = el('option', '', n || 'None'); x.value = n; q.append(x); }
      q.value = mine[j] ?? ''; q.onchange = () => change(b => { const a = [...(b[T].augments ?? [])]; if (q.value) a[j] = q.value; else a.splice(j, 1); if (a.length) b[T].augments = a; else delete b[T].augments; }); l.append(q); row.append(l);
    }
    if (us.some(u => u.champion === 'Seraphine')) { const l = el('label', '', 'Seraphine form'), q = el('select'); q.id = 'sera' + T; for (const n of ['', 'Rising Star', 'Superstar']) { const x = el('option', '', n || 'Indie'); x.value = n; q.append(x); } q.value = o.seraphineForm ?? ''; q.onchange = () => change(b => { if (q.value) b[T].options.seraphineForm = q.value; else delete b[T].options.seraphineForm; }); l.append(q); row.append(l); }
    if (mine.includes('Pain into Passion')) row.append(num('Bling collected', 'bling' + T, o.bling, 0, 9999, v => change(b => { if (v) b[T].options.bling = v; else delete b[T].options.bling; }), '0'));
    for (const n of mine) { // augments that grow from round to round ask how far they have got
      const a = patch.augments.find(x => x.name === n), what = a && m_augments_more.STORED[a.id]; if (!what) continue;
      row.append(num(`${n}: ${what}`, `stored${T}${mine.indexOf(n)}`, o.stored?.[n], 0, 9999, v => change(b => { const l = { ...(b[T].options.stored ?? {}) }; if (v) l[n] = v; else delete l[n]; if (Object.keys(l).length) b[T].options.stored = l; else delete b[T].options.stored; }), '0'));
    }
    if (mine.includes('We Stick Together')) { const l = el('label', '', 'We Stick Together trait'), q = el('select'); q.id = 'stick' + T; for (const n of ['', ...traitsOf(i).filter(x => x.t.type !== 'unique').map(x => x.t.name).sort()]) { const x = el('option', '', n || 'None'); x.value = n; q.append(x); } q.value = o.stickTogether ?? ''; q.onchange = () => change(b => { if (q.value) b[T].options.stickTogether = q.value; else delete b[T].options.stickTogether; }); l.append(q); row.append(l); }
    if (mine.includes("He's Electric") && us.some(u => u.champion === 'Kennen')) row.append(num("He's Electric: Kennen's kills so far", 'zaps' + T, o.stacks?.Kennen, 0, 9999, v => change(b => { const l = { ...(b[T].options.stacks ?? {}) }; if (v) l.Kennen = v; else delete l.Kennen; if (Object.keys(l).length) b[T].options.stacks = l; else delete b[T].options.stacks; }), '0'));
    if (names.includes('True Damage')) { const l = el('label', '', 'Record side'), q = el('select'); q.id = 'side' + T; for (const v of ['A', 'B']) q.append(el('option', '', v)); q.value = o.trueDamageSide ?? 'A'; q.onchange = () => change(b => { if (q.value === 'B') b[T].options.trueDamageSide = 'B'; else delete b[T].options.trueDamageSide; }); l.append(q); row.append(l); }
    s.append(row); s.inert = mode !== 'edit'; return s;
  }));
}
[0, 1].forEach(i => { $('to' + 'AB'[i]).onclick = () => { side = i; sel = -1; refresh(); }; });
$('uRemove').onclick = () => remove(sel); $('undo').onclick = () => travel(past, future); $('redo').onclick = () => travel(future, past);
$('clear').onclick = () => { change(b => { b.units = []; b.a.options = {}; b.b.options = {}; delete b.a.augments; delete b.b.augments; delete b.a.others; delete b.b.others; }); say('Board cleared. Undo brings it back.'); };
$('swap').onclick = () => change(b => { for (const u of b.units) u.hex = N - 1 - u.hex; [b.a, b.b] = [b.b, b.a]; b.arena = b.arena === 'home' ? 'visitor' : 'home'; });
$('mirror').onclick = () => { change(b => { const a = b.units.filter(u => teamOf(u) === 0); b.units = [...a, ...a.map(u => ({ ...u, items: [...u.items], hex: N - 1 - u.hex }))]; b.b = JSON.parse(JSON.stringify(b.a)); }); say('Team B is now a copy of team A.'); };
function loadBoard(spec, note) { try { const b = fromSpec(spec); if (mode !== 'edit') show('edit'); change(d => { for (const q of Object.keys(d)) delete d[q]; Object.assign(d, b); }); sel = -1; refresh(); say(note); return true; } catch (e) { say(e.message); return false; } }
function savedList() { const l = store.get(SAVED); return Array.isArray(l) ? l : []; }
function drawSaved() { $('saved').replaceChildren(...savedList().map((x, i) => { const li = el('li'), a = el('button', '', 'Load'), d = el('button', '', 'Delete'); a.onclick = () => loadBoard(x, `Loaded ${x.name}.`); d.onclick = () => { const l = savedList(); l.splice(i, 1); store.set(SAVED, l); drawSaved(); }; li.append(el('b', '', x.name), a, d); return li; })); }
$('save').onclick = () => { const name = $('saveName').value.trim() || `Board ${savedList().length + 1}`, l = savedList().filter(x => x.name !== name); l.unshift({ ...toSpec(), name }); say(store.set(SAVED, l) ? `Saved ${name}.` : 'This browser won\'t store boards here. Copy the text instead.'); $('saveName').value = ''; drawSaved(); };
// One team at a time. A team is kept as seats (row and column from its own side), so it lands mirrored on the other side.
const write = async s => { $('text').value = s; try { await navigator.clipboard.writeText(s); return true; } catch { return false; } };
// `fresh` means nothing can have been copied elsewhere since. Leaving the page ends it, as another tab may have copied a newer team.
let fresh = false; addEventListener('blur', () => { fresh = false; }); document.addEventListener('visibilitychange', () => { if (document.hidden) fresh = false; });
const holdTeam = c => { clip = JSON.parse(JSON.stringify(c)); fresh = true; store.set('tftsim.team', clip); };
// The stage comes along with a team, because Fighters attack faster in later stages and that can change a fight.
const putTeam = (i, team, patchName, stage) => {
  side = i; waiting = -1; const was = board.stage, note = stage && stage !== was ? ` The stage is now ${stage}, not ${was}.` : '';
  return loadBoard({ ...toSpec(), ...(stage ? { stage } : {}), ['ab'[i]]: team }, `Pasted onto the ${SIDE[i].toLowerCase()} team.${note} Undo brings the old board back.`) && holdTeam({ patch: patchName, stage, team });
};
/** Text from anywhere: one team, or a whole board. With `i` set, only that side changes. Gives false if it isn't either. */
function pasteText(text, i = -1) {
  let s; try { s = JSON.parse(text); } catch { return false; } if (!s?.team && !s?.a && !s?.b) return false;
  if (s.team) putTeam(i < 0 ? side : i, s.team, s.patch, s.stage); else if (i < 0) { waiting = -1; loadBoard(s, 'Board loaded.'); } else { const q = 'ab'[i], o = 'ba'[i]; putTeam(i, s[q]?.units?.length ? s[q] : s[o] ?? {}, s.patch, s.stage); }
  return true;
}
let waiting = -1; // the side whose Paste was pressed when there was nothing to paste
/** Paste is never greyed out: the team just copied here, else the clipboard, else a box to paste into. An older copy is only used if the clipboard holds no team. */
async function pasteTeam(i) {
  if (clip && fresh) return putTeam(i, clip.team, clip.patch, clip.stage);
  waiting = i; say(`Reading what you copied. If nothing happens, press Ctrl+V to paste onto the ${SIDE[i].toLowerCase()} team.`); let t;
  try { t = await navigator.clipboard.readText(); } catch { /* the browser won't let us read it */ }
  if (waiting !== i) return; // Ctrl+V or another button got there first
  if (t !== undefined && pasteText(t, i)) return;
  if (t !== undefined && clip) return putTeam(i, clip.team, clip.patch, clip.stage);
  $('boards').open = true; $('text').value = ''; $('text').focus(); say(`Press Ctrl+V to paste onto the ${SIDE[i].toLowerCase()} team. The browser won't let this page read what you copied by itself.`);
}
addEventListener('paste', e => {
  if (away()) return;
  const box = e.target === $('text'); if (mode !== 'edit' || (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && !(box && waiting >= 0))) return;
  if (!box && clip && fresh && !e.clipboardData?.getData('text').includes('"units"')) { e.preventDefault(); return pasteTeam(side); }
  if (pasteText(e.clipboardData?.getData('text') ?? '', waiting)) e.preventDefault(); else say('That text isn\'t a team or a board.');
});
[0, 1].forEach(i => {
  $('copy' + 'AB'[i]).onclick = () => { waiting = -1; holdTeam({ patch: patch.patch, stage: board.stage, team: toSpec()['ab'[i]] }); write(JSON.stringify(clip, null, 1)); say(`${SIDE[i]} team copied. Press Paste next to Blue or Red.`); };
  $('paste' + 'AB'[i]).onclick = () => pasteTeam(i);
});
addEventListener('storage', e => { if (e.key === 'tftsim.team') { clip = store.get(e.key); fresh = !!clip; } }); // copied in another tab
$('example').onclick = () => loadBoard(D.spec, 'Example board loaded.');
$('copy').onclick = async () => { if (await write(JSON.stringify(toSpec(), null, 1))) say('Board copied.'); else { $('text').select(); say('Select the text and copy it.'); } };
$('paste').onclick = () => { if (!pasteText($('text').value, waiting)) say('That text isn\'t a board or a team. Copy the whole thing, including the curly brackets.'); };

// ---- running fights in the background ------------------------------------------------------------
let job = null, P = null, sum = null;
const workerMain = () => { onmessage = e => { const { spec, patch, rules, from, n } = e.data; try { const P = m_setup.prepare(spec, patch, rules); for (let k = 0; k < n; k += 25) postMessage({ res: m_batch.runMany(P, { seed: from + k, runs: Math.min(25, n - k) }) }); postMessage({ done: true }); } catch (x) { postMessage({ error: x.message }); } }; };
function simulate(spec, runs, progress, own) {
  const from = 1 + Math.floor(Math.random() * 1e6), Q = m_setup.prepare(spec, patch, D.rules), res = [];
  return new Promise((ok, no) => {
    const finish = () => { res.sort((a, b) => a.seed - b.seed); ok({ P: Q, sum: m_batch.summarise(Q, res) }); };
    const here = () => { const step = () => { if (own.stopped) return; try { const n = Math.min(10, runs - res.length); res.push(...m_batch.runMany(Q, { seed: from + res.length, runs: n })); progress(res.length); if (res.length < runs) setTimeout(step, 0); else finish(); } catch (e) { no(e); } }; step(); };
    let ws = []; const count = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)), each = Math.ceil(runs / count); let left = 0, failed = false; const kill = () => { ws.forEach(w => w.terminate()); URL.revokeObjectURL(url); };
    const url = URL.createObjectURL(new Blob([$('engine').textContent, `\n(${workerMain})();`], { type: 'text/javascript' }));
    own.stop = () => { own.stopped = failed = true; kill(); no(new Error('stopped')); };
    const fallback = () => { if (failed) return; failed = true; kill(); res.length = 0; here(); };
    try {
      for (let i = 0; i * each < runs; i++) { const w = new Worker(url); ws.push(w); left++; w.onerror = e => { e.preventDefault?.(); fallback(); }; w.onmessage = e => { if (failed) return; if (e.data.error) { failed = true; kill(); no(new Error(e.data.error)); } else if (e.data.done) { if (!--left) { kill(); finish(); } } else { res.push(...e.data.res); progress(res.length); } }; w.postMessage({ spec, patch, rules: D.rules, from: from + i * each, n: Math.min(each, runs - i * each) }); }
    } catch { fallback(); }
  });
}
/** Runs the odds. From a fight being watched, the odds are added and that fight stays on. */
async function runOdds() {
  if (job) return; const watching = mode === 'fight', button = $(watching ? 'getOdds' : 'run'), label = button.textContent, note = t => { if (watching) $('oddsText').textContent = t; else say(t); }; const runs = +$('runs').value, own = job = {}; armed = null; marks(); refresh(); button.textContent = 'Running'; button.disabled = true; note(`Running 0 of ${runs.toLocaleString()}`);
  try { const r = await simulate(toSpec(), runs, n => note(`Running ${n.toLocaleString()} of ${runs.toLocaleString()}`), own); if (!watching || mode === 'fight') { P = r.P; sum = r.sum; say(''); if (watching) { results(); draw(); } else openFight(); } }
  catch (e) { if (!own.stopped) note(`That fight couldn't run: ${e.message}`); }
  job = null; button.textContent = label; button.disabled = false; refresh();
}
const openFight = () => { show('fight'); if (matchMedia('(max-width:560px)').matches) $('stage').scrollIntoView(); };
$('run').onclick = runOdds; $('getOdds').onclick = runOdds;
/** One random fight, straight to the replay. */
$('watch').onclick = () => {
  if (job) return; armed = null; marks();
  try { P = m_setup.prepare(toSpec(), patch, D.rules); sum = m_batch.summarise(P, m_batch.runMany(P, { seed: 1 + Math.floor(Math.random() * 1e9), runs: 1 })); say(''); openFight(); }
  catch (e) { say(`That fight couldn't run: ${e.message}`); }
};

// ---- the replay ----------------------------------------------------------------------------------
let S = null, t = 0, playing = false, last = 0, rows = [];
function show(m) {
  mode = m; const f = m === 'fight'; for (const [i, on] of [['editBar', !f], ['editSide', !f], ['fightBar', f], ['fightSide', f], ['notes', f]]) $(i).hidden = !on; size(); for (const s of $('teams').children) s.inert = f;
  if (f) { results(); load(sum.typical_run_seed); playing = !calm; } else { playing = false; draw(); }
}
$('edit').onclick = () => { show('edit'); say(''); refresh(); };
/** The words and numbers that pop up over units. Every hit counts: ones that land together from the same unit on the same target
 *  are added up, with auto attacks kept apart from abilities, items and traits. Each label holds one slot, so none jump around. */
const LABEL_TIME = .7, SMALL = 60; let labels = [];
function makeLabels(log, min = 0) {
  const out = [], open = new Map(), busy = {};
  for (const e of log) {
    if (e.type === 'cast') { out.push({ t: e.t, on: e.u, lane: 'cast', name: e.name }); continue; }
    if (e.type !== 'damage' || !(e.amt > 0)) continue;
    const lane = e.kind === 'attack' ? 'attack' : 'ability', key = [e.u, e.v, lane, e.dtype].join(), was = open.get(key);
    if (was && e.t - was.t < .05) { was.amt += e.amt; was.crit ||= !!e.crit; continue; }
    const l = { t: e.t, on: e.v, lane, dtype: e.dtype, amt: e.amt, crit: !!e.crit }; open.set(key, l); out.push(l);
  }
  const shown = out.filter(l => l.lane === 'cast' || l.amt >= min); // only now are the sums final
  for (const l of shown) if (l.lane !== 'cast') { const slots = busy[l.on + l.lane] ??= []; let i = 0; while (slots[i] > l.t) i++; slots[i] = l.t + LABEL_TIME; l.slot = i; }
  return shown;
}
const relabel = () => { labels = makeLabels(S.log, $('small').checked ? 0 : SMALL); };
$('small').checked = store.get('tftsim.small') !== false; $('small').onchange = e => { store.set('tftsim.small', e.target.checked); if (S) { relabel(); draw(); } };
function load(seed) { S = m_setup.build(P, seed, true); S.run(); relabel(); t = calm ? Math.min(3, S.over.time) : 0; $('seek').max = S.over.time; const w = S.over.winner; $('thisRun').textContent = `This run: ${w < 0 ? 'a draw' : `team ${'AB'[w]} wins`} at ${S.over.time.toFixed(1)}s.`; draw(); }
const pc = x => (x > .995 && x < 1 ? 'over 99' : x > 0 && x < .005 ? 'under 1' : Math.round(100 * x)) + '%';
function results() {
  const q = sum, s = q.simplified, L = []; $('title').textContent = P.spec.name || 'Fight result'; $('sub').textContent = `Patch ${q.patch}, stage ${P.stage}. Team A is blue (bottom), team B is orange (top).`;
  const one = q.runs === 1; $('odds').hidden = $('usual').hidden = one; $('getOdds').hidden = !one; $('getOdds').textContent = `Get the odds (${(+$('runs').value).toLocaleString()} runs)`;
  $('odds').replaceChildren(...[[q.win_share.a, 'var(--a)', 'A '], [q.win_share.b, 'var(--b)', 'B ']].map(([v, c, n]) => { const e = el('div'); e.style.cssText = `flex:${Math.max(v, .001)} 0 0;background:${c}`; if (v > .18) { e.textContent = n + pc(v); e.style.padding = '0 10px'; } return e; }));
  $('oddsText').textContent = one ? 'This is one random fight, so it says little about who usually wins.' : `Over ${q.runs.toLocaleString()} runs, team A won ${pc(q.win_share.a)} and team B won ${pc(q.win_share.b)}${q.win_share.draw ? `, with ${pc(q.win_share.draw)} draws` : ''}. Most fights lasted ${Math.round(q.seconds.low)} to ${Math.round(q.seconds.high)} seconds.`;
  for (const [n, v] of Object.entries(s.standin_champions)) L.push(`${n}: ${v}`); for (const [n, v] of Object.entries(s.partly_built_champions)) L.push(`${n}: ${v.join('. ')}`); for (const i of s.items_with_stats_only) L.push(`${i}: only its stats count`); for (const [n, v] of Object.entries(s.items_unconfirmed ?? {})) L.push(`${n}. ${v}`); for (const [n, v] of Object.entries(s.traits)) L.push(`${n} trait: ${v}`); for (const a of s.augments_ignored) L.push(`Augment ${a}: ignored`); for (const [n, v] of Object.entries(s.augments_partial ?? {})) L.push(`Augment ${n}: ${v}`);
  L.push(`${s.guessed_rules.length} timing and combat rules are guesses for now, such as cast time and projectile speed`); $('list').replaceChildren(...L.map(x => el('li', '', x)));
  table();
}
/** The three in-game panels. `parts` are the places in a frame's totals (engine.js, frame), each with its colour in the game. */
const PANELS = {
  damage: { name: 'Damage', parts: [[0]] },
  blocked: { name: 'Blocked', parts: [[1, '#f5b014', 2], [2, '#b045c4']], key: 'Damage stopped by Armor, Magic Resist and damage reduction. Yellow is physical, purple is magic.' },
  healing: { name: 'Shields and healing', parts: [[3, '#25b52b'], [4, '#9aa5a8']], key: 'Counted for whoever gave it. Green is healing, grey is shields.' },
};
let panel = PANELS[store.get('tftsim.panel')] ? store.get('tftsim.panel') : 'damage';
$('panels').replaceChildren(...Object.entries(PANELS).map(([k, p]) => { const b = el('button', '', p.name); b.type = 'button'; b.onclick = () => { panel = k; store.set('tftsim.panel', k); if (S) { table(); draw(); } }; b.dataset.k = k; return b; }));
const boardKey = s => { const { name: _n, arena: _a, ...o } = toSpec(fromSpec(s)); for (const t of ['a', 'b']) o[t].units.sort((x, y) => x.row - y.row || x.col - y.col); return JSON.stringify(o); };
/** What the game's own panels said, if this is exactly the board of a recorded fight. */
function realNumbers() { const key = boardKey(P.spec); for (const f of (app.recorded ?? []).flatMap(g => g.fights)) if (f.real) try { if (boardKey(f.spec) === key) return f.real; } catch { /* from an older patch */ } return null; }
/** One row for every unit in the fight, so also the Infernal Idol and clones. A team's ghouls share a row, as in the game. "Usual" is the middle of all runs. */
function table() {
  const q = sum, one = q.runs === 1, p = PANELS[panel], real = realNumbers(), shown = real && ['a', 'b'].some(t => Object.values(real[t]).some(x => x[panel])), names = q.units.map(u => u.team + u.name);
  for (const b of $('panels').children) b.setAttribute('aria-pressed', b.dataset.k === panel);
  $('panelKey').textContent = [p.key, one ? '' : 'Usual is the middle of all runs.', shown ? 'Real is what the game showed in your recording.' : real ? 'This panel wasn\'t open in your recording, so there are no real numbers.' : ''].filter(Boolean).join(' ');
  const cols = ['This run', ...(one ? [] : ['Usual']), ...(shown ? ['Real'] : []), ...(one ? [] : ['Lives'])], head = el('div', 'u head'); head.append(el('span'), el('div'), el('div'), ...cols.map(c => el('span', '', c))); $('dmg').style.setProperty('--cols', cols.length);
  rows = q.units.map((u, i) => {
    const t = +(u.team === 'b'), d = el('div', 'u' + (t && q.units[i - 1]?.team === 'a' ? ' sideB' : '')), h = el('div', 'bar2'), n = el('span'), bars = p.parts.map(([, c]) => { const b = el('i'); b.style.background = c ?? (t ? 'var(--b)' : 'var(--a)'); h.append(b); return b; });
    const two = names.filter(x => x === names[i]).length > 1, cell = { 'This run': n, Usual: el('span', '', String(Math.round(u[panel].typical))), Real: el('span', '', (!two && real?.[u.team][u.name]?.[panel]) || '–'), Lives: el('span', 'soft', pc(u.survives).replace('under 1', '<1').replace('over 99', '>99')) };
    const name = el('b', '', u.name); name.title = u.name; d.append(icon('champions', champOf(u.name) ?? { id: '', name: u.name }), name, h, ...cols.map(c => cell[c])); return { d, bars, n, t, i, late: u.late && u.name };
  });
  $('dmg').replaceChildren(head, ...rows.slice().sort((x, y) => x.t - y.t || !!x.late - !!y.late || x.i - y.i).map(r => r.d));
}
const at = (now, i) => { const F = S.frames; let a = Math.min(F.length - 1, Math.floor(now * 10)); while (a > 0 && F[a][0] > now) a--; while (a < F.length - 1 && F[a + 1][0] <= now) a++; const p = F[a][1][i], n = F[Math.min(a + 1, F.length - 1)], q = n[1][i];
  if (!p) return null; if (!q || n[0] <= F[a][0]) return p; const f = (now - F[a][0]) / (n[0] - F[a][0]), r = p.slice(); for (const j of [0, 1, 2, 4]) r[j] = p[j] + (q[j] - p[j]) * f; return r; };
function lastPos(i, now) { for (let a = Math.min(S.frames.length - 1, Math.floor(now * 10)); a >= 0; a--) { const p = S.frames[a][1][i]; if (p) return p; } return [0, 0]; }
function drawFight() {
  if (!S) return; floor(); const pos = S.units.map((u, i) => at(t, i)), r = k * 0.34;
  for (const e of S.log) { if (e.t > t) break; const age = t - e.t;
    if (e.type === 'shot' && age <= e.dur) { const a = lastPos(e.u, e.t), b = pos[e.v] ?? lastPos(e.v, t), f = age / Math.max(e.dur, .01); g.fillStyle = COL[S.units[e.u].team]; g.beginPath(); g.arc(sx(a[0] + (b[0] - a[0]) * f), sy(a[1] + (b[1] - a[1]) * f), e.look === 'small' ? k * .05 : k * .08, 0, 7); g.fill(); }
    if (e.type === 'ball' && t <= e.path.at(-1)[0]) { let n = 1; while (n < e.path.length - 1 && e.path[n][0] < t) n++; const a = e.path[n - 1], b = e.path[n], f = Math.min(1, (t - a[0]) / Math.max(b[0] - a[0], .001)); g.fillStyle = COL[S.units[e.u].team]; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(sx(a[1] + (b[1] - a[1]) * f), sy(a[2] + (b[2] - a[2]) * f), k * .14, 0, 7); g.fill(); g.stroke(); }
    if (e.type === 'damage' && age < .15 && e.by === 'attack' && e.u >= 0 && S.units[e.u].base.range <= 1 && pos[e.u] && pos[e.v]) { const a = pos[e.u], b = pos[e.v]; g.strokeStyle = COL[S.units[e.u].team]; g.lineWidth = 3; g.beginPath(); g.moveTo(sx(a[0]), sy(a[1])); g.lineTo(sx(b[0]), sy(b[1])); g.stroke(); }
    if (e.type === 'death' && age < .6) { const p = lastPos(e.v, e.t); g.strokeStyle = COL[S.units[e.v].team]; g.globalAlpha = 1 - age / .6; g.lineWidth = 3; g.beginPath(); g.arc(sx(p[0]), sy(p[1]), r * (1 + age * 1.5), 0, 7); g.stroke(); g.globalAlpha = 1; }
  }
  S.units.forEach((u, i) => { const p = pos[i]; if (!p) return; const x = sx(p[0]), y = sy(p[1]), [, , hp, max, sh, mana, st] = p;
    g.globalAlpha = st & 2 ? .4 : 1; portrait(champOf(u.name) ?? { id: '', name: u.name }, x, y, r, u.team);
    if (st & 1) { g.strokeStyle = '#ffd76a'; g.lineWidth = 3; g.setLineDash([5, 4]); g.beginPath(); g.arc(x, y, r + 4, 0, 7); g.stroke(); g.setLineDash([]); }
    stars(u.star, x, y + r * .95);
    const w = k * .72, bx = x - w / 2, by = y - r - k * .17, tot = Math.max(max, hp + sh); g.fillStyle = '#0a2429'; g.fillRect(bx - 1, by - 1, w + 2, k * .1 + (mana >= 0 ? k * .06 : 0) + 2);
    g.fillStyle = u.team ? '#ff7a55' : '#52b5ff'; g.fillRect(bx, by, w * hp / tot, k * .1); g.fillStyle = '#f4f7f7'; g.fillRect(bx + w * hp / tot, by, w * sh / tot, k * .1);
    if (mana >= 0) { g.fillStyle = '#ffd76a'; g.fillRect(bx, by + k * .11, w * mana / 100, k * .045); } g.globalAlpha = 1; });
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const e of labels) { if (e.t > t) break; const age = t - e.t; if (age > LABEL_TIME) continue;
    const p = pos[e.on] ?? lastPos(e.on, t), cast = e.lane === 'cast', px = cast ? 13 : Math.min(18, 12 + e.amt / 50) + (e.crit ? 2 : 0), text = cast ? e.name : (e.lane === 'ability' ? '✦' : '') + Math.max(1, Math.round(e.amt));
    g.globalAlpha = 1 - (age / LABEL_TIME) ** 2; g.font = `700 ${px}px Outfit,sans-serif`; g.fillStyle = cast ? '#ffd76a' : e.dtype === 'magic' ? '#8fe3ff' : e.dtype === 'true' ? '#fff' : '#ffc2a8'; g.lineWidth = 3; g.strokeStyle = '#0a2429';
    const edge = cast ? 50 : 18, tx = Math.max(edge, Math.min(W - edge, sx(p[0]) + (cast ? 0 : e.lane === 'attack' ? -.25 : .25) * k)), ty = Math.max(10, sy(p[1]) - k * (cast ? .62 + age * .3 : e.slot * .22 + age * .2 - .08)); g.strokeText(text, tx, ty); g.fillText(text, tx, ty); g.globalAlpha = 1; }
  $('seek').value = t; $('clock').textContent = `${t.toFixed(1)} / ${S.over.time.toFixed(1)}s`; $('play').textContent = playing ? 'Pause' : t >= S.over.time ? 'Replay' : 'Play';
  const F = S.frames; let f = Math.min(F.length - 1, Math.ceil(t * 10)); while (f > 0 && F[f][0] > t + 1e-6) f--;
  const parts = PANELS[panel].parts.map(([k, , less]) => F[f][2].map(x => x[k] - (less ? x[less] : 0))), own = rows.map(o => S.units.flatMap((u, i) => (i < F[f][2].length && (o.late ? u.late && u.name === o.late && u.team === o.t : !u.late && i === o.i) ? [i] : []))), sums = parts.map(l => own.map(is => is.reduce((n, i) => n + l[i], 0))), tot = own.map((_, r) => sums.reduce((n, l) => n + l[r], 0)), m = Math.max(500, ...tot);
  rows.forEach((o, r) => { o.bars.forEach((b, j) => { b.style.width = 100 * sums[j][r] / m + '%'; }); o.n.textContent = tot[r]; o.d.classList.toggle('dead', !own[r].some(i => pos[i])); });
}
function tick(now) { const dt = Math.min(.1, (now - last) / 1000); last = now; if (playing && S && mode === 'fight' && !away()) { t = Math.min(S.over.time, t + dt * $('speed').value); if (t >= S.over.time) playing = false; draw(); } requestAnimationFrame(tick); }
$('play').onclick = () => { if (t >= S.over.time) t = 0; playing = !playing; draw(); }; $('seek').oninput = e => { playing = false; t = +e.target.value; draw(); };
$('usual').onclick = () => { load(sum.typical_run_seed); playing = true; }; $('again').onclick = () => { load(1e6 + Math.floor(Math.random() * 1e9)); playing = true; };

// ---- start ---------------------------------------------------------------------------------------
function start(h) {
  // What someone was building comes back after a reload, unless this page was made to show one fight.
  clip ??= h?.team ?? null; const kept = h?.spec ?? (D.sum ? null : store.get(KEY)); if (kept) try { board = fromSpec(kept); } catch { /* from an older patch: keep the example */ } summon();
  drawSaved(); picker(); if (D.sum && !h?.spec) { P = m_setup.prepare({ ...D.spec, patch: patch.patch }, patch, D.rules); sum = D.sum; show('fight'); } refresh(); size(); requestAnimationFrame(n => { last = n; tick(n); });
}
const ro = new ResizeObserver(size); ro.observe(view); ro.observe($('editBar')); addEventListener('resize', size);
/** Another tab hands over a board. Undo brings back what was here. Odds still running for the old board are stopped. */
const open = (spec, note) => { job?.stop(); if (!loadBoard(spec, note)) return $('msg').textContent; };
app.sim = { start, open, icon, champOf, keep: () => ({ spec: toSpec(), team: clip }) };
