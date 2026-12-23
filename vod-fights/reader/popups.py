"""Step 3: read the damage and healing numbers that pop up (only the player's own team has them).

python3 popups.py work_folder
Writes work_folder/popups.json: [first time, last time, value, kind, crit, x, y, frames it was read in, agreement, height at first, seen late, may be cut].
"""
import json
import os
import sys
from collections import Counter, defaultdict
from multiprocessing import Pool

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
COL = {'physical': (68, 138, 231), 'magic': (191, 178, 65), 'heal': (111, 253, 99)}
TOL = 58
K = np.ones((3, 3), np.uint8)
_im = cv2.imread(HERE + '/templates/digits.png', 0).astype(np.float32) / 255
NAME = open(HERE + '/templates/digits.txt').read().strip()
TPL = np.array([_im[:, 16 * i:16 * i + 16].ravel() for i in range(len(NAME))])
TPL = TPL - TPL.mean(1, keepdims=True)
TPL /= np.linalg.norm(TPL, axis=1, keepdims=True)


def glyphs(a):
    out = []
    dark = a.max(2) < 95
    for kind, c in COL.items():
        c = np.array(c)
        m = cv2.inRange(a, np.clip(c - TOL, 0, 255).astype(np.uint8), np.clip(c + TOL, 0, 255).astype(np.uint8))
        n, l, s, _ = cv2.connectedComponentsWithStats(m, connectivity=4)
        for i in range(1, n):
            x, y, w, h, ar = s[i]
            if not (11 <= h <= 48 and .22 * h <= w <= 3.6 * h and ar > .25 * w * h and x > 3 and y > 3
                    and x + w + 4 < a.shape[1] and y + h + 4 < a.shape[0]):
                continue
            r = (slice(y - 3, y + h + 4), slice(x - 3, x + w + 4))
            me = (l[r] == i).astype(np.uint8)
            near = cv2.dilate(me, K)
            ring = (cv2.dilate(near, K) > 0) & (near == 0)
            if dark[r][ring].mean() < .4:                 # digits have a dark outline
                continue
            q = a[y:y + h, x:x + w].astype(np.float32) - c.astype(np.float32)
            soft = np.clip(1 - np.sqrt((q ** 2).sum(2)) / 140, 0, 1).astype(np.float32) * (near[3:-4, 3:-4] > 0)
            cuts = [(0, w)]
            if w > .95 * h:                               # digits that touch: cut at the thinnest columns
                k = max(2, round(w / (.68 * h)))
                col = soft.sum(0)
                e = [0]
                for j in range(1, k):
                    m0 = round(j * w / k)
                    d0 = max(2, round(.17 * h))
                    e.append(m0 - d0 + int(col[m0 - d0:m0 + d0 + 1].argmin()))
                e.append(w)
                cuts = list(zip(e[:-1], e[1:]))
            got = []
            for u, v in cuts:
                if v - u < 3:
                    break
                p = soft[:, u:v]
                ys = np.flatnonzero(p.max(1) > .3)
                if not len(ys) or ys[-1] - ys[0] + 1 < .7 * h:
                    break
                p = p[ys[0]:ys[-1] + 1]
                g = cv2.resize(p, (16, 24), interpolation=cv2.INTER_AREA).ravel()
                g = g - g.mean()
                sc = TPL @ (g / (np.linalg.norm(g) + 1e-6))
                k = int(sc.argmax())
                if sc[k] < (.8 if len(cuts) == 1 else .74):
                    break
                got.append((kind, int(x + u), int(y + ys[0]), int(v - u), int(ys[-1] - ys[0] + 1), NAME[k], float(sc[k])))
            if len(got) == len(cuts):
                out += got
    return out


def beside(a, g, side):
    """Look for one more digit right next to a digit already read, where the outline test failed (bright background)."""
    kind, x, y, w, h = g[:5]
    c = np.array(COL[kind], np.float32)
    best = None
    for f in (.56, .62, .68, .74):
        ww = round(f * h)
        for gap in range(0, max(3, round(.2 * h)) + 1):
            x0 = x + w + gap if side > 0 else x - gap - ww
            if x0 < 0 or x0 + ww > a.shape[1]:
                continue
            for dy in (-1, 0, 1):
                p = a[max(0, y + dy):y + dy + h, x0:x0 + ww].astype(np.float32)
                if p.shape[0] < h - 1:
                    continue
                q = np.clip(1 - np.sqrt(((p - c) ** 2).sum(2)) / 140, 0, 1)
                if (q > .55).mean() < .22:
                    continue
                t = cv2.resize(q, (16, 24), interpolation=cv2.INTER_AREA).ravel()
                t = t - t.mean()
                sc = TPL @ (t / (np.linalg.norm(t) + 1e-6))
                k = int(sc.argmax())
                if NAME[k] != '+' and sc[k] > .8 and (best is None or sc[k] > best[6]):
                    best = (kind, x0, y + dy, ww, h, NAME[k], float(sc[k]))
    return best


def numbers(a):
    """Digits side by side, the same height and colour, make a number."""
    G = sorted(glyphs(a), key=lambda g: g[1])
    used, out = set(), []
    for i, g in enumerate(G):
        if i in used:
            continue
        s = [g]
        used.add(i)
        for j in range(i + 1, len(G)):
            o, p = G[j], s[-1]
            plus = 'heal' == g[0] and p[5] == '+'
            if j in used or o[0] != g[0] or o[1] - (p[1] + p[3]) > .32 * o[4]:
                continue
            if o[1] < p[1] + p[3] * .6:
                continue
            if plus or (abs(o[4] - p[4]) <= max(2, .13 * o[4]) and abs(o[2] + o[4] - p[2] - p[4]) <= max(2, .13 * o[4])):
                s.append(o)
                used.add(j)
        if g[4] >= 15:
            for sd in (-1, 1):
                for _ in range(2):
                    end = s[-1] if sd > 0 else s[0]
                    if len(s) > 3 or end[5] == '+':
                        break
                    o = beside(a, end, sd)
                    if o is None or any(j not in used and abs(G[j][1] - o[1]) < .4 * o[4] and abs(G[j][2] - o[2]) < .3 * o[4] for j in range(len(G))):
                        break
                    if any(abs(q[1] - o[1]) < .3 * o[4] and abs(q[2] - o[2]) < .3 * o[4] for q in G):
                        break
                    s = s + [o] if sd > 0 else [o] + s
        txt = ''.join(q[5] for q in s)
        if g[0] == 'heal' and not txt.startswith('+'):
            continue
        val = txt.lstrip('+')
        if not val or '+' in val or len(val) > 4:
            continue
        h = max(q[4] for q in s if q[5] != '+')
        x0, y0 = s[0][1], min(q[2] for q in s)
        crit = False
        if g[0] != 'heal':                               # the crit mark: a red and orange burst to the left
            r = a[max(0, y0 - h // 4):y0 + h, max(0, x0 - int(1.05 * h)):max(1, x0 - 3)].astype(int)
            if r.size:
                b = (r[..., 2] > 175) & (r[..., 1] > 50) & (r[..., 1] < 126) & (r[..., 0] < 82) & (r[..., 2] - r[..., 1] > 100)
                crit = bool(b.mean() > .11)
        out.append((val, g[0], crit, (x0 + s[-1][1] + s[-1][3]) / 2, y0 + h / 2, h, min(q[6] for q in s), x0, s[-1][1] + s[-1][3]))
    return out


def job(q):
    return q[1], numbers(cv2.imread(f'{q[0]}/f/{q[1]:05d}.jpg'))


def main(work):
    d = json.load(open(work + '/bars.json'))
    c = d['cfg']
    last = max(r[0] for u in d['units'].values() for r in u['rows'])
    i0 = round((c['zero'] - c['start']) * 30)
    i1 = min(len(os.listdir(work + '/f')), i0 + round(last * 30) + 1)
    with Pool() as p:
        R = dict(p.map(job, [(work, i) for i in range(i0, i1)], chunksize=8))
    T = []
    for i in range(i0, i1):
        for n in sorted(R[i], key=lambda n: -n[5]):
            best = None
            for t in T:
                g = i - t['i']
                if g < 1 or g > 6 or t['kind'] != n[1]:
                    continue
                q = t['seen'][-1]
                far = float(np.hypot(n[3] - q[3], n[4] - q[4]))
                same = n[0] == t['top']
                if far > (14 + 5 * g if same else 9 + 2 * g) or n[5] > q[5] * 1.25 and len(t['seen']) > 3:
                    continue
                if not same and not (n[0] in t['top'] or t['top'] in n[0] or len(n[0]) == len(t['top'])):
                    continue
                s = far + (0 if same else 20)
                if best is None or s < best[0]:
                    best = (s, t)
            if best:
                t = best[1]
                t['i'] = i
                t['seen'].append(n)
                t['votes'][n[0]] += n[6] * (1 + .35 * (len(n[0]) - 1)) * n[5]
                t['top'] = t['votes'].most_common(1)[0][0]
            else:
                T.append(dict(i0=i, i=i, kind=n[1], seen=[n], votes=Counter({n[0]: n[6] * (1 + .35 * (len(n[0]) - 1)) * n[5]}), top=n[0]))
    for t in T:                                          # digits get lost more often than invented, so a part counts for the whole
        n = Counter(q[0] for q in t['seen'])
        long = [v for v in n if n[v] >= 2] or list(n)
        t['top'] = max(long, key=lambda v: (sum(c * (1 if u == v else .6) for u, c in n.items() if u in v) + .5 * len(v), len(v)))
        t['whole'] = sum(c for u, c in n.items() if u in t['top'])
    T.sort(key=lambda t: t['i0'])
    M = []
    for t in T:                                          # the same number picked up again after something passed over it
        for u in reversed(M):
            a, b = u['seen'][-1], t['seen'][0]
            if u['kind'] == t['kind'] and 0 < t['i0'] - u['i'] <= (14 if t['top'] == u['top'] else 8) and np.hypot(a[3] - b[3], a[4] - b[4]) < 45 and b[5] <= a[5] * 1.1 \
                    and (t['top'] in u['top'] or u['top'] in t['top']):
                u['seen'] += t['seen']
                u['i'] = t['i']
                u['top'] = max(u['top'], t['top'], key=len)
                u['whole'] += t['whole']
                break
        else:
            M.append(t)
    # a piece of a number that is being read whole at the same moment
    def piece(t):
        a = t['seen'][0]
        for u in M:
            if u is t or u['kind'] != t['kind'] or len(u['top']) <= len(t['top']) or not (u['top'].startswith(t['top']) or u['top'].endswith(t['top'])):
                continue
            if u['i0'] - 6 <= t['i0'] <= u['i'] + 6:
                b = min(u['seen'], key=lambda q: abs(q[5] - a[5]))
                if min(abs(a[3] - q[3]) + abs(a[4] - q[4]) for q in u['seen']) < 60 and a[5] <= b[5] * 1.15:
                    return True
        return False
    T = [t for t in M if not piece(t)]
    # what the game draws over the numbers: bars and the items below them
    items = {}
    board = json.load(open(c['board']))
    for (nm, u), ru in zip(d['units'].items(), [u for s in 'ab' for u in board[s]['units']]):
        items[nm] = len(ru.get('items', []))
    hud = defaultdict(list)
    for nm, u in d['units'].items():
        for r in u['rows']:
            if r[-1] != 'held' or r[9] > .7:
                hud[round((r[0] + c['zero'] - c['start']) * 30)].append((r[1] - 28, r[2] - 10, r[1] + 88, r[2] + 17))
                if items[nm]:
                    hud[round((r[0] + c['zero'] - c['start']) * 30)].append((r[1] - 15, r[2] + 14, r[1] - 13 + 35 * items[nm], r[2] + 50))

    def cut(i, n):
        """Is there a place for another digit that is hidden behind a bar or an item?"""
        h, y = n[5], n[4]
        for a, b in ((n[7] - .75 * h, n[7] - 2), (n[8] + 2, n[8] + .75 * h)):
            for X0, Y0, X1, Y1 in hud[i]:
                if min(b, X1) - max(a, X0) > .3 * h and min(y + h / 2, Y1) - max(y - h / 2, Y0) > .25 * h:
                    return True
        return False
    tm = lambda i: round((i - i0) / 30 - (c['zero'] - c['start'] - i0 / 30), 3)
    out = []
    for t in T:
        k = len(t['seen'])
        if k < 4:
            continue
        agree = t['whole'] / k
        crit = sum(n[2] for n in t['seen']) >= .4 * k
        big = max(n[5] for n in t['seen'])
        late = t['seen'][0][5] < .8 * big or t['seen'][0][5] < 20   # numbers start large, so a small first sight means it was covered
        out.append([tm(t['i0']), tm(t['i']), int(t['top']), t['kind'], crit, round(t['seen'][0][3]), round(t['seen'][0][4]), k, round(agree, 2), t['seen'][0][5], late,
                    sum(cut(t['i0'] + j, n) for j, n in enumerate(t['seen']) if n[0] == t['top']) >= .7 * max(1, sum(n[0] == t['top'] for n in t['seen']))])
    json.dump(out, open(work + '/popups.json', 'w'))
    return out


if __name__ == '__main__':
    for r in main(sys.argv[1]):
        print(*r)
