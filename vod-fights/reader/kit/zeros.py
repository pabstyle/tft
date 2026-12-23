"""Find when each fight starts: python3 zeros.py start end

A fight starts (zero) on the first frame where the clock at the top shows 30, whose picture is clock_30.png.
Prints the times and writes zeros.jpg, the top bar at each one, to read the round off. Some planning phases also start
at 30, so keep only the ones that are fights of agrim's own, and put them in game.json. A fight that began while
agrim was watching another board has no zero. Do about 900 seconds of video a call.
"""
import sys
from clip import *

CLOCK = cv2.imread(HERE + '/clock_30.png', 0).astype(np.float32)
def on(f): return cv2.matchTemplate(cv2.cvtColor(f[2:36, 382:430], 6).astype(np.float32), CLOCK, 5).max() > .93
rough, was = [], False
for t, f in scan(float(sys.argv[1]), float(sys.argv[2]), 740, 0, 440, 40, fps=2):
    now = on(f)
    if now and not was: rough.append(t)
    was = now
def exact(t):
    a = max(0, t - 1.5); F = crop(a, t + 1, 740, 0, 440, 40); q = [on(f) for f in F]
    i = next((i for i in range(len(q) - 3) if all(q[i:i + 3])), None)
    return None if i is None else (round(a + i / 30, 3), F[min(i + 10, len(F) - 1)])
found = [e for e in ThreadPoolExecutor(3).map(exact, rough) if e]
print([t for t, _ in found])
sheet('zeros.jpg', [label(f, f'{t:.2f}', .6) for t, f in found], 3)
