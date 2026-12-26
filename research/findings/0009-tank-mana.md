# 0009: where a Tank's Mana comes from before its first cast

Read by Codex (GPT-6), 2026-12-25. Request [0009](../requests/0009-tank-mana.md).

**Blind** Yes. I had the approximate times in the request, boards, reading guide, reader code and game data. No simulator values or prior measurements of these changes.

## Result

All widths are native pixels out of **63**. Times in the tables are video seconds. Frame 0 is the supplied fight start rounded to the nearest video frame. The two times bracket the change. The Health column lists percent at 0, 1, 2, … seconds through the last whole second before empty.

| Case | Recording and round | First empty frame | Video seconds before and after | Health by second (%) |
|---|---|---:|---|---|
| A · enemy Annie | 5 · 2-5 | 871 | 449.433–449.450 | 100, 100, 100, 100, 100, 98, 92, 89, 83, 79, 76, 73, 70, 63, 63 |
| A · enemy Elise | 5 · 2-5 | 758 | 447.550–447.567 | 100, 100, 100, 100, 100, 98, 95, 92, 86, 83, 83, 79, 67 |
| B · enemy Illaoi | 5 · 3-2 | 509 | 732.117–732.133 | 100, 97, 97, 97, 97, 81, 84, 84, 81 |
| C · enemy Annie | 5 · 3-3 | 307 | 797.683–797.700 | 100, 98, 95, 92, 76, 44 |
| C · enemy Elise | 5 · 3-3 | 614 | 802.800–802.817 | 100, 98, 98, 95, 92, 83, 76, 76, 76, 70, 75 |
| D · enemy Galio | 14 · 3-3 | 443 | 765.233–765.250 | 100, 95, 89, 83, 67, 57, 51, 29 |
| E · agrim's Taric | 14 · 2-2 | 457 | 254.833–254.850 | 100, 94, 94, 87, 81, 81, 52, 49 |
| F · agrim's Nasus | 6 · 2-1 | 489 | 168.867–168.883 | 100, 100, 97, 97, 94, 71, 71, 43, 27 |
| G · enemy Swain | 5 · 5-2 | 323 | 1596.450–1596.467 | 100, 100, 100, 97, 52, 46 |
| H · agrim's Illaoi | 6 · 5-6 | 296 | 1795.317–1795.333 | 100, 100, 100, 100, 63 |
| I · agrim's Braum | 14 · 3-5 | 491 | 874.500–874.517 | 100, 98, 86, 78, 68, 62, 51, 48, 35 |
| J · agrim's Galio | 6 · 4-5 | 365 | 1310.167–1310.183 | 100, 98, 95, 89, 86, 75, 52 |

**Confidence and limits.** Sure of the resets. Fairly sure of the visible steps, ±1 px at either edge and ±1 frame for a sharp change. A repeated width means no resolved whole pixel on that frame. A change of edge brightness can be real even when both widths round the same way. Conversely a moving badge can shift the last pixel back and forth. I excluded repeated flicker during movement. Health is approximate, usually ±2 percentage points, up to ±4 during flashes or changes of form.

“Own” is the named unit's basic attack. Names of attackers are my reading of the motion, with about ±0.1 s on the attack windows. A number after a hit is a floating number in the picture, not Mana. Windows in the notes use fight seconds. “Through reset” means the end of observation, so the later end of an effect is unknown. Rows include visible hits with no rise and some possible hits. I cannot count hidden hits, separate all simultaneous sources or time every burn tick on the friendly side. The least certain source assignments are in G–J.

### A · enemy Annie

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 101 | 436.600–436.617 | 15 → 20 | own |
| 198 | 438.217–438.233 | 20 → 24 | own |
| 281 | 439.600–439.617 | 24 → 25 | Morello Malzahar splash |
| 301 | 439.933–439.950 | 25 → 29 | own |
| 320 | 440.250–440.267 | 29 → 31 | Morello Malzahar splash |
| 344 | 440.650–440.667 | 31 → 31 | burn 11 |
| 358 | 440.883–440.900 | 31 → 33 | Morello Malzahar splash |
| 398 | 441.550–441.567 | 33 → 38 | own + Morello splash |
| 408 | 441.717–441.733 | 38 → 38 | burn 11 |
| 430 | 442.083–442.100 | 38 → 39 | second Malzahar splash |
| 467 | 442.700–442.717 | 39 → 39 | burn 11 |
| 469 | 442.733–442.750 | 39 → 39 | second splash, brighter edge only |
| 492 | 443.117–443.133 | 39 → 44 | own |
| 506 | 443.350–443.367 | 44 → 45 | second Malzahar splash |
| 527 | 443.700–443.717 | 45 → 45 | burn 11 |
| 548 | 444.050–444.067 | 45 → 45 | second splash, brighter edge only |
| 585 | 444.667–444.683 | 45 → 49 | own |
| 587 | 444.700–444.717 | 49 → 49 | burn 11 |
| 647 | 445.700–445.717 | 49 → 49 | burn 11 |
| 650 | 445.750–445.767 | 49 → 51 | Morello Malzahar splash |
| 674 | 446.150–446.167 | 51 → 51 | agrim's Elise 34, brighter edge only |
| 678 | 446.217–446.233 | 51 → 56 | own after 34 |
| 710 | 446.750–446.767 | 56 → 56 | burn 11 |
| 766 | 447.683–447.700 | 56 → 60 | own |
| 770 | 447.750–447.767 | 60 → 60 | burn 11 |
| 776 | 447.850–447.867 | 60 → 61 | agrim's Elise 48 |
| 830 | 448.750–448.767 | 61 → 61 | burn 11 |
| 854 | 449.150–449.167 | 61 → 63 | own |
| 871 | 449.433–449.450 | 63 → 0 | empty |

Both beams go into Sett. The equipped Malzahar splashes Annie from 4.7 to 6.6 s and again at 10.8 s, the other from 7.2 to 9.1 s. Agrim's Elise switches from Sett to Annie at 11.2 s and stays through reset. Fire from 281 through reset. White shield from 854, still up at reset.

### A · enemy Elise

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 103 | 436.633–436.650 | 31 → 33 | own |
| 202 | 438.283–438.300 | 33 → 36 | own |
| 281 | 439.600–439.617 | 36 → 37 | Morello Malzahar splash |
| 302 | 439.950–439.967 | 37 → 40 | own |
| 320 | 440.250–440.267 | 40 → 41 | Morello Malzahar splash |
| 344 | 440.650–440.667 | 41 → 41 | burn 17 |
| 358 | 440.883–440.900 | 41 → 42 | Morello Malzahar splash |
| 398 | 441.550–441.567 | 42 → 43 | Morello Malzahar splash |
| 402 | 441.617–441.633 | 43 → 46 | own |
| 408 | 441.717–441.733 | 46 → 46 | burn 17 |
| 430 | 442.083–442.100 | 46 → 46 | second Malzahar splash |
| 467 | 442.700–442.717 | 46 → 46 | burn 17 |
| 469 | 442.733–442.750 | 46 → 47 | second Malzahar splash |
| 494 | 443.150–443.167 | 47 → 50 | own |
| 506 | 443.350–443.367 | 50 → 50 | second Malzahar splash |
| 527 | 443.700–443.717 | 50 → 50 | burn 17 |
| 528 | 443.717–443.733 | 50 → 50 | brief Health flash just after 17 |
| 548 | 444.050–444.067 | 50 → 51 | second Malzahar splash |
| 587 | 444.700–444.717 | 51 → 53 | own + burn 17 + green heal |
| 620 | 445.250–445.267 | 53 → 54 | edge flicker, no distinct hit |
| 647 | 445.700–445.717 | 54 → 53 | burn 17 |
| 650 | 445.750–445.767 | 53 → 54 | Morello Malzahar splash |
| 665 | 446.000–446.017 | 54 → 55 | beam total 33/66/100/200 respectively |
| 674 | 446.150–446.167 | 55 → 57 | own |
| 678 | 446.217–446.233 | 57 → 58 | beam total 33/66/100/200 respectively |
| 686 | 446.350–446.367 | 58 → 59 | Morello Malzahar splash |
| 695 | 446.500–446.517 | 59 → 60 | beam total 33/66/100/200 respectively |
| 710 | 446.750–446.767 | 60 → 61 | burn 17 + beam 133 + orange 35 |
| 726 | 447.017–447.033 | 61 → 62 | beam 167 + splash 39 |
| 739 | 447.233–447.250 | 62 → 63 | beam total 33/66/100/200 respectively |
| 741 | 447.267–447.283 | 63 → 63 | Illaoi 53 + transformation |
| 758 | 447.550–447.567 | 63 → 0 | beam 233 + reset |

The same two Malzahars splash from Sett at 4.7–6.6 and 7.2–9.1 s. The equipped one's next beam splashes at 10.8 then lands directly from 11.1 through reset. The other appears to shoot the 35 at 11.8. Illaoi turns from Sett and connects at 12.4. Fire from 281 through reset, another white 17 at 587 with the attack and a green +23. No shield. The moving edge at 587–649 flickers between 53 and 54 without another clear step. At 726 the tip already looks nearly full. At 739 it crosses threshold by only a few intensity levels.

### B · enemy Illaoi

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 43 | 724.350–724.367 | 20 → 24 | own |
| 49 | 724.450–724.467 | 24 → 26 | agrim's Illaoi swing |
| 52 | 724.500–724.517 | 26 → 26 | Health flash just after swing |
| 136 | 725.900–725.917 | 26 → 30 | own |
| 141 | 725.983–726.000 | 30 → 31 | agrim's Illaoi swing |
| 178 | 726.600–726.617 | 31 → 31 | green +60 |
| 208 | 727.100–727.117 | 31 → 33 | Malzahar splash 47 |
| 230 | 727.467–727.483 | 33 → 36 | own |
| 237 | 727.583–727.600 | 36 → 37 | agrim's Illaoi swing |
| 245 | 727.717–727.733 | 37 → 39 | Malzahar splash 47 |
| 247 | 727.750–727.767 | 39 → 40 | pink confetti, Neeko likely |
| 252 | 727.833–727.850 | 40 → 42 | pink confetti, Neeko likely |
| 254 | 727.867–727.883 | 42 → 46 | Lux beam through cluster |
| 265 | 728.050–728.067 | 46 → 47 | pink confetti, Neeko likely |
| 271 | 728.150–728.167 | 47 → 47 | burn 30 |
| 284 | 728.367–728.383 | 47 → 48 | Malzahar splash 47 |
| 288 | 728.433–728.450 | 48 → 48 | blue shield appears |
| 304 | 728.700–728.717 | 48 → 48 | flash on white segment |
| 322 | 729.000–729.017 | 48 → 52 | own |
| 324 | 729.033–729.050 | 52 → 53 | Malzahar splash 47 |
| 334 | 729.200–729.217 | 53 → 53 | burn 30 |
| 358 | 729.600–729.617 | 53 → 53 | green +40 |
| 360 | 729.633–729.650 | 53 → 57 | agrim's Illaoi slam |
| 394 | 730.200–730.217 | 57 → 57 | burn 30 |
| 409 | 730.450–730.467 | 57 → 58 | agrim's Illaoi swing |
| 415 | 730.550–730.567 | 58 → 62 | own |
| 454 | 731.200–731.217 | 62 → 62 | burn 30 |
| 476 | 731.567–731.583 | 62 → 62 | pink stream and Health edge change |
| 477 | 731.583–731.600 | 62 → 62 | pink stream and Health edge change |
| 495 | 731.883–731.900 | 62 → 63 | +200, source of last pixel unclear |
| 501 | 731.983–732.000 | 63 → 63 | impact just before swing |
| 502 | 732.000–732.017 | 63 → 63 | agrim's Illaoi swing |
| 509 | 732.117–732.133 | 62 → 0 | empty |

Agrim's Illaoi faces her from 0.8 through 8.4 s. Malzahar aims right at Taric and splashes her at 3.5–5.4. Neeko's pink streams cross her at 4.1–4.4 and 7.9–8.4, Lux's split beam at 4.2. The right-hand hits can also be on Taric. Fire from 208 through reset. White shield from 288, last clearly wide at 359, only a sliver near 364 and gone by 409. At 495–508 the tip varies by one pixel.

### C · enemy Annie

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 20 | 792.900–792.917 | 15 → 19 | own |
| 25 | 792.983–793.000 | 19 → 21 | agrim's Illaoi 23 |
| 49 | 793.383–793.400 | 21 → 21 | small orange hit in cluster, ranged source unclear |
| 58 | 793.533–793.550 | 21 → 21 | small orange hit in cluster, ranged source unclear |
| 64 | 793.633–793.650 | 21 → 21 | small orange hit in cluster, ranged source unclear |
| 112 | 794.433–794.450 | 21 → 25 | own |
| 117 | 794.517–794.533 | 25 → 26 | agrim's Illaoi 23 |
| 125 | 794.650–794.667 | 26 → 26 | burn 15 |
| 135 | 794.817–794.833 | 26 → 26 | small Health flash near tick |
| 141 | 794.917–794.933 | 26 → 28 | ranged 17 |
| 187 | 795.683–795.700 | 28 → 28 | burn 15 |
| 188 | 795.700–795.717 | 28 → 28 | small Health flash near tick |
| 204 | 795.967–795.983 | 28 → 32 | own |
| 208 | 796.033–796.050 | 32 → 35 | Malzahar splash + beam |
| 210 | 796.067–796.083 | 35 → 37 | agrim's Illaoi 23 |
| 215 | 796.150–796.167 | 37 → 37 | beam total changes amid other hits |
| 224 | 796.300–796.317 | 37 → 38 | beam total changes amid other hits |
| 238 | 796.533–796.550 | 38 → 42 | pink stream / beam |
| 247 | 796.683–796.700 | 42 → 43 | Malzahar splash + beam |
| 249 | 796.717–796.733 | 43 → 45 | beam total changes amid other hits |
| 254 | 796.800–796.817 | 45 → 45 | burn 15 |
| 255 | 796.817–796.833 | 45 → 46 | pink stream / beam |
| 259 | 796.883–796.900 | 46 → 53 | large blue 181, Lux beam |
| 263 | 796.950–796.967 | 53 → 55 | beam total changes amid other hits |
| 269 | 797.050–797.067 | 55 → 56 | beam total changes amid other hits |
| 285 | 797.317–797.333 | 56 → 59 | Malzahar splash + beam |
| 290 | 797.400–797.417 | 59 → 63 | own |
| 307 | 797.683–797.700 | 63 → 0 | empty |

Agrim's Illaoi swings from 0.4 to 3.5 s and slams near 4.3. Lux, Neeko and Malzahar fire into this pair from about 0.8 s. The 9, 13 and 12 overlap the front line. Individual attributions and some small hit frames are uncertain. Malzahar's beam is on Annie from 3.5 through reset, with pink streams and split light at 3.7–4.5. Fire visible by 80 through reset. Shield starts at 290 and persists.

### C · enemy Elise

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 49 | 793.383–793.400 | 31 → 33 | own |
| 51 | 793.417–793.433 | 33 → 34 | agrim's Elise likely, 35 nearby |
| 141 | 794.917–794.933 | 34 → 37 | own |
| 152 | 795.100–795.117 | 37 → 37 | agrim's Elise likely, 35 nearby |
| 208 | 796.033–796.050 | 37 → 39 | Malzahar splash |
| 232 | 796.433–796.450 | 39 → 42 | own |
| 247 | 796.683–796.700 | 42 → 43 | Malzahar splash |
| 254 | 796.800–796.817 | 43 → 44 | agrim's Elise likely, 35 nearby |
| 270 | 797.067–797.083 | 44 → 44 | burn 16 |
| 285 | 797.317–797.333 | 44 → 45 | Malzahar splash |
| 324 | 797.967–797.983 | 45 → 48 | own |
| 325 | 797.983–798.000 | 48 → 50 | Malzahar splash |
| 335 | 798.150–798.167 | 50 → 50 | burn 16 |
| 354 | 798.467–798.483 | 50 → 50 | agrim's Elise likely, 35 nearby |
| 395 | 799.150–799.167 | 50 → 50 | burn 16 |
| 413 | 799.450–799.467 | 50 → 53 | own |
| 456 | 800.167–800.183 | 53 → 53 | burn 16 |
| 492 | 800.767–800.783 | 53 → 53 | agrim's Elise likely, 35 nearby |
| 497 | 800.850–800.867 | 53 → 56 | own |
| 516 | 801.167–801.183 | 56 → 56 | burn 16 |
| 517 | 801.183–801.200 | 56 → 56 | slight flash after 16 |
| 537 | 801.517–801.533 | 56 → 57 | Malzahar splash |
| 575 | 802.150–802.167 | 57 → 59 | Malzahar splash |
| 580 | 802.233–802.250 | 59 → 59 | burn 16 |
| 585 | 802.317–802.333 | 59 → 62 | own |
| 599 | 802.550–802.567 | 62 → 62 | tip brightens during transformation |
| 600 | 802.567–802.583 | 62 → 63 | tip brightens during transformation |
| 612 | 802.767–802.783 | 63 → 63 | Malzahar splash |
| 614 | 802.800–802.817 | 63 → 0 | empty |

Agrim's Elise faces this side from 0.9 to 5.9 s and again about 8.2, with Taric next door. The first beam splashes from Annie at 3.5–5.4 s, the next from 9.0 through reset. At 492 the 35 and a blue hit overlap. Fire from 208 through reset. Green +22 near 354 and 585. No white shield. The Health jump at 600 accompanies the change of form.

### D · enemy Galio

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 42 | 758.550–758.567 | 26 → 28 | own |
| 49 | 758.667–758.683 | 28 → 30 | Taric 77 or 55 |
| 85 | 759.267–759.283 | 30 → 31 | Gnar projectile likely |
| 93 | 759.400–759.417 | 31 → 32 | Olaf swing, 46 |
| 134 | 760.083–760.100 | 32 → 35 | own |
| 141 | 760.200–760.217 | 35 → 36 | Taric 77 or 55 |
| 150 | 760.350–760.367 | 36 → 37 | Gnar projectile likely |
| 193 | 761.067–761.083 | 37 → 39 | Olaf swing, 46 |
| 211 | 761.367–761.383 | 39 → 42 | large rock, 140 / 142 |
| 227 | 761.633–761.650 | 42 → 44 | own |
| 233 | 761.733–761.750 | 44 → 46 | Taric 77 or 55 |
| 270 | 762.350–762.367 | 46 → 47 | Gnar projectile likely |
| 294 | 762.750–762.767 | 47 → 48 | Olaf swing, 46 |
| 319 | 763.167–763.183 | 48 → 51 | own |
| 323 | 763.233–763.250 | 51 → 51 | Gnar projectile likely |
| 326 | 763.283–763.300 | 51 → 53 | Taric 77 or 55 |
| 377 | 764.133–764.150 | 53 → 57 | large rock, 140 / 142 |
| 394 | 764.417–764.433 | 57 → 58 | Gnar projectile likely |
| 412 | 764.717–764.733 | 58 → 61 | own |
| 417 | 764.800–764.817 | 61 → 63 | Taric 77 or 55 |
| 430 | 765.017–765.033 | 62 → 63 | shield goes up with nearby 47 |
| 443 | 765.233–765.250 | 62 → 0 | empty |

Taric is in front at 0.8–7.0 s and Olaf on the right at 1.6–6.6. Gnar shoots from lower right at about 1.4–6.6, with large rocks at 3.5 and 6.3. The two 46s can swap sources, especially near 394. No clear lasting damage effect. Shield starts at 430 and persists. The tip alternates 62–63 as the badge moves up.

### E · agrim's Taric

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 22 | 247.583–247.600 | 20 → 23 | own |
| 40 | 247.883–247.900 | 23 → 25 | incoming projectile, Yunara likely |
| 42 | 247.917–247.933 | 25 → 26 | Olaf swing |
| 48 | 248.017–248.033 | 26 → 27 | Lux or second projectile |
| 114 | 249.117–249.133 | 27 → 31 | own |
| 129 | 249.367–249.383 | 31 → 32 | incoming projectile, Yunara likely |
| 140 | 249.550–249.567 | 32 → 33 | Olaf swing |
| 207 | 250.667–250.683 | 33 → 37 | own |
| 208 | 250.683–250.700 | 37 → 38 | Lux or second projectile |
| 214 | 250.783–250.800 | 38 → 38 | incoming projectile, Yunara likely |
| 240 | 251.217–251.233 | 38 → 40 | Olaf swing |
| 290 | 252.050–252.067 | 40 → 41 | Lux or second projectile |
| 299 | 252.200–252.217 | 41 → 44 | own |
| 301 | 252.233–252.250 | 44 → 45 | incoming projectile, Yunara likely |
| 327 | 252.667–252.683 | 45 → 55 | Lux split beam |
| 341 | 252.900–252.917 | 55 → 56 | Olaf swing |
| 387 | 253.667–253.683 | 56 → 57 | incoming projectile, Yunara likely |
| 391 | 253.733–253.750 | 57 → 61 | own |
| 407 | 254.000–254.017 | 61 → 61 | Lux or second projectile |
| 408 | 254.017–254.033 | 61 → 61 | flash just after projectile |
| 441 | 254.567–254.583 | 61 → 62 | incoming projectile, Yunara likely |
| 457 | 254.833–254.850 | 62 → 0 | empty |

Olaf swings at Taric from the opening to about 5.7 s, then turns toward Braum. Yunara from upper left and Lux from above fire from about 0.7 through reset. Their first hits are only frames apart. Elise faces Braum. No clear burn. No white shield before empty, blue bubbles and white bar at 459.

### F · agrim's Nasus

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 72 | 161.917–161.933 | 20 → 25 | own |
| 98 | 162.350–162.367 | 25 → 25 | Sett punch |
| 172 | 163.583–163.600 | 25 → 30 | own |
| 199 | 164.033–164.050 | 30 → 31 | Sett punch |
| 273 | 165.267–165.283 | 31 → 36 | own |
| 297 | 165.667–165.683 | 36 → 43 | Sett and gold slash overlap, Qiyana possible |
| 373 | 166.933–166.950 | 43 → 47 | own |
| 397 | 167.333–167.350 | 47 → 49 | Sett punch |
| 419 | 167.700–167.717 | 49 → 56 | large hit with pink light, Lux likely |
| 439 | 168.033–168.050 | 56 → 59 | consecutive close hits, Sett or Illaoi |
| 463 | 168.433–168.450 | 59 → 61 | consecutive close hits, Sett or Illaoi |
| 473 | 168.600–168.617 | 61 → 63 | own |
| 489 | 168.867–168.883 | 63 → 0 | empty |

Sett punches across from the right at 1.6–7.7 s. Qiyana's ring overlaps at 5.0 and she is very close again from 7.0. Lux fires from upper right, with an effect across Nasus and Elise near 7.0. Illaoi comes down onto Nasus around 7.3–7.7. The tag and overlapping models obscure who lands the last two. No clear shield or repeated damage effect.

### G · enemy Swain

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 95 | 1592.650–1592.667 | 37 → 39 | Pyke melee, 65 / 46 / 65 |
| 100 | 1592.733–1592.750 | 39 → 43 | own |
| 108 | 1592.867–1592.883 | 43 → 44 | no distinct hit |
| 149 | 1593.550–1593.567 | 44 → 45 | Pyke melee, 65 / 46 / 65 |
| 157 | 1593.683–1593.700 | 45 → 46 | no distinct hit |
| 184 | 1594.133–1594.150 | 46 → 48 | cyan circle, 94 and fire |
| 186 | 1594.167–1594.183 | 48 → 52 | own |
| 191 | 1594.250–1594.267 | 52 → 54 | blue 99 |
| 195 | 1594.317–1594.333 | 54 → 55 | no distinct hit |
| 203 | 1594.450–1594.467 | 55 → 57 | Pyke melee, 65 / 46 / 65 |
| 226 | 1594.833–1594.850 | 57 → 60 | large purple strike, 723 in cluster |
| 231 | 1594.917–1594.933 | 60 → 63 | green beam splash / purple effects |
| 236 | 1595.000–1595.017 | 63 → 63 | green beam splash / purple effects |
| 244 | 1595.133–1595.150 | 63 → 63 | white 32 near Swain, burn likely |
| 269 | 1595.550–1595.567 | 63 → 63 | green beam splash / purple effects |
| 305 | 1596.150–1596.167 | 63 → 63 | white 32 near Swain, burn likely |
| 307 | 1596.183–1596.200 | 63 → 63 | green beam splash / purple effects |
| 316 | 1596.333–1596.350 | 63 → 63 | green +62 nearby |
| 323 | 1596.450–1596.467 | 63 → 0 | empty |

Pyke attacks up from the left at 1.6–3.4 s, then 200 in the burst near 3.9 and another swing near 5.4. Braum stands beside him but faces the adjacent tank. Alune and Braum's areas overlap from 3.1, a large purple hit follows at 3.8, and Malzahar's beam passes to the right with recurring blue 139 through reset. Fire visible by 191 through reset. The neighbouring 25 and 32 are hard to separate. No white shield. Mana stays full for over a second while stars circle his head.

### H · agrim's Illaoi

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 74 | 1791.617–1791.633 | 20 → 24 | own |
| 166 | 1793.150–1793.167 | 24 → 27 | own |
| 208 | 1793.850–1793.867 | 27 → 51 | yellow disc and large Health loss |
| 262 | 1794.750–1794.767 | 51 → 54 | own |
| 280 | 1795.050–1795.067 | 54 → 63 | green +281 / +393, tip fills |
| 289 | 1795.200–1795.217 | 62 → 63 | gold lightning, moving tip |
| 296 | 1795.317–1795.333 | 63 → 0 | empty |

She moves right into the Gragas group. No sustained direct attacker is clear before the large disc at 3.5 s. The blast overlaps Wukong and Lee Sin. Gragas and the ranged fire from above could be on either neighbour. There is a second bright effect around 4.7. The repeated +24 and white 30 are over the stack above her, with no matching repeated change on her bar. No separable burn or white shield on Illaoi.

### I · agrim's Braum

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 36 | 866.917–866.933 | 35 → 36 | Gnar projectile and flame |
| 68 | 867.450–867.467 | 36 → 37 | Annie attack likely |
| 74 | 867.550–867.567 | 37 → 39 | own |
| 114 | 868.217–868.233 | 39 → 41 | Gnar rock or projectile |
| 142 | 868.683–868.700 | 41 → 43 | incoming from above, source unclear |
| 162 | 869.017–869.033 | 43 → 43 | small Health edge change, possible burn |
| 163 | 869.033–869.050 | 43 → 43 | small Health edge change, possible burn |
| 174 | 869.217–869.233 | 43 → 45 | own |
| 178 | 869.283–869.300 | 45 → 47 | Annie attack likely |
| 222 | 870.017–870.033 | 47 → 49 | Gnar rock or projectile |
| 227 | 870.100–870.117 | 49 → 49 | small Health edge change, possible burn |
| 247 | 870.433–870.450 | 49 → 50 | incoming from above, source unclear |
| 274 | 870.883–870.900 | 50 → 52 | own |
| 280 | 870.983–871.000 | 52 → 53 | Annie attack likely |
| 290 | 871.150–871.167 | 53 → 53 | small Health edge change, possible burn |
| 325 | 871.733–871.750 | 53 → 56 | Gnar rock or projectile |
| 349 | 872.133–872.150 | 56 → 56 | incoming from above, source unclear |
| 354 | 872.217–872.233 | 56 → 56 | small Health edge change, possible burn |
| 375 | 872.567–872.583 | 56 → 59 | own |
| 382 | 872.683–872.700 | 59 → 59 | Annie attack likely |
| 417 | 873.267–873.283 | 59 → 59 | small Health edge change, possible burn |
| 423 | 873.367–873.383 | 59 → 62 | Gnar rock or projectile |
| 443 | 873.700–873.717 | 62 → 63 | incoming from above, source unclear |
| 475 | 874.233–874.250 | 63 → 63 | shield appears |
| 479 | 874.300–874.317 | 63 → 63 | small Health edge change, possible burn |
| 489 | 874.467–874.483 | 63 → 63 | flash on shield |
| 491 | 874.500–874.517 | 63 → 0 | empty |

Gnar fires down from the right from 0.6 s through reset. The dark caster above and Annie on the left also face this pair. Annie's small orange shots and Karthus's effects can be on Illaoi instead. Fire is visible at 36 through at least 443. There are no white damage numbers on this side. The small changes listed are candidates only, including two frames of one flash at 162–163. A first isolated tick cannot be resolved. Shield starts 475 and persists.

### J · agrim's Galio

| Frame | Video s | Mana px | Coincident observation or likely source |
|---:|---|---|---|
| 39 | 1304.733–1304.750 | 26 → 28 | own |
| 45 | 1304.833–1304.850 | 28 → 30 | Leona or nearby melee |
| 59 | 1305.067–1305.083 | 30 → 31 | projectile and flame |
| 74 | 1305.317–1305.333 | 31 → 33 | Mundo swing likely |
| 116 | 1306.017–1306.033 | 33 → 33 | small flash, possible burn |
| 120 | 1306.083–1306.100 | 33 → 33 | small flash, possible burn |
| 126 | 1306.183–1306.200 | 33 → 35 | Leona or nearby melee |
| 132 | 1306.283–1306.300 | 35 → 38 | own |
| 166 | 1306.850–1306.867 | 38 → 40 | Mundo swing likely |
| 176 | 1307.017–1307.033 | 40 → 40 | small flash, possible burn |
| 190 | 1307.250–1307.267 | 40 → 41 | edge only, no distinct impact |
| 206 | 1307.517–1307.533 | 41 → 42 | Leona or nearby melee |
| 214 | 1307.650–1307.667 | 42 → 43 | same edge flickers twice, no distinct impact |
| 219 | 1307.733–1307.750 | 42 → 43 | same edge flickers twice, no distinct impact |
| 224 | 1307.817–1307.833 | 43 → 45 | own |
| 236 | 1308.017–1308.033 | 45 → 45 | small flash, possible burn |
| 256 | 1308.350–1308.367 | 45 → 49 | Mundo swing likely |
| 284 | 1308.817–1308.833 | 49 → 50 | golden missiles / overlapping melee |
| 292 | 1308.950–1308.967 | 50 → 51 | golden missiles / overlapping melee |
| 293 | 1308.967–1308.983 | 51 → 51 | flash after missile |
| 297 | 1309.033–1309.050 | 51 → 51 | small flash, possible burn |
| 303 | 1309.133–1309.150 | 51 → 52 | golden missiles / overlapping melee |
| 304 | 1309.150–1309.167 | 52 → 52 | flash after missile |
| 310 | 1309.250–1309.267 | 52 → 53 | golden missiles / overlapping melee |
| 312 | 1309.283–1309.300 | 53 → 54 | golden missiles / overlapping melee |
| 316 | 1309.350–1309.367 | 54 → 57 | own |
| 321 | 1309.433–1309.450 | 57 → 57 | golden missiles / overlapping melee |
| 323 | 1309.467–1309.483 | 57 → 58 | golden missiles / overlapping melee |
| 330 | 1309.583–1309.600 | 58 → 59 | golden missiles / overlapping melee |
| 340 | 1309.750–1309.767 | 59 → 60 | golden missiles / overlapping melee |
| 343 | 1309.800–1309.817 | 60 → 61 | golden missiles / overlapping melee |
| 349 | 1309.900–1309.917 | 61 → 63 | golden missiles / overlapping melee |
| 351 | 1309.933–1309.950 | 63 → 63 | shield appears |
| 354 | 1309.983–1310.000 | 63 → 63 | small flash, possible burn |
| 360 | 1310.083–1310.100 | 63 → 62 | late flash on shield |
| 365 | 1310.167–1310.183 | 62 → 0 | late flash on shield + empty |

Leona faces Galio from about 0.8–3.5 s and Mundo swings from the left at 1.2–5.8. A projectile from above lands about 1.0. Yuumi's ball crosses the group starting before 0.7 and repeatedly obscures the contact point. Mel's gold volley covers Galio and the next two units at 4.7–6.1, with melee still in progress. Flame from 59 through at least 284. The weak changes at 116–120 could be a heal and tick together. No independent tick numbers. White shield from 351 through reset.

## Method

I decoded the three original 1920 × 1080 recordings with OpenCV at 60 fps, seeking by frame number and checking the first timestamp. I worked in x 400–1519, y 70–849. I matched the bronze and silver badges from recording 5 round 2-5 against grayscale frames in a local search, widening the search when the score fell below 0.645. I checked the identities against the board, items, movement and stills, including the jumps in badge position on transformation.

For a repeatable edge measurement take the first Health fill pixel as (0,0). Average grayscale rows 7 and 8 across the 63 columns. Count to the last column above 65 on a 0–255 scale. I inspected the two rows over time, compared neighbouring crops at changes and checked edge brightness separately. I used the red or green extent of rows 1–3 for Health, excluding the pale shield and brief yellow loss mark. The shield threshold can miss its last thin sliver.

I checked stills at the changes for the swing, projectile, number, flame and Health flash. For the repeated white numbers I also looked for a jump in near-white pixels below the target and compared the new number with the preceding frame. I used the first readable popup even if a Health flash was a frame later. On agrim's side, small flashes without numbers are much less secure. I did not insert ticks at an assumed interval.

## What was seen but not asked

In A the two white numbers recur together despite different widths and different steps on the blue bars. At frame 710 the white 17, an orange 35 and an increment in the blue running total overlap.

## Corrections

None.
