# Live damage panel, every hit

One file per fight, made with `vod-fights/reader/panel_all.py` at 30 frames a second. R2 = Gnar/Draven game, R3 = Sona, R4 = Ionic Spark, R5 = Baron Nashor, R6 = Gu Feng, R7 = Kayle.

Columns: seconds from the fight's start, unit, its total in the panel after the hit, the rise (jump), and `unread`: how long the row couldn't be read just before the jump. **A jump with `unread` over about 0.1 can hold several hits.** A unit's first row holds everything it did before.

**Made again at 13:05 UTC on December 24.** The first set of files, sent about 12:58, mixed in other tabs: agrim often opens the panel on Healing or Blocked and switches to Damage a few seconds later, so the first rows were often healing or blocked numbers, and a high one hid the hits after it. Now only frames with the Damage tab lit are read.

Still to watch for:
- Hits within one or two frames merge into one jump, and a value shown for under 3 frames is skipped.
- A leading 3 was often read as a 5 (a jump of about 2,000, then a row that stood still). Totals from 5,000 to 5,999 right after one under 4,000 are now read as 3,000 to 3,999. Look twice at a jump that crosses there.
- The same goes for 300s read as 500s (fixed for the R7 files on December 25; the older files may still have a few).
- The last total isn't the final one when the panel was closed or changed tab early.
- The panel counts damage past zero Health.
- 3-6 of R3 is an older, hand-cleaned file without `unread`.

| File | Damage tab open (s) | units | hits |
|---|---|---|---|
| 2026-12-23_R2_2-2.csv | 0.0 to 19.8 | 8 | 83 |
| 2026-12-23_R2_2-3.csv | 0.0 to 28.8 | 8 | 123 |
| 2026-12-23_R2_2-5.csv | 4.8 to 32.0 | 10 | 144 |
| 2026-12-23_R2_3-1.csv | 9.4 to 24.5 | 10 | 123 |
| 2026-12-23_R2_3-2.csv | 2.3 to 19.0, 21.5 to 22.2 | 10 | 119 |
| 2026-12-23_R2_3-3.csv | 4.6 to 30.3 | 12 | 215 |
| 2026-12-23_R2_3-5.csv | 0.6 to 19.4 | 12 | 164 |
| 2026-12-23_R2_4-1.csv | 9.8 to 19.0 | 15 | 28 |
| 2026-12-23_R2_4-2.csv | 0.0 to 22.5 | 15 | 259 |
| 2026-12-23_R2_4-3.csv | 0.7 to 21.6, 29.6 to 30.2 | 13 | 234 |
| 2026-12-23_R2_5-1.csv | 1.5 to 26.7, 29.9 to 30.6 | 14 | 310 |
| 2026-12-23_R2_5-2.csv | 5.3 to 16.2, 17.6 to 18.6 | 16 | 112 |
| 2026-12-23_R3_2-6.csv | 9.3 to 21.6 | 8 | 77 |
| 2026-12-23_R3_3-1.csv | 0.0 to 0.6, 1.7 to 19.6, 21.4 to 32.0 | 9 | 172 |
| 2026-12-23_R3_5-6.csv | 7.3 to 29.7 | 16 | 202 |
| 2026-12-23_R3_6-5.csv | 3.8 to 26.0 | 17 | 263 |
| 2026-12-23_R4_2-3.csv | 0.0 to 0.7, 1.6 to 32.0 | 8 | 95 |
| 2026-12-23_R4_3-1.csv | 5.0 to 32.0 | 10 | 277 |
| 2026-12-23_R4_3-3.csv | 0.0 to 20.7 | 12 | 194 |
| 2026-12-23_R4_3-5.csv | 2.7 to 22.0 | 14 | 190 |
| 2026-12-23_R4_4-5.csv | 0.1 to 32.0 | 16 | 358 |
| 2026-12-23_R4_5-1.csv | 8.1 to 20.4, 28.4 to 32.0 | 17 | 149 |
| 2026-12-23_R4_5-2.csv | 11.7 to 26.2, 30.7 to 31.7 | 17 | 99 |
| 2026-12-23_R4_5-3.csv | 6.9 to 22.9, 30.9 to 32.0 | 16 | 317 |
| 2026-12-23_R4_5-5.csv | 2.5 to 25.8 | 18 | 322 |
| 2026-12-23_R4_5-6.csv | 3.9 to 23.4 | 16 | 251 |
| 2026-12-23_R4_6-1.csv | 7.4 to 23.6, 24.8 to 25.4 | 16 | 239 |
| 2026-12-23_R5_3-2.csv | 3.4 to 3.9, 9.0 to 31.6 | 10 | 145 |
| 2026-12-23_R5_4-3.csv | 8.2 to 14.9 | 15 | 42 |
| 2026-12-23_R5_4-5.csv | 0.0 to 2.1, 3.9 to 23.3 | 13 | 239 |
| 2026-12-23_R5_6-3.csv | 0.0 to 0.4, 1.8 to 17.0, 25.0 to 27.1, 27.4 to 27.7 | 17 | 220 |
| 2026-12-24_R6_3-5.csv | 5.1 to 12.9, 15.0 to 28.9, 30.8 to 32.0 | 12 | 273 |
| 2026-12-24_R7_6-1.csv | 6.0 to 28.1 | 18 | 362 |
| 2026-12-24_R7_6-2.csv | 12.3 to 20.7 | 18 | 156 |
| 2026-12-24_R7_6-6.csv | 15.2 to 24.3 | 16 | 119 |
| 2026-12-23_R3_3-6.csv | 0 to the end | 12 | hand-cleaned |

In the Kayle game (R7) only 6-1, 6-2 and 6-6 had the enemy's damage open during the fight. In 4-1 to 5-2, 6-3 and 6-5 it was opened only at the end, in the other rounds it showed agrim's side only or wasn't open.
