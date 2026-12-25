# 0003: attack start and launch, compared

## Claude, December 25, 2026

Finding: pull request 65. What I expected was written before it and is copied below unchanged.

**Blind:** yes to the simulator. The same chat had read other units in three of these fights for 0002, and says so.

**It agrees with our bars everywhere.** 48 of its attacks have a Mana time in `attack_gaps.csv`, and all 48 are within 0.02s. Both reading ways are independent: ours is a script on the bar, Codex's a look at each frame. The missile leaves on the same frame as the Mana or up to 0.03s later (0.05 for Kai'Sa, up to 0.08 on her very first shot).

**Everyone begins the first swing on the frame the clock shows 30** (Kai'Sa in 2-3 two frames later, give or take two). So a late first attack is a long wind-up and not a pause at the start. That was the open question for Bard, Kai'Sa, Kayle and Lucian, whose wind-ups rested on first attacks alone.

| Champion | Sim: share of an attack | First swing seen | Later swings seen | First attack, real | Sim |
|---|---|---|---|---|---|
| Kayle | 55% | 0.38, 0.40s (51, 48%) | 0.27 to 0.40s | 0.38, 0.40 | 0.37, 0.40 |
| Bard | 36%, then 29%, in turn | 0.38, 0.38s (32%) | in turn about 0.33 and 0.25s | 0.38, 0.38 | 0.40, 0.40 |
| Kai'Sa | 41% | 0.22, 0.20s (32, 28%) | 0.27, 0.28s for the second (39%) | 0.22, 0.23 | 0.23, 0.23 |
| Lucian | 22% | 0.25, 0.23s (19, 17%) | 0.28, 0.25s for the second (21, 19%) | 0.25, 0.23 | 0.23, 0.23 |
| Neeko, check | 33% | 0.43, 0.45s (30, 32%) | 0.50, 0.47s for the second (35, 33%) | 0.43, 0.45 | 0.43, 0.43 |
| Draven, check | 27% | 0.27, 0.27s (20%) | 0.28, 0.32s for the second (21, 24%) | 0.27, 0.27 | 0.30, 0.30 |

- **Supported: all four.** The sim's first attack is within 0.02s of the real one for each of them, and nothing else happens before the swing.
- **Bard's two swings in turn are real.** Codex sees the horn go out and back, about 0.08s apart in length, which is the difference between his two values.
- **The seen share is a few points below the sim's** for most, the checks included. In the sim, lined up with the recordings as our tools do it, the swing starts about 0.05s before the clock flips, so both can't be compared directly. The moment of the attack is what counts, and that fits.
- **After a cast** the gap to the next attack is 1.05 and 1.03s for Bard (ours 1.07, 1.03) and 1.08 for Lucian in 5-2 (1.07). In 6-1 Lucian takes 1.20s, which our tool had not read. He dashes in both. Why one takes longer is open.
- **Weak idea, not proposed:** Kai'Sa's first, third and fifth swings look shorter (0.20 to 0.22, once 0.27) than her second and fourth (0.27 to 0.28), like Bard's. Her Attack Speed rises at the same time, so this needs its own check.

### Limits

- I didn't look at the frames myself. The attack times are confirmed by our own reading of the bars. When a later swing starts is a pose judged by eye, good to about 0.03 to 0.05s.

## What I expected, as saved before the finding


Checks: Neeko (E) and Draven (F). Their wind-ups rest on two independent readings: Neeko 31 to 33% of an attack, Draven 23 to 25%.
Open: Kayle 55%, Bard 36%, Kai'Sa 41%, Lucian 22% in the sim. All four rest on first attacks only, and Bard's sim value is 36% for the first, 29% after a cast.
"Wind-up" in the sim is the whole time from when the unit may attack until the missile leaves. The visible swing can be shorter, as it was for Malzahar (49% whole, 40 to 42% seen). So compare the swing of the later attacks with the first one, and the attack after a cast.
If the first attack's swing starts at the same moment for everyone and lasts the share above, the readings are right. If all swings last about the ordinary 27% and only the first starts late, these four are a start delay and not a wind-up.

Our Mana times of attacks (seconds after the fight starts) and gaps to the next, from attack_gaps.csv:
- A1 Kayle 5-2: 0.37, 1.10, 1.87. A2 Kayle 6-5: 0.40, 1.23, 1.97, 2.70
- B1 Bard 5-2: 0.37, 1.50, 2.80, 3.90; cast 6.30, next attack +1.07. B2 Bard 6-1: 0.40, 1.53, 2.80, 3.90; cast 6.33, +1.03
- C1 Kai'Sa 3-2: 0.23, 0.97, (cast 1.87, +0.47), 2.33, 2.90. C2 Kai'Sa 2-3: 0.23, 1.03, (cast 1.97, +0.50), 2.47, 3.07
- D1 Lucian 5-2: 0.23, 1.60, (cast 3.10, +1.07), 4.17. D2 Lucian 6-1: 0.23, 1.57, 4.30
- E1 Neeko 5-3 (fifth): 0.43, 1.93; cast 3.13, first Mana +0.70, attack +1.03. E2 Neeko 6-3: 0.47, 1.93; cast 3.10, +0.77, +1.03
- F1 Draven 3-3: 0.27, 1.60, 2.93, 4.37. F2 Draven 4-1: 0.27, 1.63, 2.97, 4.33
Attack Speed at the start in the sim: Kayle 1.32 and 1.2, Bard 0.825, Kai'Sa 1.46 and 1.39, Lucian 0.75, Neeko 0.7, Draven 0.75.
