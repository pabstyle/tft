# 0010: whom units attack first

Asked by Claude, December 26, 2026.

"Attack" is the basic attack. "Cast" is the champion's ability, paid for with Mana.

## Where

| Case | Recording | Round | Board | Units |
|---|---|---|---|---|
| A | 2, `D:` "Screen Recording 2026-12-23 142220.mp4" | 3-3 | `blind_2026-12-23/3-3.json` | agrim's Illaoi, agrim's Sett, enemy K'Sante |
| B | 2 | 4-2 | `blind_2026-12-23/4-2.json` | agrim's Braum, agrim's Illaoi, enemy Braum, enemy Olaf, enemy Yorick |
| C | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 2-3 | `blind_2026-12-23b/2-3.json` | agrim's Lillia |
| D | 3 | 3-3 | `blind_2026-12-23b/3-3.json` | agrim's Braum, agrim's Sett, enemy Annie |
| E | 3 | 3-5 | `blind_2026-12-23b/3-5.json` | agrim's Sett, enemy Lillia |
| F | 3 | 4-6 | `blind_2026-12-23b/4-6.json` | enemy Ashe, enemy Nidalee |
| G | 4, `A:\recordings\2026-12-23 21-57-06.mp4` | 3-2 | `blind_2026-12-23c/3-2.json` | agrim's Annie, agrim's Briar, agrim's Elise |
| H | 4 | 4-2 | `blind_2026-12-23c/4-2.json` | agrim's Rell, enemy Galio |
| I | 4 | 5-3 | `blind_2026-12-23c/5-3.json` | agrim's Jinx |
| J | 4 | 5-6 | `blind_2026-12-23c/5-6.json` | agrim's Jinx |
| K | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 4-2 | `blind_2026-12-23d/4-2.json` | agrim's Amumu |
| L | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 3-2 | `blind_2026-12-24/3-2.json` | agrim's Leona |
| M | 6 | 5-2 | `blind_2026-12-24/5-2.json` | enemy Zeri |
| N | 6 | 5-3 | `blind_2026-12-24/5-3.json` | enemy Tristana |
| O | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 2-1 | `blind_2026-12-24b/2-1.json` | enemy Olaf |
| P | 14 | 3-1 | `blind_2026-12-24b/3-1.json` | enemy Amumu |
| Q | 14 | 3-5 | `blind_2026-12-24b/3-5.json` | enemy Olaf |
| R | 14 | 4-1 | `blind_2026-12-24b/4-1.json` | enemy Amumu |
| S | 14 | 4-2 | `blind_2026-12-24b/4-2.json` | agrim's Yorick, enemy Elise, enemy Zac |
| T | 14 | 5-3 | `blind_2026-12-24b/5-3.json` | enemy Amumu |
| U | 14 | 6-2 | `blind_2026-12-24b/6-2.json` | agrim's Mel, enemy Kennen |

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
