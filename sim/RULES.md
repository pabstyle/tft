# What every rule rests on

Written by `node tools/rules_table.mjs` from [rules/evidence.json](rules/evidence.json). Change it there. Nothing here changes what the sim does.

**0 of 67 general rules are proven.** Unproven doesn't mean wrong, and a correct board or a correct reading doesn't clear a rule: nearly every rule was tuned on these same fights with the others switched on, so one can hide the error of another. How the rest get tested is in [RETEST.md](RETEST.md).

**Who did what.** agrim called for this overhaul on December 28, 2026, because the sim might hold a lot of data that reinforces bad rules. agrim also asked for random samples of the AI reads to judge, chose fewer consistent cases over many doubtful ones, set the bar below, and judged the first targets. Claude traced the rules, wrote the tools and tables and worked the targeting rule out of agrim's answers. Codex reviewed the first versions and found that a trusted reading alone doesn't settle a rule.

agrim's bar (December 29, 2026): "proof needs to be something not taken lightly. it should be close to irrefutable", because "if something even has a chance of being shaky, then that can spread into an error that reveals itself too late and is immensely difficult to trace back". So a rule with any unchecked step isn't proven. The questions below are Claude's and the coordinator's proposal for that bar, which agrim hasn't confirmed ([RETEST.md](RETEST.md)). A good answer to one says nothing about the next:

| Question | Yes for |
|---|---|
| Does Riot state it, or did agrim judge the cases? | 11 |
| Is every reading under it checked, down to the boards? | 4 |
| Does Riot state the rule itself, or was it tested on games recorded after it was written down? | 8 |
| Does the sim do only what the source says, with nothing of ours added? Asked of 7 rules from Riot | 3 |
| Do the cases rule out every other rule we know of? | 16 |
| Is there no miss that nobody has explained? Known misses are listed, but most rules were never searched for them | 62 |
| Is the measurement fine enough for the difference it has to show? Asked of 14 rules that rest on a measured size | 5 |
| Are the sim's own rules that were used to get there proven too? Asked of 33 | 0 |

A proven rule also needs a check in [tools/evidence.mjs](tools/evidence.mjs) that runs the sim's code on its cases.

Every case also stands on the board it was read from: who stood where, with which stars and items. Those boards were read by AIs, and agrim corrected the names nobody was sure of.

## What falls with what

`node tools/evidence.mjs --impact NAME` lists everything built on a rule or a source. When a rule's entry, value or code changes, or a file it was read from, a test fails and names that rule and the ones above it until someone has read them again. The list holds the links we know of. Which rules were switched on while another was tuned was never written down: that is what `whole_sim` stands for.

| Reading | Made by | Checked | Rules that use it (with those outside set19.json) | General rules above it, however far |
|---|---|---|---|---|
| `boards`: Who stands where, with which stars, items and augments, in every normal game. agrim only named units nobody else could | AI | **no** | 0 | 41 |
| `tftips`: tftips.app | website | **no** | 16 | 33 |
| `first_recording`: The first recording, read frame by frame by Claude | AI | **no** | 19 | 31 |
| `old_patch_notes`: Riot's 15.1, 15.4, 16.2 and 17.1 notes, read on Riot's pages. They are from before the engine changed. 18.3 says the goal is the same targeting as before, and that bugs had changed whom melee units target at the start | Riot | **no** | 8 | 25 |
| `game_text`: Riot's role and keyword text, as the game shows it | Riot | Word for word in two copies of the game's own text: MetaTFT's of December 15 (in game-data/snapshots) and the live game files of build 16.24 (CommunityDragon, read December 29, 2026) | 5 | 22 |
| `patch_18_3`: Riot's 18.3 notes | Riot | Read on Riot's page, December 29, 2026 | 4 | 19 |
| `places`: Places in the first 5 seconds, from the Health bars | script | **no** | 7 | 19 |
| `tockers`: agrim's Tocker's Trials runs. The places are a script's, the boards and notes an AI's | script and AI | **no** | 5 | 18 |
| `agrim_targets`: agrim's 180 judged first targets: 26 from before and 154 chosen for the judging session. Whom each unit goes for is agrim's. Who starts where is an AI's | agrim | agrim judged every one | 3 | 17 |
| `start_hexes`: Which champion starts on which hex in the normal games, read by an AI. Not its stars or items | AI | agrim, December 29, 2026: "i do trust starting hex readings since i havent spotted one off yet". The judging clips showed 478 units at their hexes, by name or ringed, in 47 fights. agrim wasn't asked to check each one | 0 | 17 |
| `whole_sim`: How well the whole sim scored with and without the rule, so every rule that was switched on that day is in it. Nobody wrote down which | nothing | **no** | 6 | 17 |
| `codex_0017`: Codex's finding 0017: openings of games 15 and 16 | AI | **no** | 1 | 17 |
| `codex_0020`: Codex's finding 0020: first targets, third round | AI | **no** | 1 | 17 |
| `mana_bars`: Attacks counted from jumps of the Mana bars | script | **no** | 2 | 11 |
| `panel_numbers`: Totals in the damage panel. The numbers are on the screen, but a script copied them and has read a 3 as a 5 | script | **no** | 6 | 9 |
| `first_attacks`: First attacks and walking speeds | script | **no** | 6 | 8 |
| `cast_bars`: Ends of casts and the attacks after them, from the Mana bars | script | **no** | 3 | 7 |
| `codex_0004`: Codex's finding 0004: first melee attack | AI | **no** | 2 | 7 |
| `wiki`: The League of Legends wiki | website | **no** | 4 | 6 |
| `kayn_length`: The length of Kayn's ability in the game's data, copied into ours | Riot | **no** | 1 | 3 |
| `patch_19_1`: Riot's 19.1 notes | Riot | Read on Riot's page, December 29, 2026 | 2 | 2 |
| `panel_by_eye`: Single numbers an AI copied off a panel, and whose they are | AI | **no** | 2 | 2 |
| `codex_0007`: Codex's finding 0007: flights of shots | AI | **no** | 2 | 2 |
| `patch_18_1`: Riot's 18.1 notes, the first on this engine | Riot | Read on Riot's page, December 29, 2026 | 1 | 1 |
| `agrim_untargetable`: agrim's own words, December 22: "untargetable doesn't mean invincible" | agrim | agrim's own words | 1 | 1 |
| `agrim_shield`: agrim's confirmation, December 23. Only our summary of it was kept | agrim | **no** | 1 | 1 |
| `recheck`: Mana bars of stunned units. The bar is a script's, the stun an AI's | script and AI | **no** | 1 | 1 |
| `stunned_casts`: Casts stunned part-way | AI | **no** | 1 | 1 |
| `codex_0009`: Codex's finding 0009: Tank Mana | AI | **no** | 1 | 1 |
| `agrim_abilities`: What agrim said about where Kayn, Lucian, Rakan and Jax go. Only our summaries were kept | agrim | **no** | 4 | 0 |
| `taunts`: Rings on taunted units | AI | **no** | 2 | 0 |
| `locke`: Where Locke lands | AI | **no** | 1 | 0 |
| `codex_0008`: Codex's finding 0008: cast lengths | AI | **no** | 1 | 0 |
| `codex_0010`: Codex's finding 0010: first targets | AI | **no** | 1 | 0 |
| `codex_0011`: Codex's finding 0011: a target leaps away | AI | **no** | 1 | 0 |
| `codex_0012`: Codex's finding 0012: first targets, second round | AI | **no** | 1 | 0 |
| `codex_0018`: Codex's finding 0018: Jax's casts | AI | **no** | 0 | 0 |
| `codex_0019`: Codex's finding 0019: where abilities land | AI | **no** | 2 | 0 |
| `codex_0022`: Codex's finding 0022: moves after the opening | AI | **no** | 5 | 0 |
| `codex_0023`: Codex's finding 0023: Gwen's dashes | AI | **no** | 0 | 0 |

The rules that carry the most others: `mana_per_attack` (17), `range_multiplier` (16), `path_direction_order` (16), `targeting` (16), `first_target_before_moving` (16), `first_swing_start` (6).

## What Riot states

The foundation (agrim, December 28, 2026: "we have the basic few rules that are basically confirmed by riot as a foundation to build on"). Only the sentences marked as checked count as that: the game's own current text, compared word for word, and notes for the current engine. Every patch note was read on Riot's page. The ones from before the engine changed in 18.1 are strong leads until a recording agrim has judged backs them. What the sim adds to a sentence stays unproven.

| From | What Riot says | Checked | Does the sim do it? | What we added, unproven | Rule |
|---|---|---|---|---|---|
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | "Attacks grant 5 Mana" (Tanks), 7 (Casters), 10 (Fighters, Assassins, Marksmen) | yes | yes | 0 for a Specialist. Riot only says that they "generate resources in a unique way" | `mana_per_attack` |
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | Casters: "Gain 2 Mana Regen." | yes | yes | That it is 2 every second. The text says "Gain 2 Mana Regen" and no more | `caster_mana_regen` |
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | Assassins: "Take 15% less damage from all enemies except the current target." | yes | yes | That true damage gets through in full, and that the 15% multiplies with other reductions. The text says neither | `assassin_reduction` |
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | "Extra Precision grants 10% Critical Strike Damage." | yes | yes | That a third and a fourth give 10% each as well. "Extra Precision grants 10%" can also mean 10% once | `extra_precision_crit_damage` |
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | Fighters: "Gain 5-30% Attack Speed (based on Stage)." | yes | yes | Which stage gives how much | `fighter_attack_speed_by_stage` |
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | Tanks: "Gain Mana from taking damage." | yes | yes | How much | `tank_mana_pre`, `tank_mana_post` |
| [game text](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) | Tanks: "More likely to be targeted." | yes | yes | When, and against whom | `targeting` |
| [18.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-18-1/) | "Units will no longer retarget after returning from Crowd Control." It names stuns and knock-ups | yes | yes | Nothing | `retarget_after_cc` |
| [18.3](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-18-3/) | "Our goal is complete parity in champion targeting between Sets 17 and 18, but there have been bugs that have altered melee targeting at the start of combat." The fix of 18.2 was taken back | yes | can't tell | That the older notes on targeting still hold. Riot means them to, but no later note says that melee openings were fixed | `targeting`, `first_target_before_moving`, `target_leash` |
| [19.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/) | "Gilded Steel: Durability applies multiplicatively as intended" | yes | yes | That all Durability does. Riot says it of one item | `durability_stacking` |
| [15.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-15-1-notes-2025), old engine | "if there are two units equal distance away, it was a 50/50 toss up". Now: "Tanks > Fighters/Makersman/Caster/Specialists > Assassins" | **no**, a lead | yes | How distance is measured (steps, then hexes, then a straight line, within 0.05), that a Tank as many hexes away goes before a straighter line, and what breaks a full tie. This set's role text no longer says that Assassins are less likely to be targeted | `targeting` |
| [15.4](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-15-4-notes), old engine | "we've updated ranged champions to target before Melee champions move" | **no**, a lead | yes | That melee units pick before anyone moves too | `first_target_before_moving` |
| [17.1](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-17-1/), old engine | "When a champion's current target leaves their Attack Range, they will search for another target within range before moving up to 1-hex to follow the initial target." | **no**, a lead | only the first half | That a target may step 0.25 hexes out of reach first. Riot doesn't mention it | `target_leash` |
| [16.2](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-16-2/), old engine | "Fighters gain increased Move Speed", in a note on Singed | **no**, a lead | yes | How much (180), and that Assassins get it too | `move_speed_bonus_fighter_assassin` |

## Riot states part of it: 7

The sim does more than Riot's sentence says, the sentence is from an older set or engine, or a later note makes it doubtful.

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| `hex_size` (214.5) | A hex is 214.5 units wide | Riot's data gives Kayn's ability as 2 hexes and as 429 units | Riot | `kayn_length` | stated: not needed | **no**: One ability. Its length needn't be exactly the two hexes in its text |  |  | a second ability with a length in both hexes and units |
| `retarget_after_cc` (false) | A unit doesn't pick a new target after a stun | Patch 18.1 notes, the first on the new engine. No note up to 19.2 changes it. **Unexplained: 18.3 says the goal is "complete parity in champion targeting between Sets 17 and 18", and in 17 a unit did pick again after a stun. No note up to 19.2 says that this went back** | Riot | `patch_18_1`, `patch_18_3` | stated: not needed. Nobody has looked at it in a recording | yes: Riot states the rule itself |  |  | judge a few clips of stunned units with someone closer than their target |
| `mana_per_attack` | 5, 7 or 10 Mana per attack by role | The game's role text: Tanks 5, Casters 7, Fighters, Assassins and Marksmen 10. **Ours: 0 for a Specialist. Riot only says that they "generate resources in a unique way"** | Riot | `game_text` | stated: not needed | yes: Riot's text gives the numbers |  |  | judge a Specialist's Mana bar over a few attacks (Nunu or Sona) |
| `caster_mana_regen` (2) | Casters gain 2 Mana a second | The game's role text. **Ours: That it is 2 every second, a little at every step. The game's text says "Gain 2 Mana Regen". 15.1 calls that "mana per second", on the old engine** | Riot | `game_text`, `old_patch_notes` | stated: not needed | yes: Riot's text gives the number |  |  | agrim times a Caster's bar with nothing hitting them |
| `assassin_reduction` (0.15) | Assassins take 15% less damage | The game's role text: "Take 15% less damage from all enemies except the current target". **Ours: That true damage gets through in full, and that the 15% multiplies with other reductions. The text says neither** | Riot | `game_text` | stated: not needed | yes: Riot's text gives the number |  |  | one hit of known true damage on an Assassin |
| `extra_precision_crit_damage` (0.1) | A second Precision gives 10% crit damage | The game's keyword text: "Extra Precision grants 10% Critical Strike Damage". **Ours: That a third and a fourth give 10% each as well. 17.1 says it "can stack with multiple sources", but that was Damage Amp and on the old engine** | Riot | `game_text`, `old_patch_notes` | stated: not needed | yes: Riot's text gives the number |  |  | an info panel with three sources of Precision |
| `three_star_5_cost_bonus` | 3-star five-costs get 20 Mana regeneration and can't be stopped | Patch 15.1 notes, an older set | Riot | `old_patch_notes` | stated: never | **no**: Notes of an earlier set, not looked at since |  |  | rare. Leave it |

## agrim said or judged it: 4

Leads from agrim, or cases agrim judged that leave another rule open.

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| `targeting` (steps_then_distance_then_role) | Closest enemy by steps, then by straight line. A Tank next to the closest counts first | agrim's 180 judged targets. The sim allows 163 of the 169 openings with an enemy in reach. In a random draw, walkers included, it is right on 22 of 26. **What breaks a full tie is a rule of its own, and it fails (see the end)**. **Unexplained: 4 of agrim's 26 random targets are misses, not all explained. 6 of the 154 chosen ones are too, all from the Training Dummy's role** | agrim | `agrim_targets`, `old_patch_notes`, `patch_18_3`, `tftips` | only in used recordings: yes: units drawn at random from games recorded after the rule | **no**: A simpler rule fits all 169: closest in a straight line, where everyone within half a hex counts as level and Tanks go first. The sim's 6 misses are one wrong value: a Training Dummy is a Tank in the game's data and not in the sim. With that corrected the two never contradict each other in 1,073 openings, so the recordings can't tell them apart. What agrim's targets do rule out: the nearest Tank in reach (165 of 169), Tanks first among equal hexes (166) and ignoring roles (149). In the walking cases other rules decide too |  | `range_multiplier`, `first_target_before_moving` | new games |
| `first_target_before_moving` (true) | The first target is picked before anyone moves | 20 of 20 openings agrim judged, chosen because the closest enemy changes with the first steps. Before that, 2-5 of the first recording and 23 of 28 disputed openings read by Codex (0020) | agrim | `agrim_targets`, `first_recording`, `codex_0020`, `old_patch_notes`, `patch_18_3` | only in used recordings: yes, on fights it didn't come from | **no**: All 20 attackers shoot from range, and 18.3 says melee openings had bugs. Where units stand after the first steps came from the sim |  | `targeting`, `path_direction_order` | the same for melee units, on new games |
| `untargetable_blocks_damage` (false) | Untargetable units still take damage | agrim said so. **Unexplained: The game's files hold a line that says otherwise: "Untargetable units won't be affected by enemy Attacks or Abilities unless they've already been hit by them." It may be left over from an older set** | agrim | `agrim_untargetable`, `patch_19_1` | agrim knows it, no case judged: never | **no**: Both can be true if the damage came from something that had hit before. The sim lets every area ability hurt an untargetable unit. Riot's 19.1 notes speak of units "untargetable to attacks", so there may be more than one kind |  |  | judge clips: a new area ability lands on a unit that is untargetable |
| `shield_blocks_mana` (true) | No Mana while a unit's own shield is up | agrim confirmed it. Five casts of four champions, from their bars. **Unexplained: One K'Sante cast stayed blocked 0.8s after his shield, and nobody knows why** | agrim | `agrim_shield`, `mana_bars` | agrim knows it, no case judged: the fights it came from | **no**: A block that lasts as long as the cast would fit most of the same bars |  | `mana_per_attack` | judge clips: a shield that breaks early, and one that outlasts the cast |

## Measured by a script: 25

Nobody has checked a random sample of the script's readings yet. A script measures pixels, but it can follow the wrong unit.

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| `move_speed` (500) | Units walk at 500 | tftips.app, and 450 Tanks measured at 510 from their bars | script | `tftips`, `places` | only in used recordings: six recordings, not used to choose it | **no**: The speed depends on how wide a hex is, which is itself inferred |  | `hex_size` | new games, timed over a known number of hexes. Needs the width of a hex first |
| `move_speed_bonus_fighter_assassin` (180) | Fighters and Assassins walk 180 faster | 132 of them measured at about 690 from their bars | script | `places`, `first_attacks`, `old_patch_notes` | no: the fights it came from | yes: Measured against the Tanks in the same fights, so only the ratio counts | yes: ±30 units, has to show 180 units | `move_speed`, `hex_size` | new games: Fighters against Tanks in the same fight |
| `range_multiplier` (1.18) | Reach is 1.18 times the range | Where units stop and walk in 30 fights | script | `places`, `first_recording` | only in used recordings: part of the blind 90% places at 1s in the seventh recording | **no**: For a range of 4, any value between 1.15 and 1.25 gives the same hexes |  | `first_target_before_moving` | a Tocker's board: a shooter exactly 4.58 and 5.0 hexes away |
| `move_order` (middle_first) | A contested hex goes to the row nearer the middle, then to the unit further right on its own screen | 25 of 25 between rows, 13 of 13 within a row in Tocker's runs (some are exact repeats). One exception. **Unexplained: Qiyana goes before Kennen in 2-3 of the first Tocker's run** | script | `tockers`, `places`, `whole_sim` | only in used recordings: Tocker's runs made for it, with the champions swapped | yes: Swapping the champions swapped nothing else |  | `targeting`, `path_direction_order` | judge clips of contested hexes |
| `reserve_end_hex` (false) | A unit doesn't leave the spot a teammate is walking to free | No case of its own. The score was slightly better without it (14 places) | script | `places`, `whole_sim` | no: the fights it came from | **no**: 14 places, which other rules can move as well |  | `path_direction_order`, `move_order` | a Tocker's board, or drop to the simplest version |
| `path_direction_order` | Of equally short ways, the one further left on the home player's screen | 239 of 316 steps in normal games, 143 of 166 of agrim's units in Tocker's runs. A seventh to a quarter unexplained | script | `tockers`, `places`, `codex_0017`, `whole_sim` | only in used recordings: that it turns around for the visitor: blind, 59 of 69 fights. The order itself: 4 of 5 steps in unread fights | **no**: A seventh to a quarter of the steps don't follow it |  | `targeting` | judge clips of equal ways |
| `first_step_switches` (true) | A unit goes for another enemy if that one is now closer than planned | One case agrim pointed out (Zac, 3-6 of the third recording), then 11 more first steps right and 2 wrong | script | `places`, `whole_sim` | no: the fights it came from | **no**: A rule that waits a tick and looks again would fit too |  | `targeting`, `move_order` | judge clips |
| `first_step_waits_for_shorter_way` (true) | A unit whose first step was taken waits one tick and plans again | 8 of 8 units in Tocker's runs 4 to 7 | script | `tockers` | yes, on new games: predicted before those runs were played | yes: Written down before the runs were played, and none of the 8 stepped aside |  | `targeting`, `path_direction_order`, `move_order` | agrim checks a sample of the script's places. The runs were predicted beforehand, so that is all that is missing |
| `first_swing_start` (0.06) | The first swing starts 0.06s into the fight | First attacks of 16 champions, from their bars | script | `first_attacks` | no: the fights it came from | **no**: First attacks only show the start and the swing added together, so a later start with shorter swings fits as well | **no**: ±0.033s, has to show 0.03s | `attack_windup_by_champion` | as a group with the swings, on new games: film when a swing starts and when it lands, instead of only their sum |
| `attack_windup` (0.33) | A swing takes 0.33s for a champion without a reading | Six champions read 0.33 to 0.36 | script | `first_attacks` | no: the fights it came from | **no**: The same sum of start and swing | **no**: ±0.033s, has to show 0.03s | `first_swing_start` | with first_swing_start, on new games |
| `attack_windup_tank` (0.4) | A swing takes 0.4s for a Tank without a reading | Seven Tanks: two read by Codex, five off the damage panel | script | `first_attacks`, `codex_0004`, `panel_numbers` | no: the fights it came from | **no**: The same sum, and the panel runs about 0.03s late | **no**: ±0.033s, has to show 0.03s | `first_swing_start` | with first_swing_start, on new games |
| `attack_windup_full_speed` (1.2) | A swing gets shorter only above 1.2 Attack Speed | 208 first attacks, error 0.031s against 0.044s for the old rule | script | `first_attacks`, `cast_bars` | only in used recordings: yes, each champion on recordings left out | **no**: "It never shrinks" is only 0.006s worse, less than one frame | **no**: ±0.033s, has to show 0.006s | `first_swing_start`, `attack_windup_by_champion` | with first_swing_start, on new games: one champion at two Attack Speeds far apart |
| `attack_windup_by_champion` | Each champion's own swing | 3 to 19 first attacks each. Amumu and Wukong rest on Codex alone | script | `first_attacks`, `codex_0004`, `cast_bars` | no: partly: 16 champions agree with their attacks after a cast | **no**: The recording's first attack minus the sim's, so any error in when the sim starts goes into the swing | **no**: ±0.033s, has to show 0.03s | `first_swing_start`, `attack_windup_full_speed`, `first_target_before_moving`, `mana_per_attack` | with first_swing_start, on new games |
| `tank_mana_pre` (0.01) | A Tank gains 1% of a hit before Armor as Mana | The wiki, and single hits on three Tanks from their bars | script | `wiki`, `first_recording` | no: the sizes hold on average for 52 Tanks, fights used before | **no**: Both parts are fitted to the same hits, and the hit before Armor is the sim's |  | `tank_mana_post`, `tank_mana_rounded` | as a group with the other two Tank Mana rules, on new games: single hits of known size on Tanks with much and with little Armor |
| `tank_mana_post` (0.03) | and 3% of what is left after Armor | The same | script | `wiki`, `first_recording` | no: the same | **no**: The same |  | `tank_mana_pre`, `tank_mana_rounded` | with tank_mana_pre, on new games |
| `tank_mana_rounded` (true) | That Mana is rounded to whole numbers | Single hits on Illaoi, Lillia and Renekton, first recording | script | `first_recording` | no: the fights it came from | **no**: A bar can't tell a whole number from one a fifth of a Mana away | **not known** | `tank_mana_pre`, `tank_mana_post` | shelved by agrim |
| `mana_lock` (0) | No Mana until a cast is over | 16 casts of three champions, from their bars | script | `first_recording` | no: the fights it came from | yes: The bar stays empty until the cast is over |  | `mana_per_attack`, `caster_mana_regen` | new games: casts of champions not used so far |
| `mana_overflow` (true) | Mana over the cost is kept for the next cast | The wiki, and Evelynn's and Syndra's bars after 10 casts | script | `wiki`, `first_recording` | no: the fights it came from | yes: A bar that isn't empty right after a cast |  | `mana_per_attack` | new games: casts of champions not used so far |
| `cast_after_attack` (0.26) | A cast comes 0.26s after the attack that fills the bar | 9 casts of five champions, from their bars | script | `first_recording` | no: the fights it came from | **no**: 0.26s and 0.23s are one frame apart, so one value for both fits as well | **no**: ±0.033s, has to show 0.03s | `mana_per_attack` | new games, read at 60 frames a second, together with cast_after_full |
| `cast_after_full` (0.23) | or 0.23s after the bar fills by itself | 8 casts of Syndra, from her bar | script | `first_recording` | no: the fights it came from | **no**: The same | **no**: ±0.033s, has to show 0.03s | `caster_mana_regen` | new games, together with cast_after_attack |
| `cast_resets_attack` (true) | The next attack doesn't wait out the old gap after a cast | 14 casts of three champions | script | `first_recording` | no: the fights it came from | yes: The next attack comes sooner than the gap allows | yes: ±0.033s, has to show 0.1s | `mana_per_attack`, `fighter_attack_speed_by_stage` | new games: attacks right after a cast |
| `full_mana_stops_attack` (true) | A full bar stops the next attack from leaving | Two casts of Syndra (3-1 of the first recording) | script | `first_recording` | no: the fights it came from | **no**: Two casts, and when the attack was due comes from the sim |  | `attack_windup_by_champion` | judge clips |
| `mana_grants_ignore_lock` (true) | Mana from Beach Pop comes in during a cast | 7 casts of Syndra | script | `first_recording` | no: the fights it came from | **no**: Worked out from when the next cast came, not seen |  | `mana_lock`, `caster_mana_regen` | new games: watch the bar at the moment Beach Pop pays during a cast |
| `trait_clock_start` (0.1) | Traits that pay every few seconds count from 0.1s | Six payouts of Beach Pop in two fights | script | `first_recording` | no: the fights it came from | yes: Timed directly | yes: ±0.033s, has to show 0.1s |  | new games: the first payouts |
| `fighter_attack_speed_by_stage` | Fighters gain 5, 10, 20, 30, 30% Attack Speed in stages 2 to 6 | 53 Fighters, from their bars. Riot says 5 to 30%. Stages 1 and 7 aren't measured | script | `mana_bars`, `game_text` | no: the fights it came from | **no**: What is left over once the sim's other Attack Speed is taken off, so a missing item or trait bonus looks the same |  | `mana_per_attack` | agrim reads Attack Speed off a Fighter's info panel in each stage |

## Seen only by an AI: 13

Nothing but an AI looking at the picture supports it.

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| `keep_target_reached` (true) | A unit that has reached its target keeps it when others come closer | One: Swain stays on Katarina with Lillia beside him (3-1 of the first recording) | AI | `first_recording` | no: never | **no**: One case |  | `targeting` | judge clips: an enemy steps up closer than the target |
| `attack_waits_for_walker` (true) | A unit waits until a walking target has arrived before it swings | One: Katarina waits for Nasus (2-2 of the first recording) | AI | `first_recording` | no: never | **no**: One case. Her swing may have started late for another reason |  | `attack_windup` | judge clips |
| `opening_teleport_at` (0.1) | Evelynn vanishes 0.1s into the fight | 4 openings, on frames | AI | `first_recording` | no: the fights it came from | yes: Timed directly | yes: ±0.033s, has to show 0.1s |  | judge clips of Evelynn's openings |
| `opening_teleport_holds_hex` (true) | Evelynn has the hex behind her target before anyone can walk there | 2 landings (2-3 and 2-9 of the K/DA Tocker's run) | AI | `tockers` | no: the fights it came from | **no**: Two landings. Nobody else may have wanted the hex |  | `path_direction_order` | judge clips of Evelynn's openings |
| `projectile_speed` (10) | Shots fly 10 hexes a second for a champion without a reading | The middle of 21 champions read by Codex (0007) | AI | `codex_0007` | no: the fights it came from | **no**: A middle value, not anyone's own speed |  | `mana_per_attack` | judge clips: launch and hit |
| `projectile_speed_by_champion` | Each champion's own shot | 1 to 3 shots each in one fight, read by Codex (0007) | AI | `codex_0007`, `panel_numbers` | only in used recordings: damage panels of other fights roughly agree | **no**: 1 to 3 shots each |  | `mana_per_attack` | judge clips: launch and hit |
| `ball_half_width` (0.6) | A flying ability touches an enemy within 0.6 hexes of its line | Two throws of Zoe's ball, a hit at 0.55 and a miss at 0.71 | AI | `first_recording` | no: the fights it came from | **no**: Anything from 0.55 to 0.71 fits | **not known** |  | judge clips of flying abilities |
| `tank_mana_from_damage_over_time` (false) | Burns give a Tank no Mana | 9 burn ticks on two Tanks, read by Codex (0009) | AI | `codex_0009` | no: the fights it came from | **no**: The ticks may be too small to show after rounding |  | `tank_mana_pre`, `tank_mana_post`, `tank_mana_rounded` | shelved by agrim |
| `mana_while_stunned` (true) | A stunned unit keeps gaining Mana | Three units. The Mana is measured, the stun was seen by an AI. tftips.app says the opposite | AI | `recheck` | no: the fights it came from | yes: A rising bar during a stun rules out the opposite |  |  | judge clips: three clips are enough to start |
| `stun_interrupts_cast` (false) | A stun doesn't stop an ability that has started | 10 stunned casts, seen on frames by Claude and Codex | AI | `stunned_casts` | no: the fights it came from | yes: All of them carried on |  |  | judge clips: the 10 casts |
| `ability_crit_roll` (per_hit) | Each hit of an ability rolls its own crit | Damage numbers of Syndra's casts in 3-6 of the third recording: first hit and bounce differ | AI | `panel_by_eye` | no: the fights it came from | **no**: One champion in one fight. Her bounce may be a case of its own |  |  | damage numbers of other champions' abilities |
| `panel_counts_overkill` (true) | The damage panel counts damage past zero Health | 3,129 damage on 2,950 Health (2-3 of the first recording) | AI | `first_recording` | no: the fights it came from | **no**: Healing or shields nobody saw would raise the total too |  |  | a kill with one big hit and the panel open |
| `durability_stacking` (multiply) | Damage reductions multiply | Amumu's info panel shows 19% with two items of 10% | AI | `panel_by_eye`, `patch_19_1` | no: never | yes: Adding gives 20%. But an AI read the 19%, on one panel, with the same item twice. Riot's 19.1 notes say it for one item only: "Gilded Steel: Durability applies multiplicatively as intended" | yes: ±0.5%, has to show 1% |  | agrim reads the panel, then one with two different sources |

## Copied from a website: 13

Nobody has looked for it in a recording.

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| `targeting_distance_tolerance` (0.05) | Straight lines within 0.05 hexes count as equal | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | ties in the judged targets that differ only by this |
| `tank_mana_cap` (42.5) | At most 42.5 Mana from one hit | The wiki. tftips.app says something else | website | `wiki`, `tftips` | no cases: never | **no**: Two websites disagree |  |  |  |
| `attack_speed_cap` (5) | Attack Speed stops at 5 | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | an info panel in game |
| `crit_overflow` (0.5) | Crit chance over 100% turns into half as much crit damage | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | an info panel in game |
| `flat_health_3_star` | 3-star four-costs get 1,000 Health, five-costs 5,000 | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  |  |
| `overtime_start` (30) | Overtime starts at 30s | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_length` (15) | and lasts 15s | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_growth` (1.1) | Damage grows 10% a second in overtime | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_heal_step` (0.1) | Healing, shields and stuns lose 10% a second in overtime | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_heal_floor` (0.3) | down to 30% | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_cc_immune` (8) | Units can't be stunned from 8s into overtime | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_move_speed` (700) | Units walk at 700 instead of 500 in overtime | tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |
| `overtime_first_step` (0) | The first 10% comes at the start of overtime | The chart on tftips.app | website | `tftips` | no cases: never | **no**: Nothing looked at |  |  | one long fight |

## Guessed: 5

No reading at all.

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| `tick_rate` (30) | The game runs in 30 steps a second | None | nothing |  | no cases: never | **no**: Nothing looked at |  |  |  |
| `leave_hex_when_moving` (true) | A hex is free as soon as its unit starts to leave | Never tested alone. The 8 units above took a hex a teammate had just left, which fits | nothing | `tockers` | no cases: never | **no**: Never looked at alone |  |  | a Tocker's board |
| `target_leash` (0.25) | A target may step 0.25 hexes out of reach before it is dropped | tftips.app says it happens, without a number | nothing | `tftips`, `old_patch_notes`, `patch_18_3` | no cases: never | **no**: Nothing looked at |  |  | judge clips: targets that step away |
| `attacks_in_flight_hit_untargetable` (true) | An attack in the air still hits a unit that becomes untargetable | None | nothing |  | no cases: never | **no**: Nothing looked at |  |  | judge clips |
| `cast_time` (1.1) | A cast takes 1.1s for a champion without a reading | The middle of the champions that were read | nothing |  | no cases: never | **no**: A middle value |  |  | judge clips of those champions |

## Rules outside set19.json: 18

Who breaks ties, what happens after a kill, and where single champions go. None counts as proven: they have no check of their own yet. The ability numbers themselves come from the game's data. What is still guessed for each champion is in [ABILITIES.md](ABILITIES.md).

| Rule | What the sim does | Cases | Read by | Readings | Tested on other cases | Rules out the others | Precise enough | Built on | How to settle it |
|---|---|---|---|---|---|---|---|---|---|
| Full tie | Two enemies equal in everything: the one with less Health | 42 of 67 openings read by Codex (0010, 0012). **Right in 45 of the 91 full ties agrim has judged, no better than a coin** | AI | `codex_0010`, `codex_0012`, `agrim_targets`, `old_patch_notes` | only in used recordings: barely better than a coin, on agrim's ties too | **no**: Nothing tried settles the ties: fewer stars failed a test of its own (14 of 22), and so did a fixed ranking of champions (20 of 34). A coin flip isn't ruled out. Before 15.1, Riot says, two units equally far away were "a 50/50 toss up". 15.1 put roles first and says nothing about equal roles |  |  | new normal games, with the time each Tank was bought |
| After a kill | On to the closest enemy | About 22 of 24 walks read by Codex (0022) | AI | `codex_0022` | no: the fights it came from | **no**: Closest by steps or by line isn't told apart |  |  | judge clips |
| Target leaps away | A melee unit walks after it at once | 7 of 7 (0011) | AI | `codex_0011` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| When a taunt ends | The unit stays on the taunter | Every readable case fits all three options | nothing | `taunts` | no cases: never | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Who a taunt reaches | Olaf's and K'Sante's rings | 15 taunts | AI | `taunts` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| No new target after a cast | Units keep their target | 232 hits come right with a new target and 394 go wrong | script | `panel_numbers`, `whole_sim` | no: the fights it came from | **no**: Counted on hits matched to the sim's, so other errors in the sim are in it |  |  |  |
| Cast lengths by champion | When Mana comes back and the next attack leaves | 556 casts, 13 champions corrected | script | `cast_bars`, `codex_0008` | only in used recordings: yes, on recordings left out | **no**: The step that counts as an attack is worked out from the sim's Mana |  |  | new games. A check of the script's casts comes first |
| Kayn | Goes where his cast hits the most enemies | agrim's rule. 36 of 38 casts fit, read by Codex | agrim | `agrim_abilities`, `codex_0019` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  |  |
| Lucian | Dashes away from all enemies together | agrim's rule. 43 of 48 casts fit, read by Codex | agrim | `agrim_abilities`, `codex_0022` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  |  |
| Rakan | Lands in the largest clump | agrim's rule. 6 of 6 landings fit, read by Codex | agrim | `agrim_abilities`, `codex_0022` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  |  |
| Jax | Jumps when full and out of reach | agrim's rule. How far and where he lands are guesses | agrim | `agrim_abilities`, `panel_numbers` | no cases: never | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips, starting from finding 0018 |
| Briar | Flies over the farthest enemy within 3 hexes | 13 of 20 landings, 19 of 20 targets (0019) | AI | `codex_0019` | no: the mark was set first, and barely met | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Nidalee | Where she pounces | 10 of 15 (0022) | AI | `codex_0022` | only in used recordings: yes, on rounds left out | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Aurora, Zac, Rell | Where they land | 3, 3 and 2 casts at most (0022) | AI | `codex_0022` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Gwen | Dashes to her first target at once | 9 of 13 landings | AI | `first_recording` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips, starting from finding 0023 |
| Locke | Lands behind the farthest enemy | 12 of 14 landings | AI | `locke` | no: the fights it came from | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
| Pentakill's ghouls | Hit like a 1-star at every step | Their row in the damage panel, 11 fights | script | `panel_numbers` | no: the fights it came from | **no**: Totals, and the row may hold more than their attacks |  |  |  |
| Bard's wave, Rakan's feathers, Ionic Spark's fans, Seraphine's notes, Nunu's ball | Whom they hit | Only damage totals, which many things can produce | nothing | `panel_numbers`, `whole_sim` | no cases: never | **no**: Which other rules would fit hasn't been worked out |  |  | judge clips |
