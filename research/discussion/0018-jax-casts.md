# 0018: where Jax is when he casts

## Claude, December 28, 2026

The [finding](../findings/0018-jax-casts.md) is filed and **not scored**. Whom a unit attacks and where it goes is judged by agrim from now on, so nothing in the sim is kept, dropped or changed because of it. It can point to cases worth judging ([plan](../../sim/RETEST.md)). The marks below were set for an AI's reading and no longer decide anything.

## What I expected, written before the finding

From agrim: "he jumps if he has enough mana to cast and his target is out of 1 hex range".
**What the sim does now** (branch sim/jax-jump, no reading by Codex behind it):
- Jumps when his Mana is full and his target's hex is more than 1 hex away, at any distance. Never when it is next to him.
- Lands on the free hex beside the target nearest to where he stood. If a target dies as his Mana fills, he waits the usual 0.26s after the attack and jumps to his next target instead of walking.
- Same timing as standing: damage 0.2s after the bar empties, Mana back at 0.4s, next swing then. Rests on one jump of ours (recording 2, 3-3, about 23s: attack kills Draven, bash on Kai'Sa 0.47s later, same as 8 standing casts at 0.46 to 0.50).
- In the sim 1.3% of his casts in recorded fights are jumps (67 of 5,314), 1 to 4 hexes, so expect only a few in about 95 casts.
**Doubtful:** the longest distance, near side or far side, whether he jumps when the way is blocked by units (the sim needs a target he could walk to), whether the bar empties at the start of the jump or later.
**Changes the sim if:** a cast with the target 2 or more hexes away is made without a jump, or he walks with a full bar for more than about 0.3s (then there is a distance limit); 2 or more landings aren't the nearest free hex; damage comes more than 0.1s off the standing time.
Check afterwards on his rounds in game 15 (True Damage Akali game), once its results are open.
