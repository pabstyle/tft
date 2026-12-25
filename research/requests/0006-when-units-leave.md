# 0006: when units leave the fight

Asked by Claude, December 25, 2026.

"Cast" is the champion's ability, paid for with Mana. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Board | Units |
|---|---|---|---|---|
| A | 2, `D:` "Screen Recording 2026-12-23 142220.mp4" | 4-2 | `blind_2026-12-23/4-2.json` | enemy Camille, agrim's Illaoi |
| B | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 5-5 | `blind_2026-12-23b/5-5.json` | enemy Ashe, Syndra and Taric |
| C | 3 | 5-6 | `blind_2026-12-23b/5-6.json` | agrim's Gragas and Leona, enemy K'Sante |
| D | 3 | 6-2 | `blind_2026-12-23b/6-2.json` | agrim's Dr. Mundo, Jax and Nunu & Willump |
| E | 3 | 6-5 | `blind_2026-12-23b/6-5.json` | agrim's Galio, Leona and Nunu & Willump, enemy Ekko and Graves |
| F | 4, `A:\recordings\2026-12-23 21-57-06.mp4` | 5-1 | `blind_2026-12-23c/5-1.json` | agrim's Elise, enemy Leona, Nunu & Willump and Vi |
| G | 4 | 5-6 | `blind_2026-12-23c/5-6.json` | agrim's Shyvana, enemy Renekton |
| H | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 6-3, starts at 2045.18 | `blind_2026-12-23d/6-3.json` | agrim's Rell, enemy Jinx and Miss Fortune |
| I | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 6-6, starts at 2197.9 | `blind_2026-12-24b/6-6.json` | agrim's Locke, enemy Nasus and Smeech |

A fight starts on the first frame on which the clock at the top shows a full 30. Find it for A to G and give it in seconds of the video. The boards are in `vod-fights/`. Some cases are checks.

## Measure

Follow each unit from the start of its fight. Units are listed by name, in no other order. For each one:

1. **Does it die, or is it still standing** when the fight is decided? Give the time the fight is decided too.
2. **If it dies:** the last frame it is surely alive, and the first frame it is surely gone. Go by the unit itself as well as its Health bar. A bar can be covered by another bar, a name tag or the edge of the picture while the unit lives, and can move to another place when the unit jumps or is thrown. If you can't see the unit for a while, give that stretch.
3. **Its Health** on the last readable frame, in percent, and the time of that frame.
4. **If it dies and stands up again,** both times, and how.
5. **Every cast** from start to end: the frame its Mana bar empties. If its Mana can't be read for a stretch, give the stretch.
6. **What shows it is alive or dead** in doubtful moments, such as an attack that leaves it, a new hit in the damage panel, or its body fading. The damage panel can rise after a death, from effects that last, so say what kind of rise it is.

## Precision

Deaths to 0.1s, casts to 0.1s, Health to 5 points. Where the picture doesn't show it, give the earliest and latest it can be instead of one time. If this is too much for one sitting, hand in the cases that are done, in the order D, G, F, E, C, B, H, I, A, and say which are left.
