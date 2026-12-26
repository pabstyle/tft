# Fifth recording, December 23: blind test boards

20 of agrim's own fights (2-1 to 6-3, no spectated ones) from the Baron Nashor game, patch 19.2b. The predictions were saved first, and the real results are in [RESULTS.md](RESULTS.md) (the damage panels' numbers also in `totals.json`).

- 4-1 and 6-1 are in `dropped/`, because agrim put items on during those fights (Malzahar's Adaptive Helm and Jeweled Gauntlet; Baron Nashor's Blue Buff). 6-2 is left out for the same reason (Horizon Focus on Dr. Mundo at about 0.5s) and has no board, because a tooltip hides part of it.
- So Baron Nashor is in one fight here, 6-3, as a 2 star. He takes two team slots.
- Champions and stars were checked against the damage panel's portraits wherever agrim opened it: 2-5, 2-6, 3-2 to 5-6 and 6-3. 2-1, 2-3 and 3-1 rest on the models and the badge colours, and in 2-2 only agrim's side was shown.
- Thief's Gloves are written as one item. The two items they showed are in the round's `about`.
- The Infernal Idol stands on player 5's side in 2-6 and on player 2's in 4-5 and 5-2, given in `options.idol`.
- Player 3's Heartsteel Biases (4-3, 5-1, 5-5) are Aphelios and Yone. They were added later (December 27), so the predictions don't have them.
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

## Baron Nashor's cast (times from the first cast of 6-3, 2 star)

Seconds from when his Mana empties.

- 0.4: instruments rise around the board. 0.9: the musicians have landed, close to their targets or a few hexes off, with no Health bars, and nobody attacks them. One that could be followed leaves at about 5.4.
- 1.2: the damage lands on every enemy at once, as a physical and a magic number each.
- 1.7: his Mana moves again. His next attack is at 2.2, then every 1.03.
- Each musician attacks 4 times, 1.25 apart. On both enemies read frame by frame, hits land at 1.90, 3.16, 4.36, 5.63 and at 2.23, 3.43, 4.70, 5.96, so two musicians were on each, and stayed on them. A third enemy standing apart was not attacked by any. How they choose is below.

### Whom the musicians attack (read December 24)

All six casts in the recording: two each in 6-1 (1 star), 6-2 (2 star, no board file) and 6-3 (2 star). Distances are in hexes from Baron Nashor at the cast.
A musician's hit shows as an orange number, about 56 to 74 at 1 star and 98 to 137 at 2 star, or more on a crit.

| Cast | Enemies alive | Hit by musicians | Never hit while the others lived |
|---|---|---|---|
| 6-1, first | 8 or 9 | Only the front group, the left two of them by 2 musicians each | The 3 in the back row |
| 6-1, second | 4 | All that lived long enough | |
| 6-2, first | 9 | Only the front group | The 3 in the back row |
| 6-2, second | 5 | The enemy on the left, Gwen, Miss Fortune and Jinx (5 or nearer) | Aurora (6) |
| 6-3, first | 9 | The enemies at 1, 2 and 3, two of them by 2 musicians each | Elise (4), Miss Fortune and Jinx (5), Aurora (7) |
| 6-3, second | 6 | Gwen (2), Elise (4), Miss Fortune (5). One more at 2 died before they began | Jinx (5), Aurora (7) |

- **They go for the 4 enemies nearest to Baron Nashor.** Nothing in the six casts goes against it, and the game data has a value `NumEnemiesToTarget` = 4 for him that his text doesn't mention. The two casts of 6-3 are the clear ones. In the first casts of 6-1 and 6-2 the front group stands too close together to count exactly four. Ties can't be settled: in 6-3 Miss Fortune and Jinx are both 5 away and she was picked.
- **It isn't the enemy nearest to the musician.** In 6-3 a violin in the left corner shoots past Elise at the enemy behind her. In 6-1 a trumpet beside a back row enemy shoots at the front.
- **They seem to be shared out evenly.** Every enemy whose hits could be counted had 2. With 9 musicians one enemy should then have 3, which wasn't seen because the hits in the middle overlap.
- **When their enemy dies they take the enemy nearest to themselves.** Clearest in 6-3, second cast, with only Aurora and Jinx left: the trumpets that had been on Elise turned to Aurora beside them (7 from Baron Nashor), and the violin that had been on Miss Fortune turned to Jinx (5 from him). In 6-1 and 6-2 every change fits too, but there often only one enemy was left.
- **Nothing targets or hits them.** They have no Health bar and no number ever shows on them. At the end of 6-1 the last enemy shoots past a drum standing next to it at agrim's back row.
- **They keep attacking after Baron Nashor dies** (6-1 and 6-2).
