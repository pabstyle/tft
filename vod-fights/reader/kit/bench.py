"""Everything that passes through agrim's item bench: python3 bench.py start end

Consumables (stat boosters, Ionic Spark's charms) only ever show here, in the few seconds before they're used, and
leave no mark on the champion afterwards. Charms have a purple background with sparkles. Two of them share an icon
(Fearless and Lucky, a red note), so read the tooltip in a still near that time: it also names the champion while
the charm is held over one. The label under each column is the next round.
"""
import sys
from clip import *

nxt = lambda t: next((k for k in ZEROS if ZEROS[k] > t), 'end')
A, kept = scan(float(sys.argv[1]), float(sys.argv[2]), 8, 258, 48, 430), []
for i, (t, f) in enumerate(A):
    if i + 1 < len(A) and np.abs(A[i + 1][1].astype(int) - f).mean() > 3: continue  # still changing
    s = f[::4, ::4].astype(int)
    if not kept or np.abs(s - kept[-1][2]).max(2).mean() > 3: kept.append((t, f, s))
sheet('bench.jpg', [np.vstack([label(cv2.resize(f, (72, 645)), int(t), .45), label(np.zeros((30, 72, 3), np.uint8), nxt(t), .5)]) for t, f, _ in kept], 27)
