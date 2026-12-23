# Which augments work in the sim

Patch 19.2b has 373 augments. 115 do something in a fight, and all of those are in: 108 in `src/content/augments.js` and `augments_more.js`, and 7 hero augments in `heroes.js`. The other 258 give gold, XP, rerolls, champions or items, so what they gave is already on the board (`augments_none.js`). `npm test` checks that every augment is in exactly one of these.

"In" doesn't mean checked. The ones in `augments.js` were built for agrim's recorded games. The ones in `augments_more.js` and six of the hero augments come from their texts and the game data alone. The only one of those that has been compared with real fights is Heart of Steel (below).

## Augments that need to be told something

The app asks for the numbers. In a fight file they go in `options.stored`, such as `{ "Heart of Steel": 6 }`, and count as 0 if left out.

| Augment | The number |
|---|---|
| Heart of Steel | Times each Steadfast Heart has grown, 18 Health each |
| Deadlier Blades, Deadlier Caps | Takedowns stored on each Deathblade or Rabadon's |
| Early Learnings, NO SCOUT NO PIVOT | Player combats since it was picked |
| Cooking Pot | Rounds since it was picked |
| Comeback Story | Player Health missing |
| Investment Strategy I and II | Interest earned since it was picked |
| Gathering Storm, Deathbringer | Pentakill executes, or times the Idol has grown |
| Magic Roll, Slightly Magic Roll, Expected Unexpectedness | Times the dice gave Hugeify |

Other things a fight can say: `options.stickTogether` (the trait of We Stick Together, also in the app), `fourcing` (the champion FOURcing gave), `huge` (the huge champions of Mad Science), `moreSpotlights` (the two extra hexes of Stakeholder Management) and `stacks: { "Kennen": 12 }` (kills for He's Electric, also in the app). Training Dummies and The Tower go in `others`. A Dummify dummy takes its `health` there.

## Missing

- **Immortalized in Theater:** how much Health a statue has isn't in the data, so statues fall at once.
- **Running Wild:** the temporary items only count if the board lists them.
- **Call To Chaos:** if it gave the RNGolem, that Golem isn't there.
- **Zz'Rot Portal:** the Voidspawn's stats aren't in the data.
- **Stakeholder Management** can't be set up in the app, only in a fight file or a pasted board.

## Guesses worth checking in a game

| Augment | What the sim does |
|---|---|
| Electrocharge | "Nearby" is next to the ally who was hit. Damage between the listed stages is evenly spaced (60 at stage 3). |
| Corrosion | Hits enemies who started in their front two rows, wherever they walk. |
| Challenger's Grace | A takedown restarts the 4 seconds and doesn't add a second bonus. The dash ends at the nearest place the next target can be hit from. |
| Seraphim's Staff | "110% Ability Power" means 110% on top of the starting 100. The data's 2.1 points that way. |
| Infinity Protection | The shield is 15% of each ally's own max Health and doesn't run out. |
| Soul Awakening | The true damage is 10% of what got past the target's defences. |
| Bronze For Life | A trait's first step is Bronze, except EDM's. |
| Battle of the Bands | Ionic Spark counts as a Band. |
| Solo Leveling | The text gives no numbers, so these are the ones listed with it in the data. |
| Big Solo, Small Squad, Dig on This | The bonus multiplies with the trait's own upgrades. |
| All six new hero augments | How long their casts take. What else is guessed is in their notes in `heroes.js`. |

## Heart of Steel against the Baron Nashor game

The enemy's Illaoi has it in four fights. The real number of stacks can't be read, so the last columns are for a guess of about 1.5 a fight. They are not in the fight files.

| Round | Illaoi really dies | Sim, nothing stored | Guessed stacks | Sim with them |
|---|---|---|---|---|
| 2-2 | 21.7s? | 21.1s | 2 | 21.3s |
| 3-2 | 20.3s | 17.6s | 10 | 18.7s |
| 4-5 | 12.3s | 9.0s | 20 | 9.7s |
| 5-2 | 17.4s | 11.4s | 25 | 12.8s |

It moves the right way in all four and explains about a fifth to two fifths of the gap in the last three, so something else kills this Illaoi too early. Deadlier Blades (Gu Feng game, 2-2 and 4-1) can't settle anything yet, because the stored takedowns couldn't be read and the odds barely move with them.
