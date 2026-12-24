"""Draw every hex's number on the boards, to check rows and columns by eye: python3 grid.py STILLS out.jpg 2-1 2-2 ...

STILLS is the folder with the board_<round>.jpg files from board.py. Green is agrim's side, red the enemy's, both counted
from their own view (23 is row 2, column 3). Go by a unit's feet, not its bar: items lift the bar, and 3 star units are bigger.
"""
import os, sys
import cv2, numpy as np

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import board_fit

stills, name, *rounds = sys.argv[1:]
out = []
for k in rounds:
    f = cv2.imread(f'{stills}/board_{k}.jpg')[:1080].copy()
    for r in range(-3, 5):
        for c in range(1, 8):
            p = board_fit._m(0) @ np.array([*board_fit.pos(r, c), 1.]); x, y = (p[:2] / p[2] * .75).astype(int)
            text, colour = (f'{r}{c}', (0, 255, 0)) if r >= 1 else (f'{1 - r}{8 - c}', (80, 80, 255))
            cv2.circle(f, (x, y), 4, colour, -1)
            for ink, thick in (((0, 0, 0), 4), ((255, 255, 255), 1)): cv2.putText(f, text, (x - 12, y + 20), 0, .55, ink, thick)
    cv2.putText(f, k, (440, 100), 0, 1, (0, 255, 255), 2); out.append(f[70:800, 430:1450])
if len(out) % 2: out.append(out[0] * 0)
cv2.imwrite(name, np.vstack([np.hstack(out[i:i + 2]) for i in range(0, len(out), 2)]), [1, 86])
