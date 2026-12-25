# What happens to an ability when its caster is stunned part-way

Read on December 25, 2026, to settle the sim's rule `stun_interrupts_cast`, which was a guess. **A stun doesn't stop an ability that has started, and no Mana comes back.** Times are seconds from fight zero. A stun is read from the gold stars above the unit's head.

## How they were found

1. **The Mana bar.** A refund would show as a bar that empties and jumps back up. The bars of 81 fights hold 2,354 casts. Most jumps are units with a small Mana bar, or misread bars. Three looked like refunds and were checked frame by frame, and none is one: Syndra strikes her ball on time in 4-6 and 5-5 of the Sona game with no stars on her, and Galio's shield comes up in 4-3 of the Kayle game before his Mana fills.
2. **The stars.** The casts and stuns in the results tables were paired up, and 100 casts that a stun could have hit part-way were looked at as strips of 13 frames, in the last four normal recordings. The ones with stars on the caster were read at 10 to 30 frames a second.

## Readings

| Unit | Mana empties | Stunned at | What is seen after that | Sim before |
|---|---|---|---|---|
| Enemy Kayn, 2-6 of the Gu Feng game | 6.83 | 6.80 | The flash of his swipe at 6.97, as long after the bar empties as in his casts at 3.8 and 10.5. Stunned until 8.0, no Mana back | Interrupted, Mana back |
| Enemy Ezreal, 5-1 of the Baron Nashor game | 9.3 | 9.5 | His second missile leaves at 9.9. Stunned until 10.9, no Mana back | Interrupted, Mana back |
| Enemy Seraphine, 2-5 of the Gu Feng game | 7.2 | 8.3 | Her notes keep coming until at least 9.5, all of it while stunned | Lost every note during the stun |
| Enemy Yone, 5-5 of the Baron Nashor game | 6.3 | 6.9 to 7.0 | His strikes go on and the last slash comes at 7.6. Stunned past 8.2 | Went on |
| Yone, 4-5 of the Gu Feng game | 13.4 | 13.8 | His strikes go on and the last slash comes at 14.8, stars still up | Went on |
| Locke, 5-2 of the Kayle game | 3.0 | 3.7 | Teleports at 4.0 to 4.1, stars still up | Went on |
| Locke, 5-3 of the Kayle game | 2.9 | 3.7 | Teleports at 4.0 to 4.1, stars still up | Went on |
| Enemy Swain, 5-2 of the Gu Feng game | 4.0 | by 4.4 | Changes form at 4.4, his beams run while the stars are up | Went on |
| Swain, 6-2 of the Kayle game | 8.1 | 8.5 | Changes form at 8.7 and his beams run, stars up | Went on |

**A tenth, found by Codex later the same day:**

| Unit | Mana empties | Stunned at | What is seen after that | Sim before |
|---|---|---|---|---|
| Enemy Leona, 5-3 of the Baron Nashor game | 5.52 | 5.60 to 6.60 | Her beams come at about 6.0, 6.3 and 6.6 with the stars still up, and go on after them. The same beams come in 5-5. No Mana back | Not checked |

Not counted:

- Enemy K'Sante, 2-6 of the Gu Feng game: stunned at 6.7, his slam seems to land at 7.2, but the spot is crowded.
- Locke, 6-1 of the Kayle game: stunned at about 7.8. Whether he teleports at 8.2 can't be made out.
- Jinx, 4-3 of the Sona game: the sim had her stunned part-way. In the recording the Amumu never reaches her.

## What this doesn't show

- (Of the first nine.) Kayn is the only one stunned before anything had left him, and his stars and his empty bar come within a frame of each other. The other eight had begun to show something.
- Zac, Vi, Lee Sin, Zeri, Malzahar, Lifeguard Renekton and Smeech weren't seen stunned part-way. The sim lost parts of their abilities to a stun without a reading behind it, and now treats them like everyone else.
- An attack stopped in its wind-up is another question and wasn't read.
