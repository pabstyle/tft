# The seven movement test runs, December 24, 2026

## Runs 1 to 3

agrim played the same boards against the same fixed enemies three times, to see how units choose between equal paths.
These are the readings, written before anyone reading them looked at the predictions in [PLAN.md](../PLAN.md).

| Run | Rounds | Boards | |
|---|---|---|---|
| [1](run1/README.md) | 1-5, 1-6, 1-7 | A, B, B | |
| [2](run2/README.md) | 1-5, 1-6, 1-7 | the same | Every unit walked the same hexes at the same times as in run 1 |
| [3](run3/README.md) | 1-4, 1-5, 1-6, 1-7 | the same in 1-5, two pairs swapped in 1-6 and 1-7, a new board in 1-4 | Each swapped unit took over its partner's route |

- **Openings repeat.** 1-5 went the same way three times, 1-6 and 1-7 twice, each with a different augment.
- **The place decides, not the champion.** The right-hand unit of two in the same row got the hex between them, in all three
  pairs, whoever stood there. On agrim's side only, and pairs in different rows weren't tested.
- **The unit that loses the hex sets off one 1/30s step late** in 1-6 and 1-7. In 1-4 that isn't clear.

## Runs 4 to 7

Boards that put teammates in each other's way, read before anyone reading them looked at the predictions in [plan2/PLAN.md](../plan2/PLAN.md).

| Run | Rounds | Set off late on agrim's side |
|---|---|---|
| [4](run4/README.md) | 1-4 to 1-7 | One unit in 1-4 and one in 1-5 |
| [5](run5/README.md) | 1-5 to 1-7 (recorded too late for 1-4) | One unit in 1-6 |
| [6](run6/README.md) | 1-4 to 1-7 | Five units with no free hex in front, and three others |
| [7](run7/README.md) | 1-4 to 1-7 | Three units with no free hex in front, and one other |

- **A unit with teammates in every hex in front of it waits for one to set off.** All eight in runs 6 and 7 waited one or two steps of 1/30s, then
  took a hex a teammate had just left. None stepped aside at once.
- **A unit with one free front hex usually takes it at once** (7 of the 8 noted in runs 6 and 7). The other, Taric in 1-5 of run 7, waited one step for the taken one instead.

Each run's folder has the boards, the set-off times and every unit's path. To compare two runs:
`python3 vod-fights/reader/compare_runs.py RUN1 RUN2`.
