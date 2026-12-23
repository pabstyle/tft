"""Where every unit stands just before it moves: python3 start.py reader_folder 2-1 2-2 ...

read_all.sh's first frame is the fight's zero, and by then most units have walked for 0.05 to 0.15s. This finds each
unit's bar in the frames from 0.4s before zero, while everyone still stands on their hex, and writes
read/<round>/start.json: unit -> [x, y, seconds]. paths.py uses it when it lies next to bars.json.
"""
import sys
sys.path.insert(0, sys.argv[1])
from clip import *
import bars

X, Y = 430, 40  # scan.py's crop
def one(k):
    units = json.load(open(f'read/{k}/bars.json'))['units']; left = {n: d['rows'][0] for n, d in units.items() if d['rows']}
    seen = {n: [] for n in left}
    for t in (-.4, -.3, -.2, -.1, -.067, -.033):
        D = [(b[0] - X, b[1] - Y) for b in bars.find(cv2.resize(frame(ZEROS[k] + t), (2560, 1440), interpolation=cv2.INTER_CUBIC))]
        pairs = sorted((float(np.hypot(r[1] - x, r[2] - y)), n, i) for n, r in left.items() for i, (x, y) in enumerate(D))
        used = set()
        for d, n, i in pairs:
            if d > 75: break
            if n in used or i in used: continue
            used |= {n, i}; seen[n].append((t, *D[i]))
    out = {}
    for n, S in seen.items():                       # the place it holds for at least two frames in a row
        for a, b in zip(S, S[1:]):
            if np.hypot(a[1] - b[1], a[2] - b[2]) < 3: out[n] = [round(float(b[1]), 1), round(float(b[2]), 1), b[0]]
    json.dump(out, open(f'read/{k}/start.json', 'w'))
    moved = [np.hypot(left[n][1] - v[0], left[n][2] - v[1]) for n, v in out.items()]
    return k, len(left), len(out), [n for n in left if n not in out], round(float(np.median(moved or [0]))), round(float(max(moved or [0])))
for r in ThreadPoolExecutor(3).map(one, sys.argv[2:]): print(*r)
