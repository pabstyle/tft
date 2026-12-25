# 0004: the first attack of melee units, compared

## Claude, December 25, 2026

Finding: pull request 66. What I expected was written before it and is copied below unchanged.

**Blind:** yes to the simulator. Its chat had seen the opening of two of these fights for 0003.

**It agrees with our Mana times** for the first attack of 12 of the 13 units we had: within 0.02s, the 13th being Kayn in case H. Ours had his first attack at 1.10, but that is his second. Codex sees the first at 0.27, which our reader missed.

### There is no delay at the start

The question was why melee units who start next to an enemy land their first hit about 0.1s later than the sim. Codex sees all of them begin the swing on the frame the clock shows 30, and the first swing lasts as long as the second:

| Unit | First swing (s) | Second swing (s) | Attack Speed in the sim | Share seen | Real first attack | Sim |
|---|---|---|---|---|---|---|
| Camille 3-6, 5-1 | 0.32, 0.30 | 0.32 | 1.24, 1.32 | 39% | 0.32, 0.30 | 0.17, 0.17 |
| Briar 3-6, 5-1 | 0.35, 0.32 | 0.32, 0.30 | 1.32, 1.08 | 32 to 46% | 0.35, 0.32 | 0.17, 0.20 |
| Qiyana 3-3 | 0.33 | 0.35 | 1.00 | 33 to 35% | 0.33 | 0.23 |
| Kayn 5-5 | 0.27 | 0.27 | 1.22 | 33% | 0.27 | 0.17 |
| Locke 6-2 | 0.25 | 0.25 | 0.94 | 23% | 0.25 | 0.23 |

So the wind-up of Camille, Briar, Qiyana and Kayn **is** longer than 27%, which contradicts `fighter_windups_2026-12-25.md`. That page ruled it out because units who walk first are on time at 27%.

**Those who walk first swing just as slowly, but start sooner than in the sim.** The swing after walking lasts 0.32s for Camille (36%), 0.30 for Kayn (33%), 0.30 for Qiyana (35%) and 0.28 for Locke (26%). They stand still at 0.22 to 0.25 and start it at 0.28 to 0.33, where the sim starts it at 0.33 to 0.36. Two errors cancelled: a wind-up that is too short and a start that is too late. Lee Sin, who waits for his enemy to come, takes 0.28 and 0.33 (35 to 41%).

### Tanks, which nobody had read

Their first attack can't be read from the bar by script, because being hit fills it too. Codex uses the hit on the target.

| Tank | First hit, real | Sim | Swing seen: first, second (s) |
|---|---|---|---|
| Amumu 2-6, 5-5 | **0.82, 0.85** | 0.37 | 0.63, 0.63 (2-6); 0.67 (5-5), after 0.18s of turning |
| Wukong 5-1, 6-2 | **0.65, 0.62** | 0.37 | 0.65, 0.65; 0.62, 0.63 |
| Olaf 6-2, 6-1 | **0.60, 0.63** | 0.37 | 0.60, 0.52; 0.63 |
| K'Sante 2-6 | 0.38 | 0.23 | 0.38, 0.33 |
| Leona 3-3, 3-6 | 0.42, 0.43 | 0.37 | 0.42 to 0.45 |
| Thresh 6-1 | 0.42 | 0.40 | 0.42 |
| Ekko 3-3 | 0.30 | 0.37 | 0.30, 0.30 |

Amumu, Wukong and Olaf hit 0.23 to 0.48s later than in the sim, each in two different fights. Olaf also shows in a third recording that Codex hasn't read: in 4-2 of the second one (the Gnar and Draven game), the damage panel has his first hit at 0.67 and those of Braum, Sett, Taric and Yorick at 0.37 to 0.40. Amumu and Wukong have no such second source.

### Proposal

1. Give melee champions their own wind-ups, as the ranged ones have, set from first **and** second swings and checked on recordings they weren't read from. Start with Amumu, Wukong and Olaf, where the sim is furthest off.
2. At the same time, let a unit who walked up start its swing 0.03 to 0.07s sooner. Only one of the two makes those who walk worse.
3. Our tools line the sim up so that a unit in reach starts its swing about 0.05s before the clock flips. Codex sees it start on the flip. About 0.05s of the lateness of those who stand may come from that, so check it before setting any value.
4. The pauses after a cast (Evelynn, Jax, Qiyana, Vladimir) were worked out with a 27% swing. If a champion's wind-up changes, its pause has to be worked out again, so that the time from the cast to the hit stays as read.

### Limits

- I didn't look at the frames myself. For Fighters and Assassins our Mana times confirm the attack. For Tanks the hits rest on Codex alone, except Olaf's.
- The start of a second swing is a pose judged by eye, 0.03 to 0.07s either way, so shares are good to about 5 points.
- Shares use the sim's Attack Speed.

## What I expected, as saved before the finding


Melee units that start next to an enemy land their first hit about 0.1s later than the sim with a 27% wind-up; those who walk first are on time. The cause isn't known. Possible outcomes:
- the swing starts late for those standing: a start delay
- it starts on time but the first swing lasts longer (as Jax's first after a cast did, .317 against .27)
- Tanks show the same: it is about standing in reach, not about being a Fighter

First attack by our Mana readings (seconds after the start), and how late against the sim:
- Qiyana 3-3 0.33 (+0.10). Camille 3-6 0.30 (+0.13), 5-1 0.30 (+0.13). Briar 3-6 0.33 (+0.16), 5-1 0.30 (+0.10). Locke 6-2 0.27 (+0.04)
- Kayn 5-5 (fifth) starts next to Amumu but his first attack is at 1.10. Unexplained: a missed first attack, or he does something first
- Nobody next to them at the start: Lee Sin 5-1 and 5-6 0.60 (+0.10, +0.13), Camille 2-6 0.63 (+0.03), Qiyana 5-6 0.60 (+0.03), Kayn 3-6 0.57 (-0.03), Locke 6-1 0.60 (-0.03)
- Tanks: no first attack read, because hits they take fill their Mana. Nothing expected
Checks: the times above come from Mana; hits should agree within 0.03s.
