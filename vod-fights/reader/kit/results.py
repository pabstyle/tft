"""Write a game's RESULTS.md: python3 results.py FOLDER SUMMARY.json

FOLDER holds the boards and totals.json, which is typed in from the damage panels (panels.py) and the stills:
  {"about": "...", "rounds": {"2-5": {"winner": "a", "seconds": 30.7, "note": "", "dies": {"a Malzahar": "alive"},
    "a": {"dealt": {"Malzahar": 3414}, "blocked": {}, "healing": {}}, "b": {...}}}}
SUMMARY.json comes from summary.py. "dies" overrules the reader. Two of one champion are "Malzahar" and "Malzahar 2".
Prints every name that doesn't match the board, so read what it prints.
"""
import json, sys

folder, S = sys.argv[1].rstrip('/'), json.load(open(sys.argv[2]))
T = json.load(open(folder + '/totals.json')); R = T['rounds']; COL = ('dealt', 'blocked', 'healing')
won = [k for k in R if R[k]['winner'] == 'a']
o = [T['about'].format(won=len(won), of=len(R), rounds=', '.join(won), lost=', '.join(k for k in R if k not in won)), '']
for k, r in R.items():
    board, end = json.load(open(f'{folder}/{k}.json')), r['seconds']
    o += [f"## {k}, {r['winner']} wins, {end}s", ''] + ([r['note'], ''] if r.get('note') else []) + ['| Unit | Dies | Casts | Damage | Blocked | Shields and healing |', '|---|---|---|---|---|---|']
    for s in 'ab':
        units = {n[:-1].replace(f' ({s})', '') + ' 2' if n.endswith("'") else n.replace(f' ({s})', ''): v for n, v in S[k].items() if n.rstrip("'").endswith(f'({s})')}
        names = [u['champion'] for u in board[s]['units']] + (['Idol'] if 'idol' in board[s].get('options', {}) else []) + ['Dummy' for o in board[s].get('others') or []]
        if sorted(names) != sorted(n.removesuffix(' 2') for n in units): print(k, s, 'board and reader differ', sorted(names), sorted(units))
        def dies(n):
            d, covered, _ = units[n]
            if f'{s} {n}' in r.get('dies', {}): return r['dies'][f'{s} {n}']
            if d is None or d > end + .35 or (s == r['winner'] and d > end - .3):
                if s != r['winner']: print(k, s, n, 'is on the losing side but alive', d)
                return 'alive'
            return f'{d:.1f}' + ('?' if covered else '')
        seen = [r.get(s, {}).get(c, {}) for c in COL]
        for n in sorted(units, key=lambda n: (dies(n) == 'alive', units[n][0] or 99)):
            stop = end if dies(n) in ('alive', '?') else float(dies(n).split(' to ')[-1].strip('~?')) + .3
            o.append(f"| {s} {n} | {dies(n)} | {', '.join(f'{c:.1f}' for c in units[n][2] if c <= min(end, stop)) or '-'} | " + ' | '.join(str(x.get(n, '')) for x in seen) + ' |')
        for n in dict.fromkeys(n for x in seen for n in x if n not in units):
            if '(' not in n: print(k, s, 'panel name not on the board:', n)
            o.append(f'| {s} {n} | | | ' + ' | '.join(str(x.get(n, '')) for x in seen) + ' |')
    o.append('')
open(folder + '/RESULTS.md', 'w').write('\n'.join(o))
print(len(R), 'rounds,', len(won), 'won')
