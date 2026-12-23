"""Board hex <-> screen, for a 2560x1440 recording. Fitted from the hex grid shown while planning."""
import cv2
import numpy as np

_X = {1: (248, 1167), 2: (310, 1262), 3: (213, 1196), 4: (276, 1298)}
_Y = {1: 494, 2: 590, 3: 692, 4: 800}


def pos(r, c):
    """Row 1 to 4 is the near side (1 front), 0 to -3 the far side (0 front). Column from the left of the screen."""
    return c - 1 + (0 if r % 2 else .5), r * .866


_im, _bd = [], []
for _r in _Y:
    for _c, _x in ((1, _X[_r][0]), (7, _X[_r][1])):
        _im.append((_x + 500, _Y[_r] + 100))
        _bd.append(pos(_r, _c))
_H, _ = cv2.findHomography(np.float32(_im), np.float32(_bd))
_Hi = np.linalg.inv(_H)
_hs = _Hi / _Hi[2, 2]
_V = np.array([-2.58060332e+01, -1.29306153e+02, -2.84080769e-02])     # screen shift per unit of height
_CX = -6.442394255953583
HEIGHT = {'Zoe': .845, 'Syndra': 1.17, 'Neeko': .964, 'Evelynn': .948, 'Karthus': .936, 'Lillia': .981, 'Swain': 1.01,
          'Renata Glasc': 1.183, 'Katarina': .846, 'Annie': .863, 'Gragas': .801, 'Jax': .851}


def _m(z):
    m = _hs.copy()
    m[:, 2] += z * _V
    return m


def bar_at(r, c, z=.95):
    """Where the bar of a unit on this hex appears: (centre x, top y) on the full screen."""
    p = _m(z) @ np.array([*pos(r, c), 1.])
    return p[0] / p[2] + _CX, p[1] / p[2]


def board_at(cx, y, z=.95):
    """Board position under a bar: x in hexes, y in rows * 0.866."""
    b = np.linalg.inv(_m(z)) @ np.array([cx - _CX, y, 1.])
    return b[:2] / b[2]


def hex_at(cx, y, z=.95):
    b = board_at(cx, y, z)
    return min((float(np.hypot(*(np.array(pos(r, c)) - b))), r, c) for r in range(-3, 5) for c in range(1, 8))


def side(team, row, col):
    """A board file's (row, col), counted from each player's own view, on the shared grid."""
    return (row, col) if team == 'a' else (1 - row, 8 - col)
