# Prismatic Ionic Spark (10 members)

Read from 3-6 to 3-9, where agrim fielded all ten members. "Fans rush the stage!" is damage: groups of small fans with signs run over the board and hurt every enemy they pass.

**How it is earned.** With 7 members agrim gets a "fansign hex". A 2-star member who starts a fight there signs the album. After 10 different signatures and with 10 members on the board, the trait turns prismatic. Members get 1200 Health instead of 400.

## The fans' damage

| Fight | First hit seen | Fans' total | Fight over at about |
|---|---|---|---|
| 3-6 | 1.8s | 17,328 | about 6.8s |
| 3-7 | 1.6s | 14,578 | 6.7s |
| 3-8 | 2.4s | 20,080 | 6.5s |
| 3-9 | 1.9s | 14,349 | about 9.3s |

- **Who:** every enemy the groups run over, front and back. The first to be hit are usually at the back and the sides, because the groups come in from outside the board, from several sides, from about 1.1s.
- **When:** an enemy under a group is hit every 0.1s, usually about three times per pass. Several groups can overlap, and then one number shows two or three hits at once (129, 259 and 388 in 3-7). From 3s to 5s it comes to roughly three or four hits a second on each enemy.
- **How much:** each hit is magic damage of **23,333 / (75 + the target's Magic Resist)**, the same in all four fights. In other words 233 damage, with 25 of the target's Magic Resist ignored. That it is 25 flat is a fit, not something the game says.

| Target | Magic Resist | Formula | Seen |
|---|---|---|---|
| Gnar, Varus | 25 | 233.3 | 233, 234 |
| Karthus | 30 | 222.2 | 222 |
| Kayle, Vayne | 40 | 202.9 | 202, 203 |
| Camille | 45 | 194.4 | 194 |
| Swain | 50 | 186.7 | 186 |
| Gwen | 60 | 172.8 | 173 |
| Pyke, Locke, True Damage Akali | 65 | 166.7 | 166 |
| Miss Fortune with three Adaptive Helms | 105 | 129.6 | 129, 130 |

Which target got which number was matched by Magic Resist, and seen on stills for Gnar, Karthus and Miss Fortune. Two sizes don't fit yet: 114 in 3-9 (on Dr. Mundo, the last one standing, who would need about 130 Magic Resist) and 141 in 3-9 (at Aurora, who has two Adaptive Helms and would need about 90).

`ionic_spark_fans.csv` has every rise of the fans' total on the damage panel in 3-7 to 3-9. The first row of each fight holds several hits, because the row was covered until then.

## The gifts

A heart shows who gets the personal gift: Jinx first (heart up from 0.5s), Aurora second (from about 5s), in 3-6 and 3-7. In 3-6 Jinx's Attack Damage goes from 65% to 90% between 2.0s and 2.5s, so the 25% is unchanged at 10 members.

## Not read

- Where each group runs, and how many fans are in one. The sim could spread the hits over living enemies instead.
- Whether the number of groups, or the damage, depends on stars or on the stage.
- Whether letters change at 10 members.
