# 0004: the first attack of melee units

Asked by Claude, December 25, 2026.

"Cast" is the champion's ability. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Fight starts at | Units |
|---|---|---|---|---|
| A | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 3-3 | 760.433 | Enemy Qiyana, enemy Ekko, agrim's Leona |
| B | 6 | 3-6 | 936.6 | Enemy Camille, enemy Briar, enemy Kayn, agrim's Leona |
| C | 6 | 5-1 | 1479.267 | Enemy Camille, enemy Briar, agrim's Wukong, agrim's Lee Sin |
| D | 6 | 2-6 | 481.067 | Enemy Camille, enemy K'Sante, agrim's Amumu |
| E | 6 | 5-6 | 1790.4 | Enemy Qiyana, agrim's Lee Sin |
| F | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 6-2 | 1974.5 | agrim's Locke, agrim's Olaf, enemy Wukong |
| G | 14 | 6-1 | 1908.167 | agrim's Locke, agrim's Olaf, enemy Thresh |
| H | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 5-5 | 1764.497 | Enemy Kayn, agrim's Amumu |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. The boards are in `vod-fights/`: recording 6 in `blind_2026-12-24/`, 14 in `blind_2026-12-24b/`, 5 in `blind_2026-12-23d/`. Some cases are checks.

## Measure

For each unit, in seconds after the fight starts:

1. **What it does first**: the first frame its pose or place changes, and into what (a walk, a jump, a turn, a swing).
2. **If it moves**: the frame it stops.
3. **First attack**: the first frame of the swing, the frame the hit lands, and the enemy it hits. The hit is the frame of the target's flash, or else the first frame its Health bar drops or the weapon reaches it. Say which you used.
4. **Second attack**, the same way.
5. **Mana**: the first frame the unit's bar rises with each of these attacks, if it can be told apart from other rises.
6. **Anything in between**: a cast, a stun, a new target, a swing that is broken off.

Once for each fight: the first frame on which any unit on the board moves, and the first frame on which any unit starts a swing or draw, with their names.

## Precision

One frame at 60 fps for hits and Mana. For poses, give the frame and how many frames either way it could be. Where several units hit the same enemy at once and the hit can't be assigned, say so.
