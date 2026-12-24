# Movement test run 6, read December 24, 2026

Recording: `2026-12-24 19-33-59.mp4`, 60 frames a second. Fights start at 3.3s (1-4), 49.45s (1-5), 98.383s (1-6) and 158.967s (1-7).
The predictions in `plan2/PLAN.md` were not opened before this was written.

**Boards.** All four are exactly as pictured in `plan2/run_6.png`: five units, 1 star, no items (Kennen, Taric, Elise and Olaf in every round, with
Kayn in 1-4 and Sett in the others). The enemies are the same as in the earlier runs.

Hexes are row.column on the shared grid, as in `../run1/README.md`. "Later" times are seconds from the start of the fight.

| Round | Unit | Start | Step 1 | Step 2 | Later | Sets off after the first |
|---|---|---|---|---|---|---|
| 1-4 | Kennen | 2.1 | none | none |  | stays on its hex |
| 1-4 | Taric | 3.1 | 3.2 | 3.3 | 2.3 at 1.1, 1.3 at 1.6 | +0.036s, one step late |
| 1-4 | Elise | 3.2 | 2.2 | none |  | -0.003s, first |
| 1-4 | Kayn | 3.5 | 2.5 | 1.6 | 0.6 at 3.6 | +0.034s, one step late |
| 1-4 | Olaf | 4.6 | 3.6 | 2.6 |  | +0.001s, first |
| 1-4 | enemy Lillia | 0.2 | 1.2 | none |  | -0.000s, first |
| 1-4 | enemy Kennen | 0.5 | 1.6 | none |  | +0.000s, first |
| 1-4 | enemy Neeko | -3.2 | none | none |  | stays on its hex |
| 1-4 | enemy Gnar | -3.6 | -2.5 | none |  | moving from the first frame it is seen in |
| 1-5 | Kennen | 2.1 | 1.2 | 0.2 |  | +0.002s, first |
| 1-5 | Sett | 2.2 | 1.3 | none |  | -0.000s, first |
| 1-5 | Taric | 3.1 | 3.2 | 2.1 | 2.2 at 1.2, 2.3 at 1.6, 2.4 at 2.1, 1.5 at 2.5, 0.4 at 2.9 | +0.057s, two steps late |
| 1-5 | Elise | 3.2 | 2.1 | 1.1 | 0.1 at 1.1, -1.2 at 1.5, -1.3 at 2.0 | +0.028s, one step late |
| 1-5 | Olaf | 3.3 | 2.3 | 1.4 |  | -0.001s, first |
| 1-5 | enemy Olaf | -1.4 | 0.3 | none |  | +0.000s, first |
| 1-6 | Olaf | 1.7 | 1.6 | none |  | -0.010s, first |
| 1-6 | Elise | 3.3 | 3.4 | 3.5 | 2.5 at 1.1, 1.5 at 1.6 | +0.036s, one step late |
| 1-6 | Sett | 3.4 | 2.3 | none |  | +0.000s, first |
| 1-6 | Taric | 4.3 | 3.3 | 2.2 | 1.3 at 1.2 | +0.066s, two steps late |
| 1-6 | Kennen | 4.4 | 3.5 | 2.4 |  | +0.002s, first |
| 1-6 | enemy Elise | 0.4 | 1.4 | none |  | +0.035s, one step late |
| 1-6 | enemy Katarina | -2.4 | -1.5 | 0.5 |  | moving from the first frame it is seen in |
| 1-7 | Olaf | 3.3 | 2.3 | 1.4 |  | -0.001s, first |
| 1-7 | Kennen | 3.4 | 2.4 | none |  | +0.030s, one step late |
| 1-7 | Elise | 4.1 | 3.2 | 2.2 | 1.3 at 1.1, 0.3 at 1.5, 0.4 at 2.0 | +0.001s, first |
| 1-7 | Taric | 4.3 | 3.3 | 2.3 | 2.2 at 1.2, 1.2 at 1.6, 0.1 at 2.0, -1.2 at 2.4, -2.2 at 2.9 | +0.030s, one step late |
| 1-7 | Sett | 4.4 | 3.5 | 2.5 |  | +0.001s, first |
| 1-7 | enemy Kobuko | 0.4 | 1.5 | none |  | -0.004s, first |
| 1-7 | enemy Lulu | -3.3 | none | none |  | stays on its hex |
| 1-7 | enemy Ziggs | -3.4 | none | none |  | stays on its hex |
| 1-7 | enemy Tristana | -3.5 | none | none |  | stays on its hex |

## Units with a teammate in their way

A unit's front hexes are the two that touch it in the row ahead.

| Round | Unit | Start | Its front hexes at the start | What it did |
|---|---|---|---|---|
| 1-4 | Taric | 3.1 | 2.1 Kennen, who never moves; no second one at the edge | Waited one step (+0.036s), then went sideways to 3.2, which Elise had just left |
| 1-5 | Elise | 3.2 | 2.1 Kennen, 2.2 Sett | Waited one step (+0.028s), then took 2.1, which Kennen had just left |
| 1-5 | Taric | 3.1 | 2.1 Kennen; no second one at the edge | Waited two steps (+0.057s), then went sideways to 3.2, which Elise had just left |
| 1-6 | Taric | 4.3 | 3.3 Elise, 3.4 Sett | Waited two steps (+0.066s), then took 3.3, which Elise had just left |
| 1-6 | Kennen | 4.4 | 3.4 Sett, 3.5 free | Went to the free one at once |
| 1-7 | Taric | 4.3 | 3.3 Olaf, 3.4 Kennen | Waited one step (+0.030s), then took 3.3, which Olaf had just left |
| 1-7 | Sett | 4.4 | 3.4 Kennen, 3.5 free | Went to the free one at once |

- **All five units with no free front hex waited one or two steps of 1/30s, then moved into a hex a teammate had just set off from.** None stepped aside
  at once. They don't wait for the teammate to arrive anywhere, only to set off.
- **The two waits of two steps** follow a teammate who was itself one step late (Elise both times).

**Late without a teammate in front:** Kayn from 3.5 in 1-4 (+0.034s, to 2.5), Elise from 3.3 in 1-6 (+0.036s, sideways to 3.4, which Sett had just left,
while Sett took 2.3 in front of her), Kennen from 3.4 in 1-7 (+0.030s, to 2.4, while Olaf took 2.3) and enemy Elise in 1-6 (+0.035s, to 1.4).

**Limits.** Olaf in 1-6 is hidden behind agrim's own name tag from 0.15s, so only his first step is read (he stands on 1.6 by eye at 1s) and his set-off time
is less sure. Gnar in 1-4 and Katarina in 1-6 were hidden until they moved. Gnar's bar moves as his model does, so his -2.5 may not be a real step.
Hexes were checked by eye on stills at 1s and 3s.
