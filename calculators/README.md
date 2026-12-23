# Calculators

Tools that work out exact numbers, for Claude to call and for agrim to use directly. They read `../game-data/data/`, so rebuild that first after a patch.

## Roll odds (`roll_odds/`)

The chance of hitting a champion at a level with a given amount of gold.

    python3 roll_odds/roll_odds.py Jhin --level 8 --gold 50 --owned 1 --taken 3
    python3 roll_odds/roll_odds.py Jhin --level 8 --gold 50 --held Ahri=6 Yone=4 --unlocked Yasuo --json

From code, `roll_odds()` returns the same thing as a dictionary. Its docstring explains each input.

| File | What it is |
|---|---|
| `roll_odds.py` | The calculator |
| `test_roll_odds.py` | Hand-worked cases, plus a separate simulation of real bags (about a minute) |
| `page/build_page.py` | Builds `page/roll_odds.html`, the version for people. Rerun after each patch, then republish. |
| `page/test_page.py` | Checks that the page's maths matches `roll_odds.py` (needs Node) |

### Rules it uses

| Rule | Source |
|---|---|
| Each of 5 slots picks a cost from the level's odds, then a copy at random from what's left of that cost | Community guides |
| A copy showing in a shop can't be drawn again | Riot's 16.1 notes, as reported by senseos.gg |
| Shop odds and pool sizes | agrim's reference. TFT Academy, TFT Flow and Metabot show the same level 7 row. |
| Unlockables aren't in your pool until you unlock them. The next shop then has one for certain. | Riot's 19.1 notes |
| An unlocked champion you don't buy fades to as low as 20% of its normal rate, until you buy one | Riot's 19.1 notes |
| Unlockable 4- and 5-costs get rarer once you hold 3 copies, until 4 players have them unlocked | Riot's 19.1 notes, which don't say by how much |
| 7-costs have 9 copies and count as Legendary | Riot's 19.1 notes |

### Limits

- 3-starring an unlockable 4-cost or higher gives a ceiling (`is_upper_bound`), because the size of that cut isn't published.
- 7-costs are assumed to share the 5-cost slot odds. No source gives their odds.
- You buy every copy you see. Other players' purchases while you roll, and duplicators, aren't counted.
- It handles one champion at a time.
- Whether a champion you have 3-starred still shows up for you isn't confirmed. It is treated as still in the pool.
- Baron's Mystical Instruments can also take shop slots. That isn't counted.
