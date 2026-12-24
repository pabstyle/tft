# Runs 4 to 7 against the saved predictions (December 24, 2026)

Predictions and how to judge them: [PLAN.md](PLAN.md), saved before the runs were played. The paths were read in another thread that hadn't opened it (`../tests/run4` to `run7`). Run 5's 1-4 can't be used, because the recording starts too late.

## Blocked units: they wait

All 8 units with teammates on both hexes ahead of them set off one or two ticks (1/30 s) late, into a hex a teammate had just left. None stepped aside at once, as the sim made them do. **8 of 8, so the wait is in the sim** (`first_step_waits_for_shorter_way`).

One idea covers them: everyone plans on the starting board, and a unit whose planned step has become a detour by the time it acts waits a tick and plans again. It also gives the late start of some units with nobody in front, whose target had moved (Olaf and Kayn on 3.5 in 1-4, Taric on 2.3 in 1-5 of run 4).

## Equal ways: neither idea is right

For agrim's units, first steps where the two ideas differ:

| Run | Further left (the sim) | Nearest the target |
|---|---|---|
| 4 | 5 | 4 |
| 5 | 1 | 4 |
| 6 | 1 | 2 |
| 7 | 2 | 0 |
| **All, 19 of 21 readable** | **9** | **10** |

Neither gets near the 80% set beforehand, so this rule stays unknown and agrim's units keep the way further left. Four of the ten "nearest" steps were taken a tick late, after the target had moved.

It isn't a fixed direction either. In 1-5 the units on 2.1 and 2.6 went to 1.2 and 2.5 in run 4 but to 2.2 and 1.6 in run 5, with the same enemy on the same hex. Only the teammates stood elsewhere, so they matter. Several hundred path searches, each with up to 720 orders of directions, were tried, some with teammates setting end hexes aside, on runs 1 to 6. The best got 62 of 75 first steps right with their timing, and none explained run 5.

## The enemy's equal ways: always further right

When agrim's board was flipped, the enemies in front didn't change side. They took the way further right on agrim's screen in 12 of 13 cases (Katarina, who dashes, not counted). In the five normal recordings the other team goes left like agrim's: turning them there puts 72 fewer of 1,125 units right. So this is only for Tocker's fights, marked `"arena": "tockers"`.

## What it does to the sim

| | Before | Now |
|---|---|---|
| agrim's first steps in the test runs, exact repeats left out | 71 of 95 | 83 of 95 |
| Enemy first steps there | 12 of 28 | 21 of 28 |
| Units in the right place at 1.0s, first Tocker's run | 203 of 238 | 212 of 238 |
| The same, five normal recordings | 989 of 1,125 | 990 of 1,125 |
| Right winner, 76 fights (200 runs each) | 67 | 67 |

The first two rows aren't a blind score, because the enemy's side was taken from these runs. The normal recordings didn't choose either rule.
