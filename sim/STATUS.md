# Where the simulator stands (December 24, 2026)

For whoever picks this up next. [README.md](README.md) explains the parts and the fixes behind each champion. Every rule is in [rules/set19.json](rules/set19.json) with its value, how sure it is (`status`) and its evidence (`source`), so that file is the full list of current rules. This page is updated when the order of work changes.

## Next, in order

1. **Late fights in the Baron Nashor game end too soon, and the enemy deals too little** (5-1, 5-2, 5-3, 6-3, [scores](predictions/2026-12-23d_scores.md)). The right side is favoured in all but two or three fights of each of the last three recordings, but only about half the real values fall in the 90% ranges.
2. **5-3 of the fifth recording** leans agrim's way (73%), and agrim lost it. The enemy is the Ionic Spark player, whose charms can't be seen.
3. **3-6 of the sixth recording** (Gu Feng game): was 0% for the real winner, now 85%, since K'Sante's taunt gets whoever can already hit him (December 24). The enemy K'Sante dies at 19.1 (20.4) and Samira, Galio, Camille and Briar are most often left, really the first three. Still off: agrim's Xayah and Draven live 3 to 4s too long.
   The same change moves two close fights of the fourth recording: 4-5, which agrim won, from 55 to 31%, and 5-5, which agrim lost, from 32 to 50% for agrim.
4. **Openings are wrong for about one unit in eight** at 1.0s, down from one in five (below). First check the three fights that got worse: 2-1 and 3-6 of the fifth, 6-2 of the fourth.
5. **3-6 of the third recording** (agrim's Sett). agrim won with only Yunara left, at 4% Health. The sim gives 2% on its own and 12% with every unit put where it really stood at 2.5s. The margin is a few dozen Health, so neither number says whether the sim is right. Judge this fight by its events:
   - **Right with the real opening** (400 runs): the panels of Sett, Braum, Olaf and Renekton are within about 11% on Blocked and healing (Sett's damage is 3,072, really 3,075), eight of Syndra's nine casts are within 0.4s, and Taric dies at 13.2 (13.4), Olaf at 21.4 (22.1), Renekton at 23.8 (22.1). The save agrim saw is there too: Zoe's ball leaves Yunara at 140 Health at 26s (really 12.8%, or 138), Lightshield Crest shields her for 147 at 27.0, Syndra casts at 27.3 (27.4), and the bounce hits her for 164, or 230 as a critical strike, at 29.0. Without the shield she dies.
   - **Fixed: Olaf's taunt.** agrim saw it take Zoe, Syndra and Ashe but not Renekton, Swain or Zac. The sim took everyone within 2 hexes, so Swain and Renekton and never Syndra or Zoe. Distance can't be the rule: Swain stood 2 hexes away and Zoe 3. Now it takes every enemy who can hit him from where they stand. In the rest of that game 8 melee enemies stood two steps away when he came back (2-3 twice, 2-5, 2-6, 3-5, 3-6, 4-3, 4-5) and none walked to him. Syndra's next cast now hits Olaf, as it really did. The rings the taunt draws were then read in 12 of Olaf's taunts and three of K'Sante's ([list](../vod-fights/taunts_2026-12-24.md)): everyone ringed could already hit him from where they stood, and Lucian and Seraphine, too far away, got none. They show from 0.5 to 1.5s after he falls. "Whoever was already on him" would fit those too, but in the sim it takes Ashe in only 23% of runs. K'Sante's taunt now works the same way.
   - **Open: Sett's first step.** Braum blocks his way, and then Taric and Renekton are both 2 steps and equally far away. He really goes right, to Renekton. The sim sends him left, to Taric, who has less Health. That is also why the enemy Zac goes left: he moves last, sees Sett and Swain both 3 steps away and picks Sett. When Sett goes right, Zac goes right by himself. Correcting Sett alone moves Taric's death from 27.5 to 14.6 and Sett's own from 21.5 to 31.8 (32.5).
   - **Open: Olaf's way to the backline** (agrim). He walks round the left, past Camille, to the hex between Taric and Ashe. When Taric dies he turns on Ashe, whose Health starts to drop at 14.5. He isn't picking the backline: his target is Taric all along, but the Infernal Idol took the last free hex in front of him, so he has to go round. In the sim he does something else for two reasons. In 68% of runs Sett's wrong step to the left leaves a hex free next to Renekton, 2 steps away, and Olaf goes there. When Sett is put right, Olaf and the Idol both need the hex in front of Taric at 0.8s, and the sim lets Olaf have it because he is further right. The real Idol got it. A rule that gives it to the unit further left, on top of Sett's corrected step, puts Olaf, the Idol, Camille and Zac in their real places in most runs, but it didn't pass its test on other fights (see "tried and dropped" below).
   - **Open: the same tie at 7.7s.** When Braum dies, Renekton stands next to both Sett and Swain. The sim picks Swain. He really picks Sett: the damage panel shows his attacks doing 33 or 47 from 8.6 to 20.2, which fits Sett's Armor and not Swain's. So "less Health" has two cases for it and two against. Seven other ways to break ties (a coin flip, more Health, most items, and further left or right, by screen or by each player's own view) don't clearly fit the paths or the 76 winners better, so nothing has been changed. More cases are being read.
   - **Luck: Syndra's ability crits** (Jeweled Gauntlet) decide the winner. All 16 hits of her first eight casts are read from the damage panel ([list](../vod-fights/blind_2026-12-23b/syndra_hits_3-6.csv)): 4 of 8 first hits and 6 of 8 bounces crit, ordinary luck. The first hit and the bounce of one cast roll separately, as in the sim. With the real opening, forcing eight of them moves agrim's odds from 0% (all crit) to 71% (none). With all 16 as they really were agrim wins 36%, against 11% with free luck, and agrim's Zoe dies at 18.5, not 14.6 (19.0).
   - **Why Olaf's way matters** (agrim's reading; each link holds in the sim, 400 runs each). On the real board at 3.4s the enemy Swain steps forward to (4.5, 0) once Braum is dead, as he really did at 8.0. Swap only Olaf and the Idol, so that Olaf stands in front and the Idol at the back, and he goes back to (3.5, -1.7) in 95% of runs. Zoe's second ball then hits agrim's Zoe in every run and Yunara in 9 of 10. Yunara is at 51% at 22s instead of 100% (really 100%), Zoe's third ball kills her at 26, and agrim wins 0% instead of 10%. Olaf alone isn't enough: with only his path, Sett's and Zac's corrected, the Idol ends up elsewhere, Swain still steps back and Yunara is dead by 26.5 in 48% of runs (70% without Olaf's path).
   - **agrim's Swain dying early** (16.8, really 22.1) follows from two things already on this list. If the enemy Renekton picks Sett in the tie at 7.7s, and Zoe's second ball doesn't hit Swain, he dies at 21.4. The Idol really lost its last 25% at 16.8, just when that ball should arrive, so the ball probably hit the Idol. Either one alone leaves Swain dying at about 17.
   agrim's 46% in the app was the same board with The Drop II added. Without it the app and the sim agree.
   Clear healing errors remain too: Nunu, Galio and Olaf ([list](predictions/2026-12-23c_scores.md)).
6. **6-5 of the third recording.** Better since the Record Contracts were read (Zeri, Vi and Sona, 23 kills): agrim gets 35%, against 22% without them. The enemy Ekko really goes for agrim's Vi in the first 3 seconds, while the sim sends him at Nunu and then Dr. Mundo, and agrim's side deals far too little (17,700 of 30,300).
7. The Infernal Idol deals about 60% of his real damage in most rounds. Bard does too little in 6-2 and 6-5, Smeech too much in 6-5, Dr. Mundo dies early in 6-1.
8. Abilities: what is still guessed about each is in [ABILITIES.md](ABILITIES.md). Only Alistar and K/DA Akali are in no recording. Clearly too strong in the recorded fights: Nunu, Smeech, Vladimir and Graves. Too weak: Shyvana and Garen. `tools/score_all.py OUT --champions` lists them all.
9. Augments: 75 more and six hero augments were built on December 24 from their texts alone ([AUGMENTS.md](AUGMENTS.md)). Heart of Steel is the only one of them with real fights to check against. It moves the enemy Illaoi the right way in the Baron Nashor game, but explains only part of why the sim kills it early.
10. What the board files don't hold (Record Contracts, spotlights, Mystical Instruments, Thief's Gloves items, Hype) is added in `predictions/predict.mjs`, so the app's recorded fights run without it and can give other odds. Moving it into the fight files would fix that.
11. Prismatic Ionic Spark (10): the fans' damage is built from rounds 3-6 to 3-9 of agrim's Tocker's Trials run ([reading](../vod-fights/tockers_2026-12-24/ionic_spark_prismatic.md)). Read: the damage of a hit, three hits 0.1s apart per pass, the start at about 1.6s. Guesses: which enemies the groups cross and how often (each enemy gets a first pass at 1.6 to 3.6s, then one about every 0.6s, chosen on these same rounds). The fans' total, sim against real: 15,600 and 17,300 in 3-6, 11,800 and 14,600 in 3-7, 16,500 and 20,100 in 3-8 (without the Infernal Idol), 12,900 and 14,300 in 3-9, so 10 to 20% low. That 25 Magic Resist is ignored is a fit.

## Blind tests

| Recording | State |
|---|---|
| Third (Sona game, 19 fights) | Used. Blind result: 15 of 19 winners, 16 with misread stars corrected ([scores](predictions/2026-12-23b_scores.md)). Now a tuning set. |
| Fourth (Ionic Spark game, 20 fights) | [Predictions](predictions/2026-12-23c_20_fights.md) saved in commit cf20695, before any result, with the code frozen in `predictions/frozen/20_fights_a4c3e7ee.tgz`. Blind result: 17 of 20 winners ([scores](predictions/2026-12-23c_scores.md)). Now a tuning set. |
| Fifth (Baron Nashor game, 20 fights) | [Predictions](predictions/2026-12-23d_20_fights.md) saved in commit 6d4146f, with unit routes, before any result or path, code frozen in `predictions/frozen/20_fights_9f895859.tgz`. Blind result: 18 of 20 winners ([scores](predictions/2026-12-23d_scores.md)). Now a tuning set. |
| Sixth (Gu Feng game, 17 fights) | [Predictions](predictions/2026-12-24_17_fights.md) saved in commit 35c3b8c, with unit routes, before any result, path or cast time, code frozen in `predictions/frozen/17_fights_bc66f92c.tgz`. Blind result: 11 of 17 winners ([scores](predictions/2026-12-24_scores.md)), 14 since Hyperpop was fixed. Now a tuning set. |

Rounds where an item goes on a champion mid-fight are left out (agrim).

## How units move

Evidence: positions every 0.1s in the first 5 seconds of 39 fights, 19 from the third recording and 20 from the fourth. `vod-fights/reader/routes.py` turns the reader's `paths_first_5s.csv` into `routes_first_5s.csv`, which corrects for the first frame (below) and marks units that don't fit any hex. `node tools/paths.mjs -v` compares the sim with those and lists the units that go wrong.

**The reading error.** In most rounds the first frame is taken 0.05 to 0.15s after units set off, so every place in `paths_first_5s.csv` is short along the first step. That is why units seemed to stop between hexes. Corrected, they stop about 0.025 hexes from a hex's middle. The rounds whose first frame was on time (4-2, 4-3, 5-5, 5-6, 6-1 and 6-5 of the third) show that without any correction. The first recording said the same: 23 of 23 stops on a hex.

| Units within half a hex of their real place | 0.4s | 1.0s | 2.5s |
|---|---|---|---|
| Third, rules before | 78.6% | 75.9% | 74.9% |
| Third, second movement rules | 82.9% | 80.2% | 81.3% |
| Third, before December 24's rules | 82.6% | 80.8% | 80.8% |
| **Third, now** | 90.8% | 85.4% | 85.1% |
| Fourth, rules before | 79.5% | 77.1% | 76.9% |
| Fourth, second movement rules | 78.5% | 76.8% | 75.7% |
| Fourth, before December 24's rules | 80.7% | 77.8% | 77.6% |
| **Fourth, now** | 86.6% | 84.4% | 82.1% |
| Fifth, rules before | 87.0% | 81.0% | 80.3% |
| Fifth, second movement rules (blind) | 85.3% | 81.0% | 81.4% |
| Fifth, before December 24's rules | 87.7% | 83.3% | 82.7% |
| **Fifth, now** | 95.0% | 91.3% | 93.2% |
| Sixth (blind), before December 24's rules | 87.4% | 82.2% | 84.1% |
| **Sixth, now** | 94.2% | 90.9% | 92.8% |
| Second (blind, 60 runs), before December 24's rules | 83.8% | 81.1% | 81.4% |
| **Second, now** | 88.9% | 85.7% | 85.6% |

All rows use the corrected places. The rows in bold are 30 runs a fight with the rules below. The recordings were partly used to settle those rules, so a new recording is still needed for a blind score. Many units never move, so all of these start high.

**The rules, rebuilt December 24** from agrim's Tocker's Trials test runs ([results](../vod-fights/tockers_2026-12-24/TESTS.md)). Nothing in walking is random any more: agrim played the same boards twice and every unit walked the same hexes.

| Rule | Evidence | How sure |
|---|---|---|
| Units stop only on the middle of a hex | Above | Good |
| Reach is 1.18 times the range (`range_multiplier`) | 1 range stops next to its target, 2 range stops at 2.0 and walks at 2.65, 4 range stops at 4.58 and walks at 5.29 | Good |
| Everyone plans the first step on the same board. A unit whose hex was taken tries again one tick (1/30 s) later on the new board | Every loser in the Tocker's runs set off one tick late, except one unclear reading. `node tools/setting_off.mjs`: 43 of 65 units that changed plan in the five normal recordings started late, against 21 of 396 that kept theirs. Deciding one after another puts fewer units right (86.3 against 87.4% at 1.0s) | Good |
| A unit whose planned first step has become a detour, because others just set off, waits a tick and plans again (`first_step_waits_for_shorter_way`) | [Predicted before Tocker's runs 4 to 7](../vod-fights/tockers_2026-12-24/plan2/RESULTS.md): 8 of 8 units behind teammates waited and took a hex one of them left | Good |
| Who gets the hex: the row nearer the middle, then the unit further right on its **own player's** screen (`move_order`) | Rows: 25 of 25. Within a row: 18 of 19 teammates in four recordings (`node tools/contested.mjs`), and 13 of 13 in the test runs (several are exact repeats), where swapping the champions kept the winning hex. Exception: Qiyana before Kennen in 2-3 of the first Tocker's run | Good |
| Units head for the target by the shortest way. Of equal ways they take the one further left on the **home** player's screen (L, UL, UR, DL, DR, R), so everything turns around when agrim is the visitor (`path_direction_order`, `arena` in the fight file) | Order chosen on the Tocker's runs: 63 of 79. On the five normal recordings 135 of 171, and level with the best of all 720 orders for units in the right place. The turning was [tested blind](predictions/2026-12-24_home_or_visitor.md): 59 of 69 fights right, 32 of 32 where the paths had a margin of 2 or more | Good that it turns, weak for the order: in runs 4 to 7 agrim's units took the way further left in 9 of 19 telling cases, and the teammates' places matter in a way nobody has explained yet |
| Enemies in Tocker's take the way further right on agrim's screen (`"arena": "tockers"`) | 12 of 13. The other team in normal games doesn't | Good, Tocker's only |
| Later steps are chosen at every hex on the board of that moment | `node tools/reaction.mjs`: 417 of 455 fit the current board, fewer the older the board | Good |
| Teammates don't avoid each other's end spot (`reserve_end_hex` off) | Slightly more units right without it | Weak |
| "Closest" is measured between the hexes units hold (`targeting.js`) | Karthus's full tie in 2-5, and Zeri staying on Ekko in 6-5 | Fair |

**What still goes wrong at 1.0s** (December 24, one run a fight, five normal recordings: 984 of 1,125 units right, 989 since Gwen's fix). The 141 wrong ones before the fix, by first cause:

| Cause | Units |
|---|---|
| Right first step, wrong later | 56 |
| Took the other of two equally short ways | 28 |
| First step the rules can't explain. At least 8 went to a hex a teammate had just left | 19 |
| Gwen (8), Evelynn (5) and Nunu (3), who open with their own moves | 16 |
| Stood still for real but not in the sim, or the reverse | 11 |
| The other unit won a contested hex | 7 |
| Start not readable | 4 |

With the real first steps forced, 1,058 are right (94%). 18 of the 56 come right as well, so 38 have a problem of their own.

- **Gwen, fixed.** She dashes to her first target at once: aimed at the enemy's starting hex, landing on the nearest hex in range that the first steps have left free. Of her 13 openings that need a move (three recordings, used to find this), 9 land right. Not explained: 5-1 and 5-5 of the fourth, 6-3 of the fifth, and 3-5 of the Tocker's run. Over all fights (200 runs) the right winner is 67 of 76 instead of 68 (5-5 of the fourth, 70 to 45%), deaths in range 285 instead of 283.
- **Evelynn, partly fixed.** She has the hex behind a standing target before anyone can walk onto it (`opening_teleport_holds_hex`). Seen in 2-3 and 2-9 of agrim's K/DA Tocker's run, where Kennen then walks his real path of five hexes ([scores](predictions/2026-12-24b_scores.md)). Where she lands when her target has just set off is still open.
  - *Before that run* ten openings were read: nine with paths (the sim gets 4 right) and 2-5 of the first recording, where she comes back on her own hex (right in the sim). Picking her target after the first steps fixes 6-1 of the third and breaks 3-1 of the fifth.
  - *Behind first, then any free hex next to the target, in place only if none is free: contradicted.* It fits 3-3 of the sixth (all six hexes round Leona are taken and she stays). But in 2-5 two hexes round Illaoi's new place were free (1.7, and 2.6 which he had just left) and she stayed put. In 5-6 and 6-1 of the sixth a hex behind the target was free, because the target or Galio had just left it, and she landed in front.
  - *Tested blind on the K/DA run, not added (right in 3-8, a tie in 3-5, wrong in 3-4):* behind a target that stands still, but in front of one that has just set off, in the direction it walks, and on the nearest free hex next to it if that is taken, her own included. It fits the five that moved (2-5; 2-6 and 6-1 of the third; 5-6 and 6-1 of the sixth), but it was made from them, and in two of those a tie or a hard-to-read Dr. Mundo helps it.
- **Nunu, open.** His heading in eight fights fits neither the nearest nor the farthest enemy, so the sim still picks one at random.
- **Equal ways, tried and dropped.** On 559 first steps: breadth-first and A* searches from the unit, two distance measures, all 720 orders of directions and 12 ways to pick the target. None beats today's rule by more than one step. For the visiting player's units the choice between DL and DR looked tied to the back row and the two left columns (32 of 35), but on 26 later steps that was right 13 times, so it was chance.
- **Blocked units, solved for the first step.** They wait a tick for a teammate's hex (table above). On the normal recordings that leaves the count level (989 to 990 of 1,125), because the units it fixes are matched by others that now go wrong. The earlier try let a unit wait for teammates that weren't about to leave.

**A player's claims, checked December 24** ([Reddit post](https://www.reddit.com/r/CompetitiveTFT/comments/1w6lliu/do_you_understand_tft_positioning_and_targeting/) agrim sent, from Set 18 videos and about 100 in-game tests; its author says the patterns hold about 80% of the time).
- *Fighters and Assassins move before everyone else, then higher Attack Speed goes first.* Not seen in agrim's fights. `node tools/contested.mjs` finds the 44 times one unit took a hex another needed. Where they were teammates in the same row, as in the post's test, the claim is right in 8, wrong in 6 and silent in 5. Being further right on agrim's screen is right in 16 and wrong in 3. The unit in the row nearer the middle won all 25 of the others. Attack Speeds are the sim's at the start of the fight. Used as the sim's order, the claim puts fewer units right at 1.0s on all four recordings (73.5, 75.6, 82.5 and 76.3%, against 80.5, 76.7, 83.2 and 82.5%, 15 runs a fight).
- *Fighters and Assassins first, then rows and right to left*, a mix nobody claims, is level with today's rule: 80.4, 78.9, 84.8 and 82.4%, against 80.4, 77.6, 83.4 and 82.6% (40 runs). Not adopted, but worth testing on the next recording.
- *The closest enemy by hexes, then a Tank next to that one if equally many hexes away, even when the other is nearer in a straight line.* The sim already does this, and picks Leona in the post's own example.

**The fights as a whole**, on the third recording, rules before and now (100 runs each, not blind): right winner 16, now 17 of 19; length in range 14, now 13; survivors 204, now 202 of 231; deaths in range 105, now 103 of 159; damage in range 128, now 113 of 201; usual damage error 16%, now 18%; usual death time off by 1.5s, now 1.6s. agrim's odds in 5-6, which they won, went from 35% to 92%. 3-6 (2%) and 6-5 (14%) still lean the wrong way. So right openings alone don't make the fights right. On the fourth recording, whose results weren't seen while the rules were chosen, the winners stay at 17 of 20 and agrim's odds in the three missed fights drop.

**Tried and dropped**
- Order of moving by role, Health, star, cost, items, distance to the closest enemy or to the target, column first, or board list. Teams taking turns, or one team first. Each team's own front row first (the rule before).
- Other ways to choose a path: a plain search outward, straight-line distance, greedy walking, searching from the target backwards.
- Turning the *turn order* around for the visitor: worse (85.2 to 83.2% at 1.0s, measured before the last rule change). Only the choice between equal ways turns. (An earlier search found no sign of any turning, because it didn't know which fights were visits.)
- *Full targeting ties go to the lowest percent of Health left.* 5 of 5 on the open cases, then 4 of 6 on the held-back ones, below its pass mark of 3 in 4 ([test](predictions/2026-12-24_target_ties.md)). Fewer Health points, the rule in the sim, got 5 of those 6.
- *After the first step, rows nearest the middle first and then left to right* (the opposite of the first step). Found on four recordings, where the unit further left got 13 of 18 hexes two walking units needed (`node tools/later_races.mjs`). The pass mark was written down before the second recording's paths were read (December 24). That recording has only two such cases, one each way, and the paths are the same with and without the rule (81.0 against 81.1% at 1.0s, 81.5 against 81.4% at 2.5s, 60 runs a fight). It didn't pass, so it is out. Two cases can't disprove it either, so it's worth counting again in the next recordings.

**Open**
- *Equal ways that go wrong.* About 40 of 1,370 first steps. agrim's units go left as the rule says, but enemies facing them at home go left and right about equally (DL 8, DR 8). In the first Tocker's run two Nasus went right in 2-1 and two Kennens left in 2-2, from the same hexes against the same board, so something about the champion or its target matters. In the test runs, agrim's Sett on 2.7 is the only unit on agrim's side that broke the rule.
- *Units that stay put.* When a unit from the same row of the other team walks up, one of the two should stay. The sim gets some of these the wrong way round. No rule for which team goes first fits yet.
- *Later races between teammates.* `node tools/later_races.mjs`: the sim uses the order from the start of the fight.
- **Waiting after a kill** (agrim: "it does look like units themselves dont get updating pathing instantly"). A standing unit whose target dies often waits before it walks, and the sim lets it go at once. 91 cases were read ([rows](../vod-fights/walk_after_kill/all.csv), [30 checked by eye](../vod-fights/walk_after_kill/checked.csv)). Without a cast nearby the waits run from 0 to about 0.7s, usually 0.23s. If the target dies late in the unit's own attack cycle (after 70%), it almost always leaves at once (11 of 12). Earlier than that the wait doesn't follow a fixed time or a fixed share of the cycle, so nothing is built.

**What the new walking does to the fights** (200 runs each, third to sixth recording, none of it blind). Right winner in 68 of 76 fights, as before. Survivors right 786 of 885 (773 before). Usual death time off by 1.2, 1.7, 1.3 and 1.0s (1.6, 1.9, 1.4 and 1.1 before), usual damage error 12, 16, 13 and 11% (14, 16, 14 and 11). Fewer deaths and damage totals fall inside the predicted ranges (283 of 594 deaths, 327 before), because runs of one fight now differ less. So the ranges are too narrow and the odds too sure. Better: 4-5 and 5-5 of the fourth. Worse: 2-1 of the fifth (90 to 35% for the real winner), 3-6 of the fifth (99 to 60%) and 6-2 of the fourth (100 to 64%). Those three are the first to look at next. 3-6 of the third is still 3%.
