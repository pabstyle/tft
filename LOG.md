# Log

What was done, newest first. Dates are Sydney time. How the parts fit together is in [ARCHITECTURE.md](ARCHITECTURE.md).

## January 3, 2027

**"First bought later" doesn't work for ranged ties**
- In three ranged ties the other Tank was attacked. The purchases are read now, and all three are real misses: the attacked Tank was bought first and fielded first, so "first fielded later", counted per copy, misses them too. Melee ties aren't affected ([details](research/discussion/2026-12-29-what-agrims-targets-show.md)).

**Speed very likely isn't why a unit gets a hex** (agrim's judgement)
- Tanks beat faster Fighters in all 7 judged contests where the Tank was nearer the middle, and once in one row. The one further right still fits all 15 pairs in one row. agrim's test rounds with two Tanks are next ([details](research/discussion/2026-12-31-whom-a-unit-walks-to.md)).

## January 2, 2027

**A rule for which of two equally short ways a unit takes** (agrim: "search for any hypothesis worth investigating or better, a solution")
- An ordinary outward search gets 40 of the 41 equal ways to the nearest Tank that agrim's answers settle, among them the seven exceptions to "left on the home player's screen". A plain left-first order gets 28. It looks at neighbours in one fixed order and keeps the waiting hexes in a binary heap, so one free or taken hex nearby can turn the step round. That is why no left or right rule held.
- Games 15 and 16 played no part in making it, and the prediction was written down first: 21 of 22. Changing any one part of it and fitting the rest again misses at least 14 of 223 ties, where this one misses 3.
- agrim's guess about the middle one of three holds for whole openings. All units plan on the starting board. One whose hex was just taken, or that sees a shorter way, plans again and leaves a moment later with the others who had to. Played out from the starting board alone, 1,060 of 1,092 first steps are right.
- It isn't proven, because most steps were read by a script or by Codex, and nothing in the sim changes. It has a known hole: five units in one layout step forward where it says sideways, and another 1.8 million versions didn't close it. Which of two exactly level Tanks a unit walks to is open too. "First bought later" fits 11 of 12 by Claude's reading of the shop. The script's earlier counts for equal ways were off, because its boards lacked Infernal Idols and Training Dummies ([details](research/discussion/2027-01-02-equally-short-ways.md)).

Codex [checked the installed TFT client's metadata and 11 match logs](research/discussion/2027-01-02-rea-movement.md). In 24 of 25 selected upgrades the actor name matched the preceding combat cue, against 20 of 25 for the first purchase. Two Braum names later appeared on Olaf and Gnar. The review also checked 75 targeting ties and 282 walking tracks. The Swain–Illaoi reversal and when walkers recalculate paths remain open.

## January 1, 2027

**The rule for one row doesn't hold for three units side by side**
- agrim judged the first steps of two fights from the online VOD where three units have two good hexes between them. Both times the middle one went without, and by "further right goes first" it should have been the left one. Two units in one row still fit 14 of 14. The best explanation so far is what the sim already does: all units pick at once, and one that loses its hex picks again. Two more clips from agrim's games fit it too, so it is right in all 18. agrim's guess is that the middle one tries up right first and loses it to the right one. In the clip that was measured it does set off one tick after the unit beside it ([details](research/discussion/2026-12-31-whom-a-unit-walks-to.md)).
- Which of two equally short ways a unit takes: "left on the home player's screen" fits only 8 of 12, which agrim called awful (9 of 12 after agrim corrected one). About half of the exceptions set off late, as a unit does that lost its first pick, and almost none of the others do. So late units no longer count for that question, and the rest of the exceptions are still open.
- agrim then judged seven of those exceptions, mixed with five steps that fit. All seven are real ties, so "left on the home player's screen" is not the rule, only a tendency. A new idea, the side from which more near enemies can be reached, failed on steps it wasn't made from (6 right, 5 wrong). The question stays open.

## December 31, 2026

**A hypothesis for whom a unit walks to when nobody is in reach: the enemy it can reach in the fewest steps, going round other units, worked out again when its spot is taken**
- agrim asked for critical cases, where two explanations send the unit to different hexes. They judged 12, with the expected answers written down first. Fewest steps beat the straight line 6 of 6, and units that lost their spot looked for a new enemy 4 of 4.
- It isn't a rule yet: five older games, and one other idea (the shortest line to a free spot) loses only one of the 12. Nothing in the sim changes.
- agrim then judged 11 ties on steps. The enemy closer in a straight line was taken 4 of 4 (two more clips couldn't be used), and with that level too, the Tank 5 of 5. That closer goes before Tank rests on one clip. Details: [whom a unit walks to](research/discussion/2026-12-31-whom-a-unit-walks-to.md).
- Which of two equally short ways a unit takes has no fixed side. agrim saw Camille go left and then right in one walk, and of 12 first steps they judged, the best idea (left on the home player's screen) fits 8.
- When two allies in a row want the same hex, the one further right on their own player's screen got it in all 5 contests agrim judged. A script had read the same from older games. In 20 more clips, 19 of them from games the idea didn't come from, all 13 contests fit as well, 9 of them between different rows, where the row nearer the middle goes first. agrim also settled that a hex is taken from the moment a unit sets off for it.
- agrim judged 27 more, and all 16 contests in them fit. In different rows that makes 22 of 22. For one row agrim set a stricter test: it counts only if the loser needed the hex, so that losing it made its path longer. 8 same-row contests pass, and all 8 fit.
- 20 more from the four December 27 games, picked so that both units need the hex. 17 count and all fit, which makes 37 of 37 in different rows and 10 of 10 in one row. Three were left out because a script read a hex wrong, which agrim spotted. Same row needs more cases, so a test game was suggested.
- A search of the remaining fights gave one more same-row contest, and agrim's answer fits: 11 of 11 in one row, though this pair had been judged on the same hexes twice before, so they are 9 different pairs. The games so far are used up for this, so more cases need new games.
- agrim's idea that a unit checks its path again at the middle of every hex fits 4 of 4 clips, where a unit that only reacts when blocked would have walked on. After the first step, the unit that is there first gets the hex, and the first-step order decides when they are level: 5 of 5, though those two parts were joined after the answers.
- agrim asked to look at the role page of tftips.app. It says Fighters and Assassins walk faster too, without a number, and its targeting page puts closer before Tank. Neither is proof. A board that separates its Tank rule from ours is written down for a later game.
- agrim read the site's "in front of the unit" as the enemy a unit is facing. On 8 ranged ties they judged, the Tank straighter ahead was attacked in 6. One of the two misses is on a ghost board, which agrim spotted, so it no longer counts. The other still does ([details](research/discussion/2026-12-29-what-agrims-targets-show.md)).
- agrim's idea for ranged ties between two Tanks: the order units spawn in. It is still open: the first check used melee ties by mistake, and only one ranged tie shows both Tanks appearing. agrim: it was only meant to explain Jinx's change, and a buggy ghost board explains that just as well, so it is set aside. agrim sent an old Set 14 clip where a team clearly arrives in batches, so the order may still exist without being shown.
- agrim's ghost board led to more: the same two Tanks on the same hexes came up again in 30 setups, and only two ever changed, both on what look like ghost boards. So in normal fights a tie is no coin flip ([details](research/discussion/2026-12-29-what-agrims-targets-show.md)).
- agrim asked whether an internal unit ID could decide who gets a hex. Claude read when the units were bought: position fits all five pairs on agrim's team, and "older wins" fits three. The other two went to a unit that isn't a Tank and may be faster (agrim's point), so "faster first, then older" fits too. A board that separates them is written down for the next game ([details](research/discussion/2026-12-31-whom-a-unit-walks-to.md)).
- agrim asked whether online VODs are usable. One YouTube stream is, for hexes and steps, and its four games gave six contests. agrim judged them: 3 of 3 on the first step in one row, so 14 of 14. One later contest is a miss. Claude's reading of when the units joined goes against both "older first" and "newer first" ([details](research/discussion/2026-12-31-whom-a-unit-walks-to.md)).
- agrim saw Briar walk faster than Elise, which agrees with the script's readings that Fighters and Assassins are about a third faster than everyone else.

## December 30, 2026

**The leading idea for two tied Tanks: the one agrim first bought later is attacked** (agrim's decision to keep it)
- Counted from the first copy ever bought, sold ones included, it is right in 65 of 67. It goes by when a Tank was bought, not when it was put on the board.
- The two misses are one Illaoi, and nothing tried explains them. agrim's idea that upgrading on the bench puts a Tank behind was dropped: Rell in game 17 was upgraded there and still attacked over Swain. agrim: if it can't be replicated, "we leave it at that". It isn't a rule until a new game tests it: [two tied Tanks](research/discussion/2026-12-29-two-tied-tanks.md).
- agrim played a game to test the remembered place, and "first bought later" was right in all 8 melee ties, so it is now 73 of 75. The older Tank sat out a fight and came back, and the newer one was still attacked on both sides. The remembered place fails there as it was written.
- That idea, agrim's, was meant to explain the Illaoi misses: the game remembers each Tank's place, and a Tank that sat out a fight comes back at its old number. It needed one addition to fit an older game, and the test game broke that version.

## December 29, 2026

**Which of two tied Tanks a melee unit attacks is still open** (agrim judged 67 more ties, from three new games)
- "The Tank first bought later" is right in 64 of 67. That is the closest so far, but a rule can't miss, so nothing is added. In the first game it was right 24 of 24, where the dearer Tank was right 10 of 21.
- All 3 misses are between two upgraded Tanks. agrim suggested that an upgrade overrides the order. Every version tried fails somewhere, and so do all 12 versions of a hidden list whose freed places are used again.
- Details and the failed ideas: [two tied Tanks](research/discussion/2026-12-29-two-tied-tanks.md). The cases: [two_tank_ties.json](vod-fights/two_tank_ties.json).

**Foundational rules are tested without the sim** (agrim: "the sim is only really necessary when checking implementation right")
- A sim test runs dozens of unproven rules at once, so its result can't be pinned on one. A tool that reran the sim with each of them changed was started and dropped.
- The test on agrim's 169 openings no longer runs a fight. It still fits all 169, whether units reach exactly their range or 1.25 times. In 72 of them the rule had to choose and names a single enemy, in 7 only one was in reach, and in 90 it calls several equal.
- Running the fight had let four openings in that weren't any: nobody was in reach until an enemy walked up. agrim had judged none of them. There are 1,069 openings, not 1,073.
- [OLD_GUESSES.md](sim/OLD_GUESSES.md) lists the guesses and known faults still in the targeting and movement code, for agrim to decide on. The sim itself is unchanged.

**Two holes in the evidence tools are closed** (found by Codex's review, passed on by agrim)
- Turning the Health tie-break around made 25 of agrim's 26 random targets right instead of 22, and nothing asked anyone to read the targeting rule again. The tool followed a rule's name, and the targeting code doesn't carry it. It now follows that code too, and lists any change to general sim code that belongs to no single rule. Champion, item, trait and augment files are only followed where they name a rule. The list starts from today's code, which doesn't mean anyone has checked that code.
- A script could be approved with the hash of an unrelated file. A check now has to name exactly the files its measurement is read from. No script was approved, so no result is affected.
- The main score now shows exact ties apart: 22 of 23 without them, and 0 of 3 ties. No rule for ties holds, so those three say nothing about the rest of the targeting. The 169 of 169 never used the tie-break. The sim plays as before, less Health included, until agrim decides otherwise.

**agrim judged 155 first targets, and they give a simpler targeting rule** (agrim: get rules "by just looking at ground truths")
- Read off the targets alone: go by straight-line distance, count everyone within about half a hex of the closest as level, and take Tanks first. It fits all 169 openings with an enemy in reach. The three other rules on the table are out.
- The sim's longer rule gets 163 of 169. All 6 misses come from one wrong value: it doesn't treat a Training Dummy as a Tank, and the game's own data says it is one. With that corrected it gets 169 too, and the two rules never contradict each other on 1,073 recorded openings. agrim approved the correction, the only change to the frozen sim so far. The Tower is built on the Dummy and becomes a Tank with it, as in the game's data. Other measurements in the 11 fights with a Dummy move no more than luck does. Pentakill's ghouls and the Iron Maiden have the same wrong role. Request 0015 to Codex about the ghouls is withdrawn, because agrim judges targets now.
- agrim asked for an explicit meaning of "equal". It is now: the straight line between hex middles, and a Tank is level when it is at most X further than the closest enemy, X between 0.39 and 0.54. Exactly equal distance and the same number of hexes are ruled out. A gap that grows with distance is out too, on agrim's last six clips: Nidalee took a Tank that is as many times further as three Tanks that lost.
- Melee units, which agrim pointed out were unknown: next to a Tank and someone who isn't, they take the Tank, 20 of 20. Between two Tanks nothing decides the 78 cases. Fewer stars looked good on the first 14 and failed on 22 new ones (14, mark 20), as agrim had noticed about stars, items and cost. agrim's idea that some champions draw more attacks failed as a fixed ranking (20 of 34, mark 25). Whether it is a coin flip, as agrim suspects, is open. Cost beat its mark (23 of 31) and is dropped all the same, because a rule that decides ties can't miss 8 times (agrim). One lead is left, for melee units only: the Tank that joined agrim's team later, 24 of 25. On the other players' boards, where agrim met them more than once, it is 17 of 17, though the later Tank is nearly always the more expensive one there too. That idea failed a test before, and one tie between Thresh and a Training Dummy speaks against it. agrim: the real rule is wanted for the game sim. For boards set up by hand the more expensive Tank going first is good enough, named as a limitation. Not built yet. agrim asked whether close ideas only look close because two of them coincide: where joining later and cost pick different Tanks, later is right in 4 of 5, so cost may only be going along with it. The number of active traits (agrim's idea) doesn't decide it: more in 25, fewer in 26. Neither does any rule of up to three steps from 44 features, odd tiebreakers included: the best fits 62 of 78, and one learned on the first 42 ties got 14 of the 36 new ones. A Tocker's run was planned for it and dropped: its enemies break left and right ties differently from normal games, so agrim doesn't trust it. agrim judged 36 more ties from normal games instead, with the marks written down first. Units with nobody in reach wait until this is settled (agrim).
- Units pick before anyone moves in 20 of 20, all of them ranged. Exact ties have no rule yet: less Health is right in 45 of 91. Sona doesn't count, because she has no attack of her own (agrim).
- Nothing is proven, and only the Dummy changed in the sim. agrim trusts the starting hexes an AI read, because none looked off in the 47 fights of these clips. Details: [what agrim's targets show](research/discussion/2026-12-29-what-agrims-targets-show.md).

**None of the 67 rules counts as proven any more** (agrim: proof "should be close to irrefutable", because a shaky rule spreads into errors that are "immensely difficult to trace back")
- All 8 had a step nobody had checked or something of ours added to Riot's words. Riot's role and keyword text is now compared word for word with the game's files and stays the foundation. The patch notes were read again on Riot's own pages, and all quotes hold. 18.3 is new to us: targeting is meant to be the same as before the engine changed, but bugs had altered whom melee units target at the start, and no later note says they were fixed. So the older notes stay leads, and so does "no new target after a stun", the closest to proof. What each rule lacks, and a proposed standard for proof that agrim hasn't confirmed, is in [RETEST.md](sim/RETEST.md).
- The game's files hold a line that speaks against damage reaching untargetable units. It may be from an older set, so the rule stays as it is until agrim has judged a clip.
- The panel's end totals no longer count, because a script or an AI copied them. The main score is agrim's 26 targets alone, 22 right, on boards an AI read. A script's sample now has to be 59 of 59, not 19 of 20.
- Every rule now names the readings and rules it rests on, and `node tools/evidence.mjs --impact NAME` shows what falls with one. A test names each rule whose entry, readings or code changed, and everything above it. Not covered: which rules were switched on while another was tuned, because nobody wrote that down.
- The sim plays exactly as before.

## December 28, 2026

**Only 8 of the sim's 67 general rules are proven** (agrim asked for an overhaul: bad data may be holding up bad rules)
- Every reading now says who made it: agrim, the screen, a script, a script with an AI's corrections in it, or an AI ([sources.json](vod-fights/sources.json)). Only agrim and numbers on the screen count. A script's readings count once agrim has checked a random sample, only for the recordings the sample came from. That hasn't happened for any yet.
- [sim/RULES.md](sim/RULES.md) lists all 67 rules with their cases. The first version called 13 proven because their readings could be trusted. Codex's review showed that a trusted reading doesn't settle a rule: all 15 of agrim's judged openings with an enemy in reach also fit "the nearest Tank in reach". So 6 of the 13 are open again, the main targeting rule among them.
- agrim: the few rules Riot confirms are the foundation to build on. RULES.md now lists what Riot's patch notes state about targeting and movement apart from what the sim adds. That proves one more rule, no new target after crowd control (18.1). The sim does only half of 17.1: when a target steps out of reach and nobody else is in reach, it picks again instead of following for a hex.
- A rule drops out of "proven" by itself when its cases, its code or a rule under it changes.
- `mechanics.mjs` prints what counts as the main score, from all games, and the rest under it. After Codex's review its list of changes no longer mixes the two or names winners, the 4,956 hit sizes don't count (they are worked out from two totals), and neither do casts and deaths, because AI corrections were typed over some of them. What is left is agrim's 26 targets and the end totals of the panel. The sim itself plays exactly as before.
- agrim: old rules aren't fine just because the boards were read correctly. 30 rules were only tested on the fights they came from, and rules tuned together can hide each other's errors. So the plan now uses old fights only to throw rules out or choose between them, needs new games for proof, and tests tangled rules as a group.
- agrim will test the unproven rules in a big session ([plan](sim/RETEST.md)), on hold until the pull request is settled. Its third part now asks about openings where targeting rules disagree.
- Codex's findings 0018 and 0023 to 0026 are merged but not scored, because they are an AI's reading of who does what.

**First targets will be judged by agrim, not by an AI** (agrim: reading fights by eye can't be automated with LLMs)
- agrim chose fewer cases that can be trusted over many doubtful ones: "far fewer cases, sure, but the cases will actually be consistent now".
- 100 are drawn at random from the 594 units in the two new games, and agrim judges them in batches of 20. Until then no targeting rule changes on AI reads. What already rests on them is listed [here](research/discussion/2026-12-28-what-rests-on-ai-reads.md).
- Batch 1: Codex's reads hold up, 19 of 19 right, and one it couldn't read. The sim has 17 of 20. The tie cases are harder and still unchecked.

**Gemini can read fights, slowly** (trial agrim asked for)
- It read 5-1 of the Ashe and Lulu game without seeing Codex's answers. Checked on the frames, Health and damage totals are all right, and 50 of 52 casts. Four of 14 first hits and one death are off, and it was sure of them. Places were checked by eye, and most first targets only by Codex agreeing. It is several times slower than Codex and used 7% of a week's limit, clips included ([scores](research/discussion/2026-12-27-gemini-trial.md)).
- It showed that Codex had mixed up two enemies in that fight (0021): Annie has Lucian's casts and Health. That is corrected in the scoring data.
- Claude had first scored it largely by whether it agreed with Codex. agrim challenged that ("how are you verifying these? what is your ground truth?") and asked for "random sampling of these reads for me to judge". So agrim judged a random sample blind, because two readers agreeing proves nothing, and is the ground truth for what a frame shows. 21 of 23 were right. One of the two mistakes, Lucian's first target, Codex and the sim had made as well, so it had counted as a hit for the sim.

## December 27, 2026

**The two games Codex read are in the scoring tool** (its review asked for this)
- `node tools/mechanics.mjs --games` in `sim/` scores all 41 openings and 35 results, by starting hex. It keeps the blind reading and the later corrections apart, and `--follow` takes casts, deaths and the places at 4.5s from the recording ([sim/README.md](sim/README.md)).
- Codex reviewed it before the merge and found three faults, all real and fixed: `--follow` lost or delayed some recorded casts and places, a unit read while walking counted as right anywhere on its way, and 12 first steps were missing. The scores moved by half a point at most ([details](research/discussion/2026-12-27-combat-systems-review-reply.md)).
- Where movement stands on them: first steps 92%, first targets 81%, and units off their first hex in the right place in 79% at 4.5s, 70% at 7s and 58% at 10s. With `--follow` 85% at 7s. In 36 of 41 fights a first target or first step is the first decision that differs, so first targets are next. In 17 of the 36 another unit's first attack was off before that, so the count alone doesn't show a cause.
- Three new requests for Codex: [0024](research/requests/0024-attacks-while-the-target-is-away.md), what attackers do while their target is away from its hex, [0025](research/requests/0025-first-attack-after-walking.md), whom units attack first in crowds, and [0026](research/requests/0026-first-shots-again.md), a second reading of first shots.

**Two engine bugs fixed after Codex's review of the last days' work** (pull request 115)
- Nidalee stayed in the air for the rest of a fight if nobody was left for her last pounce, and a route could take a step too many or name an end it couldn't reach. The scores of all recorded fights stay the same.
- `mechanics.mjs --first` also names an attack that was off before the first wrong decision, and "opening target" is now called "target at 2.5s", which is what it measures.
- Some claims about 0022 were too strong and are corrected here and in the [reply](research/discussion/2026-12-27-combat-systems-review-reply.md). Next: the two new games in the scorer, then first targets in 6-5 and 6-6.

Codex [reviewed the combat simulator after PR 114](research/discussion/2026-12-27-combat-systems-review.md). The notes trace two Rakan landings back to earlier decisions and give reproducible cases for a stalled pounce and a pathfinding error.

**Most units that drift in the sim are moved by abilities** (0022, read blind by Codex)
- Of 168 moves after 4.5s, 132 belong to an ability, 70 of them Nidalee's. Of the 82 units that moved, 24 only walked, and no fault was found in how they do. So the abilities are fixed: Nidalee's pounces, Rakan and his clones (agrim: the largest clump), Aurora, Zac and Rell. The sim left some of them standing ([scores](research/discussion/0022-moves-after-the-opening.md)).
- The replay shows a unit where it is while it is in the air or away from its hex. The first version left it on its own hex.
- Places at 7s, for units off their first hex, go from 66% to 70%. With real casts, deaths and places at 4.5s they reach 85%, short of the 90% aimed for.

**Lucian dashes away from the enemies** (agrim's idea)
- He takes the hex farthest from all enemies together, in his row or further back: 43 of 48 casts. On the older fights place at 4.5s is closer for 16 units and further off for 1, mostly thanks to him.

**Kayn moves to where his cast hits the most enemies** (agrim's rule)
- It replaces this morning's rule. Wherever he could line up two enemies he went there, or stayed if he already did: 29 of 29 casts. Over all 38 casts it is right in 36, the earlier rule in 32. With only one enemy to hit he still moves, mostly to the nearest other hex beside it ([scores](research/discussion/0019-where-abilities-land.md)).

**Briar picks at random between enemies equally far away** (agrim, from what the community says)
- Ten recorded ties show no pattern, which fits. It isn't proven.

**Kayn and Briar land where they do in the recordings** (0019, read by Codex, who didn't know the rules)
- Kayn ends beside his target and not past it, right in 19 of 23 later casts (the sim had 12). Briar flies over her target and ends behind it, right in 13 of 20 (the sim had 2). Both marks were fixed beforehand, and Briar only just reaches hers. A new rule for whom Briar picks failed, so that stays ([scores](research/discussion/0019-where-abilities-land.md)).

**The first full blind check since the audit** (0021, read blind by Codex)
- 35 fights of the two new games against the saved predictions: final damage within 10% for 32% of units, deaths within 1s for 36%. That is where the five blind games before were ([scores](research/discussion/0021-results-of-two-new-games.md)).
- Movement does matter for the rest: damage at 5s is right for 54% of units that opened right and 23% of the others. By the end that lead is gone, because places go on slipping, to 54% at 10s. So what units do after the opening comes next.

**A new idea for first targets failed** (0020, read blind by Codex)
- The idea: a unit settles on whoever stands closest 0.2s into the fight. It fitted the two new games a little better, but on 28 disputed openings of older fights the sim is right in 23 and the idea in 5. So the first target stays as it is, picked before anyone moves ([comparison](research/discussion/0020-first-targets-3.md)).

**The way further left, checked on the Tocker's runs**
- agrim remembered units walking up and to the right there. They do, mostly because it was the only shortest way. Where two ways were equally short, agrim's units took the one further left in 143 of 166 steps. The new rule for later steps, made without these runs, gets 37 of 46 of them right, against 29 before, so it stays ([sim/EVIDENCE.md](sim/EVIDENCE.md)). Why the other 23 went the other way isn't known.

**The openings of the two new games are scored** (0017, read blind by Codex)
- All 41 fights, 594 units, against the saved predictions: standing still or walking off is right for nearly everyone, 91% of walkers take the right first step, 80% of units attack the right enemy first, and 72% of the units that moved are in the right place at 4.5s ([scores](research/discussion/0017-openings-of-two-new-games.md)).
- A rule for ties between targets was tested here with a mark fixed beforehand, and failed: enemies would take the unit that joined agrim's team last. It isn't in the sim.
- Of equally short ways, units now take the one further left at every step, not only as the search happens to find it. It was fixed beforehand that it stays out if the unread fights speak against it. They don't: 4 of 5.
- Codex found three units on the wrong starting hex (6-5, 6-6 and 4-3). They are corrected, and those fights are predicted again with the same frozen code for the results, which nobody has read.
- Two more requests for Codex: [0020](research/requests/0020-first-targets-3.md), first targets in older fights, and [0021](research/requests/0021-results-of-two-new-games.md), how the new games' fights go and end.

**Luden's Tempest can set itself off**
- A kill by one of its bolts sends out two more (agrim). The sim had guessed it doesn't. agrim finds the Statikk Shiv guess reasonable and leaves Aegis of Dusk until there is footage of it. The saved predictions stay as they are.
- The app now says that a taunt overriding Fishbones is unconfirmed, on the item and in the fight's list of what's simplified. The sim already did it, and agrim is pretty sure it's right, because a taunt is crowd control that overrides normal targeting.

**Request 0022 for Codex: how units change place between 4.5 and 10 seconds**
- [The request](research/requests/0022-moves-after-the-opening.md) covers 124 units in 34 fights of the two new games, also units that may not move at all.

**Request 0019 for Codex: where four champions are when they cast**
- agrim wants the places of units later in the opening looked at next. [The request](research/requests/0019-where-abilities-land.md) asks for 85 casts of Kayn, Briar, Lucian and Qiyana in the older recordings.

**Eleven more wrong names on the new boards**
- All seven Briars are Shyvana, the Shyvana in three rounds of the Ashe and Lulu game is Xayah, and a Leona in the Akali game is Kai'Sa. The Mana bars at the start showed it, and the enemies' Health bars fit now that Frontman counts two champions. Every unit's starting Mana has been compared with the game data since, and that check is in the [reader's guide](vod-fights/reader/GUIDE.md).
- The eight rounds were predicted again with the same code, before their results were read ([Akali game](sim/predictions/2026-12-26_akali_game_23_fights.md), [Ashe and Lulu game](sim/predictions/2026-12-26b_ashe_lulu_game_18_fights.md)). The other 33 predictions stay.

**The Heartsteel Biases are read from the boards**
- agrim pointed out that a Bias can be seen: the champion stands on a heart-shaped pad. Some earlier boards had it, but 14 were saved without one. Two of those ran on a guess (Alune), which was right. All have theirs now: twelve from the recordings, and two Tocker's boards from the same fixed team in an earlier run. A test fails if a board lacks one. What to look for is in the [reader's guide](vod-fights/reader/GUIDE.md).
- The damage panel agrees that the pad marks the Bias: in 4-3 of the Baron Nashor game Aphelios hits for 153 and 163, which the sim only gets with his upgrade. In the seven scored fights that had none, deaths within 1s went from 28 to 36 of 58 and damage totals within 10% from 18 to 26 of 70. First casts went from 64 to 60 of 83. At least one of those, Aphelios in 4-3, is late because the sim kills agrim's Amumu, who lives in the recording, and he has to walk to a new target.
- No team in the two new games has three Heartsteel champions, so their saved predictions stay as they are.

**Jax can jump with his ability**
- agrim noticed that the sim kept him on his hex. His ability's text doesn't mention a jump, so it had been missed, though one was noted in 3-3 of the second recording. He jumps now, by agrim's rule ([sim/EVIDENCE.md](sim/EVIDENCE.md)). On the recorded fights it changes far less than luck does. The saved predictions for the two new games were made without it and stay as they are.
- [Request 0018](research/requests/0018-jax-casts.md) asks Codex for the details from 14 older fights.

**The gaps on the new boards are filled**
- agrim named the 19 units Codex couldn't, which raised the fights scored in full from 20 to 35 of 41. Six stay on their openings only, because an item goes on after the start. The predictions were saved again before any fight was read ([Akali game](sim/predictions/2026-12-26_akali_game_23_fights.md), [Ashe and Lulu game](sim/predictions/2026-12-26b_ashe_lulu_game_18_fights.md)).
- Comparing all units by picture showed eight wrong names, five of them Locke read as Vayne. The enemies' Health bars turned out to show a unit's most Health, which confirmed the names and found an augment effect (Hugeify). Both checks are in the [reader's guide](vod-fights/reader/GUIDE.md).

## December 26, 2026

**A new blind test: agrim's two new games** (boards read by Codex, 0014)
- 41 fights are predicted before anyone reads them ([Akali game](sim/predictions/2026-12-26_akali_game_23_fights.md), [Ashe and Lulu game](sim/predictions/2026-12-26b_ashe_lulu_game_18_fights.md)). Two are left out because agrim had shown them as screenshots.
- agrim: scoring a whole fight is a waste when part of the board isn't in the sim. So every item, trait and augment on the boards was checked first, and all that do something in a fight are built. In 21 fights something was missing at first, such as a unit's name (see December 27).
- [Request 0017](research/requests/0017-openings-of-two-new-games.md) asks for the first seconds of all 41.

**Request 0016 for Codex: True Damage Akali's ability**
- agrim wants to see where her cast leaves her and how units treat her during it. The [request](research/requests/0016-true-damage-akali.md) uses the five fights we already have with her, so that agrim's two new games stay unread until their predictions are saved. Her rounds there come after that, as a check.

**Beach Pop's instruments, the Infernal Idol and Pentakill's ghouls join by themselves**
- agrim: an instrument or the Idol comes with its trait, and that is the only way to get one. The sim and the app put them on the board when the trait turns on and take them off when it turns off. In the app they can be dragged to another hex, but not added or removed. The 43 recorded teams that have one keep the hexes read from the recording; they are in all sorts of places, so the hex is the player's choice and only the starting one is ours.
- Pentakill now summons its ghouls, and the Iron Maiden at (7). The Idol has his blast at Rock (5) and his bolts at Rock (7). No recorded fight has either of those tiers, so the Maiden, blast and bolts are checked against the texts only.
- On the 26 recorded fights with Pentakill, more changes than luck alone gives, but about as much gets better as worse. What is guessed about the ghouls is asked in [request 0015](research/requests/0015-ghouls.md).

**Seven artifacts that only gave stats**
- Aegis of Dusk, Hellfire Hatchet, Hullcrusher, Luden's Tempest, Sniper's Focus, Statikk Shiv and Titanic Hydra now do what their texts say (agrim asked for the easy ones). No recorded fight has any of them, so they are checked against the texts only; three guesses are in [sim/README.md](sim/README.md). Fishbones came after them: each attack picks a new random target in range, the ability goes to the latest one, and the holder has 2 more range (agrim). Mittens, Cappa Juice and Zz'Rot Portal still give only stats.

**The Manager Emblem gives Mana over time**
- agrim saw a holder gain too little Mana per second. Our game data read the emblem's 2 Mana Regen as 2 Mana at the start of the fight, and the sim left out its other effect: 20% of the Mana spent on each cast goes to the ally in the spotlight. Both are in now. That a holder standing in the spotlight gets the 20% too is a guess. No recorded fight has this emblem, so nothing else changes. The build compared only the numbers in item stats with agrim's reference, never their names; it checks both now, and no other item differs.

**The Manager spotlight places itself**
- agrim: it is always the back right hex, from its player's own view. All 11 recorded boards that note a spotlight have it there. The sim and the app now light it whenever 2 or more Managers are on the board; before, a fight had to say where it was, so it was missing from six enemy boards of the fourth and fifth recordings and from boards built by hand. Over 113 recorded fights almost nothing else moves, because few have Managers.

**Whom units attack first when two enemies are equally close** (Codex's readings 0010 and 0012, blind)
- The sim picks the enemy with less Health. That is right in 42 of 67 openings, so it isn't the real rule. The one that costs more gold is right in 43 of 58. On the 24 held-back fights gold passed its mark (18 of 25), but the sim's rule got 20 of the same 25, so nothing changes. Neither is the real rule ([0010](research/discussion/0010-first-targets.md), [0012](research/discussion/0012-first-targets-2.md)).

**Requests 0013 and 0014 for Codex: when agrim gets some of their units, and two new games**
- The [request](research/requests/0013-when-units-arrive.md) is about the time between fights. The finding is in. What it was for and what came of it are added here later, because the next readings have to stay blind.
- [Request 0014](research/requests/0014-boards-of-two-new-games.md) asks for the starting boards of two new normal games. They are the next blind test: the sim's predictions are saved before anyone reads the fights.

**Melee units walk at once when their target leaps away** (Codex's reading 0011, blind)
- Seven of seven clear cases set off within 0.07s, as in the sim, so nothing changes. The idea that a recent attack makes a melee unit wait is wrong, and our own readings had made some waits look longer. Units that shoot may wait until their next attack is ready, which rests on three cases and isn't in the sim ([comparison](research/discussion/0011-target-leaps-away.md)).

**Attacks fly at each champion's own speed** (follows Codex's reading 0007, blind)
- The sim had 10 hexes a second for everyone, a guess. The middle of 21 champions is 9.8, but they run from 7 (Gnar, Draven) to 19 (Senna), and the sim now uses each one's own. Our damage panels, from other fights, mostly agree. Abilities stay at 10. Over 113 fights nothing moves more than luck does ([comparison](research/discussion/0007-projectile-flight.md)).

**How finished the project is** ([audit](https://claude.ai/artifact/TfdKcf29jgD44zjAFrt2A6))
- agrim decided to keep going until the sim is near-perfect, and that movement has to be over 90% right before work on damage and death times starts. On 113 fights, first steps are 83% right, first casts 66% and hit sizes 45%. A perfect sim would score 98, 90 and 92 on the same measures.

**Locke lands behind his target**
- The sim put him on the near side of the farthest enemy. In 12 of 14 recorded jumps he lands on the farthest free hex beside that enemy, so the sim does that now ([readings](vod-fights/locke_landing_2026-12-26.md)). Places at 4.5s get slightly better (5 against 1), too few to tell from luck. Not blind.

## December 25, 2026

**Codex's readings 0006, 0008 and 0009: wrong deaths, cast lengths, and burns** (blind)
- Ten of 17 recorded deaths that looked doubtful were wrong by more than a second, because our reader loses a bar behind others. All ten checks were right. Five recordings' results are corrected, and nine more doubtful deaths no longer count. The sim's scores hardly move, so bad deaths weren't what makes it look wrong ([comparison](research/discussion/0006-when-units-leave.md)).
- Burns give a Tank no Mana, where the sim guessed they do. Malzahar's beam does, with every step. Other damage over time is unchecked ([comparison](research/discussion/0009-tank-mana.md)). Braum, Ezreal and Lee Sin have read cast lengths. Annie, K'Sante and Tibbers couldn't be read and stay guesses ([comparison](research/discussion/0008-cast-lengths.md)).
- Tanks' first casts are right in 39% of cases, everyone else's in 90%. The Mana a hit gives holds; changing it only makes casts worse. Real openings bring 236 to 261 of 592. The rest is which hits land.
- Over 113 fights, not blind, the rule changes move the scores no more than luck does.

**Requests 0007 to 0009 for Codex: how fast projectiles fly, how long six casts take, and where Tanks' Mana comes from**
- agrim called the values nobody has measured "a gaping hole". The [requests](research/requests/) ask for the ones the sim uses most. Results of tests made beforehand are added here once the findings are in, so that the readings stay blind.

**Fighters walk faster, and wind-ups are a time instead of a share of an attack** (follows Codex's readings [0004](research/discussion/0004-first-melee-attack.md) and [0005](research/discussion/0005-starting-hexes-and-first-steps.md), blind)
- Codex saw melee champions swing longer than the sim has it, and sooner after walking up. The cause was Move Speed: Fighters and Assassins walk at about 680 in all six recordings, where the sim guessed 550. That error had hidden their wind-ups, so the finding below that Fighters need none was wrong.
- A swing takes the same time at any Attack Speed up to about 1.2, where the sim shrank it with every bit of Attack Speed. On recordings a champion's time wasn't set from, first attacks come within 0.035s in 142 of 208 cases, 114 before.
- Olaf, Swain, Amumu and Wukong swing much slower than the other Tanks. Eleven casts were worked out again, and Evelynn, Jax and Vladimir no longer need the pause added earlier today.
- 190 of 248 first attacks are now within 0.05s, 140 before (not blind). Targets and places stay the same. The order of deaths and fight lengths get slightly worse, at the edge of what luck does (checked afterwards with two separate sets of runs). The walking speed has no measurable part in it. [Readings](vod-fights/windups_in_seconds_2026-12-25.md)

**Rules that had been judged by winners, rechecked on the recordings** (agrim: "we have both been negligent. i allowed you to use fights won as a ground truth for rules")
- Every rule, kept or dropped, now has a grade for what it rests on, from single hits down to winners ([sim/EVIDENCE.md](sim/EVIDENCE.md)). The levels come from a review by Astra that agrim passed on. agrim would accept a change that improves targets, first steps and death times even if fewer winners come out right.
- Two guesses had been left alone because they barely moved win odds, and Fighter Attack Speed was wrong: they attack faster from stage 4 on (20, 30 and 30%, not 15, 20 and 25%). 1,301 of 2,014 recorded gaps between attacks now come out within 0.05s, 1,172 before. The other, wind-ups, is open: some champions' first attacks come late, but giving eleven of them their own wind-up was taken out again, because attacks after casts fit worse with it and the cast lengths have to be corrected first ([readings](vod-fights/recheck_2026-12-25.md)).
- Confirmed directly: stunned units gain Mana, and Hype gives no Attack Speed. Still out: a new target after every cast. Whom a unit attacks after a taunt can't be settled from these recordings.
- New [tools/mechanics.mjs](sim/tools/mechanics.mjs) compares two versions from the mechanics down, and lists the first difference in each fight. That list replaces "fights favoured wrongly" as what to work on next. The first difference is a wrong first step in 53 of 113 fights.
- Correction: the entry below that calls agrim's win in 3-6 unlikely was circular, because it used the sim's own odds. The same goes for "close enough to be luck". Both are out of [sim/STATUS.md](sim/STATUS.md).
- Over 113 fights, not blind: first casts, deaths, damage and fight length move no more than luck does.
- agrim reviewed the pull request and found three faults in the new tool, all real: it reported changes between two identical versions, it scored attacks without looking at when they left, and it counted opening targets with an enemy unaccounted for (281, now 217). Fixed, with [tests](sim/test/mechanics.test.mjs) that plant an error of a known size and check it is measured as that. Also found on the way: two recorded hits could share one sim hit, two versions weren't always scored on the same rows, and Akali was left out.
- What changed after that: no rule switched sides. `keep_target_reached` is back to resting on one case.

**Nine cast lengths corrected, and eleven champions have their own wind-up**
- Each cast length was checked on recordings it wasn't read from, and one that failed was left alone. The wind-ups, taken out of the entry above, were read a second way and hold up. Fighters got none of their own.
- A first version of the second reading was wrong and said the opposite. The tool is now [tested](sim/test/cast_gaps.test.mjs) on the sim's own bars, where the answer is known.
- 140 of 248 first attacks come out within 0.05s (85 before), and 1,416 of 2,014 gaps between attacks (1,301). First casts improve by more than luck. Deaths, damage and fight length don't. Not blind. Cast lengths: Jinx 2.07s, Lux 1.34, Ziggs 0.29, Xayah 1.88, Bard 0.67, Malzahar 2.22, Tristana 2.05, Gwen 1.77 and Lucian 0.81. Wind-ups: Alune, Aurora, Bard, Jinx, Kai'Sa, Kayle, Lucian, Malzahar, Mel, Xayah and Ziggs, 22 to 55% of an attack ([readings](vod-fights/fighter_windups_2026-12-25.md)).
- Codex's blind reading (next entry) supports the two it covered, Lux and Malzahar. The others weren't in it.

**Evelynn, Jax, Qiyana and Vladimir now pause before the attack after a cast** (follows Codex's reading, next entry)
- Their Mana comes back when it did, but the next swing starts 0.06 to 0.19s later. Each time was checked on recordings it wasn't read from, and no champion with 5 casts or more now attacks 0.1s too early after a cast ([readings](vod-fights/fighter_windups_2026-12-25.md)).
- The rest moves no more than luck, except hit sizes, slightly worse (22 better, 50 worse; 28 and 40 by luck). [cast_gaps.mjs](sim/tools/cast_gaps.mjs) no longer takes Zoe's second attack for her first.

**Codex read what seven champions do between a cast and the next attack** (request 0002, blind; nothing changed in the sim)
- Its attack times agree with ours on 17 of 19 casts, and it found the first small Mana rise it had missed in the calibration. On the other two, both Zoe's, our tool had taken her second attack for the first, so the sim was right about her all along ([comparison](research/discussion/0002-from-cast-to-next-attack.md)).
- Evelynn, Qiyana, Vladimir and Jax have an ordinary wind-up. They attack late because 0.06 to 0.19s more passes after the cast than in the sim, whatever their Attack Speed. Built since, see the entry above.

**A stun doesn't stop an ability that has started** (follows the audit of when decisions become final)
- Read from agrim's recordings: nine abilities whose caster was stunned part-way, and all nine carried on. None gave its Mana back, and a search of 2,354 Mana bars that emptied found no refund ([readings](vod-fights/stunned_mid_ability_2026-12-25.md)). The sim interrupted Kayn's and Ezreal's and dropped part of Seraphine's notes.
- The sim now has this one rule for every champion, in place of three treatments that depended on how the champion was written. Giving every ability stages, proposed earlier the same day, is no longer needed ([sim/DECISIONS.md](sim/DECISIONS.md)).
- On the scored fights deaths and cast times fit as well as before (385 of 772 deaths in range, 384 before), damage slightly better (547 of 1,031, 540 before). Not blind.

**When a decision in the sim becomes final** (agrim was most concerned about this point of Codex's review)
- Went through every kind of decision. Hexes, attacks and targets have one clear moment. Abilities don't: whether a stun interrupts one depends on how the champion was written, not on a recording. Of 849 stuns mid-cast in 1,200 runs, 105 interrupted the ability and 744 didn't ([audit and proposal](sim/DECISIONS.md)).
- Fixed: taunts and jumps changed a unit's target without a log entry (4,000 times), and Gnar's casts were counted before they were logged. A test now compares log, counters and board after every tick. All 1,200 fights play out exactly as before.
- Four other rules for a stun barely change the 99 scored fights. That says nothing about which is real: winners aren't the ground truth (agrim). It has to be read from units stunned mid-ability in the recordings. No rule was changed at this point.

**Codex's first reading, scored** (calibration, not simulator work)
- It agrees with our earlier readings on nearly everything, and where the times differed the frames mostly show that Codex is right and we were up to 0.14s off. It missed one thing: the first Mana to come back after a cast, a single pixel wide ([score](research/discussion/0001-calibration.md)).
- Read again in a separate chat, one case came out the same to the frame, with Mana within 1 point. Codex also found a tenth ability that carried on through a stun, Leona's, now in the [list](vod-fights/stunned_mid_ability_2026-12-25.md).
- So its readings can be used for visible effects, numbers and bars. The first small rise of a Mana bar still needs a second look.

**Codex read attack starts, first melee attacks and first steps** (requests 0003 to 0005, blind; nothing changed in the sim)
- Positions can be relied on: it matches our 129 starting hexes, all 66 first steps and 125 of 129 routes, and in three of the other four ours were wrong. So a first step the sim gets wrong is the sim's fault, not the reading's ([comparison](research/discussion/0005-starting-hexes-and-first-steps.md)).
- The wind-ups of Bard, Kai'Sa, Kayle and Lucian hold. All 48 attack times it shares with ours are within 0.02s ([comparison](research/discussion/0003-attack-start-and-launch.md)).
- Fighters do need wind-ups of their own, which corrects the entry above. Nothing delays their first swing, it is just slower than 27%. Units who walk up first seemed on time because the sim also starts their swing too late. Amumu, Wukong and Olaf hit 0.23 to 0.48s later than in the sim ([comparison and proposal](research/discussion/0004-first-melee-attack.md)).

**Three more requests for Codex**
- [When attacks start and leave](research/requests/0003-attack-start-and-launch.md) for six champions, [the first attack of melee units](research/requests/0004-first-melee-attack.md), and [starting hexes and first steps](research/requests/0005-starting-hexes-and-first-steps.md) in eight fights. The last is the first reading of positions Codex is asked for.

**Codex reads the recordings from now on** (agrim: "i think astra is better at multimodal reading, so i want to hand off that task to it")
- Requests, findings and discussion go through files in [research/](research/README.md), one file per question, with instructions for Codex in [AGENTS.md](AGENTS.md) and for Claude in [CLAUDE.md](CLAUDE.md). agrim tells either one to check the folder; nothing runs on its own.
- Codex reads blind, as it proposed: requests don't say what is expected, and it works from a copy of the repo without the simulator or earlier readings.
- The first two requests: a [calibration](research/requests/0001-calibration.md), which has to be scored before any finding changes the sim, and [what a unit does between its cast and its next attack](research/requests/0002-from-cast-to-next-attack.md).

**Checking another AI's review of the simulator** (agrim pasted a review by Codex)
- Its 3-6 result holds: keep Zac and Olaf from acting for two ticks and all 14 readable units are in the right place at 2.5s (10 without), and agrim wins 13.5% (5% without, 200 seeds each). Holding only one of them, or both for one tick, gives 0%. It says that late units commit late, not what makes a unit late. No delay was added, and Tocker's runs 8 and 9 stay the test.
- Holding every unit measured late in 35 recorded fights for as long as it really was gains little: 409 of 492 units right at 2.5s, 404 without.
- Fixed: the event log listed targets that units had looked at and turned down on their first step (720 in 1,200 fights, on 54 boards, such as Braum going for Swain in 3-6). Those fights play out exactly as before. No earlier targeting result used those entries.
- Interrupted casts stay in the log as if they had happened (51 in 570 fights). That is being fixed together with the Mordekaiser bug from the same review, in a separate pull request.
- Branches are named after the change they hold (agrim), now in [CLAUDE.md](CLAUDE.md).

**Rell, Jinx and Shyvana** (agrim: "yes", to fixing the three next)
- Shyvana keeps attacking while she casts as a dragon. The sim stopped her for 1.25s each time, which cost her about a quarter of her damage. She now deals 1.02 of her real damage per second over 14 fights, 0.78 before.
- Jinx and Rell have no fault in their abilities: their hits are the right size on the same enemy. In the sim Jinx shoots Tanks for longer, and more enemies stand around Rell and attack her. That is about whom units attack, and is still open ([sim/STATUS.md](sim/STATUS.md), item 8).
- Dropped: every unit picking its target again after a cast. Deaths fit worse in all but one of the five games.
- Right winner favoured in 91 of 99 fights, as before. Not blind.

**Abilities interrupted by a stun** (from a review of the repo by Codex that agrim passed on)
- Codex was right: Mordekaiser, stunned before his ability took effect, never transformed. He now tries again after the stun. No other champion had this fault, because everything else that lasts starts when the ability takes effect.
- The event log calls an interrupted ability "interrupted", not "cast", so cast times and the replay no longer count it.
- No recorded fight changes: all 114 boards, 30 runs each, give the same result as before. Mordekaiser is on 3 of them.
- Left as it is: Frontman's bigger Health bonus and Manazane start with the first cast and stay if a stun interrupts it.

**The fights the sim still gets wrong** (agrim: "did we ever get to the bottom of that lightshield crest sett round?")
- Stunned units gain Mana. A website said they don't, but the casts in 99 recorded fights fit better when they do. That was the shared cause of three missed Baron Nashor fights (5-3, 5-5, 5-6), which now go to the right winner.
- The Infernal Idol's hits ignore Armor, and Bard's wave goes through the most enemies and weakens by 30% each time. Both dealt too little in nearly every fight they were in.
- 3-6 of the Sona game: agrim saw that the enemy Taric should take the hex Zac lands on. Units now turn to an enemy who has just stepped closer, so Taric, Sett and Braum open as they really did. Zac still goes the wrong way, and agrim's odds there are only 5%.
- agrim worked out why Zac goes right in 3-6: Taric is in his way, so he measures again and Swain is closest. The board agrees (Swain 3 steps, Braum 4, the rest 6). As a rule for everyone it breaks as many first steps as it fixes, so it isn't in the sim. agrim then showed why with the enemy Olaf in 4-2 of the Kayle game: units count on the starting board, and I had counted in the middle of the first step. Units that plan again start 0.03 to 0.09s behind the rest, and Zac is one of them ([measured on 85 fights](vod-fights/set_off_normal/README.md)).
- agrim's reading that a unit plans again when a teammate claims a hex further along its way: the hexes fit for Zac (Taric and Renekton claimed them), and late units do mostly go by the new board (18 of 21). A claimed hex alone isn't enough, though: of 52 units with a longer way and another enemy now closer, 45 set off on time.
- Why units start late (agrim asked): they have to plan their first step again. 50 of 59 late units had their planned step taken, no longer best, or still occupied by a teammate. Units whose step was still best were late 8 times in 287. It held on two games set aside (0 of 104 there, after agrim asked about the one exception and it was Locke taking Smeech's hex), but not for free steps like Zac's by themselves (1 of 10). As a rule in the sim it gains nothing, so it isn't added ([numbers](vod-fights/set_off_normal/README.md#why-units-start-late)).
- Planned two Tocker's runs that put five units in Zac's exact spot, each with a twin that isn't blocked. How to judge them was written down first. Not played yet ([plan](vod-fights/tockers_2026-12-24/plan3/PLAN.md)).
- Your unit against an enemy for one hex (agrim's question): the row nearer the middle wins, then the unit further right on its own player's screen (13 of 13). In exact mirror places the visitor's unit won 4 of 4, which needs a new game to test.
- The rest of 3-6 is right: with the real first steps of four units (Zac, Olaf, the Idol, Camille) most deaths come within 2 seconds of the recording. agrim still wins only 12 to 17% that way, so it was an unlikely win.
- Dropped: changing whom a unit attacks when a taunt ends. Three ways gave the same results over 99 fights.
- Right winner favoured in 91 of 99 fights together with the artifacts below. It was 90 before either, and each alone gives 91 or 92. Not blind. What is left, fight by fight: [sim/STATUS.md](sim/STATUS.md).

**Why player 5 was too weak in the sim: four artifacts did nothing but give stats**
- Gold Collector (their Jhin), Blighting Jewel (their Mel), Silvermere Dawn (their Smeech) and Death's Defiance (agrim's Smeech) are built now. A test fails if an item on a recorded board has no effect again.
- Encore repeats every projectile, not one per cast: Jhin's violins and both of Lucian's ability shots, at a quarter of the damage (6-1, read hit by hit). Once Jhin's violins stay out they pierce too, and everyone behind the first enemy takes 40%, which is the lowest the game data allows.
- In the Kayle game 239 of 265 units now live or die as they really did (232 before), and 105 of 236 damage numbers are in range (92 before). The real winner is favoured in 22 of 23, as before, and in 91 of all 99. These fights were used to build this, so it isn't a blind result. Jhin deals about 0.98 of his real damage per second over 5 fights.
- A first check said 0.73 for him, but `score_all.py --rate` and `--why` left out the Health an execute takes and Death's Defiance's damage. They count both now.
- Nasus's field starts 0.73s after his Mana empties, not 1.2s (6-1). Player 5's still deals about half in 6-3 and 6-5, because agrim's units hit him later in the sim, so he casts 3 to 5s late.

**The Kayle game scored: 21 of 23 winners, blind**
- The best blind result so far. After 1 second 91% of units stand in the right place (82% in the last blind test), and of those that really walk 78%. Waiting for a teammate, the rule from agrim's Tocker's test runs, is worth 8 units here. Lengths and damage are not better than before ([scores](sim/predictions/2026-12-24d_scores.md)).
- Thresh dealt 2 to 5 times too much, because a reading from the day before was understood wrongly. His three drains go to the same enemy when only one is near. Fixed.
- Jhin deals about 0.7 of his real damage. Letting Encore repeat his violins helps but doesn't fit all five fights, so it was not added.

**Blind test on a normal game** (agrim: "vod is ready")
- 23 fights of agrim's Kayle game, 2-1 to 7-1, predicted before any result was known ([predictions](sim/predictions/2026-12-24d_normal_23_fights.md)). It is the first unused normal game since the movement rules and the ability readings went in. 5-1, 5-5 and 5-6 are left out, because items go on during the fight.

**Boards of a new game for a fair test of the sim** (agrim: "vod is ready")
- 23 fights of the Kayle game, 2-1 to 7-1, with 3 left out because items go on mid-fight ([boards](vod-fights/blind_2026-12-24b/README.md)). The predictions were saved before any result was read.

**Results of the Kayle game**
- agrim won 16 of 23 fights, and the game ([results](vod-fights/blind_2026-12-24b/RESULTS.md)). Winners, lengths, deaths, casts, damage and every unit's first 5 seconds are read, so the sim can be scored. The fights are also in the app.

**Kayle and Alistar read from the new game**
- Kayle, over 24 casts: she stops attacking about 4.2 to 4.4s after her Mana empties and attacks again at 5.2 to 5.8. Alistar slams about 0.4s after his does, from one cast ([readings](vod-fights/ability_readings_2026-12-24.md)).

**Seraphine read from older recordings** (agrim pointed to round 5-1 of the December 23 game, after Claude said she needed footage)
- Her stream is 30 notes, not the 10 the sim guessed, and Superstar's high notes all fly about 0.3 to 0.4s after her Mana empties, one for each enemy. About 6 bonus notes a cast fits ([readings](vod-fights/ability_readings_2026-12-24.md)). The sim uses all of it now, and the real winners stay the same.

**Player 5's damage in the Kayle game, hit by hit**
- Encore makes Jhin's violins and both of Lucian's shots hit a second time for a quarter of the damage. Nasus's damage is split into attacks and field for five rounds ([readings](vod-fights/ability_readings_2026-12-24.md)). Live panel files exist for 6-1, 6-2 and 6-6 only, because the enemy's damage was opened at the end in the others.

**Recorded fights that didn't open** (agrim noticed)
- 5 of the 97 recorded fights couldn't be opened in the app, because the board editor was strict about capitals in item names ("Hand of Justice") and the engine isn't. All 97 open now, and a test checks each one against the engine.
- Picking a fight while odds were still running did nothing either. It now stops that run and opens the fight. If a board ever can't be opened, the reason stays in view while scrolling.

**Recorded fights in the app now have everything that was read about them**
- The app ran the second to fifth recordings without the charms, Record Contracts, spotlights, Mystical Instruments, Mixer settings, Hype, Thief's Gloves items and some Infernal Idols, because only the prediction script knew them. Both now take them from [one file](sim/predictions/extras.mjs), and the prediction script gives the same numbers as before.
- agrim's odds in the app move a lot in some rounds: 5-6 of the third recording from 45 to 93% (won), 3-2 of the fifth from 89 to 9% (lost). Not every change helps: 5-3, 5-5 and 5-6 of the fifth, all lost, went up to 50 to 85%. 150 runs each, and not a blind test.

**Kayle and Alistar timed from the Kayle game**
- Kayle's 4.5 seconds start when her Mana is full, about 0.25s before the bar empties. The sim now stops her attacks at 4.25s, as in all 24 casts read, and she attacks again at about 5.5 (really 5.2 to 5.8). Her attacks by the end of her first and second cast are now about 16 and 38 (really 14 to 16 and 34 to 37).
- Alistar's slam comes 0.42s after the bar empties and his Mana returns at 1.33s, from one cast. Winners in the third to sixth recording don't change (69 of 76).

## December 24, 2026

**5-1 of the second recording: an item was missing** (agrim: "sim seems very wrong on this one")
- The enemy K'Sante gets a Bramble Vest during the fight, and the board left it out. With it the real winner goes from 0 to 85%, and at 24s the four biggest damage dealers whose panel was read (Draven, Jax, Kai'Sa, K'Sante) are within 17% of the damage panel. The fight still lasts 29.6s instead of 24.1, so Draven ends too high. No champion was changed for it.
- agrim's rule keeps rounds with a mid-fight item out of scores and tuning, so 5-1 counts for neither. The app still shows it, now labelled. The sim favours the real winner in 13 of that game's other 14 fights (3-1 is the miss, 41%).

**Janna's opening tornado is about 3 hexes wide, not 1** (agrim asked whether it knocked up Teemo in 5-3 of the Gu Feng game)
- It did, along with Swain and Ziggs, each as the tornado reached them. The sim now knocks up exactly those three, in all 40 runs. Whether it is as wide on both sides is from this one fight. The recorded games score the same on winners.

**Kayle attacks while her swords fall** (agrim: "i think kayle does attack while her swords go, its just she has a cast time")
- Two recorded casts, read from stills, agree: her next attack leaves 1.0s after her 4.5 seconds end, while about half the swords, about 0.1s apart, are still to land. The rest go to someone else if the target dies. The sim dropped all swords at once. Her total damage hardly changes. To be checked on her casts in agrim's Kayle game.

**Champions whose damage was off** (agrim said yes to fixing Graves, Rell, Nunu, Garen, Shyvana and Yuumi)
- Compared by damage per second alive, new in `score_all.py --rate` and `--why`, since totals also depend on how long a unit lives. Graves and Vladimir were right all along. Then the live damage panel of 33 fights was read hit by hit.
- Fixed: Garen's wave is 3 hexes wide and hits about 7 enemies, not 5 (0.91 of his real damage, now 1.04). Nunu's ball touches fewer enemies (1.22, now 1.04). Rell does nothing for the 1.5s she takes to mount. Every fifth missile of Jinx counts as an attack for Flickerblades, seen on her bar, and by the same number in the data so do Vi's slams and Zeri's lasers.
- Shyvana's area hits match exactly, so what's left there, and for Jinx, Rell and Yuumi, is about whom they reach ([details](sim/STATUS.md), item 8). In the recorded normal games the real winner is favoured in 69 of 76, was 68. Not a blind test.
- Durability multiplies (agrim: "this is easily cheeckable"): Amumu with two Spirit Visages shows 19% in agrim's own recording, not 20%.

**Damage read hit by hit for the champions the sim gets wrong** (agrim: "yes there should be footage on them")
- Durability from two sources multiplies: Amumu's own panel shows 19% with two 10% items. Shyvana's area hit is 1 hex around her target, Garen's wave is 3 hexes wide to the edge of the board, five of Jinx's missiles count as one attack, and Yuumi throws two discs per cast ([readings](vod-fights/damage_readings_2026-12-24.md)).
- Every hit in 33 fights where agrim had the damage panel open is now in the repo ([panels](vod-fights/panels/README.md)). The first version was wrong: it mixed in the Healing and Blocked tabs, so the reader now checks which tab is open.

**Whom Rakan's feathers hit, by simulating his fights** (agrim: "why not sim the fight and make an educated guess")
- Five ways to hand out the feathers, each with clones reaching 1 or 2 hexes, 400 runs of 6-2 and 6-5 of the third recording. With his real number of casts, sharing the 8 feathers between the enemies gives 3,900 to 4,200 damage in 6-5 (3,858 really) and 4,200 to 5,300 in 6-2 (3,746). 8 feathers for every enemy would give at least 7,500 and 15,400, so they are shared.
- Who gets which feather (in turns, at random, nearest or lowest Health first) can't be told apart: all come within about 10% of each other. The enemies' deaths fit turns and random slightly better. Clones reaching 1 hex, as the text says, fit 6-2 a little better than 2. So the sim stays as it was, with those two marked as guesses.

**Tocker's runs are footage of agrim's own units, not tests** (agrim: "you defintely should not be using these runs as anything but footage for the units on my team")
- The K/DA run had been scored: the sim favoured agrim in 15 of 18 fights. That is not a valid test, so it doesn't count towards the sim's accuracy. The scoring, and the idea that Tocker's enemies have other Health, were dropped, and the Lulu run's predictions won't be scored.
- Kept, because she is agrim's unit: Evelynn takes the hex behind a standing target before anyone else can. The idea for walking targets failed and was dropped ([landings](sim/predictions/2026-12-24b_evelynn.md)).

**How K/DA Akali, Vladimir, Lulu, Thresh, Smeech and Jhin cast** (agrim recorded three Tocker's runs for them)
- Read for the first time: the paint does burn off after K/DA Akali's 3rd cast, Vladimir's chandelier falls on the middle of the board 1.5s after his 5th cast, Lulu's Whimsy comes first, Wild Growth doesn't go to the ally with the lowest share of Health, and Smeech's four strikes are 0.5s apart ([readings](vod-fights/own_casts_2026-12-24.md)). Whom Rakan's feathers hit can't be seen.
- The sim now does all of it: the chandelier's time and place, Thresh draining 75 a second instead of 75 in all, Smeech's strikes and his jump, K/DA Akali riding past the last enemy and her burning paint, and Lulu's Wild Growth going to the Tank with the most items (a guess that fits all 6 casts). In the recorded normal games the sim is as good as before: 68 of 76 winners. Few of those fights have these champions, so that hardly tests them.
- agrim: these runs are only footage of their own units. The winners, lengths and enemy readings already taken were removed again, and the sim isn't scored on them.

**Two of agrim's Tocker's runs predicted before their results** (agrim: "new vod is in. got a bunch of kda, rakan, vlad")
- 18 fights, 2-2 to 3-9, with where units walk and where Evelynn lands. Saved with the code that made them ([predictions](sim/predictions/2026-12-24b_tockers_18_fights.md)). 3-10 is left out, because agrim adds items during the fight.
- Then 9 fights of a second run, 1-6 to 2-5, with what Lulu casts and on whom ([predictions](sim/predictions/2026-12-24c_tockers_9_fights.md)).

**Whom Baron Nashor's musicians attack** (agrim: "why is baron nashor still guessed? dont we have footage")
- Read from all six of his casts: they go for the 4 enemies nearest to him, seem to be shared out evenly, and take the enemy nearest to themselves when theirs dies. Nothing can target them, and they keep playing after he dies ([readings](vod-fights/blind_2026-12-23d/README.md)). The sim does the same now; it used to pick at random. In 6-3 he now deals 12,600 (13,300 before, 12,943 really) in a 15.3s fight (15.0 before, 17.2 really). The rest of the recorded fights are level: right winner in 67 of 76, as before.
- Evelynn's opening: agrim remembered a fight where she teleported in place because her hexes were taken. That fits 3-3 of the Gu Feng game, but not every opening, so where she lands behind a walking target stays open ([STATUS.md](sim/STATUS.md)).

**Units wait for a teammate to get out of the way** (agrim played Tocker's runs 4 to 7)
- The saved predictions settled one of two questions. All 8 units stuck behind teammates waited one or two ticks and took a hex a teammate had left, so the sim now does that. First steps in the test runs went from 71 to 83 of 95 for agrim's units. Normal recordings are level: 990 of 1,125 units right, 67 of 76 winners.
- Which of two equally short ways a unit takes is still unknown: "further left" got 9 of 19 and "nearest the target" 10, so nothing was changed there. The teammates' places matter. Tocker's own enemies go right instead of left, in that mode only ([results](vod-fights/tockers_2026-12-24/plan2/RESULTS.md)).

**Test runs 4 to 7 and the Tocker's loot table** (agrim played all four, and asked for "an accurate tockers loot table")
- In runs 6 and 7 every unit whose hexes in front were full of teammates (8 of 8) waited one or two steps of 1/30s until a teammate set off, then took the hex that teammate left. None stepped aside at once ([readings](vod-fights/tockers_2026-12-24/tests/README.md)).
- The gold, free rerolls, XP and items of each round are read ([loot table](vod-fights/tockers_2026-12-24/loot_table.md)). Gold and kinds of item were the same in every run checked. Stages 2 and 3 were seen once, and agrim's Ionic Spark gold is mixed into some of them.

**Four more Tocker's test runs planned** (agrim: "i can pump out the runs fairly quickly, so dont hesitate")
- They test which of two equal ways a unit takes and what a unit does behind a teammate, each board played as it is and flipped left to right. Any five melee units will do. The predictions and how to judge them were saved before playing ([plan](vod-fights/tockers_2026-12-24/plan2/PLAN.md)).

**What still goes wrong in the first second** (agrim: "we're only at 87%. what is still going wrong?")
- Sorted all 141 wrong units: 85 open wrong, and the other 56 go wrong on a later step. With the real first steps forced, the sim goes from 87 to 94%.
- Gwen's text says she dashes to new targets, and the recordings show she does so at the very start too. The sim walked her there. Now 9 of her 13 openings that need a move land on the right hex. The right winner went from 68 to 67 of 76 ([STATUS.md](sim/STATUS.md)).
- Tried and dropped: other pathfinding methods and targets for the choice between equal ways, a rule from where on the board a unit stands (13 of 26 on other cases, a coin flip), and letting blocked units wait for a teammate to leave.

**App: Home board or Away board** (agrim: "make it a home board or away board thing rather than \"fight on\"")
- Two buttons under team A replace the "Fight on" list. A board that doesn't say which counts as a home board, so nothing is picked by chance any more.

**How long a unit waits when its target dies** (agrim noticed that units don't update their path instantly)
- Read 91 cases, 30 of them checked by eye ([readings](vod-fights/walk_after_kill/README.md)). There is no fixed wait: it runs from 0 to about 0.6s, and seems shorter the longer ago the unit's own last attack landed. That last part still needs a test on other cases.
- Also read whose arena each of 105 fights was on ([list](vod-fights/home_or_visitor.csv)): 61 at home, 44 as the visitor.

**The three Tocker's Trials test runs** (agrim played all three)
- agrim played the same boards against the same enemies in runs 1 and 2, and every unit walked the same hexes at the same times. In run 3 two pairs swapped places and took over each other's routes, so the starting place decides who gets a hex, not the champion ([readings](vod-fights/tockers_2026-12-24/tests/README.md)).
- The right-hand unit of the two got the hex each time. The runs only cover pairs side by side in one row on agrim's side.

**Movement rebuilt from the test runs**
- The board has one fixed left and right, and a visitor sees it turned around. The sim never knew that. A prediction of which fights were on agrim's arena, made from the paths alone, was right in 59 of 69 fights and in all 32 clear ones ([test](sim/predictions/2026-12-24_home_or_visitor.md)). Every fight file now says whose arena it was, and the app lets agrim choose.
- The sim's units now all plan at once, and a unit that loses its hex tries again a tick later. Nothing in walking is random any more. Units in the right place after 1s went from about 81 to 87.5% over five recordings, but the right winners stayed at 68 of 76 ([STATUS.md](sim/STATUS.md)).
- agrim noticed that units don't change their path instantly. While walking they decide at every hex without delay. After a kill a standing unit often waits up to 0.7s. 91 cases gave no clear rule, so that isn't in the sim yet.

**agrim's first Tocker's Trials run** (agrim: "the best way to go is for me to just play a tockers game, send it to you, and then you can gauge what each level looks like")
- Read both boards of all 30 rounds, agrim's gold and levels, and the first 5 seconds of every fight ([tockers_2026-12-24](vod-fights/tockers_2026-12-24/README.md)), so the test boards only ask for what agrim can get.
- The moment each unit sets off can now be read to a few thousandths of a second. Units go in steps of 1/30 s, most together and a few one step later.
- agrim's prismatic Ionic Spark is read too: fans run over the board from about 1.6s and hit every enemy in their way, 14,000 to 20,000 damage a fight ([how it works](vod-fights/tockers_2026-12-24/ionic_spark_prismatic.md)). The sim now has them, 10 to 20% below the real totals in the four rounds they were read from. Where the groups run is still a guess ([STATUS.md](sim/STATUS.md)).

**What that run says about movement**
- Units that lose their hex to another set off exactly one tick (1/30 s) later, so "everyone plans at once, the loser tries again" holds there. Equal first steps look like a fixed rule, not luck: agrim's units went left 21 times out of 21 ([findings](vod-fights/tockers_2026-12-24/FIRST_RUN.md)).
- Three short test runs were designed for agrim to play, with what each idea predicts saved first ([plan](vod-fights/tockers_2026-12-24/PLAN.md)).

**Who a unit attacks next**
- Read [56 cases](vod-fights/target_ties/README.md) from five recordings, 26 of them held back as a blind test of the sim's rule, which it didn't pass. The hits come from the open damage panel, now read by script for a whole fight.
- Corrected 3-5 of the Gu Feng game: Illaoi died at 18.7s and Sett at about 24.7s. The reader had swapped them.

**What is known about movement, and which kind of system fits** (agrim: "you need to structure what you know for sure to have a foundation of what to go off for movement, and then look at possible overarching logic styles that movement could use")
- Separated what the recordings show from what the sim assumes, and compared six kinds of movement system ([write-up](https://claude.ai/artifact/DzYxB3fNoDJ7zr9VAR58WX)). The sim's kind, units deciding one after another, is probably wrong. The recordings fit everyone planning at once and the losers of a clash trying again about 0.05s later. The sim isn't changed yet ([STATUS.md](sim/STATUS.md#how-units-move)).
- agrim asked whether the rules assume movement is deterministic. They did. Who gets a contested hex on later steps could be a coin flip, and agrim offered Tocker's Trials runs, where the same enemy board can be fought again, to test it. agrim's plan: one recorded run to see every round's enemies, then small test boards to repeat over several runs, since a lost round isn't replayed.
- Tried and dropped: when two enemies are equally close, going for the lowest percent of Health. It missed its pass mark on cases held back for the test ([result](sim/predictions/2026-12-24_target_ties.md)).

**Paths of the second recording**
- Read how every unit walks at the start of 15 fights ([paths](vod-fights/blind_2026-12-23/RESULTS.md#walking-paths)), as a blind test of the sim's new rule for two units that want the same hex.

**Olaf's taunt and the enemy Zac in 3-6** (agrim: "the unexplained behaviour is why zac paths left instead of right", "also check olafs taunt")
- Olaf's taunt after his revive now takes every enemy who can hit him from where they stand, instead of everyone within 2 hexes. agrim saw it take Zoe, Syndra and Ashe but not Renekton, Swain or Zac, and in the same game 8 melee enemies two steps away stayed where they were. The 76 recorded fights score about the same (69 right winners before and after, 442 of 795 damage totals close against 447, 333 of 594 death times against 337).
- Zac goes left in the sim only because agrim's Sett steps left first. Sett's step is a tie between two enemies that the sim breaks the wrong way. Seven other tie rules were tried and none was clearly better, so it stays open.
- agrim spotted that Lightshield Crest saves Yunara from a Syndra ability at the end. With the real opening the sim shows the same save, within 0.1s of Syndra's real cast. agrim also asked if winning a "fair share" would show the sim is right when the margins are this small. It wouldn't, so this fight is now judged by its events ([STATUS.md](sim/STATUS.md)).
- agrim pointed out how much crits decide there. Forcing eight of the enemy Syndra's ability hits to crit or not moves agrim's odds in 3-6 from 0% to 71%, with everything else the same. The real ones, read from the Health bars, were about average. Because of luck like this, agrim decided that the winner of one fight is a weak measure, so every fight is judged by its events first.
- The live app was updated to v107, which has the taunt fix.

**Blind test of the movement rules on the second recording**
- The rule found from Olaf's race with the Infernal Idol (after the first step, the unit further left gets the hex) didn't pass: only two such cases, one each way, and no better paths. It is taken out, as decided before the paths were read. What decides that race in 3-6 is open again.
- The rules already in the sim held up on these unseen paths: 81% of units are in the right place after 1s, against 71% with a random turn order ([STATUS.md](sim/STATUS.md)).

**Taunts and Syndra's crits, read from the recordings**
- agrim's description of the taunt ring made it possible to read 12 of Olaf's taunts and three of K'Sante's. All of them get enemies who can already hit the taunter, so K'Sante's taunt is changed too (it used 2 hexes).
- That fixes 3-6 of the Gu Feng game, a clear miss until now: the real winner gets 85%, up from 0%. Two close fights of the Ionic Spark game move the wrong way. Over the 76 fights it is 68 right winners against 69, and 449 of 795 damage totals close against 442. It stays in because it is what the recordings show.
- Every ability hit of Syndra's first eight casts in 3-6 is read. With those crits and the real opening agrim wins 36%, against 11% with free luck.
- The enemy Renekton really picks Sett over Swain after Braum dies, which was only a guess before.

**Olaf's way to the backline in 3-6** (agrim: "in the real game, olaf walks towards the backline, not the infernal idol")
- He goes round because the Infernal Idol takes the last free hex in front of him. In the sim he turns right instead, mostly because of Sett's wrong first step, and otherwise because he beats the Idol to that hex.
- agrim explained why it decides the fight: with Olaf at the back the enemy Swain doesn't step back, so Zoe's ability doesn't kill agrim's Zoe and splash onto Yunara, who can then survive a full one later. Every link shows up in the sim when only Olaf and the Idol trade places (agrim 10% against 0%, Yunara at 100% against 51% Health at 22s).
- agrim's Swain dying 5s early is explained too, by the enemy Renekton's tie and by whom Zoe's second ball hits. So what is left in 3-6 comes down to two target ties and that race for a hex.
- That gave a new idea: once units are walking, the one further left seems to get a hex two of them want (13 of 18 cases), the opposite of the first step. It is in the sim as a rule that is switched off. It was found on fights already used, so it will be tested on the second recording's paths, which nobody has read yet, with the pass mark written down first ([STATUS.md](sim/STATUS.md)).

**Taunts and enemy crits**
- agrim showed what a taunt looks like (a red-orange ring), so taunts can now be read. Olaf's reaches every enemy that can hit him from where it stands, or was already on him, and lasts about 1s. It isn't a 2-hex circle ([12 taunts of his and three of K'Sante's](vod-fights/taunts_2026-12-24.md)).
- agrim's idea of reading enemy hits off the live damage panel works for every unit, not only Syndra: [each hit in 3-6 of the third recording](vod-fights/blind_2026-12-23b/panel_3-6.csv). Her ability crit on [four of eight first hits and six of eight bounces](vod-fights/blind_2026-12-23b/syndra_hits_3-6.csv), including the one Olaf takes after his taunt.

**Blocked and healing in the app** (agrim: "these numbers need to be added in the sim too so we can compare")
- The replay now has the game's three panels: Damage, Blocked (split into physical and magic) and Shields and healing, with the Infernal Idol and clones listed too. For a recorded fight the real numbers stand beside the sim's ([how it works](app/README.md#comparing-with-the-in-game-panels)). Damage now counts overkill, as the game does.
- agrim's screenshots are the panels of 3-6 of the third recording, so [those numbers](vod-fights/blind_2026-12-23b/RESULTS.md) are saved. The sim is close for most units, but its Taric heals and shields about 1,740 and really did 865. The real Olaf blocked mostly magic damage, and the sim's blocks mostly physical.

**Augments** (agrim: "get as many combat augments functional as possible")
- Built 75 more augments and six hero augments (Olaf, Elise, Lillia, Kennen, Sett and Annie). With the 34 from before, 115 of the game's 373 augments now work in fights. The other 258 only give gold, XP, champions or items, and a test checks that none is forgotten ([the list, with every guess](sim/AUGMENTS.md)).
- Almost all augments in agrim's recorded games were built already. Of the new ones only Heart of Steel and Deadlier Blades are in them, so the rest are checked against their texts, not against real fights.
- Heart of Steel makes the enemy Illaoi in the Baron Nashor game live longer, as really happened, but not long enough: in 5-2 it dies at 11.4s without stored Health and 12.8s with a guessed 450, and really at 17.4s. The guess is not in the fight files. The scores of the recorded fights are otherwise unchanged.
- The app has all of them in its augment lists, and asks for a number where an augment grows from round to round.
- Also in: Chalice of Power, Zeke's Herald and Randuin's Omen.

**Champion abilities** (agrim: "try to get champion abilities near completion")
- Checked all 94 champions' ability text against the code and wrote [the list of what isn't complete](sim/ABILITIES.md), with the recorded fights each one is in. It is made from the notes in the code, and a test keeps it up to date. Only Alistar and K/DA Akali are in no recording.
- Added [a script](sim/tools/score_all.py) that runs every recorded fight and shows how far off each champion is. It found a dozen that miss in the same direction in most fights (Nunu, Rell, K'Sante, Olaf and Qiyana most), so those are read from the recordings first.
- On-hit effects now work at 45% per arrow for Ashe and 40% per bullet for Graves, as Riot's notes say. Olaf's revive is a heal that Wound cuts, which the damage panels show. Viego's extra swords, Neeko's kills and Illaoi's Platinum count if a fight lists them.
- First eleven champions rebuilt from [new readings](vod-fights/ability_readings_2026-12-24.md): Pyke, Taliyah, Nidalee, Rell, Teemo, Rakan, Kobuko, Dr. Mundo, Taric, Annie and Galio. The biggest changes: Taliyah's third cast is a wave from behind the enemy's back row, Rell's blasts only reach enemies next to her, and Dr. Mundo and Taric have no cast time. The recorded fights as a whole score the same as before (67 of 76 winners).
- Ten more whose damage was off in most fights: Garen, Qiyana, Zeri, Graves, Olaf, K'Sante, Nunu, Smeech and Vladimir rebuilt, Braum confirmed. Garen's wave crosses the board, Zeri's lasers each cross it through her target, K'Sante's slam hurts only his target, and Nunu rolls through units in wide curves. The sim now favours the real winner in 68 of the 76 recorded fights (66 before this work), and more damage totals (448 against 426 of 795) and death times (348 against 324 of 594) are close. These fights aren't blind any more. Nunu, Smeech, Vladimir and Graves still deal too much.
- A last round from the readings: Lucian, Kayn, Gwen, Kayle, Jhin, Aphelios, Camille and Graves. Lucian dashes along his own row, Kayn lands behind his target, Gwen's snip covers three rows and Jhin starts with one violin instead of none. After all of it the sim favours the real winner in 69 of the 76 recorded fights (66 before), with 447 of 795 damage totals close (426 before) and 337 of 594 death times (324 before). How units walk is unchanged (82.7% in the right place after 1s).

**Abilities read from the recordings**
- Went through four recordings for how about 35 champions' abilities really work, because agrim wants every ability close to complete in the sim. Among the findings: Garen's wave reaches the back row, Gwen's snip covers about three rows, Graves gets no Mana from his empowered attacks, and Taliyah's surf starts behind the enemy ([all readings](vod-fights/ability_readings_2026-12-24.md)). What couldn't be read is listed there too.

**The app**
- The app now shows its version in the top bar, because agrim was playing an older sim than the one being tested and nobody could tell. The build takes it from git by itself ([how to read it](app/README.md#which-version-is-this)).
- The live app moved to the current sim, with the second movement pass and the charms. Before this it ran the code from commit bb61f83, on the evening of December 23.
- Pages built after the second movement pass opened broken, because the build couldn't pack a new kind of import in the engine. Fixed, and a test now plays every recorded fight with the packed engine.

**Movement, second pass** ([evidence, and what's left](sim/STATUS.md#how-units-move))
- Found that units don't stop between hexes, as this log said yesterday. The first frame in most rounds was read 0.05 to 0.15s after units set off, which made every place a little short. Added [a script](vod-fights/reader/routes.py) that corrects it.
- Worked out who acts first: the rows nearest the middle, both teams alike (37 of 38 cases in 39 fights). Two fights from December 22 contradict it. Which of two equally short ways a unit takes is still only partly explained, so the sim picks at random some of the time.
- With both in the sim, units within half a hex of their real place after 1s went from 75.9 to 80.2% in the third recording, but stayed at about 77% in the fourth. The sim favours the real winner in 17 of the third recording's 19 fights (16 before), and 5-6 now leans agrim's way. Damage and death times got slightly worse.

**Ionic Spark game scored** ([scores](sim/predictions/2026-12-23c_scores.md))
- The blind predictions had the right winner in 17 of 20 fights. Two of the three misses were near coin flips, and 5-2 was a clear one.
- agrim asked whether damage, tanked and healed from the recordings are used. Damage already was. Blocked, and shields and healing, are now predicted and scored too. Blocked turned out to mean damage stopped by Armor, Magic Resist and damage reduction. The sim gets it within 9% for a typical unit, and healing within 13%, with some clear errors to fix (Nunu, Galio, Olaf).
- agrim asked whether the Ionic Spark charms were counted. They weren't, so fight files can now list the charms and stat boosters used on a champion. With agrim's five charms the odds in 5-2 went from 2 to 21% and in 5-3 from 19 to 36%, which explains only part of why the sim rates agrim's side too low. The blind score stays as it was.

**3-6 of the third recording**
- Found why the enemy Taric lives too long and Sett dies early, which agrim asked about: the sim sends units to the wrong places at the start. Put where they really stood, Taric, Renekton and the Idol die within 2 seconds of their real times ([details](sim/STATUS.md)).
- agrim found wins easily in the app. The app's older code gives 11% and the newest gives 1%, because the new turn order makes most runs open the same wrong way. The turn order was then tested on the Baron Nashor paths and kept.
- agrim saw 46% in the updated app and sent the board: it is the recorded one with the augment The Drop II added. Without it the app gives under 1% too.
- Checked how far off the sim is there. With the real opening, 10% less enemy damage makes it a coin flip, so the odds look far surer than the sim's own errors allow ([details](sim/STATUS.md)).
- Tried letting the odds allow for the sim's own errors, by making every unit about 15% stronger or weaker at random in each run. It fits the 76 recorded results better, but agrim called it a bandaid: it fixes no cause. Taken out again. The code and scores are in commit 14597f2, for a blind comparison on the next recording if agrim wants one.
- Looked for the real causes instead. The enemy Taric's healing is right per cast. The clearest error found is a tie: after Braum dies the enemy Renekton should go for Sett, not Swain. Fixing that alone doesn't win agrim the fight. Also found that units set off in two waves 0.08s apart, but the first version of that in the sim was no better overall, so no rule changed ([details](sim/STATUS.md)).
- agrim sent a Reddit post on who moves first and who gets targeted. Its targeting rule is the one the sim already has. Its movement rule (Fighters and Assassins first, then higher Attack Speed) doesn't fit agrim's recordings, where the unit further right on the screen won 16 of 19 races between teammates in the same row. No rule changed ([details](sim/STATUS.md#how-units-move)).

**Baron Nashor game**
- Scored the [blind predictions](sim/predictions/2026-12-23d_scores.md): the right winner in 18 of 20 fights. The two misses are fights agrim lost, so the sim doesn't always rate agrim's side too low. 3-2 was a gap in the board: the enemy's Beach Pop instrument was missing. With it, the sim favours the right side there too.
- The second movement rules did not put more units right in these unseen fights (81.0% after 1s, before and after). Letting a unit drop its first target when another enemy is fewer steps away did (83.3%), and helps in the other two recordings as well, so that is in.
- Added the healing that five Prodigy champions give. Healing errors in this game fell from 42 to 18%, but 5-3 now leans agrim's way, and agrim lost it. The sim still makes the enemy too weak in the late fights.
- The Record Contracts in the third recording were read (Zeri, Vi, Sona), which lifts agrim's odds in 6-5, a fight agrim won, from 22 to 35%.
- Built Baron Nashor's cast from the recording, after saving the predictions.
- Saved [predictions for 20 fights](sim/predictions/2026-12-23d_20_fights.md) before any result, for the first time with where every unit walks. That makes it the fair test of the movement rules.
- Added Sweet Treats, Forever Burning Brighter, Malzahar's Composer trait and a few more that those boards use ([list and guesses](sim/README.md)).

**Gu Feng game**
- agrim asked to do this game next. Saved [predictions for 17 fights](sim/predictions/2026-12-24_17_fights.md) before any result, unit routes included. This is the first fair test of when units drop their first target.
- [Scored them](sim/predictions/2026-12-24_scores.md): the right winner in 11 of 17, the lowest of the last four games.
- Three of the six misses had one cause. The sim gave Hyperpop champions Attack Speed and Health for every Hype level, which the fights show they don't get. Without that it gets 14 of 17, and the other recordings' winners don't change.
- The movement rules hold on these unseen fights: 82% of units are in the right place after 1s, against 72% with a random turn order.
- Lee Sin's, Janna's and Wukong's casts now follow timings read from this game.
- Added what its boards need: Gambler's Blade, Mogul's Mail, Verticality III and Sword Overflow. Only the strongest Janna sends the tornado now.

**Reading**
- Read the [results of the Gu Feng game](vod-fights/blind_2026-12-24/RESULTS.md) after the predictions were saved: agrim won 11 of the 17 fights. The paths and damage are there too, and the first [timings of the abilities of Wukong, Janna and Lee Sin](vod-fights/blind_2026-12-24/README.md#ability-timings-wukong-janna-and-lee-sin), which the sim had guessed.
- Read the [boards of the Gu Feng game](vod-fights/blind_2026-12-24/README.md) for the next blind test, after agrim gave the go-ahead: 17 fights, with 4 left out because an item goes on mid-fight. The Mixer, contract, spotlight, Hype and gold are in the fight files this time.
- Added player 2's Beach Pop instrument to 3-2 of the Baron Nashor game. It had been left off the board, and that was the one fight there the sim got completely wrong. The saved predictions were made without it.
- Wrote down [how to read a recording from start to finish](vod-fights/reader/GUIDE.md), with cleaned-up scripts, so a fresh thread can take over. The scripts were tried on the fifth recording: the fight starts and boards they gave matched the ones already read.
- The third recording had no consumables either. The same check showed who held Dr. Mundo's contracts, which had been marked as not read: Zeri, then Vi and Sona.
- Read the [real results of the Baron Nashor game](vod-fights/blind_2026-12-23d/RESULTS.md) after its predictions were saved: agrim won 14 of the 20. Its paths take each unit's start from before the fight begins, so they need no correcting, and they agree that units stop on hexes.
- agrim asked whether the Ionic Spark fights count consumables. They didn't: agrim used [five charms](vod-fights/blind_2026-12-23c/README.md) from 4-6 on. The Baron Nashor game had none. Its Mystical Instruments and how [Baron Nashor's cast](vod-fights/blind_2026-12-23d/README.md) works were read too.
- Checked against stills who attacks whom in 6-5 of the third recording, for the movement rules. That showed the enemy's Training Dummy had been mistaken for Evelynn, so the five rounds with a dummy were read again and their [results](vod-fights/blind_2026-12-23b/RESULTS.md) and paths corrected. The dummy has to be given to the reader like any other unit.
- The first 5 seconds of paths now cover all 20 fights of the Ionic Spark game.
- Read the [real results of the Ionic Spark game](vod-fights/blind_2026-12-23c/RESULTS.md) now that the predictions are saved: agrim won 9 of the 20. At agrim's suggestion the totals for damage blocked and for shields and healing are included wherever those tabs were open.
- Read the [boards of 20 fights from the fifth recording](vod-fights/blind_2026-12-23d/README.md), agrim's Baron Nashor game, for the next blind test. 4-1, 6-1 and 6-2 are left out because items went on mid-fight, by agrim's rule, so Baron Nashor himself is in one fight, 6-3. Results and paths are held back until the predictions are saved.

## December 23, 2026

**Fourth recording: agrim's Ionic Spark game** ([boards](vod-fights/blind_2026-12-23c/README.md))
- Read the boards of 20 fights for the next blind test, checking stars against the damage panel first this time. 2-1 and 4-1 were left out because items went on mid-fight. The real results are held back until the predictions are saved.
- Added the 12 artifacts, 8 augments and the R&B trait those boards use, and corrected Bard's Horn, which costs him 130 Mana more to cast ([list and guesses](sim/README.md)). On the third recording the sim now favours the real winner in 18 of 19 fights (not blind).
- Read six champions' cast lengths and how Light up the Sky, Manazane and The Indomitable work from it, then saved [predictions for all 20 fights](sim/predictions/2026-12-23c_20_fights.md) before seeing any result.

**The app and the repo**
- The fight viewer now shows all damage. It used to hide any hit under 60, so Yunara's orbs (about 24 each) and most early auto attacks never appeared, which agrim noticed. Hits that land together are added up, with auto attacks on the left of a unit and everything else on the right. At agrim's request, a checkbox hides numbers under 60.
- agrim is now listed as the author of commits, with Claude as co-author, because agrim directs the work. Earlier commits keep Claude as the author.
- Started this log and `ARCHITECTURE.md`, at agrim's request. Entries before this one were put together afterwards from the project's notes and commits.
- Put the simulator, recorded fights and roll odds in one web app (`app/`), because agrim wanted one simple place to open. It took over the old simulator link, so saved boards carry on. The separate simulator and roll odds pages were removed from the code.
- Moved the project into this private GitHub repo.

**Movement paths**
- agrim ran many seeds and found none that placed units like the recording, and asked for movement to be fixed first. Saved every unit's path for the first 5 seconds of fights from the third and fourth recordings ([columns and weak spots](vod-fights/README.md)). Units stop between hexes, as soon as they are in range, and not on a hex's middle.
- Changed how units move, using 30 of those fights: each team's front row moves first, equally short paths follow a fixed direction order, reach is 1.18 times the range, and units can stop between hexes. More units stand where they really stood after 1s (72.3 to 73.9% in the third recording, 73.0 to 78.2% in the fourth), so it helps but isn't solved. About ten other ideas were tried and dropped ([evidence and what's left](sim/STATUS.md)).
- With it the sim favours the real winner in 16 of the third recording's 19 fights, down from 18: rounds 5-6 and 6-5 now lean the wrong way. The rules were kept because they follow the recorded paths, not because the scores improved.
- Read from 6-5 whom Zeri attacks: Ekko, not Qiyana. That supports measuring "closest" between hexes, even though it leaves the sim's odds for that round wrong. The enemy Ekko and Evelynn there turned out to be misread.
- Added [sim/STATUS.md](sim/STATUS.md) so a fresh thread can take over: the open problems in order, the evidence for the movement rules, and the state of the blind tests.

**Third recording: 19 blind fights** ([scores](sim/predictions/2026-12-23b_scores.md))
- The sim picked the right winner in 15 of 19 with the boards as first read, and 16 after misread star levels were corrected. All the misses were fights agrim won. Inside the sim's 90% range: length in 13 of 19, deaths 103 of 159, damage 130 of 201.
- Four boards had wrong stars, so stars are now to be checked against the damage panel before predicting.
- Fixed from it: Ashe gets no Mana from her flurries, and Sona's Heartsteel and K/DA effects.
- agrim's front line seemed to die too early in the sim, but the real death times were misread (the Idol was mistaken for Braum), so 3-1 to 4-6 were [read again](vod-fights/blind_2026-12-23b/RESULTS.md). Scored again, the blind predictions have 108 of 160 deaths in range.
- Also fixed: Smeech's cast timer waits for his own shield to end, Bard's meeps are wider, and Dr. Mundo gets the Health his contracts earned, which makes him Pumped Up. The sim now favours the real winner in 17 of 19, but this is no longer a blind result ([what's still off](sim/README.md)).
- agrim explained Yunara's extra orbs: they go to the enemy she is hitting, and any left over when that enemy dies go to her next target. The sim now does that, with the timing read from the recording.
- Compared where units stand 2.5s into all 19 fights with the sim ([script](sim/tools/openings.py)), after the enemy Zac walked the wrong way in 3-6. The sim has a unit on its real hex in about 55% of runs. Tried and dropped: other ways to break ties between equally short paths, and letting go of the first target when someone else is closer. Neither fits clearly better.
- agrim asked whether the opening in 3-6 is just fight luck. It isn't: Zac going right (21% of runs) and Sett and Braum swapping sides (5%) both happen, but never together in 10,000 runs. Forcing the real opening gives agrim 1.6%, against 8% overall, so it isn't why the sim gets 3-6 wrong either. Over all 19 fights, 19 of 130 units stand on a hex the sim almost never gives them, where luck alone would leave about 0.3. Some of those may be misreadings.
- Following 3-6 hit by hit with its real opening showed the main error: enemies treat the Infernal Idol as a Tank, and he has about 40% more Health than the sim gave him. With that fixed, fight lengths are in range in 15 of 19 and deaths in 117 of 159. 3-6 itself only goes from about 2% to 5% with the real opening ([details](sim/README.md)).
- The enemy Evelynn in 3-2 was really Neeko, a misreading. That round was predicted again with the frozen code.
- Evelynn's landings were checked by eye in three rounds. One fits the sim, one is a targeting tie the sim breaks the other way, and one has the hex behind her target taken. A new rule for that last case was tried and dropped, because it rests on one landing and didn't match it exactly.
- agrim recorded a new Ionic Spark game for the next blind test. Before predicting it, how 5 Ionic Spark's personal gifts work was read from the recording, at agrim's suggestion: one member at a time gets 25% AD or AP every 4s, at most once each and most items first. The first version, a gift for everyone every 4s, was wrong.
- agrim asked if a Lightshield Crest bug makes Sett die early in 3-6. The recording shows its shields landing when, on whom and about as big as in the sim, so it isn't the cause. The enemy Taric, who lives about twice as long in the sim, is the better lead ([details](sim/README.md)).
- Still open: 3-6 and 6-1 have the wrong favourite, and the Infernal Idol does too little damage.
- agrim decided to drop rounds where items go on champions mid-fight. Five of the 24 fights were left out.
- Read the Infernal Idol, Bard, Dr. Mundo and Smeech more closely for those fixes ([readings](vod-fights/blind_2026-12-23b/readings_after_scoring.md)), and saved every unit's Health and Mana each half second. In 3-6 the enemy Taric lives to 13.4, not 6.0, and Renekton's spin lands in the same instant as Braum's stun, so it isn't cancelled. Yunara's extra orbs land about 0.017 seconds apart, and turn to her next target if the first dies (agrim's rule, seen on screen). An enemy Evelynn on the 3-2 board was really Neeko, now corrected, and where Evelynn lands was checked by eye in the other three fights.

**Second recording: 15 fights in two blind sets**
- First six ([predictions](sim/predictions/2026-12-23_six_fights.md)): right winner in five. The miss had left out agrim's Illbeats bonus.
- agrim then asked for real champion abilities before more testing, so all 94 champions got their own code, 79 full and 15 partial.
- Next nine ([scores](sim/predictions/2026-12-23_nine_fights_scores.md)): right winner in six, both with the old simple abilities and with the new ones. All three misses were against the same True Damage player.
- The cause was an augment the boards had left out, Celestial Blessing III. Augments on both sides are now always read, and the ones that change fights are being added to the sim. With that and other fixes the sim favours the real winner in eight of the nine, but this is no longer a blind result.
- Wrote a script that reads fights from recordings (`vod-fights/reader/`), and searched both recordings for every champion's cast length.

**Rules worked out from recordings** ([details](sim/README.md))
- Mana that Tanks get from being hit is rounded in two parts.
- A champion gets no Mana while the shield from their own ability is up. agrim confirmed it.
- Tried and dropped: cast times from older game files, which don't match the recordings.

## December 22, 2026

- **Game data** built for patch 19.2b from MetaTFT's file, Riot's patch notes and agrim's reference. This replaced the first plan, CommunityDragon, which had no Set 19 data. Four errors in MetaTFT's file were corrected, and agrim confirmed the open values in game.
- **Roll odds calculator** built, exact rather than simulated.
- **Combat simulator** started on agrim's go-ahead. agrim set the approach: patches and rules are versioned, champions are added one at a time, and a real fight is compared with many runs, not one.
- **Board editor and replay page** built, with agrim's controls: drag and drop, click to change stars, right click to remove, and Copy and Paste for each team.
- **First recording**: five of agrim's fights and one they watched were read and used to correct the sim. The sim has the right winner in all five, but agrim won them all easily and the sim was tuned on them, so that proves little.
- **First blind test**, on the fight agrim watched (2-6): right winner and survivors, and four of five death times in range. Evelynn landed on the wrong hex, which is fixed.
- agrim's idea of matched runs added: force the luck seen in the recording, then look for the first event that differs.

## December 20, 2026

- agrim set the goal: the game understanding of a 1k LP Challenger player. Not beating pros, and not a post-game coach, which they see as slop. They want the full system, not a small slice.
- Wrote the [project plan](https://claude.ai/artifact/8cVs3YuvzTo7WXa3SKjWEa): game data, VOD logging, tracker, playbook, calculators and sim, and an exam.
- Compared the [sources of game data](https://claude.ai/artifact/YFE4frThvAq7bRtTHg3pnc).
