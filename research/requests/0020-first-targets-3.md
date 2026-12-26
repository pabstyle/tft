# 0020: whom units attack first, a third set

Asked by Claude, December 27, 2026.

"Attack" is the basic attack. "Cast" is the champion's ability, paid for with Mana. 60 units in 26 fights.

## Where

| Case | Recording | Round | Board | Units, with their starting hex |
|---|---|---|---|---|
| A | 2, `D:` "Screen Recording 2026-12-23 142220.mp4" | 3-2 | `blind_2026-12-23/3-2.json` | agrim Gnar A47, enemy Varus E41 |
| B | 2 | 3-6 | `blind_2026-12-23/3-6.json` | enemy Neeko E44, enemy Ezreal E47 |
| C | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 3-6 | `blind_2026-12-23b/3-6.json` | enemy Zoe E31, enemy Ashe E43 |
| D | 3 | 4-6 | `blind_2026-12-23b/4-6.json` | agrim Yunara A44, agrim Qiyana A46, enemy Nidalee E22, enemy Ashe E42 |
| E | 3 | 6-5 | `blind_2026-12-23b/6-5.json` | agrim Zeri A47, enemy K'Sante E25, enemy Kai'Sa E41 |
| F | 4, `A:\recordings\2026-12-23 21-57-06.mp4` | 3-5 | `blind_2026-12-23c/3-5.json` | enemy Mel E44, enemy Samira E45 |
| G | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 3-1 | `blind_2026-12-23d/3-1.json` | agrim Elise A25, agrim Neeko A45 |
| H | 5 | 3-2 | `blind_2026-12-23d/3-2.json` | agrim Neeko A45, agrim Lux A46 |
| I | 5 | 4-2 | `blind_2026-12-23d/4-2.json` | agrim Neeko A45, agrim Alune A46 |
| J | 5 | 4-6 | `blind_2026-12-23d/4-6.json` | agrim Lux A44, agrim Neeko A45, agrim Alune A46 |
| K | 5 | 5-1 | `blind_2026-12-23d/5-1.json` | agrim Lux A44, agrim Neeko A45 |
| L | 5 | 5-5 | `blind_2026-12-23d/5-5.json` | agrim Lux A44, agrim Neeko A45, agrim Alune A46 |
| M | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 4-1 | `blind_2026-12-24/4-1.json` | agrim Draven A45, agrim Xayah A46 |
| N | 6 | 4-5 | `blind_2026-12-24/4-5.json` | agrim Lucian A43, enemy Yuumi E47 |
| O | 6 | 5-2 | `blind_2026-12-24/5-2.json` | enemy Ziggs E41, enemy Tristana E47 |
| P | 6 | 5-3 | `blind_2026-12-24/5-3.json` | enemy Tristana E46, enemy Lulu E47 |
| Q | 6 | 5-6 | `blind_2026-12-24/5-6.json` | agrim Yuumi A46, agrim Xayah A47 |
| R | 6 | 6-1 | `blind_2026-12-24/6-1.json` | enemy Ekko E12, enemy Evelynn E37 |
| S | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 2-5 | `blind_2026-12-24b/2-5.json` | agrim Samira A43, enemy Lucian E45, enemy Senna E47 |
| T | 14 | 3-2 | `blind_2026-12-24b/3-2.json` | enemy Gnar E42, enemy Samira E43 |
| U | 14 | 4-5 | `blind_2026-12-24b/4-5.json` | agrim Mel A46, enemy Vayne E41 |
| V | 14 | 4-6 | `blind_2026-12-24b/4-6.json` | enemy Lucian E41, enemy Mel E45 |
| W | 14 | 5-2 | `blind_2026-12-24b/5-2.json` | agrim Bard A45, enemy Ezreal E42 |
| X | 14 | 6-2 | `blind_2026-12-24b/6-2.json` | agrim Infernal Idol A41, enemy Miss Fortune E41, enemy Xayah E42 |
| Y | 14 | 6-3 | `blind_2026-12-24b/6-3.json` | agrim Mel A42, enemy Mel E43, enemy Lucian E47 |
| Z | 14 | 6-5 | `blind_2026-12-24b/6-5.json` | enemy Mel E43, enemy Jhin E47 |

A fight starts on the first frame on which the clock at the top shows a full 30. The boards are in `vod-fights/`. Hexes are named as in [0005](0005-starting-hexes-and-first-steps.md). Units are listed by hex, in no other order.

## Measure

For each unit:

1. **Whom its first attack hits**, by name and starting hex, and the time it lands. For an attack that flies, follow the missile from the unit to the enemy it reaches.
2. **Whom it faces or aims at before that**, from the start of the fight on, if it is someone else. Say when it turns.
3. **Whom its second attack hits.**
4. **What you go by**: the swing, the missile, the number, the flash or the loss on the target's Health bar. Other units often hit the same enemy at the same time, so a loss of Health alone isn't enough.

If two enemies fit, name both and say what speaks for each. Don't choose the likelier one. If a unit walks, casts, or is stunned or taunted before its first attack, say so and give the time.

## Precision

The target exactly, or "one of these two". Times to 0.05s. Say for each unit how sure you are: sure, fairly sure, or can't be read. "Can't be read" is a good answer, a guess isn't. Give every unit, also where it looks odd.

If this is too much for one sitting, hand in the fights that are done, in the order above, and say which are left.
