# Movement test run 3, read December 24, 2026

Recording: `2026-12-24 18-13-58.mp4` (1920x1080, 60 frames a second). Fights start at 4.617s (1-4), 55.75s (1-5), 144.95s (1-6)
and 183.6s (1-7). PLAN.md and TESTS.md were not opened before this was written.

**Boards.** All four are exactly as pictured in `run_3_five_units.png`, 1 star, no items. Enemies are the same as before.
1-5 repeats runs 1 and 2. In 1-6 and 1-7 Kayn and Olaf have swapped places, and so have Taric and Sett.
The augment differs from both earlier runs.

Hexes are row.column on the shared grid, as in `../run1/README.md`.

**The place decides, not the champion.** In 1-6 and 1-7 each unit walked the hexes that the other champion of its pair walked
from the same place in runs 1 and 2, for everything that happens before units start to attack.

| Starting hex | Runs 1 and 2 | Run 3 | Route in 1-6 and 1-7 |
|---|---|---|---|
| 3.6 | Olaf | Kayn | **2.5** |
| 3.5 | Kayn | Olaf | 3.4, 2.3 (then 1.4 in 1-7 only) |
| 4.7 | Sett | Taric | **3.7**, 2.6, 1.6 |
| 4.6 | Taric | Sett | 3.6, 3.7, 2.6, 1.7, 0.6, 0.5 |

The unit further right got the hex between the two each time, and the loser took the hex on its own left or the one just vacated.
The late start goes with the place too: the unit on 4.6 sets off one 1/30s step late whoever it is (Sett +0.038s and +0.034s,
Taric +0.031s to +0.039s). The unit on 3.5 is also late, but Olaf's delay reads shorter (+0.020s and +0.016s) than Kayn's
(+0.031s to +0.039s). Olaf's times read about 0.01s early in most fights, so it may be the same full step.

**1-5, third time:** same hexes in the same order as in runs 1 and 2 for all six units, each step within 0.1s. The two Olafs again set
off before the other four, by 0.03s this time (0.013s and 0.02s before). The size changes between runs, so only the order is safe.

**1-4 (new):**

| Unit | Start | Step 1 | Step 2 | Later | Sets off |
|---|---|---|---|---|---|
| Kayn | 3.7 | **2.6** | 1.7 | 0.6 at 0.8, stays; dashes to -1.6 at 4.0 | first |
| Olaf | 3.6 | 3.5 | 2.4 | 1.4 at 1.1, 0.4 at 1.6, stays | +0.008s |
| Taric | 1.7 | 1.6 | none | stays | first |
| Elise | 2.5 | 1.5 | none | stays | first |
| Sett | 3.2 | 2.1 | none | stays | first |
| enemy Lillia | 0.2 | 1.2 | none | stays | first |
| enemy Kennen, Neeko, Gnar | 0.5, -3.2, -3.6 | none | | stay | don't walk |

2.6 lies between Kayn and Olaf, and again the one on the right got it. Olaf isn't clearly late here.

**Limits.** All three pairs stand side by side in the same row, so this says nothing about pairs in different rows, or about the enemy's
side. That both units wanted the hex is still a guess. There is only one reading of 1-4.

Checked by eye on stills at 1s: every unit's feet are on or near the hex read. Gnar's bar moves as his model does, he stays on his hex.
