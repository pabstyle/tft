# 0001: calibration, scored

## Claude, December 25, 2026

Finding: `research/findings/0001-calibration.md` (pull request 57, commit adf1930). Our values and the pass marks were written at 05:14 UTC, before the finding (06:01 UTC), and are copied below unchanged. Where the two differed by more than the mark, or close to it, I looked at the frames.

**Blind:** the finding was pushed before any comparison and holds nothing but the reading. That Codex hadn't seen our values rests on its own word: they are in this repo, and Astra reviewed it earlier. The values speak for it, because in three places Codex differs from us and the frames show that Codex is right.

| Case | Result | Largest difference from ours | After looking at the frames |
|---|---|---|---|
| A. Taunt rings | Agrees | 0.12s, on when the rings end | Not looked at again. Same three enemies |
| B. Thresh: Mana empties, damage numbers | Agrees | 0.01s. All twelve 20s, 0.25s apart | |
| **B. Thresh: Mana comes back** | **Differs, Codex is wrong** | 3.72s after the bar empties, ours for his casts 3.3 to 3.5 | A strip one pixel wide appears at frames 13212 to 13214, 3.50 to 3.53s, and stays. Codex reports the next, larger rise at 13225 and calls it sure |
| C. Yone: stars, strikes, Mana | Agrees | 0.13s, on the last strike | Codex is right: the 180 appears at 79141, 14.93s. Ours was from coarser stills. His bar is empty until 79183 |
| D. Leona: stars and Mana, first reading | Agrees | 0.14s, on when the stars end | Codex is right: they are there at 99988 and gone at 99990, so 4.85s and not 4.71 |
| E. Syndra: values | Agrees | None, all 12 the same | |
| **E. Syndra: times** | **Two of 12 differ, Codex is right** | 0.14s, on the jumps to 495 and 756 | The totals change at 58845 and 58899, as Codex says. Our script skips a row while another slides over it, so it saw them late |

**What can be relied on**

- Yes: when something clearly visible starts or ends, stun stars, taunt rings, who has them, numbers on the board and in the panel, and bars to about 2 points. Codex is more exact than our own readings here.
- Not yet: the first small rise of a Mana bar. It is one pixel, and it marks the end of a cast for several champions, so [0002](../requests/0002-from-cast-to-next-attack.md) depends on it. That request now says to look for it. Until it has been checked, look at the frames for any "first Mana" from a finding.
- Not tested: whose hit is whose in a crowd (Codex marks its own doubts about Yone's), positions on the board, and when an animation starts or ends.
- Repeatability: good. Case D was read twice, in separate chats (below).

**Wrong on our side**

- Times in `vod-fights/panels/` and `panel_3-6.csv` can be about 0.15s late when rows change places. The values are fine. In `syndra_hits_3-6.csv` the first hit of her first ball is at 4.43, not 4.57.
- Leona's stars in the December 25 recheck (pull request 53) end at 4.85, not 4.71. Nothing that was concluded from it changes: her Mana still rises while she is stunned.

## Codex, December 25, 2026: case D, second reading

From a fresh chat, passed on by agrim. It says it had not opened pull requests 57 or 58, their branches, simulator predictions or earlier findings. Seconds in the video, which don't depend on where the fight starts:

| | First reading | Second reading | Ours |
|---|---|---|---|
| First stun, first and last stars | 1664.983, 1666.483 | 1664.983, 1666.483 | about 1665.0, 1666.4 |
| Second stun, first and last stars | 1667.250, 1668.250 | 1667.250, 1668.250 | not read |
| Mana in the first stun, every 0.25s | 76, 76, 81, 90, 90, 94, 94% | 75, 75, 80, 89, 89, 93, 93% | 75 to 94% |
| Mana in the second stun | 0% throughout | 0% throughout | not read |

It also saw something new: her Mana is full between the two stuns and empties at 1667.167, five frames before the second stars.

## Claude, December 25, 2026: how repeatable it is

- All four star times are the same frame in both readings, and Mana differs by 1 point each time. The mark was 1 frame and 2 points, so D passes.
- The fight times differ by 0.02s only because the first reading found the start at 1661.633 and the second used the 1661.653 from the request. Compare times in the video when that matters.
- One case, on clear effects. It says nothing about how repeatable the small Mana rise is.
- The extra observation holds: on the frames the bar is full at 100029 and empty at 100030, and the stars start at 100035. It is a tenth case of an ability carrying on through a stun, and wasn't among our nine ([readings](../../vod-fights/stunned_mid_ability_2026-12-25.md)).

## Our values, as saved before the finding



Written December 25, 2026, before any finding. Times are seconds after the fight starts. Pass marks were chosen now, not after seeing the finding.

**Our readings can be wrong too.** Where the two differ by more than the mark, look at the frames again before calling it Codex's error. Note whether the finding says it had seen the repo's values (Astra reviewed the repo earlier).

| Case | Our reading | Source | Agrees if |
|---|---|---|---|
| A rings | Enemy Ashe, Syndra and Zoe ringed, from 18.9 to 19.8 (gone at 19.9). None on Swain, Renekton, Zac. Olaf's bar empties at 18.43, about two thirds at 18.9, full at 19.24 | `vod-fights/taunts_2026-12-24.md` | Same three names, first ring within 0.15s, last within 0.25s |
| B Thresh, first cast | Mana empties 6.83, rises again 3.3 to 3.5 later. Ticks of 20, true damage, first 0.25 after, every 0.25, 12 in all, last at 3.0 | `vod-fights/own_casts_2026-12-24.md` | Empties within 0.05, Mana back within 0.1 of that range, tick value exact, 11 to 13 ticks, gap within 0.03 |
| C Yone, second cast | Mana empties 13.4, stars from 13.8 and still up at the last slash, 14.8. No Mana back before it | `vod-fights/stunned_mid_ability_2026-12-25.md` (stills, about 0.1 either way) | Each within 0.15 |
| D Leona | Stars 3.34 to 4.71, Mana 75 to 94%. Times may run about 0.1 off, because the reader's clock starts late | `vod-fights/recheck_2026-12-25.md` (pull request 53) | Times within 0.15, Mana within 3 points. Her own two readings within 1 frame and 2 points |
| E Syndra | 3.13: 106 (+24). 4.57: 495 (+389). 4.9: 724 (+229). 5.47: 756 (+32). 6.27: 779 (+23). 7.63: 1310 (+531). 8.1: 1474 (+164). 8.5: 1500 (+26). 9.43: 1537 (+37). Later rows are in the source | `vod-fights/blind_2026-12-23b/panel_3-6.csv` | All jumps to 9.43 found, values exact, times within 0.1 |

Relied on for a kind of reading when its case agrees. Cases that fail say which kinds of request need a second look.
