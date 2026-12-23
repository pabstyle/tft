"""The damage panel after each fight: python3 panels.py 2-1,2-2,...

Writes panels0.jpg and so on: up to two settled pictures per round and tab. The tab is told by which of the three icons at
the bottom is lit, because the heading alone mixes them up: 0 Dealt, 1 Blocked, 2 Shields and Healing.
Rows re-sort while agrim switches tabs, so only trust a picture whose numbers go down the list.
"""
import sys
from clip import *

TAB = ['Dealt', 'Blocked', 'Healing']
def one(k):
    ks = list(ZEROS); i = ks.index(k); z = ZEROS[k]
    end = min(z + 72, ZEROS[ks[i + 1]] - 1) if i + 1 < len(ks) else z + 40
    seen, last = {}, None
    for n, f in enumerate(crop(z + 10, end, 1560, 160, 340, 660, fps=1)):
        lit = [float(f[612:645, x:x + 56].mean()) for x in (77, 141, 205)]
        c, s = f[160:560, 40:330].astype(int), int(np.argmax(lit))
        if np.median(c) > 40 or (f[95:130, 0:165].max(2) > 130).mean() < .02 or max(lit) - sorted(lit)[1] < 4: last = None; continue
        if last and last[0] == s and np.abs(last[1] - c).mean() < 1.5:
            if not any(np.abs(q[1][160:560, 40:330].astype(int) - c).mean() < 4 for q in seen.get(s, [])): seen.setdefault(s, []).append((10 + n, f.copy()))
        last = (s, c)
    return [label(f, f'{k} {TAB[s]} {a}', .6) for s, v in sorted(seen.items()) for a, f in v[-2:]]
pics = [p for r in ThreadPoolExecutor(4).map(one, sys.argv[1].split(',')) for p in r]
print(len(pics), 'pictures')
for i in range(0, len(pics), 12): sheet(f'panels{i // 12}.jpg', pics[i:i + 12], 6, 84)
