# What agrim's first targets show by themselves

agrim, December 29, 2026: get rules "by just looking at ground truths". So this starts from whom each unit attacked first, not from the sim's rules.

**Cases:** 144 targets agrim judged: 26 from before ([first_targets_by_agrim.json](../../vod-fights/first_targets_by_agrim.json)) and 118 chosen for the session ([first_targets_chosen.json](../../vod-fights/first_targets_chosen.json)). A Sona clip is left out, because she has no attack of her own. In 133 the unit starts with an enemy in reach. In 11 it has to walk first.

**What isn't agrim's:** who stands on which hex. An AI read those boards, and every distance below depends on them. agrim trusts the starting hexes: the clips showed 478 units at theirs, and none looked off. Roles are the game's own.

## With an enemy in reach (133)

Points 1 to 6 count the first 74. The 59 judged after them fit too.

1. **Nobody ever skips a closer hex.** The target is one of the enemies the fewest hexes away in 74 of 74. In 33 of them somebody further away was in reach too.
2. **A Tank wins if it is only slightly further.** Measured in a straight line, a Tank beat a closer unit that isn't one 13 times, from up to 0.39 hexes further away. From 0.54 further it lost 3 times out of 3 (Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1). Nothing between was seen.
3. **It is the role, not how tough the unit is.** Of the 21 openings where units of different roles are about as close, "the Tank" allows 20, the most Armor 17, the most items 15, the most Health 12.
4. **Between Tanks, the closest.** 13 of 13 where one was closer.
5. **Assassins come last.** Four cases now, but all pass over the same Briar on player 5's board, in two fights of the sixth recording. In the two newest, Leona in 3-6 and Wukong in 5-1 stand next to both Briar and Camille, a Fighter, and both took Camille. Camille stood on the same side both times, so side could explain it too. Still a hint.
6. **The choice is made before anyone moves.** In 20 of 20 clips chosen for it, the unit attacked the enemy that was closest at the start, not the one closest after the first steps. All 20 shoot from range, and where units stood after their steps came from the sim.

**One rule covers 2 to 5:** go by straight-line distance. Everyone within about half a hex of the closest counts as level. Among those take Tanks first and Assassins last, then the closest. It fits 133 of 133.

- It is simpler than the sim's rule, which counts steps, then hexes, then distance, then looks again at the neighbours of its first pick. Once the Training Dummy has the right role (below), the two never contradict each other on all 1,073 recorded openings, so nothing recorded can tell them apart.
- "Fewest hexes" isn't needed as a step of its own: with or without it the rule names the same enemies in all 1,073.
- What agrim's answers do rule out: the closest whatever the role (113 of 133), the nearest Tank in reach (129), and Tanks first among everyone the same number of hexes away (130).

## What "level" means

agrim, December 29, 2026: "equal" needs to be defined much more explicitly.

- **Distance** is the straight line from the middle of one hex to the middle of the other. Two neighbouring hexes are 1 apart. It is taken from the starting hexes, before anyone moves.
- **The closest distance** is that of the enemy with the shortest line, whatever its role.
- **Level** means no more than X further than the closest distance. X is somewhere from 0.39 up to, but not including, 0.54. Nobody has a case between, so the 0.5 in the tools is a round number and not a finding.
- **Exactly level** is the same distance to the hundredth. That is what the tie question below is about.

Only a few distances exist on the board, so agrim's cases come down to these. "Closer" is always a unit that isn't a Tank.

| Closer unit | Tank | Further by | Times as far | Who was attacked |
|---|---|---|---|---|
| 1.73 | 2.00 | 0.27 | 1.15 | The Tank, 1 of 1 |
| 3.46 | 3.61 | 0.14 | 1.04 | The Tank, 7 of 7 |
| 4.36 | 4.58 | 0.22 | 1.05 | The Tank, 1 of 1 |
| 3.61 | 4.00 | 0.39 | 1.11 | The Tank, 9 of 9 |
| 3.46 | 4.00 | 0.54 | 1.15 | Not the Tank, 3 of 3 |
| 3.00 | 3.61 | 0.61 | 1.20 | Not the Tank, 1 of 1 |

The meanings "level" could have, on the 133 openings:

| Level means | Fits | Ruled out by |
|---|---|---|
| Exactly the same straight-line distance | 113 | All 18 cases in the first four rows, and Draven in 6 3-6 and Janna in 6 5-1 |
| The same number of hexes | 130 | Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1: the Tank was as many hexes away and still lost |
| The same distance after rounding to whole hexes | 123 | 10 cases |
| Up to X further, X from 0.39 to 0.54 | 133 | Nothing yet |
| Up to K times as far, whatever K is | 132 at best | Nidalee in 3 5-5 against the three at 3.46 and 4.00: the same 1.15 times as far, and only Nidalee's Tank won |

So it is a fixed gap and not a percentage. That rests on one clip: Nidalee in 3 5-5 took Leona, a Tank 2.00 away, over Nunu at 1.73. 2.00 is exactly as many times 1.73 as 4.00 is of 3.46, and at 3.46 against 4.00 the Tank lost three times. agrim had been told what each meaning expects there before answering, so that answer isn't blind. It would be worth repeating on a board set up for it.

**Nunu isn't treated as a Tank.** Nunu's role is Magic Specialist, but the game's data also gives them a "Role.Magic.Tank" tag. If that counted, the closer Nunu would have been picked in three openings. All three went to the Tank behind: Syndra and Nidalee in 3 5-5 and Kai'Sa in 3 6-5.

Pairs nobody has recorded, each needing a board set up for it:

| Closer unit | Tank | Further by | Times as far | What it settles |
|---|---|---|---|---|
| 4.58 | 5.00 | 0.42 | 1.09 | X above or below 0.42 |
| 3.00 | 3.46 | 0.46 | 1.15 | X above or below 0.46 |
| 4.00 | 4.36 | 0.36 | 1.09 | Whether hexes count first: the Tank is within the gap but one hex further away |

The sim uses neither. It lets a Tank go first when it is as many hexes away as the closest unit and stands on a hex next to it. That gives the same enemy in all recorded openings, but not in the third row here, nor for a Tank that is level without standing next to the closer unit.

## A Training Dummy is a Tank

The first 60 had one miss: Mel in 14 7-1 went for the Training Dummy, and the sim named Thresh, a Tank slightly further away. The idea, "a Dummy counts like a Tank", was written down before any more clips were judged.

- **Four openings where it differs from the sim:** the Dummy in 4 of 4.
- **Four where Thresh is slightly closer than the Dummy:** Thresh in 4 of 4. So a Dummy isn't picked ahead of everyone.
- **Five more next to it:** four are exactly level between Thresh and the Dummy (Thresh three times, the Dummy once), and Zeri in 3 6-5 took Ekko, a Tank level with the Dummy, over Qiyana, who was closer. All fit.

Then the game's own data turned out to say it: the Training Dummy's role is `DA_Role_MagicTank_Manaless`. The sim calls it "Summon", a role we made up. So this is a wrong value in the sim and not an extra rule. With it corrected the sim allows 133 of 133 as well, and 127 without. It isn't corrected yet, because nothing in the sim changes before agrim says so.

The game's data also calls Pentakill's ghouls and the Iron Maiden Tanks (`DA_Role_AttackTank_Manaless`), where the sim has "Summon". No opening can test them, because they only arrive during a fight. agrim can judge clips where a unit picks its next target with one of them near.

agrim guessed the idea was about dummies, but had judged the nine clips before saying so.

## Melee units

agrim, December 29, 2026: melee targeting is unknown. This is about units that start next to two enemies, before anyone moves. 64 of the 133 do. For 40 of them the tests and pass marks were written down, outside this repo, before agrim judged them.

- **A Tank beside someone who isn't goes first: 20 of 20**, in 13 fights. 18 are from the new test, whose mark was all 18. Both stand exactly 1 hex away, so distance can't explain it, and neither does toughness: the Tank had more Health in 13 and more Armor in 13. agrim knew that this was being tested, and had seen it go that way twice.
- **A Fighter beside an Assassin:** the Fighter, 2 of 2, the same two champions both times (Leona in 6 3-6, Wukong in 6 5-1).
- **Two Tanks:** 42 cases and no rule (next section).

Riot's 18.3 notes say bugs had changed whom melee units target at the start. On these boards (19.2b) melee units follow the same rule as ranged ones.

## Exactly level (56 of the 133)

No rule found. The target was always one of the level enemies.

- **What agrim noticed while judging:** item count, star level and unit cost weren't a consistent deciding factor, and "it could well be a 50/50".
- **Fewer stars, tested on new cases: out.** In the first 20 melee ties the Tank with fewer stars was attacked in 13 of the 14 where stars differ. On 22 new ones it was 14. The mark was 20 to pass, and 16 or fewer to throw it out. So agrim was right about stars, and the first 14 were luck or a side effect.
- **Every other single feature has many exceptions too.** For the 42 melee ties, the attacked Tank against the other one: further right 24, left 18. More Health 16, less 26. More items 10, fewer 16, the same 16. More expensive 24, cheaper 9, the same 9.
- **The sim's guess, less Health,** is right in 32 of 56 judged ties.
- **Whoever joined agrim's team last** fits 17 of the 21 ties of agrim's own units where one joined in an earlier round. It was looked at after the answers were in, by the first recorded round with that unit, and the same idea failed a test before (14 of 21, [0017](0017-openings-of-two-new-games.md)). So it is a lead and not a rule.

**Is it a coin flip?** Not shown either way. When the same two Tanks were level again in a later fight, the choice mostly stayed the same: Braum over Sett 3 of 3, Garen over Yorick 3 of 3, Olaf over Taric 2 of 2, Yorick over Kennen 2 of 2, Thresh over a Training Dummy 3 of 4, Lillia and Nasus once each. A fair coin would rarely be that steady, but this was noticed afterwards, and it could be a hidden fixed order. Riot called equal distance "a 50/50 toss up" before 15.1. Tocker's Trials could repeat one tie exactly, but agrim doesn't trust its enemies: of equally short ways they took the one further right on agrim's screen in 12 of 13 cases, which the other team in normal games doesn't do. So the next step is the 36 ties between two Tanks from normal games that nobody has judged.

## Nobody in reach (11)

The same rule, from where units start, names the target in 7 of 11. The misses are K'Sante in 15 6-6, Kennen in 15 3-2, Taric in 15 3-1 and Jax in 15 6-5. In all four the nearest enemy is 4 or 5 hexes away. That is too few to read a rule from.

## What this doesn't prove

The rule was read off these same cases, from recordings the sim was tuned on. Many cases were chosen because rules disagree on them, so the shares compare rules and don't say how good one is. The next step is new games. `node tools/rival_targets.mjs` in `sim/` prints the counts for the rules.
