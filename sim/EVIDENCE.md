# What each rule rests on

agrim, December 25, 2026: who wins is not the ground truth for a rule. So every rule here, kept or dropped, is graded by the best evidence it has. The five levels are from a review by Astra that agrim passed on:

1. **Direct observations**: the size of a hit, Mana gained, time between attacks, walking speed.
2. **Single decisions**: whom a unit targets, which hex it steps to, when it casts.
3. **Sequences**: the order of attacks, a chain of steps, time between casts.
4. **Totals**: damage, healing, time of death.
5. **Outcomes**: winner, survivors, Health left.

The further down the list, the more unrelated errors can produce the same number, or hide it.

**To accept or drop a rule**, read the thing it is about from a recording (levels 1 and 2), then run `node tools/mechanics.mjs --before ...`. A clear gain in opening targets, first steps and death times is accepted even if fewer winners come out right (agrim). Level 5 is never a reason, and neither are the sim's own odds: "the sim gives this 12%, so it was an unlikely win" assumes the sim is right. If the recordings can't settle a rule, say so.

**The tool has to be right too** (agrim's review of pull request 53). Its first version reported changes between two identical versions, scored attacks without looking at when they left, and counted opening targets when an enemy hadn't been seen. Its tests (`test/mechanics.test.mjs`) now check that a version against itself shows no change, and that an error of a known size comes out as that size. Before reading a difference, run `--noise`: the same code with other luck moves this much at 40 runs: hit sizes 127 better and 115 worse, first casts 36 and 55, time between casts 64 and 57, deaths 132 and 141, fight length 29 and 18. First steps, places, first attacks and opening targets hardly move. A change no bigger than that says nothing.

Values and sources are in [rules/set19.json](rules/set19.json). The readings behind the December 25 recheck are in [recheck_2026-12-25.md](../vod-fights/recheck_2026-12-25.md).

## What the recheck changed

| Rule | It had rested on | Now |
|---|---|---|
| Stunned units gain Mana (`mana_while_stunned`) | Partly winners (16 to 19 of 20) | **Kept**, seen directly on three units (1) |
| Fighter Attack Speed by stage | A guess, left alone because win odds barely moved | **Changed** to 20, 30 and 30% in stages 4 to 6, from 53 Fighters (1) |
| Wind-up (`attack_windup`) | A guess, left alone for the same reason | **Changed** for 11 champions, plus Neeko (1). First attacks and attacks after casts agree ([readings](../vod-fights/fighter_windups_2026-12-25.md)) |
| No Attack Speed per Hype level | Cast times, Health and winners (11 to 14 of 17) | **Kept**, time between attacks (1). The Health per level rests on totals (4) |
| No new target after every cast | Deaths and Jinx's damage (4) | **Still out**: with it 232 hits come right and 394 go wrong, first casts 73 closer and 93 further, time between casts 120 and 183 (1 to 3) |
| Staying on the taunter when a taunt ends | Winners (91, 92, 92) and deaths | **Can't be settled**: every readable case fits all three options |

## Rules in the sim

| Rule | Best evidence | Level |
|---|---|---|
| Mana timing: `cast_after_attack`, `cast_after_full`, `mana_lock`, `mana_grants_ignore_lock`, `shield_blocks_mana`, `tank_mana_rounded` | Mana bars, 4 to 17 cases each | 1 |
| `mana_while_stunned`, `fighter_attack_speed_by_stage` | Mana bars (above) | 1 |
| `attack_windup_by_champion` | First attacks, confirmed after casts for Alune, Aurora, Malzahar, Mel and Xayah. Jinx's and Ziggs's fit their casts better than 27% does. Bard, Kai'Sa, Kayle and Lucian: first attacks only (below) | 1 |
| Cast lengths, and the pause after some casts | When Mana comes back and when the next attack leaves, 556 casts. Thirteen champions corrected, each checked on recordings it wasn't read from ([readings](../vod-fights/fighter_windups_2026-12-25.md)). Lux's and Malzahar's also hold in a blind reading by Codex, which showed the pause for Evelynn, Qiyana and Vladimir ([comparison](../research/discussion/0002-from-cast-to-next-attack.md)) | 1 |
| `attack_windup` (27%, except for champions with their own) | Seraphine and Tristana, and 5 champions within one reading step of it. Melee units fit it when they walk up first (9 readings, 0.00s off) and are 0.1s late when they start in reach (14), which was taken to mean that Fighters need no wind-up of their own. Codex's reading says they do ([comparison](../research/discussion/0004-first-melee-attack.md)); not changed yet | 1, weak |
| `durability_stacking`, `panel_counts_overkill`, `ability_crit_roll`, Infernal Idol ignores Armor | Numbers on screen. The first three are one case each | 1 |
| `trait_clock_start`, `opening_teleport_at`, `ball_half_width` | Timed or measured on frames | 1 |
| `stun_interrupts_cast` | 9 of 9 stunned casts carried on | 2 |
| `range_multiplier` | Where units stop and walk, 30 fights | 2 |
| `move_order` | 25 of 25 contested hexes, and 13 of 13 within a row | 2 |
| `first_step_waits_for_shorter_way` | 8 of 8, predicted beforehand | 2 |
| `path_direction_order` | Turning for the visitor: blind, 59 of 69 fights. The order itself is weaker: level with the best of 720 | 2 |
| `first_target_before_moving`, `attack_waits_for_walker`, `opening_teleport_holds_hex` | 1 to 3 cases each | 2 |
| `cast_resets_attack`, `full_mana_stops_attack` | 14 casts, and 2 | 2 |
| Whom a taunt reaches (Olaf, K'Sante) | Rings in 15 taunts | 2 |
| `first_step_switches` | First steps: 12 fewer right without it, 2 more. Level by 1.0s | 2 |
| `reserve_end_hex` off | Places at 1.0, 2.5 and 4.5s: 14 worse with it, none better | 2, 3 |
| `keep_target_reached` | One case (Swain). Scoring all fights without it moves no more than luck does, so nothing else supports it | 2, weak |
| Gwen's opening dash | 9 of 13 landings | 2 |
| A full targeting tie goes to less Health | 2 cases for, 2 against, then 5 of 6. A tendency, not settled | 2, weak |
| Bard's wave through most enemies, Rakan's feathers, prismatic Ionic Spark's fans, Seraphine's bonus notes, Nunu's ball | Damage totals | 4, weak |
| `contractKills` (Dr. Mundo) | One heal | 4, weak |

**How sure each wind-up is.** For Malzahar, Mel, Alune, Aurora, Neeko and Xayah, and 8 champions near 27%, the attack after a cast gives the same wind-up as the first attack to within 5 points ([readings](../vod-fights/fighter_windups_2026-12-25.md)). The table is about first attacks. Held out means: set from the other recordings only, then checked on this one.

| Champion | Fights read | Recordings | Held out: closer / further than 27% | First casts in unread fights | |
|---|---|---|---|---|---|
| Kayle | 7 | 2 | 7 / 0 | 9 of 9 closer | Solid |
| Kai'Sa | 19 | 4 | 16 / 1 | 1 closer, 2 further | Solid |
| Bard | 10 | 3 | 9 / 0 | 1 of 10 closer, none further | Solid |
| Jinx | 9 | 3 | 9 / 0 | 4 closer, 1 further | Solid |
| Lucian | 12 | 3 | 9 / 0 | no change | Solid |
| Mel | 7 | 4 | 7 / 0 | 10 closer, 1 further | Solid |
| Malzahar | 5 | 2 | 5 / 0 | 6 closer, 3 further | Solid |
| Neeko | 8 | 2 | 7 / 1 (than 43%) | not checked | Solid |
| Alune | 6 | 4 | 5 / 1 | 1 closer, 1 further | **Needs more**: first casts don't back it |
| Aurora | 7 | 2 | 1 / 3 | 4 closer, none further | **Needs more**: only two players |
| Ziggs | 8 | 3 | 4 / 3 | 9 of 9 closer | **Needs more**: readings from 15 to 71%. That it is late is sure, the number isn't |
| Xayah | 11 | 3 | 1 / 2 | 1 further | **Needs more** for the first number. That her two attacks take turns is sure, over 60 attacks |

Taken back out after the review: Draven, Samira, Lux, Miss Fortune and Yunara. Their readings differ from 27% by at most one step of the bar reading (0.03s). Out from the start: Zoe, Ezreal and Lulu. Zoe and Ezreal do attack late when held out, but their first casts then come out wrong, which isn't explained.

**From Riot or agrim**, and not measured: role Mana, `caster_mana_regen`, `assassin_reduction`, `extra_precision_crit_damage`, `three_star_5_cost_bonus`, `retarget_after_cc`, `untargetable_blocks_damage`.

**From a guide or wiki**, and not measured: `move_speed`, `targeting` and its tolerance, Tank Mana from hits (its rounding is measured), `tank_mana_cap`, `mana_overflow`, `attack_speed_cap`, `crit_overflow`, `flat_health_3_star`, everything on overtime.

**Guesses never measured**, some of them only because they hardly moved win odds: `projectile_speed`, `cast_time` for champions without their own, `target_leash`, `leave_hex_when_moving`, `move_speed_bonus_fighter_assassin`, `tick_rate`, `attacks_in_flight_hit_untargetable`, K'Sante's taunt length (1.5s), and that a stun during a wind-up loses the attack. Fighter Attack Speed was a guess of this kind and turned out wrong, so expect errors here.

## Dropped rules

| Rule | Dropped on | Level | Look again? |
|---|---|---|---|
| Planning the first step again when the way is blocked, versions (a) and (b) | First steps in 1,403 openings and 387 Tocker's openings, with winners beside them | 2 | Tocker's runs 8 and 9 test it |
| Late units act late | Places at 0.4 to 2.5s | 2, 3 | The same runs |
| Ties go to the lowest percent of Health | 4 of 6 held-back cases, pass mark 3 in 4 | 2 | With new cases |
| Other move orders and path searches | Places in five recordings | 2 | No |
| Later steps from left to right | Places, two cases | 2 | With new cases |
| Evelynn takes the free hex next to her target | One case, and slightly worse scores over 19 fights | 4, 5 | No: later recordings show her on the hex behind it |
| A new target after every cast | Now 1 to 3 (above) | 1 to 3 | No |
| The other two options after a taunt | Nothing that separates them | none | Yes, when a clear case turns up |
