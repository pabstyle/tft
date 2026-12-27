# 0021: how the fights of the two new games go and end

Read by Codex (GPT-6), December 27, 2026. Request [0021](../requests/0021-results-of-two-new-games.md).

**Blind** Yes for predictions. I used the 0014 frame index, the supplied boards and the recordings. I read 0020 first. No simulator, old results, discussions, history, diffs or pull requests consulted. The initial clone materialized the tree before I set sparse checkout. I did not inspect the excluded files.

## Result

All 35 fights are here in request order. No whole fight left. This is a partial reading of individual events. In particular I cannot certify every cast, the identity of every summon or a complete inventory of late equips. The hardest losses of identity are flagged below.

- A is agrim, E the opponent. A25 means side A, starting row 2 column 5. Each side counts from its own view. Positions use that same grid on either half. A slash gives two alternatives.
- All times are seconds from the indexed zero. The end pair also gives the two relative frame numbers at 60 Hz. Add these to the zero frame in the heading. The listed survivors are the bodies I could identify, fairly sure unless qualified. The table gives their names.
- Exit gives last active / first out. S means sure, F fairly sure. “up” means standing at the decision. “end S” uses that fight’s frame pair. “? lost” is **not a death time**. It gives the last match before cover, a jump, a high-Health disappearance or an ambiguous crossing. “?” means can’t be read. I do not know how a unit left in those cases.
- Mana gives visible resets only. A single time is the first low sample with the previous tenth high. A range brackets a gap. A dash means I saw no clean reset. I cannot rule out one in a gap. I did not infer casts from attack animation, counters, passive transformations or damage ticks. For a unit with no ordinary blue bar I have no independent cast marker.
- Health is the colored part alone at 5 / 10 / 15 seconds, rounded to 5 percentage points. Lowercase s marks visible white shield. “out” and “end” mean the sample is after departure or decision. Otherwise a missing reading means the edge or identity is obscured.
- D is damage. Three values give 5 / 10 / final in order. A single number is final only, with the panel closed at both samples. “closed” also covers a side never displayed. The word “unlisted” means no separate row in the visible list, including rows below the ninth position. A question mark in D is an unreadable number or a row changing places. I have no way to distinguish a pooled summon from a missing row. Named icon rows are additional panel entries.
- I saw no shields and healing tab. I saw blocked only in game 15 round 6-5, recorded there. These statements refer to the sampled panel windows. A fast toggle between samples could be missed.

### Game 16 · 3-1 · zero frame 57

**A wins** 17.067–17.083 s (+1024/+1025). Standing A15, A25, A45, A47. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Annie | up | 9.6 | 70 40s 45 | E24 · E35 | 103,315,509 |
| A25 Taric | up | — | 95 80 40 | A24 · A26 | 152,274,418 |
| A45 Ziggs | up | 5.7 11.0 | 100 100 80 | A45 · A45 | 213,693,1206 |
| A46 Lulu | ? lost 15.7 | 1.8 4.3 7.3 10.1 13.6 | 100 65 5 | A46 · A46 | 195,552,873 |
| A47 Ashe | up | 3.5 11.2 | 100 70 40 | ? · A47 | 471,1103,2105 |
| E47 Neeko | end S | 3.5 7.6 11.4 15.2 | 85s 90s 100 | E47 · E47 | 221,476,949 |
| E45 Seraphine | 13.5–13.6 F | 7.3 | 100 70 out | E45 · E45 | 55,297,345 |
| E27 Lillia | 11.2–11.3 F | 3.9–4.1 6.4–6.6 10.2 | 90s 25 out | A37 · A26/A27 | 111,705,2177 |
| E15 Gragas | 4.9–5.0 F | 4.6 | out out out | out · out | 38,38,38 |

Extra panel entries — sword 0.

### Game 16 · 3-2 · zero frame 5693

**A wins** 21.533–21.550 s (+1292/+1293). Standing A37, A45, A46, A47. D read at 30 s.

E14 disappears in the crowd at 5. The gap alone gives no exit.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Annie | 19.9–20.0 F | 7.1 17.5 | 85 85s 40 | A25 · A25 | 106,495,1054 |
| A35 Taric | 11.2–11.3 F | 6.7 | 70 25s out | A24 · A24 | 189,378,439 |
| A37 Syndra | up | 3.2 7.5 11.7 15.3 19.9 | 100 100 90 | A37 · A37 | 341,689,2058 |
| A45 Ashe | up | 2.9 9.5 16.8 | 100 100 90 | A45 · A45 | 457,885,2927 |
| A46 Lulu | up | 1.8 4.3 7.2 9.9 13.4 16.7 20.2 | 100 100 95 | A46 · A46 | 180,520,1106 |
| A47 Ziggs | up | 5.4 10.7 15.7 | 100 100 100 | A47 · A47 | 139,517,1556 |
| E41 Yunara | end S | 2.2 7.9 12.3 16.1 19.6 | 100 100 100 | E41 · E41 | 288,802,3039 |
| E47 Lux | 20.4–20.5 F | 5.5 10.5 15.8 | 100 100 95 | E37 · E37 | 125,591,1488 |
| E42 Ziggs | 20.8–20.9 F | 5.9 11.5 16.9 | 85 65 65 | E42 · E42 | 49,233,515 |
| E14 Sett | 11.6–11.7 F | 10.4 | ? 65 out | A15 · A15 | 59,129,207 |
| E13 Elise | 9.4–9.5 F | 4.3 | 50 out out | A16 · out | 108,165,165 |
| E15 Amumu | 15.8–15.9 F | 11.3 | 85 75 15 | A14 · A14 | 87,208,552 |

### Game 16 · 3-3 · zero frame 10232

**A wins** 18.633–18.650 s (+1118/+1119). Standing A25, A37, A35, A45, A46. D read at 30 s.

Two A rows cross at 10. I cannot separate those digits.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Annie | up | 8.7 | 90 80s 85 | A25 · A25 | 109,466,749 |
| A26 Taric | 13.4–13.5 F | 6.7 | 75 45 out | A26 · A26 | 162,332,424 |
| A37 Syndra | up | 3.3 7.5 11.7 15.6 | 100 90 85 | A37 · A37 | 265,750,1580 |
| A35 Ziggs | up | 5.4 10.7 15.9 | 100 100 95 | A35 · A35 | 128,?,1197 |
| A45 Ashe | up | 3.0 9.5 16.3 | 100 100 100 | A45 · A45 | 637,1230,2952 |
| A46 Lulu | up | 1.8 4.3 7.3 9.8–10.0 13.0 16.1 | 100 100 100 | A46 · A46 | 188,?,1042 |
| E41 Gnar | end S | no blue reset | 100 100 100 | E41 · E41 | 337,994,2495 |
| E42 Kai'Sa | 17.2–17.3 F | 3.4 7.1 10.2 13.1 15.6 | 100 70 55 | E42 · E42 | 147,326,736 |
| E13 Braum | 10.9–11.0 F | 5.2 | 60s 25 out | ? · A16 | 110,335,335 |
| E11 Gragas | 12.5–12.6 F | 11.7 | 70 35 out | A24 · A24 | 46,91,114 |
| E12 Annie | 12.9–13.0 F | 9.4 | 70 30 out | A17 · A17 | 95,336,553 |
| E14 Olaf | 16.7–16.8 F | no blue reset | 100 75 45 | A15 · A15 | 105,210,318 |

### Game 16 · 3-5 · zero frame 17105

**A wins** 27.367–27.383 s (+1642/+1643). Standing A37, A45, A46. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Annie | 25.0–25.1 F | 5.8 11.6 16.2 24.4 | 80 60 20 | A15 · A15 | 76,?,1440 |
| A26 Taric | 21.3–21.4 F | 7.2 19.2 | 95 75s 50 | E13 · E13 | 99,204,497 |
| A37 Syndra | up | 3.2 7.5 11.7 15.3 19.9 24.5 | 100 95 90 | A37 · A37 | 262,525,2019 |
| A46 Ashe | up | 2.9 9.3 16.6 23.9 | 100 100 95 | A46 · A46 | 435,975,4232 |
| A45 Lulu | up | 1.8 4.3 7.2 10.0 13.0 15.8 18.8 22.2 25.0 | 100 100 95 | A45 · A45 | 164,590,1737 |
| A47 Ziggs | ? lost 23.2 | 5.7 11.0 16.0 | 100 100 100 | A47 · A47 | 97,452,1678 |
| E47 Jinx | 26.1–26.2 F | 5.7 13.3 19.6 26.0 | 100 100 90s | E37 · E37 | 154,929,3887 |
| E45 Lux | end S | 6.1 12.9 18.1 24.1 | 100 100 90s | E45 · E45 | 73,475,2203 |
| E44 Karthus | 20.3–20.4 F | 6.1 13.4 | 80 60 40 | E44 · E44 | 43,295,590 |
| E46 Yunara | 26.9–27.0 F | 3.9 14.5 24.1 | 100 100 90s | E46 · E46 | 108,291,1371 |
| E36 Elise | 18.2–18.3 F | 13.1 | 100 60 50 | A14 · A14 | 51,143,321 |
| E35 Gragas | 19.7–19.8 F | 14.8 | 100 80 65 | E23 · E23 | 76,183,535 |
| E15 Annie | 17.3–17.4 F | 3.7 8.4 15.6 | 80 40s 10 | E14 · E14 | 310,706,1263 |

### Game 16 · 3-6 · zero frame 21670

**A wins** 22.500–22.517 s (+1350/+1351). Standing A37, A45, A46, A47. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Annie | 20.6–20.7 F | 7.0 16.1 | 90 85s 55 | A25 · A25 | 106,410,753 |
| A26 Taric | 9.6–9.7 F | 6.4 | 70 out out | A26 · out | 157,305,305 |
| A37 Syndra | up | 3.3 7.5 11.7 15.3 20.1 | 100 65 70 | A37 · A37 | 357,667,1793 |
| A46 Ashe | up | 2.9 9.3 15.3 21.7 | 100 75 80 | A46 · A46 | 855,1699,4487 |
| A45 Lulu | up | 1.8 4.3 7.2 9.9 12.9 15.7 18.9 22.4 | 100 80 85 | A45 · A45 | 294,1006,2237 |
| A47 Ziggs | up | 5.4 10.9 15.9 | 100 75 70 | A47 · A47 | 170,617,1419 |
| E41 Kayle | 21.5–21.6 F | 2.9–3.1 11.0–11.5 18.5 | 100 100 100 | E41 · E41 | 464,2841,5490 |
| E42 Karthus | ? lost 21.6 | 4.5 11.0 16.7 | 80 80 80 | E42 · E42 | 130,542,1452 |
| E13 Annie | end S | 6.1 | 70 45s ? | A16 · A16 | 63,260,339 |
| E11 Olaf | 11.2–11.3 F | no blue reset | 75 70 out | A35 · A35 | 38,114,149 |
| E14 Braum | 17.9–18.0 F | 14.4 | 100 80 65s | A15 · A15 | 77,146,318 |
| E15 Illaoi | 14.7–14.8 F | 12.4 | 100 65 out | A24 · A24 | 63,125,240 |
| E12 Gragas | 4.4–4.5 F | 4.4 | out out out | out · out | 58,58,58 |

Extra panel entries — skull 85.

Unassigned bars — 10s E (980,624) 100% near A36/A25.

### Game 16 · 4-2 · zero frame 33270

**A wins** 18.817–18.833 s (+1129/+1130). Standing A25, A37, A45, A46, A47. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Taric | up | 7.4 14.1 | 95 100 70s | A25 · A25 | 455,800,1340 |
| A26 Annie | 6.8–6.9 F | 4.5 | 45s out out | out · out | 234,363,363 |
| A37 Syndra | up | 3.2 7.3 11.4 15.2 | 85 55s 35s | A37 · A37 | 285,680,1476 |
| A46 Ashe | up | 2.8 8.7 14.2 | 100 95 85 | A46 · A46 | 847,2252,5196 |
| A45 Lulu | up | 1.6 4.1 7.1 9.8 12.8 15.9 18.8 | 100 95 75 | A45 · A45 | 228,1004,1798 |
| A47 Ziggs | up | 5.1 10.0 14.5 | 100 100 80 | A47 · A47 | 116,471,1205 |
| E41 Jinx | 17.0–17.1 F | 4.7 11.4 16.7 | 100 100 100 | E41 · E41 | 432,1528,3109 |
| E42 Mel | end S | 2.4 6.7 10.9 15.2 | 100 100 100 | E42 · E42 | 663,1353,2962 |
| E47 Lucian | 17.4–17.5 F | 3.2 7.3–7.5 11.7 14.5 16.6–17.1 | 80 85 70 | E45/E36 · E44 | 183,269,473 |
| E13 Shyvana | 8.2–8.3 F | 4.0 | 55 out out | A16 · out | 211,440,440 |
| E15 Rell | 14.9–15.0 F | 11.2 | 100 95 out | A24 · A24 | 55,125,255 |
| E16 Dr. Mundo | 10.2–10.3 F | 9.7 | 100 10 out | A35 · A35 | 52,119,183 |
| E14 Annie | 12.5–12.6 F | 7.5 | ? 15s out | A15 · A15 | 49,120,152 |

### Game 16 · 4-3 · zero frame 37518

**E wins** 22.200–22.217 s (+1332/+1333). Standing E47, E45, E43, E27, E15. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Taric | end S | 4.1 10.2 15.8 | 90s 70 45 | A25 · A25 | ?,666,1371 |
| A26 Annie | 18.3–18.4 F | 12.1 | 100 70 30 | A26 · A26 | 134,312,798 |
| A37 Syndra | 14.3–14.4 F | 3.2 7.3 11.4 | 55s 50 out | A37 · A37 | ?,779,1171 |
| A46 Ashe | 13.9–14.0 F | 2.8 8.6 | 90 50 out | A46 · A46 | 1369,2696,3745 |
| A45 Lulu | 15.7–15.8 F | 1.6 4.1 7.0 9.8 12.8 15.5 | 95 65 10 | A45 · A45 | 373,1004,1691 |
| A47 Ziggs | 21.3–21.4 F | 5.3 10.2 14.7 18.9 | 100 90 90 | A47 · A47 | 179,556,1637 |
| E47 Neeko | up | 2.9 5.6 8.3 10.4 12.6 14.9 17.4 20.0 | 85s 85s 85s | E36 · E36 | ?,1143,3143 |
| E45 Seraphine | up | 7.6 16.0 | 100 100 100 | E44 · E44 | 53,812,1794 |
| E43 Ahri | up | 3.1 6.5 9.9 13.1 17.8 21.7 | 95s 95s 95 | E43 · E43 | 86,181,620 |
| E27 Lillia | up | 3.8–4.0 6.1 9.3 11.5 13.7 16.4 20.1 | 95 65 30 | A16 · A36 | ?,2256,8305 |
| E15 Gragas | up | 7.5 21.7 | 70s 85s 100 | A15 · A15 | 100,459,813 |
| E13 Leona | 4.4–4.5 F | 2.3 | out out out | out · out | 241,241,241 |

Extra panel entries — sword 0.

### Game 16 · 4-5 · zero frame 43625

**E wins** 24.833–24.850 s (+1490/+1491). Standing E41, E42, E43, E14, E13, E15, E11. D read at 27 s.

E41 overlaps the other backliners near the end. The three-item bar with a counter is still visible at 27. Purple one-star portrait tentatively assigned to Idol here and in 5-3.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Taric | 23.9–24.0 F | 5.9 10.8 15.9 21.1 | 95 80 65 | A25 · A25 | 1558 |
| A26 Annie | 5.7–5.8 F | 4.0 | 30 out out | out · out | 471 |
| A37 Syndra | 15.2–15.3 F | 3.3 7.8 12.1 | 70 55 15 | A37 · A37 | 1391 |
| A46 Ashe | 15.5–15.6 F | 2.5 8.1 13.5 | 100 35 40 | A46 · A46 | 4661 |
| A45 Lulu | 23.8–23.9 F | 1.4–1.6 4.3 7.0 9.7–10.0 12.5 15.3 18.0 20.5 23.0 | 95 45 35 | A45 · A45 | 5085 |
| A47 Ziggs | end S | 5.1 10.1 14.8 19.0 23.2 | 100 90 80 | A47 · A47 | 2095 |
| E41 Kayle | up | 3.0 10.7 17.8 | 100 100 100 | E41 · E41 | 7796 |
| E42 Mel | up | 2.1 6.1 10.0 14.0 17.9 21.7 | 100 100 100 | E42 · E42 | 5040 |
| E43 Bard | up | 6.2 13.7 21.0 | 80 70 50 | E43 · E43 | 1610 |
| E14 Idol | up | no blue reset | 100 95 85 | A15 · A15 | 337 |
| E13 Yorick | up | 2.8 12.4 21.2 | 90 65 70 | A16 · A16 | 1358 |
| E15 Swain | up | 8.9 21.0 | 100 85 60 | A24 · A24 | 633 |
| E11 Locke | up | 4.8 7.9 11.6 | 100 90 ? | A26 · A44 | 1171 |
| E12 Galio | 13.8–13.9 F | 3.4 | ? ? out | ? · ? | unlisted |
| E16 Olaf | 10.5–10.6 F | no blue reset | ? 45 out | A35 · A35 | 189 |

Extra panel entries — skull 126.

Unassigned bars — 7s E (992,713) 90% near A36.

### Game 16 · 4-6 · zero frame 47768

**E wins** 18.217–18.233 s (+1093/+1094). Standing E47, E46, E41, E43. D read at 21.5 s.

One additional full red one-star bar moves into the lower half at about 17 and is still there at the end. It has no readable Mana or panel row. E14 makes a long jump to the near back line. The plain one-star bodies are difficult to separate.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Taric | 16.6–16.7 F | 3.6–4.2 8.9 13.2 | 90 55 10 | A15 · A15 | 722 |
| A26 Annie | 17.5–17.6 F | 9.6 | 100 80s 70 | A24 · A24 | 715 |
| A36 Lulu | 17.3–17.4 F | 1.6 4.1 6.8 9.5 12.2 15.0 | 75s 65 25s | A36 · A36 | 2541 |
| A45 Syndra | 10.2–10.3 F | 3.9 8.4 | 45 10 out | A45 · A45 | 877 |
| A44 Ziggs | 17.8–17.9 F | 5.1 10.3 14.8 | 100 95 85 | A44 · A44 | 948 |
| A47 Ashe | end S | 2.8 9.3 15.2 | 100 100 95 | A47 · A47 | 5942 |
| E47 Kayle | up | 4.0 12.3 | 80 80 80 | E37 · E37 | 6520 |
| E46 Mel | up | 2.7 7.1 11.6 16.1 | 100 100 100 | E46 · E46 | 2259 |
| E41 Jhin | up | 14.4 | 100 100 100 | E41 · E41 | 2286 |
| E43 Bard | up | 6.1 12.8 | 100 85 65 | E43 · E43 | 1072 |
| E15 Yorick | 15.8–15.9 F | 5.7 10.8–11.0 | 100 65 10 | A14 · A14 | 808 |
| E14 Locke | 16.5–16.6 F | 2.5 5.3 8.8 11.5 14.7 | 50 40 30 | E14 · A46 | 4538 |
| E12 Galio | ? overlap 3.2 | — | ? ? ? | ? · ? | 71 |
| E13 Olaf | ? crossing after 5 | no blue reset | <5 ? ? | ? · ? | 93 |

Extra panel entries — skull 63.

### Game 16 · 5-1 · zero frame 54316

**A wins** 21.000–21.017 s (+1260/+1261). Standing A14, A22, A41, A42, A46. D read at 30 s.

The player tag covers part of A31. E13 disappears into the upper tag. Its later bar is only intermittently readable.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | up | 4.0 7.3 11.7 13.8 17.4 20.3 | 90 80 55 | A14 · A14 | 418,1079,2619 |
| A22 Taric | up | 6.6 17.4 | 95 75s 40 | A13 · E15 | 403,641,1561 |
| A41 Ashe | up | 2.6 8.7 13.5 19.1 | 90 95 90 | A41 · A41 | 3005,5355,12185 |
| A42 Lulu | up | 1.6 4.3 7.1 9.8 12.6 15.4 18.6 | 100 100 100 | A42 · A42 | 591,1770,3827 |
| A31 Syndra | 18.9–19.0 F | 3.3 7.4 11.4 15.3 | 85 55 15 | A31 · A31 | 580,1089,2158 |
| A46 Ziggs | up | 5.1 10.1 14.6 19.6 | 100 100 85 | A46 · A46 | 143,525,1529 |
| E47 Lucian | 17.5–17.6 F | ? | 95 65s 15 | ? · ? | 204,597,1114 |
| E41 Jinx | end S | 4.8 11.3 16.6 | 100 100 100 | E41 · E41 | 297,1612,6165 |
| E42 Mel | 19.8–19.9 F | 2.4 6.7 10.7 14.9 19.2 | 100 95 95 | E42 · E42 | 940,2224,5856 |
| E43 Yuumi | 17.3–17.4 F | 3.1 7.0 9.8 12.5 15.6 | 90 90 90 | E43 · E43 | 96,200,1199 |
| E13 Shyvana | ? overlap 14.7 | ? | ? 50 ? | ? · A15/E14 | 49,93,399 |
| E15 Braum | 7.5–7.6 F | 4.9 | 55s out out | E15 · out | 74,277,277 |
| E17 Galio | 4.1–4.2 F | 2.9 | out out out | out · out | 264,264,264 |
| E14 Annie | 17.4–17.5 F | 3.0–3.2 5.7–5.9 8.5–8.7 12.1–12.3 14.6–14.8 | 100 100 100 | E47 · E44 | 67,302,417 |

### Game 16 · 5-2 · zero frame 58448

**A wins** 23.233–23.250 s (+1394/+1395). Standing A14, A41, A42. No readable panel.

E36 is the last red bar with items. It vanishes at frame +1395. The full red bar at the far upper left stays on the bench throughout. All overlays go away at +1398 for the cinematic. Survivor list is the last visible green group.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | up | 3.1–3.3 6.3 10.9 15.1 20.8 | 70 50 35s | E15/E14 · A14 | closed |
| A22 Taric | 18.0–18.1 F | 7.4 14.4 | 100 95 25s | A22 · A13 | closed |
| A41 Ashe | up | 2.6 7.6 12.4 17.1 22.5 | 100 100 100 | A41 · A41 | closed |
| A42 Lulu | up | 1.7 4.2 6.8 9.5 12.2 15.0 17.7 21.0 | 100 100 100 | A42 · A42 | closed |
| A31 Syndra | 21.9–22.0 F | 3.2 7.3 11.4 15.2 19.1 | 100 100 90 | A31 · A31 | closed |
| A47 Ziggs | 22.5–22.6 F | 5.1 10.1 14.6 19.1 | 85 60 40 | A47 · A47 | closed |
| A21 K'Sante | 10.8–10.9 F | 7.5 | 65 5s out | A12 · E16 | closed |
| E46 Twisted Fate | 20.7–20.8 F | 3.5 8.5 13.1 17.1 | 100 20 40 | E46 · E46 | closed |
| E36 Vayne | end F | 4.1 10.3 14.9 19.6 | 90s 80s 80s | E43 · E41 | closed |
| E11 Olaf | 19.5–19.6 F | no blue reset | 90 70 35 | A37 · A37 | closed |
| E15 Zac | 15.2–15.3 F | 4.3 11.1 | 95 80 <5 | A14 · E15 | closed |
| E16 Yorick | 15.4–15.5 F | 2.2 | ? 65 ? | ? · E14 | closed |
| E26 Taric | 8.4–8.5 F | 7.2 | 55 out out | E17 · out | closed |
| E24 Graves | ? overlap 7.5 | 2.3–2.7 6.2 | 60s ? ? | A23 · ? | closed |
| E35 Pyke | 16.4–16.5 F | 3.4 6.2–6.4 12.2 15.1 | 95 ? 15 | ? · ? | closed |
| E31 Idol | 16.6–16.7 F | no blue reset | 95 95 80 | E13 · E13 | closed |

### Game 16 · 5-3 · zero frame 62992

**A wins** 23.217–23.233 s (+1393/+1394). Standing A41, A42, A47. D read at 25 s.

A31 is still visible with a sliver at 23.2 but gone just after the last hit. Cannot order those two disappearances with confidence. E14 jumps across the board.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | 20.7–20.8 F | 4.8 9.3 14.9 18.6 | 85s 65 40s | A14 · A14 | 1918 |
| A22 Taric | 17.8–17.9 F | 6.6 | 95 70 45 | A23 · A23 | 1338 |
| A41 Ashe | up | 2.6 8.6 13.6 18.4 23.0 | 100 85 80 | A41 · A41 | 13155 |
| A42 Lulu | up | 1.6 4.2 6.7 9.5 12.2 15.0 17.7 20.7 | 55 45s 50 | A42 · A42 | 5133 |
| A31 Syndra | ? overlap 23.2 | 3.3 7.4 11.4 15.3 19.1 22.9 | 100 85 75 | A31 · A31 | 2471 |
| A47 Ziggs | up | 5.1 10.1 14.6 18.8 | 85 65 45 | A47 · A47 | 1869 |
| A21 Renekton | 4.4–4.5 F | 3.3 | out out out | out · out | 169 |
| E47 Kayle | 22.0–22.1 F | 3.7 12.5 22.0 | 100 100 100 | E47 · E47 | 6672 |
| E46 Mel | end S | 2.5 6.8 10.3 14.6 19.0 22.7 | 100 100 100 | E46 · E46 | 4752 |
| E43 Bard | ? lost 20.3 | 6.4 14.1 | 100 70 55 | E43 · E43 | 1101 |
| E11 Idol | 19.7–19.8 F | no blue reset | 90 70 40 | A37 · A37 | 725 |
| E15 Yorick | 18.9–19.0 F | 5.0 11.8 16.2 | 95 90 35 | E15 · E15 | 1288 |
| E14 Locke | ? overlap 10.3 | 2.5 5.4 9.1 | 50 20 ? | A13 · A13 | 2670 |
| E12 Galio | 9.1–9.2 F | 5.8 | 90 out out | A24 · out | 247 |
| E13 Swain | ? lost 19.3 | 9.5–9.7 | 75 5 5 | A15 · E14/A14 | 440 |
| E16 Olaf | ? overlap 3.5 | no blue reset | ? ? ? | ? · ? | unlisted |

Extra panel entries — skull 71.

Unassigned bars — 7s E (738,407) 55% near E14.

### Game 16 · 5-5 · zero frame 68482

**A wins** 27.633–27.650 s (+1658/+1659). Standing A14, A22, A41, A42. D read at 31 s.

A31 read directly under the nameplate. Some green bars go dark near the end and retain their badges.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | up | 3.6–3.9 7.4–7.6 12.1 15.1 19.7 22.1 26.5 | 90 65 35s | A14 · A14 | 3848 |
| A22 Taric | up | 7.0 16.5 27.6 | 95 100 55 | A13 · E16 | 1966 |
| A41 Ashe | up | 2.4 7.1 11.5 15.3 19.6 24.3 | 100 95 100 | A41 · A41 | 17431 |
| A42 Lulu | up | 1.6 4.0 6.8 9.5 12.2 15.0 17.7 20.5 23.6 26.4 | 100 95 100 | A42 · A42 | 5666 |
| A31 Syndra | 20.8–20.9 F | 2.9 6.3 9.4 13.1 16.1 19.8 | 95 60 25 | A31 · A31 | 3335 |
| A47 Ziggs | 21.5–21.6 F | 5.1 10.1 14.6 18.8 | 90 70 60 | A47 · A47 | 1719 |
| A21 Zac | 13.8–13.9 F | 5.6 12.3 | 100 75 out | E16 · E15 | 611 |
| A33 Renekton | 10.0–10.1 F | 6.2 | 80 <5 out | A24 · A24 | 404 |
| E43 Jinx | 26.4–26.5 F | 5.3 13.0 19.3 25.0 | 100 90s 100 | E43 · E43 | 11089 |
| E44 Aurora | 24.9–25.0 F | 8.6 16.8 | 100 90s 95 | E44 · E32 | 1970 |
| E41 Xayah | end S | 8.7 17.6 27.5 | 95 85 85 | E41 · E31 | 2339 |
| E34 Gwen | 16.1–16.2 F | 9.0 | 95 85s 70 | E23 · A34 | 3236 |
| E35 Elise | 21.9–22.0 F | 12.3 21.0 | 100 90s 60 | E25 · E25 | 681 |
| E33 Annie | 16.9–17.0 F | 12.3 | 100 90s 60 | A25 · A25 | 474 |
| E23 Tibbers | 14.4–14.5 F | 7.9 12.9 | 95 85s out | A15 · A15 | 223 |
| E24 K'Sante | 9.1–9.2 F | 7.2 | 45 out out | E15 · out | unlisted |
| E14 Shyvana | 21.5–21.6 F | 2.1 5.1 8.2 16.1 20.0 | 55s 45 40 | E14 · E14/E24 | 2521 |

Extra panel entries — flame 3152.

### Game 16 · 5-6 · zero frame 72606

**E wins** 24.000–24.017 s (+1440/+1441). Standing E41, E43, E42, E15, E16, E14, E12, E11. D read at 30 s.

E41 and E15 become difficult to separate under the end effects. Their item strips are visible again at 27. E14 identification in the overlapping group is less certain.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | 23.5–23.6 F | 4.5 8.7 12.5 16.5–16.9 19.8 22.9 | 80s 60 40 | A14 · A14 | 3960 |
| A22 Taric | 15.6–15.7 F | 5.2 12.8 | 75 60 10 | A22 · A22 | 623 |
| A41 Ashe | 12.1–12.2 F | 2.4 7.1 11.5 | 70 60 out | A41 · A41 | 6705 |
| A42 Lulu | end S | 1.7 4.1 6.8 9.5 12.3 15.4 17.8 20.0 22.5 | 100 95 80s | A42 · A42 | 6605 |
| A31 Syndra | 19.9–20.0 F | 3.0 6.3 9.4 13.1 16.2 19.8 | 100 95 85 | A31 · A31 | 2269 |
| A47 Ziggs | 15.0–15.1 F | 5.1 10.1 14.6 | 70 40 10 | A47 · A47 | 1149 |
| A21 Zac | 22.6–22.7 F | 4.1–4.3 15.3 | 100 65 40 | A21/A12 · A12 | 942 |
| A33 Renekton | 10.9–11.0 F | 6.0 | 50 25 out | A23 · A23 | 427 |
| E41 Kayle | up | 3.1 10.8 17.9 | 100 100 100 | E41 · E41 | 7533 |
| E43 Bard | up | 4.7 11.0 16.8 22.7 | 100 100 100 | E43 · E43 | 3442 |
| E42 Mel | up | 2.5 6.2 10.5 14.8 18.2 22.5 | 100 100 100 | E42 · E42 | 4495 |
| E13 Idol | 23.6–23.7 F | no blue reset | 95 70 50 | A15 · A15 | unlisted |
| E15 Locke | up | 2.7 5.8 9.5 12.5 16.4 19.3 22.9 | 100 85 80 | E15 · E15 | 6053 |
| E17 Rell | ? lost 7.6 | 2.6 | 50 ? ? | A12 · ? | 803 |
| E16 Yorick | up | 2.1 8.8 14.8 23.3 | 100 50 40 | A13 · A13 | 2515 |
| E14 Swain | up | 5.4 18.0 | 80 55 30 | E14 · E14 | 651 |
| E12 Galio | up | 11.9 | 100 85 80s | A24 · A24 | 499 |
| E11 Olaf | up | no blue reset | 95 70 40 | A37 · A37 | 1481 |

Unassigned bars — 15s E (567,611) 60% · 15s E (578,418) 5%.

### Game 16 · 6-1 · zero frame 78860

**A wins** 29.267–29.283 s (+1756/+1757). Standing A14, A22, A33. D read at 30 s.

Last red model is the one with pink rabbit ears. A31 read under the nameplate.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | up | 3.8 7.5 11.5 14.9 20.5–20.9 24.1 | 90 65 40s | A14 · A23/A14 | 651,1652,3323 |
| A22 Zac | up | 2.5 9.8 17.3 27.0 | 100 45s 35 | A13 · A13 | 786,855,2279 |
| A21 Vi | 14.6–14.7 F | 3.9 10.3 | 80s 10 out | A12 · A12 | ?,1026,1619 |
| A33 Taric | up | 7.4 18.7 | 100 65 50 | A24 · A24 | ?,578,2081 |
| A41 Ashe | 26.8–26.9 F | 2.6 7.9 12.7 17.4 21.4 26.1 | 100 95 70 | A41 · A41 | 1678,3945,16485 |
| A42 Lulu | 23.9–24.0 F | 1.5 4.3 7.0 9.8 12.5 15.3 18.0 20.8 23.8 | 100 95 55 | A42 · A42 | ?,1366,5068 |
| A31 Syndra | 21.2–21.3 F | 3.2 8.1 11.4 15.2 19.0 | 85s 55 35 | A31 · A31 | 375,780,2362 |
| A47 Ziggs | 26.9–27.0 F | 5.4 10.6 15.1 19.9 25.3 | 90 70 50 | A47 · A47 | 154,689,2043 |
| E45 Jinx | 26.9–27.0 F | 5.3 12.9 19.3 25.0 | 100 90s 100 | E45 · E45 | 380,2480,10875 |
| E44 Aurora | end S | 8.5 16.8 25.3 | 95 ? 100 | E44 · ? | 159,842,1875 |
| E47 Xayah | 24.9–25.0 F | 8.0 16.9 | 100 100 95 | E47 · E47 | ?,830,2528 |
| E35 Gwen | 16.1–16.2 F | 8.3 | 85 75s 30 | E24 · E15/A14 | 941,4331,7736 |
| E36 Elise | 13.4–13.5 F | 11.3 | 100 90s out | E17 · E17 | 126,265,399 |
| E34 Annie | 17.1–17.2 F | 8.7 15.8 | 85 65s 15 | A15 · A15 | ?,360,777 |
| E25 Tibbers | 19.7–19.8 F | 7.4 16.9 19.4 | 85 75s 50 | E16 · E16 | 92,193,493 |
| E24 K'Sante | 9.8–9.9 F | 7.8 | 60 out out | E14 · out | unlisted |
| E15 Shyvana | 22.8–22.9 F | 2.2 5.7 9.0 15.2 21.4 | 50 40s 30s | E15 · E15 | 71,737,2517 |

Extra panel entries — spark 262,787,2861.

Unassigned bars — 10s E (665,142) 95% near E44.

### Game 16 · 6-2 · zero frame 82968

**E wins** 25.267–25.283 s (+1516/+1517). Standing E41, E47, E42, E43, E16, E15, E14, E12, E11. D read at 26 s.

E41 passes under the top overlay. Red front group crowded at the finish.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Annie | 24.0–24.1 F | 5.0 9.4 13.5 16.8 20.5 23.5 | 85s 75 60 | A14 · A14 | 3160 |
| A22 Zac | end S | 3.1 12.3 19.6 | 95 60 65 | A22 · A22 | 1213 |
| A24 Taric | 17.5–17.6 F | 6.3 13.1 | 100 80 50s | A24 · A24 | 1299 |
| A33 Syndra | 15.0–15.1 F | 3.2 6.3 10.5 13.8 | 80 55 15s | A33 · A33 | 1287 |
| A34 Vi | 15.5–15.6 F | 4.4 11.0 | 70 30 15 | A25 · A25 | 2226 |
| A32 Taliyah | ? lost 14.4 | 3.3 8.5 | 70 45 ? | A32 · A32 | 602 |
| A41 Ashe | 14.0–14.1 F | 2.5 7.8 12.3 | 65 35 out | A41 · A41 | 7827 |
| A43 Lulu | 24.2–24.3 F | 1.6 4.3 7.1 9.8 12.6 15.3 18.1 20.4 23.0 | 100 90 80 | A43 · A43 | 4849 |
| E41 Kayle | up | 3.2 10.7 17.7 24.2–24.4 | 100 100 100 | E41 · E41 | 7694 |
| E47 Bard | up | 4.6 10.3 15.4 20.6 | 100 100 100 | E47 · E47 | 4189 |
| E42 Mel | up | 2.5 6.5 10.8 15.1 18.5 22.8 | 100 100 100 | E42 · E42 | 4264 |
| E43 Jhin | up | 13.6 | 95 80 70 | E43 · E43 | 1331 |
| E13 Idol | 20.3–20.4 F | no blue reset | 65 15 15 | A15 · A15 | unlisted |
| E17 Rell | 8.4–8.5 F | 3.2 | 70 out out | A12 · out | unlisted |
| E16 Yorick | up | 2.5 9.5 14.2 24.4 | 100 60 30 | A13 · A13 | 2761 |
| E15 Locke | up | 2.4 8.3 13.7 16.1 18.8 21.2 23.9 | ? ? 90 | A35 · ? | 6669 |
| E14 Swain | up | 6.6 20.1 | 85 70 45 | E14 · E14 | 722 |
| E12 Galio | up | 13.4 | 100 95 80s | A16 · A16 | 964 |
| E11 Olaf | up | no blue reset | 100 100 100 | A26 · A26 | 703 |

Unassigned bars — 15s E (818,512) 90%.

### Game 16 · 6-3 · zero frame 87130

**E wins** 23.683–23.700 s (+1421/+1422). Standing E43, E42, E41, E33, E32, E34, E13. D read at 25 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Annie | 20.6–20.7 F | 3.7–4.2 7.4 10.7 14.8 17.8 | 90 55 35 | A15 · A25 | 3422 |
| A24 Zac | 22.2–22.3 F | 3.3 11.4 17.8 | 100 60 45 | A14 · A14 | 1946 |
| A26 Vi | ? lost 15.1 | 4.1 | 70s ? ? | A16 · ? | 901 |
| A37 Syndra | 14.9–15.0 F | 3.2 6.3 10.3 13.3 | 90 50 out | A37 · A37 | 1504 |
| A35 Taric | 20.8–20.9 F | 8.7 15.6 | 100 70 45 | A13 · A13 | 1660 |
| A36 Taliyah | end F | 3.3 8.0 12.1 17.7 21.4 | 90s 80 50 | A36 · A36 | 2446 |
| A47 Ashe | 21.2–21.3 F | 2.5 7.7 12.3 16.9 | 100 95 95 | A47 · A47 | 11122 |
| A45 Lulu | 21.0–21.1 F | 1.7 4.4 7.2 10.2 12.9 15.7 18.5 | 100 75 55 | A45 · A45 | 3687 |
| E43 Jinx | up | 5.3 13.0 19.4 | 100 90s 90s | E43 · E43 | 8468 |
| E42 Aurora | up | 8.6 17.6 | 95 95s 90s | E42 · E45 | 1328 |
| E41 Xayah | up | 8.1 17.7 | 100 100 80 | E41 · E41 | 1767 |
| E33 Gwen | up | 7.5 16.3 | 100 95 95 | E22 · E14 | 10244 |
| E32 Elise | up | 13.6 20.0 | 100s 90s 95s | A17 · A26 | 665 |
| E34 Annie | up | 8.4 19.4 | 85 65s 60 | E15 · E15 | 611 |
| E22 Tibbers | 19.0–19.1 F | 11.7 14.8 17.9 | 100 95 40s | E12 · A17 | 876 |
| E23 K'Sante | 10.7–10.8 F | 8.4 | 80 25s out | E14 · A15 | unlisted |
| E13 Shyvana | up | 2.2 5.3 8.6 16.8 | 55s 45 50 | E13 · A16 | 1654 |

Extra panel entries — flame 2229.

### Game 15 · 4-1 · zero frame 63432

**A wins** 19.417–19.433 s (+1165/+1166). Standing A15, A16, A45, A46, A47. D read at 22 s.

A16 vanishes during travel and reappears by the far bench with the same three icons. A15 is on the other side of that row.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Kennen | 8.6–8.7 F | — | 50 out out | ? · out | 173 |
| A17 Ekko | 16.1–16.2 F | 12.7 | 75 50 ? | A17 · E33 | 685 |
| A24 Qiyana | 9.0–9.1 F | 4.7 | 80 out out | E15 · out | 630 |
| A16 Akali (True Damage) | up | 3.4–4.3 9.5 | ? 60 80 | E13 · E13/E14 | 6824 |
| A45 Gnar | up | no blue reset | 100 100 100 | A45 · A45 | 708 |
| A46 Karthus | up | 6.2 15.0 | 100 100 100 | A46 · A46 | 925 |
| A47 Senna | up | 3.1 7.1 10.4 14.6 16.8 | 100 100 100 | A47 · A47 | 1980 |
| A15 Yorick | up | 5.2 16.5 | 75 55 ? | A15 · A15 | 888 |
| E41 Bard | 18.6–18.7 F | 8.4 17.0 | 100 100 95 | E41 · E41 | closed |
| E42 Twisted Fate | ? overlap 17.8 | 4.6 12.4 | 100 100 70 | E42 · E42 | closed |
| E44 Lucian | ? lost 16.8 | 5.6 11.9–12.6 | ? ? ? | E44 · ? | closed |
| E47 Ezreal | end S | 4.3 9.8 15.1 | 100 100 100 | E47 · E47 | closed |
| E33 Locke | ? lost 11.8 | 3.3 | ? 100 ? | ? · E46 | closed |
| E14 Sett | 11.3–11.4 F | ? | ? 45 out | ? · E14 | closed |
| E13 Jax | ? overlap 12.9 | 2.7 5.4 11.0 | 70 35 ? | ? · E25 | closed |
| E12 Galio | ? overlap 4.2 | — | ? ? ? | ? · ? | closed |

Extra panel entries — skull 156.

Unassigned bars — 5s A (653,337) 95% · 5s E (1225,575) 100% · 7s A (653,337) 45% near E24 · 7s E (1225,575) 85% near A27 · 7s A (808,337) 95% near E23.

### Game 15 · 4-2 · zero frame 69375

**A wins** 18.933–18.950 s (+1136/+1137). Standing A16, A46, A47. D read at 21.5 s.

A16 reappears at upper left after the strike. A24 and A16 overlap there, so the last A24 sighting is uncertain.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Kennen | 11.6–11.7 F | — | 50 45 out | ? · A14/E15 | 243 |
| A17 Ekko | 10.1–10.2 F | — | 75 10 out | A17 · E23 | 595 |
| A24 Qiyana | ? overlap 17.4 | 4.4 8.3 12.9 | 95 65 5 | E16 · E26/E25 | 1494 |
| A16 Akali (True Damage) | up | 9.9–10.2 | ? ? 40 | A16 · ? | 7245 |
| A45 Gnar | 18.8–18.9 F | no blue reset | 100 100 55 | A45 · A45 | 1095 |
| A46 Karthus | up | 6.1 14.9 | 100 100 95 | A46 · A46 | 1241 |
| A47 Senna | up | 3.1 5.8 8.2 11.4 14.4 17.1 | 100 100 100 | A47 · A47 | 2605 |
| A15 Yorick | 17.1–17.2 F | 2.0 8.2 13.0 | 95 70 40 | A15 · A15 | 1897 |
| E41 Draven | 16.4–16.5 F | 5.9 11.8 | 100 100 95 | E41 · E41 | closed |
| E42 Vayne | end S | 4.2 10.3 15.9 | 100 100 100 | E45 · E45/E46 | closed |
| E43 Samira | 17.8–17.9 F | 7.3 15.6 | 100 100 95 | E43 · E43 | closed |
| E14 Illaoi | 11.4–11.5 F | 9.0–9.3 | 95 60 out | E14 · E14 | closed |
| E13 Swain | 5.7–5.8 F | 4.4 | 35 out out | out · out | closed |
| E15 Braum | 13.0–13.1 F | 8.9 | 70 50s out | E15 · E15 | closed |
| E12 Annie | 7.9–8.0 F | 6.1 | 60 out out | E12 · out | closed |

Extra panel entries — skull 140.

Unassigned bars — 7s A (661,337) 100% near E24 · 10s A (660,264) 25% near E24/E34.

### Game 15 · 4-3 · zero frame 74192

**A wins** 14.267–14.283 s (+856/+857). Standing A15, A14, A16, A44, A45, A46, A47. D read at 17 s.

Two additional small purple bodies have green bars at the finish. Visible at about E34 and E23 on the far side, under the standing champions. They have no separate panel rows.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Yorick | up | 2.7 8.7 | 70 40 end | A15 · E21 | 2412 |
| A14 Garen | up | 8.3 | 60 55 end | A14 · A14 | 588 |
| A16 Akali (True Damage) | up | 10.2 | 100 85 end | E23 · E14 | 6442 |
| A17 Ekko | 3.1–3.2 F | — | out out end | out · out | 79 |
| A44 Mel | up | 5.7 13.2 | 100 100 end | A44 · A44 | 1096 |
| A45 Gnar | up | no blue reset | 100 100 end | A45 · A45 | 554 |
| A46 Karthus | up | 6.2 13.9 | 100 100 end | A46 · A46 | 644 |
| A47 Senna | up | 2.9 6.2 9.4 12.4 | 100 100 end | A47 · A37 | 1596 |
| E42 Seraphine | ? lost 12.4 | 2.4 7.8 | 85s 100 end | E42 · E42 | closed |
| E41 Neeko | end S | 1.5 4.2 6.8 9.2 11.3 13.8 | 85s 100 end | E41 · E41 | closed |
| E31 Kai'Sa | 12.3–12.4 F | 2.4 5.2 7.9 10.3 | 85s 90 end | E31 · E31 | closed |
| E15 Lillia | 11.4–11.5 F | 6.3 11.2 | 95 50 end | E15 · E15 | closed |
| E14 Gragas | 6.9–7.0 F | 5.1 | 90 out end | out · out | closed |
| E13 Ekko | 4.8–4.9 F | 4.7 | out out end | out · out | closed |

Extra panel entries — skull 360.

Unassigned bars — 7s A (778,374) 100% near E14 · 7s A (664,335) 100% near E24 · 10s A (664,335) 85% near E24 · 10s A (494,516) 100% near A13.

### Game 15 · 5-2 · zero frame 97170

**A wins** 23.200–23.217 s (+1392/+1393). Standing A15, A43, A45, A47, A44, A46. D read at 27 s.

A47 crosses the board to the left. Its three icons distinguish it from A42 in the final group.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Yorick | up | 2.3 13.1 19.9 | 95 65 90 | A15 · A25 | 973,1117,2432 |
| A16 Mordekaiser | ? lost 15.6 | 6.8 | 45s 60 40 | E12/A16 · E12/A16 | 166,1174,3487 |
| A42 Olaf | 20.8–20.9 F | no blue reset | 50 20 40 | A33 · A33 | 155,328,769 |
| A43 Viego | up | 4.1 9.2 14.3 19.4 | 80 65 45 | A24 · A24 | 245,714,2518 |
| A45 Karthus | up | 5.4 13.5 23.0 | 100 100 100 | A45 · A45 | 105,866,1902 |
| A47 Nidalee | up | 1.4 5.1 8.1 13.6 16.9 20.4 | 100 45 60 | A17 · E11/E12 | 1876,5080,10915 |
| A44 Garen | up | 14.2 | 90 80 100 | A34 · A23 | 77,167,698 |
| A46 Mel | up | 4.0 10.0 16.1 22.3 | 100 100 100 | A46 · A46 | 308,1529,5668 |
| E41 Seraphine | ? lost 21.4 | 5.5 13.5 | 100 90 85 | E41 · E32 | 79,551,1351 |
| E31 Jax | 21.0–21.1 F | 2.5 4.3 6.2 8.5–8.7 10.9 12.7 14.1 15.5 16.9 18.2 19.4 20.7 | 90s 95 100 | E11 · E11 | 970,2227,6934 |
| E12 Nasus | 17.7–17.8 F | 3.6 14.2 | 20 50 20 | E12 · E12 | 238,772,1569 |
| E13 Lillia | 15.2–15.3 F | 3.0 8.9 | 70 70 20 | E13 · E13 | 350,804,996 |
| E14 K'Sante | 14.3–14.4 F | 9.1 | 95 55s out | E14 · A15 | 42,133,178 |
| E15 Leona | 20.3–20.4 F | 5.4 15.6 | 95 80s 55s | A14 · A14 | 67,308,834 |
| E17 Vi | end S | 2.6–2.8 9.6 16.4 22.1–22.4 | 100 75s 65 | A22 · A22 | 781,1203,4932 |
| E16 Kennen | ? lost 6.3 | — | 65 ? ? | ? · ? | 179,199,199 |

Extra panel entries — skull ?,73,449.

Unassigned bars — 7s A (590,408) 100% near E15 · 10s A (578,410) 90% near E15 · 15s A (578,410) 80% · 15s A (726,410) 95%.

### Game 15 · 5-3 · zero frame 101405

**A wins** 17.217–17.233 s (+1033/+1034). Standing A15, A16, A42, A43, A45, A47, A46, A41, A44. D read at 30 s.

At the finish I count ten green badges including small figures among the champions. A15 loses its distinct item strip in the group, so the identity of each small body and the survival of A15 are uncertain.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Yorick | ? in final group | 1.9 7.1 13.0 | 90 45 80 | A15 · A15 | 1187,2414,2647 |
| A16 Mordekaiser | up | 7.6–7.8 | 55s 55 65 | E13 · E22/E23 | 321,1498,4984 |
| A42 Olaf | up | no blue reset | 85 60 40 | A22 · A22 | 115,288,604 |
| A43 Viego | up | 4.2 9.5 16.8–17.0 | 80 70 45 | A34 · A34 | 258,1179,2024 |
| A45 Karthus | up | 5.4 12.6 | 100 75 75 | A45 · A45 | 105,817,2879 |
| A47 Nidalee | up | 1.4 5.1 8.0 11.5 16.9 | 100 60 20 | E15 · E34 | 1922,5939,9132 |
| A44 Garen | up | 11.3 | 95 40 20 | E12 · E12 | 93,359,536 |
| A46 Mel | up | 4.2 10.2 17.0 | 100 95 95 | A46 · A46 | ?,1436,3880 |
| A41 Rell | up | — | 100 85 ? | A21 · A12 | 112,223,unlisted |
| E41 Jinx | end S | 5.1 12.6 | 100 100 60 | E41 · E41 | 465,2815,6585 |
| E43 Aurora | 13.9–14.0 F | 6.8 | 100 100 out | E43 · E43 | 79,778,835 |
| E34 Gwen | 11.3–11.4 F | 6.9 | 65 15 out | A14 · A14 | 695,2296,2803 |
| E33 Elise | 11.7–11.8 F | 6.4 | 85 50 out | E22 · E14 | 181,452,568 |
| E35 Annie | ? lost 13.7 | 9.7 13.4–13.7 | 95 80s ? | A12 · A13 | 192,?,761 |
| E23 Tibbers | ? lost 9.7 | — | ? ? ? | E23/E24 · ? | 299,435,482 |
| E24 K'Sante | 9.1–9.2 F | 4.3 | 45 out out | A23 · out | 335,443,443 |
| E14 Shyvana | 14.2–14.3 F | 7.3 12.6 | ? ? out | E14 · ? | 146,351,1901 |

Extra panel entries — skull ?,?,360.

Unassigned bars — 10s A (744,600) 100% near A24 · 15s A (933,182) 100% · 15s A (1015,259) 70%.

### Game 15 · 5-5 · zero frame 107999

**A wins** 17.533–17.550 s (+1052/+1053). Standing A42, A43, A45, A47, A46, A15, A16, A17. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A42 Olaf | up | no blue reset | 95 75 50 | A23/A13 · A23 | 68,137,233 |
| A43 Viego | up | 4.2 9.3 14.4 | 65 35 10 | A22 · A22 | 97,458,1154 |
| A45 Karthus | up | 5.4 12.3 | 95 95 90 | A45 · A45 | 137,842,1404 |
| A47 Nidalee | up | 1.4 5.8 8.8 | 100 80 65 | E23 · E32/E31 | 2326,5616,8744 |
| A46 Mel | up | 3.1 8.0 12.9–13.5 | 100 100 100 | A46 · A46 | 1230,3107,5176 |
| A41 Rell | ? lost 7.3 | 6.0 | 65 ? ? | E16 · ? | 0,82,82 |
| A15 Yorick | up | 2.3 11.5 | 100 60 45 | A15 · A25 | 982,1192,1776 |
| A16 Mordekaiser | up | 7.0 | 100 85 95 | E12 · E21/E12 | 337,1914,4372 |
| A17 Garen | up | 15.6 | 90s 95 95 | E11 · E11 | 148,287,601 |
| E46 Seraphine | end S | 4.1 10.7 17.2 | 100 95 75 | E46 · E46 | 147,1012,2235 |
| E47 Jax | 15.7–15.8 F | 2.8 4.1 5.5 7.1 9.9 10.8 12.2 15.0 | 100 100 30 | E17 · E15 | 1565,3413,7311 |
| E15 K'Sante | ? lost 13.5 | 6.6 | 50 ? ? | ? · ? | 64,175,175 |
| E14 Leona | 7.7–7.8 F | 6.4–6.7 | 70 out out | E14 · out | 58,339,339 |
| E11 Nasus | 3.4–3.5 F | — | out out out | out · out | 88,88,88 |
| E16 Kennen | 15.3–15.4 F | — | 90s 90 5 | A13 · A13 | 536,1151,1693 |
| E41 Dr. Mundo | 9.7–9.8 F | — | 45 out out | E22 · out | 129,285,285 |
| E34 Vi | 9.1–9.2 F | 5.0 | 50 out out | E13 · out | 166,1234,1234 |
| E32 Lillia | ? lost 6.9 | — | 90 ? ? | ? · ? | 109,515,515 |

Unassigned bars — 5s A (583,412) 95% · 7s A (582,376) 50% near E15 · 10s A (740,417) 95% near E14 · 10s A (662,505) 70% near A14.

### Game 15 · 5-6 · zero frame 112476

**A wins** 18.233–18.250 s (+1094/+1095). Standing A45, A47, A46, A26, A15. D read at 30 s.

The last red bar disappears one frame before the overlays clear. The far-right unit has A47’s three icons.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A42 Olaf | 11.5–11.6 F | no blue reset | 55 30 out | A22 · A13/A23 | 298 |
| A43 Viego | ? lost 12.4 | 4.2 9.3 | 90 35 ? | A24 · A24 | 1515 |
| A45 Karthus | up | 5.4 12.4 | 100 85 30 | A45 · A45 | 2166 |
| A47 Nidalee | up | 1.5 5.1 8.0 12.5 17.3 | 90 65 20 | A17 · A16 | 11796 |
| A46 Mel | up | 3.2 8.9 13.3 | 100 100 90 | A46 · A46 | 7477 |
| A41 Rell | 13.3–13.4 F | 10.4 | 95 90 out | A21 · A21 | 728 |
| A15 Yorick | up | 1.4 6.6 13.1 | 75 85 45 | A15 · A14/A15 | 2893 |
| A34 Garen | 12.5–12.6 F | 5.9 | 65 40 out | A23 · A23 | 846 |
| A26 Mordekaiser | up | 7.0 | 100 100 80s | A26 · A26/A17 | 7176 |
| E47 Jhin | 16.2–16.3 F | 10.2 | 100 100 75 | E37 · E37 | 8391 |
| E46 Twisted Fate | end S | 3.5 9.6 16.0 | 100 95 100 | E46 · E46 | 3256 |
| E41 Bard | 13.0–13.1 F | 10.2 | 100 95 out | E41 · E41 | 583 |
| E37 Nunu & Willump | 13.5–13.6 F | 5.5 13.5 | 100 40 out | A25 · E16/E15 | 2197 |
| E36 Smeech | 14.3–14.4 F | — | 85s 80 out | A12 · A12 | 2589 |
| E15 Dr. Mundo | ? lost 14.1 | 5.5 13.0 | 85s 85 ? | A14 · A14 | 2334 |
| E12 Leona | 8.1–8.2 F | 3.7 | 65 out out | A16 · out | 739 |
| E14 Vi | ? lost 0.2 | — | ? ? ? | ? · ? | 1363 |
| E11 Galio | 6.7–6.8 F | 3.5 | 30 out out | out · out | unlisted |
| E13 Jax | ? lost 9.6 | 2.5 5.3 7.8 | 60s ? ? | E13 · ? | 434 |

Unassigned bars — 7s A (846,285) 100% near E23/E33 · 10s A (575,412) 40% near E15.

### Game 15 · 6-1 · zero frame 119322

**A wins** 18.517–18.533 s (+1111/+1112). Standing A15, A26, A44, A46, A47. D read at 30 s.

The unit on the right at the finish has A47’s icons. A15 is next to A26.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A42 Olaf | 14.9–15.0 F | no blue reset | 85 55 out | A22 · A22 | 66,?,116 |
| A43 Viego | 17.4–17.5 F | 4.2 10.4 16.2 | 100 45 30 | A24 · A24 | 236,813,1915 |
| A44 Karthus | up | 5.4 12.1 | 100 70 70 | A44 · A44 | 137,795,1212 |
| A47 Nidalee | up | 1.4 5.5 8.1 12.2 13.3 15.7 | 100 65 60 | E13/E12 · E12 | 2103,5888,10492 |
| A46 Mel | up | 3.0 7.6 13.1 18.5 | 100 90 90 | A46 · A46 | 1934,3740,5271 |
| A41 Rell | 6.8–6.9 F | 4.6 | 70 out out | out · out | ?,114,unlisted |
| A15 Yorick | up | 1.8 7.4 11.2–11.4 | 95 75 65 | A25 · A15/A25 | 1227,1771,2098 |
| A34 Garen | 16.1–16.2 F | 9.1 14.3 | 90 95 35 | A23 · A23 | 114,377,828 |
| A26 Mordekaiser | up | 7.0 | 95 100 100 | A26 · E12/A16 | 374,3566,8375 |
| E46 Seraphine | 15.4–15.5 F | 4.1 10.6 | 100 90 15 | E46 · E46 | 143,1049,2694 |
| E47 Jax | end S | 2.8 4.1 5.3 6.9 8.5 10.7 12.4 13.8 15.2 16.1 17.1–17.3 | 100 100 90 | A12 · A32 | 1655,4386,9777 |
| E15 K'Sante | 8.6–8.7 F | 5.5 | 65 out out | A15 · out | 68,173,173 |
| E14 Leona | 9.3–9.4 F | 6.4–6.7 | 65 out out | E14 · out | 53,280,280 |
| E11 Nasus | ? lost 9.7 | 3.5 | ? ? ? | ? · ? | 81,unlisted,unlisted |
| E16 Kennen | 16.1–16.2 F | — | 85s 95 25 | A13 · A13 | 449,917,1335 |
| E44 Dr. Mundo | 10.6–10.7 F | 9.4 | 100 30 out | E16 · A14 | 145,516,569 |
| E42 Alune | 13.2–13.3 F | 6.0 | 100 100 out | E42 · E42 | unlisted,541,584 |
| E21 Vi | ? lost 8.8 | 4.7 | 50s ? ? | A16 · ? | 330,3023,3023 |
| E13 Lillia | ? lost 8.6 | 5.6 | 40s ? ? | E13 · ? | 59,421,421 |

Extra panel entries — skull 49,119,169.

Unassigned bars — 5s A (588,417) 100% · 7s A (588,417) 35% near E15 · 10s A (735,412) 95% near E14 · 10s A (583,412) 90% near E15.

### Game 15 · 6-3 · zero frame 126557

**A wins** 21.133–21.150 s (+1268/+1269). Standing A26, A44, A46. D read at 30 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A42 Olaf | 13.2–13.3 F | no blue reset | 100 5 out | A24 · A24 | 211,446,648 |
| A43 Viego | 13.1–13.2 F | 4.2 9.3 | 85 ? out | A22 · ? | 315,1083,1595 |
| A44 Karthus | up | 6.1 13.4 | 100 100 35 | A44 · A44 | 102,892,2562 |
| A47 Nidalee | 12.8–12.9 F | 1.5 5.1 8.1 11.9 | 95 65 out | A17 · E24 | 1713,4909,6225 |
| A46 Mel | up | 3.0 7.9 12.4 17.3 | 100 100 100 | A46 · A46 | 1700,3553,9375 |
| A41 Rell | 7.0–7.1 F | 5.1 | 80 out out | A12 · out | 65,251,unlisted |
| A15 Yorick | 18.4–18.5 F | 1.8 6.5 14.9 | 95 60 45 | A15 · A15 | 1166,2194,2726 |
| A34 Garen | 14.8–14.9 F | 6.8 13.5 | 75 65 out | A23 · A23 | 178,640,1275 |
| A26 Mordekaiser | up | 9.7 | 100 75 100 | A16 · E12/E13 | 230,398,11724 |
| E46 Seraphine | end S | 4.1 10.7 17.3 | 100 95 90 | E46 · E46 | 183,1252,4397 |
| E42 Alune | 19.1–19.2 F | 6.0 | 100 100 100 | E42 · E42 | 53,553,1027 |
| E47 Jax | 17.8–17.9 F | 2.8 4.1 5.3 6.9 8.8 12.2–12.7 14.7 15.6 16.9 | 100 85 65 | E17 · E16 | 1662,4338,8242 |
| E41 Leona | 18.2–18.3 F | 11.2 | ? 80 70 | E16 · A21 | 87,158,442 |
| E16 Dr. Mundo | 18.1–18.2 F | 5.4 13.7 | 85s 100 20 | A13 · A13 | 560,2194,3558 |
| E14 K'Sante | 9.6–9.7 F | 7.3 | 90 out out | E14 · out | 75,226,226 |
| E15 Vi | 13.2–13.3 F | 4.4 | 85s ? out | A14 · ? | 409,3631,6623 |
| E11 Kennen | 6.6–6.7 F | — | 20 out out | out · out | 306,451,451 |
| E12 Nasus | ? lost 6.8 | 4.1 | ? ? ? | ? · ? | unlisted |
| E13 Lillia | 8.1–8.2 F | 5.1 | 55 out out | E13 · out | 52,342,342 |

Extra panel entries — skull ?,?,286.

Unassigned bars — 5s A (505,433) 100% · 7s A (920,252) 85% near E33 · 10s A (738,410) 85% near E14 · 10s A (586,410) 35% near E15.

### Game 15 · 6-5 · zero frame 131419

**A wins** 22.900–22.917 s (+1374/+1375). Standing A42, A44, A47, A34, A41, A26. D read at 30 s.

Two red clones already present at zero, distinct from the gold Rakan model. The last red badge is partly behind a moving green one. At +1374/+1375 a flash crosses the badge. The wider 22.8–23.0 bracket is safer.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A42 Olaf | up | no blue reset | 100 80 55 | A22/A33 · A33 | 103,262,622 |
| A43 Viego | 14.0–14.1 F | 4.2 10.0 | 80 20 out | A23/A13 · A23 | 220,806,1403 |
| A44 Karthus | up | 6.1 13.6 | 100 85 80 | A44/A35 · A44 | 115,657,3299 |
| A47 Nidalee | up | 1.4 5.1 10.4 14.0 16.7 22.9 | 80 35 80 | A16/A15 · A41 | 2409,4849,10786 |
| A46 Mel | 15.7–15.8 F | 3.2 8.0 12.7 | 95 80 <5 | A46 · A46 | 1640,3522,5145 |
| A34 Rell | up | 5.6 13.9 | 100 40 80s | E15 · A14/A13 | 106,1361,2369 |
| A41 Yorick | up | 8.1 | 85 100 75 | A32 · A32 | 117,435,1438 |
| A15 Garen | 14.5–14.6 F | 1.5 5.8 11.4 | 55 80s out | ? · A25 | 558,1089,1516 |
| A26 Mordekaiser | up | 7.0 | 65s 75 70 | A17/A16 · A17/A26 | 407,2810,16831 |
| E16 Nasus | 13.6–13.7 F | 8.2 | 100 55 out | A13 · A13 | 145,437,1102 |
| E15 Lillia | ? lost 6.0 | 3.2 | 50 ? ? | ? · ? | 297,unlisted,unlisted |
| E17 Kennen | 15.9–16.0 F | — | 85 70 40 | A22 · A22 | 416,829,1237 |
| E13 Vi | 17.3–17.4 F | 4.0 11.8 | 90s 85 60 | E13 · A17 | 796,3229,6934 |
| E12 Dr. Mundo | 10.4–10.5 F | 3.5 | 55 20 out | A16 · A16 | 621,1350,1481 |
| E42 Seraphine | 21.2–21.3 F | 4.1 10.6 17.2 | 100 95 95 | E42 · E42 | 215,1284,4683 |
| E47 Leona | 16.6–16.7 F | 6.0 12.9 | 95 95 35 | A21 · A21 | 116,592,1089 |
| E46 Alune | end F | 6.0 15.8 | 100 100 100 | E46 · E46 | ?,560,1299 |
| E41 Jax | 18.8–18.9 F | 2.9 4.8 6.5 8.8 10.4 16.1 17.3–17.7 18.7 | 95 85 ? | A27/A17 · A37 | 1342,2916,8259 |
| E23 Rakan | ? lost 17.3 | 6.2 12.4–12.6 | 60s 80 55 | A24 · A24 | 143,1321,2549 |
| E14 K'Sante | ? overlap after 5 | — | 90 ? ? | ? · ? | unlisted |
| E34 Rakan clone | 14.2–14.3 F | 6.6 13.4 | 65s 65 out | A36 · A36 | unlisted |
| E33 Rakan clone | ? lost 14.4 | 6.4–6.6 13.3–13.5 | ? 90 ? | A34 · A34 | unlisted |

Blocked at 39 s, both lists full. A15 11057, A26 7121, A46 6612, A34 5752, A41 1695, A47 1248, A43 923, A42 772, A44 159. E41 8945, E12 5999, E17 5397, E13 5244, E47 5074, E14 4161, E16 3819, then two matching Rakan portraits 3198 and 2578. I cannot split the clones from the original by portrait. E15, E42, E46 and any other Rakan row are outside the visible nine.

Unassigned bars — 10s A (801,399) 100% near E14/E13.

### Game 15 · 6-6 · zero frame 135262

**A wins** 21.800–21.817 s (+1308/+1309). Standing A44, A47, A46, A26. No readable panel.

Two red clones at zero. The rightmost survivor has A47’s icons. End effects begin within two frames of the last red hit.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A42 Olaf | 13.7–13.8 F | no blue reset | 80 30 out | A21 · A21 | closed |
| A43 Viego | 14.7–14.8 F | 4.2 10.3 | 95 60 out | A22 · A22 | closed |
| A44 Karthus | up | 6.1 14.0 | 100 80 80 | A44 · A44 | closed |
| A47 Nidalee | up | 1.4 5.1 10.3 13.9 18.1 | 85 90 80 | A25 · A47 | closed |
| A46 Mel | up | 3.5 8.0 12.7 17.4 | 100 100 100 | A46 · A46 | closed |
| A34 Rell | 15.5–15.6 F | 5.6 13.1 | 100 10 20 | A14/A13 · A14/A13 | closed |
| A33 Yorick | 17.3–17.4 F | 8.0 17.0 | 90 100 70 | A23 · A23 | closed |
| A15 Garen | 8.5–8.6 F | 1.5 5.4 | 40s out out | A15 · out | closed |
| A26 Mordekaiser | up | 7.0 | 85 100 100 | A17 · E11/A17 | closed |
| E16 Nasus | ? lost 11.5 | 5.4 | 75 30 ? | A13 · A13 | closed |
| E15 Lillia | 6.0–6.1 F | 4.4 | 60 out out | out · out | closed |
| E17 Kennen | 18.9–19.0 F | — | 95 90 70 | A12 · A12 | closed |
| E13 Vi | 14.0–14.1 F | 4.1 12.4 | 90s 35s out | E13 · A15 | closed |
| E12 Dr. Mundo | 8.8–8.9 F | 3.5 | 65 out out | A16 · out | closed |
| E47 Seraphine | ? lost 20.7 | 3.6 9.2 14.6 19.4 | 100 95 95 | E37 · E37 | closed |
| E41 K'Sante | 17.1–17.2 F | 14.7 | 100 95 ? | A11 · A11 | closed |
| E42 Leona | 10.9–11.0 F | 5.3–5.9 | 80 45 out | A17 · A17 | closed |
| E46 Alune | end S | 6.0 16.1 | 100 100 100 | E46 · E46 | closed |
| E11 Rakan | 14.0–14.1 F | 6.6 13.5 | 65s ? out | A36 · ? | closed |
| E14 Jax | 18.5–18.6 F | 1.6 3.4 5.2 6.8 8.4 9.9 12.7 14.1 15.2–15.4 16.7 | 100 90 60s | E14 · E14 | closed |
| E34 Rakan clone | 13.3–13.4 F | 6.4–6.7 | 55s 90 out | A34 · A34 | closed |
| E33 Rakan clone | ? lost 13.6 | — | 55s 75 ? | A24 · A35 | closed |

Unassigned bars — 10s A (730,604) 95% near A24 · 10s A (722,271) 100% near E34/E24.

### Game 15 · 2-2 · zero frame 12379

**E wins** 22.300–22.317 s (+1338/+1339). Standing E41, E13, E14, E15. D read at 24 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Qiyana | 5.5–5.6 F | 4.2 | 25 out out | out · out | 446 |
| A41 Ekko | end S | 17.3 | 100 90 75 | A13 · A13 | 707 |
| A47 Kennen | 13.4–13.5 F | — | 100 60 out | A16 · A16 | 359 |
| E41 Neeko | up | 5.0 10.7 15.8 21.4 | 100 100 100 | E41 · E41 | closed |
| E13 Taric | up | 7.5 16.3 | 80 60 ? | E13 · E13 | closed |
| E14 Olaf | up | no blue reset | 70 65 70 | A15 · A15 | closed |
| E15 Lillia | up | 11.2 | 85 75 95 | A14 · A14 | closed |

### Game 15 · 2-3 · zero frame 16795

**E wins** 13.200–13.217 s (+792/+793). Standing E42, E41, E32, E13. D read at 15.5 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Kennen | 7.8–7.9 F | — | 55 out end | A15 · out | 57 |
| A16 Qiyana | 10.5–10.6 F | 4.2 9.3 | 65 <5 end | A16 · A16 | 444 |
| A41 Ekko | end S | — | 95 50s end | E14 · E14 | 78 |
| E42 Seraphine | up | 6.7 | 100 100 end | E42 · E42 | closed |
| E41 Ziggs | up | 5.9 11.9 | 100 100 end | E41 · E41 | closed |
| E32 Jax | up | 3.6 6.5 9.1 12.2 | 90 90 end | E12 · E12 | closed |
| E13 Kennen | up | — | 85 70 end | E13 · E13 | closed |

### Game 15 · 2-5 · zero frame 23529

**E wins** 15.383–15.400 s (+923/+924). Standing E41, E42, E43, E13, E12. D read at 17.5 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Ekko | end S | — | 85 50 10 | A15 · A15 | 478 |
| A16 Qiyana | 13.3–13.4 F | 4.2 10.6 | 100 40 out | E11 · E11 | 1086 |
| A17 Kennen | ? lost 5.4 | — | 40 ? ? | ? · ? | 183 |
| E41 Varus | up | 4.8 14.8 | 100 100 100 | E41 · E41 | closed |
| E42 Lucian | up | 3.1 7.1 11.1 15.1 | 100 100 100 | E46 · E46 | closed |
| E43 Kennen | up | — | 100 90 80 | E14 · E14 | closed |
| E13 Sett | up | 12.9 | 95 85 85 | E13 · E13 | closed |
| E12 Elise | up | 11.1 | 50 35 40 | E12 · E12 | closed |

### Game 15 · 2-6 · zero frame 28081

**E wins** 21.050–21.067 s (+1263/+1264). Standing E41, E21, E13. D read at 24.5 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A15 Ekko | 19.4–19.5 F | — | 90 75 50 | A15 · A15 | 527 |
| A16 Qiyana | end S | 4.2 9.3 14.3 19.8 | 100 80 35 | A16 · A16 | 1464 |
| A17 Kennen | 9.5–9.6 F | — | 65 out out | A17 · out | 285 |
| E41 Seraphine | up | 7.3 15.6 | 100 100 100 | E41 · E41 | closed |
| E21 Jax | up | 3.5 6.7 9.7 12.4 15.4 | 90 95 100 | E11 · A17 | closed |
| E13 Nasus | up | 10.7 | 90 80 85 | E13 · E13 | closed |
| E12 Lillia | 9.4–9.5 F | — | 45 out out | E12 · out | closed |

### Game 15 · 3-1 · zero frame 35498

**E wins** 20.050–20.067 s (+1203/+1204). Standing E41, E42, E14, E13, E12. D read at 22 s.

Camera away at zero and through the 5 and 7 samples. I resumed matching at 8.0 on the beach by models and items. A42 is missing by then. E13 has the two icons. A46 is the last green bar, lower right.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A13 Syndra | 10.8–10.9 F | 9.5 | ? 40 out | ? · A13 | 658 |
| A14 Qiyana | 9.8–9.9 F | ? | ? out out | ? · out | 320 |
| A41 Taric | 16.8–16.9 F | 14.5 | ? 100 5s | ? · A36 | 364 |
| A42 Kennen | ? off camera | ? | ? ? ? | ? · ? | 271 |
| A46 Ekko | end S | 16.8 | ? 85 55s | ? · A37 | 522 |
| E41 Draven | up | 8.9 17.6 | ? 100 100 | ? · E31 | closed |
| E42 Samira | up | 16.0 | ? 90 70 | ? · E42 | closed |
| E14 Braum | up | 10.9 | ? 55 45 | ? · A14 | closed |
| E13 Illaoi | up | ? | ? 85 80 | ? · A15/A25 | closed |
| E12 Annie | up | 12.2 | ? 60 45s | ? · A26 | closed |

### Game 15 · 3-2 · zero frame 41150

**E wins** 9.733–9.750 s (+584/+585). Standing E47, E42, E41, E24, E23, E14. D read at 13.5 s.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A14 Qiyana | 2.8–2.9 F | — | out end end | out · end | 62 |
| A44 Taric | 7.8–7.9 F | — | 60 end end | A13 · end | 246 |
| A45 Kennen | ? lost 8.8 | — | 95 end end | A24 · end | 276 |
| A46 Ekko | ? lost 5.4 | — | 70 end end | ? · end | 112 |
| A47 Syndra | end S | 4.6 9.5 | 100 end end | A47 · end | 349 |
| E47 Lucian | up | 3.0–3.2 7.2 | 100 end end | ? · end | closed |
| E42 Yuumi | up | 2.2 5.2 8.2 | 100 end end | E42 · end | closed |
| E41 Senna | up | 2.2 5.4 8.9 | 100 end end | E32 · end | closed |
| E24 Illaoi | up | — | 85 end end | E15 · end | closed |
| E23 Gragas | up | — | 85 end end | A15 · end | closed |
| E14 Yorick | up | 4.5 | 100 end end | A14 · end | closed |

Unassigned bars — 7s E (445,156) 80% near E46/E45.

### Game 15 · 3-3 · zero frame 45455

**E wins** between 18.7 and 21.2 s, off camera. Standing E41, E42, E14, E13. D read at 23 s.

The camera changes boards after 18.7 with A45 still up. On return at 21.2 the four red bars remain. I excluded the fight on the other board.

| Unit | Exit | Mana (s) | Health % | Hex 7 · 10 | D |
|---|---|---|---|---|---|
| A25 Qiyana | 12.5–12.6 F | 4.3 9.2 | 65 10s out | A25 · A25 | 1302 |
| A26 Ekko | 6.3–6.4 F | — | 45s out out | out · out | 153 |
| A35 Taric | 15.6–15.7 F | 9.7 | 100 45s 15 | A24 · A24 | 527 |
| A37 Kennen | 11.9–12.0 F | — | 100 10 out | A27 · A27 | 344 |
| A45 Zoe | ? camera 18.7–21.2 | 8.3 18.5 | 100 100 100 | A45 · A45 | 720 |
| A46 Syndra | 17.5–17.6 F | 3.3 7.6 11.9 15.4 | 100 100 95 | A46 · A46 | 1524 |
| E41 Neeko | up | 2.2 5.4 8.6 11.9 15.2 18.4 | 90s 90s 90s | E41 · E41 | closed |
| E42 Seraphine | up | 7.3 15.6 | 90 75 60 | E42 · E42 | closed |
| E14 Olaf | up | no blue reset | 90 80 75 | A15 · A15 | closed |
| E13 Lillia | up | 7.7 | 70 45 30 | A16 · A16 | closed |
| E12 Gragas | 16.5–16.6 F | 5.1 | 45 45 10 | A17 · A17 | closed |

## Method

I used the two December 26 MP4s named in the request. I sought to the 0014 frame minus 24, sampled every sixth source frame, and checked the last disappearance against adjacent source frames at 60 fps. I used the last opposing combat badge, even if the Health sliver was already invisible. I excluded bench units. I did not use the post-fight damage to a player as the end.

I cropped 1170 × 750 from (384,0) in the 1920 × 1080 recording and enlarged by 4/3 with cubic interpolation. I searched for badge cores by normalized correlation above .69 and checked the masked badge above .70. I used the reader’s bars.py color classes and 84-pixel scale. I rechecked uncertain edges against the individual strips, especially where the gold badge masked part of the bar. Three or more white columns counted as shield. A narrow shield or a bar compressed by a large shield can bias that reading. I used board_fit.py with the displacement of the badge from its own starting frame to correct for different model heights. For two nearly equidistant centers I gave both. A lifted model, dash or shift of the item strip can move a projection by part of a hex.

I matched side, badge, motion and Health between samples, then compared the item strips to the opening ones to follow crossings. I checked board stills, bar strips, candidate Mana transitions and end crops. I looked for blue dropping from above about two thirds to below about one quarter. On gold badges I also checked the visible blue edge when the right end was masked. A31 under the nameplate in game 16 was read in a fixed left-edge crop. Timing uncertainty is one tenth for consecutive samples, wider where bracketed. For deaths I required a low final edge and sustained loss, or the end hit. Some jumps and summons can still break a match. Confidence is lower in the crowded middle than on an isolated backliner.

Unassigned bars record additional sightings and possible summons individually by sample time, side and bar start (x,y) in the enlarged crop. I could not link them reliably across frames or give independent exits, casts or totals. They can include a temporarily lost champion. I saw Rakan’s two clones already in place at zero. I found no clear new champion or item transfer in the sampled strips. I cannot exclude changes under overlap.

For the panel I sampled the rightmost 366 pixels every half second through 48 seconds or the video end, including 5 and 10 exactly. I read the digits from stills, matched the portraits across rounds and checked the selected tab. The later D sample includes damage after a unit has left. I did not infer life or death from a total. A swapped portrait, a fleeting tab or a row in motion remains a source of error.

## What was seen but not asked

Some bars retain their badges while the colored edge is effectively zero. The cinematic can remove every remaining badge together.

## Corrections

None.
