# Who is behind at the start of a fight

Read December 25, 2026 from the third to seventh recordings, frame by frame at 60 fps. Each unit's bar was followed with OpenCV template matching to a fraction of a pixel, and a straight line through its first 12 frames of walking gives the moment its walk began. Zero is the usual moment in that fight. `behind.csv` lists every unit 1.5 frames or more behind it.

- All units in a fight are drawn moving from the same frame, give or take one. The usual unit skips about 4 frames of walking in that frame. A unit that is behind skips less or nothing, so it stays 2 to 5 frames (0.03 to 0.09s) behind.
- 85 fights had enough readable units. 445 bars were measured, and 334 of them sit within half a frame of the usual moment.
- `first_step` compares the hex the unit took with the shortest ways to its target on the starting board: "planned hex" is on one of them.
- The two units not in the table were behind too but couldn't be matched to a name (3-3 and 3-5 of the third recording). In 3-6 of the third recording five of nine units are behind, so there the usual moment was set by hand.
- Bars that were covered or lost aren't measured, and a unit that isn't in the table may be one of them.

## Why units start late

agrim asked for the cause on December 25, 2026. `starts.csv` has all 383 units that could be matched to a name in 78 fights, with how far behind each was. `why` compares the starting board with the board once everyone else had taken their first step. A step is "best" if it lies on a shortest way to a closest enemy. The idea came from the third to fifth recordings, and the sixth and seventh were set aside to check it. Late means 1.5 frames or more behind.

| The step a unit had planned | Late, third to fifth | Late, sixth and seventh |
|---|---|---|
| is still best | 8 of 183 | 0 of 104 |
| is free but no longer best | 8 of 20 | 1 of 10 |
| was taken by another unit | 10 of 28 | 8 of 12 |
| was a hex a teammate still stood on | 16 of 17 | 7 of 8 |

- So units start late when they have to plan their first step again. 50 of the 59 late units are in the last three rows. One more was already in range of an enemy.
- Where several steps were equally good, only some units had picked the one that went bad, and that pick can't be seen. That explains part of why the middle rows are far from 100%.
- It isn't the whole answer. "Free but no longer best" is Zac's case in 3-6, and there the games set aside show no clear effect (1 of 10). Of the 7 units with a single best step that went bad while it stayed free, only Zac and the Idol (twice) were late, and the Idol took its planned step anyway.
- The first count had one late unit in the games set aside whose step was still best: agrim's Smeech in 7-1 of the Kayle game. agrim asked which one it was, and it turned out that Locke had dashed onto his hex (1.5). Locke's start hex was filled in rather than seen, so he had been left out. 35 such units are counted now.
- Nothing explains the 8 late units whose step was still best. Champion, items, row, column, walking speed, place in the unit list and number of units don't explain lateness either. The Idol was about 2 frames late three times.
- agrim asked how it can be known which of two equal ways a unit had planned when both begin with the same step (the enemy Kayn in 2-3 of the fourth recording: 1.6, then 1.5 or 2.5, to Elise). It can't: only the first step is compared. So losing the rest of the way was checked on its own, for the 287 units whose step was still best. All shortest ways taken: 4 of 64 late. Some taken: 3 of 54. None taken: 1 of 60. Only one step to go: 0 of 109. It fits 7 of the 8 (Kayn too, because Elise and Annie stepped onto both hexes his ways ended on), but 111 other units lost part or all of their ways and set off on time, 43 of them in the two games set aside, where none was late. So it isn't enough.
- agrim's follow-up: does it matter whether the way is blocked at once or later? Of the 64 units that lost every shortest way, 1 of 41 was late when the second hex was taken and 3 of 23 when it was a later one. That leans towards "later", but four late units are too few to tell, and none of the 5 in the games set aside was late (Kayn in 2-3 of the seventh recording lost only his last hex, like the late Kayn, and was on time).
- In the sim, a unit that checks its step again when its row sets off doesn't help. Replanning at once gives 1,292 of 1,403 first steps right, and a tick later 1,291, against 1,296 without. In the Tocker's rounds it is 326 and 330 of 387 against 337. Winners are 92 of 99 against 91, and 3-6 stays wrong (0% for agrim). Not added.
- What would settle it: the same Tocker's round twice, with one unit that has a single shortest way. In one run a teammate takes a hex further along that way, in the other it stands elsewhere.
