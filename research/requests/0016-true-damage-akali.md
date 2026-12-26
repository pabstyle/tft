# 0016: True Damage Akali's ability

Asked by agrim, written down by Claude, December 26, 2026.

agrim wants to know where her ability leaves her, and how other units treat her while she casts. She is an enemy in all of these fights. Her two champions share a name: this is **Akali (True Damage)**, not Akali (K/DA).

## Where

| Case | Recording | Round | Fight starts at | Board | She casts around |
|---|---|---|---|---|---|
| A | 2, `D:` "Screen Recording 2026-12-23 142220.mp4" | 4-1 | 1146.2 | `blind_2026-12-23/4-1.json` | 5 and 12 |
| B | 2 | 4-5 | find it | `blind_2026-12-23/4-5.json` | 6 and 13 |
| C | 2 | 5-2 | find it | `blind_2026-12-23/5-2.json` | 3 and 10 |
| D | 14, `A:\recordings\2026-12-24 23-50-26.mp4` | 5-1 | 1492.567 | none | find them |
| E | 14 | 5-3 | 1629.167 | `blind_2026-12-24b/5-3.json` | find them |

"Around" is seconds after the fight starts, rounded, only to find the right moment. Read **every** cast she makes in each fight, also ones not listed. In E, don't take the unit on the enemy's bench for her. Name hexes as in [0005](0005-starting-hexes-and-first-steps.md).

## Measure

**1. Where she goes.** For each cast:

- the hex she stands on when her Mana bar empties, and the hexes of the enemy she is attacking and of everyone within 2 hexes of that enemy
- the time her Mana bar empties, she vanishes or changes look, each slash lands, she is back, she stands on her new hex, the bomb goes off, her Mana first rises again (it can be one pixel wide), and her next attack lands
- whom each slash hits. If the target dies partway, whom she goes on to, and the hexes of all her enemies at that moment
- the hex she ends on, and which hexes next to the target were free or taken just before
- how she gets there: walking, jumping, or appearing
- where the middle of the bomb is, and whom it hits
- whom she attacks next

**2. How her enemies treat her.** For every unit that is attacking her, or walking towards her, when the cast starts:

- when its last attack lands on her before she vanishes, and whether an attack that has already left it still hurts her
- when it turns to someone else, and to whom, or whether it stands and waits, or keeps swinging at her
- when it moves, and to which hexes. Say if anyone walks onto or through the hex she left, or is stopped by it
- whom it attacks once she is back: her again, or the one it had turned to. Follow it until 3 seconds after she is back

**3. What still reaches her.** Anything that lowers or stops lowering her Health while she casts: abilities aimed at her, abilities that cover an area, damage over time. Say what it is, when, and how much of her bar goes. Say too if an ability is aimed at someone else right after she vanishes, though its caster had been attacking her.

## Precision

Hexes exactly, or "one of these two". Times to one frame where the picture allows it, or the last frame before and the first frame after. Where several units overlap, name the ones you can't tell apart. "Can't be read" is a good answer, for a single cast or a single unit too. If this is too much for one sitting, hand in the fights that are done, in the order above, and say which are left.
