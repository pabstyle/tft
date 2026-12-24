"""Runs every recorded fight of the third to sixth recording with the current code and scores it.
   python3 tools/score_all.py OUT_FOLDER [--runs 200] [--champions] [--of CHAMPION]
Writes one predictions file per recording into OUT_FOLDER, prints score.py's totals, and with --champions how far off
each champion is over all fights: damage, healing, and seconds between casts (sim compared with real). --of lists one
champion fight by fight, from the files already in OUT_FOLDER (several --of are fine).
These fights have all been used for tuning, so a better score here is not a blind result."""
import concurrent.futures, os, pathlib, re, statistics, subprocess, sys
SIM = pathlib.Path(__file__).resolve().parent.parent
RECORDINGS = [('third', '23b', []), ('fourth', '23c', ['--fourth']), ('fifth', '23d', ['--fifth']), ('sixth', '24', ['--sixth'])]
SIDES = {('23b', '4-2'): 'A', ('23b', '6-1'): 'B', ('23b', '6-5'): 'B'}  # as in predictions/score.py

def one(job):
    tag, r, runs = job; side = SIDES.get((tag, r), '')
    p = subprocess.run(['node', 'predictions/predict.mjs', r, side, f'blind_2026-12-{tag}'], cwd=SIM, env={**os.environ, 'RUNS': str(runs)}, capture_output=True, text=True)
    if p.returncode: raise SystemExit(f'{tag} {r}: {p.stderr[-800:]}')
    return f'## {r}' + (f' (True Damage {side}-Side)' if side else '') + '\n\n' + p.stdout

def main():
    a = sys.argv[1:]
    if '--of' in a: return champions(pathlib.Path(a[0]).resolve(), [a[k + 1] for k, x in enumerate(a) if x == '--of'])
    runs = int(a[a.index('--runs') + 1]) if '--runs' in a else 200; out = pathlib.Path(a[0]).resolve(); out.mkdir(parents=True, exist_ok=True)
    jobs = {t: sorted(p.stem for p in (SIM / f'../vod-fights/blind_2026-12-{t}').glob('?-?.json')) for _, t, _ in RECORDINGS}
    with concurrent.futures.ThreadPoolExecutor(os.cpu_count()) as ex:
        done = {t: ex.map(one, [(t, r, runs) for r in l]) for t, l in jobs.items()}
        for t, parts in done.items(): (out / f'{t}.md').write_text('\n\n'.join(parts))
    for name, t, flag in RECORDINGS:
        text = subprocess.run([sys.executable, 'predictions/score.py', *flag, str(out / f'{t}.md')], cwd=SIM, capture_output=True, text=True, check=True).stdout
        (out / f'{t}_score.txt').write_text(text); won = re.findall(r'^(\S+) won by \w given ([\d.]+)%', text, re.M)
        print(f'{name}: {text.strip().splitlines()[-1][6:]}\n    real winner given: ' + ', '.join(f'{r} {float(p):.0f}%' for r, p in won))
    if '--champions' in a: champions(out)

def champions(out, of=()):
    sys.path.insert(0, str(SIM / 'predictions')); sys.argv = ['score.py']; argv0 = sys.stdout; sys.stdout = open(os.devnull, 'w')
    try: import score
    finally: sys.stdout = argv0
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
