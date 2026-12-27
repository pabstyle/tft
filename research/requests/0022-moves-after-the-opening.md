# 0022: how units change place between 4.5 and 10 seconds

Asked by Claude, December 27, 2026.

"Attack" is the basic attack. "Cast" is the champion's ability, paid for with Mana. Some of the units below may not change their place at all. Take nothing for granted: "it stayed" is as useful as a move.

## Where

| Game | Recording | Boards |
|---|---|---|
| 15 | `A:\recordings\2026-12-26 18-39-23.mp4` | `vod-fights/blind_2026-12-26/` |
| 16 | `A:\recordings\2026-12-26 19-34-51.mp4` | `vod-fights/blind_2026-12-26b/` |

When each fight starts is in the findings for [0014](../findings/0014-boards-of-two-new-games.md) and [0017](../findings/0017-openings-of-two-new-games.md). Give all times in seconds from there. A unit is given by its name and starting hex, as in 0017.

Read each unit from 4.5 to 10.0 seconds, or until it dies.

| Game | Round | agrim's | Enemy |
|---|---|---|---|
| 15 | 2-2 | Ekko A41 | Olaf E14 |
| 15 | 2-3 | | Seraphine E42 |
| 15 | 2-5 | | Elise E12, Varus E41, Lucian E42 |
| 15 | 2-6 | | Jax E21, Seraphine E41 |
| 15 | 3-2 | | Senna E41 |
| 15 | 3-3 | Syndra A46 | |
| 15 | 4-1 | Ekko A17 | Jax E13, Locke E33, Lucian E44 |
| 15 | 4-2 | Ekko A17, Qiyana A24 | |
| 15 | 4-3 | Yorick A15, Senna A47 | |
| 15 | 5-2 | Yorick A15, Garen A44, Nidalee A47 | K'Sante E14, Vi E17, Jax E31, Seraphine E41 |
| 15 | 5-3 | Mordekaiser A16, Rell A41, Viego A43, Mel A46, Nidalee A47 | K'Sante E24, Elise E33, Annie E35 |
| 15 | 5-5 | Yorick A15, Mordekaiser A16, Garen A17, Rell A41, Nidalee A47 | Jax E47 |
| 15 | 5-6 | Olaf A42, Nidalee A47 | Nunu & Willump E37 |
| 15 | 6-1 | Yorick A15, Mordekaiser A26, Nidalee A47 | K'Sante E15, Dr. Mundo E44, Jax E47 |
| 15 | 6-3 | Mordekaiser A26, Nidalee A47 | Leona E41, Jax E47 |
| 15 | 6-5 | Garen A15, Mordekaiser A26, Rell A34, Nidalee A47 | Vi E13, Rakan E23, Rakan clone E33, Rakan clone E34, Jax E41 |
| 15 | 6-6 | Mordekaiser A26, Rell A34, Viego A43, Nidalee A47 | Rakan E11, Vi E13, Rakan clone E33, Rakan clone E34 |
| 16 | 3-1 | Annie A15, Taric A25 | Lillia E27 |
| 16 | 3-2 | | Yunara E41, Ziggs E42 |
| 16 | 3-3 | | Annie E12, Olaf E14 |
| 16 | 3-5 | Ziggs A47 | |
| 16 | 3-6 | Syndra A37 | |
| 16 | 4-2 | | Shyvana E13, Rell E15, Lucian E47 |
| 16 | 4-3 | Annie A26 | Lillia E27 |
| 16 | 4-5 | Syndra A37 | Locke E11 |
| 16 | 4-6 | Annie A26 | Locke E14, Yorick E15 |
| 16 | 5-1 | Annie A14, Taric A22, Lulu A42 | Annie E14, Jinx E41 |
| 16 | 5-2 | Annie A14, K'Sante A21, Taric A22 | Zac E15, Idol E31, Vayne E36 |
| 16 | 5-3 | | Swain E13, Locke E14 |
| 16 | 5-5 | Zac A21, Taric A22, Ashe A41 | Gwen E34, Elise E35, Xayah E41, Aurora E44 |
| 16 | 5-6 | Renekton A33 | Locke E15, Bard E43 |
| 16 | 6-1 | Zac A22 | Gwen E35 |
| 16 | 6-2 | Taric A24, Ashe A41 | Locke E15 |
| 16 | 6-3 | Annie A15, Taric A35 | Shyvana E13, Tibbers E22, K'Sante E23, Elise E32, Gwen E33, Aurora E42 |

## Measure

Name hexes as in [0005](0005-starting-hexes-and-first-steps.md). For every unit:

1. **At 4.5 seconds:** its hex, and the enemy its last attack before that hit, with that enemy's hex. If it hasn't attacked yet, say so.
2. **Every time it leaves a hex:**
   - when it leaves, every hex it is on or passes over after that, in order, and when it arrives at the last one
   - how: it walks, it leaps or dashes, it vanishes and appears elsewhere, or something else moves it. If something else does, say what you see and which unit does it
   - when its own Mana last emptied before that, and whether the move belongs to that cast
3. **Just before it leaves:**
   - whom it was attacking, and what became of that enemy: still beside it, dead (when), or gone to another hex (when, how and where)
   - the hex of every other living unit within 4 hexes of it, both sides. If one is walking, the two hexes it is between. A unit you can't name still counts, as "someone"
4. **After it arrives:** whom its next attack or cast hits, when, and where that enemy stands.
5. **If one cast takes it to several places** in a row, every landing as its own line: when, on which hex, and which enemy is hit, with its hex and its Health in percent just before.
6. **If a unit goes a short way and comes back**, both ways, with times. Say if only the figure leans or lunges while its Health bar stays where it was.

If it never leaves its hex, one line is enough: whom it attacks, and every change of target with the time and the reason you can see.

## Precision

Hexes exactly, or "one of these two". Times to 0.05s. Say for each move how sure you are of where it ends and of how it was made: sure, fairly sure, or can't be read. "Can't be read" is a good answer, a guess isn't. If this is too much for one sitting, hand in whole fights, game 16 first, and say which are left.
