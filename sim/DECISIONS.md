# When a decision in the sim becomes final

An audit of the engine (December 25, 2026), after Codex's review said it has several ideas of when a decision is final. Counts are from every recorded board, 120 of them, 10 runs each: 36,372 casts and 202,766 attacks.

## Each kind of decision

| Decision | Picked | Final | What can undo it | Do state, log and counters agree? |
|---|---|---|---|---|
| Target | `chooseTarget`, or set directly by a taunt, a jump or an ability | When it is picked. On the first step only once the unit accepts it | A new pick, the target dying or becoming untargetable, a taunt | **Now yes.** Taunts and jumps used to change it without a log entry (4,000 times, 82 boards) |
| Hex | When a unit plans a step | When it sets off: the new hex is its own and the old one is free | Only a dash. A stun pauses the walk and the hex stays claimed | Yes. This is meant: agrim's Tocker's runs show the real game does it. Evelynn also holds her landing hex for 0.1s before she jumps |
| Attack | When the wind-up starts, which uses up the attack timer | When it launches: the counter, Mana and on-attack effects come then, damage and on-hit effects when it lands | Target out of reach, or full Mana: the timer is given back. **A stun: it is not** (1,701 times) | Yes. An attack that never launched isn't counted anywhere |
| Ability | When Mana is full and the short wait is over | When the Mana bar empties | Only death | **Now yes.** Gnar's casts were counted 0.35s before they were logged, and Lillia stunned before her bar emptied left no entry |
| Effects of items and traits | On the event they listen to | At once | Nothing | Yes, but two listen to the start of a cast and not to the ability taking effect: Frontman's bigger Health bonus and Manazane. A stun can't undo that first cast any more |

`sim/test/sim.test.mjs` now checks after every tick of every scored fight that the target, the casts and the hexes agree with the log, the counters and the board.

## Abilities: settled from the recordings

**An ability is final when the Mana bar empties. A stun after that neither stops it nor gives the Mana back.** Nine abilities whose caster was stunned part-way were read frame by frame in agrim's recordings, and all nine carried on ([readings](../vod-fights/stunned_mid_ability_2026-12-25.md)). `stun_interrupts_cast` is now false, status "measured".

Before that the engine had three treatments, and which one a champion got depended on how it was written down:

- 49 abilities run their code later in the cast, and a stun before that interrupted them: Mana back, cast again. The recordings contradict this for Kayn and Ezreal.
- 47 run it at the very start, so a stun never stopped them. This was right.
- 8 looked for a stun by themselves and lost the parts that fell inside it: Malzahar, Lee Sin, Zeri, Zac, Vi, Seraphine, Lifeguard Renekton and Smeech's jump. The recordings contradict this for Seraphine. The other seven weren't seen stunned part-way and follow the same rule now.

Death still ends whatever the caster had left to do. With one rule for stuns, Frontman and Manazane are settled too: a first cast can no longer be undone.

`node sim/tools/stunned_casts.mjs` counts the stuns that hit someone mid-cast.

## Not needed any more: stages for every cast

This file first proposed giving every cast named stages, so that one place decides what a stun cancels. Nothing is cancelled, so there is nothing for the stages to decide. They would only be worth it if a recording shows an ability that a stun does stop.

## Still a guess

A stun in an attack's wind-up loses the attack timer, while a target stepping out of reach gives it back. No recording has been read for it.
