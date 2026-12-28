// Works out what each rule's evidence is worth, from rules/evidence.json. A verdict can't be written by hand: it follows from the answers there, from a check that runs the
// engine on the rule's own cases, and from a fingerprint of those cases and of the code that carries the rule out.
//   node tools/evidence.mjs                          every rule that is proven, or was until something changed, and every rule to read again
//   node tools/evidence.mjs --impact NAME            everything built on a rule or a source, so it is known what falls with it
//   node tools/evidence.mjs --reread RULE...         after reading these rules, their readings and their code again: takes the traces in rules/traced.json anew
//   node tools/evidence.mjs --reread code            the same for general code that belongs to no single rule, such as finding a way
//   node tools/evidence.mjs --confirm RULE           after reading both again: takes the fingerprint anew. Refused if the check fails. Then run tools/rules_table.mjs
import { createHash } from 'node:crypto'; import { globSync, readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { Fight } from '../src/engine.js'; import { DIST, N, X, Y, fromSeat } from '../src/hex.js'; import { loadRules } from '../src/load.js'; import { resolveRules } from '../src/setup.js';

export const SIM = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), read = f => readFileSync(path.join(SIM, f), 'utf8');
const TEXT = JSON.parse(read('../game-data/data/rules.json')).sections, FILE = 'rules/evidence.json', TRACES = 'rules/traced.json';
const roles = () => Object.fromEntries(TEXT.Roles.tables[0].rows.map(r => [r.Role, r]));

// ---- checks: does the engine, as it is now, do what the cases say? They take a game's own text or a number on the screen, never a value from set19.json ----
const fight = R => { const S = new Fight({ rules: R, seed: 1, stage: 4, record: true }); S._overtime(); return S; };
const unit = (S, team, c, o = {}) => S.addUnit({ team, name: 'Dummy', role: 'Marksman', hp: 1000, ad: 50, attackSpeed: 1, range: 1, armor: 0, mr: 0, crit: 0, maxMana: 0, hex: fromSeat(team, 1, c), ...o });
const same = (a, b, what) => { if (!(Math.abs(a - b) < 1e-6)) throw new Error(`${what}: ${a}, and the evidence says ${b}`); };
/** Two hexes next to `from`, exactly as far away. */
const equallyFar = from => { const l = Array.from({ length: N }, (_, h) => h).filter(h => DIST[from][h] === 1), far = h => Math.hypot(X[h] - X[from], Y[h] - Y[from]); return l.filter(h => Math.abs(far(h) - far(l[0])) < 1e-9).slice(0, 2); };
const MANA = { maxMana: 500, usesMana: true };
export const CHECKS = {
  untargetable_blocks_damage(R) { const S = fight(R), a = unit(S, 0, 4), b = unit(S, 1, 4); S.untargetable(b, 5); same(S.damage(a, b, 100, 'true', 'ability'), 100, 'damage an ability does to an untargetable unit'); },
  shield_blocks_mana(R) {
    const S = fight(R), u = unit(S, 0, 4, MANA), was = u.mana; u.shields.push({ value: 1e6, until: 99, own: true }); S.gainMana(u, 10); same(u.mana - was, 0, 'Mana behind its own shield');
    u.shields = []; S.gainMana(u, 10); same(u.mana - was, 10, 'Mana without it');
  },
  durability_stacking(R) { const S = fight(R), u = unit(S, 0, 4); S.durability(u, 0.1); S.durability(u, 0.1); same(Math.round(100 * (1 - u.duraMul)), 19, 'Durability shown with 10% twice'); },
  mana_per_attack(R) {
    for (const [role, r] of Object.entries(roles())) { const S = fight(R), a = unit(S, 0, 4, { role, ...MANA }), b = unit(S, 1, 4), was = a.mana; S.launch(a, b); same(a.mana - was, +r['Mana per attack'] || 0, `Mana from a ${role}'s attack`); }
  },
  caster_mana_regen(R) { const more = +/\+(\d+) Mana Regen/.exec(roles().Caster['Role bonus'])[1], S = fight(R); same(unit(S, 0, 4, { role: 'Caster', ...MANA }).s.manaRegen - unit(S, 0, 5, MANA).s.manaRegen, more, 'Mana Regen a Caster has over a Marksman'); },
  assassin_reduction(R) {
    const less = +/(\d+)% less damage from everyone except/.exec(roles().Assassin['Role bonus'])[1] / 100, S = fight(R), a = unit(S, 0, 4), b = unit(S, 1, 4, { role: 'Assassin' }), other = unit(S, 0, 5);
    b.target = other; same(S.damage(a, b, 100, 'physical', 'ability'), 100 * (1 - less), 'damage from someone else'); b.target = a; same(S.damage(a, b, 100, 'physical', 'ability'), 100, 'damage from its target');
  },
  retarget_after_cc(R) { // a Tank just as close would win if it picked again
    const S = fight(R), a = unit(S, 0, 4), [h, k] = equallyFar(a.hex), b = unit(S, 1, 4, { hex: h, role: 'Assassin' }); unit(S, 1, 4, { hex: k, role: 'Tank' }); a.target = b; S.stun(b, a, 0.5); S.time = 1; S.act(a);
    if (a.target !== b) throw new Error('after a stun it goes for someone else, and the evidence says it stays');
  },
  extra_precision_crit_damage(R) { const more = +/extra source of Precision gives (\d+)% Crit Damage/.exec(TEXT.Keywords.text)[1] / 100, S = fight(R), u = unit(S, 0, 4); S.mod(u, 'precision', 1); const was = S.critDamage(u); S.mod(u, 'precision', 1); same(S.critDamage(u) - was, more, 'crit damage from a second Precision'); },
};
/** The part of a rule that Riot states, where the sim's rule holds more than that. */
export const RIOT_CHECKS = {
  role_order(R) {
    const order = ['Tank', 'Fighter', 'Assassin']; for (let i = 0; i < 2; i++) for (const turn of [0, 1]) {
      const S = fight(R), a = unit(S, 0, 4), at = equallyFar(a.hex), pair = [order[i], order[i + 1]]; pair.forEach((role, j) => unit(S, 1, 4, { hex: at[j ^ turn], role })); S.chooseTarget(a);
      if (a.target.role !== pair[0]) throw new Error(`of two equally far away it takes the ${a.target.role}, and Riot says the ${pair[0]}`);
    }
  },
};
export const engineRules = (o = {}) => resolveRules(loadRules(), 'set19', o).values;
export function check(name, R = engineRules()) { try { CHECKS[name](R); return null; } catch (e) { return e.message; } }

// ---- fingerprints -----------------------------------------------------------------------------
/** The text of one method of the engine, without comments and spacing, so that tidying up doesn't count as a change. */
export function codeOf(ref, source) {
  const [file, name] = ref.split('#'), l = (source ?? read(file)).split('\n'), a = l.findIndex(x => new RegExp(`^  ${name}\\(.*\\{`).test(x)); if (a < 0) throw new Error(`${ref} isn't there any more`);
  const b = /\}\s*(\/\/.*)?$/.test(l[a]) ? a : l.findIndex((x, i) => i > a && /^  \}/.test(x)); return l.slice(a, b + 1).map(x => x.replace(/(^|\s)\/\/.*$/, '')).join('').replace(/\s+/g, '');
}
const casesOf = v => Object.entries(v.cases).map(([k, x]) => k === 'data' ? [x, TEXT[x]] : [k, x]);
export function fingerprint(name, r, { value = JSON.parse(read('rules/set19.json')).rules[name].value, code = codeOf } = {}) {
  const h = x => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 12); return { cases: h([r.says, r.rests_on, r.why, casesOf(r.verified)]), engine: h([value, r.verified.code.map(c => code(c))]) };
}

// ---- the verdict ------------------------------------------------------------------------------
export const enough = p => p.error == null ? null : 2 * p.error <= p.needs + 1e-9; // null: nobody knows how far off the measurement can be
// Nothing but agrim or Riot can prove a rule. A script counts for the score once agrim has checked a sample, never for proof: every case in a proof is one agrim judged.
export const reliable = r => ['agrim', 'riot'].includes(r.rests_on);
export const independent = r => r.independent === 'stated' && r.rests_on === 'riot' || r.independent === 'new games';
export const SOURCES = JSON.parse(read(FILE)).sources;

// ---- what rests on what: rules on rules and on sources, sources on sources and on rules ---------
const under = (x, rules, sources) => rules[x] ? [...rules[x].readings ?? [], ...rules[x].assumes ?? []] : sources[x]?.on ?? [];
/** Everything a rule or a source stands on, however far down. */
export function restsOn(name, rules, sources = SOURCES) {
  const seen = new Set(), go = x => { for (const y of under(x, rules, sources)) if (!seen.has(y)) { seen.add(y); go(y); } }; go(name); return seen;
}
/** Everything that stands on it, however far up: what to doubt when it falls. */
export const builtOn = (name, rules, sources = SOURCES) => [...Object.keys(rules), ...Object.keys(sources)].filter(k => k !== name && restsOn(k, rules, sources).has(name));

// ---- traces: every rule, proven or not, with a hash of its entry, its value, its readings' files and its code ----
const ROOT = path.join(SIM, '..'), sha = x => createHash('sha256').update(x).digest('hex').slice(0, 12), CODE = globSync('src/**/*.js', { cwd: SIM }).map(f => f.replaceAll('\\', '/')).sort();
const bare = x => x.replace(/(^|\s)\/\/.*$/, ''), tight = t => t.split('\n').map(bare).join('').replace(/\s+/g, '');
/** The code that uses a rule: the whole method in the engine, or the lines that name it elsewhere. Two ways round the name are followed too, because a change there went unnoticed (Codex's review, December 29, 2026):
 *  a value that is the name of a method, as with the targeting rules, brings the whole file that holds the method, and a field of the engine set from the rule brings every method that uses the field. */
export function usesOf(rule, source = read, value = JSON.parse(read('rules/set19.json')).rules[rule]?.value) {
  const out = [], field = new RegExp(`this\\.(\\w+) = [^;]*\\brules\\.${rule}\\b`).exec(source('src/engine.js'))?.[1], word = new RegExp(`\\b${rule}\\b${field ? `|\\b(this|S)\\.${field}\\b` : ''}`);
  if (typeof value === 'string') for (const f of CODE) if (new RegExp(`^\\s+${value.replace(/\W/g, '\\$&')}\\(.*\\{`, 'm').test(source(f))) out.push(`${f}: ${tight(source(f))}`);
  for (const f of CODE) {
    const l = source(f).split('\n'), names = new Set();
    l.forEach((x, i) => {
      if (!word.test(bare(x))) return; let a = i; if (f === 'src/engine.js') while (a >= 0 && !/^  \w+\(.*\{/.test(l[a])) a--; else a = -1;
      const name = a >= 0 && /^  (\w+)\(/.exec(l[a])[1]; if (name) names.add(name); else out.push(`${f}: ${bare(x).replace(/\s+/g, '')}`);
    });
    for (const n of names) out.push(`${f}#${n}: ${codeOf(`${f}#${n}`, source(f))}`);
  }
  return out;
}
const filesOf = s => (s.files ?? []).flatMap(p => { const l = globSync(p, { cwd: ROOT }).sort(); if (!l.length) throw new Error(`no file ${p}`); return l; });
/** The three things a rule can be changed by: what is written about it, its readings, and what the sim does. */
export function traces(rules, { sources = SOURCES, values = JSON.parse(read('rules/set19.json')).rules, source = read, file = f => readFileSync(path.join(ROOT, f)) } = {}) {
  const of = Object.fromEntries(Object.entries(sources).map(([k, s]) => [k, sha([JSON.stringify(s), ...filesOf(s).map(f => f.replaceAll('\\', '/') + sha(file(f)))].join())]));
  return Object.fromEntries(Object.entries(rules).map(([k, { verified, ...r }]) => {
    const readings = Object.keys(sources).filter(s => sourcesUnder(k, rules, sources).has(s)); return [k, { entry: sha(JSON.stringify(r)), readings: sha(readings.map(s => of[s]).join()), sim: sha(JSON.stringify([values[k].value, usesOf(k, source, values[k].value)])) }];
  }));
}
const METHOD = /^  (\w+)\(.*\{/;
/** The general code that no rule's trace holds, with a hash for each part, so that nothing in the sim can change unseen. Champions, items, traits and augments (src/content) aren't general rules and stay out. */
export function unfollowed(rules, source = read, values = JSON.parse(read('rules/set19.json')).rules) {
  const held = new Set(Object.keys(rules).flatMap(k => usesOf(k, source, values[k].value).map(x => x.split(': ')[0]))), out = {};
  for (const f of CODE.filter(f => !f.startsWith('src/content/'))) {
    if (f !== 'src/engine.js') { if (!held.has(f) || !Object.keys(rules).some(k => usesOf(k, source, values[k].value).includes(`${f}: ${tight(source(f))}`))) out[f] = sha(tight(source(f))); continue; }
    let rest = tight(source(f)); for (const n of new Set(source(f).split('\n').flatMap(x => METHOD.exec(x)?.[1] ?? []))) { const c = codeOf(`${f}#${n}`, source(f)); rest = rest.replace(c, () => ''); if (!held.has(`${f}#${n}`)) out[`${f}#${n}`] = sha(c); }
    out[f] = sha(rest);
  }
  return out;
}
/** Parts of it that changed, came or went since somebody last read them. */
export function codeToReread(rules, was = JSON.parse(read(TRACES)).code ?? {}, source = read) { const now = unfollowed(rules, source); return [...new Set([...Object.keys(now), ...Object.keys(was)])].filter(k => now[k] !== was[k]).sort(); }
/** The sources a rule reads itself, with the sources under those. What reaches it through another rule is that rule's change. */
function sourcesUnder(k, rules, sources) { const seen = new Set(), go = s => { if (sources[s] && !seen.has(s)) { seen.add(s); (sources[s].on ?? []).forEach(go); } }; (rules[k].readings ?? []).forEach(go); return seen; }
/** Rules that changed since somebody last read them, and with each the rules built on it. */
export function toReread(rules, was = JSON.parse(read(TRACES)), o = {}) {
  const now = traces(rules, o), out = {}; for (const k in rules) { const parts = ['entry', 'readings', 'sim'].filter(p => now[k][p] !== was[k]?.[p]); if (parts.length) out[k] = { changed: parts, above: builtOn(k, rules, o.sources).filter(x => rules[x]) }; } return out;
}

// ---- the verdict on each rule -------------------------------------------------------------------
/** Everything that keeps each rule from being proven. An empty list is a proven rule. `lapsed` marks one that was, before its cases or its code changed. */
export function verdicts(rules, { R = engineRules(), code, sources = SOURCES } = {}) {
  const out = {}, open = new Set();
  const judge = k => {
    if (out[k]) return out[k]; if (open.has(k)) return { circle: true, missing: ['circle'] }; open.add(k);
    const r = rules[k], missing = []; let lapsed = false;
    if (!reliable(r)) missing.push('reading'); if (!r.readings?.length || [...sourcesUnder(k, rules, sources)].some(s => !sources[s].checked)) missing.push('unchecked'); if (!independent(r)) missing.push('independence'); if (!r.settles) missing.push('settles'); if (r.precision && !enough(r.precision)) missing.push('precision');
    if (r.adds) missing.push('adds'); if (r.exceptions) missing.push('exceptions');
    const rulesUnder = new Set([...r.assumes ?? [], ...[...sourcesUnder(k, rules, sources)].flatMap(s => sources[s].on ?? []).filter(x => rules[x])]);
    if ([...rulesUnder].some(a => a === k || judge(a).missing.length)) missing.push('assumptions');
    if (!missing.length) {
      if (!r.verified || !CHECKS[k]) missing.push('no check'); else {
        const now = fingerprint(k, r, { value: R[k], ...code && { code } }), was = r.verified.fingerprint ?? {}, fails = check(k, R);
        if (now.cases !== was.cases) missing.push('its cases changed'); if (now.engine !== was.engine) missing.push('its code changed'); if (fails) missing.push(`the check fails: ${fails}`); lapsed = missing.length > 0;
      }
    } else if (r.verified?.fingerprint) lapsed = true; // it had everything once
    open.delete(k); return out[k] = { missing, lapsed };
  };
  for (const k in rules) judge(k); return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = JSON.parse(read(FILE)), k = process.argv[process.argv.indexOf('--confirm') + 1];
  if (process.argv.includes('--confirm')) {
    const r = all.rules[k]; if (!r?.verified) throw new Error(`${k} has no cases and code under "verified"`); const fails = check(k); if (fails) throw new Error(`${k} stays unproven. ${fails}`);
    const text = read(FILE), was = JSON.stringify(r); r.verified.fingerprint = fingerprint(k, r); const line = text.split('\n').find(l => l.startsWith(`  "${k}": `)); // one rule a line, so a change shows as one
    writeFileSync(path.join(SIM, FILE), text.replace(line, () => `  "${k}": ${JSON.stringify(r)}${line.endsWith(',') ? ',' : ''}`)); if (was === JSON.stringify(r)) console.log('Nothing had changed');
  }
  const rules = JSON.parse(read(FILE)).rules, i = process.argv.indexOf('--impact'), j = process.argv.indexOf('--reread');
  if (i > 0) {
    const x = process.argv[i + 1]; if (!rules[x] && !SOURCES[x]) throw new Error(`no rule or source called ${x}`); const l = builtOn(x, rules), direct = k => under(k, rules, SOURCES).includes(x) ? '' : ' (through others)';
    console.log(`${l.filter(k => rules[k]).length} of ${Object.keys(rules).length} rules stand on ${x}`); for (const k of l) console.log(`  ${rules[k] ? 'rule' : 'source'} ${k}${direct(k)}`);
  } else {
    if (j > 0) {
      const l = process.argv.slice(j + 1), now = traces(rules), was = JSON.parse(read(TRACES)); if (!l.length || l.some(k => k !== 'code' && !rules[k])) throw new Error('name the rules that were read again');
      for (const k of l) was[k] = k === 'code' ? unfollowed(rules) : now[k]; writeFileSync(path.join(SIM, TRACES), `{\n${[...Object.keys(rules), 'code'].filter(k => was[k]).map(k => `  "${k}": ${JSON.stringify(was[k])}`).join(',\n')}\n}\n`);
    }
    const v = Object.entries(verdicts(rules)); for (const [k, x] of v) if (!x.missing.length || x.lapsed) console.log(`${k}: ${x.missing.length ? `lapsed, ${x.missing.join(', ')}` : 'proven'}`);
    console.log(`${v.filter(([, x]) => !x.missing.length).length} of ${v.length} rules are proven`);
    const c = codeToReread(rules); if (c.length) console.log(`General code that no rule's trace holds has changed: ${c.join(', ')}. Read it, decide which rules it touches, then --reread code`);
    for (const [k, x] of Object.entries(toReread(rules))) console.log(`Read ${k} again: ${x.changed.join(', ')} changed.${x.above.length ? ` Built on it: ${x.above.join(', ')}` : ''}`);
  }
}
