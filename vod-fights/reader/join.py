"""Step 4: put the numbers and the Health changes together into one list of hits.

python3 join.py work_folder out_folder
"""
import json
import sys


def main(work, out):
    E = json.load(open(out + '/events.json'))
    P = json.load(open(work + '/popups.json'))
    B = json.load(open(work + '/bars.json'))
    U = E['units']
    col = B['cfg']['colours']
    side = {nm: nm.split('(')[1][0] for nm in U}
    mine = 'a' if B['cfg'].get('popups', 'a') == 'a' else 'b'
    where = {nm: {round(r[0] * 30): (r[1] + 42, r[2]) for r in u['rows']} for nm, u in B['units'].items()}
    drops = [e for e in E['events'] if e['what'] in ('health down', 'death') and side[e['unit']] != mine]
    ups = [e for e in E['events'] if e['what'] == 'health up' and side[e['unit']] == mine]
    hits = []
    for p in sorted(P):
        t0, t1, v, kind, crit, x, y, n, agree, h0, late, cut = p
        best = []
        for e in (ups if kind == 'heal' else drops):
            if not -.12 - (.25 if late else 0) <= e['t'] - t0 <= .12:
                continue
            q = where[e['unit']].get(round(e['t'] * 30)) or where[e['unit']].get(round(e['t'] * 30) - 2)
            if not q:
                continue
            far = abs(q[0] - x) + .7 * abs(q[1] + 150 - y)
            size = 0 if e['what'] == 'death' else abs(abs(e['amount']) - v) / max(25, .5 * v)
            if e['what'] == 'health down' and v > abs(e['amount']) + 40:
                continue
            best.append((far / 100 + min(size, 2) * .6, e))
        best.sort(key=lambda b: b[0])
        hit = best[0][1]['unit'] if best and best[0][0] < 2.2 else ''
        sure = bool(best) and best[0][0] < 1.2 and (len(best) < 2 or best[1][1]['unit'] == hit or best[1][0] - best[0][0] > .5)
        hits.append(dict(t=t0, value=v, kind=kind, crit=crit, on=hit, on_sure=sure, x=x, y=y, late=late, cut=cut, agree=agree, frames=n))
    E['numbers'] = hits
    json.dump(E, open(out + '/events.json', 'w'), indent=0)
    for h in hits:
        print(f"{h['t']:6.2f} {h['value']:4d}{'?' if h['cut'] or h['agree'] < .7 else ''}{'c' if h['crit'] else ''} {h['kind'][:4]} {h['on']}{'' if h['on_sure'] else ' ~'}{' late' if h['late'] else ''}", end=' | ')
    print()
    D = [h for h in hits if h['kind'] != 'heal']
    print('numbers', len(D), 'damage', sum(h['value'] for h in D), 'maybe cut', sum(h['cut'] for h in D))


if __name__ == '__main__':
    main(*sys.argv[1:3])
