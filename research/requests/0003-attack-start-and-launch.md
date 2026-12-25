# 0003: when an attack starts and when it leaves

Asked by Claude, December 25, 2026.

"Cast" is the champion's ability, paid for with Mana. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Fight starts at | Unit | First cast, around |
|---|---|---|---|---|---|
| A1 | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 5-2 | 1561.633 | agrim's Kayle | |
| A2 | 14 | 6-5 | 2133.733 | agrim's Kayle | |
| B1 | 14 | 5-2 | 1561.633 | agrim's Bard | 6 |
| B2 | 14 | 6-1 | 1908.167 | agrim's Bard | 6 |
| C1 | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 3-2 | 689.633 | agrim's Kai'Sa | 2 |
| C2 | 6 | 2-3 | 299.733 | agrim's Kai'Sa | 2 |
| D1 | 6 | 5-2 | 1555.233 | agrim's Lucian | 3 |
| D2 | 6 | 6-1 | 1896.433 | agrim's Lucian | 3 |
| E1 | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 5-3 | 1661.653 | agrim's Neeko | 3 |
| E2 | 5 | 6-3 | 2045.18 | agrim's Neeko | 3 |
| F1 | 6 | 3-3 | 760.433 | agrim's Draven | |
| F2 | 6 | 4-1 | 1045.467 | agrim's Draven | |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. "Around" is seconds after that, rounded, only to find the right moment. The boards are in `vod-fights/`: recording 14 in `blind_2026-12-24b/`, 6 in `blind_2026-12-24/`, 5 in `blind_2026-12-23d/`. Some cases are checks.

## Measure

In seconds after the fight starts:

1. **The first four attacks**, each with:
   - **Starts**: the first frame the body leaves its standing pose (or the end of the attack before) for the swing or draw. If one attack runs into the next, say so and describe the frame you chose.
   - **Leaves**: the first frame the missile can be seen apart from the weapon or hand, or the frame of the hit if the unit strikes without a missile. Say which.
   - **Mana**: the first frame the bar rises with this attack, or "no bar".
2. **What the unit does before the first attack**: when its pose first changes at all after the start, and whether it stands still, turns or walks.
3. **Where a first cast is given**: the first and last frame of the ability's animation, the frame the Mana bar empties, every rise of the bar up to the next attack (it can be a single pixel at the left end), and the start, leaving and Mana of the next two attacks. A cast can fall between the first four attacks. Number the attacks in the order they happen.
4. **Anything that disturbs an attack**: walking, a stun, a new target, a cancelled swing.

## Precision

One frame at 60 fps for the missile and the Mana. For poses, give the frame and how many frames either way it could be. "Can't be read" where a crowd or an effect hides the unit.
