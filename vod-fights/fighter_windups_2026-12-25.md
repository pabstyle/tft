# Fighters' wind-ups, and a second test of the other champions'

Asked: do Fighters need wind-ups of their own, as the [recheck](recheck_2026-12-25.md) read for eleven champions? No sim rule changed here. Not blind.

## Fighters: no

`node tools/windups.mjs` in `sim/` compares a unit's first attack with the sim's, only where the unit and its target were where the recording has them until the attack left. A wind-up has to show whatever the unit did before, so the readings are split by that:

| First attack, against a wind-up of 27% | Readings | Late by (median) | Middle half |
|---|---|---|---|
| Melee, stood still from the start | 14 | 0.10s | 0.10 to 0.13 |
| Melee, walked first | 9 | 0.00s | -0.03 to 0.03 |
| Ranged, stood still | 181 | 0.07s | -0.03 to 0.13 |
| Ranged, walked first | 16 | 0.04s | 0.00 to 0.07 |

Melee units (Fighters and Assassins) are on time at 27% when they walk up first, and about 0.1s late when an enemy is in reach from the start. The same champion does both: Camille is 0.13s late standing (2) and 0.03s after walking (1), Jax 0.10 (2) and 0.04 (1), Qiyana 0.10 (1) and 0.03 (1). So this is a delay at the start of the fight, and giving Fighters a longer wind-up would be wrong. What causes it isn't known, and 14 readings are too few to add it as a rule. Vi (2) and Vladimir standing (3) are later still, 0.27 and 0.34s, unexplained.

## The other champions' wind-ups rest on first attacks only

The same doubt applies to the wind-ups read there, because most of those units stood still too. A real wind-up also comes back after every cast. `node tools/cast_gaps.mjs` compares the time from a cast to the next attack, for 683 casts ([cast_gaps.csv](cast_gaps.csv)):

| Champion | Casts | Recorded | Sim, 27% | Sim, own wind-up |
|---|---|---|---|---|
| Alune | 23 | 1.40 | 1.43 | 1.53 |
| Aurora | 12 | 1.83 | 2.13 | 2.20 |
| Bard | 11 | 0.97 | 1.30 | 1.37 |
| Jinx | 17 | 2.20 | 2.47 | 2.50 |
| Kai'Sa | 130 | 0.27 | 0.27 | 0.30 |
| Lucian | 6 | 1.03 | 1.53 | 1.47 |
| Malzahar | 12 | 2.77 | 2.83 | 3.10 |
| Mel | 21 | 1.80 | 2.17 | 2.27 |
| Xayah | 14 | 2.10 | 1.93 | 1.97 |
| Ziggs | 27 | 0.60 | 0.77 | 0.93 |

With their own wind-up, eight of the ten come further off after a cast. Kayle has too few readable casts.

**That doesn't refute them, because the sim's casts look too long.** Of 36 champions with 5 casts or more, 19 attack at least 0.1s too late after a cast at 27%, and 3 too early. Champions whose wind-up was never changed are late too (Ezreal 0.26s, Tristana and Seraphine 0.40s). The likely reason: a cast's length was often read as "Mana back", which for many champions is the next attack, so it already held that attack's wind-up and the sim adds it again. The [sweep](cast_sweep_2026-12-23.md) has Jinx at 2.2 to 2.4s, Mel at 1.8 to 1.9 and Ziggs at 0.53, which are the times to the next attack above. Checked for those three only. The gap is cast plus wind-up, so it can't say by itself which part is wrong.

What else speaks for or against each one:

- **After a cast, from regeneration.** Casters gain Mana between attacks, which shows when a cast ended. Malzahar's next attack leaves 61% of an attack later (11 casts, middle half 58 to 67%) and Neeko's 31% (21 casts, 26 to 37%). So Malzahar's is long and Neeko's 33% fits. Alune's, Aurora's and Mel's spread too widely to use (10 to 83%).
- **After walking.** Jinx (3), Ziggs (1) and Aurora (2) are still late when they walked first, by 0.04, 0.17 and 0.07s. Bard isn't (1).
- **Kai'Sa, Kayle, Lucian, Mel, Alune, Xayah and Bard** have nothing besides first attacks, and first casts for some. That Xayah's and Bard's two attacks take turns was seen in the gaps between attacks and still stands.

## What follows

1. The lateness of these first attacks is measured. Calling it a wind-up is an inference, supported separately for Malzahar and Neeko, weakly for Jinx, Ziggs and Aurora.
2. Read the cast lengths again, so that cast plus wind-up matches the recorded gap. Until then the longer wind-ups would make every attack after a cast later, so they aren't in the sim.
