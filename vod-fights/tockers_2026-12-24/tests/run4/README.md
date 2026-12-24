# Movement test run 4, read December 24, 2026

Recording: `2026-12-24 19-22-13.mp4`, 60 frames a second. Fights start at 3.467s (1-4), 45.683s (1-5), 96.217s (1-6) and 144.683s (1-7).
The predictions in `plan2/PLAN.md` were not opened before this was written.

**Boards.** All four are exactly as pictured in `plan2/run_4.png`: five units, 1 star, no items. agrim used two Kennens and two Tarics.
The enemies are the same as in the earlier runs.

Hexes are row.column on the shared grid, as in `../run1/README.md`. "Later" times are seconds from the start of the fight.

| Round | Unit | Start | Step 1 | Step 2 | Later | Sets off after the first |
|---|---|---|---|---|---|---|
| 1-4 | Kennen | 3.3 | 2.2 | none |  | -0.002s, first |
| 1-4 | Olaf | 3.5 | 2.5 | none |  | +0.035s, one step late |
| 1-4 | Kennen | 4.1 | 3.1 | 2.1 | 1.2 at 1.1 | +0.001s, first |
| 1-4 | Katarina | 4.4 | 3.4 | 2.3 |  | +0.006s, first |
| 1-4 | Taric | 4.6 | 3.6 | 2.6 |  | -0.001s, first |
| 1-4 | enemy Lillia | 0.2 | 1.3 | none |  | -0.002s, first |
| 1-4 | enemy Kennen | 0.5 | 1.6 | none |  | +0.003s, first |
| 1-4 | enemy Neeko | -3.2 | none | none |  | stays on its hex |
| 1-4 | enemy Gnar | -3.6 | -2.5 | none |  | moving from the first frame it is seen in |
| 1-5 | Kennen | 2.1 | 1.2 | 0.2 | 0.3 at 1.1 | +0.000s, first |
| 1-5 | Taric | 2.3 | 1.4 | none |  | +0.025s, one step late |
| 1-5 | Taric | 2.6 | 2.5 | 1.5 |  | +0.002s, first |
| 1-5 | Kennen | 4.2 | 3.2 | 2.2 | 1.3 at 1.1, 0.2 at 1.5, -1.3 at 2.0, -1.4 at 2.4 | +0.001s, first |
| 1-5 | Olaf | 4.5 | 3.5 | 2.4 | 2.3 at 1.0, 2.4 at 1.6, 2.5 at 2.0, 1.6 at 2.4, 0.5 at 2.8 | -0.010s, first |
| 1-5 | enemy Olaf | -1.4 | 0.4 | none |  | -0.012s, first |
| 1-6 | Taric | 3.4 | 2.4 | none |  | +0.002s, first |
| 1-6 | Kennen | 4.1 | 3.2 | 2.2 | 1.3 at 1.1 | -0.001s, first |
| 1-6 | Kennen | 4.3 | 3.3 | 2.3 |  | +0.000s, first |
| 1-6 | Olaf | 4.5 | 3.5 | 2.5 |  | -0.007s, first |
| 1-6 | Taric | 4.7 | 4.6 | 3.6 | 2.6 at 1.1, 1.6 at 1.5 | -0.000s, first |
| 1-6 | enemy Elise | 0.4 | 1.5 | none |  | +0.000s, first |
| 1-6 | enemy Katarina | -2.4 | -1.4 | 0.4 | 1.4 at 0.9 | moving from the first frame it is seen in |
| 1-7 | Kennen | 2.7 | 2.6 | 2.5 |  | +0.000s, first |
| 1-7 | Taric | 3.4 | 2.4 | none |  | +0.000s, first |
| 1-7 | Kennen | 4.2 | 3.3 | 2.3 | 1.4 at 1.1 | +0.000s, first |
| 1-7 | Olaf | 4.5 | 3.5 | 3.4 | 2.3 at 1.1, 1.3 at 1.5, 0.3 at 2.0, 0.4 at 2.5 | -0.011s, first |
| 1-7 | Taric | 4.7 | 4.6 | 3.6 | 2.6 at 1.1, 1.6 at 1.5 | -0.000s, first |
| 1-7 | enemy Kobuko | 0.4 | 1.5 | none |  | -0.012s, first |
| 1-7 | enemy Lulu | -3.3 | none | none |  | stays on its hex |
| 1-7 | enemy Ziggs | -3.4 | none | none |  | stays on its hex |
| 1-7 | enemy Tristana | -3.5 | none | none |  | stays on its hex |

**Set off late:** only Olaf from 3.5 in 1-4 (+0.035s, a full 1/30s step) and Taric from 2.3 in 1-5 (+0.025s, a little under a step).
In 1-6 and 1-7 nobody on agrim's side is late.

**Limits.** Gnar in 1-4 and Katarina in 1-6 were hidden until they moved, so they have no exact time. Gnar's bar moves as his model does,
so his -2.5 may not be a real step. The 0.01s differences are below what this can tell apart. Hexes were checked by eye on stills at 1s and 3s.
