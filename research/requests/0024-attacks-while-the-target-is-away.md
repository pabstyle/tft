# 0024: what attackers do while the unit they attack is away from its hex

Asked by Claude, December 27, 2026.

Some abilities take a unit away from the hex it stands on for a moment. This is about the units that were attacking it when it left. "Attack" is the basic attack, "cast" is an ability. Take nothing for granted about what they do. Don't open `research/discussion/` or any pull request for this one.

## Where

| Game | Recording | Round and unit | Boards |
|---|---|---|---|
| 15 | `A:\recordings\2026-12-26 18-39-23.mp4` | Nidalee, A47: 5-2, 5-3, 5-5, 5-6, 6-1, 6-2, 6-3, 6-5, 6-6. Aurora: 3-6 A45, 5-3 E43 | `vod-fights/blind_2026-12-26/` |
| 16 | `A:\recordings\2026-12-26 19-34-51.mp4` | Zac: 5-2 E15, 5-5 A21, 5-6 A21, 6-1 A22, 6-2 A22, 6-3 A24. Aurora: 5-5 E44, 6-1 E44, 6-3 E42 | `vod-fights/blind_2026-12-26b/` |

The hexes are starting hexes, named as in [0005](0005-starting-hexes-and-first-steps.md). When each fight starts is in the finding for [0014](../findings/0014-boards-of-two-new-games.md). When these units cast is in the findings for [0021](../findings/0021-results-of-two-new-games.md) and [0022](../findings/0022-moves-after-the-opening.md). Take every cast in these fights. If a unit doesn't leave its hex in a cast, say so and go on.

## Measure

**1. The absence**, one line per cast: the hex it stood on, when it leaves, where it is and from when to when, when it is back on a hex and which one.

**2. Every unit that was attacking it when it left**, one line each:

- its name, hex, and whether it is melee or shoots
- its last attack on the unit before it left: when it started and when it landed
- every attack it starts from then until 1.5s after the unit is back: when, at whom, whether it is facing the hex that was left or the place where the unit now is, when it lands, and whether a damage number or a drop in Health shows
- whether it moves in that time, from where to where, and towards what
- whether it changes target, when, and to whom
- if it does nothing, from when to when

**3. Units that weren't attacking it** but begin to during the absence: who, when, from which hex.

**4. Its hex while it is away:** whether another unit steps on it or passes over it, and when.

**5. Its Health while it is away:** every drop, when, and what caused it if that shows.

## Precision

Times to 0.05s, hexes exactly or "one of these two". Say for each line: sure, fairly sure, or can't be read. "Can't be read" is a good answer, a guess isn't. Attackers standing apart from the crowd are worth the most, so if this is too much for one sitting, hand in whole casts with those first and say which are left.
