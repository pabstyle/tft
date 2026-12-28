# The big judging session

**On hold** (agrim, December 28, 2026) until pull request 124 is settled.

A plan for testing the unproven rules in [RULES.md](RULES.md), written December 28, 2026, before any of these cases was judged. agrim judges short clips, as with the first targets. The page never shows what the sim or an AI says.

**180 cases in seven blocks.** agrim's first 20 took about 9 minutes, so all of it is roughly 85. Each block stands on its own, so it can stop after any of them.

| | Block | Cases | What it settles |
|---|---|---|---|
| 0 | Numbers copied off the screen | 20 damage totals, 10 from the older games and 10 from games 15 and 16, plus the 19% on Amumu's panel | Whether the copies count. The number is on the screen, but a script or an AI read it and said whose it is |
| 1 | Full ties: two enemies exactly as close | 20 to find a rule, drawn from 104 units on the boards of seven games that start in reach of two enemies the rule calls equal. 20 to test it, drawn afterwards | Which tie rule is right, if any |
| 2 | The closest enemy changes with the first steps | 20, drawn from 139 units that start in reach, for which "before anyone moves" and "after the first steps" name different enemies | `first_target_before_moving` |
| 2b | Openings where targeting rules disagree | 20: all 8 usable ones where the sim and "the nearest Tank in reach" name different enemies, and 12 drawn from 40 where "the closest, whatever the role" does | Which `targeting` rule goes on to new games |
| 3 | Where units stand | 20, drawn from the script's places: 10 at 1s, 10 at 4.5s, only units that moved | Whether the script's places count. It clears no rule by itself |
| 4 | After a kill | 20, drawn from kills after which the attacker has two enemies or more left to choose from | Who comes next |
| 5 | Casts and attacks | 40, drawn from the script's readings: 20 casts, 20 attacks | Whether the script's times count. It clears no rule by itself |
| 6 | Small rules seen once or twice | 20: five each for a target that others step closer than, a walker that arrives, Mana while stunned, and a stun during an ability | `keep_target_reached`, `attack_waits_for_walker`, `mana_while_stunned`, `stun_interrupts_cast` |

## Correct readings don't clear a rule

agrim, December 28, 2026: it isn't as simple as the old rules being fine if the boards were read correctly. A rule may have been fitted to that very fight, may be one of several that fit, or may hide the error of another rule. The four points below are Claude's answer to that, for agrim to confirm or change:

1. **Old fights can throw a rule out or choose between rules, but not prove one.** Every recording so far has been used for tuning. Proof needs games recorded after the rule and its rivals are written down.
2. **Each decision is tested from the recorded situation**, not from where the sim has got to by then. An earlier mistake in the sim can then neither help nor hurt a rule. Where the situation can't be read without the sim, the case is left out.
3. **Tangled rules are tested as a group**, starting from the simplest version of each. A rule comes back only if new cases need it while the others are at their simplest. The groups known so far:
   - when the first swing starts and how long swings take: `first_swing_start`, `attack_windup`, `attack_windup_tank`, `attack_windup_by_champion`, `attack_windup_full_speed`
   - Tank Mana: `tank_mana_pre`, `tank_mana_post`, `tank_mana_rounded`
   - first steps: `path_direction_order`, `move_order`, `first_step_switches`, `reserve_end_hex`. They were tuned on the same first steps

   These lists aren't complete. RULES.md names the rules a measurement was built on, not the ones that were switched on while a rule was tuned, which is nearly all of them.
4. **In this order: first targets, steps, swings, then Mana and casts.** When a rule changes, everything after it that rests on it is tested again.

Nothing in the sim changes before agrim says so.

## Three kinds of draw

They answer different questions, so none stands in for another (Codex's first review of pull request 124).

- **At random:** how often a script or the sim is right (blocks 0, 3 and 5, and the 100 random first targets).
- **Where rules disagree:** which rule is right (blocks 1, 2, 2b, 4 and 6). A hundred openings that every rule explains say nothing about which one to keep. The share right in such a block isn't the sim's accuracy, because these are the hard cases.
- **From recordings nobody has used:** whether it holds in general. Every recording so far has been used to tune something, so this needs new games.

## Fixed before anyone judges

- **Drawing.** A script draws every block with a fixed seed, and the list is saved before the page is made. Nobody swaps a case out. If agrim can't tell, the case is dropped and the next one drawn takes its place.
- **No case a rule came from.** Fights that made a rule can't test it. Block 1 can't avoid fights used before. So once its first 20 are in, the new rule is written down, and the 20 for the test are drawn from the ties left, where that rule and the next best one name different enemies.
- **Block 2b is drawn** (seed 20261229) with `tools/rival_targets.mjs`. The sim and "the nearest Tank" disagree in 10 of 1,075 openings. Two of those are in the second recording, whose video isn't in the shared folder. In four of the 8 left the closer enemy is a Training Dummy, so those are also counted apart: a rule could treat dummies in its own way.
- **Block 1's first 20 and block 2 are drawn** (seed 20261228), from the boards and not from what an AI could read, so hard cases aren't left out. The second recording isn't in it, because its video isn't in the shared folder. Evelynn, Gwen, Nunu and Training Dummies are left out, because they open with a move of their own or don't attack. For block 2 the first steps are the sim's.
- **A copied number or a script's readings** (blocks 0, 3 and 5) count from then on, for the recordings the sample came from and the file as it was then, if at least 19 of 20 are right: the same number, the same hex, or within 0.1s. At 18 or fewer that kind stays out until the script is fixed and passes a new draw.
- **A rule** (blocks 1, 2, 2b, 4 and 6) passes at 90% right or more, and only if it also beats the simplest other rule on the same cases. Passing makes it the rule to test on new games, and it is proven only when it passes there too. At 75% or less it is out. In between it stays unproven and gets more cases.
- **Judged right isn't proven yet.** The cases also have to rule out the other rules, and every question in [RULES.md](RULES.md) needs an answer.
- **The simplest rule** that takes over from one that fails, marked as a guess: a coin flip for ties, whoever is closest at that moment for targets.
- 20 of 20 right still leaves room for up to 14% wrong, and 5 of 5 for up to 45%. So block 6 can throw a rule out, but it can't prove one.

## Not in the session

- **Read off an info panel in game:** Fighter Attack Speed by stage, the Attack Speed cap, crit chance over 100%. One number each.
- **Boards in Tocker's Trials**, where the same fight can be set up twice: when a hex becomes free, keeping off a teammate's spot, a shooter exactly at the edge of its reach.
- **One long fight** for the overtime rules. All of them come from a website.
- **Single champions** come last, because where they go depends on everything above. Findings 0018 (Jax) and 0023 (Gwen) are where to start.
- **The other 80 random first targets** measure how good the sim is, not why. They can be done at any time.
