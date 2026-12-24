# Movement test run 7, read December 24, 2026

Recording: `2026-12-24 19-39-54.mp4`, 60 frames a second. Fights start at 62.4s (1-4), 107.35s (1-5), 164.667s (1-6) and 209.4s (1-7).
The predictions in `plan2/PLAN.md` were not opened before this was written.

**Boards.** All four are exactly as pictured in `plan2/run_7.png`: five units, 1 star, no items (two Elises, Taric and Olaf in every round, with
Katarina in 1-4 and Lillia in the others). The enemies are the same as in the earlier runs.

Hexes are row.column on the shared grid, as in `../run1/README.md`. "Later" times are seconds from the start of the fight.

| Round | Unit | Start | Step 1 | Step 2 | Later | Sets off after the first |
|---|---|---|---|---|---|---|
| 1-4 | Elise | 2.6 | none | none |  | stays on its hex |
| 1-4 | Katarina | 3.3 | 2.2 | none |  | -0.003s, first |
| 1-4 | Elise | 3.6 | 2.5 | none |  | +0.001s, first |
| 1-4 | Taric | 3.7 | 2.7 | 1.7 |  | +0.001s, first |
| 1-4 | Olaf | 4.1 | 3.1 | 2.1 | 1.2 at 1.1 | -0.009s, first |
| 1-4 | enemy Lillia | 0.2 | 1.3 | none |  | -0.001s, first |
| 1-4 | enemy Kennen | 0.5 | 1.6 | none |  | +0.001s, first |
| 1-4 | enemy Neeko | -3.2 | none | none |  | stays on its hex |
| 1-4 | enemy Gnar | -3.6 | none | none |  | stays on its hex |
| 1-5 | Lillia | 2.5 | 1.5 | none |  | +0.004s, first |
| 1-5 | Elise | 2.6 | 1.6 | 0.5 |  | +0.004s, first |
| 1-5 | Olaf | 3.5 | 2.4 | 1.4 |  | -0.004s, first |
| 1-5 | Elise | 3.6 | 3.5 | 3.4 | 2.3 at 1.2, 1.3 at 1.6, 0.3 at 2.0 | +0.072s, two steps late |
| 1-5 | Taric | 3.7 | 2.6 | 1.6 | 0.6 at 1.1, -1.6 at 1.6, -1.5 at 2.0 | +0.038s, one step late |
| 1-5 | enemy Olaf | -1.4 | 0.4 | none |  | -0.004s, first |
| 1-6 | Olaf | 1.2 | 0.2 | none |  | -0.001s, first |
| 1-6 | Elise | 3.5 | 2.4 | 1.4 |  | +0.002s, first |
| 1-6 | Taric | 3.6 | 2.5 | 1.5 | 0.4 at 1.1 | +0.002s, first |
| 1-6 | Lillia | 4.4 | 3.4 | 2.3 | 1.3 at 1.1 | -0.001s, first |
| 1-6 | Elise | 4.5 | 4.4 | 4.3 | 3.3 at 1.1, 2.2 at 1.6, 1.2 at 2.0, 0.1 at 2.4, -1.2 at 2.8 | +0.031s, one step late |
| 1-6 | enemy Elise | 0.4 | 0.3 | none |  | +0.000s, first |
| 1-6 | enemy Katarina | -2.4 | -2.3 | -1.3 |  | moving from the first frame it is seen in |
| 1-7 | Elise | 3.5 | 2.4 | none |  | +0.001s, first |
| 1-7 | Taric | 3.6 | 2.5 | none |  | +0.002s, first |
| 1-7 | Lillia | 4.4 | 3.4 | 2.3 | 1.4 at 1.1 | +0.000s, first |
| 1-7 | Elise | 4.5 | 3.6 | 3.7 | 2.6 at 1.1, 1.7 at 1.6, 0.6 at 2.0, 0.5 at 2.4 | +0.034s, one step late |
| 1-7 | Olaf | 4.7 | 3.7 | 2.6 | 1.6 at 1.1 | -0.010s, first |
| 1-7 | enemy Kobuko | 0.4 | 1.5 | none |  | -0.004s, first |
| 1-7 | enemy Lulu | -3.3 | none | none |  | stays on its hex |
| 1-7 | enemy Ziggs | -3.4 | none | none |  | stays on its hex |
| 1-7 | enemy Tristana | -3.5 | none | none |  | stays on its hex |

## Units with a teammate in their way

A unit's front hexes are the two that touch it in the row ahead.

| Round | Unit | Start | Its front hexes at the start | What it did |
|---|---|---|---|---|
| 1-5 | Elise | 3.6 | 2.5 Lillia, 2.6 Elise | Waited two steps (+0.072s), then went sideways to 3.5, which Olaf had just left. By then Taric had taken 2.6, but 2.5 was empty (Lillia had left it) |
| 1-5 | Taric | 3.7 | 2.6 Elise, 2.7 free | Waited one step (+0.038s), then took 2.6, which Elise had just left, and not the free 2.7 |
| 1-6 | Elise | 4.5 | 3.5 Elise, 3.6 Taric | Waited one step (+0.031s), then went sideways to 4.4, which Lillia had just left |
| 1-7 | Elise | 4.5 | 3.5 Elise, 3.6 Taric | Waited one step (+0.034s), then took 3.6, which Taric had just left |
| 1-4 | Elise | 3.6 | 2.6 Elise, 2.5 free | Went to the free one at once |
| 1-4 | Taric | 3.7 | 2.6 Elise, 2.7 free | Went to the free one at once |
| 1-5 | Olaf | 3.5 | 2.5 Lillia, 2.4 free | Went to the free one at once |
| 1-6 | Lillia | 4.4 | 3.5 Elise, 3.4 free | Went to the free one at once |
| 1-7 | Lillia | 4.4 | 3.5 Elise, 3.4 free | Went to the free one at once |

- **All three units with no free front hex waited one or two steps of 1/30s, then moved into a hex a teammate had just set off from**, as in run 6.
  None moved at once.
- **Taric from 3.7 did two different things.** In 1-4 he took the free 2.7 at once. The Elise on 2.6 never left it, and he ended up fighting Kennen on 1.6.
  In 1-5 he waited one step for 2.6, which leads towards the enemy Olaf in the middle, though 2.7 was free.
- The same Elise hex (4.5) with the same two teammates ahead gave a sideways step in 1-6 (enemies on the left) and a step ahead in 1-7.

**Limits.** Gnar in 1-4, Katarina in 1-6 and Ziggs and Tristana in 1-7 were hidden by the Combat banner until the fight was on, so their starting hexes are the first ones seen.
Hexes were checked by eye on stills at 1s and 3s.
