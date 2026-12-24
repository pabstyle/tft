"""Scores saved predictions for a Tocker's run against what was read from the recording: winners, lengths, who lives, when units die and first casts.
   python3 tools/score_tockers.py PREDICTIONS.md FOLDER        for example predictions/2026-12-24b_tockers_18_fights.md tockers_2026-12-24b
Paths are scored by tools/paths.mjs. Two of the same champion on one team can't be told apart, so they are left out."""
import csv, pathlib, re, statistics, sys
pred, folder = pathlib.Path(sys.argv[1]).read_text(), pathlib.Path(__file__).resolve().parents[2] / 'vod-fights' / sys.argv[2]
ZERO = 0.1  # the recording's clock starts this much before the sim's
table = lambda f: list(csv.DictReader(open(folder / f)))
number = lambda s: float(s) if re.fullmatch(r'~?[\d.]+', s or '') else None
middle = lambda s: float(m[0]) - ZERO if (m := re.match(r'[\d.]+', s)) else None
fights, deaths, casts = table('fights.csv'), table('deaths.csv'), table('casts.csv')
sections = dict(re.findall(r'\n## (\d-\d+)\n(.*?)(?=\n## |\Z)', pred, re.S))
won = inside = 0; lives, late, first = [0, 0], {'agrim': [], 'enemy': []}, []
print('| Round | agrim wins, sim | Real winner | Length, sim | Length, real | Wrong about who lives |\n|---|---|---|---|---|---|')
for f in fights:
    r = f['round']
    if r not in sections: continue
    s = sections[r]; odds = float(re.search(r'Win odds: a ([\d.]+)%', s)[1]); mid, lo, hi = (float(x) - ZERO for x in re.search(r'Length ([\d.]+) \(([\d.]+) to ([\d.]+)\)', s).groups())
    real = float(f['length_s'].strip('~')); won += (odds > 50) == (f['winner'] == 'agrim'); inside += lo - .15 <= real <= hi + .15
    rows = {}
    for line in s.split('\nWhere units stand')[0].split('\n'):
        c = [x.strip() for x in line.strip('|').split('|')]
        if re.match('[ab]:', c[0]): rows.setdefault(f'{c[0][2:]} ({c[0][0]})', []).append(c)
    wrong = []
    for d in deaths:
        c = rows.get(d['unit'], [])
        if d['round'] != r or len(c) != 1: continue
        alive, t, dies = 'alive' in d['died_s'], number(d['died_s']), float(c[0][1][:-1]) >= 50
        if not alive and t is None: continue
        lives[1] += 1; lives[0] += alive != dies
        if alive == dies: wrong.append(f"{d['unit']} {'lived' if alive else 'died'}")
        if t and dies: late['agrim' if d['unit'].endswith('(a)') else 'enemy'].append(middle(c[0][2]) - t)
    for u, c in rows.items():
        t = [number(x['mana_empties_s']) for x in casts if x['round'] == r and x['unit'] == u and not x['note']]; t = [x for x in t if x is not None]
        if len(c) == 1 and t and (m := middle(c[0][4])) is not None: first.append(m - min(t))
    print(f"| {r} | {odds:.0f}% | {f['winner']} | {mid:.1f} ({lo:.1f} to {hi:.1f}) | {f['length_s']} | {', '.join(wrong)} |")
print(f'\nWinners {won} of {len(sections)}. Length inside the range {inside}. Lives or dies right: {lives[0]} of {lives[1]}.')
for k, l in late.items(): print(f'{k} units that died in both: the sim is {statistics.median(l):+.1f}s off in the middle case, {statistics.median(map(abs, l)):.1f}s either way ({len(l)}).')
print(f'First casts (bars never covered): within 0.3s in {sum(abs(x) <= .3 for x in first)} of {len(first)}, within 1s in {sum(abs(x) <= 1 for x in first)}.')
