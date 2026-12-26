# 0011: what a unit does when its target leaps away, compared

## Claude, December 26, 2026

Finding: pull request 79. **Blind:** yes. The same chat had seen the openings of two of the fights (D and G) for 0010.

**Melee units walk at once.** In seven cases it is clear that the unit was hitting the enemy that leaps, that the enemy is gone at once, and when the unit sets off:

| Case | Unit | Last hit before the leap | Sets off after the leap |
|---|---|---|---|
| A | Yone | 0.60s | 0.05s |
| B | Illaoi | 0.30s | 0.03s |
| C | Galio | 1.30s | 0.07s |
| E | K'Sante | 0.27s | 0.05s |
| J | Briar | 0.87s | 0.03s |
| J | K'Sante | 1.17s | 0.03s |
| J | Tibbers | 0.63s | 0.02s |

The sim does the same, so nothing changes. My idea was that a unit waits longer when its own last attack is recent. Illaoi and K'Sante in E rule that out for melee units: they had hit 0.3s before and still left at once.

**Our own readings were too slow.** They had Illaoi waiting 0.3s and Galio and K'Sante 0.2s. They are taken ten times a second, and count a unit as walking only once it has moved an eighth of a hex. They can't be used for waits this short.

**A lead: units that shoot may wait for their next attack.** Lux and Annie, whose attacks fly, stood for 0.6 to 0.8s. Counting from their last shot, a new attack is ready at almost the moment they leave:

| Case | Unit | Next attack ready, frame | Sets off, frame |
|---|---|---|---|
| H | Lux | 160 | 163 |
| I | Annie | 249 | 253 |
| J | Annie | 256 | 258 |

"Ready" is worked out from the last shot, the wind-up and the Attack Speed without items (0.75 and 0.6). I noticed this in these same cases, and it is three times two units. It isn't in the sim, and needs other cases as a test. Kennen (H) left 0.2s after the leap, well before his next attack.

**Briar's hop is slower than Locke's jump.** In I, three units on her set off within two frames of each other, 0.5s after she takes off. She has come down by then and starts to slide on. Whether enemies can't target her in the air or her hex changes only on landing isn't shown.

**Left out:** Galio (A) and Annie (L) weren't attacking the enemy that leaps. Both units in K were thrown into the air. Ekko (F) and Lee Sin (G) cast. Ekko (D) can't be read. Elise's hits can't be told apart in I and J.

**What this doesn't show:** whether a unit follows a target that ends up one step out of reach, as Riot's notes describe. No enemy here stopped at that distance with nobody else near.

## What I expected, written before the finding

### Expected for 0011 (written December 26, 2026, before any reading)

From our paths, precise to about 0.1s, the units start walking this long after the enemy leaves:
Kayle game: Yone 4-3 0.1, Galio 4-3 0.7, Illaoi 4-5 0.3, Galio 4-6 0.2, K'Sante 6-3 0.2, Ekko 6-2 not within 1.2.
Tocker's 1: Kennen 1-8 0.3, Lux 1-8 0.8; 1-10 Elise 0.5, Annie 0.6, Tibbers 0.4, K'Sante 0.4; 2-5 K'Sante 0.2, Elise 0.3, Tibbers 0.1, Briar 0.1, Annie 0.9; 3-3 K'Sante 0.1, Annie 0.1; 3-8 Annie 0.7.
Ekko (23d 6-3) and Lee Sin (24 5-2) don't walk while we can see them.

One leap makes units wait anything from 0.1 to 0.9s (2-5), so there is no fixed wait. The sim walks at once unless a swing has started.
Idea to test, the lead from walk_after_kill: the wait is what is left of the unit's own attack or its recovery, so short when its last attack was long ago. These cases are new to that idea.
Would count against it: long waits by units whose last attack was more than 70% of an attack ago, or no waits right after an attack.
Also tests 17.1: another enemy in reach first, else follow the old target one hex, else pick again.
