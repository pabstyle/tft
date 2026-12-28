# What every rule rests on

Written by `node tools/rules_table.mjs` from [rules/evidence.json](rules/evidence.json). Change it there. Nothing here changes what the sim does.

agrim's standard (December 28, 2026): only what agrim judged, what Riot says and what the screen prints counts. A rule without such a case is unproven, however well it scores. **13 of 67 general rules are proven and 54 are not.** Unproven doesn't mean wrong. How they get tested is in [RETEST.md](RETEST.md).

| | Rules |
|---|---|
| Proven | 13 |
| Measured by a script | 25 |
| Seen only by an AI | 11 |
| Copied from a website | 13 |
| Guessed | 5 |

Every case also stands on the board it was read from: who stood where, with which stars and items. Those boards were read by AIs, and agrim corrected the names nobody was sure of.

## Proven: 13

agrim said or judged it, Riot wrote it, or a number on the screen shows it.

| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |
|---|---|---|---|---|---|
| `hex_size` (214.5) | A hex is 214.5 units wide | Riot | Riot's data gives Kayn's ability as 2 hexes and as 429 units | not needed |  |
| `targeting` (steps_then_distance_then_role) | Closest enemy by steps, then by straight line. A Tank next to the closest counts first | agrim | agrim's 26 judged targets. All 15 units that start in reach took the closest, or a Tank next to it. 22 of the 26 come out right in the sim, walkers included. **What breaks a full tie is a rule of its own, and it fails (see the end)** | yes: units drawn at random from games recorded after the rule | the other 80 random units |
| `retarget_after_cc` (false) | A unit doesn't pick a new target after a stun | Riot | Patch 18.1 notes | never looked at in a recording |  |
| `untargetable_blocks_damage` (false) | Untargetable units still take damage | agrim | agrim said so | not needed |  |
| `mana_per_attack` | 5, 7 or 10 Mana per attack by role | Riot | Riot's role text | not needed |  |
| `caster_mana_regen` (2) | Casters gain 2 Mana a second | Riot | Riot's role text | not needed |  |
| `shield_blocks_mana` (true) | No Mana while a unit's own shield is up | agrim | agrim confirmed it. Five casts show it on the bars | not needed |  |
| `ability_crit_roll` (per_hit) | Each hit of an ability rolls its own crit | number on screen | Damage numbers of Syndra's casts in 3-6 of the third recording: first hit and bounce differ. **One champion in one fight** | the fights it came from |  |
| `panel_counts_overkill` (true) | The damage panel counts damage past zero Health | number on screen | 3,129 damage on 2,950 Health (2-3 of the first recording). **One fight, and a little unseen healing isn't ruled out** | the fights it came from |  |
| `durability_stacking` (multiply) | Damage reductions multiply | number on screen | Amumu's info panel shows 19% with two items of 10%. **One case, but the number can't mean anything else** | not needed |  |
| `assassin_reduction` (0.15) | Assassins take 15% less damage | Riot | Riot's role text | not needed |  |
| `extra_precision_crit_damage` (0.1) | A second Precision gives 10% crit damage | Riot | Riot's keyword text | not needed |  |
| `three_star_5_cost_bonus` | 3-star five-costs get 20 Mana regeneration and can't be stopped | Riot | Patch 15.1 notes, an older set | never |  |

## Measured by a script: 25

Unproven until agrim has checked a random sample of the script's readings. A script measures pixels, but it can follow the wrong unit.

| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |
|---|---|---|---|---|---|
| `move_speed` (500) | Units walk at 500 | script | tftips.app, and 450 Tanks measured at 510 from their bars | six recordings, not used to choose it | agrim checks a sample of the script's places |
| `move_speed_bonus_fighter_assassin` (180) | Fighters and Assassins walk 180 faster | script | 132 of them measured at about 690 from their bars | the fights it came from | agrim checks a sample of the script's places |
| `range_multiplier` (1.18) | Reach is 1.18 times the range | script | Where units stop and walk in 30 fights | part of the blind 90% places at 1s in the seventh recording | a Tocker's board: a shooter exactly 4.58 and 5.0 hexes away |
| `move_order` (middle_first) | A contested hex goes to the row nearer the middle, then to the unit further right on its own screen | script | 25 of 25 between rows, 13 of 13 within a row in Tocker's runs (some are exact repeats). One exception | Tocker's runs made for it, with the champions swapped | judge clips of contested hexes |
| `reserve_end_hex` (false) | A unit doesn't leave the spot a teammate is walking to free | script | No case of its own. The score was slightly better without it (14 places) | the fights it came from | a Tocker's board, or drop to the simplest version |
| `path_direction_order` | Of equally short ways, the one further left on the home player's screen | script | 239 of 316 steps in normal games, 143 of 166 of agrim's units in Tocker's runs. A seventh to a quarter unexplained | that it turns around for the visitor: blind, 59 of 69 fights. The order itself: 4 of 5 steps in unread fights | judge clips of equal ways |
| `first_step_switches` (true) | A unit goes for another enemy if that one is now closer than planned | script | One case agrim pointed out (Zac, 3-6 of the third recording), then 11 more first steps right and 2 wrong | the fights it came from | judge clips |
| `first_step_waits_for_shorter_way` (true) | A unit whose first step was taken waits one tick and plans again | script | 8 of 8 units in Tocker's runs 4 to 7 | predicted before those runs were played | agrim checks a sample of the script's places |
| `first_swing_start` (0.06) | The first swing starts 0.06s into the fight | script | First attacks of 16 champions, from their bars | the fights it came from | agrim checks a sample of the script's attacks |
| `attack_windup` (0.33) | A swing takes 0.33s for a champion without a reading | script | Six champions read 0.33 to 0.36 | the fights it came from | agrim checks a sample of the script's attacks |
| `attack_windup_tank` (0.4) | A swing takes 0.4s for a Tank without a reading | script | Seven Tanks: two read by Codex, five off the damage panel | the fights it came from | agrim checks a sample of the script's attacks |
| `attack_windup_full_speed` (1.2) | A swing gets shorter only above 1.2 Attack Speed | script | 208 first attacks, error 0.031s against 0.044s for the old rule | yes, each champion on recordings left out | agrim checks a sample of the script's attacks |
| `attack_windup_by_champion` | Each champion's own swing | script | 3 to 19 first attacks each. Amumu and Wukong rest on Codex alone | partly: 16 champions agree with their attacks after a cast | agrim checks a sample of the script's attacks |
| `tank_mana_pre` (0.01) | A Tank gains 1% of a hit before Armor as Mana | script | The wiki, and single hits on three Tanks from their bars | the sizes hold on average for 52 Tanks, fights used before | agrim checks a sample of the script's Mana |
| `tank_mana_post` (0.03) | and 3% of what is left after Armor | script | The same | the same | agrim checks a sample of the script's Mana |
| `tank_mana_rounded` (true) | That Mana is rounded to whole numbers | script | Single hits on Illaoi, Lillia and Renekton, first recording | the fights it came from | shelved by agrim |
| `mana_lock` (0) | No Mana until a cast is over | script | 16 casts of three champions, from their bars | the fights it came from | agrim checks a sample of the script's casts |
| `mana_overflow` (true) | Mana over the cost is kept for the next cast | script | The wiki, and Evelynn's and Syndra's bars after 10 casts | the fights it came from | agrim checks a sample of the script's casts |
| `cast_after_attack` (0.26) | A cast comes 0.26s after the attack that fills the bar | script | 9 casts of five champions, from their bars | the fights it came from | agrim checks a sample of the script's casts |
| `cast_after_full` (0.23) | or 0.23s after the bar fills by itself | script | 8 casts of Syndra, from her bar | the fights it came from | agrim checks a sample of the script's casts |
| `cast_resets_attack` (true) | The next attack doesn't wait out the old gap after a cast | script | 14 casts of three champions | the fights it came from | agrim checks a sample of the script's casts |
| `full_mana_stops_attack` (true) | A full bar stops the next attack from leaving | script | Two casts of Syndra (3-1 of the first recording) | the fights it came from | judge clips |
| `mana_grants_ignore_lock` (true) | Mana from Beach Pop comes in during a cast | script | 7 casts of Syndra | the fights it came from | agrim checks a sample of the script's casts |
| `trait_clock_start` (0.1) | Traits that pay every few seconds count from 0.1s | script | Six payouts of Beach Pop in two fights | the fights it came from | agrim checks a sample of the script's casts |
| `fighter_attack_speed_by_stage` | Fighters gain 5, 10, 20, 30, 30% Attack Speed in stages 2 to 6 | script | 53 Fighters, from their bars. Riot says 5 to 30%. Stages 1 and 7 aren't measured | the fights it came from | agrim reads Attack Speed off a Fighter's info panel in each stage |

## Seen only by an AI: 11

Unproven. Nothing but an AI looking at the picture supports it.

| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |
|---|---|---|---|---|---|
| `first_target_before_moving` (true) | The first target is picked before anyone moves | AI | 2-5 of the first recording, and 23 of 28 disputed openings read by Codex (0020) | yes, on fights it didn't come from, but only by AI | judge clips: openings where the enemy that was closest changes with the first steps |
| `keep_target_reached` (true) | A unit that has reached its target keeps it when others come closer | AI | One: Swain stays on Katarina with Lillia beside him (3-1 of the first recording) | never | judge clips: an enemy steps up closer than the target |
| `attack_waits_for_walker` (true) | A unit waits until a walking target has arrived before it swings | AI | One: Katarina waits for Nasus (2-2 of the first recording) | never | judge clips |
| `opening_teleport_at` (0.1) | Evelynn vanishes 0.1s into the fight | AI | 4 openings, on frames | the fights it came from | judge clips of Evelynn's openings |
| `opening_teleport_holds_hex` (true) | Evelynn has the hex behind her target before anyone can walk there | AI | 2 landings (2-3 and 2-9 of the K/DA Tocker's run) | the fights it came from | judge clips of Evelynn's openings |
| `projectile_speed` (10) | Shots fly 10 hexes a second for a champion without a reading | AI | The middle of 21 champions read by Codex (0007) | the fights it came from | judge clips: launch and hit |
| `projectile_speed_by_champion` | Each champion's own shot | AI | 1 to 3 shots each in one fight, read by Codex (0007) | damage panels of other fights roughly agree | judge clips: launch and hit |
| `ball_half_width` (0.6) | A flying ability touches an enemy within 0.6 hexes of its line | AI | Two throws of Zoe's ball, a hit at 0.55 and a miss at 0.71 | the fights it came from | judge clips of flying abilities |
| `tank_mana_from_damage_over_time` (false) | Burns give a Tank no Mana | AI | 9 burn ticks on two Tanks, read by Codex (0009) | the fights it came from | shelved by agrim |
| `mana_while_stunned` (true) | A stunned unit keeps gaining Mana | AI | Three units. The Mana is measured, the stun was seen by an AI. tftips.app says the opposite | the fights it came from | judge clips: three clips are enough to start |
| `stun_interrupts_cast` (false) | A stun doesn't stop an ability that has started | AI | 10 stunned casts, seen on frames by Claude and Codex | the fights it came from | judge clips: the 10 casts |

## Copied from a website: 13

Unproven. Nobody has looked for it in a recording.

| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |
|---|---|---|---|---|---|
| `targeting_distance_tolerance` (0.05) | Straight lines within 0.05 hexes count as equal | website | tftips.app | never | ties in the judged targets that differ only by this |
| `tank_mana_cap` (42.5) | At most 42.5 Mana from one hit | website | The wiki. tftips.app says something else | never |  |
| `attack_speed_cap` (5) | Attack Speed stops at 5 | website | tftips.app | never | an info panel in game |
| `crit_overflow` (0.5) | Crit chance over 100% turns into half as much crit damage | website | tftips.app | never | an info panel in game |
| `flat_health_3_star` | 3-star four-costs get 1,000 Health, five-costs 5,000 | website | tftips.app | never |  |
| `overtime_start` (30) | Overtime starts at 30s | website | tftips.app | never | one long fight |
| `overtime_length` (15) | and lasts 15s | website | tftips.app | never | one long fight |
| `overtime_growth` (1.1) | Damage grows 10% a second in overtime | website | tftips.app | never | one long fight |
| `overtime_heal_step` (0.1) | Healing, shields and stuns lose 10% a second in overtime | website | tftips.app | never | one long fight |
| `overtime_heal_floor` (0.3) | down to 30% | website | tftips.app | never | one long fight |
| `overtime_cc_immune` (8) | Units can't be stunned from 8s into overtime | website | tftips.app | never | one long fight |
| `overtime_move_speed` (700) | Units walk at 700 instead of 500 in overtime | website | tftips.app | never | one long fight |
| `overtime_first_step` (0) | The first 10% comes at the start of overtime | website | The chart on tftips.app | never | one long fight |

## Guessed: 5

Unproven. No reading at all.

| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |
|---|---|---|---|---|---|
| `tick_rate` (30) | The game runs in 30 steps a second | nothing | None | never |  |
| `leave_hex_when_moving` (true) | A hex is free as soon as its unit starts to leave | nothing | Never tested alone. The 8 units above took a hex a teammate had just left, which fits | never | a Tocker's board |
| `target_leash` (0.25) | A target may step 0.25 hexes out of reach before it is dropped | nothing | tftips.app says it happens, without a number | never | judge clips: targets that step away |
| `attacks_in_flight_hit_untargetable` (true) | An attack in the air still hits a unit that becomes untargetable | nothing | None | never | judge clips |
| `cast_time` (1.1) | A cast takes 1.1s for a champion without a reading | nothing | The middle of the champions that were read | never | judge clips of those champions |

## Rules outside set19.json: 18

Who breaks ties, what happens after a kill, and where single champions go. The ability numbers themselves come from the game's data. What is still guessed for each champion is in [ABILITIES.md](ABILITIES.md).

| Rule | What the sim does | Rests on | Cases | Tested on other fights? | How to settle it |
|---|---|---|---|---|---|
| Full tie | Two enemies equal in everything: the one with less Health | AI | 42 of 67 openings read by Codex (0010, 0012). **Right in 1 of the 5 full ties agrim has judged (Vi E17). Wrong for Lulu A36, Taric A35, Twisted Fate E42 and Lucian E47** | barely better than a coin | judge clips of ties |
| After a kill | On to the closest enemy | AI | About 22 of 24 walks read by Codex (0022) | the fights it came from | judge clips |
| Target leaps away | A melee unit walks after it at once | AI | 7 of 7 (0011) | the fights it came from | judge clips |
| When a taunt ends | The unit stays on the taunter | nothing | Every readable case fits all three options | never | judge clips |
| Who a taunt reaches | Olaf's and K'Sante's rings | AI | 15 taunts | the fights it came from | judge clips |
| No new target after a cast | Units keep their target | number on screen | 232 hits come right with a new target and 394 go wrong | the fights it came from |  |
| Cast lengths by champion | When Mana comes back and the next attack leaves | script | 556 casts, 13 champions corrected | yes, on recordings left out | agrim checks a sample of the script's casts |
| Kayn | Goes where his cast hits the most enemies | agrim | agrim's rule. 36 of 38 casts fit, read by Codex | the fights it came from |  |
| Lucian | Dashes away from all enemies together | agrim | agrim's rule. 43 of 48 casts fit, read by Codex | the fights it came from |  |
| Rakan | Lands in the largest clump | agrim | agrim's rule. 6 of 6 landings fit, read by Codex | the fights it came from |  |
| Jax | Jumps when full and out of reach | agrim | agrim's rule. How far and where he lands are guesses | never | judge clips, starting from finding 0018 |
| Briar | Flies over the farthest enemy within 3 hexes | AI | 13 of 20 landings, 19 of 20 targets (0019) | the mark was set first, and barely met | judge clips |
| Nidalee | Where she pounces | AI | 10 of 15 (0022) | yes, on rounds left out | judge clips |
| Aurora, Zac, Rell | Where they land | AI | 3, 3 and 2 casts at most (0022) | the fights it came from | judge clips |
| Gwen | Dashes to her first target at once | AI | 9 of 13 landings | the fights it came from | judge clips, starting from finding 0023 |
| Locke | Lands behind the farthest enemy | AI | 12 of 14 landings | the fights it came from | judge clips |
| Pentakill's ghouls | Hit like a 1-star at every step | number on screen | Their row in the damage panel, 11 fights | the fights it came from |  |
| Bard's wave, Rakan's feathers, Ionic Spark's fans, Seraphine's notes, Nunu's ball | Whom they hit | nothing | Only damage totals, which many things can produce | never | judge clips |
