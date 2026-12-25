"""Runs every recorded fight of the third to seventh recording with the current code and scores it.
   python3 tools/score_all.py OUT_FOLDER [--runs 200] [--champions] [--of CHAMPION]
Writes one predictions file per recording into OUT_FOLDER, prints score.py's totals, and with --champions how far off
each champion is over all fights: damage, healing, and seconds between casts (sim compared with real). --of lists one
champion fight by fight, from the files already in OUT_FOLDER (several --of are fine).
--rate compares damage per second alive, only up to the moment each unit really died, which tells a wrong ability from a unit that lives too long or dies too soon.
It needs no earlier run. --why CHAMPION lists one champion's fights that way, with where the damage comes from.
To accept or drop a rule use tools/mechanics.mjs, which puts single decisions first. Who wins is no reason for a rule (agrim).
These fights have all been used for tuning, so a better score here is not a blind result."""
import concurrent.futures, json, os, pathlib, re, statistics, subprocess, sys
SIM = pathlib.Path(__file__).resolve().parent.parent
RECORDINGS = [('third', '23b', []), ('fourth', '23c', ['--fourth']), ('fifth', '23d', ['--fifth']), ('sixth', '24', ['--sixth']), ('seventh', '24b', ['--seventh'])]
SIDES = {('23b', '4-2'): 'A', ('23b', '6-1'): 'B', ('23b', '6-5'): 'B'}  # as in predictions/score.py

def one(job):
    tag, r, runs = job; side = SIDES.get((tag, r), '')
    p = subprocess.run(['node', 'predictions/predict.mjs', r, side, f'blind_2026-12-{tag}'], cwd=SIM, env={**os.environ, 'RUNS': str(runs)}, capture_output=True, text=True)
    if p.returncode: raise SystemExit(f'{tag} {r}: {p.stderr[-800:]}')
    return f'## {r}' + (f' (True Damage {side}-Side)' if side else '') + '\n\n' + p.stdout

def main():
    a = sys.argv[1:]
    if '--rate' in a or '--why' in a: return rate([a[k + 1] for k, x in enumerate(a) if x == '--why'])
    if '--of' in a: return champions(pathlib.Path(a[0]).resolve(), [a[k + 1] for k, x in enumerate(a) if x == '--of'])
    runs = int(a[a.index('--runs') + 1]) if '--runs' in a else 200; out = pathlib.Path(a[0]).resolve(); out.mkdir(parents=True, exist_ok=True)
    jobs = {t: sorted(p.stem for p in (SIM / f'../vod-fights/blind_2026-12-{t}').glob('?-?.json')) for _, t, _ in RECORDINGS}
    with concurrent.futures.ThreadPoolExecutor(os.cpu_count()) as ex:
        done = {t: ex.map(one, [(t, r, runs) for r in l]) for t, l in jobs.items()}
        for t, parts in done.items(): (out / f'{t}.md').write_text('\n\n'.join(parts))
    for name, t, flag in RECORDINGS:
        text = subprocess.run([sys.executable, 'predictions/score.py', *flag, str(out / f'{t}.md')], cwd=SIM, capture_output=True, text=True, check=True).stdout
        (out / f'{t}_score.txt').write_text(text); won = re.findall(r'^(\d-\d) .*won by \w given ([\d.]+)%$', text, re.M)
        print(f'{name}: {text.strip().splitlines()[-1][6:]}\n    real winner given: ' + ', '.join(f'{r} {float(p):.0f}%' for r, p in won))
    if '--champions' in a: champions(out)

def load_score():
    sys.path.insert(0, str(SIM / 'predictions')); sys.argv = ['score.py']; argv0 = sys.stdout; sys.stdout = open(os.devnull, 'w')
    try: import score
    finally: sys.stdout = argv0
    return score

def rate(names):
    score = load_score(); todo = []
    for _, t, _ in RECORDINGS:
        for title, part in score.sections((SIM / f'../vod-fights/blind_2026-12-{t}/RESULTS.md').read_text()).items():
            m = re.match(r'(\d-\d), [ab] wins, ~?([\d.]+)s', title); units = {}
            for u, rc in (score.rows(part).items() if m else ()):
                if len(rc) > 1 or not re.match(r'\d+$', rc[0][3]) or names and u[2:] not in names: continue
                d = re.match(r'~?([\d.]+)\??$', rc[0][1])
                if d or 'alive' in rc[0][1]: units[u] = (float(d[1]) + score.ZERO if d else float(m[2]) + score.ZERO, rc[0])
            if units: todo.append((t, m[1], units))
    def run(job):
        t, r, units = job; env = {**os.environ, 'RUNS': '60', 'WHY': json.dumps({u: e for u, (e, _) in units.items()})}
        p = subprocess.run(['node', 'predictions/predict.mjs', r, SIDES.get((t, r), ''), f'blind_2026-12-{t}'], cwd=SIM, env=env, capture_output=True, text=True, check=True); return job, json.loads(p.stdout)
    got = {}
    with concurrent.futures.ThreadPoolExecutor(os.cpu_count()) as ex:
        for (t, r, units), sim in ex.map(run, todo):
            for u, o in sim.items(): got.setdefault(u[2:], []).append((f'{t}/{r}{u[0]}', *units[u], o))
    if not names: print('champion: damage per second up to the real death, sim/real | seconds lived, sim - real | fights')
    for c, l in sorted(got.items()):
        if not names:
            big = [o['until'] / max(o['time'], 0.1) * e / float(row[3]) for _, e, row, o in l if float(row[3]) >= 100]
            if big: print(f"{c}: {statistics.median(big):.2f} | {statistics.median(o['alive'] - e for _, e, _, o in l):+.1f} | {len(big)}")
            continue
        print(f'\n{c}: real | sim: up to the real death, in all, seconds lived, casts, attacks | sim damage by source')
        for where, end, row, o in l:
            by = ', '.join(f'{k} {x:.0f} ({n:.1f}x{x / n:.0f})' for k, (x, n) in sorted(o['by'].items(), key=lambda q: -q[1][0]))
            print(f"{where}: {row[3]} in {end:.1f}s, casts {row[2] or '-'} | {o['until']:.0f}, {o['total']:.0f}, {o['alive']:.1f}s, {o['casts']:.1f}, {o['attacks']:.1f} | {by}")

def champions(out, of=()):
    score = load_score()
    got = {}
    for _, t, _ in RECORDINGS:
        real = score.sections((SIM / f'../vod-fights/blind_2026-12-{t}/RESULTS.md').read_text()); sim = {k[:3]: v.split('\nWhere units stand')[0] for k, v in score.sections((out / f'{t}.md').read_text()).items()}
        for title, part in real.items():
            if not re.match(r'\d-\d, [ab] wins', title): continue
            r = title[:3]; S, totals = score.rows(sim[r]), score.panel(part)
            for u, rc in score.rows(part).items():
                if len(rc) > 1 or len(S.get(u, [])) != 1: continue
                g = got.setdefault(u[2:], {'damage': [], 'healing': [], 'first': [], 'gap': []}); s = S[u][0]; where = f'{t}/{r}{u[0]}'
                if re.match(r'\d+$', rc[0][3]): g['damage'].append((where, float(rc[0][3]), score.spread(s[3])[0]))
                h = totals.get(u, {}).get('shields and healing', '')
                if h.isdigit(): g['healing'].append((where, float(h), score.spread(s[6])[0]))
                if '?' in rc[0][2]: continue
                x = [float(k) + score.ZERO for k in re.findall(r'\d+\.\d', rc[0][2])]; y = [q[0] for q in map(score.spread, s[4].split(';')) if q]
                if x and y: g['first'].append((where, x[0], y[0]))
                g['gap'] += [(where, x[k + 1] - x[k], y[k + 1] - y[k]) for k in range(min(len(x), len(y)) - 1)]
    for c in of:
        for k, l in got.get(c, {}).items(): print(c, k + ':', '; '.join(f'{w} real {a:.4g} sim {b:.4g}' for w, a, b in l))
    if of: return
    print('\nchampion: damage sim/real (fights) | healing sim/real (fights) | first cast sim-real | seconds between casts sim-real (count)')
    for c, g in sorted(got.items()):
        ratio = lambda l: f'{statistics.median(b / a for _, a, b in l if a >= 100):.2f} ({len(l)})' if any(a >= 100 for _, a, _ in l) else '-'
        diff = lambda l: f'{statistics.median(b - a for _, a, b in l):+.1f} ({len(l)})' if l else '-'
        print(f"{c}: {ratio(g['damage'])} | {ratio(g['healing'])} | {diff(g['first'])} | {diff(g['gap'])}")
main()
