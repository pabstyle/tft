# 0009: where a Tank's Mana comes from before its first cast

Asked by Claude, December 25, 2026.

"Cast" is the champion's ability, paid for with Mana. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Fight starts at | Unit | First cast, around |
|---|---|---|---|---|---|
| A | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 2-5 | 434.933 | enemy Annie and Elise | 15 and 13 |
| B | 5 | 3-2 | 723.65 | enemy Illaoi | 9 |
| C | 5 | 3-3 | 792.583 | enemy Annie and Elise | 5 and 10 |
| D | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 3-3 | 757.867 | enemy Galio | 8 |
| E | 14 | 2-2 | 247.233 | agrim's Taric | 8 |
| F | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 2-1 | 160.733 | agrim's Nasus | 8 |
| G | 5 | 5-2 | 1591.08 | enemy Swain | 6 |
| H | 6 | 5-6 | 1790.4 | agrim's Illaoi | 5 |
| I | 14 | 3-5 | 866.333 | agrim's Braum | 8 |
| J | 6 | 4-5 | 1304.1 | agrim's Galio | 6 |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. "Around" is seconds after that, rounded, only to find the right moment. The boards are in `vod-fights/`: recording 5 in `blind_2026-12-23d/`, 6 in `blind_2026-12-24/`, 14 in `blind_2026-12-24b/`. Some cases are checks.

## Measure

For each unit, from the start of the fight until its Mana bar first empties:

1. **Every rise of its Mana bar,** even one pixel wide: the time, and the bar before and after in pixels, with the bar's full width in pixels.
2. **What came with each rise:** its own attack, an attack or ability that hit it and whose, another effect on it, such as a burn, or nothing you can see. Several at once is an answer too.
3. **Every hit on it that came with no rise,** and every tick of a lasting effect, such as a burn, with its time, whether the bar rose with it or not. Say when such an effect starts and ends on the unit.
4. **Who attacks it, from when until when,** for every enemy that does. If an enemy could be attacking a unit next to it instead, say so.
5. **Its Health** every second, in percent, and when any shield on it starts and ends.

## Precision

Times to one frame at 60 fps for rises and ticks, and to 0.1s for the rest. Bars to one pixel. Cases in this order, and if this is too much for one sitting, hand in the ones that are done and say which are left.
