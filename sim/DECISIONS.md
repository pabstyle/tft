# When a decision in the sim becomes final

An audit of the engine (December 25, 2026), after Codex's review said it has several ideas of when a decision is final. Counts are from every recorded board, 120 of them, 10 runs each: 36,372 casts and 202,766 attacks. The last section is a proposal and is **not built**.

## Each kind of decision

| Decision | Picked | Final | What can undo it | Do state, log and counters agree? |
|---|---|---|---|---|
| Target | `chooseTarget`, or set directly by a taunt, a jump or an ability | When it is picked. On the first step only once the unit accepts it | A new pick, the target dying or becoming untargetable, a taunt | **Now yes.** Taunts and jumps used to change it without a log entry (4,000 times, 82 boards) |
| Hex | When a unit plans a step | When it sets off: the new hex is its own and the old one is free | Only a dash. A stun pauses the walk and the hex stays claimed | Yes. This is meant: agrim's Tocker's runs show the real game does it. Evelynn also holds her landing hex for 0.1s before she jumps |
| Attack | When the wind-up starts, which uses up the attack timer | When it launches: the counter, Mana and on-attack effects come then, damage and on-hit effects when it lands | Target out of reach, or full Mana: the timer is given back. **A stun: it is not** (1,701 times) | Yes. An attack that never launched isn't counted anywhere |
| Ability | When Mana is full and the short wait is over | **Three different moments, see below** | A stun, sometimes. Death | **Now yes.** Gnar's casts were counted 0.35s before they were logged, and Lillia stunned before her bar emptied left no entry |
| Effects of items and traits | On the event they listen to | At once | Nothing | Yes, but two listen to the start of a cast and not to the ability taking effect: Frontman's bigger Health bonus and Manazane. Both stay if that first cast is interrupted. What the real game does isn't known |

`sim/test/sim.test.mjs` now checks after every tick of every scored fight that the target, the casts and the hexes agree with the log, the counters and the board.

## The real problem: abilities

The engine has one rule, `stun_interrupts_cast`: a stun before the ability takes effect cancels it, the Mana stays and it is cast again. Its status is "guess". "Takes effect" means the moment the champion's code runs (`at`), and that is not the same thing for every champion:

- **49 abilities, among them the default, run their code later in the cast,** so a stun before that interrupts them. Sett and Locke are examples.
- **47 run it at the very start** and schedule the visible parts themselves. The engine counts the ability as done from the first frame, so a stun never interrupts it. Jinx's missiles leave from 0.35s on, and a stun at 0.2s neither gives the Mana back nor stops them. 8 of these have no cast time, so nothing can come in between.
- **7 of both kinds check for a stun by themselves** and lose the parts that fall inside it, without getting Mana back: Malzahar, Lee Sin, Zeri, Zac, Vi, Seraphine and Lifeguard Renekton.

So what a stun does depends on how a champion was written down, not on anything seen in a recording. `node sim/tools/stunned_casts.mjs` counts it. Of 849 stuns that hit someone mid-cast:

| What happened | Times | Most often |
|---|---|---|
| Interrupted, Mana kept, cast again | 105 | Locke, Sett, Nasus, Aurora |
| Went on although nothing had landed yet, Mana spent | 52 | Jinx, Swain, Viego, Graves |
| Went on after a part had landed | 692 | Leona, Yorick, Vi, Yone |

Some of the last group is right: Yorick's zone should stay on the ground. The engine can't tell a zone or a shot in the air from a part the caster still has to do.

## Can the scored fights tell which rule is real?

No. The winner is not the ground truth: crits and other luck can decide a close fight, and a wrong rule can still give the right winner (agrim). Events are what counts, but deaths and cast times over whole fights don't separate the rules either, because only about 2% of casts are hit by a stun. The table only shows how much the fights depend on the rule, not which rule is right. 99 fights, 200 runs each, all used for tuning before.

| Rule for a stun mid-cast | Right winner favoured | Deaths in range, of 772 |
|---|---|---|
| Now (depends on the champion) | 91 | 384 |
| A stun never interrupts | 91 | 384 |
| Interrupts everyone if nothing has landed yet | 91 | 385 |
| The same, and stops what is left of a cast that has begun to land (zones too) | 91 | 394 |
| As now, but a stunned wind-up gets its timer back | 92 | 391 |

Single fights do move: with the third rule 3-6 of the fifth recording goes from 58 to 94% for the real winner. That is no evidence for it. The evidence has to come from the stunned unit itself: does its Mana bar stay full, do the missing parts of the ability still land, and when does it cast again? `stunned_casts.mjs -v` lists where to look.

## Proposal (not built)

1. **Give every cast named stages:** started, took effect, finished, or cancelled. Everything an ability schedules belongs to its cast and is marked either as something the caster still has to do, or as something already out in the world (a zone, a shot in the air, a buff). The engine, not each champion, then decides what a stun or a death stops.
2. **Move the champions over with their behaviour unchanged,** checked by comparing every recorded fight before and after. The three treatments above become a visible setting on each ability.
3. **Then find the real rule** from recordings, and make it one rule with an exception only where a recording shows one. The same evidence should settle Frontman and Manazane.

Targets, hexes and attacks don't need this. Their stages are already clear, and the log now follows them.
