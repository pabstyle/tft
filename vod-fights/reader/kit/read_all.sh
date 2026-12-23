#!/bin/bash
# Read fights one after another: bash read_all.sh reader_folder boards_folder 2-1 2-2 ...
# Run it where game.json is. Each takes 90 to 170s, so on agrim's computer (180s a call at most) give it one round a call.
# Results go to read/<round>/: bars.json (every bar in every frame) and out/ and ev.log (deaths, casts, attacks).
R=$(realpath "$1"); B=$(realpath "$2"); shift 2; mkdir -p read
for k in "$@"; do W=$PWD/read/$k; [ -f "$W/done" ] && continue; mkdir -p "$W/out"
python3 - "$k" "$B" > "$W/run.json" <<'P'
import json, sys
k, b = sys.argv[1:]; g = json.load(open('game.json')); z = g['zeros'][k]
print(json.dumps({'video': g['video'], 'start': round(z - .6, 3), 'end': round(min(z + 33, g.get('end', 1e9)), 3), 'zero': z, 'board': f'{b}/{k}.json', 'colours': {'a': 'g', 'b': 'r'}}))
P
(cd "$R" && timeout 175 python3 scan.py "$W/run.json" "$W" > "$W/scan.log" 2>&1)
[ -f "$W/bars.json" ] || { echo "$k failed, see $W/scan.log"; continue; }
(cd "$R" && python3 events.py "$W/bars.json" champions.json "$W/out" > "$W/ev.log" 2>&1); rm -rf "$W/f"; touch "$W/done"; done
