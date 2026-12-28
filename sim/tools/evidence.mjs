// Works out what each rule's evidence is worth, from rules/evidence.json. A verdict can't be written by hand: it follows from the answers there, from a check that runs the
// engine on the rule's own cases, and from a fingerprint of those cases and of the code that carries the rule out.
//   node tools/evidence.mjs                          every rule that is proven, or was until something changed
//   node tools/evidence.mjs --confirm RULE           after reading both again: takes the fingerprint anew. Refused if the check fails. Then run tools/rules_table.mjs
import { createHash } from 'node:crypto'; import { readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { Fight } from '../src/engine.js'; import { DIST, N, X, Y, fromSeat } from '../src/hex.js'; import { loadRules } from '../src/load.js'; import { resolveRules } from '../src/setup.js';

export const SIM = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), read = f => readFileSync(path.join(SIM, f), 'utf8');
const TEXT = JSON.parse(read('../game-data/data/rules.json')).sections, FILE = 'rules/evidence.json';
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
export const reliable = r => ['agrim', 'riot', 'printed'].includes(r.rests_on) || r.rests_on === 'script' && !!r.checked_by_agrim;
export const independent = r => r.independent === 'stated' || r.independent === 'new games';
/** Everything that keeps each rule from being proven. An empty list is a proven rule. `lapsed` marks one that was, before its cases or its code changed. */
export function verdicts(rules, { R = engineRules(), code } = {}) {
  const out = {}, open = new Set();
  const judge = k => {
    if (out[k]) return out[k]; if (open.has(k)) return { circle: true, missing: ['circle'] }; open.add(k);
    const r = rules[k], missing = []; let lapsed = false;
    if (!reliable(r)) missing.push('reading'); if (!independent(r)) missing.push('independence'); if (!r.settles) missing.push('settles'); if (r.precision && !enough(r.precision)) missing.push('precision');
    if ((r.assumes ?? []).some(a => judge(a).missing.length)) missing.push('assumptions');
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
  for (const [k, v] of Object.entries(verdicts(JSON.parse(read(FILE)).rules))) if (!v.missing.length || v.lapsed) console.log(`${k}: ${v.missing.length ? `lapsed, ${v.missing.join(', ')}` : 'proven'}`);
}
