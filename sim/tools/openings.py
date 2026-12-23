"""Compare where units stand 2.5s into the third recording's fights with where the sim puts them.

    node tools/openings.mjs /tmp/now.json
    python3 tools/openings.py /tmp/now.json [another.json ...]     needs numpy

Give several files, made with different rule overrides, to see which rules fit the openings best.
Screen positions become board positions by fitting the camera to the starting hexes, which are known.
"""
import collections, csv, json, math, pathlib, sys
import numpy as np

TRACKS = pathlib.Path(__file__).resolve().parents[2] / 'vod-fights/blind_2026-12-23b/tracks_half_second.csv'
HEXES = [(h, h % 7 + (0.5 if h // 7 % 2 == 0 else 0), h // 7 * math.sqrt(3) / 2) for h in range(56)]


def read_tracks():
    tracks = collections.defaultdict(dict)
    for row in csv.DictReader(open(TRACKS)):
        if row['x'] and row['y'] and float(row['time']) <= 3:
            tracks[row['round'], row['unit']][float(row['time'])] = (float(row['x']), float(row['y']))
    return tracks


def to_board(camera, point):
    v = np.linalg.inv(camera) @ np.array([*point, 1])
    return v[:2] / v[2]


def fit_camera(points):
    """A projective fit of (board x, y) to (screen X, Y), dropping badly read units as it goes."""
    for _ in range(6):
        rows = []
        for (x, y), (X, Y) in points:
            rows += [[x, y, 1, 0, 0, 0, -X * x, -X * y, -X], [0, 0, 0, x, y, 1, -Y * x, -Y * y, -Y]]
        scale = np.array([1] * 6 + [1000] * 3)
        camera = (np.linalg.svd(np.array(rows) / scale)[2][-1] / scale).reshape(3, 3)
        errors = [np.hypot(*(to_board(camera, screen) - board)) for board, screen in points]
        limit = max(0.45, 2.5 * np.median(errors))
        points = [p for p, e in zip(points, errors) if e < limit]
    return camera


def hex_at(camera, track, start, time):
    """The hex a unit is on and how far off its middle it reads. Bars sit higher on big units, so each unit's error at 0s is taken off."""
    if time not in track or 0.0 not in track:
        return None
    off = np.array(start) - to_board(camera, track[0.0])
    x, y = to_board(camera, track[time]) + (off if np.hypot(*off) < 0.75 else 0)
    h, hx, hy = min(HEXES, key=lambda q: math.hypot(q[1] - x, q[2] - y))
    return h, math.hypot(hx - x, hy - y)


def main(files):
    sims, tracks = [json.load(open(f)) for f in files], read_tracks()
    known = {k: sims[0][k[0]][k[1]] for k in tracks if 'at' in sims[0].get(k[0], {}).get(k[1], {})}
    camera = fit_camera([(np.array(u['start']), tracks[k][0.0]) for k, u in known.items() if 0.0 in tracks[k]])
    found = []
    for (rnd, name), unit in known.items():
        before, now = (hex_at(camera, tracks[rnd, name], unit['start'], t) for t in (2.0, 2.5))
        if not before or not now or before[0] != now[0] or now[1] > 0.42:
            continue  # still walking, or not read clearly
        shares = []
        for sim in sims:
            hexes = sim[rnd][name]['at'].get('2.5', {})
            shares.append(hexes.get(str(now[0]), 0) / max(1, sum(hexes.values())))
        if now[0] != unit['hex'] or min(shares) < 0.98:
            found.append((rnd, name, unit['hex'], now[0], shares))
    print(len(found), 'units that move, or could')
    for i, f in enumerate(files):
        s = [x[4][i] for x in found]
        print(f"{f}: on the real hex in {np.mean(s):.1%} of runs, never there {sum(v < 0.01 for v in s)}, log likelihood {sum(math.log(max(0.01, v)) for v in s):.1f}")
    print('\nRarely or never on the real hex:')
    for rnd, name, start, real, shares in sorted(found):
        if shares[0] < 0.1:
            print(f'  {rnd} {name}: {start} to {real}, ' + ', '.join(f'{v:.0%}' for v in shares))


main(sys.argv[1:])
