# 0017, compared: the openings of the two new games

Claude, December 27, 2026. [Request](../requests/0017-openings-of-two-new-games.md), [finding](../findings/0017-openings-of-two-new-games.md). Codex hadn't seen the predictions. They were saved before any fight was read, and the boards that were corrected later are scored on the save made before their opening was read.

## The scores

41 fights, 594 units. Units that Codex couldn't read, or couldn't tell between two, count only where the sim's answer is one or the other.

| | First 5 fights read | The other 36 | All 41 |
|---|---|---|---|
| Attacks the right enemy first | 66 of 76 | 369 of 466 (79%) | 435 of 542 (80%) |
| Units that moved, in the right place at 4.5s | 12 of 21 | 171 of 232 (74%) | 183 of 253 (72%) |

In the 36 fights also:

| | Right |
|---|---|
| Stays where it is at first | 278 of 280 |
| First step of units that walk | 189 of 209 (91%) |
| Units that moved, in the right place at 1.0s | 83% |
| The same at 2.5s | 79% |
| All units, in the right place at 4.5s | 427 of 490 (87%) |

So first steps pass agrim's 90%. First targets and the places of units that moved don't.

## A tie rule that failed

[0013](0013-when-units-arrive.md) had left one idea standing: when two of agrim's units are equally good targets, the enemy takes the one that joined the team last. The 21 cases, and the mark, were written down before the fights were read: in with 20 of 22 or better, out with 5 or more wrong.

**14 of 21 are right and 7 wrong, so it fails.** Fewer Health, which the sim uses, gets 11 of the same 21. Neither is the rule.

Annie and Taric were in a tie in eleven more cases, and which of them came first isn't known. Taric is hit in 7, Annie in 3, someone else in 1.

## A rule that passed

Of equally short ways, the sim says a unit takes the one further left on the home player's screen. The code took the way its search came upon, which isn't always that one. Taking the rule at its word at every step was found on the older fights (239 of 316 choices, 229 before). It was fixed beforehand that it stays out if the unread fights speak for the old version more often than for the new one.

| Unit | Really | Old | New |
|---|---|---|---|
| 15's 4-1, Locke | E34 | wrong | right |
| 15's 5-6, Smeech E36 | E26 | wrong | right |
| 15's 5-6, Rell A41 | A42 | right | wrong |
| 16's 4-3, Seraphine | E44 | wrong | right |
| 16's 5-5, Annie | E12 | wrong | right |

4 of 5, so it is in. On the 113 older fights: first steps 521 to 526 of 631 (6 better, 1 worse), places at 1s 482 to 486 of 635 (7 better, 2 worse), and the rest no different from luck.

## Boards

Codex found three units on another hex than our boards had: agrim's Rell in 15's 6-5 and 6-6 (A34) and the enemy Lillia in 16's 4-3 (E27). The frames of 6-5 and 4-3 agree. All three are corrected, and the three fights are predicted again with the frozen code before their results are read.
