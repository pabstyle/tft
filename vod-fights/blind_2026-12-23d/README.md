# Fifth recording, December 23: blind test boards

20 of agrim's own fights (2-1 to 6-3, no spectated ones) from the Baron Nashor game, patch 19.2b. The predictions were saved first, and the real results are in [RESULTS.md](RESULTS.md) (the damage panels' numbers also in `totals.json`).

- 4-1 and 6-1 are in `dropped/`, because agrim put items on during those fights (Malzahar's Adaptive Helm and Jeweled Gauntlet; Baron Nashor's Blue Buff). 6-2 is left out for the same reason (Horizon Focus on Dr. Mundo at about 0.5s) and has no board, because a tooltip hides part of it.
- So Baron Nashor is in one fight here, 6-3, as a 2 star. He takes two team slots.
- Champions and stars were checked against the damage panel's portraits wherever agrim opened it: 2-5, 2-6, 3-2 to 5-6 and 6-3. 2-1, 2-3 and 3-1 rest on the models and the badge colours, and in 2-2 only agrim's side was shown.
- Thief's Gloves are written as one item. The two items they showed are in the round's `about`.
- The Infernal Idol stands on player 5's side in 2-6 and on player 2's in 4-5 and 5-2, given in `options.idol`.
- Not read: which Bias player 3's Heartsteel units have (4-3, 5-1, 5-5).
- Late items were checked on both sides at 3 and 7 seconds. One added later could be missed.
- agrim used no stat boosters or charms in this game. Player 4 plays Ionic Spark, and an enemy's charms can't be seen.
- `paths_first_5s.csv` takes each unit's bar height from before zero, while it still stands on its hex (`reader/kit/start.py`). So nothing is short along the first step: `reader/routes.py` finds a median of 0 hexes to give back, and a unit at rest is 0.02 hexes from a hex's middle. Don't trust Taric (b) in 4-2, Pyke (a) and the Idol (b) in 5-2, or Neeko and Amumu in 5-2 after 13s.

## agrim's Mystical Instruments

Each one held gives the team 3% Ability Power, and Malzahar 6%. They never stand on the board, so they were read from the shop and Malzahar's trait tooltip.

| Rounds | Held |
|---|---|
| 2-1 to 3-6 | 0 |
| 4-1 (dropped) | 2: Cello, Drum |
| 4-2 to 5-3 | 3: and Accordion |
| 5-5 | 4: and Trumpet |
| 5-6 to 6-3 | 5: and Riff Herald |

How many gifts player 4's Ionic Spark fans have given isn't visible.

## Baron Nashor's cast (6-3, 2 star, one cast)

Seconds from when his Mana empties.

- 0.4: instruments rise around the board. 0.9: the musicians stand around its edge, with no Health bars, and nobody attacks them. One that could be followed leaves at about 5.4.
- 1.2: the damage lands on every enemy at once, as a physical and a magic number each.
- 1.7: his Mana moves again. His next attack is at 2.2, then every 1.03.
- Each musician attacks 4 times, 1.25 apart. On both enemies read frame by frame, hits land at 1.90, 3.16, 4.36, 5.63 and at 2.23, 3.43, 4.70, 5.96, so two musicians were on each, and stayed on them. A third enemy standing apart was not attacked by any. How they choose isn't known, nor what they do when their enemy dies.
