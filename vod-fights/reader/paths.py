"""Write every unit's path at the start of a fight, from the reader's bars.json.

python3 paths.py OUT.csv ROUND:BARS.json:BOARD.json [ROUND:BARS.json:BOARD.json ...]

Columns: x, y are the bar's position on a 2560x1440 screen, as in tracks_half_second.csv. hx, hy are the place on the
board from board_fit.pos (1 = one hex apart, hy grows by 0.866 a row, agrim's front row is 0.87, the enemy's is 0).
hex is the nearest row.col on that shared grid and off is the distance to its middle. how is "guess" when the bar
was hidden and its place was carried over.

Bars float at a height that depends on the champion and their items, so each unit's height is taken from where its bar
is while it still stands on the hex its board file gives. kit/start.py finds that in the frames before zero and saves
it as start.json next to bars.json. Without that file the first frame is used, which is often 0.05 to 0.15s after the
unit set off, and routes.py has to correct the result.
"""
import csv
import json
import os
import sys

import numpy as np

import board_fit as bf

USUAL = np.array((-38, -20))    # bar corner minus the fitted bar position, for a unit whose start can't be used


def at(row):
    return np.array((row[1] + 430, row[2] + 40), float)


def starts(board, units):
    """Unit name in the reader -> starting hex on the shared grid."""
    out = {}
    for team in 'ab':
        for u in board[team]['units']:
            h = bf.side(team, u['row'], u['col'])
            names = [n for n in units if n not in out and n.startswith(u['champion'] + ' (') and n.rstrip("'").endswith(f'({team})')]
            if names:
                out[min(names, key=lambda n: np.hypot(*(at(units[n]['rows'][0]) - bf.bar_at(*h))))] = h
            else:
                print('not followed:', u['champion'], team)
    return out


def paths(key, bars, board, end=5.0):
    units = json.load(open(bars))['units']
    home = starts(json.load(open(board)), units)
    early = os.path.join(os.path.dirname(bars), 'start.json')
    early = json.load(open(early)) if os.path.exists(early) else {}
    for name, d in units.items():
        rows = [r for r in d['rows'] if r[0] <= end + .05]
        if not rows:
            continue
        stood = at([0, *early[name]]) if name in early else at(rows[0])
        shift = stood - bf.bar_at(*home[name]) if name in home else USUAL
        if not (-90 < shift[0] < 15 and (-300 if name in early else -140) < shift[1] < 45):   # Baron Nashor's bar is that high
            print(key, name, 'does not start on its hex, usual height used')
            shift = USUAL
        times = np.array([r[0] for r in rows])
        for i in range(round(end * 10) + 1):
            j = int(np.argmin(abs(times - i / 10)))
            if abs(times[j] - i / 10) > .05:
                continue
            x, y = at(rows[j])
            q = bf.board_at(x - shift[0], y - shift[1])
            off, r, c = min((float(np.hypot(*(np.array(bf.pos(r, c)) - q))), r, c) for r in range(-3, 5) for c in range(1, 8))
            how = 'seen' if rows[j][11] in ('seen', 'jumped') else 'guess'
            yield key, i / 10, name, int(x), int(y), round(float(q[0]), 2), round(float(q[1]), 2), f'{r}.{c}', round(off, 2), how


if __name__ == '__main__':
    with open(sys.argv[1], 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow('round,time,unit,x,y,hx,hy,hex,off,how'.split(','))
        for a in sys.argv[2:]:
            w.writerows(paths(*a.split(':')))
