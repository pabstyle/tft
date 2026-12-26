# 0007: how fast attacks and abilities fly

Read by Codex (GPT-6), December 25, 2026. Request: [0007](../requests/0007-projectile-flight.md).

**Blind:** No for A12 as an independent repeat. I had already timed Ezreal’s first cast and looked at his releases in 0008 E3 in this chat. I went back to the frames for visible separation and impact. Other shared footage with 0008 includes A1 and A13 (E1), A2 (E3), A3 (D1), B6 (E2), B8 (A1) and B9–B10 (C2). I had seen those fights while following other units. I saw the approximate times in the requests, boards, game ability descriptions including advertised counts, and on-screen tooltips. Counts below are visual. I saw no simulator values, previous results, history or discussion.

## Result

Each section gives the recording, round and video frame **f0**. The first three rows are basic attacks. Further rows describe the first cast. The same cell pair applies throughout unless the row gives another pair or a question mark. The range of clean, stationary targets was limited. Lucian changed cells.

- **Time** is in seconds of the recording. A pair gives the frame just before and the first frame with the cue. A span after the slash brackets an uncertain event. A ≤ sign means it was already visible then. Flight is the difference in frames, with the full interval for brackets.
- **Positions** give the frame offset from f0 followed by (x,y) in native pixels from the top left of the crop. Add (356,40) for screen coordinates. For instance, f146 in A1 is video frame 36252. Use the two interior frames for speed where both points are identifiable. The visible travel time excludes any motion hidden by the shooter.
- **Cells** are (row,column) in board_fit coordinates. Hexes are straight-line center distances. For an uncertain target, the number is conditional on that identification. A question mark means the cell pair or a measurement can't be read.
- **Precision** is ±1 frame for a clear cue and ±0.1 hex for clear feet. For brackets allow half the span either way from its midpoint, plus one frame. Point estimates are usually within about ±10 pixels, ±20–30 for broad, faint or overlapping effects. For rows marked “can’t be read exactly”, ranges around competing effects give review windows only. The actual hit may be hidden. Counts qualified as lower bounds and tentative hits should not be used as exact measurements.

### A1 · Kai'Sa · recording 6, 3-1 · f0 = 36106 (601.767 s)

(4,7) → Kennen (1,6). Thin pink sliver, straight across Elise. The tooltip hides the opening attacks.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 604.117 / 604.133 | 604.417 / 604.433 | 18 | 3.0 | f146 (912,513) · f156 (806,420) | 17 appears | fairly sure |
| 2 | 604.667 / 604.683 | 605.000 / 605.017 | 20 | 3.0 | f180 (909,515) · f190 (812,420) | 17 appears | fairly sure |
| 3 | 605.950 / 605.967 | 606.267 / 606.283 | 19 | 3.0 | f255 (917,529) · f267 (812,421) | 17 appears | fairly sure |
| Cast | ≤603.567 | 603.900 / 603.917–603.967 | ? | 4.0 (4,7)→(0,5) | f111 (824,547) · f124 (698,410) | Left petal already in flight when the panel clears. Reaches the cell left and above Kennen. 16 appears in group. | can't be read exactly |
| Cast, last visible | 603.583 / 603.600–603.650 | 604.000 / 604.017–604.083 | 22–29 | ? | f115 (990,493) · f128 (838,375) | Third of three large pink heads. All bend sharply into the front group, one sweeping far right before turning left. Overlapping bursts obscure individual contacts and target split. | can't be read exactly |

### A2 · Lucian · recording 6, 2-2 · f0 = 13762 (229.367 s)

Target Elise (1,3). Pink points on a straight line. Lucian walks in before firing and later dashes back. The fire trails from the dash cross Renekton.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 230.067 / 230.083–230.100 | 230.350 / 230.367 | 16–17 | 4.4 (-2,6)→(1,3) | f45 (783,179) · f56 (550,305) | Star and Health step | fairly sure |
| 2 | 231.400 / 231.417–231.433 | 231.683 / 231.700 | 16–17 | 4.4 (-2,6)→(1,3) | f125 (755,187) · f137 (524,322) | White star, another shot nearby | fairly sure |
| 3 | 233.667 / 233.683–233.700 | 233.867 / 233.883–233.933 | 11–15 | 4.0 (-3,5)→(1,3) | f261 (621,153) · f266 (539,249) | Shimmer and bar change behind Renekton | fairly sure |
| Cast | 232.633 / 232.650 | 233.100 / 233.117–233.133 | 28–29 | 4.0 (-3,5)→(1,3) | f201 (602,158) · f215 (507,281) | First fire streak, yellow spark on Elise | fairly sure |
| Cast, last visible | 232.883 / 232.900–232.933 | 233.267 / 233.283–233.350 | 21–27 | 4.0 (-3,5)→(1,3) | f215 (643,148) · f226 (512,276) | At least three distinct heads together at f212, all along the same line. Final black and gold star. Tails merge, total unclear. | fairly sure |

### A3 · Jinx · recording 5, 4-2 · f0 = 70550 (1175.833 s)

(-3,7) → Amumu (1,5). Yellow crescent with orange tail. The item row hides the ends of the tracks.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1176.083 / 1176.100 | 1176.350 / 1176.367–1176.400 | 16–18 | 4.0 | f18 (820,189) · f24 (765,273) | White star already over target, new brightening | fairly sure |
| 2 | 1177.000 / 1177.017 | 1177.317 / 1177.333–1177.350 | 19–20 | 4.0 | f73 (803,217) · f79 (768,263) | White star | fairly sure |
| 3 | 1177.767 / 1177.783–1177.800 | 1178.067 / 1178.083–1178.133 | 17–21 | 4.0 | f119 (811,205) · f125 (776,257) | Flash against existing star, individual contact unclear | can't be read exactly |
| Cast | 1180.800 / 1180.817–1180.850 | 1181.317 / 1181.333–1181.433 | 29–37 | ? | f305 (750,170) · f328 (676,263) | First ribbon curls left, then down behind the central bars. Burst in group, exact target unclear. | can't be read exactly |
| Cast, last visible | 1182.083 / 1182.100–1182.233 | 1182.683 / 1182.700–1182.717 | 28–37 | 6.1 (-3,7)→(4,6) | f391 (825,232) · f403 (858,422) | Last track I can follow drops toward Alune, star under items. At least five heads in the spread, some bend left to the back row. Can't count through the crossing trails. | fairly sure |

### A4 · Neeko · recording 5, 3-1 · f0 = 38046 (634.100 s)

(4,5) → Kennen (0,5). Orange-red bolt, nearly vertical. Another unit fires from just to the right.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 634.567 / 634.583 | 634.867 / 634.883–634.917 | 18–20 | 3.5 | f31 (728,512) · f43 (720,373) | Star in group | fairly sure |
| 2 | 636.017 / 636.033 | 636.300 / 636.317–636.350 | 17–19 | 3.5 | f119 (730,531) · f131 (710,376) | Flash | fairly sure |
| 3 | 637.417 / 637.433 | 637.733 / 637.750–637.800 | 19–22 | 3.5 | f203 (728,524) · f215 (706,364) | Overlapping streaks, hit uncertain | can't be read exactly |
| Cast | 637.667 / 637.683 | 638.033 / 638.050 | 22 | 3.5 | f217 (734,456) · f223 (743,342) | First high curling red and gold trail, blue 43 | fairly sure |
| Cast, last visible | 638.033 / 638.050–638.067 | 638.350 / 638.367–638.400 | 18–21 | 3.5 | f240 (706,464) · f249 (718,290) | Third visible stream toward Kennen, pink burst and blue digits. Middle stream rises around f224. | fairly sure |

### A5 · Malzahar · recording 5, 3-2 · f0 = 43419 (723.650 s)

(4,7) → Taric (0,6). Green head with a wavering tail, overall diagonal. I used the right front cell after Taric walked in.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 724.200 / 724.217 | 724.583 / 724.600 | 23 | 3.6 | f36 (955,498) · f49 (870,391) | 27 appears | sure |
| 2 | 725.467 / 725.483 | 725.850 / 725.867 | 23 | 3.6 | f113 (942,491) · f126 (851,357) | 38 appears | sure |
| 3 | 729.783 / 729.800 | 730.167 / 730.183 | 23 | 3.6 | f372 (955,497) · f385 (866,376) | 27 appears | sure |

**Cast** — Panel across origin around f182–265. Green line visible from about f210. No detached head I could follow through it.

### A6 · Lux · recording 5, 3-2 · f0 = 43419 (723.650 s)

(4,6) → Taric (0,6). Bright star with halo, almost vertical, toward the same front cell as A5.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 723.983 / 724.000 | 724.417 / 724.433 | 26 | 3.5 | f24 (874,529) · f40 (837,363) | 21 appears | fairly sure |
| 2 | 725.283 / 725.300 | 725.767 / 725.783 | 29 | 3.5 | f101 (867,544) · f115 (835,428) | 21 appears | fairly sure |
| 3 | 728.733 / 728.750 | 729.117 / 729.133–729.183 | 23–26 | 3.5 | f308 (884,551) · f324 (842,400) | Spark blends with ray | fairly sure |

**Cast** — Panel hides origin. Prism and pink star, yellow light around f255, continuous line at f270. Can't isolate a projectile.

### A7 · Kayle · recording 14, 5-3 · f0 = 97750 (1629.167 s)

(4,7) → Amumu (0,4). Long orange lance. Tail remains across Kayle after the bright nose clears.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1629.550 / 1629.567–1629.617 | 1630.017 / 1630.033 | 25–28 | 4.6 | f29 (875,507) · f40 (711,417) | Yellow burst and blue 52 | fairly sure |
| 2 | 1630.367 / 1630.383–1630.450 | 1630.817 / 1630.833 | 23–27 | 4.6 | f79 (885,500) · f88 (743,423) | Blue 65 | fairly sure |
| 3 | 1631.100 / 1631.117–1631.167 | 1631.550 / 1631.567 | 24–27 | 4.6 | f122 (865,502) · f133 (713,415) | Blue 66 | fairly sure |

**Cast** — Gold flare around f215 followed by more lances. Later at least six sword shapes lift together at the right edge around f500–506 and leave view above f512. Blades descend in the central group around f522–530 with a gold burst. Can't pair a rising and falling blade, count them all or isolate a hit.

### A8 · Mel · recording 14, 4-2 · f0 = 68316 (1138.600 s)

(4,4) → Elise (0,4). Fine gold dart almost straight up the middle.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1139.067 / 1139.083–1139.117 | 1139.433 / 1139.450–1139.467 | 20–23 | 3.5 | f32 (613,481) · f45 (612,377) | Yellow pop with other fire | fairly sure |
| 2 | 1140.117 / 1140.133 | 1140.583 / 1140.600 | 28 | 3.5 | f97 (611,476) · f113 (613,369) | White star | fairly sure |
| 3 | 1141.300 / 1141.317–1141.350 | 1141.667 / 1141.683–1141.750 | 20–26 | 3.5 | f166 (613,498) · f178 (613,412) | Flash in clutter | can't be read exactly |
| Cast | 1141.900 / 1141.917–1141.933 | 1142.167 / 1142.183–1142.267 | 15–21 | ? | f201 (591,498) · f208 (526,498) | First gold glyph bends left and rises. Blue numbers across the line, individual landing unclear. | can't be read exactly |
| Cast, last visible | 1143.067 / 1143.083–1143.133 | 1143.450 / 1143.467 | 20–23 | ? | f278 (402,473) · f289 (378,347) | Late leftward glyph turns back toward the left side of the fight. Blue 26 appears. At least five visible together, fanning left, middle and right. Can't resolve total or confirm this is the final hit. | can't be read exactly |

### A9 · Alune · recording 5, 4-5 · f0 = 80577 (1342.950 s)

(4,6) → Illaoi (tentative) (0,4). Gold point and blue trail behind allied Amumu. The star over Amumu is in front of the enemy. Illaoi is the closest match along the track. Cell and contact both uncertain.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1343.333 / 1343.350 | 1343.733 / 1343.750–1343.833 | 24–29 | 4.0 | f27 (802,513) · f42 (704,420) | Disappears behind items, numbers and white flash | can't be read exactly |
| 2 | 1344.467 / 1344.483 | 1344.933 / 1344.950–1345.033 | 28–33 | 4.0 | f97 (796,516) · f111 (686,387) | Flash then 14 behind Amumu | can't be read exactly |
| 3 | 1346.517 / 1346.533 | 1346.833 / 1346.850–1346.950 | 19–25 | 4.0 | f219 (794,503) · f230 (698,410) | Beam and several numbers across track, no unique hit | can't be read exactly |

**Cast** — Star and column over the group around f160–165. No clear flight from Alune.

### A10 · Ziggs · recording 6, 2-1 · f0 = 9644 (160.733 s)

(4,1) → Illaoi (0,3). Black ball, pink tail. Diagonal with a shallow curve, slowing vertically as it approaches.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 161.100 / 161.117 | 161.617 / 161.633 | 31 | 4.0 | f27 (272,522) · f44 (403,337) | Pink star | sure |
| 2 | 161.967 / 161.983 | 162.483 / 162.500 | 31 | 4.0 | f79 (278,512) · f96 (405,344) | Pink burst | sure |
| 3 | 162.833 / 162.850 | 163.333 / 163.350 | 30 | 4.0 | f131 (270,523) · f148 (398,347) | Pink star | sure |
| Cast | 164.817 / 164.833 | 165.317 / 165.333–165.350 | 30–31 | 4.0 | f251 (279,479) · f264 (390,350) | One large striped bomb to Illaoi. Arcs with square trail, 173 at impact. | fairly sure |

### A11 · Senna · recording 14, 2-5 · f0 = 25012 (416.867 s)

(-3,1) → Braum (0,2). Fast green wedge with blue tip. Short straight track after Braum steps forward.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 417.550 / 417.567–417.583 | 417.700 / 417.717 | 8–9 | 3.0 | f44 (295,201) · f48 (351,268) | Flash and Health change | fairly sure |
| 2 | 418.850 / 418.867–418.883 | 419.017 / 419.033 | 9–10 | 3.0 | f122 (296,201) · f126 (351,270) | Star | fairly sure |
| 3 | 420.650 / 420.667–420.683 | 420.817 / 420.833–420.850 | 9–11 | 3.0 | f230 (310,220) · f234 (350,268) | Bright flash | fairly sure |

**Cast** — Bar clears about f135. One connected line extends toward Braum. Leading edge f172 (304,218), f175 (357,264), yellow burst f179. No clear separation.

### A12 · Ezreal · recording 6, 2-2 · f0 = 13762 (229.367 s)

(-3,6) → Elise (1,3). Pink and gold diagonal streak. Lucian fires on a nearby line.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 229.750 / 229.767 | 230.217 / 230.233 | 28 | 4.6 | f27 (690,197) · f43 (536,285) | Health and white star | sure |
| 2 | 231.083 / 231.100 | 231.567 / 231.583 | 29 | 4.6 | f108 (678,194) · f125 (512,304) | Spark | sure |
| 3 | 232.383 / 232.400–232.417 | 232.867 / 232.883 | 28–29 | 4.6 | f185 (683,204) · f201 (537,289) | Health step | fairly sure |
| Cast | 234.117 / 234.133–234.150 | 234.600 / 234.617–234.667 | 28–32 | 4.6 | f290 (684,183) · f305 (547,310) | Disc passes behind numbers at f310, then a ring appears on Elise | fairly sure |
| Cast, last visible | 234.633 / 234.650–234.667 | 235.100 / 235.117 | 27–28 | 4.6 | f321 (692,176) · f332 (566,289) | Second shape, pointed bolt to Elise. Bright burst and Health step. A smaller streak follows on a parallel line, attribution unclear. | fairly sure |

### A13 · Draven · recording 6, 3-1 · f0 = 36106 (601.767 s)

(4,6) → Kennen (1,6). Red rotating axe in an orange glow. Track runs up and left through pink shots.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 602.033 / 602.050 | 602.400 / 602.417 | 22 | 2.6 | f21 (854,500) · f32 (802,435) | 20 appears | sure |
| 2 | 603.367 / 603.383 | 603.700 / 603.717 | 20 | 2.6 | f102 (850,505) · f111 (806,446) | 15 appears | sure |
| 3 | 604.700 / 604.717 | 605.050 / 605.067 | 21 | 2.6 | f181 (853,501) · f191 (809,456) | 19 appears | sure |
| Cast | 610.750 / 610.767–610.800 | 610.983 / 611.000–611.033 | 12–16 | 2.6 | f546 (781,560) · f552 (757,472) | One broad spinning disc moves through Kennen, flash and numbers, then continues up the board. Measured hub, rim still overlaps Draven at launch. | fairly sure |

### B1 · Seraphine · recording 6, 3-2 · f0 = 41378 (689.633 s)

(-3,5) → Leona (1,5). Small orange dart almost vertically down. The large pink and black ball comes from farther right. Contact is behind the item row, so these are candidate number changes only.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 692.667 / 692.683–692.717 | 693.033 / 693.050–693.083 | 20–24 | 3.5 | f186 (648,183) · f198 (652,266) | 14 and 8 amid other numbers | can't be read exactly |
| 2 | 694.000 / 694.017–694.050 | 694.367 / 694.383–694.417 | 20–24 | 3.5 | f266 (663,181) · f277 (665,260) | 22 and 42 together | can't be read exactly |
| 3 | 695.333 / 695.350–695.383 | 695.683 / 695.700–695.733 | 19–23 | 3.5 | f346 (655,195) · f356 (665,267) | 37, 77 then 30 | can't be read exactly |
| Cast | 696.950 / 696.967 | 697.333 / 697.350–697.367 | 23–24 | ? | f445 (548,68) · f458 (592,195) | First visible gold note curls up then drops into central group, blue digits under effects. | can't be read exactly |
| Cast, last visible | 698.950 / 698.967–699.117 | 699.283 / 699.300–699.383 | 11–25 | ? | f572 (555,108) · f578 (584,190) | Late left stream disappears under spinning discs. At least four notes aloft together, left and right of Seraphine. Exact last departure, landing, count and target split unreadable. | can't be read exactly |

### B2 · Syndra · recording 5, 3-2 · f0 = 43419 (723.650 s)

(-3,6) → Illaoi (tentative) (0,5). Opening banner and stacked bars cover the attacks. Later there is a very faint cyan point with a purple line. I can't isolate the damage or even confirm all three paths to the front cell.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 728.833 / 728.850 | 729.033 / 729.050–729.217 | 12–22 | 2.6 | f313 (740,161) · f322 (730,240) | Cyan point behind items, then green ring, blue and white digits. No unique hit. | can't be read exactly |
| 2 | ≤730.100 | 730.183 / 730.200–730.250 | ? | 2.6 | f388 (752,225) · f391 (736,250) | Swing covers start around f377. Possible cyan point below items before white digits. Swing crosses the same spot. | can't be read exactly |
| 3 | 730.800 / 730.817 | 731.083 / 731.100–731.117 | 17–18 | 2.6 | f432 (747,160) · f441 (738,240) | Point disappears against flames, then white star. Another swing overlaps. | can't be read exactly |
| Cast | 727.083 / 727.100–727.167 | 728.133 / 728.150–728.217 | 59–67 | 2.6 | f263 (750,134) · f269 (736,251) | Two balls tossed above the bar, lost at top. One larger volleyball comes down rapidly at f258. Blue numbers under beam on front group. Cannot match it to one toss. | can't be read exactly |
| Cast, last visible | 728.200 / 728.217–728.267 | 728.617 / 728.633 | 22–25 | 6.1 (-3,6)→(4,5) | f279 (713,362) · f294 (728,549) | Same ball continues toward Neeko, bends back to the right, blue flash. This leg begins in the group. Distance given from Syndra. | can't be read exactly |

### B3 · Samira · recording 14, 2-3 · f0 = 18848 (314.133 s)

(4,3) → Sett (0,4). Orange bullet straight up and right. Used the later shots after Sett stopped. Numbers precede the white stars.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 315.717 / 315.733–315.750 | 316.017 / 316.033 | 17–18 | 3.6 | f98 (511,531) · f112 (591,327) | 32 appears | fairly sure |
| 2 | 317.050 / 317.067 | 317.350 / 317.367 | 18 | 3.6 | f178 (510,529) · f192 (592,331) | 45 appears | sure |
| 3 | 318.383 / 318.400–318.417 | 318.667 / 318.683 | 16–17 | 3.6 | f258 (513,521) · f271 (592,329) | 45 appears | fairly sure |
| Cast | 321.383 / 321.400 | 321.617 / 321.633 | 14 | ? | f438 (526,521) · f445 (560,433) | First dark tracer above bar, 25 in front group. | can't be read exactly |
| Cast, last visible | 321.783 / 321.800 | 321.950 / 321.967–322.033 | 10–14 | ? | f462 (518,521) · f468 (555,433) | Last tracer, overlapping stars by Kayn. I count about ten tracers (±1) passing the bar from f436 to f460. Several touch end to end. Sett and Kayn overlap on this line, so I can’t split the hits. | can't be read exactly |

### B4 · Miss Fortune · recording 14, 5-3 · f0 = 97750 (1629.167 s)

(-3,2) → Yorick (1,4). Violet dart diagonally down and right. Later tracks pass behind a wing, especially the third.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1629.417 / 1629.433 | 1629.750 / 1629.767–1629.783 | 20–21 | 4.0 | f18 (392,178) · f29 (474,273) | 44 appears | fairly sure |
| 2 | 1630.617 / 1630.633–1630.650 | 1630.933 / 1630.950–1630.983 | 18–21 | 4.0 | f91 (402,169) · f103 (495,286) | 48 appears | fairly sure |
| 3 | 1631.783 / 1631.800–1631.833 | 1632.133 / 1632.150–1632.183 | 19–23 | 4.0 | f161 (393,173) · f178 (519,317) | Purple flash under marks, number uncertain | can't be read exactly |
| Cast | 1635.617 / 1635.633–1635.700 | 1635.917 / 1635.933–1636.000 | 14–22 | ? | f396 (433,205) · f402 (494,251) | One purple shape from near the gun goes behind the wing. Blue squares, X and 31 in the group. Other round effects already present. Can't isolate the pinball or follow individual rebounds. | can't be read exactly |

### B5 · Varus · recording 5, 3-6 · f0 = 58858 (980.967 s)

Target Illaoi (1,5). Thin pink arrow traveling straight from the second column after Varus moves. The pink tail is still passing through the model at some of the earlier numbers.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 981.617 / 981.633 | 982.117 / 982.133 | 30 | 4.6 (-3,2)→(1,5) | f44 (428,195) · f60 (589,313) | White star | fairly sure |
| 2 | 983.050 / 983.067–983.083 | 983.567 / 983.583 | 30–31 | 4.6 (-3,2)→(1,5) | f129 (414,184) · f144 (568,296) | New star on Illaoi | fairly sure |
| 3 | 984.467 / 984.483 | 984.950 / 984.967–984.983 | 29–30 | 4.6 (-3,2)→(1,5) | f215 (418,188) · f228 (560,290) | Flash and 147 under gold ring | fairly sure |
| Cast | ? | 986.800 / 986.817–986.850 | ? | 4.6 (-3,2)→(1,5) | f340 (480,85) · f349 (569,219) | At least six dark shafts curve down from the top over Illaoi and the adjacent group. Flash under bars. First visible overhead around f339–340, no continuous track from bow. | can't be read exactly |
| Cast, last visible | ? | ? | ? | ? | f344 (530,102) · f351 (609,275) | Right side of same shower, disappears behind bars around f354–356. Can't order first and last release or separate individual hits. | can't be read exactly |

### B6 · Bard · recording 14, 4-3 · f0 = 72414 (1206.900 s)

(4,5) → Leona (0,4). Gold dart on the left of two orange tracks. Followed the one emerging at Bard's bar. The other starts at Mel.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1207.267 / 1207.283 | 1207.633 / 1207.650 | 22 | 3.6 | f28 (724,497) · f38 (643,382) | 26 appears | fairly sure |
| 2 | 1208.467 / 1208.483 | 1208.750 / 1208.767 | 17 | 3.6 | f96 (692,505) · f108 (636,363) | 26 appears | fairly sure |
| 3 | 1209.700 / 1209.717 | 1210.083 / 1210.100 | 23 | 3.6 | f173 (717,502) · f185 (631,336) | 36 appears | fairly sure |
| Cast | 1213.433 / 1213.450 | ? | ? | ? | f398 (713,594) · f423 (706,414) | One broad formation of small gold figures, at least twenty visible. Enters from below Bard and moves up through several units. Positions are the approximate middle of the formation. No single target, separable last launch or isolated contact. | can't be read exactly |

### B7 · Gnar · recording 14, 2-6 · f0 = 28934 (482.233 s)

(4,1) → Kennen (0,3). Small dark stones turning orange and a much larger rock. They travel up and right past Taric. Skipped the opener as Kennen was moving.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 483.617 / 483.633 | 484.217 / 484.233 | 36 | 4.0 | f90 (298,535) · f105 (402,430) | 17 appears after other stars | sure |
| 2 | 484.733 / 484.750–484.767 | 485.217 / 485.233 | 28–29 | 4.0 | f156 (337,571) · f174 (461,365) | Large rock, blue spark and 87 | fairly sure |
| 3 | 485.600 / 485.617 | 486.183 / 486.200 | 35 | 4.0 | f207 (273,560) · f232 (471,348) | 34 appears | sure |

**Cast** — No paid cast. The third attack of the fight (second row here) has the conspicuously larger projectile.

### B8 · Yunara · recording 5, 3-3 · f0 = 47555 (792.583 s)

(-3,7) → Illaoi (1,5). Gold arrow with pink tail. First track crosses a yellow model, then all three end at the same near front cell.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 792.883 / 792.900–792.917 | 793.283 / 793.300 | 23–24 | 4.0 | f21 (838,155) · f38 (684,317) | White flash | fairly sure |
| 2 | 793.867 / 793.883 | 794.250 / 794.267 | 23 | 4.0 | f82 (804,190) · f96 (726,290) | White flash | sure |
| 3 | 794.817 / 794.833–794.850 | 795.183 / 795.200–795.217 | 21–23 | 4.0 | f138 (824,173) · f152 (687,326) | Star grows behind other digits | fairly sure |

**Cast** — Glow at f146, no separate flight then. On the next arrow an extra gold point follows. At f196 both are visible, with the second above and to the right.

### B9 · Xayah · recording 6, 4-5 · f0 = 78246 (1304.100 s)

(4,7) → Leona (0,5). Needle with a thin orange double trail. Slightly different bends around the same diagonal. A large moving sphere and then orbiting discs cross it.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1304.250 / 1304.267 | 1304.600 / 1304.617 | 21 | 4.0 | f13 (912,509) · f25 (755,366) | 86 appears | fairly sure |
| 2 | 1305.000 / 1305.017–1305.033 | 1305.350 / 1305.367 | 20–21 | 4.0 | f57 (928,530) · f68 (765,377) | Health step and overlapping orange digits | fairly sure |
| 3 | 1305.517 / 1305.533–1305.550 | 1305.883 / 1305.900 | 21–22 | 4.0 | f89 (941,521) · f101 (768,346) | 89 appears | fairly sure |
| Cast | 1309.983 / 1310.000 | 1310.150 / 1310.167–1310.233 | 10–14 | ? | f356 (790,516) · f361 (703,411) | First feather leaves the outer row near Yuumi, curves into the group left of Yone. Orange numbers accumulate there. | can't be read exactly |
| Cast, last visible | 1310.417 / 1310.433–1310.467 | 1310.617 / 1310.633–1310.700 | 10–16 | ? | f384 (832,497) · f390 (688,427) | Final lower track to same group. Two curved ranks form separately from Xayah, over twenty tips visible at f353. Overlap at right and behind items prevents exact count, last contact and individual target assignment. | can't be read exactly |

### B10 · Yuumi · recording 6, 4-5 · f0 = 78246 (1304.100 s)

(4,6) → Leona (0,5). Thick orange head with a green tail, almost straight. First visible above Yuumi's bar considerably later than the first Mana gain.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1304.517 / 1304.533 | 1304.967 / 1304.983 | 27 | 3.6 | f30 (811,488) · f44 (750,394) | 18 appears | sure |
| 2 | 1305.950 / 1305.967–1305.983 | 1306.417 / 1306.433 | 27–28 | 3.6 | f116 (814,489) · f130 (748,403) | 18 appears | fairly sure |
| 3 | 1308.300 / 1308.317–1308.333 | 1308.750 / 1308.767 | 26–27 | 3.6 | f257 (817,485) · f270 (748,394) | 18 appears | fairly sure |
| Cast | 1304.933 / 1304.950–1304.983 | 1305.383 / 1305.400 | 25–27 | 3.6 | f55 (886,469) · f72 (760,310) | Two dark spinning shapes with green and yellow trails separate to opposite sides, then meet at Leona. Right path bends left. Blue 144, one disc visible above her. | fairly sure |
| Cast, last visible | 1304.950 / 1304.967–1305.000 | 1305.383 / 1305.400–1305.417 | 24–27 | 3.6 | f55 (801,569) · f72 (695,361) | Left path swings wide to the left and then upward. Same burst. No second distinct damage event visible. | fairly sure |

### B11 · Jhin · recording 14, 6-1 · f0 = 114490 (1908.167 s)

(-3,1) → Olaf (1,4). Blue streak with narrow bright tip. Followed the central one from Jhin, through a post and wing, to the front unit immediately left of Yorick.

| Shot | Leaves (s) | Lands (s) | Flight (frames) | Hexes | In flight | Evidence and limits | How sure |
|---|---|---|---|---|---|---|---|
| 1 | 1908.767 / 1908.783–1908.800 | 1909.067 / 1909.083 | 17–18 | 4.6 | f39 (324,174) · f52 (504,311) | Yellow burst and 52 nearby | fairly sure |
| 2 | 1909.300 / 1909.317–1909.333 | 1909.617 / 1909.633 | 18–19 | 4.6 | f73 (315,166) · f83 (451,270) | Bright yellow circle over existing note | fairly sure |
| 3 | 1909.933 / 1909.950–1909.967 | 1910.233 / 1910.250–1910.300 | 17–21 | 4.6 | f109 (322,174) · f119 (431,260) | New streak crosses digits, 32 in group, individual hit uncertain | can't be read exactly |

**Cast** — No paid cast seen. Several streaks follow one another from different heights.

## Method

I decoded the three local 1920×1080 recordings at 60 frames/s with OpenCV. For each round I sought to the nearest frame to the request's video time times 60, then read in sequence. Video frame numbers are zero-based. I kept the rectangle x = 356…1563, y = 40…799 locally, caching frames as quality 95 JPEGs. The board files supplied the opening cells. I followed subsequent steps and dashes on screen.

I inspected stills on a 50-pixel grid, then successive narrow strips rotated along each shot, with ticks every 50 original pixels. For small points I also compared each frame to five frames earlier, highlighting components changing by more than 45 in any color channel. I also checked cyan highlights in B2 and counted B3’s dark tracers across successive strips. I checked the candidate against the surrounding stills, following the bright head or the center of a ball or disc. For volleys I followed the earliest and latest distinguishable tracks, sometimes only part of a track. A shot can appear above a bar long after its Mana change. I used the first visible gap between the head and the model, ignoring a thin trailing line. I used the first attributable star, burst, Health step or new number at the other end. When other units fired at the same time I recorded the candidate cue and widened the bracket or left it unreadable.

For feet I used the projected cell centers from the reader's board_fit, with row 1 nearest the divide on the near side and row 0 across it. The board coordinates for (r,c) were (c − 1 + 0.5 on even rows, 0.866 × r), with no offset on odd rows. I took Euclidean distance and rounded once. These are distances between cells occupied during firing, independent of projectile height and path.

For ordinary shots without a path note I saw no clear turn, bend or abrupt speed change in the visible track. Perspective, animation, and hidden starts and ends make small speed changes hard to distinguish. For the curved spreads I could not resolve speed changes separately from turns.

## What was seen but not asked

The Mana step and first clear gap sometimes differ by several frames. In B10 the first step is at f11 and the first orange point above the bar at f26. In B3 the number on Sett can precede the broad white star.

## Corrections

None.
