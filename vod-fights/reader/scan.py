"""Step 1: every bar in every frame, followed through the fight.

python3 scan.py fight.json work_folder
fight.json: {"video", "start", "end" (seconds in the video), "zero" (fight start, seconds), "board" (a fight file),
             "colours": {"a": "g", "b": "r"},
             "fps": 60, "from_still": true}         (both optional, for set_off.py: every frame of a 60 fps recording,
             and units followed from 0.33s before zero, while they still stand on their hexes)
Writes work_folder/bars.json: per unit, per frame [time, x, y, health low, high, mana low, high, how].
"""
import json
import os
import subprocess
import sys
from multiprocessing import Pool

import cv2
import numpy as np

import bars
import board_fit as bf

CROP = (430, 40, 1700, 1100)
STEP = 8                    # a full search every 8 frames, a local one in between


def frame(work, i):
    return cv2.imread(f'{work}/f/{i:05d}.jpg')


def anchor(q):
    work, i = q
    return bars.find(frame(work, i))


def one(q):
    """Read every bar of a frame. Bars are searched near where the two neighbouring full searches found them."""
    work, i, near = q
    a = frame(work, i)
    D = bars.find(a, near)
    out = []
    for k, d in enumerate(D):
        r = bars.read(a, d[0], d[1], bars.hidden(d, D[:k] + D[k + 1:], True))
        out.append((d, r))
    return out


def held(q):
    """Read bars whose badge is covered, at the place they were last seen."""
    work, i, want, seen = q
    a = frame(work, i)
    out = []
    for name, pts, star in want:
        rest = seen + [[*w[1][0], w[2], 0] for w in want if w[0] != name]
        best = None
        for x, y in pts:
            r = bars.read(a, x, y, bars.hidden([x, y, star, 0], rest, False))
            if best is None or r['seen'] > best[2]['seen'] + .02:
                best = (x, y, r)
        r = best[2]
        if r['seen'] < .6:                                # not a bar we can trust here
            r['h'] = r['m'] = (0., float(bars.W))
        out.append((name, best))
    return i, out


def main(cfg, work):
    c = json.load(open(cfg))
    FPS = c.get('fps', 30)
    board = json.load(open(c['board']))
    os.makedirs(work + '/f', exist_ok=True)
    n = round((c['end'] - c['start']) * FPS)
    if len(os.listdir(work + '/f')) < n:
        x, y, w, h = CROP
        subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(c['start']), '-i', os.path.expanduser(c['video']), '-frames:v', str(n),
                        '-vf', f'fps={FPS},scale=2560:1440:flags=lanczos,crop={w}:{h}:{x}:{y}', '-q:v', '2', '-start_number', '0', f'{work}/f/%05d.jpg'], check=True)
    N = len(os.listdir(work + '/f'))
    with Pool() as p:
        ks = sorted(set(range(0, N, STEP)) | {N - 1})
        if os.path.exists(work + '/anchors.json'):
            A = {int(k): v for k, v in json.load(open(work + '/anchors.json')).items()}
        else:
            A = dict(zip(ks, p.map(anchor, [(work, i) for i in ks], chunksize=2)))
            json.dump(A, open(work + '/anchors.json', 'w'), default=float)
        jobs = []
        for i in range(N):
            near = A[i // STEP * STEP] + A[min(N - 1, (i // STEP + 1) * STEP)]
            uniq = []
            for d in near:
                if all(abs(d[0] - u[0]) + abs(d[1] - u[1]) > 16 for u in uniq):
                    uniq.append(d)
            jobs.append((work, i, uniq))
        F = p.map(one, jobs, chunksize=8)
    t = lambda i: round(c['start'] + i / FPS - c['zero'], 3)
    z0 = round((c['zero'] - c['start']) * FPS)

    # name the bars from the board, in the last frame before the fight with the most bars in place
    U = []
    for side in 'ab':
        for u in board[side]['units']:
            nm = u['champion'] + ' (' + side + ')'
            while any(v['name'] == nm for v in U):
                nm += "'"
            hx = bf.side(side, u['row'], u['col'])
            bx, by = bf.bar_at(*hx, bf.HEIGHT.get(u['champion'], .95))
            U.append(dict(name=nm, star=u.get('star', 1), col=c['colours'][side], want=(bx - 42 - CROP[0], by - CROP[1])))
    best = None
    for i in range(max(0, z0 - 20), z0 + 1):
        free = [d for d, r in F[i]]
        got = {}
        cand = sorted((float(np.hypot(d[0] - u['want'][0], d[1] - u['want'][1])), k, j) for k, u in enumerate(U)
                      for j, (d, r) in enumerate(F[i]) if d[2] == u['star'] and r['col'] in (u['col'], '?'))
        for q, k, j in cand:
            if q < 75 and k not in got and j not in got.values():
                got[k] = j
        if best is None or len(got) >= len(best[1]) + bool(c.get('from_still')):
            best = (i, got)
    i0, got = best
    print('bars named at', t(i0), ':', len(got), 'of', len(U), [U[k]['name'] for k in range(len(U)) if k not in got])
    T = {}
    for k, u in enumerate(U):
        d = F[i0][got[k]][0] if k in got else None
        T[u['name']] = dict(star=u['star'], col=u['col'], xy=(d[0], d[1]) if d else None, last=i0, rows={}, v=(0, 0))

    # follow them
    for i in range(i0, N):
        D = F[i]
        P = []
        for nm, q in T.items():
            if q['xy'] is None:
                continue
            gap = i - q['last']
            for j, (d, r) in enumerate(D):
                if d[2] != q['star'] or r['col'] not in (q['col'], '?'):
                    continue
                dist = float(np.hypot(d[0] - q['xy'][0], d[1] - q['xy'][1]))
                if dist <= 14 + (20 if i < i0 + 30 else 9) * min(gap, 8 if i < i0 + 30 else 6):
                    P.append((dist, nm, j))
        used, done = set(), set()
        for dist, nm, j in sorted(P):
            if nm in done or j in used:
                continue
            done.add(nm)
            used.add(j)
            d, r = D[j]
            T[nm]['xy'] = (d[0], d[1])
            T[nm]['last'] = i
            T[nm]['rows'][i] = (d[0], d[1], r, 'seen')
        # a bar that jumped: one lost unit and one new bar that fit each other
        for j, (d, r) in enumerate(D):
            if j in used:
                continue
            lost = [nm for nm, q in T.items() if nm not in done and q['star'] == d[2] and r['col'] == q['col'] and i - q['last'] <= 90]
            fit = []
            for nm in lost:
                R = T[nm]['rows'].get(T[nm]['last'])
                if R is None or abs(sum(R[2]['h']) / 2 - sum(r['h']) / 2) < 12:
                    fit.append(nm)
            if len(fit) == 1:
                nm = fit[0]
                T[nm]['xy'] = (d[0], d[1])
                T[nm]['last'] = i
                T[nm]['rows'][i] = (d[0], d[1], r, 'jumped')
                done.add(nm)
                used.add(j)

    # frames where a badge was covered: read the bar where it stood, if anything of it is still visible
    jobs = {}
    for nm, q in T.items():
        if q['xy'] is None:
            continue
        ks = sorted(q['rows'])
        for i in range(i0, min(N, ks[-1] + 45)):
            if i in q['rows']:
                continue
            a = [k for k in ks if k < i]
            b = [k for k in ks if k > i]
            if not a:
                continue
            A = q['rows'][a[-1]]
            pts = [(A[0], A[1])]
            if b:
                B = q['rows'][b[0]]
                if abs(A[0] - B[0]) + abs(A[1] - B[1]) > 1:
                    f = (i - a[-1]) / (b[0] - a[-1])
                    pts += [(B[0], B[1]), (round(A[0] + f * (B[0] - A[0])), round(A[1] + f * (B[1] - A[1])))]
            jobs.setdefault(i, []).append((nm, pts, q['star']))
    with Pool() as p:
        for i, out in p.imap_unordered(held, [(work, i, w, [d for d, r in F[i]]) for i, w in jobs.items()], chunksize=4):
            for nm, (x, y, r) in out:
                T[nm]['rows'][i] = (x, y, r, 'held')

    out = {}
    for nm, q in T.items():
        if q['xy'] is None:
            continue
        champ = nm.split(' (')[0]
        rows = []
        for i in sorted(q['rows']):
            x, y, r, how = q['rows'][i]
            rows.append([t(i), int(x), int(y), *r['h'], *r['m'], r['shield'], r['lost'], r['seen'], r['free'], how])
        out[nm] = dict(star=q['star'], rows=rows)
    # bars that belong to nobody on the board (summons, dummies)
    json.dump(dict(cfg=c, crop=CROP, units=out), open(work + '/bars.json', 'w'), default=float)
    for nm, u in out.items():
        R = u['rows']
        s = [r for r in R if r[-1] != 'held']
        ok = lambda a, b: sum(1 for r in R if r[b] - r[a] < 1) / len(R)
        print(f"{nm:18s} {R[0][0]:6.2f} to {s[-1][0]:6.2f}  badge seen {len(s) / len(R):4.0%}  Health exact {ok(3, 4):4.0%}  Mana exact {ok(5, 6):4.0%}")


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
