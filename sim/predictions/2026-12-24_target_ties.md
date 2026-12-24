# Which of two equally close enemies does a unit pick? (rule saved before the held-back cases were scored)

Written December 24, 2026, before opening the cases read from the fourth and sixth recordings.

**Rule to test** (`targeting_health_share`, a switch added in commit 780a745 and taken out after the test): when two enemies are level on steps, hexes, straight line and role, and neither was the previous target, the unit picks the one with the lowest percent of its Health left. If they are level on that too, as at the start of a fight, the one with fewer Health points.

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

## Result: not passed

Scored after the rule was committed (780a745). Six held-back cases are sure, exact ties of the same role class.

| Case | Picked | Lowest percent | Fewest points |
|---|---|---|---|
| Ionic Spark 3-2, Galio | Annie (81%, 1,113) over Taric (58%, 405) | wrong | wrong |
| Ionic Spark 3-2, Lux | Swain (34%, 512) over Galio (63%, 1,026) | right | right |
| Ionic Spark 4-2, Galio | Shyvana (88%, 1,515) over Annie and Rell (100%) | right | right |
| Ionic Spark 4-2, Rell | Swain (75%, 1,888) over Galio (66%, 1,975) | wrong | right |
| Gu Feng 3-2, Tristana | Illaoi (58%, 799) over Elise (72%, 1,206) | right | right |
| Gu Feng 5-6, Wukong | Graves (69%, 760) over Evelynn (86%, 1,322) | right | right |

- 4 of 6 is below 3 in 4, and fewer points does better with 5 of 6. The rule is out, and the sim keeps fewer Health points.
- Case 22 of the open set was corrected at the same time: Renekton already stood next to both, so it is an exact tie, and it goes against both rules.
- Together, fewer Health points is right in 10 of 14 sure cases. That is a tendency, not a proven rule.
- The role step did worse than on the open cases. Twice a unit surely picked a Fighter over a Tank just as close (Yorick on Gwen in Ionic Spark 5-3, K'Sante on Yone in Gu Feng 4-5). It was right once, where an Assassin came last (Gu Feng 3-6). With the open cases that is 9 of 11.
