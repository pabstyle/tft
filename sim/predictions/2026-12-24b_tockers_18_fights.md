# agrim's K/DA Tocker's run: 18 fights predicted before any result

**Not used as a test** (agrim, December 24): Tocker's runs are only footage of agrim's own units. Kept as a record, and not scored.

Saved before any result, path or cast time was read. 600 runs per fight. Commit 5e42194, code checksum 75bc2672, copy in `frozen/18_fights_75bc2672.tgz`. Run one with `RUNS=600 node predictions/predict.mjs <round> x tockers_2026-12-24b`.

**Inputs that are guesses.** The enemy hexes marked "less sure" in the first run (3-5 and 3-9 True Damage Akali, 3-8 Camille and the Infernal Idol). The Idol was read as 4 star and the sim makes him 3 star from the same Rock level. K/DA Akali's cast length is a guess, and Rakan's clones rest on guesses too.

**Not fully blind.** The enemy teams are those of the first Tocker's run, whose paths were used to choose the order of directions (`path_direction_order`), and the Tocker's enemies' own turn was chosen on test runs 1 to 7. agrim's boards are new.

**What it tests.** Winner, length, deaths and damage, and the last table of each round: where units stand at 0.4, 1 and 2.5s. To see what waiting for a teammate is worth, run the frozen code with `RULES='{"first_step_waits_for_shorter_way":false}'` on the same paths. No target of Evelynn's is walking when she teleports, by the sim, so the idea about walking targets can only be tested where the real target does walk.

| Round | agrim wins | Length, s |
|---|---|---|
| 2-2 | 36.5% | 19.2 (16.3 to 20.1) |
| 2-3 | 0.0% | 18.8 (17.0 to 25.8) |
| 2-4 | 99.8% | 15.1 (13.9 to 15.9) |
| 2-5 | 100.0% | 5.3 (4.8 to 5.5) |
| 2-6 | 23.8% | 25.9 (24.6 to 26.6) |
| 2-7 | 99.0% | 21.0 (20.5 to 21.3) |
| 2-8 | 100.0% | 18.0 (17.1 to 19.2) |
| 2-9 | 100.0% | 20.1 (19.9 to 20.8) |
| 2-10 | 100.0% | 12.4 (11.6 to 13.3) |
| 3-1 | 100.0% | 14.6 (13.7 to 15.2) |
| 3-2 | 100.0% | 13.4 (12.7 to 14.5) |
| 3-3 | 100.0% | 15.4 (14.1 to 16.4) |
| 3-4 | 77.7% | 21.6 (21.0 to 25.6) |
| 3-5 | 100.0% | 8.8 (8.7 to 8.9) |
| 3-6 | 100.0% | 15.6 (14.5 to 16.8) |
| 3-7 | 98.7% | 13.0 (12.5 to 17.0) |
| 3-8 | 100.0% | 32.2 (31.6 to 34.0) |
| 3-9 | 100.0% | 12.7 (12.6 to 14.3) |

## Where Evelynn lands

Hexes are row.column on the shared grid: agrim's rows 1 (front) to 4, the enemy's 0 (front) to -3, columns from agrim's left.

| Round | Side | Starts | Target at the start | Target walks | Sim lands | The idea |
|---|---|---|---|---|---|---|
| 2-10 | a | 3.1 | Rakan 0.2 | no | -1.3 | behind, as the sim |
| 2-3 | a | 3.1 | Ekko 0.1 | no | stays | behind, as the sim |
| 2-4 | a | 3.1 | Training Dummy 0.4 | no | -1.5 | behind, as the sim |
| 2-5 | a | 3.1 | Locke -1.4 | no | -2.4 | behind, as the sim |
| 2-6 | a | 3.1 | Galio 0.2 | no | -1.3 | behind, as the sim |
| 2-7 | a | 3.1 | Gragas 0.3 | no | -1.4 | behind, as the sim |
| 2-7 | b | -3.2 | Gragas 1.3 | no | 2.3 | behind, as the sim |
| 2-8 | a | 3.1 | Garen 0.3 | no | -1.4 | behind, as the sim |
| 2-9 | a | 3.1 | Ekko 0.4 | no | stays | behind, as the sim |
| 3-1 | a | 3.1 | Leona 0.3 | no | -1.4 | behind, as the sim |
| 3-2 | a | 3.1 | Tibbers 0.3 | no | -1.4 | behind, as the sim |
| 3-3 | a | 3.1 | K'Sante 0.4 | no | -1.5 | behind, as the sim |
| 3-4 | a | 3.1 | Thresh 0.1 | no | -1.2 | behind, as the sim |
| 3-5 | a | 3.1 | Akali (K/DA) -1.3 | no | -2.3 | behind, as the sim |
| 3-6 | a | 3.1 | Olaf 0.3 | no | -1.4 | behind, as the sim |
| 3-7 | a | 3.1 | Nunu & Willump 0.3 | no | -1.4 | behind, as the sim |
| 3-8 | a | 3.1 | Olaf 0.2 | no | -1.3 | behind, as the sim |
| 3-9 | a | 3.1 | Dr. Mundo 0.4 | no | -1.5 | behind, as the sim |

## 2-2

Win odds: a 36.5%, b 63.5%, draw 0.0%. Length 19.2 (16.3 to 20.1)s.

Survivors: b Lux+Lux 31.3%; a Neeko+Kai'Sa 22.8%; b Lux+Lux+Lux 20.3%; a Kai'Sa 13.0%; b Lux 10.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 99.3% | 11.7 (11.7 to 12.5) | 630 (570 to 869) | 2.3 (2.3 to 2.3) 100%; 10.4 (10.4 to 10.9) 100% | 3733 (3680 to 3921) | 1395 (1342 to 1514) |
| a:Ekko | 100.0% | 7.9 (7.9 to 7.9) | 267 (253 to 294) | 5.8 (5.8 to 5.8) 100% | 1621 (1605 to 1645) | 584 (579 to 591) |
| a:Lillia | 100.0% | 10.6 (10.6 to 10.6) | 208 (195 to 244) | 7.8 (7.8 to 7.8) 100% | 502 (487 to 515) | 498 (498 to 498) |
| a:Neeko | 76.5% | 17.4 (15.9 to 19.3) | 3094 (2728 to 3500) | 2.4 (2.4 to 2.4) 100%; 4.3 (4.3 to 4.3) 100%; 7.1 (7.1 to 7.4) 100%; 9.3 (9.1 to 10.3) 100%; 11.9 (11.9 to 13.2) 100%; 14.7 (14.7 to 14.7) 98%; 17.6 (16.3 to 17.6) 49% | 432 (296 to 516) | 216 (216 to 216) |
| a:Kai'Sa | 63.5% | 19.7 (16.3 to 19.7) | 2135 (1532 to 2398) | 2.4 (2.4 to 2.4) 100%; 4.9 (4.9 to 4.9) 100%; 6.5 (6.5 to 6.5) 100%; 8.4 (8.4 to 8.8) 100%; 10.6 (10.3 to 10.9) 100%; 11.8 (11.5 to 12.1) 100%; 13.6 (13.4 to 14.0) 100% | 262 (0 to 341) | 156 (156 to 156) |
| a:Varus | 99.3% | 13.4 (12.5 to 15.3) | 425 (379 to 717) | 4.9 (4.9 to 4.9) 100% | 197 (147 to 197) | 0 (0 to 0) |
| b:Kennen | 100.0% | 5.6 (5.4 to 5.8) | 128 (116 to 138) |  | 1141 (1100 to 1178) | 0 (0 to 0) |
| b:Kennen | 100.0% | 9.1 (8.4 to 9.1) | 330 (279 to 351) |  | 1235 (1210 to 1260) | 0 (0 to 0) |
| b:Lux | 100.0% | 7.9 (7.9 to 8.6) | 309 (303 to 326) | 5.1 (5.1 to 5.1) 100% | 176 (168 to 192) | 0 (0 to 0) |
| b:Lux | 100.0% | 10.3 (10.1 to 11.2) | 636 (614 to 650) | 2.2 (2.2 to 2.2) 100%; 7.0 (7.0 to 7.0) 100% | 175 (167 to 209) | 0 (0 to 0) |
| b:Lux | 99.8% | 12.3 (12.3 to 12.9) | 1092 (1077 to 1565) | 1.2 (1.2 to 1.2) 100%; 4.6 (4.6 to 4.6) 100%; 8.1 (8.1 to 8.1) 100%; 11.6 (11.6 to 11.6) 100% | 188 (164 to 216) | 0 (0 to 0) |
| b:Lux | 98.3% | 15.1 (13.9 to 15.5) | 2016 (1963 to 2063) | 0.7 (0.7 to 0.7) 100%; 3.5 (3.5 to 3.5) 100%; 6.6 (6.6 to 6.6) 100%; 9.7 (9.7 to 9.7) 100%; 12.5 (12.5 to 12.9) 100% | 176 (164 to 209) | 0 (0 to 0) |
| b:Lux | 36.5% | 18.6 (18.1 to 20.8) | 2281 (1903 to 2477) | 1.2 (1.2 to 1.2) 100%; 4.6 (4.6 to 4.6) 100%; 8.1 (8.1 to 8.1) 100%; 11.6 (11.6 to 11.6) 100%; 15.0 (14.4 to 15.0) 99%; 18.4 (17.7 to 18.8) 78% | 84 (30 to 197) | 0 (0 to 0) |
| b:Lux | 50.3% | 15.6 (15.6 to 18.0) | 1381 (1084 to 1515) | 2.2 (2.2 to 2.2) 100%; 7.0 (7.0 to 7.0) 100%; 10.7 (10.7 to 10.7) 100%; 15.4 (15.4 to 15.4) 99% | 164 (15 to 193) | 0 (0 to 0) |
| b:Lux | 74.0% | 18.2 (16.6 to 19.6) | 1004 (770 to 1169) | 4.7 (4.7 to 4.7) 100%; 10.8 (10.8 to 10.8) 100%; 16.5 (16.5 to 17.5) 68% | 165 (13 to 198) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Ekko | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Lillia | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Kai'Sa | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Varus | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Kennen | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Kennen | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Lux | b r3c7 100% | b r3c7 100% | b r3c7 100% |
| b:Lux | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Lux | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Lux | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Lux | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Lux | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Lux | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 2-3

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 18.8 (17.0 to 25.8)s.

Survivors: b Kennen+Qiyana+Senna+Amumu 44.5%; b Qiyana+Senna+Amumu 34.5%; b Qiyana+Amumu 13.7%; b Ekko+Kennen+Qiyana+Senna+Amumu 7.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 100.0% | 9.8 (8.1 to 10.3) | 669 (612 to 712) | 3.6 (2.3 to 3.6) 100%; 9.4 (9.2 to 9.8) 22% | 3008 (2585 to 3172) | 1178 (779 to 1301) |
| a:Ekko | 100.0% | 11.1 (10.2 to 12.0) | 339 (296 to 372) | 8.9 (8.8 to 8.9) 100% | 1375 (1208 to 1743) | 508 (467 to 559) |
| a:Lillia | 100.0% | 15.5 (14.4 to 17.0) | 277 (258 to 304) | 7.3 (7.3 to 7.3) 100% | 431 (404 to 489) | 373 (352 to 416) |
| a:Evelynn | 100.0% | 18.4 (15.9 to 22.0) | 1289 (1038 to 1517) | 4.5 (4.5 to 4.5) 100%; 7.6 (7.6 to 7.6) 100%; 10.2 (10.2 to 10.2) 100%; 13.7 (13.1 to 14.5) 100%; 17.3 (16.9 to 19.2) 66% | 685 (543 to 1038) | 204 (204 to 204) |
| a:Neeko | 100.0% | 12.9 (12.1 to 16.1) | 2715 (2440 to 3159) | 1.8 (1.8 to 1.8) 100%; 4.3 (4.3 to 4.3) 100%; 6.8 (6.8 to 6.8) 100%; 9.0 (9.0 to 9.0) 100%; 11.9 (11.9 to 11.9) 100% | 221 (221 to 467) | 216 (216 to 216) |
| a:Kai'Sa | 100.0% | 15.1 (14.3 to 25.8) | 1846 (1625 to 3546) | 1.9 (1.9 to 1.9) 100%; 4.0 (4.0 to 4.0) 100%; 5.4 (5.4 to 5.4) 100%; 7.4 (7.4 to 7.4) 100%; 8.7 (8.7 to 8.7) 100%; 10.2 (10.2 to 10.2) 100%; 11.2 (11.2 to 11.2) 100% | 275 (224 to 369) | 156 (156 to 156) |
| a:Varus | 100.0% | 17.0 (15.8 to 22.0) | 664 (603 to 723) | 4.9 (4.9 to 4.9) 100%; 13.5 (13.5 to 13.5) 100%; 15.2 (15.2 to 15.2) 71% | 161 (115 to 347) | 0 (0 to 0) |
| b:Ekko | 92.7% | 13.0 (12.5 to 17.0) | 810 (765 to 1024) | 4.9 (4.7 to 4.9) 100%; 9.6 (9.5 to 10.0) 100% | 4152 (4067 to 4407) | 3783 (3680 to 4138) |
| b:Kennen | 48.2% | 16.2 (14.6 to 17.3) | 720 (555 to 826) |  | 975 (611 to 1143) | 0 (0 to 0) |
| b:Qiyana | 0.0% |  | 1755 (1367 to 2556) | 5.1 (5.1 to 5.1) 100%; 10.0 (8.8 to 10.0) 100%; 15.6 (14.1 to 17.5) 93%; 21.8 (19.1 to 23.0) 28% | 19 (0 to 258) | 0 (0 to 48) |
| b:Senna | 13.7% | 20.0 (18.3 to 22.0) | 6102 (5425 to 7169) | 3.2 (3.2 to 3.2) 100%; 7.2 (7.2 to 7.2) 100%; 11.2 (11.2 to 12.0) 100%; 15.1 (15.1 to 15.1) 100%; 19.1 (19.1 to 19.1) 46% | 0 (0 to 385) | 0 (0 to 0) |
| b:Amumu | 0.0% |  | 966 (843 to 1321) | 13.1 (13.1 to 14.1) 100% | 408 (348 to 1480) | 266 (258 to 281) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c2 100% | a r1c2 100% | a r1c2 100% |
| a:Ekko | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Lillia | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Evelynn | a r3c1 100% | a r1c1 100% | a r1c1 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Kai'Sa | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Varus | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Ekko | b r1c7 100% | b r1c7 100% | b r1c7 100% |
| b:Kennen | b r2c6 100% | b r2c6 100% | b r2c6 100% |
| b:Qiyana | b r3c6 100% | b r2c5 100% | b r2c5 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Amumu | b r1c1 100% | b r1c1 100% | b r1c1 100% |

## 2-4

Win odds: a 99.8%, b 0.2%, draw 0.0%. Length 15.1 (13.9 to 15.9)s.

Survivors: a Evelynn+Neeko+Kai'Sa 55.7%; a Gragas+Evelynn+Neeko+Kai'Sa+Ezreal 35.0%; a Evelynn+Neeko+Kai'Sa+Ezreal 8.7%; a Evelynn+Neeko 0.5%; b Yasuo 0.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 65.0% | 11.0 (10.4 to 12.6) | 541 (471 to 654) | 5.7 (5.6 to 5.9) 100% | 3362 (2820 to 3687) | 1097 (1009 to 1225) |
| a:Ekko | 100.0% | 5.7 (5.4 to 5.7) | 131 (115 to 146) | 5.6 (5.6 to 5.6) 57% | 1430 (1143 to 1575) | 176 (158 to 193) |
| a:Lillia | 100.0% | 3.0 (3.0 to 3.0) | 58 (49 to 68) |  | 372 (316 to 391) | 84 (84 to 84) |
| a:Evelynn | 0.2% | 20.0 (20.0 to 20.0) | 1719 (1644 to 1801) | 3.6 (3.6 to 3.7) 100%; 6.6 (6.6 to 6.7) 100%; 9.4 (9.4 to 9.8) 100%; 12.7 (12.7 to 13.4) 100% | 213 (175 to 566) | 204 (204 to 204) |
| a:Neeko | 0.2% | 15.8 (15.8 to 15.8) | 2488 (2266 to 2839) | 1.8 (1.8 to 1.8) 100%; 4.3 (4.3 to 4.3) 100%; 7.2 (6.8 to 7.4) 100%; 9.0 (9.0 to 9.0) 100%; 11.9 (11.9 to 11.9) 100%; 14.3 (13.4 to 15.5) 60% | 0 (0 to 0) | 216 (216 to 216) |
| a:Kai'Sa | 0.7% | 14.8 (14.0 to 15.2) | 2680 (2466 to 2927) | 1.9 (1.9 to 1.9) 100%; 4.1 (4.0 to 4.1) 100%; 5.5 (5.4 to 5.5) 100%; 7.5 (7.4 to 7.7) 100%; 8.7 (8.7 to 8.9) 100%; 10.4 (10.3 to 10.6) 100%; 11.5 (11.3 to 11.7) 100% | 38 (0 to 372) | 281 (281 to 281) |
| a:Ezreal | 56.3% | 12.7 (11.0 to 13.4) | 823 (752 to 892) | 4.7 (4.7 to 4.7) 100%; 9.4 (9.2 to 9.5) 100%; 14.3 (14.2 to 14.7) 33% | 179 (0 to 253) | 0 (0 to 0) |
| b:Yone | 100.0% | 11.5 (10.2 to 12.2) | 3070 (2163 to 3573) | 4.3 (4.3 to 4.3) 100%; 9.6 (9.6 to 9.6) 100% | 2086 (1852 to 2322) | 682 (468 to 904) |
| b:Yasuo | 99.8% | 14.0 (12.7 to 14.8) | 3551 (3138 to 4006) | 3.0 (3.0 to 3.0) 100%; 6.6 (6.5 to 6.6) 100%; 9.2 (9.1 to 9.2) 100%; 12.6 (12.6 to 13.2) 99% | 2007 (1895 to 2179) | 827 (703 to 976) |
| b:Training Dummy | 100.0% | 2.2 (2.1 to 2.2) | 0 (0 to 0) |  | 226 (199 to 245) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 5.7 (5.7 to 8.0) | 0 (0 to 0) |  | 192 (177 to 216) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 9.4 (7.3 to 10.2) | 0 (0 to 0) |  | 155 (149 to 172) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 15.1 (12.7 to 15.9) | 0 (0 to 0) |  | 168 (147 to 203) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Ekko | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Lillia | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Evelynn | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Kai'Sa | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ezreal | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Yone | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| b:Yasuo | b r2c1 100% | b r1c2 100% | b r1c2 100% |
| b:Training Dummy | b r1c4 100% | b r1c4 100% |  |
| b:Training Dummy | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Training Dummy | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Training Dummy | b r4c4 100% | b r4c4 100% | b r4c4 100% |

## 2-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 5.3 (4.8 to 5.5)s.

Survivors: a Gragas+Ekko+Lillia+Evelynn+Neeko+Kai'Sa+Ezreal 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 0.0% |  | 93 (77 to 108) |  | 0 (0 to 0) | 259 (259 to 259) |
| a:Ekko | 0.0% |  | 103 (91 to 115) |  | 226 (223 to 233) | 71 (62 to 73) |
| a:Lillia | 0.0% |  | 79 (56 to 88) |  | 0 (0 to 0) | 84 (84 to 84) |
| a:Evelynn | 0.0% |  | 184 (178 to 197) | 3.6 (3.6 to 3.6) 100% | 0 (0 to 0) | 102 (102 to 102) |
| a:Neeko | 0.0% |  | 800 (748 to 849) | 2.2 (2.2 to 2.2) 100%; 4.3 (4.3 to 4.3) 100% | 209 (155 to 211) | 108 (108 to 108) |
| a:Kai'Sa | 0.0% |  | 1055 (1000 to 1115) | 1.9 (1.9 to 1.9) 100%; 4.0 (4.0 to 4.0) 100% | 0 (0 to 0) | 140 (140 to 140) |
| a:Ezreal | 0.0% |  | 91 (82 to 209) | 4.7 (4.7 to 4.7) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Locke | 100.0% | 5.3 (4.8 to 5.5) | 745 (613 to 753) | 2.9 (2.9 to 2.9) 100% | 2353 (2314 to 2404) | 583 (552 to 585) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | b r1c6 100% | b r2c5 100% | b r2c5 100% |
| a:Ekko | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Lillia | a r1c6 100% | a r1c5 100% | b r1c4 100% |
| a:Evelynn | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| a:Neeko | a r3c2 100% | a r3c2 100% | a r3c2 100% |
| a:Kai'Sa | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ezreal | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Locke | b r2c4 100% | b r2c4 100% | b r2c4 100% |

## 2-6

Win odds: a 23.8%, b 76.2%, draw 0.0%. Length 25.9 (24.6 to 26.6)s.

Survivors: b Bard+Bard+Bard 39.8%; b Bard+Bard+Bard+Bard 30.5%; a Neeko+Kai'Sa 15.2%; a Neeko+Kai'Sa+Ahri 7.3%; b Bard+Bard 2.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 100.0% | 19.5 (19.3 to 19.5) | 1042 (973 to 1093) | 3.9 (3.7 to 4.2) 100%; 11.3 (10.6 to 12.3) 100% | 4327 (4239 to 4421) | 1944 (1926 to 1969) |
| a:Ekko | 100.0% | 9.6 (9.6 to 9.6) | 292 (272 to 313) | 5.4 (5.4 to 5.4) 100% | 1629 (1572 to 1692) | 602 (589 to 616) |
| a:Lillia | 100.0% | 4.0 (4.0 to 4.0) | 102 (92 to 120) |  | 399 (385 to 412) | 105 (105 to 105) |
| a:Evelynn | 100.0% | 19.4 (19.3 to 19.4) | 1878 (1667 to 2314) | 3.4 (3.4 to 3.4) 100%; 6.3 (6.3 to 6.3) 100%; 9.4 (9.2 to 9.6) 100%; 12.0 (11.8 to 12.2) 100%; 15.3 (14.9 to 15.8) 100%; 18.8 (18.5 to 19.2) 86% | 3640 (3397 to 3761) | 459 (459 to 459) |
| a:Neeko | 77.5% | 24.8 (24.8 to 24.8) | 3826 (3522 to 4302) | 1.7 (1.7 to 1.7) 100%; 4.1 (4.1 to 4.1) 100%; 6.6 (6.6 to 6.6) 100%; 8.6 (8.6 to 8.6) 100%; 11.3 (11.3 to 11.3) 100%; 14.1 (14.1 to 14.1) 100%; 16.8 (16.7 to 16.8) 100% | 444 (138 to 495) | 270 (270 to 270) |
| a:Kai'Sa | 76.7% | 24.9 (22.5 to 24.9) | 6506 (5595 to 7003) | 1.9 (1.9 to 1.9) 100%; 3.9 (3.9 to 3.9) 100%; 6.2 (6.0 to 6.3) 100%; 8.1 (7.8 to 8.2) 100%; 10.3 (9.8 to 10.8) 100%; 11.4 (10.8 to 11.8) 100%; 12.4 (12.3 to 12.9) 100% | 557 (330 to 585) | 351 (351 to 351) |
| a:Ezreal | 100.0% | 9.8 (9.8 to 9.8) | 454 (442 to 477) | 4.7 (4.7 to 4.7) 100%; 9.2 (9.2 to 9.2) 100% | 189 (176 to 214) | 0 (0 to 0) |
| a:Ahri | 91.5% | 25.9 (24.8 to 25.9) | 1778 (1616 to 2047) | 2.2 (2.2 to 2.2) 100%; 5.5 (5.5 to 5.5) 100%; 9.0 (9.0 to 9.0) 100%; 11.2 (11.2 to 11.2) 100%; 14.6 (14.6 to 14.6) 100%; 18.3 (18.3 to 19.3) 100%; 23.3 (23.3 to 23.3) 100% | 393 (250 to 454) | 255 (255 to 255) |
| b:Galio | 100.0% | 8.9 (8.6 to 9.2) | 342 (326 to 372) | 3.5 (3.4 to 3.6) 100% | 3962 (3918 to 4044) | 663 (663 to 663) |
| b:Galio | 100.0% | 14.8 (13.1 to 15.1) | 622 (465 to 685) | 6.9 (6.8 to 6.9) 100%; 13.5 (13.0 to 14.2) 72% | 4338 (3589 to 4440) | 1326 (663 to 1326) |
| b:Galio | 98.0% | 19.1 (17.5 to 19.4) | 634 (589 to 701) | 13.3 (12.7 to 14.2) 100% | 3721 (3629 to 3993) | 663 (663 to 663) |
| b:Bard | 98.2% | 21.1 (20.1 to 22.0) | 1463 (1394 to 1547) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 100% | 242 (229 to 268) | 0 (0 to 0) |
| b:Bard | 67.0% | 21.8 (19.9 to 24.5) | 1483 (1289 to 1953) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 99%; 24.1 (24.1 to 24.1) 36% | 233 (60 to 265) | 0 (0 to 0) |
| b:Bard | 66.8% | 21.9 (19.4 to 24.6) | 1662 (1342 to 1912) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 98%; 24.1 (24.1 to 24.1) 40% | 230 (98 to 262) | 0 (0 to 0) |
| b:Bard | 95.8% | 23.0 (21.4 to 23.7) | 1790 (1476 to 1895) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 100% | 240 (198 to 279) | 0 (0 to 0) |
| b:Bard | 63.2% | 24.9 (23.5 to 25.6) | 2180 (1554 to 2383) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 100%; 24.1 (24.1 to 24.1) 89% | 230 (115 to 262) | 0 (0 to 0) |
| b:Bard | 25.2% | 25.5 (24.4 to 29.2) | 1515 (1176 to 1684) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 100%; 24.1 (24.1 to 24.1) 98% | 94 (49 to 271) | 0 (0 to 0) |
| b:Bard | 23.8% | 25.6 (24.4 to 26.5) | 1570 (1314 to 2009) | 3.3 (3.3 to 3.3) 100%; 9.0 (9.0 to 9.0) 100%; 13.3 (13.3 to 13.3) 100%; 18.9 (18.9 to 18.9) 100%; 24.1 (24.1 to 24.1) 100% | 136 (112 to 268) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Lillia | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Evelynn | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Kai'Sa | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ezreal | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Ahri | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Galio | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| b:Galio | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Galio | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Bard | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Bard | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Bard | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Bard | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Bard | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Bard | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Bard | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 2-7

Win odds: a 99.0%, b 1.0%, draw 0.0%. Length 21.0 (20.5 to 21.3)s.

Survivors: a Neeko+Kai'Sa+Ezreal+Ahri 46.5%; a Neeko+Kai'Sa+Ahri 40.7%; a Neeko+Kai'Sa+Ezreal 6.0%; a Neeko+Ahri 2.5%; a Ahri 1.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 100.0% | 16.8 (16.2 to 16.8) | 2200 (2137 to 2345) | 3.6 (3.6 to 3.6) 100%; 10.4 (10.3 to 10.4) 100% | 7386 (7022 to 7690) | 2760 (2738 to 2820) |
| a:Ekko | 100.0% | 7.7 (7.7 to 8.0) | 152 (136 to 179) |  | 1248 (1157 to 1283) | 222 (213 to 246) |
| a:Lillia | 100.0% | 6.2 (5.9 to 6.4) | 173 (163 to 192) | 4.7 (4.7 to 4.7) 100% | 491 (484 to 505) | 435 (435 to 435) |
| a:Evelynn | 99.8% | 17.9 (17.5 to 19.2) | 1750 (1675 to 1890) | 3.3 (3.3 to 3.3) 100%; 6.1 (6.1 to 6.1) 100%; 9.0 (9.0 to 9.0) 100%; 12.0 (11.6 to 12.0) 100%; 16.3 (15.6 to 17.0) 100% | 1790 (1610 to 1930) | 459 (459 to 459) |
| a:Neeko | 2.5% | 20.2 (20.1 to 20.2) | 3332 (3101 to 3563) | 1.7 (1.7 to 1.7) 100%; 4.1 (4.1 to 4.1) 100%; 6.6 (6.6 to 6.6) 100%; 8.6 (8.6 to 8.6) 100%; 11.2 (10.9 to 11.3) 100%; 13.6 (13.2 to 14.1) 100%; 15.5 (15.5 to 16.8) 100% | 113 (54 to 171) | 270 (270 to 270) |
| a:Kai'Sa | 5.2% | 17.3 (16.8 to 19.7) | 5928 (5697 to 6402) | 1.9 (1.9 to 1.9) 100%; 3.9 (3.9 to 3.9) 100%; 5.2 (5.2 to 5.2) 100%; 7.2 (7.2 to 7.2) 100%; 8.4 (8.4 to 8.4) 100%; 9.4 (9.4 to 9.4) 100%; 10.8 (10.8 to 10.8) 100% | 315 (81 to 354) | 351 (351 to 351) |
| a:Ezreal | 47.3% | 13.8 (13.7 to 15.0) | 753 (451 to 963) | 4.7 (4.7 to 4.7) 100%; 9.2 (9.2 to 9.2) 100%; 14.2 (14.2 to 14.2) 56%; 20.1 (20.1 to 20.1) 54% | 101 (48 to 172) | 0 (0 to 0) |
| a:Ahri | 8.5% | 20.5 (20.0 to 22.9) | 2956 (2525 to 3165) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.5 (8.5 to 8.5) 100%; 10.0 (10.0 to 10.0) 100%; 13.3 (13.3 to 13.3) 100%; 16.0 (16.0 to 16.0) 100% | 83 (59 to 370) | 831 (690 to 897) |
| b:Gragas | 100.0% | 9.2 (7.9 to 9.4) | 471 (455 to 500) | 2.3 (2.2 to 2.3) 100%; 8.8 (8.1 to 9.0) 51% | 5831 (5083 to 6014) | 1581 (1018 to 1664) |
| b:Braum | 100.0% | 15.5 (14.7 to 16.1) | 743 (703 to 802) | 4.9 (4.7 to 5.3) 100%; 11.9 (11.2 to 12.4) 100% | 6003 (5957 to 6079) | 1884 (1884 to 1884) |
| b:Kai'Sa | 99.3% | 19.0 (17.6 to 19.7) | 3877 (3294 to 4307) | 2.5 (2.5 to 2.5) 100%; 4.4 (4.4 to 4.4) 100%; 6.0 (6.0 to 6.0) 100%; 7.3 (7.3 to 7.3) 100%; 8.1 (8.1 to 8.1) 100%; 9.2 (9.2 to 9.2) 100%; 9.9 (9.9 to 9.9) 100% | 553 (532 to 580) | 303 (303 to 303) |
| b:Evelynn | 100.0% | 17.7 (16.9 to 19.0) | 3707 (3648 to 4221) | 3.4 (3.4 to 3.4) 100%; 6.8 (6.8 to 6.8) 100%; 10.1 (10.1 to 10.1) 100%; 13.5 (13.5 to 13.5) 100%; 16.8 (16.8 to 17.4) 100% | 1240 (1200 to 1399) | 397 (397 to 397) |
| b:Draven | 99.5% | 21.0 (20.5 to 21.2) | 4509 (4106 to 5155) | 3.3 (3.3 to 3.3) 100%; 6.6 (6.6 to 6.9) 100%; 10.3 (10.1 to 10.6) 100%; 13.6 (13.3 to 13.8) 100%; 16.9 (16.9 to 17.4) 100% | 480 (439 to 501) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Lillia | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Evelynn | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Kai'Sa | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ezreal | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Ahri | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Gragas | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Braum | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Kai'Sa | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Evelynn | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| b:Draven | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 2-8

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 18.0 (17.1 to 19.2)s.

Survivors: a Gragas+Evelynn+Neeko+Ahri+Kai'Sa 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 0.0% |  | 2078 (1838 to 2362) | 2.6 (2.3 to 2.8) 100%; 12.6 (12.0 to 14.1) 100% | 6502 (5315 to 7153) | 2615 (2329 to 2697) |
| a:Ekko | 100.0% | 6.1 (6.1 to 11.0) | 127 (106 to 331) | 5.9 (5.9 to 6.1) 58% | 1179 (1141 to 1998) | 109 (98 to 767) |
| a:Lillia | 100.0% | 2.5 (2.1 to 2.5) | 57 (48 to 67) |  | 438 (325 to 448) | 105 (105 to 105) |
| a:Evelynn | 0.0% |  | 2120 (1993 to 2268) | 3.3 (3.3 to 3.3) 100%; 6.1 (6.1 to 6.1) 100%; 9.0 (9.0 to 9.0) 100%; 12.2 (12.1 to 12.2) 100%; 16.0 (15.3 to 16.3) 99% | 739 (739 to 787) | 459 (459 to 459) |
| a:Neeko | 0.0% |  | 3189 (2839 to 3564) | 1.7 (1.7 to 1.7) 100%; 4.1 (4.1 to 4.1) 100%; 6.6 (6.6 to 6.6) 100%; 8.6 (8.6 to 8.6) 100%; 11.8 (11.8 to 11.9) 100%; 14.6 (13.3 to 14.6) 100%; 17.3 (16.0 to 17.7) 100% | 287 (287 to 287) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 1948 (1827 to 2394) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.5 (8.5 to 8.5) 100%; 10.0 (10.0 to 10.0) 100%; 13.3 (13.3 to 14.2) 100%; 16.5 (16.5 to 17.1) 89% | 314 (314 to 314) | 748 (689 to 902) |
| a:Ezreal | 100.0% | 10.6 (10.5 to 10.6) | 462 (443 to 479) | 4.7 (4.7 to 4.7) 100%; 9.2 (9.2 to 9.2) 100% | 197 (197 to 197) | 0 (0 to 0) |
| a:Kai'Sa | 0.0% |  | 5570 (5185 to 5783) | 1.9 (1.9 to 1.9) 100%; 3.9 (3.9 to 3.9) 100%; 5.2 (5.2 to 5.2) 100%; 7.2 (7.2 to 7.2) 100%; 8.4 (8.4 to 8.4) 100%; 9.4 (9.4 to 9.4) 100%; 10.8 (10.8 to 10.8) 100% | 0 (0 to 0) | 351 (351 to 351) |
| b:Garen | 100.0% | 9.4 (9.2 to 9.4) | 671 (625 to 707) | 3.2 (2.9 to 3.5) 100%; 7.2 (7.0 to 7.4) 100% | 3664 (3643 to 3724) | 1685 (1675 to 1691) |
| b:Garen | 100.0% | 13.3 (12.8 to 13.8) | 682 (611 to 746) | 4.3 (4.2 to 4.7) 100%; 10.5 (10.3 to 10.9) 100% | 4142 (4045 to 4247) | 1787 (1697 to 1859) |
| b:Taliyah | 100.0% | 17.7 (16.7 to 19.1) | 3530 (3175 to 3886) | 1.3 (1.3 to 1.3) 100%; 4.9 (4.9 to 4.9) 100%; 8.4 (8.4 to 8.4) 100%; 13.4 (13.4 to 13.4) 100%; 17.0 (17.0 to 17.0) 82% | 859 (811 to 913) | 0 (0 to 0) |
| b:Ezreal | 100.0% | 16.6 (15.0 to 18.3) | 907 (839 to 1252) | 4.7 (4.7 to 4.7) 100%; 10.7 (10.5 to 10.7) 100%; 16.6 (16.3 to 16.6) 52% | 243 (215 to 287) | 0 (0 to 0) |
| b:Taliyah | 100.0% | 17.8 (16.8 to 18.6) | 4028 (3734 to 4251) | 1.3 (1.3 to 1.3) 100%; 4.9 (4.9 to 4.9) 100%; 8.4 (8.4 to 8.4) 100%; 13.4 (13.4 to 13.4) 100%; 17.0 (17.0 to 17.0) 93% | 876 (832 to 966) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Lillia | a r1c6 100% | a r1c6 100% |  |
| a:Evelynn | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ezreal | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Garen | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Garen | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Taliyah | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Ezreal | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Taliyah | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 2-9

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 20.1 (19.9 to 20.8)s.

Survivors: a Gragas+Evelynn+Neeko+Ahri+Kai'Sa 58.7%; a Leona+Gragas+Evelynn+Neeko+Ahri+Kai'Sa 41.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Leona | 58.7% | 17.5 (17.2 to 17.7) | 418 (386 to 688) | 6.8 (6.8 to 6.8) 100%; 17.6 (16.2 to 17.7) 41% | 2269 (2057 to 2663) | 1015 (1015 to 1640) |
| a:Gragas | 0.0% |  | 1508 (1431 to 1607) | 3.6 (3.6 to 3.6) 100%; 12.5 (12.4 to 12.5) 100% | 7270 (7040 to 7499) | 2317 (2250 to 2438) |
| a:Ekko | 100.0% | 8.4 (7.9 to 9.1) | 152 (141 to 167) | 7.1 (7.0 to 7.2) 100% | 1913 (1847 to 2053) | 539 (507 to 588) |
| a:Lillia | 100.0% | 6.8 (6.8 to 6.8) | 160 (143 to 169) | 4.6 (4.2 to 4.6) 100% | 947 (906 to 1005) | 435 (435 to 435) |
| a:Evelynn | 0.0% |  | 1933 (1867 to 2251) | 5.6 (5.6 to 5.6) 100%; 8.6 (8.6 to 8.6) 100%; 11.4 (11.3 to 11.8) 100%; 14.3 (14.0 to 14.5) 100%; 17.3 (17.2 to 17.8) 100%; 20.6 (20.1 to 20.6) 36% | 509 (346 to 593) | 459 (459 to 459) |
| a:Neeko | 0.0% |  | 2418 (2202 to 2702) | 1.7 (1.7 to 1.7) 100%; 4.1 (4.1 to 4.1) 100%; 6.6 (6.6 to 6.6) 100%; 8.6 (8.6 to 8.6) 100%; 11.3 (11.3 to 11.3) 100%; 14.1 (14.1 to 14.1) 100%; 17.6 (16.7 to 17.6) 100% | 27 (0 to 53) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 2312 (2249 to 2377) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.5 (8.5 to 8.5) 100%; 10.0 (10.0 to 10.0) 100%; 13.3 (13.3 to 13.3) 100%; 16.0 (16.0 to 16.0) 100% | 150 (117 to 183) | 781 (755 to 835) |
| a:Kai'Sa | 0.0% |  | 4586 (4360 to 4724) | 1.9 (1.9 to 1.9) 100%; 3.9 (3.9 to 3.9) 100%; 5.2 (5.2 to 5.2) 100%; 7.2 (7.2 to 7.2) 100%; 8.4 (8.4 to 8.4) 100%; 9.4 (9.4 to 9.4) 100%; 10.8 (10.8 to 10.8) 100% | 31 (0 to 93) | 351 (351 to 351) |
| b:Ekko | 100.0% | 11.0 (10.8 to 11.1) | 586 (550 to 631) | 4.2 (3.8 to 4.3) 100%; 8.3 (7.7 to 8.8) 100% | 10561 (10323 to 10713) | 1927 (1851 to 1966) |
| b:Vi | 100.0% | 16.7 (16.7 to 16.8) | 3363 (3286 to 3461) | 5.2 (5.2 to 5.2) 100%; 13.9 (13.5 to 14.0) 100% | 5323 (5259 to 5462) | 3768 (3753 to 3783) |
| b:Mel | 100.0% | 19.0 (18.4 to 19.4) | 4151 (4090 to 4212) | 2.0 (2.0 to 2.0) 100%; 6.7 (6.7 to 6.7) 100%; 11.5 (11.5 to 11.5) 100%; 16.2 (16.2 to 16.2) 100% | 661 (622 to 707) | 0 (0 to 0) |
| b:Jinx | 100.0% | 20.1 (19.9 to 20.8) | 2872 (2738 to 3031) | 5.6 (5.6 to 5.6) 100%; 13.2 (13.2 to 13.4) 100%; 20.3 (20.3 to 20.5) 41% | 766 (706 to 833) | 515 (413 to 570) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Leona | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Lillia | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Evelynn | a r3c1 100% | a r1c2 100% | b r2c4 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Ekko | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Vi | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Mel | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Jinx | b r4c3 100% | b r4c3 100% | b r4c3 100% |

## 2-10

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 12.4 (11.6 to 13.3)s.

Survivors: a Lillia+Leona+Gragas+Akali (K/DA)+Evelynn+Neeko+Ahri+Kai'Sa 97.3%; a Lillia+Leona+Akali (K/DA)+Evelynn+Neeko+Ahri+Kai'Sa 2.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Lillia | 0.0% |  | 913 (852 to 987) | 10.4 (9.3 to 10.7) 100% | 439 (418 to 570) | 759 (731 to 778) |
| a:Leona | 0.0% |  | 604 (554 to 669) | 8.5 (8.1 to 9.2) 100% | 618 (362 to 1097) | 1477 (1477 to 1477) |
| a:Gragas | 2.7% | 13.8 (13.6 to 14.4) | 1011 (785 to 1094) | 3.5 (3.5 to 4.2) 100% | 2546 (2440 to 2761) | 1852 (1789 to 1920) |
| a:Akali (K/DA) | 0.0% |  | 3091 (2769 to 3329) | 2.9 (2.9 to 2.9) 100%; 7.4 (7.4 to 7.4) 100%; 10.2 (10.2 to 10.2) 100% | 429 (254 to 892) | 360 (360 to 360) |
| a:Evelynn | 0.0% |  | 2608 (2354 to 2977) | 1.7 (1.7 to 1.7) 100%; 3.4 (3.4 to 3.4) 100%; 5.3 (5.3 to 5.3) 100%; 6.5 (6.4 to 7.4) 100%; 8.9 (8.9 to 9.2) 100%; 10.6 (10.5 to 10.7) 100%; 11.6 (11.6 to 13.1) 53% | 284 (284 to 454) | 459 (459 to 459) |
| a:Neeko | 0.0% |  | 532 (515 to 564) | 4.2 (4.2 to 4.2) 100%; 9.2 (9.0 to 9.4) 100% | 0 (0 to 0) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 2938 (2685 to 3186) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.3 (10.3 to 10.3) 100% | 0 (0 to 0) | 831 (788 to 868) |
| a:Kai'Sa | 0.0% |  | 589 (554 to 732) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.6 (10.6 to 10.6) 100% | 0 (0 to 0) | 351 (351 to 351) |
| b:Rakan | 100.0% | 11.3 (11.2 to 12.1) | 2334 (2232 to 2542) | 6.4 (6.4 to 6.4) 100% | 4453 (4154 to 4653) | 1920 (1853 to 2002) |
| b:Xayah | 100.0% | 12.3 (11.2 to 13.3) | 2338 (2262 to 2459) | 5.2 (5.2 to 5.2) 100%; 12.3 (12.3 to 12.3) 49% | 521 (492 to 591) | 455 (431 to 558) |
| b:Rakan | 100.0% | 6.1 (5.3 to 6.4) | 149 (127 to 186) |  | 2662 (2550 to 2796) | 826 (826 to 826) |
| b:Rakan | 100.0% | 11.3 (11.2 to 12.3) | 691 (637 to 801) | 6.5 (6.5 to 6.5) 100%; 12.0 (12.0 to 12.0) 27% | 2604 (2257 to 2851) | 903 (871 to 920) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Lillia | a r1c2 100% | a r1c2 100% | a r1c2 100% |
| a:Leona | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (K/DA) | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| a:Evelynn | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Rakan | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Xayah | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Rakan | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| b:Rakan | b r1c2 100% | b r1c2 100% | b r1c2 100% |

## 3-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 14.6 (13.7 to 15.2)s.

Survivors: a Leona+Gragas+Akali (K/DA)+Evelynn+Neeko+Ahri+Kai'Sa 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Lillia | 100.0% | 7.7 (7.3 to 7.7) | 710 (699 to 732) | 4.1 (4.1 to 4.1) 100% | 1428 (1410 to 1455) | 589 (589 to 589) |
| a:Leona | 0.0% |  | 813 (757 to 865) | 6.2 (5.3 to 6.2) 100% | 1410 (1267 to 1696) | 1469 (1469 to 1470) |
| a:Gragas | 0.0% |  | 1260 (1213 to 1305) | 4.8 (4.8 to 4.8) 100%; 13.8 (13.0 to 14.0) 23% | 2327 (1810 to 2544) | 1465 (1417 to 1699) |
| a:Akali (K/DA) | 0.0% |  | 4135 (3875 to 4387) | 3.4 (3.4 to 3.4) 100%; 7.1 (7.1 to 7.1) 100%; 9.9 (9.9 to 9.9) 100%; 13.4 (13.4 to 14.7) 41% | 907 (582 to 1081) | 360 (360 to 360) |
| a:Evelynn | 0.0% |  | 3191 (2849 to 3279) | 1.7 (1.7 to 1.7) 100%; 3.4 (3.4 to 3.4) 100%; 5.2 (5.2 to 5.2) 100%; 6.4 (6.4 to 6.4) 100%; 8.4 (8.4 to 8.4) 100%; 10.0 (10.0 to 10.0) 100%; 11.7 (11.7 to 11.7) 100% | 1109 (891 to 1219) | 451 (451 to 452) |
| a:Neeko | 0.0% |  | 546 (524 to 686) | 4.2 (4.2 to 4.2) 100%; 9.0 (9.0 to 9.0) 100%; 14.2 (14.0 to 14.8) 76% | 0 (0 to 46) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 3243 (2726 to 3576) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.3 (10.3 to 10.4) 100%; 13.5 (13.5 to 14.4) 95% | 0 (0 to 61) | 953 (909 to 1032) |
| a:Kai'Sa | 0.0% |  | 778 (714 to 923) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.6 (10.6 to 10.6) 100%; 12.5 (12.5 to 12.5) 100%; 14.0 (13.8 to 14.0) 30% | 180 (180 to 272) | 351 (351 to 351) |
| b:Leona | 100.0% | 9.0 (8.9 to 9.0) | 1395 (1378 to 1427) | 2.0 (1.9 to 2.1) 100%; 7.1 (6.9 to 7.2) 100% | 5207 (5166 to 5251) | 2335 (2335 to 2335) |
| b:Thresh | 100.0% | 13.3 (11.8 to 13.5) | 1134 (831 to 1218) | 5.1 (5.1 to 5.2) 100%; 11.3 (11.2 to 11.5) 100% | 4500 (4166 to 4712) | 1013 (947 to 1013) |
| b:Ahri | 100.0% | 14.6 (10.9 to 15.2) | 3747 (2519 to 3880) | 1.4 (1.4 to 1.4) 100%; 3.0 (3.0 to 3.0) 100%; 4.7 (4.7 to 4.7) 100%; 6.3 (6.3 to 6.3) 100%; 7.9 (7.9 to 8.9) 100%; 10.3 (10.3 to 11.3) 94%; 12.7 (12.7 to 13.9) 67% | 676 (550 to 832) | 320 (140 to 361) |
| b:Vladimir | 100.0% | 13.5 (11.8 to 14.3) | 1978 (1851 to 2486) | 3.1 (3.1 to 3.1) 100%; 6.2 (6.2 to 6.2) 100%; 10.4 (10.4 to 10.4) 100%; 13.7 (13.7 to 13.7) 37% | 1105 (974 to 1302) | 237 (201 to 394) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Lillia | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Leona | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (K/DA) | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Evelynn | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Leona | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Thresh | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Ahri | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Vladimir | b r4c1 100% | b r3c1 100% | b r2c1 100% |

## 3-2

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 13.4 (12.7 to 14.5)s.

Survivors: a Lillia+Leona+Gragas+Akali (K/DA)+Rakan+Evelynn+Neeko+Ahri+Kai'Sa+Rakan 70.8%; a Leona+Gragas+Akali (K/DA)+Rakan+Evelynn+Neeko+Ahri+Kai'Sa+Rakan 29.0%; a Lillia+Leona+Gragas+Akali (K/DA)+Rakan+Evelynn+Neeko+Ahri+Kai'Sa 0.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Lillia | 29.0% | 10.8 (10.4 to 12.2) | 1608 (1542 to 1750) | 5.6 (5.6 to 5.8) 100%; 12.2 (12.0 to 13.4) 28% | 1647 (1491 to 1888) | 829 (814 to 1244) |
| a:Leona | 0.0% |  | 755 (672 to 839) | 5.0 (4.9 to 5.7) 100% | 1538 (1367 to 1779) | 1627 (1627 to 1627) |
| a:Gragas | 0.0% |  | 1332 (1299 to 1392) | 3.7 (3.4 to 3.7) 100%; 12.5 (12.5 to 12.5) 84% | 2382 (2227 to 2484) | 2048 (1925 to 2208) |
| a:Akali (K/DA) | 0.0% |  | 5668 (5397 to 5903) | 3.4 (3.4 to 3.4) 100%; 7.1 (7.1 to 7.1) 100%; 9.9 (9.9 to 9.9) 100% | 774 (724 to 1092) | 510 (510 to 510) |
| a:Rakan | 0.0% |  | 2553 (2497 to 2675) | 2.8 (2.8 to 2.8) 100%; 6.3 (6.3 to 6.3) 100%; 10.0 (10.0 to 10.0) 100%; 13.2 (13.2 to 14.0) 40% | 984 (918 to 1078) | 300 (300 to 300) |
| a:Evelynn | 0.0% |  | 1309 (1262 to 1638) | 3.3 (3.3 to 3.3) 100%; 7.6 (7.4 to 7.6) 100%; 10.0 (9.9 to 10.1) 100% | 489 (489 to 923) | 459 (459 to 459) |
| a:Neeko | 0.0% |  | 624 (585 to 660) | 4.2 (4.2 to 4.2) 100%; 9.0 (9.0 to 9.0) 100% | 89 (89 to 89) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 3148 (2932 to 3362) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.3 (10.3 to 10.3) 100% | 224 (224 to 224) | 1077 (1037 to 1118) |
| a:Kai'Sa | 0.0% |  | 954 (843 to 1033) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.6 (10.6 to 10.6) 100%; 12.8 (12.5 to 13.0) 87% | 208 (184 to 208) | 351 (351 to 351) |
| b:Tibbers | 100.0% | 6.6 (6.5 to 6.7) | 2008 (1937 to 2066) | 4.2 (4.2 to 4.4) 100% | 4195 (4173 to 4244) | 845 (845 to 845) |
| b:Gwen | 100.0% | 13.1 (12.7 to 13.4) | 5067 (4905 to 5399) | 9.3 (9.3 to 9.3) 100%; 10.9 (10.9 to 10.9) 100% | 2131 (2095 to 2174) | 0 (0 to 0) |
| b:Jax | 100.0% | 11.4 (11.2 to 12.0) | 995 (980 to 1029) | 3.4 (3.4 to 3.4) 100%; 6.3 (6.3 to 6.3) 100%; 7.2 (7.2 to 7.2) 100%; 9.9 (9.9 to 9.9) 100% | 4352 (4284 to 4412) | 121 (121 to 121) |
| b:Kai'Sa | 100.0% | 11.8 (11.2 to 12.5) | 1856 (1786 to 2089) | 3.1 (3.1 to 3.1) 100%; 5.2 (5.2 to 5.2) 100%; 6.9 (6.9 to 6.9) 100%; 8.9 (8.9 to 8.9) 100%; 9.8 (9.8 to 9.8) 100%; 10.6 (10.6 to 10.6) 100%; 11.7 (11.7 to 11.7) 95% | 790 (764 to 823) | 0 (0 to 0) |
| b:Zeri | 100.0% | 10.9 (10.9 to 10.9) | 637 (579 to 723) | 7.4 (7.4 to 7.4) 100%; 8.9 (8.9 to 8.9) 100% | 751 (695 to 802) | 0 (0 to 0) |
| b:Kayle | 100.0% | 13.4 (12.5 to 14.5) | 2378 (2224 to 2586) | 4.4 (4.4 to 4.4) 100%; 11.5 (11.5 to 11.5) 100% | 643 (625 to 665) | 0 (0 to 0) |
| a:Rakan | 0.2% | 13.3 (13.3 to 13.3) | 326 (247 to 375) | 2.8 (2.8 to 2.8) 100%; 6.3 (6.3 to 6.3) 100%; 10.8 (10.8 to 10.8) 100% | 766 (699 to 830) | 300 (300 to 300) |
| a:Rakan | 100.0% | 9.4 (9.4 to 9.4) | 332 (287 to 360) | 2.8 (2.8 to 2.8) 100%; 6.3 (6.3 to 6.3) 100% | 1431 (1424 to 1438) | 300 (300 to 300) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Lillia | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| a:Leona | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (K/DA) | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Rakan | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Evelynn | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Tibbers | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Gwen | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Kai'Sa | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Zeri | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Kayle | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| a:Rakan | a r2c2 100% | a r2c2 100% | a r2c2 100% |
| a:Rakan | a r2c4 100% | a r2c4 100% | a r2c4 100% |

## 3-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 15.4 (14.1 to 16.4)s.

Survivors: a Gragas+Evelynn+Lillia+Leona+Akali (K/DA)+Neeko+Ahri+Rakan+Kai'Sa+Rakan+Rakan 92.2%; a Gragas+Evelynn+Lillia+Leona+Neeko+Ahri+Rakan+Kai'Sa+Rakan+Rakan 4.0%; a Gragas+Evelynn+Lillia+Leona+Akali (K/DA)+Neeko+Ahri+Rakan+Kai'Sa+Rakan 3.3%; a Gragas+Evelynn+Leona+Akali (K/DA)+Neeko+Ahri+Rakan+Kai'Sa+Rakan+Rakan 0.2%; a Gragas+Evelynn+Lillia+Leona+Neeko+Ahri+Rakan+Kai'Sa+Rakan 0.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 0.0% |  | 1121 (1052 to 1275) | 3.4 (3.4 to 3.5) 100% | 1995 (1854 to 2636) | 1886 (1866 to 1935) |
| a:Evelynn | 0.0% |  | 1014 (698 to 1104) | 3.3 (3.3 to 3.3) 100%; 8.3 (7.4 to 8.3) 100%; 12.2 (9.9 to 16.4) 62% | 139 (139 to 408) | 459 (459 to 459) |
| a:Lillia | 0.3% | 15.9 (15.9 to 15.9) | 228 (106 to 327) | 10.7 (10.6 to 13.4) 96% | 858 (812 to 1312) | 778 (778 to 778) |
| a:Leona | 0.0% |  | 493 (432 to 584) | 8.1 (8.1 to 8.1) 100% | 306 (257 to 830) | 1477 (1477 to 1477) |
| a:Akali (K/DA) | 4.3% | 14.9 (14.0 to 16.1) | 1412 (1111 to 1589) | 4.8 (4.8 to 4.9) 100%; 8.6 (8.1 to 10.3) 100% | 419 (209 to 1232) | 360 (360 to 360) |
| a:Neeko | 0.0% |  | 415 (316 to 568) | 4.2 (4.2 to 4.2) 100%; 10.2 (9.0 to 10.3) 100% | 0 (0 to 73) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 1995 (1449 to 2682) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 12.6 (11.3 to 13.9) 100%; 15.2 (14.6 to 15.8) 30% | 43 (43 to 133) | 709 (626 to 804) |
| a:Rakan | 0.0% |  | 1321 (1230 to 1741) | 5.7 (5.7 to 5.8) 100%; 8.3 (8.3 to 8.4) 100%; 15.0 (14.3 to 15.8) 52% | 332 (256 to 497) | 0 (0 to 0) |
| a:Kai'Sa | 0.0% |  | 554 (488 to 780) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.9 (9.5 to 10.8) 100%; 12.0 (10.7 to 12.6) 91%; 15.0 (12.6 to 15.7) 25% | 0 (0 to 75) | 351 (351 to 351) |
| b:K'Sante | 100.0% | 9.0 (8.9 to 9.1) | 1446 (1420 to 1738) | 3.5 (3.5 to 3.6) 100% | 9957 (9644 to 10035) | 1192 (1192 to 1192) |
| b:Alune | 100.0% | 15.4 (14.1 to 16.4) | 2022 (1974 to 2876) | 3.3 (3.3 to 3.3) 100%; 9.5 (9.5 to 9.5) 100%; 15.1 (15.1 to 15.2) 53% | 919 (802 to 1124) | 331 (290 to 605) |
| b:Aphelios | 100.0% | 12.3 (11.9 to 14.6) | 1248 (1102 to 3982) | 11.3 (11.2 to 11.3) 100% | 948 (842 to 1310) | 337 (267 to 973) |
| a:Rakan | 1.5% | 12.6 (12.5 to 12.6) | 552 (283 to 750) | 3.2 (3.2 to 3.2) 100%; 6.3 (6.3 to 6.3) 100%; 10.8 (10.3 to 12.1) 100% | 129 (0 to 669) | 0 (0 to 0) |
| a:Rakan | 2.0% | 16.1 (15.9 to 16.1) | 391 (371 to 739) | 4.0 (4.0 to 4.0) 100%; 6.6 (6.6 to 6.6) 100%; 11.9 (11.5 to 15.5) 95% | 244 (181 to 655) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Evelynn | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| a:Lillia | a r2c2 100% | a r1c3 100% | b r1c5 100% |
| a:Leona | a r2c4 100% | a r1c5 100% | a r1c5 100% |
| a:Akali (K/DA) | a r3c6 100% | a r1c6 100% | b r1c3 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Rakan | a r3c3 100% | a r2c2 100% | a r1c3 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:K'Sante | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Alune | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Aphelios | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| a:Rakan | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Rakan | a r3c5 100% | a r2c5 100% | a r2c5 100% |

## 3-4

Win odds: a 77.7%, b 22.3%, draw 0.0%. Length 21.6 (21.0 to 25.6)s.

Survivors: a Neeko+Ahri+Kai'Sa 27.5%; a Vladimir+Neeko+Ahri+Kai'Sa 25.0%; b Jhin+Jhin 14.3%; a Neeko+Ahri 9.2%; a Evelynn+Neeko+Ahri+Kai'Sa 5.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Gragas | 100.0% | 5.2 (5.2 to 5.2) | 2007 (1927 to 2053) | 2.1 (1.9 to 2.1) 100% | 3334 (3309 to 3450) | 828 (826 to 854) |
| a:Evelynn | 91.8% | 19.2 (18.0 to 20.6) | 3365 (3221 to 3761) | 3.3 (3.3 to 3.3) 100%; 7.1 (7.1 to 7.1) 100%; 9.7 (9.7 to 10.0) 100%; 12.7 (12.4 to 13.0) 100%; 15.9 (15.4 to 16.0) 100% | 717 (542 to 789) | 438 (438 to 448) |
| a:Lillia | 100.0% | 13.1 (12.3 to 14.6) | 488 (436 to 629) | 9.2 (8.3 to 10.0) 100% | 1218 (1152 to 1287) | 474 (403 to 510) |
| a:Vladimir | 70.0% | 20.2 (18.4 to 21.2) | 8404 (8037 to 9023) | 2.3 (2.3 to 2.3) 100%; 4.9 (4.9 to 4.9) 100%; 7.5 (7.5 to 7.5) 100%; 10.1 (10.1 to 10.1) 100%; 12.7 (12.7 to 12.7) 100%; 14.8 (14.8 to 14.8) 100%; 17.8 (17.4 to 19.3) 96% | 2152 (522 to 2312) | 497 (397 to 542) |
| a:Akali (K/DA) | 100.0% | 11.2 (11.1 to 11.2) | 5021 (4526 to 5353) | 3.8 (3.8 to 3.8) 100%; 7.6 (7.6 to 7.6) 100%; 10.4 (10.4 to 10.4) 100% | 2775 (2605 to 2900) | 620 (619 to 631) |
| a:Neeko | 26.3% | 20.8 (19.5 to 25.6) | 967 (804 to 1150) | 4.2 (4.2 to 4.2) 100%; 9.0 (9.0 to 9.0) 100%; 14.0 (14.0 to 14.0) 100%; 20.6 (20.5 to 20.8) 85% | 22 (0 to 247) | 270 (270 to 270) |
| a:Ahri | 24.2% | 23.7 (20.7 to 25.4) | 5336 (4563 to 6209) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.3 (10.3 to 10.5) 100%; 13.5 (13.5 to 13.5) 100%; 17.2 (17.2 to 18.3) 100% | 53 (26 to 677) | 1163 (1030 to 1309) |
| a:Leona | 100.0% | 17.1 (15.9 to 18.2) | 1140 (971 to 1228) | 7.8 (7.8 to 7.8) 100%; 14.9 (14.8 to 15.0) 99% | 4173 (4018 to 4260) | 2245 (2238 to 2246) |
| a:Kai'Sa | 38.7% | 21.9 (20.7 to 24.3) | 1891 (1694 to 2381) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.6 (10.6 to 10.6) 100%; 12.5 (12.5 to 12.5) 100%; 13.8 (13.8 to 13.8) 100% | 379 (0 to 454) | 351 (345 to 351) |
| b:Thresh | 100.0% | 11.0 (8.9 to 11.2) | 384 (328 to 522) | 4.6 (3.5 to 4.9) 100% | 3171 (2924 to 3343) | 475 (318 to 475) |
| b:Thresh | 100.0% | 10.3 (9.5 to 13.4) | 383 (320 to 441) | 3.5 (3.4 to 4.8) 100%; 11.7 (11.4 to 12.4) 47% | 2989 (2892 to 3437) | 475 (475 to 636) |
| b:Thresh | 100.0% | 17.3 (15.8 to 17.8) | 672 (602 to 740) | 5.3 (5.3 to 5.6) 100%; 13.6 (13.6 to 13.7) 100% | 3542 (3429 to 3744) | 636 (636 to 793) |
| b:Thresh | 100.0% | 14.3 (14.2 to 15.1) | 300 (264 to 525) | 3.8 (3.8 to 5.7) 100%; 13.6 (13.6 to 13.7) 100% | 3264 (3187 to 3685) | 636 (636 to 636) |
| b:Jhin | 95.0% | 18.4 (13.4 to 21.2) | 3650 (2179 to 4816) |  | 698 (593 to 915) | 0 (0 to 0) |
| b:Jhin | 98.8% | 15.9 (14.6 to 21.2) | 2986 (2380 to 4674) |  | 709 (686 to 953) | 0 (0 to 0) |
| b:Jhin | 80.5% | 21.2 (18.7 to 25.3) | 4539 (3508 to 6265) |  | 779 (515 to 987) | 0 (0 to 0) |
| b:Jhin | 78.2% | 21.5 (21.0 to 25.3) | 4335 (3529 to 5234) |  | 772 (556 to 910) | 0 (0 to 0) |
| b:Twisted Fate | 99.3% | 16.0 (15.1 to 20.2) | 2136 (1979 to 2686) | 4.4 (4.4 to 4.4) 100%; 11.8 (11.8 to 11.8) 100%; 17.6 (17.5 to 17.6) 43% | 624 (570 to 718) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Gragas | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Evelynn | b r2c6 100% | b r2c6 100% | b r2c6 100% |
| a:Lillia | a r2c1 100% | a r1c1 100% | a r1c1 100% |
| a:Vladimir | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Akali (K/DA) | a r2c6 100% | a r1c7 100% | a r1c7 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Leona | a r3c5 100% | a r2c4 100% | a r2c4 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Thresh | b r1c7 100% | b r1c7 100% | b r1c7 100% |
| b:Thresh | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Thresh | b r1c3 100% | a r1c5 100% | a r1c5 100% |
| b:Thresh | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| b:Jhin | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Jhin | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Jhin | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Jhin | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Twisted Fate | b r4c4 100% | b r4c4 100% | b r4c4 100% |

## 3-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 8.8 (8.7 to 8.9)s.

Survivors: a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Leona | 0.0% |  | 932 (909 to 976) | 4.0 (4.0 to 4.3) 100% | 2657 (2540 to 2769) | 2156 (2151 to 2159) |
| a:Evelynn | 0.0% |  | 436 (419 to 477) | 3.3 (3.3 to 3.3) 100% | 0 (0 to 241) | 459 (459 to 459) |
| a:Lillia | 0.0% |  | 144 (96 to 195) |  | 151 (0 to 188) | 378 (378 to 378) |
| a:Vladimir | 0.0% |  | 808 (761 to 880) | 2.7 (2.7 to 2.7) 100%; 6.4 (6.4 to 6.4) 100% | 306 (273 to 354) | 82 (73 to 100) |
| a:Akali (K/DA) | 0.0% |  | 1228 (1079 to 1408) | 4.2 (4.2 to 4.2) 100% | 148 (0 to 148) | 648 (648 to 648) |
| a:Neeko | 0.0% |  | 318 (284 to 342) | 4.4 (4.4 to 4.4) 100% | 0 (0 to 0) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 1647 (1339 to 1795) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.4 (6.4 to 6.4) 100%; 8.1 (8.1 to 8.1) 100% | 0 (0 to 69) | 610 (553 to 637) |
| a:Gragas | 0.0% |  | 110 (71 to 146) |  | 203 (182 to 236) | 513 (513 to 513) |
| a:Kai'Sa | 0.0% |  | 506 (417 to 542) | 2.3 (2.3 to 2.3) 100%; 5.8 (5.8 to 5.8) 100%; 8.1 (8.1 to 8.1) 100% | 0 (0 to 0) | 351 (351 to 351) |
| b:Akali (K/DA) | 100.0% | 6.8 (6.7 to 7.0) | 853 (788 to 918) | 5.9 (5.9 to 5.9) 100% | 2344 (2279 to 2400) | 779 (764 to 798) |
| b:Akali (True Damage) | 100.0% | 8.8 (8.7 to 8.9) | 2126 (2039 to 2178) | 4.9 (4.9 to 4.9) 100% | 2202 (2150 to 2257) | 953 (918 to 1014) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Leona | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Evelynn | b r3c5 100% | b r3c5 100% | b r3c5 100% |
| a:Lillia | a r2c1 100% | a r1c2 100% | b r2c5 100% |
| a:Vladimir | a r2c4 100% | a r1c4 100% | a r1c4 100% |
| a:Akali (K/DA) | a r2c6 100% | b r1c3 100% | b r1c3 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r3c2 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Gragas | a r3c5 100% | a r2c4 100% | b r1c5 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Akali (K/DA) | b r2c5 100% | b r2c4 100% | b r2c4 100% |
| b:Akali (True Damage) | b r2c3 100% | b r2c3 100% | b r2c3 100% |

## 3-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 15.6 (14.5 to 16.8)s.

Survivors: a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 99.2%; a Leona+Evelynn+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 0.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Leona | 0.0% |  | 3031 (2900 to 3159) | 2.9 (2.7 to 2.9) 100%; 9.8 (9.4 to 10.3) 100% | 7250 (6908 to 8351) | 3246 (3195 to 3297) |
| a:Evelynn | 0.0% |  | 2192 (2153 to 2247) | 3.3 (3.3 to 3.3) 100%; 7.5 (7.5 to 7.5) 100%; 10.4 (10.3 to 10.5) 100%; 13.3 (13.1 to 14.1) 100% | 1251 (1201 to 1326) | 459 (459 to 459) |
| a:Lillia | 0.8% | 16.5 (16.5 to 16.8) | 767 (704 to 917) | 7.3 (7.3 to 7.3) 100%; 14.2 (14.1 to 15.1) 24% | 1376 (1269 to 2049) | 777 (762 to 1178) |
| a:Vladimir | 0.0% |  | 4920 (4653 to 5091) | 2.3 (2.3 to 2.3) 100%; 4.9 (4.9 to 4.9) 100%; 7.5 (7.5 to 7.5) 100%; 10.1 (10.1 to 10.2) 100%; 12.7 (12.7 to 13.2) 100%; 16.1 (15.3 to 16.6) 46% | 1070 (973 to 1092) | 742 (671 to 809) |
| a:Akali (K/DA) | 0.0% |  | 7349 (6979 to 7913) | 3.8 (3.8 to 3.8) 100%; 7.6 (7.6 to 7.7) 100%; 10.4 (10.4 to 10.5) 100%; 15.2 (14.3 to 16.1) 70% | 743 (696 to 1547) | 648 (648 to 648) |
| a:Neeko | 0.0% |  | 806 (729 to 906) | 4.2 (4.2 to 4.2) 100%; 9.0 (9.0 to 9.0) 100%; 14.0 (14.0 to 14.3) 100% | 103 (73 to 103) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 4762 (4488 to 5045) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.4 (10.3 to 10.5) 100%; 13.5 (13.5 to 13.5) 100% | 127 (91 to 127) | 1179 (1126 to 1239) |
| a:Gragas | 0.0% |  | 665 (615 to 716) | 8.7 (8.1 to 8.8) 100%; 9.4 (9.4 to 9.4) 56% | 1060 (998 to 1138) | 984 (960 to 984) |
| a:Kai'Sa | 0.0% |  | 1099 (1016 to 1277) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.6 (10.6 to 10.6) 100%; 12.5 (12.5 to 12.6) 100%; 13.8 (13.8 to 13.9) 100% | 0 (0 to 0) | 351 (351 to 351) |
| b:Olaf | 100.0% | 11.4 (11.3 to 11.5) | 535 (501 to 613) |  | 4076 (4009 to 4367) | 4310 (4310 to 4310) |
| b:Mordekaiser | 100.0% | 11.6 (11.5 to 12.6) | 3864 (3640 to 4576) | 8.1 (8.1 to 8.1) 100% | 2401 (2248 to 2534) | 1163 (1101 to 1245) |
| b:Yorick | 100.0% | 14.6 (14.4 to 14.9) | 1890 (1758 to 2010) | 3.2 (3.2 to 3.2) 100%; 11.6 (11.5 to 11.7) 100% | 5550 (5258 to 5798) | 1719 (1719 to 1888) |
| b:Gnar | 100.0% | 6.5 (6.5 to 7.3) | 246 (230 to 284) | 4.4 (4.4 to 4.4) 100% | 156 (143 to 170) | 0 (0 to 0) |
| b:Viego | 100.0% | 8.2 (8.2 to 9.6) | 725 (676 to 787) | 6.0 (6.0 to 6.0) 100% | 595 (551 to 625) | 0 (0 to 0) |
| b:Karthus | 100.0% | 13.4 (11.5 to 13.9) | 594 (560 to 635) | 6.9 (6.9 to 6.9) 100% | 266 (216 to 315) | 0 (0 to 0) |
| b:Kayle | 100.0% | 13.6 (12.9 to 16.8) | 3396 (3300 to 4236) | 5.3 (5.3 to 5.3) 100%; 13.0 (13.0 to 13.0) 80% | 656 (580 to 742) | 442 (403 to 691) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Leona | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Evelynn | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| a:Lillia | a r2c2 100% | a r1c3 100% | a r1c3 100% |
| a:Vladimir | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Akali (K/DA) | a r2c6 100% | a r1c6 100% | a r1c6 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Gragas | a r3c5 100% | a r2c4 100% | a r1c5 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Olaf | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Mordekaiser | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Yorick | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Gnar | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Viego | b r4c5 100% | b r3c5 100% | b r1c6 100% |
| b:Karthus | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Kayle | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 3-7

Win odds: a 98.7%, b 1.3%, draw 0.0%. Length 13.0 (12.5 to 17.0)s.

Survivors: a Leona+Evelynn+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 10.2%; a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 8.8%; a Leona+Evelynn+Vladimir+Akali (K/DA)+Ahri+Gragas+Kai'Sa 6.3%; a Leona+Evelynn+Vladimir+Ahri 6.0%; a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Ahri+Gragas+Kai'Sa 6.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Leona | 1.3% | 24.3 (20.4 to 29.8) | 2772 (2570 to 3233) | 1.8 (1.8 to 1.8) 100%; 8.2 (7.0 to 11.1) 100%; 12.5 (11.8 to 17.7) 30% | 7511 (5217 to 8785) | 3397 (3257 to 4406) |
| a:Evelynn | 6.8% | 15.5 (12.8 to 17.4) | 1320 (997 to 1858) | 4.4 (4.2 to 4.4) 100%; 8.1 (8.1 to 8.2) 100%; 11.5 (11.4 to 13.9) 59% | 3153 (2175 to 4425) | 459 (459 to 459) |
| a:Lillia | 59.8% | 10.8 (7.1 to 14.0) | 426 (247 to 660) | 5.7 (4.2 to 9.5) 99% | 1632 (1072 to 1851) | 778 (589 to 1178) |
| a:Vladimir | 7.3% | 13.4 (10.9 to 15.3) | 2453 (1864 to 4196) | 2.3 (2.3 to 2.3) 100%; 4.9 (4.9 to 5.2) 100%; 8.5 (8.1 to 9.7) 100%; 11.0 (10.7 to 12.6) 93%; 13.7 (12.9 to 15.6) 23% | 1710 (995 to 3325) | 657 (498 to 1046) |
| a:Akali (K/DA) | 41.8% | 9.4 (7.1 to 12.4) | 4433 (2334 to 6071) | 4.7 (4.7 to 4.7) 100%; 8.1 (8.1 to 8.1) 88%; 11.5 (11.5 to 11.5) 60% | 2442 (1517 to 2899) | 648 (324 to 648) |
| a:Neeko | 50.5% | 10.8 (6.2 to 13.8) | 611 (343 to 710) | 4.2 (4.2 to 4.2) 100%; 9.7 (9.1 to 10.5) 82% | 455 (172 to 556) | 270 (135 to 270) |
| a:Ahri | 10.5% | 14.2 (11.4 to 17.4) | 2495 (1827 to 3692) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 7.0) 100%; 8.3 (8.1 to 9.1) 100%; 10.5 (10.3 to 11.5) 100%; 13.5 (13.5 to 13.8) 42% | 726 (302 to 1309) | 1105 (896 to 1558) |
| a:Gragas | 43.5% | 11.0 (7.9 to 13.4) | 453 (203 to 710) | 6.2 (4.2 to 10.0) 100% | 1481 (871 to 1751) | 984 (586 to 984) |
| a:Kai'Sa | 44.5% | 12.2 (10.2 to 14.6) | 998 (779 to 1302) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.4) 100%; 8.0 (7.8 to 8.2) 99%; 9.4 (9.3 to 10.0) 99%; 10.8 (10.6 to 11.3) 90%; 12.7 (12.5 to 13.4) 38% | 747 (375 to 862) | 351 (351 to 351) |
| b:Nunu & Willump | 100.0% | 5.1 (4.9 to 7.7) | 1157 (677 to 1562) | 3.0 (3.0 to 3.0) 100%; 5.7 (5.7 to 5.7) 21% | 1739 (1626 to 1944) | 0 (0 to 0) |
| b:Nunu & Willump | 100.0% | 6.7 (5.7 to 7.2) | 1777 (1389 to 2360) | 3.0 (3.0 to 3.0) 100%; 5.7 (5.7 to 5.7) 97% | 1506 (1432 to 1708) | 0 (0 to 0) |
| b:Miss Fortune | 99.7% | 11.4 (10.7 to 14.5) | 2628 (2312 to 3444) | 2.9 (2.9 to 2.9) 100%; 5.5 (5.5 to 5.8) 100%; 8.9 (8.9 to 9.5) 100%; 11.6 (11.6 to 11.9) 32% | 1104 (912 to 1664) | 0 (0 to 0) |
| b:Miss Fortune | 99.7% | 11.2 (9.4 to 14.3) | 2449 (2144 to 3394) | 2.9 (2.9 to 2.9) 100%; 5.5 (5.5 to 5.5) 100%; 8.9 (8.9 to 8.9) 100%; 11.6 (11.6 to 11.7) 25% | 1236 (906 to 1620) | 0 (0 to 0) |
| b:Miss Fortune | 100.0% | 9.2 (8.7 to 11.4) | 2329 (1721 to 2699) | 2.9 (2.9 to 2.9) 100%; 5.5 (5.5 to 5.7) 100%; 8.9 (8.9 to 8.9) 63% | 1121 (983 to 1423) | 0 (0 to 0) |
| b:Miss Fortune | 99.8% | 11.6 (9.3 to 14.3) | 2846 (2396 to 3585) | 2.9 (2.9 to 2.9) 100%; 5.5 (5.5 to 5.8) 100%; 8.9 (8.9 to 9.5) 99%; 11.6 (11.6 to 12.2) 53% | 940 (818 to 1323) | 0 (0 to 0) |
| b:Miss Fortune | 99.3% | 12.8 (12.1 to 16.1) | 3143 (2702 to 3897) | 2.9 (2.9 to 2.9) 100%; 5.5 (5.5 to 5.6) 100%; 8.9 (8.9 to 8.9) 100%; 11.6 (11.6 to 11.6) 99%; 14.2 (14.2 to 14.5) 30% | 991 (808 to 1439) | 0 (0 to 0) |
| b:Miss Fortune | 99.3% | 12.3 (10.6 to 15.1) | 3018 (2498 to 3836) | 2.9 (2.9 to 2.9) 100%; 5.5 (5.5 to 5.8) 100%; 8.9 (8.9 to 9.6) 100%; 11.6 (11.6 to 12.2) 71% | 926 (724 to 1434) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Leona | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Evelynn | b r2c4 100% | b r2c4 100% | b r1c5 100% |
| a:Lillia | a r2c2 100% | a r1c3 100% | a r1c3 100% |
| a:Vladimir | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Akali (K/DA) | a r2c6 100% | a r1c6 100% | b r1c4 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Gragas | a r3c5 100% | a r2c4 100% | a r1c5 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Nunu & Willump | b r1c5 100% | b r1c5 100% | a r2c4 100% |
| b:Nunu & Willump | b r1c3 100% | b r1c3 100% | a r1c4 100% |
| b:Miss Fortune | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Miss Fortune | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Miss Fortune | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Miss Fortune | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Miss Fortune | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Miss Fortune | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 3-8

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 32.2 (31.6 to 34.0)s.

Survivors: a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 66.0%; a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas 34.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Leona | 0.0% |  | 12519 (12285 to 12720) | 2.7 (2.7 to 2.9) 100%; 7.3 (7.3 to 7.4) 100%; 12.4 (12.1 to 12.8) 100%; 27.7 (26.5 to 29.0) 100% | 8196 (7833 to 8568) | 5856 (5760 to 5949) |
| a:Evelynn | 0.0% |  | 4805 (4665 to 5483) | 3.3 (3.3 to 3.3) 100%; 7.1 (7.1 to 7.1) 100%; 9.7 (9.7 to 10.0) 100%; 12.3 (12.3 to 12.7) 100%; 15.2 (15.2 to 15.6) 100%; 19.6 (19.6 to 20.1) 100%; 22.9 (22.9 to 23.4) 100% | 0 (0 to 0) | 459 (459 to 459) |
| a:Lillia | 0.0% |  | 1316 (1216 to 1431) | 9.3 (8.6 to 9.3) 100% | 317 (294 to 364) | 525 (494 to 555) |
| a:Vladimir | 0.0% |  | 9651 (8776 to 10671) | 2.3 (2.3 to 2.3) 100%; 4.9 (4.9 to 4.9) 100%; 7.6 (7.6 to 7.6) 100%; 10.6 (10.6 to 10.6) 100%; 12.9 (12.9 to 12.9) 100%; 15.5 (15.5 to 15.5) 100%; 18.1 (18.1 to 18.1) 100% | 1955 (1806 to 2085) | 1609 (1502 to 1684) |
| a:Akali (K/DA) | 0.0% |  | 29553 (28093 to 31434) | 3.8 (3.8 to 3.8) 100%; 8.1 (8.1 to 8.3) 100%; 11.6 (11.1 to 11.6) 100%; 14.8 (14.3 to 14.9) 100%; 18.9 (18.4 to 18.9) 100%; 22.9 (22.4 to 23.0) 100%; 26.2 (25.7 to 26.2) 100% | 709 (660 to 750) | 648 (648 to 648) |
| a:Neeko | 0.0% |  | 2498 (2374 to 2658) | 4.2 (4.2 to 4.2) 100%; 9.0 (9.0 to 9.2) 100%; 14.0 (14.0 to 14.2) 100%; 19.5 (19.5 to 19.8) 100%; 23.8 (23.8 to 24.0) 100%; 29.4 (29.4 to 29.7) 100%; 33.5 (33.5 to 33.5) 24% | 219 (0 to 385) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 16102 (15472 to 16812) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.2 (10.2 to 10.2) 100%; 13.5 (13.5 to 13.5) 100%; 17.2 (17.2 to 17.2) 100% | 51 (0 to 61) | 3452 (3323 to 3584) |
| a:Gragas | 0.0% |  | 2036 (1882 to 2178) | 6.8 (6.8 to 7.1) 100%; 25.0 (19.7 to 26.9) 100% | 1150 (1079 to 1214) | 1453 (1368 to 1455) |
| a:Kai'Sa | 34.0% | 12.4 (12.1 to 13.5) | 4143 (1135 to 4495) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.6 (10.6 to 10.6) 100%; 12.5 (12.5 to 12.5) 69%; 13.8 (13.8 to 13.8) 66% | 504 (424 to 972) | 351 (351 to 351) |
| b:Olaf | 100.0% | 9.6 (9.3 to 9.7) | 412 (381 to 473) |  | 1680 (1598 to 1757) | 3220 (3220 to 3220) |
| b:Pyke | 100.0% | 11.2 (11.1 to 12.2) | 3086 (2842 to 3318) | 3.2 (3.2 to 3.2) 100%; 6.2 (6.2 to 6.2) 100%; 9.4 (9.4 to 9.4) 100% | 905 (833 to 1340) | 361 (338 to 407) |
| b:Locke | 100.0% | 13.1 (12.2 to 13.6) | 2901 (2614 to 3170) | 3.4 (3.4 to 3.4) 100%; 6.7 (6.7 to 6.7) 100%; 10.5 (10.5 to 10.5) 100% | 1611 (1490 to 1878) | 491 (452 to 527) |
| b:Swain | 100.0% | 13.1 (12.6 to 13.6) | 711 (639 to 770) | 3.2 (3.2 to 3.8) 100%; 13.0 (12.5 to 13.6) 35% | 1568 (1518 to 1772) | 0 (0 to 234) |
| b:Vayne | 100.0% | 13.6 (12.2 to 13.6) | 3196 (2978 to 3364) | 5.3 (5.3 to 5.3) 100%; 10.1 (10.1 to 10.1) 100%; 13.0 (13.0 to 13.0) 78% | 627 (534 to 711) | 189 (147 to 234) |
| b:Varus | 100.0% | 13.1 (12.4 to 13.6) | 1072 (1007 to 1109) | 5.8 (5.8 to 5.8) 100% | 307 (278 to 452) | 0 (0 to 0) |
| b:Camille | 100.0% | 12.6 (12.2 to 13.6) | 1305 (1241 to 1399) | 6.5 (6.5 to 6.5) 100%; 11.8 (11.8 to 11.8) 100% | 759 (703 to 862) | 0 (0 to 0) |
| b:Infernal Idol | 100.0% | 32.2 (31.6 to 34.0) | 1575 (1495 to 1720) |  | 11733 (10764 to 12791) | 1491 (1438 to 1531) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Leona | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Evelynn | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| a:Lillia | a r2c1 100% | a r1c2 100% | a r1c2 100% |
| a:Vladimir | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Akali (K/DA) | a r2c6 100% | a r1c6 100% | a r1c6 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Gragas | a r3c5 100% | a r2c4 100% | a r1c5 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Olaf | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| b:Pyke | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Locke | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Swain | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Vayne | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Varus | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Camille | b r3c1 100% | b r2c1 100% | a r1c7 100% |
| b:Infernal Idol | b r1c4 100% | b r1c4 100% | b r1c4 100% |

## 3-9

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 12.7 (12.6 to 14.3)s.

Survivors: a Leona+Evelynn+Lillia+Vladimir+Akali (K/DA)+Neeko+Ahri+Gragas+Kai'Sa 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Leona | 0.0% |  | 2963 (2868 to 3295) | 3.4 (3.2 to 3.4) 100%; 10.6 (10.3 to 10.6) 100% | 4612 (4529 to 5160) | 3119 (3115 to 3143) |
| a:Evelynn | 0.0% |  | 2006 (1965 to 2068) | 3.3 (3.3 to 3.3) 100%; 7.1 (7.1 to 7.1) 100%; 9.7 (9.7 to 9.7) 100% | 860 (668 to 860) | 459 (459 to 459) |
| a:Lillia | 0.0% |  | 666 (632 to 708) | 6.9 (6.3 to 7.0) 100% | 652 (629 to 843) | 718 (697 to 752) |
| a:Vladimir | 0.0% |  | 3094 (3040 to 5190) | 2.3 (2.3 to 2.3) 100%; 4.9 (4.9 to 4.9) 100%; 7.5 (7.5 to 7.5) 100%; 10.3 (10.3 to 10.3) 100%; 12.9 (12.9 to 14.3) 32% | 1042 (526 to 1326) | 608 (360 to 699) |
| a:Akali (K/DA) | 0.0% |  | 6426 (3942 to 7361) | 4.2 (4.2 to 4.2) 100%; 8.1 (8.1 to 8.1) 100%; 10.9 (10.9 to 12.9) 100% | 397 (88 to 1143) | 648 (648 to 648) |
| a:Neeko | 0.0% |  | 709 (676 to 765) | 4.2 (4.2 to 4.2) 100%; 9.0 (9.0 to 9.0) 100% | 0 (0 to 235) | 270 (270 to 270) |
| a:Ahri | 0.0% |  | 3481 (3365 to 3605) | 1.4 (1.4 to 1.4) 100%; 3.6 (3.6 to 3.6) 100%; 6.0 (6.0 to 6.0) 100%; 8.1 (8.1 to 8.1) 100%; 10.3 (10.3 to 10.3) 100% | 175 (77 to 175) | 1038 (982 to 1062) |
| a:Gragas | 0.0% |  | 572 (500 to 749) | 7.4 (7.4 to 7.4) 100% | 945 (921 to 1285) | 984 (960 to 984) |
| a:Kai'Sa | 0.0% |  | 838 (751 to 1109) | 2.3 (2.3 to 2.3) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 9.3 (9.3 to 9.3) 100%; 10.8 (10.6 to 10.8) 100%; 13.2 (13.1 to 13.5) 25% | 0 (0 to 92) | 351 (351 to 351) |
| b:Dr. Mundo | 100.0% | 9.7 (9.7 to 9.7) | 2044 (2022 to 2211) | 2.6 (2.6 to 2.7) 100% | 3816 (3776 to 3891) | 1066 (1066 to 1066) |
| b:Aurora | 100.0% | 11.4 (11.4 to 13.6) | 2207 (2089 to 2539) | 4.1 (4.1 to 4.1) 100%; 9.5 (9.5 to 9.5) 100% | 652 (598 to 1228) | 0 (0 to 0) |
| b:Gwen | 100.0% | 12.7 (12.6 to 13.6) | 692 (679 to 1593) | 11.8 (11.8 to 11.8) 100% | 815 (590 to 904) | 0 (0 to 0) |
| b:Ahri | 100.0% | 11.9 (9.3 to 12.0) | 390 (253 to 423) | 5.2 (5.2 to 5.2) 100%; 9.5 (9.5 to 9.5) 95% | 602 (465 to 678) | 0 (0 to 0) |
| b:Karthus | 100.0% | 11.9 (10.6 to 13.6) | 408 (388 to 445) | 6.9 (6.9 to 6.9) 100% | 331 (224 to 407) | 0 (0 to 0) |
| b:Sett | 100.0% | 7.7 (7.1 to 7.7) | 183 (153 to 290) | 5.7 (5.7 to 7.0) 33% | 421 (400 to 423) | 0 (0 to 177) |
| b:Akali (True Damage) | 100.0% | 10.9 (10.9 to 11.0) | 1554 (1516 to 1591) | 6.7 (6.7 to 6.7) 100% | 1305 (1282 to 1347) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Leona | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Evelynn | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| a:Lillia | a r2c2 100% | a r1c3 100% | b r1c5 100% |
| a:Vladimir | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Akali (K/DA) | a r3c6 100% | a r1c5 100% | a r1c5 100% |
| a:Neeko | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ahri | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Gragas | a r3c5 100% | a r2c4 100% | a r1c6 100% |
| a:Kai'Sa | a r4c7 100% | a r4c7 100% | a r4c7 100% |
| b:Dr. Mundo | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Aurora | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Gwen | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| b:Ahri | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Karthus | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Sett | b r3c5 100% | b r2c4 100% | b r2c4 100% |
| b:Akali (True Damage) | b r3c4 100% | b r3c3 100% | b r1c2 100% |
