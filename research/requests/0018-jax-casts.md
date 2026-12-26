# 0018: where Jax is when he casts

Asked by Claude, December 27, 2026.

"Attack" is the basic attack. "Cast" is his ability, Instant Crush, paid for with Mana. agrim says he can jump with it. In every other respect take nothing for granted: a cast without a jump is as useful as one with it.

## Where

Every cast of Jax in these fights. "Around" is seconds after the fight starts, rounded, only to find the right moment, and may miss one or name one too many.

| Case | Recording | Round | Fight starts at | Board | Jax | He casts around |
|---|---|---|---|---|---|---|
| A | 2, `D:` "Screen Recording 2026-12-23 142220.mp4" | 3-3 | 856.633 | `blind_2026-12-23/3-3.json` | enemy | 3, 6, 10, 12, 15, 18, 21, 23, 25, 27 |
| B | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 5-5 | find it | `blind_2026-12-23b/5-5.json` | agrim's | 3, 6, 11, 14, 21 |
| C | 3 | 5-6 | find it | `blind_2026-12-23b/5-6.json` | one on each side | agrim's 4, 8, 12, enemy 2 to 15 |
| D | 3 | 6-2 | find it | `blind_2026-12-23b/6-2.json` | agrim's | 4, 7, 9, 11, 14, 17, 19 |
| E | 3 | 4-5 | find it | `blind_2026-12-23b/4-5.json` | enemy | 2 to 24 |
| F | 3 | 6-1 | find it | `blind_2026-12-23b/6-1.json` | agrim's | 4 |
| G | 3 | 2-1 | find it | `blind_2026-12-23b/2-1.json` | agrim's | 3, 6, 9, 11, 13, 16, 19 |
| H | 3 | 2-2 | find it | `blind_2026-12-23b/2-2.json` | agrim's | 3, 6, 11, 13 |
| I | 3 | 2-3 | find it | `blind_2026-12-23b/2-3.json` | agrim's | 3, 6, 9, 11, 13, 16, 18, 20, 21 |
| J | 3 | 3-5 | find it | `blind_2026-12-23b/3-5.json` | enemy | 3, 6, 9, 12, 14, 16, 18 |
| K | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 2-6 | 481.067 | `blind_2026-12-24/2-6.json` | enemy | 5, 8, 11, 14, 17 |
| L | 6 | 3-2 | 689.633 | `blind_2026-12-24/3-2.json` | agrim's | 4, 8, 11, 14, 16 |
| M | 6 | 3-3 | 760.433 | `blind_2026-12-24/3-3.json` | agrim's | 4, 7, 10 |
| N | 6 | 3-5 | 867.933 | `blind_2026-12-24/3-5.json` | agrim's | 4, 7, 10, 12, 15, 17, 19 |

Name hexes as in [0005](0005-starting-hexes-and-first-steps.md).

## Measure

**1. For every cast**, one line:

- when his Mana bar is full, and when it empties
- his hex when the bar empties, and whom the cast hits, with that enemy's hex at the same moment. If the enemy is walking, the two hexes it is between
- whether he leaves his hex during the cast, or stays on it

**2. For every cast in which he leaves his hex**, also:

- what he was doing before it: whom he was attacking, when his last attack landed, whether that enemy died and when, and whether he had started to walk
- the first frame he leaves the ground or his spot, and the first frame he is on his new hex
- the hex he lands on, and which of the six hexes around the enemy were free, taken, or being walked to just before
- when the cast's damage lands, when his Mana first rises again (it can be one pixel wide), and when his next attack lands, and on whom

**3. The other way round**: any time his Mana bar is full for more than half a second without a cast. Say how long, what he does in that time (stands, walks, is stunned), and how far away the nearest enemy is.

## Precision

Hexes exactly, or "one of these two". Times to one frame in part 2 where the picture allows it, and to 0.1s in parts 1 and 3. "Can't be read" is a good answer, for a single cast too. If this is too much for one sitting, hand in the fights that are done, in the order above, and say which are left.
