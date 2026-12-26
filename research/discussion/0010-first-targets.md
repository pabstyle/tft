# 0010: whom units attack first, compared

## Claude, December 26, 2026

Finding: pull request 77. **Blind:** yes. In every case two enemies are level on steps, hexes, straight line and role, so only a tie rule can choose. 31 of the 37 units could be read. Six ties read before make 37 in all.

| Rule | New cases | Read before | Together |
|---|---|---|---|
| Fewer Health points (the sim) | 19 of 31 | 1 of 6 | 20 of 37 |
| Further left on the home player's screen | 16 of 31 | 5 of 6 | 21 of 37 |
| More Health points | 12 of 31 | 5 of 6 | 17 of 37 |
| Costs more gold | 21 of 27 | 4 of 6 | 25 of 33 |

- **No rule we had holds.** All three are close to a coin flip.
- **Gold was found by looking**, among about 25 things that could tell the two enemies apart, so these cases can't confirm it. [0012](0012-first-targets-2.md) tests it on fights that had been held back.
- **Tried and dropped:** place on the board, order in the board file, and a hash of the name. A fixed order of champions fits all 37, but later ties in the same fights go 5 for it and 4 against, with Galio and Swain both ways round.

## What I expected, written before the finding

Six opening ties already read: the sim's rule (fewer Health points) gets 1 of 6. "Further left on the home player's screen" and "more Health" get 5 of 6 each (table in next-opening-ties.md). I expect the sim's rule to be wrong at the start, and don't expect either of the other two more than the other. Nothing changes in the sim until the rule from these fights is tested on the 24 held-back ones.
