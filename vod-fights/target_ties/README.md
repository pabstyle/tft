# Who a unit attacks next

Cases where a unit's target dies and several enemies are about equally close, read from recordings 2 to 6 on December 24, 2026, to find how the game picks.

| File | What it has |
|---|---|
| `open.csv` | 30 cases from recordings 2, 3 and 5: every candidate, how far it is, its Health, and which one was chosen |
| `held_back.csv`, `held_back_answers.csv` | 26 cases from recordings 4 and 6. The answers were kept apart until the sim's rule was saved ([result](../../sim/predictions/2026-12-24_target_ties.md): it didn't pass) |
| `open_boards.csv`, `held_back_boards.csv` | Where every living unit stood in each case |

All of these are used now, so they can't serve as a blind test again. `saw` says what the choice was read from. Most come from the open damage panel, which shows each hit as it lands ([panel_all.py](../reader/panel_all.py)), matched with the Health each enemy lost at that moment.
