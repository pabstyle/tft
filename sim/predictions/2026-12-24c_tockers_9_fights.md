# agrim's Lulu Tocker's run: 9 fights predicted before any result

**Not used as a test** (agrim, December 24): Tocker's runs are only footage of agrim's own units. Kept as a record, and not scored.

Saved before any result, path or cast time was read. 600 runs per fight. Commit 58e7187, code checksum 75bc2672, copy in `frozen/9_fights_75bc2672.tgz`. Run one with `RUNS=600 node predictions/predict.mjs <round> x tockers_2026-12-24c`.

**Known when this was saved.** Only that agrim won all 18 fights of the K/DA run, the other new recording. The sim had given them 0% in 2-3 there, against the same enemy as in 2-3 here. Nothing was changed because of it.

**Left out:** 1-8, because the sim has no Pentakill Ghouls. **Less sure inputs:** Renata Glasc and Katarina in 2-4 and 2-5 are named from price, traits and model. In 2-5 the board is hidden for about 15s, so only its winner may be readable. The enemy teams were used to tune the walking rules, as in the K/DA run.

| Round | agrim wins | Length, s |
|---|---|---|
| 1-6 | 100.0% | 14.5 (13.7 to 14.7) |
| 1-7 | 100.0% | 22.5 (22.1 to 22.8) |
| 1-9 | 100.0% | 18.2 (17.3 to 18.4) |
| 1-10 | 100.0% | 12.8 (12.7 to 13.1) |
| 2-1 | 100.0% | 23.2 (22.7 to 23.8) |
| 2-2 | 46.8% | 19.3 (16.3 to 22.6) |
| 2-3 | 0.0% | 24.0 (22.0 to 27.6) |
| 2-4 | 85.7% | 22.4 (21.9 to 25.5) |
| 2-5 | 100.0% | 7.2 (6.8 to 7.8) |

## What Lulu casts, and on whom

The sim gives Whimsy first, to the ally who has dealt the most damage, then Wild Growth to the ally with the lowest share of Health left, and so on in turn. All of that is a guess, so this is the test of it. 300 runs a fight, casts seen in at least a fifth of them (`node predictions/lulu.mjs`).

| Round | Cast | When, s | Effect | Who gets it |
|---|---|---|---|---|
| 1-9 | 1 | 5.2 | Whimsy | Ziggs 100% |
| 1-9 | 2 | 10.0 | Wild Growth | Ekko 100% |
| 1-9 | 3 | 15.6 | Whimsy | Ziggs 100% |
| 1-10 | 1 | 5.2 | Whimsy | Ziggs 100% |
| 1-10 | 2 | 10.0 | Wild Growth | Kobuko 100% |
| 2-1 | 1 | 5.2 | Whimsy | Ziggs 100% |
| 2-1 | 2 | 10.0 | Wild Growth | Ekko 100% |
| 2-1 | 3 | 15.5 | Whimsy | Ziggs 100% |
| 2-1 | 4 | 20.0 | Wild Growth | Ekko 100% |
| 2-2 | 1 | 5.2 | Whimsy | Ziggs 99%, Yunara 1% |
| 2-2 | 2 | 10.0 | Wild Growth | Ekko 54%, Annie 46% |
| 2-2 | 3 | 15.9 | Whimsy | Ziggs 60%, Yunara 33%, Tristana 6% |
| 2-3 | 1 | 5.2 | Whimsy | Ziggs 100% |
| 2-3 | 2 | 10.0 | Wild Growth | Ekko 58%, Annie 42% |
| 2-3 | 3 | 15.5 | Whimsy | Ziggs 100% |

## 1-6

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 14.5 (13.7 to 14.7)s.

Survivors: a Ekko+Kobuko+Yunara+Ziggs 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 0.0% |  | 438 (408 to 473) | 11.3 (11.3 to 12.0) 100% | 1429 (1365 to 1487) | 937 (920 to 960) |
| a:Kobuko | 0.0% |  | 539 (481 to 578) | 11.2 (11.2 to 11.2) 100% | 140 (140 to 140) | 172 (129 to 172) |
| a:Yunara | 0.0% |  | 787 (705 to 837) | 3.3 (3.3 to 3.3) 100%; 12.3 (12.3 to 12.3) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Ziggs | 0.0% |  | 1298 (1282 to 1350) | 5.2 (5.2 to 5.2) 100%; 10.5 (10.5 to 10.5) 100%; 14.6 (14.6 to 14.6) 41% | 0 (0 to 0) | 0 (0 to 0) |
| b:Elise | 100.0% | 11.5 (11.5 to 11.8) | 327 (292 to 369) | 7.4 (7.3 to 7.4) 100% | 1518 (1470 to 1565) | 0 (0 to 0) |
| b:Katarina | 100.0% | 14.5 (13.7 to 14.7) | 1404 (1371 to 1449) | 5.3 (5.3 to 5.3) 100%; 10.9 (10.9 to 10.9) 100% | 424 (418 to 437) | 122 (107 to 126) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Kobuko | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Yunara | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ziggs | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| b:Elise | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Katarina | b r2c4 100% | b r1c5 100% | b r1c5 100% |

## 1-7

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 22.5 (22.1 to 22.8)s.

Survivors: a Ekko+Kobuko+Yunara+Ziggs 99.5%; a Kobuko+Yunara+Ziggs 0.5%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 0.5% | 20.6 (20.6 to 20.6) | 803 (759 to 847) | 9.1 (9.1 to 10.0) 100% | 3300 (3154 to 3421) | 1561 (1512 to 1598) |
| a:Kobuko | 0.0% |  | 816 (765 to 893) | 9.9 (9.9 to 9.9) 100% | 291 (291 to 291) | 345 (345 to 345) |
| a:Yunara | 0.0% |  | 1674 (1593 to 1748) | 3.3 (3.3 to 3.3) 100%; 13.6 (13.3 to 13.6) 100%; 22.1 (21.9 to 22.3) 100% | 31 (0 to 31) | 0 (0 to 0) |
| a:Ziggs | 0.0% |  | 2425 (2401 to 2493) | 5.2 (5.2 to 5.2) 100%; 10.5 (10.5 to 10.5) 100%; 15.1 (14.8 to 15.2) 100%; 20.2 (19.9 to 20.2) 100% | 31 (31 to 62) | 0 (0 to 0) |
| b:Kobuko | 100.0% | 11.7 (11.4 to 11.8) | 407 (373 to 456) | 4.9 (4.9 to 4.9) 100% | 1070 (1063 to 1083) | 324 (324 to 324) |
| b:Lulu | 100.0% | 16.1 (15.8 to 16.1) | 253 (241 to 271) | 5.1 (5.1 to 5.1) 100%; 9.8 (9.8 to 9.8) 100%; 15.6 (15.6 to 15.6) 100% | 268 (255 to 280) | 0 (0 to 0) |
| b:Ziggs | 100.0% | 20.1 (19.8 to 20.2) | 1952 (1850 to 2006) | 5.4 (5.4 to 5.4) 100%; 9.9 (9.9 to 9.9) 100%; 15.8 (15.8 to 15.8) 100% | 272 (265 to 281) | 0 (0 to 0) |
| b:Tristana | 100.0% | 22.5 (22.1 to 22.8) | 1141 (1117 to 1173) | 6.7 (6.7 to 6.7) 100%; 15.6 (15.6 to 15.6) 100% | 227 (223 to 240) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Kobuko | a r1c3 100% | b r1c5 100% | b r1c5 100% |
| a:Yunara | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ziggs | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| b:Kobuko | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Lulu | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Ziggs | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Tristana | b r4c3 100% | b r4c3 100% | b r4c3 100% |

## 1-9

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 18.2 (17.3 to 18.4)s.

Survivors: a Ekko+Kobuko+Ziggs+Tristana+Lulu 57.3%; a Ekko+Kobuko+Yunara+Ziggs+Tristana+Lulu 42.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 0.0% |  | 615 (570 to 659) | 8.1 (8.1 to 8.1) 100% | 3014 (2656 to 3334) | 1327 (1187 to 1453) |
| a:Kobuko | 0.0% |  | 641 (593 to 689) | 11.4 (11.4 to 12.7) 100% | 61 (61 to 61) | 153 (153 to 153) |
| a:Yunara | 57.3% | 12.4 (12.4 to 12.4) | 700 (647 to 1031) | 3.5 (3.5 to 3.5) 100%; 13.6 (13.4 to 13.7) 43% | 238 (0 to 238) | 0 (0 to 0) |
| a:Ziggs | 0.0% |  | 2542 (2323 to 2801) | 4.9 (4.9 to 4.9) 100%; 8.8 (8.8 to 8.8) 100%; 13.3 (13.2 to 13.6) 100%; 17.3 (17.3 to 17.4) 58% | 0 (0 to 113) | 0 (0 to 0) |
| a:Tristana | 0.0% |  | 1158 (922 to 1204) | 6.7 (6.7 to 6.7) 100%; 15.6 (15.6 to 15.9) 100% | 0 (0 to 25) | 0 (0 to 0) |
| a:Lulu | 0.0% |  | 445 (415 to 475) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100%; 15.1 (15.0 to 15.9) 100% | 51 (25 to 51) | 0 (0 to 0) |
| b:Taric | 100.0% | 10.9 (10.8 to 10.9) | 263 (236 to 290) | 6.1 (6.1 to 6.1) 100% | 1032 (1026 to 1046) | 791 (789 to 795) |
| b:Renekton | 100.0% | 11.9 (11.8 to 12.2) | 379 (363 to 409) | 5.4 (5.1 to 6.0) 100% | 1009 (996 to 1027) | 100 (94 to 116) |
| b:Syndra | 100.0% | 14.0 (13.6 to 14.1) | 592 (582 to 602) | 4.7 (4.7 to 4.7) 100%; 11.1 (11.1 to 11.1) 100% | 215 (209 to 224) | 0 (0 to 0) |
| b:Zoe | 100.0% | 17.6 (16.5 to 18.3) | 1475 (778 to 1673) | 10.7 (10.7 to 10.7) 100% | 245 (218 to 280) | 0 (0 to 0) |
| b:Ashe | 100.0% | 18.2 (17.3 to 18.4) | 823 (778 to 863) | 4.7 (4.7 to 4.7) 100%; 18.1 (18.1 to 18.1) 57% | 171 (161 to 210) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Kobuko | a r1c4 51%, a r1c3 49% | a r1c4 100% | a r1c4 100% |
| a:Yunara | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Ziggs | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Tristana | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| a:Lulu | a r4c5 100% | a r4c5 100% | a r4c5 100% |
| b:Taric | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Renekton | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Syndra | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Zoe | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Ashe | b r4c3 100% | b r4c3 100% | b r4c3 100% |

## 1-10

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 12.8 (12.7 to 13.1)s.

Survivors: a Kobuko+Ekko+Lulu+Tristana+Yunara+Ziggs 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kobuko | 0.0% |  | 393 (353 to 424) | 7.5 (6.2 to 7.5) 100% | 328 (315 to 346) | 274 (274 to 319) |
| a:Ekko | 0.0% |  | 432 (408 to 467) | 10.4 (10.4 to 10.4) 100% | 1693 (1659 to 1762) | 981 (967 to 1007) |
| a:Lulu | 0.0% |  | 243 (229 to 265) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Tristana | 0.0% |  | 401 (378 to 429) | 6.7 (6.7 to 6.7) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Yunara | 0.0% |  | 593 (551 to 625) | 3.3 (3.3 to 3.3) 100%; 12.3 (12.3 to 12.3) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Ziggs | 0.0% |  | 1451 (1391 to 1461) | 4.9 (4.9 to 4.9) 100%; 8.8 (8.8 to 8.8) 100%; 12.6 (12.6 to 12.6) 98% | 0 (0 to 0) | 0 (0 to 0) |
| b:Briar | 100.0% | 12.8 (12.7 to 13.1) | 2449 (2383 to 2522) | 3.3 (3.3 to 3.3) 100%; 8.9 (8.9 to 8.9) 100% | 2537 (2520 to 2569) | 322 (322 to 322) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kobuko | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Ekko | b r1c3 100% | b r2c3 100% | b r2c3 100% |
| a:Lulu | a r3c1 100% | a r3c1 100% | a r3c1 100% |
| a:Tristana | a r3c2 100% | a r3c2 100% | a r3c2 100% |
| a:Yunara | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ziggs | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Briar | b r2c4 100% | b r2c4 100% | b r2c4 100% |

## 2-1

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 23.2 (22.7 to 23.8)s.

Survivors: a Ekko+Lulu+Tristana+Yunara+Ziggs 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kobuko | 100.0% | 6.3 (5.7 to 6.3) | 213 (158 to 244) | 3.9 (3.9 to 3.9) 100% | 526 (435 to 543) | 135 (90 to 135) |
| a:Ekko | 0.0% |  | 703 (659 to 752) | 14.4 (11.8 to 14.4) 100% | 2486 (2396 to 2685) | 1478 (1450 to 1512) |
| a:Lulu | 0.0% |  | 613 (580 to 649) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100%; 15.0 (15.0 to 15.7) 100%; 19.5 (19.5 to 20.2) 100% | 48 (48 to 48) | 0 (0 to 0) |
| a:Tristana | 0.0% |  | 1170 (1132 to 1216) | 6.7 (6.7 to 6.7) 100%; 15.6 (15.6 to 15.6) 100% | 48 (48 to 48) | 0 (0 to 0) |
| a:Yunara | 0.0% |  | 1447 (1381 to 1535) | 3.3 (3.3 to 3.3) 100%; 12.3 (12.3 to 12.3) 100%; 21.6 (20.8 to 21.8) 100% | 42 (42 to 42) | 0 (0 to 0) |
| a:Ziggs | 0.0% |  | 5647 (5367 to 5804) | 4.1 (4.1 to 4.1) 100%; 7.3 (7.3 to 7.3) 100%; 10.6 (10.6 to 10.6) 100%; 13.2 (13.2 to 13.2) 100%; 16.2 (16.2 to 16.3) 100%; 18.8 (18.8 to 18.9) 100%; 22.0 (21.7 to 22.1) 100% | 42 (42 to 42) | 0 (0 to 0) |
| b:Nasus | 100.0% | 14.0 (13.6 to 14.0) | 525 (490 to 560) | 4.9 (4.5 to 5.1) 100% | 2162 (2098 to 2209) | 1444 (1403 to 1456) |
| b:Nasus | 100.0% | 20.7 (19.9 to 21.2) | 741 (685 to 795) | 7.7 (7.4 to 8.1) 100%; 17.3 (17.1 to 17.4) 100% | 2123 (2075 to 2166) | 1708 (1612 to 1825) |
| b:Yuumi | 100.0% | 23.2 (22.7 to 23.8) | 3274 (3159 to 3316) | 0.7 (0.7 to 0.7) 100%; 3.2 (3.2 to 3.2) 100%; 5.8 (5.8 to 5.8) 100%; 8.4 (8.4 to 8.4) 100%; 11.0 (11.0 to 11.0) 100%; 13.6 (13.6 to 13.6) 100%; 16.2 (16.2 to 16.2) 100% | 432 (414 to 461) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kobuko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Ekko | a r1c6 100% | a r1c6 100% | a r1c6 100% |
| a:Lulu | a r3c1 100% | a r3c1 100% | a r3c1 100% |
| a:Tristana | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Yunara | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ziggs | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Nasus | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| b:Nasus | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Yuumi | b r3c4 100% | b r3c4 100% | b r3c4 100% |

## 2-2

Win odds: a 46.8%, b 53.2%, draw 0.0%. Length 19.3 (16.3 to 22.6)s.

Survivors: b Lux+Lux+Lux+Lux+Lux+Lux+Lux 21.5%; a Lulu+Ziggs 15.7%; a Lulu+Yunara+Ziggs 11.8%; b Lux+Lux+Lux 9.0%; b Lux+Lux+Lux+Lux 8.8%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Ekko | 95.3% | 12.6 (12.5 to 15.4) | 383 (345 to 545) | 5.8 (5.8 to 6.3) 100% | 6521 (6046 to 7333) | 1425 (1399 to 1795) |
| a:Kobuko | 100.0% | 3.4 (3.1 to 5.5) | 127 (95 to 195) | 3.4 (3.4 to 4.5) 44% | 457 (417 to 555) | 0 (0 to 149) |
| a:Annie | 100.0% | 9.0 (7.5 to 11.7) | 185 (100 to 266) | 7.8 (7.4 to 7.8) 53% | 1156 (759 to 1345) | 375 (0 to 375) |
| a:Lulu | 59.3% | 16.9 (16.3 to 22.6) | 329 (231 to 508) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.9) 100%; 15.4 (15.0 to 15.8) 98%; 19.9 (19.5 to 20.7) 21% | 230 (42 to 307) | 0 (0 to 0) |
| a:Tristana | 86.2% | 15.9 (15.3 to 19.1) | 733 (665 to 1275) | 6.7 (6.7 to 6.7) 100%; 16.4 (15.6 to 16.8) 40% | 238 (83 to 311) | 0 (0 to 0) |
| a:Yunara | 72.3% | 16.5 (13.4 to 19.3) | 1537 (992 to 2382) | 3.3 (3.3 to 3.3) 100%; 13.2 (12.9 to 14.0) 97% | 238 (32 to 298) | 0 (0 to 0) |
| a:Ziggs | 61.7% | 13.4 (12.5 to 19.1) | 2867 (1259 to 4090) | 4.1 (4.1 to 4.1) 100%; 7.3 (7.3 to 7.4) 100%; 10.6 (10.5 to 11.2) 100%; 14.0 (13.7 to 14.6) 63%; 17.0 (16.6 to 17.6) 56% | 350 (160 to 411) | 0 (0 to 0) |
| b:Kennen | 100.0% | 6.0 (5.8 to 6.9) | 126 (112 to 144) |  | 1391 (1336 to 1479) | 0 (0 to 0) |
| b:Kennen | 100.0% | 10.6 (9.0 to 11.3) | 219 (183 to 265) |  | 1330 (1218 to 1474) | 0 (0 to 0) |
| b:Lux | 51.2% | 15.6 (14.7 to 20.5) | 553 (476 to 969) | 4.7 (4.7 to 4.7) 100%; 10.8 (10.8 to 10.8) 100%; 17.1 (15.8 to 17.2) 38% | 165 (68 to 209) | 0 (0 to 0) |
| b:Lux | 73.5% | 14.1 (12.8 to 16.6) | 941 (762 to 1286) | 2.2 (2.2 to 2.2) 100%; 7.0 (7.0 to 7.0) 100%; 11.7 (10.7 to 11.7) 100%; 15.4 (15.1 to 16.4) 34% | 168 (44 to 195) | 0 (0 to 0) |
| b:Lux | 76.3% | 12.4 (12.0 to 15.0) | 1152 (809 to 1701) | 1.2 (1.2 to 1.2) 100%; 4.6 (4.6 to 4.6) 100%; 8.1 (7.8 to 8.1) 100%; 11.6 (11.2 to 11.6) 99%; 15.0 (14.4 to 15.0) 38% | 173 (131 to 228) | 0 (0 to 0) |
| b:Lux | 67.5% | 14.5 (13.7 to 16.5) | 1727 (1531 to 2340) | 0.7 (0.7 to 0.7) 100%; 3.5 (3.5 to 3.5) 100%; 6.6 (6.2 to 6.6) 100%; 9.7 (9.3 to 9.7) 100%; 12.9 (12.5 to 12.9) 100%; 15.6 (15.2 to 16.1) 40% | 166 (0 to 239) | 0 (0 to 0) |
| b:Lux | 50.8% | 17.8 (16.3 to 20.5) | 1786 (1612 to 2391) | 1.2 (1.2 to 1.2) 100%; 4.6 (4.6 to 4.6) 100%; 8.1 (7.8 to 8.1) 100%; 11.6 (11.2 to 11.6) 100%; 14.7 (14.4 to 15.0) 100%; 18.2 (17.7 to 18.8) 41% | 161 (0 to 230) | 0 (0 to 0) |
| b:Lux | 54.7% | 18.6 (17.5 to 22.0) | 1338 (1003 to 1709) | 2.2 (2.2 to 2.2) 100%; 7.0 (6.0 to 7.0) 100%; 11.7 (10.7 to 11.7) 100%; 15.4 (15.4 to 16.4) 100% | 166 (0 to 252) | 0 (0 to 0) |
| b:Lux | 54.7% | 18.2 (16.8 to 20.2) | 783 (535 to 983) | 4.7 (4.7 to 5.0) 100%; 10.8 (10.8 to 11.2) 100%; 17.1 (16.2 to 17.5) 70% | 165 (0 to 219) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Ekko | a r1c4 100% | a r1c4 100% | a r1c4 100% |
| a:Kobuko | a r1c5 100% | a r1c5 100% | a r1c5 100% |
| a:Annie | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Lulu | a r3c1 100% | a r3c1 100% | a r3c1 100% |
| a:Tristana | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Yunara | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ziggs | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Kennen | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| b:Kennen | b r1c3 100% | b r1c3 100% | b r1c3 100% |
| b:Lux | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Lux | b r4c6 100% | b r4c6 100% | b r4c6 100% |
| b:Lux | b r4c5 100% | b r4c5 100% | b r4c5 100% |
| b:Lux | b r4c4 100% | b r4c4 100% | b r4c4 100% |
| b:Lux | b r4c3 100% | b r4c3 100% | b r4c3 100% |
| b:Lux | b r4c2 100% | b r4c2 100% | b r4c2 100% |
| b:Lux | b r4c1 100% | b r4c1 100% | b r4c1 100% |

## 2-3

Win odds: a 0.0%, b 100.0%, draw 0.0%. Length 24.0 (22.0 to 27.6)s.

Survivors: b Qiyana+Senna+Amumu 42.5%; b Senna+Amumu 39.8%; b Kennen+Qiyana+Senna+Amumu 17.7%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kobuko | 100.0% | 5.0 (4.1 to 5.0) | 158 (139 to 176) | 4.4 (3.5 to 4.4) 62% | 622 (569 to 665) | 67 (0 to 67) |
| a:Ekko | 100.0% | 16.0 (12.0 to 16.0) | 454 (387 to 497) | 10.5 (8.1 to 11.3) 100% | 5012 (4801 to 5496) | 1204 (1160 to 1284) |
| a:Annie | 100.0% | 10.5 (8.9 to 16.0) | 464 (414 to 643) | 7.7 (7.4 to 13.1) 100% | 1651 (1478 to 1851) | 438 (438 to 438) |
| a:Lulu | 100.0% | 18.7 (17.4 to 18.7) | 342 (280 to 511) | 4.7 (4.7 to 4.7) 100%; 9.5 (9.5 to 9.5) 100%; 15.0 (15.0 to 15.0) 100% | 242 (213 to 295) | 0 (0 to 0) |
| a:Tristana | 100.0% | 20.1 (18.8 to 20.1) | 1036 (950 to 1105) | 6.7 (6.7 to 6.7) 100%; 15.6 (15.6 to 15.6) 100% | 331 (201 to 461) | 0 (0 to 0) |
| a:Yunara | 100.0% | 21.1 (20.0 to 24.0) | 1499 (1286 to 1854) | 3.3 (3.3 to 3.3) 100%; 12.3 (12.3 to 12.3) 100%; 21.8 (21.8 to 22.5) 41% | 237 (202 to 464) | 0 (0 to 0) |
| a:Ziggs | 100.0% | 24.0 (22.0 to 27.6) | 6394 (6091 to 6960) | 4.1 (4.1 to 4.1) 100%; 7.3 (7.3 to 7.3) 100%; 10.5 (10.5 to 10.5) 100%; 13.2 (13.2 to 13.2) 100%; 16.1 (16.1 to 16.3) 100%; 20.4 (20.2 to 20.6) 100%; 23.1 (22.9 to 23.3) 82% | 400 (314 to 526) | 0 (0 to 0) |
| b:Ekko | 100.0% | 15.7 (15.3 to 16.2) | 928 (797 to 986) | 5.8 (5.4 to 5.9) 100%; 11.7 (11.6 to 11.8) 100% | 4450 (4389 to 4501) | 3776 (3736 to 3805) |
| b:Kennen | 82.3% | 16.8 (16.7 to 23.5) | 575 (505 to 1156) |  | 851 (640 to 1049) | 0 (0 to 0) |
| b:Qiyana | 39.8% | 19.5 (17.5 to 23.9) | 1695 (906 to 1972) | 5.0 (5.0 to 5.0) 100%; 10.0 (8.8 to 10.0) 100%; 14.6 (12.6 to 15.8) 100%; 20.9 (18.6 to 22.1) 76% | 441 (348 to 494) | 26 (0 to 82) |
| b:Senna | 0.0% |  | 8076 (6895 to 9090) | 3.2 (3.2 to 3.2) 100%; 7.2 (7.2 to 7.2) 100%; 11.2 (11.2 to 11.2) 100%; 15.1 (15.1 to 15.1) 100%; 19.1 (19.1 to 19.1) 100%; 23.1 (23.1 to 23.1) 82% | 0 (0 to 0) | 0 (0 to 0) |
| b:Amumu | 0.0% |  | 1025 (934 to 1264) | 17.3 (16.9 to 18.0) 100% | 2025 (1764 to 2946) | 373 (198 to 591) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kobuko | a r1c3 100% | a r1c3 100% | a r1c3 100% |
| a:Ekko | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Annie | a r2c2 100% | a r1c2 100% | a r1c2 100% |
| a:Lulu | a r3c1 100% | a r3c1 100% | a r3c1 100% |
| a:Tristana | a r4c1 100% | a r4c1 100% | a r4c1 100% |
| a:Yunara | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ziggs | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Ekko | b r1c6 100% | b r1c6 100% | b r1c6 100% |
| b:Kennen | b r1c7 100% | b r1c7 100% | b r1c7 100% |
| b:Qiyana | b r2c6 100% | b r2c5 100% | b r2c5 100% |
| b:Senna | b r4c7 100% | b r4c7 100% | b r4c7 100% |
| b:Amumu | b r1c2 100% | b r1c3 100% | b r1c4 100% |

## 2-4

Win odds: a 85.7%, b 14.3%, draw 0.0%. Length 22.4 (21.9 to 25.5)s.

Survivors: a Yunara+Ziggs 34.8%; a Renata Glasc+Yunara+Ziggs 29.3%; a Renata Glasc+Yunara 21.5%; b Yone+Training Dummy+Training Dummy 14.3%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Kobuko | 100.0% | 5.7 (5.7 to 5.7) | 255 (225 to 360) | 5.0 (4.3 to 5.1) 100% | 803 (721 to 842) | 66 (66 to 133) |
| a:Ekko | 100.0% | 15.3 (15.2 to 15.5) | 642 (593 to 677) | 11.0 (10.8 to 11.1) 100% | 5411 (5316 to 5535) | 1261 (1230 to 1298) |
| a:Annie | 100.0% | 8.5 (8.5 to 8.5) | 327 (286 to 366) | 4.9 (4.9 to 5.7) 100% | 2156 (1919 to 2285) | 438 (438 to 438) |
| a:Renata Glasc | 49.2% | 15.7 (15.7 to 22.2) | 1043 (875 to 1280) | 5.5 (5.5 to 5.5) 100%; 12.2 (12.2 to 12.6) 100%; 18.8 (18.8 to 19.2) 65% | 0 (0 to 442) | 0 (0 to 0) |
| a:Katarina | 100.0% | 8.7 (7.9 to 8.7) | 365 (341 to 379) | 5.7 (5.7 to 5.7) 100% | 335 (303 to 365) | 0 (0 to 0) |
| a:Yunara | 14.3% | 21.8 (21.5 to 22.2) | 2012 (1886 to 2588) | 3.3 (3.3 to 3.3) 100%; 12.3 (12.3 to 12.6) 100%; 21.2 (20.8 to 21.8) 100% | 0 (0 to 352) | 0 (0 to 0) |
| a:Ziggs | 35.8% | 18.3 (17.5 to 19.0) | 4156 (3249 to 4439) | 4.4 (4.4 to 4.5) 100%; 8.3 (8.3 to 8.5) 100%; 11.2 (11.2 to 11.3) 100%; 14.5 (14.5 to 14.6) 100%; 17.7 (17.6 to 17.8) 94%; 20.9 (20.6 to 21.5) 64% | 285 (68 to 357) | 0 (0 to 0) |
| b:Yone | 85.7% | 19.1 (18.5 to 20.7) | 5482 (5105 to 7467) | 4.3 (4.3 to 4.3) 100%; 9.8 (9.8 to 9.8) 100%; 14.4 (14.4 to 14.4) 100% | 2533 (2429 to 2801) | 1245 (1115 to 1780) |
| b:Yasuo | 100.0% | 15.7 (15.6 to 16.1) | 3552 (3290 to 3688) | 3.0 (3.0 to 3.0) 100%; 5.7 (5.7 to 5.7) 100%; 8.3 (8.3 to 8.3) 100%; 11.9 (11.9 to 11.9) 100%; 13.7 (13.7 to 13.7) 100% | 1761 (1730 to 1822) | 722 (692 to 759) |
| b:Training Dummy | 100.0% | 2.1 (2.1 to 2.3) | 0 (0 to 0) |  | 204 (194 to 220) | 0 (0 to 0) |
| b:Training Dummy | 100.0% | 11.2 (11.0 to 12.1) | 0 (0 to 0) |  | 214 (197 to 240) | 0 (0 to 0) |
| b:Training Dummy | 85.7% | 21.1 (20.5 to 23.1) | 0 (0 to 0) |  | 202 (88 to 275) | 0 (0 to 0) |
| b:Training Dummy | 85.7% | 22.5 (22.0 to 25.5) | 0 (0 to 0) |  | 201 (39 to 230) | 0 (0 to 0) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Kobuko | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Ekko | a r1c4 100% | a r1c4 100% | b r1c4 100% |
| a:Annie | a r2c4 100% | a r1c5 100% | a r1c5 100% |
| a:Renata Glasc | a r3c1 100% | a r3c1 100% | a r3c1 100% |
| a:Katarina | a r3c2 100% | a r1c2 100% | b r1c6 100% |
| a:Yunara | a r4c2 100% | a r4c2 100% | a r4c2 100% |
| a:Ziggs | a r4c3 100% | a r4c3 100% | a r4c3 100% |
| b:Yone | b r2c5 100% | b r2c5 100% | b r2c5 100% |
| b:Yasuo | b r2c2 100% | b r1c3 100% | b r1c3 100% |
| b:Training Dummy | b r1c4 100% | b r1c4 100% |  |
| b:Training Dummy | b r2c4 100% | b r2c4 100% | b r2c4 100% |
| b:Training Dummy | b r3c4 100% | b r3c4 100% | b r3c4 100% |
| b:Training Dummy | b r4c4 100% | b r4c4 100% | b r4c4 100% |

## 2-5

Win odds: a 100.0%, b 0.0%, draw 0.0%. Length 7.2 (6.8 to 7.8)s.

Survivors: a Katarina+Ekko+Kobuko+Annie+Pyke+Ziggs+Yunara+Renata Glasc 100.0%

| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |
|---|---|---|---|---|---|---|
| a:Katarina | 0.0% |  | 254 (127 to 277) | 5.4 (5.4 to 6.5) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Ekko | 0.0% |  | 155 (142 to 177) |  | 285 (274 to 293) | 363 (363 to 363) |
| a:Kobuko | 0.0% |  | 271 (251 to 311) |  | 31 (28 to 45) | 0 (0 to 0) |
| a:Annie | 0.0% |  | 155 (116 to 185) |  | 0 (0 to 0) | 0 (0 to 0) |
| a:Pyke | 0.0% |  | 625 (552 to 750) | 6.5 (6.5 to 6.9) 100% | 0 (0 to 0) | 0 (0 to 0) |
| a:Ziggs | 0.0% |  | 702 (624 to 781) | 4.6 (4.6 to 4.6) 100% | 194 (35 to 198) | 0 (0 to 0) |
| a:Yunara | 0.0% |  | 298 (221 to 350) | 3.7 (3.7 to 3.7) 100% | 177 (22 to 181) | 0 (0 to 0) |
| a:Renata Glasc | 0.0% |  | 100 (86 to 118) | 5.9 (5.9 to 5.9) 100% | 0 (0 to 0) | 0 (0 to 0) |
| b:Locke | 100.0% | 7.2 (6.8 to 7.8) | 1109 (1016 to 1436) | 2.9 (2.9 to 2.9) 100%; 6.0 (6.0 to 6.0) 100% | 2278 (2185 to 2724) | 647 (608 to 725) |

Where units stand 0.4, 1, 2.5 s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.

| Walk | 0.4 s | 1 s | 2.5 s |
|---|---|---|---|
| a:Katarina | b r1c7 100% | b r2c5 100% | b r2c5 100% |
| a:Ekko | b r1c5 100% | b r1c5 100% | b r1c5 100% |
| a:Kobuko | b r1c4 100% | b r1c4 100% | b r1c4 100% |
| a:Annie | b r1c3 100% | b r2c3 100% | b r2c3 100% |
| a:Pyke | a r2c1 100% | b r1c6 100% | b r3c5 100% |
| a:Ziggs | a r3c2 100% | a r3c2 100% | a r3c2 100% |
| a:Yunara | a r3c6 100% | a r3c6 100% | a r3c6 100% |
| a:Renata Glasc | a r3c7 100% | a r3c7 100% | a r3c7 100% |
| b:Locke | b r2c4 100% | b r2c4 100% | b r2c4 100% |
