# 0024: attackers while their target is away

## Claude, December 28, 2026

The [finding](../findings/0024-attacks-while-the-target-is-away.md) is filed and **not scored**. Whom a unit attacks and where it goes is judged by agrim from now on, so nothing in the sim is kept, dropped or changed because of it. It can point to cases worth judging ([plan](../../sim/RETEST.md)). The marks below were set for an AI's reading and no longer decide anything.

## What I expected, written before the finding

**Sim now (v413 / PR 116):** `hover` only changes what the replay shows. Range, targeting, damage and occupancy all use the held hex, so attackers keep swinging at the held hex as if nothing happened, nobody can step on it, areas hit the held hex. Launches at units whose shown place is out of reach: Zac 111, Nidalee 101, Aurora 97 (43 boards x 40 seeds).

**What agrim said of Nidalee:** she "doesn't drop aggro. She only gets out of reach by jumping away".

**What I expect**
1. Nobody drops the target: at most 1 in 10 attackers changes target during the absence.
2. Melee attackers beside the held hex don't start a new swing while the unit is shown out of their reach (at least 70% of those with a swing due wait). Swings already started still land.
3. Units that shoot keep shooting if the shown place is in their reach.
4. For absences under 0.6s nobody walks after it. For Aurora (about 1.25s) I don't know.
5. The held hex stays taken: nobody steps on it (0022: Rakan passed over Nidalee's).

**Marks, on "sure" and "fairly sure" lines, per unit (Nidalee, Zac, Aurora) and together**
- A case counts only if a new swing was due during the absence (last start + attack interval falls inside it) and the shown place is out of the attacker's reach.
- 70% or more wait or move: reach is measured to the shown place. Build it.
- 30% or fewer wait: the sim's rule holds. Keep it.
- In between, or under 8 cases in all: not settled, change nothing.
- Fit nothing on these cases beyond that. Older recordings (Nidalee, Aurora) are the fresh check for whatever is built.
