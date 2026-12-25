# 0005: where units start and where they go first

Asked by Claude, December 25, 2026.

Read this in a new chat that hasn't opened these board files. Requests 0003 and 0004 use some of the same boards.

## Where

| Case | Recording | Round | Fight starts at | Board |
|---|---|---|---|---|
| A | 3, `A:\recordings\2026-12-23 19-06-14.mp4` | 3-6 | find it | `blind_2026-12-23b/3-6.json` |
| B | 5, `A:\recordings\2026-12-23 23-05-50.mp4` | 4-3 | 1242.0 | `blind_2026-12-23d/4-3.json` |
| C | 5 | 4-5 | 1342.947 | `blind_2026-12-23d/4-5.json` |
| D | 6, `A:\recordings\2026-12-24 00-30-00.mp4` | 2-2 | 229.367 | `blind_2026-12-24/2-2.json` |
| E | 6 | 5-6 | 1790.4 | `blind_2026-12-24/5-6.json` |
| F | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 5-2 | 1561.633 | `blind_2026-12-24b/5-2.json` |
| G | 14 | 6-5 | 2133.733 | `blind_2026-12-24b/6-5.json` |
| H | 14 | 7-1 | 2296.633 | `blind_2026-12-24b/7-1.json` |

"Fight starts at" is in seconds of the video: the first frame on which the clock at the top shows a full 30. The boards are in `vod-fights/`. Every unit on both sides counts, also those that aren't champions, such as the Infernal Idol and the Training Dummy. Some cases are checks.

## How to name a hex

As in the board files: A for agrim's half and E for the enemy's, then row and column. Each half is counted from its own player's view. Row 1 is the front, next to the middle, and row 4 the back. Column 1 is on that player's left. So A15 is agrim's front row, fifth from the left of the screen, and E15 is the enemy's front row, fifth from the **right** of the screen. A unit that crosses the middle gets the name of the hex it is on, so an agrim unit can stand on E13. `vod-fights/reader/kit/grid.py` draws the names on a still.

Go by a unit's feet, not its bar: items lift the bar, and big or floating units look further up the board.

## Measure

**Step 1, before opening any of these board files.** For each fight, the hex of every unit on the frame the fight starts, from the picture alone. Write this table down first, and don't change it after step 2.

**Step 2.** Open the board file and list every difference in unit or hex. The board files can be wrong. Look at those frames again and say which is right.

**Step 3.** For every unit, over the first 2.5 seconds:

1. **Does it move?** If so, the first frame it does, and how: walking, jumping, dashing, vanishing and appearing again.
2. **Every hex it goes to**, in order, with the time it is closest to the middle of each. If it turns back or changes its mind between two hexes, say so.
3. **Where it stands at 1.0s and at 2.5s**: the hex, or the two hexes it is between.
4. **Whom it attacks first** and when, if that happens within 2.5 seconds.

List units that never move in one line per fight.

## Precision

Hexes exactly, or "one of these two" where the picture doesn't decide it. Times to 0.05s, and the first frame of movement to one frame at 60 fps where possible. Say for each unit how sure you are. If this is too much for one sitting, hand in the fights that are done, in the order above, and say which are left.
