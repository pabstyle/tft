"""Finds every unit's bar in a frame and reads its Health and Mana.

A bar is found by its star badge, which stays readable when Health and Mana are empty.
Every pixel column of a bar is sorted into fill, empty or covered, and a value is only
given when the edge of the fill is in plain sight. Otherwise the reading is a range.
All sizes are for a 2560x1440 recording.
"""
import os
import cv2
import numpy as np

cv2.setNumThreads(1)
HERE = os.path.dirname(os.path.abspath(__file__))
W = 84                      # inner width of a bar, in pixels
BADGES = ('bronze', 'silver', 'gold')
FOUND = .72                 # badge match needed; the best false match seen is 0.61

_tpl = {}
for _i, _n in enumerate(BADGES):
    _p = f'{HERE}/templates/{_n}.png'
    if os.path.exists(_p):
        _tpl[_i + 1] = (cv2.imread(_p), cv2.imread(f'{HERE}/templates/{_n}_mask.png', 0) // 255)


def find(a, near=None):
    """Every badge in the frame: [x, y, star, score], x and y being the bar's first fill pixel.

    `near` limits the search to 40 pixels around the given bars, which is far quicker.
    """
    if near is not None:
        out = []
        for x, y, star, _ in near:
            x0, y0 = max(0, x - 66), max(0, y - 50)
            c = a[y0:y + 62, x0:x + 42]
            if c.shape[0] > 32 and c.shape[1] > 28:
                out += [[d[0] + x0, d[1] + y0, d[2], d[3]] for d in find(c)]
        out.sort(key=lambda d: -d[3])
        keep = []
        for d in out:
            if all(abs(d[0] - k[0]) > 12 or abs(d[1] - k[1]) > 12 for k in keep):
                keep.append(d)
        return keep
    out = []
    for star, (t, m) in _tpl.items():
        r = cv2.matchTemplate(a, t, cv2.TM_CCOEFF_NORMED, mask=m)
        r[~np.isfinite(r)] = -1
        while True:
            _, v, _, p = cv2.minMaxLoc(r)
            if v < FOUND:
                break
            out.append([p[0] + 26, p[1] + 10, star, round(float(v), 3)])
            r[max(0, p[1] - 14):p[1] + 14, max(0, p[0] - 14):p[0] + 14] = -1
    out.sort(key=lambda d: -d[3])
    keep = []
    for d in out:
        if all(abs(d[0] - k[0]) > 12 or abs(d[1] - k[1]) > 12 for k in keep):
            keep.append(d)
    return keep


def classes(a, x, y):
    """Per column: Health class (g r o fill, n empty, w shield, y just-lost, x covered) and Mana class (b n x)."""
    pad = np.zeros((14, W, 3), np.int16)
    sub = a[max(0, y):y + 14, max(0, x):x + W].astype(np.int16)
    pad[:sub.shape[0], :sub.shape[1]] = sub
    sep = pad[7:8].mean(0)                              # dark line between Health and Mana
    h = np.median(pad[1:6], axis=0)
    m = pad[9:12].mean(0)
    B, G, R = h[:, 0], h[:, 1], h[:, 2]
    hc = np.full(W, 'x')
    hc[(B < 60) & (G < 50) & (R < 40) & (B >= R - 4)] = 'n'
    hc[(G > 90) & (G - R > 60) & (G - B > 60)] = 'g'
    hc[(R > 70) & (R - G > 55) & (R - B > 45) & (G < 60)] = 'r'
    hc[(R > 120) & (R - G > 55) & (G >= 60) & (B < 80)] = 'o'
    hc[(B > 130) & (G > 130) & (R > 130) & (abs(R - B) < 60)] = 'w'
    hc[(R > 170) & (G > 140) & (B < 170) & (R - B > 60)] = 'y'
    mb, mg, mr = m[:, 0], m[:, 1], m[:, 2]
    mc = np.full(W, 'x')
    mc[(mb < 65) & (mg < 60) & (mr < 45)] = 'n'
    mc[(mb > 110) & (mb - mr > 50) & (mg > 80)] = 'b'
    bad = sep.max(1) > 85
    hc[bad] = 'x'
    mc[bad & (mc != 'b')] = 'x'
    return hc, mc, pad


def edge(c, fill, strength):
    """Where the fill ends: (low, high). Equal numbers mean the edge itself is visible."""
    on = np.flatnonzero(np.isin(c, list(fill)))
    off = np.flatnonzero((c != 'x') & ~np.isin(c, list(fill)))
    lo = int(on[-1]) + 1 if len(on) else 0
    off = off[off >= lo]
    hi = int(off[0]) if len(off) else W
    early = np.flatnonzero((c != 'x') & ~np.isin(c, list(fill)))
    early = early[early < lo]
    if len(early) > 3:                                   # empty columns inside the fill: not one clean bar
        return 0., float(W)
    if hi - lo == 2:                                     # the edge falls across two blurred columns
        return lo + 1., lo + 1.
    if hi - lo > 1:
        return float(lo), float(hi)
    if lo in (0, W):
        return float(lo), float(lo)
    full = np.median(strength[max(0, lo - 8):lo])
    k = min(hi, W - 1)
    part = float(np.clip(strength[k] / full, 0, 1)) if full > 0 and k == lo else 0.
    last = float(np.clip(strength[lo - 1] / full, 0, 1)) if full > 0 else 1.
    v = round(lo - 1 + last + part, 2)
    return v, v


def read(a, x, y, hidden=None):
    """Read the bar at x, y. `hidden` marks columns lying under another bar."""
    hc, mc, p = classes(a, x, y)
    if hidden is not None:
        hc[hidden] = 'x'
        mc[hidden] = 'x'
    n = {c: int((hc == c).sum()) for c in 'gro'}
    col = max(n, key=n.get) if max(n.values()) else '?'
    for c in 'gro':                                      # a stray fill colour is something in front of the bar
        if c != col:
            hc[hc == c] = 'x'
    h = np.median(p[1:6], axis=0)
    s = {'g': h[:, 1] - h[:, 2], 'r': h[:, 2] - h[:, 1], 'o': h[:, 2] - h[:, 0], '?': h[:, 2] * 0}[col]
    m = p[9:12].mean(0)
    H = edge(hc, col, s)
    M = edge(mc, 'b', m[:, 0] - m[:, 2])
    free = np.ones(W, bool) if hidden is None else ~hidden
    seen = float(((hc != 'x') & (mc != 'x'))[free].mean()) if free.any() else 0.
    return dict(col=col, h=H, m=M, shield=int((hc == 'w').sum()), lost=int((hc == 'y').sum()),
                seen=round(seen, 2), free=round(float(free.mean()), 2))


def rect(b):
    return b[0] - 26, b[1] - 2, b[0] + W + 2, b[1] + 14


def hidden(b, others, own_badge):
    """Columns of bar b that lie under another bar.

    Where two bars overlap, the badge of the right-hand one sits in the shared part.
    If that badge is visible, the right-hand bar is in front; if not, the left-hand one is.
    """
    h = np.zeros(W, bool)
    x, y = b[0], b[1]
    for o in others:
        X0, Y0, X1, Y1 = rect(o)
        if Y1 <= y + 2 or Y0 >= y + 11 or X1 <= x or X0 >= x + W:
            continue
        front = o[3] > 0 if o[0] > x else not own_badge   # o[3] is 0 when its badge was not seen
        if front:
            h[max(0, X0 - x):max(0, X1 - x)] = True
    return h
