// What happens to an ability when its caster is stunned halfway? Counts it over every recorded fight, by champion and by how the sim treats it.
//   node tools/stunned_casts.mjs [RUNS a fight, default 10] [-v]      (-v: every fight and time, to find the moments in the recordings)
// Every ability goes on (rule stun_interrupts_cast is false). "nothing landed": it had not dealt damage, healed, shielded or fired anything yet when
// the stun came, "partly landed": it had. "interrupted" only happens with the rule set to true: the Mana comes back and it is cast again.
import { fights } from '../../app/build.mjs';
import { loadFight } from '../src/load.js';
import { build } from '../src/setup.js';

const args = process.argv.slice(2), runs = +(args.find(a => a !== '-v') ?? 10), fates = { interrupted: {}, 'nothing landed': {}, 'partly landed': {} }, moments = {};
let casts = 0;
for (const g of fights()) for (const f of g.fights) {
  const P = loadFight(f.spec), name = `${g.title} ${f.name ?? f.round ?? f.title}`;
  for (let seed = 1; seed <= runs; seed++) {
    const S = build(P, seed), own = new Map(), did = u => { const o = own.get(u); if (o && o.cast === u.cast) o.landed = true; }, wrap = (m, f) => { const old = S[m].bind(S); S[m] = (...a) => f(old, ...a); };
    wrap('cast', (old, u) => { const o = { start: S.time, landed: false, cast: null }; own.set(u, o); casts++; old(u); o.cast = u.cast; });
    // While the code of an instant ability runs, u.cast is not stored yet, so anything it does counts too.
    const now = u => { const o = own.get(u); if (o && !o.cast) o.landed = true; else did(u); };
    wrap('damage', (old, src, tgt, x, type, kind = 'ability', opt) => { if (src && kind === 'ability') now(src); return old(src, tgt, x, type, kind, opt); });
    wrap('heal', (old, src, ...a) => { if (src) now(src); return old(src, ...a); });
    wrap('shield', (old, src, ...a) => { if (src) now(src); return old(src, ...a); });
    wrap('projectile', (old, u, ...a) => { now(u); return old(u, ...a); });
    wrap('stun', (old, src, u, ...a) => {
      const c = u.cast, o = own.get(u), mid = c && o?.cast === c && c.end > S.time + 1e-6, landed = o?.landed, hit = old(src, u, ...a);
      if (hit && mid) {
        const fate = c.stopped ? 'interrupted' : landed ? 'partly landed' : 'nothing landed'; fates[fate][u.name] = (fates[fate][u.name] ?? 0) + 1;
        const k = `${fate}: ${name}, ${'ab'[u.team]} ${u.name}`, m = moments[k] ??= { n: 0, start: o.start, after: S.time - o.start }; m.n++;
      }
      return hit;
    });
    S.run();
  }
}
console.log(`${casts} casts`);
for (const [fate, by] of Object.entries(fates)) { const l = Object.entries(by).sort((a, b) => b[1] - a[1]); console.log(`${fate}: ${l.reduce((n, [, k]) => n + k, 0)} (${l.slice(0, 12).map(([n, k]) => `${n} ${k}`).join(', ')})`); }
if (args.includes('-v')) for (const [k, m] of Object.entries(moments).sort((a, b) => b[1].n - a[1].n)) console.log(`${m.n} in ${runs} runs, ${k}, first cast at ${m.start.toFixed(1)}s and stunned ${m.after.toFixed(2)}s later`);
