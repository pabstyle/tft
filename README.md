# TFT

Tools for understanding Teamfight Tactics at a very high level. The first pieces are exact game data, calculators, and a combat simulator checked against recorded fights.

| Folder | What it is |
|---|---|
| [`game-data/`](game-data/README.md) | Champions, traits, items, augments and rules for the current patch, with the scripts that build them |
| [`calculators/`](calculators/README.md) | Exact odds, starting with rolling for a champion |
| [`sim/`](sim/README.md) | The combat simulator, its board editor and its predictions |
| [`vod-fights/`](vod-fights/README.md) | Fights read from recordings, and the scripts that read them |

Keep the four folders side by side, because they read each other's files.

## Tests

Needs Node 20 or later and Python 3.9 or later.

    (cd sim && npm test)
    (cd calculators/roll_odds && python3 test_roll_odds.py)        # about a minute
    (cd calculators/roll_odds/page && python3 test_page.py)
    (cd game-data && python3 scripts/build.py --offline)           # rewrites data/, exits 1 if something needs a look

The scripts in `vod-fights/` also need NumPy, OpenCV and Pillow. The recordings themselves are not in the repo.

## Built pages

These are left out of git. Rebuild them with:

    (cd sim && node replay/build.mjs replay/editor.html)
    (cd calculators/roll_odds/page && python3 build_page.py)

## Committing

- Commit each finished change with its tests passing. Pull before you start, so that parallel work doesn't collide.
- Commit a blind prediction before the real result is known. The history then shows that it came first.
- Keep a rule change and the scores it produces in separate commits.
