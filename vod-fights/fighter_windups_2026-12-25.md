# Fighters' wind-ups, and a second test of the other champions'

> **Replaced in part** by [windups_in_seconds_2026-12-25.md](windups_in_seconds_2026-12-25.md): Fighters do have longer wind-ups, hidden here by a wrong Move Speed, and a wind-up is a time and not a share of an attack. The pauses of Evelynn, Jax and Vladimir went with it. The readings after casts still hold.

Asked: do Fighters need wind-ups of their own, as the [recheck](recheck_2026-12-25.md) read for eleven champions? No sim rule changed here. Not blind.

## Fighters: no

**Wrong, corrected later on December 25.** Codex's reading shows that they start their swing at once and that it lasts longer than 27%, standing or after a walk. Those who walked seemed on time because the sim starts their swing too late ([comparison](../research/discussion/0004-first-melee-attack.md)).

`node tools/windups.mjs` in `sim/` compares a unit's first attack with the sim's, only where the unit and its target were where the recording has them until the attack left. A wind-up has to show whatever the unit did before, so the readings are split by that:

| First attack, against a wind-up of 27% | Readings | Late by (median) | Middle half |
|---|---|---|---|
| Melee, stood still from the start | 14 | 0.10s | 0.10 to 0.13 |
| Melee, walked first | 9 | 0.00s | -0.03 to 0.03 |
| Ranged, stood still | 181 | 0.07s | -0.03 to 0.13 |
| Ranged, walked first | 16 | 0.04s | 0.00 to 0.07 |

Melee units (Fighters and Assassins) are on time at 27% when they walk up first, and about 0.1s late when an enemy is in reach from the start. The same champion does both: Camille is 0.13s late standing (2) and 0.03s after walking (1), Jax 0.10 (2) and 0.04 (1), Qiyana 0.10 (1) and 0.03 (1). So this is a delay at the start of the fight, and giving Fighters a longer wind-up would be wrong. What causes it isn't known, and 14 readings are too few to add it as a rule. Vi (2) and Vladimir standing (3) are later still, 0.27 and 0.34s, unexplained.

## The other champions' wind-ups: a second test, after casts

Most of the other champions stood still too, so the same doubt applied to the wind-ups the recheck read from their first attacks. A real wind-up also comes back after every cast, and there a Caster's bar shows it. Mana kept over from before the cast, and regeneration, come back when the cast ends. The first attack's Mana follows one wind-up later. `node tools/cast_gaps.mjs` reads both steps ([cast_gaps.csv](cast_gaps.csv), 556 casts). Drawn from the sim's own bars, where the answer is known, it is right to within 0.07s (`test/cast_gaps.test.mjs`).

Share of an attack, from two readings that have nothing in common:

| Champion | Casts | After a cast (median) | First attack | | Champion | Casts | After a cast (median) | First attack |
|---|---|---|---|---|---|---|---|---|
| Malzahar | 8 | 48% | 49% | | Lux | 16 | 28% | 29% |
| Mel | 10 | 39% | 40% | | Miss Fortune | 16 | 28% | 30% |
| Alune | 12 | 34% | 36% | | Tristana | 3 | 25% | 27% |
| Aurora | 9 | 34% | 34% | | Seraphine | 8 | 25% | 27% |
| Lulu | 7 | 32% | 32% | | Draven | 16 | 23% | 25% |
| Neeko | 17 | 31% | 33% | | Syndra | 7 | 22% | 25% |
| Xayah | 8 | 31% | 31% | | Ezreal | 7 | 31% | 36% |

They agree to within 5 points for all 14. So for these champions the late first attack **is** a wind-up, and reading it from first attacks works. Zoe fits too, less exactly: 41% after a cast (5) and 47% on first attacks. She had looked like an exception until Codex's reading showed that the tool took her second attack for the first.

Marksmen don't regenerate, so their two parts can't be seen apart. Jinx's and Ziggs's casts plus wind-up fit held-out recordings better with their own wind-up than with 27% (18 against 17 of 19 within 0.05s, and 17 against 12 of 23). Bard, Kai'Sa, Kayle and Lucian rest on first attacks only.

**Fighters and Assassins:** Evelynn, Jax, Qiyana and Vladimir have the ordinary 27% and a pause before it, see the last section.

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

Left alone: Ezreal's reading didn't hold up on other recordings (2 closer, 2 further), Lee Sin's gaps run from 1.6 to 2.7s, and Qiyana, Evelynn and Vladimir attack too early although their Mana comes back on time (next section).

With these and the champion wind-ups in, 3 of 33 champions attack at least 0.1s too late after a cast (9 before) and 4 too early (5).

## A pause after the cast: Evelynn, Jax, Qiyana and Vladimir

Codex's blind reading ([0002](../research/discussion/0002-from-cast-to-next-attack.md)) shows Evelynn, Qiyana and Vladimir getting Mana again and then standing for a moment before an ordinary swing. So for these champions the end of the Mana lock and the moment they may swing are two different times. Swing is the time from the empty bar to the next attack, less 27% of an attack. Held out: set from the other recordings only.

| Champion | Casts | Recordings | Swing before | Swing now | Mana before | Mana now | Held out: closer / further |
|---|---|---|---|---|---|---|---|
| Jax | 42 | 4 | 0.40 | 0.46 | 0.40 | 0.40 | 33 / 4 |
| Evelynn | 14 | 2 | 0.40 | 0.50 | 0.40 | 0.40 | 14 / 0 |
| Vladimir | 12 | 2 | 0.75 | 0.90 | 0.75 | 0.75 | 11 / 1 |
| Qiyana | 9 | 4 | 0.75 | 0.94 | 0.75 | 0.63 | 9 / 0 |

Qiyana's Mana was read at 0.63 (7 casts), and at 0.55 to 0.65 by Codex. When the abilities land didn't change. The sim keeps them standing during the pause; the one time Codex saw Qiyana walk, she set off 0.15s after her ability ended. Jax's is no visible pause, because he goes from the landing straight into the swing. Vladimir's is the least sure: his arm moves before 0.90.

**Two faults of `cast_gaps.mjs`, found by Codex's reading.** It took a later attack for the first when other Mana arrived in between (Zoe); fixed, with a test. The bars don't show a first rise one pixel wide, so when Mana comes back can be read up to 0.15s late (two of Lux's casts); that is in the bar readings and isn't fixed.

Now 4 of 34 champions attack at least 0.1s too late after a cast (Ezreal, Janna, Lee Sin, Xayah), and none too early.

Before and after, 113 fights, not blind: the other measurements move no more than luck. Hit sizes come out worse, 22 better and 50 worse, against 28 and 40 by luck alone in the same ten fights. Nearly all of those hits belong to other units.
