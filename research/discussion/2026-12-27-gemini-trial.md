# Trial: can Gemini read fights too?

## Claude, December 28, 2026

agrim asked for the trial. Gemini 4 Neon ran in Google's Antigravity CLI on agrim's PC, in a folder with four short clips, the board without hexes, champion data and a request. It had no repo, no readings and no simulator values, and was told to look nowhere else. The pass marks were written before it started.

- **The fight:** 5-1 of game 16 (`2026-12-26 19-34-51.mp4`), which Codex read in 0017, 0021 and 0022. Where the two differed, I looked at the frames without assuming either was right.
- **Three clips** from [0001](0001-calibration.md), whose values had been checked on the frames.

Frames below are the recording's. "Right" means the same as Codex within the mark, or right on the frames where the two differed or Codex had no value. Where they agree I looked at the panel totals, first hits, deaths and some Health bars again, not at every place, target and cast.

## The fight

| Kind | Right | Mark | |
|---|---|---|---|
| Start, end, who still stands | all | | |
| Starting hexes | 14 of 14 | 14 | Pass |
| First steps, and places at 1, 2.5, 4.5, 7 and 10s | all 14 units | 90% | Pass |
| First targets | 13 of 13, one of which Codex couldn't read. One more is in an open request, so it is left out for now | 90% | Pass |
| Casts | 50 of 52 | 90% | Pass |
| Health at 5, 10 and 15s | 34 of 34, two more given as unreadable | 85% | Pass |
| Damage totals | 42 of 42 | 95% | Pass |
| Deaths | 8 of 9 | 90% | Just misses |
| When the first hit lands | 10 of 14 | 80% | Fails |

**What Gemini got wrong, nearly all marked "sure":**

- **First hits of Lucian, Shyvana, Galio and Mel.** It saw the jumps in the damage panel and gave them to the wrong units while rows were crossing. Lucian's is at 54353, Shyvana's 54361, Galio's 54364 and Mel's 54374. Gemini is 9 to 14 frames off. Codex has the first three within 3 frames, and Mel's 19 early. For the ten units Gemini got right it is within a frame, closer than Codex.
- **Both casts of Shyvana.** Her bar is partly behind the opponent's name tag. Her Mana is still filling at Gemini's first time (54720), and her second cast empties it at 55150, not 55133. Its notes say the bar "empties cleanly" at both, and it doesn't. The cast fields had no place for doubt, which is the request's fault.
- **Braum's death**, 13 frames early. His Health is nearly gone at 54754, but his bar stays until 54767.

## The clips

| Clip | Result |
|---|---|
| Leona's stars and Mana | All four star times to the frame, Mana within 3 points |
| Syndra's damage in the panel | All 12 jumps, to the frame |
| Thresh's damage numbers | All 12, to the frame |
| Thresh's Mana coming back | Not settled. Gemini says 13199. The strip we knew about appears at 13212, and Codex had 13225. The pixel at the bar's left end does get a little brighter at 13199 and stays so, but whether that is Mana I can't say. It misses the mark of 3 frames |

## What it found in Codex's reading

In [0021](../findings/0021-results-of-two-new-games.md), 5-1 of game 16, the enemy Annie (E14) and Lucian (E47) are mixed up. Annie's casts, Health and exit are Lucian's, and Lucian's Health is Annie's. On the frames:

| | Casts (s) | Health at 5, 10, 15s | Out (s) |
|---|---|---|---|
| Annie E14 | 9.65, 15.33 | 94, 65, 12 | 15.37 |
| Lucian E47 | 3.08, 5.77, 8.52, 12.12, 14.67, 17.45 | 100, 100, 100 | 17.58 |

0022 had already put Annie back on E14. The damage totals are right. I noticed it only because a second reader disagreed, so the same may have happened in other fights. `readings.json` still has the mix-up.

## Speed and usage

- **Time:** 4 hours 13 minutes in all, 1 hour 48 of it for the fight. It worked without long pauses.
- **Against Codex:** its three requests for these games come to at most 12 to 13 minutes a fight, from when each request was pushed to when its finding was. Gemini was asked for exact frames where Codex was asked for 0.05 to 0.1s, so part of the gap is the request. Even so it is several times slower, up to about nine.
- **Usage:** 7% of the weekly limit for everything, as agrim read it. By its share of the time the fight took about 3%, which would be about 30 fights a week. That is an estimate.

## What I'd use it for

As a second reader, not instead of Codex: for places, first targets, casts, Health and totals, above all where units with plain bars are easy to mix up. Not yet for when single hits land, or for bars behind a name tag. This is one fight, so the next one it reads should be checked the same way.
