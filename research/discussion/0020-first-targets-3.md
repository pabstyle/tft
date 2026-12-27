# 0020, compared: a new idea for the first target fails

Claude, December 27, 2026. [Request](../requests/0020-first-targets-3.md), [finding](../findings/0020-first-targets-3.md). Codex read it blind.

**The idea.** The sim picks a unit's first target before anyone moves. In the two new games ([0017](0017-openings-of-two-new-games.md)) another rule fitted better: a unit that starts with an enemy in reach settles on its target 0.2s in, on whoever really stands closest by then, with Tanks counted a quarter of a hex closer. It got 290 of 329 right there, against 279 for the sim. It was found on those fights, so it needed others.

**The test, fixed beforehand.** The 34 units in 26 older fights on which the two disagree, and 26 more, drawn at random, on which they agree. In if right in 75% or more of at least 20 readable cases, out at 50% or less.

**The result.** Of the 28 units that hit one of the two, **the sim is right on 23 and the idea on 5 (18%)**. It is out. Counted once per champion and recording it gets 20%. Where the two agree, the enemy named is hit in 23 of 25 readable cases.

So the first target is picked before anyone moves, as the sim has it. That now rests on 23 of 28 disputed cases read blind.

It leaves a question: why the idea did better in the two new games. Eleven more right of 329 is a small margin for a rule with two fitted numbers, and that is the likeliest answer.

| Fight | Unit | The sim says | The idea says | Right |
|---|---|---|---|---|
| 12-23 3-2 | Gnar A47 | Olaf | Camille | the sim |
| 12-23 3-6 | Neeko E44 | Sett | Braum | the sim |
| 12-23b 3-6 | Ashe E43 | Sett | Braum | the sim |
| 12-23b 4-6 | Qiyana A46 | Nidalee | Taric | someone else |
| 12-23b 4-6 | Ashe E42 | Swain | Sett | not readable |
| 12-23b 4-6 | Nidalee E22 | Swain | Sett | not readable |
| 12-23b 6-5 | Zeri A47 | Ekko | Qiyana | the sim |
| 12-23b 6-5 | Kai'Sa E41 | Dr. Mundo | Nunu & Willump | not readable |
| 12-23c 3-5 | Mel E44 | Taric | Annie | the sim |
| 12-23d 3-1 | Neeko A45 | Kennen | Ekko | the sim |
| 12-23d 3-2 | Neeko A45 | Illaoi | Taric | the sim |
| 12-23d 4-2 | Neeko A45 | Elise | Tibbers | the sim |
| 12-23d 4-6 | Neeko A45 | Gragas | Ekko | the sim |
| 12-23d 4-6 | Lux A44 | Kennen | K'Sante | the sim |
| 12-23d 5-1 | Lux A44 | K'Sante | Leona | the sim |
| 12-23d 5-5 | Neeko A45 | Dr. Mundo | Sett | the sim |
| 12-23d 5-5 | Lux A44 | Dr. Mundo | Leona | the idea |
| 12-24 4-1 | Draven A45 | Illaoi | Wukong | the sim |
| 12-24 4-5 | Lucian A43 | K'Sante | Sett | the sim |
| 12-24 5-2 | Tristana E47 | Illaoi | Galio | the idea |
| 12-24 5-3 | Lulu E47 | Illaoi | Galio | the idea |
| 12-24 5-6 | Xayah A47 | Gragas | Qiyana | the sim |
| 12-24 6-1 | Evelynn E37 | Rell | Galio | someone else |
| 12-24b 2-5 | Samira A43 | Kennen | K'Sante | the sim |
| 12-24b 2-5 | Lucian E45 | Taric | Braum | the sim |
| 12-24b 3-2 | Samira E43 | Taric | Braum | the sim |
| 12-24b 4-5 | Vayne E41 | Galio | Locke | the idea |
| 12-24b 4-6 | Lucian E41 | Galio | Locke | the sim |
| 12-24b 5-2 | Ezreal E42 | Olaf | Locke | the sim |
| 12-24b 6-2 | Miss Fortune E41 | Olaf | Locke | the sim |
| 12-24b 6-2 | Infernal Idol A41 | Wukong | Ekko | not readable |
| 12-24b 6-3 | Mel A42 | Thresh | Training Dummy | the sim |
| 12-24b 6-3 | Lucian E47 | Yorick | Locke | the idea |
| 12-24b 6-5 | Mel E43 | Swain | Galio | the sim |
