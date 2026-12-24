"""Read the live damage panel without seeds: every unit's hits, for any fight where agrim had it open.

    python3 panel_all.py CLIP.mp4 BOARD.json ART DIGITS.npz OUT.json

panel.py needs each portrait and total pointed out by hand. This finds the portraits from the game's own art instead.
CLIP    as for panel.py: "crop=376:560:1544:320,fps=30" (taller, for the tabs), cut from the fight's start
BOARD   the fight's board file, for whose portraits to look for
ART     folder with one square portrait per champion, named NAME__DA_anything.png with _ for spaces and signs
        (raw.communitydragon.org, the set's square tiles)
DIGITS  the ten digits as panel.py's digits() cuts them, one array per digit: templates/panel_digits.npz
OUT     {"Syndra (b)": [[seconds, total, jump, unread], ...], ...}
        unread: seconds the row couldn't be read just before the jump. Over about 0.1, the jump can hold several hits

The panel has three tabs (damage, blocked, healing), and agrim switches between them mid-fight. Only frames with the
damage tab lit are read. Before December 24 this wasn't checked, so older output can hold healing or blocked numbers.

Units whose portrait isn't found are printed. To see who was hit, match the size and moment of a jump with the Health
each enemy lost then (bars.json), and confirm on stills.
"""
import glob
import json
import os
import re
import sys

import cv2
import numpy as np

from panel import digits

SIDES = {'b': 22, 'a': 210}     # left edge of the portraits
TABS = (122, 186, 249)          # middle of the damage, blocked and healing tabs, below the list
plain = lambda s: re.sub(r'[^a-z]', '', s.split(' (')[0].split('__DA')[0].lower())


def on_damage(frame):
    """Is the damage tab the lit one? The lit tab's background is greener than the other two."""
    lit = [np.median(np.r_[frame[474:494, x - 24:x - 14, 1].ravel(), frame[474:494, x + 14:x + 24, 1].ravel()]) for x in TABS]
    return lit[0] > max(lit[1:]) + 12


def total(grey, x, y, known):
    cut = digits(grey[max(0, y - 2):y + 18, x + 42:x + 100])
    best = [min((float(np.abs(T - d).mean(axis=(1, 2)).min()), c) for c, T in known.items()) for d in cut]
    return int(''.join(c for _, c in best)) if best and max(e for e, _ in best) < 22 else None


def find(frames, art, x):
    """Best place of a portrait: (score, frame, x, y)"""
    best = (0,)
    for size in (30, 32, 34):
        face = cv2.resize(art, (size, size), interpolation=cv2.INTER_AREA)[3:int(size * .68), 4:-4]    # above the stars
        for f in range(60, len(frames), 45):
            _, score, _, at = cv2.minMaxLoc(cv2.matchTemplate(frames[f][:450, x - 3:x + 37], face, 5))
            best = max(best, (score, f, at[0] + x - 7, at[1] - 3))
    return best


def follow(frames, greys, usable, place, known):
    _, f, x, y = place
    face, seen = frames[f][y + 3:y + 22, x + 3:x + 30], []
    for i, frame in enumerate(frames):
        if not usable[i]:
            continue
        _, score, _, at = cv2.minMaxLoc(cv2.matchTemplate(frame[:450, x - 1:x + 34], face, 5))
        v = total(greys[i], x, at[1] - 3, known) if score > .85 else None
        if v is not None:
            seen.append((i / 30, v))
    last, jumps = 0, []
    # A leading 3 is often read as a 5. From under 4,000 a unit nearly never lands in the 5,000s at once, so it's a 3.
    # The same goes for 300s read as 500s, once the row has shown a hit.
    def real(w):
        for size in (1000, 100):
            if (jumps or size == 1000) and last < 4 * size and 5 * size <= w < 6 * size and w - 2 * size >= last:
                return w - 2 * size
        return w
    for i, (t, v) in enumerate(seen):
        v, after = real(v), [real(w) for _, w in seen[i:i + 4]]
        if last < v and (v < last + 2500 or not jumps) and after.count(v) >= 3:
            jumps.append((round(t, 2), v, v - last, max(0, round(t - (seen[i - 1][0] if i else 0) - 1 / 30, 2))))
            last = v
    return jumps


def main(clip, board, art, digit_file, out):
    known = dict(np.load(digit_file).items())
    faces = {plain(os.path.basename(p)): cv2.imread(p) for p in glob.glob(art + '/*')}
    video, frames = cv2.VideoCapture(clip), []
    while (got := video.read())[0]:
        frames.append(got[1])
    greys = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY) for f in frames]
    lit = [on_damage(f) for f in frames]
    usable = [all(lit[max(0, i - 3):i + 1]) for i in range(len(frames))]        # the numbers change just after the tab
    board, found, missing = json.load(open(board)), {}, []
    for side, x in SIDES.items():
        for name in sorted({u['champion'] for u in board[side]['units']}):
            place = find(frames, faces[plain(name)], x) if plain(name) in faces else (0,)
            if place[0] < .6:
                missing.append(f'{name} ({side})')
            else:
                found[f'{name} ({side})'] = follow(frames, greys, usable, place, known)
    json.dump(found, open(out, 'w'))
    print({n: (len(j), j[-1][1] if j else 0) for n, j in found.items()}, 'not found:', missing)


if __name__ == '__main__':
    main(*sys.argv[1:])
