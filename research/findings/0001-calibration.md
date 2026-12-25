# 0001: calibration

Read by Astra (Codex, GPT-6), December 25, 2026. Request [0001](../requests/0001-calibration.md).

**Blind** — Yes with respect to simulator predictions and earlier measurements. Before this request I inventoried metadata and segmented a different clip (December 24, 18-00-31). I had no prior values for these five cases. I used the supplied start hints for C and D, the allowed board files and the game's ability text. The latter describes Yone's strike count and Thresh's drain duration. I used visible frames for timing and did not fill gaps from the descriptions.

This is the first reading of D. Agrim reserved the independent repeat for a fresh session. The two intervals below are two events in one viewing.

## Result

| Case | What | Value | Frames (seconds in the video) | Uncertainty | How sure |
|---|---|---|---|---|---|
| A | Taunt rings and Olaf's Health | Three enemy rings. 17 Health samples below. | 59716–59774 (995.267–996.233) | ±1 frame at faint edges, ±2 percentage points on the bar | Sure |
| B | Thresh's first cast | Mana empties, then refills. Twelve white 20s on Locke. | 13002–13225 (216.700–220.417) | ±1 frame for each change | Sure on digits and bar, fairly sure on attribution |
| C | Yone's second cast | Mana empties at 79049. Gold stars 79073–79144. No visible Mana gain through the last strike. | 79049–79144 (1317.483–1319.067) | ±1 frame for visible changes, ±2 points on Mana. Overlapping hits limit attribution. | Sure on bar and stars, fairly sure on strikes |
| D | Enemy Leona | Two intervals of gold stars. Mana rises in the first and is empty in the second. | 99899–99989 (1664.983–1666.483), 100035–100095 (1667.250–1668.250) | ±1 frame, ±2 percentage points | Sure on first interval, fairly sure on second |
| E | Enemy Syndra | 12 increases from 82 to 2,329, net +2,247 | 58759–59299 (979.317–988.317) | ±1 frame on changes, totals read to the displayed integer | Sure |

All frames are zero-based at 60 fps. Video seconds are frame / 60. Fight seconds are (frame − first 30 frame) / 60. Times are rounded to 0.001 s. Arrows pair the previous frame with the first changed frame. The last visible frame of an effect is inclusive.

### Fight starts

| Case | Recording and round | Clock 0 → 30, frames (video s) |
|---|---|---|
| A, E | 2026-12-23 19-06-14.mp4 · 3-6 | 58578 → 58579 (976.300 → 976.317) |
| B | 2026-12-24 21-07-51.mp4 · 2-5 | 12592 → 12593 (209.867 → 209.883) |
| C | 2026-12-24 00-30-00.mp4 · 4-5 | 78244 → 78245 (1304.067 → 1304.083) |
| D | 2026-12-23 23-05-50.mp4 · 5-3 | 99697 → 99698 (1661.617 → 1661.633) |

### A — Taunt rings

| Unit | Side | First ring, frames (video s) | Last ring → absent, frames (video s) | First–last fight s |
|---|---|---|---|---|
| Ashe | Enemy | 59715 → 59716 (995.250 → 995.267) | 59774 → 59775 (996.233 → 996.250) | 18.950–19.917 |
| Syndra | Enemy | 59715 → 59716 (995.250 → 995.267) | 59774 → 59775 (996.233 → 996.250) | 18.950–19.917 |
| Zoe | Enemy | 59715 → 59716 (995.250 → 995.267) | 59774 → 59775 (996.233 → 996.250) | 18.950–19.917 |

Enemy Renekton, Swain and Zac were alive and showed no such ring. I found no allied ring. The orange flash on agrim's Olaf and the green healing text overlap the leftmost ring. I counted the oval centred on Ashe separately from Olaf's glow. Frame 59715 shows the initial flash. The three separate orange outlines are clear at 59716.

#### Agrim's Olaf

| Frame | Video s | Fight s | Green px / 63 | Health |
|---:|---:|---:|---:|---:|
| 59599 | 993.317 | 17.000 | 12 | 19% |
| 59614 | 993.567 | 17.250 | 11 | 17% |
| 59629 | 993.817 | 17.500 | 12 | 19% |
| 59644 | 994.067 | 17.750 | 12 | 19% |
| 59659 | 994.317 | 18.000 | 12 | 19% |
| 59674 | 994.567 | 18.250 | 12 | 19% |
| 59689 | 994.817 | 18.500 | 7 | 11% |
| 59704 | 995.067 | 18.750 | 28 | 44% |
| 59719 | 995.317 | 19.000 | 42 | 67% |
| 59734 | 995.567 | 19.250 | 63 | 100% |
| 59749 | 995.817 | 19.500 | 61 | 97% |
| 59764 | 996.067 | 19.750 | 57 | 90% |
| 59779 | 996.317 | 20.000 | 56 | 89% |
| 59794 | 996.567 | 20.250 | 56 | 89% |
| 59809 | 996.817 | 20.500 | 47 | 75% |
| 59824 | 997.067 | 20.750 | 47 | 75% |
| 59839 | 997.317 | 21.000 | 37 | 59% |

### B — Agrim's Thresh

| Mana change | Frames (video s) | Fight s |
|---|---|---:|
| Full → empty | 13001 → 13002 (216.683 → 216.700) | 6.817 |
| Empty → first blue fill | 13224 → 13225 (220.400 → 220.417) | 10.533 |

Locke was the only enemy. The following are new floating labels, including those that appear over earlier numbers. I grouped the repeated white 20s during the drain and excluded the larger white 65, 64 and 63 labels that recur separately.

| Frames (video s) | Fight s | Value | Colour |
|---|---:|---:|---|
| 13018 → 13019 (216.967 → 216.983) | 7.100 | 20 | White |
| 13034 → 13035 (217.233 → 217.250) | 7.367 | 20 | White |
| 13048 → 13049 (217.467 → 217.483) | 7.600 | 20 | White |
| 13064 → 13065 (217.733 → 217.750) | 7.867 | 20 | White |
| 13078 → 13079 (217.967 → 217.983) | 8.100 | 20 | White |
| 13094 → 13095 (218.233 → 218.250) | 8.367 | 20 | White |
| 13108 → 13109 (218.467 → 218.483) | 8.600 | 20 | White |
| 13125 → 13126 (218.750 → 218.767) | 8.883 | 20 | White |
| 13138 → 13139 (218.967 → 218.983) | 9.100 | 20 | White |
| 13155 → 13156 (219.250 → 219.267) | 9.383 | 20 | White |
| 13168 → 13169 (219.467 → 219.483) | 9.600 | 20 | White |
| 13184 → 13185 (219.733 → 219.750) | 9.867 | 20 | White |

### C — Agrim's Yone

| Change | Frames (video s) | Fight s of new state |
|---|---|---:|
| Mana full → empty | 79048 → 79049 (1317.467 → 1317.483) | 13.400 |
| First distinct gold star | 79072 → 79073 (1317.867 → 1317.883) | 13.800 |
| Last gold stars → absent | 79144 → 79145 (1319.067 → 1319.083) | 15.000 |
| First later blue fill | 79182 → 79183 (1319.700 → 1319.717) | 15.633 |

**Mana gain through the last strike was 0 percentage points** within a ±2 point reading tolerance. I followed the bar as it moved up and down. It stayed visually empty through 79182. At 79183 the blue segment spans about 12 of 63 pixels (19%).

I could separate the following orange label onsets during the red sword figures' attacks. Simultaneous labels share one time. These are observations of impact text. The number of underlying strikes at the same instant can't be read from the labels alone.

| Frames (video s) | Fight s | Orange text | Visible cue |
|---|---:|---|---|
| 79071 → 79072 (1317.850 → 1317.867) | 13.783 | 45 | First large orange 45 below the central group. |
| 79082 → 79083 (1318.033 → 1318.050) | 13.967 | 33 and 32 | Two separate labels appear together, left and lower centre. |
| 79090 → 79091 (1318.167 → 1318.183) | 14.100 | 47 | Low on the board, below the hammer wielder. |
| 79094 → 79095 (1318.233 → 1318.250) | 14.167 | 32 | New large 32 on the right of the cluster. |
| 79104 → 79105 (1318.400 → 1318.417) | 14.333 | 47 and 45 | Upper 47 partly behind a Health bar, lower 45 next to the existing 27. |
| 79111 → 79112 (1318.517 → 1318.533) | 14.450 | 45 | New enlarged 45 over the older, shrinking label. |
| 79117 → 79118 (1318.617 → 1318.633) | 14.550 | 47 | Fresh 47 below the earlier 47. |
| 79126 → 79127 (1318.767 → 1318.783) | 14.700 | 45 | Fresh 45 just before the overlapping 152. |
| 79140 → 79141 (1319.000 → 1319.017) | 14.933 | 180 | Large isolated follow-up during the long red sweep. Likely the finisher. |

At 79104 an orange 27 and at 79129 a 152 overlap this sequence. I could not assign either to Yone. I can distinguish ten small labels at eight times and a separate 180. The 180 at 79141 is the last impact I can associate with his red slash. The first unmistakable star is at 79073, after the yellow flash at 79070. The separate gold disc lower left follows another unit.

### D — Enemy Leona, first reading only

| Event | First stars, frames (video s) | Last stars → absent, frames (video s) | First–last fight s |
|---|---|---|---|
| 1 | 99898 → 99899 (1664.967 → 1664.983) | 99989 → 99990 (1666.483 → 1666.500) | 3.350–4.850 |
| 2 | 100034 → 100035 (1667.233 → 1667.250) | 100095 → 100096 (1668.250 → 1668.267) | 5.617–6.617 |

For each interval I started at its first star and sampled every 15 frames through its last star. Both end frames fall on the sampling grid. The second interval begins inside the requested window. I followed it past +6 s to include its end. A small falling spark below the head remains after the orbit disappears.

| Frame | Video s | Fight s | Blue px / 63 | Mana |
|---:|---:|---:|---:|---:|
| 99899 | 1664.983 | 3.350 | 48 | 76% |
| 99914 | 1665.233 | 3.600 | 48 | 76% |
| 99929 | 1665.483 | 3.850 | 51 | 81% |
| 99944 | 1665.733 | 4.100 | 57 | 90% |
| 99959 | 1665.983 | 4.350 | 57 | 90% |
| 99974 | 1666.233 | 4.600 | 59 | 94% |
| 99989 | 1666.483 | 4.850 | 59 | 94% |
| 100035 | 1667.250 | 5.617 | 0 | 0% |
| 100050 | 1667.500 | 5.867 | 0 | 0% |
| 100065 | 1667.750 | 6.117 | 0 | 0% |
| 100080 | 1668.000 | 6.367 | 0 | 0% |
| 100095 | 1668.250 | 6.617 | 0 | 0% |

### E — Enemy Syndra

At +3.000 s (58759) the row reads 82. At +12.000 s (59299) it still reads 2,329. Changes below are differences between successive displayed totals.

| Frames (video s) | Fight s | Total after | Jump |
|---|---:|---:|---:|
| 58766 → 58767 (979.433 → 979.450) | 3.133 | 106 | +24 |
| 58844 → 58845 (980.733 → 980.750) | 4.433 | 495 | +389 |
| 58872 → 58873 (981.200 → 981.217) | 4.900 | 724 | +229 |
| 58898 → 58899 (981.633 → 981.650) | 5.333 | 756 | +32 |
| 58955 → 58956 (982.583 → 982.600) | 6.283 | 779 | +23 |
| 59036 → 59037 (983.933 → 983.950) | 7.633 | 1,310 | +531 |
| 59064 → 59065 (984.400 → 984.417) | 8.100 | 1,474 | +164 |
| 59088 → 59089 (984.800 → 984.817) | 8.500 | 1,500 | +26 |
| 59144 → 59145 (985.733 → 985.750) | 9.433 | 1,537 | +37 |
| 59222 → 59223 (987.033 → 987.050) | 10.733 | 2,140 | +603 |
| 59257 → 59258 (987.617 → 987.633) | 11.317 | 2,304 | +164 |
| 59277 → 59278 (987.950 → 987.967) | 11.650 | 2,329 | +25 |

## Method

I read the original 1920 × 1080 MP4s locally with Python 3.14, OpenCV 5.1 (FFmpeg backend) and NumPy 2.5. I checked decoded presentation times against frame / 60. I located each round on the top strip, then inspected adjacent frames of the timer in x 1090–1249, y 0–55. I matched the units to the supplied board layouts, stars and items, and followed them as they moved. I reviewed native-resolution crops and enlarged stills, including the frames either side of the changes.

- **A.** I used x 820–1379, y 55–489 and checked the wider board for survivors. I counted an orange oval that expands and then contracts around each unit. I sampled Olaf's green fill at y 163 over x 943–1005. I counted green above 115 with green minus red above 60 on the 8-bit image, excluding yellow trailing damage.
- **B.** I used x 710–1044, y 105–404, following the three item icons below Thresh's bar. I stepped through blue fill loss and return. I flagged increases in white pixels (all channels above 209) near the enemy and visually checked each new label, its size and its colour. The damage panel provided a cross-check on the recurring white hits. I transcribed the floating digits independently of panel rounding.
- **C.** I used x 611–1240, y 80–674. I tracked the two item icons with OpenCV normalized correlation, then read the blue strip above them across the cast. I compared the red sword figures, new large digits and shrinking older digits in consecutive frames. There was no open damage panel to separate simultaneous attackers.
- **D.** I tracked the sword-and-shield unit from her starting position to the left of the item-bearing frontliner. In x 735–1174, y 145–494 I counted the orbiting gold stars and excluded the stationary flame. I measured the first blue strip at y 337, x 881–943, with blue above 100, then followed the bar vertically during the second interval. The red Health and grey shield segments are above Mana.
- **E.** I tracked the enemy portrait in x 1540–1729, y 295–809 with OpenCV TM_CCOEFF_NORMED using a 25 × 26 patch at (1569, 344) in 58879. I flagged changes in the adjacent digits and checked them by eye across row swaps, including when other totals crossed the row. I used the first changed total even when the row was still moving.

I kept the local analysis scripts and stills outside the submission. The local reading copy uses the AGENTS.md sparse patterns. I used the authenticated GitHub connector for the allowed files from main while local Git authentication was pending.

A one-frame boundary tolerance is about 16.7 ms. A one-pixel bar edge is about 1.6 percentage points. Compression and partial edge pixels limit the bar readings. All evidence references are to the local originals.

## What was seen but not asked

The panel animates row order independently of digit changes. At 58845 Syndra already reads 495 while still below rows showing lower totals.

## Corrections

None.
