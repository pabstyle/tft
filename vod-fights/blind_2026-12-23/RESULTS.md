# Results of the blind test, agrim's game of December 23

Added only after the predictions were saved in sim/predictions/2026-12-23_six_fights.md. Winners come from the round icons in the recording. Death times are the last moment the reader followed that unit's Health bar, and nobody has checked them by eye yet. Seconds from the fight timer's flip to 30.

| Round | Real winner | Sim, a wins |
|---|---|---|
| 2-2 | b | 0% |
| 2-3 | a | 100% (both True Damage sides) |
| 2-5 | a | 100% |
| 3-1 | a | 13% |
| 3-2 | b | 0% |
| 3-3 | b | 0% |

3-1: Gnar, Draven and Samira were alive at 29.8s with no enemies on screen. The sim left out agrim's Illbeats bonus there.

## 2-2 (b wins, 17.6s, all four of b alive; the sim has that in 30% of runs)

| Dies | Real | Sim, middle (90% of runs) | Inside |
|---|---|---|---|
| a Sett | 6.9 | 6.8 (6.4 to 9.9) | yes |
| a Illaoi | 11.8 | 12.2 (10.5 to 14.7) | yes |
| a Gragas | 13.9 | 14.4 (9.3 to 15.9) | yes |
| a Gnar | 17.6 | 17.1 (15.9 to 20.0) | yes |

## 2-3 (a wins, 27.3s, Gragas and Gnar alive; the sim has that in 37% of side A runs and 26% of side B runs)

| Dies | Real | Sim side A | Sim side B |
|---|---|---|---|
| b Lillia | 7.5 | 7.4 (7.3 to 8.0) yes | 7.4 (7.3 to 8.1) yes |
| a Sett | 15.5 | 15.0 (10.9 to 24.4) yes | 17.9 (12.2 to 18.7) yes |
| b Qiyana | 18.7 | 21.7 (11.9 to 23.4) yes | 21.6 (11.8 to 22.3) yes |
| b Kennen | 21.8 | 20.9 (17.3 to 23.3) yes | 20.1 (17.0 to 23.3) yes |
| a Illaoi | 27.0 | 20.2 (19.0 to 24.6) no, late | 24.4 (23.0 to 25.0) no, late |
| b Senna | 27.3 | 27.0 (25.1 to 28.5) yes | 26.3 (25.0 to 27.7) yes |

Still to read when this was written (all read since, below): 2-5, 3-1, 3-2 and 3-3 in full, and casts, damage panels, contested hexes and opening targets in all six.

## agrim's Illbeats mix: all Health (read from the Health bars)

A Health bar has a line every 300 Health, so the gap between lines gives max Health. Read just before each fight. Precision about 1%.

| Unit | Without Illbeats (2-2, 2-3) | With it | All 10 in Health would give |
|---|---|---|---|
| Illaoi 1-star | 1,260, 1,267 (1,267 expected) | 1,446, 1,438, 1,452, 1,441 (2-5, 3-1, 3-2, 3-3) | 1,419 if added to Frontman's 15%, 1,442 if multiplied |
| Draven 1-star | | 922 (2-5; 825 with no Illbeats Health) | 929 |
| Samira 1-star | | 762 (2-5; 725 with none) | 769 |
| Sett 2-star | 1,740, 1,742 (1,733 expected, with his passive) | 1,872, 1,869 (2-5, 3-2) | 1,864 added, 1,884 multiplied |

Correction, December 23: the "expected" values above leave flat Health out of the percent bonuses. The simulator thread's formula (game-data/combat_rules.json, which matches a Sett screenshot exactly) includes it and gives Illaoi 1,294 and 1,474, Sett 1,768 and 1,917, Draven 957, Samira 783. The bar readings are 2 to 4% below those with and without Illbeats, so the line spacing may read low. Illaoi's rise (14.2% read) then fits adding to Frontman's bonus (13.9%) better than multiplying (16%). All 10 in Health still holds. Open check: a unit whose exact max Health shows in its info panel, against its bar lines in the same frame.

# Full readings, December 23 (after the computer came back)

Damage from the in-game panels. Casts are when the Mana bar empties; Gnar's are his red three-part bar emptying (his rock throws). Survivors and doubtful deaths checked by eye. Champions and stars match the panels in all six fights.

**Illbeats is confirmed.** Illaoi 1-star's info panel at 2-6 shows 1,474 max Health, exactly the simulator's number, so the Health lines on the bar read about 2% low. The Mixer is first opened just before 3-5 (15:34) and left on 5 Health and 5 Attack Damage (checked again at 16:04). It isn't opened after that. From 3-6 Illbeats has 3 units and 16 Decibels: Draven 2-star's panel (1,909 with Radiant Striker's Flail) fits 10 in Health, so the other 6 most likely stay in Attack Damage.

## 2-2, b wins, 17.6s. b keeps Sett, Kayn, Katarina, Ezreal
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 6.9 | 4.5 | 438 |
| a Illaoi | 11.8 | 8.9 | 362 |
| a Gragas | 13.9 | 10.5 | 462 |
| a Gnar | 17.6 | 3.7, 7.3, 10.7, 13.8, 16.8 | 1,582 |
| b Sett | | 8.3 | 575 |
| b Kayn | | 3.3, 6.4, 9.8, 13.5, 17.3 | 3,022 |
| b Katarina | | 4.5, 9.2, 13.9 | 2,138 |
| b Ezreal | | 5.0, 10.8, 16.5 | 992 |

Healing and shields: Kayn 765, b Sett 264, Katarina 218; Illaoi 300, Gragas 290, a Sett 288.

## 2-3, a wins, 27.3s. a keeps Gragas and Gnar
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 15.5 | 7.3 | 355 |
| a Illaoi | 27.1 | 10.8 | 587 |
| a Gragas | | 15.8 | 663 |
| a Gnar | | 3.7, 7.3, 10.6, 13.8, 16.7, 19.3, 21.7, 25.8 | 2,030 |
| b Lillia | 7.5 | none | 186 |
| b Kennen | 21.9 | no Mana | 984 |
| b Qiyana | 18.8 | 5.2, 10.2, 15.3 | 1,506 |
| b Senna | 27.3 | 3.0, 7.0, 11.0, 15.0, 19.0, 23.0, 27.0 | 2,064 |

Healing: Gragas 387, Illaoi 300, Sett 288, Qiyana 68.

Why Illaoi lasts: from her Health bar, she has 73% left at 12s, 67% at 15s, 40% at 18s, 27% at 21s, 12% at 24s, 5% at 27s. Until Sett dies (15.5) Kennen's electricity is on Sett, and Illaoi's big drops (about 123, 143 and 132 at 5.4, 10.5, 15.6) follow Qiyana's casts. Qiyana dies at 18.8, about 3s earlier than in the sim. After that Illaoi and Gragas share Kennen, and from 21.9 only Senna is left.

## 2-5, a wins, 24.6s. a keeps Gnar, Draven, Samira
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 18.9 | 8.1 | 599 |
| a Illaoi | 22.4 | 10.8 | 452 |
| a Gnar | | 3.1, 6.4, 9.5, 12.6, 15.4, 17.9, 20.2, 24.3 | 3,631 |
| a Draven | | 8.6, 17.3 | 1,419 |
| a Samira | | 7.2, 15.6, 24.7 | 1,057 |
| b Sett | not sure, the reader lost his bar for long stretches | 6.1 | 296 |
| b Lillia | 11.0 | 9.8 | 410 |
| b Renekton | 19.1 | 12.3 | 845 |
| b K'Sante | 19.5 | 14.7 | 558 |
| b Lux | 24.6 | 4.3, 9.7, 13.7, 18.0, 21.5 | 2,493 |

## 3-1, a wins, 23.6s. a keeps Gnar, Draven, Samira
| Unit | Dies | Casts | Damage | Blocked |
|---|---|---|---|---|
| a Sett | 12.0 | 5.4 | 422 | 718 |
| a Illaoi | 15.6 | 10.4 | 335 | 852 |
| a Samira | | 7.2, 15.6 | 1,278 | 186 |
| a Draven | | 8.6, 17.2 | 1,560 | 36 |
| a Gnar | | 3.1, 6.5, 9.5, 12.5, 15.2, 17.7, 20.2, 22.4 | 3,835 | 590 |
| b Taric | about 19.6 | 4.4, 12.1 | 1,292 | 1,597 |
| b Renekton | 16.1 | 5.2, 14.0 | 656 | 2,203 |
| b Katarina | 18.0 | 4.5, 9.8, 14.4 | 1,207 | 288 |
| b Zoe | 22.7 | 7.0, 16.1 | 1,985 | 286 |
| b Neeko | 23.6 | 3.6, 7.7, 11.9, 15.7, 20.4 | 1,163 | 130 |

Very close: Gnar falls from 50% Health to about 1% or less between 17.7 and 18.1 and stays there to the end, throwing two more rocks.

## 3-2, b wins, 16.4s. b keeps Olaf, Camille, Kayn, Varus and the Infernal Idol
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Illaoi | 6.3 | 4.2 | 174 |
| a Draven | 10.0 | 8.5 | 426 |
| a Sett | 14.2 | 6.8 | 459 |
| a Gnar | 14.5 | 3.0, 6.1, 9.0, 11.7, 14.2 | 2,330 |
| a Samira | 16.4 | 7.2, 15.7 | 813 |
| b Gragas | 7.9 | 7.4 | 183 |
| b Olaf | | no Mana | 374 |
| b Camille | | not read | 3,997 |
| b Kayn | | not read | 1,699 |
| b Varus | | 4.8, 15.6 | 872 |
| b Infernal Idol | | | 531 |

## 3-3, b wins, 27.6s. b keeps Lillia, Nasus, Kennen, Jax, Seraphine
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Illaoi | 8.6 | 5.3 | 201 |
| a Sett | 12.4 | 9.1 | 348 |
| a Olaf | 18.3 | none | 276 |
| a Draven | 22.6 | 8.5, 17.2 | 742 |
| a Kai'Sa | 23.0 | 3.3, 7.0, 10.1, 13.0, 15.6, 17.9, 20.0, 22.1 | 965 |
| a Gnar | 27.6 | 2.9, 5.9, 8.8, 11.9, 14.4, 16.7, 18.8, 20.8, 22.7, 24.5, 26.3 | 4,097 |
| b K'Sante | 18.6 | 9.8 | 809 |
| b Lillia | | 12.6 | 728 |
| b Nasus | | 14.5 | 750 |
| b Jax | | 3.5, 6.4, 9.6, 12.1, 14.9, 17.8, 20.8, then unsure | 3,719 |
| b Kennen (3-star) | | no Mana | 2,027 |
| b Seraphine | | 7.2, 16.5, 24.9 | 1,778 |

## Where units stand at 2.5s (each player's own row.column; "b's" marks the far side)
- 2-2: Sett 1.4, Illaoi 1.3, Gragas on b's 1.6, Kayn on a's 1.5 (doubtful), b Sett 1.4, Katarina 1.5.
- 2-3: Sett 1.4, Illaoi on b's 1.5, Gragas on b's 2.5, Lillia 1.4, Kennen on a's 1.5, Qiyana 2.4.
- 2-5: Sett 1.3, Illaoi 1.4, b Sett 1.5, Lillia 1.6, Renekton 1.4, K'Sante on a's 1.5, Lux 4.2.
- 3-1: Sett on b's 1.4, Illaoi on b's 1.3, Taric 2.3, Renekton 2.2, Katarina 2.4, back rows unmoved.
- 3-2: Sett, Illaoi, Gragas and Olaf haven't moved. Camille and Kayn weren't followed.
- 3-3: Olaf 2.4, Lillia on a's 1.4, Jax on a's 1.7, Sett, Illaoi, Nasus and K'Sante unmoved.
Who else wanted those hexes isn't read.

# Results of 3-5 to 5-2, December 23

Added after the second set of predictions was saved (sim/predictions/2026-12-23_nine_fights_real_abilities.md) and agrim said to go ahead. Damage is from the in-game panels after each fight. Deaths are the last moment the reader saw the unit's bar, so the real moment is up to about 0.2s later. Winners, survivors and the marked entries were checked by eye. "~" means by eye or doubtful, "?" means not read. A dash under Dies means alive at the end.

| Round | Winner | Length |
|---|---|---|
| 3-5 | b | 17.1 |
| 3-6 | a | ~17.5 |
| 4-1 | b | 14.4 |
| 4-2 | a | ~21.2 |
| 4-3 | a | 21.5 |
| 4-5 | b | 15.7 |
| 4-6 | b | 15.5 |
| 5-1 | b | ~24.1 |
| 5-2 | b | ~12.9 |

## 3-5, b wins, 17.1s. b keeps Xayah, Malzahar, Lillia, Renekton, K'Sante
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 5.7 | 5.6 | 143 |
| a Illaoi | 10.3 | 8.0 | 277 |
| a Kai'Sa | 11.6 | 3.3, 7.0, 10.1 | 526 |
| a Olaf | 14.2 | no Mana | 390 |
| a Gnar | 16.8 | ? | 3,297 |
| a Draven | 17.1 | 8.6 | 2,225 |
| b Xayah | - (100%) | 4.1, 10.0, 15.6 | 4,118 |
| b Malzahar | - (100%) | 5.6, 13.9 | 2,230 |
| b Lillia | - (64%) | 9.8 | 488 |
| b Swain | 13.2 | 6.7 | 442 |
| b Renekton | - (45%) | 9.7 | 771 |
| b K'Sante | - (33%) | 10.2 | 753 |

## 3-6, a wins, ~17.5s. a keeps Draven, Kai'Sa, Braum, Olaf
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Swain | 7.2 | 4.3 | 273 |
| a Sett | 14.4 | 9.5 | 580 |
| a Braum | - (about 60%) | 14.3 | 784 |
| a Illaoi | 14.0 | 9.3 | 619 |
| a Olaf | - (28%) | no Mana | 508 |
| a Kai'Sa | - (100%) | 3.0, 6.4, 9.3, 12.8, 15.2 | 1,990 |
| a Draven | - (100%) | 8.1 | 5,861 |
| b Ezreal (items) | ~17.4 | 3.2, 6.7, 9.8, 13.1, 16.4 | 5,196 or 623 |
| b Ezreal (no items) | 13.7 | 4.6, 8.9 | the other one |
| b Senna | 14.6 | 2.1, 5.3, 8.3, 11.5 | 1,232 |
| b Neeko | 15.3 | 4.1, 8.6, 13.0 | 1,011 |
| b Sett | 9.9 | 9.3 | 233 |
| b Yorick | 11.5 | 7.0 | 1,334 |
| b Swain | 5.7 | 3.5 | 314 |

The panel doesn't say which Ezreal is which. The one with items is almost certainly 5,196.
Blocked: Illaoi 1,353, Braum 1,136, Swain 953, Sett 653, Olaf 618; b Yorick 3,977, Swain 999, Senna 528, Sett 480. Shields and healing: a Braum 592, Illaoi 234, Sett 197, Olaf 188; b Yorick 925, Sett 265.

## 4-1, b wins, 14.4s. b keeps Senna, Akali, Yasuo, Qiyana
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Swain | 7.0 | ? | 115 |
| a Sett | 10.1 | 7.0 | 167 |
| a Braum | ~13.0 | 6.7 | 587 |
| a Illaoi | ~before 7.3 | ? | 178 |
| a Olaf | ~before 7.3 | no Mana | 176 |
| a Kai'Sa | 13.4 | 2.2, 4.4, 6.2, 7.9, 9.3, 10.7, 11.8, 13.1 | 4,323 |
| a Draven | 14.4 | 7.2 | 5,833 |
| b Jax | ~12.0 | 2.8, 5.8, 9.6 | 519 |
| b Amumu | ~9.4 | 4.8 | 369 |
| b Kennen | 8.1 | no Mana | 359 |
| b Yone | ~9.6 | ? | 758 |
| b Akali (True Damage) | - | 4.6, 11.9 | 11,370 |
| b Qiyana | - | 6.5, 11.8 | 1,699 |
| b Senna | - (100%) | 0.6, 3.2, 5.2, 7.6, 9.9, 12.2 | 1,940 |
| b Yasuo | - | 3.5, 6.1, 8.9, 13.8 | 2,319 |

The reader mixed up Akali and Yone when she dashed. Survivors and Akali's items are by eye. Checked again: Jax is the one with the staff who dies at ~12.0.

## 4-2, a wins, ~21.2s. a keeps Draven, Kai'Sa, Braum
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Swain | 18.4 | 6.4, 17.4 | 1,210 |
| a Sett | ~13.7 | 10.3 | 449 |
| a Braum | - (85%) | 9.9 | 440 |
| a Illaoi | 16.1 | 9.1 | 325 |
| a Olaf | 8.0 | no Mana | 252 |
| a Draven | - (79%) | 7.2, 15.8 | 7,704 |
| a Kai'Sa | - (80%) | 2.2, 4.4, 6.2, 7.8, 9.3, 10.6, 11.8, 12.9, 14.0, 15.0, 15.8, 16.8, 17.7, 19.0, 19.7, 20.6 | 6,484 |
| b Vayne | ~21 | 4.8, 14.7 | 6,062 |
| b Varus | ~20.4 | ? | 928 |
| b Camille | 15.9 | 3.1, 8.3, 12.6 | 3,462 |
| b Yorick | 6.3 | 3.2 | 381 |
| b Braum | 8.1 | 7.7 | 237 |
| b Olaf | 18.2 | no Mana | 1,531 |
| b Taric | 13.6 | 11.6 | 407 |
| b Rell | 18.8 | 12.4 | 610 |
| b Infernal Idol | ? | | ~559 (named by elimination) |

Blocked: a Braum 2,796, Olaf 1,792, Swain 1,508, Illaoi 1,364, Sett 551; b Olaf 12,494, Yorick 2,516, Braum 2,188, Rell 1,466, Camille 1,387, Vayne 1,345, Idol ~1,162, Taric 1,155, Varus 178.

## 4-3, a wins, 21.5s. a keeps Draven, Kai'Sa, Braum
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Swain | 12.0 | 4.9 | 530 |
| a Sett | 12.0 | 9.7 | 259 |
| a Braum | - (24%) | 11.8, 18.8 | 623 |
| a Illaoi | 10.3 | 5.2 | 309 |
| a Olaf | 14.1 | no Mana | 456 |
| a Draven | - (51%) | 7.2, 15.9 | 9,784 |
| a Kai'Sa | - (50%) | 2.2, 4.5, 6.2, 7.8, 9.3, 10.6, 11.7, 12.9, 14.0, 14.9, 15.9, 16.8, 19.5, 20.3, 21.5 | 7,434 |
| b Alune | 21.5 | 2.7, 7.5, 12.7, 17.8 | 4,558 |
| b Neeko | 19.3 | 2.0, 4.6, 7.2, 9.6, 12.4, 14.9, 17.5 | 2,771 |
| b Malzahar | 19.5 | 4.1, 10.4, 16.4 | 3,439 |
| b Braum | 16.8 | 11.0 | 418 |
| b Ekko | 16.7 | 7.0, 13.4 | 1,116 |
| b Amumu (one item) | 17.3 | 8.1, 16.6 | 1,620 or 1,319 |
| b Amumu (Prodigy Emblem) | 14.4 | 2.9, 7.9, 11.6 | the other one |

Panel read 0.1s before the end, so Draven and Kai'Sa may be a little higher. b's panel has one more row, a glowing blue crest with 1,692 true damage. That is almost certainly their augment The Drop II (12% max Health true damage to all enemies at 12s): a's Swain and Sett both die at 12.0.

## 4-5, b wins, 15.7s. b keeps Miss Fortune, Akali, Ekko, Yone, Senna, Vi
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 4.6 | 3.2 | 226 |
| a Braum | 15.2 | 5.0, 11.4 | 1,125 |
| a Illaoi | 14.4 | 10.5 | 624 |
| a Swain | 6.9 | 6.4 | 133 |
| a Olaf | 15.7 | no Mana | 540 |
| a Draven | ~8.0 | 6.3 | 3,781 |
| a Kai'Sa | ~8.0 | 2.2, 4.4, 6.3, 7.9 | 2,407 |
| b Miss Fortune | - (100%) | 2.6, 6.3, 10.1, 13.9 | 5,042 |
| b Akali (True Damage) | - | 5.5, 13.3 | 12,244 |
| b Yasuo | ~5.1 | 3.7 | 397 |
| b Yone | - (42%) | 4.6, 10.2 | 1,269 |
| b Senna | - (100%) | 3.0, 5.9, 8.6, 12.2 | 1,278 |
| b Ekko | - (about 60%) | ? | 484 |
| b Kennen | 7.2 | no Mana | 478 |
| b Vi | - (95%) | 4.1, 11.2 | 1,822 |
| b Jax | 2.4 | none | 28 |

Corrected December 23: Ekko lives and Yasuo dies, not the other way round (seen by eye: Yasuo has a white topknot, Ekko a pink bat).

## 4-6, b wins, 15.5s. b keeps Ezreal, Alune, Aphelios, Yone
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 10.9 | 5.9 | 401 |
| a Braum | 14.7 | 2.8, 11.3 | 1,056 |
| a Illaoi | 13.9 | 7.0 | 545 |
| a Swain | 10.9 | 5.4 | 462 |
| a Olaf | 7.8 | no Mana | 226 |
| a Draven | 15.5 | 6.1, 13.8 | 7,372 |
| a Kai'Sa | 15.5 | 2.2, 4.4, 6.2, 7.8, 9.5, 10.7, 11.9, 13.0, 14.1, 15.1 | 5,895 |
| b Ezreal | - (100%) | 4.2, 9.3, 14.4 | 907 |
| b Kayn | 13.4 | 3.3, 6.3, 9.1, 12.7 | 1,836 |
| b Alune | - (100%) | 1.7, 5.9, 10.4, 14.7 | 9,389 |
| b Aphelios | - (97%) | 12.8 | 2,403 |
| b Yone | - (54%) | 4.1, 9.5, 14.5 | 6,065 |
| b K'Sante | 12.4 | 6.7 | 1,455 |
| b Shyvana | 9.0 | 5.8 | 777 |
| b Sett | 9.5 | 3.0, 7.3 | 777 |

Shields and healing: a Braum 2,758, Olaf 1,573, Illaoi 234, Sett 197; b Yone 4,101, Sett 1,188, K'Sante 1,068, Shyvana 589, Alune 217, Kayn 184. Blocked: a Braum 11,672, Olaf 2,226, Swain 1,475, Illaoi 1,276, Draven 1,095, Sett 625, Kai'Sa 571; b Sett 5,008, Yone 3,182, K'Sante 2,676, Shyvana 1,306, Kayn 646, Alune 193, Aphelios 14, Ezreal 0.

## 5-1, b wins, ~24.1s. b keeps Jax, Seraphine, Leona, Tibbers
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 11.0 | 6.2 | 186 |
| a Braum | ~21.2 | 11.0, 16.4, ~21.2 | 2,102 |
| a Illaoi | 8.2 | 3.3 | 216 |
| a Swain | 19.9 | 6.2 | 526 |
| a Olaf | ~24.1 | no Mana | 469 |
| a Draven | ~24.1 | 6.1, 16.0, 23.6 (corrected, see the end) | 11,901 |
| a Kai'Sa | ~22.1 | 2.2, 4.4, 6.2, 7.8, 9.3, 10.6, 11.7, 12.9, 14.0, 15.0, 15.8, 16.8, 17.7, 18.5, 19.2, 20.1, 20.8, 21.4 | 8,019 |
| b Nasus | 20.0 | 4.3, 15.7 | 2,505 |
| b Kennen (3-star) | ~18.6, 20.3 at the latest | no Mana | 1,125 |
| b Leona | - (70%) | 11.7 | 745 |
| b Tibbers | - | ? | 613 |
| b K'Sante | 16.6 | 3.1, 8.1, 13.9 | 3,039 |
| b Jax | - (96%) | 2.8, 5.6, 8.1, 10.8, 13.0, 15.1, 17.2, 19.1, 21.0, 23.7 | 9,570 |
| b Seraphine | - (99%) | 5.2, 12.1, 19.2 | 9,705 |

Seraphine's panel portrait doesn't match her normal one (white and blue hair). She is the only unit left for that row.

## 5-2, b wins, ~12.9s. b keeps Miss Fortune, Vi, Twisted Fate, Senna, Akali, Ekko. agrim is out here
| Unit | Dies | Casts | Damage |
|---|---|---|---|
| a Sett | 9.3 | 5.2 | 217 |
| a Braum | 11.5 | 4.5, 11.0 | 1,461 |
| a Illaoi | 5.9 | 3.7 | 241 |
| a Swain | 11.8 | 6.2 | 528 |
| a Olaf | 9.8 | no Mana | 263 |
| a Draven | ~12.7 | ~3.9, ~9.5 | 15,623 |
| a Kai'Sa | ~12.9 | 2.4, 4.6, 6.4, 8.0, 9.5, 10.8, 11.9 | 4,437 |
| b Miss Fortune | - (61%) | 2.7, 7.0, 10.8 | 4,123 |
| b Yasuo | ~10 | 3.9, 5.6 | 2,919 |
| b Akali (True Damage) | - | 3.4, 10.4 | 15,526 (12,804 magic, 2,358 true, 364 physical) |
| b Twisted Fate | - (71%) | 5.0 | 902 |
| b Senna | - (82%) | 2.5, 5.1, 8.0, 11.5 | 1,202 |
| b Yone | ~4.9 | ? | 232 |
| b Kennen | ~between 10.6 and 12.3 | no Mana | 580 |
| b Ekko | - (about 19%) | 7.8 | 706 |
| b Vi | - (45%) | 3.8, 11.7 | 2,135 |
| b Jax | 1.7 | none | below the visible panel |

Corrected December 23: Ekko is the one who lives. Yone dies to Draven around 4.9 and Yasuo around 10.

# Why True Damage Akali survives (4-1, 4-5, 5-2)

**That opponent has the augment Celestial Blessing III** (icon matched by eye with the game's own art, on their board in all three fights): their whole team gets 25% Omnivamp, and excess healing becomes a shield of up to 1,000. In 4-5 Miss Fortune's shielding total is exactly 1,000. Akali's own total is 2,475 in 4-1 and 1,219 in 4-5, nearly all shield.

Her bar, followed by her three items every 0.1s. Health + shield in % of the bar's width. When Health and shield pass max Health the bar shrinks both to fit, so 60+32 means a shield of about half her Health. A full bar reads 93 to 98.

| Fight | First cast: gone, back | Health + shield before, after | Second cast: gone, back | Before, after |
|---|---|---|---|---|
| 5-2 | 3.4, 5.5 | 95+1, 80+14 | 10.4, 12.4 | 40+0, 49+0 |
| 4-1 | 4.6, 6.6 | 93+5, 58+35 | 11.9, 14.0 | 85+0, 79+18 |
| 4-5 | 5.5, 7.6 | 95+0, 60+32 | 13.3, 15.3 | 61+32, 61+32 |

She is gone 2.0 to 2.1s each cast. The shield doesn't run out by itself: in 4-5 it stays at 32 from 7.6 to 13.3.
- 5-2 after 5.5: 71+21 (5.9), 78+15 (6.5), unclear until 7.4, 87+0 (7.4), 84 (8.0), 76 (8.5), 73 (9.4), 65 (9.9), 53 (10.1), 41 (10.2). At 12.8 she is at about 24, then 54 at 13.0.
- 4-1 after 6.6: 61+32 until 9.3, 69+26 (10.0), 75+21 (10.4), 84+13 (10.5), 91+6 (10.6), 98+0 (10.9), 85+0 (11.6).

Her attacks before the first cast are at (Mana steps of 10): 5-2 1.0, 1.6, 2.2, 2.7, 3.3. 4-1 1.1, 2.0, 2.8, 3.6, 4.4. 4-5 1.8, 2.6, 3.4, 4.2, 5.4.

Where she goes (each side's own row.column, from her bar, not calibrated for her height):
- 5-2: starts b 3.4, stops at b 1.3 at 0.6 next to Braum, whom she most likely attacks. Back at b 2.3 (5.5), then on agrim's 2.4 from about 7.4. Back at agrim's 2.6 to 2.7 (12.4), on Draven and Kai'Sa.
- 4-1: starts b 3.2, stops at b 2.3 at 0.7. Her target there isn't clear. Back at b 2.3 (6.6), agrim's 2.4 from 8.1, agrim's 2.7 at 14.0, on Draven.
- 4-5: starts b 3.6, walks round the side to agrim's 2.2 by 1.3 and attacks Sett until he dies at 4.6, then moves a hex right and casts at 5.5. Back at agrim's 2.6 (7.6), next to Draven and Kai'Sa.

Draven's targets, from where his numbers appear:
- 5-2: Jax (347, dies), then Yone standing by Swain (392 at 2.9), who dies to his cast around 4.9. Then Yasuo, the nearest enemy, from about 6.1 (401 each) until he dies around 10. Not Akali before about 10. She drops 65 to 41 at 10.0 to 10.2, which could be him.
- 4-1: Kennen from 7.0 (168, then 625 from his cast at 8.2), who dies about 8.1. Then Yasuo (240 at 9.7). No hit on Akali seen between 7 and 11.

# Augments in the nine fights (icons compared by eye with the game's own art)

They are in the nine board files too. agrim: Shopping Spree, Pandora's Items III, and from 4-2 Glass Cannon II.

| Round | Opponent |
|---|---|
| 3-5 | Hedge Fund, The Immortal Journey |
| 3-6 | Flexible, Baron's Lair |
| 4-1 | Pain into Passion, Celestial Blessing III |
| 4-2 | Radiant Relics, Golden Gamble+, Gilded Steel |
| 4-3 | The Trait Tree, Lucky Gloves+, The Drop II |
| 4-5, 5-2 | Pain into Passion, Celestial Blessing III, Booster Pack++ |
| 4-6 | Heartsteel Prismatic Tour, Baron's Lair, Duo Queue |
| 5-1 | Build A Bud, Prismatic Ticket, Malicious Monetization |

Malicious Monetization is a guess: the icon is a gold hand with coins, and the art for that augment isn't in the data. It has no effect in the fight. The plus signs come from the round the augment was offered in, since the icons are the same.
Bling on the opponent's record player at 1s (for Pain into Passion): 408 in 4-1, 560 in 4-5, covered in 5-2.

# Three follow-up readings, December 23

**Draven in 5-1.** The casts first listed (10.0 and 19.1) were reader errors: his Mana bar was covered. Read directly from his bar, his Mana empties at 6.13, 16.0 and 23.6. Attack Mana arrives at 0.27, 1.40, 2.47, 3.60, 4.73, 5.80, then 7.80, 10.07, 11.13, 12.20, 13.40. Up to the first cast this matches 4-6.
After it he is stunned twice (stars over him in stills at 8.7 and 9.2, and from 14.5 to 15.1; his bar jumps at about 8.5 and 14.2, so probably knocked up). Each stun costs him one attack. The exact start and end weren't read. Olaf has stars at 8.7 too, and Swain at 9.2. Jax is next to him both times, but the source wasn't confirmed.
His passive Mana (2 px of 84 about every 0.5s) keeps ticking while stunned: 76, 78, 80, 82, 84 at 13.80, 14.13, 14.73, 15.07, 15.53.

**Seraphine in 5-1.** Superstar. At 5.6, 0.4s after her Mana empties, seven blue star notes are in the air, one for each of agrim's seven units, and they land at about 5.8 to 6.1. The same volley shows at 12.5 and 19.55. The pink stream at her target runs alongside it. Damage per note isn't readable.

**Akali in 4-5.** Draven falls from 58% to about 27% at 7.3 to 7.6. Akali is back at 7.6. Draven (27%) and Kai'Sa (77%) both vanish at 8.03 as a red burst appears. The burst is centred on Draven, the unit she jumped over; Akali is at its edge and Kai'Sa, one hex from Draven, is inside. That it is her bomb is inferred from the timing and place.

**Akali's slashes in 4-5.** Six slashes about 0.27s apart, each taking roughly a quarter of the target's Health. Four on Swain: 86 to 58% (6.13), 57 to 33% (6.40), 30 to 6% (6.67), then he heals to 17% and is gone at about 6.93. Two on Draven: 79 to 54% (7.20), 53 to 27% (7.43 to 7.47). Draven is flat at 79% from 5.8 until 7.17. The bomb follows at 8.03.
Hexes at about 7.0 (bars, heights calibrated on the starting board): Swain agrim's 2.4, Braum 1.5, Illaoi 1.6, Olaf in the enemy front row, touching agrim's 1.6 and 1.7, Draven 4.6, Kai'Sa 4.7. From Swain that is Braum 1 hex, Illaoi 2, Olaf 3, Draven 3, Kai'Sa 4.
She appears on a different side of Swain between slashes (star flashes at 6.2, 6.47, 6.67, 7.0).
At 7.0, just after Swain's fourth slash, her flash is on the side of him facing Draven. In a straight line, to within about half a hex, she is then 2 hexes from both Braum and Draven, 2.4 from Illaoi and 3 or more from Olaf and Kai'Sa. So the choice of Draven over Braum isn't explained by distance from Swain's hex.

## Walking paths

Added December 24, 2026: `paths_first_5s.csv` and `routes_first_5s.csv` hold every unit's place in the first seconds of 15 fights, made as for the later recordings. 2-1 and 2-6 are left out, because agrim was watching another board when they began.

175 of the 189 units lie on the hex grid. The rest have a `fit` over 0.12:
- Gnar in 2-2 to 3-3, who hops.
- Olaf in 4-2, 4-3, 4-5, 5-1 and 5-2, and Yorick in 3-6. Where looked at, they read about 0.15 hexes to one side but their hexes are right.
- Varus and the enemy Olaf in 4-2. Varus is read off the board from 0.4s, so leave him out.

4-2 corrected on December 25 from Codex's blind reading [0006](../../research/findings/0006-when-units-leave.md): Camille in 4-2 dies at 15.9, not 10.9, and casts twice more.
