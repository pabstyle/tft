# The Ashe and Lulu game (recording 16), December 26, 2026: boards of a blind test

18 fights, 3-1 to 6-3. The recording starts at 3-1, from `A:\recordings\2026-12-26 19-34-51.mp4`, patch 19.2b. Codex read the boards, and when agrim got each unit ([0014](../../research/findings/0014-boards-of-two-new-games.md)). The sim's predictions were saved in [sim/predictions](../../sim/predictions/) before any fight was read.

**Corrected on December 27, before any fight was read** (each board's `about` says what):
- agrim named the units Codex couldn't in 5-2. By the same figures, the Vayne of 4-5, 4-6, 5-3, 5-6 and 6-2 is Locke, and the Lucian of 5-2 is Twisted Fate. The Yorick of 4-1 is Olaf.
- The unit at b13 has one star in 5-1.
- Slightly Magic Roll gave player 6 Hugeify (4-1, 4-6, 5-3): their bars show 160 more Health than the units have without it.
- The enemy's gold for Gambler's Blade comes from the interest markers beside their bench, so it is known to within 10: 40 or more in 3-6, 20 to 29 in 4-5, 10 to 19 in 5-6, under 10 in 6-2. The middle is used.

**Corrected again later on December 27, still before any fight was read:** every Briar is Shyvana (4-2, 5-1, 5-5, 6-1, 6-3), and the Shyvana of 5-5, 6-1 and 6-3 is Xayah.

**A starting hex corrected on December 27:** the enemy Lillia of 4-3 stands at b27, not b37. Codex saw it when it read the openings ([0017](../../research/findings/0017-openings-of-two-new-games.md)), and the frames agree.

**How the names were checked:** every unit of both sides on the 41 starting frames next to the others with its name, and the enemies' Health bars. An enemy bar has a dark line at every 1,200 Health, agrim's own at every 300, so a bar gives a unit's most Health to about 2%. In game 15's 5-6 the bars give 1,900 for Twisted Fate and 1,550 for Smeech; the sim has 1,901 and 1,547.

**How the fights went** is in [readings.json](readings.json), by starting hex (A25 is agrim's row 2, column 5, E25 the enemy's), with times on the recording's clock. `units` is what Codex handed in blind: the openings from [0017](../../research/findings/0017-openings-of-two-new-games.md), and results from [0021](../../research/findings/0021-results-of-two-new-games.md) for the rounds in which the sim knows every part. `corrected` holds what [0022](../../research/findings/0022-moves-after-the-opening.md) changed later. In 5-1 it also holds Lucian's first target as judged by agrim, and Annie's and Lucian's casts, Health and deaths, which 0021 had swapped, as measured on the frames ([how](../../research/discussion/2026-12-27-gemini-trial.md)). Its `legs` are 0022's moves, as [when, hex] from leaving to arriving (null: no time was read, `sure` false: the hex or the way it moved wasn't certain). A place at 4.5, 7 or 10s in the middle of one counts only on the hexes that fit that moment, give or take 0.1s, or 0.2s if it wasn't sure. Two hexes for a place or target mean either one. `node tools/mechanics.mjs --games` in `sim/` scores them.
