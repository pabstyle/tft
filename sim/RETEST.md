# The big judging session

agrim judged blocks 1 (its first 20), 2 and 2b on December 29, 2026. The other blocks aren't drawn yet.

| Block | Result |
|---|---|
| 1, ties | No rule found. Less Health is right in 15 of 20, but only 45 of 91 with the other judged ties. Fewer stars failed a test of its own (14 of 22, mark 20), and so did a fixed ranking of champions (20 of 34, mark 25). Cost is out too, with 8 misses in 31. Lead, for melee units only: the Tank that joined agrim's team later, 24 of 25, though it failed a test before. The first clear miss ends it. Next: normal games in which it is known when each Tank was bought. Tocker's Trials is out for this, because its enemies differ (agrim) |
| What "level" means | Six more clips. A Tank counts as level up to a fixed gap, between 0.39 and 0.54 hexes, and not up to a percentage: one clip decides that (Nidalee in 3 5-5), and agrim knew what each meaning expected there. A Fighter was picked over an Assassin 2 of 2, both times the same Briar |
| Melee openings | 100 judged units start next to two enemies. A Tank beside someone who isn't was attacked 20 of 20, 18 of them in a test whose mark was all 18. A Fighter beside an Assassin 2 of 2. Between two Tanks nothing decides the 78 cases, so that is the tie question above |
| 2, first steps | The enemy closest before anyone moves in 20 of 20, all of them ranged units |
| 2b, rules that disagree | 19 usable, because Sona has no attack of her own. The sim's rule allows 18, "fewest hexes, then Tanks" 15, "nearest Tank in reach" 11, "closest, whatever the role" 6. The one miss was a Training Dummy. 13 more clips show that it counts as a Tank, and the game's data says so too |

What the targets show without starting from the sim's rules is in [this note](../research/discussion/2026-12-29-what-agrims-targets-show.md). It gives a simpler rule that fits just as well.

agrim called for the overhaul this belongs to (December 28, 2026), and chose to judge the cases personally instead of leaving them to an AI. Who did what is in [RULES.md](RULES.md).

This is Claude's plan for testing the unproven rules, written December 28, 2026, before any of these cases was judged. agrim judges short clips, as with the first targets. The page never shows what the sim or an AI says.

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

## What proof takes

**Proposed, not confirmed by agrim** (December 29, 2026). agrim: "proof needs to be something not taken lightly. it should be close to irrefutable." The coordinator proposed the first five points, and Claude the changes in the second table.

A rule is **proven** when all of this holds. Anything less is unproven, however likely it looks.

1. Riot states exactly this rule for the current engine, or cases agrim judged show it.
2. Those cases come from games recorded after the rule and its rivals were written down.
3. For every other rule we can think of, there are cases where it predicts something else.
4. No exceptions. One clear miss takes the status away until it is explained.
5. Nothing it rests on is unproven or unchecked.

| Point | What Claude would add | Why |
|---|---|---|
| 1 | What the sim adds to Riot's sentence is a rule of its own. Riot's words are read on the page or in the game's files, never through a summary. What agrim remembers is a lead, what agrim judges on a clip is a case | All four rules from the game's own text do a little more than the text says. The game's files also hold a line that speaks against agrim's rule on untargetable units |
| 2 and 3 | At least 59 judged cases without a miss, and in some of them each rival has to lose | None wrong in 59 means, 19 times in 20, that fewer than 1 in 20 are exceptions. 20 without a miss still allows 1 in 7. One case can sink a rival we know, but only many cases guard against the one nobody thought of |
| 4 | An explanation counts only once it has passed on cases of its own | Otherwise every miss can be explained away |
| 4 | Rules about chance get a fixed test, written down before the cases are drawn | A 25% crit chance has no single case that breaks it |
| 5 | agrim also checks the boards of the cases in a proof, as far as the rule depends on them | An AI read all the boards. agrim trusts its starting hexes (December 29, 2026), after 478 units shown at their hexes in the judging clips without one off. Stars and items are still unchecked |

Two costs to know. A rare thing, such as one champion's shield, may never reach 59 cases and then stays unproven. And because of point 5, rules have to be proven from the bottom up: 16 of the 67 stand on `targeting`.

**None of the 67 rules pass today**, down from 8:

| Rule | What it lacks |
|---|---|
| `mana_per_attack` | Riot's text gives 5, 7 and 10. The 0 for Specialists is ours |
| `caster_mana_regen` | Riot's text says "Gain 2 Mana Regen". That this means every second is in the 15.1 notes, from before the engine changed |
| `assassin_reduction` | Riot's text gives the 15%. Letting true damage through in full, and multiplying with other reductions, is ours |
| `extra_precision_crit_damage` | Riot's text gives the 10%. Giving it again for a third and fourth is ours. The 17.1 notes let it stack, but there it was Damage Amp |
| `retarget_after_cc` | Closest to proof. Riot states it for this engine (18.1, read on the page) and the sim adds nothing. But 18.3 says the goal is "complete parity in champion targeting between Sets 17 and 18", and in 17 units did pick again. No note says the rule went back. A few judged clips would settle it |
| `shield_blocks_mana` | agrim's word and five casts off a script's bars. One K'Sante cast stayed blocked 0.8s after his shield |
| `untargetable_blocks_damage` | agrim's word. A line in the game's files says untargetable units aren't affected unless they had already been hit. It may be left over from an older set |
| `durability_stacking` | An AI read the 19%, on one panel. Riot's 19.1 notes say it of one item, "as intended" |

**A script's readings** used to count at 19 of 20. That leaves room for more than 1 in 5 wrong, so the mark is now 59 of 59, and one mistake means fixing the script and drawing again. Even then they only count for the score. A proof uses cases agrim judged one by one.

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
- **A copied number or a script's readings** (blocks 0, 3 and 5) count for the score from then on, for the recordings the sample came from and the file as it was then, if 59 of 59 are right (proposed): the same number, the same hex, or within 0.1s. After one mistake that kind stays out until the script is fixed and passes a new draw. These blocks were planned with 20 each, so they have to grow before the session starts, or they can only show that a script is bad.
- **A rule** (blocks 1, 2, 2b, 4 and 6) passes at 90% right or more, and only if it also beats the simplest other rule on the same cases. Passing makes it the rule to test on new games. It is proven only by the standard above. At 75% or less it is out. In between it stays unproven and gets more cases.
- **Judged right isn't proven yet.** The cases also have to rule out the other rules, and every question in [RULES.md](RULES.md) needs an answer.
- **The simplest rule** that takes over from one that fails, marked as a guess: a coin flip for ties, whoever is closest at that moment for targets.
- 20 of 20 right still leaves room for up to 14% wrong, and 5 of 5 for up to 45%. So block 6 can throw a rule out, but it can't prove one.

## Not in the session

- **Read off an info panel in game:** Fighter Attack Speed by stage, the Attack Speed cap, crit chance over 100%. One number each.
- **Boards in Tocker's Trials**, where the same fight can be set up twice: when a hex becomes free, keeping off a teammate's spot, a shooter exactly at the edge of its reach.
- **One long fight** for the overtime rules. All of them come from a website.
- **Single champions** come last, because where they go depends on everything above. Findings 0018 (Jax) and 0023 (Gwen) are where to start.
- **The other 80 random first targets** measure how good the sim is, not why. They can be done at any time.
