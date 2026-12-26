# The app

One web page with everything agrim uses by hand, on three tabs: Simulator, Recorded fights and Roll odds.

    node app/build.mjs          # writes app/tft.html, then open that file in a browser
    node --test app/test.mjs    # checks the page builds and every recorded fight loads

It needs Node 20 or later to build. The built page needs only a browser: no server and nothing to install.

| File | What it is |
|---|---|
| `build.mjs` | Packs everything below, the engine and the data into one file. Its `RECORDINGS` list names the folders of recorded fights, and `ORDER` lists the engine's files. |
| `template.html` | Layout and styles of all three tabs |
| `version.mjs`, `about.js` | The version in the top bar, and the panel it opens |
| `shell.js` | Switches tabs and restores the page after a reload |
| `sim.js` | Simulator tab: board editor and replay |
| `fights.js` | Recorded fights tab. Picking a fight opens it in the simulator. |
| `odds.js`, `odds-math.js` | Roll odds tab, and its maths. `calculators/roll_odds/test_page_math.py` checks the maths against the Python calculator. |

The engine, the fights and the game data stay in `sim/`, `vod-fights/` and `game-data/`. The app only reads them, so rebuild it after any of them changes.

- **A new engine file** in `sim/src/` goes in `ORDER`, after the files it imports.
- **A new recording** is one more line in `RECORDINGS`. Real results come from `vod` in the fight file, or from headings like `## 3-6, a wins, ~17.5s` in the folder's `RESULTS.md`. Without either, the app says "No result yet".
- **What was read after a board was saved**, such as charms and contracts, is in `sim/predictions/extras.mjs`. The app adds it to the recorded fights. From the sixth recording on, put it in the fight file itself.
- **A new tab** is a link and a `<main>` in `template.html`, a script, and a line in `shell.js`. Ids are shared by the whole page, so the test fails if two match.

## Which version is this?

The top bar shows a version such as `v62`. Press it for the build time, the commit and the latest changes to the sim. The build reads all of it from git, so there is nothing to update by hand:

- The number is how many commits the code has, so on `main` a higher number is always newer. Two branches can share a number, so go by the commit when it matters.
- A `+` after the number means it was built with changes that weren't committed. Commit first, then build, before updating the live app.
- `node app/version.mjs` prints the version of the code you have. `git checkout <commit>` goes back to the code behind any page.

## Comparing with the in-game panels

Next to the replay, Damage, Blocked and Shields and healing count up like the panels in the game (`panel()` in `sim/src/engine.js`). After "Run odds" there is also a "Usual" column, the middle of all runs. If the board is exactly one of the recorded fights and that panel was open in the recording, "Real" shows what the game said, read from the folder's `RESULTS.md` (`panels()` in `build.mjs`). Change anything on the board and "Real" goes away.

## Simulator controls

"Watch one fight" plays a single random fight at once, and "Run odds" does the many runs. "Copy this board" gives a fight file. Drag to place, move, swap or hand over items, click a champion in the list to add it to the side shown by "Add to" (front rows for melee, back rows for ranged), click one on the board to step its stars, right click to remove. A drag never counts as a click. Copy and Paste next to Blue (team A) and Red (team B) move one team, mirrored, with its items, instruments and level.

Beach Pop's instruments and the Infernal Idol appear when their trait turns on and go when it turns off (`summon()` in `sim.js`). Drag one, or press it and then a hex, to move it. A champion on that hex swaps with it. Nothing else adds or removes them.
