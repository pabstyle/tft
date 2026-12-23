// Builds the page: a board editor, the engine, and the replay, all in one file.
//   node replay/build.mjs out.html [--patch 19.2b] [--fight fights/example.json]   opens in the editor
// sim.mjs --replay uses replayPage() to make a page that opens on a finished fight instead.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { ROOT, loadPatch, loadRules } from '../src/load.js';

const ORDER = ['src/hex.js', 'src/rng.js', 'src/targeting.js', 'src/engine.js', 'src/content/util.js', 'src/content/kit.js', 'src/content/champions_mid.js', 'src/content/champions_high.js', 'src/content/champions.js', 'src/content/standin.js', 'src/content/items.js', 'src/content/traits.js', 'src/content/augments.js', 'src/content/heroes.js', 'src/setup.js', 'src/batch.js'];
/** Put the engine's modules in one script, each in its own scope. */
export function bundle() {
  const key = f => 'm_' + path.basename(f, '.js');
  return ORDER.map(f => {
    const names = [], src = fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').map(l => {
      const im = /^import \{([^}]+)\} from '([^']+)';$/.exec(l); if (im) return `const {${im[1]}} = ${key(im[2])};`;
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
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
function page(data) {
  const icons = JSON.parse(read('assets/icons.json'));
  for (const k of ['champions', 'items']) icons[k].src = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'assets', k + '.webp')).toString('base64');
  const js = s => s.replace(/<\/script/g, '<\\/script'), json = o => JSON.stringify(o).replace(/</g, '\\u003c');
  const parts = { ENGINE: js(bundle()), DATA: json(data), ICONS: json(icons), APP: js(read('replay/app.js')) };
  return read('replay/template.html').replace(/\/\*(ENGINE|DATA|ICONS|APP)\*\//g, (_, k) => parts[k]);
}
export const editorPage = (patch, rules, spec) => page({ patch, rules, spec });
export function replayPage(P, sum) {
  const { rules: _r, rule_overrides: _o, ...spec } = P.spec;
  return page({ patch: { ...P.patch, rules: 'fight' }, rules: { fight: { id: 'fight', rules: P.rules.detail } }, spec, sum });
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i < 0 ? d : a[i + 1]; };
  if (!a[0] || a[0].startsWith('--')) { console.error('Usage: node replay/build.mjs out.html [--patch 19.2b] [--fight fight.json]'); process.exit(1); }
  fs.writeFileSync(a[0], editorPage(loadPatch(opt('--patch', '19.2b')), loadRules(), JSON.parse(fs.readFileSync(opt('--fight', path.join(ROOT, 'fights/example.json')), 'utf8'))));
  console.log(`Saved ${a[0]}`);
}
