// Builds the app: the simulator, the recorded fights and the roll odds, all in one file.
//   node app/build.mjs [out.html] [--patch 19.2b] [--fight sim/fights/example.json]   writes app/tft.html unless told otherwise
// sim.mjs --replay uses replayPage() to make the same page, opened on a finished fight.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { ROOT as SIM, loadPatch, loadRules } from '../sim/src/load.js'; import { TRUE_DAMAGE, addExtras, LATE_ITEMS } from '../sim/predictions/extras.mjs'; import { version } from './version.mjs';

const APP = path.dirname(fileURLToPath(import.meta.url)), REPO = path.join(APP, '..');
const ORDER = ['src/hex.js', 'src/rng.js', 'src/targeting.js', 'src/engine.js', 'src/content/util.js', 'src/content/kit.js', 'src/content/champions_mid.js', 'src/content/champions_high.js', 'src/content/champions.js', 'src/content/standin.js', 'src/content/items.js', 'src/content/traits.js', 'src/content/augments_more.js', 'src/content/augments_none.js', 'src/content/augments.js', 'src/content/heroes.js', 'src/setup.js', 'src/batch.js'];
/** Put the engine's modules in one script, each in its own scope. */
export function bundle() {
  const key = f => 'm_' + path.basename(f, '.js');
  return ORDER.map(f => {
    const names = [], src = fs.readFileSync(path.join(SIM, f), 'utf8').split('\n').map(l => {
      const im = /^import \{([^}]+)\} from '([^']+)';$/.exec(l); if (im) return `const {${im[1].replace(/ as /g, ': ')}} = ${key(im[2])};`;
      const ex = /^export (const|function|class) (\w+)/.exec(l); if (!ex) return l;
      names.push(ex[2]);
      // "export const A = 1, B = 2" on one line
      if (ex[1] === 'const') for (const m of l.matchAll(/, ([A-Z]\w*|col|row) = /g)) names.push(m[1]);
      return l.replace('export ', '');
    }).join('\n');
    if (/^(export|import) /m.test(src)) throw new Error(`Can't bundle ${f}`);
    return `const ${key(f)} = (() => {\n${src}\nreturn { ${[...new Set(names)].join(', ')} };\n})();`;
  }).join('\n');
}
const json = (...p) => JSON.parse(fs.readFileSync(path.join(REPO, ...p), 'utf8'));

// ---- recorded fights -----------------------------------------------------------------------------
const RECORDINGS = [ // newest first. A new recording is one more line here.
  { title: 'December 24, Kayle game', dir: 'vod-fights/blind_2026-12-24b' },
  { title: 'December 24, sixth recording', dir: 'vod-fights/blind_2026-12-24' },
  { title: 'December 23, fifth recording', dir: 'vod-fights/blind_2026-12-23d' },
  { title: 'December 23, fourth recording', dir: 'vod-fights/blind_2026-12-23c' },
  { title: 'December 23, third recording', dir: 'vod-fights/blind_2026-12-23b' },
  { title: 'December 23, second recording', dir: 'vod-fights/blind_2026-12-23' },
  { title: 'December 22, first recording', dir: 'vod-fights', only: /^2026-12-22_/ },
];
/** Real winners and lengths, from headings such as "## 3-6, a wins, ~17.5s" in a folder's RESULTS.md. */
function results(dir) {
  const f = path.join(REPO, dir, 'RESULTS.md'), out = {}; if (!fs.existsSync(f)) return out;
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/^## (\d-\d)[ ,(]+([ab]) wins, ~?([\d.]+)s/gm)) out[m[1]] = { winner: m[2], seconds: +m[3] };
  return out;
}
/** What the in-game panels said for each unit, by round: { a: { Sett: { damage, blocked, healing } }, b }. From the table under each
 *  heading, or from a sentence such as "Blocked: a Sett 3656, Olaf 2795; b Kennen 3452." (a is agrim, and the default). Numbers stay text, because some are "≤120". */
export function panels(text) {
  const out = {}, two = new Set();
  for (const part of text.split(/^## /m).slice(1)) {
    const T = { a: {}, b: {} }, put = (t, name, k, v) => { if (/^[~≤≥]?\d+$/.test(v ?? '')) (T[t][name.replace(/^Idol$/, 'Infernal Idol').replace(/^Pentakill ghoul.*/, 'Pentakill Ghoul').replace(/^Dummy$/, 'Training Dummy')] ??= {})[k] = v; };
    for (const [, t, name, rest] of part.matchAll(/^\| ([ab]) ([^|]+?) \|(.*)\|$/gm)) { const c = rest.split('|').map(x => x.trim()); ['damage', 'blocked', 'healing'].forEach((k, i) => put(t, name, k, c[i + 2])); if (/ 2$/.test(name)) two.add([part.slice(0, 3), t, name.slice(0, -2)].join()); }
    for (const [, kind, list] of part.replace(/(\d),(?=\d{3}\b)/g, '$1').matchAll(/\b(Blocked|Shields and healing): (.*?)(?=\. |\.?$)/gim)) for (const [, t = 'a', units] of list.matchAll(/(?:^|; )(?:([ab]) )?([A-Z][^;]*)/g)) for (const [, name, v] of units.matchAll(/([A-Z][^,\d]*?) (~?\d+)(?=,|$)/g)) put(t, name, /^b/i.test(kind) ? 'blocked' : 'healing', v);
    for (const t of 'ab') for (const n of Object.keys(T[t])) if (two.has([part.slice(0, 3), t, n].join())) delete T[t][n]; // two of one champion can't be told apart
    if (/^\d-\d/.test(part) && Object.keys(T.a).length + Object.keys(T.b).length) out[part.slice(0, 3)] = T;
  }
  return out;
}
export function fights() {
  return RECORDINGS.map(({ title, dir, only = /^\d-\d\.json$/ }) => {
    const known = results(dir), file = path.join(REPO, dir, 'RESULTS.md'), seen = fs.existsSync(file) ? panels(fs.readFileSync(file, 'utf8')) : {};
    const fromVod = d => d && Object.fromEntries(['a', 'b'].map(t => [t, Object.fromEntries(Object.entries(d[t] ?? {}).map(([n, v]) => [n, { damage: String(v) }]))]));
    return { title, fights: fs.readdirSync(path.join(REPO, dir)).filter(f => only.test(f) && f.endsWith('.json')).map(f => {
      const { vod, about: _about, deaths_seen: _seen, ...spec } = json(dir, f), round = /round (\d-\d)/.exec(spec.name)[1], watched = /^(\S+) against (\S+),/.exec(spec.name);
      addExtras(spec, path.basename(dir), round); const side = TRUE_DAMAGE[path.basename(dir)]?.[round]; if (side) spec.b.options = { ...spec.b.options, trueDamageSide: side };
      return { round, a: watched ? watched[1] : 'You', b: watched ? watched[2] : / against (\S+)$/.exec(spec.name)?.[1] ?? 'Opponent', result: vod?.winner ? { winner: vod.winner, seconds: vod.seconds } : known[round] ?? null, lateItem: LATE_ITEMS[path.basename(dir)]?.[round], real: seen[round] ?? fromVod(vod?.damage) ?? null, spec };
    }).sort((x, y) => x.round.localeCompare(y.round)) };
  });
}
/** What the roll odds need from the game data. */
export function oddsData() {
  const v = json('game-data/data/rules.json').calculator_values;
  return { patch: json('game-data/data/report.json').patch, odds: v.shop_odds_percent_by_level, rerollGold: v.reroll_gold, champions: json('game-data/data/champions.json').map(c => ({ id: c.id, name: c.name, cost: c.cost, pool: c.copies_in_pool, unlockable: !!c.unlock, unlock: c.unlock })) };
}

// ---- the page ------------------------------------------------------------------------------------
function page(data, v = version()) {
  const read = f => fs.readFileSync(path.join(APP, f), 'utf8'), icons = json('sim/assets/icons.json');
  for (const k of ['champions', 'items']) icons[k].src = 'data:image/webp;base64,' + fs.readFileSync(path.join(SIM, 'assets', k + '.webp')).toString('base64');
  const js = s => s.replace(/<\/script/g, '<\\/script'), put = o => JSON.stringify(o).replace(/</g, '\\u003c');
  const parts = { ENGINE: js(bundle()), DATA: put(data), ICONS: put(icons), SIM: js(read('sim.js')), FIGHTS: put(fights()), FIGHTSTAB: js(read('fights.js')), ODDSDATA: put(oddsData()), ODDSMATH: js(read('odds-math.js').split('if (typeof module')[0]), ODDSTAB: js(read('odds.js')), VERSION: put(v), ABOUT: js(read('about.js')), SHELL: js(read('shell.js')) };
  return read('template.html').replace(/\/\*([A-Z]+)\*\//g, (_, k) => parts[k]);
}
export const editorPage = (patch, rules, spec, v) => page({ patch, rules, spec }, v);
export function replayPage(P, sum) {
  const { rules: _r, rule_overrides: _o, ...spec } = P.spec;
  return page({ patch: { ...P.patch, rules: 'fight' }, rules: { fight: { id: 'fight', rules: P.rules.detail } }, spec, sum });
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i < 0 ? d : a[i + 1]; };
  const out = a[0] && !a[0].startsWith('--') ? a[0] : path.join(APP, 'tft.html');
  const v = version(); fs.writeFileSync(out, editorPage(loadPatch(opt('--patch', '19.2b')), loadRules(), JSON.parse(fs.readFileSync(opt('--fight', path.join(SIM, 'fights/example.json')), 'utf8')), v));
  console.log(`Saved ${v.name} to ${path.resolve(out)}. Open it in a browser.`);
}
