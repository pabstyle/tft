#!/usr/bin/env node
// node sim.mjs fights/example.json [--runs 1000] [--seed 1] [--patch 19.2b] [--rule cast_time=0.4]
//                                  [--json] [--replay out.html] [--spread]
// --spread allows for how far off the sim usually is about each unit, as the app's main odds do.
import fs from 'node:fs';
import { loadFight } from './src/load.js';
import { runMany, summarise, compare } from './src/batch.js';
const args = process.argv.slice(2), file = args[0], opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; };
if (!file || file.startsWith('--')) { console.log('Usage: node sim.mjs <fight.json> [--runs 1000] [--seed 1] [--patch 19.2b] [--rule name=value] [--json] [--replay out.html] [--spread]'); process.exit(1); }
try {
  const overrides = {}; args.forEach((a, i) => { if (a === '--rule') { const [k, ...r] = args[i + 1].split('='); try { overrides[k] = JSON.parse(r.join('=')); } catch { overrides[k] = r.join('='); } } });
  const P = loadFight(file, { patch: opt('--patch'), overrides }), t0 = performance.now(), runs = +opt('--runs', 1000), seed = +opt('--seed', 1);
  if (args.includes('--match')) {
    if (!P.spec.vod?.events) throw new Error('This fight has no vod.events to line up');
    const { lineUp } = await import('./src/lineup.js'), m = lineUp(P, P.spec.vod, { runs: +opt('--runs', 200), seed }), f = x => (x == null ? '-' : x.toFixed(1)), pc = x => Math.round(100 * x) + '%';
    if (args.includes('--json')) { console.log(JSON.stringify(m, null, 1)); process.exit(0); }
    console.log(`${m.runs} runs with the recording's luck. How often the sim has that luck by itself:`); for (const o of m.odds) console.log(`  ${pc(o.share).padStart(4)}  ${o.what}`);
    console.log('\n  real    sim (90% of runs)      event');
    for (const r of m.rows) console.log(`${r === m.first ? '>' : r.parts ? '*' : ' '} ${f(r.t).padStart(4)}   ${f(r.simT).padStart(4)} (${r.rangeT ? r.rangeT.map(f).join('-') : ''})`.padEnd(32) + `${r.who} ${r.kind} ${r.n}${r.on ? ' on ' + r.on : ''}${r.amt != null ? `, ${r.amt} (sim ${r.simAmt == null ? '-' : Math.round(r.simAmt)})` : ''}${r.parts ? '   <- ' + r.parts : ''}`);
    console.log(m.first ? `\nFirst parts at ${f(m.first.t)}s: ${m.first.who} ${m.first.kind} ${m.first.n}, ${m.first.parts}` : '\nNothing parts'); console.log(`Closest run: seed ${m.closest}`); process.exit(0);
  }
  const res = runMany(P, { runs, seed, spread: args.includes('--spread') ? P.rules.values.strength_spread : null }), sum = summarise(P, res), took = (performance.now() - t0) / 1000, cmp = P.spec.vod ? compare(P, res, P.spec.vod) : null;
  if (args.includes('--json')) console.log(JSON.stringify({ ...sum, vod: cmp }, null, 1));
  else {
    const p = x => (100 * x).toFixed(x > 0 && x < 0.01 ? 1 : 0) + '%', r = x => Math.round(x);
    console.log(`Patch ${sum.patch}, ${runs} runs in ${took.toFixed(1)}s`);
    console.log(`A wins ${p(sum.win_share.a)} (${p(sum.a_win_range_95[0])} to ${p(sum.a_win_range_95[1])}), B wins ${p(sum.win_share.b)}, draws ${p(sum.win_share.draw)}`);
    console.log(`Length: usually ${sum.seconds.typical.toFixed(1)}s, 90% of runs between ${sum.seconds.low.toFixed(1)}s and ${sum.seconds.high.toFixed(1)}s`);
    for (const u of sum.units) console.log(`  ${u.team.toUpperCase()} ${(u.name + ' ' + '*'.repeat(u.star)).padEnd(22)} lives ${p(u.survives).padStart(4)}   damage ${String(r(u.damage.typical)).padStart(6)} (${r(u.damage.low)}-${r(u.damage.high)})   casts ${u.casts.typical}`);
    const s = sum.simplified, show = (k, o) => { const l = Array.isArray(o) ? o : Object.entries(o).map(([a, b]) => `${a}: ${[].concat(b).join('; ')}`); if (l.length) console.log(`\n${k}\n  ` + l.join('\n  ')); };
    show('Stand-in abilities', s.standin_champions); show('Partly built', s.partly_built_champions); show('Items with stats only', s.items_with_stats_only); show('Traits missing or simplified', s.traits); show('Augments ignored', s.augments_ignored); show('Augments partly counted', s.augments_partial); show('Guessed rules', [s.guessed_rules.join(', ')]);
    if (cmp) { console.log('\nAgainst the VOD'); for (const c of cmp) console.log(`  ${c.what}: ${c.vod}${c.typical != null ? ` (sim usually ${(+c.typical).toFixed(1)})` : ''}, ${p(c.share_of_runs)} of runs, ${c.verdict}`); }
  }
  const out = opt('--replay'); if (out) { const { replayPage } = await import('../app/build.mjs'); fs.writeFileSync(out, replayPage(P, sum)); console.log(`\nReplay saved to ${out}`); }
} catch (e) { console.error(process.env.DEBUG ? e : e.message); process.exit(1); }
