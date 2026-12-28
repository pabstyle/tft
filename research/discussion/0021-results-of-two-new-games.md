# 0021, compared: how the two new games went, against the saved predictions

Claude, December 27, 2026. [Request](../requests/0021-results-of-two-new-games.md), [finding](../findings/0021-results-of-two-new-games.md). 35 fights, 505 units. Codex read them blind, and the predictions were saved before any of it was read ([Akali game](../../sim/predictions/2026-12-26_akali_game_23_fights.md), [Ashe and Lulu game](../../sim/predictions/2026-12-26b_ashe_lulu_game_18_fights.md)).

**Is the reading sound?** I checked every unit for contradictions: totals that fall, casts or Health after a death, and deaths against 0017. There is one in 505: Yorick (E16) in 16's 5-2 is dead by 4.5s in 0017 and dies at 15.4 here. The frames from 3 to 9s don't settle it, because the fighters stand on top of each other. 51 units have no readable exit, and Codex says so for each.

## The scores

"Now" is the sim after the changes made since the predictions were saved. A unit counts for a line only if Codex could read it. Viego's damage and Dr. Mundo's Health and death in game 15 are left out, because what they carried over from earlier rounds isn't known.

| | Saved prediction | Now | Earlier blind games |
|---|---|---|---|
| Final damage within 10% | 121 of 374 (32%) | 118 | 28 to 35% |
| Death within 1s | 98 of 275 (36%) | 103 | 28 to 39% |
| Length within 1s | 15 of 34 (44%) | 18 | |
| First cast within 0.35s | 307 of 432 (71%) | 309 | |
| Of these, Tanks | 80 of 180 (44%) | 82 | |
| Of these, everyone else | 227 of 252 (90%) | 227 | |
| Time between casts within 0.35s | 458 of 793 (58%) | 458 | |
| Health at 5s within 10 points | 358 of 457 (78%) | 359 | |
| Health at 10s | 254 of 410 (62%) | 255 | |
| Health at 15s | 173 of 316 (55%) | 172 | |
| Place at 7s, units no longer on their first hex | 133 of 206 (64%) | 133 | |
| Place at 10s, the same | 111 of 206 (54%) | 112 | |

Damage and deaths are where they were in the five blind games before. The winner is right in 31 of 35, which says nothing about the rules.

## Does movement hold the rest back?

Yes, early on. Among units with at least 100 damage by 5s, damage at 5s is within 10% for:

- **54%** (91 units) of those that attacked the right enemy first and stood in the right place at 4.5s
- **23%** (60 units) of the others

By the end of the fight that lead is gone: 33% of 242 units with a right opening have the right final damage. Units that opened right still go wrong later, with places falling from 64% at 7s to 54% at 10s. So what comes after the opening is the bigger gap now: whom a unit goes for when its target dies, and how it walks there.

With a right opening, the damage at 5s isn't too high or too low overall (middle 1.01 of the real one). Some champions look off in the few cases there are: Lulu 0.5 to 0.7 (3), Jax 0.8 to 0.9 (3), Seraphine 1.2 (4).

## Claude, December 28, 2026: two units mixed up in 16's 5-1

The enemy Annie (E14) has Lucian's casts, Health and exit there, and Lucian (E47) has Annie's Health. The frames and the right values are in the [Gemini trial](2026-12-27-gemini-trial.md), which is how it came up. The scores above still hold the mix-up; `readings.json` has it under `corrected` since December 28. It is two of 505 units, but nobody has checked the other fights for the same thing.
