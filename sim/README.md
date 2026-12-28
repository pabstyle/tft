# TFT combat simulator

New here? [STATUS.md](STATUS.md) has where things stand, the open problems in order, and what was already tried.

Plays a board against a board, many times, and shows the spread of results. Plain JavaScript, no installs beyond Node 20. The same engine runs on the command line and inside the board editor page.

**Checked against five real fights so far** (`fights/real/`), and partly tuned on those same fights. Until more are in, treat the odds as untested.

    node sim.mjs fights/example.json                       # 1,000 runs, about 3 seconds
    node sim.mjs fights/example.json --replay out.html     # also save a page that plays the fight
    node sim.mjs fights/example.json --rule cast_time=0.4  # try a different rule
    node sim.mjs fights/example.json --json                # for other code to read
    node ../app/build.mjs                                  # the app, with the board editor (--patch, --fight)
    npm test                                               # all tests, about 20 seconds
    node tools/mechanics.mjs --before origin/main          # before and after a change, from single hits down to winners: use this to accept or drop a rule
    node tools/mechanics.mjs --trusted                     # the main score alone: what agrim judged, from all games
    node tools/evidence.mjs                                # the proven rules (none yet), and every rule to read again because its entry, readings or code changed
    node tools/evidence.mjs --impact targeting             # everything built on a rule or a reading, so it is known what falls with it
    node tools/rival_targets.mjs                           # which targeting rules agrim's judged targets can tell apart. Runs no fight
    node tools/rules_table.mjs                             # writes RULES.md, what every rule rests on, from rules/evidence.json
    node tools/mechanics.mjs --noise                       # how much moves by luck alone, to read a before and after against
    node tools/mechanics.mjs --first                       # the first thing that goes wrong in every recorded fight
    node tools/mechanics.mjs --games                       # the same for games 15 and 16, read hex by hex by Codex. Goes with --before, --noise and --first
    node tools/mechanics.mjs --games --follow              # the same with every cast, death and place at 4.5s that was read as recorded. The sim still picks targets, walks, stuns and moves units
    node tools/attack_gaps.mjs OUT.csv FOLDER=BARS         # time between attacks, from Mana bars
    node tools/windups.mjs --role Fighter                  # how late each first attack is, standing or after walking, and the wind-up it gives in seconds
    node tools/walk_speed.mjs                              # how fast units walk in the recordings, by role
    node tools/cast_gaps.mjs                               # when casts end and the next attack leaves, recorded and in the sim
    node tools/sensitivity.mjs                             # how far each guess moves win odds. Not a measure of what to check first
    node tools/contested.mjs                               # who wins a hex two units both need, in the recordings
    node tools/later_races.mjs                             # the same for later steps, once both are walking
    node tools/reaction.mjs                                # how old is the board a unit decides on, and how long it waits
    node tools/setting_off.mjs                             # when each unit sets off: do they decide one after another or all at once

## A fight file

See `fights/example.json`. Each side lists `champion`, `star`, `items`, `row` (1 is the front) and `col` (1 is that player's own left). `consumables` lists the stat boosts used on that champion, such as `["Joyous Charm", "Health Booster"]`. `arena` is `home` or `visitor`: whose arena the fight is on, seen from side `a`. It turns the walking rules around, and without it each run picks one at random. Use `tockers` for Tocker's Trials, where agrim is at home and the enemies choose between equal ways differently. Also `patch`, `stage`, `level`, and `augments` by name (what each does in a fight: [AUGMENTS.md](AUGMENTS.md)). `options.stored` holds how far an augment that grows between rounds has got, such as `{ "Heart of Steel": 6 }`, and `others` holds Training Dummies and The Tower. `options` can hold `hype` (Hyperpop's stored Hype, which raises Kobuko's Health; Hype levels do nothing in a fight), `gold` (the bank at the start, for Gambler's Blade), `biases` (Heartsteel, such as ["Kayn"]) `trueDamageSide` ("A" or "B") and where Beach Pop's `instruments` and Rock's `idol` stand, such as [{"row": 2, "col": 4}] and {"row": 4, "col": 1}. Those two come with their trait and only with it: without a hex the sim picks one (`traitSummons` in `src/setup.js`), and without the trait the hex is ignored.

To check a real fight, add what the VOD showed. Any part can be left out:

    "vod": {
      "winner": "a", "seconds": 24.5,
      "survivors": { "a": ["Sett", "Ziggs"], "b": [] },
      "damage": { "a": { "Ziggs": 3100 } }, "casts": { "a": { "Ziggs": 6 } }
    }

If the recording shows who someone attacked first, add `"first_attack": { "a": { "Katarina": "Nasus" } }` to `vod`. The comparison then uses only runs that opened the same way.

The run then says how much of the simulated spread looks like the VOD. Under 5% is flagged as unlikely to be fight randomness, which means a rule or a champion is probably wrong. With many facts checked at once, expect the odd false flag, so look for the same miss in several fights.

## How it's put together

| Part | Where | What it does |
|---|---|---|
| Patches | `patches/` | Frozen numbers for each patch. A fight names its patch, so old VODs keep working. |
| Rules | `rules/` | How fights work, versioned apart from the numbers. Each rule is marked `riot`, `player` (agrim), `reported`, `measured` (timed in a real fight), `inferred` or `guess`, with its source. |
| Targeting | `src/targeting.js` | Every version of targeting, by name. A rules file picks one. |
| Champions | `src/content/champions.js`, `champions_mid.js`, `champions_high.js` | One entry each, for all 94: how complete each one is stands in [ABILITIES.md](ABILITIES.md), which is made from their `notes`. The first file holds the one-costs and those timed frame by frame, the second the other 2- and 3-costs, the third the 4-costs and up. `kit.js` has shared helpers. A trait only one champion has is built into that champion (`ownTrait`). No `time` on a cast means its length hasn't been read from a recording and the usual 1.1s applies. |
| Stand-ins | `src/content/standin.js` | Not used by any 19.2b champion now. Kept for champions a new patch adds: it reads a simple ability from the tooltip until they get their own code. |
| Items, traits | `src/content/` | All completed items and most traits. Artifacts are added as fights need them; the run output names any that only give their stats. |
| Engine | `src/engine.js` | Movement, targeting, attacks, mana, damage, status effects. Logs every event with its time. |
| Batch and compare | `src/batch.js` | The spread of results, and where a VOD sits in it |
| Editor and replay | `../app/` | The Simulator tab of the app. See its README. |
| Icons | `assets/` | Made by `tools/make_icons.py` from Riot's Data Dragon. Three items without an icon show letters. |

Every run lists what was simplified. `champion_facts.md` holds what agrim has said about particular champions.

## Each new patch

1. Rebuild `../game-data`, then `node tools/freeze_patch.mjs 19.3`.
2. If the notes change how fights work, add a rules file that `extends` the last one and pass `--rules <id>` when freezing.
3. If an ability works differently, turn its entry into a list of `{ since: '19.3', ... }`.
4. Remake the icons with `python3 tools/make_icons.py 19.3 <Data Dragon version>` (needs Pillow), then `node ../app/build.mjs --patch 19.3` and update the page.
5. Run the tests. They load every champion, item and trait, so a renamed number shows up.

Only 19.2b is saved so far. An earlier patch needs its own frozen file before its VODs can be used.

## The five real fights (agrim's game, December 22)

All in `fights/real/`. agrim confirmed the units in each. Usual values, with 2-2, 2-5 and 3-1 limited to runs that opened as the real fight did (`first_attack`):

| Round | Length: real, sim | Team damage: real, sim | Biggest miss |
|---|---|---|---|
| 2-1 | 21.6, 20.0 | 4,339, 4,110 | Katarina dies in only 26% of runs. She died at 20.8s |
| 2-2 | 23.8, 23.9 | 4,008, 4,283 | Viego and Renekton about 90 high |
| 2-3 | 12.6, 14.6 | 3,129, 3,200 | Malzahar dies at 14.5s, really 12.6s. In the 24% of runs where Katarina and Renekton go to him and the other two to Karthus, as really happened, it is 12.6s |
| 2-5 | 24.5, 23.9 | 7,350, 6,920 | Renekton's second cast is 0.8s late, and Karthus's third is 0.8s early |
| 3-1 | 18.7, 18.3 | 5,767, 5,740 | Renekton about 380 high, Karthus about 300 low, mostly from openings that differ. See the matched run |

The winner is right in all five, but agrim won all five and the sim gives them 100% or close to it each time, so that says little about close fights. Cast times and several abilities were set from these same fights.

**Matched runs** (agrim's idea). `node sim.mjs fights/real/2026-12-22_3-1.json --match` forces the luck the recording shows and lines the fight up with it event by event. `vod.luck` holds that luck: `first_to_hex` is a list of [winner, loser] for contested hexes, and `attack_crits` has one digit per basic attack (1 crit, 0 not, ? not read). `vod.events` lists what was seen as [unit, kind, target, seconds, amount], with kinds attack, hit (ability), cast and death. Everything unread stays random. It also prints how often the sim has that luck by itself, so luck it almost never has still counts against it. Only force things that are random in the game: never a target or a cast. Start from the first event that parts (`>`), since later ones may only follow from it. 2-5 and 3-1 have events so far.

In the matched 3-1 the deaths are Lillia 12.6 (really 12.8), Katarina 14.4 (14.3), Jax 15.6 (15.7), Renata 16.9 (17.1) and Syndra 18.7 (18.4). That run was used to fix Renata, Karthus's attack speed in flight and Syndra's bounce, so it can't also prove them. 2-5 wasn't, and got closer too. Still off in 3-1: Swain casts 0.8s early, and Renekton's first spin does 171, really 178.

**2-6, the first blind test.** Predicted before the result was sent: see `predictions/2026-12-22_2-6.md`. Winner, survivors and four of five death times were inside the predicted ranges, but Evelynn landed on the wrong hex. That is fixed: she goes for whichever of the two hexes behind the target is most in line with her, and stays put if it's taken. 2-6 has been used since, so it's no longer blind.

- What the readings from it changed: Evelynn attacks 0.35s sooner when her teleport lands than when she stays put, and her cast takes 0.35s. Syndra's two attack animations have different wind-ups (25% and 36.5% of an attack) and take turns, starting over after a cast. Katarina's spin lands as her Mana empties and her strike 0.85s later. A full targeting tie goes to the enemy with less Health left (two cases, both Gragas over Lillia).
- A matched run can copy a landing hex with `vod.luck.teleports`, such as `{"a:Evelynn": "b r2c3"}` (agrim's idea). It only picks between hexes the sim could land on, and the share printed next to it is how often she lands there anyway. In 2-6 that is 100%, so the wrong hex was a wrong rule and not luck. It is a coin flip only when both hexes behind the target are equally in line.
- Damage over time gives Tanks no Mana (now explained by rounding, see `tank_mana_rounded`). With Toxin on her, Annie's Mana grew only by her own attacks: 25, 30, 34, 40, 45, then flat, and 52, 60, 70, 78, 80 once she was hit directly. The sim now gives 25, 30, 35, 40, 45, 54, 59, 70, 78, 80. Before, each Toxin tick gave a little, so she and Yamataka's Lillia cast 2s early. It also puts Renekton's second cast in 3-1 at 10.1s (10.1).
- Gragas's near miss. He really dropped to about 35 Health at 7.65s and lived to 10.8s. The sim matches his Health within about 2 points up to 9.0s, then ends about 5 low and he falls to Katarina's second spin at 10.1s. The gap is one attack by Badger's Lillia, at about 9.1s in the sim. Really it was due at 9.27s and Evelynn's second cast killed her at 9.23s (read frame by frame), so it never landed. With that attack taken out as an experiment (not in the sim), he gets past 10.3s in 93% of runs instead of 8%.
- Timings that were wrong and are fixed, from the same readings:
  - After a cast the next attack is ready at once (`cast_resets_attack`). Evelynn attacks 1.00 to 1.07s after her last attack instead of the normal 1.17, Neeko 1.25 to 1.32 instead of 1.45. Evelynn's five casts in 2-5 now come at 4.9, 9.5, 12.9, 16.7 and 21.3s, and really came at 4.9, 9.5, 12.9, 16.7 and 21.3.
  - Instant abilities land in the frame the cast starts, 0.23 to 0.27s after Mana fills. The sim took 0.33s. A unit that had been waiting also got its second attack one frame early.
  - Neeko's streams hit 0.53, 0.74 and 0.94s after her Mana empties, and she gains no Mana until the last one. Her casts in 2-5 are at 5.2, 10.9, 15.9 and 21.5s (really 5.1, 10.7, 15.8 and 21.4).
  - Lillia's heal comes 0.06s after her Mana fills, before the bar empties, and her strike 0.77s after the heal.
  - Gragas swings slowly: his attack lands about 0.9s after it starts (first hits in 2-5 and 2-6). Only read for him.
- Lillia's attacks land after 24% of an attack, about 0.1s sooner than the usual wind-up. The clocks of the three recordings differ by up to 0.1s, so this was measured from Syndra's first launch in each fight. A rule that nobody swings for the first 0.13s was tried and dropped, because the clocks explain the same readings and it made Syndra's fourth cast in 2-5 1.1s late.
- The clocks: the round timer flips from 0 to 30 at 0.07s (2-5), 0.17s (2-6) and 0.03s (3-1) on the clocks the events were read with. `vod.clock_start` lines them up, and `--match` subtracts it. The fight itself seems to start about 0.1s before the flip (0 to 0.15s fits). A shorter wind-up for everyone, which a fight starting exactly at the flip would need, put Syndra's second cast in 2-6 1.4s early.
- Adaptive Helm also raises the starting Mana other items give. Renekton's bar opens at 83 to 84 in 2-5 and 3-1: 60, plus Protector's Vow's 20 times 1.15. The sim had 80, which made his first cast late. His Mana also empties about 0.18s after the cast begins (`barEmpties`).
- Renekton's attack lands 39% into the swing (first two hits in 3-1 now 0.9 and 2.1s, really the same), and he is free about 0.6s after his spin lands. Without the second part he turned to Karthus instead of Malzahar in 2-3, and that fight never ended near 12.6s.
- Still open: Mana Tanks get from being hit. Holding each one back from casting and comparing with when the bar really fills (`full`), Badger's Lillia in 2-6 has 101 of 100 Mana at that moment (99 to 103), so she is within about 1 Mana, and which of Neeko's beams fills her is down to luck. Enemy Lillia in 3-1 is within about 1 too, once Renekton's fourth hit and her own attack, both under 0.2s late, are counted. In 2-5 she is about 4 short of 92, and agrim's Illaoi is about 3 over (he fills one attack early, so he casts 1s early) although his Health matches within 4 points up to 11.0s. One is hit only by Renekton, the other by 20 small hits, so no change to the two shares (1% before armor, 3% after) fixes both without breaking 2-6 or 3-1.
- Tried and dropped: a crit's extra damage giving no Mana. It fills Lillia at the right beam in 2-6 in nearly every run, but Gragas there and Lillia in 3-1 then cast 0.3 to 0.4s later, further from the recording.
- Read since, jump by jump: agrim's Illaoi gets 7.5 to 7.8 Mana from Evelynn's burst and 3.4 from each of Neeko's beams, like the sim, but only about 1.0 to 1.1 from Neeko's and Annie's attacks (the sim gives 1.4 to 1.5). "Attacks give only the 3% part" would fit him, but not the others. Renekton's attacks give Lillia 2.7 in 2-5 (sim 2.4, that rule 1.6), Badger's Lillia gets 23.3 from being hit between 1.23 and 5.37s in 2-6 (sim about 24 without crits), and Gragas needs more than 3% too. So the rule stays, and Illaoi casting 1s early in 2-5 is open. Single jumps are only good to 0.2 to 0.3.
- The wiki's rule (agrim, 2026-12-23) is the one the sim already uses: 1% before armor, 3% after, 42.5 at most per hit. The page names no patch for it. It lists Set 19 items, and the notes for 16.1, 17.1 and 19.1 don't mention a change (18.1's couldn't be opened). Against 24 single readings: Badger's Lillia 28.4 read, 29.0 by the rule; Illaoi 28.9 read, 31.9 by the rule. His own attacks read 4.2 and 4.7 on the same bar where 5 is known, so his readings run about 10% low and most of that gap is the reading. 3% alone (21.7 and 19.7) and an older 1% and 7% (60.8 and 55.3) don't fit.
- He still has to be slightly over in the sim: he really missed filling at 7.07s, so hits gave him less than 35 by then, and the sim says about 36.5.
- Can't be told apart yet: whether the 1% part counts crits (the sim counts them; the misses are 0.42 and 0.41 Mana on average), and the cap, since the biggest hit in these fights gives about 17.
- What would settle it: Illaoi's bar in a stretch where only attacks hit him in another fight, or a recording of a Tank with a clear bar hit by one attacker. Until then Gragas usually dies at 10.1s in 2-6.
- The stage matters in 2-5 (agrim saw Karthus miss his last attack on Evelynn, walk to Neeko, attack and then cast). With the real opening, that happens in 75 of 75 runs at stage 3 or 4 and in none at stage 2, the fight's own stage, where he lands it and the beam ends on Neeko. Evelynn is a Fighter: 10% Attack Speed instead of 5% speeds up her whole fight, and she dies at about 22.0s instead of 23.1s (really 23.6). It was the same before the December 23 timing changes. Copying a team on the page now takes the stage with it.
- **Tanks' Mana from a hit is rounded in two parts** (`tank_mana_rounded`, inferred 2026-12-23): 1% of the damage before resists and 3% after are each rounded to a whole number, exact halves down. Found from the enemy Lillia being about 2 Mana short in 2-5. Checked against single hits read earlier: Neeko's, Annie's and Evelynn's attacks on Illaoi give 1 (read 1.0 to 1.1), Annie's and Gragas's on Lillia 1 (1.1, 1.2), Renekton's on Lillia 3 (2.7), his spin 12 (12). Misses: Evelynn's burst on Illaoi is 7 (read 7.5 to 7.8) and Neeko's beams 3 (3.4). It also explains Toxin giving no Mana, since every tick rounds to 0, so the special rule for damage over time is off. With it Lillia casts at 7.8 and 19.6 in 2-5 (really 7.7, 19.5), Illaoi at 8.4 (8.3) and Swain at 8.7 in 3-1 (8.7).
- Other fixes from the same check (2026-12-23), all read from the recording: Evelynn's burst reaches a unit two hexes away (it hit Renekton behind Illaoi three times in 2-5). Frontman's bigger bonus counts before the first ability lands (Renekton's first spin is 251 in 2-5 and 178 in 3-1; the sim had 239 and 170). Lillia heals 0.06s after her Mana fills even when her own attack fills it. Renekton's bar empties as his cast starts, and his next attack lands 2.03 to 2.10s later. Karthus's first attack launches at 0.6s, his first beam lands 0.88s after his Mana empties, a recast 1.41s after that, and Mana comes back 0.2s after the last beam. Beach Pop's and K/DA's clocks run 0.1s behind the fight (`trait_clock_start`). Syndra's cast is 1.69s.
- Matched 2-5 after all this: 31 of 32 events are inside the sim's range. Karthus still usually lands four attacks on Evelynn, not five: she dies at about 23.2 (really 23.5) and his fifth lands at 23.5. The reason left is Renekton's third cast, 0.4s early here, as is his second in 3-1. After a cast he has about 3 Mana too much: the first Mana read after a cast is about 6, 6 and 4, while the sim gives him both the Mana gained past full and the Beach Pop payment, about 9. Turning off either for everyone breaks Karthus or Syndra, so nothing was changed.
- 2-2 usually lasts 24.9s since Renekton's swing and cast changed (24.0 with either one alone, really 23.8). The end is a few separate last blows about a second apart, and the middle run moved from one to the next. His first cast there (4.3, really about 4.5) and damage (618, really 548) both got closer, and no other champion's timing is involved.
- Renata's late death came from that. In the runs of the same experiment where Gragas falls to Katarina's second strike like he really did, the usual deaths are Katarina 13.0 (12.7), Syndra 16.8 (16.65) and Renata 18.9 (18.65). Without it Renata usually dies at about 20.7s.

**K/DA's cheaper casts stack.** The trait fires at 0 and again at 8s, and the 8% Mana cut comes both times. agrim's Illaoi died 1.5s late in 2-5 because Evelynn's third cast, which kills him, was late. Her five real casts are 4, 4, 3, 3 and 4 attacks apart. One 8% cut (36.8 Mana) can't give that, and neither can rounding it down to 36, but a second cut at 8s (33.9) does. It also puts Lillia's casts at 8.0 and 19.7s (really 7.7 and 19.5) and Gragas's at 8.7s (8.7). Confirmed from the Mana bars in 2-5 and 2-6 (the same enemy board): just after 8s every K/DA bar steps up by about 9% with no attack landing, Annie's (not K/DA) doesn't, and Evelynn's is flat between attacks, so she has no hidden Mana regeneration. There is no third cut at 16s. Whether the cuts multiply or add is too close to read; the sim multiplies. In the matched run Illaoi now dies at 13.3s (13.0). Neeko's third and fourth casts are 0.5s early. Illaoi's own cast is 1s early because he fills exactly to 90 Mana off a few enemy crits, which weren't read, so that may be luck.

**Which target a unit keeps.** In 3-1 Swain set out for Katarina, Lillia (a Tank) stepped next to him, and he stayed on Katarina. So a unit's first step goes for the target it picked before anyone moved, unless an enemy has come into reach first, and once its target is in reach it stops re-picking (`keep_target_reached`). One case.

**When Mana comes back.** Syndra's cast times in 2-5 and 3-1 (seven casts, timed to one frame) fit one set of rules and none of the others tried: a cast starts 0.23s after the Mana fills (`cast_after_full`), her regeneration waits until the cast is over (1.9s for her), Mana past the maximum carries over, and Beach Pop's 5 Mana every 3s arrives even during a cast (`mana_grants_ignore_lock`). In 2-5 the sim now has her casting at 3.3, 7.8, 12.2, 15.5 and 19.8s (really 3.2, 7.6, 12.0, 15.4, 19.8). The lock is the whole cast for everyone (`mana_lock` is 0, it used to be at least 1s): Renekton 1.6 to 1.85s and Renata about 1.2s were read directly. A grant that arrives during the lock is paid when it ends. When Mana fills while an attack is being wound up, the attack is dropped and the cast starts (`full_mana_stops_attack`, seen twice).

**Why the sim fights end early** (2-1 and 3-1, by about 2s). Only partly explained. With the cast times read from the recording (see `../vod-fights/README.md`):

- agrim's units mostly cast and attack at the right pace in 2-5, so they aren't simply too fast there. Karthus was too fast and is fixed: he stays casting until each beam lands, so a recast costs him about 1.4s (6.0 and 14.4s in the sim, really 6.1 and 14.7).
- Casters opened on the wrong unit. The sim let enemies step first and then picked targets. Everyone now picks before anyone moves (`first_target_before_moving`), so Annie dies at 7.2s in 2-5 (really 7.1) and Gragas at 15.6 (really about 15.8).
- Evelynn's casts were too far apart. The 1s Mana lock after a cast is too long for her and for Camille, so both now have 0.5s. Her casts are 4.9, 9.7, 14.5, 18.4 (really 4.9, 9.5, 12.9, 16.6, 21.3). agrim's Illaoi now dies at 14.7s (really 13.0), and his Health is within 2 points of the recording at 3, 6, 7.5, 9 and 11s. It is about 15 points high at 5, 9.5 and 11.5s, because Evelynn's casts land a few tenths of a second later than they really did, and the third 1.4s later.
- Evelynn's teleport was wrong (agrim spotted it). She landed on any free hex around her target. The recording shows her taking only the hex straight behind the target, and staying on her own hex when it is taken. The sim now does that (`opening_teleport_at`): she vanishes at 0.1s, is back at 0.4s, and doesn't walk in between. It lands her correctly in the four other openings read from the recording. In 2-5 Illaoi steps up to her and Renekton is on the hex behind him, so she stays put. That moved 2-5 from 20.9s to 21.9s. Only 2-5 shows a taken hex. It would also fit if she aimed at Illaoi's starting hex with the Bongos still blocking, but agrim says instruments are gone before units pick a path. A second blocked opening would settle it.
- Karthus picked Lillia after Annie died in 46% of the matching runs. In the recording he goes Annie, Gragas, Evelynn (agrim confirmed). Gragas and Lillia are a true tie then: both Tanks, 3 steps and 2.65 hexes away. The sim now settles a full tie by previous target, then the enemy furthest forward. Previous target has to come first, or Illaoi leaves Annie for Lillia at the start, which he didn't. "Furthest forward" rests on this one tie, so treat it as a guess.
- A Karthus recast now has no range limit. In 3-1 his recasts hit Renata and Syndra from his starting hex.
- Renekton's cast was too short, the biggest single cause found so far. In 2-5 his hit lands 1.0s after his Mana empties and his next attack lands 2.1s after, three times out of three. The sim had 0.5s in all, so he fitted in extra attacks. With 1.8s, 2-5 lasts 24.5s (really 24.5) and 3-1 lasts 17.3s (really 18.7). Cast times are now read from the recording for Swain, Illaoi, Zoe, Viego, Evelynn, Lillia, Neeko, Camille, Jax, Malzahar, Syndra, Karthus and Katarina (0.4 to 2.5s). Swain and Malzahar rest on one cast each. Everyone else still has the guessed 0.5s, which is probably too short.
- Syndra's bounce goes to the farthest enemy behind the target, not the nearest: all five in 2-5 went to Neeko at the back. That is a guess from one fight.
- Lillia dies at 18.2s in 2-5, really 21.2. She really healed a second time at 19.1s.
- Syndra's attacks were fine: 1.07s and 0.95s apart, as in the sim (an earlier 1.2s reading counted only the longer of two alternating gaps; agrim confirmed her base of 0.75). Her cast was too short. She strikes the ball 1.0s after her Mana empties and next attacks at 2.0s, with Mana coming back from about 1s. Her 2-5 casts are now 3.0, 7.4, 11.7, 15.0, 19.4 (really 3.3, 7.7, 12.0, 15.5, 19.8). In 3-1 they are still off: 3.4, 6.0, 10.1, 13.3 (really 3.2, 7.2, 11.3, 15.2). This did not make the fights longer, and Lillia dies at 17.1s.
- In 3-1 Renekton casts at 2.3, 8.5 and 14.4s, really 2.4, 10.1 and about 17. Swain casts at 12s, really 9. So the enemies probably hit Swain more and Renekton less than in the sim.
- Not the cause in earlier tests: projectile speed, crits, who takes the contested hex.

Sim damage counts overkill (`panel_counts_overkill`), as the in-game panel does: in 2-3 the enemies had 2,950 Health and the panel showed 3,129.

**Shots that can be blocked.** Zoe's ball and Elise's web fly across the board (`S.ball`) and hit the first enemy they touch at that moment, so someone can walk into the path or out of it. Zoe's is set from four casts in agrim's game: thrown away from her aim at once, back over her after 1.15s, then about 11.5 hexes a second. It hit Jax 0.55 hexes off its line and passed Evelynn 0.71 off it, so it touches anyone within 0.6. In 2-5 it hits Evelynn for 196 (really 195) and then Neeko for 470 (really 470). How far back it goes (3.5 hexes) is an estimate, and where it goes after a kill is a guess. Elise's web uses guessed numbers.

**How far units reach, how they walk, and who gets a contested hex.** Rebuilt December 24 from agrim's Tocker's Trials test runs and every unit's path in the first 5 seconds of about 90 fights. The rules, the evidence for each and what didn't work are in [STATUS.md](STATUS.md#how-units-move). `tools/paths.mjs` compares any version with the recorded paths.

## What's known and what isn't

**Don't use this table to decide what to check.** It ranks guesses by win odds, and one that it ranks low, Fighter Attack Speed, turned out to be wrong when it was measured ([EVIDENCE.md](EVIDENCE.md)). It was also made before the changes above. Changing one guess at a time on 8 close one-cost boards (600 runs each) moved win odds by, on average:

| Guess | Tried | Points |
|---|---|---|
| Mana lock after a cast (1s) | 0.5s, 1.5s | 14, 11 |
| Projectile speed (10 hexes/s) | 6, 20 | 6, 5 |
| Fighter Attack Speed at each stage | two other curves from 5% to 30% | 6, 5 |
| Attack wind-up (30% of an attack) | 15%, 45% | 5, 5 |
| Cast time (0.5s) | 0.25s, 1s | 4, 3 |

Everything else moved them by 3 or less, and about 2 is noise. Those boards had few stuns, tanks with small mana hits, and no dashing carries, so this ranking can change on bigger boards.

Overtime: TFTips' chart looked wrong next to its own "10% per second" rule. They match if the first 10% lands the moment overtime starts, so that is what the sim does.

**Six blind fights (agrim's game of December 23).** Predicted before any result: `predictions/2026-12-23_six_fights.md`. The sim favoured the real winner in five of six, all five at 0% or 100%. The miss is 3-1 (13%, agrim won), which left out Illbeats. With Illbeats in Health, which the recording confirms, it is 29% (77% if it were in Attack Damage). Death times read so far: 2-2 four of four inside the range, 2-3 five of six (Illaoi lives longer than the sim says).

Illbeats: a fight can give the mix as `"options": {"mixer": {"health": 10, "ad": 0, "ap": 0}}`. Without it, Decibels fill Health first, then Attack Damage, then Ability Power.

**What the six fights showed in detail** (all read 2026-12-23, `vod-fights/blind_2026-12-23/RESULTS.md`; times there are 0.1s behind the sim's). Predicted before seeing anything, 28 of 42 deaths, 40 of 65 damage totals and 62 of 146 cast times were inside the 90% range (2-3 counted for both record sides). 2-2, the fairest, had all four deaths and six of eight damage totals inside.

- The 0.5s default cast time was too short for every champion that used it. The gaps between casts give Senna 1.0, Qiyana 0.75, Ezreal 1.2, Draven 1.3, Samira 1.1, Lux 1.5, Varus 0.75 and Kayn 0.65, so those are set, and the default is now 1.1.
- Gnar's bar empties 0.35s after his rock leaves. Only the time shown was wrong.
- Kai'Sa has her own code now: missiles every third attack, 15% Attack Speed per cast. Which enemies the missiles pick is a guess.
- With those changes 121 of 151 cast times fall inside. That isn't a prediction, since the fixes came from the same fights.
- Prodigies now get the team's 1 Mana a second on top of their own (2 with Prodigy (2)). With it Neeko's five casts in 3-1 all land within 0.4s of the recording. Her bar was read as gaining about 1 a second more still, but that would cast too early.
- The Infernal Idol is in (he stands where `options.idol` says, or where the sim puts him). His star level is the trait's step (seen in 3-2 and 4-2), his Health is a guess. K'Sante is partly built.
- Open: K'Sante (3-3) and Lillia (2-5) die much earlier than in the sim, Illaoi (2-3) later. 3-2 is the worst fight, but the Infernal Idol and the items given during it are missing.

### All champions built (December 23)

agrim asked for real abilities before more blind tests. All 94 champions now have their own code. The numbers come from the patch data, and `test/sim.test.mjs` checks one cast of eleven of them against the ability text. These have timings read from the December 23 recording: Akali (True Damage), Yasuo, Yone, Alune, Miss Fortune, Draven, Yorick, Vayne, Rell, K'Sante, Leona, Shyvana, Braum, Amumu, Xayah, Vi, Aphelios, Twisted Fate and Ekko. A champion without a comment about a recording has a guessed cast length (1.1s unless its text gives one).

On the first six rounds of that game, which are no longer a fair test: 29 of 42 deaths, 47 of 66 damage totals and 130 of 153 cast times inside the sim's 90% range (26, 43 and 121 of 151 before). The nine predictions in `predictions/2026-12-23_nine_fights.md` were made with the old simple abilities.

Options a side can give for these: `clones` (a list of `{ row, col }` for Rakan's clones, otherwise the nearest free hexes) and `sonaBand` (the band Sona features, also on the page under her stars).

### Cast times from game files (looked up December 23)

MetaTFT's file has no cast times, and Community Dragon has no Set 19 files yet (up to Set 18). It does have the Set 10 versions of returning champions (`raw.communitydragon.org/14.3/game/characters/tft10_*.cdtb.bin.json`). Checked against our own readings, they don't hold up as cast lengths: Viego says 0.55s (we read 1.65s for the whole cast), and Karthus and Gragas have none. `castFrame` / 30 x Attack Speed is close for the wind-ups of Lillia (0.23, read 0.24) and Karthus (0.35, read 0.40), but not for Neeko (0.25, read 0.43) or Gragas (0.27, read 0.50). Karthus's shot speed fits roughly (5.6 hexes a second, set to 5). None of it is used. If Set 19 files appear there, look again.

### No Mana behind your own shield (December 23)

A champion gets no Mana while the shield from their own cast is up (`shield_blocks_mana`). Seen on Taric, Shyvana, Braum and K'Sante, and used for every ability that shields its caster. It replaces K'Sante's fixed 2.56s and Rell's fixed 4.3s. Taric's second cast in 3-1 moved from 10.8s to 12.9s; really 12.1s after the timer flip, so 12.2s in sim time. Read from the same recordings: Briar lands 0.65s after her Mana empties (three casts), Elise's web lands at 0.25s and her Mana is back at 1.07s (one cast), Annie's cone lands at about 0.25s (one cast) and Taric's shield at 0.1s. Annie's and Taric's full cast lengths are still guesses. Rule not checked for shields from items and allies.

### More cast timings from both recordings (December 23)

Read by the other thread (`vod-fights/cast_sweep_2026-12-23.md`, one or two casts each, about 0.05s either way): Ahri, Yuumi, Lucian, Garen, Ziggs, Jinx, Mel and Thresh have cast lengths and landing times, Vladimir and Lux too (Vladimir's landing isn't readable). Galio's Mana fits the shield rule, but his cast length is still a guess. Graves gets no Mana from his empowered attacks (inferred: his Mana comes back 1.25 to 1.6s after a cast. If they gave Mana, it would be about 0.6s). Smeech couldn't be read.

Alistar's cast was read once, from an enemy in 6-2 of the Kayle game. Nidalee, Pyke, Taliyah, Teemo, Rakan and about 20 others were read on December 24 ([readings](../vod-fights/ability_readings_2026-12-24.md)). Aurora, Lulu, Tristana, Locke, Gwen and Mordekaiser were read from the fourth recording (one to three casts each, about 0.07s either way), before its fights were predicted. Mordekaiser's claw line is at least 5 hexes wide and pulls people about one hex, not all the way to him.

Yunara, Ashe and Kayle have no cast time (agrim, December 23). agrim is unsure about Kobuko and Dr. Mundo, so those stay guesses. Kayle has a cast time after her 4.5 seconds, and attacks again while her swords are still falling, about 0.1s apart (agrim). In 24 casts of the Kayle game she stops attacking about 4.25s after her Mana bar empties, because the 4.5 seconds start when it fills, and attacks again at 5.2 to 5.8. The sim uses about 5.5.

### Augments, and why True Damage Akali died too early (December 23)

The opponent in 4-1, 4-5 and 5-2 had Celestial Blessing III (icon matched by eye by the other thread): 25% Omnivamp for the whole team, and healing past full Health becomes a shield of up to 1,000. The boards left it out, so Akali healed almost nothing in the sim. `src/content/augments.js` now holds the augments that change a fight (Celestial Blessing I to III so far), with numbers in the patch file. List them under `augments` in a team, or pick one under the board on the page. Any other augment is still reported as ignored. With it, and Akali hidden for 2.0s a cast instead of 1.8s (her text's own number, read in three fights), the odds of the real winner go from 34, 35 and 23% to 76, 99 and 65%, and her usual damage to 11,226, 12,047 and 13,352 (really 11,370, 12,244 and 15,526). This isn't blind. The other six fights are unchanged to the last event.

Open: she attacks faster in the recording. Before her first cast her attacks are 0.8s apart in 4-1 and 4-5 (0.97s in the sim) and 0.58s in 5-2, so her first cast comes 0.5 to 1.2s earlier. The cause isn't known. The code from before this change, as used for the second prediction set, is in `predictions/frozen/`.

### Augments, Kai'Sa and Seraphine (December 23, after the second prediction set was scored)

Changes, all from the nine fights 3-5 to 5-2, so these are no longer blind tests:
- Augments now in: Celestial Blessing, Glass Cannon I and II, The Drop I and II, Baron's Lair (first gain right at 8s is a guess), Flexible, Gilded Steel, Pain into Passion (`options.bling`, the number on the record player; 408 in 4-1, 560 in 4-5, hidden in 5-2 where 560 is used).
- Kai'Sa has no cast time. Her first dozen casts in 4-1, 4-2 and 5-1 now fit within about 0.3s.
- Seraphine's forms (`options.seraphineForm`): in 5-1 she is a Superstar and throws one high note at every enemy each cast. Her damage goes from 5,820 to 9,495 (really 9,705). Her stream is 30 notes, 0.077s apart, and the high notes leave 0.35s after her Mana bar empties (read from five casts). Six bonus notes a cast fits her damage; whom they hit and when is a guess.
- Rounds where an item goes on a champion mid-fight are left out of tests and tuning (agrim). In the December 23 game that is 5-1. The app still lists it, with the enemy K'Sante's Bramble Vest on from the start and a label saying an item was added mid-fight (`LATE_ITEMS` in `predictions/extras.mjs`).

Result over the nine fights, before and after: the real winner is the favourite in 6, then 8 (5-2 is still wrong at 43%). Length inside the range 1, then 7. Deaths 43, then 52 of 86. Damage 77, then 88 of 127. Survivors 98, then 108 of 128. The usual damage error 22%, then 17%.

Open: whom Akali turns to when her target dies partway (six slashes 0.27s apart, Swain then Draven in 4-5, not the nearest to Swain); Yorick, Neeko and Ezreal do too little in 3-6; Amumu dies too early and does too little in 4-3; Miss Fortune does too much in 5-2 and 4-5; Ezreal does too much in 4-6.

### What the third recording fixed (December 23, after the 19 blind fights were scored)

From `vod-fights/blind_2026-12-23b/readings_after_scoring.md`, so these fights are no longer blind:
- Smeech's 4 seconds to the next cast don't count down while the shield from his own cast is up. This is the same rule as other champions' Mana behind their own shield, and it gives 4.1 and 11.1 where the recording shows 4.1 and 11.2.
- Bard's meeps are 2.5 hexes wide, not about 1.
- Dr. Mundo was Pumped Up. `contractKills` (a side option) is the number of kills his contracts have made in earlier rounds, 25 Health each. His 404 heal in 5-6 fits 4 of them. The same 4 is used for 6-1, 6-2 and 6-5, where he may have more.
- Before these: Ashe gets no Mana from her flurries, and Sona's Heartsteel and K/DA effects.

The scores before and after are in `predictions/2026-12-23b_scores.md`.

`tools/openings.mjs` and `tools/openings.py` compare where units stand 2.5s into these fights with the sim. The ones that never match are the leads for wrong movement or teleport rules.

- Yunara's orbs, with agrim's rule and the timing from the recording.
- The Infernal Idol. Enemies pick him like a Tank, and his Health grows 35% per star level among the Rock champions, on top of each other (1,163 with four, 1,570 with five). Found in 3-6: with the real opening forced, Olaf lost Health too fast because three enemies hit him and nobody hit the Idol. With both changes his Health reads 98, 53, 54, 19, 17% at 10, 12, 14, 16 and 18s (really 96, 51, 51, 22, 20).

Open: with its real opening forced, agrim still wins only 5% of 3-6. The two sides stay within a few points of the recording for about 16s; then the enemy Zoe's second ball reaches Yunara, which it didn't really do. 6-1 is at 43%. The Idol does about 60% of his real damage in 3-1 and 4-2 to 4-6, but the right amount in 3-3. Bard still does a third too little in 6-2 and 6-5, Smeech too much in 6-5, and Dr. Mundo dies too early in 6-1. 

Evelynn's landings in this recording (`vod-fights/blind_2026-12-23b/readings_after_scoring.md`), three different things:
- 6-5 fits the rule: two hexes behind Dr. Mundo are equally in line, and she took the left one.
- 6-1 is about who she targets. Leona and Dr. Mundo are a full tie, and she took Leona, who has more Health. The sim takes the one with less, a guess from two Gragas and Lillia ties. More ties are needed to replace it.
- 2-6: her target Olaf steps in front of Sett, so the hex behind Olaf is taken, and she lands beside Olaf on her own side. On December 22 (2-5) she stayed put when it was taken. "The free hex next to the target that is nearest to her" was tried: it fits 2-5, but gives the hex next to the real one in 2-6, and the 19 fights score slightly worse. Dropped until there is another case.

### Artifacts and augments of the fourth recording (December 23, before predicting it)

Built from the item and augment texts: Aegis of Dawn, Dawncore, Eternal Pact, Flickerblades, Forbidden Idol, Manazane, Rapid Firecannon, Seeker's Armguard, The Indomitable, Void Gauntlet, Wit's End, Zhonya's Paradox; Light up the Sky, Healing Orbs I and II, Jeweled Lotus II, Solo Plate, Spirit of Redemption, Twin Guardians, Find Your Center; the R&B trait (6% less damage from Abilities, and Mel's link with Rell). Augments that only give gold, items or champions are no longer listed as ignored. Cheat Code II is, because its reward isn't known.

Added December 25 for the Kayle game: Blighting Jewel, Death's Defiance (half of each hit, after resistances and before shields, comes as true damage four times a second for 4 seconds), Gold Collector and Silvermere Dawn.

Added December 26 from their texts, in no recorded fight: Aegis of Dusk, Hellfire Hatchet, Hullcrusher, Luden's Tempest, Sniper's Focus, Statikk Shiv and Titanic Hydra. Fishbones followed the same day: each attack picks a new random target in range, and the ability goes to the latest one (agrim). Still stats only: Cappa Juice, Mittens and Zz'Rot Portal, whose Voidspawn has no known stats.

Bard's Horn is now an item. Holding it costs him 130 more Mana, which the sim had left out, and gives him his extra Mana per attack. `options.bardHorn` is gone: list the Horn in his items or leave it out.

Guesses the texts leave open:
- Aegis of Dawn heals 20% of Armor for each stage.
- Aegis of Dusk deals 18% of Magic Resist at stage 1, and 15% more of that for each stage after it.
- Luden's Tempest is set off by kills with attacks and the ability, and again by kills with its own bolts (the last part is from agrim). All bolts of one kill land before those of the next.
- A taunt holds the holder of Fishbones to one target (agrim is pretty sure, since a taunt is crowd control that overrides normal targeting). The app shows this as unconfirmed, from `ITEM_NOTES` in `src/content/items.js`.
- Statikk Shiv hits the target and the five enemies nearest it.
- The holder of Zhonya's Paradox keeps fighting while it is active.
- A healing orb goes to the nearest ally who is missing Health.
- Mel's 70% goes to Rell before their Armor and Magic Resist.

Read from the recording: Light up the Sky strikes every 3.0s from 3.0s. Manazane fills the bar from the moment the first cast empties it, during casts too. Galio with The Indomitable walks at about a sixth of normal speed and pulled nobody in two rounds, so the pull in its text is left out.

### Added for the fifth recording (December 24, before predicting it)

Built from their texts: Sweet Treats, Cybernetic Implants, Forever Burning Brighter, U.R.F, Belt Overflow, Wand Overflow, Talisman of Ascension, and Malzahar's Composer trait. Two need a number that isn't on the board: `options.mysticalInstruments` (how many the player holds) and `options.fanGifts` (gifts Ionic Spark's fans have given).

Guesses and gaps:
- Sweet Treats counts components as items.
- Belt Overflow and Wand Overflow count only components that aren't built into anything.
- Heart of Steel isn't included, because the Health it has gained by then isn't known.

### Sett in 3-6 of the third recording, and Lightshield Crest (agrim's question, December 23)

agrim asked if a Lightshield Crest bug makes Sett die early. It doesn't. In the half-second bar readings, Crest-sized shields show up just after multiples of 3s, on whoever has the lowest share of Health: Braum at 3.5, the Idol at 12.5, Camille at 24.5. Right after they land they are about 10%, 11% and 15% of the bar, where 147 (70% of 210) would be 11.5%, 12.6% and 15.9%. No shield is seen on Sett, and he is rarely the lowest.

He still dies early after the Idol fix: at 21.5 (90% of runs 16.7 to 31.6), really 32.5. Until 14s his Health is about right, then he loses it more than twice as fast as he really does. Most of the damage comes from the enemy Zoe's and Ashe's abilities and Taric's attacks. The best lead is Taric: he really dies at 13.4, but in 600 runs he never dies before 14.5 and usually lasts to 26. Since worked out: units open in the wrong places (see [STATUS.md](STATUS.md)). The Crest does decide the end of the fight, though: its shield on Yunara at 27.0 saves her from Syndra's bounce at 29.0, in the recording (agrim, December 24) and in the sim.
