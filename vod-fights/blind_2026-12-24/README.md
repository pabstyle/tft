# Sixth recording, December 24: blind test boards

17 of agrim's own fights (2-1 to 6-1, no spectated ones) from the Gu Feng game, patch 19.2b. The predictions were saved first (`sim/predictions/2026-12-24_17_fights.md`), and the real results are in [RESULTS.md](RESULTS.md) (the damage panels' numbers also in `totals.json`).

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

- `contractKills` for 5-6 and 6-1. No tooltip shows Dr. Mundo's Health, and Xayah's kills in 5-5 weren't counted. Each kill is worth 25 Health.
- The enemy's contract and Mixer in 4-5, and what their Call To Chaos gave.
- Takedowns stored on player 2's Deathblades (Deadlier Blades, 2-2 and 4-1).
- An enemy's charms or stat boosters, which can't be seen.
- Items added after 7 seconds.

## Reading the results

- 6-1 has no panel numbers, because the game ends there. In 2-1, 2-2 and 2-3 only agrim's side was open.
- The panel can list a dead unit of agrim's under the enemy with 0 (Janna in 5-3; Galio, Yone and Illaoi in 5-2). That explains the extra enemy Janna in 5-3.
- `paths_first_5s.csv` takes each unit's bar height from before zero (`reader/kit/start.py`), so there is nothing to give back: the median `late` is 0, and a unit at rest is 0.02 hexes from a hex's middle.
- Don't trust these paths: Illaoi (b) in 2-1 (behind agrim's name tag), Dr. Mundo (a) and Ekko (b) in 6-1, Janna (a) in 5-1, Seraphine (b) and Lulu (b) in 3-2, Yuumi (b) in 4-5, Yuumi (a) in 5-2 and 5-3, Kobuko (b) in 5-3, both Gnars in 2-3.
- Lucian (b) in 4-1 dashes to the far left at 2.9s, behind player 2's name tag. His path is a guess from then on, and he stands there until he dies at 21.0.

## Ability timings: Wukong, Janna and Lee Sin

Seconds from when the Mana bar empties, all on agrim's side. Mana times come from the reader over every cast in 4-5 to 6-1. The rest is by eye from stills 0.07 to 0.1 apart, two or three casts each, so about 0.05 either way. These are abilities, not attacks, unless it says attack.

**Lee Sin** (1 star, 5-1 to 6-1)

| | 1st cast, 2 moves | 2nd cast, 3 moves |
|---|---|---|
| Dragon Slam lands | by 0.10 | by 0.20 (first still) |
| Tempest Spin hits, 3 times | about 0.65, 0.8 and 0.95 | first at 0.6 |
| Celestial Punch lands | none | about 2.1 (one cast) |
| First Mana again | 1.6 to 1.7, as his next attack lands | about 2.5 |

So the moves are not evenly spaced: the punch comes about 1.1 after the spin ends. In the one punch read, he left his first target after the spin. The third cast (5-2 at 12.9, 5-3 at 14.5) wasn't readable.

**Janna** (1 star with Blue Buff, 5-1 to 5-6)

- The dragons leave one at a time, at about 0.15, 0.37 and 0.6. They curve on the way, and when each one hits wasn't read.
- Her Mana moves again at 1.23 to 1.3 at the earliest, over 24 casts (the 2 star casts of 6-1 included). The first gain the size of an attack is at about 1.7.
- In 5-2, 5-3 and 5-6 she casts every 2.7 to 3.0. The sim's predictions had 2.5.

**Wukong** (2 star, 4-5 to 6-1)

- The ring of clones is out at 0.0 and drawn back in by about 0.65.
- His heal in 5-2 is 383 at once, then 179 about every 0.25 up to 1.0. That is 30% at once and the rest over 1 second, as the data says.
- His Mana moves again at 0.57 to 0.7 at the earliest. When each clone hits wasn't clear enough to read.
