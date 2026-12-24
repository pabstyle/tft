"""Find moments that may be taunts: a red-orange ring around the taunted unit (../taunts_2026-12-24.md).

    python3 ring.py GAME.json 3-6 4-2 ...

GAME.json has the video's path and each round's start ("video", "zeros"). Prints, for each round, the seconds
where ring-coloured pixels jump, biggest first. Other orange effects do the same, so look at each one.
About 5 seconds a round.
"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import cv2
import numpy as np

W, H, FPS = 640, 380, 10

def peaks(video, start):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '2', '-ss', str(start), '-i', video, '-t', '36', '-vf',
                          f'fps={FPS},scale=960:-2,crop={W}:{H}:150:20', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    n = []
    while len(b := p.stdout.read(W * H * 3)) == W * H * 3:
        hsv = cv2.cvtColor(np.frombuffer(b, np.uint8).reshape(H, W, 3), cv2.COLOR_BGR2HSV)
        n.append(cv2.countNonZero(cv2.inRange(hsv, (4, 150, 235), (16, 255, 255))))
    over = [n[i] - np.median(n[max(0, i - 8):i + 9]) for i in range(len(n))]
    top = [(i / FPS, int(over[i])) for i in range(1, len(n) - 1) if over[i] > 250 and over[i] == max(over[max(0, i - 5):i + 6])]
    return sorted(top, key=lambda q: -q[1])[:8]

if __name__ == '__main__':
    game = json.load(open(sys.argv[1]))
    video, rounds = os.path.expanduser(game['video']), sys.argv[2:]
    with ThreadPoolExecutor(3) as pool:
        for k, found in zip(rounds, pool.map(lambda k: peaks(video, game['zeros'][k]), rounds)):
            print(k, found)
