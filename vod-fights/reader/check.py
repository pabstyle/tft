"""Compare the reader with the readings made by hand (times below are on the timer clock).

python3 check.py work_folder_2-5 work_folder_3-1 work_folder_2-6
"""
import json
import sys

L = lambda o, *q: [(round(t - o, 2), v) for t, v in q]
HAND_NUM = {
    '2-5': {
        'Karthus': L(.07, (9.70, 16), (11.02, 16), (12.33, 16), (13.66, 22), (15.0, 15), (18.16, 20), (19.53, 28), (20.83, 20), (22.2, 28), (23.49, 20),
                     (7.06, 292), (8.46, 215), (15.65, 290), (17.07, 256)),
        'Renekton': L(.07, (4.73, 53), (5.97, 53), (7.2, 53), (8.4, 48), (9.63, 48), (10.87, 48), (13.13, 48), (14.4, 53), (15.63, 53), (16.83, 53), (18.07, 53),
                      (21.13, 48), (22.33, 45)),
        'others on Evelynn': L(.07, (22.07, 28), (22.13, 20), (23.2, 20), (23.33, 20), (19.9, 268))},
    '3-1': {
        'Renekton': L(.03, (.8, 42), (2.0, 59), (3.4, 178), (3.4, 169), (4.57, 38), (5.7, 38), (7.03, 38), (8.23, 47), (9.43, 33), (11.0, 191), (11.0, 181),
                      (12.2, 38), (13.4, 36), (14.7, 56), (17.8, 50)),
        'Karthus': L(.03, (1.1, 28), (2.43, 28), (3.7, 18), (5.03, 18), (6.37, 28), (7.03, 366), (8.3, 28), (9.63, 20), (11.03, 20), (12.37, 18), (13.63, 18),
                     (14.3, 330), (15.7, 239), (17.1, 222), (18.4, 151)),
        'Swain': L(.03, (.97, 26), (2.7, 26), (4.37, 24), (6.03, 24), (7.7, 21), (10.37, 21), (12.03, 33), (13.77, 24)),
        'Syndra and Zoe': L(.03, (4.57, 334), (8.57, 300), (12.75, 334), (9.6, 282), (5.0, 107), (9.0, 107), (13.1, 119), (17.1, 116), (17.0, 356))}}
HAND_EV = {
    '2-5': [('Karthus (a)', 'attack', L(.07, *[(t, 0) for t in (.57, 1.87, 3.23, 4.57, 5.9, 9.17, 10.53, 11.83, 13.23, 14.5, 17.83, 19.13, 20.47, 21.8, 23.13)])),
            ('Karthus (a)', 'cast', L(.07, (6.17, 0), (14.8, 0), (23.53, 0))),
            ('Renekton (a)', 'attack', L(.07, *[(t, 0) for t in (4.73, 5.97, 7.2, 8.4, 9.63, 10.87, 13.13, 14.4, 15.63, 16.83, 18.07)])),
            ('Renekton (a)', 'cast', L(.07, (2.7, 0), (11.1, 0), (19.07, 0))),
            ('Evelynn (b)', 'cast', L(.07, (4.9, 0), (9.5, 0), (12.9, 0), (16.67, 0), (21.3, 0))),
            ('Evelynn (b)', 'death', L(.07, (23.5, 0))), ('Gragas (b)', 'death', L(.07, (15.65, 0))), ('Lillia (b)', 'death', L(.07, (21.2, 0)))],
    '2-6': [('Evelynn (a)', 'attack', L(.17, *[(t, 0) for t in (.77, 2.0, 3.13, 4.33, 5.37, 6.6, 7.77, 9.0)])),
            ('Lillia (b)', 'death', L(.17, (9.23, 0))),
            ('Lillia (a)', 'attack', L(.17, *[(t, 0) for t in (.47, 2.13, 3.83, 5.5, 7.13, 8.8)]))]}


def main(*works):
    for rnd, w in zip(('2-5', '3-1', '2-6'), works):
        E = json.load(open(w + '/out/events.json'))
        N = [n for n in E.get('numbers', []) if n['kind'] != 'heal']
        used, tot, good, err = set(), 0, 0, []
        for who, q in HAND_NUM.get(rnd, {}).items():
            miss, wrong = [], []
            for t, v in q:
                tot += 1
                c = [(abs(n['t'] - t), i) for i, n in enumerate(N) if i not in used and n['value'] == v and -.2 < n['t'] - t < .5]
                if c:
                    d, i = min(c)
                    used.add(i)
                    good += 1
                    err.append(N[i]['t'] - t)
                else:
                    miss.append((t, v))
            print(rnd, who, 'missed', miss)
        if tot:
            e = sorted(abs(x) for x in err)
            print(f'{rnd} numbers: {good} of {tot} found; typical time difference {e[len(e) // 2]:.2f}s, {sum(x <= .1 for x in e)} within 0.1s')
            left = [(n['t'], n['value'], 'cut' if n['cut'] else '') for i, n in enumerate(N) if i not in used]
            print('   numbers not on the hand list:', left)
            print('   total read', sum(n['value'] for n in N))
        for u, what, q in HAND_EV.get(rnd, []):
            ev = [e for e in E['events'] if e['unit'] == u and e['what'].rstrip('?') == what]
            miss, err, us = [], [], set()
            for t, _ in q:
                c = [(abs(e['t'] - t), i) for i, e in enumerate(ev) if i not in us and abs(e['t'] - t) < .15]
                if c:
                    us.add(min(c)[1])
                    err.append(min(c)[0])
                else:
                    miss.append(t)
            lo, hi = q[0][0] - .2, q[-1][0] + .2
            extra = [round(e['t'], 2) for i, e in enumerate(ev) if i not in us and lo < e['t'] < hi]
            print(f"{rnd} {u} {what}: {len(q) - len(miss)} of {len(q)}, largest difference {max(err or [0]):.2f}s, missed {miss}, extra {extra}")


main(*sys.argv[1:])
