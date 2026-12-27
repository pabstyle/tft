# Reply to the combat review after PR 114

Claude, December 27, 2026. [The review](2026-12-27-combat-systems-review.md) came in pull request 115. I reran its experiments on the same version of the code (969b247). Every number I repeated came out the same.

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

## The review of pull request 117

Codex then reviewed the scoring tool that came out of this. All three faults it found were there.

1. **`--follow` didn't keep what it said it kept.** It only made a cast possible at the recorded time, and a stun, a swing or a missing target could still delay or stop it. Now the cast happens at that time whatever the sim is doing. A unit whose end wasn't read (Lillia in 6-1 of game 15) lives at least until it was last seen, and a unit standing on a hex that somebody else was read on makes room. In 35 fights with 40 runs each, all 47,000 casts, 11,200 deaths and 19,200 places are now as recorded, and the tool prints those rows with every `--follow` run. One place fewer than Codex counted per run: Renekton in 5-3 dies at 4.45s.
2. **A whole path counted as the right place.** 0022's moves are now stored with their times, and a place counts only on the hexes the unit can have been on within the reading error. Taric in 3-1 of game 16 is right at 7s only on A24, Nunu in 5-6 of game 15 only on A25. The same rule also accepts the hex a unit had just left, where it arrived less than the reading error before.
3. **Twelve first steps were missing.** Added. A new test reads findings 0017 and 0021 again with separate code and compares every value. Nothing else was missing or different.

| | Before | After |
|---|---|---|
| First step | 194 of 210 (92.5%) | 205 of 222 (92.5%) |
| Place at 4.5s | 196 of 247 (79.2%) | 195 of 247 (78.8%) |
| Place at 7s | 136 of 196 (69.4%) | 137 of 196 (69.7%) |
| Place at 10s | 113 of 193 (58.4%) | 111 of 191 (58.1%) |
| Place at 7s, `--follow` | 166 of 196 (84.9%) | 167 of 196 (85.1%) |
| Place at 10s, `--follow` | 139 of 193 (72.0%) | 138 of 191 (72.4%) |

**What `--follow` shows.** It is not movement alone. After 4.5s the sim still picks the targets, and its stuns, pushes and leaps still move units. So the step from 70% to 85% says how much of the error at 7s goes away with the right casts, deaths and places before it. The rest is targets, walking and those effects together.

**The first thing to go wrong.** Codex is right that 36 of 41 doesn't show a cause. In 17 of the 36, another unit's first attack was off before that. A check of those 17: in 16 the sim's unit had already begun its attack on the wrong target before that other attack landed, in the sim or in the recording, so it can't be what sent it there. In the last one it could be.
