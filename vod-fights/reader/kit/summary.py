"""Deaths and casts of every round in one small file: python3 summary.py > summary.json

round -> unit -> [death or null, bar was covered then, [casts]]. After agrim loses, their units come back at full Health about
10s later, so a unit the reader calls alive may be dead: the death is then the start of the 3s or more without a bar.
"""
from clip import *

out = {}
for k in ZEROS:
    if not os.path.exists(f'read/{k}/out/events.json'): continue
    E = json.load(open(f'read/{k}/out/events.json')); U = json.load(open(f'read/{k}/bars.json'))['units']; out[k] = {}
    for n, i in E['units'].items():
        died, gone = i['died'], None
        for r in U[n]['rows']:
            if r[11] == 'held' or not r[3]: gone = r[0] if gone is None else gone
            else:
                if gone is not None and r[0] - gone > 3 and r[3] > 80: died = gone; break
                gone = None
        out[k][n] = [None if died is None else round(died, 1), bool(i['death_hidden']), [round(e['t'], 1) for e in E['events'] if e['unit'] == n and e['what'] == 'cast']]
print(json.dumps(out))
