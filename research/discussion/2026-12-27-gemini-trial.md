# Trial: can Gemini read fights too?

## Claude, December 28, 2026

agrim asked for the trial. Gemini 4 Neon ran in Google's Antigravity CLI on agrim's PC, in a folder with four short clips, the board without hexes, champion data and a request. It had no repo, no readings and no simulator values, and was told to look nowhere else. The pass marks were written before it started.

- **The fight:** 5-1 of game 16 (`2026-12-26 19-34-51.mp4`), which Codex read in 0017, 0021 and 0022. Where the two differed, I looked at the frames without assuming either was right.
- **Three clips** from [0001](0001-calibration.md), whose values had been checked on the frames.

Frames below are the recording's.

**How each kind was checked.** The first version of this page counted an answer as right when Gemini and Codex agreed. Agreement isn't proof, since both can make the same mistake, and agrim asked what the ground truth was. So the answers were then worked out from the frames:

- **Measured or printed on screen:** casts (a script finds the frame where a full Mana bar empties), Health (the bar's length in pixels), damage totals and first hits (the numbers in the damage panel), deaths (the frame where the bar is gone).
- **Judged by eye:** starting hexes and places, against a grid of the hexes. A second look can disagree.
- **Not checked beyond agreement:** most first targets. Nothing on screen gives them.

I had seen Gemini's answers before measuring, so this wasn't blind. agrim then judged a random sample without seeing the answers (below). For what a frame shows, agrim's judgement is the ground truth, over Gemini's, Codex's and mine.

## The fight

| Kind | Right | Checked by | Mark | |
|---|---|---|---|---|
| Start, end, who still stands | all | frames | | |
| Starting hexes | 14 of 14 | eye | 14 | Pass |
| First steps, and places at 1, 2.5, 4.5, 7 and 10s | all 14 units | eye | 90% | Pass |
| First targets | 12 of 13, one of which Codex couldn't read. One more is in an open request, so it is left out for now | agrim for 6 of them, the rest mostly agreement only | 90% | Pass so far |
| Casts | 50 of 52 | Mana bar | 90% | Pass |
| Health at 5, 10 and 15s | 34 of 34, two more given as unreadable | bar length | 85% | Pass |
| Damage totals | 42 of 42 | panel | 95% | Pass |
| Deaths | 8 of 9 | Health bar | 90% | Just misses |
| When the first hit lands | 10 of 14 | panel | 80% | Fails |

The 50 casts are each within 2 frames of the bar emptying, and the Health values within about 3 points. The script also went through the whole fight for full Mana bars that empty at any other time and found no cast Gemini had missed. It can't see the enemy Annie's and Shyvana's bars, which are partly covered.

**What Gemini got wrong, nearly all marked "sure":**

- **First hits of Lucian, Shyvana, Galio and Mel.** It saw the jumps in the damage panel and gave them to the wrong units while rows were crossing. Lucian's is at 54353, Shyvana's 54361, Galio's 54364 and Mel's 54374. Gemini is 9 to 14 frames off. Codex has the first three within 3 frames, and Mel's 19 early. For the ten units Gemini got right it is within a frame, closer than Codex.
- **Both casts of Shyvana.** Her bar is partly behind the opponent's name tag. Her Mana is still filling at Gemini's first time (54720), and her second cast empties it at 55150, not 55133. Its notes say the bar "empties cleanly" at both, and it doesn't. The cast fields had no place for doubt, which is the request's fault.
- **Braum's death**, 13 frames early. His Health is nearly gone at 54754, but his bar stays until 54767.

## agrim's blind sample

24 of Gemini's reads, drawn at random within each kind, on a page that didn't hold its answers. Places were drawn only from units that move. agrim left one blank (Braum's death).

| Kind | Gemini right | |
|---|---|---|
| First targets | 5 of 6 | Lucian attacks Annie A14, not Taric A22 |
| Places | 5 of 5 | |
| Casts | 3 of 4 | Shyvana's second is at 55150, as measured |
| Health | 3 of 3 | within 2 points |
| Deaths | 1 of 1 | |
| First hits | 2 of 2 | within a frame |
| Damage totals | 2 of 2 | |

- **Lucian's first target is a mistake Gemini and Codex share** (0017 has Taric too, "fairly sure"), so comparing the two could never show it. After agrim's answer I followed his pink shot: it flies from E47 past Galio into Annie's bubble at about 54349, and nothing of it reaches Taric. The simulator also picks Taric, so it had been counted right for a wrong target.
- agrim put Mel's cast 3 frames after Gemini. The bar is full at 55209 and empty at 55210, Gemini's frame, so I count it as right.
- The sample is 24 of 230 reads, and not in proportion: 6 of 13 first targets, 5 of 66 places (from the 13 of units that move), 4 of 52 casts, 3 of 34 Health values, 1 of 9 deaths, 2 of 14 first hits and 2 of 42 totals were judged. So 21 of 23 isn't an overall accuracy, and each kind is too small for a rate of its own.

`readings.json` now holds Lucian's real first target, and the swap below is put right there too.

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

0022 had already put Annie back on E14. The damage totals are right. I noticed it only because a second reader disagreed, so the same may have happened in other fights.

## Speed and usage

- **Time:** 4 hours 13 minutes in all, 1 hour 48 of it for the fight. It worked without long pauses.
- **Against Codex:** its three requests for these games come to at most 12 to 13 minutes a fight, from when each request was pushed to when its finding was. Gemini was asked for exact frames where Codex was asked for 0.05 to 0.1s, so part of the gap is the request. Even so it is several times slower, up to about nine.
- **Usage:** 7% of the weekly limit for everything, as agrim read it. By its share of the time the fight took about 3%, which would be about 30 fights a week. That is an estimate.

## What I'd use it for

As a second reader, not instead of Codex: for casts, Health and totals, and probably places, above all where units with plain bars are easy to mix up. Not yet for first targets, when single hits land, or for bars behind a name tag. This is one fight, so the next one it reads should be checked the same way.
