# 0005: starting hexes and first steps, compared

## Claude, December 25, 2026

Finding: pull request 64. What I expected was written before it and is copied below unchanged.

**Blind:** yes. It read the starting hexes before opening the board files, which weren't even in its copy.

**Positions can be relied on, Codex's and ours.** Two readings that share only the grid agree on nearly everything:

- **Starting hexes: 129 of 129** match the board files.
- **First steps: all 66 units that walk** go to the same hex in both.
- **Whole route for 2.5s: 125 of 129** are the same, hex by hex. The other four:
  - Olaf in case A only differs in the last tenth of a second.
  - Evelynn, Graves and Gragas in case E are lifted into the air by a whirlwind and come down where they were. Our script took the higher bar for a step to another hex and back. **Ours are wrong there**, from about 1.1 to 2.1s.

**So where the sim's first step differs from ours, the sim is wrong and not the reading.** `tools/mechanics.mjs --first` lists these in the eight fights: Zac (3-6 of the Sona game), Yone (4-3 of the Baron Nashor game), Sett and Renekton (2-2 of the Gu Feng game), Evelynn (5-6), Yone (5-2 of the Kayle game), K'Sante and Galio (6-5).

**Smaller points**

- Our times for a new hex are the moment a unit is nearest to it, about 0.15 to 0.2s before Codex's arrival at its middle. That is how they are defined, not a disagreement.
- Locke's starting hex in 7-1 (A16) had been filled in rather than seen. Codex sees him there.
- Several Assassins and Fighters (Kayn, Yone, Qiyana, Locke, Graves, Vladimir) reach the first hex in 0.20s, others in 0.30 to 0.45.
- The Idol in 6-5 turns back at A11 and goes right to A23. Both readings have it.
- Codex starts 5-2 of the Kayle game one frame earlier than the guide's list.

First attack targets in the finding are new. They haven't been compared with the sim yet.

## What I expected, as saved before the finding


From routes_first_5s.csv. Each entry is the time a unit is nearest to a new hex (it sets off about half a step earlier) and the hex, "?" where the reader didn't see the bar. Hexes are ours: row 1 to 4 is agrim's side (his A row), 0 to -3 the enemy's. Row r, column c on the enemy's half is E(1-r)(8-c): -2.4 is E34.

Checks: A (3-6 of the Sona game; agrim went through it by hand: Zac E42 to E32, Sett A15 to A16, Taric E34 to E23) and C (4-5 of the Baron Nashor game, every unit in full view). The starting hexes are checks everywhere, against the board files.
Where the sim's first step differs from ours: B Yone; D Sett and Renekton (enemy); E Evelynn; F Yone; G K'Sante and Galio (enemy); H the Idol by 1.0s. If Codex reads the sim's step there, our reading was wrong, not the sim.
Also open: units our reader lost at the start: Kayn's jumps, Locke in 7-1 (start hex filled in, dashes at once), Gragas and Rell in 5-6.

### blind_2026-12-23b 3-6

- Sett (a): 0.0 1.5, 0.3 1.6
- Braum (a): 0.0 1.6, 0.2 0.5
- Swain (a): 0.0 2.7, 0.2 1.7
- Olaf (a): 0.0 3.5, 0.2 2.5, 0.6 1.5, 1.0 1.4, 1.5 0.3, 1.9 -1.3, 2.4 -2.3
- Camille (a): 0.0 3.3, 0.2 2.2, 0.5 1.3, 0.8 0.3, 1.2 -1.4
- Zoe (a): 0.0 4.1, 0.2 3.2
- Yunara (a): 0.0 4.7
- Idol (a): 0.0 3.4, 0.2 2.3, 0.6 1.4, 1.0 0.4
- Taric (b): 0.0 -2.4, 0.2 -1.5
- Ashe (b): 0.0 -3.5
- Zac (b): 0.0 -3.6, 0.3 -2.6, 0.7 -1.7, 1.1 0.7
- Syndra (b): 0.0 -3.7
- Zoe (b): 0.0 -2.7
- Swain (b): 0.0 -1.6
- Renekton (b): 0.0 -1.7, 0.2 0.6

### blind_2026-12-23d 4-3

- Amumu (a): 0.0 1.5
- Ekko (a): 0.0 3.3, 0.2 2.3
- Braum (a): 0.0 3.5, 0.2 2.4, 0.6 1.4
- Malzahar (a): 0.0 4.7
- Alune (a): 0.0 4.6
- Neeko (a): 0.0 4.5
- Lux (a): 0.0 4.4
- Nasus (b): 0.0 0.4?
- Sett (b): 0.0 -1.5, 0.2 0.5
- Lillia (b): 0.0 -1.4, 0.2 0.3, 0.6 1.3
- Kayn (b): 0.0 -2.1, 0.1 -1.2, 0.4 0.2, 0.8 0.3
- Alune (b): 0.0 -3.4
- Ezreal (b): 0.0 -3.3
- Yone (b): 0.0 -3.2, 0.1 -2.2, 0.4 -1.3, 0.8 0.2, 1.1 1.2?, 1.5 2.2
- Aphelios (b): 0.0 -3.1

### blind_2026-12-23d 4-5

- Amumu (a): 0.0 1.5
- Ekko (a): 0.0 4.1, 0.2 4.2, 0.6 3.3, 1.1 2.3, 1.5 1.3
- Braum (a): 0.0 4.3, 0.2 3.4, 0.6 2.4, 1.1 1.4
- Neeko (a): 0.0 4.5
- Lux (a): 0.0 4.4
- Alune (a): 0.0 4.6
- Malzahar (a): 0.0 4.7
- Illaoi (b): 0.0 0.4
- Yuumi (b): 0.0 -3.7
- Olaf (b): 0.0 -3.5, 0.1 -2.5, 0.6 -1.6, 1.0 0.6, 1.5 1.6
- Braum (b): 0.0 -3.4, 0.2 -2.4, 0.6 -1.5, 1.1 0.5
- Swain (b): 0.0 -3.3, 0.2 -2.3, 0.6 -1.4, 1.0 -1.3?, 1.5 0.2
- Varus (b): 0.0 -3.1, 0.2 -2.1
- Idol (b): 0.0 -3.2, 0.2 -2.2, 0.6 -1.3, 1.1 0.3

### blind_2026-12-24 2-2

- Elise (a): 0.0 1.3
- Renekton (a): 0.0 2.2, 0.2 2.3
- Karthus (a): 0.0 4.2
- Ziggs (a): 0.0 4.1
- Lucian (b): 0.0 -3.7, 0.2 -2.6
- Ezreal (b): 0.0 -3.6
- Sett (b): 0.0 0.4, 0.2 0.3
- Renekton (b): 0.0 0.5, 0.2 1.5, 0.6 2.4

### blind_2026-12-24 5-6

- Wukong (a): 0.0 1.5, 0.2 0.5
- Lee Sin (a): 0.0 2.6
- Galio (a): 0.0 2.3, 0.2 2.2, 0.6 1.2
- Illaoi (a): 0.0 2.4, 0.2 2.5, 0.6 1.6
- Dr. Mundo (a): 0.0 3.3, 0.3 2.3, 0.7 1.3
- Leona (a): 0.0 3.2, 0.2 2.1
- Rell (a): 0.1 3.1, 0.4 3.2, 0.7 2.2, 1.3 2.3, 1.6 1.4, 1.9 0.3
- Yuumi (a): 0.0 4.6
- Janna (a): 0.0 4.5
- Xayah (a): 0.0 4.7
- Lucian (a): 0.0 4.1
- Aurora (b): 0.0 -3.6
- Graves (b): 0.0 -3.7, 0.1 -2.6, 1.4 -3.7, 2.1 -2.6
- K'Sante (b): 0.0 -3.1, 0.2 -2.1, 0.7 -1.2, 1.1 0.2
- Evelynn (b): 0.0 -2.7, 0.2 -1.6, 1.3 -2.6, 1.9 -1.6
- Kennen (b): 0.0 -1.1, 0.2 -1.2, 0.6 0.1
- Qiyana (b): 0.0 0.7, 0.1 1.7
- Gragas (b): 0.0 0.6, 1.1 -1.7, 1.8 0.6
- Ekko (b): 0.0 0.1, 0.2 1.1

### blind_2026-12-24b 5-2

- Yorick (a): 0.0 1.4
- Olaf (a): 0.0 1.5
- Locke (a): 0.0 1.6, 0.1 0.5
- Galio (a): 0.0 1.7, 0.1 0.6, 0.6 -1.6
- Swain (a): 0.0 3.2, 0.1 2.2, 0.6 1.3
- Bard (a): 0.0 4.5
- Mel (a): 0.0 4.6
- Kayle (a): 0.0 4.7
- Idol (a): 0.0 4.1, 0.1 3.1, 0.6 2.1, 1.0 1.2
- Aphelios (b): 0.0 -3.1
- Yone (b): 0.0 -3.2, 0.1 -2.1, 0.4 -1.2, 0.8 0.2
- Dr. Mundo (b): 0.0 -3.3, 0.3 -2.3, 0.7 -1.4, 1.1 -1.5
- Alune (b): 0.0 -3.4
- Kayn (b): 0.0 -3.5, 0.2 -2.5
- Ezreal (b): 0.0 -3.6
- Sett (b): 0.0 -3.7, 0.1 -2.6
- K'Sante (b): 0.0 0.3
- Leona (b): 0.0 0.4

### blind_2026-12-24b 6-5

- Olaf (a): 0.0 1.2, 0.2 0.2
- Locke (a): 0.0 1.3
- Yorick (a): 0.0 1.4
- Swain (a): 0.0 1.5
- Galio (a): 0.0 1.6, 0.2 0.5
- Smeech (a): 0.0 2.3, 0.2 2.2, 0.6 1.2, 1.1 0.1
- Mel (a): 0.0 4.3
- Kayle (a): 0.0 4.4
- Bard (a): 0.0 4.7
- Idol (a): 0.0 4.1, 0.2 3.1?, 0.6 2.1, 1.1 1.1, 1.5 2.1, 1.9 2.2, 2.3 2.3
- Lucian (b): 0.0 -3.7
- K'Sante (b): 0.0 -2.2, 0.2 -1.3
- Galio (b): 0.0 -2.3, 0.3 -2.2, 0.7 -1.2
- Vladimir (b): 0.0 -2.4
- Smeech (b): 0.0 -2.5, 0.2 -1.5
- Nasus (b): 0.0 -2.6, 0.2 -1.6
- Jhin (b): 0.0 -3.1
- Mel (b): 0.0 -3.5
- Thresh (b): 0.0 0.4
- Dummy (b): 0.0 0.3

### blind_2026-12-24b 7-1

- Swain (a): 0.0 1.1, 0.2 0.1
- Yorick (a): 0.0 1.4
- Locke (a): 0.0 1.6?, 0.1 1.5?
- Galio (a): 0.0 1.7, 0.2 0.6
- Smeech (a): 0.0 2.4, 0.2 2.3, 0.7 1.3
- Olaf (a): 0.0 3.6?, 0.1 2.5, 0.6 1.6, 1.0 0.5
- Mel (a): 0.0 4.3
- Kayle (a): 0.0 4.4
- Bard (a): 0.0 4.7
- Idol (a): 0.0 4.1, 0.2 3.2, 0.6 2.2, 1.1 1.2
- Lucian (b): 0.0 -3.1
- K'Sante (b): 0.0 -2.2, 0.2 -1.2
- Galio (b): 0.0 -2.3, 0.2 -1.3, 0.6 0.2
- Vladimir (b): 0.0 -2.4, 0.1 -1.4
- Smeech (b): 0.0 -2.5, 0.2 -1.6
- Nasus (b): 0.0 -2.6, 0.3 -1.7
- Jhin (b): 0.0 -3.5
- Mel (b): 0.0 -3.7
- Thresh (b): 0.0 0.4
- Dummy (b): 0.0 0.3

