# Which of two equally short ways a unit takes

Claude, January 2, 2027. agrim: "search for any hypothesis worth investigating or better, a solution".

**Where it stands:** one rule gets 40 of the 41 equal ways to the nearest Tank that agrim's answers settle, and 21 of 22 ties in two games it wasn't made from. It has one known hole: five units in the same layout step forward where it says sideways. It is a hypothesis, not a proven rule. Except for agrim's own answers, a script or Codex read the steps. Nothing in the sim changes.

**Corrected later the same day:** the first version said 27 of 27. That counted only units whose near enemies all have the same ways, and it filed one of agrim's answers (Yorick, 4 5-5) under "walks to another Tank". He has two equal ways to the nearest Tank, and the rule names the wrong one.

It is about the question left open in [whom a unit walks to](2026-12-31-whom-a-unit-walks-to.md): "left on the home player's screen" was only a tendency, with seven real exceptions.

## The rule

**1. The way.** Each unit searches outward from its own hex, one step at a time, until it comes to a free hex beside its target. It walks the way the search came. Three details decide which way that is when several are equally short:

- It looks at the neighbours of a hex in one fixed order, as they lie on the **home** player's screen: left, up left, down left, up right, down right, right. A visitor sees this turned round.
- The hexes waiting to be searched are in a binary heap, sorted by the number of steps. A heap doesn't keep equals in the order they came. Of two equal children it moves the left one up, and the gap goes down to the bottom before the last entry fills it.
- A hex that is reached again in the same number of steps goes into the heap a second time. It keeps the way it was first reached.

```
push (0, start)
while the heap isn't empty:
    take the entry with the fewest steps, skip it if that hex was taken out before
    if the hex is beside the target: done, walk the way back to the first step
    for each neighbour in the order L UL DL UR DR R:
        skip it if it is off the board, taken, or was taken out before
        skip it if it was reached in fewer steps
        if it is new: remember where it was reached from
        push (steps + 1, neighbour)
```

**2. The moment.** Every unit plans on the starting board. Then they set off in the order that decides contests: the row nearer the middle first, then the unit further right on its own player's screen. When its turn comes a unit looks again. If its first hex was just taken, or if a shorter way that starts differently has opened up, it waits and plans again together with all the others who had to. An equally short other way changes nothing.

**3. The target**, as far as it is known: of the enemies in the fewest steps, the Tank closest in a straight line. Where two Tanks pull a unit different ways, its first step fits the closer one 55 of 56 times. If two are exactly level, the best idea is the one that holds for Tanks in reach, [first bought later](2026-12-29-two-tied-tanks.md) (see "What is open"). The openings below use something cruder, because opponents' purchases can't be seen: the Tank fewer teammates are already walking to, then the one further right.

**Why no left or right rule worked.** One free or taken hex changes how full the heap is, and so which of two equal entries comes out first. It can be two steps away, behind the unit, where it would never walk. In 12 places the same start hex, the same target hex and the same two open ways came up in different fights, and units took different ways. Any fixed order has to be wrong in all 12. This rule gets every step in 10 of them, and in 11 with the second look from part 2.

**Why it may be this odd.** Nobody would design it, but nobody has to. It is what comes out of an ordinary search written with the C++ standard library. The heap is the one in libc++, the library that comes with the clang compiler: its review page says that the left of two equal children is taken and that the gap goes to the bottom first ([D118003](https://reviews.llvm.org/D118003), read through a tool that summarises). Unreal's Linux builds seem to use libc++ by default, going by [a forum thread](https://forums.unrealengine.com/t/linker-error-with-c-std-lib-on-linux/399040). That TFT's fights run on such a build is a guess.

## What it rests on

Units with two or more equal ways to their nearest Tank, first steps that were on time or couldn't be timed. "Plain" is the first free one of left, up left, down left, up right, down right, right.

| Steps | Read by | Rule | Plain |
|---|---|---|---|
| agrim's answers | agrim | 40 of 41 | 28 |
| Games 15 and 16 | Codex | 49 of 49 | 45 |
| Other games, couldn't be timed | script | 84 of 89 | 72 |
| Other games, on time (152 of these made the rule) | script | 204 of 210 | 154 |
| **All readings** | | **337 of 348** | **271** |

These play the whole opening out, with all three parts. Parts 2 and 3 were made while looking at all these games, so this table is a fit and not a test. The search alone, without the second look, gets 330. Where the search and the plain order disagree, 75 times, the search is right 66 times and the plain order 7. Four of those 7 are in the known hole.

Two tests were written down before they were scored, both only for units whose near enemies all have the same ways, so that the target can't matter:

- **Games 15 and 16:** 21 of 22, where a plain order gets 20. The miss is Annie (16 3-5). She set off 1.4 ticks after the others, and with the second look from part 2 she comes out right. That part was found because of her and six others, so it doesn't count as blind.
- **Second and later steps,** one look at the board as it was then: 57 of 57 for the version that came out of it. A plain order gets 51.

**agrim's answers.** 22 of the 41 come from the two pages about equal ways, 9 from contests and 10 from other step notes. They include the seven exceptions to "left on the home player's screen". Most were known while the rule was being built, so they are not a blind test. Of all 88 first steps that agrim's words settle, equal or not, 85 are right. The misses are Yorick (4 5-5), Jax (4 5-1), who gets the hex that the rule gives to Dr. Mundo for the same reason, and Zac (3 3-6), who has no way at all at the start. Six answers that only say left or right are left out (the side is right in all six), and so are two of Katarina's, who isn't covered. Camille in 3 4-6 counts as up left, which is where agrim saw her go "at the beginning".

**Ranged units say nothing here.** 25 of 25, but a plain order gets those too.

**Is that luck?** Millions of versions were tried, so a good score on the steps it was made from proves little. Two checks on 223 ties, which include those 152. They are all units whose near enemies have the same ways, so the known hole isn't in them:

| Changed part, everything else fitted again | Fewest misses |
|---|---|
| None | 3 |
| Another order of the neighbours | 14 |
| A hex always queued again, or never | 20, 25 |
| Each entry carries its own first step | 29 |
| The order seen from each player's own side | 35 |
| First in, first out | 42 |
| The heap of Unreal, a textbook, or GCC's library (from memory) | 47, 43, 51 |
| Coin flips instead of the real steps, best of 737,280 versions | 83 to 85 |

## Whole openings from the starting board alone

With all three parts, nothing is taken from the recording except the board. Units it doesn't cover (Gwen, Nunu, Katarina, Rapid Firecannon) play back their recorded step.

| | Melee first steps right |
|---|---|
| Games 2 to 6 and 14 | 574 of 603 |
| Games 15 and 16 | 204 of 204 |
| Tocker's Trials runs (in the second one only agrim's team) | 156 of 158 |
| Test runs | 126 of 127 |
| **All** | **1,060 of 1,092** |

- Who leaves on time and who leaves late comes out right for 730 of 756 units.
- In every fight the late units leave together, and a few leave in a second group about twice as late. That is how agrim put it for three units in a row: the middle one loses its hex, and by then the other one is claimed too. Without the "shorter way" part, only 1,006 steps are right.
- Parts 2 and 3 were made while looking at these games, so 1,060 is a fit and not a test.
- How late the group is differs from fight to fight, from 0.65 to 5.6 ticks. Nothing tried explains it.

## What is open

- **The known hole.** Yorick (4 4-6 and 4 5-5), Dr. Mundo (4 5-1), Shyvana (4 5-2) and Amumu (5 3-6) stand in column 5 of their front row, straight across from the nearest Tank in its column 5. They can step sideways or forward. The rule says sideways, and they go forward. Seven visitors in all had that choice one step from their nearest Tank, and all seven went forward. Given their real steps, 10 of the 32 misses in the openings disappear, because other units then get their hexes right too.
  - They weren't heading for the second Tank behind the nearest one. In the 15 other fights with a second Tank at that distance where the step can tell, nobody walked to it.
  - Another 1.8 million versions of the search, with the five counted like every other tie, gave nothing better: the rule misses 17 of 398, the next best kind 49.
- **Which of two exactly level Tanks.** "First bought later" gets 11 of 12 first steps in agrim's normal games, by what Claude read from the shop and the bench. Against it: Yorick (16 6-2) walked to Annie, bought before 3-1, and not to Zac, bought after 5-3. In the first Tocker's run it gets 3 of 4. The idea that bought units sit in numbered places that are used again is out: of 576 versions none gives all of agrim's answers in games 17 and 18.
- **One real miss on equal ways:** Wukong goes up right in 6 5-6, and the rule says right. In 6 6-1, with the same hexes around him, he did go right.
- Claude looked at the frames of ten of the 32 misses. Seven are real. Swain in 14 4-2 is a mistake of the script: he stays, and Locke walks past him. Qiyana in 2 4-1 only leaves 0.3 s in, because she has no way at the start. Qiyana in 3 6-5 is unclear.
- **Tank first or closer first.** December 31 had "closer, then Tank", from one clip: Olaf in 16 5-2 ends at Ziggs and not at Annie, a Tank. On first steps "Tank first" is right 11 more times than "closer first", and two of those steps are agrim's (Garen 15 6-2, Kayn 14 5-2). "The closest enemy, or a Tank on a hex next to it", as [tftips.app](https://tftips.app/en/specs/battle) has it, does as well as "Tank first" and fits Olaf too.
- Evelynn, Gwen, Nunu, Katarina and Rapid Firecannon aren't covered.

## What was tried and dropped

Fixed orders of the six directions, and the same by row. Searching from the enemy back, or from both ends. Searches that lean toward the enemy. Waiting lists that keep the order. Hidden taken hexes and ground outside the board. Units that know each other's steps when they plan. The hex beside the most enemies or Tanks. Champion, role, items, stars and Health. One flood over the board that stops at the first Tank it meets. Numbered places for bought units.

## Corrections to what was said before

- The boards behind the script's earlier counts for equal ways lacked Infernal Idols, Training Dummies and Rakan's clones. So "86 of 114", "32 of 40" and "33 on time, 14 that don't fit" in the older file are off. agrim's own answers aren't affected.
- The older file calls "the same start gives the same step" weak evidence against a coin flip. It is strong: agrim's Tocker's runs 1 to 3 start from identical boards, and the units walk the same ways.

## What would settle it

agrim's own eyes on steps nobody has read, in clips where this rule and the plain order disagree, with the predictions written down first. Games 17 to 19 and 21 and the four of December 27 are unread. A clear miss there ends the rule as it is written.

The scripts are in the project files under `first-targets/walking/ties/jan2`. `rounds.py` plays the openings out and `newsearch_frozen.py` is the search.
