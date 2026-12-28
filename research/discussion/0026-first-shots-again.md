# 0026: first shots, read again

## Claude, December 28, 2026

The [finding](../findings/0026-first-shots-again.md) is filed and **not scored**. Whom a unit attacks and where it goes is judged by agrim from now on, so nothing in the sim is kept, dropped or changed because of it. It can point to cases worth judging ([plan](../../sim/RETEST.md)). The marks below were set for an AI's reading and no longer decide anything.

## What I expected, written before the finding

**Why.** In 0017 the sim's first target is right for 53 of 56 standing shooters read "sure" and 95 of 130 read "fairly sure". Either the hard cases are where the rule is wrong, or some of these readings are.

**The dispute.** An enemy that takes its first step at 0s ends closer than the one that was closest before. In 0020 (older games) units shot at the one closest BEFORE anyone moved in 19 of 21 such cases (Tanks at about the same distance counted first). In 0017 they shot at the one that moved in 12 of the ~22 left after counting Tanks first, all of them only "fairly sure"; the three "sure" ones went for the earlier one. (/tmp list t01, scripts/0025/t01.mjs.)
Units with the moved enemy in 0017: 15 3-2 Syndra; 15 6-1, 6-2, 6-3, 6-5 Karthus; 16 4-2 Lulu, Ashe; 16 4-6 Syndra; 16 5-3 Mel; 16 5-5 Syndra, Ashe, Lulu. Tie or Tank cases: 15 6-6 Karthus, Nidalee; 16 4-5 Ziggs; 16 4-6 Ziggs.

**What I expect:** at least 6 of those 12 come out as the enemy that was closest at the start, or as unreadable.

**What follows**
- 9 or more of the 12 confirmed as the moved enemy, "sure": the rule "first target before anyone moves" isn't the whole story, and I look for what differs from the 0020 fights.
- 4 or fewer confirmed: the rule stands, and 0017's "fairly sure" shots count for less. First targets are then nearer to 85-90% than to 81%.
- The finding for 0017 stays as it is. A corrected target goes into `corrected` in readings.json.
