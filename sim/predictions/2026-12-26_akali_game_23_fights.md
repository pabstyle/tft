# agrim's game with True Damage Akali: 23 fights predicted before any result

Saved before any result, path or cast time was read. 600 runs per fight. Commit 8a10fdd, code checksum c862179f, copy in `frozen/23_fights_c862179f.tgz`. Run one with `RUNS=600 node predictions/predict.mjs <round> x blind_2026-12-26`.

**A blind test on a normal game.** Nothing from this recording was used to build the sim. Codex read the boards ([0014](../../research/findings/0014-boards-of-two-new-games.md)) and no fight.

**Saved a second time on December 27,** after agrim named the unknown units and the starting frames filled most other gaps ([what changed](../../vod-fights/blind_2026-12-26/README.md)). No fight had been read by then. The code is the same as the first time. These replace the first predictions, which are in this file's history.

**4-3, 4-5 and 5-3 saved a third time, later on December 27,** because a champion had the wrong name on each board: Kai'Sa read as Leona in 4-3, Shyvana read as Briar in 4-5 and 5-3. Same code. Codex had read the openings of 4-3 and 4-5 by then, but no result, so those two openings are scored on the second save (commit 61959ba). 5-3 was unread.

**6-5 and 6-6 saved a third time, later on December 27,** because agrim's Rell stood on the wrong hex on both boards. Same code. The openings had been read by then, but no result, so the openings are scored on the second save (commit 61959ba) and everything after them on this one.

**Left out:** 3-5 and 3-6. agrim showed them as screenshots and both were discussed, and 3-6 led to a fix.

**Scored on first targets, first steps and places only,** because an item goes on after the start: 2-1, 4-5, 4-6, 5-1 and 6-2.

**Scored in full:** the other 18. The swords Viego and the Health Dr. Mundo carried over from earlier rounds aren't read, so their own damage and deaths don't count.

**How it will be judged:** first targets, first steps, and places at 0.4, 1, 2.5 and 4.5s first, with `tools/mechanics.mjs`. Then attack times, casts, deaths and damage in the fights scored in full. Winners and odds are never a reason for a rule.

| Round | agrim wins | Length, s |
|---|---|---|
| 2-1 | 0.0% | 22.7 (21.1 to 22.9) |
| 2-2 | 0.0% | 22.8 (22.3 to 24.2) |
| 2-3 | 0.0% | 15.9 (14.7 to 16.4) |
| 2-5 | 0.0% | 15.6 (15.3 to 16.0) |
| 2-6 | 0.0% | 24.9 (24.6 to 25.2) |
| 3-1 | 0.0% | 19.4 (18.9 to 21.0) |
| 3-2 | 0.0% | 14.1 (12.6 to 15.9) |
| 3-3 | 0.0% | 22.4 (20.1 to 23.4) |
| 4-1 | 100.0% | 19.6 (17.2 to 21.9) |
| 4-2 | 27.5% | 19.3 (17.1 to 23.6) |
| 4-3 | 100.0% | 15.0 (14.3 to 16.8) |
| 4-5 | 100.0% | 22.1 (20.1 to 23.7) |
| 4-6 | 100.0% | 15.1 (14.2 to 16.9) |
| 5-1 | 100.0% | 13.5 (12.7 to 14.4) |
| 5-2 | 100.0% | 17.2 (15.9 to 19.4) |
| 5-3 | 99.8% | 17.4 (15.8 to 19.6) |
| 5-5 | 100.0% | 17.0 (15.5 to 19.2) |
| 5-6 | 100.0% | 17.8 (16.1 to 19.8) |
| 6-1 | 100.0% | 18.0 (16.1 to 20.1) |
| 6-2 | 100.0% | 18.3 (16.4 to 19.9) |
| 6-3 | 100.0% | 19.1 (17.2 to 20.6) |
| 6-5 | 100.0% | 20.3 (18.9 to 22.4) |
| 6-6 | 100.0% | 20.0 (18.4 to 21.5) |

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

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 15.6 (15.3 to 16.0)s.

Survivors: b Varus+Lucian+Kennen+Sett+Elise 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 100.0% | 14.7 (14.4 to 14.7) | 436 (424 to 473) | 12.4 (11.7 to 12.6) 100% | 888 (863 to 915) | 625 (613 to 639) |
| a:Qiyana | 100.0% | 15.6 (15.3 to 16.0) | 782 (709 to 973) | 4.3 (4.3 to 4.3) 100%; 10.1 (8.6 to 10.1) 100%; 15.1 (13.6 to 15.6) 48% | 316 (302 to 424) | 0 (0 to 34) |
| a:Kennen | 100.0% | 5.9 (5.7 to 5.9) | 184 (171 to 206) |  | 648 (618 to 661) | 0 (0 to 0) |
| b:Varus | 0.0% |  | 1061 (1003 to 1320) | 5.0 (5.0 to 5.0) 100%; 15.1 (14.9 to 15.3) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Lucian | 0.0% |  | 724 (653 to 758) | 3.2 (3.2 to 3.2) 100%; 7.0 (7.0 to 7.0) 100%; 10.8 (10.8 to 10.8) 100%; 14.6 (14.6 to 14.9) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Kennen | 0.0% |  | 439 (403 to 471) |  | 0 (0 to 0) | 0 (0 to 0) |
| b:Sett | 0.0% |  | 717 (674 to 771) | 14.1 (13.9 to 14.1) 100% | 284 (276 to 307) | 304 (304 to 304) |
| b:Elise | 0.0% |  | 371 (329 to 420) | 10.5 (9.1 to 10.8) 100% | 385 (353 to 464) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Qiyana | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Kennen | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Varus | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Lucian | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Kennen | b r3c3 100% | b r2c3 100% | b r1c4 100% |
| b:Sett | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Elise | b r1c2 100% | b r1c2 100% | b r1c2 100% |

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

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 19.4 (18.9 to 21.0)s.

Survivors: b Draven+Samira+Braum+Illaoi+Annie 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Syndra | 100.0% | 14.4 (13.9 to 17.5) | 696 (674 to 988) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100% | 210 (199 to 225) | 0 (0 to 0) |
| a:Qiyana | 100.0% | 5.5 (5.0 to 5.5) | 271 (237 to 297) | 4.1 (4.1 to 4.1) 100% | 307 (295 to 321) | 0 (0 to 26) |
| a:Taric | 100.0% | 9.9 (9.8 to 12.3) | 260 (224 to 350) |  | 563 (546 to 786) | 0 (0 to 550) |
| a:Kennen | 100.0% | 11.9 (11.7 to 16.2) | 354 (328 to 504) |  | 798 (726 to 1229) | 0 (0 to 0) |
| a:Ekko | 100.0% | 19.4 (18.9 to 21.0) | 494 (472 to 538) | 16.9 (16.8 to 18.7) 100% | 1278 (1243 to 1323) | 348 (323 to 369) |
| b:Draven | 0.0% |  | 1673 (1581 to 1941) | 8.7 (8.6 to 8.7) 100%; 17.8 (17.4 to 18.0) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Samira | 0.0% |  | 861 (809 to 932) | 7.4 (7.3 to 7.4) 100%; 15.8 (15.6 to 16.4) 100% | 51 (51 to 76) | 0 (0 to 0) |
| b:Braum | 0.0% |  | 680 (621 to 747) | 10.9 (10.7 to 10.9) 100% | 731 (692 to 950) | 403 (403 to 403) |
| b:Illaoi | 0.0% |  | 757 (698 to 883) | 13.4 (11.9 to 16.0) 100% | 287 (265 to 386) | 345 (345 to 345) |
| b:Annie | 0.0% |  | 429 (405 to 488) | 16.6 (15.2 to 16.6) 100% | 396 (378 to 432) | 300 (300 to 300) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Syndra | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Qiyana | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Taric | a r3c2 100% | a r3c3 100% | a r2c5 100% |
| a:Kennen | a r4c3 100% | a r3c4 100% | a r2c4 100% |
| a:Ekko | a r3c7 100% | a r3c7 100% | a r3c7 100% |
| b:Draven | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Samira | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Braum | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Illaoi | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| b:Annie | a r1c6 100% | a r2c6 100% | a r2c6 100% |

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

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 19.6 (17.2 to 21.9)s.

Survivors: a Akali (True Damage)+Gnar+Karthus+Senna+Yorick 64.7%; a Akali (True Damage)+Gnar+Karthus+Senna+Yorick+Pentakill Ghoul 12.5%; a Akali (True Damage)+Karthus+Senna+Yorick 4.3%; a Akali (True Damage)+Gnar+Karthus+Senna 4.2%; a Akali (True Damage)+Karthus+Senna+Yorick+Pentakill Ghoul 4.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kennen | 100.0% | 5.5 (5.5 to 5.5) | 192 (166 to 217) |  | 680 (640 to 707) | 0 (0 to 0) |
| a:Ekko | 100.0% | 10.0 (9.0 to 10.6) | 457 (273 to 676) | 9.5 (9.4 to 10.1) 55% | 1204 (1104 to 1304) | 376 (214 to 397) |
| a:Qiyana | 100.0% | 8.7 (7.7 to 8.9) | 589 (453 to 772) | 4.7 (4.7 to 4.7) 100%; 8.3 (8.3 to 9.3) 34% | 310 (289 to 330) | 0 (0 to 38) |
| a:Akali (True Damage) | 0.2% | 14.9 (14.9 to 14.9) | 6992 (6242 to 7692) | 3.6 (3.6 to 3.6) 100%; 9.8 (8.8 to 10.1) 100%; 15.6 (14.9 to 15.9) 100% | 500 (318 to 738) | 0 (0 to 130) |
| a:Gnar | 10.8% | 11.1 (11.1 to 19.1) | 957 (660 to 1181) | 3.6 (3.6 to 3.6) 100%; 7.6 (7.6 to 8.2) 100%; 11.1 (11.1 to 11.9) 100%; 15.0 (14.4 to 15.9) 92%; 18.0 (17.6 to 18.7) 68%; 20.8 (20.6 to 21.3) 22% | 37 (0 to 126) | 0 (0 to 0) |
| a:Karthus | 6.5% | 15.6 (13.5 to 19.8) | 915 (748 to 1123) | 6.2 (6.2 to 6.2) 100%; 14.1 (13.5 to 14.8) 100% | 77 (35 to 159) | 0 (0 to 0) |
| a:Senna | 1.3% | 19.2 (16.6 to 19.2) | 2194 (1759 to 2700) | 3.0 (3.0 to 3.0) 100%; 5.7 (5.6 to 6.0) 100%; 8.2 (8.0 to 8.4) 100%; 11.3 (11.1 to 12.1) 100%; 14.3 (13.5 to 14.6) 100%; 16.5 (16.1 to 17.0) 95%; 20.0 (19.1 to 20.3) 49% | 47 (39 to 178) | 0 (0 to 0) |
| a:Yorick | 6.5% | 20.7 (18.5 to 21.3) | 885 (527 to 1109) | 5.7 (5.7 to 6.1) 100%; 14.6 (14.1 to 16.2) 94% | 3339 (1962 to 3964) | 1372 (873 to 1456) |
| b:Bard | 100.0% | 17.4 (10.9 to 19.5) | 1306 (1120 to 2187) | 9.4 (9.4 to 9.6) 100%; 17.9 (17.8 to 18.3) 28% | 422 (298 to 607) | 0 (0 to 0) |
| b:Twisted Fate | 100.0% | 17.4 (16.0 to 19.3) | 2381 (2155 to 2535) | 4.7 (4.7 to 4.7) 100%; 12.6 (12.6 to 13.0) 100% | 816 (680 to 1059) | 0 (0 to 0) |
| b:Lucian | 100.0% | 17.4 (12.5 to 19.8) | 856 (605 to 1032) | 3.0 (3.0 to 3.0) 100%; 5.6 (5.6 to 5.6) 100%; 8.2 (8.2 to 8.2) 100%; 11.1 (11.1 to 11.1) 100%; 14.9 (14.9 to 14.9) 80%; 17.5 (17.5 to 17.7) 46% | 201 (155 to 376) | 0 (0 to 0) |
| b:Ezreal | 100.0% | 18.5 (15.7 to 21.6) | 1596 (1192 to 1911) | 4.4 (4.4 to 4.4) 100%; 9.8 (9.8 to 10.3) 100%; 15.5 (15.2 to 15.7) 96%; 20.4 (20.4 to 20.4) 38% | 214 (143 to 293) | 0 (0 to 0) |
| b:Locke | 100.0% | 6.7 (6.0 to 12.7) | 459 (404 to 1265) | 3.3 (3.3 to 3.3) 100%; 6.4 (6.4 to 6.4) 71%; 10.7 (10.1 to 11.2) 28% | 794 (724 to 1157) | 0 (0 to 0) |
| b:Sett | 100.0% | 12.2 (9.8 to 17.4) | 606 (399 to 735) | 6.8 (6.2 to 7.3) 100%; 11.3 (9.5 to 13.5) 97% | 3731 (2627 to 4381) | 1324 (900 to 1463) |
| b:Jax | 100.0% | 5.1 (5.1 to 6.0) | 113 (105 to 188) | 2.7 (2.7 to 2.7) 100%; 5.4 (5.4 to 5.4) 21% | 311 (284 to 391) | 0 (0 to 9) |
| b:Galio | 100.0% | 4.1 (4.1 to 4.6) | 99 (87 to 122) |  | 563 (530 to 714) | 0 (0 to 469) |
| a:Pentakill Ghoul | 96.5% | 10.4 (10.3 to 12.9) | 105 (58 to 135) |  | 141 (122 to 165) | 0 (0 to 0) |
| a:Pentakill Ghoul | 76.5% | 11.5 (10.4 to 14.9) | 101 (19 to 153) |  | 143 (0 to 159) | 0 (0 to 0) |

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
| b:Twisted Fate | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Lucian | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Ezreal | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Locke | b r2c3 100% | b r2c4 100% | b r2c4 100% |
| b:Sett | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Galio | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-2

Win odds: a 27.5%, b 72.5%, draw 0.0%. Length 19.3 (17.1 to 23.6)s.

Survivors: b Draven+Vayne+Samira 46.8%; b Vayne 13.3%; a Akali (True Damage)+Senna+Yorick 12.0%; b Vayne+Samira 7.0%; b Draven+Vayne 4.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kennen | 100.0% | 7.1 (6.2 to 8.3) | 306 (264 to 399) |  | 587 (536 to 652) | 0 (0 to 0) |
| a:Ekko | 100.0% | 6.2 (5.6 to 6.2) | 145 (109 to 197) |  | 1363 (1115 to 1426) | 248 (166 to 264) |
| a:Qiyana | 100.0% | 9.5 (9.3 to 10.1) | 662 (545 to 1014) | 4.4 (4.4 to 4.4) 100%; 9.3 (8.0 to 9.9) 33% | 310 (258 to 412) | 0 (0 to 34) |
| a:Akali (True Damage) | 79.5% | 14.0 (13.6 to 17.4) | 6027 (5539 to 9343) | 3.6 (3.6 to 3.6) 100%; 8.8 (8.8 to 9.0) 100%; 14.9 (14.7 to 15.0) 29% | 1102 (769 to 1205) | 125 (122 to 135) |
| a:Gnar | 93.2% | 14.6 (13.2 to 17.9) | 970 (653 to 1303) | 3.6 (3.6 to 3.6) 100%; 7.8 (7.6 to 7.8) 100%; 11.4 (11.1 to 11.4) 100%; 14.7 (14.4 to 15.8) 55% | 121 (92 to 144) | 0 (0 to 0) |
| a:Karthus | 93.0% | 16.5 (15.2 to 18.7) | 1095 (786 to 1657) | 6.2 (6.2 to 6.2) 100%; 14.8 (13.4 to 16.2) 83% | 168 (127 to 194) | 0 (0 to 0) |
| a:Senna | 75.7% | 18.5 (17.1 to 20.1) | 2532 (1859 to 3035) | 3.0 (3.0 to 3.0) 100%; 5.6 (5.6 to 5.7) 100%; 8.0 (8.0 to 8.4) 100%; 11.1 (11.1 to 11.5) 100%; 13.7 (13.4 to 14.5) 100%; 16.4 (16.2 to 16.7) 100%; 19.2 (18.9 to 19.6) 28% | 218 (23 to 308) | 0 (0 to 0) |
| a:Yorick | 75.3% | 19.2 (17.1 to 23.7) | 2545 (1741 to 3514) | 2.4 (2.4 to 2.4) 100%; 10.1 (8.9 to 10.4) 100%; 14.7 (14.2 to 16.1) 100% | 8227 (6504 to 11132) | 3202 (2780 to 5065) |
| b:Draven | 47.8% | 17.4 (17.1 to 20.0) | 2910 (2082 to 3518) | 5.9 (5.9 to 6.1) 100%; 11.8 (11.7 to 12.0) 100%; 16.2 (16.1 to 16.4) 100% | 380 (179 to 568) | 0 (0 to 0) |
| b:Vayne | 28.0% | 17.1 (16.2 to 19.5) | 6605 (5886 to 8077) | 4.3 (4.3 to 4.3) 100%; 8.3 (8.2 to 8.5) 100%; 11.9 (11.8 to 12.1) 100%; 15.1 (15.0 to 15.3) 100%; 18.2 (18.0 to 18.6) 71% | 363 (38 to 1050) | 0 (0 to 0) |
| b:Samira | 46.2% | 16.2 (15.2 to 22.6) | 1154 (752 to 1243) | 7.3 (7.3 to 7.3) 100%; 15.6 (15.6 to 15.6) 86% | 237 (10 to 370) | 0 (0 to 0) |
| b:Illaoi | 100.0% | 11.2 (10.6 to 12.2) | 1136 (1003 to 1273) | 8.7 (7.3 to 9.5) 100% | 1869 (1677 to 2126) | 298 (298 to 596) |
| b:Swain | 100.0% | 7.1 (7.1 to 8.9) | 351 (277 to 406) | 5.3 (5.1 to 5.6) 100% | 1173 (1099 to 1282) | 0 (0 to 0) |
| b:Braum | 100.0% | 13.6 (12.1 to 14.7) | 698 (587 to 795) | 6.2 (6.2 to 8.0) 100% | 1852 (1750 to 2264) | 605 (605 to 605) |
| b:Annie | 100.0% | 4.6 (4.6 to 5.4) | 167 (132 to 255) | 4.3 (4.3 to 4.8) 42% | 1066 (983 to 1328) | 0 (0 to 438) |
| a:Pentakill Ghoul | 100.0% | 6.8 (6.8 to 10.0) | 83 (57 to 97) |  | 177 (141 to 181) | 0 (0 to 0) |
| a:Pentakill Ghoul | 99.3% | 9.0 (8.3 to 13.7) | 52 (36 to 75) |  | 165 (141 to 214) | 0 (0 to 0) |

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
| b:Vayne | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Samira | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Illaoi | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Swain | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Braum | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Annie | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-3

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 15.0 (14.3 to 16.8)s.

Survivors: a Yorick+Akali (True Damage)+Mel+Gnar+Karthus+Senna 76.5%; a Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna+Pentakill Ghoul+Pentakill Ghoul 6.7%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna+Pentakill Ghoul+Pentakill Ghoul 6.2%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna 4.8%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Senna+Pentakill Ghoul 3.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 6.8% | 14.7 (14.6 to 14.9) | 1933 (1428 to 2358) | 2.6 (2.6 to 2.6) 100%; 12.0 (9.1 to 12.7) 100% | 4253 (3461 to 8172) | 1886 (1616 to 2448) |
| a:Garen | 79.2% | 12.1 (10.9 to 12.9) | 356 (281 to 561) | 9.5 (8.4 to 10.0) 97% | 2002 (1163 to 2195) | 541 (404 to 580) |
| a:Akali (True Damage) | 1.7% | 14.5 (14.1 to 14.8) | 6212 (5579 to 6717) | 3.6 (3.6 to 3.6) 100%; 8.8 (8.8 to 9.1) 100%; 15.0 (14.7 to 15.6) 55% | 534 (0 to 688) | 124 (0 to 154) |
| a:Ekko | 100.0% | 3.6 (3.4 to 3.9) | 80 (64 to 96) |  | 1105 (1077 to 1149) | 138 (115 to 160) |
| a:Mel | 0.0% |  | 1509 (1252 to 1762) | 5.7 (5.7 to 5.7) 100%; 12.9 (12.1 to 13.3) 100% | 0 (0 to 20) | 0 (0 to 0) |
| a:Gnar | 0.3% | 14.4 (14.4 to 14.4) | 577 (398 to 762) | 3.6 (3.6 to 3.6) 100%; 7.5 (7.5 to 7.8) 100%; 11.9 (11.3 to 12.7) 100%; 15.1 (14.7 to 15.4) 31% | 0 (0 to 0) | 0 (0 to 0) |
| a:Karthus | 0.2% | 14.8 (14.8 to 14.8) | 920 (644 to 1878) | 6.2 (6.2 to 6.2) 100%; 14.8 (13.4 to 15.4) 90% | 0 (0 to 0) | 0 (0 to 0) |
| a:Senna | 0.5% | 13.0 (12.9 to 13.3) | 2048 (1512 to 2414) | 2.7 (2.7 to 2.7) 100%; 5.5 (5.2 to 5.5) 100%; 8.3 (7.7 to 8.4) 100%; 11.3 (10.7 to 11.4) 100%; 13.9 (13.3 to 14.0) 99% | 0 (0 to 0) | 0 (0 to 0) |
| b:Seraphine | 100.0% | 14.2 (13.7 to 15.5) | 1903 (1535 to 2246) | 2.5 (2.5 to 2.5) 100%; 7.9 (7.9 to 8.1) 100%; 13.0 (12.7 to 13.0) 98% | 359 (331 to 471) | 408 (408 to 408) |
| b:Neeko | 100.0% | 15.0 (14.3 to 16.8) | 3301 (2837 to 3717) | 1.7 (1.7 to 1.7) 100%; 4.0 (4.0 to 4.3) 100%; 6.8 (6.8 to 6.8) 100%; 9.5 (9.2 to 9.5) 100%; 11.8 (11.7 to 11.9) 100%; 14.2 (14.2 to 14.4) 97% | 371 (350 to 473) | 486 (486 to 486) |
| b:Kai'Sa | 100.0% | 12.2 (11.6 to 13.3) | 657 (591 to 707) | 2.5 (2.5 to 2.5) 100%; 4.3 (4.3 to 4.5) 100%; 6.9 (6.9 to 7.2) 100%; 8.7 (8.7 to 8.9) 100%; 9.9 (9.9 to 10.2) 100%; 11.8 (11.8 to 12.1) 81% | 508 (463 to 609) | 351 (351 to 351) |
| b:Lillia | 100.0% | 10.3 (10.1 to 11.3) | 1259 (1110 to 1425) | 6.3 (6.3 to 6.3) 100%; 10.1 (9.9 to 10.2) 94% | 1414 (1249 to 1502) | 1551 (1186 to 1588) |
| b:Gragas | 100.0% | 6.4 (6.0 to 7.1) | 287 (153 to 315) | 5.0 (5.0 to 5.0) 100% | 1365 (1299 to 1712) | 354 (335 to 452) |
| b:Ekko | 100.0% | 4.9 (4.8 to 5.4) | 95 (84 to 228) | 4.8 (4.6 to 4.9) 93% | 1390 (1307 to 1657) | 154 (130 to 552) |
| a:Pentakill Ghoul | 87.0% | 8.7 (7.0 to 9.3) | 88 (46 to 214) |  | 139 (0 to 186) | 0 (0 to 0) |
| a:Pentakill Ghoul | 83.7% | 9.6 (9.6 to 9.8) | 92 (46 to 105) |  | 158 (0 to 195) | 0 (0 to 0) |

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
| b:Kai'Sa | b r3c1 100% | b r3c1 100% | b r3c1 100% |
| b:Lillia | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Gragas | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Ekko | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 22.1 (20.1 to 23.7)s.

Survivors: a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Nidalee+Pentakill Ghoul 32.0%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Nidalee 23.0%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Nidalee+Pentakill Ghoul+Pentakill Ghoul 20.7%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus 6.0%; a Yorick+Garen+Akali (True Damage)+Mel+Gnar+Karthus+Pentakill Ghoul 4.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 3059 (2536 to 3571) | 3.6 (3.6 to 3.6) 100%; 13.8 (12.6 to 15.6) 100%; 20.3 (19.1 to 22.3) 45% | 3610 (1130 to 5270) | 2109 (839 to 3023) |
| a:Garen | 11.2% | 18.7 (16.0 to 22.4) | 670 (501 to 881) | 8.4 (7.4 to 9.3) 100%; 18.7 (17.1 to 21.9) 32% | 2668 (1872 to 3520) | 986 (837 to 1932) |
| a:Akali (True Damage) | 2.0% | 20.5 (19.5 to 25.0) | 6669 (5883 to 8385) | 3.9 (3.9 to 3.9) 100%; 9.1 (9.1 to 10.4) 100%; 15.0 (15.0 to 15.6) 100%; 21.1 (20.9 to 22.3) 56% | 518 (251 to 1199) | 150 (150 to 279) |
| a:Leona | 100.0% | 9.8 (8.6 to 11.1) | 467 (415 to 534) | 5.8 (5.8 to 6.1) 100% | 1327 (1288 to 1367) | 850 (850 to 850) |
| a:Mel | 0.3% | 23.0 (21.0 to 23.0) | 3090 (2425 to 3499) | 5.7 (5.7 to 5.7) 100%; 12.0 (12.0 to 12.2) 100%; 18.4 (18.4 to 19.2) 100% | 30 (0 to 102) | 0 (0 to 0) |
| a:Gnar | 0.5% | 20.6 (20.2 to 21.2) | 791 (574 to 1032) | 3.6 (3.6 to 3.6) 100%; 7.5 (7.5 to 7.5) 100%; 11.0 (11.0 to 11.0) 100%; 14.2 (14.2 to 14.5) 100%; 17.1 (17.1 to 17.6) 100%; 19.9 (19.8 to 20.9) 86%; 22.4 (22.2 to 23.2) 21% | 23 (0 to 86) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 2316 (1352 to 3533) | 6.2 (6.2 to 6.2) 100%; 13.4 (13.4 to 13.9) 100%; 21.1 (20.7 to 22.5) 62% | 25 (0 to 103) | 0 (0 to 0) |
| a:Nidalee | 13.7% | 20.1 (17.5 to 21.3) | 8465 (6748 to 10354) | 2.6 (2.6 to 2.6) 100%; 6.0 (6.0 to 7.5) 100%; 9.6 (9.2 to 10.9) 100%; 13.0 (12.2 to 14.3) 100%; 16.1 (15.1 to 18.1) 99%; 19.4 (17.9 to 21.3) 84%; 21.7 (20.6 to 23.1) 20% | 1125 (355 to 2470) | 1277 (499 to 2180) |
| b:Jinx | 100.0% | 22.0 (13.2 to 23.7) | 5747 (3010 to 6628) | 4.5 (4.5 to 4.5) 100%; 12.4 (12.4 to 12.6) 96%; 18.4 (18.4 to 18.5) 89% | 1147 (841 to 1548) | 60 (0 to 139) |
| b:Sett | 100.0% | 15.9 (11.0 to 21.6) | 461 (324 to 701) | 9.5 (6.0 to 12.8) 100%; 19.4 (15.5 to 21.7) 29% | 1522 (1323 to 1957) | 253 (253 to 505) |
| b:Swain | 100.0% | 17.2 (13.4 to 21.1) | 538 (336 to 981) | 11.5 (6.4 to 13.0) 100% | 1712 (1443 to 2236) | 0 (0 to 0) |
| b:Elise | 100.0% | 15.7 (9.4 to 19.8) | 436 (306 to 541) | 7.8 (5.2 to 9.6) 100% | 1601 (1390 to 1949) | 88 (44 to 118) |
| b:Annie | 100.0% | 17.1 (11.5 to 21.5) | 767 (478 to 1173) | 8.0 (6.0 to 11.7) 100% | 1935 (1639 to 2654) | 625 (597 to 1282) |
| b:Tibbers | 100.0% | 20.0 (16.3 to 22.7) | 1217 (735 to 1827) | 8.4 (6.0 to 13.3) 100%; 18.7 (16.0 to 21.0) 86% | 3642 (2713 to 4971) | 1899 (1001 to 1969) |
| b:K'Sante | 100.0% | 13.3 (9.5 to 18.6) | 291 (221 to 391) | 10.5 (6.4 to 13.3) 99% | 1858 (1677 to 2210) | 762 (762 to 762) |
| b:Shyvana | 100.0% | 17.1 (14.1 to 22.4) | 1668 (920 to 2647) | 3.0 (3.0 to 3.2) 100%; 7.4 (7.2 to 8.0) 100%; 13.2 (11.2 to 15.1) 99%; 19.4 (16.5 to 20.3) 27% | 12661 (11699 to 15179) | 3485 (3290 to 4855) |
| a:Pentakill Ghoul | 68.3% | 16.6 (13.2 to 20.7) | 94 (52 to 147) |  | 156 (27 to 185) | 0 (0 to 0) |
| a:Pentakill Ghoul | 45.0% | 18.6 (15.2 to 21.3) | 89 (45 to 138) |  | 120 (0 to 184) | 0 (0 to 0) |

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
| b:Shyvana | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 4-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 15.1 (14.2 to 16.9)s.

Survivors: a Yorick+Garen+Akali (True Damage)+Mel+Karthus+Nidalee 35.0%; a Yorick+Garen+Akali (True Damage)+Mel+Karthus+Nidalee+Pentakill Ghoul 20.5%; a Yorick+Akali (True Damage)+Mel+Karthus+Nidalee 14.3%; a Yorick+Akali (True Damage)+Mel+Karthus+Nidalee+Pentakill Ghoul 12.5%; a Yorick+Akali (True Damage)+Mel+Karthus+Nidalee+Pentakill Ghoul+Pentakill Ghoul 4.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1509 (1160 to 1851) | 3.1 (3.1 to 3.1) 100%; 14.4 (13.2 to 16.4) 29% | 1251 (747 to 2229) | 325 (266 to 925) |
| a:Olaf | 100.0% | 10.2 (9.3 to 11.2) | 352 (241 to 453) |  | 1894 (1760 to 2026) | 1492 (1447 to 1524) |
| a:Garen | 33.7% | 13.6 (11.6 to 15.8) | 535 (356 to 673) | 6.9 (6.5 to 7.0) 100% | 1516 (1090 to 1880) | 1065 (876 to 1226) |
| a:Akali (True Damage) | 0.0% |  | 3917 (3133 to 5576) | 3.5 (3.5 to 3.5) 100%; 9.0 (8.8 to 11.0) 100%; 14.0 (13.6 to 15.7) 62% | 629 (362 to 1051) | 500 (323 to 851) |
| a:Rell | 90.3% | 8.8 (7.8 to 11.8) | 462 (280 to 825) | 6.2 (5.4 to 7.6) 100%; 8.7 (7.7 to 10.2) 58% | 1434 (1304 to 1492) | 636 (620 to 666) |
| a:Mel | 0.0% |  | 2110 (1622 to 2504) | 5.7 (5.7 to 5.7) 100%; 12.3 (12.0 to 13.2) 100% | 50 (5 to 166) | 144 (112 to 325) |
| a:Karthus | 0.0% |  | 1821 (994 to 3042) | 6.2 (6.2 to 6.2) 100%; 14.5 (13.4 to 15.9) 64% | 55 (17 to 179) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 12203 (10261 to 14144) | 1.6 (1.6 to 1.6) 100%; 4.4 (4.4 to 5.2) 100%; 6.5 (6.3 to 8.3) 100%; 10.1 (9.1 to 11.8) 100%; 13.5 (12.2 to 14.5) 96% | 669 (336 to 1647) | 693 (579 to 1611) |
| b:Jhin | 100.0% | 14.6 (11.0 to 16.0) | 1815 (1323 to 2227) |  | 855 (658 to 1151) | 0 (0 to 0) |
| b:Twisted Fate | 100.0% | 11.8 (9.6 to 15.4) | 1418 (1260 to 2231) | 4.7 (4.7 to 4.7) 100%; 12.6 (12.6 to 12.9) 40% | 834 (666 to 1137) | 0 (0 to 0) |
| b:Bard | 100.0% | 12.0 (8.9 to 15.7) | 2056 (1519 to 2384) | 7.8 (7.8 to 7.8) 99% | 595 (454 to 799) | 0 (0 to 0) |
| b:Ezreal | 100.0% | 14.7 (11.0 to 16.8) | 1189 (914 to 1647) | 4.4 (4.4 to 4.4) 100%; 9.7 (9.7 to 10.1) 98%; 15.0 (14.9 to 15.5) 36% | 303 (240 to 505) | 0 (0 to 0) |
| b:Lucian | 100.0% | 13.0 (7.5 to 14.8) | 756 (434 to 840) | 3.0 (3.0 to 3.0) 100%; 5.6 (5.6 to 5.6) 100%; 8.2 (8.2 to 8.2) 85%; 11.1 (11.1 to 11.1) 78% | 261 (210 to 479) | 0 (0 to 0) |
| b:Nunu & Willump | 100.0% | 9.6 (5.1 to 14.3) | 1011 (527 to 1553) | 5.7 (5.7 to 5.7) 86% | 1111 (852 to 1487) | 0 (0 to 0) |
| b:Sett | 100.0% | 9.5 (7.2 to 14.1) | 1237 (931 to 1668) | 5.4 (3.1 to 6.4) 100%; 7.7 (6.4 to 10.3) 97% | 5128 (4252 to 7331) | 1352 (1029 to 1923) |
| b:Galio | 100.0% | 7.1 (6.2 to 12.6) | 369 (310 to 566) | 5.9 (3.1 to 6.3) 100% | 1458 (1252 to 1762) | 639 (639 to 639) |
| b:Vi | 100.0% | 5.3 (3.4 to 6.5) | 434 (233 to 854) | 4.2 (4.2 to 4.2) 82% | 1004 (842 to 1319) | 563 (0 to 632) |
| b:Jax | 100.0% | 5.6 (3.4 to 7.6) | 253 (203 to 439) | 2.7 (2.7 to 2.7) 100%; 5.5 (5.5 to 5.5) 60% | 736 (616 to 950) | 14 (0 to 28) |
| a:Pentakill Ghoul | 77.3% | 10.3 (8.4 to 14.3) | 104 (35 to 167) |  | 127 (58 to 171) | 0 (0 to 0) |
| a:Pentakill Ghoul | 66.3% | 10.9 (8.4 to 14.4) | 86 (17 to 151) |  | 139 (0 to 173) | 0 (0 to 0) |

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
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r2c2 52%, b r2c1 49% |
| b:Jhin | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Twisted Fate | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Bard | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Ezreal | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Lucian | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Nunu & Willump | b r2c6 100% | b r2c6 100% | b r1c5 100% |
| b:Sett | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Galio | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| b:Vi | b r1c2 100% | b r1c2 100% | b r1c2 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 5-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 13.5 (12.7 to 14.4)s.

Survivors: a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 64.5%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul 28.5%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul 6.5%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel 0.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1820 (1443 to 2110) | 2.4 (2.3 to 2.4) 100%; 8.0 (7.9 to 8.3) 100% | 7229 (6696 to 7702) | 1843 (1777 to 2282) |
| a:Mordekaiser | 0.0% |  | 2575 (1644 to 3496) | 8.4 (6.5 to 9.4) 100% | 452 (292 to 568) | 560 (415 to 674) |
| a:Olaf | 0.0% |  | 419 (324 to 553) |  | 132 (95 to 235) | 122 (96 to 148) |
| a:Viego | 0.0% |  | 1090 (893 to 1382) | 4.2 (4.2 to 4.2) 100%; 9.3 (9.3 to 9.3) 100% | 117 (83 to 144) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1306 (675 to 2230) | 5.5 (5.5 to 6.0) 100%; 12.8 (12.1 to 13.8) 50% | 0 (0 to 31) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 9028 (7646 to 10410) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.5) 100%; 6.1 (6.1 to 7.5) 100%; 8.9 (8.9 to 10.2) 100%; 12.2 (11.6 to 13.5) 94% | 366 (180 to 435) | 650 (0 to 693) |
| a:Garen | 0.0% |  | 205 (159 to 284) |  | 158 (118 to 190) | 0 (0 to 0) |
| a:Mel | 0.0% |  | 999 (676 to 1447) | 5.7 (5.7 to 5.7) 100%; 12.5 (12.0 to 13.6) 71% | 0 (0 to 36) | 0 (0 to 0) |
| b:Xayah | 100.0% | 13.1 (11.5 to 14.2) | 1735 (1538 to 1895) | 6.4 (6.4 to 6.4) 100% | 662 (502 to 1097) | 0 (0 to 0) |
| b:Alune | 100.0% | 13.1 (11.2 to 14.1) | 2023 (1872 to 2139) | 3.7 (3.7 to 3.7) 100%; 10.0 (10.0 to 10.0) 100% | 601 (444 to 897) | 0 (0 to 0) |
| b:Lucian | 100.0% | 12.8 (10.4 to 14.2) | 482 (350 to 595) | 2.2 (2.2 to 2.2) 100%; 5.0 (5.0 to 5.0) 100%; 7.8 (7.8 to 7.8) 100%; 10.6 (10.6 to 10.9) 87%; 13.4 (13.4 to 13.6) 23% | 371 (240 to 652) | 0 (0 to 0) |
| b:Neeko | 100.0% | 11.4 (9.3 to 13.1) | 261 (222 to 283) | 4.0 (4.0 to 4.0) 100%; 8.8 (8.8 to 8.9) 97% | 312 (195 to 582) | 0 (0 to 0) |
| b:Rell | 100.0% | 10.4 (7.9 to 12.0) | 999 (624 to 1448) | 2.5 (2.5 to 4.5) 100%; 8.4 (6.8 to 10.0) 96%; 10.5 (9.0 to 12.0) 29% | 4061 (3516 to 4578) | 1862 (1754 to 2157) |
| b:Leona | 100.0% | 5.5 (3.3 to 7.3) | 175 (35 to 274) | 3.4 (2.7 to 5.4) 82% | 1898 (1341 to 2467) | 669 (0 to 669) |
| b:K'Sante | 100.0% | 6.4 (5.6 to 9.6) | 276 (181 to 347) | 5.2 (3.0 to 6.7) 96% | 2167 (1924 to 2623) | 749 (749 to 749) |
| b:Wukong | 100.0% | 10.4 (9.5 to 13.0) | 642 (563 to 985) | 5.2 (3.4 to 5.4) 100%; 7.6 (6.6 to 8.8) 100%; 10.6 (10.3 to 12.4) 33% | 8998 (8158 to 12346) | 1060 (1060 to 1851) |
| a:Pentakill Ghoul | 12.3% | 7.9 (7.1 to 10.9) | 82 (27 to 127) |  | 37 (0 to 129) | 0 (0 to 0) |
| a:Pentakill Ghoul | 0.0% |  | 46 (0 to 111) |  | 15 (0 to 38) | 0 (0 to 0) |
| a:Pentakill Ghoul | 0.0% |  | 31 (0 to 70) |  | 0 (0 to 29) | 0 (0 to 0) |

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

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.2 (15.9 to 19.4)s.

Survivors: a Yorick+Mordekaiser+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 35.5%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 28.2%; a Yorick+Mordekaiser+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul 12.3%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul 11.2%; a Yorick+Viego+Karthus+Nidalee+Garen+Mel+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 4.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 0.0% |  | 1893 (1474 to 2297) | 2.4 (2.3 to 2.4) 100%; 10.7 (9.9 to 14.0) 99% | 5990 (3266 to 7415) | 1405 (1174 to 1457) |
| a:Mordekaiser | 9.0% | 10.1 (8.4 to 13.1) | 3791 (1732 to 4724) | 6.5 (6.5 to 8.0) 100% | 1686 (1160 to 2874) | 1677 (1317 to 2178) |
| a:Olaf | 58.2% | 16.6 (15.2 to 17.5) | 561 (368 to 798) |  | 1467 (1057 to 1610) | 1501 (293 to 1583) |
| a:Viego | 0.7% | 14.8 (14.1 to 17.0) | 1413 (1102 to 2058) | 4.2 (4.2 to 4.2) 100%; 10.3 (9.3 to 10.9) 100%; 15.7 (14.5 to 17.7) 56% | 580 (366 to 786) | 0 (0 to 0) |
| a:Karthus | 0.0% |  | 1824 (1321 to 2768) | 5.5 (5.5 to 6.0) 100%; 12.6 (12.1 to 14.4) 100% | 0 (0 to 48) | 0 (0 to 0) |
| a:Nidalee | 0.0% |  | 11267 (9753 to 12733) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 6.4) 100%; 8.9 (8.9 to 9.7) 100%; 11.7 (11.6 to 13.1) 100%; 14.7 (14.3 to 16.0) 98%; 16.6 (16.2 to 18.4) 33% | 417 (233 to 839) | 0 (0 to 891) |
| a:Garen | 1.0% | 15.7 (14.5 to 16.6) | 304 (195 to 466) | 14.9 (11.6 to 17.8) 62% | 485 (297 to 994) | 531 (0 to 681) |
| a:Mel | 0.0% |  | 3184 (2440 to 4423) | 4.2 (4.2 to 4.2) 100%; 10.1 (10.1 to 10.3) 100%; 16.0 (15.9 to 17.2) 81% | 0 (0 to 96) | 0 (0 to 0) |
| b:Seraphine | 100.0% | 16.2 (9.6 to 18.2) | 859 (402 to 972) | 5.5 (5.5 to 5.5) 100%; 13.5 (13.5 to 13.5) 83% | 976 (715 to 1332) | 0 (0 to 0) |
| b:Jax | 100.0% | 11.6 (6.4 to 16.0) | 2135 (893 to 3857) | 2.5 (2.5 to 2.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.9 (6.3 to 6.9) 93%; 8.8 (8.3 to 9.3) 86%; 10.4 (9.9 to 10.9) 74%; 11.9 (11.4 to 12.4) 44%; 13.4 (12.9 to 14.0) 20% | 4250 (3239 to 6199) | 867 (561 to 1349) |
| b:Nasus | 100.0% | 15.6 (11.3 to 17.5) | 1503 (865 to 2391) | 4.7 (3.0 to 6.7) 100%; 12.6 (10.7 to 14.8) 97% | 11265 (9008 to 14016) | 3157 (2540 to 4013) |
| b:Lillia | 100.0% | 11.6 (6.4 to 15.7) | 693 (363 to 1001) | 3.1 (2.6 to 3.6) 100%; 8.3 (6.4 to 11.3) 82% | 4539 (3076 to 5951) | 1035 (295 to 1474) |
| b:K'Sante | 100.0% | 11.4 (9.1 to 15.8) | 152 (118 to 200) | 7.7 (4.7 to 12.3) 100% | 5039 (4293 to 6452) | 1188 (1188 to 1188) |
| b:Leona | 100.0% | 13.4 (10.1 to 17.0) | 400 (290 to 628) | 5.4 (3.4 to 5.9) 100%; 13.4 (10.9 to 16.0) 52% | 7127 (5616 to 8947) | 2058 (1288 to 2245) |
| b:Vi | 100.0% | 16.1 (10.6 to 19.0) | 2333 (1399 to 3097) | 2.9 (2.9 to 2.9) 100%; 9.7 (8.6 to 9.7) 96%; 16.1 (15.0 to 16.4) 56% | 2514 (1607 to 3180) | 2080 (1228 to 2498) |
| b:Kennen | 100.0% | 6.4 (4.5 to 11.7) | 235 (173 to 423) |  | 2354 (1753 to 2932) | 0 (0 to 0) |
| a:Pentakill Ghoul | 22.0% | 13.0 (9.9 to 17.5) | 69 (30 to 118) |  | 91 (0 to 205) | 0 (0 to 0) |
| a:Pentakill Ghoul | 4.2% | 15.0 (12.0 to 18.9) | 52 (0 to 92) |  | 44 (0 to 167) | 0 (0 to 0) |
| a:Pentakill Ghoul | 1.0% | 16.2 (12.9 to 16.4) | 39 (0 to 87) |  | 18 (0 to 110) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Olaf | a r3c3 100% | a r3c3 100% | a r3c3 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c1 35%, b r2c2 34%, b r2c3 31% |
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

Win odds: a 99.8%, b 0.2%, draw 0.0%. Length 17.4 (15.8 to 19.6)s.

Survivors: a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul 10.2%; a Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul 6.5%; a Yorick+Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 6.0%; a Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul 4.5%; a Mordekaiser+Olaf+Viego+Karthus+Nidalee+Garen+Mel+Rell+Pentakill Ghoul+Pentakill Ghoul+Pentakill Ghoul 4.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Yorick | 40.5% | 14.9 (14.1 to 18.2) | 3007 (2480 to 3648) | 1.9 (1.6 to 1.9) 100%; 7.5 (7.2 to 7.9) 100%; 13.8 (12.8 to 16.1) 81% | 9410 (5901 to 10879) | 2611 (1834 to 2849) |
| a:Mordekaiser | 13.5% | 13.8 (8.0 to 15.9) | 5034 (2826 to 6580) | 7.7 (7.3 to 8.0) 100% | 1552 (1027 to 2194) | 1789 (1239 to 2391) |
| a:Olaf | 25.5% | 15.9 (13.4 to 18.7) | 629 (462 to 861) |  | 1083 (427 to 1678) | 342 (163 to 1440) |
| a:Viego | 31.5% | 14.4 (11.6 to 17.4) | 1706 (1186 to 2464) | 4.3 (4.3 to 6.5) 100%; 10.6 (9.5 to 12.8) 99%; 15.8 (14.6 to 17.7) 39% | 686 (300 to 949) | 0 (0 to 0) |
| a:Karthus | 0.2% | 26.3 (26.3 to 26.3) | 1562 (1231 to 3214) | 5.5 (5.5 to 5.5) 100%; 12.2 (12.1 to 13.5) 100% | 0 (0 to 142) | 0 (0 to 0) |
| a:Nidalee | 2.7% | 10.9 (8.7 to 21.7) | 11480 (9079 to 14115) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 5.3) 100%; 6.4 (6.1 to 8.1) 100%; 10.4 (8.9 to 12.2) 98%; 13.5 (11.6 to 15.0) 97%; 16.1 (14.7 to 17.8) 68% | 967 (290 to 1593) | 1386 (578 to 2205) |
| a:Garen | 18.3% | 14.9 (11.6 to 17.5) | 422 (282 to 650) | 14.1 (10.7 to 17.2) 66% | 661 (229 to 1196) | 426 (0 to 608) |
| a:Mel | 0.2% | 27.0 (27.0 to 27.0) | 3679 (2952 to 5093) | 4.2 (4.2 to 4.2) 100%; 10.1 (10.1 to 10.3) 100%; 16.1 (15.9 to 17.1) 82% | 16 (0 to 66) | 268 (137 to 521) |
| a:Rell | 5.7% | 15.7 (13.1 to 21.7) | 541 (270 to 856) | 13.3 (10.0 to 16.2) 86% | 557 (156 to 1355) | 884 (0 to 1203) |
| b:Jinx | 99.8% | 17.0 (9.2 to 19.2) | 4991 (2314 to 6644) | 5.1 (5.1 to 5.1) 100%; 12.5 (12.5 to 12.5) 85% | 1670 (1376 to 2098) | 45 (0 to 106) |
| b:Aurora | 100.0% | 14.9 (5.5 to 18.2) | 857 (84 to 1772) | 6.9 (6.9 to 6.9) 88%; 16.0 (16.0 to 16.0) 33% | 1161 (946 to 1591) | 28 (0 to 58) |
| b:Gwen | 99.8% | 15.2 (13.2 to 17.8) | 4409 (3503 to 5970) | 6.6 (6.6 to 6.9) 100%; 15.0 (12.3 to 16.3) 48% | 2241 (1891 to 2812) | 413 (322 to 647) |
| b:Elise | 100.0% | 11.0 (7.1 to 14.3) | 448 (342 to 596) | 6.1 (3.5 to 9.7) 100% | 2000 (1677 to 2628) | 76 (31 to 119) |
| b:Annie | 100.0% | 10.5 (5.5 to 15.2) | 565 (399 to 918) | 5.5 (3.5 to 8.5) 100% | 2158 (1831 to 3066) | 511 (452 to 1021) |
| b:Tibbers | 99.8% | 14.1 (10.9 to 17.7) | 945 (471 to 1599) | 6.6 (3.5 to 10.2) 100%; 13.7 (10.9 to 17.2) 56% | 4164 (3466 to 5358) | 971 (925 to 1858) |
| b:K'Sante | 100.0% | 6.7 (5.5 to 10.6) | 200 (171 to 246) | 5.1 (3.4 to 5.5) 98% | 2783 (2420 to 3305) | 781 (781 to 781) |
| b:Shyvana | 100.0% | 15.6 (12.2 to 17.7) | 2029 (1135 to 2988) | 2.7 (2.3 to 3.4) 100%; 7.8 (6.6 to 10.1) 100%; 12.0 (10.6 to 13.5) 99%; 15.0 (13.2 to 17.0) 55% | 18340 (15008 to 21961) | 4807 (3437 to 5155) |
| a:Pentakill Ghoul | 68.8% | 10.7 (7.9 to 16.4) | 57 (20 to 111) |  | 188 (10 to 277) | 0 (0 to 0) |
| a:Pentakill Ghoul | 39.2% | 14.3 (8.8 to 17.8) | 66 (20 to 113) |  | 119 (0 to 237) | 0 (0 to 0) |
| a:Pentakill Ghoul | 19.5% | 15.4 (13.5 to 19.8) | 56 (0 to 104) |  | 59 (0 to 218) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| a:Olaf | a r3c3 100% | a r2c3 100% | a r2c3 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c5 50%, b r3c4 27%, b r3c3 23% |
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
| b:Shyvana | b r1c4 100% | b r1c4 100% | b r1c4 100% |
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

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 17.8 (16.1 to 19.8)s.

Survivors: a Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul 10.7%; a Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 9.3%; a Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul 8.8%; a Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 8.7%; a Karthus+Nidalee+Mel+Yorick+Garen+Mordekaiser 8.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 97.3% | 9.4 (9.0 to 13.8) | 1044 (535 to 1508) |  | 1688 (1438 to 2100) | 913 (878 to 1421) |
| a:Viego | 65.8% | 14.5 (11.7 to 17.4) | 1633 (1270 to 2598) | 4.2 (4.2 to 4.2) 100%; 9.4 (9.4 to 9.4) 100%; 15.7 (14.5 to 17.0) 30% | 715 (552 to 803) | 0 (0 to 0) |
| a:Karthus | 0.3% | 20.2 (18.4 to 20.2) | 2336 (1729 to 4106) | 5.5 (5.5 to 5.5) 100%; 12.3 (12.1 to 13.9) 100% | 104 (17 to 273) | 0 (0 to 0) |
| a:Nidalee | 2.2% | 16.3 (12.7 to 19.1) | 13485 (11342 to 15486) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 5.0) 100%; 6.1 (6.1 to 7.7) 100%; 9.6 (8.9 to 12.3) 100%; 12.8 (11.7 to 15.6) 100%; 15.6 (14.7 to 18.4) 88% | 1611 (804 to 2559) | 2007 (787 to 2727) |
| a:Mel | 0.0% |  | 5661 (4739 to 6436) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 12.9 (12.4 to 14.1) 100% | 36 (5 to 167) | 568 (337 to 808) |
| a:Rell | 50.0% | 13.9 (12.8 to 18.4) | 592 (367 to 861) | 11.6 (10.1 to 13.2) 98% | 2050 (671 to 2487) | 1163 (806 to 1466) |
| a:Yorick | 12.5% | 14.8 (12.9 to 18.7) | 2999 (2552 to 3567) | 1.1 (1.1 to 1.2) 100%; 6.1 (5.9 to 6.1) 100%; 12.0 (10.5 to 14.3) 97% | 11625 (10126 to 13960) | 2596 (2483 to 2636) |
| a:Garen | 3.5% | 17.6 (16.1 to 18.8) | 896 (656 to 1196) | 10.4 (8.8 to 11.9) 100% | 1165 (696 to 2333) | 696 (526 to 1246) |
| a:Mordekaiser | 0.0% |  | 5886 (4345 to 7756) | 6.7 (6.7 to 7.0) 100% | 925 (683 to 1427) | 1075 (787 to 1519) |
| b:Jhin | 100.0% | 17.7 (15.6 to 19.7) | 3815 (2489 to 5164) |  | 801 (645 to 1108) | 0 (0 to 0) |
| b:Twisted Fate | 100.0% | 16.9 (15.2 to 18.9) | 3084 (2386 to 3900) | 3.6 (3.6 to 3.6) 100%; 9.9 (9.9 to 10.0) 100%; 15.9 (15.7 to 16.2) 85% | 1577 (1275 to 2035) | 65 (8 to 145) |
| b:Bard | 100.0% | 14.6 (10.3 to 17.7) | 1661 (271 to 1985) | 11.7 (11.7 to 12.0) 84% | 593 (429 to 819) | 0 (0 to 0) |
| b:Nunu & Willump | 100.0% | 11.4 (7.4 to 14.7) | 1779 (697 to 3079) | 5.7 (5.7 to 5.7) 100%; 13.2 (13.2 to 13.2) 31% | 1872 (1566 to 2345) | 0 (0 to 0) |
| b:Smeech | 100.0% | 13.9 (7.4 to 15.5) | 2776 (1348 to 3285) | 4.0 (4.0 to 4.0) 100%; 10.8 (9.4 to 10.9) 87% | 1691 (1359 to 2187) | 699 (359 to 766) |
| b:Dr. Mundo | 100.0% | 13.7 (12.3 to 14.9) | 2238 (1811 to 2737) | 5.4 (3.4 to 5.7) 100%; 12.5 (10.6 to 13.4) 90% | 10407 (8928 to 12692) | 2455 (1944 to 2735) |
| b:Leona | 100.0% | 7.9 (6.4 to 9.3) | 837 (742 to 977) | 3.5 (2.9 to 4.5) 100% | 4919 (4585 to 5861) | 891 (891 to 891) |
| b:Vi | 100.0% | 10.7 (7.4 to 14.8) | 1518 (1285 to 2970) | 4.0 (4.0 to 4.0) 100%; 11.5 (11.5 to 12.6) 36% | 1848 (1512 to 2411) | 921 (880 to 1858) |
| b:Galio | 100.0% | 9.0 (6.8 to 11.1) | 355 (242 to 436) | 6.3 (3.0 to 7.9) 97% | 1569 (1357 to 1942) | 632 (632 to 632) |
| b:Jax | 100.0% | 6.9 (3.3 to 9.8) | 412 (201 to 643) | 2.6 (2.6 to 2.6) 100%; 5.6 (5.6 to 5.6) 70%; 8.5 (8.3 to 9.1) 21% | 1346 (1146 to 1729) | 23 (12 to 49) |
| a:Pentakill Ghoul | 76.3% | 12.7 (6.9 to 16.8) | 105 (56 to 164) |  | 191 (101 to 234) | 0 (0 to 0) |
| a:Pentakill Ghoul | 54.7% | 13.8 (11.5 to 17.2) | 103 (33 to 166) |  | 190 (78 to 237) | 0 (0 to 0) |
| a:Pentakill Ghoul | 46.7% | 14.4 (11.8 to 17.4) | 71 (0 to 151) |  | 174 (35 to 229) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c2 100% | a r2c2 100% | a r2c2 100% |
| a:Viego | a r3c4 100% | a r2c4 100% | a r2c4 100% |
| a:Karthus | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | a r2c5 50%, b r1c2 50% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r4c2 100% | a r3c2 100% | a r2c1 100% |
| a:Yorick | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Garen | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Jhin | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Twisted Fate | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Bard | b r4c1 100% | b r4c1 100% | b r4c1 100% |
| b:Nunu & Willump | b r2c6 100% | b r2c5 100% | b r1c5 100% |
| b:Smeech | b r2c5 100% | b r1c6 100% | a r1c2 100% |
| b:Dr. Mundo | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Leona | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Vi | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Galio | a r1c7 100% | a r1c7 100% | a r1c7 100% |
| b:Jax | b r1c3 100% | b r1c3 100% | b r1c3 100% |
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

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 20.3 (18.9 to 22.4)s.

Survivors: a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser 35.2%; a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Pentakill Ghoul 25.7%; a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 11.2%; a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser 4.8%; a Olaf+Karthus+Nidalee+Mel+Rell+Yorick+Garen+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 4.2%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 3.5% | 18.6 (17.2 to 21.2) | 912 (594 to 1362) |  | 899 (612 to 1362) | 303 (239 to 1431) |
| a:Viego | 99.5% | 10.7 (9.0 to 13.5) | 1015 (701 to 1411) | 4.2 (4.2 to 4.2) 100%; 9.7 (9.7 to 9.8) 87% | 951 (938 to 981) | 0 (0 to 0) |
| a:Karthus | 3.8% | 15.0 (13.9 to 17.4) | 1987 (1372 to 3066) | 6.2 (6.2 to 6.2) 100%; 14.7 (13.4 to 14.8) 98% | 123 (40 to 389) | 0 (0 to 0) |
| a:Nidalee | 1.0% | 14.0 (13.3 to 14.4) | 14884 (12586 to 17014) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 6.1) 100%; 8.9 (8.9 to 10.1) 100%; 11.9 (11.6 to 13.5) 100%; 14.7 (14.3 to 16.3) 99%; 17.5 (16.2 to 19.6) 94% | 1193 (721 to 2493) | 1446 (630 to 3189) |
| a:Mel | 0.2% | 17.6 (17.6 to 17.6) | 6859 (5160 to 8174) | 3.2 (2.9 to 3.6) 100%; 8.1 (7.7 to 8.7) 100%; 12.9 (12.4 to 13.6) 100%; 18.2 (17.3 to 19.3) 97% | 11 (0 to 456) | 946 (623 to 1248) |
| a:Rell | 0.0% |  | 2466 (1724 to 3746) | 7.2 (6.3 to 7.9) 100%; 17.0 (14.2 to 19.7) 74% | 2522 (1455 to 5089) | 2080 (896 to 2208) |
| a:Yorick | 0.0% |  | 1168 (925 to 1357) | 8.1 (7.7 to 8.1) 100% | 1665 (1238 to 1921) | 926 (817 to 986) |
| a:Garen | 82.7% | 13.7 (13.0 to 18.6) | 1317 (1115 to 1637) | 1.2 (1.1 to 1.6) 100%; 6.0 (5.8 to 6.4) 100%; 10.5 (9.2 to 12.0) 100% | 11148 (9135 to 11686) | 3639 (3556 to 4192) |
| a:Mordekaiser | 0.5% | 19.5 (18.3 to 19.8) | 11485 (9627 to 13695) | 6.7 (6.7 to 7.2) 100% | 5239 (3143 to 6494) | 4800 (3139 to 5892) |
| b:Nasus | 100.0% | 14.1 (6.8 to 17.3) | 940 (325 to 1181) | 5.4 (3.5 to 6.4) 100% | 3840 (2646 to 4862) | 1070 (179 to 1346) |
| b:Lillia | 100.0% | 9.5 (6.0 to 15.3) | 256 (85 to 497) | 7.7 (4.0 to 8.3) 95% | 2284 (1910 to 3757) | 287 (287 to 428) |
| b:Kennen | 100.0% | 16.4 (10.4 to 18.8) | 1361 (952 to 1586) |  | 5597 (4206 to 6837) | 0 (0 to 0) |
| b:Vi | 100.0% | 15.6 (11.5 to 19.0) | 5980 (3003 to 7582) | 4.2 (4.2 to 4.2) 100%; 12.3 (11.7 to 13.0) 87% | 4028 (3017 to 5180) | 5872 (4763 to 6104) |
| b:Dr. Mundo | 100.0% | 11.4 (9.3 to 14.3) | 1614 (1220 to 2364) | 4.0 (3.0 to 4.5) 100%; 10.7 (9.2 to 12.5) 59% | 7775 (6298 to 10314) | 1278 (913 to 1715) |
| b:Seraphine | 100.0% | 19.4 (7.9 to 21.9) | 2771 (1181 to 3485) | 4.2 (4.2 to 4.2) 100%; 10.8 (10.8 to 10.8) 94%; 17.3 (17.3 to 17.3) 80% | 1164 (951 to 1590) | 0 (0 to 0) |
| b:Leona | 100.0% | 19.1 (14.9 to 21.0) | 980 (795 to 1185) | 7.5 (5.7 to 7.5) 100%; 17.7 (13.1 to 19.8) 92% | 5637 (4212 to 7189) | 1938 (922 to 1938) |
| b:Alune | 100.0% | 19.8 (16.1 to 22.1) | 1327 (674 to 1619) | 6.1 (6.1 to 6.1) 100%; 15.8 (15.8 to 16.3) 96% | 916 (697 to 1224) | 0 (0 to 0) |
| b:Jax | 100.0% | 15.5 (12.2 to 18.5) | 5043 (3584 to 6667) | 2.9 (2.9 to 2.9) 100%; 4.7 (4.7 to 4.7) 100%; 6.5 (6.5 to 6.5) 100%; 8.5 (8.5 to 9.0) 100%; 10.1 (10.1 to 10.6) 100%; 11.7 (11.7 to 12.2) 97%; 13.2 (13.2 to 13.7) 88% | 8207 (5918 to 10876) | 1758 (1284 to 2490) |
| b:Rakan | 100.0% | 13.7 (9.1 to 15.6) | 1669 (840 to 1835) | 6.2 (6.2 to 6.2) 100%; 12.6 (12.4 to 12.9) 60% | 3132 (2589 to 3989) | 990 (990 to 990) |
| b:K'Sante | 100.0% | 9.6 (7.1 to 14.3) | 211 (155 to 291) | 7.3 (4.7 to 7.3) 99% | 4119 (3529 to 5395) | 749 (749 to 749) |
| b:Rakan | 100.0% | 12.8 (7.0 to 16.2) | 255 (37 to 529) | 6.5 (6.5 to 6.9) 96%; 12.5 (12.5 to 13.3) 51% | 1793 (1378 to 2515) | 495 (495 to 495) |
| b:Rakan | 100.0% | 8.9 (6.0 to 14.1) | 202 (30 to 273) | 6.5 (6.5 to 7.0) 91% | 1603 (1237 to 2123) | 495 (495 to 495) |
| a:Pentakill Ghoul | 79.0% | 14.0 (8.5 to 18.0) | 77 (22 to 126) |  | 248 (79 to 317) | 0 (0 to 0) |
| a:Pentakill Ghoul | 72.8% | 14.8 (12.1 to 18.7) | 81 (28 to 126) |  | 249 (57 to 322) | 0 (0 to 0) |
| a:Pentakill Ghoul | 63.0% | 15.1 (13.5 to 19.1) | 77 (18 to 122) |  | 242 (17 to 320) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r4c3 100% | a r3c3 100% | a r3c3 100% |
| a:Viego | a r3c3 100% | a r2c3 100% | a r2c3 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c5 33%, b r1c2 30%, b r3c3 21% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r2c4 100% | a r2c4 100% | a r2c4 100% |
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
| b:Rakan | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:K'Sante | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Rakan | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Rakan | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |

## 6-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 20.0 (18.4 to 21.5)s.

Survivors: a Viego+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser 16.7%; a Viego+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Pentakill Ghoul 13.3%; a Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser 8.3%; a Viego+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Pentakill Ghoul+Pentakill Ghoul 7.5%; a Olaf+Viego+Karthus+Nidalee+Mel+Rell+Yorick+Mordekaiser+Pentakill Ghoul 5.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Olaf | 64.5% | 15.9 (14.5 to 19.6) | 926 (534 to 1358) |  | 1371 (569 to 1661) | 1045 (294 to 1105) |
| a:Viego | 37.3% | 16.6 (13.9 to 18.9) | 1910 (1262 to 2317) | 4.2 (4.2 to 4.2) 100%; 9.3 (9.3 to 9.9) 100%; 14.5 (14.5 to 16.0) 90% | 805 (615 to 975) | 0 (0 to 0) |
| a:Karthus | 10.3% | 15.2 (14.2 to 16.1) | 2156 (1312 to 3661) | 6.2 (6.2 to 6.2) 100%; 14.4 (13.4 to 17.6) 94% | 232 (150 to 434) | 0 (0 to 0) |
| a:Nidalee | 10.0% | 17.5 (14.4 to 18.2) | 13789 (11061 to 16375) | 1.5 (1.5 to 1.5) 100%; 4.3 (4.3 to 4.3) 100%; 6.1 (6.1 to 6.1) 100%; 8.9 (8.9 to 10.1) 100%; 11.9 (11.6 to 13.5) 100%; 14.7 (14.3 to 16.2) 98%; 18.4 (16.3 to 19.9) 82% | 1677 (916 to 2567) | 1881 (780 to 3173) |
| a:Mel | 0.0% |  | 5951 (4840 to 8007) | 3.2 (2.9 to 3.6) 100%; 8.8 (8.1 to 9.1) 100%; 13.6 (12.7 to 14.7) 100%; 19.1 (17.7 to 20.4) 69% | 76 (50 to 118) | 708 (513 to 1123) |
| a:Rell | 0.2% | 18.5 (18.5 to 18.5) | 3458 (2141 to 4826) | 5.7 (5.6 to 6.0) 100%; 14.4 (12.9 to 18.1) 94% | 4389 (2533 to 7393) | 2016 (896 to 3328) |
| a:Yorick | 11.8% | 16.7 (14.9 to 20.5) | 1449 (1071 to 1901) | 7.2 (7.2 to 7.4) 100%; 16.6 (13.8 to 19.1) 39% | 1993 (1216 to 4522) | 806 (699 to 1952) |
| a:Garen | 100.0% | 10.4 (8.9 to 10.5) | 1433 (1074 to 1587) | 1.6 (1.6 to 1.6) 100%; 5.5 (5.2 to 5.6) 100%; 8.6 (7.9 to 9.0) 84% | 11403 (10537 to 11826) | 3837 (3303 to 3849) |
| a:Mordekaiser | 0.0% |  | 10917 (8650 to 13458) | 7.2 (6.7 to 7.2) 100% | 1559 (1234 to 2198) | 1617 (1280 to 2365) |
| b:Nasus | 100.0% | 11.3 (6.0 to 15.0) | 795 (190 to 958) | 5.4 (3.5 to 5.4) 100% | 3926 (2734 to 4959) | 1003 (100 to 1215) |
| b:Lillia | 100.0% | 7.1 (6.0 to 9.0) | 211 (79 to 244) | 6.6 (3.6 to 6.9) 94% | 2719 (2071 to 3139) | 287 (0 to 428) |
| b:Kennen | 100.0% | 17.0 (10.3 to 19.4) | 1412 (897 to 1620) |  | 5609 (4089 to 6812) | 0 (0 to 0) |
| b:Vi | 100.0% | 14.7 (11.8 to 17.8) | 5614 (3052 to 7205) | 4.2 (4.2 to 4.2) 100%; 12.1 (11.7 to 12.7) 93% | 3956 (3224 to 5296) | 5795 (4842 to 6075) |
| b:Dr. Mundo | 100.0% | 10.4 (9.5 to 13.5) | 1600 (1341 to 2445) | 3.9 (3.0 to 4.5) 100%; 10.3 (9.4 to 10.8) 60% | 7557 (6430 to 10048) | 1278 (913 to 1622) |
| b:Seraphine | 100.0% | 19.7 (17.3 to 21.3) | 3539 (3046 to 4235) | 3.7 (3.7 to 3.7) 100%; 9.4 (9.4 to 9.5) 100%; 15.0 (15.0 to 15.1) 97%; 20.2 (20.2 to 20.2) 28% | 1101 (864 to 1460) | 0 (0 to 0) |
| b:K'Sante | 100.0% | 17.1 (10.4 to 20.0) | 459 (269 to 594) | 15.3 (6.7 to 18.3) 99% | 4140 (3534 to 5200) | 749 (749 to 749) |
| b:Leona | 100.0% | 13.5 (11.0 to 16.3) | 612 (478 to 809) | 8.5 (4.2 to 10.1) 100%; 14.1 (12.1 to 15.6) 34% | 5368 (4186 to 8013) | 829 (829 to 1659) |
| b:Alune | 100.0% | 19.6 (16.3 to 21.4) | 1262 (616 to 1517) | 6.1 (6.1 to 6.1) 100%; 15.8 (15.8 to 16.6) 96% | 894 (720 to 1229) | 0 (0 to 0) |
| b:Rakan | 100.0% | 9.9 (8.0 to 14.5) | 972 (907 to 1833) | 6.2 (6.2 to 6.2) 100% | 2783 (2383 to 3618) | 990 (990 to 990) |
| b:Jax | 100.0% | 15.6 (13.4 to 18.8) | 5079 (3781 to 6626) | 1.6 (1.6 to 1.6) 100%; 3.5 (3.5 to 3.5) 100%; 5.3 (5.3 to 5.3) 100%; 7.0 (7.0 to 7.0) 100%; 8.6 (8.6 to 9.0) 100%; 10.3 (10.3 to 10.8) 100%; 12.0 (12.0 to 12.7) 97% | 7176 (6281 to 9050) | 1576 (1320 to 2114) |
| b:Rakan | 100.0% | 8.5 (6.9 to 10.9) | 231 (82 to 272) | 6.5 (6.5 to 6.5) 95% | 1551 (1280 to 2053) | 495 (495 to 495) |
| b:Rakan | 100.0% | 8.5 (6.3 to 13.9) | 224 (36 to 267) | 6.5 (6.5 to 6.5) 92% | 1652 (1359 to 2114) | 495 (495 to 495) |
| a:Pentakill Ghoul | 82.7% | 11.5 (7.2 to 17.2) | 62 (19 to 116) |  | 249 (108 to 364) | 0 (0 to 0) |
| a:Pentakill Ghoul | 70.5% | 13.8 (10.5 to 17.5) | 64 (0 to 117) |  | 242 (65 to 342) | 0 (0 to 0) |
| a:Pentakill Ghoul | 63.7% | 14.8 (11.9 to 18.1) | 64 (0 to 120) |  | 231 (41 to 331) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Olaf | a r3c2 100% | a r2c1 100% | a r2c1 100% |
| a:Viego | a r3c3 100% | a r2c2 100% | a r2c2 100% |
| a:Karthus | a r4c4 100% | a r4c4 100% | a r4c4 100% |
| a:Nidalee | a r4c7 100% | a r4c7 100% | b r1c2 44%, b r2c4 32%, a r2c7 12% |
| a:Mel | a r4c6 100% | a r4c6 100% | a r4c6 100% |
| a:Rell | a r2c4 100% | a r2c4 100% | a r2c4 100% |
| a:Yorick | a r2c3 100% | a r2c3 100% | a r2c3 100% |
| a:Garen | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Mordekaiser | a r2c6 100% | a r2c6 100% | a r2c6 100% |
| b:Nasus | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| b:Lillia | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| b:Kennen | a r1c2 100% | a r1c2 100% | a r1c2 100% |
| b:Vi | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Dr. Mundo | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| b:Seraphine | b r3c7 100% | b r3c7 100% | b r3c7 100% |
| b:K'Sante | b r3c1 100% | b r3c2 100% | b r1c5 100% |
| b:Leona | b r3c2 100% | b r2c1 100% | a r1c7 100% |
| b:Alune | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Rakan | b r1c1 100% | b r1c1 100% | b r1c1 100% |
| b:Jax | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Rakan | b r2c3 100% | b r2c3 100% | b r2c3 100% |
| b:Rakan | b r2c2 100% | b r2c2 100% | b r2c2 100% |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |
| a:Pentakill Ghoul |  |  |  |