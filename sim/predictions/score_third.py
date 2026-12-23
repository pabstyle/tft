"""Compares saved predictions for the third recording with its real results.
   python3 score_third.py [predictions.md ...]   later files replace the rounds they hold. Add -v for every miss."""
import pathlib, re, sys
HERE = pathlib.Path(__file__).parent
RESULTS = (HERE / '../../vod-fights/blind_2026-12-23b/RESULTS.md').read_text()
SIDE = {'4-2': 'A', '6-1': 'B', '6-5': 'B'}  # inferred from the opponent's Bling counter
UNSURE = {('5-5', 'b Zac'), ('6-1', 'b Evelynn'), ('6-2', 'b Annie'), ('4-6', 'b Taric'), ('4-6', 'b Renekton')}  # deaths the reader isn't sure of
ZERO = 0.1  # the recording's clock starts this much before the sim's

def sections(text):
    out = {}
    for part in re.split(r'\n## ', '\n' + text)[1:]:
        out[part.split('\n')[0]] = part
    return out

def spread(s):
    m = re.match(r'(\S+) \((\S+) to (\S+)\)', s.strip())
    return [1e9 if x == 'lives' else float(x) for x in m.groups()] if m else None

def rows(part):
    out = {}
    for line in part.split('\n'):
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) >= 4 and re.match('[ab][ :]', c[0]):
            out.setdefault(re.sub(r' \(.*', '', c[0].replace(':', ' ')).replace('Infernal Idol', 'Idol'), []).append(c)
    return out

def main(files, verbose):
    pred = {}
    for f in files:
        for title, part in sections(pathlib.Path(f).read_text()).items():
            r, side = title[:3], re.search(r'\((?:True Damage )?([AB])-Side', title)
            if not side or side[1] == SIDE[r]: pred[r] = part
    total, errors, off, team = {}, [], {'death': [], 'cast': []}, {}
    for title, part in sections(RESULTS).items():
        m = re.match(r'(\d-\d), ([ab]) wins, (~?)([\d.]+)s', title)
        if not m: continue
        r, winner, loose, length = m[1], m[2], bool(m[3]), float(m[4]) + ZERO
        odds = dict(re.findall(r'([ab]) ([\d.]+)%', re.search(r'Win odds: (.*?)\. L', pred[r])[1])); g = spread(re.search(r'Length (.*?\))', pred[r])[1])
        checks = [('winner', winner, odds, '', float(odds[winner]) > 50), ('length', '', length, g, g[1] - (.6 if loose else .1) <= length <= g[2] + (.6 if loose else .1))]
        real, sim = rows(part), rows(pred[r])
        for u, rc in real.items():
            if len(rc) > 1 or u not in sim or len(sim[u]) > 1: continue  # two of the same champion can't be told apart
            (_, dies, casts, dealt), s = rc[0][:4], sim[u][0]; share = float(s[1][:-1])
            if '?' not in dies and dies and (r, u) not in UNSURE:
                lives = dies == 'alive'; checks.append(('survival', u, dies, s[1], share < 50 if lives else share >= 50))
                if re.match(r'~?[\d.]+$', dies):
                    x = float(dies.strip('~')) + ZERO; q = spread(s[2]) if s[2] else None; off['death'] += [abs(q[0] - x)] if q else []; checks.append(('death', u, round(x, 1), s[2], bool(q and share >= 5 and q[1] - .1 <= x <= q[2] + .1)))
            if re.match(r'\d+$', dealt):
                x, q = float(dealt), spread(s[3]); checks.append(('damage', u, x, s[3], q[1] <= x <= q[2])); errors.append(abs(q[0] - x) / max(x, 1)); t = team.setdefault((r, u[0]), [0, 0]); t[0] += x; t[1] += q[0]
            if '?' not in casts:
                for k, (x, q) in enumerate(zip(re.findall(r'\d+\.\d', casts), [q for q in map(spread, s[4].split(';')) if q])):
                    x = float(x) + ZERO; off['cast'].append(abs(q[0] - x)); checks.append(('cast', f'{u} #{k + 1}', round(x, 1), q, q[1] - .15 <= x <= q[2] + .15))
        d = {}
        for k, *_, ok in checks:
            for t in (d, total): t.setdefault(k, [0, 0]); t[k][1] += 1; t[k][0] += ok
        print(r, 'won by', winner, 'given', odds[winner] + '%', ' '.join(f'{k} {a}/{b}' for k, (a, b) in d.items() if k != 'winner'), f'(real {length:.1f}, sim {g[0]:.1f})', 'team damage real/sim', {t: [round(v) for v in team[r, t]] for t in 'ab' if (r, t) in team})
        if verbose:
            for k, u, x, q, ok in checks:
                if not ok: print('    ', k, u, x, 'sim', q)
    errors.sort(); print('\nTotal', ', '.join(f'{k} {a} of {b}' for k, (a, b) in total.items()), f'median damage error {100 * errors[len(errors) // 2]:.0f}%,', ', '.join(f'median {k} time off by {sorted(v)[len(v) // 2]:.2f}s' for k, v in off.items()))

args = [a for a in sys.argv[1:] if a != '-v']
main(args or [HERE / '2026-12-23b_19_fights.md', HERE / '2026-12-23b_corrected_stars.md'], '-v' in sys.argv)
