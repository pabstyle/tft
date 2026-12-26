# Reading a new recording, start to finish

For a Claude thread that has never done it. The scripts are in this folder and in `kit/`. A whole game (about 20 fights) takes most of a session, mainly the 90 to 170 s of computing per fight.

## Before you start

- **Recordings stay on agrim's computer** and are never changed or copied: `A:\recordings\` (read only, 1080p 60 fps) and the older ones in `D:\Agrim\Videos\Screen Recordings\`. Work in the device shell (`device_bash`), in `$HOME/w`. Its `/tmp` is emptied between calls, a call lasts 180 s at most, and nothing keeps running after it.
- **Get pictures out** by writing them to `Screen Recordings/claude-stills/`, staging them with `device_stage_files`, waiting about 5 s, then opening them. Give a picture a new name if you staged that name before, or you may see the old one. Put many stills on one sheet instead of opening them one by one.
- **Get scripts in** by putting an archive in `/mnt/project-files/tmp-transfer/`, waiting about 9 s, and using `device_commit_files` to `claude-stills`.
- Opponents are "player 1" and so on in every file, never their names. Frames stay out of git.
- **Blind test order:** boards go to the sim first, with no results. The sim's predictions are pushed. Only then are results and paths read, pushed or mentioned anywhere, memory included. If you see a winner while reading a board, keep it to yourself.

Set up a working folder with a `game.json` (its format is at the top of `kit/clip.py`), and run everything from there.

## Steps

| | Do | With |
|---|---|---|
| 1 | Find each fight's start (zero): the frame where the clock at the top flips to 30 | `kit/zeros.py`, about 900 s of video a call. Sort out planning phases by eye |
| 2 | Read the boards: side, stars, hex, items, augments | `kit/board.py`, then check against the stills with the hexes drawn on (`kit/grid.py`) |
| 3 | Name the champions | The models, shop cards, and the damage panel's portraits (`kit/panels.py`) |
| 4 | Drop rounds where an item goes on a champion mid-fight, on either side (agrim's rule) | `kit/board.py` lists items at 3 and 7 s |
| 5 | Read what isn't on the board (next section) | `kit/bench.py`, `kit/tooltips.py`, `kit/shop.py` |
| 6 | Write one board file per fight in a new `vod-fights/blind_<date>/`, copying the form of `blind_2026-12-23d/`. Doubts go in `about`. Push, then tell the sim's thread. **Stop here until its predictions are pushed** | Check every name against `game-data/data/` |
| 7 | Follow every bar through each fight | `kit/read_all.sh`, one fight a call (copy `game-data/data/champions.json` into the reader folder first), then `kit/start.py` |
| 8 | Read the final totals from the panel's three tabs | `kit/panels.py`. It misses a tab that was open for under 2 s, so look at the panel every half second after the end too |
| 9 | Settle winner and length from stills around the end | `kit/clip.py`'s `sheet` |
| 10 | Write `totals.json` and `RESULTS.md` | `kit/summary.py`, `kit/results.py` |
| 11 | Write the paths | `paths.py`, then `routes.py`. The median `late` should be about 0 |
| 12 | Add the recording to `RECORDINGS` in `app/build.mjs`, rebuild and update the app, add to `LOG.md`, tell the sim's thread | [app/README.md](../../app/README.md) |

## Easy to miss

These changed fights and were found late, so look for each one in every game.

- **Consumables.** Stat boosters and Ionic Spark's charms sit on the item bench for a few seconds and leave no mark on the champion. `bench.py` shows everything that passes through. The tooltip names both the item and the champion it is held over. An enemy's can't be seen: say so.
- **Contracts.** Dr. Mundo's Record Contract (a dark brown sleeve on the bench) gives its holder 5% Damage Amp. Benching the holder returns it.
- **Mystical Instruments** never stand on the board. Count them from the shop and from Malzahar's trait tooltip.
- **Beach Pop's instruments** (3 or more Beach Pop champions on either side). Look about 0.3 s before zero: the empty brown hex holds the instrument, and the hexes around it glow. Give it in `options.instruments`. It was left out once, in the fifth recording's 3-2.
- **Augments**, on both sides. Tiers I and II of some share an icon and differ in colour.
- **Trait choices**: the Illbeats Mixer (all Health unless agrim opens it; a small still every 2.5 s of planning shows its orange window), Heartsteel Biases (next point), Sona's band.
- **Heartsteel Biases**: each one stands on a heart-shaped pad with a glowing rim and dark bars. Heartsteel (3) has one, always orange so far, and (5) has two, one orange and one blue, so a board with 3 or more Heartsteel champions and no pad has not been read fully. The pad moves with its champion. A Manager's spotlight covers it until about 1s after the start, on agrim's own side it can be missing just before the start, and a crowd can hide it, so look again 1 to 3s in.
- **A unit hidden by agrim's name tag** (the enemy Illaoi in the sixth recording's 2-1). Compare the number of units with the level.
- **Counters**: Hype and Bling on the enemy's side, and agrim's gold if anyone holds Gambler's Blade.
- **Things with a bar that aren't champions**: the Infernal Idol and the Training Dummy. Give them to the reader as units "Idol" and "Dummy". Left out, a dead unit's name moves to their bar and its death and path are wrong. This has happened twice.

## Traps in reading a board

- **Stars.** "◁" is 1, "◇" is 2, gold is 3. A wrong star makes the reader leave a unit unnamed. The panel's portraits show stars too, so check there before sending the boards: four were wrong in the third recording.
- **Hexes.** A bar with items sits higher, up to 28 pixels at 1080p with three. That can put a unit one row off.
- **Radiant items** match their normal version. A gold frame gives them away.
- **Health bars give a unit's most Health.** An enemy's bar has a dark line at every 1,200, agrim's own at every 300. On 41 starting frames 118 of 164 enemies came out within 4% of the sim, many within 1%. A unit that doesn't fit may have the wrong name, star or item, or the board misses an augment (Hugeify was found this way).
- **Same figure, same name.** Put all units with one name side by side before sending the boards: eight wrong names in recordings 15 and 16 showed at once.
- **The Mana bar at the start names a unit too.** Compare its filled share with starting Mana over full Mana in the game data, for every unit, also those whose bar sits above their items. Side by side doesn't help when all units with one name are wrong in the same way: all seven Briars in recordings 15 and 16 were Shyvana, and their bars were 40% full where Briar's is empty. Augments can raise the start a little (TONS of Stats!, All That Shimmers), and Bard's Horn raises his full Mana from 80 to 210.
- **A whole team a bit above the sim's Health** means a trait is missing, so look for a wrong name. Two Frontmen give the team 100 Health.
- **A bar over the enemy's bench** can belong to a benched unit (Gnar in 4-5 of the Kayle game). Compare the count with the level on the name tag.
- **The Infernal Idol floats**, with his feet about half a hex above his own hex and his bar far higher.
- Two copies of a champion: the reader calls the second one `Malzahar (a)'`.

## Traps in reading a result

- **After a loss agrim's units come back at full Health** about 10 s later, so the reader says they lived. `summary.py` handles it. Units on the winning side "die" when the board is cleared.
- **Names jump** when units dash through each other, or when a unit dies next to another (Amumu to Neeko in the fifth recording's 5-2). Signs: a dead unit comes back, or casts after its death. Units with items can be told apart by them.
- **A cast on the losing side after everyone seems dead** means someone is still standing under another bar. Look at the stills (Ekko in the fifth recording's 5-6).
- **A bar can leave the top of the picture** `scan.py` cuts out, or sit behind a name tag, and the unit is then called dead (Nunu in 4-1 and Lee Sin in 5-2 of the sixth recording). For every death with more than about 15% Health left, look at a still just after it.
- **The panel re-sorts** when agrim changes tab. Trust it only when the numbers go down the list. Rows without a unit are effects: a white spark is Ionic Spark's trait damage, a skull is Pentakill's ghoul, and a blue flame isn't known yet.
- "Blocked" is damage stopped by Armor, Magic Resist and damage reduction.
- Only agrim's own damage numbers pop up on the board. Enemy damage has to come from Health bars or the panel.
- Gnar's lower bar is red with three segments. It isn't Mana.
- **A dead unit's bar can stay as "held" at full Health**, and its name can move to a neighbour's bar (Illaoi's to Sett in the sixth recording's 3-5).
- **A unit that grows has a higher bar**, which puts its hex a row too far up: Renekton after his ability, and Shyvana at 2 stars. Go by the feet.
- **A unit's name can go to a bar on the enemy's bench** (Braum in 4-5 and Akali in 5-3 of the Kayle game), or to Pentakill's ghoul, which has a plain bar (3-2, 3-6). Signs: the bar never moves or loses Health, or a dead unit comes back with most of its Health.
- Lost bars are commonest from 5-5 on. Mark a doubtful time with "?", and leave a value out rather than guess.

## Reading how an ability works

Make sheets of a small crop at 10 to 30 frames a second around one cast, and count from when the Mana bar empties. Mana starting to rise again marks the end of the cast. Numbers that repeat at a fixed gap on one enemy show how often something hits ([Baron Nashor's musicians](../blind_2026-12-23d/README.md) were read this way). Keep attacks (auto attacks) and abilities (casts) apart in everything you write.

**Taunts.** A taunted unit gets a glowing red-orange ring near the ground, wide for about 0.2s and then faint around its body until the taunt ends (from agrim). `ring.py` lists moments to look at, and [taunts_2026-12-24.md](../taunts_2026-12-24.md) has what was found.

**Enemy hits and crits** (agrim's method). When the damage panel is open during a fight it counts up live for both sides, so the jump in a unit's total is the damage of one hit, even for enemies. `panel.py` reads every jump of every unit from a clip of the panel, about 400 in one fight ([3-6 of the third recording](../blind_2026-12-23b/panel_3-6.csv)). [panel_all.py](panel_all.py) does the same for a whole fight without pointing out the portraits first, and was used on 32 fights for [who a unit attacks next](../target_ties/). Its output is in [panels/](../panels/README.md). To call a crit, compare hits of the same ability on the same target: a crit is 1.4 times a plain one. Attacks also show whom a unit is hitting, because the same attack does less to more Armor. Watch for:
- an attack landing in the same jump, or a cast that hits several units at once
- a target's Durability or resists changing between two hits
- damage past zero Health, which the panel counts
- the panel must show Damage Dealt. Blocked and healing are other tabs, and agrim often opens the panel on one of them. `panel_all.py` skips those frames (its first version didn't)
- a leading 3 read as a 5: a jump of about 2,000, then a row that stands still

**What marks a hit.** Garen's wave leaves a yellow star on each unit it hits, Shyvana's area hit draws a purple circle, and Yuumi's stack stands as records above the target's bar (gold when the next disc topples it). agrim's own units show their numbers: orange is physical, blue is magic.

**Casts the reader misses.** A champion whose Mana fills again in under 2s (Yuumi) loses every second cast in `events.json`. Look for Mana falling from over 90% to under 12% in `bars.json` instead.

## The moment a unit sets off

Give `scan.py` `"fps": 60, "from_still": true` and an end 5.2 s after zero, then run [set_off.py](set_off.py). Three rounds fit in one 180 s call. It is good to about 0.003 s within a fight.

**Tocker's Trials** has its clock further right (x 1170 to 1240, y 0 to 40) and no planning timer, so `zeros.py` finds nothing. The Fight button (x 1500 to 1700, y 950 to 1010) is blue while planning. The fight starts about 2 s after it is pressed, on the first frame the clock shows 30.

## Home or visitor

Each fight is on the arena of one of the two players. On a trip the picture fades out about 3.5s before the clock starts, and a portal opens on the half of the player who travels, about 0.6s before the fight. Compare the arena with the one agrim plans on to be sure; two arenas can look alike (5-2 of the Ionic Spark game). All fights are in `../home_or_visitor.csv`.

## The recordings so far

| | File | State |
|---|---|---|
| 1 | `D:` "Screen Recording 2026-12-22 233414.mp4" | Done. Readings in [README.md](../README.md) |
| 2 | `D:` "Screen Recording 2026-12-23 142220.mp4" | Done, [blind_2026-12-23](../blind_2026-12-23/) |
| 3 | `A:` "2026-12-23 19-06-14.mp4", Sona | Done, [blind_2026-12-23b](../blind_2026-12-23b/) |
| 4 | `A:` "2026-12-23 21-57-06.mp4", Ionic Spark | Done, [blind_2026-12-23c](../blind_2026-12-23c/). The charms aren't in its boards |
| 5 | `A:` "2026-12-23 23-05-50.mp4", Baron Nashor | Done, [blind_2026-12-23d](../blind_2026-12-23d/). Its zeros are below |
| 6 | `A:` "2026-12-24 00-30-00.mp4", Gu Feng, no level 11 | Done, [blind_2026-12-24](../blind_2026-12-24/). Its zeros are below |
| 7 | `A:` "2026-12-24 16-24-30.mp4", Tocker's Trials | Boards and first 5s read, [tockers_2026-12-24](../tockers_2026-12-24/). Its zeros are in `enemy_boards.csv` |
| 8 to 10 | `A:` "2026-12-24 18-00-31.mp4", "18-09-41" and "18-13-58", movement tests | First 5s read, [tests](../tockers_2026-12-24/tests/), with their zeros. `compare_runs.py` compares two runs |
| 11 to 13 | `A:` "2026-12-24 20-31-26.mp4" (K/DA), "20-52-04" (Lulu) and "21-07-51" (Thresh, Smeech), Tocker's Trials | Only for agrim's own units: [own_casts_2026-12-24.md](../own_casts_2026-12-24.md) |
| 14 | `A:` "2026-12-24 23-50-26.mp4", Kayle, normal game | Done, [blind_2026-12-24b](../blind_2026-12-24b/). Its zeros are below |
| 15 | `A:` "2026-12-26 18-39-23.mp4", True Damage Akali, normal game | Boards read, [blind_2026-12-26](../blind_2026-12-26/). Its zeros are in [0014](../../research/findings/0014-boards-of-two-new-games.md) |
| 16 | `A:` "2026-12-26 19-34-51.mp4", Ashe and Lulu, normal game from 3-1 on | Boards read, [blind_2026-12-26b](../blind_2026-12-26b/). Its zeros are in 0014 too |

Still open: which champion True Damage Akali turns to when her target dies mid-slash (not in recordings 3 to 5), and most of the cast lengths in [cast_sweep_2026-12-23.md](../cast_sweep_2026-12-23.md). Pyke is on agrim's side in the fifth recording's 5-2.

The fifth recording's zeros, as an example: 2-1 171.933, 2-2 248.9, 2-3 320.5, 2-5 434.933, 2-6 506.767, 3-1 634.1, 3-2 723.65, 3-3 792.583, 3-5 898.483, 3-6 980.967, 4-1 1087.633, 4-2 1175.83, 4-3 1242.0, 4-5 1342.947, 4-6 1407.617, 5-1 1520.817, 5-2 1591.08, 5-3 1661.653, 5-5 1764.497, 5-6 1826.703, 6-1 1925.57, 6-2 1988.35, 6-3 2045.18. It ends at 2080.5.

The sixth's: 2-1 160.733, 2-2 229.367, 2-3 299.733, 2-5 408.033, 2-6 481.067, 3-1 601.767, 3-2 689.633, 3-3 760.433, 3-5 867.933, 3-6 936.6, 4-1 1045.467, 4-2 1139.833, 4-3 1204.533, 4-5 1304.1, 4-6 1374.267, 5-1 1479.267, 5-2 1555.233, 5-3 1619.433, 5-5 1720.7, 5-6 1790.4, 6-1 1896.433. It ends at 1933.8.

The Kayle game's: 2-1 186.1, 2-2 247.233, 2-3 314.133, 2-5 416.867, 2-6 482.233, 3-1 601.8, 3-2 692.167, 3-3 757.867, 3-5 866.333, 3-6 935.733, 4-1 1046.567, 4-2 1138.6, 4-3 1206.9, 4-5 1315.933, 4-6 1384.133, 5-1 1492.567, 5-2 1561.633, 5-3 1629.167, 5-5 1735.633, 5-6 1802.133, 6-1 1908.167, 6-2 1974.5, 6-3 2042.4, 6-5 2133.733, 6-6 2197.9, 7-1 2296.633.
