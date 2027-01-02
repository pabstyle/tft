# What agrim's first targets show by themselves

agrim, December 29, 2026: get rules "by just looking at ground truths". So this starts from whom each unit attacked first, not from the sim's rules.

**Cases:** 180 targets agrim judged: 26 from before ([first_targets_by_agrim.json](../../vod-fights/first_targets_by_agrim.json)) and 154 chosen for the session ([first_targets_chosen.json](../../vod-fights/first_targets_chosen.json)). A Sona clip is left out, because she has no attack of her own. In 169 the unit starts with an enemy in reach. In 11 it has to walk first.

**What isn't agrim's:** who stands on which hex. An AI read those boards, and every distance below depends on them. agrim trusts the starting hexes: the clips showed 478 units at theirs, and none looked off. Roles are the game's own.

## With an enemy in reach (169)

Points 1 to 6 count the first 74. The 95 judged after them fit too.

1. **Nobody ever skips a closer hex.** The target is one of the enemies the fewest hexes away in 74 of 74. In 33 of them somebody further away was in reach too.
2. **A Tank wins if it is only slightly further.** Measured in a straight line, a Tank beat a closer unit that isn't one 13 times, from up to 0.39 hexes further away. From 0.54 further it lost 3 times out of 3 (Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1). Nothing between was seen.
3. **It is the role, not how tough the unit is.** Of the 21 openings where units of different roles are about as close, "the Tank" allows 20, the most Armor 17, the most items 15, the most Health 12.
4. **Between Tanks, the closest.** 13 of 13 where one was closer.
5. **Assassins come last.** Four cases now, but all pass over the same Briar on player 5's board, in two fights of the sixth recording. In the two newest, Leona in 3-6 and Wukong in 5-1 stand next to both Briar and Camille, a Fighter, and both took Camille. Camille stood on the same side both times, so side could explain it too. Still a hint.
6. **The choice is made before anyone moves.** In 20 of 20 clips chosen for it, the unit attacked the enemy that was closest at the start, not the one closest after the first steps. All 20 shoot from range, and where units stood after their steps came from the sim.

**One rule covers 2 to 5:** go by straight-line distance. Everyone within about half a hex of the closest counts as level. Among those take Tanks first and Assassins last, then the closest. It fits 169 of 169.

What that count holds (`node tools/rival_targets.mjs`, no fight is run):

- In 72 of the 169 the unit had a choice and the rule names a single enemy. In 7 only one enemy was in reach. In the other 90 it calls two or more equal, so any of them fits.
- Without "Assassins last" it fits 167. Both misses pass over the same Briar (point 5).
- It doesn't hang on how far units reach, which is unproven: 160 of 160 with exactly their range, 169 of 169 with 1.25 times. With 1.1 times it fits 163 of 164, because Zeri in 6-5 of game 3 took a Tank 4.58 away over a Fighter at 4.36, further than 1.1 times her range.

- It is simpler than the sim's rule, which counts steps, then hexes, then distance, then looks again at the neighbours of its first pick. The two never contradict each other on all 1,069 recorded openings, so nothing recorded can tell them apart.
- "Fewest hexes" isn't needed as a step of its own: with or without it the rule names the same enemies in all 1,069.
- What agrim's answers do rule out: the closest whatever the role (149 of 169), the nearest Tank in reach (165), and Tanks first among everyone the same number of hexes away (166).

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

The meanings "level" could have, on the 169 openings:

| Level means | Fits | Ruled out by |
|---|---|---|
| Exactly the same straight-line distance | 149 | All 18 cases in the first four rows, and Draven in 6 3-6 and Janna in 6 5-1 |
| The same number of hexes | 166 | Jinx in 4 4-2, Draven in 6 3-6, Janna in 6 5-1: the Tank was as many hexes away and still lost |
| The same distance after rounding to whole hexes | 159 | 10 cases |
| Up to X further, X from 0.39 to 0.54 | 169 | Nothing yet |
| Up to K times as far, whatever K is | 168 at best | Nidalee in 3 5-5 against the three at 3.46 and 4.00: the same 1.15 times as far, and only Nidalee's Tank won |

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

Then the game's own data turned out to say it: the Training Dummy's role is `DA_Role_MagicTank_Manaless`. The sim calls it "Summon", a role we made up. So this is a wrong value in the sim and not an extra rule. With it corrected the sim allows 169 of 169 as well, and 163 without. agrim approved the correction on December 29.

The game's data also calls Pentakill's ghouls and the Iron Maiden Tanks (`DA_Role_AttackTank_Manaless`), where the sim has "Summon". No opening can test them, because they only arrive during a fight. agrim can judge clips where a unit picks its next target with one of them near.

agrim guessed the idea was about dummies, but had judged the nine clips before saying so.

## Melee units

agrim, December 29, 2026: melee targeting is unknown. This is about units that start next to two enemies, before anyone moves. 100 of the 169 do. For 76 of them the tests and pass marks were written down, outside this repo, before agrim judged them.

- **A Tank beside someone who isn't goes first: 20 of 20**, in 13 fights. 18 are from the new test, whose mark was all 18. Both stand exactly 1 hex away, so distance can't explain it, and neither does toughness: the Tank had more Health in 13 and more Armor in 13. agrim knew that this was being tested, and had seen it go that way twice.
- **A Fighter beside an Assassin:** the Fighter, 2 of 2, the same two champions both times (Leona in 6 3-6, Wukong in 6 5-1).
- **Two Tanks:** 78 cases and no rule (next section).

Riot's 18.3 notes say bugs had changed whom melee units target at the start. On these boards (19.2b) melee units follow the same rule as ranged ones.

## Exactly level (92 of the 169)

No rule found. The target was always one of the level enemies. 78 of the ties are melee units between two Tanks.

**The last 36** (part 8) are all the melee ties between two Tanks in normal games that agrim hadn't judged, without game 2, whose video isn't at hand. What each idea says and its mark were written down, outside this repo, before agrim judged them:

| Idea | Right | Mark | Result |
|---|---|---|---|
| Some champions draw more attacks (agrim's "aggro"): a fixed ranking, learned from 52 earlier ties | 20 of 34 | 25 to go on, 20 or fewer out | Out in this form |
| Less Health (the sim) | 13 of 35 | 26 | Fails |
| The one further right, seen from the unit's own team | 22 of 36 | 27 | Fails |
| More expensive | 23 of 31 | 23 | Out: 8 clear misses |
| The same pair goes the same way as in an earlier fight of that game | 9 of 11 | 10 speaks against a coin flip, 7 or fewer says nothing special | Open |
| Joined agrim's team later | 9 of 9 | None: too few cases, and it failed a test before | A lead |

Six ideas were tried, so one passing by luck isn't rare. The marks only asked whether an idea beats a coin. That is too weak for a rule: one that decides every tie can't miss (agrim, on the 8 misses of cost). So cost is out although it reached its mark, and the next test ends at the first clear miss.

- **What agrim noticed while judging:** item count, star level and unit cost weren't a consistent deciding factor, and "it could well be a 50/50".
- **All 78 melee ties,** the attacked Tank against the other one: further right 46, left 32. More Health 38, less 39. More items 21, fewer 28, the same 29. More expensive 47, cheaper 17, the same 14. More stars 10, fewer 32, the same 36. Cost and stars lean one way but have 17 and 10 exceptions, so neither can be the rule by itself.
- **Fewer stars failed a test of its own** on the 22 ties of part 7: 14 right, mark 20.
- **Less Health,** the sim's guess, is right in 45 of 91 judged ties (one has equal Health).

**Joined the team later.** On agrim's own team first. By the first recorded round with that unit, the Tank that joined later was attacked in 26 of the 30 judged ties where the rounds differ. Many of those repeat a pair: it is 16 of 20 counting each pair once a game. The exceptions are Twisted Fate in 15 4-6, Jhin in 14 4-6, Bard in 4 4-2 and Sett in 4 3-6, and the first three shoot from range. With four misses it is out as a rule for every unit. For melee units alone it is 24 of 25, and the one miss, Sett in 4 3-6, fits if the first copy bought counts ([0013](../findings/0013-when-units-arrive.md)). Both narrowings were made after the answers were in. Reasons to doubt it:

- The same idea failed before, 14 of 21, on targets Codex read ([0017](0017-openings-of-two-new-games.md)).
- When units joined comes from boards an AI read.
- Later units also tend to cost more and have fewer stars, so those leans could be the same thing seen from another side. The cases are too few to pull them apart.
- Swain and Galio in game 14 went both ways: Swain in 4-6, Galio in 6-3.

**Joined later, on the other players' teams.** agrim asked whether there aren't already enough cases to break the idea. There are more: agrim fought most players several times, so a Tank seen on a player's board before the other one joined earlier. The idea was fixed before this was looked at.

- In 17 of the judged ties that order is known, 14 melee and 3 ranged. The later Tank was attacked in 17 of 17.
- That hardly separates it from cost: the later Tank was also the more expensive one in 15 of the 16 between champions. The one that differs is Yorick in 14 5-2, who took K'Sante (new, 3 gold) over Leona (4 gold, there since 4-3).
- A Tank missing from an earlier board could have been on the bench. In the other 37 ties the order isn't known.
- With agrim's team, melee units went for the later Tank in 38 of 39 ties, and all units in 43 of 47.
- **What speaks against it:** player 5 in game 14 had Thresh and a Training Dummy on the same two hexes in 6-1, 6-3, 6-5, 6-6 and 7-1. Thresh was attacked in four, the Dummy in 6-3 (by Galio). Both kept the same hex and stars in the boards as read, so no order of joining explains that unless one of them was moved off and back in between. A Dummy isn't bought, so it may not count like a champion.

**Do close ideas only look close because they overlap?** (agrim's question.) Two ideas can only be told apart where they pick different Tanks. On the melee ties:

| Two ideas | Same pick | Different picks | The second one says nothing |
|---|---|---|---|
| Joined later, more expensive | 14 of 14 right | Later 4, more expensive 1 | Later 6 of 6 |
| Joined later, fewer stars | 11 of 11 right | Later 2, fewer stars 1 | Later 11 of 11 |
| More expensive, fewer stars | 24 of 30 right | More expensive 3, fewer stars 1 | More expensive 20 of 30 |

So cost and stars may look close only because they mostly go along with joining later. The one tie against "later" is the same in both rows, Sett in 4 3-6. 5 and 3 ties are too few to be sure. The best two other features used one after the other get 54 of 72, which random answers also reach now and then when that many pairs are tried. New games should count the ties where the later Tank is cheaper or has more stars apart from the rest.

**Active traits** (agrim's question), on the same 78 ties, with the traits worked out from the boards an AI read. The attacked Tank had more active traits than the other in 25, fewer in 26 and as many in 27. Added up by how far each trait is levelled it is 25, 27 and 26. Sharing traits with the attacker gives 13, 10 and 55. No single trait decides it either: Juggernaut, Frontman and Heartsteel are close to even, and the lopsided ones rest on few pairs. Rock was passed over 7 of 7 times, but in only 3 pairs of one game, and the other Tank had joined later in all 7. An active K/DA was passed over 7 of 8, but agrim pointed out that Leona, who is K/DA, was picked several times: with or without the trait active, the K/DA Tank was attacked in 5 of the 17 ties where only one was K/DA. This was looked at after the answers, and with that many traits a few lopsided ones are expected.

**Rules with several steps and odd tiebreakers** (agrim's question). A script tried every rule of one, two and three steps from 44 features: side, direction around the attacker, who has how many friends or enemies near, stars, cost, items, every stat, traits, name order, the order in the game's data and more. It also tried two steps that differ by a condition, such as which team the attacker is on or whether it is a magic champion. Joining later isn't among them, because it isn't known for most ties on the other teams. The same search was run on random answers 300 times, with repeated pairs kept together:

| Search | Best on the 78 ties | Random answers, middle and top 5% |
|---|---|---|
| One step | 57 (base Armor, then half of its 10 levels) | 49.5 and 54 |
| Two steps | 61 | 54.5 and 59 |
| Three steps | 62 | 57.5 and 62 |
| Two steps, split by a condition | 64 | 62 and 65 |

- None fits all 78, and more steps gain no more than they do on random answers.
- The best three-step rule learned from the first 42 ties fit 34 of them and got 14 of the 36 new ones. So searching old ties for something complex finds rules that don't hold.
- Base Armor is cost under another name: 52 right, 16 wrong, 10 level, and it never points the other way than cost.
- A property that belongs to the champion alone can't decide it, because three pairs went both ways within one game: K'Sante and Leona, Lillia and Nasus, Thresh and a Training Dummy.
- Cost leans the same way in both halves (24 to 9, then 23 to 8). A plain coin doesn't do that easily. It fits a rule that goes along with cost, and joining later is one.

**What to use where** (agrim, December 29, 2026). The search for the real rule is for the full game sim, which knows when every unit was bought. A board set up by hand has no such history, so there the more expensive Tank goes first, and a limitations page says so if the sim is released on its own. Over all 88 ties agrim judged between two Tanks the more expensive one was attacked in 54, the cheaper in 19, and 15 cost the same. Not built yet.

**Is it a coin flip?** Not shown either way. 9 of 11 repeats lies between the two marks. The two that changed are Kennen in 15 3-6 (Leona over K'Sante) and Thresh in 14 6-3 (Galio over Swain). Riot called equal distance "a 50/50 toss up" before 15.1. agrim (December 31): that "almost certainly doesnt mean theyre using an rng to decide it", so it isn't evidence for a coin flip. The repeats further down speak against one. Tocker's Trials could repeat one tie exactly, but agrim doesn't trust its enemies: of equally short ways they took the one further right on agrim's screen in 12 of 13 cases, which the other team in normal games doesn't do. Normal games in which it is known when each of agrim's Tanks was bought followed: [two tied Tanks](2026-12-29-two-tied-tanks.md).

**The Tank "in front"?** (December 31.) For full ties tftips.app puts the enemy "in front of the unit" first, then the previous target. agrim's best guess is that it means the enemy the unit is facing. Units are assumed to face straight ahead when a fight starts.

- In 87 of the 90 ties judged before, both sides are equally far off straight ahead, the melee ones included, so this says nothing about them. There is no previous target at the start either.
- In 3 ranged ones it does choose: the straighter Tank was attacked by Zeri (3 6-5) and Jhin (14 4-6), not by Lucian (16 5-1).
- agrim then judged the 8 others with a clip ([answers](../../vod-fights/ranged_ties_by_agrim.json)), with the expected answers written down first and the starting hexes checked by eye. The straighter Tank: 6 of 8, or 8 of 11 with the three above. The 8 are only 5 different pairs.
- One miss doesn't count: agrim's Jinx on A47 faced K'Sante on E14 and Galio on E22 twice, and attacked Galio in 5-6 and K'Sante in 6-1. agrim pointed out that 6-1 is a ghost board, "which are known to be buggy". Without it the straighter Tank is 8 of 10.
- The new miss that counts is Jinx in 5-3, who attacked Yorick and not Swain. agrim first said Rell, was shown the path of the shot, and corrected it: "clearly yorick".
- In all 8 the target was one of the two tied Tanks, as the rule above says.

**Ghost boards, and the same Tanks on the same hexes** (December 31). A ghost board is a copy of another player's team, used when an odd number of players is left. agrim spotted one in 4 6-1. The signs in the frames: no opponent's tactician in the arena, an odd number of players alive, and the whole team appearing almost at once. 14 5-2 and 14 6-3 show the same signs. That is an AI's reading, and agrim hasn't confirmed those two.

- In all judged ties between two Tanks, the two-Tank test games included, 30 setups with the same two Tanks on the same two hexes came up more than once in a game, 81 ties together. The attacker often differs.
- 28 of the 30 went the same way every time. The two that changed are Jinx in 4 6-1 and Galio in 14 6-3 (the Training Dummy over Thresh), and both changes are on those ghost boards.
- With those two ties left out, all 49 repeats went the same way as the first time. So in normal fights this is no coin flip: something fixed decides it.
- This was counted after the answers were known, and only the 24 home fights, 4 6-1 and the fights of games 17 to 19 were looked at for ghosts. A new flip in a normal fight would break it.
- It also weakens two points above: Thresh and the Training Dummy no longer speak against "joined later", and they are no longer a pair that went both ways.

- **What that leaves for ranged ties.** agrim: the batches were only ever an explanation for Jinx's change, and a buggy ghost board explains it just as well. So nothing needs spawn order now.
- Ranged ties between two of agrim's Tanks where one joined the team later: the later one was attacked in 7 of 10. The misses are Twisted Fate in 15 4-6 (Yorick over Rell), Jhin in 14 4-6 (Swain over Galio) and Bard in 4 4-2 (Elise over Rell). The opponent's tactician is there in the first two, and Bard's was an away fight, so ghosts don't explain them. When a Tank joined is the first recorded round it is on the board, except in game 6, where the purchases were read by an AI. A Tank could have sat on the bench before that.
- **The three misses stay misses when the purchases are read** (January 3, Claude's reading of the shop and bench, not checked by agrim). In each one the Tank that was attacked was bought first, and the copy on the board was also fielded first. So neither "first bought later" nor "each copy keeps its own first-fielded time" explains them, and the melee idea doesn't carry over to ranged units as it stands.

| Fight | Attacker | Attacked, first bought | The other Tank, first bought | First on the board |
|---|---|---|---|---|
| 4 4-2 | Bard | Elise, by 207 s | Rell, 965 s | Elise (2-2), Rell (3-6) |
| 14 4-6 | Jhin | Swain, 571 s | Galio, 1117 s | Swain (3-5), Galio (4-2) |
| 15 4-6 | Twisted Fate | Yorick, 1027 s | Rell, 1418 s | Yorick (4-1), Rell (4-6) |

- In game 14 a second Swain was bought at 1173 s, which could have been the same trick as in game 18. It wasn't: that copy sat on the bench from then until the 4-6 fight.

**Does the order units spawn in decide it?** (agrim's idea, December 31.) At 60 frames a second each unit of the visiting team shows for a frame or so, disappears, and comes back with everyone else about two thirds of a second later. What was expected, written down before any other fight was read: the Tank that appears first is attacked.

| Fight | First to appear | Second | Attacked |
|---|---|---|---|
| 4 5-6 Jinx (the fight the idea was read from) | Galio | K'Sante | first |
| 5 3-1 Illaoi | Gragas | Kennen | second |
| 5 3-5 Illaoi | Gragas | Lillia | second |
| 14 2-2 Braum | Olaf | Elise | second |
| 14 6-6 Yorick | Training Dummy | Thresh | second |
| 15 3-6 Akali | Lillia | Leona | second |
| 15 3-6 Kennen | Leona | K'Sante | first |
| 15 5-1 Yorick | Leona | Rell | first |

- **This doesn't test agrim's idea.** agrim meant it for ranged ties, in place of "in front", and not as a replacement for the melee tiebreak. Every fight in the table except the first is a melee tie. For melee it shows only that the visible order isn't the tiebreak (2 of 7).
- For ranged ties there is one case, the one the idea was read from. In the four other ranged ties at home (3 6-5 Zeri, 14 4-5 Mel, 16 4-6 Lulu and Ziggs) at least one of the two Tanks wasn't seen appearing. So the idea is open.
- agrim: in the early rounds units don't load in at different times, so the melee fights in the table from stages 2 and 3 say even less.
- **What agrim meant is batches.** They sent a clip of an older set (Set 14, round 5-1), where the visiting team clearly arrives in three groups: 5 units, 2 units about 0.8 seconds later, and 1 unit about 0.7 seconds after that (read by an AI). The groups aren't simply left to right or front to back: the last unit lands between units of the first group.
- agrim's guess is that the new engine dropped the animation while the logic behind it may still be there. In 8 later fights with a ranged tie from our games, the whole team arrives to stay within a frame or two. The flash just before may be what is left of the batches: in 4 5-6 it shows four groups within 4 frames. That is a guess.
- The clip shows no order of buying and no judged target, and it is another set and engine, so it is a lead and not a case.
- The order was read by an AI, and it is what the screen shows. An order the server keeps to itself can't be seen this way.

## Nobody in reach (11)

The same rule, from where units start, names the target in 7 of 11. The misses are K'Sante in 15 6-6, Kennen in 15 3-2, Taric in 15 3-1 and Jax in 15 6-5. In all four the nearest enemy is 4 or 5 hexes away. That is too few to read a rule from.

## What this doesn't prove

The rule was read off these same cases, from recordings the sim was tuned on. Many cases were chosen because rules disagree on them, so the shares compare rules and don't say how good one is. The next step is new games. `node tools/rival_targets.mjs` in `sim/` prints the counts for the rules.
