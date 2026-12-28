# Fights read from recordings

One fight file per fight, in the simulator's format, with a labelled board picture. Run one from `../sim` with `node sim.mjs ../vod-fights/<file>.json`.

**Who read what** is in [sources.json](sources.json): agrim, a number on the screen, a script, a script with an AI's corrections in it, or an AI. Only the first two count as evidence until agrim has checked a random sample of a script's readings. A new file needs a line there, and the sim's tests check that it has one.

## Round 2-2, December 22 (`2026-12-22_2-2.json`)

Patch 19.2b, stage 2. Recording: "Screen Recording 2026-12-22 233414.mp4", fight from 7:24.97 to 7:48.80 (frame accurate, 30 fps). agrim confirmed the board.

agrim won with all four alive. Only agrim's own damage panel was opened, so there are no healing, blocked or enemy numbers.

### Measured (times are seconds into the fight)

| What | Seen | Notes |
|---|---|---|
| Fight length | 23.8 | |
| Damage | Katarina 1,962, Viego 1,055, Renekton 548, Illaoi 443 | From the panel |
| Katarina casts | 4.2, 9.0, 13.8, 18.6 | |
| Seraphine casts | 7.7, 16.1 | |
| Other casts | Renekton 4.5, Nasus 7.8, Lillia about 14.8 | |
| Deaths | Kennen about 11.3, Nasus about 14.5, Lillia about 19.6, Seraphine 23.8 | First three to within about half a second |
| Attack fills Mana, then Mana drops to 0 | 0.27s | Katarina (4 casts) and Seraphine's second cast. Probably the end of the attack animation |
| Katarina: Mana drop to next attack landing | 1.40s twice, 1.43s once | Attacks are 1.06s apart, so the cast takes about 1.0 to 1.1s, not 0.5s |
| Katarina attack interval | 1.06s | Matches 20% Slayer plus about 5% Fighter Attack Speed in stage 2 |
| Seraphine Mana lock | 2.47s and 2.50s | The whole cast (her notes last 2.5s) |
| Seraphine Mana | 7 per attack, about 2 per second | As the rules say |
| Overflow Mana | Kept | Seraphine restarts higher after overfilling more. About 1 Mana less than expected |
| Mana gained during the lock | Seems to be lost | Regen in the lock did not come back |
| Seraphine attack wind-up | About 25 to 28% of an attack | Time from lock end to first attack, two samples |
| Nasus Mana lock | About 5.7s | His whole field, plus the start of the cast |
| Nasus heal pop-ups | +45, about every half second | Data says 100 a second, which would be 50 each. Unexplained |

The 1 second minimum Mana lock is **not** settled. Katarina's first attack after a cast lands 1.4s later, so it only shows her lock is no longer than that.

### Against the simulator

The first run flagged fight length, Katarina and Viego. After the fixes made in the simulator thread nothing is flagged. Facts that led there:

- Kennen's 13 is a flat 13 off each hit. Viego's 10 swords land as one hit (146 on Kennen).
- Katarina waits for Nasus and attacks him first. Kennen's Health: 87% at 3s, 34% at 6s, 21% at 9s, dead at 11.1s.
- After Nasus dies at 14.5s, Katarina, Renekton and Viego all go to Lillia. No second Renekton spin is visible before she dies at 19.6s.

## The other early fights (agrim confirmed the units on December 22; stars and items not mentioned)

| Round | Real result | Sim as of 12:55 UTC, 1,000 runs | Outside the normal range |
|---|---|---|---|
| 2-1 | Won in 21.6s, 2 alive | Wins 0.5% | Winner, Katarina and Viego damage |
| 2-3 | Won in 12.6s, 4 alive | Wins 100%, 13.3s | Katarina low (994 vs 1,119) |
| 2-5 | Won in 24.5s, 4 alive | Wins 100%, 22.8s without the Bongos | Karthus, Syndra and Zoe low |
| 3-1 | Won in 18.7s, 5 alive | Wins 100%, 18.1s without the Bongos | Karthus low, Renekton and Zoe high |

2-6 is Yamataka against Badger, which agrim watched (`2026-12-22_2-6.json`). `deaths_seen` in each file is to about 0.3s. `node tools/deaths.mjs <file>` prints the sim's typical death times beside it.

### Front line death times (seen, then sim typical)

| Round | Unit |
|---|---|
| 2-1 | Elise 13.4 / 12.0, Renekton 14.6 / 12.9 |
| 2-2 | Kennen 11.1 / 14.7, Nasus 14.5 / 15.9 (before the simulator thread's opening-target filter) |
| 2-3 | Elise 5.4 / 5.2 |
| 2-5, no Bongos | Gragas 15.7 / 18.5, Lillia 21.2 / 15.8, agrim's Illaoi 13.0 / 16.8 (dies in 60% of runs) |
| 3-1, no Bongos | Lillia 12.9 / 11.7, Jax 15.7 / 13.1 |

No single pattern of tanks dying early.

### Found in these fights

- **Briar (2-1)** casts at about 4.0, 9.1, 14.4 and 19.4s, so every 5.1s. The stand-in casts every 2.6s because her three fast attacks refill her Mana. She also leaps to a far enemy each cast; the stand-in stays on Katarina. In a scratch copy, no Mana during those three attacks plus the leap took agrim's wins from 0.5% to 72%.
- **Camille (2-1)** casts at the right times (about 4.4, 8.6, 12.8s), but Illaoi stays near full Health through all three, so her cone does not reach everyone near her target. Limiting it to one target as well gave 100% wins and Viego, Renekton and Illaoi damage in range. One target is a rough stand-in for a cone.
- **Karthus (2-5, 3-1)** recasts when his target dies. The stand-in has no recast. A rough recast raised him from 1,104 to 1,296 in 2-5 (seen 1,794) and 876 to 1,119 in 3-1 (seen 1,534), so something else is missing too. His beam lands about 0.9s after it appears.
- **Bongos (2-5, 3-1)**: the drums vanish about 0.6s into the fight and no enemy is visibly knocked up around 8s or 16s, including those next to Renekton. The knock-up guess makes 2-5 4 to 5s too short. Armor from Steel Drums does not fit either: agrim's Illaoi and Swain lose Health faster than that.
- **K/DA (2-5)**: the shields appear on Gragas, Lillia, Evelynn and Neeko at 0 and again at 8.0s. The sim leaves this out, which fits Lillia and Evelynn dying early there.
- **Katarina** is low in 2-1 and 2-3 as well. Not explained.

## Follow-up readings (December 22)

- **The damage panel counts damage past zero Health.** In 2-3 the four enemies have 2,950 Health together (700 + 900 + 550 + 800) and the panel adds to 3,129. Elise and Annie died before their Mana filled, so there was no extra Health or shield, and Renekton's 240 spin took about 36% of Elise and 27% of Annie, so no hidden bonus Health either.
- **2-5, Renekton is on Lillia from his first hit (0.8s) until she dies at 21.2s.** CORRECTED December 22: earlier notes said he hit Gragas and that nobody targeted Lillia until 15.9s. That was wrong, and agrim spotted it. At each of the 13 basic attacks checked (0.8 to 18.1s) the hit flash is on Lillia. From about 3 to 12s Renekton's own bar covers the right third of hers, which is why hers looked flat. Gragas (big, bearded) dies at 15.7s and Lillia (deer legs, lantern) at 21.4s, so those were not mixed up. The casters hit Annie until 7.4s, then Gragas. Lillia heals 367 at about 7.5s and 400 at about 19.2s.
- **3-1, Renekton is on Lillia too**, from 0.8s until she dies at about 12.9s (not 12.5), then Jax. Jax is next to him from about 0.5s but is not his target. This replaces "probably Jax".
- **3-1, Swain:** fights Katarina until she dies at 14.1s, then Jax until 15.7s, then Syndra. He casts once, at about 9s, and his ring ticks for 12 to 13 on each enemy it reaches. Health: 86% at 5s, 58% at 8s, then down to about 36% at the end. Never close to dying.
- **2-1, Briar:** Katarina from 0 to 4s, Illaoi 4 to 9.1s, Katarina 9.3 to 14.1s, Viego 14.4 to 19.4s, then Katarina, who dies at 20.8s.
- **2-1, Camille:** basic attacks seem to go to Renekton. Each of her three casts (4.4, 8.6, 12.8s) hits both Renekton and Katarina, not Illaoi. Katarina's bar (share of full): 90% at 4s, 73% from 5 to 8s, 52% at 9s, 32% at 12s, 7% at 13s, then about 10% until 19.4s.
- agrim won every fight in this recording, so it has no loss to test the odds with. 2-6, which they watched, is read too (last section), but it was one-sided as well.

### Who walks first

- Neither side. In the 18 later combat starts checked (bars tracked at 15 fps, some of them other players' fights or PvE), units on both sides leave their starting hexes together, within about a tenth of a second where both sides' bars could be tracked. 2-1 and 2-3 look the same.
- A unit already next to an enemy stays put. That is why Renekton and Elise don't move in 2-1, nor Renekton, Elise and Annie in 2-3.
- agrim was home in 2-2, 2-5 and 3-1, away in 2-1 and 2-3.

### One empty hex between two units: who takes it?

29 round starts checked with the hex grid laid over them. A case counts only if both units fight up close and neither was already next to an enemy. Bottom side is agrim, at home every time.

| Round start (video time) | Took the hex | Stayed |
|---|---|---|
| 2-2 (7:24.9) | Nasus, away | Katarina |
| 2-5 (10:17.1) | Lillia, away | Renekton |
| 2-5 (10:17.1) | Illaoi, home | Annie |
| 3-1 (13:40.7) | Lillia, away | Renekton |
| 3-1 (13:40.7) | Swain, home | Katarina |
| 22:35.6 | enemy front unit (not identified), away | agrim's front unit (not identified) |
| 29:46.0 | enemy unit (probably Kennen), away | agrim's front unit (not identified) |
| PvE 5:01.5 | agrim's unit (probably Jax) | minion |
| PvE 12:32.6 | krug | Illaoi |

- Away took it 5 times and home 2 times against players; PvE split 1 and 1. A fair coin gives a split this uneven or worse about half the time.
- Not "away always" or "home always": both happen inside the same fight, twice.
- Speed doesn't explain it: Katarina, a Fighter, lost to a slower Tank both times.
- 2-5 and 3-1 have almost the same layout and came out the same way, so they may not be independent. A hidden fixed order can't be ruled out. Nine cases are too few.
- All the player cases have agrim at home. No away case met the rule.
- Later steps and mid-fight moves gave no clean case: units there start walking at different moments, so the first to be free simply goes first. The mid-fight part of the later fights was not searched frame by frame.

### Casts and attack speed (seconds into the fight)

| | 2-5 | 3-1 |
|---|---|---|
| Renekton casts | 2.6, 11.0, 19.0 | 2.4, 10.1, 18.1 (corrected; the last never lands) |
| Syndra casts | 3.2, 7.6, 12.0, 15.4, 19.8 | 3.1, 7.1, 11.2, 15.2 |
| Karthus casts | 6.1, 14.7, 23.5 | 6.0, 13.3 |
| Zoe casts | 8.3, 18.6 | 8.1 |
| Seconds between attacks: Renekton | 1.23 | about 1.2 |
| Syndra | 1.07 (1.20 then 0.95) | 0.94 (1.06 then 0.82) |
| Zoe | 1.14 | 1.13 |

Casts are when the Mana bar empties. In 2-5 Annie never cast: her Mana was still filling when she died. Renekton's hits on Lillia drop from 53 to 48 between about 8.4 and 13.1s, which looks like her 10% Weaken. No enemy in 2-5 has items. In 3-1 only Renata Glasc does. Yamataka's augment icon is a spoon (not identified); Badger's looks like Flowing Tears (not confirmed).

**Swain's ring (3-1)** ticks every 0.5s: new numbers at 829.8, 830.3, 830.8, 831.3, 831.8, 832.3 and 832.8 in the recording, on two enemies each time (12 and 13, then 14 and 15 from 832.3).

### 2-5, agrim's Illaoi and the enemy casts

- **Illaoi dies at 13.0s, not 11.7** (corrected December 22; the hit that kills him is Evelynn's third cast, and his body falls at 13.1s).
- His Health: 86% at 3s, 62% at 5s, 36% at 6s, 32% at 7.5s, 50% at 9s (after his heal), 33% at 9.5s, 29% at 11s, about 10% at 11.5s.
- He casts once, at about 8.0s, and heals 336.
- The big drops line up with Evelynn's casts (4.9, 9.5, 12.9s) and Neeko's beam, which lands about 0.7s after Neeko's casts (5.1, 10.7s). Evelynn stands beside him throughout.
- After Annie dies, **Karthus goes to Gragas**: his recast beam lands on Gragas at about 8.5s and his next cast (14.7s) kills Gragas. **Illaoi goes to Lillia**: hit flashes on her at 9.7, 11.2 and 12.8s.
- Enemy casts: Gragas 8.7 (his only one); Lillia about 7.4 and 19.1; Neeko 5.1, 10.7, 15.8, 21.4; Evelynn 4.9, 9.5, 12.9, 16.6, 21.3.

### Where Evelynn teleports at the start

Hexes are the sim's (row, column from each side's own view). Times are seconds into the fight.

| Fight (recording time) | Her start | Her target | Lands | Hexes straight behind the target |
|---|---|---|---|---|
| 2-5 (10:17) | b r1c2 | Illaoi, a r2c6 at the start | **stays on b r1c2** | r3c6 has the Bongos, r3c7 has Karthus |
| 15:14 | b r2c3 | unit on a r1c5 | a r2c4 | r2c4 and r2c5, both free (a tie) |
| 23:50 | b r3c4 | unit on a r1c5 | a r2c5 | r2c5 is the one in line, free |
| 29:46 | b r3c4 | unit on a r1c4 | a r2c3 | r2c3 is the one in line, free |
| 30:57 (someone else's board) | b r3c4 | unit on a r1c5 | a r2c5 | r2c5 is the one in line, free |

- In 2-5 she does play the teleport (gone at 0.12s, back at about 0.42s) but comes back on her own hex. Illaoi starts walking at about 0.1s, the Bongos start breaking at 0.45s and are gone by about 0.6s. So they are still standing when she teleports.
- Best reading: she only takes a hex straight behind her target, in line with where she stands, and stays put if it is taken. Only 2-5 shows the blocked case. It would also fit if she aimed at Illaoi on his next hex (r1c6), where Renekton on r2c5 is behind him.
- Her target in the four later fights is judged from where she lands. In 2-5 it is seen: her first hits land on Illaoi at about 1.05, 2.3, 3.4 and 4.6s.
- Nobody was seen attacking her while enshrouded in 2-5. Zoe's bubble still hits her (195 at 9.9s).

### Who units pick when their target dies

Hexes are from agrim's side (row, column). "Steps" is hex distance, "line" is straight-line distance in hexes.

| Fight, time | Unit | Took | Over | What it shows |
|---|---|---|---|---|
| 2-5, 7.1s | Karthus r3c7 | Gragas r2c4 (3 steps, line 2.65) | Lillia r1c5 (3 steps, 2.65) | exact tie, both Tanks |
| 2-5, 7.1s | Zoe r4c6 | Gragas (3 steps, 2.65) | Lillia (3 steps, 3.00) | same steps and role, the shorter line won |
| 2-5, 15.7s | Syndra r4c5 | Lillia r1c5 (3 steps, 2.65) | Evelynn r1c6 (3 steps, 2.65) | exact tie, the Tank won |
| 2-5, 15.7s | Zoe r4c6 | Lillia (3 steps, 3.00) | Evelynn (3 steps, 2.65) | same steps, the Tank won over a shorter line |
| 2-5, 15.7s | Karthus r3c7 | Evelynn (2 steps) | Lillia (3 steps) | fewer steps beat the Tank |
| 3-1, 15.7s | Karthus's recast | Renata, b r4c3 (6 steps, line 5.57) | Syndra, b r4c4 (6 steps, 6.00) | same steps, the shorter line won |

- Order that fits all of these: steps, then role, then straight line. Only the first row is left over, so one case can't say what breaks a full tie.
- Karthus's targets, 2-5: Annie until 7.1, Gragas until 15.7, Evelynn until 23.6, then Neeko. Beam hits: Annie 292, Gragas 215 (8.5s); Gragas 290 (15.7s), Evelynn 256 (17.1s).
- Karthus's targets, 3-1: Katarina from the first attack until she dies at 14.3. Beam hits: Katarina 366 (7.1s, no kill); then Katarina 330 (14.3s), Jax 239 (15.7s), Renata 222 (17.1s), Syndra 151 (18.4s). The recast reached Renata and Syndra from r3c7, well past his attack range.
- Corrected death times: Annie 7.1 in 2-5 (was 7.4), Katarina 14.3 in 3-1 (was 14.1).

### Syndra's attack timing

Launch times, read from the frame where her Mana jumps, which is also where the orb leaves her hand. Good to one frame (0.03s). "Cast" is when her Mana bar empties, "ball" is when the volleyball is struck.

- **2-5:** 0.27, 1.47, 2.43, cast 3.30 (ball 4.30), 5.27, 6.47, 7.40, cast 7.67 (ball 8.73), 9.63, 10.87, 11.80, cast 12.03 (ball 13.07), 14.03, 15.23, cast 15.47 (ball 16.50).
- **3-1:** 0.20, 1.27, 2.07, cast 3.17 (ball 4.17), 5.17, 6.20, cast 7.17 (ball 8.17), 9.13, 10.20, 11.03, cast 11.30.
- With no cast between them, the first gap after the start or a cast is long (2-5: 1.20, 1.20, 1.24, 1.20; 3-1: 1.07, 1.03, 1.07) and the second is short (2-5: 0.97, 0.93, 0.93; 3-1: 0.80, 0.83). The two average 1.07 to 1.08 in 2-5 and 0.92 to 0.95 in 3-1, which fits base Attack Speed 0.75. The first version of this table gave 1.2 and 1.05, which were only the long gaps.
- Mana empties about 0.25s after the bar fills. The ball is struck 1.00 to 1.07s after that, and her next attack launches 1.96 to 2.00s after the Mana empties, in both fights.

### 2-5, Lillia from start to death (dies 21.2s)

Bar readings are good to about 1.5% (one pixel is 1.2% of her Health, about 15).

- **Health, clear:** 12.0s 67%, 12.8 64%, 13.1 60%, 14.4 56%, 15.7 51%, 16.5 49%, 16.8 45%, 16.9 23%, 17.6 21%, 17.8 19%, 18.1 15%, 18.7 13%, 19.0 10%, 19.2 42% (heal +400), 19.9 17%, 21.05 15%, 21.15 12%, 21.2 dead.
- **Health, partly hidden by Renekton's bar:** at least 65% from 2.9 to 11.1s, at least 80% from 11.2 to 11.9s. Working back from the damage numbers, she was about 87% just before 12.0s and close to full after her first heal (+367 at 7.5s).
- **Shields:** a white shield piece on her bar from 0.4 until at least 2.5s, about 185 at 0.5s if she was at full Health (estimate). The bubble is around her until about 3.5s, and again from about 8.2 to 9.6s. No shield after that.
- **Renekton's hits on her:** 53 at 0.87, 2.07; cast 251 at 3.6; 53 at 4.77, 5.97, 7.17; 48 at 8.4, 9.6, 10.87; cast 242 at 12.0; 48 at 13.1; 53 at 14.4, 15.65, 16.83, 18.05; cast 288 at 19.9; 48 at 21.15. 1,109 by 17s, 1,498 in all. No gaps except his casts, when 1.5s, 1.1s and 1.85s pass before the cast lands. His first two casts also hit Gragas (198, 187) and the third hits Evelynn (268).
- **Syndra's balls:** 1 Annie 215 (4.8s), 2 Gragas 218 (9.0s), 3 Gragas 213 (13.35s), 4 Lillia 280 (16.9s), 5 Lillia 280 (21.2s, kills her). Every one bounces to Neeko for 98.
- **Mana:** 41% at 0.4s, 49% at 0.8, 52% at 2.0, 58% at 2.4, 69% at 3.5, then hidden. Empties at 7.70 (heal shows at 7.5). Stays empty until 8.87, then 9% at 9.1, 11% at 9.6, 20% at 10.9, 33% at 12.0, 39% at 12.5, 43% at 13.1, 52% at 14.4, 61% at 15.8, 66% at 16.8, 78% at 16.9, then hidden until 19.1, when it is full or nearly. Heals at 19.2, empties at 19.45, starts again at 20.6.

### Zoe's ball, every cast on screen

Four casts: three in player fights and one in 2-7 against Krugs. Zoe is on no other board seen in the recording (checked at each round start and in stills every 9s after 14:30, so a short look at someone else's board could be missed). Distances are in hexes; "off the line" is from the straight line between Zoe and the enemy she aims at.

| Cast | Zoe | Mana empties | Thrown | Back past her | Hit | Aimed at | Who it hit | Off the line |
|---|---|---|---|---|---|---|---|---|
| 2-5, first | r4c6 | 8.33 | 8.40 | 9.53 | 9.85 | Neeko b r4c1 | Evelynn on b r1c2, 195 | 0.28 |
| 2-5, second | r4c6 | 18.67 | 18.70 | 19.87 | 20.37 | Neeko b r4c1 | **Neeko, 470**, passing Evelynn on a r1c6 | Evelynn 0.71 |
| 3-1 | r4c5 | 8.20 | 8.28 | 9.43 | 9.60 | Syndra b r4c4 (from the angle) | Jax on a r2c4, 282 | 0.55 |
| 2-7 (Krugs) | r4c6 | not read | 8.13 | 9.28 | 9.65 | the farther of two Krugs | that Krug, 462 | clear path |

- She throws it straight away from the enemy she aims at, and it leaves the bottom of the screen about 0.2s later, so the turning point is never seen. It comes back along the same line and passes her about 1.15s after the throw.
- On the way out it flies about 11.5 hexes a second at a steady speed. On the way back it moves at about 4 where it can be seen. If both speeds hold off-screen, it turns 3 to 4 hexes behind her (estimate).
- It hits an enemy 0.55 off the line and misses one 0.71 off, so its hit distance is somewhere between.
- Evelynn was not enshrouded for the second cast: her dark smoke is gone by 15.2s, attacks were landing on her, and Renekton's spin hit her at 19.9s. In the first cast she was enshrouded and the ball still hit her.
- None of the four casts killed anyone, so the ricochet was never seen.

### How far ranged units attack from

Every unit here has range 4 in the data. "Steps" is hex distance, "line" is straight-line distance in hexes. a and b hexes are each side's own view.

| Fight, time | Unit | Target | Steps | Line | Moved? |
|---|---|---|---|---|---|
| 2-5, 13.4 to 20s | Neeko b r4c1 | Renekton a r2c5 | 5 | 4.58 | no |
| 3-1, 0.2s | Syndra b r4c4 | Renekton a r2c5 | 5 | 4.58 | no |
| 3-1, 0.4s | Renata b r4c3 | Renekton a r2c5 | 5 | 4.36 | no |
| 2-2, start | Seraphine b r4c7 | Renekton a r1c5 | 6 | 5.29 | yes, one step |
| 2-2, 0.9s | Seraphine b r3c7 | Renekton a r1c5 | 5 | 4.36 | stops here |
| 2-3, start | Malzahar b r4c7 | Renekton a r1c5 | 6 | 5.29 | yes, one step |
| 2-3, 1.1s | Malzahar b r4c6 | Renekton a r1c5 | 5 | 4.58 | stops here |
| 3-1, 16.9s | agrim's Zoe a r2c4 | Renata b r4c3, then Syndra b r4c4 (18.0s) | 5 | 4.36 both | walked up, stops here |
| 3-1, 18.1s | agrim's Syndra a r2c5 | Syndra b r4c4 | 5 | 4.58 | walked up, stops here |

- **The limit is a straight line, somewhere between 4.58 and 5.0 hexes** (settled by round 2-6, below). It is not "5 steps": Neeko was 5 steps and exactly 5.0 from Renata there and had to step closer.
- It holds for new targets, not only ones already being attacked.

**Is it the target's size?** (agrim's idea, checked December 22.) Renekton does grow with each cast. Judged by how high his Health bar sits above his hex in 2-5, he is about 1.18x his starting size after the first cast, 1.35x after the second and 1.5x after the third (rough). But the long reach doesn't need it:

- 3-1, 0.2s: the enemy Syndra attacks Renekton from 4.58, the same distance as Neeko in 2-5, before he has cast. He is 2-star with 3 items there. In 2-2 he is 1-star and hasn't cast, and Seraphine attacks him from 4.36.
- 3-1, 18.1s: agrim's Syndra stops and launches at the enemy Syndra from 4.58. That target is 1-star with no items. Karthus's beam kills her as the orb arrives, so the hit itself isn't seen.
- 3-1, 16.9 and 18.0s: agrim's Zoe attacks Renata (1-star, 3 items), then Syndra (1-star, no items), from 4.36.
- Nobody was seen walking closer to a normal-sized unit from 5 steps away.

### Cast lengths of the other champions

Seconds after the Mana bar empties, good to about 0.05s unless marked. "Next attack" is a hit for melee units and a launch for ranged ones.

| Champion | Casts read | Effect | Next attack | Normal gap |
|---|---|---|---|---|
| Swain | 3-1 (8.67) | first ring damage 0.43 | about 1.8 (fairly sure) | about 1.6 (guess) |
| Illaoi | 2-5 (about 8.25), heal also in 2-1 (13.37) | heal 0.2 to 0.3 before the bar empties; slam 0.65 after (86 on Gragas) | 1.45 | 1.5 to 1.6 |
| Zoe | 2-5 (8.33, 18.67), 3-1 (8.20) | ball thrown 0.03 to 0.08; back past her 1.2; hit 1.40 to 1.70 | 2.00, 2.00, 2.00 | 1.13 |
| Viego | 2-1 (4.83), 2-2 (4.93) | swords 0.97, 1.00 | 1.94, 1.93 | 1.0 |
| Evelynn | 2-5 (4.9, 9.5, 12.93, 16.67, 21.3) | burst within 0.05 | 0.80, 0.80, 0.73, 0.73 (not readable after 12.93) | 1.17 |
| Lillia | 2-5 (7.70, 19.47), 2-2 (14.80) | heal 0.2 to 0.27 before the bar empties (2-5); her strike not read | 1.43, 1.40, 1.46 | 1.67 to 1.73 |
| Gragas | 2-5 (8.73) | buff; no Mana gained until 13.53, 4.8s later | not read | not read |
| Neeko | 2-5 (5.1, 10.7, 15.8, 21.4) | three beams land at about 0.4, 0.55 and 0.8 (first cast) | 1.00, 1.07, 1.00, 1.03 | 1.45 |
| Camille | 2-1 (4.17, 8.33, 12.33) | not read | 1.06, 1.04, 1.04 | 0.86 to 1.06 |
| Jax | 3-1 (3.7, 6.8, 9.67, 12.4, 14.87) | not read | 0.70, 0.70, 0.70, 0.63, 0.66 | 1.23 falling to 0.76 as he casts |
| Malzahar | 2-3 (7.63) | beam from about 0.15 to 2.2 | 2.80 | 1.25 |

Not readable: Briar and Elise (hidden in the pile). No cast by Annie in 2-3 or 2-5, and Kennen has no Mana bar.

### Round 2-6, the Neeko fight agrim watched (Yamataka against Badger, 11:32)

a is Yamataka's side. Times are seconds into the fight (it starts at 11:32.2). No target looked grown.

| Time | Neeko on | Target | Steps | Line | What she does |
|---|---|---|---|---|---|
| 0.6 | a r4c1 | Badger's 2-star Lillia, b r1c4 | 5 | 4.58 | attacks without moving |
| 9.9 | a r4c1 | Katarina, b r1c3 (corrected, not Jax; after the first target dies at about 9.5) | 6 | 5.29 | steps to r4c2, attacks from 4.58 |
| 13.0 | a r4c2 | Syndra, b r4c3 | 7 | 6.56 | walks to r2c3, attacks from 4.58 at 14.3 |
| 16.7 | a r2c3 | Renata, b r4c2 (after Syndra dies at about 16.65) | 5 | **5.00** | **steps to r2c4**, attacks from 4.58 at 17.7 |

### Do units stop off the hex centres?

No case found. Exact positions were worked out from the Health bars, using each champion's bar height and the camera angle. On units still on their starting hexes the error is usually 0.02 hexes and at worst about 0.15 (mostly up and down the screen, where items lift the bar).

- **End of 3-1:** Zoe is 0.03 from the centre of a r2c4 and has stood there since 16.6s at the latest. Syndra is 0.07 from the centre of a r2c5, reached at about 17.9s. Both float, so their shadows and bodies sit apart, which makes them look off the hex.
- **21 other stops after walking** (melee, tanks and ranged, all six fights including 2-6): 0.01 to 0.10 from a centre. Four more show 0.2 to 0.4 up the screen only (Illaoi and Renekton while casting, Kennen, Swain in Demon Form), which is most likely the bar lifting, so those can't be judged.
- **They don't stop when the target comes into range.** Syndra passes 4.96 at 17.7s and keeps walking to the centre at 4.58. Neeko in 2-6 also finishes her step, from 5.00 to 4.58.
- **Closest two standing units:** 0.94 to 1.00 hexes, which is one hex within the error. Units in the middle of a step were not checked for this.

## Method

`tools/` holds the scripts, written for the sandbox on agrim's PC. `homo.py` turns screen positions into hexes using a frame where the grid is showing. `track.py` reads a Mana bar off each frame. The coordinates in them fit agrim's 2560x1440 home board. Nothing here alters the recording.

A unit with no Mana bar at all is a clue: here it showed the enemy was Kennen, not Kobuko.

## 3-1, every hit from Renekton, Karthus and Swain (December 22)

Times are when the number appears. "c" is a crit. Each list was checked against the in-game panel.

- **Renekton:** Lillia 42 (0.8), 59c (2.0); cast lands 3.4 on Lillia 178 and Jax 169; Lillia 38 (4.57), 38 (5.70), 38 (7.03), 47c (8.23), 33 (9.43); cast lands 11.0 on Lillia 191 and Jax 181; Lillia 38 (12.2); Jax 36 (13.4), 56c (14.7); then 50c (17.8). Total 1,194, panel 1,199. His third cast starts at 18.1 and the fight ends before it lands (the earlier "about 17" was wrong).
- **Neither cast touches Katarina.** Only two numbers appear each time and her bar doesn't move. She stands on her starting hex, b r1c3, all fight, two steps (1.73 hexes) from Renekton on a r2c5. Lillia is on a r1c5, Jax on a r2c4, Swain on a r1c6. Which of the two numbers is Jax's comes from their positions and his higher Armor.
- **Karthus:** Katarina 28c (about 1.1, partly hidden), 28c (2.43), 18 (3.70), 18 (5.03), 28c (6.37), beam 366 (7.03), 28c (8.30), 20 (9.63), 20 (11.03), 18 (12.37), 18 (13.63), beam 330 (14.3, kills). Recasts Jax 239, Renata 222, Syndra 151. Total 1,532, panel 1,534. No attacks after Katarina.
- **Swain on Katarina:** 26 (0.97), 26 (2.70), 24 (4.37), 24 (6.03), 21 (7.70), cast 8.67, 21 (10.37), 33c (12.03), 24 (13.77). Every 1.67 to 1.73s, 199 in all. Ring from 9.03, every 0.5s: Katarina 13 five times, then 15 six times; Lillia 12 five times, then 14 three times. The ring does not reach Jax until Swain moves.
- **Katarina's Health:** the opening shield takes about 150 and is gone at about 4.4. 98% at 5.1, 88% at 6.4, 32% after the first beam, 31% at 9, 25% at 10.5, 21% at 11.3, 12% at 12.1, 9% at 13, 5% at 14.2. From 7.1 to 14.2 she takes about 358 but loses only about 180, so she regains roughly 180 in small steps. Slayer Omnivamp looks too small for that; Renata's Hextech Gunblade healing the weakest ally would fit. That cause is a guess.
- **Lillia:** Syndra's balls 334 (4.57), 300 (8.57), 334 (12.75, kills). One heal, +400 at 5.77. No second heal. Health about 51% after 4.57, 44% after 8.57, 32% just before 11.0, 18% after, 12% at 12.2. Between 2.6 and 4.5 and between 5.8 and 8.5 Renekton's bar hides the upper part.
- **Jax:** Zoe's ball 282 at 9.60, then the casts above, Karthus's 239 kills at 15.7.

## 2-3, who kills Malzahar (December 22)

- Annie and Elise die at 5.3 and 5.4. Katarina and Renekton go to Malzahar, Viego and Illaoi to Karthus.
- Katarina leaves at about 5.6, is beside Malzahar at about 6.7 and first hits at 7.0. Renekton leaves at about 5.9, once his cast is over, arrives at about 7.6 and first hits at 8.13.
- **Katarina:** 33 (7.0), 33 (8.07), 46c (9.13), 33 (10.2), cast 133 (10.2) and 266 (11.07), 33 (11.87).
- **Renekton:** 55 (8.13), 77c (9.60), 55 (11.17), 77c (12.67, kills). No second cast.
- Total 841 against Malzahar's 800 Health, so no hit is missing.
- Malzahar's Health: 96% at 7.0, 83% at 8.1, 79% at 9.1, 69% at 9.6, 46% at 10.2, 14% at 11.1, 7% at 11.2.

## 3-1: Syndra's bounces, Renekton's Mana, Renata's Toxin (December 22)

**Syndra's bounces (agrim's).** Every one goes to the enemy Syndra at the back (b r4c4), never Katarina, Jax or Renata, about 0.35 to 0.45s after the ball hits: 107 (5.0), 107 (9.0), 119 (13.1), then 116 (17.1) after a fourth ball does 356 to Renata at 17.0. For the first three, seen from Lillia along the ball's line (from a r4c6), the enemy Syndra is 14 degrees off the line, Renata 30 (and has 3 items), Katarina 60, Jax 120. The game data has StartingBounceAngle 120. If that means 60 degrees each side, Katarina is exactly on the edge. "Farthest" fits just as well. Katarina, Jax and the enemy Syndra all have no items.

**Renekton's Mana after his first cast.** The bar is 84 pixels for 110 Mana, so 1 pixel is 1.3 Mana and small steps are only good to about 1.5.

- Empty from 2.45. First fill at 4.13, so 1.7s after emptying and 0.75s after the spin lands. After his second cast: 10.13 to 11.97, 1.85s. In 2-5: 1.6, 1.6 and 1.8s. So nothing is gained for about 1.6 to 1.85s, own regen included.
- Between jumps he gains about 4.6 to 5 a second. Adaptive Helm 3 + Protector's Vow 1, times 1.15, is 4.6.
- Jumps (Mana): 4.13 +4, 4.57 +6.5 (own hit), 5.70 +8 (own hit), 5.77 +2.6, 6.03 +6.5 (Beach Pop), 6.10 +12 (enemy Syndra's ball), 6.60 +5 (Lillia's strike), 7.00 +12 (own hit and Jax's bash together), 7.47 +2.6, 8.20 +5 (own hit), 8.67 +2.6, 9.00 +6.5 (Beach Pop), 9.10 +2.6, 9.43 +5 (own hit). Full at about 9.9, empties at 10.13. Causes in brackets are matched by timing.
- Beach Pop pays at 6, 9 and 12s. The 3s one falls in the lock and is lost.
- Regen about 27, own hits about 29 and Beach Pop about 11.5 leave about 43 Mana from being hit between 4.1 and 9.9s.

**Renata's casts:** 2.40, 6.60, 11.07, 14.87. The bar lands on Renekton all four times (2.9, 7.1, 11.6, 15.4). The two extra stacks: 1st Swain (3.0) and Karthus (3.15); 2nd Zoe and Syndra (both about 7.5); 3rd Swain (11.65) and Karthus (11.9); 4th Zoe (15.7) and Syndra (15.8). So she takes the two without Toxin first, then goes back to Swain and Karthus once all five have it. Her Mana is empty for about 1.15 to 1.25s after each cast. Karthus's basic hits drop from 20 to 18 only after the 1st and 3rd casts, which fits Captivated (10% less damage).

## K/DA cuts Mana cost twice, and Evelynn has no hidden Mana gain (December 22)

Read frame by frame from round 2-5 and from round 2-6 (agrim watching Yamataka's same board fight Badger). The bar is 84 pixels wide. Percentages are shares of a full bar.

- **Evelynn's bar is flat between attacks** in both rounds (for example 21 to 22 pixels from 1.07 to 2.2s, 52 to 53 from 6.9 to 7.9s, 47 to 48 from 10.3 to 11.4s). At 1.5 Mana a second it would have moved 3 to 4 pixels each time.
- **At about 8.1 to 8.2s the bars of K/DA units step up together:**

| Round | Unit | Before | After | Expected if max Mana drops 8% again (x 1.087) |
|---|---|---|---|---|
| 2-5 | Evelynn | 75 | 82 | 81.5 |
| 2-5 | Neeko | 45 | 49 | 48.9 |
| 2-5 | Gragas | 71 | 77 | 77.2 |
| 2-6 | Evelynn | 76 | 83 | 82.6 |
| 2-6 | Neeko | 45 | 49 | 48.9 |
| 2-6 | Lillia | 65 | 71 | 70.7 |
| 2-6 | Annie (not K/DA) | 47 | 47 | no change |

  Lillia in 2-5 had just cast and was empty. Gragas in 2-6 was empty too.
- **One Evelynn attack** fills about 23 pixels (27%) before 8s and 25 (30%) after. 10 of 36.8 is 27.2%, 10 of 33.9 is 29.5%.
- **Carry-over right after her casts:** 2-5: 7%, 27%, 15%, 4%, 23%. 2-6: 7%, 27%, 15%, 4%. Expected with 36.8 then 33.9 and nothing lost: 9%, 28%, 16%, 5%, 23%. It shows about 0.37s after the bar empties.
- No third step at 16s: her attacks still fill 25 to 26 pixels afterwards.
- Nothing else moves Evelynn's bar: no jumps from area damage or from allies casting or dying.
- **Neeko** gains about 2 Mana a second plus about 7 an attack, which is the ordinary Caster rate. So no team-wide Mana regeneration on that board.
- **Yamataka's augment** is a spoon, most likely Silver Spoon (10 XP, no Mana). Matched by picture and name only.

## Round 2-6 as a blind test (December 22)

The boards went to the simulator thread first and it predicted before seeing the result (`../sim/predictions/2026-12-22_2-6.md`). Not fully blind: it had read Neeko's target table above, which hints at the winner.

| | Real | Predicted: usual (90% of runs) |
|---|---|---|
| Winner | Yamataka | Yamataka, 100% |
| Length | 18.7 | 19.8 (18.4 to 22.7) |
| Survivors | Lillia, Annie, Evelynn, Neeko | the same four in 62% |
| Badger's Lillia dies | 9.23 (corrected from 9.35) | 10.5 (9.6 to 10.6), **outside** |
| Gragas dies | 10.8 | 10.6 (7.6 to 11.0) |
| Katarina dies | 12.7 | 13.9 (12.6 to 15.2) |
| Syndra dies | 16.65 | 17.0 (16.2 to 18.2) |
| Renata dies | 18.65 | 19.8 (18.4 to 22.7) |
| Evelynn casts | 4.6, 9.2, 12.6, 16.4 | 5.8, 10.6, 14.4, 18.2 |
| Neeko casts | 5.2, 11.1, 16.0 | 5.0, 11.0, 15.6 |
| Yamataka's Lillia casts | 12.9 | 8.4 |
| Annie casts | 15.8 | 13.8 |
| Gragas casts | 5.7 | 6.3 |
| Badger's Lillia casts | 6.2 | 6.1 |
| Katarina casts | 4.6, 10.2 | 4.5, 10.1 |
| Syndra casts | 4.7, 11.2, 16.1 | 4.7, 9.6, 14.6 |
| Renata casts | 2.8, 7.2, 11.4, 15.7 | 2.6, 7.1, 11.1, 15.6 |

- **Opening:** Evelynn lands on b r2c3 (measured, 0.03 hexes from its centre). The sim puts her on b r2c4 every time. Both hexes are behind Badger's Lillia; b r2c3 is the one further along the line from Evelynn's own hex. Annie steps to b r1c5, as predicted. Nobody else moves.
- **Contested hexes:** none between enemies at the start. When Badger's Lillia dies, her hex b r1c4 is the nearest way to Katarina for both Annie and Yamataka's Lillia. Annie takes it, and Lillia walks round by r2c4 and r2c5 to r1c6 (9.4 to about 10.5s).
- **Not readable:** damage numbers (none shown for either side) and the damage panel.
- One-sided, so it doesn't test close odds. Once anything is tuned on it, it stops being a blind test.

### 2-6: who attacks whom, Syndra's Mana, Annie's bars

Targets come from the white hit flash. "Fairly sure" means worked out from timing or by elimination.

- **Badger's Lillia attacks Gragas** from 0.5s until she dies. At each of her attacks (0.5, 2.2, 3.9, 5.5) Gragas flashes, and Yamataka's Lillia never flashes before 9.35s. Gragas (a r1c5) and Lillia (a r1c4) are both beside her and both Tanks, so this is a second full tie that goes to Gragas, after Karthus in 2-5.
- **Rest of Badger's team:** all on Gragas until he dies at 10.8, then all on Annie to the end (Katarina's switch is fairly sure). Yamataka's Lillia takes only splash and Toxin.
- **Renata's bar** lands on Gragas (3.3, 7.65), then Annie (11.7, about 15.9). Extra stacks: Evelynn and Annie, then Lillia and Neeko, then Lillia and one not read, then two not read.
- **Yamataka's team:** all five on Badger's Lillia until 9.35. Then all on Katarina until 12.7. Then Evelynn, Annie (fairly sure) and Neeko on Syndra until 16.65, then Renata. Yamataka's Lillia leaves a r1c6 at about 14.0 and goes to Renata, not Syndra: she stops on b r3c2 at 15.3 and hits Renata at 15.6 and 17.3. Final hexes: Annie b r3c3, Evelynn b r3c4.
- **Badger's Syndra** launches at 0.37, 1.83, 3.03, then 6.67, 8.13, 9.33, 10.97, then 13.13. Her bar fills by regeneration at 4.47 with no attack, and empties at 4.70. After that cast the bar stays empty until the 6.67 attack, so nothing is carried over. Before the second cast an attack does launch at 10.97 on a bar that is 83 of 84 pixels full; it empties at 11.20 and comes back at 12.97 showing 19 pixels (6.8 Mana). So extra Mana is kept, but only when an attack overfills the bar. Both casts start about 0.23s after the bar is full.
- **Annie's Mana** (of 80): 19 at 0, 25 at 2.2, 30 at 3.3, 34 at 4.3, 40 at 6.0, 45 at 7.7 to 9.9, 52 at 10.2, 60 at 11.7, 70 at 12.6, 78 at 14.4, 80 at 15.6, empties 15.77.
- **Annie's Health:** 99% at 4, 94% at 8, 92% at 9.2, 82% at 10 (Katarina's spin), 71% at 12.5, 46% at 12.6 (Syndra's ball), 40% at 13.2, 30% at 14.4, 25% at 15.4, 20% at 15.6. She loses about 80% before she casts, nearly all after 9.8s.

### 2-6: Gragas's Health

Share of max Health (his bar is 84 pixels, 1 pixel is about 11 Health, so read these as good to about 1.5 points).

| Time | 2.5 | 3.0 | 3.5 | 4.0 | 4.35 | 4.4 | 5.0 | 5.2 | 5.25 | 5.6 | 6.0 | 6.15 | 6.2 | 6.5 | 6.7 | 7.0 | 7.5 | 7.65 | 8.1 | 8.5 | 9.0 | 9.5 | 9.8 | 9.9 | 10.4 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| % | 89 | 88 | 83 | 76 | 75 | 68 | 63 | 62 | 46 | 42 | 43 | 39 | 17 | 20 | 10 | 12 | 7 | 4 | 5 | 8 | 13 | 15 | 11 | 4 | 5 |

- **Shields:** the first K/DA shield is 12% and gone by 0.8s. The second appears at about 8.2s, 12% again, is down to about 4% at 9.0 and gone at 9.1.
- **Big hits (Health, from the bar):** Katarina's spin 4.37, about 70; her strike 5.23, about 145; Syndra's ball 6.17, about 215; Badger's Lillia's strike 6.70, about 100; Katarina's second spin 9.87, about 70; her second strike 10.77 kills him. All of them fit about 61% of the listed damage.
- **Healing:** starts right after his Mana empties at 5.70 (first rise at 5.73) and is still going at 9.5 and probably 10.4. He dies about 5.1s after the cast. While the second shield soaks the hits, 8.2 to 9.0s, his Health rises in small steps of a pixel or two, about 85 a second (give or take 15).
- **He gets as low as about 35 Health** at 7.65 to 8.1s, before the second shield. So living to 10.8 instead of dying around 7.5 was a very close thing.

### 2-6: Badger's Lillia and Neeko, exact timings

- **Badger's Lillia, Mana of 100** (1 pixel is 1.2): 39 at 0, 46 at 0.47, 48 at 0.77, 49 at 1.0, 51 at 1.2, 52 at 2.0, 59.5 at 2.13, 61 at 2.6, 63 at 2.93, 64 at 3.13, 71 at 3.83, 74 at 4.33, 76 at 4.57, 83 at 4.60, 84.5 at 4.63, 87 at 5.47, 95 at 5.50, 99 at 5.70, full at 5.87. Big jumps of about 7 come with her own attacks (0.47, 2.13, 3.83, 5.50, so every 1.67 to 1.7s) and with Evelynn's burst (4.60). Her cast glow starts at 6.04 and the bar is empty from 6.17.
- **After her cast** Mana first returns at 7.60 with a hit flash on Gragas at 7.63, so she attacks at about 7.6 (fairly sure, because Renata's bar lands on him at the same moment). Nothing of hers lands on him after that: the only flashes up to 9.35 are at 8.63 (Katarina) and 9.10 (Renata), and his Health plus shield doesn't drop at 8.8. Her next attack was due at about 9.3.
- **Yamataka's Neeko** launches at 0.63, 2.10, 3.53 and 4.97 (every 1.43 to 1.47s). The 4.97 one fills her bar, and it empties at 5.20, 0.23s later, the same wait as Badger's Syndra. Her three beams hit at 5.73, 5.94 and 6.14, so 0.53, 0.74 and 0.94s after the bar empties. Next launch 6.27.

### 2-6: the last swing of Badger's Lillia, frame by frame

Frames are 1/30s. **She dies at 9.23, not 9.35 as first read** (9.35 was the end of the burst effect).

- **Her attacks land** at 0.47, 2.13, 3.83, 5.50 and 7.60. The staff starts to swing back about 0.2s before each: first movement 5.30 for the 5.50 hit, about 7.40 for the 7.60 hit.
- **She does start one more.** The staff is up behind her at 9.10 and coming down at 9.17 to 9.20. By her 1.67s rhythm it was due at 9.27.
- **She dies first.** Her Health bar is there at 9.20 and gone at 9.23, the same frame Evelynn's burst appears and Evelynn's Mana empties. The body finishes the swing (the staff head reaches Gragas at about 9.27) but he neither flashes nor loses Health. The flash on him at 9.10 to 9.20 is Renata's bolt, launched at 8.63.
- So the attack misses by about one frame (0.03 to 0.05s).
- **Her Health near the end** (1,260 max, 1 pixel is 15): 36% at 7.0, 32% at 7.13, 27% at 7.87, 24% at 8.23, 15% at 8.77, 12% at 8.80, 11% at 9.00 (about 135 Health), then Evelynn's burst.

### 2-6: what damages Badger's Lillia, 0.5 to 9.23s

1,260 max Health, 84 pixels, so 1 pixel is 15 Health and each drop is good to about one pixel. Who caused a drop is matched from Mana jumps, visible missiles and hit flashes. The bar drops up to 0.07s before the flash shows, so times here replace flash times where they differ.

| Time | 1.0 | 2.0 | 3.0 | 4.0 | 5.0 | 5.65 | 5.87 | 5.93 | 6.3 | 7.0 |
|---|---|---|---|---|---|---|---|---|---|---|
| Real % | about 98 | 94 | 82 | 71 | 50 | 39 | 27 | 60 | 49 | 36 |
| Sim % | 98 | 93 | 82 | 73 | 53 | 45 | | | 55 | 45 |

- **Heal:** from 27% to 60% in one frame at 5.93, about 405. It comes 0.06s after her Mana fills (5.87), before the bar empties at 6.17. Her strike lands at 6.70.
- **Drops (Health):** 1.20 60, 2.13 45 (Lillia), 2.60 30, 2.83 45, 2.93 30 (Gragas), 3.13 30, 3.83 60 (Lillia), 4.00 45 (Neeko), 4.57 45 (Annie), 4.60 180 (Evelynn's burst), 4.63 30 (Gragas), 5.37 15 (Evelynn), 5.47 45 (Neeko), 5.50 75 (Lillia), 5.70 75 (beam 1), 5.87 75 (beam 2), 6.13 90 (beam 3), 6.17 45 (Annie), 6.60 30 (Evelynn), 6.77 30 (Neeko), 6.97 105 (Gragas), 7.13 45 (Lillia), 7.77 15 (Evelynn), 7.87 45 (Annie), 8.23 45 (Neeko), 8.77 90 (Gragas), 8.80 45 (Lillia), 9.00 30 (Evelynn), 9.23 dead (Evelynn's burst).
- **Gragas** attacks at about 1.0, 2.93 and 4.63, then with his cast active at 6.97 (about 105) and 8.77 (about 90). The first is less sure, because he is also being hit then.
- **Evelynn** attacks at 0.77, 2.00, 3.13, 4.33, 5.37, 6.60, 7.77 and 9.00. Bursts at 4.60 and 9.23, so 0.27 and 0.23s after the attack that fills her bar. The burst damages in the same frame her Mana empties.
- **Yamataka's Lillia** attacks at about 0.47, 2.13, 3.83, 5.50, 7.13 and 8.80. The 5.50 hit is about 1.4x her usual, so probably a crit; Neeko's at 5.47 may be one too.

### 2-5: when Gragas's attacks land

A check of the simulator's idea that Gragas's swing takes about 1.0s to land. Its prediction was made before looking. All on agrim's Renekton. Times are good to about 0.05s.

- He walks from 0.47 and stops on his hex at 0.87. First hit at 1.77, so **0.90s after stopping** (predicted about 1.0).
- Then about 3.53 (less sure, Renekton's spin lands at the same moment), 5.37 and 7.33 (his last before the cast). Gaps 1.76, 1.84, 1.96.
- Mana empties at 8.73. First hit after it at about 9.98, so **1.25s after emptying** (predicted 10.0; 2-6 gave 1.27). The next is at about 11.80.

### Enemy Lillia's Mana and attacks at the start of 2-5 and 3-1

Renekton's bar covers the right quarter of hers, so her Mana is only readable up to 69 of 92 in 2-5 and 75 of 100 in 3-1. One pixel is 1.1 to 1.2 Mana. Attacks are matched from the hit flash on Renekton and, where visible, the Mana jump. The first of each fight rests on the flash and on her 1.67s rhythm; its jump is not visible.

| | 2-5 | 3-1 |
|---|---|---|
| Stops next to Renekton | about 0.5 | about 0.4 |
| Her attacks | 0.77, 2.43, 4.10, 5.77, 7.43 | 0.75, 2.40, 4.07, 5.73 |
| Mana (max 92 / 100) | 39 at 0.2; 48 at 1.23; 50 at 2.03; 56 at 2.43; 68 at 3.53 to 3.7 (Renekton's spin); 69 or more from 4.10 | 40 at 0.1; 49 at 1.23; 50 at 1.63; 51 at 1.83; 54 at 1.97; 58 at 2.40; 60 at 2.47; 61 at 2.97; 69 at 3.33 (Renekton's spin); 74 at 4.07; 75 or more from 4.13 |
| Heal | number shows by 7.50 | number shows by 5.77 |

- In both fights the heal comes within about 0.1s of an attack of her own, so that attack most likely fills her bar.
- She hits about 0.3s after she stops.

### One clock for all fights, and Renekton's opening Mana

**The shared frame:** the round timer at the top flips from empty (0) to full (30). It is good to one frame (0.03s). On the times used in this README it falls at **0.07 in 2-5, 0.17 in 2-6 and 0.03 in 3-1**. Subtract those to put the fights on one clock. (2-1, 2-2, 2-3 not checked.) Times elsewhere in this README are NOT shifted.

After subtracting, agreement is much better: Syndra's first launch is 0.20, 0.20 and 0.17; Lillia's first hit is 0.70 (2-5) and 0.72 (3-1) when she walks, 0.30 (2-6) when she doesn't.

**agrim's Renekton, Mana of 110** (1 pixel is 1.3 Mana; README times, not shifted):

| | 2-5 | 3-1 |
|---|---|---|
| At the start | 60, then 82.5 at 0.07, 84 at 0.13 | 60, then 84 at 0.03 |
| Up to his first hit | 85 (0.37), 86 (0.60) | 85 (0.23), 86 (0.53), 89 (0.70) |
| First hit | 94 (0.83) | 97 (0.80) |
| Between | 96 (0.87), 97 (1.10), 98 (1.37), 100 (1.60), 101 (1.77), 102 (1.87) | 98 (0.90), 100 (1.03), 101 (1.27), 102 (1.53), 103 (1.73) |
| Second hit | 107 (2.03), 109 (2.10) | 109 (1.97), full (2.07) |
| Full | 2.37 on the bar | 2.07 |
| Bar starts to lift (cast begins) | 2.50 | 2.30 |
| Mana empties | 2.70 | 2.47 |

- He starts at about 83, not 80: 60 + 20 from Protector's Vow x 1.15 from Adaptive Helm = 83. So the Helm's bonus also applies to the Vow's starting Mana.
- In 3-1 the cast begins 0.23s after the bar fills, like the other champions. In 2-5 it is 0.13s after the bar looks full, but the last pixel is hard to judge.
- His Mana empties 0.17 to 0.20s after the cast begins, unlike Evelynn's.

### 2-5: agrim's Illaoi's Mana, 0 to 8.3s

README times (subtract 0.07 for the timer clock). Max 90, 1 pixel is 1.07 Mana. Renekton's bar covers his first 13 pixels from 3.0s; that is added back. The first reading is 29 where he must have 30, so all of these may be about 1 low.

29 (0.2), 37.5 (1.5), 38.6 (2.27), 46 (2.43), 47 (2.63), 48 (3.73), 53.6 (3.97), 54.6 (4.33), 55.7 (4.63), 63.2 (4.90), 65.4 (5.23), 72.9 (5.50), 77.1 (5.70), 80.4 (5.90), 81.4 (5.97), 82.5 (6.5), 83.6 (6.87), 87.9 (7.07), 89 (7.33), full (8.03), empties 8.23 to 8.33 (the bar lifts then, so this is rough). The +336 heal shows at 8.07.

- **His attacks land** at 0.85 (39, crit), 2.43 (27), 3.97 (27), 5.50 (26) and 7.07.
- **Evelynn's burst:** +7.5 at 4.90.
- **Neeko's beams:** flashes at 5.53, 5.73 and 5.93. From 5.23 to 5.97 he gains 16; less 5 for his own attack and 1 for Evelynn's, that is about 3.4 a beam.
- **Evelynn's plain attacks:** about +1 each where nothing else lands (4.63, 6.87, 8.03).
- By 4.2s he has about 8.6 Mana from being hit (up to 9.6 if the readings are 1 low).

### 2-5: Mana from single small hits on Illaoi

Bar edges measured between pixels, averaged over 3 frames. A step is good to about 0.2 Mana. README times. Health is in shares of his bar.

| Hit | Mana gained | Health lost |
|---|---|---|
| Neeko, 2.60 (alone) | 1.0 | 2.4% |
| Neeko, 6.53 (alone) | 1.0 | 2.1% |
| Annie, 4.30 (alone) | 1.1 | 3.4% |
| Evelynn, 2.30, 4.63, 6.90 | 1.0, 0.5 to 1.0, 1.0 | 2.4%, 1.3%, 1.3% |
| Evelynn 3.43 + Neeko 3.80 | 2.3 together (noisy, Renekton's spin covers it) | 1.4% + 2.4% |
| Neeko, 5.3 | 1.5 | 3.7%, so probably a crit |
| Evelynn's burst, 4.90 | 7.8 | 15% |
| His own attacks, 4.0 and 7.1 | 4.2 and 4.7 (must be 5) | |

- All five of Neeko's attacks land (about 1.1, 2.60, 3.80, 5.3, 6.53) and all four of Annie's (about 1.0, 2.40, 4.30, 5.7).
- 5.43 to 6.13 altogether: 16.4 Mana for his own attack, three beams, one Annie hit and one Evelynn hit.
- By 1.33 he has 37, so 2 from being hit (5 is his own attack).
- Plain attacks give clearly less Mana for their damage than abilities do.

### Mana from single hits on other Tanks (check of the Illaoi reading)

Same between-pixel method, README times. A single step is good to about 0.2 to 0.3 Mana. Control: seven of Yamataka's Lillia's own attacks in 2-6, when nothing hits her, read about 5.2 on average where 5 is known, so steps may read slightly high.

**Badger's Lillia, 2-6** (1 pixel is 1.19 Mana, 15 Health):

| Hit | Mana | Health |
|---|---|---|
| Evelynn 2.00 | 0.5 | 15 |
| Own attack + Yamataka's Lillia, 2.13 | 7.15 | 45 |
| Neeko 2.60 | 1.3 | 30 |
| Annie 2.83 | 1.1 | 41 |
| Gragas 2.93 | 1.2 | 38 |
| Evelynn 3.13 | 1.4 | 30 (probably a crit) |
| Own attack + Yamataka's Lillia, 3.83 | 6.8 | 45 |
| Neeko 4.00 | 1.2 | 56 (something else may land too) |
| Evelynn 4.33 | 1.3 | 20 |
| Annie, Evelynn's burst and Gragas, 4.4 to 5.2 | 10.9 | 250 |
| Evelynn 5.37 | 0.5 | 16 |
| Own attack + Neeko + Yamataka's Lillia, 5.47 to 5.50 | 10.1 | 111 |

From 1.23 to 5.37 she gains 33.3, so 23.3 from being hit.

**agrim's Renekton on the enemy Lillia:** 2.7 Mana for the 53 hit in 2-5 (2.07); 2.7 for the 59 crit in 3-1 (2.00).

**Gragas, 2-6:** 4.9 Mana for 87 Health lost, 1.1 to 2.5s, and 4.6 Mana for 111 Health lost, 3.0 to 4.1s, both without an attack of his own.

### 2-5: Karthus's attacks, casts and Mana (December 23)

README times (subtract 0.07 for the common clock), read frame by frame, good to about 0.03s. He never moves: his bar stays on the same pixel from 0.6s to the end.

| Attack launches | Lands | Target, damage |
|---|---|---|
| 0.57, 1.87, 3.23, 4.57, 5.90 | not read | Annie |
| 9.17 | 9.70 | Gragas 16 |
| 10.53 | 11.02 or 11.09 | Gragas 16 (another unit's 16 lands at the other time) |
| 11.83 | 12.33 | Gragas 16 |
| 13.23 | 13.66 | Gragas 22 crit |
| 14.50 | 15.00 | Gragas 15 |
| 17.83 | 18.16 | Evelynn 20 |
| 19.13 | 19.53 | Evelynn 28 crit |
| 20.47 | 20.83 | Evelynn 20 |
| 21.80 | 22.20 | Evelynn 28 crit |
| 23.13 | 23.49 | Evelynn 20, kills |

| Cast | Bar full | Bar empties | Beam lands | Recast lands | Mana shows again | Next attack |
|---|---|---|---|---|---|---|
| 1 | 5.90 | 6.17 | 7.06 (Annie 292) | 8.46 (Gragas 215) | 8.67, at 12% of the bar | 9.17 |
| 2 | 14.50 | 14.80 | 15.65 (Gragas 290) | 17.07 (Evelynn 256) | 17.30, at 5% | 17.83 |
| 3 | 23.30 | 23.53 | fight ends 24.5 | | | |

- After the last beam lands he waits 0.71 and 0.76s before his next attack launches. Attacks are 1.33s apart otherwise.
- The recast lands 1.40 to 1.42s after the first beam.
- His fifth attack in the last round leaves the bar about 1% short. It fills with the next regeneration step at 23.30, and he casts 0.23s later.
- Mana comes back in one lump 0.2s after the last beam. The lump fits Mana gained past full being kept (guess): attack 5 overfills the bar by about 13% before cast 1 and 8% before cast 2.
- Evelynn's bar disappears at 23.50, one frame before cast 3 empties his bar, so she is dead when it starts. Her body stays visible until about 23.9.

### 2-5: every hit on Evelynn from 20.0s (December 23)

README times (subtract 0.07 for the common clock). Launch times are when the bolt leaves or the Mana jumps.

| Lands | From | Damage | Launched | Her Health bar after (84 px is 850, 10 a pixel) |
|---|---|---|---|---|
| 19.90 | Syndra's ability or Renekton's spin (not separated) | 268 | | 17 px |
| 20.83 | Karthus | 20 | 20.47 | 15 |
| 22.07 | Zoe | 28 crit | 21.73 | 12.5 |
| 22.13 | Syndra | 20 | about 21.80 | 10.5 |
| 22.20 | Karthus | 28 crit | 21.80 | 7.5 |
| 22.33 | Renekton | 45 | | 3.3 |
| 23.20 | Zoe | 20 | 22.90 | 1 |
| 23.33 | Syndra | 20 | about 22.97 | 0, bar still shown |
| 23.49 | Karthus | 20 | 23.13 | bar gone 23.50 |

- No heal or shield seen: the bar never rises.
- Unexplained: she has about 11 Health before Syndra's 20 at 23.33, yet her bar stays up, empty, until Karthus's hit.
- Renekton does not walk. His bar shifts 27 px sideways at about 22.0 because he turns round. His last hit on Lillia is 21.13, so 1.20s between hits. His next would be about 23.55.

### 2-5: agrim's Renekton's Mana, 4.2 to 19.1s

Max 110, 1 px is 1.31 Mana. Between jumps regeneration adds about 1 px every 0.25s, and some sizes below include one such step. Casts empty the bar at 2.70, 11.10 and 19.07. Causes come from the hit flash, the pop-up or the timing.

| Time | Mana | Cause |
|---|---|---|
| 4.30 | about 6 | first Mana after the cast, 1.60s after emptying; then flat to 4.73 |
| 4.73 | about 6 | own attack (53) |
| 4.90 | 2.6 | **Evelynn's burst** (its star is on him) |
| 5.37 | 1.4 | Gragas |
| 5.77 | 2.8 | Lillia |
| 5.97 | 5.0 | own attack (53) |
| 6.03 | 6.2 | Beach Pop |
| 7.20 | 5.9 | own attack (53) |
| 7.33 | 2.1 | Gragas |
| 7.43 | 2.8 | Lillia |
| 8.30 | 3.9 | Lillia's ability |
| 8.40 | 6.4 | own attack (48) |
| 9.07 | 6.8 | Beach Pop |
| 9.13 | 2.5 | Lillia |
| 9.50 | about 2.7 | **Evelynn's burst** |
| 9.63 | 7.5 | own attack (48), with a regeneration step |
| 9.90 | 5.4 | Gragas, with his ability |
| 10.83 | 1.7 | **Lillia** |
| 10.87 | 5.9 | own attack (48), fills the bar |
| 12.73 | about 6 | first Mana after the cast, 1.63s after emptying |
| 12.93 | about 3 | Evelynn's burst |
| 13.13, 14.40, 15.63, 16.83, 18.07 | about 5.5 each | own attacks |
| 15.07, 18.07 | 5.4, about 5.7 | Beach Pop |
| 13.53, 13.90, 14.13, 15.33, 15.60, 15.85 | 1.6, 2.4, 2.9, 2.8, 2.5, 3.9 | hits, attacker not separated |
| 16.30, 16.47 | 3.3, 4.1 | Neeko's first two beams (the second with an attack) |
| 16.67 | 10.2 | Evelynn's burst with Neeko's third beam |
| 17.40, 17.50 | 1.4, 2.0 | two hits, one is Neeko's |
| 18.77 | under 1 (bar almost full) | Lillia's hit |

## The reader (`reader/`), December 23

To read a new recording, follow [reader/GUIDE.md](reader/GUIDE.md). This section is about how the reader works and how accurate it is.

One set of scripts that reads a fight from a recording. `scan.py run.json work_folder` follows every Health and Mana bar in every frame, `events.py` turns that into attacks, casts, deaths and Health changes, `popups.py` reads the damage numbers, and `join.py` matches numbers to who was hit. `run_*.json` gives the video, start, end, fight zero and board. About 2 to 3 minutes a fight.

Checked against hand readings:

| | 2-5 (built on it) | 3-1 (not built on it) |
|---|---|---|
| Damage numbers found | 29 of 32 | 41 of 47 |
| Within 0.1s | 29 | 39 |
| Total read against the damage panel | 7,426 of 7,350 | 5,265 of 5,767 |

- In 2-5, 11 of 11 casts and 3 of 3 deaths were within 0.03s.
- Attacks are worked out from Mana gains. Good for non-Tanks (Karthus 14 of 15 with 1 false). Tanks also gain Mana from being hit, so theirs are marked "attack?" (Renekton 9 of 11 with 2 false).
- Health is readable 90 to 100% of the time for most units, 65% at worst (Renekton under Swain's bar in 3-1). Unreadable stretches are written as a range, not a guess.
- On the new game it named all 8 bars in both 2-2 and 2-3 and followed each unit to its death or the end.
- Can't do: say who dealt a number, read numbers behind bars or item icons, enemy damage (only through Health bars). Gold (3-star) badges have a template since December 23.
- Run it in $HOME/w on agrim's computer (/tmp doesn't last between calls there) and delete each fight's frames after reading. The December 23 disk errors came from a full C: drive.
- Gnar's lower bar is red with 3 segments (attacks until a rock), not Mana. The reader can mistake it for an enemy bar.
- When two units stand close, the reader can jump from one bar to the other (Vayne to Varus in 4-2). Check a unit whose bar moves in one frame.

The blind test on the new game is in `blind_2026-12-23/`.

The third recording's test is in `blind_2026-12-23b/`. For it, `scan.py` now scales every recording to 2560x1440 at 30 fps (it was 1080p 60 fps) and lets a bar move further in the first second, because units that dashed at the start were lost. A unit is only named when its stars on the board are right, so an unnamed unit usually means a wrong star. Bars are still lost in the crowded late rounds (Evelynn in 6-1, Zac in 5-5, Annie in 6-2).

Give the reader every bar on the board, summons included (the Infernal Idol goes in as a 1-star unit called Idol, a Training Dummy as Dummy). Without that, a dead unit's name can move to the summon's bar.

`paths.py` writes where every unit is each 0.1 s in the first 5 s of a fight, in `paths_first_5s.csv` in `blind_2026-12-23b/`, `c/` and `d/`. The columns are explained at the top of the script. Weak spots: Gragas (a) in the third recording's 5-5, Rakan (a) in its 6-2 and 6-5, and Locke (b) in the fourth's 4-6 don't start on their hex, so their place is off by a little or belongs to another bar. Annie (b) isn't followed in the third's 6-2.

In the third and fourth recordings the first frame of `paths_first_5s.csv` is often taken 0.05 to 0.15 s after units set off, and the script takes that place as their starting hex. So every place is short along the first step, and units look as if they stop between hexes. They don't. `routes.py` works out how late each round's first frame is, shifts the places, names the hex each unit is on, and writes `routes_first_5s.csv` next to the original. Use that one for where units stand, and skip units whose `fit` is above 0.12: their path doesn't match any hexes (12 of 259 units in the third recording, 13 of 279 in the fourth). The fifth recording has no such error, because `kit/start.py` finds each start in the frames before zero. There a unit at rest is 0.02 hexes from a hex's middle.
