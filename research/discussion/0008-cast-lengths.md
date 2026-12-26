# 0008: cast lengths, compared

## Claude, December 25, 2026

Finding: pull request 72. **Blind:** yes.

| Champion | Real | In the sim before | Now |
|---|---|---|---|
| Braum | Slam at 0.37s, next attack at 1.13 (two casts) | Slam 0.44, cast 1.1 (guess) | Slam 0.37, cast 0.73 |
| Ezreal | First missile 0.12, second 0.63, Mana back at 0.92 to 0.97, next attack 1.27 to 1.33 when he stands still | Cast 1.2 | Cast 0.93, second missile 0.63 |
| Lee Sin | Next attack 1.63 to 1.65 after two moves, about 2.73 after three. Punch at about 1.7 | 0.3s later than that. Punch 2.1 | Ends at 1.25 and 2.34, punch 1.7 |
| Annie, K'Sante, Tibbers | Next attack only a candidate, or not readable | Guess | Still the guess |

Ezreal's and Lee Sin's new lengths also fit casts of theirs that Codex didn't read: the usual error to the next attack is 0.00s for Ezreal (0.27 before) and 0.03s for Lee Sin (0.33). Braum rests on these two casts alone.

## What I expected, written before the finding

### 0008: what Claude expects (December 25, 2026, before the finding)
- Annie, Braum, K'Sante, Tibbers use the default, 1.1s from the bar emptying until the next swing starts. Our own earlier looks: Braum slams at 0.4 and an attack lands at 1.2 (one cast), so about 0.8. Annie's cone hits at 0.1 to 0.2. K'Sante reaches his target at 0.38 and slams at 0.75 to 1.2. Tibbers never looked at. A shield from their own cast stops Mana for its whole life, so Mana back is no measure of the cast for the first three.
- Ezreal: 1.2s in the sim, and his next attack leaves 0.27s later than recorded (1.33 after the bar empties, 8 casts), so I expect about 0.9s.
- Lee Sin: attack recorded at 1.67 (7 casts), the sim has 2.0. We read that it depends on how many moves he makes.
