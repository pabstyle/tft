# What every rule rests on

Written by `node tools/rules_table.mjs` from [rules/evidence.json](rules/evidence.json). Change it there. Nothing here changes what the sim does.

**8 of 67 general rules are proven.** Unproven doesn't mean wrong, and a correct board or a correct reading doesn't clear a rule: nearly every rule was tuned on these same fights with the others switched on, so one can hide the error of another. How the rest get tested is in [RETEST.md](RETEST.md).

agrim's standard (December 28, 2026, sharpened the same day after two reviews by Codex) asks separate questions, and a good answer to one says nothing about the next:

| Question | Yes for |
|---|---|
| Can the reading be trusted? agrim judged it, Riot wrote it, the number is on the screen, or agrim checked a random sample of the script's readings | 13 |
| Was it tested on games recorded after it was written down? Or does agrim, Riot or the screen state the rule itself | 11 |
| Do they rule out every simpler rule we know of? | 18 |
| Is the measurement fine enough for the difference it has to show? Asked of 14 rules that rest on a measured size | 5 |
| Are the sim's own rules that were used to get there proven too? Asked of 24 | 4 |

A proven rule also has a check in [tools/evidence.mjs](tools/evidence.mjs) that runs the sim's code on its cases, and a fingerprint of the cases and of that code. When either changes, the rule drops to "Lapsed" by itself, and the tests fail until someone has read both again.

Every case also stands on the board it was read from: who stood where, with which stars and items. Those boards were read by AIs, and agrim corrected the names nobody was sure of.

## What Riot states about targeting and movement

The foundation (agrim, December 28, 2026: "we have the basic few rules that are basically confirmed by riot as a foundation to build on"). Riot's part holds until a later note or a recording contradicts it. What the sim adds stays unproven, so a rule isn't proven because Riot states a part of it. The game moved to a new engine in 18.1, so notes from before that are the first to doubt.

| Patch | What Riot says | Does the sim do it? | What we added, unproven | Rule |
|---|---|---|---|---|
| [18.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-18-1/) | "Units will no longer retarget after returning from Crowd Control." | yes | Nothing | `retarget_after_cc` (proven) |
| [15.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-15-1-notes-2025), old engine | Of two units equally far away: "Tanks > Fighters/Makersman/Caster/Specialists > Assassins". This set's role text still says that Tanks are more likely to be targeted | yes | How distance is measured (steps, then hexes, then a straight line, within 0.05), that a Tank as many hexes away goes before a straighter line, and what breaks a full tie | `targeting` |
| [15.4](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-15-4-notes), old engine | "we've updated ranged champions to target before Melee champions move" | yes | That melee units pick before anyone moves too | `first_target_before_moving` |
| [17.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-17-1/), old engine | "When a champion's current target leaves their Attack Range, they will search for another target within range before moving up to 1-hex to follow the initial target." | only the first half | That a target may step 0.25 hexes out of reach first. Riot doesn't mention it | `target_leash` |
| [16.2](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-16-2/), old engine | "Fighters gain increased Move Speed", in a note on Singed | yes | How much (180), and that Assassins get it too | `move_speed_bonus_fighter_assassin` |

## Proven: 8

Every question below is answered, and the sim's code passes a check on the rule's own cases.

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| `retarget_after_cc` (false) | A unit doesn't pick a new target after a stun | Patch 18.1 notes, the first on the new engine. No note up to 19.2 changes it | Riot | stated: not needed. Nobody has looked at it in a recording | yes: Riot states the rule itself |  |  | judge clips of stunned units |
| `untargetable_blocks_damage` (false) | Untargetable units still take damage | agrim said so | agrim | stated: not needed | yes: agrim stated the rule itself |  |  |  |
| `mana_per_attack` | 5, 7 or 10 Mana per attack by role | Riot's role text | Riot | stated: not needed | yes: Riot's text gives the numbers |  |  |  |
| `caster_mana_regen` (2) | Casters gain 2 Mana a second | Riot's role text | Riot | stated: not needed | yes: Riot's text gives the number |  |  |  |
| `shield_blocks_mana` (true) | No Mana while a unit's own shield is up | agrim confirmed it. Five casts show it on the bars | agrim | stated: not needed | yes: agrim confirmed the rule itself. One K'Sante cast stayed blocked 0.8s longer, which is about when it ends |  |  |  |
| `durability_stacking` (multiply) | Damage reductions multiply | Amumu's info panel shows 19% with two items of 10% | number on screen | stated: not needed | yes: Adding gives 20%, and the panel says 19% | yes: ±0.5%, has to show 1% |  |  |
| `assassin_reduction` (0.15) | Assassins take 15% less damage | Riot's role text | Riot | stated: not needed | yes: Riot's text gives the number |  |  |  |
| `extra_precision_crit_damage` (0.1) | A second Precision gives 10% crit damage | Riot's keyword text | Riot | stated: not needed | yes: Riot's text gives the number |  |  |  |

## The reading can be trusted, the rule isn't settled: 5

agrim, Riot or the screen stands behind the cases, but they leave another rule open or came from an older set.

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| `hex_size` (214.5) | A hex is 214.5 units wide | Riot's data gives Kayn's ability as 2 hexes and as 429 units | Riot | stated: not needed | **no**: One ability. Its length needn't be exactly the two hexes in its text |  |  | a second ability with a length in both hexes and units |
| `targeting` (steps_then_distance_then_role) | Closest enemy by steps, then by straight line. A Tank next to the closest counts first | agrim's 26 judged targets. The sim is right on 22, walkers included. **What breaks a full tie is a rule of its own, and it fails (see the end)** | agrim | only in used recordings: yes: units drawn at random from games recorded after the rule | **no**: In all 15 judged openings with an enemy in reach the target is a Tank, five had nobody else to choose, and "the nearest Tank in reach" fits all 15 as well. Riot's 15.1 notes speak against that one: a Tank goes first when the distance is equal. "Ignore roles" fits 14. In the walking cases other rules decide too |  |  | judge clips where the rules name different enemies (the third part of the session) |
| `ability_crit_roll` (per_hit) | Each hit of an ability rolls its own crit | Damage numbers of Syndra's casts in 3-6 of the third recording: first hit and bounce differ | number on screen | no: the fights it came from | **no**: One champion in one fight. Her bounce may be a case of its own |  |  | damage numbers of other champions' abilities |
| `panel_counts_overkill` (true) | The damage panel counts damage past zero Health | 3,129 damage on 2,950 Health (2-3 of the first recording) | number on screen | no: the fights it came from | **no**: Healing or shields nobody saw would raise the total too |  |  | a kill with one big hit and the panel open |
| `three_star_5_cost_bonus` | 3-star five-costs get 20 Mana regeneration and can't be stopped | Patch 15.1 notes, an older set | Riot | stated: never | **no**: Notes of an earlier set, not looked at since |  |  | rare. Leave it |

## Measured by a script: 25

Nobody has checked a random sample of the script's readings yet. A script measures pixels, but it can follow the wrong unit.

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| `move_speed` (500) | Units walk at 500 | tftips.app, and 450 Tanks measured at 510 from their bars | script | only in used recordings: six recordings, not used to choose it | **no**: The speed depends on how wide a hex is, which is itself inferred |  | `hex_size` | new games, timed over a known number of hexes. Needs the width of a hex first |
| `move_speed_bonus_fighter_assassin` (180) | Fighters and Assassins walk 180 faster | 132 of them measured at about 690 from their bars | script | no: the fights it came from | yes: Measured against the Tanks in the same fights, so only the ratio counts | yes: ±30 units, has to show 180 units | `move_speed`, `hex_size` | new games: Fighters against Tanks in the same fight |
| `range_multiplier` (1.18) | Reach is 1.18 times the range | Where units stop and walk in 30 fights | script | only in used recordings: part of the blind 90% places at 1s in the seventh recording | **no**: For a range of 4, any value between 1.15 and 1.25 gives the same hexes |  | `first_target_before_moving` | a Tocker's board: a shooter exactly 4.58 and 5.0 hexes away |
| `move_order` (middle_first) | A contested hex goes to the row nearer the middle, then to the unit further right on its own screen | 25 of 25 between rows, 13 of 13 within a row in Tocker's runs (some are exact repeats). One exception | script | only in used recordings: Tocker's runs made for it, with the champions swapped | yes: Swapping the champions swapped nothing else |  |  | judge clips of contested hexes |
| `reserve_end_hex` (false) | A unit doesn't leave the spot a teammate is walking to free | No case of its own. The score was slightly better without it (14 places) | script | no: the fights it came from | **no**: 14 places, which other rules can move as well |  | `path_direction_order`, `move_order` | a Tocker's board, or drop to the simplest version |
| `path_direction_order` | Of equally short ways, the one further left on the home player's screen | 239 of 316 steps in normal games, 143 of 166 of agrim's units in Tocker's runs. A seventh to a quarter unexplained | script | only in used recordings: that it turns around for the visitor: blind, 59 of 69 fights. The order itself: 4 of 5 steps in unread fights | **no**: A seventh to a quarter of the steps don't follow it |  | `targeting` | judge clips of equal ways |
| `first_step_switches` (true) | A unit goes for another enemy if that one is now closer than planned | One case agrim pointed out (Zac, 3-6 of the third recording), then 11 more first steps right and 2 wrong | script | no: the fights it came from | **no**: A rule that waits a tick and looks again would fit too |  | `targeting`, `move_order` | judge clips |
| `first_step_waits_for_shorter_way` (true) | A unit whose first step was taken waits one tick and plans again | 8 of 8 units in Tocker's runs 4 to 7 | script | yes, on new games: predicted before those runs were played | yes: Written down before the runs were played, and none of the 8 stepped aside |  |  | agrim checks a sample of the script's places. The runs were predicted beforehand, so that is all that is missing |
| `first_swing_start` (0.06) | The first swing starts 0.06s into the fight | First attacks of 16 champions, from their bars | script | no: the fights it came from | **no**: First attacks only show the start and the swing added together, so a later start with shorter swings fits as well | **no**: ±0.033s, has to show 0.03s | `attack_windup_by_champion` | as a group with the swings, on new games: film when a swing starts and when it lands, instead of only their sum |
| `attack_windup` (0.33) | A swing takes 0.33s for a champion without a reading | Six champions read 0.33 to 0.36 | script | no: the fights it came from | **no**: The same sum of start and swing | **no**: ±0.033s, has to show 0.03s | `first_swing_start` | with first_swing_start, on new games |
| `attack_windup_tank` (0.4) | A swing takes 0.4s for a Tank without a reading | Seven Tanks: two read by Codex, five off the damage panel | script | no: the fights it came from | **no**: The same sum, and the panel runs about 0.03s late | **no**: ±0.033s, has to show 0.03s | `first_swing_start` | with first_swing_start, on new games |
| `attack_windup_full_speed` (1.2) | A swing gets shorter only above 1.2 Attack Speed | 208 first attacks, error 0.031s against 0.044s for the old rule | script | only in used recordings: yes, each champion on recordings left out | **no**: "It never shrinks" is only 0.006s worse, less than one frame | **no**: ±0.033s, has to show 0.006s | `first_swing_start`, `attack_windup_by_champion` | with first_swing_start, on new games: one champion at two Attack Speeds far apart |
| `attack_windup_by_champion` | Each champion's own swing | 3 to 19 first attacks each. Amumu and Wukong rest on Codex alone | script | no: partly: 16 champions agree with their attacks after a cast | **no**: The recording's first attack minus the sim's, so any error in when the sim starts goes into the swing | **no**: ±0.033s, has to show 0.03s | `first_swing_start`, `attack_windup_full_speed`, `first_target_before_moving`, `mana_per_attack` (proven) | with first_swing_start, on new games |
| `tank_mana_pre` (0.01) | A Tank gains 1% of a hit before Armor as Mana | The wiki, and single hits on three Tanks from their bars | script | no: the sizes hold on average for 52 Tanks, fights used before | **no**: Both parts are fitted to the same hits, and the hit before Armor is the sim's |  | `tank_mana_post`, `tank_mana_rounded` | as a group with the other two Tank Mana rules, on new games: single hits of known size on Tanks with much and with little Armor |
| `tank_mana_post` (0.03) | and 3% of what is left after Armor | The same | script | no: the same | **no**: The same |  | `tank_mana_pre`, `tank_mana_rounded` | with tank_mana_pre, on new games |
| `tank_mana_rounded` (true) | That Mana is rounded to whole numbers | Single hits on Illaoi, Lillia and Renekton, first recording | script | no: the fights it came from | **no**: A bar can't tell a whole number from one a fifth of a Mana away | **not known** | `tank_mana_pre`, `tank_mana_post` | shelved by agrim |
| `mana_lock` (0) | No Mana until a cast is over | 16 casts of three champions, from their bars | script | no: the fights it came from | yes: The bar stays empty until the cast is over |  |  | new games: casts of champions not used so far |
| `mana_overflow` (true) | Mana over the cost is kept for the next cast | The wiki, and Evelynn's and Syndra's bars after 10 casts | script | no: the fights it came from | yes: A bar that isn't empty right after a cast |  |  | new games: casts of champions not used so far |
| `cast_after_attack` (0.26) | A cast comes 0.26s after the attack that fills the bar | 9 casts of five champions, from their bars | script | no: the fights it came from | **no**: 0.26s and 0.23s are one frame apart, so one value for both fits as well | **no**: ±0.033s, has to show 0.03s | `mana_per_attack` (proven) | new games, read at 60 frames a second, together with cast_after_full |
| `cast_after_full` (0.23) | or 0.23s after the bar fills by itself | 8 casts of Syndra, from her bar | script | no: the fights it came from | **no**: The same | **no**: ±0.033s, has to show 0.03s | `caster_mana_regen` (proven) | new games, together with cast_after_attack |
| `cast_resets_attack` (true) | The next attack doesn't wait out the old gap after a cast | 14 casts of three champions | script | no: the fights it came from | yes: The next attack comes sooner than the gap allows | yes: ±0.033s, has to show 0.1s |  | new games: attacks right after a cast |
| `full_mana_stops_attack` (true) | A full bar stops the next attack from leaving | Two casts of Syndra (3-1 of the first recording) | script | no: the fights it came from | **no**: Two casts, and when the attack was due comes from the sim |  | `attack_windup_by_champion` | judge clips |
| `mana_grants_ignore_lock` (true) | Mana from Beach Pop comes in during a cast | 7 casts of Syndra | script | no: the fights it came from | **no**: Worked out from when the next cast came, not seen |  | `mana_lock`, `caster_mana_regen` (proven) | new games: watch the bar at the moment Beach Pop pays during a cast |
| `trait_clock_start` (0.1) | Traits that pay every few seconds count from 0.1s | Six payouts of Beach Pop in two fights | script | no: the fights it came from | yes: Timed directly | yes: ±0.033s, has to show 0.1s |  | new games: the first payouts |
| `fighter_attack_speed_by_stage` | Fighters gain 5, 10, 20, 30, 30% Attack Speed in stages 2 to 6 | 53 Fighters, from their bars. Riot says 5 to 30%. Stages 1 and 7 aren't measured | script | no: the fights it came from | **no**: What is left over once the sim's other Attack Speed is taken off, so a missing item or trait bonus looks the same |  | `mana_per_attack` (proven) | agrim reads Attack Speed off a Fighter's info panel in each stage |

## Seen only by an AI: 11

Nothing but an AI looking at the picture supports it.

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| `first_target_before_moving` (true) | The first target is picked before anyone moves | 2-5 of the first recording, and 23 of 28 disputed openings read by Codex (0020) | AI | only in used recordings: yes, on fights it didn't come from, but only by AI | **no**: Where units stand after the first steps came from the sim |  | `targeting`, `path_direction_order` | judge clips: openings where the enemy that was closest changes with the first steps |
| `keep_target_reached` (true) | A unit that has reached its target keeps it when others come closer | One: Swain stays on Katarina with Lillia beside him (3-1 of the first recording) | AI | no: never | **no**: One case |  | `targeting` | judge clips: an enemy steps up closer than the target |
| `attack_waits_for_walker` (true) | A unit waits until a walking target has arrived before it swings | One: Katarina waits for Nasus (2-2 of the first recording) | AI | no: never | **no**: One case. Her swing may have started late for another reason |  |  | judge clips |
| `opening_teleport_at` (0.1) | Evelynn vanishes 0.1s into the fight | 4 openings, on frames | AI | no: the fights it came from | yes: Timed directly | yes: ±0.033s, has to show 0.1s |  | judge clips of Evelynn's openings |
| `opening_teleport_holds_hex` (true) | Evelynn has the hex behind her target before anyone can walk there | 2 landings (2-3 and 2-9 of the K/DA Tocker's run) | AI | no: the fights it came from | **no**: Two landings. Nobody else may have wanted the hex |  | `path_direction_order` | judge clips of Evelynn's openings |
| `projectile_speed` (10) | Shots fly 10 hexes a second for a champion without a reading | The middle of 21 champions read by Codex (0007) | AI | no: the fights it came from | **no**: A middle value, not anyone's own speed |  |  | judge clips: launch and hit |
| `projectile_speed_by_champion` | Each champion's own shot | 1 to 3 shots each in one fight, read by Codex (0007) | AI | only in used recordings: damage panels of other fights roughly agree | **no**: 1 to 3 shots each |  | `mana_per_attack` (proven) | judge clips: launch and hit |
| `ball_half_width` (0.6) | A flying ability touches an enemy within 0.6 hexes of its line | Two throws of Zoe's ball, a hit at 0.55 and a miss at 0.71 | AI | no: the fights it came from | **no**: Anything from 0.55 to 0.71 fits | **not known** |  | judge clips of flying abilities |
| `tank_mana_from_damage_over_time` (false) | Burns give a Tank no Mana | 9 burn ticks on two Tanks, read by Codex (0009) | AI | no: the fights it came from | **no**: The ticks may be too small to show after rounding |  | `tank_mana_pre`, `tank_mana_post`, `tank_mana_rounded` | shelved by agrim |
| `mana_while_stunned` (true) | A stunned unit keeps gaining Mana | Three units. The Mana is measured, the stun was seen by an AI. tftips.app says the opposite | AI | no: the fights it came from | yes: A rising bar during a stun rules out the opposite |  |  | judge clips: three clips are enough to start |
| `stun_interrupts_cast` (false) | A stun doesn't stop an ability that has started | 10 stunned casts, seen on frames by Claude and Codex | AI | no: the fights it came from | yes: All of them carried on |  |  | judge clips: the 10 casts |

## Copied from a website: 13

Nobody has looked for it in a recording.

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| `targeting_distance_tolerance` (0.05) | Straight lines within 0.05 hexes count as equal | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | ties in the judged targets that differ only by this |
| `tank_mana_cap` (42.5) | At most 42.5 Mana from one hit | The wiki. tftips.app says something else | website | no cases: never | **no**: Two websites disagree |  |  |  |
| `attack_speed_cap` (5) | Attack Speed stops at 5 | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | an info panel in game |
| `crit_overflow` (0.5) | Crit chance over 100% turns into half as much crit damage | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | an info panel in game |
| `flat_health_3_star` | 3-star four-costs get 1,000 Health, five-costs 5,000 | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  |  |
| `overtime_start` (30) | Overtime starts at 30s | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_length` (15) | and lasts 15s | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_growth` (1.1) | Damage grows 10% a second in overtime | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_heal_step` (0.1) | Healing, shields and stuns lose 10% a second in overtime | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_heal_floor` (0.3) | down to 30% | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_cc_immune` (8) | Units can't be stunned from 8s into overtime | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_move_speed` (700) | Units walk at 700 instead of 500 in overtime | tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_first_step` (0) | The first 10% comes at the start of overtime | The chart on tftips.app | website | no cases: never | **no**: Nothing looked at |  |  | one long fight |

## Guessed: 5

No reading at all.

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| `tick_rate` (30) | The game runs in 30 steps a second | None | nothing | no cases: never | **no**: Nothing looked at |  |  |  |
| `leave_hex_when_moving` (true) | A hex is free as soon as its unit starts to leave | Never tested alone. The 8 units above took a hex a teammate had just left, which fits | nothing | no cases: never | **no**: Never looked at alone |  |  | a Tocker's board |
| `target_leash` (0.25) | A target may step 0.25 hexes out of reach before it is dropped | tftips.app says it happens, without a number | nothing | no cases: never | **no**: Nothing looked at |  |  | judge clips: targets that step away |
| `attacks_in_flight_hit_untargetable` (true) | An attack in the air still hits a unit that becomes untargetable | None | nothing | no cases: never | **no**: Nothing looked at |  |  | judge clips |
| `cast_time` (1.1) | A cast takes 1.1s for a champion without a reading | The middle of the champions that were read | nothing | no cases: never | **no**: A middle value |  |  | judge clips of those champions |

## Rules outside set19.json: 18

Who breaks ties, what happens after a kill, and where single champions go. None counts as proven: they have no check of their own yet. The ability numbers themselves come from the game's data. What is still guessed for each champion is in [ABILITIES.md](ABILITIES.md).

| Rule | What the sim does | Cases | Read by | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|
| Full tie | Two enemies equal in everything: the one with less Health | 42 of 67 openings read by Codex (0010, 0012). **Right in 1 of the 5 full ties agrim has judged (Vi E17). Wrong for Lulu A36, Taric A35, Twisted Fate E42 and Lucian E47** | AI | only in used recordings: barely better than a coin | **no**: Right in 1 of 5 |  |  | judge clips of ties |
| After a kill | On to the closest enemy | About 22 of 24 walks read by Codex (0022) | AI | no: the fights it came from | **no**: Closest by steps or by line isn't told apart |  |  | judge clips |
| Target leaps away | A melee unit walks after it at once | 7 of 7 (0011) | AI | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| When a taunt ends | The unit stays on the taunter | Every readable case fits all three options | nothing | no cases: never | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Who a taunt reaches | Olaf's and K'Sante's rings | 15 taunts | AI | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| No new target after a cast | Units keep their target | 232 hits come right with a new target and 394 go wrong | number on screen | no: the fights it came from | **no**: Counted on hits matched to the sim's, so other errors in the sim are in it |  |  |  |
| Cast lengths by champion | When Mana comes back and the next attack leaves | 556 casts, 13 champions corrected | script | only in used recordings: yes, on recordings left out | **no**: The step that counts as an attack is worked out from the sim's Mana |  |  | new games. A check of the script's casts comes first |
| Kayn | Goes where his cast hits the most enemies | agrim's rule. 36 of 38 casts fit, read by Codex | agrim | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  |  |
| Lucian | Dashes away from all enemies together | agrim's rule. 43 of 48 casts fit, read by Codex | agrim | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  |  |
| Rakan | Lands in the largest clump | agrim's rule. 6 of 6 landings fit, read by Codex | agrim | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  |  |
| Jax | Jumps when full and out of reach | agrim's rule. How far and where he lands are guesses | agrim | no cases: never | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips, starting from finding 0018 |
| Briar | Flies over the farthest enemy within 3 hexes | 13 of 20 landings, 19 of 20 targets (0019) | AI | no: the mark was set first, and barely met | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Nidalee | Where she pounces | 10 of 15 (0022) | AI | only in used recordings: yes, on rounds left out | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Aurora, Zac, Rell | Where they land | 3, 3 and 2 casts at most (0022) | AI | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Gwen | Dashes to her first target at once | 9 of 13 landings | AI | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips, starting from finding 0023 |
| Locke | Lands behind the farthest enemy | 12 of 14 landings | AI | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Pentakill's ghouls | Hit like a 1-star at every step | Their row in the damage panel, 11 fights | number on screen | no: the fights it came from | **no**: Totals, and the row may hold more than their attacks |  |  |  |
| Bard's wave, Rakan's feathers, Ionic Spark's fans, Seraphine's notes, Nunu's ball | Whom they hit | Only damage totals, which many things can produce | nothing | no cases: never | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
