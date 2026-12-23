# Where the simulator stands (December 23, 2026)

For whoever picks this up next. [README.md](README.md) explains the parts and the fixes behind each champion. Every rule is in [rules/set19.json](rules/set19.json) with its value, how sure it is (`status`) and its evidence (`source`), so that file is the full list of current rules. This page is updated when the order of work changes.

## Next, in order

1. **Openings are still wrong for about a quarter of units** (below). agrim put this ahead of single champions, because it affects every fight. No seed reproduces a whole recorded opening in most of the bigger fights.
2. **Score the Ionic Spark game** when its results are read (below).
3. **The enemy Taric in 3-6 of the third recording.** He really dies at 13.4 but usually lasts to about 26 in the sim, and agrim's Sett dies around 21.5 instead of 32.5. Lightshield Crest was checked and isn't the cause ([details](README.md)).
4. **6-5 and 6-1 of the third recording.** In 6-5 the enemy Ekko really goes for agrim's Vi in the first 3 seconds, while the sim sends him at Nunu and then Dr. Mundo. His and Evelynn's paths, casts and death times there are misread and are being read again, so wait for that before fitting anything to them.
5. The Infernal Idol deals about 60% of his real damage in most rounds. Bard does too little in 6-2 and 6-5, Smeech too much in 6-5, Dr. Mundo dies early in 6-1. In 3-6 the enemy Zoe's second ball reaches Yunara, which it didn't really do.
6. Cast lengths still guessed: Alistar, Wukong, K/DA Akali, Janna, Lee Sin, Nidalee, Pyke, Taliyah, Teemo, Baron Nashor, Rakan, Kobuko. The Baron Nashor game may show some.
7. The page agrim uses is older than this code. It lacks the artifacts, augments, cast lengths and movement rules added since the Ionic Spark gifts.

## Blind tests

| Recording | State |
|---|---|
| Third (Sona game, 19 fights) | Used. Blind result: 15 of 19 winners, 16 with misread stars corrected ([scores](predictions/2026-12-23b_scores.md)). Now a tuning set. |
| Fourth (Ionic Spark game, 20 fights) | [Predictions](predictions/2026-12-23c_20_fights.md) saved in commit cf20695, before any result, with the code frozen in `predictions/frozen/20_fights_a4c3e7ee.tgz`. **Results not read yet.** Score those saved predictions, not a new run. `score_third.py` needs a new results path, unsure list and side table. 11 of its paths (4-2 to 6-2) were used for the movement rules, so its openings are no longer blind; the nine early rounds' paths haven't been seen. |
| Fifth (Baron Nashor game) | Nothing read yet. Meant as the fair test of the movement rules: read the boards, save where units will walk, and only then read the paths. Compare with commit 125adcf, the code before the movement change. |

Rounds where an item goes on a champion mid-fight are left out (agrim).

## How units move

Evidence: positions every 0.1s in the first 5 seconds of 30 fights, 19 from the third recording and 11 from the fourth (`vod-fights/*/paths_first_5s.csv`). `node tools/paths.mjs -v` gives the numbers and lists the units that go wrong.

| Units within half a hex of their real place | Third, 1.0s | Third, 2.5s | Fourth, 1.0s | Fourth, 2.5s |
|---|---|---|---|---|
| Before | 72.3% | 71.2% | 73.0% | 73.3% |
| Now | 73.9% | 72.2% | 78.2% | 77.7% |

"Wrong first steps" below come from a quick scratch model of the first tick, not kept, that tried thousands of rule sets on the same paths. Ekko and Evelynn in 6-5 are left out, because the reader mixed them up with each other and the Training Dummy. Many units never move, so these start high, and the gain is real but small. None of it is blind: both recordings were used.

| Rule | Evidence | How sure |
|---|---|---|
| Reach is 1.18 times the range (`range_multiplier`) | 1 range stops at up to 1.2 hexes, 2 range always walks at 2.65, 4 range stops at up to 4.75. Measured to the hex the target holds or is walking to | Good |
| A walking unit looks every 0.22s or so whether its target is in range and stops there, also between hexes (`walk_range_check`) | 87 of 149 first stops were between hexes. The first recording disagrees: 23 of 23 stops were on a hex. Not explained | Fair. The timing is a fit |
| Each team's front-most row moves first, random within a row (`move_order`) | Average wrong first steps out of 384: 85 random, 70 with this. Counting rows from the middle of the board gives 66, but can't happen in 2-5 and 3-1 of December 22 | Fair |
| Equally short paths are tried in the order DR, DL, R, UL, L, UR on agrim's screen (`path_direction_order`) | Chosen on either recording, orders like it do well on the other: 30 to 31 wrong, 39 to 46 with random picks | Fair for the first two. The rest is loose |
| Teammates leave each other's end spot alone (`reserve_end_hex`) | Fewer wrong first steps (71 to 66), but slightly fewer units in the right place | Weak |
| "Closest" is measured between hexes, not where units stand (`targeting.js`) | Karthus's full tie in 2-5. In 6-5 it moves agrim's odds from about 92% to 10%, and agrim won. But in 6-5 Zeri really stays on Ekko at 0.7, 2.2 and 3.0s, as in every run measured between hexes; measured from where units stand she turns to Qiyana by 3.1s in 74% of runs | Fair |

The fights as a whole did not get better from this. On the third recording, before and now: right winner 18, now 16 of 19; length 15, now 14; deaths in range 118, now 101 of 159; damage 126, now 121 of 201; typical death time off by 1.5s and damage by 15 to 16% both times. Openings vary less now, so the predicted ranges are narrower and catch fewer real values, while the usual errors are about the same. agrim's odds moved most in 3-6 (9 to 19%), 5-6 (67 to 47%) and 6-5 (67 to 10%), all rounds agrim won.

**Tried and dropped**
- Order of moving by role, Health, star, cost, items, distance to the closest enemy or to the target, column, or board list. All worse than rows. Teams taking turns, or one team first, too.
- Paths that hug the straight line to the target (the old rule), A*, greedy walking, and searching from the target backwards: all worse than or equal to a plain search outward with a fixed direction order.
- Direction order seen from each player's own side, or turned around per fight (agrim playing away). A meaningless rotation fits as well, so there is no sign of it.
- All units planning at once, with left hexes still blocked. It makes the row rule matter less, but isn't better together with it.
- Letting go of the first target after the first step (`keep_opening_target` off) puts about 1 point more units right, but Swain in 3-1 of December 22 really did keep his.

**Leads not followed yet**
- Units that take a longer way than they need to: Swain 3-2, the Infernal Idol 4-2, 4-3 and 4-5, Shyvana 4-3 and Mordekaiser 4-6 and 5-5 of the fourth. Either their target isn't the one the sim picks, or something blocks them that isn't seen.
- Camille in 3-3 and 3-5 starts towards one hex and turns to another after 0.25s, next to the Infernal Idol both times. Plans can change mid-step.
- Units with no free spot next to a crowded target (Shyvana in the fourth recording) often still walk forward.
