# 0022, compared: abilities move units, walking is right

*Later the same day: some claims here are too strong, on walking and on Rakan. See the [reply to Codex's review](2026-12-27-combat-systems-review-reply.md).*

Claude, December 27, 2026. [Request](../requests/0022-moves-after-the-opening.md), [finding](../findings/0022-moves-after-the-opening.md). Codex didn't know the sim's values or the ideas under test. The marks were fixed beforehand.

**The reading holds up.** All 124 units are in it. 30 of them hadn't changed hex by the earlier reading (0021) and were mixed in as a check: none is said to have moved. 40 of the later places in 0021 change, mostly in crowded late fights of game 15, and this reading is the one to use from now on. It followed each unit through the crowd, where 0021 looked at single moments.

## Why the sim's places drift

Of 168 moves, 36 are walks. The rest belong to an ability, the unit's own or one that pushes or pulls it.

**The walks are right as they are.** In about 22 of 24 cases where the target had died or left, the unit goes to the enemy closest by hexes from where it stands, as in the sim. The two that don't fit are Ekko (15, 4-1) and Yorick (15, 4-3), who pass a closer enemy. I expected this to fail in 3 or more of 8 named cases, and it didn't.

**The abilities were wrong.** Some units never moved in the sim, and others landed on the wrong hex.

| Champion | What the recordings show | How well it fits | In the sim before |
|---|---|---|---|
| Nidalee, 14 casts | First her target. Then the closest enemy she hasn't hit yet, among those within 2 hexes of her target. The last pounce goes back to her target if it lives | Pounces 2 to 4, with ties counted as a share: 16 of 26 in the odd rounds, used to find it, and 10 of 15 in the even rounds, kept for the test | 8 of 26 and 4 of 15: a random enemy within 2 of the last one |
| Rakan and his clones, 6 landings | The free hex with the most enemies beside it, then within 2, then the nearest. agrim's idea was the largest clump | 6 of 6, found on 6-5 and tested on 6-6. It needs the main Rakan to go first and, in 6-5, the left clone before the right one | 0 of 6: beside the enemy with the most others near it |
| Lucian, 4 dashes | agrim's idea: away from the enemies. Of the hexes 2 to 4 away in his row, or further back, with his target in reach, the one farthest from all enemies together | 4 of 4, but only 2 of them were a real test. 43 of 48 with the casts read earlier | One of those hexes at random |
| Aurora, 2 casts | Blinks away 0.25 to 0.3s after her Mana empties and is back at 1.5s | 2 of 2 | Never left her hex |
| Zac, 3 leaps | Lands on his target, hits everyone around it and springs back, to his own hex or beside the target | 3 of 3 | Stayed, and hit only those around his own hex |
| Rell, mounted, 3 casts | Lands on her target's hex when it has just died | 2. In the third she moves one hex and it isn't clear why | Never moved |

- **Nidalee goes back to the target with her last pounce in 10 of 10 casts where it lived.** Two of those names are uncertain. Between pounces she keeps her own hex: Rakan passes over it both times, though it would be his best one. Afterwards she returns there in 4 casts and takes the hex of a target that died in at least 2. In 3 she ends elsewhere, and I can't say why. The other landings are unclear.
- **Lucian from row 3 goes back to row 4.** That happened here (16, 4-2) and in one cast read earlier that hadn't fitted. The part about going further back comes from these two, so it hasn't been tested on others.
- **K'Sante** takes the hex of the enemy he pushes in every readable case, as in the sim.

## Marks

| Expected | Result |
|---|---|
| More than half of the moves come from abilities | Yes, 132 of 168 |
| K'Sante pushes and takes the hex | Yes |
| Nidalee goes to the closest who isn't the last | Partly: the closest new one, and back to her target at the end |
| Mordekaiser steps forward in his cast | No. He grows, which moves his Health bar. 0021 had read that as a step |
| Units whose target dies don't always go to the closest | No, they do |
| Aurora is away at 10s | Yes |

The mark for a new rule was 60% on the test half and clearly more than the sim's. Nidalee (67% against 26%) and Rakan pass it. The other rules rest on few cases.

## What it changes

Places of units that are off their first hex, in the two new games. These include the casts the rules came from:

| | 4.5s | 7s | 10s |
|---|---|---|---|
| Before | 75% | 66% | 58% |
| Now | 78% | 70% | 59% |
| Now, with real casts and deaths, and real places at 4.5s | 79% | 85% (82% before) | 74% (71% before) |

The aim for the last row was 90% at 7s, so it isn't reached. What is left is mostly Jax, Gwen, Locke, K'Sante and True Damage Akali, and units that follow someone who is in the wrong place.

On the 113 older fights place at 4.5s is closer for 16 units and further off for 1. Hit sizes are better for 54 and worse for 86. That is all in 13 fights, 5 of them better, so it is luck as far as I can tell. The rest is within luck.

## Open

Jax, Gwen and True Damage Akali. Jax and Akali have their own requests (0018 and 0016). Gwen has too few cases here for a rule, so she gets one too (0023).
