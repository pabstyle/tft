# How long a unit waits before it walks when its target dies

A melee unit stands and attacks, its target dies, and nobody else is in reach, so it has to walk. How long does it stand there first? Read on December 24, 2026 from recordings 2 to 6.

- `checked.csv`: 30 cases, 6 from each recording, picked at random before any wait was looked at, then checked on stills. `clean` is "no" where a cast, a stun, a dash or a shove decided the wait.
- `all.csv`: all 91 usable cases, timed automatically and not checked by eye.

## What they show

- There is no single fixed wait. The 18 clean cases run from 0 to 0.57s, spread fairly evenly.
- In the 69 cases of `all.csv` with no cast in the second before the death or during the wait, 22 units leave within 0.05s, the median is 0.23s and 67 leave within 0.75s.
- A lead, not proven: the wait may depend on how long ago the unit's own last attack landed. If the target dies in the first 35% of the unit's attack cycle, the median wait is 0.30s (15 cases). If it dies after 70% or later, it is 0.03s (12 cases, one of them 0.60s). In between it is mixed. This was found in these same cases, so it needs others as a test.

## How it was read

- A case counts if the unit stood still for at least 1s, the enemy that died was the only one within 1.4 hexes, and the unit then walked more than half a hex. Fights where the hex grid fits badly and deaths hidden behind other bars are left out.
- The death is the moment the target's bar vanishes. Setting off is when the unit is 0.05 hexes from its spot, so the true start is slightly earlier.
- Last attacks come from steps in the unit's Mana. For Tanks they are unsure, because hits they take give Mana too. Blank means it couldn't be read.
- Whether another swing had started is mostly unclear on the stills. The one clear yes is Olaf in 5-3 of the Ionic Spark game: he was mid-swing when Elise died and walked 0.04s later.
- Targets that walked out of reach are not covered.
