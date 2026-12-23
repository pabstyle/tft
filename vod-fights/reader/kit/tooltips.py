"""Tooltips agrim opened next to the trait list: python3 tooltips.py start end

These hold counts that aren't on the board: instruments collected, Damage Dealt so far, Woven Magic, Bling and so on.
"""
import sys
from clip import *

kept, last = [], None
for t, f in scan(float(sys.argv[1]), float(sys.argv[2]), 210, 180, 480, 560):
    g = f[20:330, 60:360].astype(int)
    if np.median(g) >= 42 or (g.min(2) > 150).mean() <= .015: continue
    if last is None or np.abs(last.astype(int) - f).mean() > 9: kept.append((t, f))
    last = f
sheet('tooltips.jpg', [label(cv2.resize(f, (360, 420), interpolation=3), int(t), .7) for t, f in kept[:40]], 8, 82)
