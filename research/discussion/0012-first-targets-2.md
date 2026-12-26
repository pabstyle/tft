# 0012: whom units attack first in the held-back fights, compared

## Claude, December 26, 2026

Finding: pull request 81. **Blind:** yes, and all 24 fights are in. 30 of the 37 ties can be scored. Four couldn't be read (Amumu in 4-3 of recording 2 and 4-6 of recording 5, Dr. Mundo in 6-2 of recording 3, the enemy Ekko in 3-6 of recording 14). The two Training Dummies and Nunu never attack.

| Rule | These fights | All 67 openings read |
|---|---|---|
| Costs more gold, where the costs differ | 18 of 25 (72%) | 43 of 58 (74%) |
| Fewer Health points (the sim), same cases | 20 of 25 (80%) | 37 of 58 (64%) |
| Fewer Health points, every case | 22 of 30 (73%) | 42 of 67 (63%) |
| Further left on the home player's screen | 15 of 30 | 36 of 67 |

**Gold passes the mark set beforehand, and the sim still doesn't switch to it.** The mark was 70% with 20 or more readable, and it was badly chosen: it asked whether gold beats a coin, not whether it beats the rule we have. The sim's rule did as well or better on the same cases, which I hadn't expected. Where the two disagree, Health is right 6 times and gold 4. Over all openings it is 17 to 11 for gold, which luck can easily do.

**Both are partly right, and neither is the rule.** When they agree they are right in 26 of 30 openings. Gold misses 15 of 58 and Health 25 of 67, in cases that were clear to read.

**In the sim** gold first and then Health moves nothing more than luck does: opening targets 189 to 190 of 217, first steps 522 to 523 of 632, places at 1s 483 of 636 both ways (113 fights, all used for tuning).

So the rule stays a guess in [EVIDENCE.md](../../sim/EVIDENCE.md). The next test of any tie rule has to compare it with the sim's rule on the same cases.

## What I expected, written before the finding

These are the 24 fights held back from 0010. The lead from 0010: of two enemies level on steps, hexes, line and role, the unit takes the one that costs more gold (25 of 33 openings with different costs; 12 of 16 older mid-fight ties; chosen after looking at about 25 traits of the enemies, so it may be luck).
Test, fixed now: 31 units here have candidates of different cost. The lead passes if at least 70% of the readable ones (sure or fairly sure) go to the dearer enemy, with 20 or more readable. Below that no tie rule changes in the sim.
It has known exceptions (Olaf hits Taric, 1 gold, and not Braum, 3 gold, in 24b 2-1 and 2-2), so if it passes it is a tendency, or stands for something else.
Also scored: the sim's rule, fewer Health points. The two disagree on 15 of the 31. I expect fewer Health to be near half right.

| Fight | Unit | Dearer | Fewer Health |
|---|---|---|---|
| 23 3-1 | a Samira | Renekton | Renekton |
| 23 3-2 | a Illaoi | Gragas | Gragas |
| 23 3-2 | b Gragas | Illaoi | Illaoi |
| 23 3-6 | a Swain | Yorick | Yorick |
| 23 3-6 | b Swain | Swain | Swain |
| 23 4-1 | b Amumu | Braum | Sett |
| 23 4-3 | b Amumu | Braum | Sett |
| 23 4-6 | a Braum | Shyvana | Shyvana |
| 23 4-6 | b Ezreal | Braum | Sett |
| 23 5-1 | a Braum | Leona | Tibbers |
| 23b 2-6 | b Training Dummy | Swain | Swain |
| 23b 4-2 | b Senna | Swain | Swain |
| 23b 4-5 | a Braum | Nasus | Lillia |
| 23b 4-5 | a Sett | K'Sante | K'Sante |
| 23b 4-5 | b Lillia | Braum | Braum |
| 23b 6-2 | a Dr. Mundo | Braum | Annie |
| 23b 6-2 | a Nunu & Willump | Galio | Annie |
| 23c 3-6 | b Sett | Annie | Annie |
| 23c 6-1 | a Jinx | same cost | Galio |
| 23d 3-1 | a Illaoi | Gragas | Kennen |
| 23d 3-2 | a Lux | Illaoi | Taric |
| 23d 3-5 | a Illaoi | Gragas | Lillia |
| 23d 4-6 | a Amumu | Gragas | Kennen |
| 24 3-1 | a Leona | K'Sante | K'Sante |
| 24 4-1 | a Leona | Illaoi | Illaoi |
| 24 4-5 | a Wukong | same cost | Leona |
| 24 4-5 | b Mel | Wukong | Galio |
| 24b 3-2 | b Olaf | same cost | Olaf |
| 24b 3-6 | a Ekko | K'Sante | Kennen |
| 24b 3-6 | a Taric | Ekko | Ekko |
| 24b 3-6 | a Olaf | same cost | Ekko |
| 24b 3-6 | b K'Sante | Braum | Olaf |
| 24b 3-6 | b Kennen | Ekko | Ekko |
| 24b 3-6 | b Ekko | same cost | Olaf |
| 24b 4-5 | a Mel | Swain | Swain |
| 24b 6-3 | b Thresh | same cost | Galio |
| 24b 6-3 | b Training Dummy | Yorick | Galio |


### Plan (December 26, 2026, before any reading)
A shorter plan (6 fights first, with an early stop) was written and withdrawn the same day, before any reading: agrim doesn't want quality or rigour sacrificed. All 24 fights are read as requested, and nothing is scored until all are in, even if they come in several sittings. The pass mark is unchanged.
0011 stays as requested too, after 0012. Our paths have when about 14 of its units set off, to 0.1s, but not when they last attacked, and nobody has checked those times by eye.
Side note from 0011 (C): enemy Galio, equally close to agrim's Galio (3 gold) and Olaf (1 gold), goes for Galio. Not counted in the test.
