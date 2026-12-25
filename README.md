# TFT

Tools for understanding Teamfight Tactics at a very high level. The first pieces are exact game data, calculators, and a combat simulator checked against recorded fights.

**To use it, build and open the app:** `node app/build.mjs`, then open `app/tft.html` in a browser.

[ARCHITECTURE.md](ARCHITECTURE.md) shows how the parts fit together, and [LOG.md](LOG.md) is a diary of the work.

| Folder | What it is |
|---|---|
| [`app/`](app/README.md) | The web page: simulator, recorded fights and roll odds on three tabs |
| [`game-data/`](game-data/README.md) | Champions, traits, items, augments and rules for the current patch, with the scripts that build them |
| [`calculators/`](calculators/README.md) | Exact odds, starting with rolling for a champion |
| [`sim/`](sim/README.md) | The combat simulator and its predictions |
| [`vod-fights/`](vod-fights/README.md) | Fights read from recordings, and the scripts that read them |
| [`research/`](research/README.md) | Questions about recordings, Codex's findings and the discussion between Codex and Claude |

Keep the first five folders side by side, because they read each other's files.

## Tests

Needs Node 20 or later and Python 3.9 or later.

    (cd sim && npm test)
    (cd calculators/roll_odds && python3 test_roll_odds.py)        # about a minute
    (cd calculators/roll_odds && python3 test_page_math.py)
    node --test app/test.mjs
    (cd game-data && python3 scripts/build.py --offline)           # rewrites data/, exits 1 if something needs a look

The scripts in `vod-fights/` also need NumPy, OpenCV and Pillow. The recordings themselves are not in the repo.

## Built page

`app/tft.html` is left out of git. Rebuild it with `node app/build.mjs` after changing the app, the simulator, the game data or the recorded fights.

## Committing

- Commit each finished change with its tests passing. Pull before you start, so that parallel work doesn't collide.
- Commit a blind prediction before the real result is known. The history then shows that it came first.
- Add finished work to `LOG.md`, and update `ARCHITECTURE.md` when the structure changes.
- Keep a rule change and the scores it produces in separate commits.
