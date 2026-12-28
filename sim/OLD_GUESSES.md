# Old guesses still in the targeting and movement code

agrim, December 29, 2026: old rules and bugs shouldn't be "present when we move forward with or try to test things", and "the sim isnt really necessary for testing in this phase. the sim is only really necessary when checking implementation right".

So while the foundational rules are being found, each one is tested only against what agrim judged on the recordings, from the starting hexes. No fight is run. This list is for later, when settled rules are built into the sim: everything here would otherwise carry over unseen. Nothing has been removed, because agrim decides that.

"In no table" means it is only in the code, not in [RULES.md](RULES.md). Claude found these by reading the code, so the list may miss some.

## Failed a test, still in the sim

| What the sim does | Why it fails |
|---|---|
| A full tie goes to the enemy with less Health | 45 of the 91 full ties agrim judged, as good as a coin. In no table as a rule, only as a note. agrim has chosen "higher cost goes first" for the general interface, and it isn't built |

## Goes against something, not settled

| What the sim does | What speaks against it |
|---|---|
| Of equally short ways, a unit takes the one further left (`path_direction_order`) | A quarter of the steps in normal games don't fit it (239 of 316 do), and nobody knows why. Read by a script |
| A target one step out of reach is dropped if nobody else is in reach | Riot's 17.1 notes say the unit follows it for a hex. They are from before the engine changed |
| The row nearer the middle gets a contested hex (`move_order`) | One exception, Qiyana before Kennen in 2-3 of the first Tocker's run. The order within a row comes only from Tocker's Trials, which agrim distrusts |
| A unit goes for another enemy that is now closer than planned (`first_step_switches`) | 2 of its 14 cases are wrong |
| A unit whose hex was taken waits a tick and plans again (`first_step_waits_for_shorter_way`) | Only from Tocker's Trials |

## Targeting, one case or none

| What the sim does | What it rests on |
|---|---|
| With nobody in reach, fewest steps to a place to attack from, walking round other units, then distance | Nothing agrim judged fits it better than other orders. 11 judged walkers are too few to choose. On hold until agrim wants to discuss it |
| With nobody in reach, a level Tank still goes first | No case of its own. Taric in 3-1 of game 15 took someone else than the sim says |
| A second look at the enemies beside the first pick. In no table | A simpler rule fits the same 169 openings |
| Assassins go last | Every case is the same Briar of one player. Without this step the rule misses 2 of the 169 |
| A tie goes to the previous target. In no table | One case, Illaoi on Annie |
| Distance runs between the hexes units hold, not where they stand. In no table | One case, Karthus in 2-5 |
| Lines within 0.05 hexes count as equal (`targeting_distance_tolerance`) | tftips.app, never tested |
| Reach is 1.18 times the range (`range_multiplier`) | A script. The openings also hold with 1 and 1.25. With 1.1 one of 164 doesn't: Zeri in 6-5 of game 3 took a Tank 4.58 away over a Fighter at 4.36 |
| A unit picks again after every hex. In no table | Nothing |
| It keeps a target it has reached (`keep_target_reached`), and lets it step 0.25 hexes away (`target_leash`) | One case read by an AI. The 0.25 has no source |
| After a kill, on to the closest enemy | An AI's reading, 22 of 24 |
| No new target after a cast | Counted on the sim's own hits, so other errors in the sim are in it |
| No new target after a stun (`retarget_after_cc`) | Riot's 18.1 notes. Nobody has looked at it in a recording |
| When a taunt ends, the unit stays on the taunter | Nothing. Every case fits all the options |

## Movement, one case or none

| What the sim does | What it rests on |
|---|---|
| Nobody can be reached: walks towards the nearest enemy as if other units weren't there. In no table | Nothing |
| A unit whose hex was taken plans on the board from before others switched. In no table | Nothing of its own, added so that several fights come right |
| A hex is free as soon as its unit starts to leave (`leave_hex_when_moving`) | Never tested alone |
| A teammate's end hex isn't kept free (`reserve_end_hex`) | No case. The score was slightly better |
| A unit waits for a walking target to arrive (`attack_waits_for_walker`). For a melee unit that means within 1 hex, for a ranged one within its reach, which is in no table | One case read by an AI, and nothing for the difference |
| A stun stops a step halfway, and it goes on afterwards. In no table | Nothing |
| Jax with a full bar stays put instead of walking. In no table | agrim's rule for the jump. That he waits is ours |
| Evelynn vanishes at 0.1s and holds her new hex at once (`opening_teleport_at`, `opening_teleport_holds_hex`) | An AI's reading, 4 and 2 cases |
| Walking speeds, 500 and 680 (`move_speed`, `move_speed_bonus_fighter_assassin`) | A script nobody has checked. It measured about 510 and 690 |

## Outside the sim's code

- Pentakill's ghouls and the Iron Maiden have the role "Summon", which we made up. The game's data says Tank. The same mistake for the Training Dummy caused 6 wrong openings until agrim had it corrected.
- `tools/rival_targets.mjs` used to run the fight to collect the openings. Four units that had nobody in reach at the start were counted once an enemy had walked up. None of them was judged. It runs no fight any more.
