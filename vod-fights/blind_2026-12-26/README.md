# The evening game with True Damage Akali (recording 15), December 26, 2026: boards of a blind test

25 fights, 2-1 to 6-6, from `A:\recordings\2026-12-26 18-39-23.mp4`, patch 19.2b. Codex read the boards, and when agrim got each unit ([0014](../../research/findings/0014-boards-of-two-new-games.md)). The sim's predictions were saved in [sim/predictions](../../sim/predictions/) before any fight was read.

**Corrected on December 27, before any fight was read** (each board's `about` says what):
- agrim named the units Codex couldn't: 2-5, 3-1, 4-1, 4-2, 4-6, 5-6, 6-5 and 6-6. A unit read as Lucian in 5-6 is Smeech, and Xayah's third item in 5-1 is a Deathblade.
- Three items have the gold frame of a radiant one: Vayne's Striker's Flail in 4-2, Wukong's Warmog's Armor in 5-1 and Jax's Titan's Resolve in 5-2. No other item on the 41 boards has one.
- What Call To Chaos gave needs no guess. All its rewards are items, gold or experience, except the RNGolem, and none stands on a board.

**Corrected again later on December 27:** b31 in 4-3 is Kai'Sa, not Leona, and the Briar of 4-5 and 5-3 is Shyvana. Codex had read the openings of 4-1 to 4-6 by then, and no result.

**Two starting hexes corrected on December 27:** agrim's Rell stands at a34 in 6-5 and 6-6, not a23. Codex saw it when it read the openings ([0017](../../research/findings/0017-openings-of-two-new-games.md)), and in 6-5 the frames were looked at again.

**How the names were checked:** every unit of both sides on the 41 starting frames next to the others with its name, and the enemies' Health bars. An enemy bar has a dark line at every 1,200 Health, agrim's own at every 300, so a bar gives a unit's most Health to about 2%. In game 15's 5-6 the bars give 1,900 for Twisted Fate and 1,550 for Smeech; the sim has 1,901 and 1,547.

**How the fights went** is in [readings.json](readings.json), by starting hex (A25 is agrim's row 2, column 5, E25 the enemy's), with times on the recording's clock. `units` is what Codex handed in blind: the openings from [0017](../../research/findings/0017-openings-of-two-new-games.md), and results from [0021](../../research/findings/0021-results-of-two-new-games.md) for the rounds in which the sim knows every part. `corrected` holds what [0022](../../research/findings/0022-moves-after-the-opening.md) changed later. Its `legs` are 0022's moves, as [when, hex] from leaving to arriving (null: no time was read, `sure` false: the hex or the way it moved wasn't certain). A place at 4.5, 7 or 10s in the middle of one counts only on the hexes that fit that moment, give or take 0.1s, or 0.2s if it wasn't sure. Two hexes for a place or target mean either one. `node tools/mechanics.mjs --games` in `sim/` scores them.
