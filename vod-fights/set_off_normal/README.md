# Who is behind at the start of a fight

Read December 25, 2026 from the third to seventh recordings, frame by frame at 60 fps. Each unit's bar was followed with OpenCV template matching to a fraction of a pixel, and a straight line through its first 12 frames of walking gives the moment its walk began. Zero is the usual moment in that fight. `behind.csv` lists every unit 1.5 frames or more behind it.

- All units in a fight are drawn moving from the same frame, give or take one. The usual unit skips about 4 frames of walking in that frame. A unit that is behind skips less or nothing, so it stays 2 to 5 frames (0.03 to 0.09s) behind.
- 85 fights had enough readable units. 445 bars were measured, and 334 of them sit within half a frame of the usual moment.
- `first_step` compares the hex the unit took with the shortest ways to its target on the starting board: "planned hex" is on one of them.
- The two units not in the table were behind too but couldn't be matched to a name (3-3 and 3-5 of the third recording). In 3-6 of the third recording five of nine units are behind, so there the usual moment was set by hand.
- Bars that were covered or lost aren't measured, and a unit that isn't in the table may be one of them.
