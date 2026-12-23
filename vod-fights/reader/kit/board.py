"""A first reading of the boards, to be checked by eye. Three steps:

python3 board.py stills 2-1 2-2 ...    where the recording is: writes board_<round>.jpg, 3 frames under each other (zero, +3s, +7s)
python3 board.py icons FOLDER          anywhere with internet: item and augment pictures from Riot's Data Dragon
python3 board.py read ICONS STILLS 2-1 2-2 ...    prints each bar's side, stars, hex and items, then augments, then late items

Needs game.json only for the first step. Items score about 0.7 and up when right; under 0.64 is shown as "-".
A bar with items sits higher, so check hexes against the picture: with 3 items it can come out one row too far back.
"Late items" lists what each side wears at +3 and +7s. Anything new means the round is dropped (agrim's rule).
"""
import glob, json, os, re, sys
from multiprocessing import Pool

import cv2, numpy as np

DD = 'https://ddragon.leagueoflegends.com/cdn/16.24.1/'    # patch 19.2b; newer patches: ddragon.leagueoflegends.com/api/versions.json
FAINT = ('Giant_s_Belt', 'Gambler_s_Blade', 'Death_s_Defiance')  # these match almost anything, so they need 0.8

def stills(rounds):
    from clip import ZEROS, OUT, frame
    for k in rounds: cv2.imwrite(OUT + f'board_{k}.jpg', np.vstack([frame(ZEROS[k] + t) for t in (0, 3, 7)]), [1, 93])

def icons(folder):
    import urllib.request
    from concurrent.futures import ThreadPoolExecutor
    for kind in ('item', 'augments'):
        os.makedirs(f'{folder}/{kind}', exist_ok=True)
        D = json.load(urllib.request.urlopen(DD + f'data/en_US/tft-{kind}.json'))['data']
        def get(v):
            f = f"{folder}/{kind}/{re.sub(r'[^A-Za-z0-9]', '_', v['name'])}__{v['image']['full']}"
            try: os.path.exists(f) or urllib.request.urlretrieve(DD + f"img/tft-{'item' if kind == 'item' else 'augment'}/{v['image']['full']}", f)
            except Exception: return 1
            return 0
        print(kind, len(D), 'listed,', sum(ThreadPoolExecutor(16).map(get, [v for v in D.values() if v.get('name')])), 'without a picture')

def load(folder):
    return [(os.path.basename(p).split('__')[0], t) for p in sorted(glob.glob(folder + '/*.png')) if (t := cv2.imread(p)) is not None and t.std() >= 8]

def items(a, x, y):
    out = []
    for i in range(3):
        x0 = x - 10 + int(i * 28.5); r = a[y + 8:y + 48, x0:x0 + 40]
        if r.shape[:2] != (40, 40): break
        s, n = max((max(float(cv2.matchTemplate(r, q, 5).max()) for q in Q), n) for n, Q in ITEMS)
        out.append(f'{n}:{s:.2f}' if s >= (.8 if n in FAINT else .64) else '-')
    return out

def bars_of(f):
    a = cv2.resize(f, (2560, 1440), interpolation=cv2.INTER_LANCZOS4); out = []
    for x, y, star, _ in sorted((d for d in bars.find(a) if 430 < d[0] < 2130 and 30 < d[1] < 1120), key=lambda d: (d[1], d[0])):
        c = a[y + 2:y + 7, x + 2:x + 12].reshape(-1, 3).mean(0); side = 'a' if c[1] > c[2] * 1.2 else 'b'
        _, r, col = board_fit.hex_at(x + 30, y)
        out.append((side, star, f'{r}.{col}' if side == 'a' else f'{1 - r}.{8 - col}', items(a, x, y)))
    return out

def augments(f, x0, x1, y0, y1):
    g, H = cv2.cvtColor(f[y0:y1, x0:x1], 6), []
    for n, Q in AUGS:
        for t in Q:
            r = cv2.matchTemplate(g, t, 5); _, m, _, p = cv2.minMaxLoc(r)
            if m > .6: H.append((round(float(m), 2), n, p[0]))
    best = []
    for h in sorted(H, reverse=True):
        if all(abs(h[2] - b[2]) > 13 for b in best): best.append(h)
    return [f'{n} {m}' for m, n, _ in sorted(best, key=lambda b: b[2])]

def one(q):
    stills_dir, k = q; im = cv2.imread(f'{stills_dir}/board_{k}.jpg'); F = [im[i * 1080:i * 1080 + 1080] for i in range(3)]
    lines = [f'== {k}'] + [f'{s} {star}* {h} ' + ' '.join(it) for s, star, h, it in bars_of(F[0])]
    lines += [f'augments {s}: {augments(F[0], *box)}' for s, box in (('a', (430, 620, 205, 330)), ('b', (1270, 1520, 205, 330)))]
    for t, f in zip((3, 7), F[1:]):
        B = bars_of(f); lines.append(f'items at +{t}s ' + ' | '.join(s + ': ' + ', '.join('+'.join(n.split(':')[0] for n in b[3] if n != '-') for b in B if b[0] == s and set(b[3]) != {'-'}) for s in 'ab'))
    return '\n'.join(lines)

if __name__ == '__main__':
    what, *rest = sys.argv[1:]
    if what == 'stills': stills(rest)
    elif what == 'icons': icons(rest[0])
    else:
        sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        import bars, board_fit
        ITEMS = [(n, [cv2.resize(t, (q, q), interpolation=cv2.INTER_AREA)[3:-3, 3:-3] for q in (25, 27, 29)]) for n, t in load(rest[0] + '/item')]
        AUGS = [(n, [cv2.resize(cv2.cvtColor(t, 6)[26:230, 26:230], (z, z), interpolation=cv2.INTER_AREA) for z in range(33, 38)]) for n, t in load(rest[0] + '/augments') if t.shape[0] == 256]
        with Pool(4) as p:
            for r in p.imap(one, [(rest[1], k) for k in rest[2:]]): print(r)
