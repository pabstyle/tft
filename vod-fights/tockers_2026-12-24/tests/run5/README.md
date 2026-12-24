# Movement test run 5, read December 24, 2026

Recording: `2026-12-24 19-27-58.mp4`, 60 frames a second. Fights start at 59.0s (1-5), 104.383s (1-6) and 149.667s (1-7).
**1-4 can't be used**: the recording starts about 4s into that fight (its clock shows 26), after the first steps.
The predictions in `plan2/PLAN.md` were not opened before this was written.

**Boards.** 1-5, 1-6 and 1-7 are exactly as pictured in `plan2/run_5.png`: five units, 1 star, no items. agrim used two Olafs, two Elises and
a Lillia. The enemies are the same as in the earlier runs.

Hexes are row.column on the shared grid, as in `../run1/README.md`. "Later" times are seconds from the start of the fight.

| Round | Unit | Start | Step 1 | Step 2 | Later | Sets off after the first |
|---|---|---|---|---|---|---|
| 1-5 | Olaf | 2.1 | 2.2 | 1.3 | 0.3 at 1.1 | -0.002s, first |
| 1-5 | Olaf | 2.4 | 1.4 | none |  | -0.010s, first |
| 1-5 | Elise | 2.6 | 1.6 | 1.5 |  | +0.002s, first |
| 1-5 | Lillia | 4.2 | 3.3 | 2.3 | 2.2 at 1.1, 1.2 at 1.6, 0.2 at 2.0, -1.3 at 2.4, -1.4 at 2.8 | +0.005s, first |
| 1-5 | Elise | 4.5 | 3.5 | 2.4 | 2.5 at 1.1, 1.6 at 1.5, 0.5 at 2.0 | +0.002s, first |
| 1-5 | enemy Olaf | -1.4 | 0.4 | none |  | -0.010s, first |
| 1-6 | Olaf | 3.5 | 2.4 | none |  | -0.014s, first |
| 1-6 | Lillia | 4.1 | 3.2 | 2.2 | 1.3 at 1.1 | +0.000s, first |
| 1-6 | Olaf | 4.3 | 3.4 | 2.3 |  | +0.000s, first |
| 1-6 | Elise | 4.5 | 3.5 | 2.5 |  | +0.034s, one step late |
| 1-6 | Elise | 4.7 | 4.6 | 3.6 | 2.6 at 1.1, 1.6 at 1.5 | +0.002s, first |
| 1-6 | enemy Elise | 0.4 | 1.5 | none |  | +0.003s, first |
| 1-6 | enemy Katarina | -2.4 | -1.5 | 0.4 | 1.4 at 0.8 | moving from the first frame it is seen in |
| 1-7 | Olaf | 2.1 | 1.2 | 1.3 | 1.4 at 1.1 | -0.000s, first |
| 1-7 | Elise | 3.5 | 2.4 | none |  | +0.003s, first |
| 1-7 | Lillia | 4.1 | 3.2 | 2.2 | 1.2 at 1.2, 0.1 at 1.6, -1.2 at 2.0, -2.2 at 2.5 | +0.000s, first |
| 1-7 | Olaf | 4.3 | 3.4 | 2.3 | 1.3 at 1.1, 0.3 at 1.5, 0.4 at 2.0 | +0.000s, first |
| 1-7 | Elise | 4.6 | 3.6 | 2.5 |  | -0.001s, first |
| 1-7 | enemy Kobuko | 0.4 | 1.5 | none |  | -0.003s, first |
| 1-7 | enemy Lulu | -3.3 | none | none |  | stays on its hex |
| 1-7 | enemy Ziggs | -3.4 | none | none |  | stays on its hex |
| 1-7 | enemy Tristana | -3.5 | none | none |  | stays on its hex |

**Set off late:** only Elise from 4.5 in 1-6 (+0.034s, a full 1/30s step). She takes 3.5, the hex Olaf had just left.

**Limits.** Katarina in 1-6 was hidden until she moved, so she has no exact time. The 0.01s differences are below what this can tell apart.
Hexes were checked by eye on stills at 1s and 3s.
