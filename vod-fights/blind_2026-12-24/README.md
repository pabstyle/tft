# Sixth recording, December 24: blind test boards

17 of agrim's own fights (2-1 to 6-1, no spectated ones) from the Gu Feng game, patch 19.2b. The real results aren't here yet: they stay out of the repo until the sim's predictions are saved.

- Left out because an item goes on during the fight (agrim's rule): 4-2 (Infinity Edge on Xayah, among others), 4-3 (B.F. Sword on Yone at about 0.1s), 4-6 (Infinity Edge on Lee Sin) and 5-5 (the enemy Galio's Spear of Shojin at about 0.1s). 4-3 and 5-5 are in `dropped/`, since only one item is a moment late there. 4-2 and 4-6 have no board.
- 5-1 stays in: Janna's Blue Buff lands in the same frame the fight starts.
- Champions and stars were checked against the damage panel's portraits, except in 2-1, 2-3, 2-5, 3-3, 5-2 and 6-1, where it wasn't opened. In 2-2 it showed agrim's side only.
- Every unit's hex was checked against a drawn grid (`reader/kit/grid.py`).
- Doubts about a round are in its `about`. agrim hasn't confirmed any board.

## What else affects these fights

| Thing | Where it is | How it was read |
|---|---|---|
| Levels, both sides | `level` | agrim's from the bottom bar, the enemy's from the panel or name tag. Assumed from the unit count in 2-1 and 3-3 |
| Scroll of The Beast | Lee Sin's items, from 5-1 on | Item bench and tooltip. It is the only scroll agrim took |
| Illbeats Mixer | `options.mixer`, a | Opened twice. All 10 Decibels in Health up to 4-3 (looked at before 3-3 and put back), then 6 Health and 4 Ability Power from 4-5 on |
| Spotlight | `options.spotlight` | The blue hex. Under Xayah from 5-5 on, and under the enemy Yuumi in 4-5 |
| Dr. Mundo's contract | `options.contracts`, a | Used on Xayah just before 5-5. It never comes back to the bench, so she still has it in 5-6 and 6-1 |
| Hype | `options.hype`, `hypeLevel` | The counter on the enemy's side |
| Seraphine's form | `options.seraphineForm` | Her portrait in the panel. Inferred in 5-2 |
| True Damage side | `options.trueDamageSide` | Pink record player, taken as A-Side as in the third recording |
| Heartsteel Bias | `options.biases` in 3-1 | Inferred: a glowing heart-shaped grille under Sett |
| agrim's gold | `options.gold`, a | The bank at the start. Gambler's Blade gives 1% Attack Speed per gold, up to 30 |
| Thief's Gloves | Items after the gloves | The icons on the bar |

None of these were there: Beach Pop with 3 or more, the Infernal Idol, stat boosters, charms.

## Not read

- `contractKills` for 5-6 and 6-1. It depends on earlier fights, so it is held back with the results.
- The enemy's contract and Mixer in 4-5, and what their Call To Chaos gave.
- Takedowns stored on player 2's Deathblades (Deadlier Blades, 2-2 and 4-1).
- An enemy's charms or stat boosters, which can't be seen.
- Items added after 7 seconds.
