# agrim's Kayle game: 23 fights predicted before any result

Saved before any result, path or cast time was read. 600 runs per fight. Commit 242d9e6, code checksum 8f3d3011, copy in `frozen/23_fights_8f3d3011.tgz`. Run one with `RUNS=600 node predictions/predict.mjs <round> x blind_2026-12-24b`.

**A blind test on a normal game.** Nothing from this recording was used to build the sim, and no result was known when this was saved. The version has the movement rules, the abilities read from agrim's Tocker's runs and the damage fixes of pull request 35.

**Left out:** 5-1, 5-5 and 5-6, because items go on during the fight.

**Less sure inputs:**
- Pain into Passion (3-1, 4-1, 5-3): the Bling total is higher than the number showing.
- The enemy's Illbeats Mixer isn't read in 3-2 and 4-5, nor agrim's in 3-5.
- The Biases in 5-2 aren't read, and the enemy's Infernal Idol in 4-5 could be one row off.
- Neeko in 3-3 and Yone in 4-1 are named from their models only.
- Rabadon's takedowns with Deadlier Caps (2-2, 4-2) and the gold for Gambler's Blade (2-1, 3-5) aren't read.

**How it will be judged:** winner, length, who lives, death and cast times and damage per unit, and places at 0.4, 1 and 2.5s with `tools/paths.mjs`. agrim plays player 5 five times from 6-1 on with nearly the same boards, so those five aren't independent. One fight's winner is weak evidence, so close fights are judged by their events first. To see what waiting for a teammate is worth, run the frozen code with `RULES='{"first_step_waits_for_shorter_way":false}'` on the same paths.

| Round | agrim wins | Length, s |
|---|---|---|
| 2-1 | 100.0% | 18.7 (17.8 to 19.1) |
| 2-2 | 92.5% | 24.0 (23.4 to 25.3) |
| 2-3 | 100.0% | 19.9 (19.2 to 20.8) |
| 2-5 | 0.0% | 15.1 (13.5 to 18.5) |
| 2-6 | 100.0% | 19.8 (19.0 to 20.4) |
| 3-1 | 62.0% | 27.9 (27.3 to 28.9) |
| 3-2 | 0.0% | 22.1 (19.5 to 23.4) |
| 3-3 | 5.5% | 30.4 (29.4 to 32.0) |
| 3-5 | 2.5% | 27.2 (26.0 to 29.5) |
| 3-6 | 0.0% | 20.8 (19.0 to 21.5) |
| 4-1 | 100.0% | 22.9 (22.9 to 22.9) |
| 4-2 | 100.0% | 19.7 (19.5 to 20.5) |
| 4-3 | 100.0% | 20.1 (19.6 to 20.7) |
| 4-5 | 100.0% | 22.7 (22.3 to 23.1) |
| 4-6 | 100.0% | 28.9 (28.3 to 29.4) |
| 5-2 | 100.0% | 24.0 (21.8 to 24.7) |
| 5-3 | 100.0% | 18.8 (17.7 to 19.5) |
| 6-1 | 0.0% | 23.2 (22.6 to 24.2) |
| 6-2 | 98.2% | 19.7 (19.2 to 22.0) |
| 6-3 | 100.0% | 21.6 (19.9 to 23.2) |
| 6-5 | 65.5% | 23.0 (20.4 to 28.6) |
| 6-6 | 54.0% | 23.0 (21.4 to 26.0) |
| 7-1 | 2.3% | 20.1 (18.0 to 21.4) |

## 2-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 18.7 (17.8 to 19.1)s.

Survivors: a Braum+Gnar 97.2%; a Taric+Braum+Gnar 2.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Taric | 97.2% | 14.3 (14.3 to 14.5) | 587 (476 to 659) | 7.5 (7.4 to 8.9) 100% | 1259 (1234 to 1284) | 700 (700 to 700) |
| a:Braum | 0.0% |  | 573 (479 to 620) | 14.6 (14.1 to 15.5) 99% | 531 (349 to 607) | 385 (385 to 385) |
| a:Gnar | 0.0% |  | 1360 (1233 to 1458) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 8.0 (8.0 to 8.7) 100%; 10.9 (10.8 to 10.9) 100%; 12.9 (12.7 to 13.1) 100%; 14.6 (14.5 to 14.8) 100%; 16.2 (16.1 to 16.5) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Gnar | 100.0% | 18.7 (17.8 to 19.1) | 1291 (1107 to 1340) | 2.4 (2.4 to 2.4) 100%; 4.8 (4.8 to 4.8) 100%; 7.2 (7.2 to 7.2) 100%; 9.3 (9.3 to 9.3) 100%; 11.4 (11.4 to 11.4) 100%; 13.4 (13.4 to 13.4) 100%; 15.5 (15.3 to 15.5) 100% | 129 (125 to 150) | 0 (0 to 0) |
| b:Karthus | 100.0% | 14.7 (14.5 to 15.2) | 779 (763 to 801) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 13.4) 100% | 174 (166 to 191) | 0 (0 to 0) |
| b:Olaf | 100.0% | 11.4 (10.5 to 11.8) | 292 (262 to 343) |  | 551 (532 to 567) | 952 (952 to 973) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Taric | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Braum | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Gnar | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| b:Gnar | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Karthus | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Olaf | b r1c5 100% | b r1c5 100% | b r1c5 100% |

## 2-2

Win odds: a 92.5%, b 7.5%, draw 0.0%. Length 24.0 (23.4 to 25.3)s.

Survivors: a Braum+Gnar 52.3%; a Gnar 40.2%; b Lux 7.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Taric | 100.0% | 19.9 (17.0 to 21.0) | 799 (636 to 911) | 9.6 (9.4 to 10.6) 100% | 1375 (1242 to 1392) | 700 (700 to 700) |
| a:Braum | 47.7% | 22.0 (21.0 to 24.0) | 616 (540 to 674) | 10.6 (10.4 to 10.6) 100% | 1207 (1149 to 1310) | 385 (385 to 385) |
| a:Gnar | 7.5% | 25.3 (25.3 to 25.3) | 2226 (2077 to 2417) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 8.0 (8.0 to 8.0) 100%; 10.2 (10.1 to 10.3) 100%; 12.2 (12.1 to 12.3) 100%; 13.9 (13.8 to 14.0) 100%; 15.5 (15.4 to 15.6) 100% | 54 (54 to 185) | 0 (0 to 0) |
| b:Lux | 92.5% | 24.0 (23.4 to 25.0) | 2068 (2041 to 2497) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100%; 15.0 (15.0 to 15.0) 100%; 20.1 (20.1 to 20.1) 100% | 210 (190 to 230) | 26 (13 to 26) |
| b:Yunara | 100.0% | 21.5 (21.1 to 22.2) | 706 (657 to 756) | 3.6 (3.6 to 3.6) 100%; 14.2 (14.2 to 14.2) 100% | 173 (155 to 180) | 12 (12 to 12) |
| b:Elise | 100.0% | 16.2 (15.6 to 17.0) | 333 (287 to 371) | 13.3 (12.7 to 14.2) 100% | 457 (446 to 479) | 38 (32 to 38) |
| b:Olaf | 100.0% | 8.9 (8.9 to 10.2) | 219 (194 to 257) |  | 447 (429 to 467) | 760 (760 to 779) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Taric | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Braum | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Gnar | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| b:Lux | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Yunara | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Elise | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Olaf | b r1c5 100% | b r1c5 100% | b r1c5 100% |

## 2-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.9 (19.2 to 20.8)s.

Survivors: a Taric+Gnar+Samira 59.0%; a Taric+Braum+Gnar+Samira 41.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Taric | 0.0% |  | 656 (604 to 723) | 11.9 (11.9 to 12.4) 100% | 666 (619 to 720) | 700 (700 to 700) |
| a:Braum | 59.0% | 18.2 (17.2 to 19.5) | 476 (372 to 569) | 7.9 (7.9 to 8.6) 100% | 1495 (1416 to 1616) | 385 (385 to 385) |
| a:Gnar | 0.0% |  | 2099 (1980 to 2308) | 3.0 (3.0 to 3.0) 100%; 5.8 (5.8 to 5.8) 100%; 8.2 (8.2 to 8.2) 100%; 10.3 (10.3 to 10.3) 100%; 12.3 (12.3 to 12.3) 100%; 14.0 (14.0 to 14.0) 100%; 15.6 (15.6 to 17.4) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Samira | 0.0% |  | 787 (712 to 859) | 7.3 (7.3 to 7.3) 100%; 16.0 (15.7 to 17.3) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Ezreal | 100.0% | 19.9 (19.2 to 20.8) | 1507 (1457 to 1557) | 4.8 (4.8 to 4.8) 100%; 10.7 (10.7 to 10.7) 100%; 16.5 (16.5 to 16.5) 100% | 328 (320 to 362) | 0 (0 to 0) |
| b:Sett | 100.0% | 5.0 (4.8 to 5.9) | 89 (78 to 99) |  | 247 (240 to 279) | 0 (0 to 0) |
| b:Kennen | 100.0% | 15.8 (14.3 to 16.7) | 686 (551 to 742) |  | 1551 (1478 to 1684) | 0 (0 to 0) |
| b:Kayn | 100.0% | 8.3 (8.1 to 14.6) | 216 (188 to 458) | 4.8 (4.8 to 4.8) 100%; 10.0 (8.7 to 10.0) 39%; 13.8 (13.0 to 13.8) 29% | 261 (254 to 283) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Taric | a r1c3 100% | a r1c4 100% | a r1c4 100% |
| a:Braum | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Gnar | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Samira | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Ezreal | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Sett | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Kennen | a r1c6 100% | a r1c5 100% | a r1c5 100% |
| b:Kayn | b r1c2 100% | b r2c3 100% | b r2c4 100% |

## 2-5

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 15.1 (13.5 to 18.5)s.

Survivors: b Senna+Lucian+Kennen+K'Sante+Ekko 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Taric | 100.0% | 11.7 (10.0 to 14.0) | 202 (170 to 250) | 7.3 (6.9 to 8.3) 100% | 1454 (1398 to 1672) | 350 (350 to 700) |
| a:Braum | 100.0% | 7.0 (4.4 to 9.9) | 81 (32 to 113) | 4.7 (4.7 to 6.2) 50% | 925 (667 to 1310) | 385 (0 to 385) |
| a:Gnar | 100.0% | 14.2 (12.6 to 18.5) | 947 (757 to 1465) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 8.0 (8.0 to 8.0) 100%; 10.1 (10.1 to 10.1) 100%; 12.1 (12.1 to 12.1) 100%; 13.8 (13.8 to 13.8) 81%; 15.4 (15.4 to 15.4) 31% | 147 (136 to 269) | 0 (0 to 0) |
| a:Samira | 100.0% | 15.0 (13.3 to 17.3) | 174 (154 to 274) | 7.3 (7.3 to 7.3) 100% | 114 (108 to 170) | 0 (0 to 0) |
| b:Senna | 0.0% |  | 3595 (3198 to 4000) | 2.0 (2.0 to 2.0) 100%; 3.6 (3.6 to 3.6) 100%; 6.2 (6.2 to 6.2) 100%; 9.1 (9.1 to 9.1) 100%; 10.8 (10.8 to 11.6) 100%; 13.3 (13.1 to 13.3) 100%; 16.2 (16.2 to 16.7) 27% | 0 (0 to 0) | 0 (0 to 0) |
| b:Lucian | 0.0% |  | 617 (582 to 774) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.8) 100%; 16.0 (15.6 to 16.0) 31% | 0 (0 to 0) | 0 (0 to 0) |
| b:Kennen | 0.0% |  | 770 (713 to 952) |  | 2809 (2433 to 4082) | 0 (0 to 0) |
| b:K'Sante | 0.0% |  | 313 (253 to 383) |  | 232 (210 to 309) | 0 (0 to 0) |
| b:Ekko | 0.0% |  | 383 (332 to 467) |  | 71 (46 to 133) | 14 (8 to 31) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Taric | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Braum | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Gnar | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Samira | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Lucian | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Kennen | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:K'Sante | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Ekko | a r1c5 100% | a r2c4 100% | a r2c3 100% |

## 2-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.8 (19.0 to 20.4)s.

Survivors: a Taric+Gnar+Samira 87.0%; a Taric+Braum+Gnar+Samira 13.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Taric | 0.0% |  | 512 (454 to 573) | 9.1 (9.1 to 9.3) 100% | 1180 (1051 to 1345) | 700 (700 to 700) |
| a:Braum | 87.0% | 15.6 (14.6 to 16.8) | 388 (333 to 472) | 8.7 (7.6 to 8.8) 100% | 1464 (1321 to 1615) | 385 (385 to 385) |
| a:Gnar | 0.0% |  | 2007 (1813 to 2143) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 8.0 (8.0 to 8.0) 100%; 10.1 (10.1 to 10.1) 100%; 12.1 (12.1 to 12.1) 100%; 13.8 (13.8 to 13.8) 100%; 16.0 (15.4 to 16.0) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Samira | 0.0% |  | 709 (605 to 789) | 7.3 (7.3 to 7.3) 100%; 15.7 (15.7 to 16.0) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Samira | 100.0% | 19.8 (19.0 to 20.4) | 956 (896 to 1021) | 7.8 (7.8 to 7.8) 100%; 16.2 (16.2 to 16.2) 100% | 192 (175 to 215) | 0 (0 to 0) |
| b:Qiyana | 100.0% | 17.0 (16.5 to 17.5) | 1639 (1438 to 1832) | 5.0 (5.0 to 5.0) 100%; 10.5 (8.8 to 10.8) 100%; 14.6 (14.0 to 15.8) 100% | 397 (367 to 435) | 33 (0 to 115) |
| b:Nasus | 100.0% | 15.0 (13.9 to 15.5) | 338 (246 to 402) | 11.1 (10.8 to 11.8) 100% | 1195 (1039 to 1304) | 360 (120 to 420) |
| b:Kennen | 100.0% | 8.0 (7.8 to 8.0) | 248 (235 to 269) |  | 1273 (1186 to 1317) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Taric | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Braum | b r1c6 100% | b r1c5 100% | b r1c5 100% |
| a:Gnar | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Samira | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| b:Samira | b r3c2 100% | b r3c2 100% | b r3c2 100% |
| b:Qiyana | b r2c3 100% | b r2c4 100% | b r2c4 100% |
| b:Nasus | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Kennen | a r1c4 100% | a r1c4 100% | a r1c4 100% |

## 3-1

Win odds: a 62.0%, b 38.0%, draw 0.0%. Length 27.9 (27.3 to 28.9)s.

Survivors: a Ekko+Gnar 32.2%; b Senna 27.0%; a Gnar 21.0%; b Senna+Lucian 11.0%; a Ekko+Taric+Gnar 7.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 100.0% | 5.4 (5.4 to 5.4) | 81 (54 to 103) | 4.9 (4.3 to 4.9) 100% | 1019 (977 to 1138) | 37 (37 to 74) |
| a:Ekko | 60.7% | 24.3 (24.0 to 27.0) | 657 (532 to 740) | 22.4 (19.5 to 25.1) 100% | 1843 (1058 to 2175) | 472 (306 to 549) |
| a:Taric | 91.2% | 21.3 (18.4 to 24.2) | 705 (551 to 920) | 14.3 (12.2 to 15.1) 100%; 20.6 (19.5 to 21.8) 41% | 2344 (2232 to 2957) | 700 (700 to 1400) |
| a:Braum | 100.0% | 12.0 (9.1 to 12.1) | 299 (119 to 341) | 9.3 (9.3 to 9.3) 61% | 1607 (1213 to 1820) | 385 (0 to 385) |
| a:Gnar | 38.0% | 27.4 (27.3 to 27.8) | 3362 (3087 to 3661) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 9.2 (9.2 to 9.2) 100%; 11.3 (11.3 to 11.3) 100%; 13.3 (13.3 to 13.3) 100%; 15.0 (15.0 to 15.1) 100%; 16.7 (16.6 to 16.7) 100% | 60 (20 to 271) | 0 (0 to 0) |
| b:Senna | 62.0% | 28.1 (26.2 to 28.9) | 4710 (4014 to 4967) | 2.2 (2.2 to 2.2) 100%; 5.2 (5.2 to 5.2) 100%; 8.2 (8.2 to 8.2) 100%; 11.1 (11.1 to 11.6) 100%; 14.5 (14.5 to 14.5) 100%; 17.5 (17.5 to 17.5) 100%; 20.5 (20.5 to 20.5) 100% | 476 (222 to 518) | 0 (0 to 0) |
| b:Lucian | 89.0% | 23.6 (22.7 to 28.4) | 717 (658 to 948) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 100%; 15.6 (15.6 to 15.6) 100%; 19.8 (19.8 to 19.8) 100%; 23.9 (23.9 to 23.9) 47% | 174 (0 to 203) | 0 (0 to 0) |
| b:Qiyana | 100.0% | 20.9 (20.2 to 21.4) | 1209 (1044 to 1342) | 5.2 (5.2 to 5.2) 100%; 10.3 (9.2 to 11.4) 100%; 15.3 (13.2 to 16.5) 100%; 19.8 (17.5 to 20.1) 84% | 332 (312 to 367) | 22 (0 to 58) |
| b:Kennen | 100.0% | 18.2 (17.6 to 19.1) | 428 (404 to 469) |  | 604 (572 to 640) | 0 (0 to 0) |
| b:Amumu | 100.0% | 12.7 (12.5 to 13.4) | 418 (391 to 449) | 5.9 (5.9 to 6.7) 100% | 1424 (1405 to 1485) | 450 (450 to 450) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Taric | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Braum | b r1c2 100% | b r2c2 100% | b r2c3 100% |
| a:Gnar | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Lucian | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Qiyana | a r1c2 100% | b r1c5 100% | b r1c5 100% |
| b:Kennen | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:Amumu | b r1c4 100% | b r1c4 100% | b r1c4 100% |

## 3-2

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 22.1 (19.5 to 23.4)s.

Survivors: b Draven+Gnar+Samira 49.7%; b Draven+Gnar+Samira+Gragas 44.0%; b Gnar+Samira 3.3%; b Gnar+Samira+Gragas 3.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 100.0% | 17.4 (16.4 to 18.6) | 577 (460 to 668) |  | 960 (754 to 1059) | 833 (811 to 873) |
| a:Taric | 100.0% | 15.5 (14.5 to 16.5) | 522 (476 to 578) | 8.8 (8.5 to 9.1) 100% | 1538 (1504 to 1570) | 700 (700 to 700) |
| a:Braum | 100.0% | 8.8 (8.6 to 10.8) | 355 (343 to 398) | 6.1 (6.1 to 6.1) 98% | 1343 (1275 to 1643) | 385 (385 to 385) |
| a:Karthus | 100.0% | 19.5 (17.7 to 21.8) | 862 (811 to 1161) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 13.6) 100% | 175 (166 to 210) | 0 (0 to 0) |
| a:Gnar | 100.0% | 20.9 (19.5 to 23.4) | 2686 (2289 to 3410) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 7.9 (7.9 to 7.9) 100%; 10.0 (10.0 to 10.0) 100%; 11.9 (11.9 to 11.9) 100%; 13.6 (13.6 to 13.6) 100%; 15.2 (15.2 to 15.2) 100% | 234 (226 to 260) | 0 (0 to 0) |
| b:Draven | 6.3% | 19.2 (19.2 to 23.3) | 2524 (2227 to 2851) | 3.9 (3.9 to 3.9) 100%; 9.8 (9.8 to 9.8) 100%; 15.3 (15.3 to 15.9) 100%; 21.4 (21.4 to 21.4) 59% | 0 (0 to 272) | 0 (0 to 0) |
| b:Gnar | 0.0% |  | 2257 (1904 to 2457) | 2.9 (2.9 to 2.9) 100%; 6.0 (6.0 to 6.0) 100%; 8.9 (8.9 to 8.9) 100%; 11.6 (11.6 to 11.6) 100%; 14.2 (14.2 to 14.3) 100%; 17.0 (16.7 to 17.8) 100%; 19.6 (19.2 to 20.4) 98% | 0 (0 to 107) | 0 (0 to 0) |
| b:Samira | 0.0% |  | 1168 (1085 to 1264) | 7.3 (7.3 to 7.3) 100%; 15.7 (15.7 to 16.7) 100% | 0 (0 to 22) | 0 (0 to 0) |
| b:Gragas | 53.0% | 21.4 (20.3 to 22.2) | 454 (261 to 550) | 14.2 (13.9 to 14.2) 100% | 1329 (876 to 1399) | 394 (374 to 394) |
| b:Illaoi | 100.0% | 11.8 (11.8 to 11.8) | 364 (277 to 415) | 9.6 (9.5 to 9.9) 99% | 609 (591 to 636) | 300 (300 to 300) |
| b:Olaf | 100.0% | 16.1 (15.8 to 17.9) | 646 (571 to 732) |  | 1560 (1456 to 1684) | 1549 (1521 to 1549) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Braum | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Gnar | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Draven | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Gnar | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Samira | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Gragas | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Illaoi | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Olaf | b r1c4 100% | b r1c4 100% | b r1c4 100% |

## 3-3

Win odds: a 5.5%, b 94.5%, draw 0.0%. Length 30.4 (29.4 to 32.0)s.

Survivors: b Ezreal 92.7%; a Gnar 3.2%; a Karthus 2.0%; b Ezreal+Neeko 1.7%; a Karthus+Gnar 0.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 100.0% | 5.9 (5.7 to 6.2) | 169 (154 to 185) |  | 1516 (1439 to 1603) | 156 (137 to 173) |
| a:Taric | 100.0% | 23.4 (22.3 to 24.4) | 904 (817 to 1016) | 8.7 (8.4 to 8.9) 100%; 22.3 (21.1 to 22.8) 64% | 2856 (2481 to 3153) | 1050 (700 to 1050) |
| a:Olaf | 100.0% | 17.6 (17.4 to 20.7) | 624 (508 to 773) |  | 1566 (1351 to 1977) | 833 (832 to 873) |
| a:Braum | 100.0% | 15.2 (15.1 to 17.5) | 414 (381 to 478) | 10.9 (10.7 to 11.6) 97% | 2192 (2153 to 2374) | 385 (385 to 385) |
| a:Karthus | 97.7% | 27.6 (26.0 to 28.6) | 1486 (1247 to 1723) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 13.4) 100%; 22.3 (22.0 to 22.3) 100% | 179 (166 to 204) | 0 (0 to 0) |
| a:Gnar | 96.5% | 30.0 (29.4 to 30.4) | 5456 (4902 to 6063) | 3.3 (3.3 to 3.3) 100%; 6.0 (6.0 to 6.0) 100%; 8.4 (8.4 to 8.4) 100%; 10.5 (10.5 to 10.5) 100%; 12.3 (12.3 to 12.5) 100%; 14.1 (14.1 to 14.2) 100%; 15.6 (15.6 to 17.7) 100% | 345 (242 to 432) | 0 (0 to 0) |
| b:Ezreal | 5.5% | 32.1 (30.7 to 33.4) | 5839 (5456 to 6111) | 4.7 (4.7 to 4.7) 100%; 10.6 (10.5 to 10.8) 100%; 16.6 (16.3 to 16.6) 100%; 22.4 (21.2 to 22.4) 100%; 28.7 (28.4 to 29.4) 100% | 217 (0 to 590) | 0 (0 to 0) |
| b:Neeko | 98.2% | 28.2 (27.0 to 29.1) | 1131 (897 to 1247) | 6.2 (6.2 to 6.2) 100%; 13.2 (13.2 to 13.2) 100%; 20.1 (20.1 to 20.1) 100%; 27.1 (27.0 to 27.3) 82% | 280 (270 to 305) | 0 (0 to 0) |
| b:Galio | 100.0% | 25.2 (24.2 to 26.3) | 524 (474 to 589) | 13.9 (13.4 to 14.4) 100% | 921 (870 to 979) | 459 (459 to 459) |
| b:Kayn | 99.8% | 18.0 (15.6 to 24.6) | 785 (730 to 1034) | 3.9 (3.9 to 3.9) 100%; 7.6 (7.6 to 7.6) 100%; 11.3 (11.3 to 11.3) 100%; 15.0 (15.0 to 15.0) 100%; 19.1 (19.0 to 19.5) 29%; 22.8 (22.7 to 24.4) 27% | 282 (260 to 345) | 0 (0 to 0) |
| b:Sett | 100.0% | 12.4 (11.7 to 12.4) | 446 (396 to 499) | 5.8 (5.4 to 5.8) 100%; 12.2 (12.1 to 12.2) 42% | 938 (900 to 962) | 604 (551 to 604) |
| b:Amumu | 100.0% | 23.2 (22.8 to 23.9) | 639 (587 to 691) | 15.9 (14.9 to 15.9) 100% | 1473 (1333 to 1548) | 311 (292 to 442) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Olaf | b r1c3 100% | b r2c3 100% | b r2c3 100% |
| a:Braum | b r1c2 100% | b r2c2 100% | b r3c3 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Gnar | a r3c7 100% | a r3c7 100% | a r3c7 100% |
| b:Ezreal | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Neeko | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Galio | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Kayn | b r3c5 100% | b r3c4 100% | b r3c4 100% |
| b:Sett | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Amumu | b r1c6 100% | a r1c3 100% | a r1c3 100% |

## 3-5

Win odds: a 2.5%, b 97.5%, draw 0.0%. Length 27.2 (26.0 to 29.5)s.

Survivors: b Karthus+Gnar+Ziggs 53.7%; b Karthus+Gnar+Ziggs+Swain 41.7%; a Karthus+Gnar 2.5%; b Karthus+Ziggs 1.2%; b Karthus 0.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Swain | 100.0% | 22.0 (16.5 to 25.1) | 952 (672 to 1075) | 7.4 (7.4 to 7.6) 100% | 1383 (894 to 1764) | 0 (0 to 344) |
| a:Taric | 100.0% | 21.5 (20.8 to 25.1) | 655 (590 to 784) | 11.2 (11.2 to 11.2) 100%; 17.0 (16.2 to 18.6) 100%; 23.0 (22.2 to 23.6) 27% | 3098 (3034 to 4246) | 1711 (1333 to 2579) |
| a:Illaoi | 100.0% | 8.4 (8.4 to 8.4) | 294 (259 to 315) | 4.3 (4.3 to 5.8) 100% | 944 (810 to 1067) | 336 (336 to 336) |
| a:Braum | 100.0% | 10.8 (10.5 to 13.6) | 273 (243 to 346) | 8.3 (7.9 to 8.3) 100% | 1439 (1424 to 1785) | 447 (447 to 447) |
| a:Karthus | 97.5% | 27.2 (25.9 to 29.5) | 1338 (1310 to 1817) | 6.2 (6.2 to 6.2) 100%; 13.9 (13.4 to 13.9) 100%; 21.1 (20.6 to 21.1) 100% | 262 (209 to 421) | 0 (0 to 0) |
| a:Gnar | 97.5% | 25.6 (24.1 to 27.2) | 3101 (2640 to 3706) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 8.0 (8.0 to 8.0) 100%; 10.5 (10.4 to 10.5) 100%; 12.4 (12.4 to 12.4) 100%; 14.2 (14.1 to 14.2) 100%; 15.8 (15.6 to 15.8) 100% | 348 (269 to 464) | 0 (0 to 0) |
| b:Karthus | 2.7% | 29.3 (29.2 to 29.6) | 5333 (4667 to 6123) | 3.2 (3.2 to 3.2) 100%; 7.5 (7.5 to 7.5) 100%; 14.4 (14.4 to 14.4) 100%; 20.0 (20.0 to 20.0) 100%; 24.5 (24.3 to 25.2) 84% | 0 (0 to 0) | 0 (0 to 0) |
| b:Gnar | 4.3% | 28.3 (27.8 to 29.3) | 3904 (3593 to 4411) | 2.0 (2.0 to 2.0) 100%; 4.1 (4.1 to 4.1) 100%; 6.0 (6.0 to 6.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.5 (9.5 to 9.5) 100%; 11.2 (11.2 to 11.4) 100%; 12.8 (12.8 to 13.0) 100% | 0 (0 to 185) | 0 (0 to 0) |
| b:Ziggs | 3.3% | 30.9 (29.3 to 31.3) | 1260 (1210 to 1548) | 6.4 (6.4 to 6.4) 100%; 13.4 (13.4 to 13.4) 100%; 20.3 (20.3 to 20.4) 100%; 27.6 (27.5 to 28.1) 28% | 0 (0 to 122) | 0 (0 to 0) |
| b:Swain | 58.3% | 25.7 (25.3 to 25.8) | 1265 (1159 to 1406) | 14.5 (14.5 to 14.5) 100% | 1209 (980 to 1264) | 0 (0 to 0) |
| b:Annie | 100.0% | 23.0 (22.7 to 23.6) | 703 (635 to 772) | 14.4 (14.4 to 14.9) 100% | 1835 (1802 to 1900) | 525 (525 to 525) |
| b:Olaf | 100.0% | 13.1 (13.1 to 13.8) | 451 (414 to 488) |  | 2107 (2056 to 2171) | 1454 (1454 to 1454) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Swain | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Illaoi | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Braum | b r1c2 100% | b r2c2 100% | b r2c2 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Gnar | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Karthus | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Gnar | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Ziggs | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Swain | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Annie | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Olaf | b r1c4 100% | b r1c4 100% | b r1c4 100% |

## 3-6

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 20.8 (19.0 to 21.5)s.

Survivors: b Senna+Xayah+Qiyana+K'Sante+Kennen+Ekko 59.2%; b Senna+Xayah+K'Sante+Kennen+Ekko 39.7%; b Senna+Xayah+Qiyana+K'Sante+Kennen 1.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 100.0% | 4.0 (3.7 to 4.4) | 41 (31 to 52) |  | 1120 (1043 to 1664) | 162 (127 to 209) |
| a:Taric | 100.0% | 12.0 (10.0 to 12.0) | 348 (305 to 403) | 8.4 (7.3 to 8.4) 100% | 2436 (2291 to 2641) | 824 (755 to 841) |
| a:Olaf | 100.0% | 16.4 (13.9 to 16.9) | 425 (302 to 640) |  | 1593 (1244 to 2141) | 852 (791 to 872) |
| a:Braum | 100.0% | 18.4 (16.8 to 18.9) | 498 (443 to 556) | 15.3 (13.5 to 15.5) 100% | 1356 (1289 to 1647) | 385 (385 to 385) |
| a:Viego | 100.0% | 7.1 (5.3 to 7.1) | 399 (155 to 445) | 5.1 (5.1 to 5.1) 100% | 320 (294 to 393) | 0 (0 to 0) |
| a:Karthus | 100.0% | 18.8 (18.0 to 20.1) | 950 (821 to 1020) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 13.4) 100% | 102 (85 to 160) | 0 (0 to 0) |
| a:Gnar | 100.0% | 20.8 (19.0 to 21.5) | 2104 (1913 to 2484) | 2.8 (2.8 to 2.8) 100%; 5.6 (5.6 to 5.6) 100%; 7.9 (7.9 to 7.9) 100%; 10.0 (10.0 to 10.0) 100%; 11.9 (11.9 to 11.9) 100%; 13.6 (13.6 to 13.6) 100%; 15.2 (15.2 to 15.2) 100% | 154 (59 to 235) | 0 (0 to 0) |
| b:Senna | 0.0% |  | 6059 (4987 to 6862) | 1.9 (1.9 to 1.9) 100%; 3.5 (3.5 to 3.5) 100%; 6.2 (6.2 to 6.2) 100%; 9.4 (9.0 to 9.4) 100%; 11.0 (10.6 to 11.0) 100%; 13.1 (13.1 to 13.1) 100%; 16.3 (15.9 to 16.3) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Xayah | 0.0% |  | 1549 (856 to 1703) | 8.2 (8.2 to 8.4) 100%; 17.5 (16.8 to 17.9) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Qiyana | 39.7% | 18.3 (17.8 to 19.2) | 1161 (1052 to 1467) | 5.3 (5.3 to 6.0) 100%; 10.8 (9.7 to 11.0) 100%; 15.0 (13.3 to 16.2) 100%; 19.6 (17.0 to 20.7) 21% | 278 (108 to 491) | 37 (0 to 96) |
| b:K'Sante | 0.0% |  | 657 (443 to 776) | 19.3 (18.7 to 20.2) 80% | 444 (47 to 701) | 700 (0 to 700) |
| b:K'Sante | 100.0% | 16.5 (16.5 to 17.0) | 542 (490 to 587) | 8.9 (8.4 to 9.1) 100% | 2309 (2203 to 2371) | 700 (700 to 700) |
| b:Kennen | 0.0% |  | 741 (614 to 854) |  | 201 (192 to 220) | 0 (0 to 0) |
| b:Ekko | 1.2% | 19.0 (18.9 to 19.3) | 498 (457 to 547) | 13.1 (11.5 to 14.0) 100% | 817 (773 to 868) | 515 (495 to 536) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Olaf | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Braum | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Viego | a r3c2 100% | a r2c2 100% | a r2c2 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Gnar | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Xayah | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Qiyana | b r2c6 100% | a r1c3 100% | a r1c3 100% |
| b:K'Sante | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:K'Sante | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Kennen | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Ekko | b r1c3 100% | b r1c3 100% | b r1c3 100% |

## 4-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 22.9 (22.9 to 22.9)s.

Survivors: a Gnar+Kayle 65.0%; a Braum+Gnar+Kayle 24.7%; a Kayle 9.2%; a Taric+Braum+Gnar+Kayle 1.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 100.0% | 6.9 (6.9 to 7.6) | 602 (585 to 637) | 4.1 (4.1 to 4.1) 100% | 1904 (1856 to 1954) | 499 (499 to 499) |
| a:Taric | 98.8% | 21.0 (19.6 to 22.8) | 596 (523 to 670) | 11.1 (10.7 to 11.7) 100%; 15.3 (14.3 to 16.4) 100% | 5184 (4866 to 5691) | 1666 (1620 to 2406) |
| a:Olaf | 100.0% | 10.4 (10.4 to 12.6) | 251 (194 to 521) |  | 1307 (1229 to 1873) | 740 (526 to 764) |
| a:Braum | 74.2% | 21.1 (20.3 to 22.9) | 686 (642 to 737) | 12.2 (12.0 to 12.3) 100% | 2045 (1491 to 2299) | 385 (385 to 385) |
| a:Viego | 100.0% | 7.5 (7.5 to 8.3) | 478 (443 to 705) | 4.0 (4.0 to 4.0) 100%; 7.3 (7.3 to 7.3) 100% | 369 (344 to 502) | 0 (0 to 0) |
| a:Gnar | 9.2% | 22.2 (21.5 to 22.2) | 1854 (1520 to 1997) | 3.7 (3.7 to 3.7) 100%; 7.5 (7.5 to 7.5) 100%; 11.0 (11.0 to 11.0) 100%; 14.1 (14.1 to 14.1) 100%; 17.0 (17.0 to 17.4) 100%; 20.0 (19.9 to 20.6) 100%; 22.5 (22.4 to 22.8) 79% | 30 (0 to 145) | 0 (0 to 0) |
| a:Kayle | 0.0% |  | 9520 (9345 to 9656) | 3.4 (3.4 to 3.4) 100%; 10.8 (10.8 to 10.8) 100%; 17.9 (17.9 to 17.9) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Senna | 100.0% | 22.9 (22.9 to 22.9) | 4617 (4232 to 4841) | 1.8 (1.8 to 1.8) 100%; 3.4 (3.4 to 3.4) 100%; 5.9 (5.9 to 5.9) 100%; 7.4 (7.4 to 7.5) 100%; 9.4 (9.4 to 9.4) 100%; 11.6 (11.6 to 11.6) 100%; 13.1 (13.1 to 13.1) 100% | 657 (564 to 691) | 8 (0 to 12) |
| b:Qiyana | 100.0% | 15.0 (14.3 to 15.3) | 1698 (1583 to 2065) | 5.1 (5.1 to 5.1) 100%; 10.7 (9.4 to 11.8) 100%; 14.0 (12.9 to 14.7) 34% | 1651 (1595 to 1750) | 89 (41 to 147) |
| b:Yone | 100.0% | 18.0 (17.8 to 18.0) | 1070 (1031 to 1111) | 4.9 (4.9 to 4.9) 100%; 11.2 (11.2 to 11.4) 100%; 17.6 (17.3 to 17.6) 100% | 842 (819 to 858) | 66 (57 to 89) |
| b:Kennen | 100.0% | 21.7 (21.5 to 21.9) | 547 (517 to 588) |  | 552 (534 to 589) | 8 (6 to 10) |
| b:Ekko | 100.0% | 20.9 (20.7 to 21.1) | 557 (525 to 593) | 19.1 (19.0 to 19.3) 100% | 744 (718 to 762) | 503 (476 to 518) |
| b:Yasuo | 100.0% | 15.8 (15.8 to 15.8) | 1165 (1062 to 1227) | 3.1 (3.1 to 3.1) 100%; 5.9 (5.9 to 5.9) 100%; 9.2 (9.2 to 9.7) 100%; 12.9 (12.9 to 13.4) 100%; 15.6 (15.6 to 15.6) 92% | 1033 (936 to 1091) | 106 (95 to 130) |
| b:Amumu | 100.0% | 11.0 (10.8 to 11.0) | 479 (451 to 508) | 4.8 (4.5 to 5.2) 100% | 3255 (3213 to 3332) | 893 (890 to 895) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Olaf | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Braum | b r1c2 100% | b r2c2 100% | b r2c2 100% |
| a:Viego | a r3c3 100% | a r1c2 100% | a r1c2 100% |
| a:Gnar | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Qiyana | b r3c7 100% | b r1c6 100% | b r1c6 100% |
| b:Yone | b r3c4 100% | b r2c3 100% | b r2c3 100% |
| b:Kennen | b r3c3 100% | b r3c3 100% | b r3c3 100% |
| b:Ekko | b r3c2 100% | b r3c2 100% | b r3c2 100% |
| b:Yasuo | b r2c5 100% | b r1c5 100% | b r1c5 100% |
| b:Amumu | b r1c4 100% | b r1c4 100% | b r1c4 100% |

## 4-2

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.7 (19.5 to 20.5)s.

Survivors: a Yorick+Galio+Olaf+Bard+Mel+Kayle+Infernal Idol 72.8%; a Yorick+Galio+Olaf+Bard+Mel+Kayle 18.8%; a Yorick+Galio+Bard+Mel+Kayle+Infernal Idol 8.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Swain | 100.0% | 5.0 (5.0 to 9.8) | 46 (41 to 262) | 5.3 (5.3 to 5.3) 37% | 788 (760 to 952) | 0 (0 to 0) |
| a:Yorick | 0.0% |  | 777 (638 to 909) | 6.8 (6.2 to 8.8) 100% | 828 (598 to 1314) | 590 (485 to 643) |
| a:Galio | 0.0% |  | 655 (582 to 798) | 12.5 (12.5 to 14.7) 100% | 1032 (403 to 1219) | 978 (909 to 989) |
| a:Olaf | 8.3% | 18.8 (18.8 to 18.8) | 650 (560 to 771) |  | 1104 (305 to 1646) | 352 (294 to 1733) |
| a:Locke | 100.0% | 12.1 (9.3 to 16.3) | 1054 (808 to 1709) | 3.5 (3.5 to 3.5) 100%; 6.6 (6.6 to 6.6) 100%; 10.4 (10.4 to 10.6) 61% | 1227 (982 to 1701) | 0 (0 to 0) |
| a:Bard | 0.0% |  | 940 (897 to 1145) | 6.3 (6.3 to 6.3) 100%; 14.2 (14.2 to 14.2) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Mel | 0.0% |  | 3331 (3137 to 3430) | 2.9 (2.9 to 2.9) 100%; 7.7 (7.7 to 7.7) 100%; 11.9 (11.9 to 11.9) 100%; 16.7 (16.7 to 16.7) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Kayle | 0.0% |  | 7060 (6399 to 7366) | 3.2 (3.2 to 3.2) 100%; 10.7 (10.7 to 10.7) 100%; 18.5 (18.4 to 18.6) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Zoe | 100.0% | 18.7 (14.6 to 20.5) | 810 (726 to 1342) | 10.7 (10.7 to 11.0) 100% | 257 (252 to 274) | 0 (0 to 0) |
| b:Lux | 100.0% | 18.6 (18.2 to 19.2) | 4328 (3798 to 4788) | 4.1 (4.1 to 4.1) 100%; 8.4 (8.4 to 9.5) 100%; 13.7 (12.6 to 15.4) 100%; 15.2 (14.9 to 18.4) 68% | 330 (307 to 356) | 48 (24 to 48) |
| b:Olaf | 100.0% | 19.6 (19.3 to 19.7) | 645 (599 to 711) |  | 2014 (1876 to 2090) | 1696 (1665 to 1705) |
| b:Renekton | 100.0% | 7.3 (6.9 to 7.3) | 158 (146 to 182) | 6.3 (6.1 to 6.3) 100% | 399 (381 to 414) | 24 (24 to 24) |
| b:Annie | 100.0% | 8.2 (8.2 to 14.9) | 174 (150 to 503) | 8.4 (8.1 to 8.4) 51% | 1250 (1218 to 1501) | 441 (66 to 529) |
| b:Zac | 100.0% | 15.7 (15.7 to 15.9) | 787 (719 to 1096) | 7.1 (6.8 to 7.3) 100%; 13.7 (13.5 to 13.8) 100% | 11633 (11031 to 13237) | 1688 (1642 to 1796) |
| b:Elise | 100.0% | 4.3 (3.9 to 4.3) | 148 (77 to 179) | 3.6 (3.6 to 3.7) 100% | 704 (570 to 724) | 34 (34 to 34) |
| a:Infernal Idol | 18.8% | 19.3 (16.8 to 19.4) | 315 (295 to 334) |  | 442 (311 to 767) | 90 (60 to 90) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Swain | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Galio | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Olaf | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Locke | a r2c2 100% | a r1c2 100% | a r1c2 100% |
| a:Bard | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Mel | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Zoe | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Lux | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Olaf | b r3c6 100% | b r2c6 100% | b r1c7 100% |
| b:Renekton | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Annie | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| b:Zac | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Elise | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Infernal Idol | a r2c3 100% | a r2c2 100% | a r1c1 100% |

## 4-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 20.1 (19.6 to 20.7)s.

Survivors: a Galio+Yorick+Bard+Mel+Kayle 70.7%; a Galio+Olaf+Yorick+Bard+Mel+Kayle 19.0%; a Galio+Bard+Mel+Kayle 7.2%; a Galio+Locke+Yorick+Bard+Mel+Kayle 2.2%; a Galio+Locke+Olaf+Yorick+Bard+Mel+Kayle 0.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Galio | 0.0% |  | 862 (775 to 950) | 6.6 (6.5 to 6.7) 100% | 2832 (2427 to 3807) | 1149 (1116 to 2063) |
| a:Locke | 96.8% | 9.9 (8.4 to 18.1) | 834 (679 to 1832) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 100%; 10.0 (10.0 to 10.2) 41% | 1305 (1048 to 1389) | 0 (0 to 0) |
| a:Olaf | 80.3% | 19.3 (16.6 to 19.9) | 1037 (845 to 1181) |  | 2353 (1836 to 3133) | 1610 (1541 to 1644) |
| a:Yorick | 7.2% | 19.9 (19.8 to 20.7) | 674 (580 to 873) | 13.3 (13.2 to 13.3) 100% | 804 (403 to 2346) | 455 (119 to 567) |
| a:Swain | 100.0% | 4.3 (4.3 to 8.5) | 109 (96 to 326) | 4.5 (4.5 to 4.5) 40% | 852 (834 to 1567) | 0 (0 to 0) |
| a:Bard | 0.0% |  | 1855 (1611 to 1926) | 6.3 (6.3 to 6.3) 100%; 14.4 (14.2 to 14.6) 100% | 0 (0 to 149) | 0 (0 to 0) |
| a:Mel | 0.0% |  | 3758 (3325 to 4009) | 2.9 (2.9 to 2.9) 100%; 7.7 (7.7 to 7.7) 100%; 11.9 (11.9 to 11.9) 100%; 18.3 (17.6 to 19.1) 100% | 0 (0 to 199) | 0 (0 to 0) |
| a:Kayle | 0.0% |  | 8636 (7896 to 10011) | 3.2 (3.2 to 3.2) 100%; 10.3 (10.3 to 11.2) 100%; 18.2 (18.1 to 19.1) 99% | 42 (42 to 72) | 0 (0 to 0) |
| b:Ezreal | 100.0% | 20.1 (19.6 to 20.7) | 6239 (5269 to 7200) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 12.2 (12.0 to 12.3) 100%; 15.8 (15.2 to 15.9) 100%; 19.2 (18.6 to 19.2) 97% | 545 (520 to 585) | 186 (143 to 227) |
| b:Alune | 100.0% | 18.5 (18.1 to 19.0) | 1435 (1386 to 1493) | 6.0 (6.0 to 6.0) 100%; 15.7 (15.7 to 15.7) 100% | 609 (575 to 648) | 47 (39 to 51) |
| b:Yone | 100.0% | 8.2 (8.2 to 8.2) | 581 (554 to 607) | 5.5 (5.5 to 5.5) 100% | 918 (802 to 973) | 30 (5 to 43) |
| b:Galio | 100.0% | 11.2 (10.3 to 11.4) | 273 (241 to 307) | 9.3 (8.8 to 9.6) 100% | 919 (896 to 956) | 488 (484 to 490) |
| b:Dr. Mundo | 100.0% | 6.1 (5.7 to 6.5) | 187 (138 to 257) | 5.0 (5.0 to 5.3) 100% | 860 (828 to 894) | 352 (270 to 355) |
| b:Kayn | 100.0% | 14.0 (12.7 to 16.1) | 1145 (926 to 1267) | 3.4 (3.4 to 3.4) 100%; 6.5 (6.5 to 7.2) 100%; 9.7 (9.6 to 10.4) 100%; 12.9 (12.7 to 13.7) 88% | 446 (409 to 1031) | 153 (120 to 164) |
| b:Leona | 100.0% | 9.3 (9.2 to 9.4) | 327 (304 to 355) | 3.5 (3.4 to 3.8) 100% | 1977 (1962 to 1991) | 978 (978 to 979) |
| b:Sett | 100.0% | 15.3 (15.3 to 15.8) | 578 (552 to 637) | 5.7 (5.2 to 5.7) 100%; 13.4 (12.9 to 13.9) 100% | 3542 (3072 to 3960) | 1745 (1265 to 1794) |
| a:Infernal Idol | 99.5% | 12.4 (11.7 to 16.3) | 294 (258 to 362) |  | 776 (734 to 1126) | 60 (60 to 90) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Galio | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Olaf | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Yorick | a r2c4 100% | a r2c4 100% | a r2c4 100% |
| a:Swain | a r2c2 100% | a r2c2 100% | a r2c2 100% |
| a:Bard | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Ezreal | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Alune | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Yone | b r3c3 100% | b r2c2 100% | b r2c2 100% |
| b:Galio | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Dr. Mundo | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Kayn | b r1c6 100% | a r1c3 100% | a r1c3 100% |
| b:Leona | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Sett | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Infernal Idol | a r4c2 100% | a r3c3 100% | a r2c3 100% |

## 4-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 22.7 (22.3 to 23.1)s.

Survivors: a Galio+Olaf+Yorick+Bard+Mel+Kayle 42.0%; a Galio+Yorick+Bard+Mel+Kayle 35.8%; a Galio+Yorick+Bard+Mel+Kayle+Infernal Idol 17.2%; a Galio+Locke+Olaf+Yorick+Bard+Mel+Kayle 2.5%; a Galio+Bard+Mel+Kayle 0.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Galio | 0.0% |  | 820 (721 to 893) | 6.0 (5.8 to 6.2) 100%; 17.8 (16.5 to 18.2) 100% | 4716 (4195 to 5003) | 2357 (2308 to 2441) |
| a:Locke | 96.8% | 17.2 (13.2 to 19.5) | 1661 (1140 to 1887) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 100%; 10.8 (10.0 to 11.2) 100%; 13.7 (13.0 to 14.1) 97%; 18.2 (17.7 to 18.6) 23% | 963 (815 to 1124) | 0 (0 to 0) |
| a:Olaf | 54.3% | 17.2 (17.0 to 21.7) | 959 (743 to 1327) |  | 1394 (458 to 1715) | 1576 (204 to 1721) |
| a:Yorick | 2.5% | 21.0 (19.7 to 22.4) | 769 (652 to 846) | 9.3 (9.3 to 11.8) 100% | 1856 (1342 to 2371) | 685 (465 to 724) |
| a:Swain | 100.0% | 10.7 (8.0 to 11.8) | 377 (282 to 413) | 5.2 (5.2 to 5.2) 100% | 1084 (1057 to 1252) | 0 (0 to 0) |
| a:Bard | 0.0% |  | 1718 (1664 to 1791) | 6.3 (6.3 to 6.3) 100%; 14.2 (14.2 to 14.2) 100%; 22.6 (22.6 to 22.8) 24% | 0 (0 to 14) | 0 (0 to 0) |
| a:Mel | 0.0% |  | 3864 (3715 to 4016) | 2.9 (2.9 to 2.9) 100%; 7.7 (7.7 to 7.7) 100%; 11.9 (11.9 to 11.9) 100%; 17.3 (16.7 to 18.0) 100%; 22.2 (22.0 to 22.3) 96% | 0 (0 to 0) | 0 (0 to 0) |
| a:Kayle | 0.0% |  | 10931 (10357 to 14445) | 3.2 (3.2 to 3.2) 100%; 10.7 (10.3 to 10.7) 100%; 18.2 (17.7 to 18.2) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Draven | 100.0% | 22.7 (22.3 to 23.1) | 5753 (4962 to 6179) | 3.9 (3.9 to 3.9) 100%; 10.6 (10.5 to 10.9) 100%; 16.3 (16.3 to 16.3) 100% | 558 (520 to 1390) | 0 (0 to 0) |
| b:Kai'Sa | 100.0% | 21.0 (20.7 to 21.9) | 2951 (2762 to 3174) | 2.4 (2.4 to 2.4) 100%; 4.7 (4.7 to 4.7) 100%; 6.7 (6.7 to 6.7) 100%; 8.4 (8.4 to 8.4) 100%; 9.9 (9.9 to 9.9) 100%; 11.3 (11.3 to 11.3) 100%; 12.6 (12.6 to 12.6) 100% | 488 (435 to 516) | 0 (0 to 0) |
| b:Vayne | 100.0% | 19.9 (18.8 to 20.5) | 2222 (2102 to 2450) | 5.7 (5.7 to 5.7) 100%; 11.7 (11.7 to 11.7) 100%; 17.8 (17.8 to 17.9) 99% | 651 (496 to 751) | 0 (0 to 0) |
| b:Illaoi | 100.0% | 8.2 (8.2 to 8.2) | 404 (326 to 468) | 7.2 (6.8 to 7.2) 100% | 1158 (1053 to 1222) | 350 (350 to 350) |
| b:Swain | 100.0% | 4.6 (4.6 to 4.6) | 60 (60 to 80) | 4.0 (3.9 to 4.1) 100% | 761 (746 to 778) | 0 (0 to 0) |
| b:Olaf | 100.0% | 19.3 (18.8 to 20.1) | 788 (695 to 892) |  | 2306 (2161 to 2460) | 1755 (1724 to 1756) |
| b:Braum | 100.0% | 15.3 (14.8 to 15.7) | 1022 (929 to 1106) | 7.2 (7.2 to 7.9) 100%; 13.4 (13.1 to 13.5) 100% | 9153 (6931 to 9410) | 3007 (2846 to 3007) |
| a:Infernal Idol | 82.2% | 15.5 (11.8 to 21.2) | 347 (205 to 429) |  | 770 (674 to 805) | 90 (54 to 120) |
| b:Infernal Idol | 100.0% | 15.7 (15.3 to 16.9) | 254 (219 to 283) |  | 860 (832 to 1850) | 60 (60 to 90) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Galio | a r1c4 52%, a r1c5 48% | a r1c4 52%, a r1c5 48% | a r1c4 52%, a r1c5 48% |
| a:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Olaf | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Yorick | a r2c3 100% | a r1c3 52%, a r2c3 48% | a r1c3 52%, a r2c3 48% |
| a:Swain | a r2c2 100% | a r2c2 100% | a r2c2 100% |
| a:Bard | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Draven | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Kai'Sa | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Vayne | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Illaoi | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Swain | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Olaf | b r1c7 100% | a r1c2 100% | a r1c2 100% |
| b:Braum | b r1c5 52%, a r1c4 48% | b r1c5 52%, a r1c4 48% | b r1c5 52%, a r1c4 48% |
| a:Infernal Idol | a r3c1 100% | a r2c1 100% | a r2c1 100% |
| b:Infernal Idol | b r2c6 100% | b r1c6 100% | b r1c6 52%, a r1c3 48% |

## 4-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 28.9 (28.3 to 29.4)s.

Survivors: a Bard+Mel+Kayle 47.8%; a Mel+Kayle 37.3%; a Bard+Kayle 8.8%; a Galio+Bard+Mel+Kayle 4.3%; a Kayle 1.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Galio | 95.7% | 25.8 (22.7 to 27.4) | 902 (846 to 1004) | 6.2 (6.1 to 6.2) 100%; 16.5 (15.9 to 16.6) 100%; 22.6 (20.7 to 23.2) 100% | 7505 (7280 to 7713) | 3300 (3183 to 3469) |
| a:Locke | 100.0% | 18.0 (16.5 to 22.7) | 1512 (1374 to 2045) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 100%; 10.0 (10.0 to 10.0) 100%; 13.0 (13.0 to 13.0) 100%; 16.8 (16.7 to 17.6) 73%; 20.3 (19.7 to 21.1) 37% | 1045 (892 to 1115) | 0 (0 to 0) |
| a:Olaf | 100.0% | 21.6 (18.9 to 24.4) | 975 (852 to 1087) |  | 1844 (1540 to 2157) | 1586 (1389 to 1705) |
| a:Yorick | 100.0% | 14.6 (14.4 to 15.7) | 405 (361 to 454) | 9.9 (9.9 to 10.9) 100% | 1855 (1692 to 2037) | 710 (553 to 710) |
| a:Swain | 100.0% | 5.5 (5.5 to 5.5) | 78 (73 to 84) | 3.4 (3.4 to 3.4) 100% | 861 (856 to 872) | 0 (0 to 0) |
| a:Bard | 39.0% | 27.8 (26.1 to 28.6) | 2093 (2025 to 2208) | 6.3 (6.3 to 6.3) 100%; 14.2 (14.2 to 14.4) 100%; 22.0 (22.0 to 22.2) 100% | 388 (99 to 520) | 0 (0 to 0) |
| a:Mel | 10.3% | 28.7 (28.4 to 29.2) | 4409 (4208 to 4635) | 2.9 (2.9 to 2.9) 100%; 7.7 (7.7 to 7.7) 100%; 11.9 (11.9 to 11.9) 100%; 16.7 (16.7 to 16.7) 100%; 21.4 (21.4 to 21.4) 100%; 25.9 (25.5 to 26.6) 100% | 222 (0 to 688) | 0 (0 to 0) |
| a:Kayle | 0.2% | 28.7 (28.7 to 28.7) | 14367 (13961 to 14739) | 3.2 (3.2 to 3.2) 100%; 11.3 (11.3 to 11.3) 100%; 17.8 (17.8 to 17.8) 100%; 25.0 (24.6 to 25.4) 100% | 153 (107 to 243) | 0 (0 to 0) |
| b:Jhin | 100.0% | 28.9 (28.3 to 29.4) | 9062 (8183 to 9994) |  | 1295 (1199 to 1394) | 134 (134 to 267) |
| b:Vladimir | 100.0% | 24.4 (24.0 to 24.6) | 1832 (1748 to 1899) | 4.9 (4.9 to 4.9) 100%; 10.4 (9.8 to 10.5) 100%; 15.8 (15.2 to 16.1) 100%; 20.9 (20.1 to 21.3) 100% | 1722 (1629 to 1829) | 453 (395 to 587) |
| b:Mel | 100.0% | 27.0 (26.4 to 27.3) | 4498 (3905 to 4654) | 4.4 (4.4 to 4.4) 100%; 9.8 (9.8 to 9.8) 100%; 16.1 (16.1 to 16.1) 100%; 21.2 (21.2 to 21.2) 100% | 1188 (1081 to 1267) | 0 (0 to 0) |
| b:Galio | 100.0% | 17.0 (16.3 to 17.2) | 539 (495 to 581) | 8.4 (8.4 to 8.4) 100% | 2735 (2686 to 2785) | 669 (669 to 669) |
| b:Nasus | 100.0% | 16.3 (16.3 to 16.3) | 766 (662 to 831) | 9.2 (8.8 to 10.0) 100% | 3783 (3539 to 4074) | 1276 (1120 to 1400) |
| b:K'Sante | 100.0% | 13.3 (12.9 to 13.8) | 346 (312 to 381) | 10.7 (9.3 to 10.8) 100% | 2017 (1956 to 2074) | 672 (672 to 672) |
| b:Lucian | 100.0% | 26.0 (25.1 to 27.5) | 882 (781 to 936) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 100%; 15.6 (15.6 to 15.6) 100%; 19.8 (19.8 to 19.8) 100%; 23.9 (23.9 to 23.9) 98% | 427 (368 to 489) | 0 (0 to 0) |
| b:Thresh | 100.0% | 22.8 (22.8 to 22.8) | 1626 (1467 to 1762) | 7.1 (7.1 to 7.1) 100%; 17.8 (17.6 to 18.0) 100% | 13420 (13014 to 13756) | 2391 (2013 to 2602) |
| b:Training Dummy | 100.0% | 4.4 (4.4 to 4.4) | 0 (0 to 0) |  | 807 (798 to 814) | 0 (0 to 0) |
| a:Infernal Idol | 100.0% | 8.5 (8.2 to 9.5) | 132 (109 to 148) |  | 538 (523 to 615) | 0 (0 to 30) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Galio | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Olaf | a r1c7 100% | b r1c2 100% | b r1c2 100% |
| a:Yorick | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Swain | a r2c2 100% | a r1c3 100% | a r1c3 100% |
| a:Bard | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Jhin | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Vladimir | b r3c6 100% | b r2c6 100% | b r2c6 100% |
| b:Mel | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Galio | b r3c4 100% | b r2c3 100% | b r2c3 100% |
| b:Nasus | b r4c2 100% | b r3c2 100% | b r2c1 100% |
| b:K'Sante | b r3c3 100% | b r2c2 100% | b r2c2 100% |
| b:Lucian | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Thresh | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Training Dummy | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Infernal Idol | a r3c1 100% | a r2c1 100% | b r1c7 100% |

## 5-2

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 24.0 (21.8 to 24.7)s.

Survivors: a Yorick+Bard+Mel+Kayle 55.7%; a Yorick+Mel+Kayle 44.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1436 (1242 to 1764) | 5.1 (5.0 to 5.4) 100%; 16.3 (14.9 to 16.9) 100%; 22.6 (21.3 to 23.0) 68% | 11297 (8908 to 12473) | 3154 (2207 to 3557) |
| a:Olaf | 100.0% | 12.5 (12.0 to 13.3) | 352 (304 to 428) |  | 2013 (1720 to 2185) | 1135 (1067 to 1644) |
| a:Locke | 100.0% | 11.6 (11.1 to 14.4) | 949 (719 to 1297) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 100%; 10.0 (10.0 to 10.0) 100%; 13.0 (13.0 to 13.0) 25% | 924 (837 to 1211) | 0 (0 to 0) |
| a:Galio | 100.0% | 14.2 (13.3 to 15.1) | 596 (552 to 672) | 6.0 (5.8 to 6.4) 100% | 1827 (1803 to 1875) | 669 (669 to 669) |
| a:Swain | 100.0% | 15.1 (14.8 to 20.4) | 626 (501 to 899) | 7.8 (7.2 to 8.8) 100% | 1741 (1643 to 1961) | 0 (0 to 293) |
| a:Bard | 44.3% | 21.0 (20.8 to 21.3) | 1657 (1425 to 2007) | 6.3 (6.3 to 6.3) 100%; 14.2 (14.2 to 14.4) 100%; 22.8 (22.4 to 23.7) 31% | 540 (372 to 594) | 0 (0 to 0) |
| a:Mel | 0.0% |  | 7695 (6720 to 8336) | 2.2 (2.2 to 2.2) 100%; 6.2 (6.2 to 6.2) 100%; 10.2 (10.2 to 10.2) 100%; 14.2 (14.2 to 14.2) 100%; 18.2 (18.2 to 19.0) 100%; 22.7 (22.7 to 23.6) 60% | 513 (123 to 633) | 0 (0 to 0) |
| a:Kayle | 0.0% |  | 13967 (11348 to 14497) | 3.2 (3.2 to 3.2) 100%; 10.3 (10.3 to 10.3) 100%; 16.8 (16.8 to 17.6) 100% | 120 (0 to 472) | 0 (0 to 0) |
| b:Aphelios | 100.0% | 24.0 (21.8 to 24.7) | 10131 (8841 to 10914) | 9.6 (9.6 to 9.6) 100%; 19.6 (19.3 to 19.8) 100% | 1141 (921 to 2155) | 466 (382 to 722) |
| b:Yone | 100.0% | 18.2 (15.6 to 19.2) | 1854 (1661 to 2021) | 4.8 (4.8 to 4.8) 100%; 10.7 (10.0 to 11.1) 100%; 16.8 (15.0 to 17.5) 95% | 1556 (1447 to 1683) | 365 (307 to 426) |
| b:Dr. Mundo | 100.0% | 16.9 (15.2 to 18.3) | 1170 (1060 to 1296) | 8.4 (8.4 to 8.4) 100%; 16.1 (15.9 to 17.5) 82% | 2119 (1851 to 2885) | 889 (619 to 963) |
| b:Alune | 100.0% | 21.8 (20.3 to 22.2) | 1470 (1327 to 1716) | 5.4 (5.4 to 5.4) 100%; 14.3 (14.3 to 14.5) 100% | 1783 (784 to 2113) | 74 (3 to 157) |
| b:Kayn | 100.0% | 15.3 (11.9 to 17.3) | 1373 (1099 to 1503) | 3.1 (3.1 to 3.1) 100%; 6.1 (6.1 to 6.1) 100%; 9.0 (9.0 to 9.0) 100%; 12.0 (12.0 to 12.0) 91%; 15.1 (14.9 to 16.4) 47% | 842 (630 to 1828) | 57 (10 to 98) |
| b:Ezreal | 100.0% | 19.9 (19.3 to 20.8) | 1796 (1694 to 1946) | 4.2 (4.2 to 4.2) 100%; 9.6 (9.6 to 10.9) 100%; 15.0 (14.9 to 16.2) 100% | 787 (707 to 878) | 73 (32 to 116) |
| b:Sett | 100.0% | 15.3 (15.3 to 18.6) | 708 (622 to 799) | 13.2 (12.5 to 13.2) 100% | 1359 (843 to 1479) | 357 (347 to 367) |
| b:K'Sante | 100.0% | 10.8 (8.3 to 11.0) | 1442 (1104 to 1535) | 3.4 (3.2 to 3.4) 100%; 8.4 (8.4 to 8.4) 93% | 5772 (4776 to 5837) | 2634 (1818 to 2637) |
| b:Leona | 100.0% | 14.9 (12.2 to 17.7) | 970 (810 to 1079) | 2.4 (2.2 to 2.4) 100%; 12.3 (11.0 to 13.0) 100% | 6033 (5993 to 7892) | 2524 (2475 to 2572) |
| a:Infernal Idol | 100.0% | 14.1 (13.6 to 15.8) | 208 (192 to 247) |  | 963 (899 to 1096) | 40 (40 to 70) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Olaf | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Galio | b r1c2 100% | b r2c2 100% | b r2c2 100% |
| a:Swain | a r2c2 100% | a r1c3 100% | a r1c3 100% |
| a:Bard | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Aphelios | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Yone | b r3c6 100% | b r1c6 100% | b r1c6 100% |
| b:Dr. Mundo | b r3c5 100% | b r2c4 100% | b r2c3 100% |
| b:Alune | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Kayn | b r3c3 100% | b r3c3 100% | b r3c3 100% |
| b:Ezreal | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Sett | b r3c2 100% | b r3c2 100% | b r3c2 100% |
| b:K'Sante | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Leona | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Infernal Idol | a r3c1 100% | a r2c1 100% | a r1c2 100% |

## 5-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 18.8 (17.7 to 19.5)s.

Survivors: a Swain+Bard+Mel+Kayle 33.2%; a Bard+Mel+Kayle 29.3%; a Bard+Mel+Kayle+Infernal Idol 12.3%; a Mel+Kayle 11.8%; a Swain+Bard+Mel+Kayle+Infernal Idol 6.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 98.7% | 12.0 (11.8 to 13.6) | 1323 (1163 to 1504) | 3.0 (3.0 to 3.0) 100%; 11.9 (11.3 to 12.2) 40% | 6802 (6389 to 7795) | 1015 (989 to 1733) |
| a:Olaf | 99.8% | 15.2 (14.1 to 16.1) | 454 (285 to 596) |  | 1173 (996 to 1589) | 1090 (1067 to 1113) |
| a:Locke | 98.3% | 13.1 (12.2 to 14.7) | 812 (712 to 901) | 3.1 (3.1 to 3.1) 100%; 5.2 (5.1 to 5.2) 100%; 10.0 (10.0 to 10.1) 100% | 849 (730 to 1025) | 0 (0 to 0) |
| a:Galio | 100.0% | 10.5 (10.4 to 12.0) | 381 (296 to 507) | 7.0 (6.5 to 7.2) 100% | 1231 (1149 to 1306) | 669 (669 to 669) |
| a:Swain | 54.8% | 17.3 (16.0 to 18.6) | 621 (469 to 799) | 12.4 (10.7 to 14.3) 100% | 1200 (569 to 1604) | 0 (0 to 0) |
| a:Bard | 16.2% | 18.0 (15.4 to 18.9) | 1382 (1038 to 1611) | 6.3 (6.3 to 6.3) 100%; 14.2 (14.2 to 14.9) 100% | 78 (0 to 441) | 0 (0 to 0) |
| a:Mel | 0.2% | 18.4 (18.4 to 18.4) | 5046 (4776 to 5967) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 9.7) 100%; 12.8 (12.8 to 12.8) 100%; 18.0 (17.0 to 18.6) 90% | 26 (0 to 239) | 0 (0 to 0) |
| a:Kayle | 0.0% |  | 9541 (8501 to 10054) | 3.5 (3.5 to 3.5) 100%; 10.6 (10.6 to 10.6) 100%; 18.1 (17.2 to 19.4) 36% | 12 (0 to 68) | 0 (0 to 0) |
| b:Senna | 100.0% | 18.8 (15.6 to 19.5) | 6428 (4260 to 7444) | 1.8 (1.8 to 1.8) 100%; 3.4 (3.4 to 3.4) 100%; 5.9 (5.9 to 5.9) 100%; 7.4 (7.4 to 7.4) 100%; 10.2 (9.4 to 10.4) 100%; 12.5 (11.6 to 12.6) 100%; 13.9 (13.1 to 14.1) 100% | 464 (398 to 510) | 0 (0 to 0) |
| b:Miss Fortune | 100.0% | 15.6 (15.6 to 18.4) | 1360 (1204 to 1538) | 6.5 (6.5 to 6.5) 100%; 12.7 (12.7 to 12.7) 100% | 1240 (370 to 1569) | 0 (0 to 0) |
| b:Akali (True Damage) | 100.0% | 15.6 (12.7 to 18.7) | 3858 (2248 to 4131) | 5.5 (5.5 to 5.5) 100%; 12.8 (12.4 to 13.9) 86% | 1657 (1298 to 2983) | 770 (338 to 927) |
| b:Kennen | 100.0% | 14.7 (14.4 to 15.6) | 831 (771 to 909) |  | 1204 (1072 to 1883) | 0 (0 to 0) |
| b:Ekko | 100.0% | 13.8 (13.6 to 14.8) | 854 (779 to 944) | 10.1 (10.1 to 10.1) 100% | 1691 (1557 to 1839) | 317 (268 to 354) |
| b:Yasuo | 100.0% | 8.5 (8.5 to 9.7) | 2408 (2307 to 2534) | 2.6 (2.6 to 2.6) 100%; 4.7 (4.7 to 4.7) 100%; 7.1 (7.1 to 7.1) 100% | 1021 (992 to 1069) | 0 (0 to 0) |
| b:Amumu | 100.0% | 10.8 (10.8 to 10.9) | 1530 (1501 to 1585) | 3.2 (3.1 to 3.2) 100%; 7.5 (7.5 to 7.6) 100% | 8758 (8721 to 8814) | 2210 (2210 to 2210) |
| a:Infernal Idol | 76.3% | 15.9 (14.5 to 17.3) | 292 (227 to 382) |  | 721 (263 to 1086) | 50 (20 to 60) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Olaf | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Galio | b r1c2 100% | b r2c2 100% | b r2c2 100% |
| a:Swain | a r2c2 100% | a r1c3 100% | a r1c3 100% |
| a:Bard | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Miss Fortune | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Akali (True Damage) | b r3c5 100% | b r2c3 100% | b r2c3 100% |
| b:Kennen | b r3c3 100% | b r3c3 100% | b r3c3 100% |
| b:Ekko | b r3c1 100% | b r2c1 100% | b r2c1 100% |
| b:Yasuo | b r2c5 100% | b r1c5 100% | b r1c5 100% |
| b:Amumu | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Infernal Idol | a r4c2 100% | a r3c3 100% | b r1c6 100% |

## 6-1

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 23.2 (22.6 to 24.2)s.

Survivors: b Lucian+Vladimir+Smeech+Jhin+Mel+Training Dummy 62.3%; b Lucian+Smeech+Jhin+Mel+Training Dummy 24.3%; b Jhin+Training Dummy 5.5%; b Lucian+Jhin+Mel+Training Dummy 2.8%; b Jhin+Mel+Training Dummy 1.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 100.0% | 6.4 (6.4 to 6.8) | 143 (130 to 168) |  | 1831 (1678 to 1904) | 1033 (1028 to 1041) |
| a:Yorick | 100.0% | 18.2 (17.7 to 19.0) | 2130 (2040 to 2222) | 4.8 (4.8 to 4.8) 100%; 11.4 (11.3 to 11.4) 100%; 16.9 (16.6 to 17.0) 100% | 9672 (9407 to 10019) | 2230 (2101 to 2284) |
| a:Locke | 100.0% | 6.3 (5.9 to 6.4) | 543 (466 to 638) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 55% | 1970 (1837 to 2317) | 0 (0 to 0) |
| a:Galio | 100.0% | 18.7 (18.2 to 19.2) | 621 (580 to 678) | 6.2 (6.2 to 6.2) 100% | 1821 (1535 to 1903) | 677 (677 to 677) |
| a:Smeech | 100.0% | 14.7 (13.9 to 15.3) | 3873 (3651 to 4151) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100% | 2571 (2269 to 3102) | 1697 (1620 to 1791) |
| a:Swain | 100.0% | 12.8 (12.8 to 13.3) | 297 (267 to 352) | 11.5 (11.1 to 11.7) 100% | 1497 (1420 to 1657) | 0 (0 to 0) |
| a:Bard | 100.0% | 20.3 (19.2 to 20.9) | 1675 (1060 to 1903) | 6.3 (6.3 to 6.3) 100%; 14.4 (14.4 to 14.4) 100% | 600 (486 to 672) | 0 (0 to 0) |
| a:Mel | 100.0% | 22.0 (21.7 to 22.8) | 8635 (8229 to 9918) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 9.7) 100%; 13.8 (12.8 to 13.9) 100%; 17.7 (16.6 to 17.7) 100%; 21.5 (20.4 to 21.6) 98% | 718 (640 to 828) | 0 (0 to 0) |
| a:Kayle | 100.0% | 23.2 (22.6 to 24.2) | 14283 (12854 to 17049) | 3.5 (3.5 to 3.5) 100%; 10.6 (10.6 to 11.5) 100%; 17.2 (17.2 to 18.1) 100%; 23.6 (23.6 to 23.6) 36% | 781 (718 to 880) | 0 (0 to 0) |
| b:Lucian | 8.8% | 23.1 (22.2 to 24.3) | 1475 (1225 to 1551) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 100%; 15.6 (15.6 to 15.6) 100%; 19.8 (19.8 to 20.7) 100% | 418 (48 to 671) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 8.5 (8.4 to 8.5) | 404 (382 to 449) | 6.2 (5.7 to 6.2) 100% | 3640 (3177 to 4398) | 784 (784 to 784) |
| b:Galio | 100.0% | 14.4 (12.9 to 14.9) | 403 (360 to 443) | 10.3 (8.7 to 11.0) 100% | 2484 (2446 to 2532) | 677 (677 to 677) |
| b:Vladimir | 36.7% | 22.2 (20.8 to 22.9) | 2247 (2151 to 2470) | 4.0 (4.0 to 4.0) 100%; 8.8 (8.8 to 9.7) 100%; 13.6 (13.6 to 14.5) 100%; 20.0 (18.8 to 20.5) 99% | 1494 (1315 to 2063) | 485 (344 to 652) |
| b:Smeech | 12.7% | 20.7 (20.3 to 23.1) | 8929 (8126 to 9581) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 16.3 (16.3 to 16.3) 100%; 23.2 (21.4 to 23.2) 46% | 4790 (4113 to 5676) | 3272 (2947 to 3662) |
| b:Nasus | 100.0% | 15.6 (14.9 to 15.6) | 851 (781 to 933) | 7.5 (7.1 to 7.8) 100% | 3155 (2258 to 3509) | 815 (717 to 974) |
| b:Jhin | 0.0% |  | 6534 (5898 to 7369) |  | 0 (0 to 0) | 0 (0 to 0) |
| b:Mel | 7.7% | 23.1 (22.9 to 23.1) | 5387 (5115 to 5684) | 4.0 (4.0 to 4.0) 100%; 9.7 (9.7 to 9.7) 100%; 15.3 (15.3 to 15.3) 100%; 20.9 (20.9 to 21.3) 100% | 106 (53 to 2373) | 0 (0 to 0) |
| b:Thresh | 99.3% | 22.2 (18.2 to 22.2) | 3403 (3132 to 3636) | 3.1 (3.0 to 3.2) 100%; 9.3 (8.7 to 10.0) 100%; 15.7 (14.8 to 15.9) 100%; 21.2 (20.4 to 21.7) 87% | 21877 (18228 to 23734) | 6424 (3782 to 6867) |
| b:Training Dummy | 1.5% | 24.5 (24.3 to 25.2) | 0 (0 to 0) |  | 1306 (1162 to 1667) | 0 (0 to 0) |
| a:Infernal Idol | 100.0% | 10.7 (10.5 to 10.7) | 185 (131 to 195) |  | 968 (927 to 1006) | 30 (0 to 30) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Galio | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| a:Smeech | a r2c3 100% | a r1c3 100% | a r1c3 100% |
| a:Swain | a r2c2 100% | a r1c2 100% | a r1c2 100% |
| a:Bard | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Lucian | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:K'Sante | b r2c5 100% | b r1c6 100% | b r1c6 100% |
| b:Galio | b r2c4 100% | b r2c3 100% | b r2c3 100% |
| b:Vladimir | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Smeech | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Nasus | b r2c1 100% | b r2c1 100% | b r2c1 100% |
| b:Jhin | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Mel | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Thresh | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Infernal Idol | a r3c1 100% | a r2c1 100% | b r1c7 100% |

## 6-2

Win odds: a 98.2%, b 1.8%, draw 0.0%. Length 19.7 (19.2 to 22.0)s.

Survivors: a Smeech+Bard+Mel+Kayle 74.8%; a Smeech+Bard+Kayle 12.7%; a Smeech+Bard 4.2%; a Bard+Mel+Kayle 2.0%; a Mel+Kayle 1.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Galio | 100.0% | 5.5 (5.5 to 5.5) | 159 (159 to 180) | 4.2 (4.2 to 4.2) 100% | 2104 (2041 to 2165) | 677 (677 to 677) |
| a:Yorick | 100.0% | 15.7 (14.2 to 16.1) | 1608 (1202 to 1717) | 6.2 (5.5 to 6.5) 100%; 12.5 (12.3 to 12.5) 100% | 8858 (8356 to 9405) | 2485 (2304 to 2568) |
| a:Olaf | 100.0% | 6.0 (5.9 to 6.0) | 288 (256 to 352) |  | 1768 (1702 to 1931) | 1527 (1527 to 1527) |
| a:Locke | 100.0% | 9.2 (8.4 to 10.0) | 847 (783 to 853) | 2.7 (2.7 to 2.7) 100%; 5.9 (5.9 to 5.9) 100% | 1620 (1543 to 1725) | 0 (0 to 0) |
| a:Smeech | 6.3% | 18.6 (16.5 to 20.2) | 6849 (5625 to 8106) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 17.8 (16.6 to 17.8) 99% | 4307 (3143 to 5526) | 4367 (3740 to 5054) |
| a:Swain | 100.0% | 10.9 (10.8 to 11.7) | 289 (260 to 356) | 8.0 (7.3 to 8.1) 99% | 1888 (1611 to 1960) | 0 (0 to 0) |
| a:Bard | 5.7% | 20.7 (18.3 to 23.2) | 1356 (985 to 1687) | 6.3 (6.3 to 6.3) 100%; 15.1 (14.9 to 15.8) 100% | 351 (158 to 666) | 0 (0 to 0) |
| a:Mel | 20.2% | 18.3 (18.2 to 20.9) | 5981 (5336 to 6382) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 9.7) 100%; 12.8 (12.8 to 12.9) 100%; 17.5 (17.0 to 18.1) 100% | 310 (69 to 753) | 0 (0 to 0) |
| a:Kayle | 7.3% | 18.5 (18.3 to 21.5) | 10005 (9212 to 11109) | 3.5 (3.5 to 3.5) 100%; 10.6 (10.6 to 10.6) 100%; 18.0 (17.6 to 18.5) 100% | 329 (97 to 732) | 0 (0 to 0) |
| b:Senna | 98.3% | 19.7 (18.7 to 20.2) | 6119 (5317 to 6752) | 1.8 (1.8 to 1.8) 100%; 4.6 (4.6 to 4.6) 100%; 7.2 (6.5 to 7.3) 100%; 9.9 (9.3 to 10.1) 100%; 12.7 (12.0 to 12.9) 100%; 15.1 (14.4 to 15.7) 100%; 17.6 (16.8 to 18.2) 100% | 546 (457 to 744) | 0 (0 to 0) |
| b:Janna | 98.5% | 19.6 (19.0 to 20.7) | 1941 (1797 to 2405) | 4.2 (4.2 to 4.2) 100%; 9.6 (9.6 to 9.7) 100%; 14.3 (14.3 to 15.1) 100%; 19.8 (19.7 to 20.3) 28% | 1228 (1008 to 1531) | 0 (0 to 0) |
| b:Lucian | 99.3% | 16.3 (15.6 to 20.2) | 671 (578 to 847) | 2.2 (2.2 to 2.2) 100%; 5.4 (5.4 to 5.6) 100%; 8.5 (8.5 to 8.8) 100%; 11.6 (11.6 to 11.9) 100%; 14.8 (14.8 to 15.2) 98%; 17.9 (17.9 to 18.2) 34% | 184 (136 to 290) | 0 (0 to 0) |
| b:Xayah | 99.5% | 18.3 (17.6 to 20.2) | 5883 (5208 to 8188) | 4.8 (4.8 to 4.8) 100%; 10.9 (10.9 to 10.9) 100%; 17.0 (17.0 to 17.4) 98% | 1006 (810 to 1327) | 357 (46 to 755) |
| b:Miss Fortune | 100.0% | 15.6 (15.6 to 15.6) | 6045 (5255 to 7764) | 3.7 (3.5 to 3.7) 100%; 8.0 (6.8 to 8.0) 100%; 12.3 (10.1 to 12.3) 100%; 13.5 (13.5 to 13.5) 45% | 1203 (1020 to 1423) | 0 (0 to 0) |
| b:Lee Sin | 100.0% | 14.7 (14.3 to 15.5) | 5960 (5623 to 6397) | 3.9 (3.9 to 3.9) 100%; 8.7 (8.7 to 8.9) 100%; 14.1 (14.1 to 14.3) 97% | 4450 (4366 to 4688) | 1558 (1553 to 1567) |
| b:Alistar | 100.0% | 13.8 (13.7 to 14.3) | 569 (515 to 630) | 8.7 (8.7 to 8.7) 100% | 5661 (4962 to 6251) | 468 (452 to 491) |
| b:Kennen | 100.0% | 6.9 (6.8 to 6.9) | 345 (310 to 378) |  | 1042 (987 to 1098) | 0 (0 to 0) |
| b:Wukong | 100.0% | 12.2 (11.7 to 13.9) | 669 (537 to 820) | 7.1 (6.9 to 7.1) 100%; 8.7 (8.7 to 8.8) 100%; 12.2 (12.0 to 12.4) 40% | 7027 (6835 to 8674) | 1297 (1297 to 1945) |
| b:Ekko | 100.0% | 6.5 (6.1 to 6.5) | 403 (383 to 428) | 3.7 (3.6 to 3.7) 100% | 1184 (1174 to 1195) | 1178 (1143 to 1185) |
| a:Infernal Idol | 100.0% | 6.2 (6.1 to 6.3) | 47 (47 to 66) |  | 842 (804 to 879) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Galio | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Olaf | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Locke | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Smeech | a r2c2 100% | a r2c2 100% | a r2c2 100% |
| a:Swain | a r2c1 100% | a r2c1 100% | a r2c1 100% |
| a:Bard | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Kayle | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Janna | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Lucian | b r4c3 100% | b r4c3 100% | b r4c6 100% |
| b:Xayah | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Miss Fortune | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Lee Sin | a r1c2 100% | a r1c2 100% | a r1c2 100% |
| b:Alistar | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| b:Kennen | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Wukong | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Ekko | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Infernal Idol | a r3c2 100% | a r3c3 100% | a r2c6 100% |

## 6-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 21.6 (19.9 to 23.2)s.

Survivors: a Smeech+Yorick+Kayle+Mel+Bard 57.7%; a Smeech+Yorick+Kayle+Mel 24.2%; a Smeech+Yorick+Kayle 13.5%; a Smeech+Yorick+Galio+Kayle+Mel+Bard 1.8%; a Smeech+Locke+Yorick+Kayle+Mel+Bard 1.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Smeech | 1.2% | 17.0 (15.5 to 17.5) | 8691 (7774 to 9479) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 17.8 (15.9 to 17.8) 100% | 1352 (744 to 4093) | 3642 (3297 to 4778) |
| a:Locke | 98.3% | 9.2 (9.0 to 12.8) | 1208 (1104 to 2253) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 100%; 10.0 (10.0 to 10.5) 25% | 1931 (1858 to 2111) | 0 (0 to 0) |
| a:Yorick | 0.0% |  | 1972 (1650 to 2250) | 5.8 (5.3 to 7.2) 100%; 13.2 (12.3 to 16.0) 100%; 18.6 (17.7 to 21.0) 76% | 8266 (5321 to 10296) | 2509 (1460 to 2718) |
| a:Galio | 98.2% | 12.8 (11.8 to 13.3) | 329 (299 to 368) | 6.3 (5.7 to 7.7) 100% | 1789 (1502 to 2039) | 643 (639 to 652) |
| a:Swain | 100.0% | 6.0 (5.9 to 6.4) | 190 (130 to 231) | 4.2 (3.7 to 4.8) 100% | 1790 (1760 to 2067) | 0 (0 to 0) |
| a:Olaf | 100.0% | 6.9 (6.9 to 7.8) | 235 (213 to 302) |  | 2252 (1945 to 2637) | 1561 (1561 to 1596) |
| a:Kayle | 0.0% |  | 10382 (9224 to 14576) | 3.5 (3.5 to 3.5) 100%; 10.6 (10.6 to 11.7) 100%; 17.3 (17.2 to 19.5) 100% | 0 (0 to 296) | 0 (0 to 0) |
| a:Mel | 13.5% | 20.1 (18.3 to 20.1) | 6966 (6354 to 7621) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 9.8) 100%; 12.8 (12.8 to 12.9) 100%; 16.7 (16.6 to 16.8) 100%; 21.6 (21.2 to 22.2) 35% | 34 (0 to 1095) | 0 (0 to 0) |
| a:Bard | 37.7% | 16.9 (15.8 to 18.3) | 1467 (1353 to 1804) | 6.3 (6.3 to 6.3) 100%; 13.4 (13.3 to 13.6) 100% | 602 (88 to 860) | 0 (0 to 0) |
| b:Lucian | 100.0% | 19.4 (12.8 to 21.5) | 838 (531 to 1078) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 100%; 15.6 (15.6 to 15.6) 71%; 19.8 (19.8 to 19.8) 47% | 704 (511 to 1062) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 7.4 (7.0 to 7.8) | 255 (217 to 299) | 5.7 (5.7 to 5.7) 100% | 3090 (2830 to 3251) | 784 (784 to 784) |
| b:Galio | 100.0% | 9.0 (8.5 to 9.4) | 338 (287 to 378) | 7.6 (7.2 to 7.9) 100% | 2643 (2532 to 2719) | 677 (677 to 677) |
| b:Vladimir | 100.0% | 12.8 (12.3 to 18.4) | 982 (876 to 1399) | 4.2 (4.2 to 4.2) 100%; 9.0 (8.7 to 9.0) 100%; 14.0 (13.9 to 14.2) 37% | 1798 (1620 to 2084) | 301 (196 to 417) |
| b:Smeech | 100.0% | 18.4 (15.6 to 20.4) | 9349 (8146 to 12323) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 17.8 (15.4 to 17.8) 85% | 3423 (2709 to 4239) | 1546 (1065 to 2373) |
| b:Nasus | 100.0% | 18.1 (14.1 to 19.7) | 807 (542 to 1110) | 14.0 (11.3 to 14.1) 100% | 2334 (2082 to 2990) | 522 (222 to 821) |
| b:Jhin | 100.0% | 21.6 (19.9 to 23.2) | 5547 (4987 to 6217) |  | 1163 (955 to 2682) | 0 (0 to 0) |
| b:Mel | 100.0% | 19.2 (14.6 to 20.7) | 2536 (1871 to 2926) | 4.4 (4.4 to 4.4) 100%; 9.8 (9.8 to 9.8) 100%; 16.1 (16.1 to 16.1) 92% | 1422 (1170 to 1671) | 0 (0 to 0) |
| b:Thresh | 100.0% | 15.6 (14.5 to 16.7) | 2516 (2083 to 2981) | 3.5 (3.5 to 3.5) 100%; 10.0 (9.6 to 10.5) 100%; 14.8 (14.3 to 15.2) 77% | 15868 (13308 to 18655) | 2653 (2010 to 2980) |
| b:Training Dummy | 100.0% | 6.5 (6.3 to 6.5) | 0 (0 to 0) |  | 1448 (1400 to 1480) | 0 (0 to 0) |
| a:Infernal Idol | 100.0% | 11.3 (8.4 to 12.1) | 149 (117 to 188) |  | 1107 (966 to 1383) | 60 (30 to 60) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Smeech | a r1c1 100% | b r1c7 100% | b r1c7 100% |
| a:Locke | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Yorick | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Galio | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Swain | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Olaf | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Kayle | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Mel | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Bard | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| b:Lucian | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:K'Sante | b r2c6 100% | b r2c6 100% | b r2c6 100% |
| b:Galio | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| b:Vladimir | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Smeech | b r2c3 100% | b r1c3 100% | b r1c3 100% |
| b:Nasus | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Jhin | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Mel | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Thresh | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Infernal Idol | a r3c7 100% | a r2c6 100% | a r1c6 100% |

## 6-5

Win odds: a 65.5%, b 34.5%, draw 0.0%. Length 23.0 (20.4 to 28.6)s.

Survivors: a Mel+Kayle+Bard 17.7%; a Kayle+Bard 8.8%; a Smeech+Mel+Kayle+Bard 8.8%; a Locke+Yorick+Smeech+Mel+Kayle+Bard 8.5%; a Yorick+Smeech+Mel+Kayle+Bard 7.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 100.0% | 7.1 (7.1 to 8.0) | 273 (205 to 355) |  | 1834 (1764 to 1902) | 1069 (1046 to 1430) |
| a:Locke | 89.2% | 15.9 (10.7 to 20.3) | 2432 (1627 to 3543) | 2.5 (2.5 to 2.5) 100%; 5.5 (5.5 to 5.5) 100%; 9.2 (9.2 to 9.3) 100%; 12.0 (12.0 to 12.2) 71%; 15.5 (15.5 to 16.5) 59%; 19.0 (18.4 to 19.9) 25% | 2175 (1686 to 2813) | 206 (193 to 236) |
| a:Yorick | 81.0% | 19.7 (18.4 to 21.9) | 2153 (1802 to 2593) | 4.8 (4.8 to 5.3) 100%; 12.2 (11.7 to 12.6) 100%; 17.4 (17.0 to 18.6) 99% | 10906 (9391 to 11889) | 2106 (1768 to 2256) |
| a:Swain | 100.0% | 6.4 (6.4 to 8.6) | 107 (99 to 273) | 4.8 (4.8 to 4.8) 100% | 1919 (1684 to 2094) | 0 (0 to 0) |
| a:Galio | 100.0% | 5.4 (5.4 to 5.9) | 182 (144 to 199) | 3.7 (3.7 to 3.8) 100% | 1811 (1745 to 1914) | 671 (671 to 671) |
| a:Smeech | 68.5% | 19.4 (16.6 to 22.2) | 8855 (7287 to 10211) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 16.9 (15.4 to 16.9) 96% | 4883 (3869 to 5605) | 4109 (3490 to 5114) |
| a:Mel | 45.2% | 22.3 (20.2 to 24.1) | 7866 (6892 to 8753) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 9.9) 100%; 12.8 (12.8 to 13.0) 100%; 16.6 (16.6 to 16.8) 100%; 20.7 (20.4 to 21.4) 85% | 529 (0 to 978) | 0 (0 to 0) |
| a:Kayle | 44.2% | 20.3 (19.7 to 25.0) | 10877 (9550 to 15803) | 3.5 (3.5 to 3.5) 100%; 11.4 (10.6 to 11.7) 100%; 18.1 (17.2 to 18.3) 100% | 603 (146 to 1078) | 0 (0 to 0) |
| a:Bard | 35.0% | 24.1 (21.5 to 28.7) | 1887 (1582 to 2299) | 6.3 (6.3 to 6.3) 100%; 13.3 (13.3 to 13.3) 100%; 21.3 (21.1 to 22.2) 80% | 195 (0 to 842) | 0 (0 to 0) |
| b:Lucian | 79.8% | 21.8 (14.6 to 23.2) | 1100 (762 to 1433) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 100%; 15.6 (15.6 to 15.6) 96%; 19.8 (19.8 to 20.6) 79% | 783 (101 to 2264) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 8.5 (7.9 to 8.5) | 420 (391 to 462) | 6.2 (5.8 to 6.2) 100% | 3755 (2933 to 4265) | 784 (784 to 784) |
| b:Galio | 100.0% | 13.3 (13.3 to 14.1) | 540 (493 to 619) | 8.7 (8.1 to 9.9) 100% | 3243 (2912 to 3559) | 680 (680 to 680) |
| b:Vladimir | 80.7% | 18.0 (14.2 to 22.3) | 4101 (3702 to 7510) | 3.2 (3.2 to 3.2) 100%; 7.3 (7.2 to 7.8) 100%; 11.5 (11.3 to 11.7) 100%; 14.5 (14.2 to 15.7) 96%; 18.8 (18.4 to 21.0) 31% | 2928 (2171 to 3643) | 685 (364 to 1742) |
| b:Smeech | 81.7% | 20.0 (18.3 to 21.9) | 10287 (8557 to 13029) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 17.8 (17.8 to 17.8) 98% | 5176 (4072 to 5984) | 3178 (2502 to 4449) |
| b:Nasus | 99.0% | 17.7 (16.6 to 18.8) | 744 (564 to 1067) | 13.7 (9.5 to 14.2) 100% | 2534 (2136 to 3876) | 513 (180 to 1232) |
| b:Jhin | 77.3% | 18.3 (16.8 to 25.1) | 5940 (4779 to 8819) |  | 1821 (235 to 3123) | 281 (0 to 703) |
| b:Mel | 74.5% | 21.9 (18.6 to 24.0) | 3558 (3031 to 4549) | 4.1 (4.1 to 4.1) 100%; 9.8 (9.8 to 9.8) 100%; 15.7 (15.7 to 15.9) 100%; 21.2 (21.2 to 21.7) 69% | 1457 (406 to 2006) | 0 (0 to 0) |
| b:Thresh | 100.0% | 16.5 (14.3 to 17.6) | 2783 (2220 to 3212) | 3.1 (3.0 to 3.1) 100%; 8.7 (8.7 to 8.7) 100%; 14.3 (13.8 to 14.5) 85% | 17338 (11845 to 19768) | 3252 (2133 to 4271) |
| b:Training Dummy | 100.0% | 11.5 (11.5 to 12.8) | 0 (0 to 0) |  | 1545 (1462 to 1679) | 0 (0 to 0) |
| a:Infernal Idol | 100.0% | 10.7 (8.9 to 11.5) | 117 (86 to 148) |  | 1182 (1121 to 1391) | 30 (30 to 60) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Locke | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Swain | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Galio | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Smeech | a r2c2 100% | a r1c2 100% | b r1c7 100% |
| a:Mel | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| a:Kayle | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Bard | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Lucian | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:K'Sante | b r2c6 100% | b r2c6 100% | b r2c6 100% |
| b:Galio | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| b:Vladimir | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Smeech | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Nasus | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Jhin | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Mel | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Thresh | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Infernal Idol | a r3c2 100% | a r2c1 100% | a r2c5 100% |

## 6-6

Win odds: a 54.0%, b 46.0%, draw 0.0%. Length 23.0 (21.4 to 26.0)s.

Survivors: a Mel+Kayle+Bard 15.7%; b Jhin+Mel 13.5%; a Mel+Kayle 13.3%; b Lucian+Vladimir+Jhin+Mel 12.0%; b Lucian+Jhin+Mel 10.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Swain | 85.7% | 18.6 (17.4 to 20.2) | 1315 (1156 to 1455) | 5.4 (5.3 to 5.4) 100%; 18.7 (17.6 to 21.0) 48% | 1782 (1211 to 2009) | 0 (0 to 438) |
| a:Locke | 96.2% | 15.6 (10.2 to 17.4) | 2533 (1381 to 3234) | 2.5 (2.5 to 2.5) 100%; 5.5 (5.5 to 5.5) 100%; 9.2 (9.2 to 9.2) 100%; 12.0 (12.0 to 12.0) 91%; 15.5 (15.5 to 16.2) 63% | 2961 (2141 to 3447) | 199 (181 to 226) |
| a:Yorick | 95.7% | 16.4 (14.9 to 17.6) | 2403 (2189 to 2510) | 3.4 (3.4 to 3.4) 100%; 10.5 (9.6 to 10.5) 100%; 15.8 (15.1 to 16.9) 82% | 9550 (8866 to 10143) | 2120 (1689 to 2521) |
| a:Galio | 100.0% | 5.9 (5.9 to 5.9) | 248 (230 to 292) | 4.5 (3.9 to 4.8) 100% | 2309 (2192 to 2432) | 677 (677 to 677) |
| a:Smeech | 99.3% | 12.6 (11.8 to 15.9) | 5950 (5521 to 7383) | 4.0 (4.0 to 4.0) 100%; 9.1 (8.8 to 9.2) 100% | 4823 (4407 to 6434) | 2653 (2376 to 4046) |
| a:Olaf | 100.0% | 8.2 (8.0 to 8.2) | 140 (127 to 155) |  | 1766 (1662 to 1868) | 795 (795 to 795) |
| a:Mel | 47.5% | 23.3 (20.6 to 26.0) | 7215 (6058 to 8259) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 10.3) 100%; 12.8 (12.8 to 13.7) 100%; 16.6 (16.6 to 17.6) 100%; 20.6 (20.4 to 21.6) 91% | 596 (36 to 878) | 0 (0 to 0) |
| a:Kayle | 52.5% | 21.4 (20.0 to 22.6) | 12419 (10818 to 17081) | 3.5 (3.5 to 3.5) 100%; 11.5 (10.6 to 11.7) 100%; 18.0 (17.2 to 19.0) 100% | 699 (0 to 911) | 0 (0 to 0) |
| a:Bard | 65.0% | 22.3 (20.4 to 24.8) | 1705 (1190 to 2105) | 6.3 (6.3 to 6.3) 100%; 13.3 (13.3 to 13.3) 100%; 21.5 (21.1 to 22.2) 73% | 685 (49 to 800) | 0 (0 to 0) |
| b:Lucian | 73.7% | 21.5 (18.3 to 22.9) | 1297 (955 to 1576) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 100%; 15.6 (15.6 to 15.6) 100%; 19.8 (19.8 to 20.2) 89% | 700 (245 to 906) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 15.6 (14.4 to 16.7) | 750 (671 to 818) | 13.1 (10.4 to 13.5) 100% | 3418 (2715 to 3936) | 784 (784 to 784) |
| b:Galio | 99.8% | 14.3 (12.7 to 16.8) | 660 (550 to 743) | 8.3 (7.4 to 8.3) 100% | 2178 (2037 to 2442) | 680 (680 to 680) |
| b:Vladimir | 85.5% | 19.5 (15.5 to 21.7) | 4081 (3428 to 6642) | 3.4 (3.4 to 3.4) 100%; 7.5 (7.5 to 7.5) 100%; 11.4 (11.4 to 11.4) 100%; 14.6 (14.5 to 14.7) 99%; 19.2 (18.5 to 20.2) 55% | 3194 (2803 to 3917) | 1326 (785 to 2140) |
| b:Smeech | 98.2% | 18.6 (16.5 to 19.6) | 11101 (8721 to 12575) | 4.0 (4.0 to 4.0) 100%; 9.4 (8.8 to 9.7) 100%; 15.0 (14.2 to 15.3) 100% | 6748 (5945 to 7622) | 3901 (2729 to 4564) |
| b:Nasus | 100.0% | 13.8 (13.0 to 15.9) | 639 (555 to 765) | 9.3 (8.7 to 10.0) 100% | 2693 (2489 to 3062) | 756 (451 to 1058) |
| b:Jhin | 54.0% | 21.8 (18.6 to 25.8) | 5766 (4433 to 7592) |  | 1129 (142 to 2198) | 188 (0 to 656) |
| b:Mel | 61.8% | 22.3 (20.5 to 25.0) | 3957 (3298 to 4824) | 4.1 (4.1 to 4.1) 100%; 9.8 (9.8 to 9.8) 100%; 15.7 (15.7 to 16.4) 100%; 21.2 (21.2 to 22.1) 89% | 1010 (138 to 2557) | 0 (0 to 0) |
| b:Thresh | 100.0% | 10.6 (10.5 to 10.9) | 2085 (2054 to 2350) | 3.0 (2.8 to 3.0) 100%; 7.2 (7.2 to 7.3) 100% | 15213 (14815 to 15925) | 2059 (2041 to 2447) |
| b:Training Dummy | 100.0% | 11.0 (10.8 to 11.3) | 0 (0 to 0) |  | 1410 (1394 to 1480) | 0 (0 to 0) |
| a:Infernal Idol | 88.2% | 17.4 (16.5 to 21.1) | 269 (241 to 334) |  | 1235 (506 to 1486) | 30 (0 to 50) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Swain | b r1c7 100% | b r1c7 100% | b r1c7 100% |
| a:Locke | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Galio | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Smeech | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Olaf | a r2c5 100% | a r1c6 100% | b r1c3 100% |
| a:Mel | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| a:Kayle | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Bard | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Lucian | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:K'Sante | b r2c6 100% | b r2c6 100% | b r2c6 100% |
| b:Galio | b r2c5 100% | b r1c6 100% | b r1c6 100% |
| b:Vladimir | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Smeech | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Nasus | b r2c1 100% | b r2c1 100% | b r2c1 100% |
| b:Jhin | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Mel | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Thresh | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Infernal Idol | a r3c2 100% | a r2c1 100% | a r1c2 100% |

## 7-1

Win odds: a 2.3%, b 97.7%, draw 0.0%. Length 20.1 (18.0 to 21.4)s.

Survivors: b Lucian+Vladimir+Smeech+Jhin+Mel+Thresh 18.5%; b Lucian+Vladimir+Smeech+Jhin+Mel 17.3%; b Lucian+Vladimir+Jhin+Mel 13.7%; b Lucian+Vladimir+Jhin+Mel+Thresh 13.3%; b Lucian+Vladimir+Smeech+Nasus+Jhin+Mel+Thresh 13.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Swain | 98.3% | 17.5 (16.2 to 18.7) | 885 (774 to 1033) | 5.4 (5.3 to 5.4) 100%; 17.3 (15.6 to 19.3) 23% | 1888 (1596 to 2316) | 0 (0 to 293) |
| a:Yorick | 100.0% | 15.2 (12.7 to 17.8) | 1902 (1705 to 2086) | 3.4 (3.4 to 3.5) 100%; 9.8 (9.4 to 10.5) 100%; 15.5 (14.1 to 16.3) 43% | 10042 (9384 to 11453) | 1711 (1622 to 2465) |
| a:Locke | 99.8% | 10.9 (8.9 to 14.1) | 2222 (1471 to 3161) | 2.8 (2.8 to 2.8) 100%; 5.8 (5.8 to 5.8) 100%; 8.8 (8.8 to 8.8) 100%; 12.3 (12.3 to 12.7) 33% | 2013 (1760 to 2507) | 203 (165 to 252) |
| a:Galio | 100.0% | 5.9 (5.9 to 5.9) | 239 (200 to 279) | 3.9 (3.8 to 4.3) 100% | 1998 (1719 to 2082) | 677 (677 to 677) |
| a:Smeech | 100.0% | 16.3 (15.0 to 19.0) | 7636 (6523 to 9189) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.0 to 10.9) 100%; 16.3 (14.8 to 17.4) 51% | 4358 (3486 to 5463) | 3190 (2522 to 4116) |
| a:Olaf | 100.0% | 8.2 (7.2 to 8.9) | 140 (93 to 188) |  | 1694 (1478 to 1895) | 813 (792 to 834) |
| a:Mel | 97.7% | 18.5 (16.8 to 20.8) | 6693 (5845 to 7419) | 2.0 (2.0 to 2.0) 100%; 5.8 (5.8 to 5.8) 100%; 9.7 (9.7 to 9.7) 100%; 12.8 (12.8 to 12.8) 100%; 16.8 (16.6 to 16.8) 96% | 992 (810 to 1251) | 0 (0 to 0) |
| a:Kayle | 97.7% | 18.8 (13.3 to 20.7) | 10160 (5202 to 11547) | 3.5 (3.5 to 3.5) 100%; 10.6 (10.6 to 10.6) 100%; 17.2 (17.2 to 17.2) 85% | 941 (805 to 1159) | 0 (0 to 0) |
| a:Bard | 98.2% | 20.0 (17.9 to 21.1) | 1350 (1226 to 1458) | 6.3 (6.3 to 6.3) 100%; 13.3 (13.3 to 13.4) 100% | 738 (646 to 902) | 0 (0 to 0) |
| b:Lucian | 23.0% | 10.0 (8.5 to 21.7) | 1118 (601 to 1426) | 3.2 (3.2 to 3.2) 100%; 7.4 (7.4 to 7.4) 100%; 11.5 (11.5 to 11.5) 82%; 15.6 (15.6 to 15.6) 82%; 19.8 (19.8 to 20.6) 36% | 355 (0 to 904) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 14.2 (13.3 to 15.2) | 716 (659 to 796) | 10.4 (10.4 to 10.5) 100% | 3002 (2892 to 3902) | 784 (784 to 784) |
| b:Galio | 100.0% | 6.9 (6.9 to 7.7) | 346 (301 to 403) | 5.7 (4.8 to 5.7) 100% | 2874 (2532 to 3093) | 680 (680 to 680) |
| b:Vladimir | 7.0% | 19.3 (17.3 to 21.5) | 8469 (5922 to 11368) | 3.1 (3.1 to 3.1) 100%; 5.9 (5.9 to 6.9) 100%; 9.8 (9.8 to 10.7) 100%; 12.3 (12.2 to 13.3) 100%; 16.2 (16.2 to 17.4) 100%; 19.5 (18.6 to 20.3) 29% | 2920 (1980 to 6399) | 1589 (1051 to 2722) |
| b:Smeech | 33.2% | 15.6 (15.6 to 19.0) | 11508 (8077 to 14399) | 4.0 (4.0 to 4.0) 100%; 10.9 (10.9 to 10.9) 100%; 15.4 (15.2 to 17.8) 92% | 4650 (1932 to 6219) | 3315 (1884 to 4484) |
| b:Nasus | 86.7% | 15.6 (12.5 to 16.2) | 848 (609 to 1328) | 9.5 (8.7 to 10.7) 100% | 2688 (1792 to 4122) | 819 (342 to 1258) |
| b:Jhin | 2.3% | 19.5 (18.3 to 22.2) | 4571 (3368 to 5821) |  | 164 (0 to 466) | 152 (0 to 310) |
| b:Mel | 2.5% | 22.2 (20.2 to 22.9) | 3643 (3228 to 4398) | 3.5 (3.5 to 3.5) 100%; 8.9 (8.8 to 9.0) 100%; 14.2 (14.1 to 14.7) 100%; 19.5 (19.4 to 20.3) 62% | 483 (448 to 1020) | 0 (0 to 0) |
| b:Thresh | 47.5% | 15.6 (13.3 to 18.7) | 2678 (1802 to 3177) | 3.1 (3.0 to 3.1) 100%; 8.4 (8.1 to 8.6) 100%; 14.3 (13.1 to 16.5) 73% | 17737 (15693 to 21367) | 5145 (2864 to 7141) |
| b:Training Dummy | 100.0% | 9.7 (8.7 to 11.8) | 0 (0 to 0) |  | 1486 (1381 to 1792) | 0 (0 to 0) |
| a:Infernal Idol | 99.2% | 13.8 (10.5 to 17.1) | 195 (150 to 245) |  | 1128 (914 to 1424) | 20 (0 to 50) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Swain | b r1c7 100% | b r1c7 100% | b r1c7 100% |
| a:Yorick | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Locke | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Galio | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Smeech | a r2c3 100% | a r1c3 100% | a r1c3 100% |
| a:Olaf | a r2c5 100% | a r1c6 100% | b r1c3 100% |
| a:Mel | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| a:Kayle | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Bard | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Lucian | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:K'Sante | b r2c6 100% | b r2c6 100% | b r2c6 100% |
| b:Galio | b r2c5 100% | b r1c6 100% | b r1c6 100% |
| b:Vladimir | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Smeech | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| b:Nasus | b r2c1 100% | b r2c1 100% | b r2c1 100% |
| b:Jhin | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Mel | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Thresh | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Training Dummy | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Infernal Idol | a r3c2 100% | a r2c1 100% | a r1c2 100% |
