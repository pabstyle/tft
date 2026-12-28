# What agrim's first targets show by themselves

agrim, December 29, 2026: get rules "by just looking at ground truths". So this starts from whom each unit attacked first, not from the sim's rules.

**Cases:** 85 targets agrim judged: 26 from before ([first_targets_by_agrim.json](../../vod-fights/first_targets_by_agrim.json)) and 59 of the 60 from the session ([first_targets_chosen.json](../../vod-fights/first_targets_chosen.json)). Sona is left out, because she has no attack of her own. In 74 the unit starts with an enemy in reach. In 11 it has to walk first.

**What isn't agrim's:** who stands on which hex. An AI read those boards, and every distance below depends on them. Roles are the game's own, by champion name.

## With an enemy in reach (74)

1. **Nobody ever skips a closer hex.** The target is one of the enemies the fewest hexes away in 74 of 74. In 33 of them somebody further away was in reach too.
2. **A Tank wins if it is only slightly further.** Measured in a straight line, a Tank beat a closer unit that isn't one 13 times, from up to 0.39 hexes further away. From 0.54 further it lost 3 times out of 3 (Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1). Nothing between was seen.
3. **It is the role, not how tough the unit is.** Of the 21 openings where units of different roles are about as close, "the Tank" allows 20, the most Armor 17, the most items 15, the most Health 12.
4. **Between Tanks, the closest.** 13 of 13 where one was closer.
5. **Assassins come last.** Only 2 cases, both passing over the same Briar on the same player's board. That is a hint.
6. **The choice is made before anyone moves.** In 20 of 20 clips chosen for it, the unit attacked the enemy that was closest at the start, not the one closest after the first steps. All 20 shoot from range, and where units stood after their steps came from the sim.

**One rule covers 2 to 5:** go by straight-line distance. Everyone within about half a hex of the closest counts as level. Among those take Tanks first and Assassins last, then the closest. It fits 73 of 74, and the last one is being checked on clips of its own.

- It is simpler than the sim's rule, which counts steps, then hexes, then distance, then looks again at the neighbours of its first pick. On all 1,073 recorded openings the two never contradict each other, so nothing recorded can tell them apart.
- "Fewest hexes" isn't needed as a step of its own: with or without it the rule names the same enemies in all 1,073.
- What agrim's answers do rule out: the closest whatever the role (59 of 74), the nearest Tank in reach (66), and Tanks first among everyone the same number of hexes away (70).

## Exactly level (27 of the 74)

No rule found. In the 20 drawn for this, the target was always one of the level enemies. The sim's guess, less Health, is right in 15 of those 20, and in 18 of 29 with the other judged ties. The best other feature, fewer stars, gets 14 of 18. Out of about 17 features tried, coin flips would give one that good about 8% of the time. A coin flip fits too: Riot called it "a 50/50 toss up" before 15.1. Replaying one identical tie several times in Tocker's Trials would show whether it is chance.

## Nobody in reach (11)

The same rule, from where units start, names the target in 7 of 11. The misses are K'Sante in 15 6-6, Kennen in 15 3-2, Taric in 15 3-1 and Jax in 15 6-5. In all four the nearest enemy is 4 or 5 hexes away. That is too few to read a rule from.

## What this doesn't prove

The rule was read off these same cases, from recordings the sim was tuned on. Many cases were chosen because rules disagree on them, so the shares compare rules and don't say how good one is. The next steps are agrim checking the starting hexes of the openings in 2 to 5, then new games. `node tools/rival_targets.mjs` in `sim/` prints the counts for the rules.
