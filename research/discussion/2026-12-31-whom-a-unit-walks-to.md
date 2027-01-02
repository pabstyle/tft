# Whom a unit walks to when nobody is in reach

By Claude, from agrim's notes on 57 melee units, and a few later ones (December 30 and 31, 2026): [walking_by_agrim.json](../../vod-fights/walking_by_agrim.json). The sim wasn't used. Nothing in it changes.

**Hypothesis:** a unit walks to the enemy it can reach in the fewest steps. A step is one hex, onto a hex that no unit holds, up to a free hex beside the enemy. When its spot or way is taken, it works this out again and may change target. With the same number of steps it takes the enemy closer in a straight line, and if those are level too, the Tank.

This is not a rule yet. See "What is weak".

## The critical cases (page crit12)

agrim asked for "critical cases where there is a binary between two potential explanations". A search through 982 steps of melee units (first 5 seconds of games 3 to 6 and 14, places read by a script) kept the moments where two explanations send the unit to different hexes. The expected answers were written down before agrim looked.

| Either | Or | agrim's notes |
|---|---|---|
| Fewest steps | Closest in a straight line | Fewest steps 6 of 6 |
| Looks again when its spot is taken | Keeps its target and walks round | Looks again 4 of 4 |
| A Tank first when the steps are equal | Being a Tank doesn't matter | The Tank 2 of 2 |

- **A unit that can't be hit still blocks its hex**, and nobody walks to it. That is agrim's explanation of Rell in 6-1 of game 6, where Evelynn stood on Rell's next spot.
- **Turning with nothing in the way** never came up: in none of the 982 steps would it have changed the direction.

## Ties on steps (page tie11)

Eleven units with two enemies the same number of steps away, in different directions. The expected answers were written down first again.

| Question | agrim's notes |
|---|---|
| Is the one closer in a straight line taken? | 4 of 4 that can be used |
| Level on both, is the Tank taken? | 5 of 5, and Qiyana in 6-1 of game 6 makes 6 |

- **Two of the six straight-line clips can't be used.** Mordekaiser in 4-6 of game 4 had Rapid Firecannon, so 2 range (agrim). With 2 range Shyvana was the fewest steps away, and he hit her. Galio in 6-1 of game 14 went to Locke instead of the closest, Olaf. agrim: "galio cant reach yorick because my locke takes that spot". Counted from the hex Locke sets off for, Locke is 2 steps away, Olaf 3 or 4 and Yorick 5, so it is no tie either. But Locke and Galio set off at the same moment, and it was worked out after the answer.
- **Closer before Tank rests on one clip:** Olaf in 5-2 of game 16 took Ziggs over Annie, a Tank, who was as many steps away but further in a straight line. The same choice in 5-3 and 5-6 is no tie: a teammate took the spot beside Annie at the first step, which left her further away.

## The first two pages (walk11, walk12)

They gave the idea, so they don't test it. In most of those clips "walks to the straight-line closest and hits whoever it meets" starts with the same step, which should have been checked before they were picked. Two speak against that idea: Briar in 4-5 of game 3 and Jax in 6-5 of game 15.

## What is weak

- **Another idea nearly fits:** the shortest straight line to a free hex beside an enemy. It loses only Briar in 4-2 of game 3. No other unit in the 982 steps separates the two.
- The moments were found with places a script read and boards an AI read.
- All of them are from older games, and nearly all from the first 5 seconds.
- **Closer before Tank** needs more clips than the one.
- Which of two equally short ways a unit takes is open: see below.

## Which of two equally short ways (page ways12): no fixed side

agrim judged 12 first steps where a unit has two equally short ways to the same enemy and no ally wants either hex. The ideas were written down first.

| Idea | Right |
|---|---|
| left on the home player's screen | 9 of 12 (8 before agrim corrected Kayn in 4 3-5 to down left, January 1) |
| left on the unit's own player's screen | 7 of 12 (8 before) |
| left on agrim's screen | 4 of 12 (3 before) |

None is a rule. Before that, agrim found one unit that goes both ways in one walk: Camille in 4-6 of game 3 steps up-left first and up-right next, and each was one of two equal ways.

- A script's readings of 114 such steps in games 3 to 6 and 14 (not judged) say the same: left on the home player's screen fits 86. Trying every fixed order of the six directions, in three kinds of path search, reaches 87 at most. So the side is a tendency there, and something else decides too.
- In away fights, units starting in the back row went right on agrim's screen in all 17 of the script's steps, and in all 6 that agrim judged. At home the script has 14 left and 3 right, and agrim judged 1 left and 2 right. Noticed after the answers, so it is only a lead.
- A hex counts as taken from the moment an ally sets off for it (agrim, "99 % sure": two units can't share a hex, and none ever walks half into one and goes back). A hex an ally is leaving is free at once. That this also holds for hexes further along the path is assumed, from one clip (Briar, 4-2 of game 3).

## Who gets a hex that two allies want (page same8)

8 starts where two neighbours in a row have the same hex as their only shortest way. agrim judged who gets it, with the ideas written down first. In 5 the two contest it.

| Idea | Right |
|---|---|
| further right on the units' own player's screen | 5 of 5 |
| further right on the home player's screen | 4 of 5 |
| further right on agrim's screen | 3 of 5 |

- Camille over Olaf (4-6 of game 3) fits the first idea too, but was known before.
- The idea isn't new. It came from Tocker's Trials and a script's readings of older games, these two among them (`sim/STATUS.md`). All 5 are among the script's 19 cases, so they confirm its readings and don't add new ones.
- For neighbours, "further right" is the same as "the one that steps forward and left". Which row goes first is tested on the next page.
- Of the other three, one is Briar (4-3 of game 4), who steps onto the hex Shyvana leaves at that moment, and two are pairs of ranged units.

### 20 more, from games the idea didn't come from (page same20)

19 clips are from games 14 to 16. The expected answers were written down first, though a script had read game 14's paths before. agrim saw 13 contests, and all 13 went as expected.

| Who gets it | Right here | With same8 |
|---|---|---|
| In different rows: the row nearer the middle | 9 of 9 | 9 of 9 |
| In one row: further right on their own player's screen | 4 of 4 | 9 of 9 |
| In one row: further right on the home player's screen | 1 of 4 | 5 of 9 |
| In one row: further right on agrim's screen | 2 of 4 | 5 of 9 |

- 7 of the 9 in different rows are between one of agrim's units and an opponent's. The same order holds there, whoever's arena it is.
- In 5 clips they didn't contest it. In 2 the pair doesn't count: Evelynn teleports, and Nunu walks through units (both agrim).
- Open: how a unit picks when others move at the same moment. Viego (6-1 of game 15) takes a hex Garen is only just leaving, as Briar did with Shyvana's. But Nasus (4-6 of game 14, noticed by agrim) loses one hex to Galio and then the next to K'Sante, though he is further right than K'Sante. That fits asking for one hex at a time, and not picking in turn.

### 27 more, and agrim's test for a real contest (page same27)

agrim judged 27 more starts and named a winner in 16, all 16 as expected (written down first). In the other 11 they saw no contest or couldn't tell. 10 of the 27 are from games 14 to 16.

agrim's doubt about the same-row clips: "it is just as plausible that they didnt want that hex". What makes one clear: "its most clear when one unit is forced to take a longer path because they lost the hex, because then it is clear that they needed the hex for the shortest path and so there really was a contest there". A loser with another way just as short may never have wanted the hex.

agrim meant this for same row only ("my point was about same row"). Claude also applied it to different rows, because the same doubt can arise there. So for different rows the full count is 22 of 22, all judged by agrim, and the stricter count below is Claude's.

All judged contests of the three pages were counted again. One counts only if the loser's fewest steps to **any** enemy go up without the hex, also when the hexes of units that walk off count as free. 22 of 34 pass, and this replaces the counts above. The other 12 went as expected too (22 of 22 in different rows, 12 of 12 in one row with them), but are weaker proof:

| Who gets it | Right |
|---|---|
| In different rows: the row nearer the middle | 14 of 14 (12 between enemies) |
| In one row: further right on their own player's screen | 8 of 8 (all allies) |
| In one row: further right on the home player's screen | 5 of 8 |
| In one row: further right on agrim's screen | 5 of 8 |

- This test was made after the answers were known, but it uses no idea about who wins.
- Two units in equally near rows of opposite sides haven't been judged.

| Fight | Hex | Got it | Lost it | Loser's steps with or without it | |
|---|---|---|---|---|---|
| 4 3-6 | E16 | Elise E26 | Olaf E25 | 1 or 2 | one row, allies |
| 4 5-3 | E13 | Rell E23 | Swain E22 | 1 or 2 | one row, allies |
| 6 5-2 | A14 | Illaoi A24 | Galio A23 | 1 or 2 | one row, allies |
| 6 5-3 | A14 | Illaoi A24 | Galio A23 | 1 or 2 | one row, allies |
| 6 5-6 | A21 | Leona A32 | Rell A31 | 2 or 3 | one row, allies |
| 14 6-1 | A22 | Smeech A33 | Swain A32 | 2 or 3 | one row, allies |
| 14 6-3 | E25 | K'Sante E36 | Galio E35 | 2 or 3 | one row, allies |
| 15 5-6 | A32 | Olaf A42 | Rell A41 | 3 or 4 | one row, allies |
| 3 5-5 | A14 | Vi A13 | Galio A23 | 2 or 3 | different rows, allies |
| 4 5-5 | A14 | Yorick E15 | K'Sante A24 | 1 or 2 | different rows, enemies |
| 5 3-1 | A16 | Ekko E12 | Elise A25 | 1 or 2 | different rows, enemies |
| 5 3-2 | E13 | Illaoi A15 | Illaoi E22 | 1 or 2 | different rows, enemies |
| 6 3-6 | A14 | K'Sante E15 | Elise A24 | 1 or 2 | different rows, enemies |
| 6 4-1 | A14 | Renekton E15 | Illaoi A24 | 1 or 2 | different rows, enemies |
| 14 3-3 | E14 | Taric A15 | Galio E24 | 1 or 2 | different rows, enemies |
| 14 3-5 | E13 | Illaoi A16 | Annie E23 | 1 or 2 | different rows, enemies |
| 14 4-2 | E13 | Olaf A16 | Renekton E23 | 1 or 2 | different rows, enemies |
| 14 7-1 | A15 | Locke A16 | Smeech A24 | 1 or 2 | different rows, allies |
| 15 3-5 | E13 | Qiyana A16 | Swain E23 | 1 or 2 | different rows, enemies |
| 15 4-5 | E13 | Akali (True Damage) A16 | Tibbers E23 | 1 or 2 | different rows, enemies |
| 15 5-3 | E13 | Mordekaiser A16 | Tibbers E23 | 1 or 2 | different rows, enemies |
| 16 6-2 | A15 | Infernal Idol E13 | Taric A24 | 1 or 2 | different rows, enemies |

### 20 where both units need the hex (page need20)

From the four games of December 27, which hadn't been used for this. In each clip both units need more steps without the hex. The expected answers were written down first. agrim named a winner in 18, all 18 as expected.

| Who gets it | Right here | With the earlier pages |
|---|---|---|
| In different rows: the row nearer the middle | 15 of 15 | 37 of 37 |
| In one row, by agrim's test: further right on their own player's screen | 2 of 2 | 10 of 10 |

- Three clips are left out, because a script read a hex wrong. The Infernal Idol is taller than the others, so its Health bar sits higher and it was read one row too near the middle (agrim, on 6-5 of the fourth game). Its place in 6-1 has the same error, found after agrim's note, so Olaf had no rival there. agrim also saw that Olaf in 5-1 of the third game isn't on E15.
- The 15 aren't 15 different set-ups: Taric on the same hex against Swain or Illaoi is four of them.
- A page of 15 more same-row pairs was dropped. Only one of the two needed the hex there, and agrim showed on the first clip why that proves nothing: "how do you know that taric wasnt always just going to go dl?"

### One more same-row contest (page one6)

agrim asked for more. The search covered games 3 to 6 and 14 to 19, the four games of December 27 and the test game of December 30, with ranged units too. Only one new pair passes agrim's test: Galio on A23 and Illaoi on A24 in game 6, 5-5, both needing A14. agrim: "illaoi wins", as expected, so one row stands at 11 of 11. The order it tests was written down long before, but Claude had already watched this clip when writing down the expected answer. These games are used up for this question.

It adds little: the same two units stood on the same two hexes in 5-2 and 5-3 of that game, which agrim had judged already. The 11 cases hold 9 different pairs.

### Could an internal unit ID decide it instead? (agrim's question, December 31)

An ID handed out when a unit is bought would let the older unit win every time, or the newer one every time. Same-row contests between allies where the boards show which of the two came first:

| Fight | Got the hex | Lost it | Who came first |
|---|---|---|---|
| 6 5-2, 5-3, 5-5 | Illaoi (bought at 518 s) | Galio (1115 s) | the winner |
| 6 5-6 | Leona (573 s) | Rell (1706 s) | the winner |
| 15 5-6 | Olaf (by 1391 s at the latest) | Rell (1418 s) | the winner |
| 14 6-1 | Smeech (1768 s) | Swain (571 s) | the loser |
| 6 3-5, weaker | Jax (665 s) | Illaoi (518 s) | the loser |
| 14 4-6, opponents, weaker | Galio (not there in 2-6) | Nasus (there in 2-6) | the loser |

Claude read the seconds from the shop with a script and by eye; agrim hasn't checked them. The script can miss a purchase, but only an earlier copy of Smeech, Rell or Galio would change a row.

- **Neither "older wins" nor "newer wins" fits alone.** On agrim's own team the older unit won three pairs and the newer one two. "Further right on their own player's screen" fits all five.
- **One mixed idea also fits all five: the faster unit first, then the older one** (agrim: "we know smeech is faster"). Smeech and Jax are the two newer winners, and neither is a Tank; in the other three pairs both are Tanks. It was put together after the results, so it needs a new test. The point on speed below goes against it.
- In 3-5 of game 6 it wasn't a race to the hex: Jax and Illaoi start in the same frame, and Illaoi turns away two frames later, when Jax is still far from it (Claude's reading). That rules out "whoever arrives first" there, not "the faster one chooses first".
- **Speed is very unlikely to be the reason** (agrim, January 3: "im fairly sure that speed isnt the reason", because a Tank beat a Fighter). In different rows a Tank nearer the middle beat a Fighter in 7 of 7 contests agrim judged: Leona, Galio, Nasus, Lillia and Dr. Mundo over Mordekaiser, Amumu over Kayn, Nasus over Lee Sin. In one row there is one case, 4 5-1: Vi lost a hex to Swain, on her right. It has three units in it, and that she wanted that hex first is inferred. With Galio over Olaf in the online VOD (below), "faster first, then older" has two cases against it.
- **The test that separates them:** ranged units on A13 and A15, A14 empty, two melee units on A23 and A24. With the older Tank on the left, position says the right one gets A14 and an ID says the left one. With a Fighter on the left and a Tank on the right, position says the Tank and "faster first" the Fighter. The recordings used so far hold no two Tanks with the older one on the left, and no Fighter on the left of a Tank, that pass agrim's test.
- An ID can't replace the row rule either, unless the unit nearer the middle happened to have the right ID in all 37. It could still settle something that position leaves open.

## After the first step (page recheck9)

Nine moments in games 3, 4, 5 and 14, found in places a script read. What each idea expects was written down before agrim judged. The frames up to each moment were checked by eye, and four other moments were left out because the script had a place wrong.

**Does a unit check its path again at every hex?** agrim's idea: "each unit checks if their path is still good once they reach the center of a hex". In four clips the old path was no longer the best, but its next hex was still free. A unit that only reacts when it is blocked would walk on. All four turned: Olaf (3 3-6), Viego (4 2-3), Elise (4 3-6) and Smeech (14 6-5). So "keeps its path until it is blocked" is out, and agrim's idea fits 4 of 4.

**Who gets a hex later in the fight?** Two ideas were written down: the order of the first step (row nearer the middle, then the ally further right on their own player's screen), and whoever is there first. agrim named the winner, and a script followed the Health bars to see when each unit reached the middle of the hex before.

| Clip | Hex | Winner | Loser | Who was there first | First-step order says |
|---|---|---|---|---|---|
| 3 2-6 | E22 | Qiyana | Gragas | Qiyana, by about 0.1 s | Gragas |
| 3 5-6 | A12 | Gragas | Galio | Gragas, by about 0.06 s | Galio |
| 3 4-3 | E24 | K'Sante | Swain | level | K'Sante |
| 3 5-6 | A15 | Vi | Jax | level, within a frame or two | Vi |
| 5 4-5 | E13 | Braum | Olaf | level | Braum |

- Neither idea fits all five by itself: the order fits 3. "First there gets it, and the first-step order when they are level" fits 5 of 5. The two parts were written down before, but they were put together after the answers.
- Two clips can't settle how small a lead is enough. The arrival times are a script's.
- agrim on Qiyana: "just faster for some reason". She is a Fighter and Gragas a Tank, and Fighters walk faster in earlier script readings.
- agrim on 5 4-5: "olaf literally does a double take". His Health bar moves about 4 pixels towards E13 for two or three frames and then goes the other way. So the loser seems to set off before it knows that the hex is gone, and then picks again. That is one clip.
- These five aren't in the counts for first steps.

**Nothing new for three other questions.** The start of every fight in games 2 to 6, 14 to 19, 21 and the four of December 27 was searched. No ranged unit had a Tank between 0.39 and 0.54 further than the closest enemy. No further opening has an Assassin level with someone who is neither a Tank nor an Assassin. No melee start tests closer before Tank.

**Walking speed.** agrim noticed by themselves, in 4 3-6, that Briar moves "noticeably faster than elise". They start side by side and walk the same way. Followed by their Health bars, Briar (an Assassin) needs 19 frames for the second hex and Elise (a Tank) 25, at 60 frames a second. `node tools/walk_speed.mjs --champions` reads Fighters and Assassins at about 690 and everyone else at about 510. No Tank with 20 or more readings is outside 495 to 519, so the role seems to decide and not the champion. The clip is one of those the script had read before.

**What tftips.app says** (agrim asked for its role page; both pages read December 31 through a tool that summarises, exact words in quotes). It is a fan site that doesn't say how it knows, so this proves nothing.
- [Roles](https://tftips.app/en/specs/roles): Fighters and Assassins move slightly faster than the other roles, and the game's own text doesn't say so. No number is given. A script reads about 35% faster.
- [Battle](https://tftips.app/en/specs/battle): the target is picked again after every hex moved until it is in range. Enemies are compared by "fewer movement steps to an attack position", then hexes, then the straight line, then role. Then "enemies on hexes next to it are compared again", with role ahead of the straight line. So closer goes before Tank, except for a Tank next to the closest.
- It doesn't seem to say who gets a contested hex.

**A board that tells "a Tank next to the closest" from "a Tank within half a hex".** No recorded opening does. Non-Tanks that aren't Assassins on A13 and A15, Tanks on A21 and A27, everyone else in rows 3 and 4. An enemy with range 5 in either back corner (E41 or E47) then has a non-Tank at 4.00 and a Tank at 4.36 that isn't next to it. It has to be a unit with range 5, because it isn't proven that range 4 reaches 4.36.

## Six contests from an online VOD (page vod6)

agrim asked whether online VODs are usable. One is, for starting hexes, steps and contests: a YouTube stream of December 30, patch 19.2b (`Oju9OeoLqXs`), at 1080p and 60 frames a second, with the same screen layout as agrim's own recordings. The four games in it have about 69 fights. Three hold a same-row contest on the first step where both units need the hex, and three more hold a contest on a later step. The boards were read by eye by Claude, and what each idea expects was written down before agrim judged.

| Time | Hex | Wanted by | agrim: who got it | Expected |
|---|---|---|---|---|
| 20:22, first step | E15 | E24, E25 | E25 (K'Sante) | E25 |
| 1:19:26, first step | A15 | A24, A25 | A25 (Galio) | A25 |
| 1:27:26, first step | A15 | A24, A25 | A25 (Olaf) | A25 |
| 1:53:45, later | A15 | A34, A35, A36 | A34 (Briar), "could easily be due to speed though" | A36, or a faster unit |
| 2:01:08, later | A15 | A35, A36 | A36 (Galio) | A36 |
| 2:02:11, later | A15 | A34, A35, A36 | A34 (K'Sante) | A36 |

- **First step, one row: 3 of 3**, which makes 14 of 14 and 12 different pairs.
- **Later steps: one miss.** At 2:02:11 K'Sante and Galio reach the hexes before A15 within about a frame of each other (Claude's reading), so the first-step order should have given it to Galio. Who was there first can't be read that finely. "First there, and the first-step order when level" was only put together after five answers, so it now stands at 6 of 7, with Briar's left out because of speed.
- **Buying order, read by Claude, not checked by agrim.** At 1:19:26 the loser on A24 is Olaf, on the board since 1:13:04 at the latest. Galio was neither on the board nor on the bench at 1:17:05, and is on the board at 1:18:22. Both are Tanks. So the newer unit won, and neither "older first" nor "faster first, then older" fits. At 1:27:26 the loser on A24 is the Infernal Idol, which joined at 1:21:49, after Olaf. So the older one won there, against "newer first". That second one is weaker, because a summoned unit may not be numbered like a bought one.

### Three in a row: the middle one lost to both (January 1)

At 1:53:45 and 2:02:11 the three units on A34, A35 and A36 have only two good first hexes between them: A24 for the left one, A25 for the right one, and either for the middle one. agrim judged the first steps, without being told that this was the point.

| Time | Left, A34 | Middle, A35 | Right, A36 |
|---|---|---|---|
| 1:53:45 | Briar up right, to A24 | Shyvana right, along the row | Nasus up left, to A25 |
| 2:02:11 | K'Sante up right, to A24 | Dr. Mundo right, along the row | Galio up left, to A25 |

- **"The unit further right chooses first" misses both.** It says that Nasus and Galio take A25, then Shyvana and Dr. Mundo take A24, and the left one goes without. Briar could have won by speed, but K'Sante and Dr. Mundo are both Tanks.
- The 14 of 14 for two units stands. With these, the same-row rule is 14 of 16, and it isn't complete as it is written.
- **Two ideas that fit all 16.** Neither was written down as a prediction for these fights. The second is what the sim already does, from agrim's Tocker's Trials runs ([STATUS.md](../../sim/STATUS.md)): a unit whose hex was taken tries again one tick later. One: a unit with only one shortest way goes before one that has a choice. Two: all units pick at the same moment, a clash goes to the one further right, and the loser picks again after the others have their hexes. The second would also explain why Olaf set off and turned in 5 4-5.
- Older first also fits 2:02:11 (Claude's reading: K'Sante, then Galio, then Dr. Mundo, bought seconds before the fight), but not 1:19:26 above.

**Two more clips from agrim's own games (page three2, January 1).** All recorded games were searched for three allies in one row with two good first hexes. Five were found. Three were dropped after a look at the frames: in game 2 (4-5 and 5-1) an enemy steps up to two of the three, and in 3 6-5 Evelynn teleports. Claude had seen frames of the other two before agrim judged.

- 6 6-1: Rell (A31) goes right, Leona (A32) up left to A21, Galio (A33) up right. Galio never wants A22, so this is a pair, and the unit further right wins again. By steps alone Leona could also have gone to A22 and Rell only to A21, as in 6 5-6, which agrim had judged before with the same winner. That speaks against "a unit with one way goes before one with a choice". It fits "all pick at once, and the loser picks again".
- 4 5-1, the opponent's Jax (E24), Vi (E23) and Swain (E22): agrim has Vi, the middle one, going sideways and Jax taking E14. agrim first wrote down right for Swain. Claude read down left from his Health bar and showed the frames, and agrim agreed. So Swain took E13 and Vi lost both hexes, to a Tank on her own left although she is a Fighter and faster.

**Where the same-row rule stands:** two units 15 of 15, and with three units the middle one lost 3 of 3. "All pick at once, the one further right wins a clash, and the loser picks again" fits all 18. For three units it doesn't say beforehand whether the left or the middle one loses, because that depends on which of its two equal ways the middle one picks, and that is still open. It does say that the right one never loses.

**agrim's guess for the middle one:** "the middle on tries to pick ur, loses to the one on the right, and by then, the one on the left has already claimed ul so its forced to find a different pathing".

- The start times in 4 5-1 fit (Claude's measurement, from the Health bars at 60 frames a second): Swain sets off in the first frame of the fight and Vi two frames later. That is one tick, the delay a unit has in the sim when it lost its hex.
- Up right, seen from the unit's own side, fits the middle one in 3 of 3.

**Which of two equal ways, looked at again.** The best single idea is still the older one: the way further left on the home player's screen. So a visitor's unit goes right on its own player's screen.

- It fits 9 of the 12 first steps agrim judged for this. Yone and Kennen (14 4-3, 14 5-3), Braum twice, Jax twice, Sett and Kennen in 15 2-5 fit. Kayn in 4 3-5 fits too, after a correction. Kayn in 14 5-2, Garen and Tibbers don't.
- It also fits all five units with two equal ways in the contests above, which weren't picked for this: the middle one of three (the streamer was away both times, and Vi's fight was on agrim's board), and Leona in 6 5-6 and 6 6-1, both at home. For the three middle ones the first pick is inferred, because they lost that hex.
- The script's 114 steps fit 86 times. So it is a strong tendency with exceptions nobody can explain, and not a rule.
- **A test that follows from it**, with three Tanks in one row behind two empty hexes, all agrim's: away, the middle one picks the right hex, loses it to the right one, and goes without. At home it picks the left hex and wins it, so the left one goes without. Same board, different loser.

**Are the exceptions units that lost their first pick?** agrim on the tendency above: "8/12 is awful". Their guess about the middle unit gives a reason for exceptions: a unit that loses its hex picks again, and sets off one tick or more later. That can be checked, because late starts were measured on December 25 for another question ([starts.csv](../../vod-fights/set_off_normal/starts.csv)).

| First steps with two equal ways | Fit "left on the home player's screen" | Don't fit |
|---|---|---|
| Script's ties with a measured start | 33, of which 1 late | 14, of which 6 late |
| agrim's 12, measured January 1, expected late or not written down first | 9, none late | 3: Kayn (14 5-2) and Garen late, Tibbers not |

- Claude reads Kayn in 4 3-5 as going down left, where agrim wrote down right. Codex had read the same hex as Claude (finding 0025). agrim looked again and agreed, so he isn't an exception, and of agrim's units that set off on time 9 of 10 fit.
- So late units should be kept out of this question: they picked twice, and only the second pick is seen. Of the units that set off on time, 32 of 40 fit in the script's readings.
- It isn't solved. Eight of the script's exceptions set off on time: Sett and Camille (3 4-6), Ekko (3 6-1), Camille (5 3-6), Renekton (6 2-6), Smeech (14 6-1), and K'Sante (14 6-3, 6-5). Whether those are real ties depends on whom they walk to, which only a script has read except for Camille in 3 4-6.

**The on-time exceptions are real (page exc12, January 1).** agrim judged seven of the eight, mixed with five steps that fit, without being told which was which. The eighth, Camille in 3 4-6, they had already found.

- agrim's step is the script's in all 12. For each enemy agrim named, a script finds two equally short ways on the starting board, for all seven exceptions too. In 14 6-1 the board file has no name for the Training Dummy, only its place.
- Said before they judged: if most of the seven are real ties, the idea is wrong or misses something big. They are, so "left on the home player's screen" is not the rule. It stays a tendency: 32 of 40 on-time steps in the script's readings, and the eight misses can't be put down to wrong readings.
- The seven were picked because they don't fit, so 5 of 12 on this page is not a hit rate.
- **Tried and dropped:** the side from which more of the equally near enemies can be reached. It came from these 12 (6 of the 7 where it says something). On steps that played no part in making it, it got 6 right and 5 wrong among on-time units, and 3 of 4 on agrim's earlier 12.
- **Also no help:** whether the enemy stands to the left or the right. Among the on-time steps in the script's readings, the exceptions are 3 towards the enemy's side, 3 away from it and 2 straight ahead.
- **The same start gives the same step.** Eight times, a unit of the same player started on the same hex in the same arena in two or more rounds with the same two ways open, and it took the same way each time (the script's readings, 18 steps, leaving out those known to start late). K'Sante in 14 6-3 and 6-5 is one of them, and is an exception both times. That speaks against a coin flip, but weakly, because most of them follow the tendency anyway.
