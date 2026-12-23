"""Shared helpers for the kit: cut stills and small crops out of a recording, and lay them out as sheets.

Every script in this folder reads game.json from the folder it is run in:
  {"video": "~/mnt/recordings/NAME.mp4", "out": "~/mnt/Screen Recordings/claude-stills/", "zeros": {"2-1": 171.933, ...}}
zeros.py finds the zeros. Recordings are 1080p; crops here are in 1080p pixels (scan.py works in 2560x1440).
"""
import json, os, subprocess
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np

GAME = json.load(open('game.json'))
VIDEO, OUT = (os.path.expanduser(GAME[k]) for k in ('video', 'out'))
ZEROS = GAME.get('zeros', {})
HERE = os.path.dirname(os.path.abspath(__file__))

def ffmpeg(*args):
    return subprocess.run(['ffmpeg', '-v', 'error', '-threads', '2', *map(str, args)], capture_output=True).stdout

def frame(t):
    """One full frame at t seconds."""
    return cv2.imdecode(np.frombuffer(ffmpeg('-ss', t, '-i', VIDEO, '-frames:v', 1, '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', 2, '-'), np.uint8), 1)

def crop(t0, t1, x, y, w, h, fps=30):
    """Every frame of one rectangle between t0 and t1. w and h must be even, or the frames come out sheared."""
    assert w % 2 == 0 and h % 2 == 0, 'w and h must be even'
    b = ffmpeg('-ss', t0, '-i', VIDEO, '-t', t1 - t0, '-vf', f'fps={fps},crop={w}:{h}:{x}:{y}', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-')
    return np.frombuffer(b, np.uint8).reshape(-1, h, w, 3)

def scan(t0, t1, x, y, w, h, fps=1, step=100):
    """crop() over a long stretch, four pieces at a time: [(seconds, frame), ...]"""
    piece = lambda a: [(a + i / fps, f.copy()) for i, f in enumerate(crop(a, min(a + step, t1), x, y, w, h, fps))]
    return [q for r in ThreadPoolExecutor(4).map(piece, np.arange(t0, t1, step)) for q in r]

def label(f, text, size=.8):
    f = f.copy()
    for colour, thick in (((0, 0, 0), 4), ((0, 255, 255), 2)): cv2.putText(f, str(text), (5, 28), 0, size, colour, thick)
    return f

def sheet(name, frames, across, quality=86):
    """Write frames as one image. Read it through the staged copy, not by staging each still."""
    frames = list(frames)
    if not frames: return print(name, 'has nothing to show')
    while len(frames) % across: frames.append(frames[0] * 0)
    cv2.imwrite(OUT + name, np.vstack([np.hstack(frames[i:i + across]) for i in range(0, len(frames), across)]), [1, quality])
