# 0005: where units start and where they go first

Read by Codex (GPT-6), December 25, 2026. [Request 0005](../requests/0005-starting-hexes-and-first-steps.md).

**Blind through step 1.** I left all the blind boards out of the sparse checkout until writing this table. I saw the request, instructions, reader guide (including its example units, warnings, recording themes and clock times), grid and timing code and the game's champion list. I saw no predictions, results or prior readings of these positions. The guide mentions a possible extra bar on the bench in 4-5 and examples of hidden units and non-champions.

## Result

### Step 1 · Picture alone

The two columns supply the A and E prefixes. Each entry identifies one body by appearance or tentative name, so the table can also be checked without knowing the skins. Numbers are the hexes at the first full 30. For bodies already in motion I give the origin if visible a few frames earlier. Time pairs are the last 0 and first 30 in video seconds. Frame numbers start at zero.

| Fight | Clock change (frame of 30) | A | E |
|---|---|---|---|
| A · 3-6 | 976.300–976.317 (58579) | 15 scarf, 16 Braum, 27 feathered cloak, 33 purple blades, 34 floating red wings, 35 Olaf, 41 blue hair, 47 pink guns | 21 Renekton, 22 feathered cloak, 31 blue pigtails, 34 hammer, 41 two items, 42 blue Zac, 43 bow |
| B · 4-3 | 1241.983–1242.000 (74520) | 15 Amumu, 33 blue bubble and bat, 35 Braum, 44 pink wand, 45 tail, 46 yellow trousers, 47 floating green coat | 14 blue jacket and pole, 23 scarf, 24 pink, 37 spear, 44 yellow trousers?, 45 pink hair, 46 long sword, 47 blue guns |
| C · 4-5 | 1342.933–1342.950 (80577) | 15 Amumu, 41 bubble and bat, 43 Braum, 44 pink wand, 45 tail, 46 yellow trousers, 47 green coat | 14 gold shield, 41 orange rider, 43 Olaf, 44 Braum, 45 feathered cloak, 46 red wings, 47 pink bat |
| D · 2-2 | 229.350–229.367 (13762) | 13 white blades, 22 Renekton, 41 small pink, 42 black coat and staff | 13 Renekton, 14 scarf, 41 red suit, 42 pink hair |
| E · 5-6 | 1790.383–1790.400 (107424) | 15 Wukong, 23 white wings, 24 gun, 26 orange and white, 31 dark spear, 32 pink sword, 33 Mundo, 41 red suit, 45 Janna, 46 orange rider, 47 white hair | 11 gold stars and hoop, 12 Gragas, 17 teal bat, 27 small goggles, 31 pink tails, 41 big gun, 42 rabbit ears, 47 gold shield |
| F · 5-2 | 1561.600–1561.617 (93697) | 14 large axe, 15 Olaf, 16 purple sword, 17 white wings, 32 feathered cloak, 41 red wings, 45 Bard, 46 black and gold, 47 Kayle | 14 shield, 15 gold pillars, 41 scarf, 42 pink hair, 43 spear, 44 white blades, 45 Mundo, 46 sword toward 37, 47 blue gun |
| G · 6-5 | 2133.717–2133.733 (128024) | 12 Olaf, 13 purple sword, 14 large axe, 15 feathered cloak, 16 white wings, 23 gold gloves, 41 red wings, 43 black and gold, 44 Kayle, 47 Bard | 14 blue coat, 15 Dummy, 32 pole, 33 sax, 34 blue cape, 35 white wings, 36 gold pillars, 41 red suit, 43 black and gold, 47 pale hair |
| H · 7-1 | 2296.617–2296.633 (137798) | 11 feathered cloak, 14 large axe, 16 purple sword, 17 white wings, 24 gold gloves, 36 Olaf, 41 red wings, 43 black and gold, 44 Kayle, 47 Bard | 14 blue coat, 15 Dummy, 32 pole, 33 sax, 34 blue cape, 35 white wings, 36 gold pillars, 41 black and gold, 43 pale hair, 47 red suit |

**Position confidence.** Sure except for the following (fairly sure). A34 in A and A41 in F–H use the shadow below the hovering red wings. In B the vortex covers E44, and E14 is partly hidden. I followed them through the clearing at +8 frames. In E the far left A31 and the pair E11/E31 at the right edge are crowded. In F the sword is between E46 and E37. In G and H the centre of the far side is still materialising. Labels are visual handles, with lower confidence in names. I excluded the guitar and drums on lit tiles in A, the counter at right in E, and figures on the raised bench. I could not pick out a separate fighting body at those props.


### Step 2 · Recheck with the boards

I found **no different occupied hex or unmatched unit** after counting all three places a body can appear in the JSON. The names below are the board identifications for the bodies above, indexed by starting hex. A visual label in step 1 is not independent identification of the champion.

| Fight | A + E | What I checked again |
|---|---|---|
| A | 8 + 7 | The wings have their own bar and a shadow at A34 (Infernal Idol in `a.options.idol`). The guitar and drums at E33/E32 have no such bars and disappear together. They are in `b.options.instruments`. The “pink guns” label is Yunara. |
| B | 7 + 8 | E44 Alune stands in the same place when the orange effect clears by f8. Nasus is in front at E14. The apparent spear at E37 is Kayn's weapon. |
| C | 7 + 7 | The E46 wings are an Idol under `b.options.idol`. The E47 pink weapon belongs to Varus. The raised model above that corner does not advance with him. |
| D | 4 + 4 | The two board crocodiles have separate bars. The one behind Lucian is on the bench. |
| E | 11 + 8 | At f−6 and f8 the spear at the edge and the large figure with a briefcase separate from Leona. Rell is at A31, Mundo at A33. Qiyana is in front of Evelynn. The 233/300 counter has no separate fighting body. |
| F | 9 + 9 | The shadow and bar of the Idol fit A41. At f−6 Yone is still at E46. At f0 he is partway toward E37. Use E46 for the origin. “White blades” at E44 is Alune. |
| G | 10 + 10 | A41 Idol and E15 Training Dummy (three belts, `b.others`) both visible. The gold shape at E33 is Smeech, not a separate instrument. |
| H | 10 + 10 | Same two extra bodies as G. At f−6 and f0 the pale figure is now centre back E43, between Lucian on the left and Mel on the right. |

### Step 3 · First 2.50 seconds

The rosters and attack notes below cover 129 bodies across the eight fights.

**How to read the tables.** A unit keeps its starting ID even after moving. Targets use those same IDs. Times are seconds after the first 30, rounded to 0.05 s. **f** is the first displaced video frame, so f0 means stationary on the last 0 and displaced on the first 30. The frame before f is the last still frame. For example, in A the f1 starts fall between 976.317 and 976.333 s. A slash in a position means between centres. Routes give centres in order, with the first arrival for a stop. All listed motion is walking (gliding for the floating models) unless described separately. A still unit is on its starting hex at both samples.

Attack times mark release for a projectile and contact for a melee hit. A question mark on a target means I could not separate it from another body. **S** = sure, **F** = fairly sure, **?** = can't read. Movement confidence covers the route and samples. Attack confidence is separate. A range gives the visible window when the event is less precise. Short IDs in the attack notes point back to the two rosters in each fight.

#### A · 3-6

Still — A47 Yunara, E22 Swain, E31 Zoe, E41 Syndra, E43 Ashe (S).

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A15 Sett | 1 | A16 0.45 | A16 | A16 | S |
| A16 Braum | 0 | E13 0.35 | E13 | E13 | S |
| A27 Swain | 0 | A17 0.35 | A17 | A17 | S |
| A33 Camille | 1 | A22 0.30, A13 0.60, E15 0.95, E24 1.30 | E15 leaving toward E24 | E24 | S |
| A34 Idol | 0 | A23 0.35, A14 0.80, E14 1.20 | A14/E14 | E14 | F |
| A35 Olaf | 0 | A25 0.40, A15 0.80, A14 1.25, E15 1.70, E25 2.15, approaching E35 at 2.50 | A15/A14 | E25/E35, near E35 | F |
| A41 Zoe | 1 | A32 0.40 | A32 | A32 | S |
| E21 Renekton | 0 | E12 0.35 | E12 | E12 | F, bar partly covered after f25 |
| E34 Taric | 0 | E23 0.35 | E23 | E23 | S |
| E42 Zac | 0 | E32 0.40, E21 0.80, E11 1.30 | E21/E11 | E11 | F, first small displacement clearer at f1 |

| First attacks | Evidence |
|---|---|
| A15 → E21 0.65 S, A16 → E22 0.80 F, A27 → E21 0.95 F | Sett punches toward the board and shield at f39–40. Braum's swing and the two Swains overlap. The panel separates 61, 51 and 31. |
| A33 → E34 1.75 F, A34 → E34 1.75 F, A35 none through 2.50 S | Paired 26 and 32 on the hammer side at f102–106. Olaf is still running and his row still reads zero. |
| A41 → E34 0.85 S, A47 → E21 0.25 F | Blue shot across the board f50–82. Pink arrow travels up-left past allied Swain f16–39. Its end overlaps the front pair. |
| E21 → A15 0.75 F, E22 → A16 0.80 F, E34 → A16 0.75 F, E42 → A27 1.75–1.90 F | White flashes and panel changes f44–50. The crocodile sweeps toward Sett. Zac reaches the right edge later and strikes toward Swain. |
| E31 → A16 0.40 F, E41 → A15 0.15 F, E43 → A16 0.15 F | The two early shots arrive almost together at Sett and Braum (f29–32). The panel shows Syndra first, then Ashe. Zoe's later shot enters the same cluster at f40–42. Target assignments less certain than releases. |

#### B · 4-3

Still — A15 Amumu, A44 Lux, A45 Neeko, A46 Alune, A47 Malzahar, E14 Nasus, E44 Alune, E45 Ezreal, E47 Aphelios (S).

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A33 Ekko | 0 | A23 0.30 | A23 | A23 | S |
| A35 Braum | 0 | A24 0.30, A14 0.80 | A14 | A14 | S |
| E23 Sett | 0 | E13 0.30 | E13 | E13 | S |
| E24 Lillia | 0 | E15 0.30, A13 0.80 | A13 | A13 | S |
| E37 Kayn | 0 | E26 0.20, E16 0.50, E15 0.85 | E15 | E15 | F |
| E46 Yone | 0 | E36 0.20, E25 0.55, E16 0.90, A12 1.20, A22 1.55 | E16/A12 | A22 | F |

Yone bends left at E25 then right at A12. His coloured platform travels with him. Kayn turns across the row at E16. I saw no disappearance.

| First attacks | Evidence |
|---|---|
| A15 → E14 F, time ?, A33 → E24 1.00 S, A35 → E14 1.25 F | Amumu faces Nasus but the icons and several shots cover contact. Ekko's bat and 42 at f58–61. Braum's forward swing and 40 at f74–77. |
| A44 → E14 0.30 S, A45 → E14 0.45 F, A46 → E14 0.40 F, A47 → E14 0.55 F | Pink star, red streak, gold spark with blue trail and thin green bolt converge on Nasus behind Amumu, f18–60. |
| E14 → A15 0.40 S, E23 → A15 0.75 F, E24 → A33 1.20 S, E37 → A35 1.25 F, E46 → A33 1.90 S | Staff f20–25, punch f43–49, pink staff f68–73, scythe f72–77 and red slash f112–116. |
| E44 → A15 0.40 F, E45 → A15 0.40 F, E47 → A15 0.25–0.35 F | Gold and orange shots from above, then a fan of blue discs moving from the left toward Amumu at f23–43. Last part of the paths overlaps Braum. |

#### C · 4-5

Still — A15 Amumu, A44 Lux, A45 Neeko, A46 Alune, A47 Malzahar, E14 Illaoi, E41 Yuumi (S).

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A41 Ekko | 0 | A42 0.35, A33 0.80, A23 1.20, A13 1.65 | A33/A23 | A13 | S |
| A43 Braum | 0 | A34 0.35, A24 0.80, A14 1.25 | A24/A14 | A14 | S |
| E43 Olaf | 0 | E33 0.35, E22 0.75, E12 1.25, A16 1.70–1.85 | E22/E12 | A16 | F |
| E44 Braum | 0 | E34 0.35, E23 0.80, E13 1.25 | E23/E13 | E13 | F |
| E45 Swain | 0 | E35 0.35, E24 0.80, E25 1.20, E16 1.65–1.80 | E24/E25 | E16 | F |
| E46 Idol | 0 | E36 0.40, E25 0.85, E15 1.25 | E25/E15 | E15 | F |
| E47 Varus | 0 | E37 0.35 | E37 | E37 | S |

Swain changes from down-right to screen left as the Idol comes up beside him. Olaf turns down-left at E12. The weapons and heads overhang the destination well before the feet arrive. Swain's hand reaches into Ekko's bubble at f135–139.

| First attacks | Evidence |
|---|---|
| A15 → E14 F, time ?, A41 → E46 2.05 F, A43 → E14 1.75 F | Amumu's hands are behind the icons. Bat swings toward the wings and 65 appears at f122–125. Braum's contact near Illaoi overlaps a broad enemy slash at f103–106. |
| A44 → E14 0.35 S, A45 → E14 0.40 F, A46 → E14 0.35 S, A47 → E14 0.55 F | Four different trails from the back converge on the gold model at f45–60. |
| E14 → A15 0.45 S, E41 → A15 0.35–0.40 F, E47 → A15 0.65 F | Illaoi swings down f23–27. Orange projectile from upper right and narrow magenta shot from left cross the moving front. The longer record effect is separate. |
| E43 → A15 2.15–2.35 F, E44 → A15 1.65–1.85 F, E45 → A41 2.30 F, E46 → A43 1.75 S | Axe on right, shield just above Amumu and left-side reach into Ekko's bubble. Contact is crowded. The Idol's rainbow arc across allied Braum is clear at f105. |

#### D · 2-2

Still — A13 Elise, A41 Ziggs, A42 Karthus, E42 Ezreal (S).

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A22 Renekton | 0 | A23 0.40 | A23 | A23 | S |
| E13 Renekton | 0 | A15 0.40, A24 0.85 | A24 | A24 | S |
| E14 Sett | 0 | E15 0.40 | E15 | E15 | S |
| E41 Lucian | 0 | E32 0.40 | E32 | E32 | S |

| First attacks | Evidence |
|---|---|
| A13 → E14 0.75 S, A41 → E14 0.40 S, A42 → E14 0.45 S | Elise's 57 appears at f45–46 before the black ball and orange streak arrive. Both pass her on their way to Sett. |
| E14 → A13 0.85–0.90 F, E41 → A13 0.70 S, E42 → A13 0.35 S | Punch and the descending gold bolt overlap. Pink shot follows from Lucian's new position. |
| A22 → E13 1.25 S, E13 → A22 1.40 S | Opposed board swings. First 35 at f74, return flash f82–86. |


#### E · 5-6

Still — A26 Lee Sin, A41 Lucian, A45 Janna, A46 Yuumi, A47 Xayah and E42 Aurora (S for hex). E12 Gragas stays over E12 but is lifted off the ground. I count that as movement below.

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A15 Wukong | 0 | E13 0.35 | E13 | E13 | S |
| A23 Galio | 0 | A22 0.35, A12 0.80 | A12 | A12 | S |
| A24 Illaoi | 0 | A25 0.35, A16 0.80 | A16 | A16 | S |
| A31 Rell | 3 | A32 0.45, A22 0.85, A23 1.30, A14 1.70, E15 2.15 | A22/A23 | E15 | F, left end of bar under name tag |
| A32 Leona | 0 | A21 0.35 | A21 | A21 | S |
| A33 Dr. Mundo | 3 | A23 0.40, A13 0.85 | A13 | A13 | S |
| E11 Qiyana | 0 | A17 0.20 | A17 | A17 | S |
| E12 Gragas | ≈54 | Lift and return on E12, down by 2.00 | over E12 | E12 | F |
| E17 Ekko | 0 | A11 0.35 | A11 | A11 | S |
| E27 Kennen | 0 | E26 0.35, E17 0.80 | E17 | E17 | S |
| E31 Evelynn | 4–5 fade, 9 relocation | Vanishes on E31, reappears E22 0.15 | E22 | E22 | S for relocation, F for fade |
| E41 Graves | 0 | E32 0.20 | E32 | E32 | S |
| E47 K'Sante | 0 | E37 0.35, E26 0.80, E16 1.25 | E26/E16 | E16 | S |

Evelynn is replaced by a red shape. The same three items are above E31 through f8, then over E22 on f9. I see no intermediate hex. The whirlwind also raises Evelynn (about f63), Graves (about f73) and Aurora (about f83). The bars go up and back down over their existing hexes. All are back by f150. The tiny shift of Yuumi's platform at f0–4 does not continue into another hex.

| First attacks | Evidence |
|---|---|
| A15 → E12 0.85–1.00 F, A24 → E12 1.20–1.30 F, A26 → E11 0.60 S | Staff swings right into Gragas and Illaoi raises her weapon toward him. The whirlwind obscures the first pair. Lee Sin and Qiyana trade at f34–36 (58). |
| A23 → E17 or E27 1.20–1.30 F for time, target ?, A31 → E47 wind-up only F, A32 → E17 0.80 S, A33 → E47 1.65 S | Galio reaches into two bodies. Rell raises her spear near f135, no clear contact through f150. Pink blade and 19 at f47–50, briefcase and 62 at f98–101. |
| A41 → E17 0.25 S, A45 ?, A46 → E12 or E11 0.40 F for time, target ?, A47 → E12 0.15 F | Pink bullet up the edge, 26 at f30. Janna's tornado and later gold trails are visible but I can't isolate a first basic attack. Yuumi's orange shot precedes the large curved record trails. Xayah's narrow orange line crosses behind Qiyana toward Gragas. |
| E11 → A26 0.60 S, E12 → A15 0.45–0.55 F, E31 → A15 0.95–1.00 F, E41 → A15 0.45 F, E42 → A15 0.40 F | Hoop swings down onto Lee Sin. Wukong is between the barrel and red figure. Pink orb descends from the rabbit at f24–38. Gun and barrel overlap. I cannot separate all impacts on the shield. |
| E17 → A32 0.75–0.80 F, E27 → A23 1.10–1.25 F, E47 → A23 1.65–1.75 F | Bat at the left edge, then blue sparks on Galio, followed by the heavy swing left and white flash near f100. |

#### F · 5-2

Still — A14 Yorick, A15 Olaf, A45 Bard, A46 Mel, A47 Kayle, E14 Leona, E15 K'Sante, E42 Ezreal, E44 Alune, E47 Aphelios (S for hex). Yorick and Olaf turn and shift their stance at f0. K'Sante's bar rises, but his feet remain on E15.

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A16 Locke | 0 | E13 0.20 | E13 | E13 | S |
| A17 Galio | 0 | E12 0.30, E22 0.75 | E22 | E22 | S |
| A32 Swain | 0 | A22 0.30, A13 0.75 | A13 | A13 | S |
| A41 Idol | 0 | A31 0.30, A21 0.75, A12 1.20 | A21/A12 | A12 | S |
| E41 Sett | 0 | E32 0.30 | E32 | E32 | S |
| E43 Kayn | 2 | E33 0.30 | E33 | E33 | S |
| E45 Dr. Mundo | 2 | E35 0.40, E24 0.85, E23 1.30 | E24/E23 | E23 | F, slight turn at f0 |
| E46 Yone | 0 | E37 0.20, E26 0.55, E16 0.90 | E16 | E16 | S |

| First attacks | Evidence |
|---|---|
| A14 → E15 0.35 S, A15 → E14 0.65–0.70 F, A16 → E14 0.60 S | Left swing and 40 at f21. Purple blade and paired 4/20 at f35–37. Olaf's axe comes down into the same shield as the first orange trails arrive. |
| A17 → E41 1.20 S, A32 → E15 1.20–1.40 F, A41 → E46 1.85 S | Galio strikes up-right (69). Swain faces the gold pillars with Yone at his back. The Idol's wide arc and 31 are visible at f107–112. |
| A45 → E14 0.40 F, A46 → E14 0.40 F, A47 → E14 0.40 S | Three orange trails leave the back at f23–25 and converge on Leona. The broad one bursts at f50–54. |
| E14 → A14 0.40 F, E15 → A14 0.40 F, E46 → A32 1.20 S | Overlapping blade and pillar swings into Yorick at f21–27. Yone's red cut crosses Swain at f70–73. |
| E41 → A17 1.05 F, E43 → A17 1.05 F, E45 → A16 1.85–1.95 F | Punch and scythe close on Galio from opposite sides f60–66. Briefcase comes down beside Locke at f110–119. |
| E42 → A15 0.40 F, E44 → A14 0.40 F, E47 → A14 0.35–0.40 F | Orange diagonal passes Locke, gold streak comes nearly straight down and blue discs cross from the left. The latter two disappear into the same flare. |

#### G · 6-5

Still — A13 Locke, A14 Yorick, A15 Swain, A43 Mel, A44 Kayle, A47 Bard, E14 Thresh, E15 Dummy, E34 Vladimir, E41 Lucian, E43 Mel, E47 Jhin (S).

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A12 Olaf | 0 | E16 0.40 | E16 | E16 | F, brief adjustment after arrival |
| A16 Galio | 0 | E13 0.35 | E13 | E13 | S |
| A23 Smeech | 0 | A22 0.35, A12 0.80, E17 1.20 | A12/E17 | E17 | S |
| A41 Idol | 0 | A31 0.35, A21 0.80, A11 1.25, back to A21 1.65, A22 2.10, A23 2.50 | A21/A11 | A23 | F, still travelling at cut |
| E32 Nasus | 0 | E22 0.35 | E22 | E22 | S |
| E33 Smeech | 0 | E23 0.35 | E23 | E23 | S |
| E35 Galio | 2 | E36 0.45, E26 0.90 | E26 | E26 | S |
| E36 K'Sante | 0 | E25 0.35 | E25 | E25 | S |

The Idol turns very close to A11. Its bar moves from about (140,362) at f50 to (103,295) near f74 and back to (144,358) at f100 in the crop. It then heads screen right. Its wings extend across Smeech, who continues up the edge.

| First attacks | Evidence |
|---|---|
| A12 → E15 1.00–1.10 F, A13 → E15 0.25 S, A14 → E14 0.35 F, A15 → E14 0.50 F | Blue 62 and orange 16 appear at the Dummy at f16–17. Two swings to its right give 40 and 30. Olaf's axe and green heal coincide with 69 near the Dummy at f63–66. |
| A16 → E14 or E33 1.80–1.90 F for time, target ?, A23 → E35 1.50 S, A41 none through 2.50 S | Stars over allied Galio interrupt his first reach. His next sweep overlaps the centre. Gold fist from the left and 98 at f90–91. Idol still crossing the board. |
| A43 → E15 0.35 S, A44 → E14 0.40 S, A47 → E14 0.35 F | Two near-vertical trails in separate columns, then a diagonal from the right. 39 at the Dummy and a burst on Thresh f45–55. |
| E14 → A14 0.40–0.45 F, E15 none S, E32 → A16 0.80 S, E33 → A16 0.60–0.65 S | Flash on Yorick. The Dummy shows no attack. The fist and stars on Galio precede the downward pole strike f45–50. |
| E34 → A12 0.75 F, E35 → A12 1.40–1.50 F, E36 → A12 0.75 F | Blue and gold trail from centre toward Olaf, white wing reach from the left, pillar sweep from his right. The overlapping effects limit contact timing. |
| E41 → A16 0.25 S, E43 → A15 0.35 F, E47 → A12 0.60 S | Pink shot to Galio, orange shot descending just left of him, blue streak from Jhin and the instrument toward Olaf f36–49. |

#### H · 7-1

Still — A14 Yorick, A43 Mel, A44 Kayle, A47 Bard, E14 Thresh, E15 Dummy, E41 Mel, E43 Jhin, E47 Lucian (S).

| Unit | f | Centres and seconds | 1.00 | 2.50 | Confidence |
|---|---:|---|---|---|---|
| A11 Swain | 0 | E17 0.35 | E17 | E17 | S |
| A16 Locke | 0 | A15 0.20 | A15 | A15 | S |
| A17 Galio | 0 | E12 0.30 | E12 | E12 | S |
| A24 Smeech | 1 | A23 0.40, A13 0.85 | A13 | A13 | S |
| A36 Olaf | 0 | A25 0.35, A16 0.75, E13 1.20 | A16/E13 | E13 | F |
| A41 Idol | 0 | A32 0.35, A22 0.75, A12 1.25–1.30 | A22/A12 | A12 | F |
| E32 Nasus | 1 | E21 0.40 | E21 | E21 | F, rotates at f0 |
| E33 Smeech | 0 | E22 0.30 | E22 | E22 | S |
| E34 Vladimir | 0 | E24 0.20 | E24 | E24 | S |
| E35 Galio | 0 | E25 0.35, E16 0.75 | E16 | E16 | S |
| E36 K'Sante | 0 | E26 0.35 | E26 | E26 | S |

Olaf bends right at A25, then left at A16. His bar briefly runs into Locke's. The purple coat stays at A15 while the axe carrier continues up to E13. The Idol goes diagonally toward A32 here. In G it headed for A31.

| First attacks | Evidence |
|---|---|
| A11 → E36 0.95–1.00 F, A14 → E14 0.35 S, A16 → E14 0.60 S | 34 appears by the pillars behind the wings. Yorick's 40 at f22 and Locke's blade with paired numbers at f36–39 are on Thresh. |
| A17 → E32 1.95 S, A24 → E15 1.10 S, A36 → E14 1.85–2.00 F, A41 → E35 1.75 S | Stars interrupt the first reach before Galio's 56 on Nasus. Fist and 111 on Dummy f65–70. Olaf swings left into central effects. Idol's purple arc and 41 on enemy Galio at f106. |
| A43 → E15 0.35 S, A44 → E14 0.40 S, A47 → E14 0.40 F | Orange trails again split between Dummy and Thresh at f22–54. |
| E14 → A14 0.40–0.45 F, E15 none S, E32 → A17 0.85 S, E33 → A17 0.75 F | Flash on Yorick and static Dummy. On right, gold punch and stars then pole coming down on Galio f44–52. |
| E34 → A14 0.70 F, E35 → A11 or A24 1.30–1.40 F for time, target ?, E36 → A11 0.75 S | Blue trail toward centre. Enemy Galio's arm disappears behind red wings. Pillar reaches Swain at f43–47. |
| E41 → A17 0.40 S, E43 → A14 0.60 F, E47 → A11 0.25 S | Orange trail down right, blue streak from the middle violin toward Yorick and pink shot from the left edge. |

## Method

- I read the four local MP4s at native 1920 × 1080. Each video stream has 60 frames/s and a 1/60 time base. I located A by sampling the round strip every 10 s, then decoded the clock near 976 s. For all eight I sought from an earlier whole second with FFmpeg and counted frames forward. I compared x1120–1179, y0–37 on either side of each change. This puts C at 1342.950 and F at 1561.617, one frame earlier for F than the supplied 1561.633.
- I used the board crop x440–1459, y0–739. I drew a perspective grid based on the reader's `board_fit.py` and `kit/grid.py`. To reproduce the approximate dots in crop coordinates use shared row r and column c (for E use 1−row and 8−column). Set z = 1−0.034(r−1) and let d be 0.5 on even rows and 0 on odd rows. Then x = 520 + (−399 + 115(c−1+d))/z and y = 445 + 69(r−1)/z. I checked feet and shadows against those dots and neighbouring frames, especially the still before the 30, before comparing the JSON. I used no board labels to place the dots.
- I used local Python, NumPy, Pillow and SciPy. For the motion pass I searched each frame for a horizontal red or green run with a dark top edge, and separately matched the small badge at its left. I associated nearby detections of the same colour by minimum total screen distance, allowing for recent velocity. I used **changes** in bar position from each body's own still reference to follow a route. I checked the body, carried items and ground shadow on stills at turns and stops. Shields, changes in bar length, attack poses and idle hovering alone do not count as steps.
- To check a time, add the frame offset divided by 60 to the unrounded zero (frame number in step 1 divided by 60). For a rounded time t inspect frames zero + 60t and the two frames on either side. f0 is the first visible change for many walkers, sometimes already several pixels along. Consecutive decoded frames sometimes repeat. I did not extrapolate an earlier unseen departure. Allow ±1 frame for a clear start, ±2 for a less certain one, about ±0.05 s on centres and clear attacks, ±0.10 s on crowded ones or the wider interval shown. I saw no clear reversal halfway between two centres. The reversal in G occurs close to A11.
- I checked attacks on successive crops around weapon swings, flying shots, flashes, numbers and changes in the blue strip under the health bar. A blue-strip change alone cannot identify a victim. Only A had the live two-sided damage panel visible for this check. I used its portrait jumps to distinguish attackers, then checked the board for recipients. In B–H simultaneous hits and icons hide some contacts. A question mark leaves that measurement open. I did not count a burn, opening whirlwind, disc cast or appearing violin as a separate basic attack by a new unit.

## What was seen but not asked

In G and H a small instrument appears beside Jhin in the opening frames, before the first blue streak. I saw no independent health bar on it. The Dummy has its own bar throughout both windows.

## Corrections

None at hand-in.
