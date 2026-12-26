# agrim's game with True Damage Akali: 23 fights predicted before any result

Saved before any result, path or cast time was read. 600 runs per fight. Commit a222452, code checksum c862179f, copy in `frozen/23_fights_c862179f.tgz`. Run one with `RUNS=600 node predictions/predict.mjs <round> x blind_2026-12-26`.

**A blind test on a normal game.** Nothing from this recording was used to build the sim. Codex read the boards ([0014](../../research/findings/0014-boards-of-two-new-games.md)) and no fight.

**Left out:** 3-5 and 3-6. agrim showed them as screenshots and both were discussed, and 3-6 led to a fix.

**Scored on first targets, first steps and places only,** because something that matters later isn't known (agrim: scoring a whole fight is a waste when part of the board is missing):
- a unit without a name, played by a Training Dummy: 2-5, 3-1, 4-1, 4-2, 4-6, 5-6, 6-5, 6-6
- an item that goes on after the start, or may do: 2-1, 4-5, 4-6, 5-1, 6-2
- what Call To Chaos gave: 4-2, 5-2

**Scored in full:** 2-2, 2-3, 2-6, 3-2, 3-3, 4-3, 5-3, 5-5, 6-1, 6-3. The swords Viego and the Health Dr. Mundo carried over from earlier rounds aren't read, so their own damage and deaths don't count.

**How it will be judged:** first targets, first steps, and places at 0.4, 1, 2.5 and 4.5s first, with `tools/mechanics.mjs`. Then attack times, casts, deaths and damage in the fights scored in full. Winners and odds are never a reason for a rule.

| Round | agrim wins | Length, s |
|---|---|---|
| 2-1 | 0.0% | 22.7 (21.1 to 22.9) |
| 2-2 | 0.0% | 22.8 (22.3 to 24.2) |
| 2-3 | 0.0% | 15.9 (14.7 to 16.4) |
| 2-5 | 0.0% | 28.5 (26.8 to 30.4) |
| 2-6 | 0.0% | 24.9 (24.6 to 25.2) |
| 3-1 | 0.0% | 29.6 (29.1 to 30.3) |
| 3-2 | 0.0% | 14.1 (12.6 to 15.9) |
| 3-3 | 0.0% | 22.4 (20.1 to 23.4) |
| 4-1 | 100.0% | 16.0 (15.5 to 17.4) |
| 4-2 | 100.0% | 17.3 (16.8 to 17.9) |
| 4-3 | 100.0% | 17.7 (17.1 to 19.9) |
| 4-5 | 100.0% | 17.4 (16.2 to 18.7) |
| 4-6 | 100.0% | 15.1 (13.9 to 17.1) |
| 5-1 | 100.0% | 11.9 (10.6 to 13.4) |
| 5-2 | 100.0% | 17.1 (15.6 to 18.6) |
| 5-3 | 100.0% | 13.9 (13.0 to 15.3) |
| 5-5 | 100.0% | 17.0 (15.5 to 19.2) |
| 5-6 | 100.0% | 16.5 (15.1 to 19.1) |
| 6-1 | 100.0% | 18.0 (16.1 to 20.1) |
| 6-2 | 100.0% | 18.3 (16.4 to 19.9) |
| 6-3 | 100.0% | 19.1 (17.2 to 20.6) |
| 6-5 | 100.0% | 19.2 (17.8 to 20.7) |
| 6-6 | 100.0% | 19.1 (17.3 to 20.3) |

## 2-1

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 22.7 (21.1 to 22.9)s.

Survivors: b Lucian+Kennen+Qiyana+Lillia 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Qiyana | 100.0% | 4.6 (4.5 to 5.1) | 136 (120 to 157) | 4.3 (4.3 to 4.3) 100% | 308 (301 to 322) | 0 (0 to 19) |
| a:Ekko | 100.0% | 22.7 (21.1 to 22.9) | 537 (486 to 572) | 17.3 (16.9 to 17.6) 100% | 876 (837 to 927) | 624 (561 to 656) |
| a:Kennen | 100.0% | 14.7 (11.5 to 15.9) | 147 (107 to 185) |  | 839 (787 to 881) | 0 (0 to 0) |
| b:Lucian | 0.0% |  | 923 (822 to 1013) | 3.2 (3.2 to 3.2) 100%; 7.0 (7.0 to 7.0) 100%; 10.8 (10.8 to 10.8) 100%; 14.6 (14.6 to 14.6) 100%; 18.4 (18.4 to 18.4) 100%; 22.2 (22.2 to 22.2) 75% | 0 (0 to 0) | 0 (0 to 0) |
| b:Kennen | 0.0% |  | 510 (461 to 560) |  | 835 (715 to 920) | 0 (0 to 0) |
| b:Qiyana | 0.0% |  | 1270 (1190 to 1426) | 4.3 (4.3 to 4.3) 100%; 9.7 (8.5 to 9.7) 100%; 14.0 (12.3 to 15.2) 100%; 19.2 (17.4 to 20.4) 100%; 22.2 (21.3 to 22.5) 22% | 38 (26 to 43) | 31 (0 to 63) |
| b:Lillia | 0.0% |  | 537 (500 to 569) | 16.1 (15.8 to 16.1) 100% | 413 (374 to 440) | 305 (282 to 330) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Qiyana | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Ekko | a r3c2 100% | a r2c2 100% | a r1c3 100% |
| a:Kennen | a r3c7 100% | a r2c6 100% | a r1c6 100% |
| b:Lucian | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Kennen | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Qiyana | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Lillia | a r1c4 100% | a r1c4 100% | a r1c4 100% |

## 2-2

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 22.8 (22.3 to 24.2)s.

Survivors: b Neeko+Taric+Olaf+Lillia 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Qiyana | 100.0% | 5.7 (5.5 to 5.7) | 291 (271 to 319) | 4.3 (4.3 to 4.3) 100% | 318 (303 to 333) | 0 (0 to 28) |
| a:Ekko | 100.0% | 22.8 (22.3 to 24.2) | 688 (637 to 743) | 17.3 (17.0 to 17.8) 100% | 835 (821 to 858) | 551 (533 to 592) |
| a:Kennen | 100.0% | 14.3 (13.3 to 15.7) | 411 (362 to 450) |  | 711 (676 to 746) | 0 (0 to 0) |
| b:Neeko | 0.0% |  | 1229 (1180 to 1271) | 5.1 (5.1 to 5.1) 100%; 10.7 (10.7 to 10.8) 100%; 15.9 (15.9 to 16.2) 100%; 21.5 (21.5 to 21.8) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Taric | 0.0% |  | 648 (598 to 702) | 15.2 (14.6 to 16.9) 100% | 259 (227 to 284) | 550 (550 to 550) |
| b:Olaf | 0.0% |  | 513 (463 to 569) |  | 256 (241 to 277) | 241 (222 to 259) |
| b:Lillia | 0.0% |  | 789 (734 to 851) | 12.8 (11.4 to 13.0) 100% | 275 (255 to 297) | 300 (286 to 329) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Qiyana | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Ekko | a r3c2 100% | a r2c2 100% | a r1c3 100% |
| a:Kennen | a r3c7 100% | a r2c6 100% | a r1c6 100% |
| b:Neeko | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Taric | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Olaf | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Lillia | a r1c4 100% | a r1c4 100% | a r1c4 100% |

## 2-3

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 15.9 (14.7 to 16.4)s.

Survivors: b Seraphine+Ziggs+Jax+Kennen 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kennen | 100.0% | 11.7 (10.3 to 12.1) | 85 (65 to 108) |  | 1586 (1497 to 1690) | 0 (0 to 0) |
| a:Qiyana | 100.0% | 9.4 (9.4 to 9.4) | 216 (179 to 330) | 4.3 (4.3 to 4.3) 100%; 9.3 (8.1 to 9.3) 100% | 290 (287 to 296) | 0 (0 to 15) |
| a:Ekko | 100.0% | 15.9 (14.7 to 16.4) | 109 (87 to 132) |  | 570 (560 to 588) | 178 (168 to 197) |
| b:Seraphine | 0.0% |  | 222 (150 to 283) | 6.7 (6.7 to 6.7) 100%; 14.7 (14.7 to 14.7) 95% | 0 (0 to 0) | 0 (0 to 0) |
| b:Ziggs | 0.0% |  | 666 (564 to 728) | 5.8 (5.8 to 5.8) 100%; 11.3 (11.3 to 11.3) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Jax | 0.0% |  | 823 (812 to 838) | 3.6 (3.6 to 3.6) 100%; 6.5 (6.5 to 6.5) 100%; 9.2 (9.2 to 9.2) 100%; 12.3 (11.9 to 12.5) 100%; 14.6 (14.2 to 14.8) 100% | 11 (6 to 17) | 13 (6 to 19) |
| b:Kennen | 0.0% |  | 1124 (1063 to 1170) |  | 1305 (1203 to 1437) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kennen | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Qiyana | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Ekko | a r4c2 100% | a r3c3 100% | b r1c4 100% |
| b:Seraphine | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Ziggs | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Jax | b r2c1 100% | b r1c2 100% | b r1c2 100% |
| b:Kennen | b r1c3 100% | b r1c3 100% | b r1c3 100% |

## 2-5

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 28.5 (26.8 to 30.4)s.

Survivors: b Lucian+Kennen+Sett+Training Dummy 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 100.0% | 21.8 (21.7 to 23.3) | 606 (566 to 647) | 16.1 (14.9 to 16.3) 100% | 892 (871 to 911) | 662 (632 to 689) |
| a:Qiyana | 100.0% | 28.5 (26.8 to 30.4) | 1718 (1566 to 1912) | 4.3 (4.3 to 4.3) 100%; 9.3 (8.1 to 9.3) 100%; 14.5 (12.7 to 15.7) 100%; 19.6 (17.8 to 20.8) 100%; 24.0 (21.6 to 25.9) 100%; 27.9 (25.9 to 29.7) 55% | 321 (302 to 354) | 34 (0 to 93) |
| a:Kennen | 100.0% | 15.3 (15.2 to 19.1) | 484 (463 to 549) |  | 799 (769 to 809) | 0 (0 to 0) |
| b:Lucian | 0.0% |  | 1057 (978 to 1109) | 3.2 (3.2 to 3.2) 100%; 7.0 (7.0 to 7.0) 100%; 10.8 (10.8 to 10.8) 100%; 14.6 (14.6 to 14.6) 100%; 18.4 (18.4 to 18.4) 100%; 22.2 (22.2 to 22.3) 100%; 26.0 (26.0 to 26.0) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Kennen | 0.0% |  | 838 (779 to 899) |  | 50 (50 to 115) | 0 (0 to 0) |
| b:Sett | 0.0% |  | 1118 (1059 to 1322) | 15.7 (14.1 to 15.7) 100% | 871 (732 to 1379) | 304 (304 to 609) |
| b:Elise | 100.0% | 15.9 (9.7 to 18.1) | 299 (143 to 370) | 9.8 (9.1 to 9.9) 90% | 585 (405 to 598) | 0 (0 to 0) |
| b:Training Dummy | 0.0% |  | 0 (0 to 0) |  | 0 (0 to 0) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Qiyana | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Kennen | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Lucian | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Kennen | b r3c3 100% | b r2c3 100% | b r1c4 100% |
| b:Sett | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Elise | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Training Dummy | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 2-6

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 24.9 (24.6 to 25.2)s.

Survivors: b Seraphine+Jax+Nasus 99.8%; b Seraphine+Jax+Nasus+Lillia 0.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 100.0% | 24.9 (24.6 to 25.2) | 610 (577 to 659) | 18.7 (17.6 to 19.1) 100% | 910 (866 to 944) | 646 (620 to 666) |
| a:Qiyana | 100.0% | 21.7 (20.5 to 22.8) | 1166 (1107 to 1237) | 4.3 (4.3 to 4.3) 100%; 9.3 (8.1 to 9.3) 100%; 13.2 (12.0 to 14.4) 100%; 18.3 (17.1 to 19.5) 100% | 311 (302 to 379) | 16 (0 to 53) |
| a:Kennen | 100.0% | 12.8 (12.8 to 12.8) | 345 (327 to 366) |  | 1415 (1388 to 1436) | 0 (0 to 0) |
| b:Seraphine | 0.0% |  | 601 (576 to 627) | 7.3 (7.3 to 7.3) 100%; 16.0 (16.0 to 16.0) 100%; 24.5 (24.5 to 24.5) 96% | 0 (0 to 0) | 0 (0 to 0) |
| b:Jax | 0.0% |  | 1517 (1368 to 1537) | 3.5 (3.5 to 3.5) 100%; 6.8 (6.8 to 6.8) 100%; 9.8 (9.8 to 9.8) 100%; 12.6 (12.6 to 12.6) 100%; 15.5 (15.5 to 15.5) 100%; 18.0 (18.0 to 18.0) 100%; 20.3 (20.3 to 20.3) 100% | 257 (245 to 276) | 177 (171 to 183) |
| b:Nasus | 0.0% |  | 1141 (1081 to 1211) | 12.4 (12.0 to 12.4) 100% | 939 (897 to 999) | 712 (688 to 729) |
| b:Lillia | 99.8% | 9.5 (8.3 to 9.5) | 121 (103 to 145) |  | 565 (542 to 603) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Qiyana | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Kennen | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Seraphine | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Jax | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| b:Nasus | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Lillia | b r1c2 100% | b r1c2 100% | b r1c2 100% |

## 3-1

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 29.6 (29.1 to 30.3)s.

Survivors: b Draven+Illaoi+Annie+Training Dummy 90.2%; b Draven+Braum+Illaoi+Annie+Training Dummy 9.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Syndra | 100.0% | 27.4 (24.4 to 29.7) | 1361 (1321 to 1647) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100%; 15.8 (15.3 to 15.8) 100%; 20.7 (20.3 to 20.7) 100%; 26.7 (26.6 to 26.7) 56% | 209 (201 to 221) | 0 (0 to 0) |
| a:Qiyana | 100.0% | 7.0 (6.3 to 7.1) | 288 (261 to 321) | 4.1 (4.1 to 4.1) 100% | 309 (296 to 322) | 0 (0 to 26) |
| a:Taric | 100.0% | 16.6 (13.7 to 18.7) | 502 (377 to 583) | 12.1 (11.5 to 12.8) 100% | 771 (735 to 832) | 550 (550 to 550) |
| a:Kennen | 100.0% | 18.7 (18.4 to 19.2) | 573 (542 to 623) |  | 822 (695 to 893) | 0 (0 to 0) |
| a:Ekko | 100.0% | 29.6 (29.1 to 30.3) | 696 (664 to 739) | 20.0 (19.9 to 20.2) 100% | 1384 (1350 to 1441) | 451 (429 to 514) |
| b:Draven | 0.0% |  | 2288 (2155 to 2448) | 8.9 (8.6 to 8.9) 100%; 17.6 (17.3 to 17.6) 100%; 26.5 (26.5 to 26.7) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Braum | 90.2% | 23.8 (21.8 to 25.4) | 801 (672 to 952) | 10.9 (10.7 to 10.9) 100% | 1216 (1202 to 1229) | 403 (403 to 403) |
| b:Illaoi | 0.0% |  | 1235 (1163 to 1307) | 11.9 (11.2 to 11.9) 100% | 519 (433 to 722) | 345 (345 to 345) |
| b:Annie | 0.0% |  | 645 (609 to 690) | 16.6 (15.2 to 16.6) 100% | 583 (545 to 636) | 300 (300 to 300) |
| b:Training Dummy | 0.0% |  | 0 (0 to 0) |  | 102 (102 to 102) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Syndra | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Qiyana | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r3c2 100% | a r3c3 100% | a r2c5 100% |
| a:Kennen | a r4c3 100% | a r3c4 100% | a r2c4 100% |
| a:Ekko | a r3c7 100% | a r3c7 100% | a r3c7 100% |
| b:Draven | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Braum | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Illaoi | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| b:Annie | a r1c6 100% | a r2c6 100% | a r2c6 100% |
| b:Training Dummy | b r4c2 100% | b r4c2 100% | b r4c2 100% |

## 3-2

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 14.1 (12.6 to 15.9)s.

Survivors: b Lucian+Yuumi+Senna+Illaoi+Gragas+Yorick 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Qiyana | 100.0% | 2.9 (2.9 to 3.0) | 61 (46 to 69) |  | 296 (278 to 317) | 0 (0 to 0) |
| a:Taric | 100.0% | 10.1 (8.7 to 11.5) | 314 (247 to 381) |  | 554 (547 to 569) | 0 (0 to 0) |
| a:Kennen | 100.0% | 11.9 (11.7 to 12.4) | 371 (342 to 403) |  | 713 (649 to 878) | 0 (0 to 0) |
| a:Ekko | 100.0% | 9.1 (8.9 to 9.1) | 182 (154 to 196) |  | 1553 (1138 to 1725) | 265 (245 to 293) |
| a:Syndra | 100.0% | 14.1 (12.6 to 15.9) | 641 (546 to 893) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100%; 14.4 (14.4 to 14.4) 41% | 247 (228 to 378) | 0 (0 to 0) |
| b:Lucian | 0.0% |  | 605 (505 to 749) | 3.2 (3.2 to 3.2) 100%; 7.0 (7.0 to 7.0) 100%; 10.8 (10.8 to 10.8) 100%; 14.6 (14.6 to 14.7) 34% | 51 (0 to 76) | 0 (0 to 0) |
| b:Yuumi | 0.0% |  | 920 (748 to 1271) | 2.2 (2.2 to 2.2) 100%; 5.2 (5.2 to 5.2) 100%; 8.2 (8.2 to 8.2) 100%; 11.1 (11.1 to 11.1) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Senna | 0.0% |  | 2452 (1946 to 2824) | 2.2 (2.2 to 2.2) 100%; 5.2 (5.2 to 5.2) 100%; 8.2 (8.2 to 8.2) 100%; 11.5 (11.5 to 11.5) 100%; 14.9 (14.9 to 14.9) 34% | 0 (0 to 0) | 364 (326 to 396) |
| b:Illaoi | 0.0% |  | 234 (211 to 274) |  | 164 (125 to 247) | 0 (0 to 0) |
| b:Gragas | 0.0% |  | 185 (143 to 299) | 14.3 (11.4 to 14.9) 53% | 387 (354 to 417) | 0 (0 to 264) |
| b:Yorick | 0.0% |  | 500 (459 to 582) | 4.7 (4.1 to 5.7) 100% | 1007 (860 to 1361) | 245 (115 to 312) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Qiyana | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r3c4 100% | a r2c3 100% | a r1c3 100% |
| a:Kennen | a r3c5 100% | a r2c4 100% | a r2c4 100% |
| a:Ekko | a r3c6 100% | a r2c5 100% | a r2c5 100% |
| a:Syndra | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Lucian | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Yuumi | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Senna | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Illaoi | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Gragas | b r1c3 100% | a r1c5 100% | a r1c5 100% |
| b:Yorick | b r1c4 100% | b r1c4 100% | b r1c4 100% |

## 3-3

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 22.4 (20.1 to 23.4)s.

Survivors: b Neeko+Seraphine+Olaf 69.8%; b Neeko+Seraphine+Olaf+Lillia 28.2%; b Neeko+Olaf 1.5%; b Neeko+Seraphine 0.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Qiyana | 100.0% | 10.1 (9.5 to 14.8) | 985 (837 to 1317) | 4.3 (4.3 to 4.3) 100%; 9.2 (8.1 to 9.2) 100%; 13.0 (11.9 to 14.1) 21% | 324 (295 to 450) | 69 (30 to 128) |
| a:Ekko | 100.0% | 8.4 (7.0 to 9.4) | 193 (152 to 378) | 7.7 (7.3 to 8.6) 23% | 1260 (1171 to 1493) | 294 (224 to 512) |
| a:Taric | 100.0% | 16.9 (16.5 to 17.9) | 549 (496 to 628) | 9.8 (9.8 to 11.0) 100% | 667 (571 to 748) | 588 (578 to 595) |
| a:Kennen | 100.0% | 13.1 (11.9 to 13.8) | 369 (308 to 433) |  | 719 (496 to 881) | 28 (14 to 28) |
| a:Zoe | 100.0% | 22.4 (20.1 to 23.4) | 1186 (1005 to 1356) | 8.2 (8.2 to 8.2) 100%; 18.6 (18.6 to 18.6) 100% | 134 (124 to 162) | 13 (7 to 17) |
| a:Syndra | 100.0% | 20.1 (19.7 to 22.1) | 1739 (1497 to 2157) | 3.3 (3.3 to 3.3) 100%; 7.7 (7.7 to 7.7) 100%; 12.0 (12.0 to 12.0) 100%; 15.4 (15.4 to 15.4) 100%; 19.7 (19.7 to 19.7) 98% | 248 (230 to 284) | 22 (9 to 26) |
| b:Neeko | 0.0% |  | 2540 (2257 to 2839) | 2.2 (2.2 to 2.2) 100%; 5.6 (5.6 to 5.6) 100%; 9.0 (9.0 to 9.0) 100%; 12.5 (12.5 to 12.5) 100%; 15.9 (15.9 to 15.9) 100%; 19.3 (19.3 to 19.4) 100%; 22.7 (22.7 to 22.7) 38% | 0 (0 to 0) | 216 (216 to 216) |
| b:Seraphine | 1.5% | 20.2 (20.2 to 25.5) | 792 (666 to 877) | 7.3 (7.3 to 7.6) 100%; 15.8 (15.8 to 16.1) 100% | 127 (102 to 170) | 0 (0 to 0) |
| b:Olaf | 0.5% | 25.6 (25.0 to 26.1) | 1100 (996 to 1239) |  | 859 (691 to 1368) | 393 (363 to 424) |
| b:Lillia | 71.8% | 16.6 (13.3 to 19.5) | 756 (636 to 1056) | 8.1 (7.8 to 8.3) 100% | 793 (678 to 877) | 702 (702 to 1102) |
| b:Gragas | 100.0% | 13.3 (11.7 to 16.5) | 366 (275 to 432) | 5.5 (5.3 to 7.1) 100% | 1393 (1297 to 1534) | 598 (598 to 598) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Qiyana | a r2c5 100% | a r2c5 100% | a r2c5 100% |
| a:Ekko | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| a:Taric | a r2c4 100% | a r2c4 100% | a r2c4 100% |
| a:Kennen | a r2c7 100% | a r2c7 100% | a r2c7 100% |
| a:Zoe | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Syndra | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| b:Neeko | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Seraphine | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Olaf | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| b:Lillia | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Gragas | a r1c7 100% | a r1c7 100% | a r1c7 100% |

## 4-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 16.0 (15.5 to 17.4)s.

Survivors: a Ekko+Qiyana+Akali (True Damage)+Gnar+Karthus+Senna+Yorick+Pentakill Ghoul+Pentakill Ghoul 99.8%; a Ekko+Qiyana+Akali (True Damage)+Gnar+Karthus+Senna+Yorick+Pentakill Ghoul 0.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kennen | 100.0% | 6.8 (6.3 to 7.3) | 227 (192 to 258) |  | 620 (601 to 652) | 0 (0 to 0) |
| a:Ekko | 0.0% |  | 803 (502 to 962) | 13.1 (11.5 to 15.9) 79% | 747 (623 to 1021) | 412 (235 to 504) |
| a:Qiyana | 0.0% |  | 1242 (913 to 1495) | 4.7 (4.7 to 4.7) 100%; 9.3 (8.3 to 9.3) 100%; 14.2 (12.4 to 15.5) 88% | 18 (0 to 108) | 0 (0 to 55) |
| a:Akali (True Damage) | 0.0% |  | 5873 (5278 to 6481) | 3.6 (3.6 to 3.6) 100%; 8.8 (8.8 to 8.8) 100%; 14.7 (14.7 to 15.3) 67% | 127 (0 to 238) | 0 (0 to 0) |
| a:Gnar | 0.0% |  | 822 (623 to 1023) | 3.6 (3.6 to 3.6) 100%; 7.6 (7.6 to 7.9) 100%; 11.7 (11.3 to 12.6) 100%; 15.0 (14.6 to 16.1) 74% | 25 (0 to 25) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1072 (856 to 1477) | 6.2 (6.2 to 6.2) 100%; 14.2 (13.9 to 14.8) 100% | 29 (0 to 40) | 0 (0 to 0) |
| a:Senna | 0.0% |  | 1862 (1474 to 2142) | 3.0 (3.0 to 3.0) 100%; 5.7 (5.6 to 6.0) 100%; 8.2 (8.0 to 8.4) 100%; 11.6 (11.6 to 11.8) 100%; 14.5 (13.8 to 14.7) 100% | 44 (0 to 64) | 0 (0 to 0) |
| a:Yorick | 0.0% |  | 551 (441 to 673) | 6.7 (5.9 to 6.7) 100% | 389 (223 to 541) | 178 (136 to 234) |
| b:Bard | 100.0% | 15.5 (14.7 to 16.5) | 1408 (1308 to 1520) | 9.7 (9.7 to 9.7) 100% | 419 (374 to 512) | 0 (0 to 0) |
| b:Lucian | 100.0% | 12.6 (11.2 to 15.4) | 603 (451 to 722) | 3.0 (3.0 to 3.0) 100%; 5.6 (5.6 to 5.6) 100%; 8.2 (8.2 to 8.5) 100%; 11.1 (11.1 to 11.1) 100% | 182 (143 to 244) | 0 (0 to 0) |
| b:Sett | 100.0% | 9.8 (9.5 to 10.1) | 484 (458 to 543) | 5.9 (5.6 to 6.2) 100%; 9.6 (9.4 to 9.8) 64% | 3293 (3099 to 3513) | 890 (890 to 890) |
| b:Jax | 100.0% | 5.1 (5.1 to 6.0) | 109 (104 to 183) | 2.7 (2.7 to 2.7) 100% | 302 (277 to 352) | 0 (0 to 9) |
| b:Galio | 100.0% | 4.1 (4.1 to 4.6) | 98 (86 to 110) |  | 556 (520 to 691) | 0 (0 to 467) |
| b:Training Dummy | 100.0% | 14.9 (12.9 to 15.5) | 0 (0 to 0) |  | 338 (265 to 466) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 15.5 (13.7 to 17.4) | 0 (0 to 0) |  | 293 (260 to 360) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 10.3 (9.8 to 11.2) | 0 (0 to 0) |  | 266 (226 to 297) | 0 (0 to 0) |
| a:Pentakill Ghoul | 0.0% |  | 183 (112 to 249) |  | 81 (0 to 115) | 0 (0 to 0) |
| a:Pentakill Ghoul | 0.0% |  | 126 (56 to 170) |  | 40 (0 to 81) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kennen | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Ekko | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Qiyana | a r2c3 100% | b r1c5 100% | b r1c5 100% |
| a:Akali (True Damage) | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Gnar | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Karthus | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Senna | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| b:Bard | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Lucian | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Sett | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Galio | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Training Dummy | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Training Dummy | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Training Dummy | b r3c3 100% | b r3c3 100% | b r3c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-2

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.3 (16.8 to 17.9)s.

Survivors: a Qiyana+Akali (True Damage)+Gnar+Karthus+Senna+Yorick+Pentakill Ghoul 81.3%; a Qiyana+Akali (True Damage)+Gnar+Karthus+Senna+Yorick+Pentakill Ghoul+Pentakill Ghoul 10.5%; a Akali (True Damage)+Gnar+Karthus+Senna+Yorick+Pentakill Ghoul 4.5%; a Akali (True Damage)+Gnar+Karthus+Senna+Yorick 1.5%; a Qiyana+Akali (True Damage)+Gnar+Karthus+Senna+Yorick 1.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kennen | 100.0% | 7.4 (7.0 to 8.9) | 324 (286 to 418) |  | 506 (473 to 550) | 0 (0 to 0) |
| a:Ekko | 99.3% | 13.5 (12.4 to 14.8) | 804 (614 to 986) | 11.4 (10.3 to 11.9) 96% | 1406 (1326 to 1532) | 473 (432 to 596) |
| a:Qiyana | 6.0% | 16.9 (15.0 to 17.4) | 1536 (1161 to 2092) | 4.4 (4.4 to 4.4) 100%; 9.9 (8.8 to 10.3) 100%; 15.9 (12.8 to 17.2) 73% | 180 (134 to 256) | 22 (0 to 106) |
| a:Akali (True Damage) | 0.0% |  | 7398 (6716 to 8709) | 3.6 (3.6 to 3.6) 100%; 8.8 (8.8 to 9.1) 100%; 15.2 (15.0 to 16.4) 100% | 234 (191 to 337) | 0 (0 to 0) |
| a:Gnar | 0.0% |  | 1158 (956 to 1372) | 3.6 (3.6 to 3.6) 100%; 7.6 (7.6 to 7.8) 100%; 11.1 (11.1 to 11.5) 100%; 15.2 (14.6 to 15.7) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1631 (1040 to 2050) | 6.2 (6.2 to 6.2) 100%; 14.5 (13.4 to 16.2) 100% | 17 (17 to 17) | 0 (0 to 0) |
| a:Senna | 0.0% |  | 2251 (1853 to 2685) | 3.0 (3.0 to 3.0) 100%; 5.7 (5.6 to 5.7) 100%; 8.2 (8.0 to 8.4) 100%; 11.6 (11.1 to 11.9) 100%; 14.3 (13.9 to 14.9) 100%; 16.4 (16.1 to 17.0) 95% | 23 (23 to 23) | 0 (0 to 0) |
| a:Yorick | 0.0% |  | 1918 (1560 to 2564) | 2.6 (2.6 to 2.6) 100%; 15.7 (14.7 to 16.7) 93% | 1108 (581 to 1459) | 831 (266 to 1040) |
| b:Draven | 100.0% | 17.2 (16.2 to 17.8) | 2411 (2151 to 2611) | 5.9 (5.9 to 5.9) 100%; 11.7 (11.7 to 11.7) 100%; 16.1 (16.1 to 16.2) 95% | 470 (380 to 706) | 0 (0 to 0) |
| b:Illaoi | 100.0% | 11.2 (10.6 to 11.6) | 1259 (1085 to 1399) | 9.2 (8.0 to 9.5) 100% | 1907 (1726 to 2102) | 298 (298 to 298) |
| b:Swain | 100.0% | 7.7 (7.1 to 8.9) | 468 (341 to 590) | 5.6 (5.1 to 5.9) 100% | 1174 (1112 to 1253) | 0 (0 to 0) |
| b:Braum | 100.0% | 13.0 (11.4 to 14.0) | 809 (712 to 907) | 6.2 (6.2 to 7.9) 100% | 1905 (1785 to 2131) | 605 (605 to 605) |
| b:Annie | 100.0% | 5.1 (4.6 to 5.4) | 258 (134 to 293) | 4.6 (4.3 to 4.6) 80% | 1249 (959 to 1340) | 438 (0 to 438) |
| b:Training Dummy | 100.0% | 15.7 (14.5 to 17.3) | 0 (0 to 0) |  | 360 (295 to 464) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 16.9 (16.5 to 17.8) | 0 (0 to 0) |  | 439 (395 to 567) | 0 (0 to 0) |
| a:Pentakill Ghoul | 88.8% | 14.0 (13.0 to 16.9) | 195 (146 to 252) |  | 142 (122 to 161) | 0 (0 to 0) |
| a:Pentakill Ghoul | 3.0% | 16.2 (15.4 to 17.9) | 181 (117 to 212) |  | 80 (0 to 107) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kennen | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Ekko | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Qiyana | a r2c3 100% | a r1c3 100% | a r1c3 100% |
| a:Akali (True Damage) | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Gnar | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Karthus | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Senna | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| b:Draven | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Illaoi | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Swain | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Braum | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Annie | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Training Dummy | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Training Dummy | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.7 (17.1 to 19.9)s.

Survivors: a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna+Pentakill Ghoul+Pentakill Ghoul 53.8%; a Yorick+Akali (True Damage)+Mel+Gnar+Karthus+Senna 14.3%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna 10.0%; a Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna+Pentakill Ghoul+Pentakill Ghoul 8.5%; a Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna+Pentakill Ghoul 5.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 16.8% | 18.0 (17.4 to 19.6) | 2231 (1879 to 3043) | 2.6 (2.6 to 2.6) 100%; 9.4 (9.2 to 9.9) 100%; 14.9 (14.5 to 17.4) 93% | 8569 (6260 to 9344) | 2958 (2186 to 3481) |
| a:Garen | 18.7% | 17.3 (16.1 to 18.3) | 632 (561 to 731) | 9.1 (8.5 to 9.1) 100% | 1638 (1460 to 2013) | 414 (404 to 414) |
| a:Akali (True Damage) | 3.5% | 19.2 (14.9 to 19.7) | 8047 (6676 to 8675) | 3.6 (3.6 to 3.6) 100%; 8.8 (8.8 to 8.8) 100%; 14.9 (14.7 to 15.4) 100% | 105 (32 to 831) | 0 (0 to 142) |
| a:Ekko | 100.0% | 3.7 (3.4 to 3.9) | 73 (58 to 87) |  | 1101 (1065 to 1146) | 141 (116 to 163) |
| a:Mel | 0.0% |  | 1585 (1455 to 1800) | 5.7 (5.7 to 5.7) 100%; 12.0 (12.0 to 12.3) 100%; 18.8 (18.4 to 19.4) 28% | 25 (25 to 48) | 0 (0 to 0) |
| a:Gnar | 0.0% |  | 671 (506 to 908) | 3.6 (3.6 to 3.6) 100%; 7.5 (7.5 to 7.5) 100%; 11.0 (11.0 to 11.3) 100%; 14.2 (14.2 to 14.5) 100%; 17.8 (17.1 to 18.3) 45% | 19 (19 to 35) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1264 (1041 to 1930) | 6.2 (6.2 to 6.2) 100%; 13.5 (13.4 to 13.8) 100% | 21 (21 to 40) | 0 (0 to 0) |
| a:Senna | 0.0% |  | 2200 (1778 to 2660) | 2.7 (2.7 to 2.7) 100%; 5.2 (5.2 to 5.5) 100%; 7.7 (7.7 to 7.9) 100%; 10.7 (10.7 to 10.9) 100%; 13.3 (12.9 to 13.5) 100%; 16.1 (15.6 to 16.3) 100%; 18.4 (17.7 to 19.8) 21% | 0 (0 to 0) | 0 (0 to 0) |
| b:Seraphine | 100.0% | 17.1 (16.3 to 19.4) | 1927 (1849 to 2502) | 2.5 (2.5 to 2.5) 100%; 7.9 (7.9 to 7.9) 100%; 13.0 (13.0 to 13.0) 100% | 405 (358 to 533) | 408 (408 to 408) |
| b:Neeko | 100.0% | 17.5 (17.1 to 19.8) | 3498 (3184 to 4365) | 1.7 (1.7 to 1.7) 100%; 4.0 (4.0 to 4.3) 100%; 6.8 (6.8 to 6.8) 100%; 9.2 (9.2 to 9.2) 100%; 11.7 (11.7 to 11.7) 100%; 14.2 (14.2 to 14.2) 100%; 16.6 (16.6 to 16.9) 99% | 479 (369 to 662) | 486 (486 to 486) |
| b:Leona | 100.0% | 10.6 (10.1 to 16.1) | 589 (528 to 923) | 6.2 (5.6 to 7.3) 100%; 13.5 (10.5 to 13.8) 43% | 2640 (2486 to 3955) | 1477 (1477 to 2252) |
| b:Lillia | 100.0% | 15.4 (14.4 to 18.0) | 1848 (1581 to 2126) | 8.3 (6.3 to 8.3) 100%; 13.2 (11.5 to 14.2) 100% | 2572 (2021 to 3381) | 1186 (1186 to 1384) |
| b:Gragas | 100.0% | 11.2 (9.7 to 12.2) | 590 (423 to 632) | 5.0 (5.0 to 5.0) 100% | 2350 (2098 to 2604) | 943 (884 to 943) |
| b:Ekko | 100.0% | 5.4 (4.9 to 6.0) | 206 (84 to 228) | 4.8 (4.6 to 5.0) 100% | 1891 (1553 to 2015) | 532 (138 to 556) |
| a:Pentakill Ghoul | 35.7% | 8.9 (8.7 to 19.6) | 169 (91 to 214) |  | 73 (17 to 150) | 0 (0 to 0) |
| a:Pentakill Ghoul | 32.2% | 16.9 (14.0 to 19.3) | 74 (49 to 167) |  | 62 (0 to 179) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (True Damage) | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Ekko | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Mel | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Gnar | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Karthus | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Senna | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Seraphine | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Neeko | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Leona | b r2c1 100% | b r2c1 100% | b r2c1 100% |
| b:Lillia | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Gragas | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Ekko | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.4 (16.2 to 18.7)s.

Survivors: a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Nidalee+Pentakill Ghoul+Pentakill Ghoul 54.2%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Nidalee+Pentakill Ghoul 33.7%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Nidalee 9.8%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Pentakill Ghoul+Pentakill Ghoul 0.7%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Pentakill Ghoul 0.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 2205 (1892 to 2793) | 3.6 (3.6 to 3.6) 100%; 14.0 (12.4 to 16.9) 92% | 1156 (509 to 2854) | 950 (204 to 1601) |
| a:Garen | 0.8% | 16.5 (15.1 to 17.1) | 522 (409 to 646) | 10.0 (8.4 to 10.4) 100% | 1575 (1158 to 2181) | 758 (704 to 1000) |
| a:Akali (True Damage) | 0.0% |  | 6098 (4783 to 7388) | 3.9 (3.9 to 3.9) 100%; 9.1 (9.1 to 10.6) 100%; 15.0 (15.0 to 16.6) 94% | 351 (187 to 737) | 150 (150 to 150) |
| a:Leona | 100.0% | 8.4 (7.0 to 9.4) | 396 (311 to 461) | 5.1 (4.8 to 5.7) 100% | 1364 (1329 to 1404) | 850 (850 to 850) |
| a:Mel | 0.0% |  | 1939 (1677 to 2289) | 5.7 (5.7 to 5.7) 100%; 12.0 (12.0 to 12.2) 100% | 187 (30 to 264) | 0 (0 to 0) |
| a:Gnar | 0.2% | 17.7 (17.7 to 17.7) | 521 (349 to 713) | 3.6 (3.6 to 3.6) 100%; 7.5 (7.5 to 7.5) 100%; 11.0 (11.0 to 11.3) 100%; 14.2 (14.2 to 14.6) 100%; 17.1 (17.1 to 18.2) 35% | 35 (23 to 92) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 2023 (1282 to 2810) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 14.0) 100% | 0 (0 to 97) | 0 (0 to 0) |
| a:Nidalee | 1.3% | 16.9 (16.2 to 17.9) | 6294 (5225 to 7856) | 2.6 (2.6 to 2.6) 100%; 6.0 (6.0 to 7.6) 100%; 9.7 (9.2 to 10.9) 100%; 13.0 (12.2 to 14.5) 100%; 16.5 (15.4 to 17.7) 60% | 637 (111 to 1820) | 542 (0 to 1555) |
| b:Jinx | 100.0% | 16.7 (11.0 to 18.5) | 3923 (2370 to 4502) | 4.5 (4.5 to 4.5) 100%; 12.4 (12.4 to 12.6) 87% | 1138 (788 to 1537) | 30 (0 to 89) |
| b:Sett | 100.0% | 14.6 (11.0 to 17.4) | 407 (315 to 494) | 11.7 (6.5 to 13.1) 100% | 1256 (1111 to 1624) | 240 (240 to 358) |
| b:Swain | 100.0% | 14.3 (10.8 to 16.5) | 472 (304 to 828) | 8.0 (4.6 to 12.6) 100% | 1618 (1165 to 2066) | 0 (0 to 0) |
| b:Elise | 100.0% | 12.3 (7.8 to 16.0) | 367 (266 to 487) | 7.0 (4.6 to 10.3) 100% | 1433 (1191 to 1743) | 54 (27 to 80) |
| b:Annie | 100.0% | 16.0 (12.7 to 17.6) | 770 (536 to 981) | 10.3 (6.5 to 11.7) 100% | 1807 (1547 to 2393) | 625 (597 to 1267) |
| b:Tibbers | 100.0% | 10.4 (8.7 to 11.9) | 520 (378 to 714) | 4.6 (4.0 to 4.9) 100% | 2906 (2764 to 3076) | 962 (924 to 968) |
| b:K'Sante | 100.0% | 13.0 (9.3 to 15.5) | 281 (212 to 323) | 10.3 (6.0 to 11.7) 98% | 1928 (1699 to 2350) | 762 (762 to 762) |
| b:Briar | 100.0% | 13.5 (7.3 to 17.2) | 1352 (703 to 1857) | 1.9 (1.9 to 1.9) 100%; 6.3 (6.3 to 6.3) 100%; 10.4 (10.4 to 10.4) 89%; 14.6 (14.6 to 14.9) 20% | 5422 (4783 to 6256) | 642 (334 to 888) |
| a:Pentakill Ghoul | 38.8% | 13.3 (11.7 to 16.2) | 95 (24 to 147) |  | 106 (0 to 169) | 0 (0 to 0) |
| a:Pentakill Ghoul | 16.5% | 14.3 (12.5 to 17.2) | 91 (33 to 137) |  | 46 (0 to 164) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (True Damage) | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Leona | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Mel | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Gnar | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Karthus | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Jinx | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Sett | b r3c6 100% | b r2c6 100% | a r2c3 100% |
| b:Swain | b r3c2 100% | b r2c1 100% | b r2c1 100% |
| b:Elise | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Annie | b r2c5 100% | b r1c6 100% | a r1c3 100% |
| b:Tibbers | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:K'Sante | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Briar | b r1c4 100% | b r1c4 100% | a r1c6 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 15.1 (13.9 to 17.1)s.

Survivors: a Yorick+Olaf+Garen+Akali (True Damage)+Rell+Mel+Karthus+Nidalee+Pentakill Ghoul+Pentakill Ghoul 38.8%; a Yorick+Garen+Akali (True Damage)+Rell+Mel+Karthus+Nidalee+Pentakill Ghoul+Pentakill Ghoul 31.2%; a Yorick+Garen+Akali (True Damage)+Rell+Mel+Karthus+Nidalee+Pentakill Ghoul 13.3%; a Yorick+Olaf+Garen+Akali (True Damage)+Rell+Mel+Karthus+Nidalee+Pentakill Ghoul 12.7%; a Yorick+Olaf+Garen+Akali (True Damage)+Rell+Mel+Karthus+Nidalee 2.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1462 (1103 to 1853) | 3.1 (3.1 to 3.1) 100% | 974 (652 to 1349) | 317 (265 to 335) |
| a:Olaf | 46.3% | 14.2 (12.8 to 16.0) | 550 (371 to 810) |  | 1596 (1336 to 1880) | 1545 (1119 to 1605) |
| a:Garen | 0.8% | 14.8 (12.9 to 16.0) | 531 (330 to 707) | 7.2 (6.9 to 8.1) 100% | 1337 (1061 to 1588) | 1226 (876 to 1226) |
| a:Akali (True Damage) | 0.0% |  | 3859 (3099 to 4891) | 3.5 (3.5 to 3.5) 100%; 8.9 (8.8 to 11.2) 100%; 13.9 (13.6 to 15.2) 52% | 457 (173 to 686) | 380 (153 to 540) |
| a:Rell | 0.0% |  | 759 (512 to 1053) | 6.9 (6.4 to 8.9) 100%; 10.0 (8.9 to 13.0) 80% | 1001 (741 to 1259) | 640 (621 to 1349) |
| a:Mel | 0.0% |  | 2011 (1322 to 2547) | 5.7 (5.7 to 5.7) 100%; 12.4 (12.0 to 13.3) 100% | 20 (5 to 63) | 314 (203 to 407) |
| a:Karthus | 0.0% |  | 1756 (970 to 3076) | 6.2 (6.2 to 6.2) 100%; 14.7 (13.4 to 15.9) 62% | 55 (17 to 153) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 12724 (10458 to 14832) | 1.6 (1.6 to 1.6) 100%; 4.4 (4.4 to 5.2) 100%; 6.5 (6.3 to 8.5) 100%; 10.2 (9.3 to 12.0) 100%; 13.4 (12.2 to 14.3) 77% | 351 (163 to 590) | 590 (0 to 719) |
| b:Jhin | 100.0% | 14.1 (11.4 to 15.7) | 1770 (1339 to 2150) |  | 873 (660 to 1149) | 0 (0 to 0) |
| b:Bard | 100.0% | 11.6 (8.7 to 15.3) | 2128 (533 to 2489) | 8.6 (8.6 to 8.6) 95% | 600 (461 to 834) | 0 (0 to 0) |
| b:Lucian | 100.0% | 12.4 (7.7 to 14.7) | 763 (434 to 832) | 3.0 (3.0 to 3.0) 100%; 5.6 (5.6 to 5.6) 100%; 8.2 (8.2 to 8.2) 88%; 11.1 (11.1 to 11.1) 79% | 274 (219 to 491) | 0 (0 to 0) |
| b:Nunu & Willump | 100.0% | 8.8 (5.1 to 13.9) | 990 (527 to 1725) | 5.7 (5.7 to 5.7) 85% | 1085 (844 to 1430) | 0 (0 to 0) |
| b:Sett | 100.0% | 9.7 (7.2 to 14.3) | 1253 (888 to 1776) | 5.4 (3.1 to 6.4) 100%; 8.0 (6.4 to 10.7) 99% | 5222 (4221 to 7923) | 1352 (1029 to 1975) |
| b:Galio | 100.0% | 7.2 (6.2 to 11.8) | 365 (295 to 543) | 5.9 (3.1 to 6.3) 100% | 1452 (1253 to 1756) | 639 (639 to 639) |
| b:Vi | 100.0% | 5.3 (3.4 to 6.4) | 413 (233 to 904) | 4.2 (4.2 to 4.2) 78% | 1005 (792 to 1369) | 563 (0 to 634) |
| b:Jax | 100.0% | 5.8 (3.4 to 7.5) | 387 (200 to 436) | 2.7 (2.7 to 2.7) 100%; 5.5 (5.5 to 5.5) 60% | 733 (616 to 994) | 14 (0 to 28) |
| b:Training Dummy | 100.0% | 11.9 (9.1 to 15.1) | 0 (0 to 0) |  | 625 (490 to 833) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 14.8 (11.2 to 17.1) | 0 (0 to 0) |  | 434 (359 to 662) | 0 (0 to 0) |
| a:Pentakill Ghoul | 19.8% | 11.3 (9.3 to 17.0) | 135 (78 to 195) |  | 80 (24 to 155) | 0 (0 to 0) |
| a:Pentakill Ghoul | 13.0% | 11.3 (9.3 to 15.4) | 114 (31 to 182) |  | 69 (0 to 156) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Olaf | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Garen | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (True Damage) | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Rell | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Mel | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Karthus | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r2c1 52%, b r2c2 48% |
| b:Jhin | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Bard | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Lucian | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Nunu & Willump | b r2c6 100% | b r2c6 100% | b r1c5 100% |
| b:Sett | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Galio | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| b:Vi | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Training Dummy | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Training Dummy | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 5-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 11.9 (10.6 to 13.4)s.

Survivors: a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 59.3%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul 29.7%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul 10.5%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel 0.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1461 (1119 to 1766) | 2.4 (2.3 to 2.4) 100%; 8.0 (8.0 to 9.3) 97% | 5686 (4929 to 6224) | 1810 (1545 to 1866) |
| a:Mordekaiser | 0.0% |  | 1833 (728 to 2906) | 8.6 (6.5 to 9.6) 100% | 402 (276 to 517) | 438 (279 to 600) |
| a:Olaf | 0.0% |  | 410 (292 to 569) |  | 85 (66 to 155) | 96 (71 to 122) |
| a:Viego | 0.0% |  | 1293 (691 to 1688) | 4.2 (4.2 to 4.2) 100%; 10.5 (9.3 to 11.3) 77% | 61 (56 to 110) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 982 (629 to 2398) | 5.5 (5.5 to 6.0) 100% | 19 (0 to 38) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 8138 (6796 to 9539) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.5) 100%; 6.1 (6.1 to 7.5) 100%; 9.1 (8.9 to 10.3) 98%; 12.3 (11.6 to 13.3) 27% | 320 (139 to 405) | 613 (0 to 688) |
| a:Garen | 0.0% |  | 205 (123 to 299) |  | 107 (65 to 172) | 0 (0 to 0) |
| a:Mel | 0.0% |  | 790 (560 to 1119) | 5.7 (5.7 to 5.7) 100% | 26 (0 to 45) | 0 (0 to 0) |
| b:Xayah | 100.0% | 11.1 (9.6 to 12.8) | 1128 (1016 to 1259) | 6.4 (6.4 to 6.4) 100% | 698 (505 to 1045) | 0 (0 to 0) |
| b:Alune | 100.0% | 11.6 (10.1 to 13.2) | 1805 (1182 to 2033) | 3.7 (3.7 to 3.7) 100%; 10.0 (10.0 to 10.1) 95% | 590 (421 to 884) | 0 (0 to 0) |
| b:Lucian | 100.0% | 10.7 (9.2 to 13.0) | 367 (339 to 489) | 2.2 (2.2 to 2.2) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 9.1) 100%; 10.6 (10.6 to 11.0) 46% | 382 (233 to 628) | 0 (0 to 0) |
| b:Neeko | 100.0% | 10.5 (7.9 to 11.8) | 251 (140 to 274) | 4.0 (4.0 to 4.0) 100%; 8.8 (8.8 to 8.9) 89% | 315 (185 to 567) | 0 (0 to 0) |
| b:Rell | 100.0% | 9.5 (7.8 to 10.6) | 970 (420 to 1395) | 2.5 (2.5 to 4.5) 100%; 8.3 (6.8 to 9.7) 77% | 4026 (3121 to 4634) | 1813 (1224 to 2126) |
| b:Leona | 100.0% | 5.5 (3.3 to 7.2) | 175 (35 to 269) | 3.4 (2.7 to 5.2) 81% | 1900 (1343 to 2449) | 669 (0 to 669) |
| b:K'Sante | 100.0% | 6.4 (5.6 to 8.7) | 275 (178 to 342) | 5.2 (3.0 to 6.7) 95% | 2140 (1600 to 2634) | 749 (0 to 749) |
| b:Wukong | 100.0% | 7.4 (6.4 to 10.1) | 321 (289 to 622) | 5.2 (3.4 to 5.4) 100%; 7.7 (6.8 to 9.4) 23% | 4978 (4453 to 6838) | 456 (456 to 1137) |
| a:Pentakill Ghoul | 8.0% | 7.9 (6.4 to 10.9) | 78 (34 to 117) |  | 36 (0 to 127) | 0 (0 to 0) |
| a:Pentakill Ghoul | 0.0% |  | 57 (0 to 98) |  | 11 (0 to 54) | 0 (0 to 0) |
| a:Pentakill Ghoul | 0.0% |  | 41 (0 to 90) |  | 0 (0 to 34) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Olaf | a r3c2 100% | a r2c2 100% | a r1c3 100% |
| a:Viego | a r3c3 100% | a r2c3 100% | a r2c3 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r2c3 50%, b r2c2 50% |
| a:Garen | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| b:Xayah | b r3c7 100% | b r3c7 100% | b r3c7 100% |
| b:Alune | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Lucian | b r4c1 100% | b r4c1 100% | b r4c4 53%, b r4c3 47% |
| b:Neeko | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Rell | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Leona | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:K'Sante | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Wukong | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 5-2

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.1 (15.6 to 18.6)s.

Survivors: a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 39.0%; a Yorick+Mordekaiser+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 29.2%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul 13.0%; a Yorick+Mordekaiser+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul 11.5%; a Yorick+Mordekaiser+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul 2.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1733 (1354 to 2194) | 2.4 (2.3 to 2.4) 100%; 11.4 (10.7 to 14.4) 98% | 5272 (3321 to 6514) | 1421 (1162 to 1466) |
| a:Mordekaiser | 2.8% | 11.2 (8.7 to 15.0) | 3811 (2782 to 4755) | 6.5 (6.5 to 8.0) 100% | 1778 (1145 to 2366) | 1785 (1395 to 2219) |
| a:Olaf | 46.0% | 16.6 (15.6 to 17.5) | 547 (359 to 762) |  | 1431 (945 to 1595) | 1463 (254 to 1581) |
| a:Viego | 0.0% |  | 1338 (1070 to 2050) | 4.2 (4.2 to 4.2) 100%; 10.4 (9.3 to 10.9) 100%; 15.7 (14.5 to 17.4) 42% | 510 (344 to 686) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1876 (1296 to 2774) | 5.5 (5.5 to 6.0) 100%; 13.0 (12.1 to 14.3) 100% | 0 (0 to 53) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 11031 (9464 to 12301) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 6.1) 100%; 8.9 (8.9 to 9.6) 100%; 11.6 (11.6 to 12.9) 100%; 14.7 (14.3 to 15.9) 96%; 16.5 (16.2 to 17.8) 21% | 414 (240 to 832) | 0 (0 to 792) |
| a:Garen | 0.3% | 17.4 (14.1 to 17.4) | 296 (197 to 438) | 14.5 (11.7 to 17.6) 55% | 451 (275 to 887) | 387 (0 to 681) |
| a:Mel | 0.0% |  | 3079 (2464 to 4239) | 4.2 (4.2 to 4.2) 100%; 10.1 (10.1 to 10.3) 100%; 16.1 (15.9 to 17.1) 69% | 0 (0 to 38) | 0 (0 to 0) |
| b:Seraphine | 100.0% | 16.1 (10.3 to 18.0) | 870 (413 to 1356) | 5.5 (5.5 to 5.5) 100%; 13.5 (13.5 to 13.5) 85% | 961 (724 to 1357) | 0 (0 to 0) |
| b:Jax | 100.0% | 11.8 (6.9 to 14.8) | 1916 (825 to 2633) | 2.6 (2.6 to 2.6) 100%; 4.4 (4.4 to 4.4) 100%; 6.4 (6.4 to 7.1) 95%; 9.0 (8.5 to 9.2) 88%; 10.6 (10.1 to 10.8) 79%; 12.1 (11.8 to 12.4) 47% | 3924 (3010 to 5410) | 767 (531 to 1014) |
| b:Nasus | 100.0% | 15.5 (11.5 to 17.4) | 1456 (861 to 2368) | 4.6 (3.0 to 6.4) 100%; 12.6 (10.7 to 14.5) 98% | 11189 (8950 to 13842) | 3102 (2480 to 3914) |
| b:Lillia | 100.0% | 11.5 (6.4 to 15.0) | 681 (363 to 984) | 3.1 (2.6 to 3.6) 100%; 8.2 (6.3 to 11.2) 79% | 4550 (2999 to 5817) | 1039 (295 to 1455) |
| b:K'Sante | 100.0% | 11.3 (8.3 to 14.7) | 148 (116 to 193) | 7.7 (4.7 to 10.9) 100% | 5099 (4497 to 6292) | 1188 (1188 to 1188) |
| b:Leona | 100.0% | 13.2 (9.2 to 16.6) | 395 (282 to 617) | 5.4 (3.4 to 5.9) 100%; 13.3 (10.9 to 15.3) 42% | 6615 (5553 to 8921) | 1386 (1277 to 2231) |
| b:Vi | 100.0% | 16.1 (7.9 to 18.4) | 2282 (1231 to 3050) | 2.9 (2.9 to 2.9) 100%; 9.7 (8.4 to 9.9) 94%; 15.8 (15.0 to 16.4) 53% | 2512 (1620 to 3219) | 2056 (1120 to 2503) |
| b:Kennen | 100.0% | 6.4 (4.5 to 11.5) | 235 (173 to 407) |  | 2340 (1716 to 2810) | 0 (0 to 0) |
| a:Pentakill Ghoul | 18.7% | 13.3 (10.3 to 18.0) | 73 (28 to 122) |  | 89 (0 to 203) | 0 (0 to 0) |
| a:Pentakill Ghoul | 5.3% | 15.1 (12.3 to 16.3) | 52 (0 to 87) |  | 44 (0 to 196) | 0 (0 to 0) |
| a:Pentakill Ghoul | 1.7% | 15.4 (12.7 to 16.5) | 38 (0 to 81) |  | 25 (0 to 113) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Olaf | a r3c3 100% | a r3c3 100% | a r3c3 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r2c2 39%, b r1c1 32%, b r2c3 29% |
| a:Garen | a r3c5 100% | a r3c4 100% | a r3c4 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| b:Seraphine | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Jax | b r2c1 100% | a r1c7 100% | a r1c7 100% |
| b:Nasus | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Lillia | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:K'Sante | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Leona | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Vi | a r1c2 100% | a r2c2 100% | a r2c2 100% |
| b:Kennen | a r1c3 100% | a r2c3 100% | a r2c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 5-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 13.9 (13.0 to 15.3)s.

Survivors: a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul 42.3%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul 31.2%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 7.7%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell 5.7%; a Yorick+Mordekaiser+Olaf+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul 3.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 3.7% | 14.5 (13.9 to 15.1) | 2317 (1843 to 2818) | 1.8 (1.6 to 1.8) 100%; 7.6 (7.2 to 9.7) 99%; 13.7 (12.5 to 14.3) 26% | 6374 (3653 to 8527) | 1857 (1375 to 2467) |
| a:Mordekaiser | 0.5% | 7.9 (7.9 to 7.9) | 3119 (2266 to 4306) | 7.5 (7.3 to 8.1) 100% | 1197 (919 to 1664) | 1511 (1281 to 1793) |
| a:Olaf | 0.3% | 11.6 (10.9 to 11.6) | 524 (367 to 672) |  | 463 (274 to 801) | 168 (121 to 231) |
| a:Viego | 6.0% | 12.5 (9.0 to 13.9) | 1461 (959 to 1875) | 4.3 (4.3 to 7.1) 100%; 10.5 (9.8 to 13.0) 93% | 378 (77 to 849) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1630 (744 to 2431) | 5.5 (5.5 to 5.5) 100%; 12.8 (12.1 to 13.8) 89% | 43 (0 to 137) | 0 (0 to 0) |
| a:Nidalee | 0.3% | 11.1 (10.9 to 11.1) | 8899 (7361 to 10228) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 5.3) 100%; 6.7 (6.1 to 8.5) 100%; 10.3 (8.9 to 12.3) 99%; 13.5 (11.9 to 14.4) 64% | 581 (114 to 1269) | 679 (0 to 1428) |
| a:Garen | 3.2% | 13.6 (10.7 to 14.9) | 311 (197 to 483) | 11.0 (9.4 to 13.7) 67% | 696 (417 to 1132) | 406 (0 to 459) |
| a:Mel | 0.0% |  | 2874 (2347 to 3283) | 4.2 (4.2 to 4.2) 100%; 10.1 (10.1 to 10.4) 100% | 18 (0 to 84) | 303 (107 to 437) |
| a:Rell | 0.0% |  | 286 (180 to 541) | 12.1 (9.9 to 14.0) 43% | 355 (99 to 862) | 0 (0 to 884) |
| b:Jinx | 100.0% | 12.7 (6.3 to 15.0) | 2839 (998 to 4580) | 5.1 (5.1 to 5.1) 100%; 12.5 (12.5 to 13.2) 50% | 1608 (1337 to 2037) | 43 (0 to 87) |
| b:Aurora | 100.0% | 8.2 (3.3 to 12.3) | 690 (54 to 934) | 6.9 (6.9 to 6.9) 58% | 1059 (870 to 1396) | 18 (0 to 36) |
| b:Gwen | 100.0% | 13.7 (12.7 to 14.7) | 3625 (3052 to 4696) | 6.6 (6.6 to 6.7) 100% | 2178 (1785 to 2693) | 343 (272 to 500) |
| b:Elise | 100.0% | 7.1 (5.5 to 10.6) | 342 (182 to 454) | 5.5 (3.5 to 7.6) 89% | 1527 (1146 to 1957) | 29 (0 to 64) |
| b:Annie | 100.0% | 10.5 (5.7 to 12.0) | 528 (322 to 706) | 6.4 (3.6 to 7.6) 100% | 2275 (1850 to 2688) | 522 (452 to 536) |
| b:Tibbers | 100.0% | 10.4 (8.6 to 12.1) | 614 (394 to 1018) | 4.2 (3.0 to 5.4) 100% | 3963 (3458 to 5051) | 929 (892 to 1791) |
| b:K'Sante | 100.0% | 5.9 (5.2 to 7.7) | 184 (89 to 228) | 5.1 (3.5 to 5.3) 97% | 2809 (2221 to 3314) | 781 (781 to 781) |
| b:Briar | 100.0% | 11.8 (10.6 to 14.3) | 1805 (1380 to 2235) | 1.9 (1.9 to 1.9) 100%; 6.3 (6.3 to 6.3) 100%; 10.4 (10.4 to 10.4) 97% | 7429 (6311 to 9413) | 622 (463 to 775) |
| a:Pentakill Ghoul | 82.5% | 8.0 (7.5 to 11.8) | 52 (16 to 101) |  | 190 (32 to 301) | 0 (0 to 0) |
| a:Pentakill Ghoul | 39.2% | 9.1 (7.9 to 13.9) | 53 (6 to 103) |  | 114 (0 to 254) | 0 (0 to 0) |
| a:Pentakill Ghoul | 10.8% | 10.7 (7.9 to 14.6) | 41 (0 to 95) |  | 29 (0 to 195) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Olaf | a r3c3 100% | a r2c3 100% | a r2c3 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r3c3 68%, b r1c4 32% |
| a:Garen | a r3c5 100% | a r3c4 100% | a r1c2 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r3c2 100% | a r2c2 100% | a r2c2 100% |
| b:Jinx | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Aurora | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Gwen | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Elise | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Annie | b r2c5 100% | b r1c5 100% | a r1c3 100% |
| b:Tibbers | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:K'Sante | b r1c5 100% | a r1c4 100% | a r1c4 100% |
| b:Briar | b r1c4 100% | b r1c4 100% | b r1c6 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 5-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.0 (15.5 to 19.2)s.

Survivors: a Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Garen+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 25.0%; a Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Garen+Pentakill Ghoul+Pentakill Ghoul 15.8%; a Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Garen+Pentakill Ghoul 13.0%; a Karthus+Nidalee+Mel+Yorick+Mordekaiser+Garen+Pentakill Ghoul+Pentakill Ghoul 8.3%; a Karthus+Nidalee+Mel+Yorick+Mordekaiser+Garen+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 7.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 100.0% | 8.4 (8.4 to 8.9) | 381 (244 to 530) |  | 2103 (1995 to 2138) | 1323 (1300 to 1323) |
| a:Viego | 82.8% | 9.9 (9.5 to 11.3) | 617 (386 to 1540) | 4.2 (4.2 to 4.2) 100%; 9.3 (9.3 to 9.6) 99% | 976 (563 to 1050) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1653 (1192 to 2724) | 5.5 (5.5 to 5.5) 100%; 12.5 (12.1 to 14.0) 100% | 0 (0 to 98) | 0 (0 to 0) |
| a:Nidalee | 5.5% | 13.1 (11.7 to 14.7) | 10394 (8776 to 11953) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 6.7) 100%; 8.9 (8.9 to 10.2) 100%; 12.2 (11.6 to 13.4) 98%; 14.7 (14.3 to 15.9) 93% | 982 (267 to 1832) | 1410 (0 to 2196) |
| a:Mel | 0.0% |  | 3908 (3316 to 4821) | 3.2 (3.0 to 3.6) 100%; 8.1 (7.8 to 8.7) 100%; 13.0 (12.6 to 13.6) 100% | 0 (0 to 4) | 509 (282 to 670) |
| a:Rell | 21.8% | 14.2 (12.7 to 16.9) | 194 (56 to 511) | 12.1 (11.0 to 13.2) 99%; 15.7 (13.9 to 17.2) 28% | 1510 (366 to 2482) | 858 (761 to 1825) |
| a:Yorick | 0.0% |  | 1427 (1156 to 1784) | 2.4 (2.4 to 2.4) 100%; 14.9 (12.4 to 16.6) 82% | 2288 (1853 to 5094) | 1007 (252 to 1497) |
| a:Mordekaiser | 0.0% |  | 3687 (2427 to 5170) | 7.0 (6.7 to 8.3) 100% | 1294 (767 to 1915) | 1357 (849 to 1978) |
| a:Garen | 2.2% | 14.9 (13.5 to 19.1) | 443 (271 to 681) | 13.2 (11.4 to 15.6) 93% | 577 (389 to 2415) | 687 (450 to 1755) |
| b:Seraphine | 100.0% | 16.7 (10.6 to 19.1) | 1968 (1056 to 2409) | 4.2 (4.2 to 4.2) 100%; 10.8 (10.8 to 11.2) 94%; 17.3 (17.3 to 17.3) 37% | 819 (620 to 1074) | 0 (0 to 0) |
| b:Jax | 100.0% | 16.0 (14.5 to 18.2) | 6765 (5589 to 8349) | 2.8 (2.8 to 2.8) 100%; 4.4 (4.4 to 4.4) 100%; 5.4 (5.4 to 5.4) 100%; 7.7 (7.4 to 8.0) 100%; 9.4 (9.0 to 9.8) 100%; 11.0 (10.6 to 11.4) 100%; 12.5 (11.5 to 12.9) 100% | 6625 (5864 to 7870) | 1583 (1172 to 2155) |
| b:K'Sante | 100.0% | 9.4 (7.8 to 10.5) | 187 (151 to 220) | 7.1 (4.8 to 9.0) 98% | 3821 (3409 to 4653) | 700 (700 to 700) |
| b:Leona | 100.0% | 6.4 (6.0 to 9.6) | 225 (125 to 300) | 4.8 (3.0 to 5.4) 100% | 3420 (3076 to 3991) | 625 (625 to 625) |
| b:Nasus | 100.0% | 4.7 (4.0 to 5.2) | 150 (88 to 241) | 4.1 (3.0 to 4.5) 100% | 2042 (1969 to 2181) | 54 (0 to 137) |
| b:Kennen | 100.0% | 14.4 (13.2 to 15.8) | 1493 (1309 to 1699) |  | 13394 (11560 to 15974) | 891 (891 to 891) |
| b:Dr. Mundo | 100.0% | 5.3 (3.3 to 9.3) | 141 (66 to 318) | 6.1 (5.3 to 9.4) 26% | 1046 (852 to 1480) | 0 (0 to 260) |
| b:Vi | 100.0% | 10.1 (6.0 to 14.4) | 1821 (751 to 2752) | 4.5 (4.5 to 4.5) 100% | 1732 (1378 to 2308) | 1282 (1191 to 1925) |
| b:Lillia | 100.0% | 9.3 (4.5 to 12.7) | 443 (109 to 639) | 5.8 (3.6 to 9.8) 93% | 2333 (1804 to 3082) | 268 (0 to 400) |
| a:Pentakill Ghoul | 39.7% | 13.4 (11.2 to 18.0) | 105 (28 to 174) |  | 152 (70 to 294) | 0 (0 to 0) |
| a:Pentakill Ghoul | 39.2% | 12.6 (11.3 to 17.8) | 73 (8 to 152) |  | 138 (30 to 224) | 0 (0 to 0) |
| a:Pentakill Ghoul | 26.5% | 12.5 (11.2 to 18.4) | 43 (0 to 131) |  | 80 (0 to 235) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c2 100% | a r2c1 100% | a r1c2 100% |
| a:Viego | a r3c3 100% | a r2c2 100% | a r2c2 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r2c1 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r3c1 100% | a r3c2 100% | a r2c3 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Garen | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Seraphine | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Jax | b r3c7 100% | b r1c7 100% | b r1c7 100% |
| b:K'Sante | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Leona | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Nasus | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| b:Kennen | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:Dr. Mundo | b r3c1 100% | b r2c1 100% | b r1c2 100% |
| b:Vi | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Lillia | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 5-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 16.5 (15.1 to 19.1)s.

Survivors: a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 20.3%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 17.3%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 16.2%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul 10.2%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul 8.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 3.5% | 18.3 (17.1 to 19.5) | 1218 (869 to 1642) |  | 792 (443 to 1822) | 221 (182 to 1049) |
| a:Viego | 8.7% | 16.1 (13.8 to 18.3) | 1412 (1200 to 2448) | 4.2 (4.2 to 4.2) 100%; 9.4 (9.4 to 9.4) 100%; 14.5 (14.5 to 16.6) 22% | 595 (437 to 822) | 0 (0 to 0) |
| a:Karthus | 0.2% | 19.0 (19.0 to 19.0) | 2100 (1632 to 4030) | 5.5 (5.5 to 5.5) 100%; 12.3 (12.1 to 13.8) 99% | 89 (17 to 249) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 14315 (11568 to 16029) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 5.0) 100%; 6.1 (6.1 to 7.7) 100%; 9.7 (8.9 to 12.3) 100%; 13.1 (11.9 to 15.3) 98%; 15.1 (14.7 to 17.3) 55% | 756 (456 to 1279) | 783 (590 to 1595) |
| a:Mel | 0.0% |  | 5492 (4579 to 6277) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 12.9 (12.4 to 14.2) 100% | 31 (5 to 87) | 632 (485 to 829) |
| a:Rell | 0.5% | 18.4 (18.4 to 18.5) | 622 (354 to 944) | 10.6 (8.8 to 12.9) 100% | 787 (506 to 1516) | 806 (780 to 1184) |
| a:Yorick | 49.0% | 15.2 (13.8 to 17.5) | 2904 (2475 to 3363) | 1.2 (1.1 to 1.2) 100%; 6.1 (6.1 to 6.4) 100%; 11.9 (11.5 to 12.9) 97% | 13571 (12117 to 14281) | 2590 (2491 to 2614) |
| a:Garen | 0.0% |  | 638 (415 to 921) | 12.5 (10.4 to 13.7) 85% | 609 (400 to 1003) | 633 (0 to 803) |
| a:Mordekaiser | 0.0% |  | 4750 (3465 to 7047) | 6.7 (6.7 to 7.0) 100% | 884 (642 to 1242) | 917 (683 to 1304) |
| b:Jhin | 100.0% | 16.4 (14.2 to 19.1) | 3179 (1819 to 5256) |  | 834 (690 to 1088) | 0 (0 to 0) |
| b:Bard | 100.0% | 13.9 (9.5 to 15.7) | 1981 (445 to 2349) | 11.7 (11.7 to 12.0) 76% | 579 (429 to 819) | 0 (0 to 0) |
| b:Nunu & Willump | 100.0% | 10.7 (7.6 to 14.5) | 1560 (653 to 2921) | 5.7 (5.7 to 5.7) 100%; 13.2 (13.2 to 13.2) 26% | 1854 (1570 to 2293) | 0 (0 to 0) |
| b:Lucian | 100.0% | 11.8 (3.3 to 14.9) | 337 (57 to 379) | 3.0 (3.0 to 3.0) 100%; 5.6 (5.6 to 5.6) 85%; 8.2 (8.2 to 8.5) 74%; 11.1 (11.1 to 11.1) 54% | 312 (204 to 525) | 0 (0 to 0) |
| b:Dr. Mundo | 100.0% | 14.0 (12.9 to 15.0) | 2654 (2156 to 3213) | 5.4 (3.5 to 5.4) 100%; 12.2 (10.6 to 13.2) 98% | 12024 (10558 to 14987) | 2531 (2187 to 2811) |
| b:Leona | 100.0% | 7.9 (6.4 to 9.2) | 837 (748 to 975) | 3.5 (2.9 to 4.4) 100% | 4912 (4569 to 5952) | 891 (891 to 891) |
| b:Vi | 100.0% | 10.4 (7.4 to 14.4) | 1896 (1691 to 3650) | 4.0 (4.0 to 4.0) 100%; 11.5 (11.5 to 12.5) 28% | 1847 (1521 to 2380) | 953 (909 to 1902) |
| b:Galio | 100.0% | 8.9 (6.9 to 10.6) | 352 (260 to 430) | 6.3 (3.0 to 7.9) 99% | 1555 (1329 to 1874) | 632 (632 to 632) |
| b:Jax | 100.0% | 6.3 (3.3 to 9.3) | 409 (199 to 621) | 2.6 (2.6 to 2.6) 100%; 5.6 (5.6 to 5.6) 65% | 1353 (1130 to 1797) | 23 (12 to 45) |
| b:Training Dummy | 100.0% | 15.5 (13.8 to 17.6) | 0 (0 to 0) |  | 680 (517 to 876) | 0 (0 to 0) |
| a:Pentakill Ghoul | 55.8% | 12.7 (8.0 to 16.4) | 117 (69 to 170) |  | 174 (74 to 218) | 0 (0 to 0) |
| a:Pentakill Ghoul | 29.8% | 14.6 (11.7 to 17.6) | 102 (38 to 157) |  | 141 (37 to 214) | 0 (0 to 0) |
| a:Pentakill Ghoul | 23.0% | 15.2 (12.4 to 17.7) | 80 (0 to 142) |  | 122 (0 to 212) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c2 100% | a r2c2 100% | a r1c3 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | a r2c5 50%, b r1c2 50% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r4c2 100% | a r3c2 100% | b r1c6 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Jhin | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Bard | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Nunu & Willump | b r2c6 100% | b r2c5 100% | b r1c5 100% |
| b:Lucian | b r3c6 100% | b r3c6 100% | b r3c6 100% |
| b:Dr. Mundo | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Leona | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Vi | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Galio | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Training Dummy | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 6-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 18.0 (16.1 to 20.1)s.

Survivors: a Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 29.7%; a Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 17.3%; a Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 17.3%; a Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 8.5%; a Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 8.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 94.3% | 13.0 (11.4 to 16.3) | 579 (374 to 831) |  | 2145 (1109 to 2507) | 1405 (399 to 1498) |
| a:Viego | 22.5% | 14.2 (12.0 to 18.7) | 1649 (1053 to 2699) | 4.2 (4.2 to 4.2) 100%; 10.8 (9.4 to 12.4) 100%; 16.5 (14.7 to 17.9) 45% | 574 (354 to 1066) | 0 (0 to 0) |
| a:Karthus | 0.2% | 20.4 (20.4 to 20.4) | 1581 (1187 to 2706) | 5.5 (5.5 to 5.5) 100%; 12.2 (12.1 to 13.9) 100% | 0 (0 to 53) | 0 (0 to 0) |
| a:Nidalee | 6.0% | 16.7 (11.4 to 18.3) | 11968 (9984 to 13891) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 7.7) 100%; 8.9 (8.9 to 10.7) 100%; 12.1 (11.6 to 13.5) 99%; 14.7 (14.3 to 17.1) 96%; 18.0 (16.2 to 19.2) 36% | 1286 (580 to 3021) | 1522 (610 to 3185) |
| a:Mel | 0.0% |  | 4308 (3622 to 5620) | 3.2 (3.0 to 3.6) 100%; 8.1 (7.8 to 8.7) 100%; 13.0 (12.5 to 13.7) 100%; 18.4 (17.4 to 19.4) 27% | 0 (0 to 40) | 292 (225 to 349) |
| a:Rell | 100.0% | 7.3 (6.8 to 7.3) | 122 (95 to 149) | 4.5 (4.5 to 4.9) 100% | 1751 (1693 to 2058) | 669 (588 to 749) |
| a:Yorick | 0.8% | 19.9 (18.9 to 20.3) | 1857 (1417 to 2328) | 2.1 (1.4 to 2.2) 100%; 8.0 (7.6 to 8.7) 100%; 16.6 (14.2 to 17.9) 50% | 7623 (6156 to 10181) | 1960 (1650 to 2599) |
| a:Garen | 0.0% |  | 674 (520 to 853) | 11.3 (10.4 to 11.9) 100% | 1790 (1172 to 3952) | 850 (832 to 2126) |
| a:Mordekaiser | 0.0% |  | 7988 (6016 to 9853) | 6.7 (6.7 to 6.8) 100% | 694 (492 to 924) | 666 (476 to 893) |
| b:Seraphine | 100.0% | 17.6 (14.9 to 19.8) | 1495 (1278 to 2074) | 4.2 (4.2 to 4.2) 100%; 10.8 (10.8 to 10.9) 100%; 17.3 (17.3 to 17.3) 59% | 793 (573 to 1107) | 0 (0 to 0) |
| b:Jax | 100.0% | 16.3 (14.9 to 19.0) | 6809 (5585 to 8756) | 2.8 (2.8 to 2.8) 100%; 4.4 (4.4 to 4.4) 100%; 5.4 (5.4 to 5.4) 100%; 7.1 (7.1 to 7.7) 100%; 9.0 (8.7 to 9.6) 100%; 10.8 (10.3 to 11.2) 100%; 12.1 (11.4 to 12.8) 100% | 6756 (5874 to 8292) | 1524 (1091 to 2255) |
| b:K'Sante | 100.0% | 8.8 (6.3 to 9.9) | 157 (136 to 187) | 5.4 (4.2 to 7.3) 99% | 4119 (3821 to 4751) | 749 (749 to 749) |
| b:Leona | 100.0% | 9.1 (6.4 to 12.0) | 273 (133 to 317) | 5.5 (3.8 to 6.6) 100% | 3256 (2803 to 4090) | 669 (669 to 669) |
| b:Nasus | 100.0% | 8.7 (4.1 to 9.5) | 384 (97 to 570) | 4.1 (3.0 to 4.5) 100% | 3068 (2077 to 3590) | 459 (0 to 661) |
| b:Kennen | 100.0% | 14.7 (13.4 to 16.6) | 1368 (1194 to 1620) |  | 12148 (10609 to 15663) | 891 (891 to 891) |
| b:Dr. Mundo | 100.0% | 13.4 (9.1 to 16.2) | 869 (480 to 1183) | 8.7 (4.7 to 12.9) 100% | 2033 (1750 to 2660) | 443 (303 to 582) |
| b:Alune | 100.0% | 16.5 (11.5 to 19.6) | 629 (550 to 1147) | 6.1 (6.1 to 6.1) 100%; 15.8 (15.8 to 15.9) 54% | 979 (711 to 1342) | 0 (0 to 0) |
| b:Vi | 100.0% | 10.7 (9.3 to 14.0) | 3053 (2403 to 3851) | 4.8 (4.8 to 5.0) 100%; 12.5 (12.4 to 12.6) 25% | 4333 (3398 to 6400) | 4178 (4094 to 5180) |
| b:Lillia | 100.0% | 4.6 (3.3 to 9.8) | 61 (36 to 285) | 4.3 (3.6 to 5.1) 94% | 2040 (1864 to 3324) | 287 (0 to 428) |
| a:Pentakill Ghoul | 56.2% | 12.0 (7.8 to 16.7) | 101 (30 to 197) |  | 231 (63 to 268) | 0 (0 to 0) |
| a:Pentakill Ghoul | 28.3% | 13.5 (9.1 to 18.6) | 97 (0 to 185) |  | 163 (0 to 282) | 0 (0 to 0) |
| a:Pentakill Ghoul | 22.8% | 13.1 (11.2 to 18.8) | 66 (0 to 166) |  | 94 (0 to 320) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c2 100% | a r2c2 100% | a r2c2 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c2 51%, a r2c5 49% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r3c1 100% | a r2c1 100% | a r1c2 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Seraphine | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Jax | b r3c7 100% | b r1c7 100% | b r1c7 100% |
| b:K'Sante | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Leona | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Nasus | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Kennen | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:Dr. Mundo | b r3c5 100% | b r2c5 100% | b r1c6 100% |
| b:Alune | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Vi | b r1c2 100% | a r1c6 100% | a r1c6 100% |
| b:Lillia | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 6-2

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 18.3 (16.4 to 19.9)s.

Survivors: a Olaf+Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 12.8%; a Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 12.3%; a Olaf+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 10.0%; a Olaf+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 6.8%; a Olaf+Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser 6.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 37.3% | 16.1 (13.3 to 18.5) | 1027 (793 to 1309) |  | 1258 (589 to 2041) | 916 (183 to 1397) |
| a:Viego | 41.8% | 11.4 (10.5 to 15.6) | 2216 (1367 to 2908) | 4.2 (4.2 to 4.2) 100%; 9.3 (9.3 to 9.4) 100%; 14.5 (14.5 to 16.1) 60% | 624 (359 to 1159) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 2171 (1476 to 3597) | 6.2 (6.2 to 6.2) 100%; 13.5 (13.4 to 14.8) 100% | 65 (0 to 184) | 0 (0 to 0) |
| a:Nidalee | 10.0% | 13.9 (11.7 to 16.8) | 12033 (9674 to 14348) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 5.5) 100%; 6.1 (6.1 to 8.1) 100%; 8.9 (8.9 to 11.3) 100%; 12.5 (11.6 to 13.6) 97%; 15.2 (14.7 to 17.4) 88% | 1384 (749 to 2042) | 2130 (665 to 2884) |
| a:Mel | 0.0% |  | 4128 (3373 to 5456) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 13.2 (12.6 to 13.9) 100%; 18.7 (17.8 to 19.7) 24% | 31 (0 to 113) | 302 (205 to 373) |
| a:Rell | 99.8% | 7.5 (7.3 to 8.9) | 298 (241 to 553) | 6.1 (6.1 to 6.1) 99%; 7.4 (7.4 to 8.0) 52% | 2006 (1871 to 2307) | 973 (719 to 1075) |
| a:Yorick | 0.8% | 18.6 (16.7 to 20.1) | 2173 (1683 to 2653) | 1.9 (1.4 to 1.9) 100%; 6.8 (6.6 to 8.3) 100%; 14.2 (12.3 to 17.9) 73% | 6489 (5465 to 9920) | 2503 (1255 to 2752) |
| a:Garen | 11.7% | 15.4 (13.5 to 19.2) | 1127 (934 to 1389) | 6.8 (6.5 to 6.9) 100%; 13.6 (12.9 to 18.6) 52% | 2792 (2066 to 4742) | 1427 (780 to 2011) |
| a:Mordekaiser | 0.0% |  | 8563 (6320 to 10784) | 7.0 (6.7 to 9.0) 100% | 654 (391 to 2292) | 646 (408 to 2696) |
| b:Seraphine | 100.0% | 18.0 (16.2 to 19.9) | 2734 (1951 to 3524) | 4.2 (4.2 to 4.2) 100%; 10.8 (10.8 to 11.2) 100%; 17.3 (17.3 to 17.3) 65% | 1046 (832 to 1471) | 0 (0 to 0) |
| b:Alune | 100.0% | 16.1 (11.2 to 19.2) | 649 (548 to 1463) | 6.1 (6.1 to 6.1) 100%; 15.8 (15.8 to 16.1) 53% | 955 (657 to 1345) | 0 (0 to 0) |
| b:Jax | 100.0% | 15.4 (13.7 to 17.7) | 6610 (5369 to 8118) | 2.8 (2.8 to 2.8) 100%; 4.4 (4.4 to 4.4) 100%; 5.4 (5.4 to 5.4) 100%; 7.1 (7.1 to 7.1) 100%; 8.7 (8.7 to 9.6) 100%; 10.5 (10.3 to 11.1) 100%; 11.5 (11.2 to 12.7) 100% | 6755 (5965 to 8418) | 1660 (1219 to 2134) |
| b:Leona | 100.0% | 14.6 (10.4 to 17.0) | 425 (308 to 513) | 9.9 (6.8 to 12.4) 99% | 3201 (2395 to 4295) | 669 (669 to 669) |
| b:Dr. Mundo | 100.0% | 14.3 (13.2 to 16.1) | 2750 (2373 to 3259) | 5.4 (3.5 to 5.4) 100%; 12.9 (10.7 to 14.4) 94% | 7393 (6828 to 8345) | 2800 (2325 to 3228) |
| b:K'Sante | 100.0% | 9.0 (7.1 to 12.9) | 164 (136 to 207) | 6.9 (4.7 to 7.3) 97% | 4013 (3715 to 5116) | 749 (749 to 749) |
| b:Vi | 100.0% | 10.4 (7.9 to 14.3) | 2474 (1931 to 3854) | 4.5 (4.5 to 4.6) 100% | 2637 (2115 to 3501) | 2015 (1969 to 3011) |
| b:Nasus | 100.0% | 6.9 (4.3 to 9.2) | 307 (97 to 513) | 4.6 (3.0 to 5.9) 100% | 2393 (1919 to 3048) | 229 (0 to 533) |
| b:Kennen | 100.0% | 9.7 (6.3 to 13.9) | 581 (274 to 928) |  | 4951 (3503 to 7022) | 0 (0 to 0) |
| b:Lillia | 100.0% | 4.3 (3.3 to 5.8) | 197 (36 to 230) | 3.8 (3.1 to 4.6) 92% | 2139 (1909 to 2922) | 287 (0 to 428) |
| a:Pentakill Ghoul | 80.0% | 11.0 (8.6 to 16.7) | 58 (17 to 135) |  | 244 (163 to 275) | 0 (0 to 0) |
| a:Pentakill Ghoul | 55.2% | 13.0 (9.5 to 18.2) | 58 (0 to 138) |  | 220 (18 to 379) | 0 (0 to 0) |
| a:Pentakill Ghoul | 47.2% | 13.1 (11.1 to 18.6) | 73 (12 to 142) |  | 184 (0 to 374) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r4c3 100% | a r3c4 100% | a r2c4 100% |
| a:Viego | a r3c3 100% | a r2c2 100% | a r2c2 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | a r2c5 50%, b r1c2 50% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r3c2 100% | a r2c1 100% | a r1c2 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Seraphine | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Alune | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Jax | b r3c7 100% | b r1c6 100% | b r1c6 100% |
| b:Leona | b r3c2 100% | b r2c2 100% | b r2c6 100% |
| b:Dr. Mundo | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:K'Sante | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Vi | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Nasus | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Kennen | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Lillia | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 6-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.1 (17.2 to 20.6)s.

Survivors: a Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser 14.8%; a Viego+Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 12.2%; a Karthus+Nidalee+Mel+Yorick+Mordekaiser 9.5%; a Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 7.0%; a Karthus+Nidalee+Mel+Yorick+Mordekaiser+Pentakill Ghoul 6.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 90.8% | 14.7 (13.4 to 17.0) | 1040 (809 to 1320) |  | 1686 (1114 to 2025) | 1354 (264 to 1397) |
| a:Viego | 45.2% | 12.4 (10.5 to 18.3) | 2319 (1473 to 2978) | 4.2 (4.2 to 4.2) 100%; 9.3 (9.3 to 9.3) 100%; 14.5 (14.5 to 15.4) 63% | 743 (410 to 1183) | 0 (0 to 0) |
| a:Karthus | 0.7% | 16.2 (15.6 to 16.6) | 2191 (1638 to 3407) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 14.8) 100% | 72 (0 to 303) | 0 (0 to 0) |
| a:Nidalee | 12.3% | 13.1 (11.7 to 16.8) | 12833 (9695 to 15028) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.8) 100%; 6.1 (6.1 to 7.5) 100%; 8.9 (8.9 to 10.7) 100%; 12.5 (12.0 to 13.5) 93%; 15.3 (14.7 to 17.3) 88%; 18.8 (17.5 to 19.5) 37% | 1387 (778 to 2234) | 2043 (679 to 2955) |
| a:Mel | 0.0% |  | 4368 (3459 to 6203) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 13.1 (12.5 to 13.7) 100%; 18.8 (17.7 to 19.9) 40% | 38 (0 to 188) | 282 (212 to 357) |
| a:Rell | 100.0% | 7.4 (7.3 to 8.9) | 289 (241 to 547) | 6.1 (6.1 to 6.1) 100%; 7.4 (7.4 to 8.0) 44% | 1998 (1891 to 2167) | 962 (712 to 1071) |
| a:Yorick | 4.5% | 17.0 (14.0 to 19.6) | 2346 (1895 to 2808) | 1.6 (1.1 to 1.6) 100%; 6.5 (6.3 to 7.4) 100%; 14.3 (11.3 to 18.1) 89% | 8590 (6743 to 11282) | 2509 (1746 to 2849) |
| a:Garen | 32.8% | 15.9 (13.5 to 19.0) | 1222 (953 to 1482) | 6.6 (6.5 to 6.7) 100%; 13.5 (12.8 to 18.3) 81% | 3708 (2413 to 4762) | 1685 (780 to 2029) |
| a:Mordekaiser | 0.0% |  | 9354 (7062 to 11898) | 6.7 (6.7 to 8.9) 100% | 1159 (827 to 2939) | 1155 (842 to 3362) |
| b:Seraphine | 100.0% | 18.9 (16.9 to 20.6) | 2961 (2111 to 3665) | 4.2 (4.2 to 4.2) 100%; 10.8 (10.8 to 11.1) 100%; 17.3 (17.3 to 17.3) 90% | 1014 (808 to 1334) | 0 (0 to 0) |
| b:Alune | 100.0% | 17.5 (10.9 to 19.7) | 1060 (546 to 1521) | 6.1 (6.1 to 6.1) 100%; 15.8 (15.8 to 16.2) 79% | 924 (708 to 1264) | 0 (0 to 0) |
| b:Jax | 100.0% | 15.8 (13.6 to 17.9) | 6523 (5073 to 8202) | 2.8 (2.8 to 2.8) 100%; 4.4 (4.4 to 4.4) 100%; 5.4 (5.4 to 5.4) 100%; 7.1 (7.1 to 7.1) 100%; 8.7 (8.7 to 9.6) 100%; 10.6 (10.3 to 11.1) 100%; 11.8 (11.2 to 12.9) 98% | 6921 (5953 to 8663) | 1618 (1175 to 2256) |
| b:Leona | 100.0% | 15.1 (10.5 to 17.6) | 442 (306 to 545) | 10.1 (6.6 to 13.0) 100% | 3090 (2275 to 4189) | 669 (669 to 669) |
| b:Dr. Mundo | 100.0% | 14.7 (13.3 to 17.1) | 2699 (2334 to 3276) | 5.4 (3.5 to 5.4) 100%; 13.4 (11.2 to 14.5) 95% | 7484 (6922 to 8596) | 2800 (2515 to 3275) |
| b:K'Sante | 100.0% | 9.3 (7.1 to 10.6) | 163 (136 to 192) | 7.3 (4.7 to 7.9) 98% | 3947 (3607 to 5109) | 749 (749 to 749) |
| b:Vi | 100.0% | 13.3 (10.3 to 15.7) | 4807 (3486 to 6963) | 4.5 (4.5 to 4.6) 100%; 12.5 (12.2 to 13.0) 61% | 4112 (2998 to 5606) | 5719 (4761 to 6056) |
| b:Kennen | 100.0% | 9.6 (6.0 to 12.2) | 558 (454 to 752) |  | 6386 (4625 to 8134) | 0 (0 to 0) |
| b:Nasus | 100.0% | 4.4 (3.7 to 7.4) | 81 (40 to 278) | 3.5 (3.0 to 4.5) 97% | 2375 (2196 to 3554) | 95 (0 to 597) |
| b:Lillia | 100.0% | 6.3 (3.3 to 11.5) | 366 (43 to 482) | 4.6 (3.6 to 8.2) 91% | 2118 (1709 to 2948) | 287 (0 to 428) |
| a:Pentakill Ghoul | 95.2% | 7.6 (7.0 to 16.7) | 49 (13 to 126) |  | 259 (210 to 315) | 0 (0 to 0) |
| a:Pentakill Ghoul | 72.2% | 12.7 (8.9 to 18.3) | 80 (17 to 164) |  | 244 (26 to 364) | 0 (0 to 0) |
| a:Pentakill Ghoul | 55.3% | 13.5 (11.1 to 18.6) | 83 (20 to 154) |  | 205 (0 to 362) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r4c3 100% | a r3c4 100% | a r2c4 100% |
| a:Viego | a r3c3 100% | a r2c2 100% | a r2c2 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c2 51%, a r2c5 49% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r3c2 100% | a r2c1 100% | a r1c2 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Seraphine | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Alune | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Jax | b r3c7 100% | b r1c6 100% | b r1c6 100% |
| b:Leona | b r3c2 100% | b r2c2 100% | b r2c6 100% |
| b:Dr. Mundo | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:K'Sante | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Vi | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Kennen | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Nasus | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Lillia | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 6-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.2 (17.8 to 20.7)s.

Survivors: a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 14.0%; a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Pentakill Ghoul 12.7%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 12.0%; a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser 10.7%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul 6.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 1.0% | 16.9 (16.3 to 18.6) | 994 (597 to 1444) |  | 524 (366 to 1081) | 336 (254 to 420) |
| a:Viego | 45.5% | 14.4 (10.6 to 18.2) | 1541 (803 to 2519) | 4.2 (4.2 to 4.2) 100%; 10.7 (10.0 to 12.2) 97%; 16.7 (15.5 to 18.7) 43% | 914 (606 to 1108) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1785 (1333 to 2713) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 14.8) 100% | 0 (0 to 191) | 0 (0 to 0) |
| a:Nidalee | 0.5% | 14.4 (14.4 to 18.5) | 14884 (12168 to 17003) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 6.3) 100%; 8.9 (8.9 to 9.8) 100%; 11.6 (11.6 to 13.3) 100%; 14.7 (14.3 to 16.2) 100%; 18.0 (16.5 to 19.2) 76% | 1143 (580 to 2204) | 1315 (603 to 3064) |
| a:Mel | 0.0% |  | 5827 (4681 to 7553) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 12.9 (12.2 to 13.5) 100%; 18.2 (17.3 to 19.0) 79% | 0 (0 to 335) | 513 (326 to 816) |
| a:Rell | 0.0% |  | 2126 (1511 to 2787) | 5.6 (5.6 to 5.6) 100%; 17.7 (14.1 to 19.7) 39% | 2365 (1842 to 3942) | 1121 (1121 to 2401) |
| a:Yorick | 0.0% |  | 955 (564 to 1139) | 11.4 (11.4 to 13.6) 100% | 951 (605 to 1166) | 721 (513 to 783) |
| a:Garen | 46.0% | 14.5 (13.4 to 18.7) | 1557 (1265 to 1910) | 1.6 (1.1 to 1.6) 100%; 6.0 (5.8 to 6.9) 100%; 11.4 (8.8 to 14.7) 99% | 9198 (7153 to 10587) | 3677 (3335 to 4047) |
| a:Mordekaiser | 0.2% | 17.6 (17.6 to 17.6) | 10220 (8485 to 12627) | 6.7 (6.7 to 6.7) 100% | 4587 (2987 to 6174) | 4196 (2940 to 5421) |
| b:Nasus | 100.0% | 14.3 (6.3 to 16.6) | 846 (187 to 1048) | 7.8 (4.7 to 8.2) 100% | 3934 (2294 to 5039) | 884 (73 to 1016) |
| b:Lillia | 100.0% | 6.9 (5.0 to 8.7) | 258 (214 to 366) | 5.4 (3.4 to 5.4) 97% | 2590 (2178 to 3065) | 428 (287 to 428) |
| b:Kennen | 100.0% | 14.6 (7.9 to 16.5) | 1069 (568 to 1250) |  | 6257 (3847 to 7245) | 0 (0 to 0) |
| b:Vi | 100.0% | 14.1 (10.5 to 18.1) | 5280 (3304 to 7183) | 4.2 (4.2 to 4.2) 100%; 12.3 (12.1 to 12.4) 80% | 4007 (3089 to 5144) | 5630 (4681 to 5899) |
| b:Dr. Mundo | 100.0% | 11.4 (9.2 to 13.9) | 1822 (1460 to 2456) | 3.9 (3.0 to 4.5) 100%; 10.7 (9.3 to 11.8) 60% | 7932 (6438 to 10702) | 1278 (913 to 1607) |
| b:Seraphine | 100.0% | 17.2 (7.9 to 19.8) | 2283 (1238 to 3320) | 4.2 (4.2 to 4.2) 100%; 10.8 (10.8 to 10.8) 90%; 17.3 (17.3 to 17.3) 47% | 1224 (963 to 1680) | 0 (0 to 0) |
| b:Leona | 100.0% | 18.5 (12.2 to 19.9) | 920 (668 to 1143) | 7.5 (5.2 to 7.5) 100%; 16.8 (10.9 to 18.7) 89% | 5895 (4268 to 6970) | 1938 (922 to 1938) |
| b:Alune | 100.0% | 18.6 (15.6 to 20.6) | 1315 (619 to 1635) | 6.1 (6.1 to 6.3) 100%; 15.8 (15.8 to 16.2) 94% | 942 (730 to 1281) | 0 (0 to 0) |
| b:Jax | 100.0% | 14.4 (11.4 to 18.4) | 4667 (3222 to 6542) | 2.9 (2.9 to 2.9) 100%; 4.7 (4.7 to 4.7) 100%; 6.5 (6.5 to 6.5) 100%; 8.5 (8.5 to 8.9) 100%; 10.1 (10.1 to 10.5) 100%; 11.7 (11.7 to 12.3) 93%; 13.2 (13.2 to 13.8) 74% | 7628 (5901 to 10862) | 1632 (1210 to 2484) |
| b:K'Sante | 100.0% | 9.3 (7.1 to 13.9) | 216 (158 to 294) | 7.3 (4.7 to 7.3) 99% | 3966 (3497 to 5285) | 749 (749 to 749) |
| b:Training Dummy | 100.0% | 10.4 (3.3 to 17.1) | 0 (0 to 0) |  | 596 (453 to 963) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 9.6 (3.3 to 17.1) | 0 (0 to 0) |  | 598 (444 to 927) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 7.4 (3.3 to 13.2) | 0 (0 to 0) |  | 581 (470 to 841) | 0 (0 to 0) |
| a:Pentakill Ghoul | 69.2% | 13.0 (7.3 to 18.0) | 95 (36 to 248) |  | 243 (66 to 306) | 0 (0 to 0) |
| a:Pentakill Ghoul | 50.3% | 14.8 (9.5 to 18.4) | 104 (42 to 185) |  | 214 (36 to 322) | 0 (0 to 0) |
| a:Pentakill Ghoul | 37.3% | 15.1 (12.3 to 18.5) | 93 (26 to 173) |  | 161 (0 to 312) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c3 100% | a r3c3 100% | a r3c3 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c5 39%, b r1c2 22%, b r2c2 20% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Yorick | a r3c2 100% | a r3c2 100% | a r3c2 100% |
| a:Garen | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Nasus | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:Lillia | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Kennen | a r1c2 100% | a r2c2 100% | a r2c2 100% |
| b:Vi | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Dr. Mundo | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Seraphine | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Leona | b r3c7 100% | b r2c6 100% | a r2c1 100% |
| b:Alune | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Jax | b r3c1 100% | b r1c1 100% | a r1c7 100% |
| b:K'Sante | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Training Dummy | b r3c3 100% | b r3c3 100% | b r3c3 100% |
| b:Training Dummy | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 6-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.1 (17.3 to 20.3)s.

Survivors: a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 21.3%; a Olaf+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 14.5%; a Olaf+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul 13.7%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul 10.0%; a Olaf+Karthus+Nidalee+Mel+Rell+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 7.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 3.7% | 19.5 (15.7 to 20.1) | 1052 (589 to 1373) |  | 711 (371 to 1448) | 312 (238 to 1082) |
| a:Viego | 57.5% | 14.0 (13.3 to 17.1) | 1492 (1136 to 2300) | 4.2 (4.2 to 4.2) 100%; 9.9 (9.3 to 11.3) 100%; 15.7 (14.9 to 18.6) 39% | 976 (767 to 1034) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 2040 (1372 to 3625) | 6.2 (6.2 to 6.2) 100%; 14.8 (13.4 to 16.5) 100% | 29 (15 to 68) | 0 (0 to 0) |
| a:Nidalee | 0.3% | 19.0 (17.2 to 19.0) | 14836 (12633 to 17222) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.4) 100%; 6.1 (6.1 to 6.2) 100%; 8.9 (8.9 to 10.3) 100%; 11.7 (11.6 to 13.3) 100%; 14.7 (14.3 to 16.2) 100%; 17.5 (16.2 to 19.2) 67% | 1003 (439 to 1687) | 949 (0 to 1821) |
| a:Mel | 0.0% |  | 5572 (4814 to 7012) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 13.0 (12.3 to 13.7) 100%; 18.7 (17.3 to 19.7) 49% | 61 (42 to 86) | 308 (163 to 525) |
| a:Rell | 0.0% |  | 1157 (836 to 1628) | 6.0 (5.7 to 6.0) 100% | 1543 (1087 to 3035) | 1121 (1121 to 2369) |
| a:Yorick | 99.0% | 12.5 (12.4 to 14.1) | 794 (605 to 939) | 5.3 (5.3 to 5.3) 100% | 2706 (2669 to 2739) | 682 (682 to 682) |
| a:Garen | 15.0% | 17.0 (13.9 to 18.0) | 1878 (1577 to 2352) | 1.6 (1.6 to 1.7) 100%; 6.0 (5.7 to 6.2) 100%; 10.2 (9.7 to 11.0) 100%; 14.6 (14.1 to 18.3) 57% | 12698 (11053 to 15644) | 5285 (3945 to 5662) |
| a:Mordekaiser | 0.0% |  | 10429 (7817 to 12504) | 6.7 (6.7 to 6.7) 100% | 1118 (904 to 1481) | 1122 (900 to 1492) |
| b:Nasus | 100.0% | 8.4 (6.3 to 13.8) | 290 (133 to 771) | 7.3 (4.5 to 7.6) 99% | 2916 (2289 to 4497) | 179 (0 to 1124) |
| b:Lillia | 100.0% | 6.3 (4.5 to 7.1) | 245 (206 to 268) | 5.4 (3.2 to 5.4) 97% | 2698 (2199 to 3341) | 428 (287 to 428) |
| b:Kennen | 100.0% | 15.9 (9.5 to 17.8) | 1179 (729 to 1367) |  | 5609 (3798 to 7003) | 0 (0 to 0) |
| b:Vi | 100.0% | 13.5 (10.4 to 17.1) | 4428 (3121 to 6607) | 4.2 (4.2 to 4.2) 100%; 12.3 (12.3 to 12.3) 75% | 3918 (3127 to 4926) | 5537 (4685 to 5868) |
| b:Dr. Mundo | 100.0% | 9.8 (8.8 to 12.2) | 1574 (1291 to 2080) | 3.9 (3.0 to 4.5) 100%; 9.5 (8.9 to 11.6) 31% | 7834 (6571 to 10061) | 913 (913 to 1388) |
| b:Seraphine | 100.0% | 18.9 (15.4 to 20.3) | 3767 (2599 to 4088) | 3.7 (3.7 to 3.7) 100%; 9.4 (9.4 to 9.4) 100%; 15.0 (15.0 to 15.0) 96% | 1136 (878 to 1500) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 16.5 (10.1 to 19.2) | 430 (260 to 564) | 15.1 (6.8 to 17.0) 99% | 4180 (3475 to 5340) | 749 (749 to 749) |
| b:Leona | 100.0% | 12.8 (9.6 to 15.5) | 583 (422 to 750) | 7.9 (4.2 to 8.6) 100%; 13.4 (12.5 to 14.4) 33% | 5190 (4062 to 8194) | 829 (829 to 1659) |
| b:Alune | 100.0% | 17.5 (13.7 to 19.2) | 1075 (550 to 1341) | 6.1 (6.1 to 6.1) 100%; 15.8 (15.8 to 15.9) 87% | 937 (757 to 1245) | 0 (0 to 0) |
| b:Jax | 100.0% | 14.5 (11.9 to 18.5) | 4264 (3063 to 5896) | 1.6 (1.6 to 1.6) 100%; 3.5 (3.5 to 3.5) 100%; 5.3 (5.3 to 5.3) 100%; 7.0 (7.0 to 7.0) 100%; 8.6 (8.6 to 9.3) 100%; 10.2 (10.2 to 10.8) 99%; 11.7 (11.7 to 12.3) 95% | 7120 (6145 to 9601) | 1413 (1121 to 1991) |
| b:Training Dummy | 100.0% | 12.3 (3.3 to 16.4) | 0 (0 to 0) |  | 583 (464 to 935) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 12.3 (4.0 to 16.4) | 0 (0 to 0) |  | 598 (453 to 926) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 7.4 (3.1 to 12.2) | 0 (0 to 0) |  | 535 (450 to 758) | 0 (0 to 0) |
| a:Pentakill Ghoul | 64.2% | 12.5 (7.1 to 17.3) | 76 (0 to 192) |  | 226 (34 to 274) | 0 (0 to 0) |
| a:Pentakill Ghoul | 47.0% | 16.0 (10.4 to 17.5) | 78 (0 to 146) |  | 186 (0 to 264) | 0 (0 to 0) |
| a:Pentakill Ghoul | 25.8% | 16.3 (14.0 to 17.7) | 79 (0 to 123) |  | 120 (0 to 251) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c2 100% | a r2c1 100% | a r2c1 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c2 38%, a r2c7 21%, a r2c5 21% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Yorick | a r2c2 100% | a r2c2 100% | a r2c2 100% |
| a:Garen | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Nasus | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:Lillia | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Kennen | a r1c2 100% | a r1c2 100% | a r1c2 100% |
| b:Vi | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Dr. Mundo | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Seraphine | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:K'Sante | b r3c1 100% | b r3c2 100% | b r1c5 100% |
| b:Leona | b r3c2 100% | b r2c1 100% | a r1c7 100% |
| b:Alune | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Jax | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Training Dummy | b r3c3 100% | b r3c3 100% | b r3c3 100% |
| b:Training Dummy | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
