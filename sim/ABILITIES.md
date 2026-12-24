# How complete each champion's ability is

Made by `node tools/abilities.mjs` from the notes in the code, so change those and not this file. Patch 19.2b.

Every champion's ability runs in the sim with the numbers of the patch. This lists what the ability text and the recordings don't settle yet, or what is left out. "Built" doesn't mean checked against many fights: `tools/score_all.py --champions` shows how far off each one still is.

- **19 of 94 have nothing open.**
- 62 are built, with at least one guess left.
- 11 are partly built.
- 2 with something open are in no recording.

## In no recording, so play them or look out for them

| Champion | Cost | Still a guess or missing | Recorded fights |
|---|---|---|---|
| Alistar | 4 | How long the cast takes hasn't been read (1.1s is assumed) | None |
| Akali (K/DA) | 5 | How long the cast takes hasn't been read (1.1s is assumed).<br>She ends her ride beside the last enemy she hit.<br>Paint is assumed to burn off after every 3rd cast.<br>The line can start only from where she stands | None |

## Partly built

| Champion | Cost | Still a guess or missing | Recorded fights |
|---|---|---|---|
| Kobuko | 1 | Hyperpop Hype adds Health only if the fight gives a Hype number (options.hype).<br>How long he pauses his attacks when he casts (0.4s, while he grows) is a guess, not readable | Sona: enemy 3-1, 4-3, 5-6<br>Ionic Spark: enemy 2-2, 4-3<br>Gu Feng: enemy 2-5, 3-2, 3-5, 5-2 and 1 more |
| Olaf | 1 | Taunts every enemy who can hit him from where they stand. Only those who were already on him would fit the recordings as well.<br>Assumed unable to die during the revive itself | 2nd: agrim 3-3, 3-5, 3-6, 4-1 and 6 more; enemy 3-2, 4-2<br>Sona: agrim 2-2, 2-3, 2-5, 2-6 and 11 more; enemy 2-3, 2-5<br>Ionic Spark: enemy 2-3, 2-6, 3-5, 3-6 and 5 more<br>Baron Nashor: enemy 2-1, 4-1, 4-5, 5-2<br>Gu Feng: enemy 2-3, 4-3 |
| Seraphine | 2 | Her form comes from options.seraphineForm (Rising Star or Superstar). Without it she has her first form.<br>The 10 notes, and one high note per enemy per cast, are guesses | 1st: enemy 2-2<br>2nd: enemy 3-3, 5-1<br>Sona: enemy 3-1, 3-5, 4-3, 4-5 and 2 more<br>Ionic Spark: enemy 2-2, 4-3<br>Baron Nashor: enemy 3-5<br>Gu Feng: enemy 2-5, 3-2, 3-5, 5-2 and 1 more |
| Evelynn | 3 | Where she lands at the start is only right when her target stands still: 5 of 10 openings read are wrong. In most of those the target had just set off, or a hex behind it had just been left.<br>Untargetable for 15s, but the 50% Durability needs 3 other allies alive. The text could also mean both need them | 1st: agrim 2-6; enemy 2-5<br>Sona: enemy 2-6, 4-1, 5-2, 6-1 and 1 more<br>Baron Nashor: enemy 3-1, 4-6<br>Gu Feng: enemy 3-3, 5-6, 6-1 |
| K'Sante | 3 | How long the cast takes hasn't been read (1.1s is assumed).<br>If the hex behind his target is taken, nobody moves (guess).<br>Enemies within 0.9 hexes of his charge line are Stunned too (guess).<br>How long his taunt after the charge lasts (1.5s) is a guess | 2nd: enemy 2-5, 3-3, 3-5, 4-6 and 1 more<br>Sona: enemy 4-1, 4-3, 4-5, 5-2 and 4 more<br>Ionic Spark: agrim 4-5, 5-2, 5-3, 5-5 and 3 more; enemy 3-3, 4-5, 5-2, 5-6 and 1 more<br>Baron Nashor: enemy 4-2, 4-6, 5-1, 5-5 and 1 more<br>Gu Feng: agrim 3-6, 4-1; enemy 2-6, 3-1, 3-3, 3-6 and 5 more |
| Kai'Sa | 3 | Which enemies her missiles pick is a guess: half (rounded up) at her target, the rest at others within 2 hexes of it | 2nd: agrim 3-3, 3-5, 3-6, 4-1 and 6 more<br>Sona: enemy 6-5<br>Ionic Spark: enemy 2-6, 3-6<br>Baron Nashor: enemy 3-5<br>Gu Feng: agrim 2-3, 2-5, 2-6, 3-1 and 5 more |
| Mel | 4 | 70% of the missiles go to her target and the rest to the other two enemies | Sona: enemy 6-2<br>Ionic Spark: enemy 3-5, 4-6, 5-3, 5-5 and 1 more<br>Gu Feng: enemy 4-5, 5-1, 5-5<br>1st (another player's board) |
| Dr. Mundo | 5 | The permanent Health from his contracts only counts if the fight gives the number of kills (options.contractKills).<br>He stays Pumped Up once he gets there | Sona: agrim 5-2, 5-3, 5-5, 5-6 and 4 more<br>Ionic Spark: enemy 5-1<br>Baron Nashor: enemy 5-5, 6-1<br>Gu Feng: agrim 5-5, 5-6, 6-1; enemy 4-5 |
| Nunu & Willump | 5 | He heads for a random enemy, rolls 1.5 hexes past it, then turns to another (guess from two paths).<br>The ball touches an enemy whose middle is within 0.3 hexes of its edge (guess) | Sona: agrim 5-1, 5-2, 5-3, 5-5 and 5 more<br>Ionic Spark: enemy 5-1<br>Gu Feng: agrim 4-1, 4-3, 4-5 |
| Rakan | 7 | His clones stand on the nearest free hexes unless the fight places them (options.clones).<br>A clone hits within 1 hex and knocks nobody up.<br>Clones cast on their own Mana, and the feathers take turns between enemies (guesses, not readable) | Sona: agrim 6-2, 6-3, 6-5 |
| Sona | 7 | She gains the trait of the band she features if the fight names one (options.sonaBand). Only K/DA and Heartsteel change her own ability.<br>The allies she shields are the ones with the lowest share of Health (guess) | Sona: agrim 6-2, 6-3, 6-5 |

## Built, with something still guessed

| Champion | Cost | Still a guess or missing | Recorded fights |
|---|---|---|---|
| Elise | 1 | Spider Form counts as extra max Health.<br>How fast and how wide her web flies is a guess | 1st: enemy 2-1, 2-3<br>Sona: enemy 5-1, 6-3<br>Ionic Spark: agrim 2-2, 2-3, 2-5, 2-6 and 17 more; enemy 2-6, 3-2, 3-6<br>Baron Nashor: agrim 2-1, 2-2, 2-3, 2-5 and 6 more; enemy 2-5, 3-3, 4-2, 5-3 and 2 more<br>Gu Feng: agrim 2-1, 2-2, 2-3, 2-5 and 6 more |
| Kayn | 1 | He stays where he is if the hex on the far side of his target is taken (guess: he stayed in 5 of 11 casts).<br>He uses his Heartsteel form only if he is picked as a Heartsteel Bias, and how long he is untargetable (0.5s) is a guess | 2nd: enemy 2-2, 3-2, 4-6<br>Sona: agrim 3-2; enemy 2-2<br>Ionic Spark: enemy 2-3, 3-5<br>Baron Nashor: enemy 3-6, 4-3, 5-1, 5-5 and 1 more<br>Gu Feng: enemy 2-6, 3-6 |
| Kennen | 1 | His damage reduction is taken off each hit after Armor and MR, down to 0. Whether a very small hit keeps some damage is a guess | 1st: enemy 2-2<br>2nd: enemy 2-3, 3-3, 4-1, 4-5 and 2 more<br>Sona: enemy 2-1, 3-5, 4-1, 4-2 and 5 more<br>Baron Nashor: enemy 3-1, 4-6<br>Gu Feng: enemy 3-1, 3-3, 5-6, 6-1 |
| Neeko | 1 | Ability Power from kills in earlier rounds only counts if the fight gives it (options.stacks: { Neeko: 5 }) | 1st: agrim 2-6; enemy 2-5<br>2nd: enemy 3-1, 3-6, 4-3<br>Sona: enemy 3-2<br>Ionic Spark: enemy 2-5<br>Baron Nashor: agrim 3-1, 3-2, 3-3, 3-5 and 13 more; enemy 2-3, 3-5 |
| Sett | 1 | He gets his Heartsteel upgrade only if he is picked as a Heartsteel Bias | 2nd: agrim 2-2, 2-3, 2-5, 3-1 and 11 more; enemy 2-2, 2-5, 3-6, 4-6<br>Sona: agrim 2-1, 2-5, 2-6, 3-1 and 11 more; enemy 2-2, 2-3, 5-1, 6-3<br>Ionic Spark: enemy 2-6, 3-3, 3-6<br>Baron Nashor: enemy 2-5, 4-3, 5-1, 5-5 and 1 more<br>Gu Feng: agrim 3-5; enemy 2-1, 2-2, 3-1, 4-1 and 1 more |
| Taric | 1 | Who he shields is a guess: the damaged ally within 3 hexes with the lowest share of Health left. In three casts that ally was also the nearest | 2nd: enemy 3-1, 4-2<br>Sona: enemy 2-5, 3-2, 3-6, 4-6 and 1 more<br>Ionic Spark: agrim 2-1, 2-3, 2-5, 2-6 and 5 more; enemy 2-1, 3-1, 3-3, 4-1 and 2 more<br>Baron Nashor: enemy 3-2, 3-3, 4-2<br>Gu Feng: enemy 2-3, 4-3 |
| Varus | 1 | The hail lands all at once | 2nd: enemy 3-2, 4-2<br>Baron Nashor: enemy 2-6, 3-6, 4-1, 4-5 and 1 more |
| Ziggs | 1 | His bomb lands 0.43s after his Mana empties next to him (one cast). Its speed over a distance is a guess.<br>Whether his bonus attack damage can crit on its own is a guess (it needs Precision here) | Sona: enemy 2-1, 3-1, 4-3, 5-6<br>Ionic Spark: enemy 2-2, 4-3<br>Baron Nashor: agrim 2-1, 2-2, 2-3; enemy 3-3<br>Gu Feng: agrim 2-1, 2-2; enemy 2-5, 3-2, 3-5, 5-2 and 1 more<br>2nd (another player's board) |
| Zoe | 1 | After a kill, the ball is assumed to go for the farthest enemy from the one who died | 1st: agrim 2-5, 3-1<br>2nd: enemy 3-1<br>Sona: agrim 3-5, 3-6; enemy 3-3, 3-6, 4-6, 5-5<br>Ionic Spark: enemy 3-1<br>Baron Nashor: enemy 3-2 |
| Annie | 2 | How long the cast takes hasn't been read (1.1s is assumed).<br>The width of her cone (45 degrees either side) is a guess. It reaches 2 hexes and hits next to her on both sides | 1st: agrim 2-6; enemy 2-3, 2-5<br>Sona: enemy 3-3, 6-2<br>Ionic Spark: agrim 2-1, 2-2, 2-3, 2-5 and 18 more; enemy 2-5, 3-1<br>Baron Nashor: enemy 2-5, 3-3, 4-2, 5-3 and 2 more |
| Camille | 2 | Her cone reaches 1 hex, 60 degrees either side. That is worked out from who it hit in a real fight.<br>Her hookshot lands on the nearest enemy | 1st: enemy 2-1<br>2nd: enemy 3-2, 4-2<br>Sona: agrim 3-1, 3-2, 3-3, 3-5 and 6 more<br>Baron Nashor: enemy 2-6, 3-6<br>Gu Feng: enemy 2-6, 3-6, 5-1 |
| Ezreal | 2 | Which of his missiles Encore repeats is a guess: the blast that detonates | 2nd: enemy 2-2, 3-6, 4-6<br>Sona: enemy 2-2, 3-2, 4-2<br>Ionic Spark: enemy 3-2<br>Baron Nashor: enemy 2-3, 4-3, 5-1, 5-5 and 1 more<br>Gu Feng: enemy 2-2, 3-1 |
| Illaoi | 2 | She only has her Platinum Durability if the fight says so (options.stacks: { Illaoi: 1 }) | 1st: agrim 2-1, 2-2, 2-3, 2-5<br>2nd: agrim 2-2, 2-3, 2-5, 3-1 and 11 more<br>Sona: enemy 3-3, 5-1, 6-3<br>Ionic Spark: enemy 3-2<br>Baron Nashor: agrim 2-1, 2-2, 2-3, 2-5 and 6 more; enemy 2-2, 3-2, 4-1, 4-5 and 1 more<br>Gu Feng: agrim 3-1, 3-2, 3-3, 3-5 and 10 more; enemy 2-1, 4-1 |
| Jax | 2 | Each EDM beam goes 3 hexes past the enemy it is aimed at (guess) | 1st: enemy 3-1<br>2nd: enemy 3-3, 4-1, 4-5, 5-1 and 1 more<br>Sona: agrim 2-1, 2-2, 2-3, 5-2 and 5 more; enemy 3-5, 4-3, 4-5, 5-3 and 1 more<br>Ionic Spark: enemy 3-3, 4-2, 5-1<br>Gu Feng: agrim 3-2, 3-3, 3-5; enemy 2-6 |
| Karthus | 2 | A recast goes to whoever he targets next | 1st: agrim 2-5, 3-1; enemy 2-3<br>Ionic Spark: enemy 3-5<br>Baron Nashor: agrim 2-1, 2-2, 2-3<br>Gu Feng: agrim 2-1, 2-2; enemy 2-3, 4-3 |
| Lucian | 2 | Which way he dashes along his row, and how far (2 to 4 hexes), is random (guess).<br>He goes forward 2 hexes when no enemy is within 3 and no ally is in front of him (guess: seen only late, with his front line gone or enemies far off) | Sona: enemy 3-3, 4-2, 6-2<br>Ionic Spark: enemy 3-2, 4-2<br>Baron Nashor: enemy 4-2<br>Gu Feng: agrim 4-3, 4-5, 5-1, 5-2 and 4 more; enemy 2-2, 4-1, 5-5<br>1st (another player's board) |
| Lulu | 2 | Whimsy goes to the ally who has dealt the most damage and Wild Growth to the ally with the lowest share of Health. Both are guesses.<br>Whimsy comes first (guess) | Ionic Spark: enemy 4-3<br>Gu Feng: enemy 2-5, 3-2, 3-5, 5-2 and 1 more |
| Lux | 2 | The second beam goes to the enemy nearest her target | 2nd: enemy 2-5<br>Ionic Spark: agrim 3-1, 3-2, 3-3, 3-5<br>Baron Nashor: agrim 3-1, 3-2, 3-3, 3-5 and 13 more<br>Gu Feng: enemy 2-1 |
| Nasus | 2 | The field stays where he cast it. His heals showed 45 in a real fight, not the 50 the data gives | 1st: enemy 2-2<br>2nd: enemy 3-3, 5-1<br>Sona: enemy 3-5, 4-5, 5-3<br>Ionic Spark: enemy 3-1<br>Baron Nashor: enemy 2-3, 4-3<br>Gu Feng: agrim 2-1; enemy 3-6, 5-1, 5-5 |
| Qiyana | 2 | Her ring color when she casts is random.<br>The width of her wave, 2 hexes, is by eye | 2nd: enemy 2-3, 4-1<br>Sona: agrim 4-6, 5-1; enemy 2-6, 4-1, 5-2, 6-1 and 1 more<br>Baron Nashor: enemy 2-1, 3-1, 4-6<br>Gu Feng: enemy 2-1, 3-3, 5-6, 6-1 |
| Renata Glasc | 2 | Each Toxin stack is assumed to run its own 15 seconds | 1st: enemy 2-6, 3-1<br>Ionic Spark: enemy 3-1<br>Gu Feng: enemy 3-1 |
| Samira | 2 | Her bullets are 0.1s apart (guess) | 2nd: agrim 2-5, 3-1, 3-2<br>Ionic Spark: enemy 3-5<br>Gu Feng: enemy 3-3, 3-6, 5-1, 5-5 |
| Tristana | 2 | The nearest enemy gets the final blast, together with the second (guess) | Ionic Spark: enemy 4-3<br>Gu Feng: enemy 3-2, 3-5, 5-2, 5-3 |
| Braum | 3 | How long the cast takes hasn't been read (1.1s is assumed) | 2nd: agrim 3-6, 4-1, 4-2, 4-3 and 4 more; enemy 4-2, 4-3<br>Sona: agrim 3-3, 3-5, 3-6, 4-1 and 5 more; enemy 3-3, 6-2, 6-3<br>Ionic Spark: enemy 2-1<br>Baron Nashor: agrim 3-5, 3-6, 4-1, 4-2 and 10 more; enemy 4-1, 4-5, 5-2 |
| Briar | 3 | She jumps to the nearest free hex beside her new target | 1st: enemy 2-1<br>Sona: agrim 4-1, 4-2, 4-3, 4-5<br>Ionic Spark: agrim 3-1, 3-2, 3-3, 3-5 and 4 more<br>Baron Nashor: enemy 4-2<br>Gu Feng: enemy 2-6, 3-6, 5-1 |
| Ekko | 3 | Rewinding is a heal, so Wound reduces it.<br>Damage a Shield takes is not rewound | 2nd: enemy 4-3, 4-5, 5-2<br>Sona: enemy 4-2, 5-2, 5-3, 6-1 and 1 more<br>Ionic Spark: enemy 2-5<br>Baron Nashor: agrim 4-1, 4-2, 4-3, 4-5 and 8 more; enemy 3-1, 4-6<br>Gu Feng: enemy 3-3, 5-6, 6-1 |
| Syndra | 3 | How far the ball can bounce is a guess (any distance) | 1st: agrim 2-5, 3-1; enemy 2-6, 3-1<br>Sona: enemy 2-5, 3-6, 4-6, 5-5<br>Baron Nashor: enemy 3-2 |
| Tibbers | 3 | How long the cast takes hasn't been read (1.1s is assumed).<br>Becoming enraged does not make enemies drop him (guess, agrim is checking) | 2nd: enemy 5-1<br>Ionic Spark: agrim 4-5, 4-6, 5-1, 5-2 and 5 more<br>Baron Nashor: enemy 4-2, 5-3, 5-6, 6-3 |
| Viego | 3 | His permanent swords only count if the fight gives them (options.stacks: { Viego: 2 }). An enemy's can't be seen | 1st: agrim 2-1, 2-2, 2-3<br>Ionic Spark: agrim 3-5; enemy 2-3, 3-5, 3-6, 4-5 and 1 more<br>Baron Nashor: enemy 2-6, 3-6 |
| Ahri | 4 | Her flow state starts once she has 14 fox-fires.<br>How much faster she moves in it is not included | Ionic Spark: enemy 4-5, 5-2<br>1st (another player's board) |
| Aurora | 4 | Her best line is the one that hits the most enemies from any free hex within 4.<br>Enemies still go for the hex she blinks back to | Ionic Spark: agrim 4-2, 4-3, 4-5, 4-6 and 7 more<br>Baron Nashor: enemy 5-3, 5-6, 6-3<br>Gu Feng: enemy 5-6, 6-1 |
| Garen | 4 | The width of his wave, 2.7 hexes, is by eye | Ionic Spark: enemy 4-3, 4-5, 5-2<br>Gu Feng: enemy 4-5, 5-2, 5-3<br>1st (another player's board) |
| Graves | 4 | All 5 bullets hit his target when it is alone in the cone. Otherwise 3 hit it and the other 2 hit someone else in the cone (guess) | Sona: enemy 4-1, 5-2, 6-1, 6-5<br>Baron Nashor: enemy 4-6<br>Gu Feng: enemy 5-6, 6-1<br>1st (another player's board) |
| Jhin | 4 | From the 4th sequence, all 4 violins play along (not seen yet) | Gu Feng: enemy 5-1, 5-5 |
| Leona | 4 | The beams take turns between enemies within 2 hexes, or the 3 nearest if nobody is | 2nd: enemy 5-1<br>Sona: agrim 5-3, 5-5, 5-6, 6-1 and 3 more<br>Ionic Spark: enemy 4-5, 5-1, 5-2<br>Baron Nashor: enemy 5-1, 5-3, 5-5, 5-6 and 2 more<br>Gu Feng: agrim 3-1, 3-2, 3-3, 3-5 and 7 more; enemy 4-5 |
| Locke | 4 | His nails hit everyone in line up to the farthest enemy, and he then lands beside that enemy | Ionic Spark: enemy 4-6, 5-3, 5-5, 6-2 |
| Shyvana | 4 | Her 3rd attacks are counted from when she transforms | 2nd: enemy 4-6<br>Sona: agrim 5-1; enemy 6-2<br>Ionic Spark: agrim 4-2, 4-3, 4-5, 4-6 and 7 more<br>Baron Nashor: enemy 5-3, 5-6, 6-3 |
| Thresh | 4 | He stands still and drains for the whole cast (guess: his Mana comes back only after about 3.5s) | Gu Feng: enemy 5-5<br>1st (another player's board) |
| Vayne | 4 | Which way she tumbles is a coin flip if both ways are free (guess) | 2nd: enemy 4-2<br>Baron Nashor: enemy 5-2<br>Gu Feng: enemy 4-3 |
| Wukong | 4 | Each enemy within 2 hexes is hit by one clone on the way out and one on the way back (guess) | Gu Feng: agrim 4-3, 4-5, 5-1, 5-2 and 4 more; enemy 4-1 |
| Yasuo | 4 | The 400 damage of his 3rd cast lands as the target goes up | 2nd: enemy 4-1, 4-5, 5-2 |
| Yone | 4 | 60% of the strikes hit his target and the rest the 2 enemies near it | 2nd: enemy 4-1, 4-5, 4-6, 5-2<br>Ionic Spark: enemy 4-5, 5-2<br>Baron Nashor: enemy 4-3, 5-1, 5-5, 6-1<br>Gu Feng: agrim 4-3, 4-5, 5-1, 5-2 |
| Yorick | 4 | The zone stays where he cast it, and the final note lands with the last heal, 2s in (guess).<br>He does not attack during the solo (guess) | 2nd: enemy 3-6, 4-2<br>Ionic Spark: enemy 4-2, 4-6, 5-3, 5-5 and 1 more |
| Yuumi | 4 | A disc deals its damage at once. The stack topples on the 5th disc | Sona: enemy 6-2<br>Baron Nashor: enemy 4-1, 4-5, 5-2<br>Gu Feng: agrim 4-3, 4-5, 5-1, 5-2 and 4 more; enemy 4-5<br>1st (another player's board) |
| Zac | 4 | He leaps to a free hex beside his target | Sona: enemy 3-6, 4-6, 5-5<br>Ionic Spark: enemy 5-6, 6-1 |
| Akali (True Damage) | 5 | If her target dies partway she goes on to the nearest enemy (unknown, agrim is unsure too: in 4-5 she went for Draven, not the nearest to the one who died).<br>The bomb lands 0.4s after she comes back. The recording puts it between 0.25 and 0.7s | 2nd: enemy 4-1, 4-5, 5-2 |
| Aphelios | 5 | A split bolt hits enemies up to 0.3 hexes from its path, and only one bolt of a split hits the same enemy (guesses) | 2nd: enemy 4-6<br>Baron Nashor: enemy 4-3, 5-1, 5-5, 6-1 |
| Gwen | 5 | The 3 rows her snip covers are by eye.<br>Her cone is 60 degrees either side.<br>Allies count as inside the Mist while they stand next to her | Ionic Spark: agrim 4-5, 4-6, 5-1, 5-2 and 5 more<br>Baron Nashor: enemy 5-3, 5-6, 6-3 |
| Janna | 5 | Her opening tornado goes straight up her own column, 1 hex wide | Gu Feng: agrim 5-1, 5-2, 5-3, 5-5 and 2 more |
| Lee Sin | 5 | A combo longer than three moves starts over 2.5s after the last slam (guess).<br>The bonus true damage is 4 times the punch | Sona: enemy 6-3<br>Gu Feng: agrim 5-1, 5-2, 5-3, 5-5 and 2 more |
| Miss Fortune | 5 | It bounces off enemies like a ball off a round post.<br>The edges it turns at are half a hex outside the board, which fits the times of its first turns | 2nd: enemy 4-5, 5-2<br>Ionic Spark: agrim 4-6, 5-1, 5-2, 5-3 and 4 more<br>Baron Nashor: enemy 6-3 |
| Mordekaiser | 5 | He casts once, since his new attacks last for the rest of the fight.<br>The claw line is 5 hexes wide (read as at least 5).<br>The 40% Durability lasts 1.5s (guess) | Ionic Spark: enemy 4-6, 5-5, 6-2<br>Gu Feng: enemy 4-3 |
| Nidalee | 5 | Which enemy within 2 hexes she pounces on next is random (guess).<br>All 3 flowers hit everyone within 1 hex of her target (guess) | Sona: enemy 4-6, 5-5 |
| Pyke | 5 | An execute is a whole extra cast that waits for the one before it (inferred from one).<br>He ends up back where he was after an execute | Baron Nashor: agrim 5-2 |
| Rell | 5 | How long she pauses her attacks when she casts unmounted (1.1s), and whether she can act while she mounts, are guesses | 2nd: enemy 4-2<br>Sona: agrim 6-1<br>Ionic Spark: agrim 3-6, 4-1, 4-2, 4-3; enemy 5-3<br>Baron Nashor: agrim 6-3<br>Gu Feng: agrim 5-5, 5-6, 6-1 |
| Taliyah | 5 | Her wave is 3 hexes wide (by eye) and takes the line that hits the most enemies (guess).<br>She can still be attacked where she stood while she is away with the wave (guess).<br>She comes back to the free hex of her back row nearest to where the wave leaves the board (guess) | Sona: enemy 4-6, 5-5 |
| Teemo | 5 | His mushroom lands where it deals the most in all (guess: it was seen to land between two lines of enemies, not on one).<br>Viral starts afresh when applied again and does not stack.<br>Zombies run 2 hexes a second (guess), and can not be stopped or killed | Gu Feng: enemy 5-2, 5-3 |
| Vi | 5 | The allies she shields are the 2 nearest | 2nd: enemy 4-5, 5-2<br>Sona: agrim 5-2, 5-3, 5-5, 5-6 and 4 more<br>Ionic Spark: enemy 5-1 |
| Vladimir | 5 | The chandelier falls on his target.<br>It comes on top of the normal cast | Baron Nashor: agrim 5-3, 5-5, 5-6<br>1st (another player's board) |
| Zeri | 5 | Each laser comes from a random side of the arena (guess) | Sona: agrim 5-2, 5-3, 5-5, 5-6 and 4 more<br>Ionic Spark: enemy 4-6, 5-1, 5-5, 6-2<br>Gu Feng: enemy 5-2 |
| Baron Nashor | 7 | His 9 musicians are shared out evenly over the 4 nearest enemies (inferred: every enemy whose hits could be counted had 2).<br>A musician counts as standing where its first enemy stood, which only matters for whom it takes next | Baron Nashor: agrim 6-1, 6-3 |
| Smeech | 7 | A cast uses up his Beats.<br>The area hit comes 0.5s after his Shield, and the strikes from 1.1s on, 0.55s apart: read from one cast, and only the first two strikes were visible | Sona: agrim 6-3, 6-5; enemy 6-2<br>1st (another player's board) |

## Nothing open

Gnar, Katarina, Lillia, Yunara, Ashe, Gragas, Renekton, Amumu, Bard, Draven, Galio, Malzahar, Senna, Swain, Alune, Jinx, Kayle, Xayah, Twisted Fate.
