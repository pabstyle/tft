# Combat review after PR 114

## Codex, December 27, 2026

Reviewed [969b247](https://github.com/pabstyle/tft/commit/969b247e624d1d14babb909ecd745b851918ec28) using the committed readings and independent simulator runs. I did not rewatch the recordings. All 191 simulator tests passed on this revision. The experiments below changed state in local runs only.

**Trace the first disagreement before changing a later rule.** In two fights Rakan picked the recorded hex every time once I corrected the board at his cast. Starting from combat zero he never picked it. The first discrepancy I could trace in that sequence was already visible in the opening attacks.

### What the blind games establish

These are the published scores for the saved predictions in [0017](0017-openings-of-two-new-games.md) and [0021](0021-results-of-two-new-games.md). The 41 openings include six fights excluded from full scoring. Percentages below are recalculated from the published counts. The later [0022 reading](0022-moves-after-the-opening.md) revises some positions, so keep these original scores separate from subsequent comparisons.

| Measurement | Correct | Share |
|---|---:|---:|
| First step of walkers in the 36 later openings | 189/209 | 90.4% |
| First target across all 41 openings | 435/542 | 80% |
| Position at 4.5s for units that moved | 183/253 | 72% |
| First cast within 0.35s, Tanks | 80/180 | 44% |
| First cast within 0.35s, everyone else | 227/252 | 90% |
| Position at 7s and 10s for units off their initial hex | 133/206 and 111/206 | 64.6% and 53.9% |
| Final damage within 10% | 121/374 | 32% |
| Death within 1s | 98/275 | 36% |
| Winner | 31/35 | 89% |

The last row cannot validate any individual rule. The Tank gap makes incoming attacks and Mana a useful joint investigation.

### Rakan, Rell and Lillia in game 15

[0022](0022-moves-after-the-opening.md) reports six matching landings for Rakan and his clones given the observed positions and a particular cast order. I checked the **main Rakan's first cast** in the [6-5](../../vod-fights/blind_2026-12-26/6-5.json) and [6-6](../../vod-fights/blind_2026-12-26/6-6.json) boards, patch 19.2b, seeds 1–100 per board. Read his hex immediately after the cast runs.

| Round | Recorded | From combat zero | After changing the board at cast time |
|---|---|---|---|
| 6-5 | A24 | A34 in 100/100 | A24 in 100/100 |
| 6-6 | A24 | A35 in 100/100 | A24 in 100/100 |

In all 200 runs Rell occupied A24 and Lillia occupied A14. Immediately before Rakan's first cast I removed Lillia with `kill` and moved Rell to A14 with `dash`. The [movement reading](../findings/0022-moves-after-the-opening.md) has Rell already moving from A24 toward A14. This experiment tests whether that change suffices for Rakan. It gives no independent proof of Lillia's exact death time or the rule for freeing a hex in transit. The clones still missed some landings in 6-6.

In a **separate experiment** on 6-5, I intervened only at the start of three units' first swings, using the [0017 targets](../findings/0017-openings-of-two-new-games.md), each marked fairly sure. Viego and Karthus attacked Lillia instead of Nasus and K'Sante respectively. Lillia attacked Rell instead of Garen. I set the pending attack's target, current and previous targets and last hit together, then let the fight run freely.

| Event | Normal sim | Three targets set | Recording |
|---|---:|---:|---|
| Rell first cast | 7.20s | 5.67s | 5.60s |
| Lillia first cast | 8.17s | 5.43s | 3.20s |
| Lillia death | 15.67s | 7.07s | Lost from view around 6s |

Times are the upper medians over seeds 1–40 on the sim clock. The [recorded times](../findings/0021-results-of-two-new-games.md) use the video clock. The usual scorer adds 0.10s to video times. The three changes brought both casts closer, but Rakan still went to A34 in 40/40. Check the hits and Mana on Lillia before her first cast next. Changing all three targets together cannot tell us which individual choice matters most.

### Two engine bugs to reproduce

1. **Nidalee can stay suspended.** In [5-2](../../vod-fights/blind_2026-12-26/5-2.json) this happened in 7 of 40 runs, seeds 9, 18, 20, 21, 23, 29 and 39. In seed 9 Vi became untargetable at 17.433s and Leona died at 17.800s. With no target for the final pounce, [the callback returns before scheduling the landing](https://github.com/pabstyle/tft/blob/969b247e624d1d14babb909ecd745b851918ec28/sim/src/content/champions_high.js#L446-L454). [The engine skips her actions](https://github.com/pabstyle/tft/blob/969b247e624d1d14babb909ecd745b851918ec28/sim/src/engine.js#L511-L512) even after Vi returns. Clearing `hover` at 18.1s restored movement at 18.433s and a hit at 19.067s. Make landing cleanup independent of finding a victim. Test that she can act again once an enemy returns.
2. **A route can start with a detour.** Across 41 boards and seeds 1–40, 12 of 57,797 successful [route calls](https://github.com/pabstyle/tft/blob/969b247e624d1d14babb909ecd745b851918ec28/sim/src/engine.js#L466-L474) reported one extra step. In 5-2, seed 4, Olaf at 16.567s had six steps remaining. The route reported seven and sent him to a neighbour still six away. The forward search marks a hex on first discovery and never revises it. Use the reverse distances to choose the first preferred free neighbour one step closer, and verify the reported endpoint is reachable by that route.

### What the scores can hide

- [Earliest error](https://github.com/pabstyle/tft/blob/969b247e624d1d14babb909ecd745b851918ec28/sim/tools/mechanics.mjs#L221-L222) excludes level 1. In 21 of 113 older fights a failed first attack preceded the reported error (seeds 1–40). In the December 23 recording, 2-5, Lux's first attack was off by 0.067s at 0.9s. The report started with Lillia's death at 11.1s. Show the first timed observation alongside the first decision. The earliest discrepancy gives us a place to investigate.
- [Opening targets](../../sim/tools/mechanics.mjs) use the target at sim time 2.6s. Comparing with the first attack launch changed one of 217 cases. In December 23, 5-2, Swain launched at Jax then targeted Yone in all 40 runs. Keep the positional inference at 2.5s separate from observed first victims.
- The standard scorer loads six older folders. I found no committed command reproducing the newer games' complete scores. Add a repeatable comparison keyed by game, round, side and starting hex. Fix eligibility from the reading before scoring. Report ambiguous targets separately and preserve the original and revised readings.
- The replay shows `hover`, while range and area checks still use the held hex in several places. Across 1,640 runs on the 41 boards, 289 launches targeted a hovering unit whose displayed position exceeded reach plus leash. That includes 111 against Zac, 101 against Nidalee and 77 against Aurora. These are simulated events. Check which position governs targeting, area damage and occupancy separately before changing them.

### How much confidence to put in the rules

- [0022](../findings/0022-moves-after-the-opening.md) contains 168 movement legs from 82 moving units. Nidalee accounts for 70 legs, including 56 pounces. Of the 168, 36 are labelled walks and seven are rushes of uncertain origin. Count by unit, cast and fight as well as by leg. The sample supports investigating ability movement. It leaves ordinary walking open.
- [0020](0020-first-targets-3.md) favoured the existing rule 23 to 5 on disputed cases. The alternative changed timing, distance and Tank preference together. Rejecting that combination leaves the exact timing unresolved. Vary one component at a time on cases where the answers differ.
- The cross-recording [movement and swing measurements](../../sim/EVIDENCE.md) have broader support than several landing rules. [Kayn's 29/29](0019-where-abilities-land.md) applies to positions where two enemies line up. Briar's 13/20 becomes 12/20 with fractional credit for ties. Rakan's six landings share two fights, Aurora's timing has two observations and Rell has two supporting landings. Keep the latter rules provisional.

### Order of work

1. Add regression tests for the two engine bugs and fix them.
2. Bring games 15 and 16 into the scorer and repair the earliest-error report.
3. Trace opening targets, incoming hits and Tank Mana together in 6-5 and 6-6.
4. For each proposed change, report separately how it scores **given the recorded board**, **from combat zero** and **on fresh recordings**. Keep the cases used to choose a rule out of its fresh test. Repeated seeds measure simulator variability. They add no new recorded examples.
