// The stand-in ability for champions nobody has built yet. It reads the tooltip text for the main
// numbers (damage, heal, shield, stun) and does those in the simplest way: hit the target, and
// everyone near it if the text says so. Extra effects, passives and movement are ignored.
const NUM = String.raw`(\d[\d.,]*(?:%?\/[\d.,]+){0,2})(%?)`;
const pick = (s, star) => { const p = s.replace(/[,%]/g, '').split('/').map(Number); return p[Math.min(star, p.length) - 1]; };

// Where the wording fools the reader. Numbers still come from the text; these only say how a hit
// lands, by its place in the damage list. n: hits, hits: who, count: how many enemies, over: seconds,
// ticks: how many times a per-second hit repeats, every: only each Nth cast, form: 0 or 1 for
// abilities that alternate, once: only on that cast, attacks: replaces the next attacks (each = hits
// per attack), ramp: how each hit compares with the first. add: finds a number the reader misses.
// time, at: how long the cast takes and when it goes off, if a recording shows it.
// `time` is how long a cast lasts, read from the gaps between casts in agrim's game of December 23.
const READINGS = {
  DA_Draven19: { time: 1.3 },
  DA_Ezreal19: { time: 1.2 },
  DA_Qiyana19: { time: 0.75 },
  DA_Senna19: { time: 1 },
  DA_Ashe19: { 0: { attacks: true, each: 3 } },
  DA_Graves19: { 0: { attacks: true, each: 5, hits: 'area' } },
  DA_Briar19: { 1: { attacks: true } },
  DA_TwistedFate19: { 0: { attacks: true }, 1: { attacks: true, hits: 'others', count: 2 } },
  DA_Vayne19: { 0: { attacks: true } },
  DA_Gragas19: { 0: { attacks: true, seconds: 5, extra: true } },
  DA_Lux19: { time: 1.5, 0: { hits: 'target' }, add: [{ find: /and ([\d/]+) \(AP\) to another/, type: 'magic', hits: 'others', count: 1, radius: '3' }] },
  DA_Samira19: { time: 1.1, 0: { type: 'physical' } },
  DA_Tristana19: { 0: { hits: 'close', count: 3 } },
  DA_Amumu19: { 0: { hits: 'close', count: 4 }, stunAll: true },
  DA_Malzahar19: { 0: { over: 2 }, 1: { n: 4, over: 2, hits: 'area' }, time: 2.45, at: 0.05 },
  DA_19_Ahri: { 0: { n: 6 } },
  DA_Aurora19: { 0: { hits: 'healthiest', count: 2 }, 1: { hits: 'others', radius: '12' } },
  DA_Kayle19: { 0: { n: 6, hits: 'target' }, add: [{ find: /dealing ([\d/]+) \(AP\) to all enemies within/, type: 'magic', hits: 'area', radius: '2' }] },
  DA_Locke19: { 0: { n: 3, hits: 'target' } },
  DA_Wukong19: { 0: { hits: 'area', radius: '2' } },
  DA_Rell19: { 0: { ticks: 3, form: 1 }, 1: { form: 0, hits: 'target' }, 2: { form: 0 } },
  DA_DrMundo19: { 0: { ticks: 5 }, healShare: 0.2 },
  DA_LeeSin19: { 2: { from: 2 } },
  DA_Janna19: { 0: { hits: 'close', count: 3 }, 1: { once: 4, hits: 'all' } },
  DA_Vladimir19: { 0: { hits: 'close', count: 3 }, 1: { every: 5 } },
  DA_Yasuo19: { 1: { every: 3 }, 2: { every: 3 } },
  DA_AkaliKDA19: { 1: { every: 3 } },
  DA_MissFortune19: { 0: { hits: 'bounce', ramp: [1, .7, .49, .343, .24, .2, .2, .2, .2, .2, .2, .2] } },
  DA_Nidalee19: { 0: { ramp: [1, 1.4, 1.8, 2.2], form: 1 }, 1: { form: 0 }, 2: { form: 0, n: 3 } },
  DA_Zeri19: { 0: { n: 6, hits: 'line' } },
  DA_BaronNashor19: { 0: { hits: 'split', radius: '12' }, 1: { radius: '12' }, 2: { n: 32 } },
  DA_Sona19: { 0: { radius: '12' } },
  DA_Yorick19: { 1: { radius: '2' } },
  DA_Gwen19: { 0: { hits: 'line' }, add: [{ find: /\+ ([\d/]+) \(AP\) split/, type: 'magic', hits: 'split', radius: '2' }] },
  DA_Swain19: { 0: { ticks: 45, once: 1 } },
  DA_Aphelios19: { 0: { hits: 'close', count: 3 } },
};

export function parseAbility(text, id) {
  let t = text.replace(/\u00a0/g, ' ');
  const act = t.search(/Active:/); if (act >= 0) t = t.slice(act + 7); else if (/^\s*Passive:/.test(t)) return { passiveOnly: true, damage: [] };
  t = t.split(/\n?\s*(?:Passive:|[A-Z][\w/ ]* Upgrade:|Quest:|Superstar:|Rising Star:)/)[0];
  // "120/185/285 (105/160/240 AD + 15/25/45 AP) physical damage" -> parts with their own scaling
  const amount = m => {
    const inner = m[3] ?? m[1] + (m[2] ?? ''), parts = [];
    if (/^\s*(AD|AP)\s*$/.test(inner)) parts.push({ v: m[1], pct: m[2], by: inner.trim() });
    else for (const q of inner.matchAll(new RegExp(NUM + String.raw`\s*(AD|AP|max Health|Armor|MR)?`, 'g'))) parts.push({ v: q[1], pct: q[2], by: q[3] ?? 'flat' });
    return parts;
  };
  const A = String.raw`(?:${NUM}\s*)?(?:\(([^)]*)\)\s*)?`, out = { damage: [], heal: null, shield: null, stun: 0 };
  for (const s of t.split(/(?<=[.!])\s+(?=[A-Z])/)) {
    let first = true;
    if (/\binstead\b/.test(s) && out.damage.length) continue; // an alternative to the hit before it
    for (const m of s.matchAll(new RegExp(A + String.raw`(?:bonus |extra )?(physical|magic|true)? ?damage\b(?=((?:[^.,]|\.\d)*))`, 'g'))) {
      if (!m[1] && !m[3]) continue; if (m[2] && !m[3]) continue; // "20% bonus damage" is not a hit
      const parts = amount(m); if (!parts.length) continue;
      const before = s.slice(0, m.index), after = (m[5] ?? '').split(/\band (?=\(?\d)/)[0], around = first ? before + ' ' + after : after;
      const n = /\beach\b/.test(before) ? +(/\b(\d+)(?:\/\d+)*\s+(?:[a-z-]+ ){0,2}(?:shots|times|missiles|bullets|feathers|streams|rocks|swords|lasers|blasts|bombs|arrows|beams|orbs|hits)/i.exec(before)?.[1] ?? 1) : 1;
      const rad = /(\d+(?:\/\d+)*) hex/i.exec(around)?.[1], line = /\bline\b/i.test(around), all = /all (other )?enemies(?! (within|in|hit))/i.test(after);
      const aoe = /adjacent|within|radius|cone|circle|area|enemies hit|to enemies|nearby enemies/i.test(around);
      const over = /over (\d+(?:\.\d+)?) seconds/.exec(after)?.[1], per = /(?:each|per|every) second/i.test(around);
      const hits = /split/i.test(around) ? 'split' : /^\s*to (all )?other enemies/i.test(after) ? 'others' : line ? 'line' : all ? 'all' : aoe && !/^\s*to the (current )?target/.test(after) ? 'area' : 'target';
      out.damage.push({ parts, type: m[4] ?? out.damage.at(-1)?.type ?? 'magic', n, hits, radius: rad ?? '1', over: over ? +over : 0, per });
      first = false;
    }
    let h; if (!out.heal && (h = new RegExp(String.raw`(?:Heal|healing|restoring|Restore)\s+(?:for )?` + A).exec(s)) && (h[1] || h[3]) && !/of (the )?damage/.test(s.slice(h.index, h.index + h[0].length + 25))) {
      const parts = amount(h); if (parts.length) out.heal = { parts, each: +(/(\d+) seconds/.exec(s)?.[1] ?? 1), perSecond: /each second|per second/.test(s) };
    }
    if (!out.shield && (h = new RegExp(A + String.raw`Shield`).exec(s)) && (h[1] || h[3])) out.shield = { parts: amount(h), dur: +(/Shield[^.]*? for (\d+(?:\.\d+)?)/.exec(s)?.[1] ?? 4) };
    if (!out.stun && (h = new RegExp(String.raw`(?:Stun\w*|knock\w* up)[^.]*? for ${NUM}`, 'i').exec(s))) out.stun = h[1];
  }
  const fix = READINGS[id];
  if (fix) {
    out.damage.forEach((d, k) => Object.assign(d, fix[k]));
    for (const { find, ...how } of fix.add ?? []) { const v = find.exec(t)?.[1]; if (v) out.damage.push({ parts: [{ v, pct: '', by: 'AP' }], n: 1, radius: '1', over: 0, per: false, ...how }); }
    if (fix.healShare && out.heal) out.heal.share = fix.healShare;
    if (fix.stunAll) out.stunAll = true;
    const next = /next (\d+) attacks/i.exec(t)?.[1], as = /([\d/]+)% (?:\([^)]*\) )?Attack Speed/.exec(t)?.[1];
    if (next || out.damage.some(d => d.attacks)) out.attacks = { next: next ? +next : Infinity, as: next ? as : null, seconds: out.damage.find(d => d.seconds)?.seconds ?? Infinity };
  }
  return out;
}
export const READING_IDS = Object.keys(READINGS);

export function standinCast(text, id) {
  const p = parseAbility(text, id);
  if (p.passiveOnly || (!p.damage.length && !p.heal && !p.shield && !p.stun)) return null;
  const total = (S, u, parts) => parts.reduce((a, q) => {
    const x = pick(q.v, u.star);
    if (q.by === 'max Health') return a + u.maxHp * x / 100;
    if (q.by === 'Armor' || q.by === 'MR') return a + u.s[q.by.toLowerCase()] * x / 100;
    return q.pct ? a : a + (q.by === 'AD' ? S.ad(u, x) : q.by === 'AP' ? S.ap(u, x) : x);
  }, 0);
  return {
    noTarget: !p.damage.length && !p.stun, parsed: p, time: READINGS[id]?.time, at: READINGS[id]?.at,
    run(S, u, t) {
      if (p.shield) S.shield(u, u, total(S, u, p.shield.parts), p.shield.dur);
      if (p.heal) { const go = () => S.heal(u, u, total(S, u, p.heal.parts) * (p.heal.share ?? 1)); if (p.heal.perSecond) S.every(u, 1, go, p.heal.each); else go(); }
      if (!t) return;
      const others = (d, from) => S.enemiesNear(u, +pick(d.radius, u.star), from.hex).filter(e => e !== from);
      const who = (d, t) => {
        if (t.dead && d.hits !== 'close' && d.hits !== 'all') { if (!u.target) return []; t = u.target; }
        switch (d.hits) {
          case 'all': return S.enemies(u);
          case 'line': return [...new Set([t, ...S.onLine(u, t, 3)])];
          case 'area': case 'split': return S.enemiesNear(u, +pick(d.radius, u.star), t.hex);
          case 'others': { const l = others(d, t); return d.count ? S.nearest(t, l, d.count) : l; }
          case 'close': return S.nearest(u, S.enemies(u).filter(e => S.targetable(e)), d.count);
          case 'healthiest': return S.enemies(u).sort((a, b) => b.hp - a.hp).slice(0, d.count);
          case 'bounce': { const l = S.enemies(u); return l.length ? [l[(S.rand() * l.length) | 0]] : []; }
          default: return [t];
        }
      };
      const land = (d, t, mult = 1, kind = 'ability') => {
        const amt = total(S, u, d.parts), l = amt > 0 ? who(d, t) : [];
        for (const e of l) S.damage(u, e, amt * mult / (d.hits === 'split' ? l.length : 1), d.type, kind);
      };
      if (p.stun) for (const e of p.stunAll ? who(p.damage[0], t) : [t]) S.stun(u, e, pick(p.stun, u.star));
      if (p.attacks) empower(S, u, p, land);
      const nth = u.stats.casts;
      for (const d of p.damage) {
        if (d.attacks || (d.every && nth % d.every) || (d.once && nth !== d.once) || (d.from && nth < d.from) || (d.form !== undefined && nth % 2 !== d.form)) continue;
        const go = () => {
          if (d.over) { const k = Math.max(1, Math.round(d.over)); for (let j = 0; j < k; j++) S.after((j + 1) * d.over / k, () => land(d, t, d.n / k)); }
          else if (d.per) for (let j = 0; j < (d.ticks ?? 3); j++) S.after(j + 0.01, () => land(d, t, d.n));
          else { const m = d.ramp ?? Array(d.n).fill(1); m.forEach((x, j) => S.after(j * Math.min(0.1, 1.5 / m.length), () => land(d, t, x))); }
        };
        if (S.range(u) > 1) S.projectile(u, t, go); else go();
      }
    },
  };
}
/** The next few attacks (or every attack for some seconds) hit with the ability's damage instead. */
function empower(S, u, p, land) {
  const { next, as, seconds } = p.attacks, bonus = as ? pick(as, u.star) / 100 : 0;
  if (!u.empowered) {
    u.empowered = { left: 0, until: -1, bonus: 0 };
    S.on(u, 'attack', a => {
      const E = u.empowered; if (E.left <= 0 || S.time > E.until) return;
      if (--E.left <= 0 && E.bonus) { S.mod(u, 'as', -E.bonus); E.bonus = 0; }
      const extra = p.damage.some(d => d.extra), amount = a.amount;
      a.hits = v => { if (extra) S.damage(u, v, amount, 'physical', 'attack'); for (const d of p.damage) if (d.attacks) for (let k = 0; k < (d.each ?? 1); k++) land(d, v); if (!u.dead) S.fire(u, 'hit', v, a); };
    });
  }
  const E = u.empowered; E.left = next; E.until = S.time + seconds;
  if (bonus && !E.bonus) { E.bonus = bonus; S.mod(u, 'as', bonus); }
}
