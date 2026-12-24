# Where the simulator stands (December 24, 2026)

For whoever picks this up next. [README.md](README.md) explains the parts and the fixes behind each champion. Every rule is in [rules/set19.json](rules/set19.json) with its value, how sure it is (`status`) and its evidence (`source`), so that file is the full list of current rules. This page is updated when the order of work changes.

## Next, in order

1. **Late fights in the Baron Nashor game end too soon, and the enemy deals too little** (5-1, 5-2, 5-3, 6-3, [scores](predictions/2026-12-23d_scores.md)). The right side is favoured in all but two or three fights of each of the last three recordings, but only about half the real values fall in the 90% ranges.
2. **5-3 of the fifth recording** leans agrim's way (73%), and agrim lost it. The enemy is the Ionic Spark player, whose charms can't be seen.
3. **3-6 of the sixth recording** (Gu Feng game): agrim is given 100% and lost. The enemy's Briar and Camille deal too little ([scores](predictions/2026-12-24_scores.md)).
4. **Openings are still wrong for about a fifth of units** (below). No seed reproduces a whole recorded opening in most of the bigger fights.
5. **3-6 of the third recording** (agrim's Sett and the enemy Taric). It is a movement problem. With every unit put where it really stood at 2.5s, and with the targets from before anyone moved, Taric dies at 13.2 (really 13.4), the Idol at 17.6 (16.8), Renekton at 23.8 (22.1) and Sett at 29.1 (32.5), and most units' Health follows the recording for 14s. agrim still loses all of those runs, late in the fight. The sim never opens that way: agrim gets under 1%, against 11% with a random turn order.
   The rest of the gap is small. Weakening all enemy damage by 6% gives agrim 32% with the real opening, and by 10% gives 56% (10% and 31% with the sim's own opening), while damage per unit is usually 18% off. So the odds here look far surer than the sim can be. With the real opening the enemy Zoe's third ball hits Yunara for about 575 at 26s, as it really did (100% to 13% of her Health between 25.5 and 26.5). In the sim she often dies to it, because Camille and Swain fall 4 to 5s early and Syndra's bounce then reaches her at 22s.
   Sett's opening is one wrong step: with his way blocked by Braum, he really goes right, to Renekton, and the sim sends him left, to Taric. After those two move, both are 2 steps and equally far from him.
   Against the game's panels (300 runs, December 24): the enemy Taric's 1,740 shields and healing, against a real 865, is not an error in Taric. One cast gives 866 in the sim, and he casts twice only because he lives twice as long. With the real opening he, Sett, Olaf, Braum and Renekton are all within about 11% on both Blocked and healing. What stays wrong is late: agrim's Swain dies at 16.8 (22.1), Zoe at 14.6 (19.0) and Camille at 21.4 (25.6). The real Swain and Zoe each hung on for seconds at about 5% Health.
   One clear cause: when Braum dies, Renekton stands next to both Sett and Swain, a full tie. The sim picks Swain, who has less Health. Really Sett starts losing Health and Swain loses almost none from 8 to 11s. Making Renekton pick Sett moves Yunara's death from 26.0 to 30.6 and Zac's to 29.5 (27.8), but agrim still wins only 1%. Sett choosing Renekton over Taric at the start is the other tie that goes against "less Health", so that rule now has two cases for it and two against. A coin flip or more Health instead doesn't clearly fit the 76 winners better (65 and 68 right, against 69), so it hasn't been changed.
   agrim's 46% in the app was the same board with The Drop II added. Without it the app and the sim agree.
   Clear healing errors remain too: Nunu, Galio and Olaf ([list](predictions/2026-12-23c_scores.md)).
6. **6-5 of the third recording.** Better since the Record Contracts were read (Zeri, Vi and Sona, 23 kills): agrim gets 35%, against 22% without them. The enemy Ekko really goes for agrim's Vi in the first 3 seconds, while the sim sends him at Nunu and then Dr. Mundo, and agrim's side deals far too little (17,700 of 30,300).
7. The Infernal Idol deals about 60% of his real damage in most rounds. Bard does too little in 6-2 and 6-5, Smeech too much in 6-5, Dr. Mundo dies early in 6-1.
8. Abilities: what is still guessed about each is in [ABILITIES.md](ABILITIES.md). Only Alistar and K/DA Akali are in no recording. Clearly too strong in the recorded fights: Nunu, Smeech, Vladimir and Graves. Too weak: Shyvana and Garen. `tools/score_all.py OUT --champions` lists them all.
9. Augments: 75 more and six hero augments were built on December 24 from their texts alone ([AUGMENTS.md](AUGMENTS.md)). Heart of Steel is the only one of them with real fights to check against. It moves the enemy Illaoi the right way in the Baron Nashor game, but explains only part of why the sim kills it early.
10. What the board files don't hold (Record Contracts, spotlights, Mystical Instruments, Thief's Gloves items, Hype) is added in `predictions/predict.mjs`, so the app's recorded fights run without it and can give other odds. Moving it into the fight files would fix that.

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
| Third, now | 82.6% | 80.8% | 80.8% |
| Fourth, rules before | 79.5% | 77.1% | 76.9% |
| Fourth, second movement rules | 78.5% | 76.8% | 75.7% |
| Fourth, now | 80.7% | 77.8% | 77.6% |
| Fifth, rules before | 87.0% | 81.0% | 80.3% |
| Fifth, second movement rules (blind) | 85.3% | 81.0% | 81.4% |
| Fifth, now | 87.7% | 83.3% | 82.7% |
| Sixth (blind, same rules as now) | 87.4% | 82.2% | 84.1% |

All rows use the corrected places, 30 runs a fight (60 for "now"). So the second movement rules gained on the third recording only, and the fifth, which nobody had seen, confirms that. "Now" adds one change made after seeing the fifth: when a unit drops its first target. The fourth is flat, and so are its nine early rounds, which weren't seen while the rules were chosen (about 72% at 1.0s both times). Many units never move, so all of these start high.

| Rule | Evidence | How sure |
|---|---|---|
| Units stop only on the middle of a hex | Above | Good |
| Reach is 1.18 times the range (`range_multiplier`) | 1 range stops next to its target, 2 range stops at 2.0 and walks at 2.65, 4 range stops at 4.58 and walks at 5.29 | Good |
| Rows nearest the middle act first, both teams alike, then right to left on agrim's screen (`move_order`) | 37 of 38 pairs where one unit must have acted before the other (it left the hex the other took, or was already there). The exception is Annie before Elise in the fourth's 4-3. But 2-5 and 3-1 of December 22 contradict it: Illaoi and Swain, in agrim's second row, beat Annie and Katarina in the enemy front row to a hex. The sim now never opens 3-1 as it really went, so its test forces that. In the fifth, 4 of 4 fit | Good for rows, weak within a row (5 pairs) |
| A unit drops the target it picked before anyone moved when another enemy takes fewer steps to reach (`keep_opening_target`) | Better at 1.0s on all three recordings, most on the fifth (80.8 to 83.3%), where this test was planned in advance. It held on the unseen sixth (80.2 to 82.2%). Always keeping it is worse, always dropping it is about as good but makes the enemy Lillia cast too late in 2-5 of December 22. Four units still really kept a target that was further (Olaf in 3-6 and Qiyana in 6-1 of the third, Swain in 5-1 and Yone in 5-2 of the fourth) | Fair |
| Units head for the target by the shortest way, trying hexes nearer to it first. Equal ways go DR, DL, L, UL, R, UR on agrim's screen (`path_direction_order`) | Best of all 720 orders: 58 wrong first steps of 494, 83 on average. Chosen on the third alone it gets 34 of 261 wrong on the fourth, against 40 on average | Weak |
| 4 times in 10 a unit settles equal ways at random instead (`path_random_order`) | 109 of 489 first steps had equal ways and the order gets 31 of them wrong. Using the order always puts more units right on the third (82.9% at 1.0s) but makes predicted ranges too narrow: 76 of 159 deaths in range instead of 103 | A guess that covers what isn't known |
| Teammates don't avoid each other's end spot (`reserve_end_hex` off) | Slightly more units right without it | Weak |
| "Closest" is measured between the hexes units hold (`targeting.js`) | Karthus's full tie in 2-5, and Zeri staying on Ekko in 6-5 | Fair |

**A player's claims, checked December 24** ([Reddit post](https://www.reddit.com/r/CompetitiveTFT/comments/1w6lliu/do_you_understand_tft_positioning_and_targeting/) agrim sent, from Set 18 videos and about 100 in-game tests; its author says the patterns hold about 80% of the time).
- *Fighters and Assassins move before everyone else, then higher Attack Speed goes first.* Not seen in agrim's fights. `node tools/contested.mjs` finds the 44 times one unit took a hex another needed. Where they were teammates in the same row, as in the post's test, the claim is right in 8, wrong in 6 and silent in 5. Being further right on agrim's screen is right in 16 and wrong in 3. The unit in the row nearer the middle won all 25 of the others. Attack Speeds are the sim's at the start of the fight. Used as the sim's order, the claim puts fewer units right at 1.0s on all four recordings (73.5, 75.6, 82.5 and 76.3%, against 80.5, 76.7, 83.2 and 82.5%, 15 runs a fight).
- *Fighters and Assassins first, then rows and right to left*, a mix nobody claims, is level with today's rule: 80.4, 78.9, 84.8 and 82.4%, against 80.4, 77.6, 83.4 and 82.6% (40 runs). Not adopted, but worth testing on the next recording.
- *The closest enemy by hexes, then a Tank next to that one if equally many hexes away, even when the other is nearer in a straight line.* The sim already does this, and picks Leona in the post's own example.

**The fights as a whole**, on the third recording, rules before and now (100 runs each, not blind): right winner 16, now 17 of 19; length in range 14, now 13; survivors 204, now 202 of 231; deaths in range 105, now 103 of 159; damage in range 128, now 113 of 201; usual damage error 16%, now 18%; usual death time off by 1.5s, now 1.6s. agrim's odds in 5-6, which they won, went from 35% to 92%. 3-6 (2%) and 6-5 (14%) still lean the wrong way. So right openings alone don't make the fights right. On the fourth recording, whose results weren't seen while the rules were chosen, the winners stay at 17 of 20 and agrim's odds in the three missed fights drop.

**Tried and dropped**
- Order of moving by role, Health, star, cost, items, distance to the closest enemy or to the target, column first, or board list. Teams taking turns, or one team first. Each team's own front row first (the rule before).
- Other ways to choose a path: a plain search outward, straight-line distance, greedy walking, searching from the target backwards.
- Direction order or turn order seen from each player's own side, or turned around per fight. Free choice of it in all 30 fights only takes 44 wrong first steps to 38, so there is no sign of it.
- All units planning at once on the starting board, and picking targets on it.
- Always keeping the first target, and always dropping it (`keep_opening_target` true or false). See the table.

**Leads not followed yet**
- Units set off in two waves (measured again December 24, all four recordings). In the 28 fights where the first frame shows who had already set off, 146 of the 151 units whose first step was on a shortest way over the starting board left together. Of the 29 that did something else (their hex was taken, or they walked into one a teammate had just left), 25 left about 0.08s later. If those pick their target again on the new board, 24 of the 30 late starts that could be checked are explained, against 18 if they keep the first target. So units seem to plan at once on the starting board and try again a moment later if the plan fails. Units also stay put if an enemy has come into reach by their turn. A version that does this, and also waits when a teammate leaving opens a shorter way, puts more units right at 0.4s on three of the recordings (84.5, 82.3, 89.9 and 86.7%, against 83.1, 80.9, 87.6 and 87.4%). But by 1.0s that is gone (79.3, 77.7, 85.1, 80.8 against 80.3, 77.5, 83.5, 82.7) and it gets 66 winners of 76, against 69. So it isn't in the sim. The second step isn't the reason: put on the real board of that moment, 331 of 350 later steps (95%) are on a shortest way to the target the sim would pick again, against 280 (80%) for the first target. First steps are at 390 of 456 (86%). What is left is mostly first steps with equal ways or races, and one wrong first step changes the board for everyone after it.
- On 59 later steps with equal ways, the direction order is right in 28, no better than chance. Units kept their direction in 31 of the 47 where they could. Using that in the sim changes nothing at 1.0s (79.9, 77.1, 83.9, 82.5%) and gets 67 winners, so it isn't in either.
- Of the 58 wrong first steps, 27 aren't about equal ways at all: a different target, or a longer way than needed. Examples in the fourth: the Infernal Idol 4-2, 4-3 and 4-5, Shyvana 4-3, Mordekaiser 4-6 and 5-5.
- Camille in 3-3 and 3-5 of the third starts towards one hex and turns to another after 0.25s, next to the Infernal Idol both times.
- Units with no free spot next to a crowded target (Shyvana in the fourth) often still walk forward.
