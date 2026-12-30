# Which of two tied Tanks a melee unit attacks

**No rule yet.** The leading idea is "the Tank agrim first bought later is attacked", counted from the first copy ever bought. It is right in 73 of 75 cases, including all 8 of a [test game](#the-test-game-december-30) played to break it. The 2 misses, both in game 18, are unexplained. Nothing is added to the sim.

**Cases:** three new games agrim recorded on December 29, 2026, with every tie where a melee unit of another player starts next to two of agrim's Tanks: [two_tank_ties.json](../../vod-fights/two_tank_ties.json). agrim judged whom each unit attacked. The boards, stars and the times of purchases, sales and merges were read by Claude. One clip was dropped, because agrim saw that only one of the two Tanks stood in the front row. What each idea expected was written down, outside this repo, before agrim judged. Copies, sales and merges were read afterwards, so every idea about them was fitted to known answers.

## First bought later

| Game | Right | |
|---|---|---|
| 17 | 24 of 24 | The dearer Tank only 10 of 21, so cost isn't behind it |
| 18 | 10 of 12 | Misses: 4-6 E15 and 5-2 E14, Swain over Illaoi. In 3-1 and 3-3 it was Illaoi over Swain |
| 19 | 30 of 31 | Miss: 6-1 E15, Braum over Swain |

- All 3 misses are between two upgraded Tanks, so upgrades may matter (agrim: "it may have something to do with an upgrade override").
- Playing away from home isn't the reason: Swain beat Illaoi at home and away in game 19.
- The Infernal Idol was attacked over Olaf and Braum every time. It is assumed to be a Tank.
- Many cases repeat a pair, so 67 is not 67 independent tests.

## What was tried and fails

| Idea | Fails on |
|---|---|
| Any upgrade makes a Tank new | Game 18: Illaoi was upgraded after Swain, and Swain was attacked |
| Only an upgrade on the board does | Game 19: 25 of 31. Game 4, 3-6: Taric was upgraded on the board before the fight, and Annie was attacked |
| The upgraded Tank counts from its first, second or last copy | Game 18: each of Illaoi's copies came after the matching one of Swain |
| The last copy bought counts, spares included | Game 17: a spare Rell was bought before 5-1, and Yorick was attacked in 5-1, 5-2, 5-3 and 5-5 |
| Once both are upgraded, more stars and then higher cost | 12 of the 29 older ties between two upgraded Tanks |
| The one moved last, or put on the board last | Game 18, 4-3: Braum over Swain, who was moved after Braum. Game 17: Yorick over Rell, who was put on the board last |
| Selling a spare makes that Tank new (agrim: selling Swain 4 and 5 is "most likely to be a cause") | Alone, game 18: Swain would then be newer than Braum, and Braum was attacked in four fights. Together with upgrades, game 17, 5-6: Swain was upgraded at 29:21, no Rell or Yorick was sold after that, and both were attacked over Swain |
| A hidden list of agrim's units, the one further back is attacked | Game 18, all 12 versions |

**The hidden list:** every unit takes a place in a list. The 12 versions, written down before the log was made, are three ways to fill and close gaps (a new unit takes the first free place; it joins the end and the rest close up; it joins the end and the last one moves into the gap) times four ways to merge (the merged Tank keeps the place of its first copy, its last copy, the copy on the board, or gets a new one). Claude logged about 60 purchases, sales and merges in game 18 up to 4-6 and tried 24 orders where the stills leave the order open. Every version misses at least one of agrim's answers in every order. Ten miss only the Swain and Illaoi tie in 4-6. Because all of them fail there, games 17 and 19 weren't logged.

## The leading idea (agrim, December 30)

**The Tank agrim first bought later is attacked, counting from the first copy ever bought, even if it was sold again.** It is right in 65 of 67. agrim: "the rule fits too well in all the other cases for this to be something to throw it out". So it stays the leading idea, but it isn't a rule yet.

- **Sold copies (agrim's idea):** in game 19 a Swain was bought at 4:48 and sold by 5:04, long before the copy that stayed. Counted from there, Swain is older than Braum, and 6-1 fits. This was found after the answer was known.
- **Bought, not put on the board:** where the two orders differ, the one bought later was attacked. Game 17: Rell was bought first but placed after Yorick, and Yorick was attacked in all six ties. Game 18: Braum was attacked over Olaf twice and over Swain four times, though the other one was placed later. Claude read the times from stills and didn't follow every later swap.

**Open exception: Illaoi in game 18, 4-6 and 5-2.** Illaoi was bought after Swain, but Swain was attacked. agrim confirmed the order: two Swains, two Illaois, Swain's upgrade, Illaoi's upgrade. Nothing tried explains it.

- **Upgraded on the bench, so it goes behind (agrim's idea):** it fixes both fights, because Illaoi was upgraded on the bench and Swain on the board. But it fails in game 17, 5-6: Rell was upgraded on the bench at 25:26 and Swain on the board at about 29:21, and Rell was attacked.
- **Taken off the board and put back:** Illaoi was, but so was Rell in game 17, around that upgrade. It fails on the same fight.

**The Swain that was upgraded was the second one:** agrim remembered swapping in a later Swain, and the recording shows it. The first Swain left the board at 14:13. The second went on at 17:10 and was upgraded there. The two were swapped on the bench at 15:13, which Claude checked frame by frame. Both are older than Illaoi, so this doesn't explain the misses. The 12 hidden lists were run again with this correction, and all still fail.

**The two misses came with a swap of sides (December 30):** agrim asked whether the wording hides the answer. "Flipped" did. In 3-1 and 3-3 Illaoi stood on agrim's right of Swain and was attacked. In 4-6 and 5-2 Swain stood on the right and was attacked. So for this pair the right one was attacked all four times, and nothing need have happened to Illaoi. Side alone is no rule: it gets 36 of 67, and six other pairs met on both sides and kept the same target. Any new test of sales, upgrades or bench trips has to keep both Tanks on the same hexes. The cleanest test is to swap only the sides between two fights.

**A list rebuilt before every fight (December 30):** agrim finds this plausible. Its simplest form, a fixed place for each champion, is ruled out: over all 145 judged ties between two Tanks, nine pairs went both ways. The order they arrived in does matter. Three pairs of agrim's own Tanks arrived in opposite orders in different games, and the later one was attacked each time: Braum and Olaf (game 14 against 18 and 19), Ekko and Taric (14 against 15), Illaoi and Swain (18, 3-1 and 3-3, against 19). For games 14 and 15 the order is the first round a Tank is on the board, read by an AI. So a rebuilt list has to read something each Tank carries from when it arrived.

**A remembered place (agrim's idea, December 30):** the list is rebuilt every fight, a new Tank takes place 1 and pushes the others down, and a Tank that sat out a fight comes back at the number it had. In game 18 Swain was second to Illaoi, sat out 3-5 to 3-7 while Braum took the first place, and came back second, now above Illaoi. That gives the order agrim judged.

- As it stands it fits all 67 ties, if a returning Tank is put back before any newcomers. It then fails in game 4, 3-6: Taric went through the same steps (second to Annie, sat out 2-2 while Elise joined, back at second), and agrim judged Annie attacked.
- With one addition it fits both: Illaoi and Swain, or Annie and Taric, now hold the *same* number, and of those the one on agrim's right is attacked. No melee tie in any game clearly breaks this, though 8 older ones can't be decided. Three ties of ranged units do, as with every idea so far.
- The addition was made after seeing these fights, and only three fights (two pairs of Tanks) need it, so it isn't evidence yet. Claude read who sat out from stills.
- **Test:** let A and B fight together, bench the older one (A) for a whole fight in which a new Tank joins, then bring it back beside B. The one on the right should be attacked, and swapping their sides should swap the target. "First bought later" says B both times.

**Decision (agrim, December 30):** "if this is unreplicatable then we leave it at that". So no more ideas are fitted to these two fights. The same order, the older Tank upgraded first and the later one after it, came up in at least 8 other ties (Braum over Swain in game 18, Braum over Illaoi in game 19), and the later one was attacked each time. The two misses stay on record, and a new miss of this kind reopens the question.

**Tests for the next game:**
1. Buy X, sell every copy, buy Y, buy X again. The leading idea says Y is attacked. Counting only copies that stayed says X.
2. Own A, then buy B, then buy a second A and put it on the board in place of the first. If the order belongs to the champion, B is attacked. If it belongs to the unit, A is. It happened once in these games, with Swain in game 18, but it tests nothing there: the newer Swain (4:24) is still older than Illaoi (6:06), and Braum came after both.

## The test game (December 30)

agrim played game 21 to test the remembered place: Taric (bought first) and Elise fought together in 2-1, Taric sat out 2-2 while Lillia (bought last) joined, then Taric came back. All three cost 1 and had one star. What each idea expects was written down, outside this repo, before agrim judged.

| Fight | Taric stands | agrim saw attacked | First bought later | Remembered place, then the right | Coming back pushes the other down, or counts as new |
|---|---|---|---|---|---|
| 2-3 E14 | left of Elise | Elise | Elise | Elise | Taric |
| 2-6 E13 | right of Elise | Elise | Elise | Taric | Taric |
| 3-1 E14 | right of Elise | Elise | Elise | Taric | Taric |
| 3-5 E14 (Amumu, named by agrim) | right of Elise | Elise | Elise | Taric | Taric |
| 3-1 E13 | left of Lillia | Lillia | Lillia | Lillia | Lillia if it pushes down, Taric if it counts as new |

- **The remembered place fails with "the one on the right" as its addition,** in 2-6, 3-1 and 3-5. The two versions that need no addition fail in all four ties with Elise.
- **Not ruled out:** a remembered place where higher cost settles a shared number. It also fits the three older fights, and both Tanks cost 1 here.
- The other three melee ties fit every idea: 2-1 Elise over Taric, 2-2 and 2-5 Lillia over Elise. In 2-5 a unit that looks like Zoe, so ranged, also attacked Elise over Taric. It isn't in the list of melee cases.
- Taric stayed bought first and was put back on the board last, so this is more evidence that buying counts and placing doesn't.
- **It isn't an exact copy of game 18.** There Swain sat out three fights, and both Tanks were upgraded.

Game 20, earlier that evening, tested nothing: no enemy started in front of the two Tanks that mattered.

## What would help

A game with two upgraded Tanks side by side in many rounds. Three misses are too few to choose an exact version: the next idea can fit them by luck, so any that does needs a new game before it counts.
