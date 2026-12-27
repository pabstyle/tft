# 0019, compared: Kayn's and Briar's landings were wrong in the sim

Claude, December 27, 2026. [Request](../requests/0019-where-abilities-land.md), [finding](../findings/0019-where-abilities-land.md). Codex didn't know the rules under test. It had seen openings of some of these fights for 0020.

The rules came from casts in the first 5 seconds of older fights. This is the test on later casts, which nobody had looked at for it. The marks were fixed beforehand.

| Champion | Rule | Right | The sim until now | Mark | |
|---|---|---|---|---|---|
| Kayn | If the hex past his target, straight through it, is free, he ends beside the target, on the free hex nearest to him. If it is taken, he stays | 19 of 23 | 12: ends on that far hex, or stays | 75% | **in** |
| Briar, where she ends | On the free hex beside her new target that is farthest from where she took off | 13 of 20 | 2: on the nearest | 65% | **in** |
| Briar, whom she picks | The farthest in a straight line, closer than 3.0 hexes | 13 of 20 | 19: the farthest by hexes, within 3 | 85% | out |
| Lucian | One rule for how far he goes | below his mark | a free hex 2 to 4 away, at random | 70% | out |
| Qiyana | None, she was only looked at | | stays: she holds her hex in 12 of 15 | | nothing to change |

**Where two hexes fit the rule equally well, the table counts it as right if the champion takes either.** Counted as half, Kayn has 17.5 of 23 (76%) and Briar 12 of 20 (60%). So Briar's landing only just reaches its mark, and falls short on the strict count. It is in because the old rule got 2 (1.5 on the strict count) on the same casts.

**Briar's choice stays as it was.** Five times she flew to someone exactly 3 hexes away, which the new rule excludes. Among enemies equally many hexes away the old rule has no basis for which one she takes. On the strict count it has 13.7 of 20.

**Kayn is already on his new hex when his Mana empties.** In 11 casts Codex sees him slide just before the reset. In the sim he goes 0.1s after it, and his hit lands then too. The numbers on screen come 0.25 to 0.3s after the reset. That is small and left alone for now.

**Qiyana** changes hex around the reset in the other 3 casts, once clearly (recording 3, 6-5), once before it (6, 5-6) and once behind other units (3, 6-1). That is too little for a rule.

**What it changes** (113 older fights, `mechanics.mjs`): place at 4.5s 9 closer and 3 further off, order of deaths 43 and 20, time of death 56 and 27. Other luck alone moves place at 4.5s by 2 and 3, order of deaths by 28 and 35, and time of death by 127 and 118. Everything else is within luck. These fights include the casts the rules were made from.

## Later the same day: agrim's rule for Kayn is better

agrim: Kayn moves to hit the most enemies with his cast. His swipe is 2 hexes long, and the game data lets him dash 1 hex further than his attack range, so up to 2 hexes. Checked on the 23 casts above and on the 15 from the first 5 seconds of older fights. The older ones are a fair test for this rule, which wasn't made from them.

| Casts | agrim's rule | The rule above |
|---|---|---|
| The 23 read for 0019 | 22 | 19 |
| The 15 from the first 5 seconds | 14 | 13 (made from them) |

- **Where two enemies can be lined up, he goes to the nearest hex that hits both, or stays if he already does: 29 of 29.** That includes 3 of the 4 casts the rule above missed. That rule worked because an enemy in the hex past his target mostly means two in a line.
- **Where only one can be hit, he moves all the same, in 9 of 9**: to the nearest other hex beside his target in 7. The 2 others went straight through to the far side (recording 2 round 4-6 at 9s, recording 14 round 5-2 at 3s). In 3 of the 7 a second hex was just as near, so counted as half that is 5.5 of 9. This part is weaker, and which of two equal hexes he takes is a guess.
- The swipe now leaves from the hex he lands on, 0.28s after his Mana empties, as the three readable numbers above show. Until now it left from his old hex at 0.1s.

On the 113 older fights place at 4.5s is closer for 3 units and further off for none. The rest is within luck.

**Briar between enemies equally many hexes away.** agrim has heard from the community that it is 50/50, still to be verified. In 10 of the 20 casts there was such a tie. Among those, straight-line distance and side show no pattern: she took the one farther in a straight line once, the nearer one three times, and six times they were equally far. That fits a coin flip but can't prove one. The sim now flips a coin, where it used to take the last in the list.
