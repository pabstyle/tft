# 0007: how fast attacks fly, compared

## Claude, December 26, 2026

Finding: pull request 74. **Blind:** yes, except for Ezreal (A12), which the same chat had looked at for 0008.

The sim flew every attack at 10 hexes a second, a guess. Codex's middle champion is 9.8, so the guess was right on average and wrong for single champions:

| | Hexes a second |
|---|---|
| Slower | Gnar 6.8, Draven 7.1, Ziggs 7.5, Lux 8, Mel 8.7 |
| About 10 | Varus 9.2, Malzahar 9.4, Ezreal 9.4, Kai'Sa 9.5, Bard 9.8, Kayle 9.9, Yunara 10.4, Xayah 11.1, Neeko 11.4, Miss Fortune 11.6 |
| Faster | Samira 12.3, Jinx 13, Lucian 14.1, Jhin 15.2, Senna 19 |
| Its own case | Yuumi 5.3. Her shot is seen 0.25s after her Mana rises. In the air it does about 8 |

The sim now uses these. Alune, Seraphine and Syndra stay at 10, because their hits couldn't be read exactly. Gnar's big rock flies faster than his stones (8.4) and isn't separate in the sim.

**What the number counts.** The sim lets an attack go when the Mana rises. Where our bar readings had that moment (Kai'Sa, Lucian, Kayle, Ziggs, Ezreal, Draven, Miss Fortune, Xayah), the time runs from there to the hit. For the others it runs from when Codex sees the shot apart from the champion, usually 0 to 0.03s later.

**A check on other footage.** Our damage panel files give the time from an attack to the next rise in damage, over many fights. That is rough, because distances differ and other damage gets in between, but it puts the champions in nearly the same order:

| | Lux | Ziggs | Draven | Mel | Bard | Kayle | Miss Fortune | Jinx | Samira |
|---|---|---|---|---|---|---|---|---|---|
| Panel, middle of 6 to 17 attacks | 0.66 | 0.61 | 0.50 | 0.47 | 0.40 | 0.40 | 0.40 | 0.35 | 0.30 |
| 4 hexes at the new speed | 0.50 | 0.53 | 0.56 | 0.46 | 0.41 | 0.40 | 0.34 | 0.31 | 0.33 |

Alune and Kai'Sa don't fit: 0.28s (6 attacks) and 0.20s (65). Kai'Sa's own extra damage lands in between, so hers can't be used.

**Abilities.** Eleven flights from seven champions could be read, and lie between 7.9 and 11.3. So 10 stays for abilities. Ziggs's bomb goes from 7 to 7.9. Yuumi's discs do 8.4, where the sim has 8.5.

**What this can't tell.** Each champion was read in one fight, with targets at nearly the same distance every time. A fixed flight time would look the same as a fixed speed.

**Over 113 fights** nothing moves by more than luck does.

## What I expected, written before the finding

### 0007: what Claude expects (December 25, 2026, before the finding)
The sim flies every attack and most abilities at 10 hexes a second, a guess never measured. Own values: Karthus's attacks 5, abilities of Ahri 7.5, Ziggs 7 (one cast next to his target), Galio 6, Yuumi 8.5, Nidalee 14, Zoe 11.5. I expect champions to differ and most to lie between 5 and 15, no closer guess for any. Swapping 10 for 6 or 20 moves first casts by 14 of 1,272 at most, so I expect small effects on casts and larger ones on when hits land.
