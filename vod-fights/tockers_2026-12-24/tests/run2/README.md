# Movement test run 2, read December 24, 2026

Recording: `2026-12-24 18-09-41.mp4` (1920x1080, 60 frames a second). Fights start at 3.017s (1-5), 46.817s (1-6) and
95.9s (1-7). PLAN.md and TESTS.md were not opened before this was written. **1-4 isn't in the recording**, which begins just
before the 1-5 fight.

**Boards.** 1-5, 1-6 and 1-7 are exactly as planned and exactly as in run 1: same hexes, 1 star, no items, same enemies.
The augment icon beside the board differs from run 1's, so agrim took another augment.

**Compared with run 1: every unit on both sides walked the same hexes in the same order, in all three rounds.** That covers the
first 5s of 1-5 and 1-6 and the 4.7s that run 1 has of 1-7. Each step comes at the same time to within 0.1s, which is how
finely paths are listed. With the first walkers lined up, no bar is ever more than 20 pixels from its place in run 1
(2560 wide; a hex is about 150), and most frames match exactly. So the routes are in `../run1/README.md`.

| Round | Set off one 1/30s step later, run 1 | Run 2 |
|---|---|---|
| 1-5 | nobody clearly: Kayn, Taric, Elise and Sett 0.013s after the two Olafs | the same four, 0.02s after the two Olafs |
| 1-6 | Kayn +0.031s, Taric +0.031s | Kayn +0.034s, Taric +0.035s |
| 1-7 | Kayn +0.039s, Taric +0.038s | Kayn +0.034s, Taric +0.034s |

The 1-5 gap is in both runs, but it is smaller than a full step and near the limit of this reading. Don't build on it alone.
`set_off.csv` calls those four wave 2 in run 2 and wave 1 in run 1, because 0.02s and 0.013s round differently.
Katarina's set-off time in 1-6 can't be read in either run.

**Contested hexes, same winners:** in 1-6 and 1-7 Olaf got 2.5 (Kayn beside it went to 3.4) and Sett got 3.7 (Taric beside
it went to 3.6). That the other unit wanted the hex is a guess.
