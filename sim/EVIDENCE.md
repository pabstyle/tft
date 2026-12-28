# What each rule rests on

**Read [RULES.md](RULES.md) first** (agrim, December 28, 2026). It lists all 67 general rules by who read their cases, and only agrim's judgement, Riot's text and numbers on the screen prove a rule. By that standard, and once the other rules that fit the same cases are asked about, 8 are proven. The levels below say how directly a case shows a rule, not whether anyone can trust the reading. The plan for testing the rest is [RETEST.md](RETEST.md).

agrim, December 25, 2026: who wins is not the ground truth for a rule. So every rule here, kept or dropped, is graded by the best evidence it has. The five levels are from a review by Astra that agrim passed on:

1. **Direct observations**: the size of a hit, Mana gained, time between attacks, walking speed.
2. **Single decisions**: whom a unit targets, which hex it steps to, when it casts.
3. **Sequences**: the order of attacks, a chain of steps, time between casts.
4. **Totals**: damage, healing, time of death.
5. **Outcomes**: winner, survivors, Health left.

The further down the list, the more unrelated errors can produce the same number, or hide it.

**To accept or drop a rule**, read the thing it is about from a recording (levels 1 and 2), then run `node tools/mechanics.mjs --before ...`. A clear gain in opening targets, first steps and death times is accepted even if fewer winners come out right (agrim). Level 5 is never a reason, and neither are the sim's own odds: "the sim gives this 12%, so it was an unlikely win" assumes the sim is right. If the recordings can't settle a rule, say so.

**Give three scores for a new rule, apart from each other** (Codex's review, December 27): on the recorded board at that moment, from the start of the fight, and on recordings that weren't used to find it. A rule can be right on the first and still fail the second, because something earlier went wrong.

**The tool has to be right too** (agrim's review of pull request 53). Its first version reported changes between two identical versions, scored attacks without looking at when they left, and counted opening targets when an enemy hadn't been seen. Its tests (`test/mechanics.test.mjs`) now check that a version against itself shows no change, and that an error of a known size comes out as that size. Before reading a difference, run `--noise`: the same code with other luck moves this much at 40 runs: hit sizes 127 better and 115 worse, first casts 36 and 55, time between casts 64 and 57, deaths 132 and 141, fight length 29 and 18. First steps, places, first attacks and targets at 2.5s hardly move. A change no bigger than that says nothing.

Values and sources are in [rules/set19.json](rules/set19.json). The readings behind the December 25 recheck are in [recheck_2026-12-25.md](../vod-fights/recheck_2026-12-25.md).

## What the recheck changed

| Rule | It had rested on | Now |
|---|---|---|
| Stunned units gain Mana (`mana_while_stunned`) | Partly winners (16 to 19 of 20) | **Kept**, seen directly on three units (1) |
| Fighter Attack Speed by stage | A guess, left alone because win odds barely moved | **Changed** to 20, 30 and 30% in stages 4 to 6, from 53 Fighters (1) |
| Wind-up (`attack_windup`) | A guess, left alone for the same reason | **Changed**: a time per champion, not a share of an attack (1, [readings](../vod-fights/windups_in_seconds_2026-12-25.md)) |
| No Attack Speed per Hype level | Cast times, Health and winners (11 to 14 of 17) | **Kept**, time between attacks (1). The Health per level rests on totals (4) |
| No new target after every cast | Deaths and Jinx's damage (4) | **Still out**: with it 232 hits come right and 394 go wrong, first casts 73 closer and 93 further, time between casts 120 and 183 (1 to 3) |
| Staying on the taunter when a taunt ends | Winners (91, 92, 92) and deaths | **Can't be settled**: every readable case fits all three options |

## Rules in the sim

| Rule | Best evidence | Level |
|---|---|---|
| Mana timing: `cast_after_attack`, `cast_after_full`, `mana_lock`, `mana_grants_ignore_lock`, `shield_blocks_mana`, `tank_mana_rounded` | Mana bars, 4 to 17 cases each | 1 |
| `tank_mana_from_damage_over_time` off | Mana bars of two Tanks in three fights, 9 burn ticks big enough to count with nothing else landing (6 more at the edge of rounding), read blind by Codex ([0009](../research/discussion/0009-tank-mana.md)). Toxin and Viral are untested: their ticks round to 0 either way | 1 |
| `mana_while_stunned`, `fighter_attack_speed_by_stage` | Mana bars (above) | 1 |
| `attack_windup_by_champion`, `first_swing_start` | First attacks. For 16 champions the time from the end of a cast to the next attack agrees, to 0.03s, and Codex's blind readings of the swing agree for 8. Olaf and Swain: damage panel, 6 and 8 fights. Amumu and Wukong: Codex, two fights each ([readings](../vod-fights/windups_in_seconds_2026-12-25.md)) | 1 |
| `attack_windup_full_speed` (1.2) | First attacks at different Attack Speeds, held out: usual error 0.031s, 0.044s if a swing always shrinks with Attack Speed. Attacks after casts agree weakly. One value for everyone is assumed | 1 |
| `move_speed_bonus_fighter_assassin` (180) | Places every 0.1s: 132 Fighters and Assassins against 450 Tanks, six recordings, good to about 30 | 1 |
| Cast lengths, and the pause after some casts | When Mana comes back and when the next attack leaves, 556 casts. Thirteen champions corrected, each checked on recordings it wasn't read from ([readings](../vod-fights/fighter_windups_2026-12-25.md)). Ezreal, Lee Sin and Braum are read by Codex ([0008](../research/discussion/0008-cast-lengths.md)); Braum rests on two casts. Lux's and Malzahar's also hold in a blind reading by Codex, which showed Qiyana's pause ([comparison](../research/discussion/0002-from-cast-to-next-attack.md)) | 1 |
| `projectile_speed_by_champion`, `projectile_speed` (10) | Flights of 21 champions' attacks, 1 to 3 each in one fight, and 11 of abilities, read blind by Codex ([0007](../research/discussion/0007-projectile-flight.md)). Damage panels of other fights mostly agree | 1 |
| `attack_windup` (0.33s) and `attack_windup_tank` (0.40s), for the rest | The middle of the champions with a few readings each | 1, weak |
| `durability_stacking`, `panel_counts_overkill`, `ability_crit_roll`, Infernal Idol ignores Armor | Numbers on screen. The first three are one case each | 1 |
| Where Kayn and Briar end when they cast | Kayn, agrim's rule, where his swipe hits the most enemies: 29 of 29 casts where he can hit two, 7 of 9 where he can only hit one. Briar 13 of 20 casts read blind by Codex. Whom Briar picks: the farthest by hexes within 3, 19 of 20, ties a guess ([0019](../research/discussion/0019-where-abilities-land.md)) | 2 |
| Where Lucian, Rakan and Nidalee go when they cast | Lucian, agrim's idea, away from all enemies together: 43 of 48 casts, 4 of them read blind. Rakan and his clones, the free hex with the most enemies beside it: 6 of 6 landings, all in two fights and only with everyone else put where the recording has them, so provisional. Nidalee's second to fourth pounce: 10 of 15 on rounds kept for the test, 4 of 15 before ([0022](../research/discussion/0022-moves-after-the-opening.md)) | 2 |
| Aurora's blink, Zac's spring back, Rell landing on a target that has died | 2, 3 and 2 casts, read blind by Codex (0022) | 2, few cases, provisional |
| After a kill, on to the closest enemy by hexes | About 22 of 24 walks from 4.5 to 10s, read blind by Codex (0022) | 2 |
| `trait_clock_start`, `opening_teleport_at`, `ball_half_width` | Timed or measured on frames | 1 |
| `stun_interrupts_cast` | 9 of 9 stunned casts carried on | 2 |
| `range_multiplier` | Where units stop and walk, 30 fights | 2 |
| `move_order` | 25 of 25 contested hexes, and 13 of 13 within a row | 2 |
| `first_step_waits_for_shorter_way` | 8 of 8, predicted beforehand | 2 |
| `path_direction_order` | Turning for the visitor: blind, 59 of 69 fights. The order itself is weaker: level with the best of 720. Taken at its word at every step, the first direction that lies on any shortest way: 239 of 316 choices between equal ways, 229 before (used to find it), first steps 6 better and 1 worse, and 4 of 5 on unread fights ([0017](../research/discussion/0017-openings-of-two-new-games.md)). On agrim's own units in the Tocker's runs (the first full run, test runs 1 to 7, the K/DA run; exact repeats counted once) it is right for 106 of 120 first steps, 105 before, and 37 of 46 later ones, 29 before. Between a seventh and a quarter of these choices is still unexplained, and in the 23 Tocker's cases nothing tried sets them apart (distance to the target, teammates beside the hex, a teammate taking the other hex, the middle of the board) | 2 |
| `first_target_before_moving` | Against a rule that waits 0.2s and goes by where everyone really stands: right in 23 of 28 disputed openings, read blind ([0020](../research/discussion/0020-first-targets-3.md)) | 2 |
| `attack_waits_for_walker`, `opening_teleport_holds_hex` | 1 to 3 cases each | 2 |
| `cast_resets_attack`, `full_mana_stops_attack` | 14 casts, and 2 | 2 |
| Whom a taunt reaches (Olaf, K'Sante) | Rings in 15 taunts | 2 |
| `first_step_switches` | First steps: 12 fewer right without it, 2 more. Level by 1.0s | 2 |
| `reserve_end_hex` off | Places at 1.0, 2.5 and 4.5s: 14 worse with it, none better | 2, 3 |
| `keep_target_reached` | One case (Swain). Scoring all fights without it moves no more than luck does, so nothing else supports it | 2, weak |
| Gwen's opening dash | 9 of 13 landings | 2 |
| A melee unit walks at once when its target leaps away | 7 of 7 clear cases, read blind by Codex ([0011](../research/discussion/0011-target-leaps-away.md)) | 2 |
| Jax jumps when his Mana is full and his target is more than 1 hex away | agrim's rule. That a jump costs no extra time rests on one jump: damage 0.47s after his last attack, against 0.46 to 0.50 in 8 casts without one (damage panel, 3-3 of the second recording). How far and where he lands are guesses, asked in [0018](../research/requests/0018-jax-casts.md). It is rare, 67 of 5,314 casts in the sim's runs of recorded fights, and moves far fewer readings than luck does | 1, one case |
| Locke lands behind the farthest enemy, not in front | 12 of 14 landings, 10 of 12 in normal games, none held back ([readings](../vod-fights/locke_landing_2026-12-26.md)) | 2 |
| A full targeting tie goes to less Health | 42 of 67 openings, read blind by Codex ([0012](../research/discussion/0012-first-targets-2.md)), and 7 of 10 ties read earlier. Better than a coin, but not the real rule. More gold gets 43 of 58 and isn't clearly better. Of five such ties agrim has judged, it is right in one | 2, weak, failing |
| Bard's wave through most enemies, who gets Rakan's feathers, prismatic Ionic Spark's fans, Seraphine's bonus notes, Nunu's ball | Damage totals | 4, weak |
| `contractKills` (Dr. Mundo) | One heal | 4, weak |
| Pentakill's ghouls hit like a 1-star at every step | Their row in the damage panel, 11 fights: 2,502 in all, 2,456 in the sim, though single fights are off by about a third. In 4-1 of the Kayle game, the one at (5), 290 against 322; 2-star ghouls would do about 480. It isn't certain that the row holds only their attacks | 4, weak |

**How sure each wind-up is.** `node tools/windups.mjs --all` lists every fight behind each. What isn't explained is in the [readings](../vod-fights/windups_in_seconds_2026-12-25.md). An earlier table here held them as shares of an attack. Fighters turned out to need longer ones after all: their Move Speed was wrong, which hid it.

**From Riot or agrim**, and not measured: role Mana, `caster_mana_regen`, `assassin_reduction`, `extra_precision_crit_damage`, `three_star_5_cost_bonus`, `retarget_after_cc`, `untargetable_blocks_damage`. The Manager spotlight's hex, back right from its player's view, is from agrim (December 26, 2026), and all 11 recorded boards that note one agree.

**From a guide or wiki**, and not measured: `move_speed`, `targeting` and its tolerance, Tank Mana from hits (its rounding is measured), `tank_mana_cap`, `mana_overflow`, `attack_speed_cap`, `crit_overflow`, `flat_health_3_star`, everything on overtime.

**Guesses never measured**, some of them only because they hardly moved win odds: `cast_time` for champions without their own, `target_leash`, `leave_hex_when_moving`, `tick_rate`, `attacks_in_flight_hit_untargetable`, K'Sante's taunt length (1.5s), and that a stun during a wind-up loses the attack. Fighter Attack Speed and the extra Move Speed of Fighters were guesses of this kind and turned out wrong, so expect errors here.

## Item guesses to verify

No recorded fight has these items yet. agrim wants the Fishbones one checked. When one shows up in a game, look for what settles it.

| Item | What the sim assumes | What settles it |
|---|---|---|
| Fishbones | A taunted holder attacks only the taunter until the taunt ends, instead of random enemies. agrim is pretty sure: a taunt is crowd control that overrides normal targeting. The app marks it as unconfirmed | Whom a holder attacks while the taunt ring is on them |
| Manager Emblem | A holder standing in the spotlight gets their own 20% of Mana spent | Whether their Mana bar starts at 20% right after a cast |
| Statikk Shiv | It hits the target and the five enemies nearest it (agrim finds this reasonable) | Which enemies lose Health on every third attack |
| Aegis of Dusk | 18% of Magic Resist at stage 1, and 15% more of that for each later stage (minor, agrim: wait for footage) | The number in its tooltip at two stages |

## Summons to verify

The numbers are the game's own (`game-data/data/other_units.json`). These parts are guesses.

| Summon | What the sim assumes | What settles it |
|---|---|---|
| Pentakill's ghouls | They join in the instant of the execute, on that enemy's hex, and can attack at once. Health at stage 3 is halfway between the numbers for 2 and 4 | Request [0015](../research/requests/0015-ghouls.md) |
| The Iron Maiden, Pentakill (7) | She replaces the first enemy executed, and screams once, after her team's fifth kill since she joined | A fight with seven Pentakill |
| Infernal Idol's blast, Rock (5) | Magic damage, 40% less again for every enemy it passes, along the line with the most enemies | A fight with five Rock |
| Infernal Idol's bolts, Rock (7) | Each of the two carries the full 18%, and they hit the two nearest enemies | A fight with seven Rock |

## Dropped rules

| Rule | Dropped on | Level | Look again? |
|---|---|---|---|
| Planning the first step again when the way is blocked, versions (a) and (b) | First steps in 1,403 openings and 387 Tocker's openings, with winners beside them | 2 | Tocker's runs 8 and 9 test it |
| Late units act late | Places at 0.4 to 2.5s | 2, 3 | The same runs |
| Ties go to the lowest percent of Health | 4 of 6 held-back cases, pass mark 3 in 4 | 2 | With new cases |
| Ties go to the unit that joined its team last | 14 of 21 cases, pass mark 90% ([0017](../research/discussion/0017-openings-of-two-new-games.md)) | 2 | With new cases |
| The first target is the closest enemy 0.2s in, Tanks a little closer | 5 of 28 disputed openings, pass mark 75% ([0020](../research/discussion/0020-first-targets-3.md)) | 2 | No |
| Other move orders and path searches | Places in five recordings | 2 | No |
| Later steps from left to right | Places, two cases | 2 | With new cases |
| Evelynn takes the free hex next to her target | One case, and slightly worse scores over 19 fights | 4, 5 | No: later recordings show her on the hex behind it |
| A new target after every cast | Now 1 to 3 (above) | 1 to 3 | No |
| The other two options after a taunt | Nothing that separates them | none | Yes, when a clear case turns up |
