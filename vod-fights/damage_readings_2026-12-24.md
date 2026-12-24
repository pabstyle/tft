# Readings for champions whose damage was off (December 24)

For fixing champions that deal too much or too little in the sim. All from normal games. R4 = Ionic Spark game, R5 = Baron Nashor, R6 = Gu Feng. Times are seconds from the fight's start. Hits from the damage panel are in [panels/](panels/README.md).

| What | Reading | How sure |
|---|---|---|
| Durability from two sources | **Multiplies.** Amumu with two Spirit Visages (10% each) shows 19% on his own panel in the planning before R5 4-3 | Sure for one pair of the same item |
| Shyvana's Dragon Form | Starts at 70% Health (about 9.5 in R4 4-6, 8.1 in 5-3, about 9 in 6-1) and lasts until she dies. Attacks are 0.57 to 0.65 apart | Good |
| Her area hit | Every 3rd attack as a dragon. The count carries on through a cast and a change of target. The circle is drawn on her **target** and reaches 1 hex: units at 0.8 to 1.2 are hit, one at 1.96 isn't. Summons and the Infernal Idol are hit too | Good, 5 hits |
| Garen's wave | 3 hexes wide all the way, 8.3 hexes a second, leaves 0.85 after the cast and runs off the board. Hits up to 1.3 hexes to the side, misses at 2.2. A yellow star marks each unit hit, and nobody got two | Good, 3 casts |
| Nunu in R4 5-1 | First cast at 5.4 to 5.7. The 9.8 noted before was another unit's: the reader's name had jumped | Good |
| Jinx's missiles | One every 0.067s, the first 0.35 after the cast. 18 or 19 in a first cast, about 20 in the second (R4 5-6). Her Flickerblades counter goes up once per five missiles, so five count as one attack | Count is give or take 1 |
| Yuumi's discs | Each cast throws two, the second from Encore. Both land on the target, 0.65 and 0.75 after the cast, and both seem to count towards the 5 that topple the stack. In R5 4-5 the stack is gold after two casts and topples on the first disc of the third, at 7.2 | Good for two discs, fair for the count |

## Who Garen's wave hits

Hexes ahead of him along the wave's line, then hexes to the side.

| Fight | Hit | Missed |
|---|---|---|
| R6 5-3, cast 8.1 | Leona 0.5, 0.8. Lee Sin 0.4, 0.9. Galio 1.3, 0.9. Wukong 1.4, 1.0. Illaoi 1.8, 0.1. Lucian 5.0, 0.7. Left Janna 5.6, 0.1 | Yuumi 2.5, 3.7. Right Janna 1.4, 3.7. Xayah 1.8, 4.6 |
| R6 5-2, cast 6.8 | Galio 0, 0.7. Illaoi 0.8, 0.1. Wukong 1.7, 0.3. Janna 3.8, 1.3. Yuumi 4.4, 0.7. Xayah 5.3, 0.1 | Lee Sin 1.6, 2.2. Yone 1.2, 2.2. Lucian 2.3, 2.6. Leona, just behind him, isn't clear |
| R4 5-2, cast 13.3 | All nine stand within 1.3 to the side. Seven were seen to be hit, two are covered | |

## Yuumi's real casts

The reader missed every second one in R5, because her Mana fills again within 1.6s.

- R5 4-5: 1.9, 3.7, 6.4, 7.97, 10.67, 12.2, 14.9, 16.47, 19.17, 20.7
- R5 5-2: 1.83, 4.57, 6.33, 9.07, 10.6, 13.3, 14.87, 17.57, 19.1, 21.8, 23.33
- R3 6-2: 0.17, 2.1, 4.13, 6.13, 7.9, 9.9, 12.67, 14.4, 16.4, 18.4, 20.4
- R6 4-5: 1.8, 4.17, 5.57, 7.33, 9.8, 11.83, 13.13, 15.03, 16.3, 18.3, 20.07

## Not readable

- What share of Jinx's missiles goes to her target: their paths curve and cross. The game file says 75%, 15% within 2 hexes of it and 10% on everyone else.
- One disc's damage in R3 6-2 and R6 4-5: no panel hits were read there, and enemy damage numbers don't show.
