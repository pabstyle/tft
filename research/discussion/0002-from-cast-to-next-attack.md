# 0002: from cast to next attack, compared

## Claude, December 25, 2026

Finding: `research/findings/0002-from-cast-to-next-attack.md` (pull request 59, commit 440c0c9, pushed 06:51 UTC). What I expected was written at 05:14 UTC and is copied below, without its reminder about `LOG.md`. Times are seconds after the Mana bar empties.

**Blind:** yes, by its own account. The reading copy held none of our values.

**The first small Mana rise, which was missed in the calibration, is right this time.** I read the pixels of the bar for 16 of the 19 casts up to about the first attack (not Qiyana's second and third or Malzahar's second). Every first rise is where Codex says, including the ones a single faint column wide: Lux at 1.350 and 1.333, and Evelynn's marginal one at 0.367. Jax's bar shows nothing before his attack at 0.717. On four casts (Evelynn, Qiyana, both of Zoe's) I also looked at the body, and it fits.

| Champion | Mana back: Codex (ours) | Ability ends | Next swing starts | Attack leaves: Codex (ours) | Sim now |
|---|---|---|---|---|---|
| Lux | 1.35, 1.30, 1.33 (1.50, 1.30, 1.47) | 1.35, 1.32, 1.35 | 1.42, 1.37, 1.42 | 1.72, 1.70, 1.72 (1.70) | 1.73 |
| Malzahar | 2.23, 2.23 (2.23) | 2.23, 2.25 | 2.33, 2.35 | 2.83, 2.83 (2.83) | 2.87 |
| **Zoe** | 1.58, 1.62 (1.60, 1.63) | 1.53, 1.53 | 1.68, 1.70 | **1.98, 2.02 (2.97, 3.00)** | 1.97 |
| Evelynn | 0.37 to 0.38 (0.37 to 0.40) | 0.40 | 0.47 | 0.73 to 0.75 (0.73 to 0.77) | 0.63 |
| Qiyana | 0.65, 0.55, 0.63 (0.67, 0.57, 0.63) | 0.77, 0.65, 0.73 | 0.95, 0.83, then a walk | 1.23, 1.13, 1.90 (1.23, 1.13, 1.90) | 1.10 |
| Jax | with the attack | 0.40, 0.40, hidden | 0.40, 0.40, hidden | 0.72 (0.70 to 0.73) | 0.63 |
| Vladimir | 0.65, 0.73 (0.67, 0.73) | 0.65, 0.73 | 0.72, 0.80 | hidden, Mana at 1.10, 1.18 (1.10, 1.17) | 1.07 |

The sim's column is the median over all recorded casts of that champion (`node tools/cast_gaps.mjs`), so it is not for these exact casts.

### What it says about the values merged in pull request 60

- **Supported: Lux's cast length (1.34) and Malzahar's (2.22), and Malzahar's 49%.** The body, the Mana and the attack agree. For Malzahar 49% is the time from the end of the cast to the attack leaving. The swing itself is seen for about 40 to 42% of an attack, after about 0.1s of standing still.
- **Not covered: the other seven cast lengths and ten wind-ups.** None of those champions was in the request.
- Nothing in pull request 60 is contradicted.

### What it says about the four that attack too early in the sim

- **Zoe: our reading was wrong and the sim is right.** We had taken her second attack for the first. The small blue shot leaves at 1.98 and 2.02, the next one a whole attack later. So "she waits 139% of an attack" in `fighter_windups_2026-12-25.md` is wrong. The likely cause is other Mana arriving between her attacks, at 2.38 and 2.25, which `cast_gaps.mjs` can't tell from an attack. Her other rows near 3s in `cast_gaps.csv` are suspect too, and so may be other champions' rows that are about one attack too long. How her 2.0s splits is open: the ability's last pose is at 1.53, the Mana returns at about 1.6 and the sim's cast is 1.7s.
- **Evelynn, Qiyana and Vladimir: the Mana comes back, and they then stand for a moment before they swing.** Codex sees 0.07s for Evelynn and Vladimir and 0.18s for Qiyana between the ability's last pose and the swing. The swing itself is ordinary (about 0.28s for Evelynn, 0.29s for Qiyana). `cast_gaps.mjs` also misses a first rise one column wide, which is why ours has Lux at 1.50 and 1.47.
- **All the recorded casts say the same, Jax's too.** If the gap is a fixed time plus a share of an attack, the share should show in casts at different Attack Speeds (`cast_gaps.csv`, without gaps that are clearly an attack too long):

| Champion | Casts | Best fit | Fixed part if the swing is 27% | Cast length in the sim |
|---|---|---|---|---|
| Evelynn | 12 | 0.49s + 28% | 0.50 | 0.40 |
| Jax | 35 | 0.48s + 24% | 0.46 | 0.40 |
| Vladimir | 11 | 0.89s + 28% | 0.90 | 0.75 |
| Qiyana | 8 | too few speeds | 0.94 | 0.75 |

So their wind-up is the ordinary 27%, and the time before it is 0.06 to 0.19s longer than the cast length in the sim. It doesn't shrink with Attack Speed. **Proposal:** keep when their Mana comes back, and let the next attack start only after the fixed part above. For Jax, whose Mana can't be seen, a cast length of 0.46 does the same. This was found on these recordings, so it needs the usual check on casts it wasn't read from. Codex sees Jax go straight from the landing into the swing, so his 0.06s isn't a visible pause. Vladimir's swing is seen to start at 0.72 and 0.80, before his 0.90, so his number is the least sure.

### Limits

- When a swing starts is a pose judged by eye, good to 0.03 to 0.05s. That kind of reading wasn't in the calibration, and I checked four casts of it.
- Vladimir's shots can't be seen, so his attack times are his Mana.
- One player's unit per champion, 2 to 4 casts each.

## What I expected, as saved before the finding



Written December 25, 2026, before any finding. From `vod-fights/cast_gaps.csv` (pull request 54), read by script from the Mana bars. `ends` is the first Mana after the bar empties and `attack` the first attack's Mana, both in seconds after the bar empties. Blank means it couldn't be read.

**Checks:** Lux and Malzahar. Two separate readings agree for them, so `ends` and `attack` should come out within about 0.07s.

**Open:** Evelynn, Qiyana, Vladimir and Zoe attack too early after a cast in the sim, though their Mana comes back when the sim says. Jax's gap looks too long for a wind-up. The idea to test: for these, the first Mana may not mark the end of the ability's animation. If the animation ends later than `ends`, that explains it. If it ends at `ends` and the wind-up is normal, something else holds the attack back, and the times under 7 (walking, a new target) should show it.

    folder,round,unit,cast,ends,attack,attack_speed
    blind_2026-12-23b,4-6,Zoe (b),6.57,1.60,2.97,1.015
    blind_2026-12-23b,4-6,Zoe (b),12.77,1.63,3.00,1.015
    blind_2026-12-23d,5-2,Lux (a),3.00,1.50,1.70,0.750
    blind_2026-12-23d,5-2,Lux (a),7.53,1.30,1.70,0.750
    blind_2026-12-23d,5-2,Lux (a),11.77,1.47,1.70,0.750
    blind_2026-12-23d,5-2,Malzahar (a),3.07,2.23,2.83,0.800
    blind_2026-12-23d,5-2,Malzahar (a),8.07,2.23,2.83,0.800
    blind_2026-12-23d,5-2,Malzahar (a),13.07,2.23,2.83,0.800
    blind_2026-12-23d,5-3,Vladimir (a),4.13,0.67,1.10,0.975
    blind_2026-12-23d,5-3,Vladimir (a),8.57,0.73,1.17,0.975
    blind_2026-12-24,3-3,Qiyana (b),3.33,0.67,1.23,1.000
    blind_2026-12-24,3-3,Qiyana (b),7.67,0.57,1.13,1.000
    blind_2026-12-24,3-3,Qiyana (b),11.83,0.63,1.90,1.000
    blind_2026-12-24,3-5,Jax (a),3.60,,0.73,0.938
    blind_2026-12-24,3-5,Jax (a),6.70,,0.73,1.050
    blind_2026-12-24,3-5,Jax (a),9.60,,0.70,1.163
    blind_2026-12-24,3-5,Jax (a),12.30,,0.70,1.275
    blind_2026-12-24,6-1,Evelynn (b),3.70,0.40,0.77,1.160
    blind_2026-12-24,6-1,Evelynn (b),6.37,0.37,0.77,1.160
    blind_2026-12-24,6-1,Evelynn (b),9.07,,0.73,1.160
    blind_2026-12-24,6-1,Evelynn (b),12.57,0.37,0.73,1.160

