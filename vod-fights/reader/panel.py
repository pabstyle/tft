"""Read the damage panel through a fight: every unit's total each time it changes.

agrim's idea: enemy damage numbers aren't shown on the board, but the open damage panel counts up live
for both sides, so the size of a jump gives one hit's damage, and with it crits and often the target.

    python3 panel.py CLIP.mp4 SEEDS.json OUT.csv

CLIP   the panel's area at native 1080p size, 30 frames a second, cut from the fight's start:
       ffmpeg -ss START -i VIDEO -t 34 -vf "crop=376:420:1544:320,fps=30" -crf 6 -pix_fmt yuv444p CLIP.mp4
SEEDS  [{"unit": "Syndra (b)", "t": 16.0, "x": 22, "y": 15, "total": "3033"}, ...]: for each unit one moment its row
       is uncovered, the left top corner of its portrait in the clip, and its total read by eye.
       The seeds teach the portraits and the digits, so between them they need every digit 0 to 9.
OUT    time (s), unit, total, jump

A row that slides over another, or a total seen for under 3 frames, is skipped, so two hits close together
can come out as one jump. Check any jump that matters against the clip.
"""
import csv, json, sys
import cv2
import numpy as np

def digits(im):
    m = (im > 95).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    out = []
    for i in range(1, n):
        x, y, w, h, _ = st[i]
        if not (8 <= h <= 16 and w >= 3):
            continue
        parts = max(1, round(w / 8.5))   # digits that touch come out as one wide blob
        for p in range(parts):
            a, b = x + w * p // parts, x + w * (p + 1) // parts
            cut = np.where(lab[y:y + h, a:b] == i, im[y:y + h, a:b], 20).astype(np.uint8)
            out.append((a, cv2.resize(cut, (10, 14)).astype(float)))
    return [d for _, d in sorted(out, key=lambda c: c[0])]

def main(clip, seeds, dest):
    cap, G = cv2.VideoCapture(clip), []
    while True:
        ok, f = cap.read()
        if not ok:
            break
        G.append(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY))
    seeds, known = json.load(open(seeds)), {}
    number = lambda f, x, y: digits(G[f][max(0, y - 2):y + 18, x + 42:x + 100])
    for s in seeds:
        d = number(round(s['t'] * 30), s['x'], s['y'])
        if len(d) == len(s['total']):
            for im, c in zip(d, s['total']):
                known.setdefault(c, []).append(im)
        else:
            print('digits not split:', s['unit'], s['total'], len(d))
    print('digits learned:', ''.join(sorted(known)))
    rows = []
    for s in seeds:
        x, y = s['x'], s['y']
        face = G[round(s['t'] * 30)][y + 3:y + 22, x + 3:x + 30]
        seen = []
        for f in range(len(G)):
            _, m, _, at = cv2.minMaxLoc(cv2.matchTemplate(G[f][:, x - 1:x + 34], face, cv2.TM_CCOEFF_NORMED))
            if m < .85:
                continue
            got = [min((float(np.abs(im - t).mean()), c) for c, T in known.items() for t in T) for im in number(f, x, at[1] - 3)]
            if got and max(e for e, _ in got) < 22:
                seen.append((f / 30, int(''.join(c for _, c in got))))
        last = 0
        for i, (t, v) in enumerate(seen):
            if last < v < last + 1500 and sum(q[1] == v for q in seen[i:i + 4]) >= 3:
                rows.append((round(t, 2), s['unit'], v, v - last))
                last = v
    with open(dest, 'w', newline='') as fh:
        w = csv.writer(fh)
        w.writerow(['time', 'unit', 'total', 'jump'])
        w.writerows(sorted(rows))
    print(len(rows), 'changes')

if __name__ == '__main__':
    main(*sys.argv[1:])
