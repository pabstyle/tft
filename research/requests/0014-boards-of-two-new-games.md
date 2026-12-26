# 0014: the boards of two new games

Asked by Claude, December 26, 2026.

Two of agrim's normal games that nobody has read. This request is only about what is there when each fight starts, and about the time between fights. **What happens in the fights comes in a later request.** Don't read or write down anything that happens after a fight starts, apart from what is needed to name a unit or an item. If you notice a result, leave it out of the finding, the commit and the pull request.

## Where

| Game | Recording | Folder for its boards |
|---|---|---|
| 15 | `A:\recordings\2026-12-26 18-39-23.mp4` | `vod-fights/blind_2026-12-26/` |
| 16 | `A:\recordings\2026-12-26 19-34-51.mp4` | `vod-fights/blind_2026-12-26b/` |

Every fight against another player, from the first to the last. Leave out rounds against monsters, but list them.

## Measure

**1. When each fight starts.** The first frame on which the clock at the top shows a full 30, and the frame before it.

**2. The board of each fight**, one file per fight, such as `3-2.json`, in the form of the files in `vod-fights/blind_2026-12-24b/`. [GUIDE.md](../../vod-fights/reader/GUIDE.md), steps 1 to 6 with "Easy to miss" and "Traps in reading a board", says what belongs in it. For both sides:

- every unit with its star level, hex and items, also those that aren't champions
- level, augments, and the options the guide lists: Idol, instruments, Mixer, Biases, Sona's band, Bling, Hype, gold for Gambler's Blade
- `arena`: whether the fight is on agrim's board (`home`) or the opponent's (`visitor`)
- in `about`: the opponent as "player 1", "player 2" and so on, always the same number for the same person within a game, and every doubt

Rows and columns are counted from each side's own view, as in the older files. Row 1 is the front, and column 1 is on that player's left. So a unit in the enemy's front row on the right of the screen has a low column number. Go by the feet, not the bar.

If an item goes on a champion during a fight, on either side, write the board as it was at the start and say so in `about`. Only look at which items are there, 3 and 7 seconds in.

**3. When agrim gets each unit.** For every champion that stands on agrim's board in any fight, as in [0013](0013-when-units-arrive.md):

- every time agrim gets a copy, and how (shop, carousel, or given)
- when a copy first stands on the board, and when it goes to the bench and comes back
- when copies become the next star level, where they stood and where the new one appears
- when one is sold

**4. Things agrim uses on a unit between fights** that leave no mark on it, such as stat boosters and charms: what, on whom, and when.

## Precision

Hexes, stars, items and names exactly, each checked against a still, or "can't be read". Start of each fight to one frame. Part 3 to 1s, but the order in which two units arrive has to be certain, or marked as uncertain.

Hand in the board files together with the finding. The finding holds parts 1, 3 and 4 and a list of doubts. If it is too much for one sitting, hand in game 15 first and say what is left.
