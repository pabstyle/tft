# Which of two equally close enemies does a unit pick? (rule saved before the held-back cases were scored)

Written December 24, 2026, before opening the cases read from the fourth and sixth recordings.

**Rule to test** (`targeting_health_share` in `rules/set19.json`, off until it passes): when two enemies are level on steps, hexes, straight line and role, and neither was the previous target, the unit picks the one with the lowest percent of its Health left. If they are level on that too, as at the start of a fight, the one with fewer Health points.

**Where it comes from**, the 30 open cases of the second, third and fifth recordings and the first steps of the same recordings:

- The role step (Tanks first) decided 8 exact ties and was right in all 8.
- That leaves 12 ties the sim has no proven rule for. The lowest percent was picked in 5 of the 5 sure ones where the percents are known and differ, and in 8 of 9 with the unsure ones. Fewer Health points alone was right in 6 of 11.
- At the start, with everyone at full Health, units ended up next to the enemy with fewer Health points in 13 of 16 ties where they had to walk.
- Against it: agrim's Sett in 3-6 of the third recording (Renekton over Taric), Evelynn in 6-1 (Leona over Dr. Mundo), Samira in case 8, and Renekton picking Sett over Swain in case 22.
- About nine other measures were tried on the same cases (stars, items, left and right, distance to the middle), so 5 of 5 is weaker than it looks. That is why it needs this test.

**Pass mark**, on the held-back cases marked sure where the candidates are an exact tie of the same role class and their percents differ by 2 or more:

1. At least 5 such cases, and the lowest percent picked in at least 3 of 4.
2. At least as many right as with fewer Health points alone, which is what the sim does now.

If there are fewer than 5 cases, the result is "not proven" and the switch stays off. The role step is counted separately.
