# Tocker's Trials movement tests (saved December 24, 2026, before any test run)

Boards: test_boards.png. Hexes are row.column as agrim sees them: row 1 is the front, column 1 the left. All units 1 star, no items.
- A (round 1-6): Kayn 1.1, Olaf 1.6, Taric 2.1, Elise 2.4, Sett 2.7. Every unit has two equally short first steps, one target.
- B (1-5, 1-7 and later): Elise 2.4, Kayn 3.5, Olaf 3.6, Taric 4.6, Sett 4.7. Kayn and Olaf both need 2.5 first. Taric and Sett both need 3.7.
- B swapped (run 3): Kayn and Olaf change places, Taric and Sett change places.

Runs 1 and 2 are identical. Run 3 uses A and B swapped.

What each idea predicts
- Fixed rule: runs 1 and 2 show the same first step for every unit and the same winner of every race. Luck: at least one differs.
  A run has 5 equal-way choices on A, and on B 2 races and Elise's equal way in each of 1-5 and 1-7.
- Side (further right first): runs 1 and 2 Olaf gets 2.5 and Sett 3.7. Run 3 Kayn and Taric.
- The Reddit post (Fighters first, then Attack Speed): Kayn gets 2.5 and Taric 3.7 in all three runs. Attack Speeds: Kayn 0.75, Taric 0.65, Olaf and Sett 0.60.
- All at once, then retry: the loser of each race sets off about 0.05s after the winner. One at a time: they set off together.

**Change of order, before any result was seen:** agrim played A in 1-5 and B in 1-6 and 1-7 in run 1. The same choices and races arise there, so runs 2 and 3 keep that order (run 3 with B swapped). A run now has 5 equal-way choices on A, and 2 races and Elise's equal way in each of 1-6 and 1-7.

**Bonus in 1-4, added before any path was seen** (agrim: "i can collect those units for 1-4 aswell btw"). Only four units fit at level 4, so Sett is left out: Taric 1.7, Elise 2.5, Kayn 3.6, Olaf 3.7. In run 3 Kayn and Olaf change places. Pictures: run_2_with_1-4.png and run_3_with_1-4.png.
- Kayn and Olaf both need 2.6. Side (further right first): Olaf in run 2, Kayn in run 3. The Reddit post: Kayn in both.
- Taric (1.6 or 0.6) and Elise (1.5 or 1.6) have two equal ways, and should choose the same in both runs if the rule is fixed. They can also both want 1.6, where the row nearest the middle (Taric) should win.
- The loser of a race sets off one tick (1/30 s) later.

**1-4 is now five units, before any path was seen:** agrim says they can usually be level 5 there. Same board as above plus Sett at 3.2. The predictions above stand. Sett has two equal ways too (2.1 or 2.2) and should choose the same one in both runs if the rule is fixed. If only four units are on the board, Sett is the one left out. Pictures: run_2_five_units.png and run_3_five_units.png.
