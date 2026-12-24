"""Find the moment each unit sets off, to a few thousandths of a second.

python3 set_off.py OUT.csv ROUND:BARS.json:BOARD.json [ROUND:BARS.json:BOARD.json ...]

BARS.json comes from scan.py with "fps": 60 and "from_still": true, end 5.2s after zero. Units walk at a steady speed,
so a straight line through a unit's first 12 frames of walking, run back to where it stood, gives the moment it left.

Columns: hex on the shared grid (as in paths.py). sets_off_s counts from zero, which can be a frame or two late, so it
is often a little negative. after_first_s compares with the first walkers of the same fight and is the one to use.
wave: 1 = with the first, 2 = one step of 1/30 s later, and so on. A unit without a still frame before it moved (its bar
was covered) has no time. A start.json next to BARS.json (see kit/start.py) fills those in where it can.
"""
import csv
import json
import os
import sys

import numpy as np

import board_fit as bf

EARLY = {'Tibbers': .008}   # his bar already shifts a little as he starts to walk, so his line starts early


def places(board):
    """Reader's unit name -> starting hex on the shared grid."""
    out = {}
    for s in 'ab':
        for u in board[s]['units']:
            n = f"{u['champion']} ({s})"
            while n in out:
                n += "'"
            out[n] = bf.side(s, u['row'], u['col'])
    return out


def one(rows, stood):
    """-> (seconds, speed in screen pixels a second, note)"""
    rows = [r for r in rows if r[-1] != 'held' and r[0] <= 5.05]
    if stood is None:
        early = [r[1:3] for r in rows if r[0] < -.04]
        stood = np.median(early, 0) if len(early) > 2 else None
    rows = [r for r in rows if r[0] > -.05]
    if not rows:
        return None, None, 'bar not found'
    t = np.array([r[0] for r in rows])
    p = np.array([r[1:3] for r in rows], float)
    d = np.hypot(*(p - (p[0] if stood is None else stood)).T)
    left = [i for i in range(len(t) - 8) if (d[i:i + 8] > 6).all() and d[i:][t[i:] <= t[i] + .6].max() > 45]
    if not left:
        return None, None, 'stays on its hex' + ('' if t[-1] > 4.9 else f' until last seen at {t[-1]:.1f}s')
    if t[0] > .05:
        return None, None, f'hidden until {t[0]:.2f}s'
    w = slice(left[0], left[0] + 12)
    speed, at_zero = np.polyfit(t[w], d[w], 1)
    s = -at_zero / speed
    if not 100 < speed < 4000 or s < -.1:
        return None, None, 'only shifts a little or is pushed'
    if stood is None and s < .1:
        return None, speed, 'moving from the first frame it is seen in'
    return s, speed, 'later in the fight' if s > .12 else 'jumps or dashes' if speed > 600 else ''


def main(out, *fights):
    with open(out, 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow('round,unit,hex,sets_off_s,after_first_s,wave,speed_px_s,note'.split(','))
        for a in fights:
            key, bars, board = a.split(':')
            units = json.load(open(bars))['units']
            early = os.path.join(os.path.dirname(bars), 'start.json')
            early = json.load(open(early)) if os.path.exists(early) else {}
            found = {}
            for n, h in places(json.load(open(board))).items():
                s, speed, note = one(units[n]['rows'], early[n][:2] if n in early else None) if n in units else (None, None, 'bar not found')
                found[n] = h, s, speed, note
            fixed = {n: s + EARLY.get(n.split(' (')[0], 0) for n, (h, s, speed, note) in found.items() if s is not None}
            walkers = sorted(fixed[n] for n in fixed if not found[n][3])
            pairs = [a for a, b in zip(walkers, walkers[1:]) if b - a < .015] or walkers    # one alone may be a bad reading
            first = np.median([s for s in walkers if pairs[0] <= s < pairs[0] + .015]) if walkers else None
            for n, (h, s, speed, note) in found.items():
                after = fixed[n] - first if s is not None and first is not None and s <= .12 else None
                w.writerow([key, n, f'{h[0]}.{h[1]}', '' if s is None else round(s, 3), '' if after is None else round(after, 3),
                            '' if after is None else 1 + max(0, round(after * 30)), '' if speed is None else round(speed), note])


if __name__ == '__main__':
    main(*sys.argv[1:])
