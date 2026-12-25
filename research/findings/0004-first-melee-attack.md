# 0004: the first attack of melee units

Read by Codex (GPT-6), December 25, 2026. [Request 0004](../requests/0004-first-melee-attack.md)

**Blind to the simulator, yes. Prior exposure to footage, yes.** In 0002 this chat read Qiyana around a cast in recording 6 round 3-3 (A), including attack and Mana cues in that fight. In 0003 I saw opening frames of A for Draven and G for Bard. I had seen the clocks, some of the units and attack animations. I measured the openings again here. The requests, reader guide, numbered boards and champion data were available. I kept the closed files, history messages, diffs and PRs closed through both readings.

## Result

**Time format** — seconds from the first full 30 (frame, with pose uncertainty in frames). Below each time is the adjacent pair in seconds of the original video, before → first with the change. At 60 fps ±1 frame is ±0.017 s. Use the frame indices if the decimals round.

### First movement and first attack motion anywhere on the board

I give a named example of each earliest change. Multiple units changed on the same frame, so these are ties. Movement includes a turn. A foot leaving the ground during an attack does not by itself count as changing hexes.

| Fight | First movement | First swing or draw | Confidence |
|---|---|---|---|
| A · 3-3 | Enemy K’Sante steps<br>0.000 (0 ±1)<br>760.417 → 760.433 | Enemy Ekko draws back<br>0.000 (0 ±1)<br>760.417 → 760.433 | Sure |
| B · 3-6 | Enemy Kayn steps<br>0.000 (0 ±1)<br>936.567 → 936.583 | Leona raises the sword<br>0.000 (0 ±1)<br>936.567 → 936.583 | Sure |
| C · 5-1 | Enemy K’Sante steps<br>0.000 (0 ±1)<br>1479.233 → 1479.250 | Enemy Camille turns into the kick<br>0.000 (0 ±1)<br>1479.233 → 1479.250 | Sure |
| D · 2-6 | Enemy Camille travels diagonally<br>0.000 (0 ±1)<br>481.033 → 481.050 | Enemy K’Sante raises his weapon<br>0.000 (0 ±1)<br>481.033 → 481.050 | Sure |
| E · 5-6 | Lee Sin turns<br>0.000 (0 ±1)<br>1790.383 → 1790.400 | Lucian raises his pistols<br>0.000 (0 ±1)<br>1790.383 → 1790.400 | Fairly sure |
| F · 6-2 | Enemy Ekko runs left<br>0.000 (0 ±1)<br>1974.483 → 1974.500 | Locke winds up<br>0.000 (0 ±1)<br>1974.483 → 1974.500 | Sure |
| G · 6-1 | Locke steps up-left<br>0.000 (0 ±1)<br>1908.150 → 1908.167 | Enemy Thresh extends his arm<br>0.000 (0 ±1)<br>1908.150 → 1908.167 | Sure |
| H · 5-5 | Enemy Kayn turns<br>0.000 (0 ±1)<br>1764.483 → 1764.500 | Enemy Kayn lifts the scythe<br>0.000 (0 ±1)<br>1764.483 → 1764.500 | Fairly sure |

### First action and approach

Each row follows one unit through both attacks. **Enemy** refers to the opposing board. A dash in the stop column means the unit stayed on its hex. I took the first stationary badge frame after travel as the stop. Small turns and movement of a weapon around a planted model continue after that.

| Fight | Unit | First change | Stop | How sure |
|---|---|---|---|---|
| A | Enemy Qiyana | Turns and lifts ring<br>0.000 (0 ±1)<br>760.417 → 760.433 | — | Sure |
| A | Enemy Ekko | Plants legs and draws back<br>0.000 (0 ±1)<br>760.417 → 760.433 | — | Sure |
| A | Leona | Turns left into sword lift<br>0.000 (0 ±1)<br>760.417 → 760.433 | — | Sure |
| B | Enemy Camille | Pivots, draws blade leg up<br>0.000 (0 ±1)<br>936.567 → 936.583 | — | Sure |
| B | Enemy Briar | Winds up toward the left<br>0.000 (0 ±1)<br>936.567 → 936.583 | — | Sure |
| B | Enemy Kayn | Runs down-left with scythe raised<br>0.000 (0 ±1)<br>936.567 → 936.583 | 0.233 (14 ±1)<br>936.800 → 936.817 | Sure |
| B | Leona | Turns and lifts blade<br>0.000 (0 ±1)<br>936.567 → 936.583 | — | Sure |
| C | Enemy Camille | Turns and lifts blade leg<br>0.000 (0 ±1)<br>1479.233 → 1479.250 | — | Sure |
| C | Enemy Briar | Leans left into swing<br>0.000 (0 ±1)<br>1479.233 → 1479.250 | — | Sure |
| C | Wukong | Rotates with staff across waist<br>0.000 (0 ±1)<br>1479.233 → 1479.250 | — | Sure |
| C | Lee Sin | Turns, then holds stance<br>0.000 (0 ±1)<br>1479.233 → 1479.250 | — | Sure |
| D | Enemy Camille | Glides diagonally down-left<br>0.000 (0 ±1)<br>481.033 → 481.050 | 0.250 (15 ±1)<br>481.283 → 481.300 | Sure |
| D | Enemy K’Sante | Turns into overhead lift<br>0.000 (0 ±1)<br>481.033 → 481.050 | — | Sure |
| D | Amumu | Small turn, then rocks back<br>0.000 (0 ±2)<br>481.033 → 481.050 | — | Fairly sure |
| E | Enemy Qiyana | Steps down-left, ring turns green<br>0.000 (0 ±1)<br>1790.383 → 1790.400 | 0.217 (13 ±1)<br>1790.600 → 1790.617 | Sure |
| E | Lee Sin | Turns in place and pauses<br>0.000 (0 ±1)<br>1790.383 → 1790.400 | — | Sure |
| F | Locke | Turns left, draws blade back<br>0.000 (0 ±1)<br>1974.483 → 1974.500 | — | Sure |
| F | Olaf | Turns, axes spread<br>0.000 (0 ±1)<br>1974.483 → 1974.500 | — | Sure |
| F | Enemy Wukong | Lifts staff and twists<br>0.000 (0 ±1)<br>1974.483 → 1974.500 | — | Sure |
| G | Locke | Runs up-left<br>0.000 (0 ±1)<br>1908.150 → 1908.167 | 0.217 (13 ±1)<br>1908.367 → 1908.383 | Sure |
| G | Olaf | Turns into backswing<br>0.000 (0 ±1)<br>1908.150 → 1908.167 | — | Sure |
| G | Enemy Thresh | Extends arm to side<br>0.000 (0 ±1)<br>1908.150 → 1908.167 | — | Sure |
| H | Enemy Kayn | Pivots, raises scythe<br>0.000 (0 ±1)<br>1764.483 → 1764.500 | — | Fairly sure |
| H | Amumu | Small turn, then draws back<br>0.000 (0 ±2)<br>1764.483 → 1764.500 | — | Fairly sure |

### Two swings per unit

The target column applies to both attacks unless the notes qualify it. **Flash** is the first visible white burst on the target. **Health** is the first shortening or fresh loss segment on the target bar. **Shield edge** is a change at the right end of the shielded Health bar. **Weapon** is the first visible contact when the burst was obscured or already present. **Shared flash** times the group only. The individual hit can't be assigned. **Covered** means I could not see a separate impact.

Hit and Mana frames are ±1 recorded frame from sampling. I am sure of the visible bar steps except where marked uncertain. I am fairly sure of the poses and hit assignments where given. Pose ranges account for repeated pictures, continuous recovery or partial cover. An unreadable cell has no estimated time. An observed Mana step alone did not count as a hit.

| Fight | Attacker | # | Target | Starts | Hit and evidence | Mana |
|---|---|---:|---|---|---|---|
| A | Enemy Qiyana | 1 | Leona | 0.000 (0 ±1)<br>760.417 → 760.433 | 0.350 (21)<br>760.767 → 760.783<br>flash | 0.333 (20)<br>760.750 → 760.767 |
| A | Enemy Qiyana | 2 | Leona | 0.983 (59 ±2)<br>761.400 → 761.417 | 1.350 (81)<br>761.767 → 761.783<br>flash | 1.333 (80)<br>761.750 → 761.767 |
| A | Enemy Ekko | 1 | Leona | 0.000 (0 ±1)<br>760.417 → 760.433 | 0.300 (18)<br>760.717 → 760.733<br>health | 0.300 (18)<br>760.717 → 760.733 |
| A | Enemy Ekko | 2 | Leona | 1.583 (95 ±2)<br>762.000 → 762.017 | 1.883 (113)<br>762.300 → 762.317<br>flash | 1.850 (111)<br>762.267 → 762.283 |
| A | Leona | 1 | Ekko | 0.000 (0 ±1)<br>760.417 → 760.433 | 0.417 (25)<br>760.833 → 760.850<br>flash | 0.400 (24)<br>760.817 → 760.833 |
| A | Leona | 2 | Ekko | 1.600 (96 ±2)<br>762.017 → 762.033 | 2.033 (122)<br>762.450 → 762.467<br>flash | 2.017 (121)<br>762.433 → 762.450 |
| B | Enemy Camille | 1 | Leona | 0.000 (0 ±1)<br>936.567 → 936.583 | 0.317 (19)<br>936.883 → 936.900<br>health | 0.317 (19)<br>936.883 → 936.900 |
| B | Enemy Camille | 2 | Leona | 0.800 (48 ±3)<br>937.367 → 937.383 | 1.167 (70)<br>937.733 → 937.750<br>shared flash | 1.117 (67)<br>937.683 → 937.700 |
| B | Enemy Briar | 1 | Leona | 0.000 (0 ±1)<br>936.567 → 936.583 | 0.367 (22)<br>936.933 → 936.950<br>shared flash | 0.350 (21)<br>936.917 → 936.933 |
| B | Enemy Briar | 2 | Leona | 0.800 (48 ±2)<br>937.367 → 937.383 | 1.167 (70)<br>937.733 → 937.750<br>shared flash | 1.117 (67)<br>937.683 → 937.700 |
| B | Enemy Kayn | 1 | K’Sante | 0.283 (17 ±2)<br>936.850 → 936.867 | 0.600 (36)<br>937.167 → 937.183<br>flash | 0.583 (35)<br>937.150 → 937.167 |
| B | Enemy Kayn | 2 | K’Sante | 1.200 (72 ±2)<br>937.767 → 937.783 | 1.533 (92)<br>938.100 → 938.117<br>flash | 1.517 (91)<br>938.083 → 938.100 |
| B | Leona | 1 | Camille | 0.000 (0 ±1)<br>936.567 → 936.583 | 0.433 (26)<br>937.000 → 937.017<br>flash | 0.417 (25)<br>936.983 → 937.000 |
| B | Leona | 2 | Camille | 1.583 (95 ±2)<br>938.150 → 938.167 | 2.033 (122)<br>938.600 → 938.617<br>flash | 2.017 (121)<br>938.583 → 938.600 |
| C | Enemy Camille | 1 | Wukong | 0.000 (0 ±1)<br>1479.233 → 1479.250 | 0.317 (19)<br>1479.550 → 1479.567<br>shared flash | 0.300 (18)<br>1479.533 → 1479.550 |
| C | Enemy Camille | 2 | Last facing Wukong | Can't be read | Can't be read<br>covered | 2.483 (149)<br>1481.717 → 1481.733 |
| C | Enemy Briar | 1 | Wukong | 0.000 (0 ±1)<br>1479.233 → 1479.250 | 0.317 (19)<br>1479.550 → 1479.567<br>shared flash | 0.317 (19)<br>1479.550 → 1479.567 |
| C | Enemy Briar | 2 | Wukong | 2.233 (134 ±3)<br>1481.467 → 1481.483 | 2.550 (153)<br>1481.783 → 1481.800<br>flash | 2.533 (152)<br>1481.767 → 1481.783 |
| C | Wukong | 1 | Camille | 0.000 (0 ±2)<br>1479.233 → 1479.250 | 0.650 (39)<br>1479.883 → 1479.900<br>health | 0.650 (39)<br>1479.883 → 1479.900 |
| C | Wukong | 2 | Camille | 1.383 (83 ±4)<br>1480.617 → 1480.633 | 2.033 (122)<br>1481.267 → 1481.283<br>health | 2.033 (122)<br>1481.267 → 1481.283 |
| C | Lee Sin | 1 | Nasus | 0.317 (19 ±1)<br>1479.550 → 1479.567 | 0.600 (36)<br>1479.833 → 1479.850<br>health | 0.600 (36)<br>1479.833 → 1479.850 |
| C | Lee Sin | 2 | Nasus | 1.150 (69 ±2)<br>1480.383 → 1480.400 | 1.450 (87)<br>1480.683 → 1480.700<br>health | 1.450 (87)<br>1480.683 → 1480.700 |
| D | Enemy Camille | 1 | Amumu | 0.333 (20 ±2)<br>481.367 → 481.383 | 0.667 (40)<br>481.700 → 481.717<br>flash | 0.650 (39)<br>481.683 → 481.700 |
| D | Enemy Camille | 2 | Amumu | 1.200 (72 ±2)<br>482.233 → 482.250 | 1.567 (94)<br>482.600 → 482.617<br>flash | 1.550 (93)<br>482.583 → 482.600 |
| D | Enemy K’Sante | 1 | Amumu | 0.000 (0 ±1)<br>481.033 → 481.050 | 0.383 (23)<br>481.417 → 481.433<br>flash | 0.350 (21)<br>481.383 → 481.400 |
| D | Enemy K’Sante | 2 | Amumu | 1.033 (62 ±2)<br>482.067 → 482.083 | 1.367 (82)<br>482.400 → 482.417<br>flash | 1.333 (80)<br>482.367 → 482.383 |
| D | Amumu | 1 | K’Sante | 0.183 (11 ±3)<br>481.217 → 481.233 | 0.817 (49)<br>481.850 → 481.867<br>health | 0.817 (49)<br>481.850 → 481.867 |
| D | Amumu | 2 | K’Sante | 1.717 (103 ±4)<br>482.750 → 482.767 | 2.350 (141)<br>483.383 → 483.400<br>health | 2.350 (141)<br>483.383 → 483.400 |
| E | Enemy Qiyana | 1 | Lee Sin | 0.283 (17 ±2)<br>1790.667 → 1790.683 | 0.583 (35)<br>1790.967 → 1790.983<br>flash | 0.583 (35)<br>1790.967 → 1790.983 |
| E | Enemy Qiyana | 2 | Lee Sin | 0.967 (58 ±3)<br>1791.350 → 1791.367 | 1.450 (87)<br>1791.833 → 1791.850<br>flash | 1.417 (85)<br>1791.800 → 1791.817 |
| E | Lee Sin | 1 | Qiyana | 0.250 (15 ±2)<br>1790.633 → 1790.650 | 0.617 (37)<br>1791.000 → 1791.017<br>flash | 0.583 (35)<br>1790.967 → 1790.983 |
| E | Lee Sin | 2 | Qiyana | 1.100 (66 ±2)<br>1791.483 → 1791.500 | 1.450 (87)<br>1791.833 → 1791.850<br>flash | 1.417 (85)<br>1791.800 → 1791.817 |
| F | Locke | 1 | Wukong | 0.000 (0 ±1)<br>1974.483 → 1974.500 | 0.250 (15)<br>1974.733 → 1974.750<br>weapon | 0.250 (15)<br>1974.733 → 1974.750 |
| F | Locke | 2 | Wukong | 1.067 (64 ±2)<br>1975.550 → 1975.567 | 1.317 (79)<br>1975.800 → 1975.817<br>weapon | 1.317 (79)<br>1975.800 → 1975.817 |
| F | Olaf | 1 | Wukong | 0.000 (0 ±2)<br>1974.483 → 1974.500 | 0.600 (36)<br>1975.083 → 1975.100<br>weapon | No bar |
| F | Olaf | 2 | Wukong | 1.567 (94 ±4)<br>1976.050 → 1976.067 | 2.083 (125)<br>1976.567 → 1976.583<br>weapon | No bar |
| F | Enemy Wukong | 1 | Olaf | 0.000 (0 ±2)<br>1974.483 → 1974.500 | 0.617 (37)<br>1975.100 → 1975.117<br>health | 0.617 (37)<br>1975.100 → 1975.117 |
| F | Enemy Wukong | 2 | Olaf | 1.350 (81 ±4)<br>1975.833 → 1975.850 | 1.983 (119)<br>1976.467 → 1976.483<br>health | 1.983 (119)<br>1976.467 → 1976.483 |
| G | Locke | 1 | Thresh | 0.300 (18 ±2)<br>1908.450 → 1908.467 | 0.583 (35)<br>1908.733 → 1908.750<br>weapon | 0.583 (35)<br>1908.733 → 1908.750 |
| G | Locke | 2 | Thresh | 1.433 (86 ±3)<br>1909.583 → 1909.600 | 1.733 (104)<br>1909.883 → 1909.900<br>shield edge | 1.733 (104)<br>1909.883 → 1909.900 |
| G | Olaf | 1 | Thresh | 0.000 (0 ±2)<br>1908.150 → 1908.167 | 0.633 (38)<br>1908.783 → 1908.800<br>weapon | No bar |
| G | Olaf | 2 | Thresh | Can't be read | 2.133 (128)<br>1910.283 → 1910.300<br>shield edge | No bar |
| G | Enemy Thresh | 1 | Yorick | 0.000 (0 ±1)<br>1908.150 → 1908.167 | 0.417 (25)<br>1908.567 → 1908.583<br>flash | 0.400 (24)<br>1908.550 → 1908.567 |
| G | Enemy Thresh | 2 | Yorick | Can't be read | 2.100 (126)<br>1910.250 → 1910.267<br>health | 2.100 (126)<br>1910.250 → 1910.267<br>Uncertain source |
| H | Enemy Kayn | 1 | Amumu | 0.000 (0 ±1)<br>1764.483 → 1764.500 | 0.283 (17)<br>1764.767 → 1764.783<br>flash | 0.267 (16)<br>1764.750 → 1764.767 |
| H | Enemy Kayn | 2 | Amumu | 0.833 (50 ±1)<br>1765.317 → 1765.333 | 1.100 (66)<br>1765.583 → 1765.600<br>flash | 1.100 (66)<br>1765.583 → 1765.600 |
| H | Amumu | 1 | Dr. Mundo | 0.183 (11 ±3)<br>1764.667 → 1764.683 | 0.850 (51)<br>1765.333 → 1765.350<br>flash | 0.800 (48)<br>1765.283 → 1765.300 |
| H | Amumu | 2 | Dr. Mundo | Can't be read | 2.333 (140)<br>1766.817 → 1766.833<br>health | 2.333 (140)<br>1766.817 → 1766.833 |

### What happened between swings

- **A** — Ekko and Qiyana converge on Leona. Her bar shortens at f18 and again at f20 under the ring. The bursts overlap on the first pair. The f21 burst is fairly sure as the ring contact, with the second bar change at f20 as corroboration. Leona's sword continues across her body after #1. I used the reversal from the extended position for #2. A blue line crosses the later exchanges.
- **B** — Camille and Briar hit Leona from opposite sides. Her bar changes at f19 and f21, with one continuous burst from f22. The f21 step is consistent with Briar but the flash alone cannot separate them. On #2 both Mana bars rise at f67 and the visible burst at f70 is shared. Kayn's scythe goes across the gap to agrim's K’Sante on the right. The burst on Illaoi to the left is separate. Leona's first and second returns both go toward Camille.
- **C** — Camille and Briar disappear upward in the vortex at f53 (0.883 s). Their bars come back down around f105–112 (1.750–1.867 s). Stars persist into the landing. I see part of another wind-up as the vortex arrives, particularly on Briar, with no separately readable hit or attack step before the lift. I counted the next completed motions after landing as #2. Camille is behind the overlapping bars and purple bubble. Wukong's counter changes at f149 and again at f152. I could not separate Camille's second contact from the surrounding effects. Wukong turns his staff into the upper-left target. The small loss marks are on Camille's bar. Lee Sin stays put as Nasus comes in from the right. Other shots are already flashing on Nasus before Lee Sin's first bar step.
- **D** — Camille stops before the kick. The inward draw of the leg is distinct from the glide. K’Sante stays planted and pitches forward. Amumu's first backward rock is small and the next one runs under another bar. For his two hits I used the new narrow loss marks on K’Sante because there are already flashes from other attacks. Renekton comes up on the left during the interval.
- **E** — Qiyana turns and closes on Lee Sin. Lee Sin waits in the new facing before moving the arms. Both bars rise together twice. On #2 I can see two bursts on opposite sides of the contact at f87. The ring changes color. The spinning effect to the left and the large colored arc obscure part of the second wind-up.
- **F** — Locke and Olaf both face Wukong. Locke's short sweep enters the model before Olaf's larger crossing motion. The overlap makes the weapon frames less certain than isolated flashes. The green +34 at f36 and f125 appears with Olaf's swings. I saw no blue fill on Olaf. For Wukong I followed the staff down to Olaf and used fresh loss segments during an existing burst. A separate effect with stars is over Yorick on the left.
- **G** — Thresh has multiple attackers. Locke stops, draws and lunges. Stars appear over Locke during recovery and the pose holds for several frames. I used his next visible leg and coat movement for #2. Bright circles and other bodies hide the start of Olaf's and Thresh's second swings. At f104 the end of Thresh's shielded bar recedes with Locke's second step. I see a small loss on Yorick at f126, then a further change on Thresh and +34 by Olaf at f128. These assignments are fairly sure from the facing, bar changes and follow-through. I cannot independently isolate the exact source of Thresh's Mana rise at f126 among the surrounding steps. His bar also rises at f38, f55, f100, f112 and f128.
- **H** — The opening orange effect partly covers Kayn, then his scythe comes down on Amumu before the briefcase swing. Kayn repeats the motion before moving later. Amumu faces Dr. Mundo. I see a small loss on Mundo at f48 and the burst at f51. The next burst is already there when another narrow loss mark appears at f140. On Amumu the rise at f48 comes between other gains at f44 and f52. I am fairly sure of the f48 and f140 assignments. I could not separate his second draw from the incoming flashes.

I saw no clear target change or completed ability by a requested unit between its two listed contacts. The lift in C and stars in G are visible interruptions. I could not tell the exact duration of any control effect from the particles.

## Method

I decoded each original recording with FFmpeg at 60 fps, keeping duplicate frames. I started six frames before the nearest listed video frame. I stepped through the clock at x1122–1174, y0–36 and took the first complete 30. The zero frames in A–H order, counting from video frame 0, were 45626, 56195, 88755, 28863, 107424, 118470, 114490 and 105870. B, C and D were one frame earlier than the rounded locators. The first table gives the adjacent video times.

I matched models, items and rows to the numbered boards. I used local Python, NumPy and Pillow contact sheets from an RGB crop at (360,130), 1216 × 620 pixels. For each exchange I enlarged the upper body, legs or weapon, the victim and both bars separately. I compared successive frames against the preceding stance. I used the first sustained change toward the stroke, including a turn that continues into it, and the reversal after recovery for #2. I separated a turn followed by a hold from the later wind-up. I tracked the badge beside the bar to distinguish travel from an in-place lean or leap. Poses with large effects may be uncertain by 3–4 frames even when the bar is legible.

For candidate frames I compared body pixels changing by more than 22 RGB levels, looked for bright neutral bursts and lined up rows through each Health and Mana strip over time. I inspected the adjacent color stills, including the right edge of the Health bar and the lower blue strip about 7–8 pixels down. I checked neighboring rows where shields, camera motion and other bars interfered. A small step while being hit is hard to assign. I compared the repeated motion, target response and size of the blue step across the two attacks. I used the game data to check Olaf's lack of Mana and the on-attack heal. No attack times were calculated from attack speed.

## What was seen but not asked

In B and C small counters below the bars continue to change during overlapping hits. In C the stars remain visible after the models come back down.

## Corrections

None.
