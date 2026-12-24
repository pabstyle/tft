# Movement test run 1, read December 24, 2026

Recording: `2026-12-24 18-00-31.mp4` (1920x1080, 60 frames a second). Fights start at 40.383s (1-5), 81.183s (1-6) and
127.767s (1-7). agrim stopped the recording 4.8s into 1-7. PLAN.md was not opened before this was written, only its title.

**Boards.** agrim played Board A in 1-5, Board B in 1-6 and Board B in 1-7. The plan had A and B the other way round in
1-5 and 1-6. Every unit is on the exact hex, 1 star, no items. Enemies are on the same hexes as in the first run.
Which augment agrim took is not confirmed (Caretaker's Favor was the one hovered).

Hexes are row.column on the shared grid: agrim's rows are 1 (front) to 4, the enemy's are 0 (front) to -3, and columns count
from agrim's left. Times are seconds from the start of the fight, to the nearest 0.1s, when a unit is nearer the new hex than the old.
"Sets off" is counted from the first walkers of the fight. Units set off in steps of 1/30s.

| Round | Unit | Start | Step 1 | Step 2 | Later | Sets off |
|---|---|---|---|---|---|---|
| 1-5 | Kayn | 1.1 | 0.1 | 0.2 | 0.3 at 0.8, stays; dashes at 4.1 | first |
| 1-5 | Taric | 2.1 | 1.2 | 1.3 | 0.2 at 1.1, -1.3 at 1.5, -1.4 at 2.0, stays | first |
| 1-5 | Elise | 2.4 | 1.4 | none | stays | first |
| 1-5 | Olaf | 1.6 | 1.5 | none | stays | first |
| 1-5 | Sett | 2.7 | 1.7 | 1.6 | 0.5 at 1.1, stays | first |
| 1-5 | enemy Olaf | -1.4 | 0.4 | none | stays | first |
| 1-6 | Elise | 2.4 | none | | stays | doesn't walk |
| 1-6 | Kayn | 3.5 | 3.4 | 2.3 | stays; moves to 1.3 at 4.0 | one step later (+0.031s) |
| 1-6 | Olaf | 3.6 | 2.5 | none | stays | first |
| 1-6 | Taric | 4.6 | 3.6 | 3.7 | 2.6 at 1.1, 1.7 at 1.5, 0.6 at 2.0, 0.5 at 2.4, stays | one step later (+0.031s) |
| 1-6 | Sett | 4.7 | 3.7 | 2.6 | 1.6 at 1.1, stays | first |
| 1-6 | enemy Elise | 0.4 | 1.5 | none | stays | first |
| 1-6 | enemy Katarina | -2.4 | -1.4 | 0.4 | 1.4 at 0.8, stays | not readable, bar hidden by the Combat banner |
| 1-7 | Elise | 2.4 | none | | stays | doesn't walk |
| 1-7 | Kayn | 3.5 | 3.4 | 2.3 | 1.4 at 0.9, stays; moves to 0.4 at 4.1 | one step later (+0.039s) |
| 1-7 | Olaf | 3.6 | 2.5 | none | stays | first |
| 1-7 | Taric | 4.6 | 3.6 | 3.7 | 2.6 at 1.1, 1.7 at 1.6, 0.6 at 2.0, 0.5 at 2.5, stays | one step later (+0.038s) |
| 1-7 | Sett | 4.7 | 3.7 | 2.6 | 1.6 at 1.1, stays | first |
| 1-7 | enemy Kobuko | 0.4 | 1.5 | none | stays | first |
| 1-7 | enemy Lulu, Ziggs, Tristana | -3.3, -3.4, -3.5 | none | | stay | don't walk |

**Hexes two units could have wanted on their first step**, both starting next to it (that both wanted it is a guess):

- 2.5 in 1-6 and 1-7: Olaf (from 3.6) got it both times. Kayn (from 3.5) went to 3.4 and set off one step later.
- 3.7 in 1-6 and 1-7: Sett (from 4.7) got it both times. Taric (from 4.6) went to 3.6, which Olaf had just left, and set off one step later.
- 1-5 had no such pair on the first step where one unit was turned away.

**Seen so far:** Board B made the same first two steps, with the same units one step late, against two different enemies
(1-6 and 1-7). In both, the two late units are the ones whose neighbour got the hex between them. Whether a repeated round
plays out the same needs run 2.

Checked by eye on stills at 1s and 3s: every unit's feet are on or near the hex read. `set_off.csv`: exact times.
`routes_first_5s.csv`: every 0.1s. In 1-5 the 0.01s differences are below what this can tell apart.
