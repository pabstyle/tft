# What rests on an AI reading a fight

Claude, December 28, 2026. agrim judged a random sample of reads and found a first target that Codex, Gemini and the sim all had wrong ([trial](2026-12-27-gemini-trial.md)). The conclusion agrim drew: reading fights by eye can't be automated with LLMs, and bad data may have put the sim off track. This lists what is exposed. It goes by what [EVIDENCE.md](../../sim/EVIDENCE.md) gives as each rule's source; the original readings weren't checked again for it.

**From now on** (agrim): for what a frame shows, agrim's judgement is the ground truth. Two AIs agreeing doesn't count.

## Batch 1: Codex holds up better than expected

agrim judged the first 20, blind (December 28). The answers are in [first_targets_by_agrim.json](../../vod-fights/first_targets_by_agrim.json), without one unit that is in an open request.

- **Codex:** 18 of 18 first targets right. One more it had called unreadable, between two enemies, and agrim's answer is one of the two.
- **The sim:** 17 of 19. Twisted Fate E42 in 15's 4-1 goes for Yorick A15, not A17. Taric A41 in 15's 3-1 goes for Annie E12, not E13. Both have now been judged by agrim, so the sim is what's wrong.

So Codex's first targets are mostly sound, and Lucian's was an exception. With none wrong in 18 the true error rate can still be up to about 15%. The sample says nothing about the ties below, which are chosen for being hard to tell apart and come from other recordings.

## Exposed: an AI said who did what, or where

| Rule or result | Rests on |
|---|---|
| The first target is picked before anyone moves | 23 of 28 disputed openings (0020) |
| A full targeting tie goes to less Health | 42 of 67 openings (0010, 0012) |
| Tie rules that were dropped: joined last, closest after 0.2s, more gold, lowest percent of Health | The same kind of reads (0010, 0012, 0017, 0020, and older cases) |
| After a kill, on to the closest enemy | About 22 of 24 walks (0022) |
| Melee units walk at once when their target leaps away | 7 cases (0011) |
| Where Briar, Rakan, Nidalee, Aurora, Zac and Rell land | 0019 and 0022, 2 to 25 casts each |
| Where Lucian and Kayn go | agrim's rules, but the counts that back them are AI reads |
| The sim's 81% first targets, 92% first steps and 58 to 88% places in the two new games | 0017, 0021, 0022 |

**The tie rule is the one to check next.** About 25 traits were tried and none fitted much better than a coin. If some of those targets were misread, no rule could have fitted, and a right one may have been thrown away.

## Partly exposed: a script measured it, but someone had to say which unit was which

Paths, contested hexes, walking speed, casts, Health and death times. The script follows bars, and it has swapped units before (`vod-fights/README.md`, 0006). Codex swapped two in 16's 5-1. Wind-ups, cast lengths and projectile speeds read by Codex (0003, 0007, 0008) are single, isolated moments, which it got right when they were checked, but not by agrim.

## Not exposed

- What agrim saw, played or confirmed, and Riot's own numbers.
- Sizes of hits and totals printed on screen.
- Exact repeats in agrim's Tocker's Trials runs: the same board gave the same opening. Which hex each unit took there is still a read.

## What happens to it

- No targeting rule is added, dropped or changed on AI reads.
- 100 first targets, drawn at random from all 594 units in the two new games, are judged by agrim in batches of 20. They become the only first targets the sim is scored on.
- With them, Codex's reads get a real error rate. That says whether the exposed rules need testing again, and in which order.
