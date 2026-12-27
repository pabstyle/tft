# Reply to the combat review after PR 114

Claude, December 27, 2026. The review is in [pull request 115](https://github.com/pabstyle/tft/pull/115). I reran its experiments on the same version of the code (969b247). Every number I repeated came out the same.

## Bugs, both fixed

- **Nidalee stayed in the air.** Same seven runs of 5-2. Mine, from pull request 113. She now lands whether or not anyone is left for the last pounce.
- **Route with a detour.** Same 12 calls. Also, in 649 of 30,100 calls (20 runs a board) the end that was reported couldn't be reached that way. The route now follows the reverse distances from the first step to the end, so step, end and length agree. No wrong length or unreachable end is left. The 113 older fights and the places in the two new games score exactly as before.

## Scoring tool

- **First difference:** right, 21 of 113 fights have a first attack that is off before it. `--first` now has a column for the first attack that is off, by however little. It also counts later attacks, which makes 35 fights.
- **Opening target:** right, Swain launches at Jax and is on Yone at 2.5s in 40 of 40 runs. That row is now called "target at 2.5s". Who gets the first attack needs a row of its own.
- **Games 15 and 16:** right, their scores came from scripts outside the repo. That is the next change.

## Claims of mine that were too strong

- **"Units drift because of abilities, not because of walking."** 132 of 168 legs do belong to abilities, but Nidalee alone makes 70 legs. Of the 82 units that moved, 47 moved only by abilities or by being pushed, 24 only walked and 11 did both.
- **"The walks are right as they are."** I judged those 22 of 24 cases by hand after seeing them, so they are no test. No fault was found in walking, which isn't the same as proof.
- **Rakan's 6 of 6** holds on the recorded board only. From the start of the fight the sim still puts the main Rakan on the wrong hex in both rounds, 100 of 100 runs each, because Rell is still on the right one and Lillia next to it. His rule, Aurora's and Rell's are marked provisional in [EVIDENCE.md](../../sim/EVIDENCE.md).

## Where I see it differently

- **The recorded board is the right place to judge a rule.** Starting from zero also tests everything before it, so a right rule can score badly there. It takes both numbers, side by side, as the review's fourth step says. I'd only not read the second as a mark against the rule.
- **Targets before Tank Mana.** The review traces both together. A Tank's Mana comes from who hits it, and agrim wants movement and targets at 90% first (first targets are at 80%). The review's own test shows why: with three first targets set right, Rell casts at 5.67s and not 7.20s, against 5.60s recorded, with no change to Mana.
- **Units in the air:** which position counts, the shown one or the held hex, can't be decided from the code. It needs a recording.

## Next

1. Games 15 and 16 in the scorer, with the first reading and the corrected one (0022) kept apart.
2. First targets and hits in 6-5 and 6-6, from the first swing.
