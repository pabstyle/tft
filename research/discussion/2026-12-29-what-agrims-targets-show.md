# What agrim's first targets show by themselves

agrim, December 29, 2026: get rules "by just looking at ground truths". So this starts from whom each unit attacked first, not from the sim's rules.

**Cases:** 98 targets agrim judged: 26 from before ([first_targets_by_agrim.json](../../vod-fights/first_targets_by_agrim.json)) and 72 chosen for the session ([first_targets_chosen.json](../../vod-fights/first_targets_chosen.json)). A Sona clip is left out, because she has no attack of her own. In 87 the unit starts with an enemy in reach. In 11 it has to walk first.

**What isn't agrim's:** who stands on which hex. An AI read those boards, and every distance below depends on them. agrim trusts the starting hexes: the clips showed 478 units at theirs, and none looked off. Roles are the game's own.

## With an enemy in reach (87)

Points 1 to 6 count the first 74. The 13 judged after them fit too.

1. **Nobody ever skips a closer hex.** The target is one of the enemies the fewest hexes away in 74 of 74. In 33 of them somebody further away was in reach too.
2. **A Tank wins if it is only slightly further.** Measured in a straight line, a Tank beat a closer unit that isn't one 13 times, from up to 0.39 hexes further away. From 0.54 further it lost 3 times out of 3 (Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1). Nothing between was seen.
3. **It is the role, not how tough the unit is.** Of the 21 openings where units of different roles are about as close, "the Tank" allows 20, the most Armor 17, the most items 15, the most Health 12.
4. **Between Tanks, the closest.** 13 of 13 where one was closer.
5. **Assassins come last.** Only 2 cases, both passing over the same Briar on the same player's board. That is a hint.
6. **The choice is made before anyone moves.** In 20 of 20 clips chosen for it, the unit attacked the enemy that was closest at the start, not the one closest after the first steps. All 20 shoot from range, and where units stood after their steps came from the sim.

**One rule covers 2 to 5:** go by straight-line distance. Everyone within about half a hex of the closest counts as level. Among those take Tanks first and Assassins last, then the closest. It fits 87 of 87.

- It is simpler than the sim's rule, which counts steps, then hexes, then distance, then looks again at the neighbours of its first pick. Once the Training Dummy has the right role (below), the two never contradict each other on all 1,073 recorded openings, so nothing recorded can tell them apart.
- "Fewest hexes" isn't needed as a step of its own: with or without it the rule names the same enemies in all 1,073.
- What agrim's answers do rule out: the closest whatever the role (71 of 87), the nearest Tank in reach (83), and Tanks first among everyone the same number of hexes away (84).

## What "level" means

agrim, December 29, 2026: "equal" needs to be defined much more explicitly.

- **Distance** is the straight line from the middle of one hex to the middle of the other. Two neighbouring hexes are 1 apart. It is taken from the starting hexes, before anyone moves.
- **The closest distance** is that of the enemy with the shortest line, whatever its role.
- **Level** means no more than X further than the closest distance. X is somewhere from 0.39 up to, but not including, 0.54. Nobody has a case between, so the 0.5 in the tools is a round number and not a finding.
- **Exactly level** is the same distance to the hundredth. That is what the tie question below is about.

Only a few distances exist on the board, so agrim's cases come down to these. "Closer" is always a unit that isn't a Tank.

| Closer unit | Tank | Further by | Times as far | Who was attacked |
|---|---|---|---|---|
| 3.46 | 3.61 | 0.14 | 1.04 | The Tank, 7 of 7 |
| 4.36 | 4.58 | 0.22 | 1.05 | The Tank, 1 of 1 |
| 3.61 | 4.00 | 0.39 | 1.11 | The Tank, 6 of 6 |
| 3.46 | 4.00 | 0.54 | 1.15 | Not the Tank, 3 of 3 |
| 3.00 | 3.61 | 0.61 | 1.20 | Not the Tank, 1 of 1 |

The meanings "level" could have, on the 87 openings:

| Level means | Fits | Ruled out by |
|---|---|---|
| Exactly the same straight-line distance | 71 | All 14 cases in the first three rows, and Draven in 6 3-6 and Janna in 6 5-1 |
| The same number of hexes | 84 | Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1: the Tank was as many hexes away and still lost |
| The same distance after rounding to whole hexes | 77 | 10 cases |
| Up to X further, X from 0.39 to 0.54 | 87 | Nothing yet |
| Up to K times as far, K from 1.11 to 1.15 | 87 | Nothing yet |

So a fixed gap and a gap that grows with distance both fit. They part where the closer unit is very near: 1.73 against 2.00 is only 0.27 further, but 1.15 times as far. One recorded opening has that, and agrim gets it as a clip.

Pairs nobody has recorded, each needing a board set up for it:

| Closer unit | Tank | Further by | Times as far | What it settles |
|---|---|---|---|---|
| 4.58 | 5.00 | 0.42 | 1.09 | X above or below 0.42 |
| 3.00 | 3.46 | 0.46 | 1.15 | X above or below 0.46 |
| 4.00 | 4.36 | 0.36 | 1.09 | Whether hexes count first: the Tank is within the gap but one hex further away |
| 4.00 | 4.58 | 0.58 | 1.15 | A fixed gap against one that grows |

The sim uses neither. It lets a Tank go first when it is as many hexes away as the closest unit and stands on a hex next to it. That gives the same enemy in all recorded openings, but not in the third row here, nor for a Tank that is level without standing next to the closer unit.

## A Training Dummy is a Tank

The first 60 had one miss: Mel in 14 7-1 went for the Training Dummy, and the sim named Thresh, a Tank slightly further away. The idea, "a Dummy counts like a Tank", was written down before any more clips were judged.

- **Four openings where it differs from the sim:** the Dummy in 4 of 4.
- **Four where Thresh is slightly closer than the Dummy:** Thresh in 4 of 4. So a Dummy isn't picked ahead of everyone.
- **Five more next to it:** four are exactly level between Thresh and the Dummy (Thresh three times, the Dummy once), and Zeri in 3 6-5 took Ekko, a Tank level with the Dummy, over Qiyana, who was closer. All fit.

Then the game's own data turned out to say it: the Training Dummy's role is `DA_Role_MagicTank_Manaless`. The sim calls it "Summon", a role we made up. So this is a wrong value in the sim and not an extra rule. With it corrected the sim allows 87 of 87 as well, and 81 without. It isn't corrected yet, because nothing in the sim changes before agrim says so.

The game's data also calls Pentakill's ghouls and the Iron Maiden Tanks (`DA_Role_AttackTank_Manaless`), where the sim has "Summon". No opening can test them, because they only arrive during a fight. agrim can judge clips where a unit picks its next target with one of them near.

agrim guessed the idea was about dummies, but had judged the nine clips before saying so.

## Melee units: an open question

agrim, December 29, 2026: melee targeting is unknown. This is about units that start next to two enemies, before anyone moves. 22 of the 87 do.

- **A Tank beside someone who isn't:** the Tank, 2 of 2 (Yorick in 15 4-1, Elise in 15 2-5). Too few for a rule.
- **Two Tanks:** 20 cases and no rule. Seen from the unit's own team, 10 took the one on the left and 10 the one on the right.
- **What agrim noticed while judging:** item count, star level and unit cost weren't a consistent deciding factor, and "it could well be a 50/50". This is an observation, not a settled rule.
- **Checked on the boards:** items don't decide it (more items 4 times, fewer 7, the same 9), and neither does cost (the more expensive 12, the cheaper 5, the same 3). Stars and Health get a test of their own on 40 openings nobody has judged yet. What is expected there was written down before, outside this repo.
- Riot's 18.3 notes say bugs had changed whom melee units target at the start, and no later note says they were fixed.

Setting up the same tie between two Tanks several times in Tocker's Trials would show whether one board always gives the same pick.

## Exactly level (32 of the 87)

No rule found. In the 20 drawn for this, the target was always one of the level enemies. The sim's guess, less Health, is right in 15 of those 20, but only in 19 of 34 judged ties altogether. The best other feature, fewer stars, got 14 of 18 on the ties up to then. Out of about 17 features tried, coin flips would give one that good about 8% of the time. A coin flip fits too: Riot called it "a 50/50 toss up" before 15.1. Replaying one identical tie several times in Tocker's Trials would show whether it is chance.

## Nobody in reach (11)

The same rule, from where units start, names the target in 7 of 11. The misses are K'Sante in 15 6-6, Kennen in 15 3-2, Taric in 15 3-1 and Jax in 15 6-5. In all four the nearest enemy is 4 or 5 hexes away. That is too few to read a rule from.

## What this doesn't prove

The rule was read off these same cases, from recordings the sim was tuned on. Many cases were chosen because rules disagree on them, so the shares compare rules and don't say how good one is. The next step is new games, with melee units among them. `node tools/rival_targets.mjs` in `sim/` prints the counts for the rules.
