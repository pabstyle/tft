# agrim's first Tocker's Trials run

Recorded December 24, 2026 (seventh recording, patch 19.2b), to see what each round's enemies are. agrim's plan is to repeat small test boards in this mode and see whether units walk the same way every time.

| File | What it has |
|---|---|
| `ROUND.json` | Both boards at the start of the fight, in the usual fight file form |
| `enemy_boards.csv`, `own_boards.csv` | The same boards as tables. `sure` = no marks an enemy hex or name that was partly hidden |
| `economy.csv` | agrim's level, XP, gold, free rerolls, first shop and bench by round (the last three columns only for the early rounds) |
| [`loot_table.csv`](loot_table.md) | What each round gives: gold, free rerolls, XP and items, from this run and the test runs |
| `set_off.csv` | When each unit sets off, from every frame of the 60 fps video ([set_off.py](../reader/set_off.py)) |
| `routes_first_5s.csv`, `paths_first_5s.csv` | Where each unit walks in the first 5s, as for the other recordings |
| [`ionic_spark_prismatic.md`](ionic_spark_prismatic.md), `ionic_spark_fans.csv` | What 10 Ionic Spark does: fans run over the enemies |

Hexes are on the shared grid: agrim's rows are 1 to 4, the enemy's 0 to -3. agrim hasn't confirmed the boards.

## How the mode differs from a normal game

- Three stages of ten rounds, 1-1 to 3-10, and every round is a fight. 1-5, 2-5 and 3-5 also give an augment.
- There is no planning timer. After pressing Fight there is a 2-second countdown, and the fight starts when the clock shows 30.
- agrim has three lives. A lost round isn't repeated (agrim). 2-3 and 2-4 were lost.
- The enemies are set teams, often several copies of one champion or one item three times over. 1-1 and 1-2 are minions.
- Some lone enemies (1-3, 1-5, 1-10, 2-5, both Akalis in 3-5) have a much larger model. Whether they also have extra Health isn't measured.
- Free rerolls pile up, 1 at 1-2 and 17 by 2-3, because agrim saved them.

## When units set off

Units set off in steps of 1/30 s. The first group agrees to about 0.003s, and a few units go one step later, such as Elise in 1-6 and 1-7. In 1-5 and 1-8 she stands on the same hex and goes with the first group.

## What isn't read

- Exact moments for enemies whose bar was covered until the fight began (blank in `set_off.csv`).
- Nunu & Willump in 3-7, the Infernal Idol in 3-8, and Dr. Mundo and Aurora in 3-9 aren't followed.
- The minions' paths in 1-1 and 1-2 don't fit the grid.
- Anything after the first 5 seconds, except the Ionic Spark fans.
