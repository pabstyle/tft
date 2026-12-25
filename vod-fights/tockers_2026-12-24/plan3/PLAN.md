# Movement test runs 8 and 9 (planned December 25, 2026, before either was played)

**If you are going to read the recordings: read them first, then come back to this file.**

Why did the enemy Zac plan again in 3-6 of the Sona game? His planned first step stayed free, but a teammate claimed a hex further along his way, and another enemy was then closer. In the recordings only 9 of 30 units whose step was free but no longer best started late ([numbers](../../set_off_normal/README.md#why-units-start-late)), and in most of those it can't be seen which of several equal steps the unit had planned. None of runs 1 to 7 puts a unit in Zac's exact spot.

Two runs with three boards each ([boards.json](boards.json), pictures made by `draw.cjs`). Each unit under test has exactly one shortest first step to one closest enemy. No other unit wants that step. In the "blocked" version a teammate claims a hex further along the way in the first moment, which makes the way longer and another enemy closer. In the "free" version one teammate stands elsewhere and nothing changes for the unit. The step the other units take first doesn't matter for this.

The enemies are the same in every run: 1-4 in the five recordings that show it, 2-1 in two recordings and 2-2 in four. In 2-1 and 2-2 the front enemies stand on 0.3 and 0.5 in both, next to agrim's units on 1.4 and 1.5, so nobody in front moves.

| Run | Round | Unit | Planned step | Teammate that differs | Version | If it plans again |
|---|---|---|---|---|---|---|
| 8 | 1-4 | 4.2 | 3.2 | 2.2 takes 1.2 | blocked | 3.3, to Kennen |
| 9 | 1-4 | 4.2 | 3.2 | stands on 3.3 | free | |
| 8 | 2-1 | 3.5 | 2.5 | 2.6 takes 1.6 | blocked | 2.4, to 0.3 |
| 8 | 2-2 | 3.5 | 2.5 | stands on 2.2 | free | |
| 8 | 2-2 | 4.4 | 3.4 | 2.2 takes 1.3 | blocked | 4.5 or 3.5, to 0.5 |
| 8 | 2-1 | 4.4 | 3.4 | stands on 2.6 | free | |
| 9 | 2-2 | 3.4 | 2.3 | 2.2 takes 1.3 | blocked | 2.4, to 0.5 |
| 9 | 2-1 | 3.4 | 2.3 | stands on 2.6 | free | |
| 9 | 2-1 | 4.4 | 3.5 | 2.6 takes 1.6 | blocked | 4.3 or 3.4, to 0.3 |
| 9 | 2-2 | 4.4 | 3.5 | stands on 2.2 | free | |

The sim today sends all ten to their planned step on the first tick.

**How to judge it, fixed now.** A unit "plans again" if it sets off at least one tick (1/30 s) after the rest or takes another first step than planned.

- The five free units have to set off on time with their planned step, at least 4 of 5. Otherwise the picture of planning itself is wrong and the test says nothing.
- 4 or 5 of the 5 blocked units plan again: that is what made Zac do it. The rule is built, and the recordings where units didn't do it have to be looked at again.
- 0 or 1 of 5: a way that gets blocked further along isn't the cause, and Zac stays unexplained.
- 2 or 3 of 5: something else decides too. Compare the ones that did with the ones that didn't.

The orange unit in 1-4 (4.4) can be left out without changing anything for 4.2.
