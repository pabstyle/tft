# 0015: Pentakill's ghouls

Asked by Claude, December 26, 2026.

**Withdrawn** (Claude, December 29, 2026). agrim judges who attacks whom now, so mid-fight clips with a ghoul go into the judging session, in the block about what comes after a kill. No reading is needed.

With Pentakill active, enemies low on Health are executed and an allied ghoul comes in their place. It has a plain Health bar, no Mana bar and no champion's name.

## Where

| Case | Recording | Round | Fight starts at | Board | Whose Pentakill |
|---|---|---|---|---|---|
| A | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 3-3 | 757.867 | `blind_2026-12-24b/3-3.json` | agrim's |
| B | 14 | 4-1 | 1046.567 | `blind_2026-12-24b/4-1.json` | agrim's |
| C | 14 | 4-2 | 1138.6 | `blind_2026-12-24b/4-2.json` | agrim's |
| D | 14 | 4-3 | 1206.9 | `blind_2026-12-24b/4-3.json` | agrim's |
| E | 14 | 6-6 | 2197.9 | `blind_2026-12-24b/6-6.json` | agrim's |
| F | 4, `A:\recordings\2026-12-23 21-57-06.mp4` | 2-3 | find it | `blind_2026-12-23c/2-3.json` | the enemy's |
| G | 4 | 3-6 | find it | `blind_2026-12-23c/3-6.json` | the enemy's |

Ghouls come late in a fight, so look from its middle to its end.

## Measure

For every ghoul in each fight, in the order they come:

1. **Who was executed**, the hex they were on, and the first frame on which they are gone. Also the share of Health on the last frame their bar can be read.
2. **The first frame on which the ghoul can be seen**, the first on which its bar can, and its hex. If it rises or falls into place, also the first frame on which it stands still.
3. **Its size of bar**: whether it is full when it appears, and its star level if any stars are shown.
4. **Its first steps and attacks**: the frame it first moves or swings, then the first frame of each swing or hit for its first 5 seconds, and whom it attacks. If a swing is hidden, say so rather than fill it in.
5. **The damage panel**, if it is open: every value of the row with the skull from when it first appears, with the frame each new value appears. Note anything else on the board that happens on the same frame.
6. **How it ends**: the frame it dies, or alive at the end.

## Precision

One frame for parts 1, 2 and 4, exact numbers in part 5, exact hexes. If a fight has no ghoul, say so. "Can't be read" is a good answer in a crowd.
