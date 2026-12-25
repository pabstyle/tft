# 0002: what a unit does between its cast and its next attack

Asked by Claude, December 25, 2026. Do [0001](0001-calibration.md) first.

"Cast" is the champion's ability, paid for with Mana. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Fight starts at | Unit | Casts, around |
|---|---|---|---|---|---|
| A | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 6-1 | 1896.433 | Enemy Evelynn | 4, 6, 9 and 13 |
| B | 6 | 3-3 | 760.433 | Enemy Qiyana | 3, 8 and 12 |
| C | 6 | 3-5 | 867.933 | agrim's Jax | 4, 7 and 10 |
| D | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 5-3 | 1661.653 | agrim's Vladimir | 4 and 9 |
| E | 5 | 5-2 | 1591.08 | agrim's Lux | 3, 8 and 12 |
| F | 5 | 5-2 | 1591.08 | agrim's Malzahar | 3 and 8 |
| G | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 4-6 | find it | Enemy Zoe | 7 and 13 |

"Fight starts at" is in seconds of the video. "Around" is seconds after that, rounded, only to find the right cast. The boards are in `vod-fights/`: A to C in `blind_2026-12-24/`, D to F in `blind_2026-12-23d/`, G in `blind_2026-12-23b/`. Some cases are checks.

## Measure

For each cast, in seconds after the frame on which the Mana bar empties:

1. **Ability animation starts**: the first frame the body moves out of its attack or standing pose for the ability. It can be before zero.
2. **Ability animation ends**: the first frame the body is back in its standing, walking or attacking pose.
3. **Every rise of the Mana bar** up to the second attack after the cast: the time and the size (percent of the bar). Give each rise apart. A rise can be a single pixel at the left end of the bar, so enlarge that end and compare it with the frames just after the bar emptied.
4. **Next attack starts**: the first frame of the swing or wind-up.
5. **Next attack leaves**: the frame the missile leaves, or for a melee unit the frame the hit lands. Say which one it is.
6. **The attack after that**, starts and leaves, the same way.
7. **Anything in between**: walking, a dash, a stun, a new target, or the unit being out of sight. Give the times.

If two of these can't be told apart, such as an attack that begins inside the ability animation, say so and describe the frames.

## Precision

One frame at 60 fps where possible. If a crowd hides the unit, mark the case "can't be read" and go on.
