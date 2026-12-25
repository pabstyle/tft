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

## The other champions' wind-ups: a second test, after casts

Most of the other champions stood still too, so the same doubt applied to the wind-ups the recheck read from their first attacks. A real wind-up also comes back after every cast, and there a Caster's bar shows it. Mana kept over from before the cast, and regeneration, come back when the cast ends. The first attack's Mana follows one wind-up later. `node tools/cast_gaps.mjs` reads both steps ([cast_gaps.csv](cast_gaps.csv), 542 casts). Drawn from the sim's own bars, where the answer is known, it is right to within 0.07s (`test/cast_gaps.test.mjs`).

Share of an attack, from two readings that have nothing in common:

| Champion | Casts | After a cast (median) | First attack | | Champion | Casts | After a cast (median) | First attack |
|---|---|---|---|---|---|---|---|---|
| Malzahar | 8 | 48% | 49% | | Lux | 16 | 28% | 29% |
| Mel | 10 | 39% | 40% | | Miss Fortune | 16 | 28% | 30% |
| Alune | 12 | 34% | 36% | | Tristana | 3 | 25% | 27% |
| Aurora | 9 | 34% | 34% | | Seraphine | 8 | 25% | 27% |
| Lulu | 7 | 32% | 32% | | Draven | 16 | 23% | 25% |
| Neeko | 17 | 31% | 33% | | Syndra | 6 | 20% | 25% |
| Xayah | 8 | 31% | 31% | | Ezreal | 7 | 31% | 36% |

They agree to within 5 points for all 14. So for these champions the late first attack **is** a wind-up, and reading it from first attacks works. Zoe is the exception: after a cast she waits 139% of an attack, unexplained. **Wrong, corrected later on December 25:** that is her second attack. The first comes about 2.0s after her Mana empties, as in the sim ([Codex's reading compared](../research/discussion/0002-from-cast-to-next-attack.md)).

Marksmen don't regenerate, so their two parts can't be seen apart. Jinx's and Ziggs's casts plus wind-up fit held-out recordings better with their own wind-up than with 27% (18 against 17 of 19 within 0.05s, and 17 against 12 of 23). Bard, Kai'Sa, Kayle and Lucian rest on first attacks only.

**Not settled:** Fighters and Assassins. Jax (13), Evelynn (10), Vladimir (8) and Qiyana (7) attack 43 to 56% of an attack after their Mana first comes back, though Fighters who walk to their first target fit 27%. For them the first Mana may not mark the end of the cast.

**A mistake on the way.** The first version of `cast_gaps.mjs` took the first step of the bar for the attack. It said that the wind-ups fit worse after casts for 8 of 10 champions, and that 19 of 36 champions attack too late after a cast. Both are wrong, and the champion wind-ups were taken out of pull request 53 because of it.

## Some cast lengths are wrong

With the reading corrected, 9 of 33 champions with 5 casts or more still attack at least 0.1s too late after a cast in the sim, and 5 too early. Too late: Bard, Ezreal, Gwen, Jinx, Lee Sin, Lucian, Lux, Tristana and Ziggs. Several of these lengths had been read as "Mana back", which for a champion without regeneration is the next attack, so its wind-up counted twice.

## Nine cast lengths corrected

Length is the time from the empty bar to the next attack, less the champion's wind-up. Held out: the length is set from the other recordings only, then checked on this one.

| Champion | Casts | Before | Now | Mana back, read | Held out: closer / further |
|---|---|---|---|---|---|
| Jinx | 19 | 2.25 | 2.07 | 2.03 (1) | 19 / 0 |
| Lux | 19 | 1.5 | 1.34 | 1.33 (16) | 16 / 2 |
| Ziggs | 23 | 0.53 | 0.29 | 0.22 (6) | 20 / 3 |
| Xayah | 12 | 1.55 | 1.88 | 1.90 (8) | 12 / 0 |
| Bard | 11 | 1 | 0.67 | 0.83 (2) | 10 / 1 |
| Malzahar | 10 | 2.45 | 2.22 | 2.23 (8) | 10 / 0 |
| Tristana | 6 | 2.35 | 2.05 | 2.10 (3) | 6 / 0 |
| Gwen | 5 | 2.07 | 1.77 | 1.73 (3) | 5 / 0 |
| Lucian | 5 | 1.15 | 0.81 | | 5 / 0 |

When the ability itself lands didn't change. Ziggs's bomb leaves at 0.29s, so his cast can't be shorter. Xayah's next attack is still 0.13s off, now too late.

Left alone: Ezreal's reading didn't hold up on other recordings (2 closer, 2 further), Lee Sin's gaps run from 1.6 to 2.7s, and Qiyana, Evelynn, Vladimir and Zoe attack too early, but their Mana comes back when the sim says, so what's wrong isn't the cast length.

With these and the champion wind-ups in, 3 of 33 champions attack at least 0.1s too late after a cast (9 before) and 4 too early (5).
