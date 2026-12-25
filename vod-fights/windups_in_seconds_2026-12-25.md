# Wind-ups are a time, not a share of an attack, and Fighters walk faster

Asked: Codex saw melee champions swing longer than the sim has it when an enemy is next to them at the start, and sooner than the sim after walking up ([research 0004](../research/discussion/0004-first-melee-attack.md)). Which rules make both come out right? Not blind: these recordings have all been used before. This replaces the conclusions on Fighters and the table of shares in [fighter_windups_2026-12-25.md](fighter_windups_2026-12-25.md).

## 1. Fighters and Assassins walk at about 680, not 550

`node tools/walk_speed.mjs` in `sim/` reads speed from the places recorded every 0.1s. Read off the sim's own walks, where the answer is known, it is right to within 25 ([test](../sim/test/walk_speed.test.mjs)).

| | Units | Speed read | Per recording |
|---|---|---|---|
| Tanks (500 in the sim) | 450 | 510 | 504 to 515 |
| Fighters (550 in the sim before) | 117 | 692 | 682 to 703 |
| Assassins (550 before) | 15 | 668 | 663 to 697 |

Tanks come out 2% high, so 680 is used. Of extra speeds from 50 to 230, 180 also leaves Fighters and Assassins closest to their recorded places in the first 1.2s. Codex's arrival times ([research 0005](../research/discussion/0005-starting-hexes-and-first-steps.md)) give Yone, Kayn and Camille about 0.33s a hex, which is 650. So it is good to about 30.

This was the hidden error. A Fighter who walked first arrived too late in the sim and swung too fast, and the two cancelled. So the earlier finding, that Fighters are on time after walking and late when standing, was wrong. At the right speed both are late by about the same.

## 2. A swing takes the same time at any Attack Speed, up to about 1.2

The sim had a wind-up as a share of an attack, so it halved when Attack Speed doubled. Briar shows it best: her first attack comes at 0.33, 0.33 and 0.30s with an Attack Speed of 0.8, 1.32 and 1.08. Three ways of scaling, for all champions who aren't Tanks:

| A swing | First attacks, held out: usual error, within 0.035s | Attacks after casts: error |
|---|---|---|
| always shrinks with Attack Speed (before) | 0.044s, 114 of 208 | 0.076s |
| shrinks from 1.2 on (now) | **0.031s, 142 of 208** | 0.074s |
| shrinks from 1.1 on | 0.032s, 138 of 208 | **0.073s** |
| never shrinks | 0.037s, 136 of 208 | 0.082s |

Held out: each champion's time is set from its other recordings. The first attacks decide it. The attacks after casts only rule out that it never shrinks. That the change comes at the same speed for everyone is assumed. Kai'Sa's swing shrinks faster than this.

## 3. The first swing starts one tick after units set off

With both changes, champions standing in reach were still about 0.04s later than the same champions after walking or after a cast. Starting the first swing one tick (0.03s) after the first steps takes that away: the wind-ups from first attacks and from the end of a cast to the next attack then agree to 0.00s in the middle and 0.03s for the usual one of 16 champions.

## The wind-ups

In seconds, from the first attack (Mana bar, or the damage panel for Tanks). Set where a champion has 3 readings or more from two recordings, or two kinds of reading.

| Champion | Read | | Champion | Read | | Champion | Read |
|---|---|---|---|---|---|---|---|
| Alune | 0.40 | | Jinx | 0.30 | | Samira | 0.30 |
| Aurora | 0.42 | | Kai'Sa | 0.36 | | Seraphine | 0.31 |
| Bard | 0.38, 0.31 in turn | | Kayle | 0.43 | | Swain | 0.56 |
| Briar | 0.36 | | Kayn | 0.30 | | Vi | 0.43 |
| Draven | 0.30 | | Locke | 0.29 | | Vladimir | 0.45 |
| Ekko | 0.32 | | Lucian | 0.24 | | Xayah | 0.25, 0.41 in turn |
| Elise | 0.46 | | Lux | 0.35 | | Yunara | 0.30 |
| Ezreal | 0.40 | | Malzahar | 0.59 | | Ziggs | 0.43 |
| | | | Mel, Miss Fortune | 0.39, 0.30 | | Zoe | 0.41 |

- **Everyone else:** 0.33s, and 0.40s for Tanks. Camille, Jax, Qiyana, Lee Sin and Yone read 0.33 to 0.36, so they use 0.33.
- **Olaf 0.65.** Six fights on the damage panel, four recordings, all closer than the old value; Codex sees his hit at 0.60 and 0.63.
- **Amumu 0.82 and Wukong 0.63** rest on Codex's reading of two fights each. Codex sees Amumu turn for 0.18s before a swing of 0.63s; the sim has it all as one swing. Whether he turns before later attacks too isn't known.
- **The panel runs about 0.03s late** against the Mana bar (36 hits), and Tanks' values are set that much lower.
- Karthus, Gragas, Lillia, Neeko, Renekton and Syndra had wind-ups of their own from earlier readings, now written in seconds.

Codex's blind readings of the first swing agree: Camille 0.30 and 0.32, Kayle 0.38 and 0.40, Bard 0.38, Neeko 0.43 and 0.45, Draven 0.27, Lucian 0.23 and 0.25, Locke 0.25, Qiyana 0.33.

## Casts worked out again

The time a cast keeps a champion from swinging had been worked out with the old wind-ups. Moved so that the next attack still leaves when it was read: Bard 0.6, Camille 0.7, Draven 1.43, Evelynn 0.4, Gwen 1.64, Jax 0.4, Jinx 1.98, Neeko 0.56, Qiyana 0.84, Tristana 1.98 and Vladimir 0.75. When the abilities land didn't change.

**Evelynn, Jax and Vladimir need no pause any more.** Their next swing now starts when their Mana comes back. The pause added earlier today made up for a wind-up that was too short. Qiyana still has one (Mana at 0.63, swing at 0.84), and Codex saw her stand.

5 of 34 champions attack at least 0.1s too late after a cast (Ezreal, Janna, Lee Sin, Yasuo and Zoe; 4 of 34 before), none too early.

## Before and after

`node tools/mechanics.mjs --before origin/main`, 113 fights. Better / worse, with luck alone in brackets:

- First attacks within 0.05s: 140 of 248 before, 190 now. 111 / 30 (0 / 0).
- Time between attacks 225 / 213 (13 / 15), first casts 93 / 80 (37 / 41), time between casts 152 / 151 (51 / 70).
- Opening targets, first steps and places: 8 / 11 together.
- Slightly worse: hit sizes 147 / 181 (84 / 127) and the order of deaths 49 / 70 (19 / 33). Fights that end within a second of the real time went from 54 to 45. These depend on everything else in the sim, so they don't say which rule is wrong.
- Checked again with two separate sets of 30 runs for each of the 113 fights. Death times are 0.08 and 0.03s further off on average (95% ranges +0.00 to +0.16 and -0.04 to +0.12), fight lengths 0.08 and 0.15s (-0.07 to +0.23 and +0.01 to +0.31). So there may be a small real change, but it is at the edge of what luck does. Putting the old walking speed back doesn't change it by more than luck, so if it is real it comes from the wind-ups and casts.

## Not explained

- Annie's first hits after walking come at about 0.6s (5 of 7 readings), but the other two don't fit, so she keeps 0.40.
- Vladimir standing still attacks 0.1 to 0.2s later than after walking or a cast.
- Senna (0.53), Ashe (0.16), Tristana (0.23) and Janna (0.17) are read in one recording only and keep 0.33.
- Whether the extra speed also adds to the faster walking in overtime isn't measured.
