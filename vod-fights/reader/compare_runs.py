"""Compare the hexes units walked in two readings of the same rounds.

python3 compare_runs.py FOLDER FOLDER       each folder holds a routes_first_5s.csv from routes.py

Units are matched by round, side and starting hex, so a champion that swapped places is compared with whoever stood there
before. "same" means the same hexes in the same order as far as both were read.
"""
import csv
import pathlib
import sys


def routes(folder):
    """(round, side, starting hex) -> (unit, [(hex, seconds), ...])"""
    units = {}
    with open(pathlib.Path(folder, 'routes_first_5s.csv')) as f:
        for r in csv.DictReader(f):
            steps = units.setdefault((r['round'], r['unit']), [])
            if not steps or steps[-1][0] != r['hex']:
                steps.append((r['hex'], float(r['time'])))
    return {(key, unit.rstrip("'")[-2], steps[0][0]): (unit, steps) for (key, unit), steps in units.items()}


def main(first, second):
    a, b = routes(first), routes(second)
    for k in sorted(a.keys() | b.keys()):
        if k not in a or k not in b:
            print(k[0], (a.get(k) or b.get(k))[0], 'only in the', 'first' if k in a else 'second')
            continue
        (ua, sa), (ub, sb) = a[k], b[k]
        same = all(x[0] == y[0] for x, y in zip(sa, sb))
        extra = '' if len(sa) == len(sb) else f', {abs(len(sa) - len(sb))} more in the {"first" if len(sa) > len(sb) else "second"}'
        print(k[0], ua if ua == ub else f'{ua} / {ub}', 'same' + extra if same else 'DIFFERENT')
        for steps in ([sa] if same and not extra else [sa, sb]):
            print('     ', ' > '.join(f'{h} at {t:.1f}' for h, t in steps))


if __name__ == '__main__':
    main(*sys.argv[1:])
