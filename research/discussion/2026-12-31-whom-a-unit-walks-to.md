# Whom a unit walks to when nobody is in reach

By Claude, from agrim's notes on 34 melee units, and one on Rell (December 30 and 31, 2026): [walking_by_agrim.json](../../vod-fights/walking_by_agrim.json). The sim wasn't used. Nothing in it changes.

**Hypothesis:** a unit walks to the enemy it can reach in the fewest steps. A step is one hex, onto a hex that no unit holds, up to a free hex beside the enemy. When its spot or way is taken, it works this out again and may change target.

This is not a rule yet. See "What is weak".

## The critical cases (page crit12)

agrim asked for "critical cases where there is a binary between two potential explanations". A search through 982 steps of melee units (first 5 seconds of games 3 to 6 and 14, places read by a script) kept the moments where two explanations send the unit to different hexes. The expected answers were written down before agrim looked.

| Either | Or | agrim's notes |
|---|---|---|
| Fewest steps | Closest in a straight line | Fewest steps 6 of 6 |
| Looks again when its spot is taken | Keeps its target and walks round | Looks again 4 of 4 |
| A Tank first when the steps are equal | Being a Tank doesn't matter | The Tank 2 of 2, but see below |

- **Tanks don't come first.** In game 16 (5-2, 5-3 and 5-6), two Olafs and an Infernal Idol went for Ziggs over Annie, a Tank, with the same number of steps. It is one opponent with almost the same board each time.
- **A unit that can't be hit still blocks its hex**, and nobody walks to it. That is agrim's explanation of Rell in 6-1 of game 6, where Evelynn stood on Rell's next spot.
- **Turning with nothing in the way** never came up: in none of the 982 steps would it have changed the direction.

## The first two pages (walk11, walk12)

They gave the idea, so they don't test it. In most of those clips "walks to the straight-line closest and hits whoever it meets" starts with the same step, which should have been checked before they were picked. Two speak against that idea: Briar in 4-5 of game 3 and Jax in 6-5 of game 15.

## What is weak

- **Another idea nearly fits:** the shortest straight line to a free hex beside an enemy. It loses only Briar in 4-2 of game 3. No other unit in the 982 steps separates the two.
- The moments were found with places a script read and boards an AI read.
- All of them are from older games, and only the first 5 seconds.
- **Which enemy it takes when two are equally many steps away** is open.
