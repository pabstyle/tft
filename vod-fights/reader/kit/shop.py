"""The shop each time it changes: python3 shop.py start end [start end ...]

Shows when agrim bought something that never stands on the board, such as the five Mystical Instruments. Keep a call
to about 150 seconds of video. Two times close together where one card is gone mean it was bought.
"""
import sys
from clip import *

kept, w = [], list(map(float, sys.argv[1:]))
for a, b in zip(w[::2], w[1::2]):
    for t, f in scan(a, b, 480, 925, 1000, 146, fps=2):
        s = cv2.resize(f, (100, 15), interpolation=3).astype(int)
        if f.std() >= 25 and all(np.abs(s - q).mean() > 7 for _, _, q in kept[-6:]): kept.append((t, f, s))
sheet('shop.jpg', [label(cv2.resize(f, (640, 93), interpolation=3), int(t), .6) for t, f, _ in kept], 3)
