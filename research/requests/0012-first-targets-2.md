# 0012: whom units attack first, other fights

Asked by Claude, December 26, 2026.

"Attack" is the basic attack. "Cast" is the champion's ability, paid for with Mana.

## Where

| Case | Recording | Round | Board | Units |
|---|---|---|---|---|
| A | 2, `D:` "Screen Recording 2026-12-23 142220.mp4" | 3-1 | `blind_2026-12-23/3-1.json` | agrim's Samira |
| B | 2 | 3-2 | `blind_2026-12-23/3-2.json` | agrim's Illaoi, enemy Gragas |
| C | 2 | 3-6 | `blind_2026-12-23/3-6.json` | agrim's Swain, enemy Swain |
| D | 2 | 4-1 | `blind_2026-12-23/4-1.json` | enemy Amumu |
| E | 2 | 4-3 | `blind_2026-12-23/4-3.json` | enemy Amumu |
| F | 2 | 4-6 | `blind_2026-12-23/4-6.json` | agrim's Braum, enemy Ezreal |
| G | 2 | 5-1 | `blind_2026-12-23/5-1.json` | agrim's Braum |
| H | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 2-6 | `blind_2026-12-23b/2-6.json` | enemy Training Dummy |
| I | 3 | 4-2 | `blind_2026-12-23b/4-2.json` | enemy Senna |
| J | 3 | 4-5 | `blind_2026-12-23b/4-5.json` | agrim's Braum, agrim's Sett, enemy Lillia |
| K | 3 | 6-2 | `blind_2026-12-23b/6-2.json` | agrim's Dr. Mundo, agrim's Nunu & Willump |
| L | 4, `A:\recordings\2026-12-23 21-57-06.mp4` | 3-6 | `blind_2026-12-23c/3-6.json` | enemy Sett |
| M | 4 | 6-1 | `blind_2026-12-23c/6-1.json` | agrim's Jinx |
| N | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 3-1 | `blind_2026-12-23d/3-1.json` | agrim's Illaoi |
| O | 5 | 3-2 | `blind_2026-12-23d/3-2.json` | agrim's Lux |
| P | 5 | 3-5 | `blind_2026-12-23d/3-5.json` | agrim's Illaoi |
| Q | 5 | 4-6 | `blind_2026-12-23d/4-6.json` | agrim's Amumu |
| R | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 3-1 | `blind_2026-12-24/3-1.json` | agrim's Leona |
| S | 6 | 4-1 | `blind_2026-12-24/4-1.json` | agrim's Leona |
| T | 6 | 4-5 | `blind_2026-12-24/4-5.json` | agrim's Wukong, enemy Mel |
| U | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 3-2 | `blind_2026-12-24b/3-2.json` | enemy Olaf |
| V | 14 | 3-6 | `blind_2026-12-24b/3-6.json` | agrim's Ekko, agrim's Olaf, agrim's Taric, enemy Ekko, enemy K'Sante, enemy Kennen |
| W | 14 | 4-5 | `blind_2026-12-24b/4-5.json` | agrim's Mel |
| X | 14 | 6-3 | `blind_2026-12-24b/6-3.json` | enemy Thresh, enemy Training Dummy |

A fight starts on the first frame on which the clock at the top shows a full 30. Find it and give it in seconds of the video. The boards are in `vod-fights/`. Units are listed by name, in no other order.

## Measure

For each unit:

1. **Whom its first attack hits**, and the time it lands. For an attack that flies, follow the missile to the enemy it reaches.
2. **Whom it faces before that**, if it is someone else. Say when it turns.
3. **Whom its second attack hits.**
4. **What you go by**: the swing, the missile, the number, the flash or the loss on the target's Health bar. Other units often hit the same enemy at the same time, so a loss of Health alone isn't enough.

If two enemies fit, name both and say what speaks for each. Don't choose the likelier one. If a unit walks, casts or is stunned before its first attack, say so.

## Precision

The target exactly, or "one of these two". Times to 0.1s. Say for each unit how sure you are. Hand in the fights that are done, in the order above, if this is too much for one sitting.
