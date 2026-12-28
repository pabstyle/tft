# 0026: first shots in two games, read a second time

Read by Codex (GPT-6), December 28, 2026. Request [0026](../requests/0026-first-shots-again.md).

**Blind:** Yes for the measurements. Before reading AGENTS.md I saw the latest merge subject on main (fe97f09, PR 117, branch sim/score-two-new-games). It gave no shot, target or score. I used the [0014 starts](0014-boards-of-two-new-games.md) and the starting boards. I did not read 0017, the earlier shot readings, discussion or predictions.

## Result

Both games are complete. The 26 rounds cover 45 shooters and 92 projectile traces. I was sure of the recipient in 22 traces and fairly sure in 56. In 14 traces I could not separate two candidates. Each row follows one projectile. Jhin has three visible heads per burst, labelled a–c. The two Lulu rows without a trace record what I saw before her staff animation changed. I included the second spear from Nidalee in game 15 round 6-6 because I could not tell whether the preceding form change counted as a cast.

**Times** are offsets from the round’s frame zero below. Each pair gives the preceding frame and the first frame of the change, followed by the video time of the latter in seconds. Add the offset to the base frame for the absolute frame number. For example, game 15 round 2-3 starts at 16795, so +33/34 means frames 16828 and 16829.

**Start** is the first frame I can distinguish the outgoing head. **End** is the first frame it is gone at contact. A question mark on Start means the launch is hidden and the time is only the first sighting. A question mark on End means I lost the projectile or could not isolate the impact. If a trace ends in dashes, End marks the first frame of the overlapping effect or the end of the search through it. The actual landing then cannot be timed. Visible transitions have ±1 frame uncertainty (16.7 ms). That bound does not apply to hidden events.

**Confidence** concerns the recipient. Two names joined by “or” are unresolved. The first hex is the starting hex. An arrow gives the occupied hex or the one approached at the end of the trace. A single hex means I saw no change of hex. “Near” marks uncertain footing. The last column describes the visible evidence and the nearby alternatives, including some just outside one hex.

**Traces** use original picture pixels, x rightward and y downward from the top left. Each line begins with a shot ID and the offset of its first sample. Read one entry per frame, left to right. A dash is a frame where I could not distinguish the head. Each trace stops one frame before End. The coordinates are approximate, typically ±5 px for a clear centre and ±10–15 px for a partial rim, glint or arrowhead.

### Game 15

Recording `2026-12-26 18-39-23.mp4` at 60 frames/s.

#### 15 · 2-3

[Starting board](../../vod-fights/blind_2026-12-26/2-3.json) · +0 = frame 16795 (279.917 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Ziggs1 | E41 | +33/34 (280.483) | +63/64 (280.983) ? | Kennen A15 | fairly sure | Pink-rimmed black ball arcs up, then drops through the upper Kennen's silhouette toward the green bar. Qiyana A16 stays a full column right. The bar hides contact. |
| Ziggs2 | E41 | +110/111 (281.767) | +140/141 (282.267) ? | Kennen A15 | fairly sure | Larger black centre takes the same arc. Qiyana A16 is right, Ekko A41 has come in on the left near E14. Neither is under the descending head. Last part behind bar and digits. |

<details>
<summary>Frame positions for game 15, round 2-3</summary>

```text
Ziggs1      +34   1209,202 1206,201 1199,199 1195,198 1191,196 1187,196 1182,195 1177,196
Ziggs1      +42   1173,197 1168,198 1162,200 1157,204 1152,208 1146,212 1140,218 1135,224
Ziggs1      +50   1129,231 1123,238 1117,246 1111,255 1105,264 1099,276 1094,286 1087,293
Ziggs1      +58   1080,307 1073,318 1068,331 1060,343 1056,357 1051,375
Ziggs2      +111  1202,206 1198,204 1196,202 1193,199 1189,197 1185,196 1181,196 1177,195
Ziggs2      +119  1173,195 1169,196 1165,198 1160,200 1156,203 1150,207 1146,212 1141,218
Ziggs2      +127  1136,225 1131,232 1125,239 1120,248 1114,257 1109,267 1104,279 1098,287
Ziggs2      +135  1091,298 1085,311 1080,324 1074,337 1067,348 1061,366
```

</details>

#### 15 · 3-2

[Starting board](../../vod-fights/blind_2026-12-26/3-2.json) · +0 = frame 41150 (685.833 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Syndra1 | A47 | +9/10 (686.000) | +36/37 (686.450) ? | Yorick E14 or Gragas E23→A15 | can't be read | Cyan dot goes under Gragas' barrel. It vanishes there, still pointing up-left toward Yorick. The 15 at +44 is on that line but I cannot follow the head through Gragas. Illaoi E24 near E15 is farther left beyond Yorick. |
| Syndra2 | A47 | +97/98 (687.467) | +130/131 (688.017) | Yorick E14 | fairly sure | Blue reappears above Gragas E23 now at A15 and goes on to Yorick's leg. Illaoi E24 on the left near E15 is beyond the end. A separate yellow arrow crosses higher up. |

<details>
<summary>Frame positions for game 15, round 3-2</summary>

```text
Syndra1     +10   1326,557 1313,551 1300,547 1289,543 1277,539 1264,535 1251,531 1239,527
Syndra1     +18   1226,523 1212,520 1199,517 1188,513 1177,508 1166,502 1154,494 1143,487
Syndra1     +26   1132,480 1121,473 1110,467 1100,460 1089,453 1077,446 1066,438 1055,431
Syndra1     +34   1044,423 1034,416 1023,408
Syndra2     +98   1304,577 1294,570 1284,565 1273,560 1262,555 1261,554 1241,543 1239,541
Syndra2     +106  1229,535 1219,529 1199,517 1197,516 1178,504 1177,503 1166,497 1152,490
Syndra2     +114  1136,483 1123,479 1111,475 1100,466 1090,459 1076,455 1068,447 1059,438
Syndra2     +122  1052,428 1042,419 1032,411 1023,403 - - - 978,369
Syndra2     +130  967,361
```

</details>

#### 15 · 5-1

[Starting board](../../vod-fights/blind_2026-12-26/5-1.json) · +0 = frame 92725 (1545.417 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Lucian1 | E41 | +14/15 (1545.667) | +27/28 (1545.883) ? | Yorick A15 | fairly sure | Pink fleck goes left of Mordekaiser A16 and into the flash on the right of Yorick's shield. I lose the last few pixels in white. Garen A44 approaching A24 is below-left. |
| Lucian2 | E41 | +94/95 (1547.000) | +109/110 (1547.250) ? | Yorick A15 | fairly sure | Same pink fleck, visible again at left edge of the right item strip and over the shield. Mordekaiser A16 is to its right. Garen A44 near A24 and the leaping Nidalee A47 above/right are off its end. |
| Neeko1 | E42 | +26/27 (1545.867) | +40/41 (1546.100) ? | Yorick A15 | fairly sure | Salmon light slopes down-left to the left item strip. Mordekaiser A16 is right of the strip and Garen A44 toward A24 is lower left. No separable contact through icons and flashes. |
| Neeko2 | E42 | +116/117 (1547.367) | +134/135 (1547.667) ? | Yorick A15 | fairly sure | Red light returns below the airborne Nidalee A47 bar, over Yorick's strip. Nidalee is crossing above, Mordekaiser A16 right and Garen A44 near A24 below-left. Slash covers the end. |
| Karthus1 | A45 | +29/30 (1545.917) | +64/65 (1546.500) | Leona E13 | fairly sure | Orange point from left staff tip curls right and rises through 96 to the red shield bearer. Rell E14 is left, K'Sante E12 right. Wukong E15 has moved farther left toward A14. |
| Karthus2 | A45 | +99/100 (1547.083) | +134/135 (1547.667) | Leona E13 | sure | Right-hand launch bends left then up into the burst on Leona. Rell E14 and K'Sante E12 flank that point by about a column each. Wukong is still farther left. |

<details>
<summary>Frame positions for game 15, round 5-1</summary>

```text
Lucian1     +15   1229,135 1218,154 1206,171 1193,189 1179,206 1166,225 1152,243 1141,262
Lucian1     +23   1130,280 1118,295 1106,310 1092,323 1080,341
Lucian2     +95   1195,134 1187,151 1178,169 1169,187 1155,205 1148,223 1138,240 1127,256
Lucian2     +103  1118,271 - 1096,301 1085,315 1076,328 - 1049,360
Neeko1      +27   1119,189 1112,199 1108,208 1103,218 1099,228 1094,238 1090,248 1085,257
Neeko1      +35   1081,268 1077,273 1069,291 1066,298 1062,307 1057,320
Neeko2      +117  1108,195 1106,197 1102,208 1098,219 1093,230 1090,237 - -
Neeko2      +125  - - - 1066,306 1064,311 1054,320 - -
Neeko2      +133  1045,360 1043,363
Karthus1    +30   1021,585 1024,579 1027,573 1030,568 1033,562 1036,557 1039,550 1042,544
Karthus1    +38   1044,538 1046,532 1049,526 1050,519 1053,514 1054,507 1055,500 1057,494
Karthus1    +46   1058,487 1059,480 1061,474 1061,467 1062,460 1063,453 1064,446 1064,439
Karthus1    +54   1066,434 1067,428 1067,423 1066,410 - - - 1063,372
Karthus1    +62   1063,368 1064,365 1063,354
Karthus2    +100  1114,549 1112,544 1110,539 1108,535 1107,530 1105,525 1103,520 1101,515
Karthus2    +108  1099,510 1097,504 1095,499 1092,494 1090,489 1089,483 1088,479 -
Karthus2    +116  - - - 1081,453 1076,444 1072,443 1070,440 1069,436
Karthus2    +124  1071,432 1072,423 1076,417 1075,408 1075,400 1075,393 1075,387 1064,382
Karthus2    +132  1072,376 1070,367 1070,366
```

</details>

#### 15 · 5-2

[Starting board](../../vod-fights/blind_2026-12-26/5-2.json) · +0 = frame 97170 (1619.500 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Seraphine1 | E41 | +18/19 (1619.817) | +52/53 (1620.383) | Yorick A15 | sure | Orange note passes the stationary pink ornament, comes out below the icons and enters Yorick's blue rim. Mordekaiser A16 right, Garen A44 toward A24 lower left. |
| Seraphine2 | E41 | +90/91 (1621.017) | +131/132 (1621.700) | Yorick A15 | sure | Note turns sharply around the shield edge then bends back left to the flash. Mordekaiser A16 is farther right and Garen A44 near A24 is left. Nidalee A47 passes high above the end. |
| Karthus1 | A45 | +27/28 (1619.967) | +66/67 (1620.617) | Lillia E13 | sure | Orange head goes up-right into Lillia under the pink ornament. K'Sante E14 left and Nasus E12 right are each a column off line. Leona E15 comes toward A14, farther left. |
| Karthus2 | A45 | +98/99 (1621.150) | +137/138 (1621.800) | Lillia E13 | sure | Orange head rises beside the right edge of Yorick and ends in the flash on Lillia. K'Sante E14 left, Nasus E12 right, Leona E15 near A14 well left. |

<details>
<summary>Frame positions for game 15, round 5-2</summary>

```text
Seraphine1  +19   1198,172 1193,178 1189,184 1189,186 1184,194 1180,200 1176,207 1171,213
Seraphine1  +27   1163,224 1159,230 1154,236 1153,238 1149,242 1139,256 1136,260 1134,264
Seraphine1  +35   1129,270 1123,277 1121,281 - - - - -
Seraphine1  +43   - - 1079,323 1070,342 1067,345 1063,350 1061,352 1053,362
Seraphine1  +51   1048,367 1047,369
Seraphine2  +91   1202,174 1198,179 1194,186 1193,187 1186,197 1182,205 1178,210 1176,214
Seraphine2  +99   1171,224 1170,224 1164,231 1159,237 1157,239 1154,246 - 1140,261
Seraphine2  +107  1136,268 1132,273 1128,279 1122,286 1119,289 - - 1100,311
Seraphine2  +115  1094,311 - 1076,331 1072,341 1071,342 1070,351 1071,361 1072,365
Seraphine2  +123  1077,381 1074,388 1074,391 1067,398 1063,399 1060,400 1049,410 1041,410
Seraphine2  +131  1034,419
Karthus1    +28   1012,597 1016,590 1016,588 1020,582 1027,571 1031,564 1031,561 1035,555
Karthus1    +36   1041,544 1044,538 1047,530 1049,524 1050,522 1055,510 1057,503 1059,498
Karthus1    +44   1062,491 1062,488 1065,477 1067,469 1069,462 1069,459 1071,452 1073,441
Karthus1    +52   1073,437 1075,426 1076,420 1077,413 1078,405 1079,399 1079,394 1079,387
Karthus1    +60   1082,377 1081,372 1084,362 1084,358 1085,352 1086,343 1086,335
Karthus2    +99   1104,544 1104,542 1102,538 1101,534 1100,530 1099,525 1098,521 1097,516
Karthus2    +107  1096,512 1096,507 1095,501 1095,496 1095,490 1094,484 1094,479 1093,473
Karthus2    +115  1093,467 1092,461 1091,455 1091,449 1091,448 1091,443 1089,436 1089,429
Karthus2    +123  1089,422 1088,415 1088,414 1087,407 1086,402 1085,396 1088,383 1088,380
Karthus2    +131  1086,373 1086,366 1085,359 1085,356 1085,354 1084,339 1085,342
```

</details>

#### 15 · 5-3

[Starting board](../../vod-fights/blind_2026-12-26/5-3.json) · +0 = frame 101405 (1690.083 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Jinx1 | E41 | +16/17 (1690.367) | +36/37 (1690.700) | Yorick A15 | fairly sure | Yellow crescent goes across Mordekaiser A16 (now E13) and emerges below him at +28. Blue star and a crossing spear on Yorick at +37. Garen A44 coming up on the right is off line. |
| Jinx2 | E41 | +73/74 (1691.317) | +91/92 (1691.617) ? | Yorick A15 | fairly sure | Crescent crosses Mordekaiser A16 at E13. The orange stroke continues below-left across the bubble. Garen A44 is still farther right. Blue star and white flash overlap. |
| Aurora1 | E43 | +21/22 (1690.450) | +34/35 (1690.667) ? | Yorick A15 | fairly sure | White rabbit drops straight down, behind coin then above Yorick's bar. Mordekaiser A16 at E13 is to the right, Garen A44 beyond him. Blue star from another line. Exact contact lost. |
| Aurora2 | E43 | +95/96 (1691.683) | +108/109 (1691.900) ? | Yorick A15 or Mordekaiser A16 at E13 | can't be read | Ears below the player label then a white circle just above the left item strip. Coin and 161 cover the end. Garen A44 is too far right. Nidalee A47 crosses high above the fight. Cannot tie the flash to this shot. |
| Mel1 | A46 | +22/23 (1690.467) | +46/47 (1690.867) ? | Shyvana E14 or Tibbers E23 | can't be read | Orange goes up-left under the spear, behind Garen and Yorick. Shyvana is on that diagonal, Tibbers immediately behind on the right. Gwen E34 near A14 and K'Sante E24 near E15 are left of it. Elise E33 is higher to the right. |
| Mel2 | A46 | +88/89 (1691.567) | +110/111 (1691.933) ? | Shyvana E14 or Tibbers E23 | can't be read | Orange goes up-left past +45, lost under 161 and the slash. Shyvana is on that diagonal, Tibbers immediately behind on the right. Gwen E34 near A14 and K'Sante E24 near E15 are left of it. Elise E33 is higher to the right. |

<details>
<summary>Frame positions for game 15, round 5-3</summary>

```text
Jinx1       +17   1177,223 1168,233 1159,244 1150,255 - - - -
Jinx1       +25   - - - 1093,329 1077,341 1078,343 - -
Jinx1       +33   - 1048,372 1041,379 1026,394
Jinx2       +74   1185,212 1179,222 1172,232 1164,243 1158,252 - - -
Jinx2       +82   1124,296 1116,305 1113,305 1106,313 - - 1083,355 1070,359
Jinx2       +90   1054,361 1044,369
Aurora1     +22   1015,216 1016,220 - - - - - -
Aurora1     +30   - - 1017,328 1017,330 1017,331
Aurora2     +96   1015,220 1015,240 1015,240 - - - - -
Aurora2     +104  - - 1017,329 1017,331 1018,333
Mel1        +23   1180,562 1175,557 1169,552 1162,547 1155,542 1147,537 1141,531 1133,526
Mel1        +31   1127,520 1120,514 1118,510 1105,498 1099,493 1093,486 1088,480 1088,480
Mel1        +39   - - - - 1042,434 1036,428 1033,423 1032,422
Mel2        +89   1222,555 1213,549 1204,545 1193,540 1185,535 1180,531 1166,523 1157,518
Mel2        +97   1149,511 1139,504 1131,499 1123,492 1113,485 1105,480 1097,475 1087,467
Mel2        +105  1080,460 1077,457 1069,449 1062,442 1054,435 1049,429
```

</details>

#### 15 · 5-5

[Starting board](../../vod-fights/blind_2026-12-26/5-5.json) · +0 = frame 107999 (1799.983 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Karthus1 | A45 | +28/29 (1800.467) | +63/64 (1801.050) ? | Leona E14 | fairly sure | Head rises behind Yorick then bends left at the blue rim. Vi E34 now E13 is right of that bend, K'Sante E15 near A14 left. Cannot isolate the final flash. |
| Karthus2 | A45 | +98/99 (1801.633) | +136/137 (1802.267) ? | Leona E14 | fairly sure | Right launch passes behind shield, pale point moving up-left by +132. Vi E34 near E13 is on the right under a different burst. K'Sante E15 near A14 is left. |

<details>
<summary>Frame positions for game 15, round 5-5</summary>

```text
Karthus1    +29   1005,605 1006,598 1008,592 1009,586 1010,579 1012,573 1012,566 1013,560
Karthus1    +37   1014,553 1015,546 1015,540 1016,534 1016,527 1016,521 1016,514 1016,506
Karthus1    +45   1015,500 1015,493 1014,485 1014,479 1013,471 1012,463 1012,457 1011,450
Karthus1    +53   1008,440 1008,438 1007,429 - - - - 998,389
Karthus1    +61   994,378 994,371 991,363
Karthus2    +99   1091,545 1087,541 1083,538 1079,533 1076,529 1072,525 1068,520 1066,516
Karthus2    +107  1062,510 1058,506 1055,501 1052,496 1049,491 1047,486 1044,481 1043,479
Karthus2    +115  1039,471 1038,469 1036,465 1033,459 1029,451 1028,447 1027,446 1023,441
Karthus2    +123  1023,441 - - - - - - -
Karthus2    +131  - 999,371 996,364 993,358 990,353 987,347
```

</details>

#### 15 · 5-6

[Starting board](../../vod-fights/blind_2026-12-26/5-6.json) · +0 = frame 112476 (1874.600 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Bard1 | E41 | +22/23 (1874.983) | +47/48 (1875.400) | Yorick A15 | fairly sure | Orange projectile crosses Jax and reaches the right edge of Yorick's bubble. Mordekaiser A26 stays down-right and Garen A34 at A23 is left and lower. Viego A43 near A24 comes in to the left below Yorick. |
| Bard2 | E41 | +93/94 (1876.167) | +116/117 (1876.550) ? | Yorick A15 | fairly sure | Another orange projectile appears beside the horn and ends at the green swirl on Yorick. Garen A34 at A23 and Viego A43 are left, Mordekaiser A26 down-right. Nidalee A47 is leaping above and to the right. |
| Jhin1a | E47 | +52/53 (1875.483) | +78/79 (1875.917) | Garen A34→A23 | sure | Gold oval on a purple line runs behind the bar of the blue swordsman under 53. Olaf A42 now A22 is a column left. Viego A43 near A24 and Yorick A15 are right. Rell A41 is still farther left. |
| Jhin1b | E47 | +58/59 (1875.583) | +82/83 (1875.983) ? | Garen A34→A23 | fairly sure | Next oval on the same line. Olaf A42 at A22 left, Viego A43 near A24 and Yorick A15 right. Sparks overlap on Garen at +83. |
| Jhin1c | E47 | +68/69 (1875.750) | +88/89 (1876.083) ? | Garen A34→A23 | fairly sure | Third tip runs behind the pointer toward the same body. Olaf A42 at A22 left, Viego A43 near A24 and Yorick A15 right. Last glint hard to separate. |
| Jhin2a | E47 | +116/117 (1876.550) | +142/143 (1876.983) | Garen A34→A23 | sure | The next burst crosses the bat and ends on Garen's coat. Olaf A42 near A22 left and Viego A43 near A24 right, neither under the white burst. |
| Jhin2b | E47 | +124/125 (1876.683) | +147/148 (1877.067) | Garen A34→A23 | fairly sure | Next point visible under the bar into the same coat. Olaf A42 near A22 left and Viego A43 near A24 right. |
| Jhin2c | E47 | +132/133 (1876.817) | +155/156 (1877.200) | Garen A34→A23 | fairly sure | Last visible point slips into his left side. Olaf A42 near A22 left and Viego A43 near A24 right. |

<details>
<summary>Frame positions for game 15, round 5-6</summary>

```text
Bard1       +23   1152,204 1148,212 1144,221 1140,229 1136,237 1132,245 1127,254 1123,262
Bard1       +31   1119,271 1109,280 1106,287 1103,292 - - - -
Bard1       +39   1069,339 1065,344 1057,353 1054,357 1046,366 1038,368 1030,384 1026,383
Bard1       +47   1020,390
Bard2       +94   1214,189 1204,201 1194,213 1185,223 1176,233 1165,244 1155,256 1147,263
Bard2       +102  1137,274 1124,286 1119,291 1113,297 1096,315 1094,316 - -
Bard2       +110  - 1060,351 1048,363 - 1036,375 1027,383 1019,391
Jhin1a      +53   661,251 668,262 675,271 682,280 683,282 - - -
Jhin1a      +61   - 725,336 726,341 737,358 744,366 747,371 754,381 768,399
Jhin1a      +69   775,408 783,417 - 799,437 - - - -
Jhin1a      +77   - -
Jhin1b      +59   655,248 663,258 669,264 676,273 678,279 691,291 - -
Jhin1b      +67   - 722,328 728,346 735,356 743,366 750,376 759,387 766,397
Jhin1b      +75   774,407 782,417 787,421 - 801,439 - - -
Jhin1c      +69   667,260 673,269 681,279 688,289 698,299 705,308 713,320 720,328
Jhin1c      +77   721,335 728,347 736,357 745,369 752,379 760,389 768,399 774,405
Jhin1c      +85   - - - -
Jhin2a      +117  646,246 660,251 666,260 674,269 681,278 687,287 694,296 701,306
Jhin2a      +125  708,316 715,327 721,339 727,346 736,357 742,365 743,366 750,375
Jhin2a      +133  757,385 767,398 777,407 785,414 - - - 817,450
Jhin2a      +141  829,460 -
Jhin2b      +125  660,249 671,265 676,273 682,281 691,291 699,301 699,307 706,318
Jhin2b      +133  714,327 722,339 731,350 739,361 741,362 748,372 757,384 770,396
Jhin2b      +141  782,405 792,412 - 805,438 812,449 819,458 826,467
Jhin2c      +133  655,246 665,259 672,266 680,277 682,284 690,294 699,306 710,319
Jhin2c      +141  718,327 729,337 731,350 745,362 755,371 767,385 772,395 780,405
Jhin2c      +149  787,414 - - 810,447 818,456 826,466 832,474
```

</details>

#### 15 · 6-1

[Starting board](../../vod-fights/blind_2026-12-26/6-1.json) · +0 = frame 119322 (1988.700 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Karthus1 | A44 | +28/29 (1989.183) | +53/54 (1989.600) ? | Leona E14 or K'Sante E15→A14 | can't be read | Up-right through 68 and the crossing sword, then lost over the two models. Lillia E13 and Vi E21 near A16 are to the right. Kennen E16 is beyond K'Sante on the left. |
| Karthus2 | A44 | +97/98 (1990.333) | +120/121 (1990.717) ? | Leona E14 or K'Sante E15→A14 | can't be read | Point goes up the right edge of 15, disappears in the green swirl after +117. Lillia E13 and Vi E21 near A16 are right, Kennen E16 farther left. Stationary orange marks above are not a continuous trace. |

<details>
<summary>Frame positions for game 15, round 6-1</summary>

```text
Karthus1    +29   906,579 910,573 912,569 915,558 921,553 926,550 929,545 933,540
Karthus1    +37   936,534 940,528 943,522 946,516 949,510 951,504 954,498 953,492
Karthus1    +45   954,488 957,485 962,481 - 969,457 971,451 973,447 975,442
Karthus1    +53   976,428
Karthus2    +98   1011,565 1011,564 1008,558 1005,553 1002,547 999,541 997,535 995,530
Karthus2    +106  994,528 991,518 989,511 987,505 986,499 985,493 984,487 984,481
Karthus2    +114  984,475 983,471 983,469 983,467 - - -
```

</details>

#### 15 · 6-2

[Starting board](../../vod-fights/blind_2026-12-26/6-2.json) · +0 = frame 122900 (2048.333 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Karthus1 | A44 | +28/29 (2048.817) | +55/56 (2049.267) ? | K'Sante E14 or Vi E15→A14 | can't be read | Follows right edge of Vi's glove toward the shield. Lost in the white hit. Kennen E13 is on the right. Dr. Mundo E16 and the large floating figure are left of the line, Lillia E12 farther right. |
| Karthus2 | A44 | +108/109 (2050.150) | +135/136 (2050.600) ? | K'Sante E14 or Vi E15→A14 | can't be read | Orange rises through 5 and behind the bar, with a sliver visible below it. Cannot follow it out of the crossing weapons. Kennen E13 right, Dr. Mundo E16 left, unidentified floating model above-left. Lillia E12 farther right. |

<details>
<summary>Frame positions for game 15, round 6-2</summary>

```text
Karthus1    +29   898,584 902,578 907,572 910,567 915,558 919,552 923,549 927,544
Karthus1    +37   931,539 934,532 938,526 941,520 944,514 947,508 950,502 953,495
Karthus1    +45   955,488 958,482 961,475 963,468 965,462 967,455 969,448 971,441
Karthus1    +53   972,436 974,429 971,420
Karthus2    +109  1000,551 998,547 996,544 995,539 994,535 992,531 991,527 990,522
Karthus2    +117  988,517 988,512 986,508 985,502 984,498 984,493 983,488 982,483
Karthus2    +125  981,479 982,476 982,468 982,462 - - 977,437 977,437
Karthus2    +133  979,432 979,424 -
```

</details>

#### 15 · 6-3

[Starting board](../../vod-fights/blind_2026-12-26/6-3.json) · +0 = frame 126557 (2109.283 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Karthus1 | A44 | +28/29 (2109.767) | +56/57 (2110.233) ? | K'Sante E14 or Vi E15→A14 | can't be read | Visible into the blue bubble behind Vi's arm before white sparks. Lillia E13 is right. Dr. Mundo E16 is well left. Large floating model above the end. Nasus E12 farther right. |
| Karthus2 | A44 | +108/109 (2111.100) | +135/136 (2111.550) ? | K'Sante E14 or Vi E15→A14 | can't be read | Point rises behind digits and the green bar. Both models overlap. Lillia E13 right, Dr. Mundo E16 left, unidentified floating model above. Nasus E12 outside the cluster on the right. |

<details>
<summary>Frame positions for game 15, round 6-3</summary>

```text
Karthus1    +29   902,581 906,575 910,570 913,565 918,555 922,551 926,547 929,542
Karthus1    +37   933,536 937,531 940,524 943,518 946,512 946,511 952,500 952,499
Karthus1    +45   955,492 957,486 962,473 964,467 966,461 968,454 970,446 971,440
Karthus1    +53   973,432 973,431 975,428 971,413
Karthus2    +109  1019,568 1017,563 1014,558 1011,553 1009,548 1007,543 1004,538 1005,535
Karthus2    +117  1000,528 998,522 996,517 996,514 992,504 992,502 991,496 989,491
Karthus2    +125  988,485 986,480 986,476 985,469 985,463 - - -
Karthus2    +133  982,436 978,431 -
```

</details>

#### 15 · 6-5

[Starting board](../../vod-fights/blind_2026-12-26/6-5.json) · +0 = frame 131419 (2190.317 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Karthus1 | A44 | +28/29 (2190.800) | +56/57 (2191.267) ? | K'Sante E14 | fairly sure | Up-right past the black coat, into the shield column on the right of Lillia E15 at A14. Vi E13 is right. Rakan E23 is behind the shield, Mundo E12 farther right and Nasus E16 left. Icons cover the end. |
| Karthus2 | A44 | +108/109 (2192.133) | +139/140 (2192.650) ? | K'Sante E14 | fairly sure | Rises almost vertically to the same shield by the right end of the green bar. Lillia E15 at A14 left, Vi E13 right, Rakan E23 higher, Mundo E12 and Nasus E16 wider. Yellow flashes obscure contact. |

<details>
<summary>Frame positions for game 15, round 6-5</summary>

```text
Karthus1    +29   892,588 898,582 902,576 907,571 910,565 915,557 919,552 923,546
Karthus1    +37   928,540 932,535 939,523 942,517 942,516 945,510 948,503 952,499
Karthus1    +45   955,495 954,482 956,481 960,479 966,457 967,454 969,450 971,442
Karthus1    +53   972,435 974,428 975,425 977,420
Karthus2    +109  989,547 988,546 987,539 986,538 985,534 984,526 983,523 982,521
Karthus2    +117  981,513 981,508 980,504 979,499 979,498 978,493 978,488 978,484
Karthus2    +125  977,476 978,470 978,465 978,459 978,453 978,447 978,441 977,433
Karthus2    +133  978,427 978,425 978,413 979,406 979,403 979,396 978,386
```

</details>

#### 15 · 6-6

[Starting board](../../vod-fights/blind_2026-12-26/6-6.json) · +0 = frame 135262 (2254.367 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Karthus1 | A44 | +28/29 (2254.850) | +59/60 (2255.367) | Lillia E15→A14 | sure | Orange head turns left under 45 and comes out on Lillia immediately before the white flash. Jax E14 and Vi E13 right. Nasus E16 left. K'Sante E41 arriving from above is higher. |
| Karthus2 | A44 | +108/109 (2256.183) | +136/137 (2256.650) ? | Lillia E15→A14 | fairly sure | Head comes left across the gold ray then reappears beside 45 under Lillia. Jax E14 right, Vi E13 farther right, Nasus E16 left. K'Sante E41 above-left. Yellow impact covers tip. |
| Nidalee1 | A47 | +16/17 (2254.650) | +32/33 (2254.917) | Dr. Mundo E12→A16 | sure | Spear passes over Mordekaiser. Tip disappears into the large pink body under the shield, 64 appears. Vi E13 is a column left. Rakan E11 right. Leona E42 still farther up. |
| Nidalee2 | A47 | +69/70 (2255.533) | +83/84 (2255.767) | Dr. Mundo E12→A16 | fairly sure | Another spear after the shape change at +68. It crosses Mordekaiser toward Mundo’s belly and 42. Vi E13 is left, Rakan E11 and Leona E42 right or above. Whether this qualifies as pre-cast is unclear. |

<details>
<summary>Frame positions for game 15, round 6-6</summary>

```text
Karthus1    +29   900,579 903,574 906,568 905,565 910,557 913,552 915,547 917,541
Karthus1    +37   919,536 921,530 922,524 923,518 925,512 925,506 925,499 925,497
Karthus1    +45   924,487 919,475 916,469 914,464 913,459 913,454 913,447 912,439
Karthus1    +53   910,432 909,430 908,425 901,411 900,408 906,413 906,413
Karthus2    +109  1010,566 1005,562 1001,557 995,553 990,551 986,546 981,542 977,539
Karthus2    +117  972,534 970,532 967,528 969,515 965,510 952,503 950,501 949,499
Karthus2    +125  944,491 941,484 936,475 - - - 931,452 928,445
Karthus2    +133  925,433 924,426 924,418 924,417
Nidalee1    +17   1308,559 1294,543 1284,529 1274,515 1262,498 1250,482 1238,466 1227,450
Nidalee1    +25   1216,435 - - - - - 1170,395 1170,395
Nidalee2    +70   1305,584 1292,566 1280,550 1263,534 1252,512 1238,492 1226,476 1210,458
Nidalee2    +78   1196,441 1184,425 - - - -
```

</details>

### Game 16

Recording `2026-12-26 19-34-51.mp4` at 60 frames/s.

#### 16 · 3-2

[Starting board](../../vod-fights/blind_2026-12-26b/3-2.json) · +0 = frame 5693 (94.883 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Ziggs1 | A47 | +31/32 (95.417) | +52/53 (95.767) | Elise E13→A16 | sure | Black ball with pink tail moves left into Elise's right side. Sett E14 at A15 and Amumu E15 near A14 are farther left. The ball descending from above at +55 is separate. |
| Ziggs2 | A47 | +100/101 (96.567) | +126/127 (97.000) | Elise E13→A16 | sure | Large ball fades inside Elise before the white burst at +128. Sett E14 at A15 is a column left, Amumu E15 beyond him. Another ball enters from the top again. |

<details>
<summary>Frame positions for game 16, round 3-2</summary>

```text
Ziggs1      +32   1320,599 1314,579 1308,560 1301,543 1295,526 1288,510 1281,497 1274,481
Ziggs1      +40   1267,466 1260,455 1252,446 1245,437 1243,434 1236,426 1227,418 1219,412
Ziggs1      +48   1209,406 1201,401 1193,398 1184,394 1176,394
Ziggs2      +101  1323,600 1319,582 1313,565 1306,549 1301,533 1291,513 1291,513 1278,487
Ziggs2      +109  1270,474 1270,471 1257,451 1255,450 1247,442 1233,431 1224,427 1216,415
Ziggs2      +117  1209,412 1207,416 1199,412 1190,409 1182,407 1174,405 1166,405 1157,405
Ziggs2      +125  1148,405 1140,406
```

</details>

#### 16 · 3-3

[Starting board](../../vod-fights/blind_2026-12-26b/3-3.json) · +0 = frame 10232 (170.533 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Lulu1 | A46 | +23/24 (170.933) ? | +41/42 (171.233) ? | Annie E12→A17 | fairly sure | Orange point rises beside Taric's hammer and goes under the rightmost flash. Braum E13 at A16 is left. Gragas E11 walks behind Braum to the left, Olaf E14 is farther left. Digits hide the end. |
| Lulu2 | A46 | +92/93 (172.083) | +112/113 (172.417) | Annie E12→A17 | fairly sure | Orange emerges just left of the hammer and runs up to the burst on the little girl. Braum E13 at A16 left, Olaf E14 and Gragas E11 beyond him. |

<details>
<summary>Frame positions for game 16, round 3-3</summary>

```text
Lulu1       +24   1234,578 1234,571 1235,564 1236,557 1236,550 1237,542 1238,537 1239,532
Lulu1       +32   1239,526 1240,517 1245,500 1243,502 1245,486 1248,480 1248,476 -
Lulu1       +40   1247,458 1249,454
Lulu2       +93   1235,575 1236,572 1239,567 1240,558 1240,544 1240,542 1241,537 1244,521
Lulu2       +101  - - 1245,506 1248,492 1249,481 1250,477 1251,469 1254,462
Lulu2       +109  1255,455 1256,449 1255,445 1259,438
```

</details>

#### 16 · 3-6

[Starting board](../../vod-fights/blind_2026-12-26b/3-6.json) · +0 = frame 21670 (361.167 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Ashe1 | A46 | +11/12 (361.367) | +25/26 (361.600) | Gragas E12→A17 | fairly sure | Arrow runs up the right edge of Taric's shield into the barrel carrier's flash. Annie E13 at A16 is to the left. Olaf E11 has run left behind her. Braum E14 is still farther left. |
| Ashe2 | A46 | +68/69 (362.317) | +80/81 (362.517) ? | Gragas E12→A17 | fairly sure | Same line up the right side. Hammer, shield and flame cover the point. Annie E13 at A16 left, Braum E14 beyond her. Olaf E11 has crossed away to the left. |
| Ziggs1 | A47 | +32/33 (361.717) | +68/69 (362.317) | Olaf E11 passing E13 toward E14 | fairly sure | Ball comes out above Gragas E12 at A17, crosses Annie E13 at A16 and continues above Braum E14 near A15 to the running axes. Illaoi E15 below-left near A14. Flash on the runner at +70. |
| Ziggs2 | A47 | +100/101 (362.850) | +135/136 (363.433) | Olaf E11 near A23 | fairly sure | Ball goes below Braum E14 near A15, past the left side of the bubble and across Illaoi E15 near A14 to the runner. Annie E13 at A16 and Gragas E12 at A17 well behind. Feet are moving, exact destination unclear. |

<details>
<summary>Frame positions for game 16, round 3-6</summary>

```text
Ashe1       +12   1231,563 1232,555 1231,541 1231,518 1233,512 1235,508 1234,492 1234,480
Ashe1       +20   1236,480 1242,462 1244,449 - - -
Ashe2       +69   1227,564 1228,555 1231,542 1233,529 1235,516 1238,504 1241,490 1244,477
Ashe2       +77   1247,462 - - -
Ziggs1      +33   1329,608 1325,591 1320,573 1314,555 1308,539 1301,523 1293,509 -
Ziggs1      +41   1277,491 1269,480 1260,471 - - - - 1219,405
Ziggs1      +49   1209,396 1199,388 1189,380 1179,374 1169,367 1158,360 - -
Ziggs1      +57   1129,349 1119,344 1108,340 1096,337 1085,334 1074,334 1061,334 1042,336
Ziggs1      +65   1030,335 1019,333 1011,333 -
Ziggs2      +101  1319,634 1310,617 1298,605 1288,592 1279,579 1268,567 1257,554 1245,543
Ziggs2      +109  1233,533 1221,523 1208,513 1196,504 1183,496 1171,490 1157,482 1146,474
Ziggs2      +117  - - - 1092,451 1080,444 - 1053,444 1035,446
Ziggs2      +125  1020,446 1004,446 993,445 979,448 964,454 949,459 934,462 921,466
Ziggs2      +133  907,471 898,481 893,483
```

</details>

#### 16 · 4-1

[Starting board](../../vod-fights/blind_2026-12-26b/4-1.json) · +0 = frame 28365 (472.750 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Syndra1 | A37 | +8/9 (472.900) | +22/23 (473.133) | Nasus E12→A16 | fairly sure | Cyan dot reappears after the gold glare and enters the blue coat. Olaf E13 goes behind him to A17 on the right. Gragas E14 near A15 is left. Flash at +24. |
| Syndra2 | A37 | +74/75 (474.000) | +88/89 (474.233) ? | Nasus E12→A16 | fairly sure | Dot bends up-left past the fire toward the same coat. Glare at the item strip. Olaf E13 at A17 right, Gragas E14 near A15 left. |
| Ziggs1 | A47 | +30/31 (473.267) | +52/53 (473.633) ? | Nasus E12→A16 or Olaf E13→A17 | can't be read | Pink rim visible above the bar between them, then lost in yellow light. Olaf is to the right of the last part and Nasus just left. Gragas E14 near A15 is a column beyond Nasus. |
| Ziggs2 | A47 | +99/100 (474.417) | +125/126 (474.850) | Nasus E12→A16 | fairly sure | Rim comes out below the items on Nasus's sleeve. White spark there at +127. Olaf E13 at A17 is right of the reappearance. Gragas E14 near A15 is left. |

<details>
<summary>Frame positions for game 16, round 4-1</summary>

```text
Syndra1     +9    1264,471 1251,473 1250,470 - - - - -
Syndra1     +17   - 1181,434 1167,431 1166,432 1155,418 1149,416
Syndra2     +75   1238,499 1234,496 1228,493 1222,490 1216,485 1210,480 1202,466 -
Syndra2     +83   - - 1177,445 1170,436 1162,425 1161,425
Ziggs1      +31   1319,606 1313,586 1307,567 1301,549 1295,530 1287,514 1280,501 1273,486
Ziggs1      +39   1266,471 1260,458 1253,445 1246,435 - - - -
Ziggs1      +47   - - 1191,403 1181,397 1177,397 1171,397
Ziggs2      +100  1323,606 1319,588 1314,570 1308,552 1302,536 1296,520 1292,504 1282,492
Ziggs2      +108  1275,479 1268,466 1261,453 1253,444 1245,436 - - -
Ziggs2      +116  - 1206,413 1199,412 1190,406 1181,401 1175,401 1168,402 1162,403
Ziggs2      +124  1153,405 1142,405
```

</details>

#### 16 · 4-2

[Starting board](../../vod-fights/blind_2026-12-26b/4-2.json) · +0 = frame 33270 (554.500 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Syndra1 | A37 | +8/9 (554.650) | +29/30 (555.000) | Shyvana E13 | sure | Cyan point clears the bar into the white hit on the grey model. Annie E14 near A15 is below-left and Rell E15 near A14 farther left. |
| Syndra2 | A37 | +72/73 (555.717) | +90/91 (556.017) ? | Shyvana E13 | fairly sure | Dot comes out of a flash above the shield bearer and goes up through 75. Annie E14 near A15 left and lower, Rell E15 near A14 beyond her. Last point blends with other effects. |
| Lulu1 | A45 | +19/20 (554.833) | +48/49 (555.317) | Shyvana E13 | fairly sure | Orange rises through the hammer, reappears above the item row and ends on the grey figure. Annie E14 near A15 and Rell E15 near A14 both left of the vertical. |
| Lulu2 | A45 | +82/83 (555.883) | +109/110 (556.333) ? | Shyvana E13 | fairly sure | Orange at the upper edge of the bar moves into 75. Annie E14 near A15 stands left, Rell E15 near A14 farther left. End masked by digits. |
| Ashe1 | A46 | +8/9 (554.650) | +26/27 (554.950) ? | Shyvana E13 | fairly sure | Arrow goes up-left through the shield, pointing at Shyvana above the bar. Annie E14 near A15 is below-left. Rell E15 near A14 farther left. Crosses the cyan shot. |
| Ashe2 | A46 | +55/56 (555.433) | +71/72 (555.700) ? | Shyvana E13 | fairly sure | Tip visible against grass then the hammer. Short blue line above the icons ends under Shyvana. Annie E14 near A15 and Rell E15 near A14 both left. No clean contact. |
| Ziggs1 | A47 | +29/30 (555.000) | +56/57 (555.450) | Shyvana E13 | fairly sure | Ball reappears above the bar on Shyvana's right in a white burst. Annie E14 near A15 lower left and Rell E15 near A14 farther left. |
| Ziggs2 | A47 | +94/95 (556.083) | +125/126 (556.600) | Shyvana E13 | sure | Larger ball clears the bar and runs across Shyvana's shoulder into the pink flash. Annie E14 near A15 lower left and Rell E15 near A14 farther left. |

<details>
<summary>Frame positions for game 16, round 4-2</summary>

```text
Syndra1     +9    1261,479 1252,475 1241,474 1233,469 1224,464 1215,460 1206,455 1198,450
Syndra1     +17   1189,444 1180,438 1172,432 1164,425 1163,424 1154,417 1145,409 -
Syndra1     +25   - 1115,379 1106,378 1099,357 1091,346
Syndra2     +73   1225,484 1218,480 1210,476 1210,475 1202,471 1201,469 1185,460 1178,454
Syndra2     +81   1170,448 1161,441 1154,434 - - - 1126,396 1113,392
Syndra2     +89   1106,383 1105,368
Lulu1       +20   1087,572 1087,572 1086,556 1086,549 1086,542 1086,535 1086,532 1085,525
Lulu1       +28   1084,517 1084,509 1086,502 1087,494 1085,486 1083,474 1084,472 1086,467
Lulu1       +36   1086,465 - - - - - - 1086,396
Lulu1       +44   1086,388 1085,380 1085,377 1086,362 -
Lulu2       +83   1086,571 1086,563 1086,561 1086,554 1086,542 1086,539 1086,535 1085,524
Lulu2       +91   1085,511 1085,510 1085,502 1085,495 1085,489 1085,487 1084,469 1084,460
Lulu2       +99   - - - - - - 1082,394 1082,389
Lulu2       +107  1081,380 1081,371 1082,365
Ashe1       +9    1169,549 1166,542 1155,522 1143,509 1140,497 1137,486 1133,472 1128,460
Ashe1       +17   1124,449 1120,438 - - - 1102,392 1098,380 1097,364
Ashe1       +25   - -
Ashe2       +56   1185,552 1179,542 1172,530 1166,517 1160,505 1154,493 1148,481 1141,469
Ashe2       +64   1135,457 1129,445 - - - - 1105,390 1100,379
Ziggs1      +30   1312,601 1306,583 1299,566 1292,549 1285,533 1278,517 1271,502 1263,488
Ziggs1      +38   1263,488 1247,463 1247,463 1239,450 1229,438 1212,421 1212,419 1195,405
Ziggs1      +46   1187,397 1186,397 1174,383 1166,373 - - - 1136,371
Ziggs1      +54   1126,369 1121,354 1106,357
Ziggs2      +95   1316,611 1313,595 1307,577 1300,561 1294,548 1287,533 1277,517 1269,502
Ziggs2      +103  1266,488 1259,477 1251,465 1243,454 1236,443 1228,433 1220,424 1212,415
Ziggs2      +111  1204,405 1196,398 1188,390 1174,379 1172,375 1166,370 1158,370 1148,365
Ziggs2      +119  1142,356 1134,348 1126,343 1118,339 1111,336 1104,334 1097,332
```

</details>

#### 16 · 4-5

[Starting board](../../vod-fights/blind_2026-12-26b/4-5.json) · +0 = frame 43625 (727.083 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Ashe1 | A46 | +10/11 (727.267) | +24/25 (727.500) | Galio E12→A17 | fairly sure | Blue arrow rises on the right and the white hit is on the winged figure. Yorick E13 near A16 left. Locke E11 runs away to the left behind them. A cyan dot crosses separately. |
| Ashe2 | A46 | +56/57 (728.033) | +70/71 (728.267) | Galio E12→A17 | fairly sure | Tip goes through 16 toward the flash on the right wing. Yorick E13 at A16 left, the Idol E14 and Locke E11 farther left. Digits hide the tip before the flash. |
| Ziggs1 | A47 | +28/29 (727.567) | +45/46 (727.850) | Galio E12→A17 | sure | Black sphere stays right of Yorick E13 near A16 and disappears inside the white coat. Locke E11 has crossed behind them to the left. Pink trail persists. |
| Ziggs2 | A47 | +94/95 (728.667) | +118/119 (729.067) | Galio E12→A17 | sure | Large sphere crosses 129 and fades in the same coat. Yorick E13 at A16 left and the Idol E14 above-left, Locke E11 well beyond both. |

<details>
<summary>Frame positions for game 16, round 4-5</summary>

```text
Ashe1       +11   1234,553 1233,538 1235,524 1246,520 1244,500 - - 1256,460
Ashe1       +19   1257,458 1255,448 1257,434 - - -
Ashe2       +57   1234,557 1237,545 1239,533 1242,521 1244,509 1247,497 1246,482 -
Ashe2       +65   - 1256,456 1259,445 - - -
Ziggs1      +29   1338,608 1337,602 1336,581 1334,566 1334,555 1330,532 1328,514 1323,496
Ziggs1      +37   1321,483 1317,471 1311,459 1306,452 1305,449 1297,444 1289,441 1288,441
Ziggs1      +45   1286,428
Ziggs2      +95   1341,592 1341,592 1338,552 1335,538 1332,521 1329,505 1324,490 1321,488
Ziggs2      +103  1319,475 1312,459 1307,451 1301,444 1298,441 1296,438 1285,434 1279,432
Ziggs2      +111  1273,430 1265,430 1264,429 1258,426 1255,423 1253,422 1249,419 1245,415
```

</details>

#### 16 · 4-6

[Starting board](../../vod-fights/blind_2026-12-26b/4-6.json) · +0 = frame 47768 (796.133 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Lulu1 | A36 | +22/23 (796.517) ? | +35/36 (796.733) | Galio E12→A16 | sure | Orange head comes up through 17 and bursts on the winged body. Olaf E13 left, Locke E14 farther left, both above the endpoint. |
| Lulu2 | A36 | — | — | No second visible before cast | fairly sure | Staff swings out to the right and gold stars appear by +109. I could not separate another orange launch before that animation. The blue dot belongs to Syndra. |
| Ziggs1 | A44 | +30/31 (796.650) | +51/52 (797.000) | Yorick E15→A14 | sure | Black dot turns across the shovel bearer's belt and vanishes there. Locke E14 is above-right, Olaf E13 farther right. White spark at +54. |
| Ziggs2 | A44 | +94/95 (797.717) | +115/116 (798.067) | Yorick E15→A14 | sure | Second dot comes up the same leg and vanishes into the belt. Locke E14 behind and right, Olaf E13 beyond him. |
| Syndra1 | A45 | +9/10 (796.300) | +32/33 (796.683) ? | Olaf E13 | fairly sure | Cyan emerges beyond the drums, then behind the axe carrier. Locke E14 to the left, Galio E12 at A16 below-right. Icons obscure the end. |
| Syndra2 | A45 | +83/84 (797.533) | +106/107 (797.917) | Olaf E13 | sure | Cyan rises past 55 into the legs below the axes. Galio E12 at A16 on the right and Locke E14 left are outside the vertical. |

<details>
<summary>Frame positions for game 16, round 4-6</summary>

```text
Lulu1       +23   1148,506 1147,498 1146,491 1139,479 1142,474 1142,463 1140,457 1138,453
Lulu1       +31   1138,443 1137,434 1137,422 1136,413 1136,412
Ziggs1      +31   947,599 945,573 942,551 939,528 937,510 935,488 934,470 935,456
Ziggs1      +39   930,445 928,435 925,428 928,422 925,416 926,409 922,402 919,400
Ziggs1      +47   917,398 917,396 915,393 914,392 913,389
Ziggs2      +95   959,614 957,591 954,571 951,551 949,533 946,515 943,499 943,499
Ziggs2      +103  938,468 935,454 933,442 930,432 927,422 923,415 920,410 918,403
Ziggs2      +111  915,401 914,397 912,395 910,389 907,386
Syndra1     +10   1126,555 1124,543 1120,538 1116,531 1114,524 1109,517 1103,502 1103,502
Syndra1     +18   1100,494 1097,487 - - 1084,457 1083,455 1083,447 1080,437
Syndra1     +26   1076,430 1071,419 - - - 1060,382 1062,370
Syndra2     +84   1080,555 1080,549 1080,543 1080,537 1080,529 1080,522 1079,514 1079,505
Syndra2     +92   1082,496 1079,489 1079,482 1079,473 1078,465 1079,455 1080,446 1079,438
Syndra2     +100  1078,429 1078,419 1078,404 1078,398 1078,387 1078,376 1078,365
```

</details>

#### 16 · 5-1

[Starting board](../../vod-fights/blind_2026-12-26b/5-1.json) · +0 = frame 54316 (905.267 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Lulu1 | A42 | +20/21 (905.617) | +42/43 (905.983) | Galio E17→A12 | fairly sure | Orange point goes behind 235 and up the left side of Taric to the winged unit. Braum E15 is well right. No other enemy within one hex of that end. |
| Lulu2 | A42 | — | — | No second visible before cast | fairly sure | The staff turns left toward Ashe, with stars and a green flare by +116. No separate orange head on the Galio line. A blue arrow comes from farther left. |

<details>
<summary>Frame positions for game 16, round 5-1</summary>

```text
Lulu1       +21   696,574 693,563 693,563 693,559 692,550 690,540 689,535 688,528
Lulu1       +29   688,524 686,514 685,507 685,504 682,492 681,482 679,475 677,469
Lulu1       +37   676,466 - 676,455 675,448 673,440 671,433
```

</details>

#### 16 · 5-3

[Starting board](../../vod-fights/blind_2026-12-26b/5-3.json) · +0 = frame 62992 (1049.867 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Mel1 | E46 | +22/23 (1050.250) | +51/52 (1050.733) | Annie A14 | sure | Orange streak goes down-right into the little girl under 42. Taric A22 and Renekton A21 are left of the line, Taric also lower. |
| Mel2 | E46 | +72/73 (1051.083) | +101/102 (1051.567) | Annie A14 | sure | Orange clears the crossing body and reaches Annie's white flash. Taric A22 and Renekton A21 remain left. |

<details>
<summary>Frame positions for game 16, round 5-3</summary>

```text
Mel1        +23   726,172 729,180 737,188 741,195 746,204 751,212 756,220 761,229
Mel1        +31   766,236 771,244 776,252 781,260 786,268 791,276 797,285 802,292
Mel1        +39   808,299 814,308 819,315 825,323 831,331 837,339 842,346 847,353
Mel1        +47   851,358 859,367 860,370 867,381 872,388
Mel2        +73   722,179 727,185 732,192 737,201 742,208 747,215 752,222 758,230
Mel2        +81   763,237 768,245 775,253 779,259 785,266 790,274 796,281 800,287
Mel2        +89   806,295 812,303 815,307 819,312 822,315 - 845,346 846,349
Mel2        +97   855,359 863,369 868,375 872,380 880,389
```

</details>

#### 16 · 5-5

[Starting board](../../vod-fights/blind_2026-12-26b/5-5.json) · +0 = frame 68482 (1141.367 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Syndra1 | A31 | +7/8 (1141.500) | +31/32 (1141.900) | Shyvana E14 | fairly sure | Cyan crosses Zac and runs into the near side of Shyvana's model. K'Sante E24 near E15 left, Tibbers E23 moving to A15 right. Gwen E34 and Elise E35 are above the line. |
| Syndra2 | A31 | +62/63 (1142.417) | +85/86 (1142.800) | Shyvana E14 | fairly sure | Dot continues past K'Sante E24 near E15 through 33 to a flash under Shyvana. Tibbers E23 at A15 right, Gwen E34 above and Elise E35 beyond K'Sante on the left. |
| Ashe1 | A41 | +5/6 (1141.467) | +23/24 (1141.767) ? | Shyvana E14 | fairly sure | Blue arrow comes out above the bar pointing into Shyvana. K'Sante E24 near E15 left of that tip and Tibbers E23 approaching A15 right. Gwen E34 higher, Elise E35 well left. Multiple white hits. |
| Ashe2 | A41 | +45/46 (1142.133) | +64/65 (1142.450) ? | Shyvana E14 | fairly sure | Tip crosses the yellow hammer and 88. K'Sante E24 near E15 left, Tibbers E23 at A15 right. Gwen E34 higher, Elise E35 farther left. Tip lost in the flash. |
| Lulu1 | A42 | +18/19 (1141.683) | +42/43 (1142.083) ? | Shyvana E14 | fairly sure | Orange crosses the yellow board and reappears just below Shyvana. K'Sante E24 near E15 is left, Tibbers E23 toward A15 right. Gwen E34 higher, Elise E35 farther left. White bursts overlap. |
| Lulu2 | A42 | +80/81 (1142.717) | +109/110 (1143.200) | Shyvana E14 | fairly sure | Orange visible through the burst and above Annie, ending just below Shyvana. K'Sante E24 near E15 left, Tibbers E23 at A15 right. Gwen E34 higher, Elise E35 well left. |
| Ziggs1 | A47 | +27/28 (1141.833) | +59/60 (1142.367) ? | Shyvana E14 or Tibbers E23→A15 | can't be read | Black ball moves left behind Tibbers's two items. It is still heading toward Shyvana when hidden. K'Sante E24 near E15 is beyond Shyvana, Gwen E34 higher and Annie E33 to the right below the arc. |
| Ziggs2 | A47 | +93/94 (1142.933) | +124/125 (1143.450) ? | Shyvana E14 or Tibbers E23→A15 | can't be read | Larger ball again disappears into the icons above Tibbers's head, on the line to Shyvana. K'Sante E24 near E15 beyond them, Gwen E34 higher. Annie E33 is right and lower. |

<details>
<summary>Frame positions for game 16, round 5-5</summary>

```text
Syndra1     +8    600,511 612,506 624,501 635,497 647,489 660,487 668,484 681,476
Syndra1     +16   693,472 706,469 719,466 732,466 743,460 756,458 767,452 779,446
Syndra1     +24   790,439 802,432 814,427 826,422 837,416 850,408 860,402 861,399
Syndra2     +63   583,482 596,480 622,475 622,475 636,472 650,469 663,466 676,462
Syndra2     +71   689,459 703,455 716,451 728,447 743,442 756,437 768,433 782,428
Syndra2     +79   795,423 807,418 821,411 833,404 846,400 859,394 871,388
Ashe1       +6    629,562 644,551 664,536 687,533 706,523 721,512 740,499 759,486
Ashe1       +14   771,478 786,468 - - - 836,437 850,429 863,421
Ashe1       +22   873,414 882,407
Ashe2       +46   633,562 648,553 663,544 678,536 693,527 708,518 723,509 739,500
Ashe2       +54   755,491 772,483 788,474 804,465 - - - 851,428
Ashe2       +62   863,419 - -
Lulu1       +19   774,590 778,585 782,579 787,573 791,567 795,561 798,555 809,543
Lulu1       +27   811,540 816,533 820,527 825,520 831,512 835,505 841,498 846,493
Lulu1       +35   - - - - - 883,451 888,435 -
Lulu2       +81   772,590 777,585 781,579 786,573 790,566 796,560 800,553 805,547
Lulu2       +89   810,540 815,533 820,527 825,520 830,513 835,506 840,499 845,492
Lulu2       +97   851,486 856,479 862,472 868,465 874,457 879,449 883,443 886,437
Lulu2       +105  895,425 902,412 909,405 917,395 922,388
Ziggs1      +28   1325,649 1315,627 1309,616 1297,600 1287,585 1278,570 1269,555 1259,541
Ziggs1      +36   1249,528 1240,515 1230,502 1220,492 1210,480 1200,469 1191,458 1180,448
Ziggs1      +44   1171,438 1160,428 1150,419 1139,411 1130,404 1120,397 1110,390 1101,384
Ziggs1      +52   1091,379 1082,373 1071,369 1060,365 1053,362 1043,357 1033,354 1023,352
Ziggs2      +94   1321,631 1313,620 1306,602 1297,586 1289,571 1281,556 1272,542 1263,528
Ziggs2      +102  1255,515 1246,501 1237,488 1227,477 1217,466 1207,455 1196,446 1185,438
Ziggs2      +110  1173,429 1161,420 1147,414 1133,409 1122,403 1114,396 1105,390 1097,383
Ziggs2      +118  1088,378 1077,374 1067,370 1056,366 1046,363 1035,360 1026,357
```

</details>

#### 16 · 5-6

[Starting board](../../vod-fights/blind_2026-12-26b/5-6.json) · +0 = frame 72606 (1210.100 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Lulu1 | A42 | +21/22 (1210.467) | +40/41 (1210.783) ? | Yorick E16→A13 | fairly sure | Orange point turns up-right behind Taric's hammer toward the shovel. Rell E17 near A12 to the left, Locke E15 above-right. Flash covers the end. |
| Lulu2 | A42 | +82/83 (1211.483) | +103/104 (1211.833) ? | Yorick E16→A13 | fairly sure | Point moves up and right to 52 in front of Yorick. Rell E17 near A12 stays left and Locke E15 higher right. Renekton and the digits hide contact. |

<details>
<summary>Frame positions for game 16, round 5-6</summary>

```text
Lulu1       +22   740,571 741,566 743,564 744,562 748,544 750,541 750,535 752,528
Lulu1       +30   754,523 754,518 754,515 755,498 762,486 765,480 767,471 769,470
Lulu1       +38   - - -
Lulu2       +83   743,577 744,574 746,568 748,563 751,557 753,552 756,545 758,539
Lulu2       +91   761,533 763,527 766,521 774,513 777,510 779,504 782,499 -
Lulu2       +99   - - - - -
```

</details>

#### 16 · 6-1

[Starting board](../../vod-fights/blind_2026-12-26b/6-1.json) · +0 = frame 78860 (1314.333 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Jinx1 | E45 | +19/20 (1314.667) ? | +25/26 (1314.767) ? | Annie A14 | fairly sure | First visible yellow crescent below the items moves down-right into Annie's strip. Zac A22 near A13 is left, Vi A21 near A12 farther left. Taric A33 approaches from lower right. Launch hidden, white burst at +28. |
| Jinx2 | E45 | +82/83 (1315.717) ? | +86/87 (1315.783) ? | Annie A14 | fairly sure | Crescent appears below the same icons, then the pointer and 125 cover the line to Annie. Zac A22 at A13 left, Vi A21 at A12 farther left, Taric A33 near A25 lower right. Launch hidden. |
| Xayah1 | E47 | +13/14 (1314.567) | +29/30 (1314.833) ? | Zac A22→A13 | fairly sure | Orange dagger crosses the pink bear, then a short orange stroke between the bubbles heads into the blue body. Vi A21 approaching A12 is left, Annie A14 right and Taric A33 lower right. No clean impact. |
| Xayah2 | E47 | +101/102 (1316.033) | +117/118 (1316.300) | Zac A22→A13 | sure | Dagger reappears below the bear, crosses to the burning blue body. Vi A21 at A12 is left of that segment. Annie A14 right and Taric A33 near A25 farther right. |

<details>
<summary>Frame positions for game 16, round 6-1</summary>

```text
Jinx1       +20   842,295 844,297 850,311 859,328 864,335 870,348
Jinx2       +83   851,301 857,315 863,329 869,342
Xayah1      +14   629,206 637,218 645,230 652,240 661,251 667,260 - -
Xayah1      +22   - - - - - - - 755,370
Xayah2      +102  642,206 646,218 654,233 663,247 672,261 686,280 690,290 690,296
Xayah2      +110  697,307 697,307 - - - 762,369 779,386 787,395
```

</details>

#### 16 · 6-2

[Starting board](../../vod-fights/blind_2026-12-26b/6-2.json) · +0 = frame 82968 (1382.800 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Taliyah1 | A32 | +13/14 (1383.033) ? | +24/25 (1383.217) ? | Rell E17→A12 | fairly sure | Short upright turquoise stone just right of the earlier diagonal Ashe arrow. It rises into the blue rim below Rell. Yorick E16 near A13 is right, Locke E15 beyond him. Shield hides contact. |
| Taliyah2 | A32 | +111/112 (1384.667) ? | +122/123 (1384.850) ? | Rell E17→A12 or Yorick E16→A13 | can't be read | Turquoise point over the hand, behind 238, then into the shield rim. Rell is directly above it. Yorick to the right overlaps Zac's arm and the flash. Locke E15 farther right. Cannot separate the two hits. |

<details>
<summary>Frame positions for game 16, round 6-2</summary>

```text
Taliyah1    +14   648,488 650,481 651,477 652,473 653,469 655,465 657,460 659,455
Taliyah1    +22   661,450 663,445 665,441
Taliyah2    +112  655,498 657,494 659,490 - - - 672,466 675,461
Taliyah2    +120  676,456 678,451 679,446
```

</details>

#### 16 · 6-3

[Starting board](../../vod-fights/blind_2026-12-26b/6-3.json) · +0 = frame 87130 (1452.167 s)

| Shot | Shooter | Start (s) | End (s) | Reaches | Confidence | Evidence and other enemies |
|---|---|---|---|---|---|---|
| Aurora1 | E42 | +21/22 (1452.533) | +37/38 (1452.800) ? | Annie A15 | fairly sure | White rabbit drops behind the bars. White ears emerge at the left edge of the item strip over Annie. Vi A26 near A16 right, Zac A24 near A14 left and Taric A35 below-left. White burst at +41. |
| Aurora2 | E42 | +110/111 (1454.017) ? | +117/118 (1454.133) ? | Annie A15 | fairly sure | First visible below the icons, white rabbit moves down-left toward Annie. Launch and last part behind bars and 127. Vi A26 near A16 right, Zac A24 near A14 left, Taric A35 farther left. |

<details>
<summary>Frame positions for game 16, round 6-3</summary>

```text
Aurora1     +22   1096,212 1091,218 1088,225 1084,232 1081,240 - - -
Aurora1     +30   - - - - 1059,319 1054,328 1050,337 1046,346
Aurora2     +111  1075,296 1072,303 1071,306 1069,322 1058,324 1059,331 1058,337
```

</details>

## Method

I used the sparse reading copy and the two local 1920 × 1080 recordings. I used the first full 30 in 0014 as the zero for each round. With FFmpeg I sought to five frames before that at 60 fps and decoded consecutive RGB frames, cropping 1000 × 650 at (440,80). I kept the crops locally as high-quality JPEGs (quality 96, no chroma subsampling). No video or stills are part of the finding.

I matched the units to the board at the start, then followed the bodies, bars, item strips and weapons as they moved. I used wider views to distinguish crossing paths. For each shot I went through consecutive enlarged crops from the launch area to the last visible point and checked the frames on either side. I followed the moving centre of the bright head, the dark core for Ziggs, the crescent for Jinx and the pointed end for arrows and spears. I stopped following the trail once the head vanished.

I used local Python, Pillow and NumPy to lay out the frames in order. For a typical pass I marked a few positions, moved a 56 × 56 window along that line and displayed each crop at 72 × 72 or larger. I used a colour-weighted centre near the mark to help place the crosshair. For example, for a dark bomb core I looked for RGB below (62,35,68) within about 11 px of the mark. I checked the marks against the pictures. For dim or partially covered heads I used the grid or the approximate window centre when the visible fragment was close to the guide. Those estimates depend in part on the surrounding frames. I left gaps where I could not distinguish a head. The crop origin is added back in the tables.

I checked the line against each nearby enemy and looked for the head entering a body or disappearing in a localized flash. Damage numbers and overlapping flashes alone did not identify a recipient. I counted repeated pictures at their recorded frame numbers. The recordings cannot resolve which instant inside a frame an attack occurred.

## What was seen but not asked

Game 16 round 3-2 has a second black ball descending from the top shortly after the first one from the bottom disappears. In 4-5 the bomb is in the same place at +95 and +96 and moves sharply by +97. In 4-6 it repeats at +101 and +102.

## Corrections

None.
