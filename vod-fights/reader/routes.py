"""Correct paths_first_5s.csv for units that had already set off in the first frame.

python3 routes.py FOLDER [FOLDER ...]       reads FOLDER/paths_first_5s.csv, writes FOLDER/routes_first_5s.csv

paths.py takes each unit's bar height from the first frame, as if the unit still stood on its hex. In most rounds that
frame is 0.05 to 0.15s after units set off, so everything after it reads short by the same amount, along the unit's
first step. That made it look as if units stop between two hexes. Here each unit gets back the distance (`late`, in
hexes) that puts its turns and stops on the grid best. Units walk from hex middle to hex middle, so a wrong distance
leaves them beside the lines between hexes. A unit that never moves needs nothing.

Columns: hx, hy and how as in paths.py, hex = the nearest hex (a walking unit may already hold the next one),
off = distance to its middle, fit = how far the whole path lies from the grid on average (over 0.12: don't trust it).
"""
import collections
import csv
import math
import pathlib
import statistics
import sys

ROW = math.sqrt(3) / 2
HEXES = {(r, c): (c - 1 + (0 if r % 2 else .5), r * ROW) for r in range(-3, 5) for c in range(1, 8)}
BESIDE = {a: [b for b, q in HEXES.items() if .5 < math.dist(p, q) < 1.01] for a, p in HEXES.items()}


def nearest(p):
    return min(HEXES, key=lambda h: math.dist(HEXES[h], p))


def off_grid(p):
    """Distance from a point to the nearest line between two neighbouring hexes."""
    a = nearest(p)
    ax, ay = HEXES[a]
    best = math.dist((ax, ay), p)
    for b in BESIDE[a]:
        dx, dy = HEXES[b][0] - ax, HEXES[b][1] - ay
        k = min(1, max(0, (p[0] - ax) * dx + (p[1] - ay) * dy))
        best = min(best, math.dist((ax + k * dx, ay + k * dy), p))
    return best


def first_step(track):
    """Direction of the first step, if the unit is walking from the start."""
    if len(track) < 4 or track[0][0] or math.dist(track[0][1], track[1][1]) < .06:
        return None
    for t, p in track[1:4]:
        dx, dy = p[0] - track[0][1][0], p[1] - track[0][1][1]
        if math.hypot(dx, dy) > .3:
            k = round(math.degrees(math.atan2(dy, dx)) / 60)
            return math.cos(math.radians(60 * k)), math.sin(math.radians(60 * k))
    return None


def cost(track, step, late):
    """How badly the first 3s fit the grid once `late` hexes are given back."""
    total, n = 0, 0
    points = [(p[0] + late * step[0], p[1] + late * step[1]) for t, p in track if .05 < t <= 3]
    for i, p in enumerate(points):
        resting = i + 2 < len(points) and math.dist(p, points[i + 2]) < .05
        total += min(.3, math.dist(HEXES[nearest(p)], p) if resting else off_grid(p))
        n += 1
    return total / max(1, n)


def routes(path):
    tracks = collections.defaultdict(list)
    for r in csv.DictReader(open(path)):
        if r['hx']:
            tracks[r['round'], r['unit']].append((float(r['time']), (float(r['hx']), float(r['hy'])), r['how']))
    late = {}
    for key, rows in tracks.items():
        track = [(t, p) for t, p, how in rows]
        step = first_step(track)
        if step:
            shift = min((i / 100 for i in range(-5, 46)), key=lambda s: cost(track, step, s) + .02 * abs(s))
            late[key] = step, shift
    usual = collections.defaultdict(list)
    for (rnd, unit), (step, shift) in late.items():
        usual[rnd].append(shift)
    for (rnd, unit), rows in tracks.items():
        step, shift = late.get((rnd, unit), ((0, 0), 0))
        if step != (0, 0) and cost([(t, p) for t, p, h in rows], step, shift) > .12:
            shift = statistics.median(usual[rnd])     # no clear answer from its own path
        fixed = [(t, (p[0] + shift * step[0], p[1] + shift * step[1]) if t else HEXES[nearest(p)], how) for t, p, how in rows]
        fit = cost([(t, p) for t, p, h in fixed], (0, 0), 0)
        for t, p, how in fixed:
            r, c = nearest(p)
            yield rnd, t, unit, round(p[0], 2), round(p[1], 2), f'{r}.{c}', round(math.dist(HEXES[r, c], p), 2), how, shift, round(fit, 2)


if __name__ == '__main__':
    for folder in map(pathlib.Path, sys.argv[1:]):
        rows = list(routes(folder / 'paths_first_5s.csv'))
        with open(folder / 'routes_first_5s.csv', 'w', newline='') as f:
            w = csv.writer(f)
            w.writerow('round,time,unit,hx,hy,hex,off,how,late,fit'.split(','))
            w.writerows(rows)
        units = {(r[0], r[2]): r for r in rows}.values()
        stops = [r[6] for a, r in zip(rows, rows[1:]) if a[2] == r[2] and a[3:5] == r[3:5] and r[9] <= .12 and r[8]]
        print(folder.name, len(units), 'units,', sum(r[9] > .12 for r in units), 'that do not fit the grid; a standing unit is', round(statistics.mean(stops), 3), 'hexes from a middle')
