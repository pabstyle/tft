# The three movement test runs, December 24, 2026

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

Each run's folder has the boards, the set-off times and every unit's path. To compare two runs:
`python3 vod-fights/reader/compare_runs.py RUN1 RUN2`.
