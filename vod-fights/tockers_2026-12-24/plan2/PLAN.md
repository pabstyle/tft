# Movement test runs 4 to 7 (planned December 24, 2026, before any of them was played)

Four Tocker's runs, each with one board for 1-4, 1-5, 1-6 and 1-7 ([boards.json](boards.json), pictures made by `draw.cjs`). Run 5 is run 4 flipped left to right, and run 7 is run 6 flipped. The enemies that matter in those rounds stand symmetrically, so flipping changes nothing but left and right.

Any melee unit will do, because in the first test runs the hex decided and not the champion. Five different melee units by 1-4 come up in at least 97% of runs, counting only the shops that rounds 1-1 to 1-4 open with, and in practically all runs with three free rerolls (`shops.py`). Being level 5 by 1-4 is agrim's experience. With four units the orange one is left out and the bench is sold first, because bench units fill open slots (agrim). No later round needs what is sold: those take any five melee units.

**Questions**
- **Runs 4 and 5, equal ways.** Does a unit always take the way further left (the sim today), or the one nearest its target in a straight line, or neither? The two differ for 21 of the 44 units of agrim's that have two equal ways over all four runs.
- **Runs 6 and 7, blocked units.** A unit has teammates in front who walk off on the first tick. Does it step sideways at once (the sim today), or does it set off one tick (1/30 s) later into a hex a teammate left? There are 10 such units.
- **The enemy's equal ways.** Do the front enemies change side when agrim's board is flipped?

**How to judge it, fixed now.** Count only first steps that can be read and where the two ideas differ. An idea that gets 80% or more of them is taken into the sim. If neither does, the rule is still unknown and the sim stays as it is. If a unit and its mirror image make mirrored choices, the choice depends on where things stand. If both go left, it is a fixed direction.

Hexes are row.column on the shared grid: agrim's rows are 1 (front) to 4, the enemy's 0 (front) to -3, columns from agrim's left. "Sim today" is the sim's real first step, so a unit that loses a race shows its second try. Tables made by `predict.mjs`.

## Run 4, round 1-4

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 3.3 | Lillia 0.2 | 2.2 or 2.3 | 2.2 | 2.2 |  |
| agrim's 3.5 | Kennen 0.5 | 2.4 or 2.5 | 2.4 | 2.5 |  |
| agrim's 4.1 | Lillia 0.2 | 3.1 or 3.2 | 3.1 | 3.2 |  |
| agrim's 4.6 | Kennen 0.5 | 3.6 or 3.7 | 3.6 | 3.6 |  |
| agrim's 4.4 | Kennen 0.5 | 3.4 | 3.4 |  |  |
| enemy Lillia 0.2 | 3.3 | 1.2 or 1.3 | 1.2 | 1.3 |  |
| enemy Kennen 0.5 | 3.5 | 1.5 or 1.6 | 1.5 | 1.5 |  |
| enemy Neeko -3.2 | 3.3 | -2.1 or -2.2 | stays | -2.2 |  |
| enemy Gnar -3.6 | 3.5 | -2.5 or -2.6 | stays | -2.5 |  |

## Run 4, round 1-5

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.1 | Olaf -1.4 | 1.2 or 2.2 | 1.2 | 1.2 |  |
| agrim's 2.3 | Olaf -1.4 | 1.3 or 1.4 | 1.3 | 1.4 |  |
| agrim's 2.6 | Olaf -1.4 | 1.6 or 2.5 | 2.5 | 1.6 |  |
| agrim's 4.2 | Olaf -1.4 | 3.2 or 3.3 | 3.2 | 3.3 |  |
| agrim's 4.5 | Olaf -1.4 | 3.5 or 3.6 | 3.5 | 3.5 |  |
| enemy Olaf -1.4 | 2.3 | 0.3 or 0.4 | 0.3 | 0.3 |  |

## Run 4, round 1-6

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 3.4 | Elise 0.4 | 2.3 or 2.4 | 2.3 | 2.4 |  |
| agrim's 4.1 | Elise 0.4 | 3.2 or 4.2 | 3.2 | 3.2 |  |
| agrim's 4.3 | Elise 0.4 | 3.3 | 3.3 |  |  |
| agrim's 4.5 | Elise 0.4 | 3.5 or 3.6 | 3.5 | 3.5 |  |
| agrim's 4.7 | Elise 0.4 | 3.7 or 4.6 | 4.6 | 3.7 |  |
| enemy Elise 0.4 | 3.4 | 1.4 or 1.5 | 1.4 | 1.4 |  |
| enemy Katarina -2.4 | 3.4 | -1.4 or -1.5 | -1.4 | -1.4 |  |

## Run 4, round 1-7

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.7 | Kobuko 0.4 | 1.7 or 2.6 | 2.6 | no difference |  |
| agrim's 3.4 | Kobuko 0.4 | 2.3 or 2.4 | 2.3 | 2.4 |  |
| agrim's 4.2 | Kobuko 0.4 | 3.3 | 3.3 |  |  |
| agrim's 4.5 | Kobuko 0.4 | 3.5 or 3.6 | 3.5 | 3.5 |  |
| agrim's 4.7 | Kobuko 0.4 | 3.7 or 4.6 | 4.6 | 3.7 |  |
| enemy Kobuko 0.4 | 3.4 | 1.4 or 1.5 | 1.4 | 1.4 |  |
| enemy Lulu -3.3 | 3.4 | -2.2 or -2.3 | stays | -2.3 |  |
| enemy Ziggs -3.4 | 3.4 | -2.3 or -2.4 | stays | no difference |  |
| enemy Tristana -3.5 | 2.7 | -2.4 or -2.5 or -3.6 | stays | -2.5 |  |

## Run 5, round 1-4

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 3.5 | Kennen 0.5 | 2.4 or 2.5 | 2.4 | 2.5 |  |
| agrim's 3.3 | Lillia 0.2 | 2.2 or 2.3 | 2.2 | 2.2 |  |
| agrim's 4.6 | Kennen 0.5 | 3.6 or 3.7 | 3.6 | 3.6 |  |
| agrim's 4.1 | Lillia 0.2 | 3.1 or 3.2 | 3.1 | 3.2 |  |
| agrim's 4.3 | Lillia 0.2 | 3.4 | 3.4 |  |  |
| enemy Lillia 0.2 | 3.3 | 1.2 or 1.3 | 1.2 | 1.3 |  |
| enemy Kennen 0.5 | 3.5 | 1.5 or 1.6 | 1.5 | 1.5 |  |
| enemy Neeko -3.2 | 3.3 | -2.1 or -2.2 | stays | -2.2 |  |
| enemy Gnar -3.6 | 3.5 | -2.5 or -2.6 | stays | -2.5 |  |

## Run 5, round 1-5

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.6 | Olaf -1.4 | 1.6 or 2.5 | 2.5 | 1.6 |  |
| agrim's 2.4 | Olaf -1.4 | 1.4 or 1.5 | 1.4 | 1.4 |  |
| agrim's 2.1 | Olaf -1.4 | 1.2 or 2.2 | 1.2 | 1.2 |  |
| agrim's 4.5 | Olaf -1.4 | 3.5 or 3.6 | 3.5 | 3.5 |  |
| agrim's 4.2 | Olaf -1.4 | 3.2 or 3.3 | 3.2 | 3.3 |  |
| enemy Olaf -1.4 | 2.4 | 0.3 or 0.4 | 0.3 | 0.4 |  |

## Run 5, round 1-6

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 3.5 | Elise 0.4 | 2.4 or 2.5 | 2.4 | 2.4 |  |
| agrim's 4.7 | Elise 0.4 | 3.7 or 4.6 | 4.6 | 3.7 |  |
| agrim's 4.5 | Elise 0.4 | 3.6 | 3.6 |  |  |
| agrim's 4.3 | Elise 0.4 | 3.3 or 3.4 | 3.3 | 3.4 |  |
| agrim's 4.1 | Elise 0.4 | 3.2 or 4.2 | 3.2 | 3.2 |  |
| enemy Elise 0.4 | 3.5 | 1.4 or 1.5 | 1.4 | 1.5 |  |
| enemy Katarina -2.4 | 3.5 | -1.4 or -1.5 | -1.4 | -1.5 |  |

## Run 5, round 1-7

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.1 | Kobuko 0.4 | 1.2 or 2.2 | 1.2 | no difference |  |
| agrim's 3.5 | Kobuko 0.4 | 2.4 or 2.5 | 2.4 | 2.4 |  |
| agrim's 4.6 | Kobuko 0.4 | 3.6 | 3.6 |  |  |
| agrim's 4.3 | Kobuko 0.4 | 3.3 or 3.4 | 3.3 | 3.4 |  |
| agrim's 4.1 | Kobuko 0.4 | 3.2 or 4.2 | 3.2 | 3.2 |  |
| enemy Kobuko 0.4 | 3.5 | 1.4 or 1.5 | 1.4 | 1.5 |  |
| enemy Ziggs -3.4 | 2.1 | -2.3 or -2.4 | stays | -2.3 |  |
| enemy Tristana -3.5 | 3.5 | -2.4 or -2.5 | stays | no difference |  |

## Run 6, round 1-4

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.1 | Lillia 0.2 | 1.2 | stays |  |  |
| agrim's 3.1 | Lillia 0.2 | 4.1 | 4.1 |  | 2.1 |
| agrim's 3.2 | Lillia 0.2 | 2.2 | 2.2 |  |  |
| agrim's 4.6 | Kennen 0.5 | 3.6 or 3.7 | 3.6 | 3.6 |  |
| agrim's 3.5 | Kennen 0.5 | 2.4 or 2.5 | 2.4 | 2.5 |  |
| enemy Lillia 0.2 | 2.1 | 1.2 | 1.2 |  |  |
| enemy Kennen 0.5 | 3.5 | 1.5 or 1.6 | 1.5 | 1.5 |  |
| enemy Gnar -3.6 | 3.5 | -2.5 or -2.6 | stays | -2.5 |  |

## Run 6, round 1-5

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.1 | Olaf -1.4 | 1.2 | 1.2 |  |  |
| agrim's 2.2 | Olaf -1.4 | 1.3 | 1.3 |  |  |
| agrim's 3.1 | Olaf -1.4 | 4.1 | 4.1 |  | 3.2 or 2.1 |
| agrim's 3.2 | Olaf -1.4 | 4.2 | 4.2 |  | 2.2 |
| agrim's 3.3 | Olaf -1.4 | 2.3 | 2.3 |  |  |
| enemy Olaf -1.4 | 2.2 | 0.3 | 0.3 |  |  |

## Run 6, round 1-6

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 1.7 | Elise 0.4 | 0.6 or 1.6 | 1.6 | 1.6 |  |
| agrim's 3.3 | Elise 0.4 | 2.3 | 2.2 |  |  |
| agrim's 3.4 | Elise 0.4 | 2.3 or 2.4 | 2.3 | 2.4 |  |
| agrim's 4.3 | Elise 0.4 | 4.2 | 4.2 |  | 3.3 or 3.4 |
| agrim's 4.4 | Elise 0.4 | 3.5 | 3.5 |  |  |
| enemy Elise 0.4 | 3.4 | 1.4 or 1.5 | 1.4 | 1.4 |  |
| enemy Katarina -2.4 | 1.7 | -1.5 or -2.5 | -1.5 | -1.5 |  |

## Run 6, round 1-7

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 4.1 | Kobuko 0.4 | 3.2 | 3.2 |  |  |
| agrim's 3.3 | Kobuko 0.4 | 2.3 | 2.2 |  |  |
| agrim's 3.4 | Kobuko 0.4 | 2.3 or 2.4 | 2.3 | 2.4 |  |
| agrim's 4.3 | Kobuko 0.4 | 4.2 | 4.2 |  | 3.3 or 3.4 |
| agrim's 4.4 | Kobuko 0.4 | 3.5 | 3.5 |  |  |
| enemy Kobuko 0.4 | 3.4 | 1.4 or 1.5 | 1.4 | 1.4 |  |
| enemy Lulu -3.3 | 3.3 | -2.2 or -2.3 | stays | no difference |  |
| enemy Ziggs -3.4 | 3.4 | -2.3 or -2.4 | stays | no difference |  |
| enemy Tristana -3.5 | 3.4 | -2.4 or -2.5 | stays | -2.4 |  |

## Run 7, round 1-4

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.6 | Kennen 0.5 | 1.6 | stays |  |  |
| agrim's 3.7 | Kennen 0.5 | 2.7 | 2.7 |  | 2.6 |
| agrim's 3.6 | Kennen 0.5 | 2.5 | 2.5 |  |  |
| agrim's 4.1 | Lillia 0.2 | 3.1 or 3.2 | 3.1 | 3.2 |  |
| agrim's 3.3 | Lillia 0.2 | 2.2 or 2.3 | 2.2 | 2.2 |  |
| enemy Lillia 0.2 | 3.3 | 1.2 or 1.3 | 1.2 | 1.3 |  |
| enemy Kennen 0.5 | 2.6 | 1.6 | 1.6 |  |  |
| enemy Neeko -3.2 | 3.3 | -2.1 or -2.2 | stays | -2.2 |  |

## Run 7, round 1-5

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 2.6 | Olaf -1.4 | 1.6 | 1.6 |  |  |
| agrim's 2.5 | Olaf -1.4 | 1.5 | 1.5 |  |  |
| agrim's 3.7 | Olaf -1.4 | 2.7 | 2.7 |  | 3.6 or 2.6 |
| agrim's 3.6 | Olaf -1.4 | 4.5 | 4.5 |  | 2.5 |
| agrim's 3.5 | Olaf -1.4 | 2.4 | 2.4 |  |  |
| enemy Olaf -1.4 | 2.5 | 0.4 | 0.4 |  |  |

## Run 7, round 1-6

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 1.2 | Elise 0.4 | 0.2 or 1.3 | 0.2 | 1.3 |  |
| agrim's 3.6 | Elise 0.4 | 2.5 | 2.5 |  |  |
| agrim's 3.5 | Elise 0.4 | 2.4 or 2.5 | 2.4 | 2.4 |  |
| agrim's 4.5 | Elise 0.4 | 4.6 | 4.6 |  | 3.5 or 3.6 |
| agrim's 4.4 | Elise 0.4 | 3.4 | 3.4 |  |  |
| enemy Elise 0.4 | 3.5 | 1.4 or 1.5 | 1.4 | 1.5 |  |
| enemy Katarina -2.4 | 1.2 | -1.4 or -2.3 | -2.3 | -1.4 |  |

## Run 7, round 1-7

| Unit | Target | Equally short first steps | Sim today | Nearest the target | If it waits |
|---|---|---|---|---|---|
| agrim's 4.7 | Kobuko 0.4 | 3.7 | 3.7 |  |  |
| agrim's 3.6 | Kobuko 0.4 | 2.5 | 2.5 |  |  |
| agrim's 3.5 | Kobuko 0.4 | 2.4 or 2.5 | 2.4 | 2.4 |  |
| agrim's 4.5 | Kobuko 0.4 | 4.6 | 4.6 |  | 3.5 or 3.6 |
| agrim's 4.4 | Kobuko 0.4 | 3.4 | 3.4 |  |  |
| enemy Kobuko 0.4 | 3.5 | 1.4 or 1.5 | 1.4 | 1.5 |  |
| enemy Lulu -3.3 | 3.5 | -2.3 | stays |  |  |
| enemy Ziggs -3.4 | 3.5 | -2.3 or -2.4 | stays | -2.4 |  |
| enemy Tristana -3.5 | 3.5 | -2.4 or -2.5 | stays | no difference |  |
