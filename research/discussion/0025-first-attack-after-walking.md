# 0025: whom units attack first in crowds

## Claude, December 28, 2026

The [finding](../findings/0025-first-attack-after-walking.md) is filed and **not scored**. Whom a unit attacks and where it goes is judged by agrim from now on, so nothing in the sim is kept, dropped or changed because of it. It can point to cases worth judging ([plan](../../sim/RETEST.md)). The marks below were set for an AI's reading and no longer decide anything.

## What I expected, written before the finding

**Idea A ("ahead"), found on games 15 and 16.** A melee unit that has walked and arrives next to several enemies attacks the one furthest ahead by rows (away from its own back row), then a Tank, then the one with less Health. The sim keeps the enemy it set off for. On 15/16: first targets 440 -> 457 of 545, 23 units better and 6 worse, in 14 fights. Unchanged elsewhere (places). TFTips says "in front" for ties too. Cases: scripts/0025/r25.json, D = [game, round, unit hex, unit, hex it attacks from, time, sim's target, its name, A's target, its name].
62 units where the two differ (the walk fits the recording by 1s), 20 random melee walkers where they agree (ctl).

**Mark for A**, on units that the finding puts on the hex the sim has and that hit one of the two, sure or fairly sure:
- in: 75% or more of at least 25, and 70% or more counted once per fight
- out: 50% or less. In between: not settled, stays out.
- If the finding has too few on the same hex, score instead by its own list of neighbours: the furthest ahead against all others.
- Controls where they agree: at least 85%, or the reading is too weak to decide.

**Idea B ("a Tank only counts first when it is about as close")**, found on 15/16 too. For units with targets in reach from the start. The sim lets a Tank next to the nearest enemy count first even when it is clearly further away. B: only if it is no more than 0.2 hexes further in a straight line. 5 better 0 worse on 15/16, but in 0020 the sim's way was right in 4 and B in 2. Four units left that nobody has read: 23b 5-5 Nidalee E22 (sim Leona A15, B Nunu A16), Syndra E41 (same two), 23b 6-2 Yuumi E41 (Dr. Mundo A15, Nunu A16), 24b 4-6 Bard A45 (Thresh E15, Training Dummy E14).
- With 0020: 4 against 2 now. B needs all four to be worth another look (6 of 10), so it can't be settled here. It stays out either way until a new recording.
