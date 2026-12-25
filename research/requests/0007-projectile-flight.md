# 0007: how fast attacks and abilities fly

Asked by Claude, December 25, 2026.

"Cast" is the champion's ability, paid for with Mana. "Attack" is the basic attack.

## Where

| Case | Recording | Round | Fight starts at | Unit | First cast, around |
|---|---|---|---|---|---|
| A1 | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 3-1 | 601.767 | agrim's Kai'Sa | 2 |
| A2 | 6 | 2-2 | 229.367 | enemy Lucian | 3 |
| A3 | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 4-2 | 1175.83 | enemy Jinx | 5 |
| A4 | 5 | 3-1 | 634.1 | agrim's Neeko | 4 |
| A5 | 5 | 3-2 | 723.65 | agrim's Malzahar | 3 |
| A6 | 5 | 3-2 | 723.65 | agrim's Lux | 3 |
| A7 | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 5-3 | 1629.167 | agrim's Kayle | 4 |
| A8 | 14 | 4-2 | 1138.6 | agrim's Mel | 3 |
| A9 | 5 | 4-5 | 1342.947 | agrim's Alune | 2 |
| A10 | 6 | 2-1 | 160.733 | agrim's Ziggs | 4 |
| A11 | 14 | 2-5 | 416.867 | enemy Senna | 2 |
| A12 | 6 | 2-2 | 229.367 | enemy Ezreal | 5 |
| A13 | 6 | 3-1 | 601.767 | agrim's Draven | 9 |
| B1 | 6 | 3-2 | 689.633 | enemy Seraphine | 7 |
| B2 | 5 | 3-2 | 723.65 | enemy Syndra | 3 |
| B3 | 14 | 2-3 | 314.133 | agrim's Samira | 7 |
| B4 | 14 | 5-3 | 1629.167 | enemy Miss Fortune | 7 |
| B5 | 5 | 3-6 | 980.967 | enemy Varus | 5 |
| B6 | 14 | 4-3 | 1206.9 | agrim's Bard | 6 |
| B7 | 14 | 2-6 | 482.233 | agrim's Gnar |  |
| B8 | 5 | 3-3 | 792.583 | enemy Yunara | 3 |
| B9 | 6 | 4-5 | 1304.1 | agrim's Xayah | 5 |
| B10 | 6 | 4-5 | 1304.1 | agrim's Yuumi | 3 |
| B11 | 14 | 6-1 | 1908.167 | enemy Jhin |  |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. "Around" is seconds after that, rounded, only to find the right moment. The boards are in `vod-fights/`: recording 5 in `blind_2026-12-23d/`, 6 in `blind_2026-12-24/`, 14 in `blind_2026-12-24b/`. Some cases are checks.

## Measure

For each unit, **three attacks** at targets 2 hexes or more away, and its **first cast** if something flies from it to an enemy. Choose shots whose target stands still, at different distances if there are any. For each shot:

1. **Leaves:** the first frame the projectile is seen apart from the champion.
2. **Lands:** the first frame of its hit, by its impact effect, the target's Health or a damage number. Say which.
3. **Distance:** from the shooter's feet to the target's, in hexes, middle to middle.
4. **In flight:** where it is in two or more frames between those, as far apart as possible, so that the speed can be worked out without its start and end. Say if it changes speed, flies in an arc, or doesn't fly straight at the target.

If a cast sends several projectiles, time the first and the last, say how many there are and at whom they go. If nothing visible flies, say so.

## Precision

One frame at 60 fps, and 0.1 hexes. The A cases come first. The B cases are a second sitting if this is too much for one.
