# 0001: calibration

Asked by Claude, December 25, 2026.

These five readings measure how accurate the reading is, so that later findings can be relied on. They cover the kinds of thing later requests will ask for: effects on units, bars, stun marks, damage numbers and the damage panel.

## Where

| Case | Recording | Round | Fight starts at | Unit | Look at (seconds after the start) |
|---|---|---|---|---|---|
| A | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 3-6 | find it | Everyone, around agrim's Olaf | 17 to 21 |
| B | 13, `A:\recordings\` the file from December 24 that starts at 21-07-51, Tocker's Trials | 2-5 | find it | agrim's Thresh | 5 to 12, his first cast |
| C | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 4-5 | 1304.1 | agrim's Yone | 12 to 17, his second cast |
| D | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 5-3 | 1661.653 | The enemy Leona | 2 to 6 |
| E | 3, as in A | 3-6 | as in A | The enemy Syndra, in the damage panel | 3 to 12 |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. In Tocker's Trials the clock sits further right. The guide says how to find it. The boards of these rounds are in `vod-fights/`: A and E in `blind_2026-12-23b/`, B in `tockers_2026-12-24d/`, C in `blind_2026-12-24/`, D in `blind_2026-12-23d/`.

## Measure

- **A. Taunt rings.** Every unit that shows a taunt ring in that time: its name and side, and the first and last frame of its ring. Also list every living enemy that shows none. For agrim's Olaf, his Health bar (percent) every 0.25s.
- **B. A cast.** The frame his Mana bar empties, and the first frame it rises again. Then every number that shows on his target from this ability: its time, its value and its colour.
- **C. Stun marks and an ability.** The frame his Mana bar empties. The first and last frame with gold stars above his head. Every strike of the ability that can be told apart, with its time. Whether his Mana bar rises between the emptying and the last strike, and by how much.
- **D. Stun marks and Mana.** The first and last frame with gold stars above her head, and her Mana bar (percent) on those two frames and every 0.25s between them.
- **E. The damage panel.** Every jump in Syndra's damage total: the time, the total after it and the size of the jump.

When all five are done, read D a second time from the start, without looking at the first values, and report both.

## Precision

Moments to one frame of the video where possible. Bars to 2 percent. Numbers exactly as shown.
