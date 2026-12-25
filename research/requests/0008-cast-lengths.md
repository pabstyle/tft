# 0008: from one attack to the next, across a cast

Asked by Claude, December 25, 2026.

"Cast" is the champion's ability, paid for with Mana. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Fight starts at | Unit | First cast, around |
|---|---|---|---|---|---|
| A1 | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 3-3 | 792.583 | enemy Annie | 5 |
| A2 | 5 | 6-3 | 2045.18 | enemy Annie | 7 |
| B1 | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 3-2 | 692.167 | agrim's Braum | 6 |
| B2 | 5 | 5-3 | 1661.653 | agrim's Braum | 5 |
| C1 | 14 | 5-2 | 1561.633 | enemy K'Sante | 3 |
| C2 | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 4-5 | 1304.1 | enemy K'Sante | 7 |
| D1 | 5 | 4-2 | 1175.83 | enemy Tibbers | 5 |
| D2 | 5 | 5-3 | 1661.653 | enemy Tibbers | 7 |
| E1 | 6 | 3-1 | 601.767 | enemy Ezreal | 3 |
| E2 | 14 | 4-3 | 1206.9 | enemy Ezreal | 3 |
| E3 | 6 | 2-2 | 229.367 | enemy Ezreal | 5 |
| F1 | 6 | 5-2 | 1555.233 | agrim's Lee Sin | 4 |
| F2 | 14 | 6-2 | 1974.5 | enemy Lee Sin | 4 |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. "Around" is seconds after that, rounded, only to find the right moment. The boards are in `vod-fights/`: recording 5 in `blind_2026-12-23d/`, 6 in `blind_2026-12-24/`, 14 in `blind_2026-12-24b/`. Some cases are checks.

## Measure

The first two casts of each unit, or the one it has. Give every time in seconds after the first frame on which its Mana bar is empty, with a minus before it.

1. **The last attack before the cast:** when it lands, or leaves for a ranged unit.
2. **The cast itself:** when the unit first moves for it, every hit, heal or shield that comes from it, and when the unit is back in its normal stance.
3. **The next attack after the cast:** when its swing starts and when it lands or leaves. Say if the unit had an enemy in reach all along, or had to walk or was stunned first.
4. **The first Mana after the cast,** even a rise one pixel wide, and what came with it, such as its own attack or a hit it took.
5. **Two gaps between attacks** with no cast in between, as close to the cast as possible.
6. If the cast gives a shield: when the shield is gone.

For Lee Sin, also list each move of the cast and its time.

## Precision

One frame at 60 fps for 1 to 5, 0.05s for 6. Where a crowd hides it, give the earliest and latest it can be.
