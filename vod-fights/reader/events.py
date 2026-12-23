"""Step 2: turn the bar readings into a list of what happened.

python3 events.py work_folder/bars.json champions.json out_folder
"""
import csv
import json
import os
import sys

import numpy as np

W = 84
ATTACK = {'Tank': 5, 'Caster': 7}             # Mana per attack by role; everyone else 10


def smooth(v, ok):
    """Median of three over the readable frames next to each other."""
    o = v.copy()
    for i in range(1, len(v) - 1):
        if ok[i - 1] and ok[i] and ok[i + 1]:
            o[i] = np.median(v[i - 1:i + 2])
    return o


def blips(v, ok, big, longest=36):
    """Something passing over a bar (a dragged item, the mouse) reads as a jump that soon undoes itself. Mark it unreadable."""
    ok = ok.copy()
    k = np.flatnonzero(ok)
    i = 1
    while i < len(k):
        a = v[k[i - 1]]
        if abs(v[k[i]] - a) >= big:
            for j in range(i + 1, len(k)):
                if k[j] - k[i] > longest:
                    break
                if -2 <= v[k[j]] - a <= 5:
                    ok[k[i]:k[j]] = False
                    i = j
                    break
        i += 1
    return ok


def steps(t, v, ok, thr):
    """Changes in a line that is flat between events: (time, before, after, gap before it was readable again)."""
    out = []
    k = np.flatnonzero(ok)
    if len(k) < 4:
        return out
    i = 0
    base = v[k[0]]
    while i < len(k) - 1:
        i += 1
        now = v[k[i]]
        if abs(now - base) < thr:
            base = base * .7 + now * .3 if abs(now - base) < thr * .6 else base
            # a slow drift still has to be noticed
            continue
        nxt = v[k[i + 1]] if i + 1 < len(k) else now
        if abs(nxt - base) < thr and k[min(i + 1, len(k) - 1)] - k[i] <= 2:      # one odd frame
            continue
        # let a change that takes two frames settle
        j = i
        while j + 1 < len(k) and k[j + 1] - k[j] == 1 and abs(v[k[j + 1]] - v[k[j]]) >= thr * .8 and j - i < 2 \
                and np.sign(v[k[j + 1]] - v[k[j]]) == np.sign(now - base):
            j += 1
        out.append((t[k[i]], float(base), float(v[k[j]]), float(t[k[i]] - t[k[i - 1]])))
        base = v[k[j]]
        i = j
    return out


def main(path, champs, out):
    d = json.load(open(path))
    C = json.load(open(champs))
    C = {c['name']: c for c in (C if isinstance(C, list) else C.get('champions', C))} if not isinstance(C, dict) or 'champions' in C else \
        {c['name']: c for c in C.values() if isinstance(c, dict) and 'name' in c}
    board = json.load(open(d['cfg']['board']))
    roster = [(s, u) for s in 'ab' for u in board[s]['units']]
    os.makedirs(out, exist_ok=True)
    E, series, info = [], [], {}
    side_pop = {s: bool(board[s].get('options', {}).get('instruments')) for s in 'ab'}
    for (nm, U), (side, ru) in zip(d['units'].items(), roster):
        R = U['rows']
        c = C.get(ru['champion'], {})
        st = c.get('stats', {})
        star = ru.get('star', 1)
        hp = (st.get('hp') or [0, 0, 0])[star - 1]
        mm = st.get('max_mana') or 0
        role = c.get('role', '').split(' ')[-1]
        helm = 1.15 if 'Adaptive Helm' in ru.get('items', []) else 1
        apx = ATTACK.get(role, 10) * helm / mm * W if mm else 0
        t = np.array([r[0] for r in R])
        hl, hh, ml, mh = (np.array([r[i] for r in R], float) for i in (3, 4, 5, 6))
        seen, free = np.array([r[9] for r in R]), np.array([r[10] for r in R])
        how = np.array([r[11] for r in R])
        # when is the bar still there? a badge, or enough of an uncovered bar
        there = (how != 'held') | ((seen > .75) & (free > .25))
        last = int(np.flatnonzero(there)[-1])
        hidden_after = bool((free[last + 1:] < .25).any()) if last + 1 < len(R) else False
        okh, okm = (hh - hl < 1) & there, (mh - ml < 1) & there
        okh[last + 1:] = False
        okm[last + 1:] = False
        raw_h, raw_m = (hl + hh) / 2, (ml + mh) / 2
        okh = blips(raw_h, okh, 30)
        okm = blips(raw_m, okm, 15) & (okh | (raw_h < 84.5))
        h, m = smooth((hl + hh) / 2, okh), smooth((ml + mh) / 2, okm)
        end = R[-1][0]
        died = None if last >= len(R) - 3 and end >= d['cfg']['end'] - d['cfg']['zero'] - .2 else float(t[last] + 1 / 30)
        info[nm] = dict(star=star, max_health=hp, max_mana=mm, attack_px=round(apx, 1), died=died, death_hidden=hidden_after,
                        health_read=round(float(okh[:last + 1].mean()), 3), mana_read=round(float(okm[:last + 1].mean()), 3))
        if died is not None:
            E.append(dict(t=died, unit=nm, what='death', note='covered at the end, time uncertain' if hidden_after else ''))
        for tt, a, b, gap in steps(t, h, okh, .6):
            E.append(dict(t=float(tt), unit=nm, what='health down' if b < a else 'health up', px=round(b - a, 2), amount=round((b - a) / W * hp),
                          note=f'covered for {gap:.2f}s before' if gap > .07 else ''))
        cast_at = []
        for tt, a, b, gap in steps(t, m, okm, .6):
            note = f'covered for {gap:.2f}s before' if gap > .07 else ''
            if b < a - 8 and b < 25:
                E.append(dict(t=float(tt), unit=nm, what='cast', px=round(b - a, 2), note=note))
                cast_at.append(tt)
                continue
            if b < a:
                E.append(dict(t=float(tt), unit=nm, what='mana down', px=round(b - a, 2), note=note))
                continue
            what = 'mana up'
            full = b > W - 1
            if apx and not gap > .07:
                if role != 'Tank' and b - a > .62 * apx:
                    what = 'attack'
                elif role == 'Tank' and .8 * apx < b - a < 1.35 * apx:
                    what = 'attack?'
                elif full and b - a > 1.6:
                    what = 'attack?'
            if side_pop[side] and abs(tt - 3 * round(tt / 3)) < .08 and tt > 2.5 and b - a > 2.5:
                what = 'beach pop'
            E.append(dict(t=float(tt), unit=nm, what=what, px=round(b - a, 2), amount=round((b - a) / W * mm, 1), note=(note + ' full').strip() if full else note))
        for i in range(last + 1):
            f = lambda lo, hi, mx: ('', round(lo / W * mx, 1), round(hi / W * mx, 1)) if hi - lo >= 1 else (round((lo + hi) / 2 / W * mx, 1), '', '')
            series.append([round(float(t[i]), 3), nm, R[i][1] + d['crop'][0], R[i][2] + d['crop'][1], *(f(hl[i], hh[i], 100)), *(f(ml[i], mh[i], 100)),
                           R[i][7], R[i][11]])
    E.sort(key=lambda e: e['t'])
    json.dump(dict(units=info, events=E), open(out + '/events.json', 'w'), indent=0, default=float)
    with open(out + '/bars.csv', 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow('time unit x y health_pct health_low health_high mana_pct mana_low mana_high shield_px how'.split())
        w.writerows(series)
    for nm, i in info.items():
        print(f"{nm:16s} died {i['died'] if i['died'] is None else round(i['died'], 2)}{' (covered)' if i['death_hidden'] else ''}  "
              f"Health read {i['health_read']:.0%}  Mana read {i['mana_read']:.0%}  casts {[round(e['t'], 2) for e in E if e['unit'] == nm and e['what'] == 'cast']}")
    return E


if __name__ == '__main__':
    main(*sys.argv[1:4])
