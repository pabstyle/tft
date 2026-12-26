# Seventh normal recording (Kayle game), December 24: blind test boards

23 of agrim's own fights (2-1 to 7-1) from `A:\recordings\2026-12-24 23-50-26.mp4`, patch 19.2b. The boards were sent first, and the results were read only after the sim's predictions were saved (commit bdca808). agrim won 16 of 23, and the game.

- [RESULTS.md](RESULTS.md) and totals.json: winners, lengths, deaths, casts and the damage panel.
- `paths_first_5s.csv` and `routes_first_5s.csv`: every unit's path in the first 5 seconds, 10 times a second. Use routes. The columns are explained at the top of [routes.py](../reader/routes.py).

How the boards were read:

- Left out because items go on during the fight (agrim's rule): 5-1 (agrim's Mel), 5-5 (the enemy Xayah and Kennen) and 5-6 (the enemy Bard). They are in `dropped/`. Late items were checked on both sides at 3 and 7 seconds; one added later could be missed.
- Champions and stars were checked against the damage panel's portraits in 4-2, 4-3, 4-5, 4-6, 5-1, 5-2, 5-5, 5-6 and 6-1 to 6-6. In 2-1 and 2-5 it showed agrim's side only. The other rounds rest on the models, the badge colours and agrim's shop.
- Every unit's hex was drawn over the still and checked by its feet.
- Doubts about a round are in its `about`. agrim hasn't confirmed any board.

## What else affects these fights

| Thing | Where it is | How it was read |
|---|---|---|
| Levels | `level` | Name tags where they show. The number of units matches the level in every round |
| Infernal Idol | `options.idol` | He floats, so his hex comes from his bar: agrim's is in the back corner from 4-3 on, and in row 2 in 4-2. The enemy has one in 4-5 |
| Training Dummy | `others`, b, player 5 | Three Giant's Belts, from Piñata |
| Beach Pop instrument | `options.instruments`, b, 4-2 | Maracas, with the hexes around them lit |
| Heartsteel Bias | `options.biases` | A heart-shaped grille under the champion: Ezreal in 2-3 and 3-3, Ezreal and Sett in 4-3. Aphelios and K'Sante in 5-2 were read later (December 27), because the spotlight hid his pad at the start |
| Spotlight | `options.spotlight`, b | The blue hex, under Ezreal in 4-3 and Aphelios in 5-2 |
| True Damage | `options.trueDamageSide`, `bling` | Pink record player, taken as A-Side as before. `bling` is the number showing. It goes back to about 0 when it is cashed in (79 in 3-1, 27 in 4-1), so for Pain into Passion (player 6) the total collected is higher and not known |
| Thief's Gloves | Items | The two items they show are listed after them, as in the earlier games |
| Collab | not in the files | Gnar, Gragas, Renekton, K'Sante and Mel this game. Nobody has 3 of them on a board |

agrim used no stat boosters, charms or contracts, and has no Rakan, Kai'Sa, Seraphine or Malzahar.

## Not read

- The Mixer: player 7's in 3-2 and 4-5, and agrim's in 3-5 (Braum and Illaoi; it was not seen opened).
- The Artifacts' counts, the Rabadon's Deathcap takedowns of Deadlier Caps (2-2, 4-2), and the gold of enemies with Gambler's Blade.
- An enemy's charms or stat boosters, which can't be seen.

## Paths

- Each unit's bar height is taken from before zero, so there is nothing to give back: the median `late` is 0, and a unit at rest is 0.03 hexes from a hex's middle.
- **Wrong, don't use:** Braum (b) in 4-5 and Akali (b) in 5-3 (their names went to units on the bench), and Qiyana (b) in 4-1 after 0.6s (behind agrim's name tag).
- **Don't trust:** Gnar (b) in 3-2, Locke (a) and Idol (a) in 4-2, K'Sante (b) in 5-2, Idol (a) in 5-3, Alistar (b) in 6-2. Lee Sin (b) in 6-2 has his bar height guessed, because his bar wasn't on its usual place before zero.
- agrim's Gnar stands still for the first 5 seconds in every round but 3-3, where he goes to row 3. His `fit` is over 0.12 only because his bar moves with his attacks.
- agrim's Olaf often stops 0.4 to 0.5 hexes from a hex's middle (3-3, 4-1 to 4-6, 6-3, 6-6, 7-1). Whether he or only his bar stands there wasn't checked, so go by his first step.
